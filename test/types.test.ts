/**
 * Los tipos generados del OpenAPI (fase 5).
 *
 * Un tipo no se puede "ejecutar", asi que lo que se comprueba aqui es de dos clases:
 *
 *  - Lo que SI se puede mirar en tiempo de ejecucion: el paquete OpenAPI commiteado. Que este,
 *    que sea 3.1, que traiga las operaciones que se pactaron, que no haya dos `operationId`
 *    iguales y que los `$ref` apunten a algo. Si algo de esto falla, lo generado esta mal aunque
 *    compile.
 *  - Que los tipos publicos SIGAN SIENDO los que se prometieron. Se hace con asignaciones que el
 *    compilador tiene que aceptar, mas `expectTypeOf` de vitest para lo que hay que negar: que
 *    una red nueva compile (§ trampa 8) y que ningun tipo publico sea `any`.
 *
 * Lo que este fichero NO puede comprobar es que el paquete corresponda al spec de PlanVortexHome,
 * porque ese spec vive en otro repositorio y aqui puede no estar. Eso lo hace
 * `openapi_freshness.test.ts`, que se salta entero cuando no lo encuentra.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, expectTypeOf, it } from "vitest";

import {
    account,
    accountId,
    messageContact,
    messageContactId,
    messageFileIds,
    messageFiles,
    publication,
    publicationId,
} from "../src/index.js";
import type {
    Account,
    AiImageOrigin,
    AiPlan,
    AiPlanCreateRequest,
    AiPlanNotice,
    AiPlanSourceInput,
    Comment,
    CommentNetwork,
    Message,
    OpenApiComponents,
    Paginated,
    PlannerTemplate,
    PlannerTemplateField,
    PlannerTemplateFieldType,
    PlannerTemplateName,
    Publication,
    PublicationAiGenerated,
    PublicationGroupRef,
    PublicationInput,
    PublicationOrigin,
    PublicationPending,
    PublicationState,
    SocialAuthorizationMethod,
    SocialIdentifier,
    SocialNetwork,
    Upload,
} from "../src/index.js";

/** Una cuenta y una publicacion minimas, con todo lo que el spec declara obligatorio y nada mas. */
const cuenta: Account = {
    _id: "66d04a6a427f4c43b9d97f54",
    id_organization: "66d04a6a427f4c43b9d97f00",
    id_client: "66d04a6a427f4c43b9d97f01",
    name: "Panaderia Nordwind",
    social_network: "instagram",
    creation_date: "2026-08-22T09:00:00.000Z",
    error_code: 0,
};

const publicacion: Publication = {
    _id: "66d04a6a427f4c43b9d97f60",
    id_organization: cuenta.id_organization,
    id_account: cuenta._id,
    social_network: "instagram",
    publication_type: "profile",
    state: "ready",
    files: [],
    publication_errors: [],
    retries: 0,
    creation_date: "2026-08-22T09:00:00.000Z",
};

/* eslint-disable @typescript-eslint/no-explicit-any -- se recorre un documento JSON arbitrario */
const bundle = JSON.parse(
    readFileSync(fileURLToPath(new URL("../openapi/planvortex.openapi.json", import.meta.url)), "utf8"),
) as any;

const HTTP_METHODS = ["get", "put", "post", "delete", "options", "head", "patch", "trace"];

function operations(items: Record<string, Record<string, any>>): { key: string; operation: any }[] {
    return Object.entries(items).flatMap(([route, item]) =>
        Object.entries(item)
            .filter(([method]) => HTTP_METHODS.includes(method))
            .map(([method, operation]) => ({ key: `${method.toUpperCase()} ${route}`, operation })),
    );
}

