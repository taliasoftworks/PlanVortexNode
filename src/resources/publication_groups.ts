/**
 * Grupos de publicaciones: un nombre que juntan varias, para medirlas por separado del resto.
 *
 * LO QUE HAY QUE SABER ANTES DE LLAMAR A NADA DE AQUÍ:
 *
 *  - **Aquí no se crean.** Un grupo nace al mandar `group: { name }` en `publications.create()` o en
 *    `publications.update()`, y por eso no hay un `create()`: la API no tiene esa ruta.
 *  - **El nombre es único en la organización sin mirar mayúsculas ni espacios de más**, y tiene 80
 *    caracteres como mucho. `January launch` y `JANUARY  LAUNCH` son el mismo grupo.
 *  - **Un grupo no es un plan de IA** (`pv.aiPlans`): no tiene prompt, ni semana, ni gasta créditos.
 *  - **Borrar un grupo no borra sus publicaciones**: se quedan sin grupo.
 */
import { Resource, requireId } from "./base.js";
import type { RequestOptions, SuccessResponse } from "./base.js";
import type { PageOptions } from "../core/pagination.js";
import { iteratePages } from "../core/pagination.js";
import type {
    Paginated,
    PublicationGroup,
    PublicationGroupResults,
    PublicationGroupResultsSort,
    SocialNetwork,
} from "../types.js";
import type { RangeOptions } from "./dashboard.js";

export interface PublicationGroupListOptions extends PageOptions {
    /** Sólo los grupos cuyo nombre contiene este texto. */
    search?: string | undefined;
}

export interface PublicationGroupResultsOptions extends RangeOptions, PageOptions {
    /** Sólo estos grupos, por su `_id`, y ningún plan de IA. Sin fechas, cada uno se mide entero. */
    group?: readonly string[] | undefined;
    /** Cuenta sólo lo publicado en estas redes, en los grupos y en los planes de IA. */
    social_network?: readonly SocialNetwork[] | undefined;
    /** Por defecto `engagement_per_publication`, y siempre de más a menos. */
    sort?: PublicationGroupResultsSort | undefined;
}

export class PublicationGroupsResource extends Resource {
    /**
     * Los grupos de una organización, cada uno con cuántas publicaciones tiene.
     *
     * Para leer las publicaciones de uno, `publications.list()` con su identificador:
     *
     * ```ts
     * const { data: groups } = await pv.publicationGroups.list(orgId, { search: "launch" });
     * const { data } = await pv.publications.list(orgId, { group: [groups[0]._id] });
     * ```
     */
    async list(
        idOrganization: string,
        options: PublicationGroupListOptions & RequestOptions = {},
    ): Promise<Paginated<PublicationGroup>> {
        return this.getList<PublicationGroup>(
            this.path(idOrganization),
            "groups",
            { offset: options.offset, limit: options.limit, search: options.search },
            options,
        );
    }

    /** Los grupos de una organización, encadenando páginas. */
    iterate(
        idOrganization: string,
        options: PublicationGroupListOptions & RequestOptions = {},
    ): AsyncGenerator<PublicationGroup> {
        return iteratePages<PublicationGroup>(
            (page) => this.list(idOrganization, { ...options, ...page }),
            options,
        );
    }

    /**
     * Qué rindió cada grupo con lo que publicó, y los planes de IA en la misma lista: la respuesta a
     * «¿qué funcionó mejor?» y a «¿cómo fue el lanzamiento de enero?». Pide `publications:read` **y**
     * `publication_stats:read`, y los planes salen sólo con `ai_plans:read`.
     *
     * Lo que sorprende:
     *
     *  - **Con fechas, de cada grupo cuenta sólo lo que publicó en ellas**, y sin fechas ni `group` son
     *    los últimos 30 días. El que no publicó nada en esos días no sale.
     *  - **Con `group` y sin fechas, el grupo se mide ENTERO**, sea de cuando sea, y `range` va de su
     *    primera publicación a la última. Sale aunque no haya publicado nada todavía.
     *  - **El orden por defecto es interacciones por publicación medida**, no el total, y sólo compiten
     *    los que traen `ranked: true`; los demás van detrás.
     *  - **No hay un total de todas las filas**: una publicación de un plan puede estar además en un
     *    grupo, y se contaría dos veces.
     *
     * No envuelve la respuesta en un `Paginated`: además de la página trae `range` y `sort`.
     *
     * ```ts
     * const { groups } = await pv.publicationGroups.results(orgId, { from_date: "2026-12-01T00:00:00Z" });
     * const best = groups.find((group) => group.ranked);
     *
     * const launch = await pv.publicationGroups.results(orgId, { group: [groupId] });
     * launch.groups[0]?.engagement_vs_average; // 1.6: un 60 % más que tus publicaciones habituales
     * ```
     */
    async results(
        idOrganization: string,
        options: PublicationGroupResultsOptions & RequestOptions = {},
    ): Promise<PublicationGroupResults> {
        return this.httpGet<PublicationGroupResults>(
            `${this.path(idOrganization)}/results`,
            {
                from_date: options.from_date,
                to_date: options.to_date,
                group: options.group,
                social_network: options.social_network,
                sort: options.sort,
                limit: options.limit,
                offset: options.offset,
            },
            options,
        );
    }

    /**
     * Cambia el nombre de un grupo, también en las publicaciones que ya lo llevan.
     *
     * Con el nombre de otro grupo no los junta: es un 2512, con el `_id` y el `name` del que ya lo
     * tiene en `data`.
     */
    async update(
        idOrganization: string,
        idGroup: string,
        body: { name: string },
        options: RequestOptions = {},
    ): Promise<PublicationGroup> {
        return this.putOne<PublicationGroup>(this.path(idOrganization, idGroup), "group", body, options);
    }

    /** Borra el grupo. Sus publicaciones se quedan, sin grupo. */
    async remove(idOrganization: string, idGroup: string, options: RequestOptions = {}): Promise<void> {
        await this.httpDelete<SuccessResponse>(this.path(idOrganization, idGroup), undefined, options);
    }

    private path(idOrganization: string, idGroup?: string): string {
        const base = `/organizations/${requireId(idOrganization, "idOrganization")}/publication_groups`;
        return idGroup === undefined ? base : `${base}/${requireId(idGroup, "idGroup")}`;
    }
}
