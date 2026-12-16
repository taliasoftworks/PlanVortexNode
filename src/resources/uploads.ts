/**
 * La biblioteca de ficheros de una organización: lo que se adjunta a una publicación.
 *
 * CUATRO AVISOS QUE AHORRAN UNA TARDE:
 *
 *  1. **`public_path` caduca.** Es una URL firmada, no un enlace permanente: se mantiene idéntica
 *     dentro de la misma hora —cachearla ese rato es correcto— y después deja de servir.
 *     Guardarla en tu base de datos es el error clásico; a los tres días están todas rotas.
 *  2. **El tipo lo decide el `content-type` que mandes**, no el contenido ni la extensión. La
 *     librería lo deduce del nombre; si el nombre no lleva extensión, pásalo (§ `core/files.ts`).
 *  3. **Los topes son del servidor**: 5 MB por imagen y 200 MB por vídeo, más la cuota de espacio
 *     de la organización. Los tres se comprueban contra los bytes que llegan de verdad, así que un
 *     fichero grande falla a mitad de subida con un 802, un 803 o un 804 — no antes de empezar.
 *     Y hay un tope de subida AL DÍA por cliente (815, con `error.retryAfter` hasta medianoche):
 *     borrar ficheros no lo libera.
 *  4. **Un fichero que no se usa caduca**: a los 30, 60 o 90 días de su último uso, según el plan. No
 *     es un almacén, y guardarse un `_id` para usarlo meses después acaba en un 2509: vuelve a
 *     subirlo. Lo que está en una publicación programada no caduca nunca (`cleanup_date`).
 */
import { Resource, requireId } from "./base.js";
import type { RequestOptions, SuccessResponse } from "./base.js";
import { buildUploadForm } from "../core/files.js";
import type { FileInput } from "../core/files.js";
import type { PageOptions } from "../core/pagination.js";
import { iteratePages } from "../core/pagination.js";
import type {
    BulkDeleteResult,
    LibraryUpload,
    Paginated,
    Upload,
    UploadPublication,
    UploadScope,
    UploadsFilter,
    UploadSort,
    UploadsSummary,
} from "../types.js";

/**
 * Si un fichero está hecho o retocado con IA. **Ausente = que decida el fichero**: si trae la marca
 * en sus metadatos (un manifiesto C2PA o el XMP de IPTC que dejan Gemini, ChatGPT o Firefly), el
 * servidor lo guarda marcado como `detected`. `true` lo declara (`source: "user"`) y `false` dice
 * que no lo es aunque el fichero diga otra cosa.
 *
 * Por eso no mandes `false` «por defecto»: taparías la marca que traiga el fichero.
 */
export interface AiDeclaration {
    ai_generated?: boolean | undefined;
    /** La herramienta, si la sabes («ElevenLabs»). Hasta 100 caracteres. */
    ai_tool?: string | undefined;
}

/** Lo que se sube: el fichero y, si quieres, si está hecho con IA. */
export interface UploadInput extends FileInput, AiDeclaration {}

/** Los mismos filtros, admitiendo `undefined`: en un listado, un filtro sin valor es no filtrar. */
type ListFilter = { [K in keyof UploadsFilter]?: UploadsFilter[K] | undefined };

/** Qué ficheros se listan, de quién, en qué orden y qué página. */
export interface UploadListOptions extends PageOptions, ListFilter {
    /** De quién son, cuando quien llama es un usuario. Una app los ve todos. */
    scope?: UploadScope | undefined;
    /** `creation_date` si no se dice. */
    sort?: UploadSort | undefined;
    /**
     * Sin él, lo más nuevo y lo más pesado primero, los nombres de la A a la Z y lo que antes se
     * borra, delante.
     */
    order?: "asc" | "desc" | undefined;
}

/**
 * Qué borra {@link UploadsResource.bulkDelete}: los `ids` (hasta 500) o lo que cumpla el `filter`,
 * una cosa o la otra. Las dos a la vez, o ninguna, es un `814`.
 */
