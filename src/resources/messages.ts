/**
 * Mensajería: el buzón privado de la marca, conversación a conversación.
 *
 * LO QUE HAY QUE SABER ANTES DE LLAMAR A NADA DE AQUÍ:
 *
 *  - **No todas las redes tienen chat.** LinkedIn, X, TikTok, Bluesky, Discord y Telegram no, y
 *    Google Business tampoco: en esas la API devuelve el error 1502. Quien manda es `messages` en
 *    `pv.catalog.socialCapabilities()`.
 *  - **Funciona en todos los planes, el gratuito incluido.** En el gratuito, `send()` sólo contesta a
 *    quien ya escribió a esa cuenta (empezar una conversación o mandar una plantilla da el 516 con
 *    `data.reason`: `start_conversation` o `template`) y gasta una respuesta del cupo del mes, que
 *    comparte con los comentarios (pasado él, el 515 con `used`, `limit` y `resets_at` en `data`).
 *    Gestionar plantillas exige plan de pago.
 *  - **La primera lectura de una cuenta es lenta.** Si en la base de datos no hay nada, el servidor
 *    baja las conversaciones de la red antes de contestar. La segunda ya sale de Mongo.
 *  - **Leer un hilo lo marca como leído EN PLANVORTEX**, y sólo en la primera página
 *    (`offset: 0`). No es un efecto secundario que se pueda apagar: es lo que hace bajar el
 *    contador de sin leer. **La red no se entera**: el contacto sigue viendo sus mensajes sin leer
 *    hasta que alguien llama a {@link MessagesResource.markConversationRead} o le contesta.
 *  - **La dirección de un mensaje no es un campo**: se deduce de cuál de los dos contactos trae.
 *    Para eso están `messageDirection`, `messageContact` y `messageContactId`.
 *  - **Un archivo, solo en Messenger, Instagram y WhatsApp**, y uno por mensaje:
 *    {@link MessagesResource.sendFile}. Lo que admite cada una está en `messages` de
 *    `pv.catalog.socialReplyAttachments()`; Bluesky no admite ninguno (1518).
 *  - **WhatsApp tiene una ventana de 24 horas.** Pasada la última respuesta del contacto sólo se
 *    admite una plantilla; un `simple_message` fuera de esa ventana lo rechaza el servidor.
 *  - **Las plantillas son de WhatsApp y de nadie más.** En el resto de redes el SDK ni siquiera
 *    está implementado, así que lo que vuelve es un 500 con `code: 500` — no el 1502 que cabría
 *    esperar (§ {@link MessagesResource.templates}).
 */
import { Resource, fileIndex, requireId } from "./base.js";
import type { DownloadedFile, RequestOptions, SuccessResponse } from "./base.js";
import { assertOneAttachment, buildFileForm } from "../core/files.js";
import type { AttachmentInput } from "../core/files.js";
import type { PageOptions } from "../core/pagination.js";
import { iteratePages, unwrapOne } from "../core/pagination.js";
import type {
    Conversation,
    ConversationRead,
    ConversationTotals,
    Message,
    MessageInput,
    MessageTemplate,
    Paginated,
    SentMessages,
} from "../types.js";

/** Cómo se agrupa la serie de {@link MessagesResource.conversationTotals}. */
export type ConversationGroupBy = "day" | "month" | "year";

export interface ConversationTotalsOptions {
    /** Por defecto, el principio del mes en curso. */
    from_date?: Date | string | undefined;
    /** Por defecto, el final del mes en curso. */
    to_date?: Date | string | undefined;
    /**
     * Sin esto llega un `{total}` y con esto una serie `{stats, group}`. Son dos respuestas
     * distintas, no una con campos de más.
     */
    group_by?: ConversationGroupBy | undefined;
}

/**
 * Un mensaje con un archivo: el archivo ({@link AttachmentInput}) y, si quieres, un texto. En
 * WhatsApp el texto es el pie (hasta `caption_characters`); en Messenger e Instagram sale antes,
 * como mensaje propio.
 */
export type MessageFileInput = AttachmentInput & {
    text?: string | undefined;
};

