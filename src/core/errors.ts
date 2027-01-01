/**
 * El catálogo de errores de PlanVortex, por rangos, y las clases que salen de él.
 *
 * LA REGLA, y no es negociable: **los errores se clasifican por `body.code`, nunca por el status
 * HTTP.** Todo error de dominio viaja con un 400 — un token caducado, una cuenta desconectada, el
 * cupo del plan agotado y un texto demasiado largo son los cuatro un 400. Sólo el 520 (permisos)
 * sale 401 y un fallo inesperado sale 500. Un `if (response.status === 401) refreshToken()` sería
 * un bug silencioso: los códigos de token, 501 y 522, viajan dentro de un 400.
 *
 * El catálogo del servidor crece cada mes, así que un código fuera de estos rangos NO es un error
 * del cliente: cae en la clase base con su `code` y su `message` intactos. Nunca se traga y nunca
 * se renombra.
 */

export type PlanVortexErrorRange = {
    /** Primer código del rango, incluido */
    from: number;
    /** Último código del rango, incluido */
    to: number;
    /** Qué familia de problemas es */
    family: string;
};

export const PLANVORTEX_ERROR_RANGES: readonly PlanVortexErrorRange[] = [
    //Hasta 548, no 544: la API publica se abrio a todos los planes y trajo dos codigos nuevos
    //—545 (ritmo por plan, que sale 429) y 546 (correo sin verificar al crear una app)—, y las
    //apps dos mas —547 (el identificador de una app no se cambia) y 548 (fallo al rotar el
    //secreto, que es justo lo que estreno `apps.rotateSecret`)—. Y hasta 554 desde que el selector
    //de cuentas puede ponerlo el integrador (549-554: el modo y su sesion de conexion). 555-557 son
    //las pruebas del webhook de una app desde el panel.
    { from: 500, to: 557, family: "auth" },
    { from: 601, to: 612, family: "user" },
    //716: la sesion de Bluesky la esta renovando otro proceso. Es temporal, y fuera de familia no
    //habia forma de saber que la respuesta es reintentar. 717: el numero de WhatsApp se desconecto de
    //la API desde la app. 718: la cuenta esta en pausa porque no cabe en el plan actual.
    { from: 700, to: 718, family: "account" },
    //811-812: la marca de IA de un fichero (fase 39 del servidor): desmarcar lo que genero el
    //planificador y una declaracion que no es ni true ni false. 813-814: un filtro de la biblioteca
    //que no vale y un borrado en lote que no dice que borrar. 815 es el TOPE DE SUBIDA DEL DIA: sale
    //429 con `Retry-After` hasta medianoche, y la respuesta es esperar, no borrar ficheros.
    { from: 800, to: 815, family: "file" },
    //El techo sube con el catalogo del servidor, y subir tarde no da un error: da un consejo
    //equivocado. Los codigos de Bluesky, Discord, Telegram y Threads (961-977) y los dos frenos
    //de ritmo de la fase de publicaciones ilimitadas (978, 979) nacieron por encima de 960 y
    //caian fuera de toda familia. Slack estreno el 980-986, que es el mismo caso otra vez, y
    //Pinterest el 987-996 — la tercera vez.
    { from: 900, to: 996, family: "publication" },
    { from: 1000, to: 1003, family: "general" },
    { from: 1100, to: 1111, family: "organization" },
    { from: 1200, to: 1207, family: "role" },
    //1308 es el tope de APPS del plan, que nacio al quitar el candado de precio de la API. 1309: el
    //cliente esta suspendido. 1310 y 1311 son de contratar y de bajar de plan, en el panel.
    { from: 1300, to: 1311, family: "plan_limit" },
    { from: 1400, to: 1408, family: "plan_limit" },
    //1513 y 1514 son las plantillas de WhatsApp: el formato que Meta rechazaria sin decir por que,
    //y Meta rechazandola al crearla. Nacieron por encima del techo, la cuarta vez que pasa. 1515 y
    //1516 son los archivos que llegan de la red: 1515 = la red ya no lo tiene (tambien en un
    //comentario), 1516 = ese mensaje o esa posicion no existen. 1517 = ese audio o video no se pudo
    //convertir con `playable` (el original sigue ahi sin el parametro): la quinta vez. 1518 = la red
    //no admite ese archivo ahi (tipo, peso, o ninguno), en un mensaje o en una respuesta: la sexta.
    { from: 1500, to: 1518, family: "messaging" },
    { from: 1600, to: 1601, family: "contact" },
    { from: 1900, to: 1906, family: "payment" },
    { from: 2000, to: 2099, family: "product" },
    { from: 2100, to: 2199, family: "ai_plan" },
    { from: 2200, to: 2299, family: "integration" },
    //Los COMENTARIOS siguen aquí porque sus 945-948 se llenaron, y van con ellos a `publication`:
    //el 2600 (esta cuenta no tiene bandeja, un perfil personal de LinkedIn) es la versión por
    //cuenta del 945, y separarlos daría dos clases para el mismo «aquí no hay comentarios».
    //Los campos de publicación que no cabían en los 9xx (2500-2507: visibilidad, niños, y lo que
    //exige la auditoría de TikTok). Casi todos viajan en `publication_errors`, pero el 2508 se
    //LANZA: `accounts.publishSettings()` en una red que no los tiene. 2509: la publicacion ha perdido
    //un fichero de la biblioteca, y reintentarla tal cual falla igual. 2510-2515, que tambien se
    //lanzan: los grupos de publicaciones, el filtro por origen y `written_with_assistant`.
    { from: 2500, to: 2599, family: "publication" },
    { from: 2600, to: 2699, family: "publication" },
    //Discord, lo que ya no cupo en los 955-960: los dos son de CONECTAR (2700 = la aplicacion no tiene
    //dada de alta la url de vuelta; 2701 = solo se conectan canales de texto).
    { from: 2700, to: 2799, family: "account" },
    //Los comentarios de TikTok, que van por otra API (TikTok API for Business) con su propia
    //credencial: 2804 = hay que volver a activarlos, 2805 = TikTok frena a la app (temporal),
    //2809 = TikTok mantiene oculto el comentario. Son comentarios, así que la misma familia.
    { from: 2800, to: 2899, family: "publication" },
] as const;