export type BulkDeleteInput = {
    /** Como en el listado, y vale también para `ids`. */
    scope?: UploadScope | undefined;
    /** `true`: decir qué se borraría, sin borrar nada. */
    dry_run?: boolean | undefined;
} & ({ ids: readonly string[]; filter?: undefined } | { filter: UploadsFilter; ids?: undefined });

/** Un fichero de una integración que se quiere traer a la biblioteca. */
export interface ImportFileInput extends AiDeclaration {
    /** Identificador del fichero en el proveedor (el id del fichero en Drive). */
    external_id: string;
    /** Nombre que enseñó el selector. Se usa para el nombre visible y para decir cuál falló. */
    name?: string | undefined;
    /** Tipo que declaró el selector. Sirve para rechazar pronto; manda el tipo real del cuerpo. */
    mime_type?: string | undefined;
}

/** Lo que NO entró en una importación, fichero a fichero. */
export interface ImportError {
    external_id?: string;
    name?: string;
    code: number;
    message: string;
    data?: Record<string, unknown>;
}

/**
 * El resultado de una importación, que es PARCIAL a propósito: `uploads` con lo que entró y
 * `errors` con lo que no, para poder decir cuál de los seis ficheros elegidos falló y por qué.
 */
export interface ImportResult {
    uploads: Upload[];
    errors: ImportError[];
}

/**
 * Lo que un upload deja cambiar: la portada de un vídeo y si está hecho con IA. Sólo cambia lo
 * que mandes.
 *
 * `ai_generated: false` quita la marca, salvo en lo que generó el planificador de PlanVortex
 * (`source: "planvortex"`), que no se puede desmarcar (error `811`).
 */
export interface UploadUpdate extends AiDeclaration {
    /**
     * Identificador de OTRO upload, que tiene que ser una imagen, para usarlo de portada.
     * Reemplazar una portada borra la anterior.
     */
    cover_image?: string | undefined;
    /**
     * Momento del vídeo, en milisegundos, que se usa de fotograma de portada. Sólo cambia si lo
     * mandas (hasta diciembre de 2026 se escribía siempre y omitirlo lo borraba).
     */
    cover_offset?: number | undefined;
}

export class UploadsResource extends Resource {
    /**
     * Sube un fichero. Admite una ruta en disco, un `Buffer` o un `Blob`.
     *
     * La ruta es la buena para lo grande: es la única forma que no pasa el fichero por memoria.
     *
     * ```ts
     * await pv.uploads.create(orgId, { file: "./hogaza.jpg" });
     * await pv.uploads.create(orgId, { file: bytes, filename: "hogaza.jpg" });
     * // hecho con IA: TikTok lo recibe como `is_aigc`
     * await pv.uploads.create(orgId, { file: "./promo.mp4", ai_generated: true, ai_tool: "ElevenLabs" });
     * ```
     *
     * Sin `ai_generated`, decide el fichero: si trae la marca de IA en sus metadatos, vuelve con
     * `ai_generated.source === "detected"` (ver {@link AiDeclaration}).
     */
    async create(idOrganization: string, input: UploadInput, options: RequestOptions = {}): Promise<Upload> {
        const form = await buildUploadForm(input);
        if (input.ai_generated !== undefined) {
            form.append("ai_generated", String(input.ai_generated));
        }
        if (input.ai_tool) {
            form.append("ai_tool", input.ai_tool);
        }
        return this.postOne<Upload>(
            this.libraryPath(idOrganization),
            "upload",
            form,
            options,
        );
    }

