/**
 * Ficheros (capa 2). Aquí lo que se pin es el `multipart`, que es lo que nadie acierta a la
 * primera (§ trampa 10 del roadmap):
 *
 *  - El campo se llama `file` y no otra cosa: el servidor lo lee con `uploadMulter.single("file")`.
 *  - La parte lleva `content-type` propio, porque **de ahí saca el servidor `file_type` y
 *    `file_format`**. Un `application/octet-stream` —que es lo que pone un Blob sin tipo— se lleva
 *    un 805 con un JPEG perfectamente válido dentro.
 *  - La petición NO lleva un `content-type` escrito a mano: lo pone `FormData` con su `boundary`.
 *  - Una ruta en disco no se lee a memoria.
 */
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { guessContentType } from "../../src/index.js";
import type { LibraryUpload, UploadListOptions, UploadsFilter } from "../../src/index.js";
import { ContractHarness } from "../helpers/contract.js";
import { ORG_ID, PUBLICATION_ID, UPLOAD_ID, upload } from "../helpers/fixtures.js";

const api = new ContractHarness();
beforeAll(() => api.listen());
afterEach(() => api.reset());
afterAll(() => api.close());

/** Un fichero de verdad en disco: la ruta es el camino que no pasa el fichero por memoria. */
const directory = mkdtempSync(join(tmpdir(), "planvortex-uploads-"));
const imagePath = join(directory, "hogaza.jpg");
writeFileSync(imagePath, Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0]));
afterAll(() => rmSync(directory, { recursive: true, force: true }));

describe("uploads.create", () => {
    it("manda un multipart con el campo `file` y el tipo deducido de la extensión", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        const created = await pv.uploads.create(ORG_ID, { file: imagePath });

        expect(created._id).toBe(UPLOAD_ID);
        expect(calls[0]?.form).toEqual([
            { name: "file", filename: "hogaza.jpg", type: "image/jpeg", size: 8 },
        ]);
    });

    /** `FormData` pone el suyo con el `boundary`; escribirlo a mano rompe el multipart entero. */
    it("no escribe el content-type de la petición a mano", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        await pv.uploads.create(ORG_ID, { file: imagePath });

        expect(calls[0]?.headers.get("content-type")).toMatch(/^multipart\/form-data; boundary=/);
    });

    it("acepta un Buffer si se le da el nombre", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        await pv.uploads.create(ORG_ID, {
            file: Buffer.from([1, 2, 3]),
            filename: "portada.png",
        });

        expect(calls[0]?.form?.[0]).toMatchObject({ filename: "portada.png", type: "image/png", size: 3 });
    });

    it("se niega a subir un Buffer sin nombre en vez de inventarse uno", async () => {
        const pv = api.client();

        await expect(pv.uploads.create(ORG_ID, { file: Buffer.from([1]) })).rejects.toThrow(/filename/);
    });

    /**
     * Sin extensión conocida no hay tipo que deducir, y mandarlo mal es un 805 con un fichero
     * bueno dentro. Se corta aquí, con el nombre del fichero en el mensaje.
     */
    it("se niega a adivinar el tipo de una extensión que no conoce", async () => {
        const pv = api.client();

        await expect(
            pv.uploads.create(ORG_ID, { file: Buffer.from([1]), filename: "cosa.raw" }),
        ).rejects.toThrow(/contentType/);
    });

    it("deja forzar el tipo cuando el nombre miente", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        await pv.uploads.create(ORG_ID, {
            file: Buffer.from([1]),
            filename: "video",
            contentType: "video/mp4",
        });

        expect(calls[0]?.form?.[0]?.type).toBe("video/mp4");
    });

    /** HEIC entra por la puerta y lo convierte el SERVIDOR: la librería no toca los bytes. */
    it("manda un HEIC tal cual, que es lo que el servidor espera para convertirlo", () => {
        expect(guessContentType("foto.heic")).toBe("image/heic");
        expect(guessContentType("foto.HEIF")).toBe("image/heif");
    });
});