/** Lo que devuelve crear una plantilla: lo que contestó la red, tal cual. */
export interface MessageTemplateResult {
    template: MessageTemplate;
}

export class MessagesResource extends Resource {
    /**
     * Las conversaciones de una cuenta: un contacto, la fecha del último mensaje y cuántos quedan
     * sin leer. Ordenadas por actividad, la más reciente primero.
     *
     * **La primera llamada de una cuenta puede tardar**: si no hay nada guardado, el servidor se
     * baja las conversaciones de la red y sus mensajes antes de contestar. Conviene subir el
     * `timeoutMs` de esa llamada.
     */
    async conversations(
        idOrganization: string,
        idAccount: string,
        options: PageOptions & RequestOptions = {},
    ): Promise<Paginated<Conversation>> {
        return this.getList<Conversation>(
            `${this.accountPath(idOrganization, idAccount)}/conversations`,
            "conversations",
            { offset: options.offset, limit: options.limit },
            options,
        );
    }

    /** Las conversaciones de una cuenta, encadenando páginas. */
    iterateConversations(
        idOrganization: string,
        idAccount: string,
        options: PageOptions & RequestOptions = {},
    ): AsyncGenerator<Conversation> {
        return iteratePages<Conversation>(
            (page) => this.conversations(idOrganization, idAccount, { ...options, ...page }),
            options,
        );
    }

    /**
     * Cuántas conversaciones hubo en un rango, en total o agrupadas por día, mes o año.
     *
     * **Una conversación es un contacto en un día**, no un hilo: la misma persona escribiendo el
     * lunes y el martes cuenta dos. Y `groupValue` es el NÚMERO que da Mongo (`$dayOfYear`,
     * `$month`, `$year`), no una fecha — con `group_by: "day"` dos años del mismo rango caen en el
     * mismo valor, así que el rango se acota antes de agrupar por día.
     *
     * Sin `idAccount` cuenta las de la organización entera.
     */
    async conversationTotals(
        idOrganization: string,
        options?: ConversationTotalsOptions & RequestOptions,
    ): Promise<ConversationTotals>;
    async conversationTotals(
        idOrganization: string,
        idAccount: string,
        options?: ConversationTotalsOptions & RequestOptions,
    ): Promise<ConversationTotals>;
    async conversationTotals(
        idOrganization: string,
        accountOrOptions?: string | (ConversationTotalsOptions & RequestOptions),
        maybeOptions: ConversationTotalsOptions & RequestOptions = {},
    ): Promise<ConversationTotals> {
        const byAccount = typeof accountOrOptions === "string";
        const options = byAccount ? maybeOptions : (accountOrOptions ?? {});
        const path = byAccount
            ? `${this.accountPath(idOrganization, accountOrOptions)}/conversations_total`
            : `/organizations/${requireId(idOrganization, "idOrganization")}/conversations_total`;

        return this.httpGet<ConversationTotals>(
            path,
            {
                from_date: options.from_date,
                to_date: options.to_date,
                group_by: options.group_by,
            },
            options,
        );
    }

    /**
     * El hilo con un contacto, del más reciente al más antiguo.
     *
     * **Pedir la primera página (`offset` 0 o sin `offset`) marca el hilo como leído en
     * PlanVortex.** Es lo que baja el contador de {@link unreadCount}; no hay forma de leerlo sin
     * marcarlo. **A la red no le dice nada**: para que el contacto vea que lo leíste, usa
     * {@link markConversationRead}.
     *
     * Aquí, y en el webhook, `contact_id`, `from_contact_id` y `message_options.files` vienen
     * POBLADOS. Usa `messageContact`, `messageContactId` y `messageFiles` en vez de asumirlo.
     */
    async list(
        idOrganization: string,
        idAccount: string,
        idContact: string,
        options: PageOptions & RequestOptions = {},
    ): Promise<Paginated<Message>> {
        return this.getList<Message>(
            this.threadPath(idOrganization, idAccount, idContact),
            "messages",
            { offset: options.offset, limit: options.limit },
            options,
        );
    }