    /**
     * Los ficheros de la biblioteca, con filtros. `total` cuenta lo que cumple los filtros.
     *
     * Las portadas de vídeo no salen aquí: son otro upload y viajan dentro del suyo.
     *
     * ```ts
     * // los vídeos de más de 50 MB que no usa ninguna publicación pendiente, el mayor primero
     * await pv.uploads.list(orgId, { file_type: "video", min_size: 50_000_000, unused: true, sort: "size" });
     * // lo que se borrará solo en los próximos 7 días
     * await pv.uploads.list(orgId, { expires_within: 7, sort: "cleanup_date" });
     * ```
     */
    async list(
        idOrganization: string,
        options: UploadListOptions & RequestOptions = {},
    ): Promise<Paginated<LibraryUpload>> {
        return this.getList<LibraryUpload>(
            this.libraryPath(idOrganization),
            "uploads",
            {
                offset: options.offset,
                limit: options.limit,
                file_type: options.file_type,
                q: options.q,
                older_than: options.older_than,
                before: options.before,
                unused: options.unused,
                ai_generated: options.ai_generated,
                min_size: options.min_size,
                expires_within: options.expires_within,
                scope: options.scope,
                sort: options.sort,
                order: options.order,
            },
            options,
        );
    }

    /**
     * Los ficheros de la biblioteca, encadenando páginas, con los filtros de {@link list}.
     *
     * No borres lo que vas recorriendo: cada borrado adelanta la página siguiente y se salta
     * ficheros. Para eso está {@link bulkDelete}.
     */
    iterate(
        idOrganization: string,
        options: UploadListOptions & RequestOptions = {},
    ): AsyncGenerator<LibraryUpload> {
        return iteratePages<LibraryUpload>(
            (page) => this.list(idOrganization, { ...options, ...page }),
            options,
        );
    }

    /** Un fichero. Pídelo de nuevo cuando necesites un `public_path` vigente. */
    async get(
        idOrganization: string,
        idUpload: string,
        options: RequestOptions = {},
    ): Promise<LibraryUpload> {
        return this.getOne<LibraryUpload>(this.path(idOrganization, idUpload), "upload", undefined, options);
    }

    /**
     * Las publicaciones que aún no han salido y usan este fichero, la más próxima primero. Son las
     * que hacen que borrarlo conteste un `808`.
     *
     * Vuelve vacía también cuando quien llama no puede leer publicaciones: cuántas son lo dice
     * siempre `pending_publications`.
     */
    async publications(
        idOrganization: string,
        idUpload: string,
        options: RequestOptions = {},
    ): Promise<UploadPublication[]> {
        return this.getOne<UploadPublication[]>(
            this.path(idOrganization, idUpload),
            "publications",
            undefined,
            options,
        );
    }

    /**
     * Lo que ocupa la biblioteca, lo que caduca en los próximos 7 días y lo subido hoy.
     *
     * `scope` sólo cambia de quién son los ficheros que cuenta `expiring_soon`.
     */
    async summary(
        idOrganization: string,
        options: { scope?: UploadScope | undefined } & RequestOptions = {},
    ): Promise<UploadsSummary> {
        return this.httpGet<UploadsSummary>(
            `${this.libraryPath(idOrganization)}/summary`,
            { scope: options.scope },
            options,
        );
    }

    /**
     * Cambia la portada de un vídeo o la marca de IA. Marcar o desmarcar recalcula también
     * `ai_generated.image` de las publicaciones que lo usan y aún no han salido.
     *
     * ```ts
     * await pv.uploads.update(orgId, uploadId, { ai_generated: true });
     * ```
     */
    async update(
        idOrganization: string,
        idUpload: string,
        body: UploadUpdate,
        options: RequestOptions = {},
    ): Promise<Upload> {
        return this.putOne<Upload>(this.path(idOrganization, idUpload), "upload", body, options);
    }

    /**
     * Borra un fichero, y con un vídeo también su portada. No se puede deshacer.
     *
     * Si lo usa una publicación que aún no ha salido, no se borra: error `808`, con cuáles son en
     * `error.data.publications`. Con `force` se borra igual y se quita de todas ellas, que saldrán
     * sin él o fallarán si la red exige un fichero. Para borrar varios, {@link bulkDelete}.
     */
    async remove(
        idOrganization: string,
        idUpload: string,
        options: { force?: boolean | undefined } & RequestOptions = {},
    ): Promise<void> {
        await this.httpDelete<SuccessResponse>(
            this.path(idOrganization, idUpload),
            options.force ? { forceDelete: true } : undefined,
            options,
        );
    }