describe("uploads: el resto", () => {
    it("desenvuelve `{uploads, total}` y `{upload}`", async () => {
        api.mock("get", `/organizations/${ORG_ID}/uploads`, { uploads: [upload], total: 12 });
        api.mock("get", `/organizations/${ORG_ID}/uploads/${UPLOAD_ID}`, { upload });
        const pv = api.client();

        const page = await pv.uploads.list(ORG_ID, { limit: 10 });
        const one = await pv.uploads.get(ORG_ID, UPLOAD_ID);

        expect({ total: page.total, first: page.data[0]?._id }).toEqual({ total: 12, first: UPLOAD_ID });
        //Es la división real: el spec lo declaraba `integer` y 16:9 no es 1.
        expect(one.file_properties?.aspect_ratio?.value).toBe(1);
    });

    it("borra sin forzar por defecto y manda `forceDelete` cuando se pide", async () => {
        const soft = api.mock("delete", `/organizations/${ORG_ID}/uploads/${UPLOAD_ID}`, { success: true });
        const pv = api.client();

        await pv.uploads.remove(ORG_ID, UPLOAD_ID);
        await pv.uploads.remove(ORG_ID, UPLOAD_ID, { force: true });

        expect(soft.map((call) => call.query)).toEqual([{}, { forceDelete: ["true"] }]);
    });

    it("actualiza la portada por PUT", async () => {
        const calls = api.mock("put", `/organizations/${ORG_ID}/uploads/${UPLOAD_ID}`, { upload });
        const pv = api.client();

        await pv.uploads.update(ORG_ID, UPLOAD_ID, { cover_offset: 2500 });

        expect(calls[0]?.body).toEqual({ cover_offset: 2500 });
    });

    /**
     * Fase 39 del servidor: la marca de IA viaja como dos campos de texto del multipart. Sin ella
     * NO se manda nada, porque un `false` taparía la marca que traiga el propio fichero.
     */
    it("manda ai_generated y ai_tool en el multipart cuando se declaran", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        await pv.uploads.create(ORG_ID, { file: imagePath, ai_generated: true, ai_tool: "ElevenLabs" });

        expect(calls[0]?.form).toEqual([
            { name: "file", filename: "hogaza.jpg", type: "image/jpeg", size: 8 },
            { name: "ai_generated", value: "true" },
            { name: "ai_tool", value: "ElevenLabs" },
        ]);
    });

    it("manda `false` cuando se dice que no, y nada cuando no se dice", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        await pv.uploads.create(ORG_ID, { file: imagePath, ai_generated: false });
        await pv.uploads.create(ORG_ID, { file: imagePath });

        expect(calls[0]?.form?.map((part) => part.name)).toEqual(["file", "ai_generated"]);
        expect(calls[0]?.form?.[1]?.value).toBe("false");
        expect(calls[1]?.form?.map((part) => part.name)).toEqual(["file"]);
    });

    it("marca y desmarca un fichero ya subido por PUT", async () => {
        const calls = api.mock("put", `/organizations/${ORG_ID}/uploads/${UPLOAD_ID}`, { upload });
        const pv = api.client();

        await pv.uploads.update(ORG_ID, UPLOAD_ID, { ai_generated: true, ai_tool: "Suno" });
        await pv.uploads.update(ORG_ID, UPLOAD_ID, { ai_generated: false });

        expect(calls.map((call) => call.body)).toEqual([{ ai_generated: true, ai_tool: "Suno" }, { ai_generated: false }]);
    });

    it("la importación lleva la marca de la tanda y la de cada fichero", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads/import`, { uploads: [upload], errors: [] });
        const pv = api.client();

        await pv.uploads.import(ORG_ID, "int-1", [{ external_id: "drive-1", ai_generated: false }], { ai_generated: true, ai_tool: "Midjourney" });

        expect(calls[0]?.body).toEqual({
            id_integration: "int-1",
            files: [{ external_id: "drive-1", ai_generated: false }],
            ai_generated: true,
            ai_tool: "Midjourney",
        });
    });

    /**
     * La importación responde PARCIAL a propósito: de seis ficheros pueden entrar cuatro, y hay
     * que poder decir cuál falló. La librería no convierte `errors` en una excepción.
     */
    it("devuelve la importación parcial entera, sin convertir los fallos en excepción", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads/import`, {
            uploads: [upload],
            errors: [{ external_id: "drive-2", name: "memoria.gdoc", code: 2204, message: "No descargable" }],
        });
        const pv = api.client();

        const result = await pv.uploads.import(ORG_ID, "int-1", [
            { external_id: "drive-1", name: "hogaza.jpg" },
            { external_id: "drive-2", name: "memoria.gdoc" },
        ]);

        expect(result.uploads).toHaveLength(1);
        expect(result.errors[0]?.code).toBe(2204);
        expect(calls[0]?.body).toEqual({
            id_integration: "int-1",
            files: [
                { external_id: "drive-1", name: "hogaza.jpg" },
                { external_id: "drive-2", name: "memoria.gdoc" },
            ],
        });
    });

    /**
     * El Blob es la forma que llega de un `fetch` o de un formulario, y es la que más fácil manda
     * un `application/octet-stream`: un Blob construido sin `type` no tiene ninguno. El servidor
     * decide `file_type` y `file_format` por ahí, así que se deduce del nombre antes de mandar.
     */
    it("acepta un Blob y le deduce el tipo del nombre cuando el Blob no lo trae", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        await pv.uploads.create(ORG_ID, {
            file: new Blob([Buffer.from([1, 2, 3, 4])]),
            filename: "portada.png",
        });

        expect(calls[0]?.form?.[0]).toMatchObject({ filename: "portada.png", type: "image/png", size: 4 });
    });

    it("respeta el tipo que el propio Blob ya trae", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        await pv.uploads.create(ORG_ID, {
            file: new Blob([Buffer.from([1])], { type: "video/mp4" }),
            filename: "clip.mp4",
        });

        expect(calls[0]?.form?.[0]?.type).toBe("video/mp4");
    });

    it("un File lleva su propio nombre y no hace falta repetirlo", async () => {
        const calls = api.mock("post", `/organizations/${ORG_ID}/uploads`, { upload });
        const pv = api.client();

        await pv.uploads.create(ORG_ID, { file: new File([Buffer.from([1])], "hogaza.jpg") });

        expect(calls[0]?.form?.[0]).toMatchObject({ filename: "hogaza.jpg", type: "image/jpeg" });
    });

    it("se niega a subir un Blob sin nombre", async () => {
        const pv = api.client();

        await expect(pv.uploads.create(ORG_ID, { file: new Blob([Buffer.from([1])]) })).rejects.toThrow(
            /filename/,
        );
    });

    it("se niega cuando lo que se le pasa no es ni ruta, ni Buffer, ni Blob", async () => {
        const pv = api.client();

        await expect(
            pv.uploads.create(ORG_ID, { file: 42 as unknown as Buffer, filename: "cosa.png" }),
        ).rejects.toThrow(/ruta/);
    });

    it("se niega a adivinar el tipo de una RUTA sin extensión conocida", async () => {
        const pv = api.client();

        await expect(pv.uploads.create(ORG_ID, { file: join(directory, "sin-extension") })).rejects.toThrow(
            /contentType/,
        );
    });
});