    /**
     * El hilo con un contacto, encadenando páginas.
     *
     * Ojo: la primera página marca el hilo como leído, así que iterarlo entero lo marca también.
     */
    iterate(
        idOrganization: string,
        idAccount: string,
        idContact: string,
        options: PageOptions & RequestOptions = {},
    ): AsyncGenerator<Message> {
        return iteratePages<Message>(
            (page) => this.list(idOrganization, idAccount, idContact, { ...options, ...page }),
            options,
        );
    }

    /**
     * Manda un mensaje a un contacto.
     *
     * `simple_message` y `file_message` valen en todas las redes con chat; el resto son formas
     * propias de Meta o de WhatsApp y cada una exige su bloque en `message_options`
     * (`template_name` + `template_language`, `whatsappInteractive`, `metaElements`,
     * `metaQuickReplies`). El texto se valida contra `characters` de `pv.catalog.socialLimits()`,
     * que es el límite del CHAT y no el de una publicación.
     *
     * Un `file_message` lleva **un** archivo de la biblioteca en `message_options.files` (dos son un
     * 1509); para eso, y para mandar uno sin guardarlo, está {@link sendFile}, que además devuelve
     * los dos mensajes de Messenger e Instagram. En WhatsApp, fuera de la ventana de 24 horas, sólo
     * se admite una plantilla.
     *
     * **Contestar marca leído en la red lo que escribió el contacto**, justo antes de enviar, como
     * {@link markConversationRead}: ve los ticks azules y luego la respuesta. Si eso falla, el
     * mensaje sale igual.
     *
     * Si el cuerpo de la plantilla tiene variables, sus valores van en `template_parameters`, en
     * orden: el primero rellena `{{1}}`, el segundo `{{2}}`. Sin ellos WhatsApp rechaza la plantilla.
     * Un valor vacío, con saltos de línea, tabuladores o más de cuatro espacios seguidos es un 1511
     * con `data.index` apuntando al que falla. Sólo variables posicionales del cuerpo:
     *
     * ```ts
     * await pv.messages.send(orgId, accountId, contactId, {
     *     message_type: "template_message",
     *     message_options: {
     *         template_name: "recordatorio_cita",
     *         template_language: "es",
     *         template_parameters: ["María", "jueves 2 de octubre", "17:00"],
     *     },
     * });
     * ```
     *
     * `comment_message` y `publication_message` exigen `in_response_external_id`: el identificador
     * EN LA RED de lo que se responde —el `external_id` de un comentario, el `external_identifier`
     * de una publicación—, nunca un `_id` de PlanVortex, y error 1510 si falta. El endpoint no lo
     * leía del cuerpo hasta el 2026-08-24, lo que dejaba los dos tipos fuera del alcance de la API
     * pública; ya funcionan, y sólo en Facebook e Instagram: `comment_message` manda una respuesta
     * privada a un comentario público y `publication_message` adjunta el post como `MEDIA_SHARE`.
     *
     * ```ts
     * await pv.messages.send(orgId, accountId, contactId, {
     *     message_type: "simple_message",
     *     text: "Abrimos de 9 a 14",
     * });
     * ```
     */
    async send(
        idOrganization: string,
        idAccount: string,
        idContact: string,
        body: MessageInput,
        options: RequestOptions = {},
    ): Promise<Message> {
        return this.postOne<Message>(
            this.threadPath(idOrganization, idAccount, idContact),
            "message",
            body,
            options,
        );
    }

