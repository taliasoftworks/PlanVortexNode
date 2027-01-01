/**
 * Grupos de publicaciones (capa 2): el nombre que juntan varias para medirlas por separado.
 *
 * Lo que se pin aquí es lo que no falla de forma ruidosa:
 *
 *  - El sobre de la lista es `{groups, total}`, no `{publication_groups, total}` como la ruta.
 *  - Renombrar es un `PUT` que devuelve `{group}`, y borrar, `{success}`.
 *  - **No hay `create()`**: la API no tiene esa ruta, un grupo nace al publicar.
 *  - `results` devuelve la respuesta entera, porque los días medidos y el orden no caben en una página.
 */
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { PublicationError } from "../../src/index.js";
import { ContractHarness } from "../helpers/contract.js";
import { GROUP_ID, ORG_ID, publicationGroup, publicationGroupResult } from "../helpers/fixtures.js";

const api = new ContractHarness();
beforeAll(() => api.listen());
afterEach(() => api.reset());
afterAll(() => api.close());

const LIST = `/organizations/${ORG_ID}/publication_groups`;
const ONE = `${LIST}/${GROUP_ID}`;
const RESULTS = `${LIST}/results`;

describe("publicationGroups", () => {
    it("list desenvuelve `{groups, total}` y manda la búsqueda y la página", async () => {
        const calls = api.mock("get", LIST, { groups: [publicationGroup], total: 1 });
        const pv = api.client();

        const page = await pv.publicationGroups.list(ORG_ID, { search: "launch", limit: 5, offset: 10 });

        expect(calls[0]?.query).toEqual({ search: ["launch"], limit: ["5"], offset: ["10"] });
        expect(page).toEqual({ data: [publicationGroup], total: 1 });
    });

    /** El `range` lo pone el servidor, y con un grupo entero es la única forma de saber qué midió. */
    it("results devuelve la respuesta entera, con los días que se han medido", async () => {
        const answer = {
            range: { from_date: "2026-01-08T09:00:00.000Z", to_date: "2026-01-20T09:00:00.000Z" },
            sort: "engagement_per_publication",
            groups: [publicationGroupResult],
            total: 1,
        };
        const calls = api.mock("get", RESULTS, answer);
        const pv = api.client();

        const results = await pv.publicationGroups.results(ORG_ID, { group: [GROUP_ID] });

        expect(calls[0]?.query).toEqual({ group: [GROUP_ID] });
        expect(results).toEqual(answer);
    });

    it("results repite los filtros de lista y manda las fechas en ISO", async () => {
        const calls = api.mock("get", RESULTS, { range: {}, sort: "reach", groups: [], total: 0 });
        const pv = api.client();

        await pv.publicationGroups.results(ORG_ID, {
            from_date: new Date("2026-12-01T00:00:00.000Z"),
            to_date: "2026-12-31T00:00:00.000Z",
            social_network: ["instagram", "linkedin"],
            sort: "reach",
            limit: 10,
            offset: 20,
        });

        expect(calls[0]?.query).toEqual({
            from_date: ["2026-12-01T00:00:00.000Z"],
            to_date: ["2026-12-31T00:00:00.000Z"],
            social_network: ["instagram", "linkedin"],
            sort: ["reach"],
            limit: ["10"],
            offset: ["20"],
        });
    });

    it("update renombra y devuelve el grupo", async () => {
        const calls = api.mock("put", ONE, { group: { ...publicationGroup, name: "Spring launch" } });
        const pv = api.client();

        const renamed = await pv.publicationGroups.update(ORG_ID, GROUP_ID, { name: "Spring launch" });

        expect(calls[0]?.body).toEqual({ name: "Spring launch" });
        expect(renamed.name).toBe("Spring launch");
    });

    /** No junta los dos grupos: dice cuál tiene ya ese nombre. */
    it("update con el nombre de otro grupo es un 2512 con el grupo que lo tiene", async () => {
        const other = { _id: "66d04a6a427f4c43b9d97f66", name: "Spring launch" };
        api.mock("put", ONE, { code: 2512, message: "Group name already in use", data: other }, 400);
        const pv = api.client();

        const failure = await pv.publicationGroups
            .update(ORG_ID, GROUP_ID, { name: "spring LAUNCH" })
            .catch((error: unknown) => error);

        expect(failure).toBeInstanceOf(PublicationError);
        expect(failure).toMatchObject({ code: 2512, data: other });
    });

    it("remove borra el grupo", async () => {
        const calls = api.mock("delete", ONE, { success: true });
        const pv = api.client();

        await expect(pv.publicationGroups.remove(ORG_ID, GROUP_ID)).resolves.toBeUndefined();
        expect(calls).toHaveLength(1);
    });

    it("sin identificador de grupo no sale ninguna petición", async () => {
        const pv = api.client();

        await expect(pv.publicationGroups.remove(ORG_ID, "")).rejects.toBeInstanceOf(TypeError);
    });
});