/** Un fichero como sale del listado: cuántas publicaciones lo esperan y cuándo caduca. */
const libraryUpload: LibraryUpload = {
    ...upload,
    pending_publications: 0,
    cleanup_date: "2027-01-14T10:00:00.000Z",
};

describe("uploads.list: los filtros de la biblioteca", () => {
    const everything: Required<UploadListOptions> = {
        offset: 20,
        limit: 10,
        file_type: "video",
        q: "promo",
        older_than: 30,
        before: new Date("2026-11-01T00:00:00.000Z"),
        unused: true,
        ai_generated: false,
        min_size: 50_000_000,
        expires_within: 7,
        scope: "organization",
        sort: "cleanup_date",
        order: "asc",
    };

    it("manda cada filtro con su nombre, y una fecha en ISO", async () => {
        const calls = api.mock("get", `/organizations/${ORG_ID}/uploads`, { uploads: [libraryUpload], total: 1 });
        const pv = api.client();

        const page = await pv.uploads.list(ORG_ID, everything);

        expect(calls[0]?.query).toEqual({
            offset: ["20"],
            limit: ["10"],
            file_type: ["video"],
            q: ["promo"],
            older_than: ["30"],
            before: ["2026-11-01T00:00:00.000Z"],
            unused: ["true"],
            //Un `false` también es un filtro: los que NO están hechos con IA.
            ai_generated: ["false"],
            min_size: ["50000000"],
            expires_within: ["7"],
            scope: ["organization"],
            sort: ["cleanup_date"],
            order: ["asc"],
        });
        expect(page.data[0]?.pending_publications).toBe(0);
        expect(page.data[0]?.cleanup_date).toBe("2027-01-14T10:00:00.000Z");
    });

    /**
     * `list` nombra los parámetros uno a uno, así que un filtro nuevo del servidor no llegaría solo:
     * esto se pone rojo el día que el spec traiga uno que aquí no se manda.
     */
    it("no le falta ningún parámetro de los que documenta el spec", () => {
        const bundle = JSON.parse(
            readFileSync(new URL("../../openapi/planvortex.openapi.json", import.meta.url), "utf8"),
        ) as Bundle;
        const documented = bundle.paths["/organizations/{id_organization}/uploads"]?.get?.parameters ?? [];
        const names = documented
            .map((parameter) =>
                parameter.$ref
                    ? bundle.components.parameters[parameter.$ref.split("/").pop() ?? ""]
                    : parameter,
            )
            .filter((parameter) => parameter?.in === "query")
            .map((parameter) => parameter?.name);

        expect(names.sort()).toEqual(Object.keys(everything).sort());
    });

    it("un filtro sin valor es no filtrar", async () => {
        const calls = api.mock("get", `/organizations/${ORG_ID}/uploads`, { uploads: [], total: 0 });
        const pv = api.client();

        await pv.uploads.list(ORG_ID, { file_type: undefined, older_than: undefined, limit: 5 });

        expect(calls[0]?.query).toEqual({ limit: ["5"] });
    });

    it("al recorrer, los filtros van en todas las páginas", async () => {
        const calls = api.mockSequence("get", `/organizations/${ORG_ID}/uploads`, [
            { uploads: [libraryUpload, libraryUpload], total: 3 },
            { uploads: [libraryUpload], total: 3 },
        ]);
        const pv = api.client();

        const seen: LibraryUpload[] = [];
        for await (const file of pv.uploads.iterate(ORG_ID, { unused: true, sort: "size", limit: 2 })) {
            seen.push(file);
        }

        expect(seen).toHaveLength(3);
        expect(calls.map((call) => [call.query.unused, call.query.sort, call.query.offset])).toEqual([
            [["true"], ["size"], calls[0]?.query.offset],
            [["true"], ["size"], ["2"]],
        ]);
    });
});