    /**
     * Manda un archivo a un contacto, con un texto si quieres: una foto, un vídeo o un PDF.
     *
     * El archivo sale de la biblioteca (`id_upload`) o se sube en la misma llamada (`file`: una ruta,
     * un `Buffer` o un `Blob`), y entonces **no se guarda**: va a la red y desaparece, aunque cuenta
     * para el tope de subida del día (815, que se devuelve si el archivo no llegó). Un PDF solo se
     * puede mandar así, porque la biblioteca no los guarda, y una foto HEIC de un iPhone sale como
     * JPEG.
     *
     * Hoy admiten archivos Messenger, Instagram y WhatsApp; lo que cada una acepta, por tipo y por
     * peso, está en `messages` de `pv.catalog.socialReplyAttachments()`, y el servidor lo comprueba
     * antes de llamar a la red: lo que no cabe es un 1518 con `data.reason` (`type`, `size` o
     * `files_not_supported`, que es lo que contesta Bluesky). Un `id_upload` de otra organización
     * es un 806.
     *
     * **El texto depende de la red.** En WhatsApp es el pie, hasta `caption_characters`. Messenger
     * e Instagram no juntan texto y archivo: el texto sale antes como mensaje propio, y por eso
     * vuelve `messages` con los dos (ver {@link SentMessages}). Cuenta como una respuesta del cupo,
     * no dos. Lo que se mandó queda en `message_options.files_urls` y se descarga de la red con
     * {@link downloadFile}, como uno que llegó.
     *
     * ```ts
     * // de la biblioteca
     * await pv.messages.sendFile(orgId, accountId, contactId, { id_upload: uploadId, text: "La carta de hoy" });
     * // del disco, sin guardarlo
     * const { message, messages } = await pv.messages.sendFile(orgId, accountId, contactId, {
     *     file: "./presupuesto.pdf",
     *     text: "Aquí tienes el presupuesto",
     * });
     * ```
     *
     * Un servidor anterior a diciembre de 2026 no acepta el archivo subido en la llamada; con uno
     * de la biblioteca, `messages` llega con solo `message`.
     */
    async sendFile(
        idOrganization: string,
        idAccount: string,
        idContact: string,
        input: MessageFileInput,
        options: RequestOptions = {},
    ): Promise<SentMessages> {
        assertOneAttachment(input);
        const path = this.threadPath(idOrganization, idAccount, idContact);
        const body =
            input.id_upload !== undefined
                ? {
                      message_type: "file_message",
                      ...(input.text === undefined ? {} : { text: input.text }),
                      message_options: { files: [requireId(input.id_upload, "id_upload")] },
                  }
                : await buildFileForm(input, { message_type: "file_message", text: input.text });

        const response = await this.httpPost<{ messages?: Message[] }>(path, body, options);
        const message = unwrapOne<Message>(response, "message");
        return { message, messages: Array.isArray(response.messages) ? response.messages : [message] };
    }

    /**
     * Marca la conversación como leída **en PlanVortex y en la red, y el contacto lo ve**: los
     * ticks azules en WhatsApp, el «Visto» en Messenger e Instagram, leída en la app de Bluesky.
     * Llámalo cuando una persona haya visto de verdad la conversación; leerla con {@link list} no
     * lo hace, y contestar con {@link send} lo hace solo.
     *
     * Marca el último mensaje del contacto y la red marca lo anterior. Repetirlo es gratis: si la
     * red ya lo tiene, no se le pide nada. `network_read` dice si la red la tiene por leída al
     * terminar (ver {@link ConversationRead}).
     *
     * ```ts
     * const { network_read } = await pv.messages.markConversationRead(orgId, accountId, contactId);
     * ```
     */
    async markConversationRead(
        idOrganization: string,
        idAccount: string,
        idContact: string,
        options: RequestOptions = {},
    ): Promise<ConversationRead> {
        return this.httpPost<ConversationRead>(
            `${this.threadPath(idOrganization, idAccount, idContact)}/read`,
            undefined,
            options,
        );
    }

    /** Cuántos mensajes quedan sin leer en la organización. Es el número del badge. */
    async unreadCount(idOrganization: string, options: RequestOptions = {}): Promise<number> {
        const response = await this.httpGet<{ total: number }>(
            `/organizations/${requireId(idOrganization, "idOrganization")}/unread_messages`,
            undefined,
            options,
        );
        return response.total;
    }

    /**
     * Borra TODOS los mensajes de una cuenta. No hay vuelta atrás y no hay confirmación.
     *
     * Los contactos se quedan: lo que se va son los mensajes.
     */
    async removeByAccount(
        idOrganization: string,
        idAccount: string,
        options: RequestOptions = {},
    ): Promise<void> {
        await this.httpDelete<SuccessResponse>(
            `${this.accountPath(idOrganization, idAccount)}/messages`,
            undefined,
            options,
        );
    }