/**
 * El `code` que lleva un error que **no** trae código del servidor: un fallo de red, un timeout, un
 * 502 de un proxy con cuerpo HTML, o el propio constructor quejándose de la configuración.
 *
 * El servidor no emite nunca el 0, así que sirve de centinela sin pisar el catálogo. Cuál de esos
 * casos es se distingue por `family`: `connection`, `http`, `oauth`, `config` o `webhook`.
 */
export const NO_ERROR_CODE = 0;

/**
 * Los dos códigos que significan "tu token ya no sirve". Los dos llegan **dentro de un 400**, que es
 * justo por lo que existe esta constante: quien mire el status no los va a encontrar.
 *
 * El 520 (permisos) NO está aquí a propósito: sale 401, pero pedir un token nuevo no lo arregla — a
 * la app le faltan permisos, y con un token recién emitido le seguirán faltando.
 */
export const TOKEN_ERROR_CODES: readonly number[] = [501, 522];

/** Opciones de construcción de un error. Todas opcionales: un error siempre se puede construir. */
export interface PlanVortexErrorOptions {
    /** El `data` del cuerpo — lo que el servidor adjuntó con `.withData({...})`. `{}` si no vino nada. */
    data?: Record<string, unknown>;
    /** Status HTTP. `undefined` cuando la petición no llegó a tener respuesta. */
    status?: number;
    /** `x-request-id` de la respuesta, si el despliegue lo pone delante. */
    requestId?: string;
    /** Segundos de la cabecera `Retry-After`, cuando la hay. */
    retryAfter?: number;
    /** El error original (un `TypeError` de `fetch`, por ejemplo). */
    cause?: unknown;
    /**
     * Familia, sólo para los errores que NO salen del catálogo: `connection`, `http`, `oauth`,
     * `config` y `webhook`. Los de dominio la deducen de su `code` y no la pasan nunca.
     */
    family?: string;
}

/**
 * La base de todo lo que lanza esta librería.
 *
 * Un `catch (e) { if (e instanceof PlanVortexError) }` los coge todos: los de dominio, los de red y
 * los de configuración. Para afinar están las subclases y el `code`.
 */