describe("uploads: lo que usa un fichero y lo que ocupa la biblioteca", () => {
    /** La ficha trae las dos mitades en la misma respuesta: `get` da una y `publications` la otra. */
    it("get da el fichero y publications, las que lo esperan", async () => {
        const waiting = {
            _id: PUBLICATION_ID,
            state: "ready",
            social_network: "tiktok",
            publish_date: "2026-12-24T09:00:00.000Z",
        };
        const calls = api.mock("get", `/organizations/${ORG_ID}/uploads/${UPLOAD_ID}`, {
            upload: { ...upload, pending_publications: 1 },
            publications: [waiting],
        });
        const pv = api.client();

        const file = await pv.uploads.get(ORG_ID, UPLOAD_ID);
        const publications = await pv.uploads.publications(ORG_ID, UPLOAD_ID);

        expect(file.pending_publications).toBe(1);
        //En una publicación programada no caduca: no hay fecha, ni un `null` que parezca una.
        expect(file.cleanup_date).toBeUndefined();
        expect(publications).toEqual([waiting]);
        expect(calls).toHaveLength(2);
    });

    it("el resumen viene sin sobre y se devuelve entero", async () => {
        const summary = {
            organization: {
                bytes: 900,
                images: { bytes: 100, files: 2 },
                videos: { bytes: 700, files: 1 },
                covers: { bytes: 50, files: 1 },
                temporal: { bytes: 50, files: 1 },
            },
            pool: { used_bytes: 900, limit_bytes: 3_000_000_000 },
            retention_days: 60,
            expiring_soon: { count: 1, bytes: 750 },
            daily_upload: { used: 800, limit: 2_000_000_000, resets_at: "2026-12-16T23:00:00.000Z" },
        };
        const calls = api.mock("get", `/organizations/${ORG_ID}/uploads/summary`, summary);
        const pv = api.client();

        expect(await pv.uploads.summary(ORG_ID)).toEqual(summary);
        await pv.uploads.summary(ORG_ID, { scope: "mine" });

        expect(calls.map((call) => call.query)).toEqual([{}, { scope: ["mine"] }]);
    });
});

