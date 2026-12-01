/**
 * La biblioteca de ficheros de una organización: lo que se adjunta a una publicación.
 *
 * TRES AVISOS QUE AHORRAN UNA TARDE:
 *
 *  1. **`public_path` caduca.** Es una URL firmada, no un enlace permanente: se mantiene idéntica
 *     dentro de la misma hora —cachearla ese rato es correcto— y después deja de servir.
 *     Guardarla en tu base de datos es el error clásico; a los tres días están todas rotas.
 *  2. **El tipo lo decide el `content-type` que mandes**, no el contenido ni la extensión. La
 *     librería lo deduce del nombre; si el nombre no lleva extensión, pásalo (§ `core/files.ts`).
 *  3. **Los topes son del servidor**: 5 MB por imagen y 200 MB por vídeo, más la cuota de espacio
 *     de la organización. Los tres se comprueban contra los bytes que llegan de verdad, así que un
 *     fichero grande falla a mitad de subida con un 802, un 803 o un 804 — no antes de empezar.
 */
import { Resource, requireId } from "./base.js";
import type { RequestOptions, SuccessResponse } from "./base.js";
import { buildUploadForm } from "../core/files.js";
import type { FileInput } from "../core/files.js";
import type { PageOptions } from "../core/pagination.js";
import { iteratePages } from "../core/pagination.js";
import type { Paginated, Upload } from "../types.js";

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
            `/organizations/${requireId(idOrganization, "idOrganization")}/uploads`,
            "upload",
            form,
            options,
        );
    }

    /**
     * Los ficheros de la biblioteca.
     *
     * No salen aquí los recortes que la plataforma se hace para sí misma (`is_temporal`) ni las
     * portadas de vídeo, que son otro upload y viajan dentro del suyo.
     */
    async list(
        idOrganization: string,
        options: PageOptions & RequestOptions = {},
    ): Promise<Paginated<Upload>> {
        return this.getList<Upload>(
            `/organizations/${requireId(idOrganization, "idOrganization")}/uploads`,
            "uploads",
            { offset: options.offset, limit: options.limit },
            options,
        );
    }

    /** Los ficheros de la biblioteca, encadenando páginas. */
    iterate(idOrganization: string, options: PageOptions & RequestOptions = {}): AsyncGenerator<Upload> {
        return iteratePages<Upload>((page) => this.list(idOrganization, { ...options, ...page }), options);
    }

    /** Un fichero. Pídelo de nuevo cuando necesites un `public_path` vigente. */
    async get(idOrganization: string, idUpload: string, options: RequestOptions = {}): Promise<Upload> {
        return this.getOne<Upload>(this.path(idOrganization, idUpload), "upload", undefined, options);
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
     * Borra un fichero.
     *
     * Con `force` se borra aunque una publicación siga apuntándolo; sin él, un fichero en uso se
     * conserva y sólo se saca de la biblioteca.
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
            `/organizations/${requireId(idOrganization, "idOrganization")}/uploads/import`,
            body,
            options,
        );
    }

    private path(idOrganization: string, idUpload: string): string {
        return `/organizations/${requireId(idOrganization, "idOrganization")}/uploads/${requireId(idUpload, "idUpload")}`;
    }
}