export class PlanVortexError extends Error {
    /** El `code` del cuerpo, tal cual. {@link NO_ERROR_CODE} si el error no viene del catálogo. */
    readonly code: number;
    /** La familia del rango: `auth`, `publication`, `plan_limit`... Ver {@link PLANVORTEX_ERROR_RANGES}. */
    readonly family: string;
    /** El `data` del cuerpo. */
    readonly data: Record<string, unknown>;
    /** Status HTTP, o `undefined` si nunca hubo respuesta. */
    readonly status: number | undefined;
    /** `x-request-id`, si el despliegue lo pone. Hoy el servidor no lo emite; un proxy delante sí. */
    readonly requestId: string | undefined;
    /** Segundos que pidió esperar la cabecera `Retry-After`, si llegó. */
    readonly retryAfter: number | undefined;

    constructor(code: number, message: string, options: PlanVortexErrorOptions = {}) {
        super(message, options.cause === undefined ? undefined : { cause: options.cause });
        this.name = new.target.name;
        this.code = code;
        this.family = options.family ?? errorFamilyForCode(code) ?? "unknown";
        this.data = options.data ?? {};
        this.status = options.status;
        this.requestId = options.requestId;
        this.retryAfter = options.retryAfter;
    }
}

/** 500-557 — tokens, apps de cliente, permisos, sesiones de conexion. Incluye el 501 y el 522, los de token caducado. */
export class AuthError extends PlanVortexError {}
/** 601-612 — el usuario final. */
export class UserError extends PlanVortexError {}
/** 700-718 y 2700-2799 — cuentas sociales: desconectada, sin permisos en la red, sin refrescar, en
 * pausa porque no cabe en el plan (718), y las de conectar Discord (2700, 2701). */
export class AccountError extends PlanVortexError {}
/** 800-815 — ficheros: formato no admitido, demasiado grande, conversión fallida, la marca de IA
 * (811, 812), un filtro de la biblioteca que no vale (813, 814) y el tope de subida del día (815):
 * ése llega 429 con `retryAfter` hasta medianoche, y borrar ficheros no lo libera. */
export class FileError extends PlanVortexError {}
/** 900-996 — publicaciones, incluidos los límites por red (caracteres, imágenes, duración), los
 * dos frenos de ritmo —978 (demasiado rápido en esta cuenta) y 979 (tope diario de esa red)—, los
 * de Slack (980-986), que empiezan por el más común: 980, la app no está en el canal, y los de
 * Pinterest (987-996), que empiezan igual: 987, la publicación no dice en qué tablero va. Y uno
 * de ellos no es un fallo: el 991 es Pinterest frenando a la aplicación, sale 429 con
 * `Retry-After` y la respuesta es esperar. */
export class PublicationError extends PlanVortexError {}
/** 1100-1111 — organizaciones, y el token temporal atado a una sola de ellas (1101). */
export class OrganizationError extends PlanVortexError {}
/**
 * 1300-1311 y 1400-1408 — el cupo del plan, del cliente o de la organización.
 *
 * Es el error que un integrador **sí** quiere distinguir: no se arregla reintentando, se arregla
 * cambiando de plan. Por eso los dos rangos comparten clase.
 */
export class PlanLimitError extends PlanVortexError {}
/** 1500-1518 — conversaciones, mensajes, plantillas y sus archivos. */
export class MessagingError extends PlanVortexError {}
/** 1600-1601 — contactos. */
export class ContactError extends PlanVortexError {}
/** 2000-2099 — catálogos y productos (sólo páginas de Facebook). */
export class ProductError extends PlanVortexError {}
/** 2100-2199 — planes de publicaciones generados con IA. */
export class AiPlanError extends PlanVortexError {}
/** 2200-2299 — integraciones: Google Drive, RSS. */
export class IntegrationError extends PlanVortexError {}

/**
 * La petición no llegó a tener respuesta: DNS, conexión rechazada, socket cortado o timeout.
 *
 * No lleva código del catálogo porque el servidor nunca llegó a opinar.
 */
export class PlanVortexConnectionError extends PlanVortexError {
    /** `true` si lo que se agotó fue nuestro propio timeout, no la red. */
    readonly timeout: boolean;

    constructor(message: string, options: PlanVortexErrorOptions & { timeout?: boolean } = {}) {
        super(NO_ERROR_CODE, message, { ...options, family: "connection" });
        this.timeout = options.timeout ?? false;
    }
}