describe("el paquete OpenAPI commiteado", () => {
    /**
     * Se commitea a proposito: el spec vive en PlanVortexHome y la CI de este repositorio solo
     * clona este. Sin la copia no habria nada de lo que regenerar, y el `git diff --exit-code`
     * que vigila que los tipos no se queden viejos no vigilaria nada.
     */
    it("existe, va en 3.1 y sale de los 16 documentos del spec", () => {
        expect(bundle.openapi).toBe("3.1.0");
        expect(bundle["x-planvortex-bundle"].sources).toHaveLength(16);
    });

    it("apunta al API publico y a su unica version", () => {
        expect(bundle.servers).toEqual([{ url: "https://api.planvortex.com/v1.0.0" }]);
    });

    /**
     * 135 operaciones y el webhook de comentarios. No es una cifra de cobertura: es el alcance
     * publico que se pacto en la fase 2, y si cambia es que alguien ha movido superficie publica.
     * La 133 fue `GET /planner_templates`, que entro con las plantillas del planificador; la 134 y
     * la 135 son `archive` y `unarchive` de un plan, que son dos rutas y no un cuerpo con un
     * booleano. La 136 es `POST /clients/{id}/apps/{id}/secret`, rotar el secreto de una app, que
     * llego al spec antes que a este paquete; y la 137, `GET .../ai_plans/results`. La 138 y la
     * 139 son los tableros de Pinterest: la lista de destinos de una cuenta y el detalle de uno. La
     * 140, `GET .../integrations/{id}/products`, el catalogo de una tienda WooCommerce conectada.
     * La 141 y la 142 son leer y confirmar una sesion de conexion: el selector de cuentas lo pone el
     * integrador (`account_selection: "integrator"`). La 143 es `GET .../accounts/{id}/publish_settings`,
     * lo que una cuenta de TikTok admite al publicar (su auditoria de contenido). La 144 y la 145
     * son los ARCHIVOS que llegan de la red, de un mensaje y de un comentario, que PlanVortex no
     * guarda y pide a la red al abrirlos (`messages.downloadFile` y `comments.downloadFile`). La
     * 146 es marcar una conversacion leida EN LA RED (`messages.markConversationRead`): leer con
     * `list` ya no se lo dice al contacto. La 147 y la 148 son de la biblioteca de ficheros: el
     * resumen de espacio y el borrado en lote (`uploads.summary` y `uploads.bulkDelete`). La 149 es
     * `GET /social_reply_attachments`, qué archivos admite cada red al contestar
     * (`catalog.socialReplyAttachments`). De la 150 a la 152, los grupos de publicaciones: listar,
     * renombrar y borrar (`publicationGroups`). Crear no es una ruta: nacen al publicar. La 153 es
     * lo que rindió cada uno (`publicationGroups.results`).
     */
    it("trae las operaciones del alcance", () => {
        expect(operations(bundle.paths)).toHaveLength(153);
        expect(Object.keys(bundle.webhooks)).toEqual(["comments"]);
    });

    /**
     * El `operationId` es el nombre con el que un generador bautiza cada metodo. Redocly comprueba
     * que sea unico DENTRO de cada fichero y no entre ficheros, asi que hasta esta fase convivian
     * dos `getOrganizationsService` en documentos distintos: al unirlos, uno se comia al otro.
     */
    it("no repite ningun operationId", () => {
        const ids = [...operations(bundle.paths), ...operations(bundle.webhooks)].map(
            ({ operation }) => operation.operationId as string,
        );

        expect(ids.filter((id) => !id)).toEqual([]);
        expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
    });

    /**
     * Al unir se renombran los componentes con su dominio delante, y reescribir mal un `$ref`
     * deja un tipo apuntando al vacio. `openapi-typescript` no se queja: emite `unknown`.
     */
    it("no deja ningun $ref colgando", () => {
        const found = JSON.stringify(bundle).match(/#\/components\/[a-zA-Z]+\/[A-Za-z0-9_.-]+/g) || [];
        const broken = [...new Set(found)].filter((ref) => {
            const [, , section, name] = ref.split("/") as [string, string, string, string];
            return bundle.components?.[section]?.[name] === undefined;
        });

        expect(broken).toEqual([]);
    });

    /**
     * Las definiciones compartidas (`Error`, `Success`, `SocialNetwork`) se copian identicas a
     * cada documento del spec, asi que al unir tienen que quedarse en UNA y sin prefijo. Si
     * aparecieran prefijadas seria que una copia derivo y el generador las tomo por tipos
     * distintos, que es exactamente lo que se quiso evitar copiandolas.
     */
    it("une las definiciones compartidas en una sola", () => {
        const names = Object.keys(bundle.components.schemas);

        expect(names).toContain("Error");
        expect(names).toContain("Success");
        expect(names).toContain("SocialNetwork");
        expect(names.filter((name) => /^[A-Z][a-z]+(Error|Success|SocialNetwork)$/.test(name))).toEqual([]);
    });

    /** El sobre de cada respuesta es contrato: la libreria desenvuelve por el nombre exacto */
    it("los sobres de respuesta son los que devuelve el servidor", () => {
        const schemas = bundle.components.schemas;

        expect(Object.keys(schemas.PublicationsPublicationOne.properties)).toEqual(["publication"]);
        expect(Object.keys(schemas.PublicationsPublicationList.properties)).toEqual([
            "publications",
            "total",
        ]);
        expect(Object.keys(schemas.OrganizationsOrganizationOne.properties)).toEqual(["organization"]);
        expect(Object.keys(schemas.UploadsUploadOne.properties)).toEqual(["upload"]);
        expect(Object.keys(schemas.AccountsAccountOne.properties)).toEqual(["account"]);
    });
});

describe("los tipos publicos", () => {
    /**
     * Trampa 8: `ALLOWED_RRSS` crece varias veces al ano. Con una union cerrada, la undecima red
     * dejaria de compilar el codigo de TODOS los integradores el dia que entrase, sin que ellos
     * hubieran tocado nada. Este test es el que se pondria rojo si alguien "limpiara" el
     * `(string & {})` por parecer un truco.
     */
    it("admiten una red que este paquete todavia no conoce", () => {
        const conocida: SocialNetwork = "bluesky";
        const nueva: SocialNetwork = "una_red_que_no_existe_todavia";

        expect([conocida, nueva]).toHaveLength(2);
        expectTypeOf<"mastodon">().toExtend<SocialNetwork>();
        expectTypeOf<"withErrors">().toExtend<PublicationState>();
    });

    /** Y siguen autocompletando: si se hubieran colapsado a `string`, esto no seria un literal */
    it("conservan los valores conocidos para el autocompletado", () => {
        expectTypeOf<SocialNetwork>().extract<"instagram">().toEqualTypeOf<"instagram">();
    });

    /**
     * Ningun tipo publico puede ser `any`: un `any` compila con cualquier cosa, asi que un tipo
     * mal generado pasaria desapercibido justo donde mas duele.
     */
    it("no son `any`", () => {
        expectTypeOf<Account>().not.toBeAny();
        expectTypeOf<Publication>().not.toBeAny();
        expectTypeOf<Upload>().not.toBeAny();
        expectTypeOf<Comment>().not.toBeAny();
        expectTypeOf<OpenApiComponents>().not.toBeAny();
    });

    /** Los campos del recurso NO se renombran (§ trampa 6): `_id` se queda `_id` */
    it("conservan los nombres de campo de la API", () => {
        expectTypeOf<Account>().toHaveProperty("_id");
        expectTypeOf<Account>().toHaveProperty("id_organization");
        expectTypeOf<Publication>().toHaveProperty("publication_errors");
        expectTypeOf<Upload>().toHaveProperty("public_path");
        //Google Business: una resena cuelga de la ficha, no de una publicacion nuestra.
        expectTypeOf<Comment>().toHaveProperty("publication_external_id");
        expectTypeOf<Comment>().toHaveProperty("rating");
    });

    /**
     * WhatsApp sin telefono: quien usa nombre de usuario puede no darnos su numero, y entonces el
     * contacto se identifica por su BSUID, que tambien es su `external_identifier`. Opcional, porque
     * solo existe en WhatsApp.
     */
    it("traen el BSUID de WhatsApp en el identificador del contacto, opcional", () => {
        const sinTelefono: SocialIdentifier = {
            _id: "66d04a6a427f4c43b9d97f70",
            social_network: "whatsapp",
            external_identifier: "ES.13491208655302741918",
            user_id: "ES.13491208655302741918",
        };
        expectTypeOf<SocialIdentifier["user_id"]>().toEqualTypeOf<string | undefined>();
        expect(sinTelefono.user_id).toBe(sinTelefono.external_identifier);
        expect(bundle.components.schemas.SocialIdentifier.required).not.toContain("user_id");
    });

    /**
     * La marca de IA (fase 16 del servidor, AI Act art. 50): es la mitad del valor para quien
     * integra, porque con ella pinta su propia etiqueta. Opcional en los dos: ausente = nada de IA.
     */
    it("dicen que es de IA, en la imagen y en la publicacion", () => {
        const origen: AiImageOrigin = {
            source: "planvortex",
            provider: "openrouter",
            model: "google/gemini-3.1-flash-image",
            generated_at: "2026-09-30T09:00:00.000Z",
        };
        const marcada: PublicationAiGenerated = { text: true, image: false };
        //Fase 39: lo declarado y lo detectado no traen proveedor ni modelo
        const declarado: AiImageOrigin = { source: "user", tool: "ElevenLabs" };
        const detectado: AiImageOrigin = { source: "detected", found_in: "c2pa", digital_source_type: "compositeWithTrainedAlgorithmicMedia" };
        expect([declarado.source, detectado.source]).toEqual(["user", "detected"]);

        expectTypeOf<Upload["ai_generated"]>().toEqualTypeOf<AiImageOrigin | undefined>();
        expectTypeOf<Publication["ai_generated"]>().toEqualTypeOf<PublicationAiGenerated | undefined>();
        expect({ ...publicacion, ai_generated: marcada }.ai_generated.text).toBe(true);
        expect(origen.provider).toBe("openrouter");
    });

    it("pending_publish: el video que Instagram aun procesa tiene tipo propio, y next_check es el contrato", () => {
        const pendiente: PublicationPending = {
            next_check: "2026-10-03T10:01:00.000Z",
            deadline: "2026-10-03T10:10:00.000Z",
        };

        expectTypeOf<Publication["pending_publish"]>().toEqualTypeOf<PublicationPending | undefined>();
        expectTypeOf<PublicationPending["next_check"]>().toEqualTypeOf<string | undefined>();
        expect({ ...publicacion, state: "publishing" as const, pending_publish: pendiente }.pending_publish.next_check).toBe("2026-10-03T10:01:00.000Z");
    });

    /** El `{data, total}` de la libreria, que es igual en todos los dominios */
    it("paginan siempre igual", () => {
        const page: Paginated<Account> = {
            data: [cuenta],
            total: 1,
        };

        expect(page.total).toBe(1);
        expectTypeOf(page.data).toEqualTypeOf<Account[]>();
    });

    /**
     * La fase 6 audito el spec del camino de publicar contra `src/domain/**` y declaro los
     * `required`. Que estos campos ya NO lleven `?` es el resultado, y es lo que evita que el
     * integrador tenga que escribir `account.name ?? ""` para algo que la API manda siempre.
     */
    it("no dejan opcional lo que la API manda siempre", () => {
        expectTypeOf<Account>().toExtend<{ _id: string; name: string; error_code: number }>();
        expectTypeOf<Upload>().toExtend<{ _id: string; public_path: string }>();
        expectTypeOf<Publication>().toExtend<{ _id: string; retries: number }>();
    });

    /**
     * `publication_errors` es un ARRAY. El spec lo declaraba como objeto y no lo era: el modelo es
     * `@prop({default: [], type: PublicationErrorClass}) publication_errors[]`. Con el tipo
     * antiguo, un `if (publication.publication_errors.code === 940)` compilaba y no se cumplia
     * nunca.
     */
    it("dan `publication_errors` como lista", () => {
        expectTypeOf<Publication["publication_errors"]>().toExtend<{ code: number }[]>();
    });

    /**
     * `files` viene POBLADO en todas las respuestas (el servidor hace `populate("files")` en las
     * seis rutas). Identificadores es lo que se manda, no lo que se recibe.
     */
    it("dan los ficheros de una publicacion resueltos, no como identificadores", () => {
        expectTypeOf<Publication["files"]>().toEqualTypeOf<Upload[]>();
        expectTypeOf<PublicationInput["files"]>().toExtend<string[] | undefined>();
    });

    /**
     * `id_account` cambia de forma segun la operacion, y el tipo lo dice en vez de taparlo. Los
     * dos ayudantes son la salida para no escribir el `typeof` en cada sitio.
     */
    it("admiten `id_account` de las dos formas en que la API lo manda", () => {
        const listada = { ...publicacion, id_account: cuenta._id };
        const leida = { ...publicacion, id_account: cuenta };

        expect(accountId(listada)).toBe(cuenta._id);
        expect(accountId(leida)).toBe(cuenta._id);
        expect(account(listada)).toBeUndefined();
        expect(account(leida)).toEqual(cuenta);
    });

    /**
     * Lo mismo con `id_publication`, que ademas puede FALTAR: la resena de una ficha de Google
     * Business y el post que no salio de PlanVortex no tienen publicacion detras.
     */
    it("admiten `id_publication` poblada, como cadena o ausente", () => {
        expect(publicationId({ id_publication: publicacion._id })).toBe(publicacion._id);
        expect(publicationId({ id_publication: publicacion })).toBe(publicacion._id);
        expect(publicationId({})).toBeUndefined();
        expect(publication({ id_publication: publicacion._id })).toBeUndefined();
        expect(publication({ id_publication: publicacion })).toEqual(publicacion);
        expect(publication({})).toBeUndefined();
    });

    it("no inventan contacto ni ficheros en un mensaje que no los trae", () => {
        const vacio = { message_options: {} } as Pick<Message, "message_options">;
        const fichero = { _id: "66d04a6a427f4c43b9d97f70" } as Upload;
        const mixto = { message_options: { files: ["66d04a6a427f4c43b9d97f71", fichero] } } as Pick<
            Message,
            "message_options"
        >;

        expect(messageContactId({})).toBeUndefined();
        expect(messageContact({})).toBeUndefined();
        expect(messageFiles(vacio)).toEqual([]);
        expect(messageFileIds(vacio)).toEqual([]);
        expect(messageFiles(mixto)).toEqual([fichero]);
        expect(messageFileIds(mixto)).toEqual(["66d04a6a427f4c43b9d97f71", fichero._id]);
    });
});

/**
 * Telegram, que es la red que este paquete puede quedarse sin conocer SIN ROMPERSE.
 *
 * Es la trampa de la fase 10 del roadmap: los tipos salen de una copia commiteada del OpenAPI, y
 * `SocialNetwork` es una enumeracion ABIERTA, asi que `"telegram"` compila igual con el spec viejo
 * — sin error, sin aviso, sin autocompletado—. Lo unico que se estrecha de verdad son las uniones
 * CERRADAS que cuelgan del spec, y son las que se fijan aqui: si alguien toca el spec y no corre
 * `npm run generate`, esto se pone rojo. `openapi_freshness.test.ts` mira lo mismo un piso mas
 * arriba, pero se salta entero cuando PlanVortexHome no esta al lado.
 */
describe("la undecima red vive en las uniones cerradas, no en las abiertas", () => {
    it("autocompleta `telegram` donde la enumeracion es abierta", () => {
        expectTypeOf<SocialNetwork>().extract<"telegram">().toEqualTypeOf<"telegram">();
        expectTypeOf<CommentNetwork>().extract<"telegram">().toEqualTypeOf<"telegram">();
    });

    /**
     * `authorization.type` es la union cerrada que de verdad importa, y encima es CONTRATO NUEVO:
     * Telegram no se autoriza con una redireccion. Quien ramifique con un `if/else` de dos ramas
     * manda a su usuario a un chat del que no vuelve nadie, asi que el tercer valor tiene que
     * existir en el tipo para que su `switch` deje de ser exhaustivo y el compilador se lo diga.
     */
    it("declara el tercer tipo de autorizacion, con los dos campos del bot", () => {
        const telegram: SocialAuthorizationMethod = {
            type: "telegram_bot",
            bot_username: "PlanVortexBot",
            add_to_group_link: "https://t.me/PlanVortexBot?startgroup=true&admin=delete_messages",
        };

        expect(telegram.type).toBe("telegram_bot");
        expectTypeOf<SocialAuthorizationMethod["type"]>().toEqualTypeOf<
            "redirect" | "meta_embedded_signup" | "telegram_bot"
        >();
    });

    /** La red publica, asi que el `social_network` del cuerpo de publicar tiene que aceptarla. */
    it("la admite en el cuerpo cerrado de publicar del spec", () => {
        expectTypeOf<OpenApiComponents["schemas"]["PublicationsPublicationInput"]["social_network"]>()
            .extract<"telegram">()
            .toEqualTypeOf<"telegram">();
    });

    /** Y en el catalogo de redes con comentarios, que es la otra union cerrada del spec. */
    it("la admite en la lista cerrada de redes con comentarios del spec", () => {
        expectTypeOf<OpenApiComponents["schemas"]["CommentsCommentNetworkName"]>()
            .extract<"telegram">()
            .toEqualTypeOf<"telegram">();
    });

    /**
     * Y NO esta en los canales de contacto, que es lo contrario de un olvido: esta red no tiene
     * mensajes directos, y meterla ahi prometeria una bandeja de chat que no existe.
     */
    it("no esta entre los canales de un contacto: Telegram no tiene mensajes directos", () => {
        expectTypeOf<OpenApiComponents["schemas"]["ContactChannel"]>().extract<"telegram">().toBeNever();
    });
});

/**
 * TikTok tiene comentarios desde la fase 42 del roadmap del servidor, pero por CUENTA: hacen falta
 * una cuenta Business y una segunda autorizacion que se activa en el panel. La red entra en la
 * union cerrada; lo que dice si una cuenta concreta los tiene es `extra_data.tiktok_business`.
 */
describe("TikTok tiene comentarios, cuenta a cuenta", () => {
    it("esta en la lista cerrada de redes con comentarios", () => {
        expectTypeOf<OpenApiComponents["schemas"]["CommentsCommentNetworkName"]>()
            .extract<"tiktok">()
            .toEqualTypeOf<"tiktok">();
        expectTypeOf<CommentNetwork>().extract<"tiktok">().toEqualTypeOf<"tiktok">();
    });

    it("la cuenta dice si los tiene activos, y con que error", () => {
        const conComentarios: Account = {
            ...cuenta,
            social_network: "tiktok",
            extra_data: {
                tiktok_business: {
                    username: "panaderia",
                    connected_at: "2026-11-19T09:00:00.000Z",
                    comments: true,
                    messages: false,
                },
            },
        };
        expect(conComentarios.extra_data?.tiktok_business?.comments).toBe(true);
        type Estado = NonNullable<NonNullable<Account["extra_data"]>["tiktok_business"]>;
        expectTypeOf<Estado["comments"]>().toEqualTypeOf<boolean | undefined>();
        expectTypeOf<Estado["error_code"]>().toEqualTypeOf<number | undefined>();
    });
});

/**
 * Pinterest, la decimocuarta, es el caso simetrico de Google Business: PUBLICA y no tiene
 * comentarios — la API de Pinterest no deja leer los de un pin—. Es la primera red que entra en
 * las uniones de publicar y NO en la de comentarios, y por eso es la prueba de verdad de que las
 * dos listas son independientes. Meterla en la de comentarios prometeria una bandeja que no existe.
 */
describe("la decimocuarta red publica y no comenta", () => {
    it("autocompleta `pinterest` como red y la admite en el cuerpo de publicar", () => {
        expectTypeOf<SocialNetwork>().extract<"pinterest">().toEqualTypeOf<"pinterest">();
        expectTypeOf<OpenApiComponents["schemas"]["PublicationsPublicationInput"]["social_network"]>()
            .extract<"pinterest">()
            .toEqualTypeOf<"pinterest">();
    });

    it("no esta en la lista cerrada de redes con comentarios", () => {
        expectTypeOf<OpenApiComponents["schemas"]["CommentsCommentNetworkName"]>()
            .extract<"pinterest">()
            .toBeNever();
    });

    /**
     * El tablero y el enlace son campos de la publicacion, y el tablero tambien del plan de IA. Que
     * el id sea `string` es lo que importa: un `number` perderia digitos de un id de Pinterest.
     */
    it("lleva el tablero y el enlace en la publicacion y el tablero por cuenta en el plan", () => {
        const pin: PublicationInput = {
            social_network: "pinterest",
            text: "La receta, paso a paso",
            destination: { id: "1123581321345589144", name: "Recetas" },
            link: "https://panaderia.example/centeno",
        };
        const plan: AiPlanCreateRequest = {
            prompt: "Recetas de otono",
            accounts: [cuenta._id],
            destinations: [{ id_account: cuenta._id, destination: { id: "1123581321345589144" } }],
            options: { link: "https://panaderia.example/otono" },
        };

        expect(pin.destination?.id).toBe(plan.destinations?.[0]?.destination.id);
        expectTypeOf<NonNullable<PublicationInput["destination"]>["id"]>().toEqualTypeOf<
            string | undefined
        >();
    });
});

/**
 * Las etiquetas de una publicacion (grupo, origen y texto hecho con IA). El origen es ABIERTO como
 * las redes: el dia que PlanVortex cree publicaciones desde otro sitio, esto tiene que compilar.
 */
describe("el grupo, el origen y el texto hecho con IA", () => {
    it("manda un grupo por nombre, por id o null, y recibe uno con los dos", () => {
        const porNombre: PublicationInput = { social_network: "linkedin", group: { name: "Enero" } };
        const leido: PublicationGroupRef = { _id: cuenta._id, name: "Enero" };
        const porId: PublicationInput = { social_network: "linkedin", group: leido };
        const fuera: Partial<PublicationInput> = { group: null, written_with_assistant: null };

        expect(porNombre.group?.name).toBe(porId.group?.name);
        expect(fuera.group).toBeNull();
        expectTypeOf<Publication["group"]>().toEqualTypeOf<PublicationGroupRef | undefined>();
    });

    it("admite una superficie que este paquete no conoce y conserva las que si", () => {
        const origen: PublicationOrigin = { surface: "una_que_no_existe", agent: "claude" };

        expect(origen.surface).toBe("una_que_no_existe");
        expectTypeOf<Publication["origin"]>().toEqualTypeOf<PublicationOrigin | undefined>();
        expectTypeOf<OpenApiComponents["schemas"]["PublicationOrigin"]["surface"]>()
            .extract<"mcp_hosted">()
            .toEqualTypeOf<"mcp_hosted">();
    });
});

/**
 * Las plantillas del planificador, que son la otra clase de tipo que este paquete puede quedarse
 * sin conocer sin romperse — y la clase que MAS caro sale copiar, porque lleva precios dentro.
 *
 * `PlannerTemplateName` se declara ABIERTA a proposito, por lo mismo que `SocialNetwork`: la lista
 * crece (la siguiente ya esta nombrada en el roadmap, la fuente desde una integracion) y una
 * plantilla nueva en el servidor no puede dejar de compilar el codigo de nadie. Lo que si tiene que
 * seguir siendo exacto es lo que cuelga del spec, y es lo que se fija aqui.
 */
describe("las plantillas del planificador", () => {
    it("autocompletan las cinco y admiten una que este paquete todavia no conoce", () => {
        const conocida: PlannerTemplateName = "from_catalog";
        const nueva: PlannerTemplateName = "from_rss_todavia_no_existe";

        expect([conocida, nueva]).toHaveLength(2);
        expectTypeOf<PlannerTemplateName>().extract<"campaign">().toEqualTypeOf<"campaign">();
    });

    /**
     * Al CREAR el plan la union si es cerrada, y tiene que serlo: mandar una plantilla que el
     * servidor no conoce es un 2111, asi que aqui el compilador puede evitarselo a quien escribe.
     */
    it("cierran la union al crear un plan, que es donde el servidor contesta 2111", () => {
        expectTypeOf<AiPlanCreateRequest["template"]>().toEqualTypeOf<
            "standard" | "from_images" | "from_text" | "from_catalog" | "campaign" | undefined
        >();
    });

    /**
     * Las cinco fuentes viven en UN tipo con todo opcional, no en cinco. Es lo que dice el spec y es
     * deliberado: una union discriminada obligaria a que el campo discriminante fuese `template`,
     * que viaja FUERA de `source`, y TypeScript no puede estrechar un objeto por un hermano suyo.
     */
    it("admiten la forma de cada plantilla en un solo `source`", () => {
        const imagenes: AiPlanSourceInput = {
            images: [{ id_upload: "66d04a6a427f4c43b9d97f70", description: "La hogaza saliendo del horno" }],
        };
        const texto: AiPlanSourceInput = { url: "https://ejemplo.test/articulo" };
        const catalogo: AiPlanSourceInput = {
            id_account_catalog: cuenta._id,
            product_catalog_id: "1234567890",
            products: ["p1", "p2"],
        };
        //Un DIA DE CALENDARIO, nunca un instante ISO: `2026-09-15T00:00:00Z` es el 14 por la tarde
        //en Nueva York, o sea un dia entero de desfase en una cuenta atras y sin error en ninguna
        //parte.
        const campana: AiPlanSourceInput = { event_name: "Apertura del local", event_date: "2026-09-15" };

        expect([imagenes, texto, catalogo, campana]).toHaveLength(4);
        expectTypeOf<NonNullable<AiPlanSourceInput["images"]>[number]>().toExtend<{
            id_upload: string;
            description: string;
        }>();
    });

    /** El aviso 2117 es un `warnings` del plan, no un error de la respuesta: el plan se genero bien. */
    it("dejan el 2117 dentro del plan y no en el error", () => {
        expectTypeOf<AiPlan["warnings"]>().toExtend<AiPlanNotice[] | undefined>();
        expectTypeOf<AiPlanNotice>().toExtend<{ code: number; message: string }>();
    });

    /** Y la ficha del catalogo, que es de donde salen los costes y los campos del paso de fuente. */
    it("publican su ficha con los costes y los campos", () => {
        expectTypeOf<PlannerTemplate>().not.toBeAny();
        expectTypeOf<PlannerTemplate>().toHaveProperty("orchestration_cost");
        expectTypeOf<PlannerTemplate>().toHaveProperty("orchestration_cost_per_source_item");
        expectTypeOf<PlannerTemplate>().toHaveProperty("generates_images");
        expectTypeOf<PlannerTemplate>().toHaveProperty("max_source_items");
        expectTypeOf<PlannerTemplate>().toHaveProperty("source_requires_any");
        //`max` y `min` van en las unidades del campo: caracteres, elementos, o DIAS en una fecha.
        expectTypeOf<PlannerTemplateField>().toHaveProperty("max");
        expectTypeOf<PlannerTemplateField>().toHaveProperty("min");
        expectTypeOf<PlannerTemplateFieldType>()
            .extract<"uploads_with_description">()
            .toEqualTypeOf<"uploads_with_description">();
    });
});