describe("uploads.bulkDelete", () => {
    const path = `/organizations/${ORG_ID}/uploads/bulk_delete`;
    const nothing = { dry_run: false, deleted: [], skipped: [], freed_bytes: 0, remaining: 0 };

    it("borra por ids, y lo que no se borra vuelve en skipped sin ser una excepción", async () => {
        const answer = {
            ...nothing,
            deleted: [UPLOAD_ID],
            skipped: [{ _id: "66d04a6a427f4c43b9d97f56", code: 808, publications: [PUBLICATION_ID] }],
            freed_bytes: 482_133,
        };
        const calls = api.mock("post", path, answer);
        const pv = api.client();

        const result = await pv.uploads.bulkDelete(ORG_ID, { ids: [UPLOAD_ID, "66d04a6a427f4c43b9d97f56"] });

        expect(calls[0]?.body).toEqual({ ids: [UPLOAD_ID, "66d04a6a427f4c43b9d97f56"] });
        expect(result).toEqual(answer);
    });

    it("con filter y dry_run manda el filtro tal cual, con la fecha en ISO", async () => {
        const calls = api.mock("post", path, { ...nothing, dry_run: true, deleted: [UPLOAD_ID], freed_bytes: 482_133 });
        const pv = api.client();

        const preview = await pv.uploads.bulkDelete(ORG_ID, {
            filter: { file_type: "video", before: new Date("2026-11-01T00:00:00.000Z"), unused: true, ai_generated: false },
            scope: "mine",
            dry_run: true,
        });

        expect(calls[0]?.body).toEqual({
            filter: { file_type: "video", before: "2026-11-01T00:00:00.000Z", unused: true, ai_generated: false },
            scope: "mine",
            dry_run: true,
        });
        expect(preview.dry_run).toBe(true);
        expect(preview.deleted).toEqual([UPLOAD_ID]);
    });

    /**
     * Un `undefined` no llega a viajar: el servidor recibiría el borrado sin ese filtro, no daría
     * ningún error y borraría de más. El resto sería un 813, y se corta igual para decir cuál es. No sale NINGUNA petición (no hay mock, y el banco falla con
     * la que no está declarada).
     */
    it.each([
        ["undefined", undefined],
        ["null", null],
        ["NaN", Number.NaN],
        ["una cadena vacía", ""],
        ["una cadena en blanco", "  "],
        ["una fecha inválida", new Date("ayer")],
    ])("no manda un borrado con un filtro que es %s", async (_name, value) => {
        const pv = api.client();
        const filter = { file_type: "video", before: value } as unknown as UploadsFilter;

        await expect(pv.uploads.bulkDelete(ORG_ID, { filter })).rejects.toThrow(/filter\.before/);
    });

    /** Ni siquiera para un ensayo: diría que va a borrar cosas que quien llama no ha pedido. */
    it("tampoco lo manda con dry_run", async () => {
        const pv = api.client();
        const filter = { older_than: undefined } as unknown as UploadsFilter;

        await expect(pv.uploads.bulkDelete(ORG_ID, { filter, dry_run: true })).rejects.toThrow(TypeError);
    });

    /** El 0 y el `false` son valores, no huecos. */
    it("deja pasar un 0 y un false", async () => {
        const calls = api.mock("post", path, nothing);
        const pv = api.client();

        await pv.uploads.bulkDelete(ORG_ID, { filter: { min_size: 0, ai_generated: false } });

        expect(calls[0]?.body).toEqual({ filter: { min_size: 0, ai_generated: false } });
    });
});

/** Las dos mitades del spec que hacen falta para saber qué parámetros admite el listado. */
interface SpecParameter {
    $ref?: string;
    name?: string;
    in?: string;
}
interface Bundle {
    paths: Record<string, { get?: { parameters?: SpecParameter[] } }>;
    components: { parameters: Record<string, SpecParameter> };
}