/**
 * `POST /oauth/token` rechazó las credenciales.
 *
 * Es el ÚNICO sitio del API con forma de error distinta: `{error, error_description}` de OAuth2, no
 * el `{code, message, data}` de todo lo demás. Y por eso el `code` es {@link NO_ERROR_CODE}: el
 * servidor tiene códigos para esto (538-541) pero **no los manda en el cuerpo**, así que ponerlos
 * aquí sería inventarse algo que nadie dijo. Lo que sí viaja es `oauthError`.
 */
export class PlanVortexAuthenticationError extends PlanVortexError {
    /** `invalid_client`, `invalid_request`, `unsupported_grant_type`, `slow_down` o `server_error`. */
    readonly oauthError: string;

    constructor(oauthError: string, description: string, options: PlanVortexErrorOptions = {}) {
        super(NO_ERROR_CODE, description, { ...options, family: "oauth" });
        this.oauthError = oauthError;
    }
}

/**
 * La librería está mal configurada y no ha llegado a salir de casa: sin credenciales, o instanciada
 * en un navegador (§ trampa 9 del roadmap).
 */
export class PlanVortexConfigError extends PlanVortexError {
    constructor(message: string) {
        super(NO_ERROR_CODE, message, { family: "config" });
    }
}

/** La familia a la que pertenece un código, o `undefined` si cae fuera del catálogo conocido. */
export function errorFamilyForCode(code: number): string | undefined {
    return PLANVORTEX_ERROR_RANGES.find((range) => code >= range.from && code <= range.to)?.family;
}

/**
 * Familia -> clase. Las que faltan —`general`, `role`, `payment` y cualquier rango nuevo— caen a
 * propósito en la clase base: existen en el servidor pero no son superficie de integración, y darles
 * clase propia sería prometer un `instanceof` que luego habría que mantener.
 */
const FAMILY_CLASSES: Record<string, typeof PlanVortexError> = {
    auth: AuthError,
    user: UserError,
    account: AccountError,
    file: FileError,
    publication: PublicationError,
    organization: OrganizationError,
    plan_limit: PlanLimitError,
    messaging: MessagingError,
    contact: ContactError,
    product: ProductError,
    ai_plan: AiPlanError,
    integration: IntegrationError,
};

/** El cuerpo de error del API: `{code, message, data}`. */
export interface ApiErrorBody {
    code: number;
    message?: string;
    data?: Record<string, unknown>;
}

function isApiErrorBody(body: unknown): body is ApiErrorBody {
    return typeof body === "object" && body !== null && typeof (body as ApiErrorBody).code === "number";
}

/**
 * Convierte una respuesta de error en la clase que le toca.
 *
 * Un cuerpo sin `code` —un 502 de un proxy, la página HTML de un balanceador— no es un error de
 * dominio: sale como clase base con `family: "http"` y el cuerpo entero en `data`, que es además lo
 * que necesita `auth.ts` para reconocer el `{error, error_description}` de OAuth2.
 */
export function createErrorFromResponse(input: {
    body: unknown;
    status: number;
    requestId?: string | undefined;
    retryAfter?: number | undefined;
}): PlanVortexError {
    const options: PlanVortexErrorOptions = {
        status: input.status,
        ...(input.requestId === undefined ? {} : { requestId: input.requestId }),
        ...(input.retryAfter === undefined ? {} : { retryAfter: input.retryAfter }),
    };

    if (isApiErrorBody(input.body)) {
        const family = errorFamilyForCode(input.body.code);
        const ErrorClass = (family === undefined ? undefined : FAMILY_CLASSES[family]) ?? PlanVortexError;
        return new ErrorClass(input.body.code, input.body.message ?? "PlanVortex error", {
            ...options,
            data: input.body.data ?? {},
        });
    }

    return new PlanVortexError(NO_ERROR_CODE, `HTTP ${input.status}`, {
        ...options,
        family: "http",
        data:
            typeof input.body === "object" && input.body !== null
                ? (input.body as Record<string, unknown>)
                : { body: input.body },
    });
}

/** ¿Es un error de esta librería? Útil en un `catch` donde no apetece importar la clase. */
export function isPlanVortexError(error: unknown): error is PlanVortexError {
    return error instanceof PlanVortexError;
}

/**
 * ¿Dice este error que el token ya no sirve? (los códigos 501 y 522, los dos dentro de un 400).
 *
 * Es lo que dispara el único reintento con token nuevo del cliente.
 */
export function isTokenError(error: unknown): boolean {
    return isPlanVortexError(error) && TOKEN_ERROR_CODES.includes(error.code);
}