    /**
     * Las plantillas de mensaje de la cuenta.
     *
     * **SÓLO WHATSAPP.** Ninguna otra red las implementa, y pedirlas en otra no devuelve el 1502 de
     * "esta red no tiene chat": el SDK lanza un error pelado y el manejador global lo convierte en
     * un **HTTP 500 con `code: 500`**. Comprueba que la cuenta es de WhatsApp antes de llamar.
     *
     * Lo que devuelve es lo que devuelve Meta, con sus nombres: `name`, `status`, `components` y
     * `language`. No se traduce a nada nuestro porque la plantilla que hay que nombrar al enviar es
     * la suya.
     */
    async templates(
        idOrganization: string,
        idAccount: string,
        options: PageOptions & RequestOptions = {},
    ): Promise<Paginated<MessageTemplate>> {
        return this.getList<MessageTemplate>(
            `${this.accountPath(idOrganization, idAccount)}/message_templates`,
            "templates",
            { offset: options.offset, limit: options.limit },
            options,
        );
    }

    /**
     * Crea una plantilla. **Sólo WhatsApp** (§ {@link templates}).
     *
     * El cuerpo va en el formato de Meta y se manda tal cual; una plantilla nueva nace en revisión
     * y no se puede usar hasta que Meta la aprueba.
     */
    async createTemplate(
        idOrganization: string,
        idAccount: string,
        template: MessageTemplate,
        options: RequestOptions = {},
    ): Promise<MessageTemplate> {
        const response = await this.httpPost<MessageTemplateResult>(
            `${this.accountPath(idOrganization, idAccount)}/message_templates`,
            template,
            options,
        );
        return response.template;
    }

    /**
     * Borra una plantilla. **Sólo WhatsApp** (§ {@link templates}).
     *
     * Hacen falta LAS DOS COSAS, el identificador y el nombre: Meta borra por nombre y usa el `id`
     * para desambiguar entre idiomas de la misma plantilla. Van en la query, no en el cuerpo.
     */
    async deleteTemplate(
        idOrganization: string,
        idAccount: string,
        templateId: string,
        templateName: string,
        options: RequestOptions = {},
    ): Promise<void> {
        await this.httpDelete<SuccessResponse>(
            `${this.accountPath(idOrganization, idAccount)}/message_templates`,
            { template_id: templateId, template_name: templateName },
            options,
        );
    }

    /**
     * Un archivo de un mensaje que llegó de la red (`message_options.files_urls[index]`): una foto,
     * un vídeo, una nota de voz, un documento o un sticker. PlanVortex no lo guarda: lo pide a la red
     * en ese momento y lo reenvía sin quedarse una copia.
     *
     * En WhatsApp es la ÚNICA forma de abrir un archivo: ninguno trae `url`, porque WhatsApp solo los
     * entrega con el token de la cuenta. En Instagram y Messenger hace falta cuando el `url` del CDN
     * de Meta caducó. WhatsApp suelta un archivo 7 días después de que llegara: a partir de ahí es un
     * error 1515. Un 1516 es que el mensaje no es de esa cuenta o no tiene archivo en esa posición.
     *
     * Un `disposition: "attachment"` es un documento que mandó alguien de fuera: no lo pintes dentro
     * de tus propias páginas.
     */
    async downloadFile(
        idOrganization: string,
        idAccount: string,
        idMessage: string,
        index: number,
        options: RequestOptions = {},
    ): Promise<DownloadedFile> {
        return this.downloadFile_(
            `${this.accountPath(idOrganization, idAccount)}/messages/${requireId(idMessage, "idMessage")}/files/${fileIndex(index)}`,
            options,
        );
    }

    private accountPath(idOrganization: string, idAccount: string): string {
        return `/organizations/${requireId(idOrganization, "idOrganization")}/accounts/${requireId(idAccount, "idAccount")}`;
    }

    private threadPath(idOrganization: string, idAccount: string, idContact: string): string {
        return `${this.accountPath(idOrganization, idAccount)}/messages/${requireId(idContact, "idContact")}`;
    }
}