    /**
     * Borra varios ficheros de una vez: una lista de `ids`, o todo lo que cumpla un `filter`. **No
     * se puede deshacer**, así que pruébalo antes con `dry_run`: contesta lo mismo sin borrar.
     *
     * ```ts
     * const filter = { file_type: "video", older_than: 30, unused: true };
     * const preview = await pv.uploads.bulkDelete(orgId, { filter, dry_run: true });
     * console.log(`${preview.deleted.length} vídeos, ${preview.freed_bytes} bytes`);
     *
     * let result;
     * do {
     *     result = await pv.uploads.bulkDelete(orgId, { filter });
     * } while (result.remaining > 0 && result.deleted.length > 0);
     * ```
     *
     * - Lo que usa una publicación pendiente **no se borra nunca** por aquí: vuelve en `skipped` con
     *   el `808`. Para forzarlo, {@link remove} con `force`, de uno en uno.
     * - Cada llamada borra 500 ficheros como mucho: lo que falta va en `remaining`.
     * - Un filtro que cumple toda la biblioteca es un `814`, y una clave que no existe, un `813`.
     *
     * Y un filtro SIN VALOR no llega a salir (`TypeError`): `{ file_type: "video", older_than: days }`
     * con `days` sin definir perdería el `older_than` por el camino y borraría todos los vídeos.
     */
    async bulkDelete(
        idOrganization: string,
        input: BulkDeleteInput,
        options: RequestOptions = {},
    ): Promise<BulkDeleteResult> {
        requireFilterValues(input.filter);
        return this.httpPost<BulkDeleteResult>(
            `${this.libraryPath(idOrganization)}/bulk_delete`,
            input,
            options,
        );
    }

    /**
     * Trae a la biblioteca ficheros elegidos en una integración (el selector de Drive).
     *
     * La respuesta es PARCIAL a propósito: mira `errors` aunque `uploads` traiga algo — de seis
     * ficheros pueden entrar cuatro. Un `2204` significa que el proveedor no da los bytes: un
     * documento nativo de Google no tiene fichero que descargar.
     *
     * `ai_generated` y `ai_tool` en `options` valen para toda la tanda; cada fichero puede traer
     * los suyos, que mandan.
     */
    async import(
        idOrganization: string,
        idIntegration: string,
        files: readonly ImportFileInput[],
        options: AiDeclaration & RequestOptions = {},
    ): Promise<ImportResult> {
        const body: Record<string, unknown> = { id_integration: requireId(idIntegration, "idIntegration"), files };
        if (options.ai_generated !== undefined) {
            body.ai_generated = options.ai_generated;
        }
        if (options.ai_tool) {
            body.ai_tool = options.ai_tool;
        }
        return this.httpPost<ImportResult>(
            `${this.libraryPath(idOrganization)}/import`,
            body,
            options,
        );
    }

    private libraryPath(idOrganization: string): string {
        return `/organizations/${requireId(idOrganization, "idOrganization")}/uploads`;
    }

    private path(idOrganization: string, idUpload: string): string {
        return `${this.libraryPath(idOrganization)}/${requireId(idUpload, "idUpload")}`;
    }
}

/**
 * Que ningún filtro de un borrado vaya vacío. Se mira lo que de verdad VIAJARÍA, no el valor:
 * `JSON.stringify` convierte en `null` un `NaN` y una fecha inválida, que el servidor rechaza (813),
 * pero un `undefined` se lo come: el servidor recibe el filtro sin esa clave y no puede saber que
 * faltaba. En un listado sólo sobrarían resultados; aquí se borran.
 */
function requireFilterValues(filter: UploadsFilter | undefined): void {
    for (const [key, value] of Object.entries(filter ?? {})) {
        const sent: unknown = JSON.parse(JSON.stringify(value) ?? "null");
        if (sent === null || (typeof sent === "string" && !sent.trim())) {
            throw new TypeError(
                `filter.${key} no tiene valor (${String(value)}) y se borraría sin ese filtro. Dale uno o quítalo.`,
            );
        }
    }
}
