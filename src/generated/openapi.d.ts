/**
 * GENERADO POR `npm run generate`. NO SE EDITA A MANO.
 *
 * Sale de `openapi/planvortex.openapi.json`, que a su vez sale de los `swagger/*-swagger.json`
 * de PlanVortexHome. Si algo de aqui no cuadra con la API, lo que hay que arreglar es el spec.
 *
 * Estos tipos son un DETALLE INTERNO: los nombres van prefijados por dominio para que el `Plan`
 * de un cliente y el de una organizacion no se pisen. La superficie publica del paquete son los
 * tipos con nombre legible de `src/types.ts`, que se construyen encima de estos.
 */

export interface paths {
    "/allowed_aspect_ratios": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List accepted aspect ratios
         * @description The crops each network accepts, as the numeric ratio used to validate and the label to show, side by side at the same index.
         *
         *     The keys are **not** always a network name: some networks have a different list per publication type, and those appear as `<network>_<type>` (`facebook_reels`, `facebook_stories`). A network missing from the map does not validate the ratio.
         */
        get: operations["getAllowedAspectRatios"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/allowed_social_messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * List networks with messages
         * @description The subset of `/social_networks` whose conversations can be read and answered from PlanVortex.
         *
         *     **It is a POST and it takes no body.** That is historical, not a design decision, and it is kept as it is because changing the verb would break every integration already calling it. Send an empty body.
         */
        post: operations["getAllowedSocialMessages"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/allowed_social_publications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List networks that publish
         * @description The subset of `/social_networks` that accepts publications. `google_business` is not in it: a local listing receives reviews, it does not receive posts.
         */
        get: operations["getAllowedSocialPublications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List clients
         * @description The clients the caller has access to, newest first and paginated, optionally with what each one is using of its plan (`getUse`).
         */
        get: operations["getClients"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients_organizations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List clients with organizations
         * @description The whole tree the caller can see: their clients, and inside each one the organizations they have access to.
         *
         *     It exists to save the N+1 that building a client picker otherwise costs. **An app always gets exactly one client** — its own — with every organization of it.
         *
         *     The two pairs of pagination parameters are independent: `offset`/`limit` page the clients, `offsetOrganizations`/`limitOrganizations` page the organizations inside each one.
         */
        get: operations["getClientsWithOrganizations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients_permissions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List client permissions
         * @description Every client-level permission that exists, which are the values a client role accepts in `permissions`.
         */
        get: operations["getClientPermissions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a client
         * @description One client with its contracted plan and AI settings and, with `getUse`, what it is using of that plan.
         */
        get: operations["getClient"];
        /**
         * Update a client
         * @description Changes the name of a client and whether it is a person or a company (`client_type`: `personal` or `company`).
         */
        put: operations["updateClient"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/ai-settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update AI settings
         * @description Set the client's Bring-Your-Own-Key AI provider configuration per scope. The request body is an object keyed by scope (orchestrator, text, image); a scope set to null clears it. Providers and capabilities are validated against a fixed catalogue. When a scope uses BYOK, its calls are billed to the client's own provider and do NOT consume PlanVortex AI credits, but the plan still has to include AI credits to use the feature. API keys are stored encrypted and never returned; the response client only exposes provider, model and has_api_key per scope. Requires the client:update permission.
         */
        put: operations["updateAiSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/apps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List apps
         * @description The apps a client has created to call the API, each with its client id, allowed domains and webhook URL. Secrets never travel here: to read one, ask for it explicitly with the `secret` endpoint.
         *
         *     **Needs a USER token, not an app token.** With client credentials it answers `ERROR_CODE_512`. **No plan is required**: apps are on all four plans, the free one included — what the plan decides is how many you can hold at once and how fast you can call.
         */
        get: operations["getClientApps"];
        put?: never;
        /**
         * Create an app
         * @description Creates an app and its client credentials, the `client_id` and `client_secret` an integration exchanges for an access token.
         *
         *     **How many apps fit is decided by the plan**, not by a fixed limit of one: 1 on free, 2 on basic, 5 on pro and 10 on custom. Going over answers `ERROR_CODE_1308`, which carries `limit` and `used` in its `data`. Deleting an app frees its slot immediately, because only live apps count. If you just need to rotate credentials, update the existing app rather than creating another.
         *
         *     **The user's email must be verified** (`ERROR_CODE_546`). This is the only route in `/apps` that asks for it: an app is a key to the whole public API, and this is what stops a throwaway address from minting them in bulk. Reading, updating and deleting an app you already own do not check it.
         *
         *     **The identifier has a format** (error 533): lowercase letters, numbers, `.`, `-` and `_`, starting with a letter or a number, 3 to 64 characters. Pick it carefully — it cannot be changed later (error 547).
         *
         *     Every URL is validated: a bad entry in `allowed_domains` answers 531, in `redirect_urls` 532, and a bad `webhook_url` answers 535. A `webhook_url` must be `https://` and point to a public address; the 535 says why in `data.reason` (`not_a_url`, `protocol`, `https_required`, `credentials` or `local_address`).
         *
         *     **The secret is not in the response.** Read it with `GET /clients/{id_client}/apps/{id_app}/secret`.
         *
         *     **Needs a USER token, not an app token.** With client credentials it answers `ERROR_CODE_512`. **No plan is required**: apps are on all four plans, the free one included — what the plan decides is how many you can hold at once and how fast you can call.
         */
        post: operations["createClientApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/apps/{id_app}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an app
         * @description One app of the client: its name, client id, allowed domains, redirect URLs and webhook URL, without its secret. Note the envelope: `{client_app}` here, `{client_apps, total}` in the list.
         *
         *     **An app token works here.** This is the one part of `/apps` that does: an app can read and update its own record, but it cannot list, create, delete, or read the secret. **No plan is required**: apps are on all four plans, the free one included.
         */
        get: operations["getClientApp"];
        /**
         * Update an app
         * @description Changes an app's name, allowed domains, redirect URLs or webhook URL. `name` is required. `allowed_domains`, `redirect_urls` and `webhook_url` are **kept when you leave them out**: to remove the webhook, send `webhook_url: null` or `""`. Until 28 November 2026 an update without `webhook_url` turned the webhook off; it no longer does.
         *
         *     Changing `webhook_url` takes effect on the next event; there is no verification handshake. A new or changed URL must be `https://` and point to a public address (error 535, with the reason in `data.reason`). To check it end to end, use «Test webhook» in the app's form in the dashboard.
         *
         *     **`keycloak_client_idenfifier` is the one field that is NOT overwritten.** Sending a different one answers `ERROR_CODE_547` and nothing is written: it is the `client_id` your integration authenticates with, and renaming it would lock out everything already asking for tokens with the old one. Send it unchanged, or leave it out. If you need a different identifier, create another app.
         *
         *     **An app token works here.** This is the one part of `/apps` that does: an app can read and update its own record, but it cannot list, create, delete, or read the secret. **No plan is required**: apps are on all four plans, the free one included.
         */
        put: operations["updateClientApp"];
        post?: never;
        /**
         * Delete an app
         * @description Revokes the credentials and marks the app as deleted. **Tokens already issued stop working**: the token endpoint checks that the app still exists before answering, and requests carrying an old token no longer resolve to an app.
         *
         *     **Needs a USER token, not an app token.** With client credentials it answers `ERROR_CODE_512`. **No plan is required**: apps are on all four plans, the free one included — what the plan decides is how many you can hold at once and how fast you can call.
         */
        delete: operations["deleteClientApp"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/apps/{id_app}/secret": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an app's secret
         * @description Returns the app's `client_secret` in clear, the credential your integration exchanges for an access token. It is a separate endpoint precisely so that the secret never travels inside a listing that gets logged, cached or drawn on a screen by accident.
         *
         *     The same secret is what signs the outgoing webhooks (`x-hub-signature`, `x-hub-signature-256`).
         *
         *     **Needs a USER token, not an app token.** With client credentials it answers `ERROR_CODE_512`. **No plan is required**: apps are on all four plans, the free one included — what the plan decides is how many you can hold at once and how fast you can call.
         *
         *     It comes straight from Keycloak, so it is the live secret and not a copy: treat the response as a credential and never log it.
         */
        get: operations["getClientAppSecret"];
        put?: never;
        /**
         * Regenerate an app's secret
         * @description Rotates the `client_secret` and returns the new one.
         *
         *     **The previous secret stops working the moment this answers** — there is no grace period and no overlap. Anything still holding it gets `invalid_client` from `POST /oauth/token` on its very next call, so roll it out before you rotate, not after.
         *
         *     **It also changes how your webhooks are signed.** `x-hub-signature` and `x-hub-signature-256` are HMACs of the body computed with this same secret, so a receiver that verifies the signature will start rejecting legitimate deliveries until it is updated too.
         *
         *     The new value comes back only here. If you lose it, read it again with `GET /clients/{id_client}/apps/{id_app}/secret` — it is not stored anywhere on our side except Keycloak.
         *
         *     **Needs a USER token, not an app token** (`ERROR_CODE_512`), and the `client_app:update` permission — reading the secret changes nothing, this invalidates what was there.
         */
        post: operations["regenerateClientAppSecret"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List root organizations
         * @description The top-level organizations of a client, paginated, optionally with what each one is using of its plan (`getUse`).
         */
        get: operations["getClientOrganizations"];
        put?: never;
        /**
         * Create a root organization
         * @description Creates a top-level organization inside a client, to keep the data of a brand or a customer apart from the rest. Its `actual_plan` assigns it part of the client's contracted resources.
         */
        post: operations["addParentOrganization"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update a root organization
         * @description Changes the share of the client's plan assigned to a top-level organization (`actual_plan`) and its statistics settings. The new assignment is validated against what is left of the client's plan.
         */
        put: operations["updateParentOrganization"];
        post?: never;
        /**
         * Delete a root organization
         * @description Deletes a top-level organization, the organizations that hang from it and their resources, and gives its share of the plan back to the client.
         */
        delete: operations["deleteClientOrganization"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}/ai_plans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List AI plans
         * @description Return the organization's AI plans ordered by creation date (desc), paginated. Requires the ai_plans:read permission.
         *
         *     **Active plans by default, archived ones with `archived=true`** — never both at once. Archiving is visibility only (see `POST .../archive`): the plan leaves this listing and keeps every publication it had.
         *
         *     **Cancelled plans are not listed either.** Deleting a plan sets it to `cancelled` rather than removing it, and this listing filters those out — so a plan you deleted simply stops appearing, while `GET` by id still returns it.
         *
         *     Without `limit` the whole list comes back.
         */
        get: operations["getAiPlans"];
        put?: never;
        /**
         * Create an AI plan
         * @description Starts a week of draft publications written by AI for the organization's accounts, from the template and the data you send. The plan is queued in state 'pending' and generated asynchronously by the generate-ai-plans job. When it finishes, your app's `webhook_url` receives `ai_plan_generated` or `ai_plan_failed` (the payload is in the comments specification, `AiPlanWebhookChange`); without a webhook, poll GET by id while state is pending or generating. The webhook is best effort and not retried, so the GET is still the source of truth. Validations at creation: the client plan allows AI (it contracts AI credits; Free does not), the accounts belong to the organization, and there are enough AI credits for the deterministic base cost (orchestration + target texts). Returns the created plan together with the deterministic cost estimate. Requires the ai_plans:create permission. Since the plan can be generated from a SOURCE (`template` + `source`), part of that validation is the source itself: the article is downloaded, the catalogue is read live and the product pictures are copied — all of it inside this request, so what does not work fails with the user in front of it. A plan whose source did not fit in the week is still created, and says so in ai_plan.warnings (2117). With a Pinterest account in the plan, two more checks run at creation: every Pinterest account needs its board in `destinations` (2118), and a configuration that would leave pins without an image is refused (2119).
         */
        post: operations["addAiPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}/ai_plans/{id_ai_plan}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an AI plan
         * @description Return a single AI plan with its generated publications populated. Read it when your app receives `ai_plan_generated` or `ai_plan_failed`. Without a webhook, this is the endpoint to poll while state is pending or generating. The webhook is not retried, so if your endpoint was down when the plan finished, this GET still tells you how it ended. Requires the ai_plans:read permission.
         */
        get: operations["getAiPlan"];
        put?: never;
        post?: never;
        /**
         * Delete an AI plan
         * @description Deletes the plan **and every publication of it that has not gone out yet**: the drafts and, if the plan was validated, whatever was still scheduled. Two states are deliberately left alone: `sended`, because it is already live on the network and deleting it here would only lose its history while the post stays up, and `publishing`, which the publishing job holds at that very moment.
         *
         *     AI credits already spent on generation are NOT refunded (same criterion as X: if the provider charged, we charge). A plan being generated cannot be deleted (state `generating`, error 2102): wait for the job to finish.
         *
         *     To keep the plan and its publications and only take it out of the listing, archive it instead (`POST .../archive`). Requires the ai_plans:delete permission.
         */
        delete: operations["deleteAiPlan"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}/ai_plans/{id_ai_plan}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Archive an AI plan
         * @description Take the plan out of the default listing and move it to the archived one (`GET .../ai_plans?archived=true`). It is **visibility only**: no publication is touched — anything scheduled keeps publishing — no credits are refunded, and nothing is cancelled. It is reversible with `POST .../unarchive` and valid in **any state**, `generating` included, because it does not interrupt the generation job.
         *
         *     Archiving an already archived plan just refreshes `archived_date`. Requires the ai_plans:update permission.
         */
        post: operations["archiveAiPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}/ai_plans/{id_ai_plan}/publications/{id_publication}/regenerate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Regenerate a plan publication
         * @description Asks the model for another version of a single publication, for when the generated one does not work.
         *
         *     **It costs credits, and they are charged per use.** The balance is checked before the call and the real cost is charged afterwards, accumulating in the plan's `credits_spent`. As a reference: regenerating a text is billed around 2 credits and an image around 70, but what is actually charged is the provider's real cost.
         *
         *     It only works **while the plan is under review** (state `generated`) and on its drafts: a publication already validated or published is not a draft any more.
         *
         *     **What can be regenerated depends on the plan template**, and it is published in `regenerate` (`GET /planner_templates`). `from_images` and `from_catalog` cannot regenerate the image: nobody regenerates the photo they took themselves, and offering the button anyway charges the user 70 credits to replace their own photo with an invented one. Asking for it anyway is a 2102.
         */
        post: operations["regenerateAiPlanPublication"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}/ai_plans/{id_ai_plan}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Retry an AI plan
         * @description Queues a failed plan again: it goes back to 'pending' and the background job regenerates it with **the same** prompt, accounts and options. Attempts and error are reset. As after creation, the end arrives on your webhook as `ai_plan_generated` or `ai_plan_failed`; without one, poll the plan while state is pending or generating. Only valid from state 'failed'. Already-spent credits are NOT refunded and a new generation spends again; drafts left over from the failed attempt are discarded by the generation itself. If the failure was a business error (no AI credits, for example), retrying will fail the same way. Requires the ai_plans:update permission.
         */
        post: operations["retryAiPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}/ai_plans/{id_ai_plan}/unarchive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Unarchive an AI plan
         * @description Return the plan to the default listing: `archived_date` is cleared. Unarchiving a plan that was not archived does nothing and answers 200. Requires the ai_plans:update permission.
         */
        post: operations["unarchiveAiPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}/ai_plans/{id_ai_plan}/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Validate an AI plan
         * @description Validate a generated plan: its draft publications without errors are re-validated and moved to 'ready', and the plan moves to 'validated'. From that point the normal publish-pending flow publishes them at their publish_date. Only valid from state 'generated'. Requires the ai_plans:update permission.
         */
        post: operations["validateAiPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/organizations/{id_organization}/ai_plans/results": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Compare AI plan results
         * @description What each AI plan achieved with what it published, with the aggregate per template and the total, to answer «which plan worked best?». Requires **both** `ai_plans:read` and `publication_stats:read`: it shows plans and it shows publication metrics.
         *
         *     **The range filters on the plan's week** (`week_start`), not on when it was created: a plan created today for next week has published nothing and has no results yet.
         *
         *     **Only plans that published something are listed** — with `social_network`, something on those networks. A plan whose posts are all still scheduled would be a row of blanks. Archived plans are included; cancelled ones are not.
         *
         *     **The default order is interactions per measured publication**, and only plans with at least 3 measured publications (or all of them, if they published fewer) compete in it; the rest come after. See `AiPlanResult` for why it is that number and not the total or the engagement rate.
         *
         *     Covers **this organization only**, not its children — it is the sibling of `GET .../ai_plans` and talks about the same plans. The dashboard's `ai_plan_results` block does include children.
         */
        get: operations["getAiPlanResultsService"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List client roles
         * @description The roles defined at client level, each with its name and the client permissions it grants, paginated.
         */
        get: operations["getClientRoles"];
        put?: never;
        /**
         * Create a client role
         * @description Creates a client-level role with a name and the list of client permissions it grants (see `GET /clients_permissions`).
         */
        post: operations["createClientRole"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/roles/{id_rol}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update a client role
         * @description Replaces the name and the permission list of a client-level role.
         */
        put: operations["updateClientRole"];
        post?: never;
        /**
         * Delete a client role
         * @description Deletes a client-level role, and the users that held it lose the permissions it granted.
         */
        delete: operations["deleteRole"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/roles/{id_rol}/invite": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Invite someone to a client role
         * @description Sends an invitation to an email address and gives the invited user this client-level role.
         */
        post: operations["inviteRole"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/roles/{id_rol}/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List users of a client role
         * @description The users who hold one client-level role, with their username, email and name, paginated.
         */
        get: operations["getUsersInClientRole"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/roles/{id_rol}/users/{id_user}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add a user to a client role
         * @description Gives an existing PlanVortex user a client-level role, and with it the permissions that role grants.
         */
        post: operations["addUserRole"];
        /**
         * Remove a user from a client role
         * @description Takes a client-level role away from a user, who loses the permissions that role granted.
         */
        delete: operations["removeUserRole"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/clients/{id_client}/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List client users
         * @description Every user who holds any role in the client, with their username, email and name, paginated.
         */
        get: operations["getClientUsers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/integration_providers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List integration providers
         * @description Every third-party tool an organization can connect, and what each one can do. For each provider it says whether it has an OAuth token behind it, whether it connects with a link (and what that link needs first), whether it contributes files to the library, whether it is polled for content, whether it has a product catalogue, which file formats it accepts and which fields its configuration form takes.
         *
         *     Consume this instead of hardcoding a provider list: a new provider shows up here without any client change.
         */
        get: operations["getIntegrationProviders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/oauth/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Get an access token
         * @description Exchanges an app's `client_id` and `client_secret` for a bearer token, which is how an integration authenticates. Put the token in `Authorization` on every other call.
         *
         *     **This endpoint is different from the rest of the API in three ways, and all three matter:**
         *
         *     1. **It takes no token** — it is the one that gives you one. It is also the only endpoint with no authentication at all.
         *     2. **It accepts `application/x-www-form-urlencoded`**, which is what OAuth 2 says and what a generic OAuth client sends. JSON works too.
         *     3. **Its errors are OAuth 2 errors** — `{error, error_description}` with a 400 or a 401 — and *not* the `{code, message, data}` of everywhere else. This is the single exception in the whole API, and it exists so a generic OAuth client understands the answer.
         *
         *     Credentials travel either in the body (`client_secret_post`) or in `Authorization: Basic base64(client_id:client_secret)` (`client_secret_basic`). Both are standard and both are accepted.
         *
         *     **Cache the token until it expires.** The endpoint is rate limited per `client_id` and IP — 60 attempts a minute, and 10 *failures* in five minutes — so asking for a fresh token on every call will eventually get a 429 with a `Retry-After`. A correct integration asks once and refreshes shortly before `expires_in`.
         *
         *     What comes back is an access token and nothing else: **no refresh token and no id token**. When it expires, ask again.
         */
        post: operations["issueToken"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations_permissions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List organization permissions
         * @description Returns the catalogue of organization permissions accepted in the `permissions` property of a role. Static: it does not depend on the caller or on any organization. Only a valid token is required.
         */
        get: operations["getOrganizationPermissions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an organization
         * @description Get one organization by its identifier, with what it is using of its plan (`actual_use`) and what it has been assigned (`actual_asigned`).
         *
         *     **Anyone with a role in the organization can read it**, whatever that role's permissions are, and so can anyone with a client role, an app of the client and a temporal token of this organization. It used to require `organization:read`, and that left a role allowed to connect accounts, create AI plans or publish without knowing how much of the plan was left. `organization:read` now means seeing the plan consumption: `GET /organizations/{id_organization}/use`, `GET /organizations/{id_organization}/limits` and the `plan_use` block of the dashboard.
         */
        get: operations["getOrganization"];
        /**
         * Update a child organization
         * @description Changes the share of the client's plan assigned to a child organization (`actual_plan`) and its statistics settings. The new assignment is validated against what is left of the client's plan.
         */
        put: operations["updateOrganizationInsideOrganization"];
        post?: never;
        /**
         * Delete a child organization
         * @description Deletes an organization, the organizations that hang from it and their resources, and gives its share of the plan back.
         */
        delete: operations["deleteChildOrganization"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/account-connect/{social_network}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Complete an account connection
         * @description The endpoint the social network sends the user back to after they authorize. It turns the network's callback into one or more PlanVortex accounts.
         *
         *     **You do not build this URL, the network does.** It is the `redirect_uri` inside the link that `GET /organizations/{id_organization}/connect_links` handed out, so the query parameters are whatever the network appends — typically `code` and `state`. Pass them through untouched.
         *
         *     **One authorization can produce several accounts.** A Facebook user with four pages ends up with four; a Discord authorization produces the channel that was picked.
         *
         *     **It answers 200 even when it fails.** The result carries `errorCode` and `errorMsg` instead of an error body, because the browser lands here from a redirect and a raw 400 would be a broken page. Check `errorCode`: empty means everything went well.
         *
         *     **An app cannot call this** — it needs a user token or a temporal connect token (error 519 otherwise). See `GET /organizations/{id_organization}/temporal_connect_token`.
         *
         *     **A temporal connect token is spent here.** Once this call succeeds, that token cannot connect anything else and answers error 543; the `enable` calls that finish the same connection still work until it expires. And if the token was issued for one network, calling this for another answers error 544.
         *
         *     **Telegram does not come through here, and cannot be made to.** That network has no callback: the account is created by PlanVortex when the bot is added to a channel, and what authorizes it is a single-use voucher minted at that moment and spent in the same breath — it never leaves the server, so calling this endpoint for `telegram` answers error 700. It is deliberate: the bot is shared, so without it anyone could hang any channel where that bot is an admin off their own organization by passing a chat id by hand. What an integration listens for instead is the `new_account` webhook notification.
         *
         *     **And a Telegram account arrives already active.** In every other network this endpoint hands you accounts that are still off, and you pick which ones spend a plan slot with `POST .../accounts/{id_account}/enable`. Here there is nothing to call: one channel arrives — the one the person picked in Telegram — and PlanVortex takes the slot for it right then. If the plan has no free slot the account is still created, off, and the person is told so in the bot chat; `GET /organizations/{id_organization}/accounts` will not list it, because that listing only returns active accounts, but naming it in the `accounts` filter does return it.
         */
        get: operations["connectAccount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List accounts
         * @description The social accounts connected to the organization, paginated, with filters by name, network, identifier and capability.
         */
        get: operations["getAccountList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an account
         * @description One connected social account of the organization: its network, name, username, follower count and current error code, if any.
         */
        get: operations["getAccount"];
        /**
         * Update an account
         * @description Changes the name PlanVortex shows for a connected account and its comment settings (`comments_settings`). The connection and its token stay as they are.
         */
        put: operations["updateAccount"];
        post?: never;
        /**
         * Delete an account
         * @description Disconnects the account from the organization and frees its slot in the plan. Its token is dropped, and the access is revoked on the network when no other connected account shares it.
         */
        delete: operations["deleteAccount"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/comments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List comments on an account
         * @description The twin of the publication endpoint, for networks whose comments **do not hang off a publication of yours**.
         *
         *     There are two. On **Google Business** a review hangs off the **listing**, so the account has no publication to ask about: its `publication_external_id` is the listing itself (`locations/{id}`) and `id_publication` is always absent. On **Discord** this is what people tell the brand in the channel itself, outside the threads of your posts: `publication_external_id` is the id of the channel, and `id_publication` is there when the message answers one of your posts.
         *
         *     Same reconciliation, same permissions, same shape of response as the publication thread. Pick between the two by looking at the comment: if it hangs off a publication of yours (its `publication_external_id` is that publication's `external_identifier`), use that one; if it does not, use this.
         *
         *     One behaviour differs underneath, and it matters if you are reasoning about deletions: **reviews are exempt from the deletion sweep**. Google's review listing cannot be ordered by creation date (only by last update or by rating), so the rule that says "newer than the oldest row on this page and missing from it means it is gone" does not hold, and applying it would empty most of a busy listing's inbox in one pass. The trade is deliberate: a review Google removes may linger, which is rare, rather than good rows disappearing, which is not recoverable.
         *
         *     Requires the `comments:read` permission (`client_organization_comments:read` for apps). It works on every plan; on the free plan, X answers error `516`.
         */
        get: operations["getAccountComments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/conversations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List conversations
         * @description One entry per contact that has talked with this account, most recent first, with the contact already resolved and its unread count.
         *
         *     **The first call can be slow.** If PlanVortex has no message stored for the account yet, it goes to the network, imports the recent conversations and their messages, and only then answers. From then on it reads from our database.
         */
        get: operations["getConversations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/conversations_total": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Count an account's conversations
         * @description How many conversations the account had in a date range, either as a single number or grouped into a series.
         *
         *     A *conversation* here is one participant on one day: the same contact writing three times in an afternoon counts once, and counts again tomorrow. It counts conversations, not messages, and no plan limits them.
         */
        get: operations["getAccountConversationsTotal"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/destinations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List destinations
         * @description The places inside the account a publication can go to: on Pinterest, the boards.
         *
         *     **Most networks have none, and that is not a failure of yours.** Connecting the account already says where a publication comes out — the wall, the channel, the profile — so only the networks that answer `destinations: true` in `GET /social_capabilities` have anything to list. Anywhere else this answers error 992.
         *
         *     **Where they exist, the destination is required.** What comes back here is what you send in `destination.id` when creating the publication, and one created without it is created in state `withErrors` with `publication_errors[].code = 987`, which the background job will not attempt.
         *
         *     The **sections** of a board are not in this listing: ask for one destination to get them.
         */
        get: operations["getAccountDestinations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/destinations/{id_destination}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a destination
         * @description One destination with its detail: on Pinterest, the sections of the board, which is what goes in `destination.section_id`.
         *
         *     They are deliberately not in the listing — reading the sections of every board would cost one call to the network per board.
         *
         *     **It is checked against this account's own destinations, not asked of the network blind.** A destination that is not in this account answers error 993, whether it never existed, was just deleted, or belongs to somebody else; without that check the endpoint would read any public board's sections with your token.
         */
        get: operations["getAccountDestination"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/enable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Re-enable an account
         * @description Brings back an account that was removed without going through the authorization again, as long as its stored token still works.
         *
         *     It takes a **slot of the plan**, so it fails with error 706 when the organization is already at its account limit. It also turns the network's webhooks back on, on every plan.
         *
         *     **On `telegram` you normally never call this.** That network's accounts are born active — there is no authorization return in which to choose them, so PlanVortex takes the slot when the bot is added to the channel. The one case left is a channel that arrived while the plan was full: it stays off until a slot frees up, and this is what turns it on.
         *
         *     **On `slack` this is also what puts the PlanVortex app inside the channel**, with `conversations.join`. It works on a **public** channel and it cannot work on a private one: Slack has no API for joining one. The account is enabled all the same and the connection looks healthy, and then the first publication fails with error 980 — so a private channel has to be told to the person **before** they pick it, together with the `/invite @PlanVortex` they have to run in that channel. Whether the app is inside travels in `extra_data.is_member`, and it can turn `false` later, the day somebody removes the app from an already connected channel.
         */
        post: operations["enableAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/message_templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List message templates
         * @description The templates the **network** has approved for this account. They are read live from the network, not from our database, so a template approved a minute ago shows up here.
         *
         *     The shape of a template is the network's own: PlanVortex does not normalise it.
         *
         *     **A rejected template says why.** WhatsApp templates carry `rejected_reason` (`INVALID_FORMAT`, `PROMOTIONAL`, `TAG_CONTENT_MISMATCH`...) next to their `status`, as WhatsApp sends it.
         *
         *     **`health` says whether the account can start conversations at all.** A template is only needed outside the 24-hour window, which is exactly what a failed payment method or an unverified business blocks, and neither of them fails when you create or approve a template: the message is simply never delivered. `health` is WhatsApp's own status for the phone number, reduced to `can_send_message` (`AVAILABLE`, `LIMITED`, `BLOCKED`), the `issues` behind it with WhatsApp's code (141006 = payment method, 141010 = business not verified) and `notes`. When it can't be read the field is absent, which means unknown, not healthy.
         *
         *     **WhatsApp only.** No other network implements message templates: asking any of them returns HTTP 500 with `code: 500` (an unhandled server error), not the 1502 you would expect. Check `messages` in `GET /social_capabilities` and that the account is WhatsApp before calling.
         *
         *     Templates need a paid plan: on the free plan this answers error `516`.
         */
        get: operations["getMessageTemplates"];
        put?: never;
        /**
         * Create a message template
         * @description Sends a new message template to the network for approval; today only WhatsApp has templates. The body travels to the network as it is, so its fields are the network's (for WhatsApp: `name`, `language`, `category`, `components`).
         *
         *     **Approval is not immediate.** The template comes back in a pending state and only becomes usable when the network approves it, which takes minutes or hours and can be refused.
         *
         *     **WhatsApp templates are checked before they leave.** WhatsApp rejects a badly formatted template in the same second with `INVALID_FORMAT` and no explanation, so PlanVortex checks the rules it documents first and answers **1513** with `data.field` and `data.reason`: `invalid_name` (lowercase letters, numbers and underscores only), `missing_language`, `missing_body`, `body_too_long` (1,024 characters), `malformed_variable`, `variables_not_sequential`, `variable_at_edge` (the text can't start or end with a variable), `adjacent_variables` and `missing_examples`. **A body with variables needs one example per variable** in `example.body_text`, as in the example below.
         *
         *     If WhatsApp refuses the template when it is created (a language it doesn't have, a name already in use), the answer is **1514** with WhatsApp's own `code`, `subcode` and `message` in `data`.
         *
         *     **WhatsApp only.** No other network implements message templates: asking any of them returns HTTP 500 with `code: 500` (an unhandled server error), not the 1502 you would expect. Check `messages` in `GET /social_capabilities` and that the account is WhatsApp before calling.
         *
         *     Templates need a paid plan: on the free plan this answers error `516`.
         */
        post: operations["createMessageTemplate"];
        /**
         * Delete a message template
         * @description Deletes a WhatsApp message template on the network, so it can no longer be used to open a conversation. **The template is identified by query parameters, not by a path segment**, and WhatsApp needs both the id and the name.
         *
         *     **WhatsApp only.** No other network implements message templates: asking any of them returns HTTP 500 with `code: 500` (an unhandled server error), not the 1502 you would expect. Check `messages` in `GET /social_capabilities` and that the account is WhatsApp before calling.
         *
         *     Templates need a paid plan: on the free plan this answers error `516`.
         */
        delete: operations["deleteMessageTemplate"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete an account's messages
         * @description Removes the whole message history PlanVortex stores for this account. **It does not delete anything on the social network**: the conversation is still there, and reading the account again re-imports it.
         */
        delete: operations["deleteMessagesByAccount"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/messages/{id_contact}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List messages with a contact
         * @description The messages exchanged between an account and one contact, newest first and paginated.
         *
         *     **Reading the first page marks the thread as read in PlanVortex** (`offset=0` only), which is what makes `unread_messages` go down. **It does not tell the network**, so the contact still sees their messages as unread (grey ticks on WhatsApp, no "Seen" on Messenger or Instagram). That is on purpose: an assistant or an automation that reads the inbox should not tell your customers that somebody saw their message. When a person has seen it, call `POST .../messages/{id_contact}/read`.
         *
         *     If PlanVortex has nothing stored for that contact it imports the thread from the network first.
         */
        get: operations["getMessages"];
        put?: never;
        /**
         * Send a message
         * @description Writes to the contact through the account's network.
         *
         *     **Replying also marks the contact's messages as read on the network**, just before sending, so they see the blue ticks (WhatsApp) or "Seen" (Messenger, Instagram) and then your reply. If marking fails, the message is sent anyway.
         *
         *     What is valid depends on `message_type` and on the network:
         *
         *     • `simple_message` needs `text`, and it is validated against `characters` in `GET /social_limits`.
         *     • **WhatsApp only allows a free-form message inside 24 hours** of the contact's last message. Outside that window the only thing that goes through is a `template_message` with a pre-approved template, and anything else answers an error.
         *     • A `template_message` needs `message_options.template_name` and `template_language`, and, if the template's body has variables, `template_parameters` with their values in order (`{{1}}`, `{{2}}`...). That is what turns an approved template into an appointment reminder with the customer's name and time.
         *     • `file_message` carries one file, in one of two ways:
         *       ◦ **from the file library**: one upload of this organization in `message_options.files` (JSON). An upload that does not exist or belongs to another organization answers error `806`, with `data.id_upload`, before anything reaches the network.
         *       ◦ **from the computer**: the request is `multipart/form-data` with the file in the `file` field and `text` as another field (`message_type` is `file_message` if you leave it out). The file is not stored anywhere: it goes to the network and is gone. A HEIC photo goes out as JPEG. It counts toward the client's daily upload limit (error `815`, with `Retry-After`), which gives it back if the file did not reach the network. A PDF can only be sent this way, because the file library does not take PDF. A file in any field other than `file` answers `1500`.
         *     • `files_urls` is written by the network: whatever the request sends there is ignored. What went out is noted in the message's `files_urls`, and `GET .../messages/{id_message}/files/{index}` downloads it from the network, like a file that arrived.
         *     • What each network takes in a private message is in `GET /social_reply_attachments`, under `messages`, and the file is checked against it before anything is sent. A format or a weight the network does not take answers `1518` with `data.reason` (`type`, `size`, or `files_not_supported` on Bluesky, whose private messages are text only) and `data.id_upload` or, for a file from the computer, `data.name`. More than one file answers `1509` with `data.max_files`.
         *     • The text of a `file_message` is optional. On WhatsApp it is the file's caption, up to `caption_characters`. Messenger and Instagram do not join text and file in one message, so the text goes first as a message of its own, `messages` in the answer lists both, and it spends one reply of the month, not two. Text over its limit answers `1506` with `data.max`.
         *     • `quick_reply_message`, `button_message`, `elements_message` and `interactive_message` are Meta-only shapes and each one requires its own block inside `message_options`.
         *
         *     **On the free plan** a message can only answer someone who has written to this account before, and it spends one of the client's replies of the month:
         *
         *     • Writing first, or sending a `template_message`, answers error `516` with `data.reason`: `start_conversation` or `template`.
         *     • Past the monthly limit the answer is error `515`, with `used`, `limit` and `resets_at` in `data`.
         *
         *     The paid plans have neither of the two limits.
         */
        post: operations["createMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/messages/{id_contact}/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Mark a conversation as read
         * @description Marks the thread with this contact as read in PlanVortex **and tells the network, so the contact sees it**. That is the blue ticks on WhatsApp, "Seen" on Messenger and Instagram, and the conversation marked read in the Bluesky app. In PlanVortex it does what reading the first page does.
         *
         *     Call it when a person has actually seen the conversation. Reading messages with `GET` never does this, and replying with `POST .../messages/{id_contact}` does it on its own.
         *
         *     • It marks the contact's **latest** message; the network marks everything before it.
         *     • Calling it again is free: once the network has the latest message as read, no request goes to the network until the contact writes again.
         *     • `network_read` says whether the network has the conversation as read when the call ends. It is `false` when the network has no read receipts, when the network refused the request (calling again retries it), or on WhatsApp when the latest message is more than 30 days old, which WhatsApp does not let anyone mark. The read state in PlanVortex is updated either way.
         *
         *     Requires `messages:read` (`client_organization_messages:read` for apps), the same as reading the conversation. It works on every plan and does not count as a reply. On a network without conversations it answers error 1502.
         */
        post: operations["markConversationRead"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/messages/{id_message}/files/{index}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Download a message file
         * @description Fetches one file that arrived in a message (a photo, a video, a voice note, a document, a sticker) from the network and streams it back. These files **are not stored by PlanVortex**: they stay on the network, and `message_options.files_urls` says where each one is.
         *
         *     • **With `url`** (Instagram and Messenger): Meta's own CDN link. It works until Meta expires it.
         *     • **Without `url`** (every WhatsApp file): WhatsApp only hands a file over with the account's token, through a link that lasts five minutes, so there is no link to give you.
         *
         *     Either way, this endpoint asks the network for the file now and streams it back without keeping a copy. `index` is the file's position in `files_urls`. `message_options.files` holds only the files **you** sent from PlanVortex, which are uploads.
         *
         *     **The network decides how long a file lives.** WhatsApp lets go of a file 7 days after it arrived, and Meta drops one when the message or the story is deleted. After that the answer is **1515**, with `data.social_network`; on a number that also runs the WhatsApp Business app, the file is still there. **1516** means the message is not from this account, or has no file at that position.
         *
         *     Images, videos and audio come back `inline`. Anything else (a PDF, a spreadsheet, an HTML file, an SVG) comes back as an `attachment`: someone outside the business sent it, so don't render it inside your own pages.
         *
         *     **Playing it in a browser.** Not every format WhatsApp accepts plays in a browser: an AMR voice note or a 3GPP video plays in none, and Safari does not play the Ogg/Opus of an ordinary voice note. Add `playable=1` and an audio or a video comes back converted to a format every browser plays (`audio/mp4` or `video/mp4`). **1517** means it could not be converted; the original is still there without the parameter, and the original is what a download should give.
         */
        get: operations["getMessageFile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/metric_list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List an account's metrics
         * @description The raw names of the metrics this account's network reports, which are the values `GET .../metrics` accepts in `names`.
         */
        get: operations["getMetricList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/metrics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get account metrics
         * @description The statistics of a connected account over a date range, one row per metric and per day, month or year depending on how long the range is.
         *
         *     A range of 31 days or less is grouped by day, up to 720 days by month, and beyond that by year (`group` says which). `GET .../metric_list` gives the metric names you can ask for in `names`.
         */
        get: operations["getAccountStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/persistent_menu": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get the persistent menu
         * @description The fixed menu people see inside the account's chat on the network, read live from it.
         *
         *     **Only Meta messaging accounts have one**: check `persistent_menu` in `GET /social_capabilities`, because anywhere else this answers error 710.
         */
        get: operations["getPersistentMenu"];
        put?: never;
        /**
         * Replace the persistent menu
         * @description Sets the fixed menu of the account's chat on the network, **replacing the whole menu**. There is no partial update: what you send is what the chat shows, and an empty array removes it.
         *
         *     One entry per locale. `default` is the fallback and has to be there.
         */
        post: operations["setPersistentMenu"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List products
         * @description The products of a catalogue, or a single product when `product_id` is sent. As with the catalogues, `total` counts the page.
         *
         *     **Facebook only.** It is the only network with `products: true` in `GET /social_capabilities`, and the Page has to belong to a Meta business portfolio, because the catalogues hang off the business (error 2001 otherwise). It also needs the `catalog_management` permission, which Facebook asks for when the Page is connected: a Page connected before 24 December 2026, or by somebody who left that permission out, answers 2004 until it is reconnected, and everything else on it keeps working. Whatever else Meta rejects is a 2002. Instagram does not have it: the catalogue of an Instagram account is read through the brand's Facebook Page, and asking an Instagram account answers 2003. WhatsApp does not have it either, despite its own catalogue. Everything here speaks Meta Commerce, with Meta's own field names.
         */
        get: operations["getProducts"];
        put?: never;
        /**
         * Create or update a product
         * @description Creates a product in a Facebook catalogue or updates one that exists: **one endpoint does both**. Send `id` in the body and the existing product is updated; leave it out and a new product is created inside `product_catalog_id`.
         *
         *     `product_catalog_id` travels as a **query parameter** and is required when creating. Without it the call answers error 2000.
         *
         *     **Facebook only.** It is the only network with `products: true` in `GET /social_capabilities`, and the Page has to belong to a Meta business portfolio, because the catalogues hang off the business (error 2001 otherwise). It also needs the `catalog_management` permission, which Facebook asks for when the Page is connected: a Page connected before 24 December 2026, or by somebody who left that permission out, answers 2004 until it is reconnected, and everything else on it keeps working. Whatever else Meta rejects is a 2002. Instagram does not have it: the catalogue of an Instagram account is read through the brand's Facebook Page, and asking an Instagram account answers 2003. WhatsApp does not have it either, despite its own catalogue. Everything here speaks Meta Commerce, with Meta's own field names.
         */
        post: operations["createProduct"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/products_catalogs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List product catalogs
         * @description The catalogues owned by the business behind this account.
         *
         *     **`total` is the size of the page, not of the collection.** Meta paginates with cursors and does not return a count, so there is nothing better to report: keep asking with a larger `offset` until a page comes back short.
         *
         *     **Facebook only.** It is the only network with `products: true` in `GET /social_capabilities`, and the Page has to belong to a Meta business portfolio, because the catalogues hang off the business (error 2001 otherwise). It also needs the `catalog_management` permission, which Facebook asks for when the Page is connected: a Page connected before 24 December 2026, or by somebody who left that permission out, answers 2004 until it is reconnected, and everything else on it keeps working. Whatever else Meta rejects is a 2002. Instagram does not have it: the catalogue of an Instagram account is read through the brand's Facebook Page, and asking an Instagram account answers 2003. WhatsApp does not have it either, despite its own catalogue. Everything here speaks Meta Commerce, with Meta's own field names.
         */
        get: operations["getProductCatalogs"];
        put?: never;
        /**
         * Create a product catalog
         * @description Creates a catalogue under the business behind this account. Only `name` is required.
         *
         *     **The answer carries the identifier, not the object**, even though the field is called `product_catalog`. Read the list back if you need the full catalogue.
         *
         *     **Facebook only.** It is the only network with `products: true` in `GET /social_capabilities`, and the Page has to belong to a Meta business portfolio, because the catalogues hang off the business (error 2001 otherwise). It also needs the `catalog_management` permission, which Facebook asks for when the Page is connected: a Page connected before 24 December 2026, or by somebody who left that permission out, answers 2004 until it is reconnected, and everything else on it keeps working. Whatever else Meta rejects is a 2002. Instagram does not have it: the catalogue of an Instagram account is read through the brand's Facebook Page, and asking an Instagram account answers 2003. WhatsApp does not have it either, despite its own catalogue. Everything here speaks Meta Commerce, with Meta's own field names.
         */
        post: operations["createProductCatalog"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List an account's publications
         * @description The publications of one account, paginated and filterable by date, text and state.
         */
        get: operations["getAccountPublications"];
        put?: never;
        /**
         * Create a publication
         * @description Schedules a post on one connected account, or publishes it at once, with its text, files and the options of that network. For X (Twitter) accounts, paid actions consume the client's monthly X credit pool (shared across organizations). When a publication is sent immediately, the required credits are checked before publishing and only charged on success. A tweet costs 15 credits, or 200 credits if its text contains a link. Link detection uses the same rule the backend applies: an http(s):// URL, a www. host, or a bare domain with a recognized TLD (regex TWITTER_LINK_REGEX). A scheduled publication does not consume credits when created; it is charged when the background job publishes it. If there are not enough credits at publish time the scheduled publication is left in state 'withErrors' with publication_errors.code = 940 (it is never thrown: your app's webhook receives `publication_failed`). Publishing immediately without enough credits returns error 940.
         *
         *     **An Instagram video can come back in state `publishing`, and that is not an error.** Instagram processes a video before it can be published, and the request waits about 30 seconds for it. If Meta has not finished by then, the response carries `state: "publishing"` and a `pending_publish` object, and PlanVortex keeps asking Instagram about once a minute in the background, for up to 10 minutes. Read the publication again (`GET /organizations/{id_organization}/publish/{id_publication}`) after `pending_publish.next_check` until it is `sended` or `withErrors`. **Do not retry it or create it again**: the first one is still on its way, and a second one would publish the video twice.
         */
        post: operations["addPublication"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/publish_settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get publish settings
         * @description What the network says, **right now**, about publishing on this account. Today only TikTok: the networks that answer `publish_settings: true` in `GET /social_capabilities`. Anywhere else this answers error 2508.
         *
         *     TikTok's content sharing guidelines ask any app that posts to TikTok to show the user, before posting:
         *
         *     - which account the post goes to (`creator.nickname`);
         *     - a privacy choice limited to `visibility_options`, with **no default**;
         *     - the interactions the creator switched off in the app (`interactions.*.disabled`), greyed out;
         *     - and to check the video length against `max_video_duration_sec`.
         *
         *     Read it every time your compose screen opens: an account can go from public to private, or reach its daily limit, between one post and the next. `can_post: false` means TikTok will not take a post from this account now (`reason` carries its code): tell the user to try later instead of sending it.
         *
         *     If TikTok does not answer, this is error 919 with TikTok's detail in `data`, never an empty list: an empty `visibility_options` would read as "this account cannot post at all".
         */
        get: operations["getAccountPublishSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/publish/{id_publication}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update a publication from its account
         * @description The same update as `PUT /organizations/{id_organization}/publish/{id_publication}`, reached through the account that owns the publication. Both accept the same body and do the same thing; use whichever path you already have the identifiers for.
         *
         *     **A publication that has lost files** (see `expired_files` in `Publication`) goes out again once the content changes, or when the body carries `expired_files: null`. Changing only the date or the state is not enough: it ends in `withErrors` with `publication_errors[].code = 2509`.
         *
         *     **The group is the one thing you can change on a post that is already published.** Send `group` and nothing else: it works in any state, the content is not checked again and nothing is sent to the network.
         */
        put: operations["updatePublicationByAccount"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/accounts/{id_account}/social_publications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List the account's network posts
         * @description What the account has actually published **on the social network**, whoever published it, including posts written outside PlanVortex.
         *
         *     This is not the same question as `GET /organizations/{id_organization}/publish`, which lists what PlanVortex has scheduled or sent. Use this one to show the real feed; use that one to manage your own publications.
         *
         *     **On X (Twitter) this costs credits.** Reading the timeline is billed at 5 credits per post read, and the budget is checked against `limit` before the call — the most it could cost — and charged afterwards for what actually came back. Ask for less than you need and you pay less.
         */
        get: operations["getSocialPublications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/ai-context": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update the AI brand context
         * @description The brand context every AI plan of this organization starts from: what the business does, who it talks to, the tone, what must never appear.
         *
         *     **It replaces the whole context, it is not a patch.** A field you leave out is erased, and an empty body removes the context entirely — after which plans run on their own prompt alone.
         *
         *     There is no GET: the current context already travels inside the organization object, in `ai_context`.
         */
        put: operations["updateOrganizationAiContext"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/comments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List comments
         * @description The inbox of first-level comments across the organization, served from PlanVortex's database, so it costs nothing and calls no network. It is a **snapshot**: `collected_date` says when each row was last read. Open a thread to see what the network says right now.
         *
         *     Ordered by `creation_date` descending — the date on the network, not the date we collected it — so rows from every network interleave correctly.
         *
         *     **On `telegram` the inbox starts the day the channel was connected.** The Bot API has no way to read the past: a bot only learns what happens while it is inside, so nothing written before the connection exists here and never will. Say so in your UI — an inbox that opens empty on a busy channel reads like a failure.
         *
         *     **Your own replies are not in here.** Anything with `author.is_own: true` is filtered out: what you wrote is not incoming mail. They are still stored, and they do show up in the thread.
         *
         *     Requires the `comments:read` permission (`client_organization_comments:read` for apps). It works on every plan. On the free plan X comments are left out of the list, and asking only for X (by `social_network` or by an X `id_account`) answers error `516`.
         */
        get: operations["getComments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/comments/{id_comment}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update a comment
         * @description Marks a comment as read in PlanVortex, or hides or shows it on the social network. The two changes are accepted together because a panel changes them from the same place:
         *
         *     - `read` is **yours**. It touches no social network, costs nothing and can always be set.
         *     - `hidden` **touches the network**, and not every network allows it — LinkedIn and Google Business have no hide endpoint at all and return error `946`. Check `GET /social_comment_actions` before offering the control. Hiding is moderating what **others** write: your own comments cannot be hidden on any network (error `2603`), only deleted. On TikTok, showing a comment that TikTok's moderation or its author's privacy settings keep hidden does not work, and the answer is error `2809`.
         *
         *     Setting `read` requires the `comments:read` permission (`client_organization_comments:read` for apps): marking a comment read is part of reading it, as opening a conversation is in the chat. Setting `hidden` also requires `comments:create` (`client_organization_comments:create`), the same as replying, and without it the whole request is refused with `520` and nothing changes, `read` included. Both work on every plan, and neither counts as a reply; on the free plan an X comment answers error `516`.
         */
        put: operations["updateComment"];
        post?: never;
        /**
         * Delete a comment
         * @description Removes the comment **on the social network itself** and marks the stored row `deleted: true`. The row is kept on purpose rather than removed: if it were removed, the next read of the thread — or the webhook, which repeats — would create it again.
         *
         *     Which comments you may delete depends on the network and on whose comment it is, and the two cases use different permissions of the network's own: `delete_own` for yours, `delete_others` for somebody else's. Instagram, X and TikTok refuse the second; **on Google Business the only thing that can be deleted is your own reply**, never a review. Reading `GET /social_comment_actions` first is the difference between a button that works and one that always errors.
         *
         *     On X this costs 10 credits.
         *
         *     On `telegram` both are allowed by the network and both depend on a permission the customer controls: the bot has to be an administrator of the discussion group with the right to delete. When it is not, the answer is error 969 — which is the difference between "this network cannot" and "this particular channel cannot".
         *
         *     Requires the `comments:delete` permission (`client_organization_comments:delete` for apps). It works on every plan and does not count as a reply; on the free plan, X answers error `516`.
         */
        delete: operations["deleteComment"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/comments/{id_comment}/files/{index}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Download a comment file
         * @description Fetches one file of a comment (a photo, a GIF, a sticker, a video) from the network now and streams it back without keeping a copy. These files **are not stored by PlanVortex**: they stay on the network, and the comment's `files_urls` says where each one is. `index` is the file's position in `files_urls`.
         *
         *     You need it when a file has no `url`, or when its `url` stopped loading:
         *
         *     • **LinkedIn** gives only the image's id, never a link.
         *     • **Telegram**'s download link carries the bot's token, so it never leaves PlanVortex. A bot can only download up to 20 MB: past that the answer is **1515** with `data.reason: "too_big"` and `data.max_mb: 20`, and the file is only visible in Telegram. Tell the user that, not that the file is gone: it is still there.
         *     • **Bluesky** videos are an HLS playlist that browsers other than Safari do not play; this returns the video file itself.
         *     • **Facebook, Threads and Discord** links expire; this reads the comment again and returns the file behind a fresh link.
         *     • **X** links do not expire, and reading a post again costs money, so X is not re-read: if its `url` no longer loads, the post was deleted and the answer is **1515**.
         *
         *     **1515** means the network no longer has the file (`data.social_network`), and **2602** that the comment has no file at that position. A comment of another organization is **1102**.
         *
         *     Images, videos and audio come back `inline`. Anything else comes back as an `attachment`: someone outside the business posted it, so don't render it inside your own pages.
         *
         *     **Playing it in a browser.** Not every audio or video format plays in every browser: Safari does not play the Ogg/Opus of a Telegram voice note, for instance. Add `playable=1` and an audio or a video comes back converted to a format every browser plays (`audio/mp4` or `video/mp4`). **1517** means it could not be converted; the original is still there without the parameter, and the original is what a download should give.
         *
         *     Requires the `comments:read` permission (`client_organization_comments:read` for apps). It works on every plan; on the free plan, X answers error `516`.
         */
        get: operations["getCommentFile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/comments/{id_comment}/replies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List replies to a comment
         * @description The second level of a comment thread, read live from the network like the thread itself and, on X, charged the same way.
         *
         *     Your own replies written in the last few minutes are injected into the first page even when the network does not list them yet: networks index what you just wrote with a delay, and without this you would post a reply, refresh, and see nothing.
         *
         *     On Discord, the replies to a comment from the channel come from PlanVortex's own inbox and not from a live read: your replies go out through a webhook, and Discord does not say which message they answered. The channel is read every five minutes.
         *
         *     On Google Business a review has **at most one** reply — yours — so this returns zero or one row and there is no tree to walk.
         *
         *     Requires the `comments:read` permission (`client_organization_comments:read` for apps). It works on every plan; on the free plan, X answers error `516`.
         */
        get: operations["getCommentReplies"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/comments/{id_comment}/reply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reply to a comment
         * @description Posts a **public** reply to a comment or a review on the social network it came from. Replying privately to whoever commented is a different thing: a Messenger feature that lives in the messaging endpoints.
         *
         *     The reply is stored immediately, with `author.is_own: true`, without waiting for the network to index it, and the comment it answers is left `replied: true` and `read: true` with `our_reply_external_id` pointing at it.
         *
         *     **On Google Business this is an upsert.** A review has at most one reply, so replying again does not add a second one: it replaces the text of the one that is there, and the stored row is updated in place. Label your button accordingly — "reply" the first time, "edit reply" afterwards.
         *
         *     The text is validated against that network's limit before anything is sent (`comment_characters` in `GET /social_limits`); an empty or over-long text returns error `948` with the limit in `data.max`. With a file, the text is the file's caption, limited by `caption_characters` in `GET /social_reply_attachments` (error `948` with `data.field: caption`), and it can be left empty wherever `text_required` is `false`: every network that takes files except LinkedIn.
         *
         *     **A reply can carry one image or video** on `facebook`, `threads`, `linkedin`, `bluesky`, `discord`, `telegram` and `twitter` (X), the same two ways as a private message:
         *
         *     • **from the file library**: one upload of this organization in `files` (JSON). An upload that does not exist or belongs to another organization answers `806`, with `data.id_upload`.
         *     • **from the computer**: the request is `multipart/form-data` with the file in the `file` field and `text` as another field. The file is not stored anywhere: it goes to the network and is gone. It counts toward the client's daily upload limit (error `815`, with `Retry-After`), which gives it back if the file did not reach the network.
         *
         *     What each network takes, by type and weight, is in `GET /social_reply_attachments` under `comments`, and the file is checked against it before anything is sent or spent. A format or a weight the network does not take answers `1518` with `data.reason` (`type`, `size`, or `files_not_supported` on Instagram, YouTube, TikTok and Google Business, which take text only) and `data.id_upload` or, for a file from the computer, `data.name`. More than one file answers `1509` with `data.max_files`. What went out is noted in the reply's `files_urls`, and `GET .../comments/{id_comment}/files/{index}` downloads it from the network. On X the link arrives with the next read of the thread, because the upload does not return one.
         *
         *     **On X this costs credits**: 10, or 200 if the text contains a link, charged only on success. A file does not change the price: X does not bill the upload.
         *
         *     **On `discord` the reply goes where the comment is.** To a comment in a thread, inside the thread. To a comment from the channel, in the channel and mentioning its author, who is the only person notified.
         *
         *     **On `telegram` the reply is signed by the PlanVortex bot**, not by the channel. It is written in the channel's linked discussion group, which is where Telegram keeps the comments on a channel post — and a channel with no discussion group has no comments at all, which is error 965. Publishing is not affected: a channel post is signed by the channel.
         *
         *     Requires the `comments:create` permission (`client_organization_comments:create` for apps). It works on every plan. On the free plan X answers error `516`, and each reply spends one of the client's replies of the month (comments and private messages together): past the limit the answer is error `515`, with `used`, `limit` and `resets_at` in `data`. The paid plans have no limit.
         */
        post: operations["replyComment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/connect_links": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List connection links
         * @description The authorization URL of each network, so the user can connect an account to this organization.
         *
         *     **A network that cannot produce a link simply does not appear.** That is a legitimate answer, not a failure: it is what happens with `discord` in an organization that has not saved its own bot credentials yet (see `PUT /organizations/{id_organization}/social_credentials/{social_network}`).
         *
         *     **An app cannot call this.** Connecting a social account is an OAuth flow with a person in front of it, so this endpoint only accepts a user token or a temporal connect token; with app credentials it answers error 519. The way an integration does it is to issue a temporal connect token with `GET /organizations/{id_organization}/temporal_connect_token` and hand it to its end user.
         *
         *     **Read `authorization`, not `link`.** Almost every network is `redirect` and you send the person to `link`. Two are not, and neither of them fails visibly if you treat it as one:
         *
         *     • **WhatsApp is not a URL at all.** Its sign-up is Meta's Embedded Signup, a popup you raise with the Facebook JavaScript SDK, so its `link` is an empty string and everything you need to open that popup travels in `authorization`. A client that loops over the list and redirects to `link` sends its user to its own page.
         *     • **Telegram has a link and still is not a redirect.** It opens a chat with the PlanVortex bot, and nobody comes back from it: the account is born minutes later, from the bot being added to a channel, and it is announced over the WebSocket. Open it in another tab and keep listening; redirect to it and there is nobody left to tell.
         *
         *     **With a temporal token issued with `account_selection=integrator`** the list has a single entry: the session's network, with the session's `state` inside its link. Any other link would go back through the hosted flow, which that token cannot use (error 554). Once the person has come back from the network the session is no longer waiting for a link, and this answers 551.
         */
        get: operations["getConnectLinks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/connect_sessions/{id_session}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a connect session
         * @description What your user authorized, so your app can show its own account picker. It only exists for temporal tokens issued with `account_selection=integrator`.
         *
         *     **What arrives at your `redirect_uri`**: `connect_session` and `social_network`, never account ids. When the connection did not finish there is also `error`: the network's own value (`access_denied` when the person cancelled), `no_accounts` when the network returned none (on `instagram`, an account that is not a business account linked to a page), or `connect_failed` together with our `error_code`. In those three cases the session is still `pending` and the person can try again with the same link.
         *
         *     **Only the app that issued the token** can read it, with its own credentials. Any other app gets 551, the same answer as an unknown or expired session: the id travels in a URL and should not confirm to anybody that it exists.
         *
         *     `already_enabled` marks an account that was already connected (a reconnection), which takes no slot. `accounts_used` and `accounts_limit` are the plan counter. A `returned` session lives **thirty minutes**.
         */
        get: operations["getConnectSession"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/connect_sessions/{id_session}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Confirm a connect session
         * @description Enables the accounts your user picked and closes the session. Send an empty list if they picked none: the session closes and nothing is enabled.
         *
         *     **All or nothing.** If the new accounts do not fit in the plan, the answer is 706 with `{limit, used, requested}` and **none** of them is enabled, so you can show that number as it is. Accounts with `already_enabled: true` do not count.
         *
         *     Each enabled account fires the `new_account` webhook to your app, as on any other connection.
         */
        post: operations["confirmConnectSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/contacts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List contacts
         * @description The people the organization talks to through its accounts, newest first. `search` is a full-text search over the name, and `extra_data` filters by your own fields — which is what makes it possible to ask for "the contacts of this campaign" without keeping a second database.
         *
         *     **A WhatsApp contact may have no phone number.** Since 2026 Meta leaves the number out for people who use a WhatsApp username and have not dealt with that business number by phone in the last 30 days. Such a contact's WhatsApp `external_identifier` is their `user_id` (the BSUID, e.g. `ES.13491208655302741918`), not a phone number, so don't show it or dial it as one. You can still write to them: PlanVortex sends through the BSUID. When their number arrives later, the same contact gets it as `external_identifier` and keeps its `_id` and its messages.
         */
        get: operations["getContacts"];
        put?: never;
        /**
         * Create a contact
         * @description Creates a contact by hand, which is how you bring people in from your own system.
         *
         *     **Creating a contact does not let you write to them.** To send the first message the network has to allow it: WhatsApp needs an approved template, and Meta only allows an answer inside 24 hours of the contact writing first. What `social_identifiers` gives you is the link, not the permission.
         *
         *     It needs a paid plan: on the free plan this answers error `516`.
         */
        post: operations["createContact"];
        /**
         * Delete all contacts
         * @description Deletes all the contacts of the organization **and every message exchanged with them**. There is no confirmation step and no undo.
         *
         *     Nothing is deleted on the social networks: the conversations are still there, and reading an account again re-imports the contacts.
         */
        delete: operations["deleteOrganizationContacts"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/contacts/{id_contact}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a contact
         * @description One contact of the organization, with the identifiers it has on each network and your own `extra_data`. Note the envelope: this one answers `{contact}`, while the list answers `{contacts, total}`.
         */
        get: operations["getContact"];
        /**
         * Update a contact
         * @description Changes a contact's name, picture, network identifiers or your own `extra_data` fields. **It answers `{success: true}`, not the updated contact** — read it back if you need the new state.
         *
         *     It needs a paid plan: on the free plan this answers error `516`.
         */
        put: operations["updateContact"];
        post?: never;
        /**
         * Delete a contact
         * @description Deletes the contact **and every message exchanged with them**. Nothing is deleted on the social network.
         */
        delete: operations["deleteContact"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/conversations_total": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Count organization conversations
         * @description The same count as the per-account endpoint, adding up every account of the organization. Use it for the total; use the per-account one to compare channels.
         */
        get: operations["getOrganizationConversationsTotal"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/dashboard": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get the dashboard
         * @description Every block of an organization's home screen in one call: health, publications, metrics, conversations, plan use, AI plans and unread messages.
         *
         *     **A block the caller cannot read is omitted, not refused.** The endpoint lets in anyone who can read at least one block (the organization, publications, publication stats, account stats, accounts, comments, messages or AI plans) and then checks each block on its own: somebody who can only see publications gets their home with that block, not a 403. A caller who can read none of them gets `520`. `available_blocks` says which blocks were allowed, so an absent block for lack of permission and an absent block for lack of data can be drawn differently.
         */
        get: operations["getDashboard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/integrations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List integrations
         * @description The third-party tools connected to the organization, such as a Google Drive account, an RSS feed or a WooCommerce store, with their configuration. Requires the `integrations:read` permission (`client_organization_integrations:read` for apps).
         */
        get: operations["getIntegrations"];
        put?: never;
        /**
         * Connect an integration
         * @description Connects a third-party tool to the organization, such as a Google Drive account, an RSS feed or a WooCommerce store. The body depends on the provider:
         *
         *     - `google_drive`: `{ provider, code }`, where `code` is the OAuth code returned to the redirect of `connect_link`. It is single-use, so the plan allowance is checked **before** the exchange.
         *     - `rss`: `{ provider, url, id_accounts, template?, publication_type?, auto_publish?, import_image? }`. The feed is read once to validate it and to take its title, and every item it already has is recorded as seen — connecting a blog never publishes its back catalogue.
         *     - `woocommerce`: `{ provider, url, consumer_key, consumer_secret }`, a **read** key created by hand in the store. The keys are tried against the store before anything is saved, and an organization can connect several stores: each one takes one integration of the allowance. The approval button (`connect_link`) does the same without anyone copying a key, and is the better way whenever the store allows it.
         *
         *     Requires the `integrations:create` permission.
         */
        post: operations["addIntegration"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/integrations/{id_integration}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an integration
         * @description One integration of the organization, with its provider, its configuration and its current error, if any.
         *
         *     Requires the `integrations:read` permission.
         */
        get: operations["getIntegration"];
        /**
         * Update an integration
         * @description Changes an integration's name, whether it is enabled, and its `config`. The config is merged, not replaced: `seen_guids` and `last_checked` belong to the job. Credentials are never updated here; for that, `POST .../reconnect`. Changing a feed's `url` here keeps the items it had already seen, so the new feed's back catalogue would be published on the next sweep — change a feed's URL through `/reconnect`, which revalidates it and marks its current items as seen.
         *
         *     **A store's `config` cannot be edited at all** (`2220`, and nothing of the request is applied): its `url` decides which server receives the stored key, so whoever could change it could send the key, which also reads the store's orders and customers, anywhere. Changing store is reconnecting, which tries the key against the new URL.
         *
         *     A disabled integration stops consuming plan allowance. Enabling one or changing its config clears `error_code`, so the job retries it.
         *
         *     Requires the `integrations:update` permission.
         */
        put: operations["updateIntegration"];
        post?: never;
        /**
         * Delete an integration
         * @description Revokes the credentials at the provider, when the provider allows it, and deletes the connection.
         *
         *     **A WooCommerce key cannot be revoked from outside**: WooCommerce does not let an app delete its own key. Tell the user to delete it in WooCommerce → Settings → Advanced → REST API; it is the one whose description starts with "PlanVortex - API" (when it was created with the button) and whose key ends in `config.key_ending`. Until then the key stays alive in their WordPress, unused.
         *
         *     Files already imported are **not** touched: they are your files, in your library. Disconnecting Drive never empties anyone's library.
         *
         *     Requires the `integrations:delete` permission.
         */
        delete: operations["deleteIntegration"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/integrations/{id_integration}/picker_config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get the file picker configuration
         * @description Short-lived settings the browser needs to open the provider's own file picker. For Google Drive's Picker: a fresh access token for the connected account (scope `drive.file`, ~1 hour), the browser API key and the project number that acts as the Picker's `appId`.
         *
         *     Behind `files:create` and **not** `files:read`: whoever cannot put files into the library has no use for a Drive token.
         *
         *     Returns `2203` if the connection needs reconnecting, and `2201` if the provider has no picker.
         */
        get: operations["getIntegrationPickerConfig"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/integrations/{id_integration}/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List store products
         * @description One page of the catalogue of an integration whose provider has `catalog: true` (a WooCommerce store), to choose the products of a `from_catalog` AI plan. Read **live** from the store on every call.
         *
         *     - **Paginated by an opaque `cursor`**, not by page number: send back `next_cursor` as it came, and stop when it is absent.
         *     - **What the public cannot see does not come**: drafts, private products and products hidden from the catalogue. **What is out of stock DOES come, with `available: false`**: show it marked and do not let it be chosen.
         *     - `price` is text to copy verbatim, as the store displays it. Absent means no price, and it is also absent on taxable products while the store's `config.tax_location_missing` is true.
         *
         *     A store that rejects its key (`2211`) is marked with that `error_code` until it is reconnected, and shows up as `connected: false`. A firewall (`2212`) or a store that does not answer (`2213`) does not mark it: that fixes itself, or on the store's side.
         *
         *     Requires the `integrations:read` permission.
         */
        get: operations["getIntegrationProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/integrations/{id_integration}/reconnect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reconnect an integration
         * @description Renews the credentials of an existing integration, or revalidates a feed's configuration, **on the same document**. Use it when the OAuth token expired or the provider revoked it (`2203`).
         *
         *     The body is the same one you would send to connect: `{ provider, code }` for an OAuth provider, or the form fields for a feed or a store. A store can also be reconnected with its approval button: `connect_link` with `id_integration`, and no call here. It is handled by the same provider logic, so a feed that still cannot be read is still a `2205`.
         *
         *     Use this instead of deleting and connecting again. Reconnecting keeps the `_id` (publications created by a feed reference it), the connection date and the feed's seen items — deleting and reconnecting a feed would republish the blog's whole back catalogue on the next sweep.
         *
         *     What it does not touch: `enabled` (reconnecting never switches on a disabled integration, because that consumes plan allowance) and the creation date. `error_code` is cleared, so the background jobs pick it up again. `name` is kept unless the connection now points somewhere else (another Google account, another feed URL, another store), in which case the new one is taken.
         *
         *     No allowance check: nothing new is created, so it works even with the plan full.
         *
         *     Requires the `integrations:update` permission.
         */
        post: operations["reconnectIntegration"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/integrations/{provider}/connect_link": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an integration connect link
         * @description The link to send the user to, for providers whose `connect_link` is true; anything else returns `2201`.
         *
         *     - `google_drive`: Google's consent screen. The user comes back to `{FRONT_APP}/connect/integration/google_drive` with a `code` to post to `POST /organizations/{id_organization}/integrations`.
         *     - `woocommerce`: the store's own approval page (`/wc-auth/v1/authorize`), so the store `url` is required (`connect_link_fields`). The store is checked **now, without credentials** (https, a firewall in front, whether WooCommerce is there), so what is going to fail fails while the user is still in your app. The person approving must be able to manage WooCommerce in that WordPress (an administrator or a shop manager). After approving, the store sends a read-only key straight to PlanVortex, and the user comes back to `{FRONT_APP}/connect/integration/woocommerce?id_integration=…&success=…&user_id=…`.
         *
         *     **After a store's link, do not trust `success`: read `GET .../integrations/{id_integration}`.** A `2200` means the key never arrived (the user cancelled, or the store's call failed); `error_code` `2219` means it is still being checked (a few seconds; poll, and if it stays there, reconnect); any other `error_code` is what failed; none means connected. The link lasts 15 minutes and works once. The allowance is checked here (`1404`) so nobody approves a key that would be refused, and again when the key arrives.
         *
         *     Requires the `integrations:create` **or** `integrations:update` permission: the consent link is needed both to connect a new integration and to reconnect one that already exists (`POST /organizations/{id_organization}/integrations/{id_integration}/reconnect`). Reconnecting a store with `id_integration` requires `integrations:update`.
         */
        get: operations["getIntegrationConnectLink"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/limits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get organization limits
         * @description The limits in force for an organization: accounts, integrations, apps, X credits and AI credits.
         */
        get: operations["getOrganizationLimits"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/metrics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get organization metrics
         * @description Account statistics added up across the organization, on the axis asked for in `group_by`.
         *
         *     **Not every metric adds up the same way.** `impressions` over a week is the sum of the seven days, but `followers` is the *last* value of each account: adding up seven snapshots of "1.200 followers" would report 8.400. The aggregation already knows which is which — do not add up the series yourself.
         *
         *     A metric that a network does not publish is simply absent. It is not a zero.
         */
        get: operations["getOrganizationMetrics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/organizations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List child organizations
         * @description The organizations that hang from this one, paginated, optionally with what each one is using of its plan (`getUse`).
         */
        get: operations["getChildOrganizations"];
        put?: never;
        /**
         * Create a child organization
         * @description Creates an organization that hangs from this one, with its own share of the client's resources set in `actual_plan`.
         */
        post: operations["createOrganizationInsideOrganization"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publication_groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List publication groups
         * @description The publication groups of the organization, newest first, and how many publications each one has.
         *
         *     There is no call to create a group: it is created the first time you name it in `group`, when you create or update a publication.
         *
         *     Requires the `publications:read` permission.
         */
        get: operations["getPublicationGroups"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publication_groups/{id_group}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Rename a publication group
         * @description Changes the name of a group, and with it the `group.name` of every publication in it.
         *
         *     Requires the `publications:update` permission.
         */
        put: operations["updatePublicationGroup"];
        post?: never;
        /**
         * Delete a publication group
         * @description Deletes the group and keeps its publications, which are left without a group. Nothing changes on the social networks.
         *
         *     Requires the `publications:update` permission, and not `publications:delete`, because no publication is deleted.
         */
        delete: operations["deletePublicationGroup"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publication_groups/results": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Compare publication groups
         * @description What each publication group achieved, compared with the usual posts of the organization on the same networks. The plans of the AI planner are in the same list, with `type` in `ai_plan`.
         *
         *     There are two ways to ask:
         *
         *     - **A period**: with `from_date` and `to_date`, or without dates for the last 30 days. Each group counts only what it published in those days, and groups that published nothing in them are left out.
         *     - **One group**: send its identifier in `group` and no dates. You get the whole group, from its first post to its last, however long ago that was. It is in the answer even if nothing has gone out yet, with what is still scheduled.
         *
         *     `range` says which days were measured. The average each group is compared with covers those same days.
         *
         *     An AI plan is in the list when its week starts inside the range, with the same figures as `GET .../ai_plans/results`, which also has what it cost in credits. A post of a plan that is also in a group counts in both rows.
         *
         *     Covers this organization only, not its children. Requires both `publications:read` and `publication_stats:read`. AI plans also need `ai_plans:read`: without it the list has only groups.
         */
        get: operations["getPublicationGroupResults"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publications/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List publications with metrics
         * @description Publications sent in the range, each with its last known normalized metrics, ordered by the requested metric. Covers the organization **and its children**.
         *
         *     Two things to keep in mind when reading the response:
         *
         *     - `summary` always covers the **whole organization**; `social_network` and `accounts` filter only the listing. Pass `summary=false` when paging so the aggregates are not recomputed on every page — they only depend on the date range.
         *     - Publications that have **not been measured yet** are included, with `metrics` absent. That is the difference with `/publications/top`, which can only rank what has already been measured. An absent metric is not a zero.
         *
         *     Only `sended` publications are listed: a draft or a scheduled publication has nothing to measure.
         */
        get: operations["getPublicationsStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publications/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get publication counts
         * @description How many publications there are by state, by network and by day.
         *
         *     **`by_day` and `published_by_day` answer different questions over different sets.** `by_day` counts by *creation* date — work done — and `published_by_day` counts by *publish* date and only what actually went out. A publication written last month and published yesterday appears in the second and not in the first, which is the normal case for anybody scheduling two weeks ahead.
         */
        get: operations["getPublicationsSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publications/top": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List top publications
         * @description The publications with the highest value of one metric.
         *
         *     **A publication whose network does not report that metric does not compete**, it is left out of the ranking rather than ranked as a zero. That is why asking for `saves` can return fewer rows than asking for `engagement`.
         */
        get: operations["getTopPublications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List publications
         * @description Every publication of the organization, paginated and filterable by date, text, network, account, state, group and origin.
         */
        get: operations["getPublications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publish/{id_publication}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a publication
         * @description One publication with its text, files, state, schedule and, if it failed, the errors the network returned.
         *
         *     A **deleted** publication answers error 917, the same as one that never existed: the delete is soft on our side, but it is a delete for the API.
         */
        get: operations["getPublication"];
        /**
         * Update a publication
         * @description Changes the text, files, publication date or state of a publication in PlanVortex.
         *
         *     **A publication that has lost files** (see `expired_files` in `Publication`) goes out again once the content changes, or when the body carries `expired_files: null`. Changing only the date or the state is not enough: it ends in `withErrors` with `publication_errors[].code = 2509`.
         *
         *     **The group and `written_with_assistant` are the only things you can change on a post that is already published.** Send one or both and nothing else: it works in any state, the content is not checked again and nothing is sent to the network.
         */
        put: operations["updatePublication"];
        post?: never;
        /**
         * Delete a publication
         * @description Deletes a publication in PlanVortex and, if it was already sent, removes the post from the network too. It stops being readable by identifier afterwards, so deleting twice answers error 917. For an already-sent X (Twitter) publication, removing the tweet on X is a paid action that consumes 10 X credits; it is only removed on X when there are enough credits. Returns error 940 when the X credit pool is exhausted.
         *
         *     **On Telegram there is a 48-hour window.** Past it the Bot API refuses to delete a message whatever the bot's role is, and the answer is error 966 with `published_date` and `max_hours` in `data` — so the sensible thing is to grey the button out rather than offer it and fail. Error 969 is the other case: the bot is no longer allowed to delete there. And an album is several messages: all of them go, or the post would be left half-published in the channel.
         *
         *     **Deleting a publication that is still `publishing` with `pending_publish` stops it**: PlanVortex stops asking Instagram and never publishes it, unless the check running at that very moment has already done so.
         */
        delete: operations["deletePublication"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publish/{id_publication}/comments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List comments on a publication
         * @description Reads the comment thread of a publication live from the social network and reconciles it with what is stored. The network wins on text, counters and existence; the stored copy only contributes `_id`, `read` and `replied`. Comments the network no longer returns are marked deleted and stop appearing in the inbox.
         *
         *     **On X this call costs money.** X bills per unit read, so the response carries `credits_consumed` with what this particular read spent from the client's monthly pool. It is `0` on every other network. Charging happens after the read and by real units: a failed call charges nothing, and a page with three replies is not charged for fifty.
         *
         *     Use this one when the comment has an `id_publication`. When it does not — a review hangs off a listing — use the per-account endpoint instead.
         *
         *     **On `telegram` it is not live**, and that is the one exception to everything above: there is no endpoint in the Bot API that lists the replies to a post, so this returns PlanVortex's own inbox — what the bot has seen since the channel was connected. Nothing is reconciled and nothing is swept as deleted, because there is nothing to compare against.
         *
         *     Requires the `comments:read` permission (`client_organization_comments:read` for apps). It works on every plan; on the free plan, X answers error `516`.
         */
        get: operations["getPublicationComments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publish/{id_publication}/metrics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get publication metrics
         * @description Reads a publication's current metrics from its social network, with only the metrics that network reports. For X (Twitter) publications, fetching metrics on demand is a paid read that consumes 5 X credits from the client's monthly pool, only when X answers; returns error 940 when it is exhausted.
         *
         *     Fields the network did not report are **omitted from the response**, which is not the same as a zero — see the `PublicationStats` schema.
         */
        get: operations["getPublicationMetrics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publish/{id_publication}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Retry a publication
         * @description Sends a publication that ended in state `withErrors` to its social network again, WITHOUT changing its content.
         *
         *     The publication is sent during the request, so the response already carries the outcome: `state: "sended"` if it went out, or `state: "withErrors"` with the errors of THIS attempt if it failed again. An Instagram video can also come back in `publishing` with `pending_publish`: the attempt goes on in the background, and the retry is already spent (see `pending_publish` in `Publication`).
         *
         *     On Instagram, a retry is worth it after a **999** (Meta ran out of time) and pointless after a **998** (Meta rejected the file): change the file with a `PUT` first. A scheduled publication whose date has not arrived yet goes back to `ready` and the scheduler picks it up at its time.
         *
         *     Retrying is also pointless after a **2509**: a file of the publication is no longer in the library. Update the publication first, with other files or with `expired_files: null`.
         *
         *     Every accepted call spends one retry, even when the publication fails again — what the endpoint promises is an attempt, not a success. The limit is `max_retries`, also served by `GET /publication_limits`. Once it is spent the way to try again is to update the publication (`PUT`), which resets the counter to 0, or to create a new one.
         */
        post: operations["retryPublication"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/publish/{id_publication}/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a publication's metric history
         * @description Time series of everything already measured for this publication: one row per day, from oldest to newest.
         *
         *     Unlike `/metrics`, this endpoint **does not call the social network** and therefore **never consumes X (Twitter) credits** — it only reads what the collector already stored. Use it to draw a publication's evolution; use `/metrics` only when you deliberately want a fresh read.
         *
         *     Statistics are collected for **30 days** after publishing, on a decreasing cadence (every 6 h for the first 48 h, then daily, then weekly). Past that window `next_stats_update` is omitted and the series stops growing.
         *
         *     Each row is the publication's **running total** at that date, not that day's increment: to get the daily delta, subtract consecutive rows. An empty `series` is a valid answer (publication just sent, or a network that reports no statistics for that content), not an error.
         */
        get: operations["getPublicationStatsHistory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List organization roles
         * @description Returns the roles defined in the organization, paginated.
         *
         *     Access: the caller needs either the client-level permission `client_organization_roles:read` or the organization-level permission `organization_roles:read`.
         */
        get: operations["getOrganizationRoles"];
        put?: never;
        /**
         * Create an organization role
         * @description Creates a role inside the organization with the list of organization permissions it grants. The name must be unique within the organization (error `1205`) and every permission must be a valid organization permission (error `1201`).
         *
         *     Access: the caller needs either the client-level permission `client_organization_roles:create` or the organization-level permission `organization_roles:create`.
         */
        post: operations["createOrganizationRole"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/roles/{id_rol}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update an organization role
         * @description Replaces the name and the permission list of the role. **Both properties are overwritten**, so send the complete permission list and not just the ones you are adding.
         *
         *     Default roles cannot be updated (error `1207`).
         *
         *     Access: the caller needs either the client-level permission `client_organization_roles:update` or the organization-level permission `organization_roles:update`.
         */
        put: operations["updateOrganizationRole"];
        post?: never;
        /**
         * Delete an organization role
         * @description Deletes a role of the organization, and the users that belonged to it lose the permissions it granted. Default roles cannot be deleted (error `1207`).
         *
         *     Access: the caller needs either the client-level permission `client_organization_roles:delete` or the organization-level permission `organization_roles:delete`.
         */
        delete: operations["deleteOrganizationRole"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/roles/{id_rol}/invite": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Invite someone to an organization role
         * @description Sends an invitation email with a temporary link and assigns the invited user to the role.
         *
         *     If nobody exists with that address, a disabled user is created and enabled when the invitation is accepted. If the address is already a disabled invited user, the invitation is re-sent.
         *
         *     Returns `609` if the address is not valid and `508` if the email could not be sent. A person has to have their own email verified to invite, or the answer is `546`; an app token is not asked for it.
         *
         *     Access: the caller needs either the client-level permission `client_organization_roles:create` or the organization-level permission `organization_roles:create`.
         */
        post: operations["inviteUserToOrganizationRole"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/roles/{id_rol}/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List users of an organization role
         * @description Returns the users that belong to the role, with the roles each of them holds in this organization. Paginated.
         *
         *     A user that no longer exists in the identity provider is skipped instead of breaking the listing, so `users` may be shorter than `total`.
         *
         *     Access: the caller needs either the client-level permission `client_organization_users_roles:read` or the organization-level permission `organization_users_roles:read`.
         */
        get: operations["getUsersInOrganizationRole"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/roles/{id_rol}/users/{id_user}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add a user to an organization role
         * @description Gives a user who already has a PlanVortex account a role in the organization, with the permissions it grants. Idempotent: adding the same user twice does nothing.
         *
         *     Users are unlimited on every plan. To bring in somebody who is not a PlanVortex user yet, use the invite endpoint instead.
         *
         *     Access: the caller needs either the client-level permission `client_organization_users_roles:create` or the organization-level permission `organization_users_roles:create`.
         */
        post: operations["addUserToOrganizationRole"];
        /**
         * Remove a user from an organization role
         * @description Takes a role in the organization away from a user, who loses the permissions it granted. The last user of a default role can be removed too: an organization's `Admin` role is allowed to end up with nobody in it.
         *
         *     Access: the caller needs either the client-level permission `client_organization_users_roles:delete` or the organization-level permission `organization_users_roles:delete`.
         */
        delete: operations["removeUserFromOrganizationRole"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/social_credentials/{social_network}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Save own app credentials
         * @description Saves the organization's own Discord application (its client id, secret and bot token), which that network needs before any account can connect. **Bring your own bot.** On every network but one, the application talking to the social network is PlanVortex's. On `discord` it is the client's: the organization creates its own application in Discord's developer portal and saves its credentials here.
         *
         *     The reason is not technical. The permission that lets an application read the **text** of messages (`MESSAGE_CONTENT`) is reviewed **per application** once it is reachable by more than 10.000 users, so one shared application would drag every client on the platform into an annual review the first time a single community grew. This way the exposure stays with the client that caused it.
         *
         *     Three consequences worth building against:
         *
         *     • **Until this is saved, `discord` does not appear in `GET /organizations/{id_organization}/connect_links` at all** and every Discord call answers error 960. That is the initial state of every organization, not a failure.
         *     • **Secrets are write-only.** They are stored encrypted and never come back: the organization object returns `client_id`, `application_name`, `verified_date` and the two booleans `has_client_secret` / `has_bot_token`, never the values. **What you do not send is kept**, so the `client_id` can be corrected without resending the token.
         *     • **Saving validates against Discord first** (`GET /oauth2/applications/@me`) and stores nothing if that fails. It also catches the two portal switches that would otherwise break the OAuth flow with no explanation: *Public Bot* must be **on** and *Requires OAuth2 Code Grant* must be **off**.
         *
         *     Requires the `organization:update` permission (`client_organization:update` for apps).
         *
         *     There is no GET on purpose: everything readable already travels inside the normal organization object, in `social_credentials`.
         */
        put: operations["updateOrganizationSocialCredentials"];
        post?: never;
        /**
         * Delete own app credentials
         * @description The organization stops being able to connect accounts on that network, and the network disappears from `connect_links` again.
         *
         *     **Accounts already connected are not touched.** Publishing through a Discord channel goes out through that channel's incoming webhook, which does not depend on these credentials — what stops working is reading comments and statistics, which needs the bot.
         */
        delete: operations["deleteOrganizationSocialCredentials"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/temporal_connect_token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Issue a temporal connect token
         * @description Returns a URL that lets **a person** connect a social account to this organization without a PlanVortex account of their own. Your `client_secret` never leaves your server.
         *
         *     It exists because **an app cannot connect accounts**: `connect_links` and `account-connect` refuse app credentials with error 519, since authorizing Instagram is an OAuth flow with a human in front of it. The shape of the integration is therefore:
         *
         *     1. Your server asks for this token — **this endpoint is the one that requires app credentials**, and a user token is refused. So is a temporal connect token: it cannot renew itself, which is what keeps its life a real limit rather than the first link of a chain.
         *     2. You send your end user to the `url` that comes back, by redirect or in an iframe. The bare
         *        `token` comes back too, so a server-side client can authenticate with it directly instead of
         *        parsing it out of that URL.
         *     3. With that token the browser completes `connect_links` and `account-connect`.
         *
         *     The token lasts **fifteen minutes**, is tied to **this** organization — using it against another answers error 1101 — and carries only two permissions: create accounts and read the organization. It is the piece designed for a browser, and the only credential of ours that belongs there.
         *
         *     **It connects once.** As soon as an `account-connect` succeeds, the token stops being able to connect anything else and answers error 543; the `enable` calls that finish that same connection keep working until it expires. Issue a new one per connection — they are free and immediate.
         *
         *     **If you pass `social_network`, the token is bound to that network** and will not connect any other (error 544). Leave it out to let the person pick.
         *
         *     **Or show the account picker yourself** with `account_selection=integrator`. By default PlanVortex shows the screen where the person picks which accounts to enable, and only then sends them to your `redirect_uri`. In this mode that screen is yours:
         *
         *     1. The `url` that comes back is **the network's own authorization page**, so the person goes there straight from your app. Keep the `connect_session` id next to your user's session.
         *     2. When they finish, the network sends them through PlanVortex, which renders nothing, to `redirect_uri?connect_session=…&social_network=…`. Check that the id is the one you started.
         *     3. Read the accounts with `GET /organizations/{id_organization}/connect_sessions/{id_session}`, show your picker, and confirm with `POST /organizations/{id_organization}/connect_sessions/{id_session}/confirm`.
         *
         *     This mode needs `redirect_uri` and `social_network` (error 549): your app also picks the network. `telegram` cannot use it (error 550), because its link opens a chat that never comes back to the browser. On `whatsapp` the `url` is still a PlanVortex page with one button, because Meta's popup only opens on our domain; the picker after it is yours.
         *
         *     PlanVortex's domain does show in the address bar on the way back: networks only return to the URLs registered in their own portals.
         *
         *     If you send `redirect_uri` it has to be one of the app's `redirect_urls`, or the call answers error 532.
         */
        get: operations["createTemporalConnectToken"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/unread_comments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Count unread comments
         * @description The number for the inbox badge: unread, non-deleted comments of the organization, leaving out the ones you wrote yourself.
         *
         *     Requires the `comments:read` permission (`client_organization_comments:read` for apps). It works on every plan; on the free plan X comments are not counted.
         */
        get: operations["getTotalUnreadComments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/unread_messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Count unread messages
         * @description How many incoming messages are still unread across every account of the organization, in total and per account. `total` is the number for a badge; `accounts` says which account holds them, so an inbox can mark the right one instead of making the user open each. It costs one query: do not compute it by walking the conversations.
         */
        get: operations["getUnreadMessages"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/uploads": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List files
         * @description The organization's file library: images and videos, newest first. Covers are not listed: a cover belongs to its video.
         *
         *     Every filter is optional and they combine with each other (AND). `total` counts what matches the filters, not the whole library. A value that does not fit is an `813`, never a filter silently ignored.
         *
         *     **Whose files.** An app sees every file of the organization. A signed-in user sees their own files plus the ones uploaded by apps and integrations, and with `scope=organization` also the ones uploaded by the other members.
         *
         *     Each file says how many publications that have not gone out yet use it (`pending_publications`) and when the automatic cleanup will delete it if nobody uses it before (`cleanup_date`). To see what is about to go, ask for `expires_within=7&sort=cleanup_date`.
         */
        get: operations["getUploads"];
        put?: never;
        /**
         * Upload a file
         * @description Adds an image or a video to the organization's file library, ready to attach to publications.
         *
         *     **It is not stored forever.** It is deleted when it goes 30, 60 or 90 days without use, depending on the plan (see `cleanup_date`), and there is a daily upload limit (error `815`).
         *
         *     **Made with AI.** Send `ai_generated` as `true` to declare it, or `false` to say it is not. Leave it out and the file decides: if its C2PA manifest or IPTC metadata says it was generated or edited with AI, it is stored marked with `source: "detected"` (see `AiImageOrigin`). The mark is read before any conversion, and the file is stored as it came.
         */
        post: operations["addUpload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/uploads/{id_upload}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a file
         * @description One file of the library with its details, and the publications that have not gone out yet and use it.
         */
        get: operations["getUpload"];
        /**
         * Update a file
         * @description Update an uploaded file: its cover, and whether it is made with AI. Only the properties sent are changed.
         *
         *     **Made with AI.** `{"ai_generated": true}` marks it (`source: "user"`), `{"ai_generated": false}` unmarks it. What PlanVortex's planner generated cannot be unmarked (`811`). Changing the mark also updates `ai_generated.image` on the publications that use the file and have not been sent yet.
         */
        put: operations["updateUpload"];
        post?: never;
        /**
         * Delete a file
         * @description Removes a file from the organization's library, and a video's cover with it.
         *
         *     A file that a pending publication uses (`draft`, `ready`, `publishing` or `withErrors`) is not deleted: error `808`, with the publications in `data.publications`. Send `forceDelete=true` to delete it and take it out of them. What was already published stays on the networks.
         */
        delete: operations["deleteUpload"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/uploads/bulk_delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete several files
         * @description Deletes the files in `ids`, or the ones that match `filter`. Send one of the two, never both.
         *
         *     **Try it first with `dry_run: true`.** The answer has the same shape and nothing is deleted: `deleted` and `freed_bytes` say what the real call would do.
         *
         *     **A file that a pending publication uses is never deleted here**, and there is no way to force it. It comes back in `skipped` with code `808` and the publications that use it. Pending means `draft`, `ready`, `publishing` or `withErrors`. To delete one anyway, use `DELETE .../uploads/{id_upload}?forceDelete=true`.
         *
         *     The filters are the ones of the listing and mean the same, so `GET .../uploads` with the same values shows what this would touch. Three differences, so that a mistake cannot delete more than intended: an unknown key is an `813`, so is a filter with no value (`null` or an empty string, which the listing ignores), and a filter that everything matches (empty, or only `unused: false` or `min_size: 0`) is an `814`.
         *
         *     One call deletes up to 500 files. If more matched, `remaining` says how many are left: repeat the same call until it is `0`. Deleting a video also deletes its cover. Deleted files cannot be recovered, and what was already published stays on the networks.
         *
         *     Requires the `files:delete` permission (`client_organization_files:delete` for apps).
         */
        post: operations["bulkDeleteUploads"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/uploads/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import files from an integration
         * @description Brings files the user picked in the provider (Google Drive's own Picker) into the organization's library. See the Integrations schema for how to connect one and get the picker token.
         *
         *     The checks run in this order, and the order matters: format first (before touching the network — downloading 180 MB only to reject the format would be absurd), then the client's daily upload limit, then a streamed download that counts the bytes as they arrive and aborts on the limit (the size the provider declares is informative and is never trusted), then HEIC→JPEG conversion where needed.
         *
         *     **The response is deliberately partial**: `uploads` carries what got in and `errors` what did not, so picking six files and getting five plus one named failure is the normal, expected outcome — not an error.
         *
         *     Requires the `files:create` permission (`client_organization_files:create` for apps).
         *
         *     The AI mark is read from each file before the HEIC conversion, as on upload (see `AiImageOrigin`). A wrong `ai_generated` on one file is reported for that file in `errors` (`812`).
         */
        post: operations["importUploads"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/uploads/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get the storage summary
         * @description How much the organization's files take up, in bytes. It is information, because no plan has a storage limit. It counts the files of every member, whoever asks, except `expiring_soon`.
         *
         *     `organization` is this organization alone, split by kind. It includes covers and the files of every member, so the sizes you add up from the listing can be lower.
         *
         *     `pool` adds up every organization that shares a plan with this one: those without a plan of their own share their parent's or the client's, so `pool.used_bytes` can be higher than `organization.bytes`. It is the same figure as `actual_use.space`.
         *
         *     `expiring_soon` is what the automatic cleanup will delete in the next 7 days if nobody uses it before. It counts the files whoever asks would see in the listing, so `GET .../uploads?expires_within=7` with the same `scope` returns exactly those.
         *
         *     `daily_upload` is the client's, shared by all its organizations.
         *
         *     Requires the `files:read` permission (`client_organization_files:read` for apps).
         */
        get: operations["getUploadsSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/use": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get plan usage
         * @description What this organization has been assigned, what it is using, and the limits in force, in one call.
         *
         *     It exists so that drawing a progress bar does not mean asking for the client's whole organization list — which is what it used to take, and which needs a client-level permission an organization user has no reason to have.
         *
         *     An organization with no plan of its own inherits the closest parent that has one.
         */
        get: operations["getOrganizationUse"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/organizations/{id_organization}/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List organization users
         * @description Every user who holds any role in the organization, with their username, email and name.
         */
        get: operations["getUserInOrganizationRole"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/planner_templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List AI planner templates
         * @description What an AI plan can be generated FROM, and what each source allows.
         *
         *     A template is the **source** of the content, not the wizard's flow: sharing, publish days, language, tone and images stay cross-cutting options, and every template declares which of them it accepts. Send the chosen one as `template` when creating a plan (`POST /ai_plans`), together with its `source`.
         *
         *     • **`generates_images: false` means the pictures come from the source** — your own photos, your catalogue — so the plan spends **no image credits at all**. A week of 7 publications with a picture on each goes from 519 credits to 48, and it is worth saying out loud before the plan is created.
         *     • **`regenerate` is per template.** A template that did not generate the image cannot regenerate it: offer that button anyway and the user pays 70 credits to replace their own photo with an invented one.
         *     • **`orchestration_cost` is an ESTIMATE, not the bill.** The real charge is per use (what the provider reports). `orchestration_cost_per_source_item` is what each unit of the source adds on top — one vision pass per image.
         *     • **A plan is WEEKLY, and the source does not extend it.** With `max_source_items` photos but fewer slots left in the week, the extra ones are dropped and the plan carries warning 2117 in `ai_plan.warnings`. Say it in your UI *before* creating the plan, not after charging for it.
         *     • **`source_fields` is what the source step is made of.** The simple types are ordinary controls; `uploads_with_description` and `catalog_products` are the signal that the step needs a component of its own.
         *     • **Not every network fits every template.** `unsupported_networks` lists the ones whose accounts a plan of that template cannot carry (2120): offer only the rest, instead of letting the user pick a YouTube account for a week of product photos.
         *     • **The fields carry their own limits.** `max` and `min` are in the field's own units — characters of a text, items of a list, **days** for a date — and `source_requires_any` names the fields of which at least one is needed (`from_text`: the URL or the pasted text; `from_catalog`: a Meta catalogue account or a connected store). Read them from here; hardcoding them is how a wizard ends up rejecting at a number the server does not use.
         */
        get: operations["getPlannerTemplates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/publication_limits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get general publication limits
         * @description Limits that apply to a publication whatever network it goes to. Today there is one: how many times a failed publication can be retried by hand with `POST /organizations/{id_organization}/publish/{id_publication}/retry`.
         *
         *     It is published for the same reason as `/social_limits`: a 3 written into a client stays a 3 the day the server raises it to 5, and the button would promise a retry the API refuses.
         */
        get: operations["getPublicationLimits"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/social_capabilities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get network capabilities
         * @description The full matrix of what each network supports: publishing, messages, comments, products, statistics and the publishing options it asks for. It is the **single source of truth** about what a network can do: the catalogue publishes it, the backend checks it before acting, and your integration should filter its account pickers with it rather than keeping a list of its own.
         *
         *     `comments` is the coarse gate — whether the network has comments at all. Which *actions* it allows on one is a finer question and lives in `GET /social_comment_actions`, because the shape here is `{[capability]: boolean}` and nesting an object inside would break it.
         *
         *     Today `comments: true` is the answer of Facebook, Instagram, Threads, LinkedIn, TikTok, X, YouTube, Google Business, Bluesky, Discord and Telegram. WhatsApp, Slack and Pinterest answer `false`, for reasons of theirs and not ours — on Pinterest the API *counts* a pin's comments and offers no way to read them, so the figure shows up in the publication's statistics and there is still no inbox.
         *
         *     **Three of the keys are about publishing, not about reading.** `destinations` says the network publishes into places inside the account and every publication has to name one — a Pinterest board, read with `GET /organizations/{id_organization}/accounts/{id_account}/destinations`. `link` says a publication carries a destination link of its own, separate from its text. Both are `false` everywhere but `pinterest` today. `reply_control` says a publication can choose who can reply to it, and is `true` only on `threads`. The three are the reason to ask this matrix instead of keeping a list of your own: a composer with its own copy of which network has which field is exactly what drifted with the character limits.
         *
         *     **Four more are what TikTok's content sharing guidelines ask a composer to show**, and are `true` only on `tiktok` today: `visibility` (on TikTok, with no default), `interactions`, `commercial_content`, and `publish_settings`, which says the options each account allows must be read from `GET /organizations/{id_organization}/accounts/{id_account}/publish_settings` instead of a fixed list.
         *
         *     **`statistics` says whether PlanVortex reads any metric of that network.** It is `true` on every network but `whatsapp`, which does not publish and has no metrics to read. Use it to decide which accounts to offer on a statistics screen (or filter the account list with `capability=statistics`) instead of finding out from an empty series.
         *
         *     A `true` here is about the **network**, not about one account of it: a Telegram channel with no linked discussion group answers 965 on its comments even though the network has them, and a TikTok account answers 2600 until comments are turned on for it in the dashboard.
         *
         *     Only needs authentication.
         */
        get: operations["getSocialCapabilities"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/social_comment_actions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get comment actions per network
         * @description The fine-grained matrix of what each network lets you do to a comment: reply, hide, delete your own and delete somebody else's. Read it before painting controls. Networks without comments answer `false` to all four.
         *
         *     The differences are real and each has a reason in the network's own API:
         *
         *     | Network | reply | hide | delete_own | delete_others |
         *     | --- | --- | --- | --- | --- |
         *     | `facebook` | yes | yes | yes | yes |
         *     | `instagram` | yes | yes | yes | **no** — Instagram only lets you hide someone else's |
         *     | `youtube` | yes | yes | yes | yes — the channel owner really does moderate |
         *     | `linkedin` | yes | **no** — there is no hide endpoint | yes | yes |
         *     | `twitter` | yes | yes | yes | **no** — you cannot delete another account's post |
         *     | `google_business` | yes | **no** | yes — **your reply**, never the review | **no** |
         *     | `bluesky` | yes | yes — through the post's `threadgate` | yes | **no** — the reply lives in somebody else's repository |
         *     | `discord` | yes | **no** — Discord has no hide, only delete | yes | yes |
         *     | `telegram` | yes | **no** — Telegram has no hide either | yes | yes — with the bot as an admin of the discussion group, otherwise error 969 |
         *     | `threads` | yes | yes | yes | **no** — deleting somebody else's reply is not a permission you lack, it is a call that does not exist in the API |
         *     | `tiktok` | yes | yes | yes | **no** — TikTok only lets you hide someone else's |
         *     | `whatsapp`, `slack`, `pinterest` | no | no | no | no |
         *
         *     Only needs authentication.
         */
        get: operations["getSocialCommentActions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/social_limits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get network limits
         * @description Every limit a publication is validated against, indexed by limit and then by network.
         *
         *     Read it before building a composer. A few traps worth knowing:
         *
         *     • **`characters` is not always the only text limit.** Bluesky counts 300 *graphemes* **and** 3.000 *bytes*; the second one travels in `max_post_bytes`, where `0` means "this network does not measure text in bytes". A family emoji is one grapheme and eleven UTF-16 units, so counting with `String.length` is wrong in both directions.
         *     • **`0` in `title_characters` means the network has no title field**, not a title of zero length.
         *     • **`comment_characters` is a different limit from `characters`.** Facebook takes 63.206 in a post and 8.000 in a comment.
         *     • **`characters` is not one number per network either.** Telegram takes 4.096 in a text post and **1.024** in the caption of a photo or a video, and it is the same composer field: the second number is the key `telegram_media`. Over the limit the publication is created in state `withErrors` with `publication_errors[].code = 967`, which carries `characters`, `max_characters` and `has_media`.
         *     • Every network in `/social_networks` appears in every map. A missing key is a bug, and the backend's conformance suite fails on it.
         */
        get: operations["getSocialLimits"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/social_networks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List social networks
         * @description Every network PlanVortex can connect, as a flat array of identifiers.
         *
         *     This is the list every other enumeration in the API is built from. It grows several times a year, so a client that hardcodes it will reject a value it should have accepted.
         */
        get: operations["getSocialNetworks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/social_reply_attachments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get the files each network accepts in a reply
         * @description What each network accepts when you answer: in a private message (`messages`) and in a reply to a comment (`comments`). PlanVortex checks a `file_message`, and a reply to a comment with a file, against this same object before it calls the network, so read it here rather than keeping your own copy.
         *
         *     • `types` lists each kind of file (`image`, `video`, `document`), its MIME types and its weight limit in MB. An empty list means no files there.
         *     • `max_files` is how many files one send takes: 1 today.
         *     • `text_with_file` says whether the text goes with the file as its caption, limited by `caption_characters`. When it is `false`, the text goes first as a message of its own.
         *     • `text_required` says whether a send with a file still needs text. When it is `false`, the file can go on its own.
         *
         *     | Network | Private message | Text |
         *     | --- | --- | --- |
         *     | `facebook` (Messenger) | JPEG, PNG or GIF image, MP4 video, PDF, up to 25 MB | first, as its own message |
         *     | `instagram` | JPEG or PNG image up to 8 MB, video up to 25 MB, PDF up to 25 MB | first, as its own message |
         *     | `whatsapp` | JPEG or PNG image up to 5 MB, MP4 or 3GPP video up to 16 MB, PDF up to 100 MB | caption, up to 1,024 characters |
         *     | `bluesky` | no files: Bluesky private messages are text only | |
         *
         *     A PDF can only be sent from the computer (multipart): the file library does not take PDF.
         *
         *     | Network | Reply to a comment | Text with a file |
         *     | --- | --- | --- |
         *     | `facebook` | JPEG or PNG image up to 4 MB | optional caption |
         *     | `threads` | JPEG or PNG image up to 20 MB, MP4 video up to 100 MB | optional caption |
         *     | `linkedin` | JPEG, PNG or GIF image up to 8 MB | **required** caption |
         *     | `bluesky` | JPEG or PNG image up to 20 MB, MP4 video up to 100 MB | optional caption |
         *     | `discord` | JPEG, PNG or GIF image or MP4 video, up to 8 MB | optional caption |
         *     | `telegram` | JPEG or PNG image up to 20 MB, MP4 video up to 50 MB | optional caption, up to 1,024 characters |
         *     | `twitter` (X) | JPEG or PNG image up to 5 MB, GIF up to 15 MB, MP4 video up to 100 MB | optional caption |
         *
         *     An image bigger than what Threads, Bluesky or Telegram take is recompressed by PlanVortex before it is sent, which is why their limit is higher than the network's own. Instagram, YouTube, TikTok and Google Business take text only in a reply: their `comments` entry is empty.
         *
         *     Only needs authentication.
         */
        get: operations["getSocialReplyAttachments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface webhooks {
    comments: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * A change happened (notification to your app)
         * @description PlanVortex `POST`s to the `webhook_url` of your client app when something happens. **The body is an array of changes**, and each one carries `field` telling you what it is — switch on it and ignore what you do not handle, because the list grows with the product.
         *
         *     Four shapes travel in that array. A change on an **account** (`WebhookChange`) always carries `id_account`, `id_organization` and `social_network`. A **publication** that finished (`PublicationWebhookChange`) carries those three plus `id_publication`. A change on an **integration** (`IntegrationWebhookChange`) and the end of an **AI plan** (`AiPlanWebhookChange`) carry neither `id_account` nor `social_network`, because they hang off the organization and not off any account.
         *
         *     The events delivered today are `new_account`, `change_state_account`, `publication_published`, `publication_failed`, `messages`, `messaging_postbacks`, `messaging_seen`, `messaging_error`, `message_echoes`, `comments`, `integration_error`, `ai_plan_generated` and `ai_plan_failed`.
         *
         *     **Messages and comments go out on every plan**, the free one included. `messages`, `messaging_postbacks`, `messaging_seen`, `messaging_error`, `message_echoes` and `comments` are sent while the client is active, and stop if a paid plan's payment fails or the client is suspended. On the free plan X comments are not read, so none are sent for X.
         *
         *     ### Comments
         *
         *     `field: "comments"` is the one for this section, and the comment itself travels in **`commentObj`** — a property of its own, never in `messageObj`. That is deliberate: a comment is not a message, it has no contact and it hangs off a publication. A consumer that only understands messages sees `commentObj` as absent and ignores the change, which is exactly what should happen.
         *
         *     **Every network with comments sends this event.** Facebook, Instagram, TikTok and Telegram push their comments to PlanVortex, so they arrive within seconds or a few minutes. YouTube, LinkedIn, X, Discord, Bluesky, Threads and Google Business are read by a background job, so their comments arrive when that job finds them (each publication every three hours during its first two days, every twelve hours for the rest of its first week and once a day after that, up to a month; a Google Business listing every six hours; a Discord channel every five minutes), or earlier if someone opens that thread in the dashboard or through the API. X is read only when the organization turns it on, because reading replies there is billed per unit.
         *
         *     Three things never arrive as `comments`: your own replies; a comment older than seven days that PlanVortex sees for the first time; and the first read of a Google Business listing or a Discord channel, which brings its whole history. Those are in the inbox anyway.
         *
         *     **Meta repeats deliveries.** The same comment can arrive more than once; the backend is idempotent about it and so should you be — deduplicate on `commentObj.external_id`.
         *
         *     ### AI plans
         *
         *     `ai_plan_generated` and `ai_plan_failed` say that a plan has **finished**: it was generated, or it gave up. Instead of polling the plan every few seconds, wait for one of these and then read it once with `GET /clients/{id_client}/organizations/{id_organization}/ai_plans/{id_ai_plan}`. The change carries ids and numbers only, never the prompt or the generated text, so the publications are in that `GET`.
         *
         *     A plan that hits a transient error goes back to the queue and is retried. That is not an end and sends nothing, so each plan sends **one** of these two events, never a `failed` followed by a `generated`. A plan generated with notices (`warnings` above zero) is still `ai_plan_generated`: it is usable, and the notices are in the plan.
         *
         *     The event goes to **every** app of the client that has a `webhook_url`, not only to the one that created the plan. And it is not retried: if your endpoint was down when the plan finished, the `GET` still tells you how it ended, so on startup read the plans you were waiting for.
         *
         *     ### Publications
         *
         *     `publication_published` and `publication_failed` say that a publication has **finished**: it went out to the network, or it ended in `withErrors`. They are sent for every publication, the ones published on the spot, the scheduled ones when their time comes and the retries, so you no longer need to poll a scheduled publication to know whether it went out. A reel that the network is still processing (`publishing`) sends nothing until it is resolved.
         *
         *     The change carries ids, the `state` and, when it went out, `external_identifier` (the id on the network) and `publish_date`. When it failed, `error` carries the first of `publication_errors` with its `code` and `message`. The text and the files are in `GET /organizations/{id_organization}/publish/{id_publication}`. These two events go out on every plan.
         *
         *     ### Replies sent outside PlanVortex
         *
         *     What the business answers from the **WhatsApp Business app** (when the number works in the app and in PlanVortex at the same time), from the **Instagram** app or from its Page's **Messenger** inbox arrives as `field: "message_echoes"`, with the message in `messageObj` as one of **ours**: `contact_id` is the person it was sent to and `from_contact_id` is absent. Store it in the thread; do not answer it. It does not open WhatsApp's 24-hour window. A message sent through PlanVortex does not come back as an echo. Until the end of 2026 the Instagram ones arrived as `messages`.
         *
         *     When a contact edits or deletes a message, or anyone reacts to one, no event is sent: the message itself changes, and the next read returns it with `edit_date`, `deleted_date` or its `reactions`.
         *
         *     ### The URL, and what your endpoint has to answer
         *
         *     - A **new or changed** `webhook_url` must be `https://` and point to a public address. `localhost`, a private IP or a name without a domain answers error 535 with `data.reason` (`not_a_url`, `protocol`, `https_required`, `credentials` or `local_address`). To test on your machine, use a tunnel (ngrok, Cloudflare Tunnel) and save its https URL.
         *     - Answer with any **2xx within 10 seconds**. After 10 seconds the connection is closed. Answer first and process the event afterwards.
         *     - **Redirects are not followed.** A 3xx counts as a failed delivery: save the final URL.
         *     - Every delivery carries `User-Agent: PlanVortex-Webhooks/1.0`.
         *
         *     ### Testing from the dashboard
         *
         *     The form of each app in the dashboard has a **«Test webhook»** section. It sends an example of the event you choose to the saved `webhook_url`, signed with the app's secret like a real event, and shows what your server answered: the status code, the time it took and the first kilobyte of the body. A test carries `test: true` in the change and the header `x-planvortex-test: 1`, and only goes to that app.
         *
         *     The same section lists the app's **recent deliveries** (real events and tests from the last seven days) with the status your server answered, or why it could not be reached. The content of the events is not kept.
         *
         *     A step-by-step guide, with signature checks in Node, Python and PHP and what to look at when nothing arrives, is at https://planvortex.com/en/resources/social-media-webhooks.
         *
         *     ### Verifying the signature
         *
         *     Every delivery carries the body signed with your app's secret, twice:
         *
         *     - `x-hub-signature`: `sha1=<hmac>`
         *     - `x-hub-signature-256`: `sha256=<hmac>`
         *
         *     Compute the HMAC over the **raw** request body — not over a re-serialized copy of the parsed JSON — and compare in constant time. Prefer the sha256 header.
         *
         *     Delivery is best effort: PlanVortex does not retry a webhook that fails.
         */
        post: operations["onCommentsWebhook"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface components {
    schemas: {
        /**
         * @description A social account connected to an organization.
         *
         *     On `discord`, on `telegram` and on `slack` an account is a **channel**, not a profile: publishing to two Discord channels of the same server — or to two Telegram channels of the same brand, or to `#anuncios` and `#general` of the same Slack workspace — costs two accounts of the plan.
         *
         *     On `linkedin` one authorization brings two kinds of account: the **personal profile** of whoever authorizes and each **page** they manage. Both publish and both have statistics, but only pages have a comment inbox: LinkedIn does not let any app read the comments on a member's posts, so on a profile every comment endpoint returns error `2600`. `extra_data.is_personal_profile` tells them apart.
         *
         *     On `tiktok` comments need a second authorization of the same account (TikTok API for Business, personal and Business accounts alike), turned on from the PlanVortex dashboard. Until then the account publishes and has statistics, and every comment endpoint returns error `2600`. `extra_data.tiktok_business` says whether comments are on.
         *
         *     `error_code` other than `0` means the connection is broken — an expired token, a permission taken away — and the account has to be connected again. On `telegram` nothing expires, because there is no account token: what breaks the connection is the bot being removed from the channel or losing its permission to post there (error 968). On `slack` the bot token does not expire either: what breaks it is the app being removed from the channel (error 980) or the channel being archived or deleted (error 985).
         */
        Account: {
            _id: string;
            /** @description What goes into this account's comment inbox. Only `discord` uses it, and its absence means the defaults. */
            comments_settings?: {
                /** @description Discord only. `false` (the default): the inbox gets what is addressed to the brand, that is, replies to your posts in the channel and mentions of your bot. `true`: it gets every message a person writes in the channel, which is meant for a support or questions channel where nobody mentions the bot. Turning it off later keeps what already came in. */
                all_channel_messages?: boolean;
            };
            /** Format: date-time */
            creation_date: string;
            /** @description `0` is a healthy account. Anything else is a PlanVortex error code explaining why the connection stopped working; the account keeps its data but cannot be used until it is reconnected. */
            error_code: number;
            /** @description What only makes sense on this account's network. Only the keys documented here are part of the contract: anything else in the object can change without notice. */
            extra_data?: {
                /** @description `linkedin` only. `true` on the personal profile of whoever authorized, `false` on a page. A profile publishes and has statistics but no comment inbox (error `2600`). Pages connected before personal profiles existed do not carry it, so treat absent as a page. */
                is_personal_profile?: boolean;
                /** @description `tiktok` only, and only once somebody has turned comments on for this account in the PlanVortex dashboard. Absent means comments were never turned on: the account publishes, and every comment endpoint answers `2600`. It cannot be turned on through the API, because TikTok sends that authorization back to the dashboard and nowhere else. */
                tiktok_business?: {
                    /** @description `true` when the comment inbox works for this account. Read it together with `error_code`. */
                    comments?: boolean;
                    /**
                     * Format: date-time
                     * @description When comments were turned on.
                     */
                    connected_at?: string;
                    display_name?: string;
                    /** @description Absent or `0` when it works. `2804` when TikTok no longer accepts the authorization behind comments: they have to be turned on again in the dashboard. It never touches the account's own `error_code`, so publishing keeps working. */
                    error_code?: number;
                    /** @description TikTok direct messages. Always `false` today. */
                    messages?: boolean;
                    /** @description The TikTok @username that authorized, already checked against this account's. Comments are only turned on for the same account that publishes. */
                    username?: string;
                };
            } & {
                [key: string]: unknown;
            };
            /** @description Followers the network reports. Absent on an account that has never been measured. On `telegram` and on `slack` it is the channel's member count, and it is the **only** audience figure either network publishes: there are no views, no impressions and no reach anywhere in the Bot API nor in the Slack Web API. */
            followers_count?: number;
            /** @description The client the organization hangs from. Denormalized here for the plan checks. */
            id_client: string;
            id_organization: string;
            /** @description Avatar URL as the network publishes it. Empty string when there is none. */
            image?: string;
            /** @description Display name of the profile, page or channel. */
            name: string;
            /**
             * Format: date-time
             * @description When the collector will read this account's comments again. Only on the networks whose comments hang off the account and not off a publication — today, `google_business`, whose reviews belong to the listing.
             */
            next_comments_update?: string;
            /**
             * Format: date-time
             * @description When the collector will ask the network for this account's stats again.
             */
            next_stats_update?: string;
            /** @description The account does not fit in the client's current plan: a paid plan ended, or a smaller one started, with more accounts connected than it allows. A paused account stays connected and keeps its history and its token, but it does not publish (error `718`), is not measured, receives no comments or messages and does not take a slot. Which accounts stay active is chosen once in the PlanVortex dashboard, and moving to a plan with room brings them back without connecting them again. It is not an `error_code`: nothing is broken, so reconnecting does not help. */
            paused?: boolean;
            /** @description A link that opens a private chat with this account (`m.me`, `ig.me`, `wa.me`). Absent on every other network. */
            private_message_link?: string;
            /** @description Network this account belongs to. **Not every network publishes**: `whatsapp` is a messaging channel with no feed, and `google_business` is a local business listing that receives reviews — both can be connected and both appear here, but neither accepts publications (see `GET /social_capabilities`). */
            social_network: components["schemas"]["SocialNetwork"];
            /** @description The handle, when the network has one. Absent on the networks that do not (a Discord channel, a WhatsApp number, a Google Business listing) and on a **private** Telegram channel, which has no `@name` at all — only public ones do. That is also why a private channel's publications come back with no `url`. */
            username?: string;
        };
        AccountsAccountList: {
            accounts: components["schemas"]["Account"][];
            total: number;
        };
        AccountsAccountOne: {
            account: components["schemas"]["Account"];
        };
        /** @description A connection in `account_selection=integrator` mode, from the moment the temporal token is issued until your app confirms which accounts stay. */
        AccountsConnectSession: {
            /** @description The id that comes back in your `redirect_uri` as `connect_session`. */
            _id: string;
            /** @description The accounts **this** authorization brought back, in the order the network returned them. Never other pending accounts of the organization. Empty while `pending`. */
            accounts: components["schemas"]["AccountsConnectSessionAccount"][];
            /** @description Accounts the plan allows. New accounts beyond `accounts_limit - accounts_used` answer 706 on confirm. */
            accounts_limit: number;
            /** @description Accounts of the plan already in use: the same counter the PlanVortex screen shows. */
            accounts_used: number;
            /** Format: date-time */
            creation_date?: string;
            /**
             * Format: date-time
             * @description While `pending`, the token's expiry. Once `returned`, thirty minutes after the person came back. After it the session answers 551 and its accounts stay unconnected.
             */
            expires_at: string;
            id_client?: string;
            id_organization?: string;
            /** @description The app that issued the token. Only that app can read or confirm the session. */
            keycloak_client_idenfifier?: string;
            redirect_uri?: string;
            social_network: components["schemas"]["SocialNetwork"];
            /**
             * @description `pending`: the person has not come back from the network yet. `returned`: the accounts are waiting for your choice. `confirmed`: done, the session cannot be used again.
             * @enum {string}
             */
            status: "pending" | "returned" | "confirmed";
        };
        AccountsConnectSessionAccount: components["schemas"]["Account"] & {
            /** @description `true` when the account was already connected before this authorization (a reconnection). Confirming it takes no slot of the plan. */
            already_enabled: boolean;
        };
        AccountsMetricList: ("page_total_actions" | "page_call_phone_clicks_logged_in_unique" | "page_get_directions_clicks_logged_in_unique" | "page_website_clicks_logged_in_unique" | "page_post_engagements" | "page_consumptions_unique" | "page_negative_feedback" | "page_negative_feedback_unique" | "page_fans_online_per_day" | "page_impressions" | "page_impressions_unique" | "page_impressions_paid" | "page_impressions_paid_unique" | "page_impressions_organic_v2" | "page_impressions_organic_unique_v2" | "page_impressions_viral" | "page_impressions_viral_unique" | "page_impressions_nonviral" | "page_impressions_nonviral_unique" | "page_posts_impressions" | "page_posts_impressions_unique" | "page_posts_impressions_paid" | "page_posts_impressions_paid_unique" | "page_posts_impressions_organic" | "page_posts_impressions_organic_unique" | "page_posts_served_impressions_organic_unique" | "page_posts_impressions_viral" | "page_posts_impressions_viral_unique" | "page_posts_impressions_nonviral" | "page_posts_impressions_nonviral_unique" | "impressions" | "reach" | "total_interactions" | "accounts_engaged" | "likes" | "comments" | "saves" | "shares" | "replies" | "follows_and_unfollows" | "profile_links_taps" | "website_clicks" | "profile_views" | "organicFollowerGain" | "paidFollowers" | "impressionCount" | "uniqueImpressionsCount" | "clickCount" | "likeCount" | "commentCount" | "shareCount" | "allPageViews" | "allPageViewsUnique" | "overviewPageViews" | "overviewPageViewsUnique" | "customButtonClicks" | "careersPageViews" | "follows" | "share" | "views")[];
        /** @description A metric series for one account, already grouped. `group` says what each row covers: a range of 31 days or less is grouped by day, up to 720 by month, and beyond that by year. */
        AccountsMetricModel: {
            /** @enum {string} */
            group: "day" | "month" | "year";
            /** @description One row per metric and per group. Empty when nothing was measured in the range. */
            stats: {
                /**
                 * @description How the days of the group were put together. `sum` for what happens every day (impressions, page views, followers gained). `last` for a running total (followers): adding up thirty snapshots of 15 followers would say 450.
                 * @enum {string}
                 */
                aggregation?: "sum" | "last";
                /**
                 * Format: date-time
                 * @description First measurement of the group: the moment its first measured day ENDED, so the midnight after it. To place the row on a chart use `period`.
                 */
                date: string;
                /** @enum {string} */
                group: "day" | "month" | "year";
                /** @description The group's ordinal: day of the year, month, or year, matching `group`. */
                group_value: number;
                /** @description The metric's RAW name, the one the network publishes — the same names `GET .../metric_list` returns. */
                name: string;
                /**
                 * @description The day, month or year that was measured, matching `group`: `2026-11-24`, `2026-11` or `2026`.
                 * @example 2026-11-24
                 */
                period?: string;
                /** @description The value of the group, already put together as `aggregation` says. Rows with `sum` can be added up across groups; rows with `last` cannot. */
                value: number;
            }[];
        };
        /** @description The chat's fixed menu, one entry per locale, in Meta's own format. The entry with `locale: "default"` is required and is what is shown when no other locale matches. */
        AccountsPersistentMenu: {
            /** @description The buttons. A `postback` sends you its `payload` as a message; a `web_url` opens a page; a `nested` holds more buttons. */
            call_to_actions?: {
                [key: string]: unknown;
            }[];
            /** @description `true` hides the text box, leaving the menu as the only way to answer. */
            composer_input_disabled?: boolean;
            /** @description `default`, or a locale such as `es_ES`. */
            locale?: string;
        }[];
        /**
         * @description **How** an account of this network is authorized, which is not always "send the user to this URL".
         *
         *     Almost every network is `redirect`: open `link` and the network sends the person back to PlanVortex with a code. Two are not:
         *
         *     • **WhatsApp.** Its sign-up is Meta's *Embedded Signup*: a popup raised by the Facebook JavaScript SDK from your own page, which returns — over `postMessage` — session data (`waba_id`, `phone_number_id`) that no query string carries. Its `link` is therefore an empty string.
         *     • **Telegram.** There is no OAuth here: no consent screen, no `code`, no account token. `link` opens a private chat with the PlanVortex bot, the person then adds that bot to their channel, and **the account is created from that event**, not from any request of yours. Which means the connection cannot be finished by calling `GET /organizations/{id_organization}/account-connect/telegram` — see that endpoint.
         *
         *     Branch on `authorization.type`, never on whether `link` is empty.
         */
        AccountsSocialAuthorizationMethod: {
            /** @description `telegram_bot` only. The **second** step, and it does not follow from the first: `link` opens the list of channels and this one opens the list of groups. It adds the bot to the channel's linked discussion group, which is what turns comments on — a Telegram channel with no discussion group has no comment inbox at all (error 965). Optional for the user: publishing and statistics work without it. */
            add_to_group_link?: string;
            /** @description `meta_embedded_signup` only. Goes to `FB.init({appId})`. It is the same Meta app whose secret PlanVortex uses to exchange the code afterwards. */
            app_id?: string;
            /** @description `telegram_bot` only. The bot's `@name`, **without the at sign**. Published here so you never have to write it by hand: it is the name the person will see in Telegram, and it changes with the deployment. */
            bot_username?: string;
            /** @description `meta_embedded_signup` only. Goes to `FB.login(cb, {config_id})` — the Embedded Signup configuration. */
            config_id?: string;
            /** @description `meta_embedded_signup` only. Goes to `extras.featureType`. */
            feature_type?: string;
            /** @description `meta_embedded_signup` only. Goes to `FB.init({version})`. This is the JavaScript SDK version, not the Graph version PlanVortex calls server-side: they move independently. */
            graph_version?: string;
            /** @description `meta_embedded_signup` only. Goes to `extras.sessionInfoVersion`. */
            session_info_version?: string;
            /** @description `meta_embedded_signup` only, and only with a temporal token issued with `account_selection=integrator`. The popup hands the `code` back in JavaScript, not in a URL from Meta, so whoever builds the return URL has to add this as `state`. The PlanVortex page does it for you. */
            state?: string;
            /**
             * @description `redirect`: send the user to `link`. `meta_embedded_signup`: open the Meta popup with the fields below. `telegram_bot`: open `link` in another tab and wait for the account to show up.
             * @enum {string}
             */
            type: "redirect" | "meta_embedded_signup" | "telegram_bot";
        };
        AccountsSocialLinksList: {
            /** @description One entry per network that can be connected right now. */
            links: {
                authorization: components["schemas"]["AccountsSocialAuthorizationMethod"];
                /**
                 * @description The network's authorization URL. Send the user there. **Empty when `authorization.type` is `meta_embedded_signup`** — WhatsApp has no URL to give at all.
                 *
                 *     On `telegram_bot` it is filled in, and it still is not somewhere to redirect: it opens a Telegram chat, not an authorization screen. Open it in another tab.
                 */
                link: string;
                social_network: components["schemas"]["SocialNetwork"];
            }[];
        };
        /** @description Brand context for AI generation. Every field is optional; the ones you fill in are what the model is told about the business. */
        AiContext: {
            /** @description Who the content is aimed at. */
            audience?: string;
            /** @description Topics, expressions or competitors that must never appear. */
            avoid?: string;
            blog_url?: string;
            /** @description Commercial name, when it differs from the organization's. */
            brand_name?: string;
            /** @description Default tone. A tone set on the plan itself wins over this one. */
            default_tone?: string;
            /** @description What the organization does. */
            description?: string;
            /** @description Recurring keywords and hashtags. */
            keywords?: string[];
            /** @description Anything else the model should know. */
            notes?: string;
            /** @description Products or services that may be promoted. */
            products?: string;
            sector?: string;
            shop_url?: string;
            /** @description Social profiles or other reference links. */
            social_urls?: string[];
            value_proposition?: string;
            website?: string;
        };
        /**
         * @description Marks a file as made or retouched with AI, and says who says so (`source`):
         *
         *     - `planvortex`: generated by the PlanVortex AI planner. It carries `provider`, `model`, `generated_at` and `id_ai_plan`, and it **cannot be unmarked** (error `811`).
         *     - `user`: declared by whoever uploaded it, with `ai_generated: true` on upload or later with `PUT`. `tool` is the tool they named, if any.
         *     - `detected`: the file said so itself when it was uploaded. Its C2PA manifest or its IPTC metadata carried the digital source type `trainedAlgorithmicMedia` (generated) or `compositeWithTrainedAlgorithmicMedia` (edited with AI). PlanVortex reads what the generator declared and does not guess: it cannot see invisible watermarks such as SynthID, nor metadata already stripped (screenshots, files forwarded through messaging apps, many editors). A C2PA manifest that says the photo came from a camera is not marked.
         *
         *     `user` and `detected` can be unmarked with `PUT .../uploads/{id_upload}` and `{"ai_generated": false}`. Absent means nobody says the file was made with AI.
         *
         *     What the mark does: TikTok receives `is_aigc` and shows its «Creator labeled as AI-generated» label, and a video goes up to YouTube with `containsSyntheticMedia`, which YouTube shows as altered or synthetic content; when PlanVortex crops or recompresses an image for a network it writes the IPTC marker back, which is what Meta, LinkedIn and Pinterest read; and `Publication.ai_generated.image` follows it, also on publications not sent yet when the mark changes. Use it to show your own AI label: under article 50(4) of the EU AI Act, telling the audience is the job of whoever publishes.
         *
         *     Images made with the planner's default model also carry a signed C2PA manifest, IPTC metadata and a SynthID watermark in the file itself. The C2PA signature does not survive a change of pixels.
         */
        AiImageOrigin: {
            /**
             * @description The IPTC term the file carried: generated with AI, or edited with AI.
             * @enum {string}
             */
            digital_source_type?: "trainedAlgorithmicMedia" | "compositeWithTrainedAlgorithmicMedia";
            /**
             * @description Where the file carried the mark: a C2PA manifest or the IPTC metadata. Present on `detected`, and on `user` when the file also carried one.
             * @enum {string}
             */
            found_in?: "c2pa" | "iptc";
            /**
             * Format: date-time
             * @description `planvortex` only: when it was generated.
             */
            generated_at?: string;
            /** @description `planvortex` only: the AI plan that generated it. */
            id_ai_plan?: string;
            /**
             * Format: date-time
             * @description `user` and `detected`: when it was marked.
             */
            marked_at?: string;
            /** @description `planvortex` only: the model, as it was requested, for instance `google/gemini-3.1-flash-image`. */
            model?: string;
            /** @description `planvortex` only: the AI provider that answered, `openrouter` unless the client brought its own key. */
            provider?: string;
            /**
             * @description Who says the file was made with AI.
             * @enum {string}
             */
            source: "planvortex" | "user" | "detected";
            /** @description `user` and `detected`: the tool, when it is known. What the person named («ElevenLabs»), or the software agent of the C2PA action («Adobe Firefly»). */
            tool?: string;
        };
        /**
         * @description What ONE AI plan achieved with what it published.
         *
         *     **Where the numbers come from.** A plan keeps its publications, and each publication keeps the last known value of its metrics (the same ones `GET /organizations/{id}/publications/stats` returns). This adds those up — nothing here is measured twice or asked to the network again.
         *
         *     **Only the publications that went out and were measured count** (`publications.measured`). A post scheduled for tomorrow, one that failed or one published an hour ago that nobody has measured yet does not lower the average: it is simply not in it.
         *
         *     **A missing metric is not a zero**, as everywhere else: if no publication of the plan reports `reach`, the plan has no `reach` key.
         */
        AiPlanResult: {
            /** @description Accounts the plan was generated for. */
            accounts: number;
            /**
             * Format: date-time
             * @description Archived plans are included: archiving is visibility only, and what they published is still published.
             */
            archived_date?: string;
            /** Format: date-time */
            creation_date: string;
            /** @description AI credits per interaction: what each interaction cost. Lower is better. Absent with no interactions, with no credits spent (your own AI key) and **whenever `social_network` is filtered** — the cost belongs to the whole plan, and dividing it by one network's interactions would overprice every one of them. */
            credits_per_engagement?: number;
            /** @description AI credits the plan cost, for the whole plan. */
            credits_spent: number;
            /** @description Interactions per measured publication — **the number plans are ranked by**. The total rewards size (seven accounts for seven days beat one account even if each post does half as well), and the engagement rate divides by reach on some networks and by followers on others, which makes two plans on different networks incomparable. Absent when nothing is measured yet. */
            engagement_per_publication?: number;
            /** @description `engagement_per_publication` divided by `expected_engagement_per_publication`: **1 means like your average, 2 twice as much, 0.5 half**. This is the number that says whether a plan is *good*, not just first — the ranking still orders by `engagement_per_publication`, so the first plan can be below 1. Absent with nothing measured or no average to compare with. */
            engagement_vs_average?: number;
            /**
             * @description What **your usual posts** would get with the same mix of networks: the organization's average interactions per measured post on each network, weighted by how many measured posts the plan has there. Two measured posts on Instagram (average 5) and two on LinkedIn (average 1) expect (2·5 + 2·1) / 4 = 3.
             *
             *     The average covers **every** measured post of the organization in the range, AI ones included, on the same networks. Weighting by network is what keeps a LinkedIn-only plan from always reading as below average just because LinkedIn moves less than Instagram.
             */
            expected_engagement_per_publication?: number;
            id_ai_plan: string;
            /** @description The organization the plan belongs to. In the dashboard block it can be a **child** of the organization you asked about, and a plan is only reachable by id through its own organization. */
            id_organization: string;
            /** Format: date-time */
            last_publish_date?: string;
            /** @description Its numbers are still moving: something is still scheduled, or its last publication is less than 7 days old. Comparing it with a plan from last month is unfair to the new one — say so rather than hiding it. */
            maturing: boolean;
            metrics: components["schemas"]["NormalizedMetrics"];
            prompt: string;
            publications: {
                /** @description Failed to publish. */
                failed: number;
                /** @description Published **and** with metrics collected: the only ones the averages use. */
                measured: number;
                /** @description Went out to the network. */
                published: number;
                /** @description Scheduled, or being published right now. */
                scheduled: number;
                /** @description Publications of the plan that still exist. Deleted ones do not count. */
                total: number;
            };
            /** @description Whether the plan competes in the ranking: it needs at least **3 measured publications**, or all of them if it published fewer. With a single measurement, one lucky post would put its plan first. */
            ranked: boolean;
            /** @description Networks the plan published on. With the `social_network` filter, only the filtered ones. */
            social_networks: components["schemas"]["SocialNetwork"][];
            /**
             * @description Only these two can have results. A `generated` plan was never validated, but someone may have published some of its drafts by hand.
             * @enum {string}
             */
            state: "generated" | "validated";
            /**
             * @description What the plan was generated from. A plan created before templates existed reads `standard`.
             * @enum {string}
             */
            template: "standard" | "from_images" | "from_text" | "from_catalog" | "campaign";
            /**
             * Format: date-time
             * @description The week the plan publishes in. **This is what the range filters on**, not the creation date.
             */
            week_start: string;
        };
        /** @description The aggregate of a set of plans: all of them, or those of one template. */
        AiPlanResultsGroup: {
            /** @description Credits per interaction, counting **only the plans that already have something measured**: a plan validated yesterday brings its whole cost and no interactions, and would make the group look expensive for arriving late. Absent with the `social_network` filter. */
            credits_per_engagement?: number;
            /** @description Credits of every plan in the group. */
            credits_spent: number;
            /** @description A **weighted** average: every interaction of the group divided by every measured publication of the group — not the average of each plan's average, which would let a one-post plan weigh as much as a forty-post one. */
            engagement_per_publication?: number;
            /** @description The group's interactions per post over what was expected, computed over the **same** plans on both sides — a plan with no reference cannot add its interactions to one side only. */
            engagement_vs_average?: number;
            /** @description What your usual posts would get with the group's mix of networks, weighted like its average. Only plans that have a reference count. */
            expected_engagement_per_publication?: number;
            metrics: components["schemas"]["NormalizedMetrics"];
            plans: number;
            publications: {
                measured: number;
                published: number;
            };
            /** @description How many of them compete in the ranking (see `AiPlanResult.ranked`). */
            ranked_plans: number;
        };
        AiPlansAiPlan: {
            /** @example 66d04a6a427f4c43b9d97f54 */
            _id: string;
            /** @description Accounts the plan was generated for. */
            accounts: string[];
            /**
             * Format: date-time
             * @description When the plan was archived. Absent means it is active, which is how every plan created before archiving existed comes back.
             *
             *     It is a field of its own and NOT a value of `state` on purpose: `state` is the generation lifecycle and archiving is orthogonal to it — a `validated` plan that already published gets archived just like a `failed` one. Inside the enum you would have to decide which state it returns to when unarchived, and that question has no answer.
             *
             *     Archiving is visibility only: it takes the plan out of the default listing and touches no publication. Anything it had scheduled keeps publishing.
             */
            archived_date?: string;
            /** @description Generation attempts consumed (transient failures are retried, max 2). */
            attempts: number;
            /** Format: date-time */
            creation_date: string;
            /** @description AI credits actually consumed by the generation. */
            credits_spent: number;
            /** @description The destination of each account of the plan that needs one (today, the board of every Pinterest account). Empty on a plan without such accounts, and on every plan created before destinations existed. */
            destinations?: components["schemas"]["AiPlansAiPlanDestination"][];
            /** @description Last generation error. Present only in state `failed`. */
            error?: components["schemas"]["AiPlansAiPlanNotice"];
            /** Format: date-time */
            generation_end_date?: string;
            id_client: string;
            id_organization: string;
            /** @description User who requested the generation. */
            keycloak_identifier?: string;
            options: components["schemas"]["AiPlansAiPlanOptions"];
            /** @description Raw plan returned by the orchestrator, kept for audit (before validation/trimming). */
            orchestrator_result?: Record<string, never>;
            /** @description SNAPSHOT of the organization's brand context taken when the plan was created, so a retry or a regeneration reproduces the same plan even if the configuration changed. Absent when the plan was asked for without context, or when the organization had none. */
            organization_context?: components["schemas"]["AiContext"];
            prompt: string;
            /**
             * @description The generated publications — ordinary drafts of the publication domain.
             *
             *     **It is not always the same shape.** Reading one plan (`GET`, `validate`, `retry`) returns whole publications with their files resolved; the LISTING returns their identifiers as strings. Check before using them.
             */
            publications: (string | components["schemas"]["Publication"])[];
            /** @description The source snapshot. Absent on a `standard` plan, which has no source. */
            source?: components["schemas"]["AiPlansAiPlanSource"];
            /**
             * @description State machine: pending -> generating -> generated -> validated | failed | cancelled. Reaching `generated` or `failed` is announced to your app's webhook (`ai_plan_generated`, `ai_plan_failed`); without one, poll the plan while state is pending or generating.
             * @enum {string}
             */
            state: "pending" | "generating" | "generated" | "validated" | "failed" | "cancelled";
            /**
             * @description What this plan was generated from. Always present: a plan created before templates existed reads `standard`.
             * @enum {string}
             */
            template?: "standard" | "from_images" | "from_text" | "from_catalog" | "campaign";
            /**
             * @description Non-blocking notices about the LAST attempt (they are cleared when a new one starts). The plan is generated and perfectly usable; your UI just has to say what happened.
             *
             *     Today there are two.
             *
             *     **2117 — some source items did not fit in the plan week.** A plan is weekly and the source does not extend it, so 12 photos with 6 slots left publish 6 and the rest are dropped. `data` carries `{ source_items, capacity }`. Better said BEFORE creating the plan (the slots are the publish days x the accounts) than after charging for it.
             *
             *     **922 — a publication of a network that cannot publish without an image was left without one.** On Pinterest a pin is an image or a video, never text. The plan cannot be created with a configuration that would cause this (2119), but an image generation that fails halfway through the plan cannot be foreseen. `data` carries `{ step, social_network, id_account, id_publication }`: that draft will not publish until it has an image — regenerate it or attach one.
             */
            warnings?: components["schemas"]["AiPlansAiPlanNotice"][];
        };
        /** @description Deterministic cost estimate computed by the backend (never by the model). BYOK scopes cost 0 credits. */
        AiPlansAiPlanCostEstimate: {
            available_credits: number;
            /** @description Mandatory cost (orchestration + target texts). The orchestration half depends on the TEMPLATE and on the size of its source: `orchestration_cost` + `orchestration_cost_per_source_item` x units, both published in `GET /planner_templates`. The plan is rejected if this exceeds the available credits. */
            base_cost: number;
            /** @description Total estimated cost including the financeable images (upper bound). */
            estimated_cost: number;
            /** @description How many images the plan will generate. **0 when the template does not generate them** (`from_images`, `from_catalog`): the pictures come from the source, so the plan spends no image credits at all — a week of 7 publications with a picture on each goes from 519 credits to 48. That is worth saying out loud before the plan is created. */
            images_target: number;
            texts_target: number;
        };
        AiPlansAiPlanCreateRequest: {
            /** @description Account ids (belonging to the organization) to generate the plan for. **Not every network fits every template**: leave out the ones in the template's `unsupported_networks` (`GET /planner_templates`), or the plan is refused with 2120. */
            accounts: string[];
            /**
             * @description Where each account publishes, for the networks that answer `destinations: true` in `GET /social_capabilities` — today `pinterest` alone, where it is the board of every pin of that account.
             *
             *     **On Pinterest it is required, one entry per Pinterest account of the plan.** A plan without it — or with a board id that is not a string of digits — is rejected with **2118**, listing EVERY account that fails in `data.accounts[]` with the same `reason` as the publication's 987 (`missing`, `invalid_id`, `invalid_section_id`), so your UI can mark them all at once. Without this check the plan would be created, charged, and leave a week of drafts in `withErrors` with the 987.
             *
             *     Entries for accounts on networks without destinations are dropped, not rejected. The board is **not** checked against Pinterest at creation — that would make creating a plan depend on Pinterest answering; a board that does not exist fails when the pin is published. Read the account's boards with `GET /organizations/{id_organization}/accounts/{id_account}/destinations`.
             */
            destinations?: components["schemas"]["AiPlansAiPlanDestination"][];
            options?: components["schemas"]["AiPlansAiPlanOptionsInput"];
            /** @description Theme prompt written by the user. */
            prompt: string;
            /** @description The source itself. Which fields it carries depends on `template`. Required for every template except `standard`, and validated at creation — 2112, 2113, 2114, 2115, 2116 or a store's own errors (2200, 2207-2214) come back while the user is still there. */
            source?: components["schemas"]["AiPlansAiPlanSourceInput"];
            /**
             * @description What the plan is generated FROM. Optional; defaults to `standard`, which is exactly what every plan did before templates existed — send nothing and nothing changes.
             *
             *     A template is the **source** of the content, not a different flow: `shared`, `publish_days`, `language`, `tone` and the images stay cross-cutting options, and each template declares which of them it accepts. Sending one it does not accept is a 2106, not a silent ignore.
             *
             *     Read the list, the costs and the fields from `GET /planner_templates`; do not hardcode them.
             * @enum {string}
             */
            template?: "standard" | "from_images" | "from_text" | "from_catalog" | "campaign";
        };
        AiPlansAiPlanCreateResponse: {
            ai_plan: components["schemas"]["AiPlansAiPlan"];
            estimate: components["schemas"]["AiPlansAiPlanCostEstimate"];
            /** @description Shortcut to estimate.estimated_cost. */
            estimated_cost: number;
        };
        /**
         * @description The destination of ONE account of the plan: the Pinterest board where **all** of that account's publications of the plan go.
         *
         *     One per ACCOUNT, not one per plan, because a plan can carry three Pinterest profiles and each one has its own boards. And it travels with the account, not with the content: in a `shared` plan the same content replicated to three profiles lands on three boards with nothing else to touch.
         *
         *     There is no default destination stored on the account: it lives in the plan alone.
         */
        AiPlansAiPlanDestination: {
            destination: components["schemas"]["PublicationDestination"];
            /** @description An account of the plan — one of `accounts`. An entry for an account that is not in the plan is a 2106 (almost always an id swapped by mistake). */
            id_account: string;
        };
        AiPlansAiPlanList: {
            ai_plans: components["schemas"]["AiPlansAiPlan"][];
            total: number;
        };
        /** @description Something the plan has to say about itself, in the same shape as an API error. */
        AiPlansAiPlanNotice: {
            code: number;
            data?: {
                [key: string]: unknown;
            };
            message: string;
        };
        AiPlansAiPlanOne: {
            ai_plan: components["schemas"]["AiPlansAiPlan"];
        };
        /** @description Generation options as they were STORED, already normalised: `publish_days` comes sorted and deduplicated, and every default has been resolved. */
        AiPlansAiPlanOptions: {
            /**
             * @description Whether images may be generated. Each image costs 70 AI credits.
             * @default true
             */
            allow_images: boolean;
            /** @description Upload ids from the organization's gallery used as visual reference for the generated images. */
            gallery_uploads: string[];
            /**
             * @description Language of the generated texts.
             * @default es
             */
            language: string;
            /** @description The destination link given to the plan's publications on the networks with `link: true` (today `pinterest`). Absent when none was sent or the plan has no such network. */
            link?: string;
            /** @description Optional cap on the number of images; the credit budget may reduce it further. */
            max_images?: number;
            /**
             * @description Days of the week the plan publishes on, in ISO 8601 numbering (1 = Monday ... 7 = Sunday). Defaults to the whole week. There is still at most ONE publication per day and account, so this is what bounds the size and the cost of the plan: the number of generated posts is (selected days x accounts). Must be a non-empty array of unique integers between 1 and 7, or the request is rejected with 2106. The 7-day window starts at week_start, so each ISO day appears exactly once: with a week_start in mid-week, day 1 (Monday) is the FOLLOWING Monday. If the selected days leave no future slot at all, the request is rejected with 2108.
             * @default [
             *       1,
             *       2,
             *       3,
             *       4,
             *       5,
             *       6,
             *       7
             *     ]
             */
            publish_days: number[];
            /**
             * @description Generate ONE piece of content per day and replicate it across every account, each scheduled at the best hour for ITS network, instead of one publication per account and day. Cheaper — one text and one image per day — and it caps images at 7.
             * @default false
             */
            shared: boolean;
            /**
             * @description IANA timezone for the optimal publish slots (typically the user's browser timezone). publish_date is stored in UTC.
             * @default Europe/Madrid
             */
            timezone: string;
            /** @description Optional tone (e.g. 'cercano', 'profesional') passed to the prompt. */
            tone?: string;
            /**
             * @description Use the organization's brand context in the prompts. It is copied into the plan as a SNAPSHOT when the plan is created, so a retry or a regeneration uses the context the plan was asked with even if the configuration changed meanwhile.
             * @default true
             */
            use_organization_context: boolean;
            /**
             * Format: date-time
             * @description Start of the week to plan (slots are generated between this date and +7 days). Defaults to now.
             */
            week_start: string;
        };
        /** @description Generation options, as you SEND them: every one is optional and the server fills in its default. Optimal publish slots are chosen deterministically by the backend from a fixed table per network, converted to this timezone; the model never invents times. */
        AiPlansAiPlanOptionsInput: {
            /** @description Whether images may be generated. Each image costs 70 AI credits. Optional; defaults to `true`. Forced to `false` when the template does not generate images (`generates_images: false`), where the picture comes from the source and costs nothing. */
            allow_images?: boolean;
            /** @description Upload ids from the organization's gallery used as visual reference for the generated images. They are references for the images the model GENERATES, so a template that does not generate them does not accept them either (`allows_gallery`): sending them to `from_images` or `from_catalog` is a 2106. */
            gallery_uploads?: string[];
            /** @description Language of the generated texts. Optional; defaults to `"es"`. */
            language?: string;
            /**
             * @description **The destination link** of the plan's publications — the pin's `link`, the same for every publication of the plan. Optional: a pin without a link is legitimate, it just takes nobody anywhere. On `from_catalog`, each pin leads to **its product's page** (`permalink`) when this is absent; when it is present, it wins.
             *
             *     It only reaches the publications of the networks that answer `link: true` in `GET /social_capabilities` (today `pinterest`); with none of them in the plan it is dropped. With one, it is validated **at creation**: a URL Pinterest would reject is a **994** now (`data.reason` `invalid_url` or `too_long`), not a week of pins failing at publish time.
             */
            link?: string;
            /** @description Optional cap on the number of images; the credit budget may reduce it further. */
            max_images?: number;
            /** @description Days of the week the plan publishes on, in ISO 8601 numbering (1 = Monday ... 7 = Sunday). Defaults to the whole week. There is still at most ONE publication per day and account, so this is what bounds the size and the cost of the plan: the number of generated posts is (selected days x accounts). Must be a non-empty array of unique integers between 1 and 7, or the request is rejected with 2106. The 7-day window starts at week_start, so each ISO day appears exactly once: with a week_start in mid-week, day 1 (Monday) is the FOLLOWING Monday. If the selected days leave no future slot at all, the request is rejected with 2108. Optional; defaults to `[1,2,3,4,5,6,7]`. */
            publish_days?: number[];
            /** @description Generate ONE piece of content per day and replicate it across every account, each scheduled at the best hour for ITS network, instead of one publication per account and day. Cheaper — one text and one image per day — and it caps images at 7. Optional; defaults to `false`. **Not every template accepts it** (`allows_shared` in `GET /planner_templates`): `from_images` and `from_catalog` do not, because each of their publications carries a photo of its own, and sending `true` to them is rejected with 2106. */
            shared?: boolean;
            /** @description IANA timezone for the optimal publish slots (typically the user's browser timezone). publish_date is stored in UTC. Optional; defaults to `"Europe/Madrid"`. */
            timezone?: string;
            /** @description Optional tone (e.g. 'cercano', 'profesional') passed to the prompt. */
            tone?: string;
            /** @description Use the organization's brand context in the prompts. It is copied into the plan as a SNAPSHOT when the plan is created, so a retry or a regeneration uses the context the plan was asked with even if the configuration changed meanwhile. Optional; defaults to `true`. */
            use_organization_context?: boolean;
            /**
             * Format: date-time
             * @description Start of the week to plan (slots are generated between this date and +7 days). Defaults to now.
             */
            week_start?: string;
        };
        AiPlansAiPlanResults: {
            /** @description The page of plans, in `sort` order. */
            ai_plans: components["schemas"]["AiPlanResult"][];
            /** @description One entry per template that has plans in the range, best `engagement_per_publication` first. This is the answer to «which kind of plan works for me?». */
            by_template: components["schemas"]["AiPlansAiPlanResultsTemplateGroup"][];
            /** @description The range that was actually used. The plans in it are those whose **week** starts inside it. */
            range: {
                /** Format: date-time */
                from_date: string;
                /** Format: date-time */
                previous_from_date?: string;
                /** Format: date-time */
                previous_to_date?: string;
                /** Format: date-time */
                to_date: string;
            };
            /** @description The order that was applied. */
            sort: string;
            /** @description Plans with results in the range (and filters), across every page. */
            total: number;
            totals: components["schemas"]["AiPlanResultsGroup"];
        };
        AiPlansAiPlanResultsTemplateGroup: components["schemas"]["AiPlanResultsGroup"] & {
            /** @enum {string} */
            template: "standard" | "from_images" | "from_text" | "from_catalog" | "campaign";
        };
        /** @description The plan source as it was STORED: a snapshot taken when the plan was created, not a live reference. It is what makes a retry reproduce the same plan even if the article went offline or the product left the catalogue — same reason as `organization_context`. */
        AiPlansAiPlanSource: {
            /** @description `campaign`. The event and its date, already normalised to the start of ITS day in the plan timezone. */
            event?: {
                /** Format: date-time */
                date?: string;
                name?: string;
            };
            /** @description `from_catalog`. The account whose Meta catalogue was read. */
            id_account_catalog?: string;
            /** @description `from_catalog`. The connected store (an integration) whose catalogue was read. Only one of the two is present. */
            id_integration_catalog?: string;
            /** @description `from_images`. The chosen photos with their descriptions, in the order they were sent — the position IS the `source_index` of the publication that uses it. */
            images?: {
                description?: string;
                id_upload?: string;
            }[];
            /** @description `from_catalog`. Snapshot of the chosen products. */
            products?: components["schemas"]["AiPlansAiPlanSourceProduct"][];
            /** @description `from_text`. The article, already downloaded and truncated. It is never downloaded again. */
            text?: string;
            /** @description `from_text`. The original address, kept for the record and to show where the plan came from. */
            url?: string;
        };
        /** @description One photo of `from_images`. */
        AiPlansAiPlanSourceImageInput: {
            /** @description What is in the photo. **Mandatory on purpose**: without it the model writes about what it believes it sees, and with a product photo it gets the product wrong about half the time. */
            description: string;
            /** @description An upload of the organization. It has to be an image: a video or an audio is rejected here, not later at publish time. */
            id_upload: string;
        };
        /**
         * @description The plan's source, as you SEND it. **One shape per template**: send only the fields of the template you chose — what it does not read is ignored, and what it needs and does not get is a 2112.
         *
         *     It is validated when the plan is **created**, not when it is generated: the article is downloaded, the catalogue or the store is read live and the product pictures are copied. So a source that does not work fails while the user is still there and can fix it, and what gets stored is a SNAPSHOT — a retry three days later does not depend on the article still being online or the product still being in the catalogue.
         *
         *     | Template | Fields |
         *     | --- | --- |
         *     | `standard` | none — no source |
         *     | `from_images` | `images` |
         *     | `from_text` | `url` **or** `text` |
         *     | `from_catalog` | `id_account_catalog` + `product_catalog_id` (a Meta catalogue) **or** `id_integration_catalog` (a connected store), and `products` |
         *     | `campaign` | `event_name`, `event_date` |
         */
        AiPlansAiPlanSourceInput: {
            /**
             * Format: date
             * @description `campaign`. The day of the event. **Send a calendar day, `YYYY-MM-DD` — never an ISO instant.** A bare date is read in the plan's `options.timezone`, which is the whole point: `2026-09-15T00:00:00Z` is midnight UTC, that is the 14th in the afternoon in New York — a whole day off in a countdown, for half of America, with no error anywhere. It cannot fall before the plan week (`options.week_start`) nor more than 60 days after it (2112). And it does **not** move `publish_days`: if the event lands on a day you did not choose, the plan respects your choice and it is up to you to say so.
             */
            event_date?: string;
            /** @description `campaign`. What the countdown is towards ("Rebajas de verano", "Apertura del local"). Over 120 characters it is **rejected, not truncated**: a name cut mid-word would come out that way in all seven publications, and whatever else needs saying goes in `prompt`. */
            event_name?: string;
            /** @description `from_catalog`, from a **Meta catalogue**. Which account's catalogue the products come from. It has to belong to the organization (2103) and be on a network that supports products (2115). It only chooses the catalogue: the publications still go to every account in `accounts` — a LinkedIn account can publish a product from a Facebook catalogue. **Exclusive with `id_integration_catalog`** (both at once is a 2112). */
            id_account_catalog?: string;
            /** @description `from_catalog`, from a **connected store**. An integration of the organization whose provider has `catalog: true` (a WooCommerce store), enabled; another organization's is a 2200, without confirming it exists. The products are its `external_id`s, from `GET .../integrations/{id_integration}/products`. Like the account, it only chooses the catalogue: the publications go to every account in `accounts`. **Exclusive with `id_account_catalog`.** */
            id_integration_catalog?: string;
            /** @description `from_images`. Your own photos, each with its own description, **in the order that tells the story**: the orchestrator picks one per publication and keeps its position in `source_index`, so photo 3 can be the "before" and photo 7 the "after". Up to 20 (`max_source_items`), and each one has to be an image upload of this organization (806 otherwise). */
            images?: components["schemas"]["AiPlansAiPlanSourceImageInput"][];
            /** @description `from_catalog` with `id_account_catalog` only. The catalogue itself, as the network identifies it: an account can have several catalogues, a store is one. */
            product_catalog_id?: string;
            /** @description `from_catalog`. Ids of the chosen products, **in the order they should tell the week**. Up to 12 — a unit here is not an id already in the database: it is a live read plus a real download inside this request, with the user waiting. Repeated ids are deduplicated. They are ALL checked against the catalogue before a single picture is downloaded (2112 naming the missing one, or the one that is out of stock), and each picture is copied into an upload of the organization: a catalogue's picture URL expires or changes, and a plan published weeks later would carry a broken file. The copies stay in the organization's library like any other file. */
            products?: string[];
            /** @description `from_text`. The article pasted by hand. **It wins over `url`** when both come: pasting is what a user does when the download did not work (a paywall, a page that needs JavaScript), so re-downloading to ignore what they wrote would take away their only way out. Truncated to 12.000 characters — the cap is what keeps the estimate honest, since the real charge is per use. Under 200 characters it is not an article, it is the theme, which is `prompt` and another field (2116). */
            text?: string;
            /**
             * Format: uri
             * @description `from_text`. The article the plan is written from. It is downloaded at creation, and only `http`/`https` addresses that resolve to a **public** IP are accepted — checked again before every redirect (2114). A page that answers something that is not text or HTML, or that carries no usable text once stripped, is a 2113: paste the text in `text` instead.
             */
            url?: string;
        };
        /** @description A product of the catalogue, copied when the plan was created. */
        AiPlansAiPlanSourceProduct: {
            description?: string;
            /** @description The id it has in the catalogue: the network's, or the store's. */
            external_id?: string;
            /** @description The product picture, copied into an upload of the organization. The network CDN URL expires; this one does not. */
            id_upload?: string;
            name?: string;
            /** @description The product's public page (a store's product page, or the `url` of the Meta catalogue item), kept only when it is an http(s) address. The texts use it on the networks where a link in the text can be clicked, never on Instagram or TikTok; and a Pinterest pin leads there unless the plan has its own `options.link`. Absent on plans created before the field existed. */
            permalink?: string;
            /** @description The price **exactly as the source gave it**: Meta's formatted price ("9,99 €"), or a store's displayed price with its tax, symbol and range ("14,52 € IVA incluido"). It is never converted: the same field is a number in other paths of Meta's API and there is no way to tell units from cents, and dividing by 100 "just in case" is precisely how a 10 € product gets advertised at 0,10 €. The prompt is told to copy it verbatim or to say nothing. Absent when the product has no price, and on a store's taxable products while its `config.tax_location_missing` is true. */
            price?: string;
        };
        /**
         * @description An app: the credentials a third-party integration authenticates with.
         *
         *     **The secret is not here.** It lives in Keycloak and is read with `GET /clients/{id_client}/apps/{id_app}/secret`, which needs a user token.
         */
        AppsClientApp: {
            _id: string;
            allowed_domains: string[];
            /** Format: date-time */
            creation_date: string;
            /** @description Deleting an app marks it instead of removing it — the Keycloak client is gone, so it can no longer get a token — and the listing filters those out. */
            deleted: boolean;
            /** Format: date-time */
            deleted_date?: string;
            id_client: string;
            /** @description The user who created the app, when it was created from the panel. */
            id_user?: string;
            /** @description The app's `client_id`. Fixed for the life of the app: it cannot be changed once created (error 547). */
            keycloak_client_idenfifier: string;
            name: string;
            redirect_urls: string[];
            /**
             * @description Where PlanVortex posts events, when one is configured.
             *
             *     **The body is an array of changes, not a single object**, and it carries two signature headers computed with this app's secret over the **raw** body: `x-hub-signature` (`sha1=<hex>`) and `x-hub-signature-256` (`sha256=<hex>`). Verify against the bytes you received — parsing the JSON and re-serialising it changes them and the signature will not match.
             *
             *     The events delivered today are `new_account`, `change_state_account`, `publication_published`, `publication_failed`, `messages`, `messaging_postbacks`, `messaging_seen`, `messaging_error`, `message_echoes`, `comments`, `integration_error`, `ai_plan_generated` and `ai_plan_failed`. Messages and comments are sent on every plan while the client is active. The payload is documented in the `comments` specification.
             *
             *     Your endpoint has to answer a 2xx within 10 seconds, and redirects are not followed. The dashboard can send a signed test of any event to this URL («Test webhook», with `test: true` in the change) and lists the app's recent deliveries. **Every** app of the client that has a `webhook_url` receives every event, not only the app whose call caused it: with two apps, each event arrives twice. Delivery is best effort: PlanVortex does not retry a webhook that fails.
             */
            webhook_url?: string;
        };
        AppsClientAppInput: {
            /** @description Origins allowed to call the API with this app's identity. Every entry has to be a valid URL (error 531). */
            allowed_domains?: string[];
            /**
             * @description The app's `client_id`, which is what you send to `POST /oauth/token`.
             *
             *     **Format is enforced** (error 533): lowercase letters, numbers, `.`, `-` and `_`, starting with a letter or a number, between 3 and 64 characters — `shop-integration`, not `Shop Integration`. Keycloak itself accepts anything, so an identifier with a space in it used to create an app that could never get a token.
             *
             *     It also has to be unique across PlanVortex (error 534), and **it cannot be changed once the app exists** (error 547): it is what your integration authenticates with, so renaming it would lock out everything already using the old one. Send it unchanged on an update, or leave it out. The spelling of the field is historical and kept for compatibility.
             * @example shop-integration
             */
            keycloak_client_idenfifier: string;
            /** @description A name for the app. Cannot be blank (error 525). */
            name: string;
            /** @description URLs the connect flow is allowed to come back to. A `redirect_uri` that is not in this list is refused when issuing a temporal connect token (error 532). */
            redirect_urls?: string[];
            /** @description Where PlanVortex posts events. It must be an `https://` URL that points to a public address (error 535, with the reason in `data.reason`): `localhost`, a private IP or a name without a domain are refused. Send `null` or `""` to remove it. See `ClientApp.webhook_url` for what arrives and how it is signed. */
            webhook_url?: string;
        };
        /** @description The error shape of the token endpoint, and **only** of the token endpoint. Every other endpoint in the API answers with `Error` instead. */
        AppsOAuthError: {
            /** @enum {string} */
            error: "invalid_request" | "invalid_client" | "unsupported_grant_type" | "slow_down" | "server_error";
            error_description?: string;
        };
        AppsTokenRequest: {
            /** @description The app's identifier. Can travel here or in `Authorization: Basic`. */
            client_id?: string;
            /** @description The app's secret. Can travel here or in `Authorization: Basic`. */
            client_secret?: string;
            /**
             * @description Only `client_credentials` is supported.
             * @enum {string}
             */
            grant_type: "client_credentials";
            /** @description Optional. Passed through to the identity provider; there are no PlanVortex-defined scopes today. */
            scope?: string;
        };
        AppsTokenResponse: {
            /** @description Send it as `Authorization: Bearer <access_token>`. */
            access_token: string;
            /** @description Seconds the token is valid for. Refresh shortly before it runs out; there is no refresh token. */
            expires_in: number;
            scope?: string;
            /** @description Always `Bearer`. */
            token_type: string;
        };
        /** @description Accepted crops. `values` and `text` are parallel arrays: same index, same ratio. */
        CatalogAspectRatios: {
            /** @description The same ratio written the way a person reads it. */
            text: string[];
            /** @description The ratio as a number (width divided by height), which is what validation compares against. */
            values: number[];
        };
        /** @description The files a network accepts in one place. An empty `types` means no files there. */
        CatalogAttachments: {
            /** @description The caption limit when `text_with_file` is `true`, in the units of `character_units` in `GET /social_limits`. 0 otherwise. */
            caption_characters: number;
            /** @description How many files one send takes: 1 today, 0 where there are no files. */
            max_files: number;
            /** @description Whether a send WITH a file still needs text. `false`: the file can go on its own. `true` on LinkedIn, which takes no comment without text, and wherever there are no files. */
            text_required: boolean;
            /** @description `true`: the text travels with the file, as its caption. `false`: the network does not join them, and the text goes first as a message of its own, with the usual text limit (`characters` in `GET /social_limits`). */
            text_with_file: boolean;
            types: components["schemas"]["CatalogAttachmentType"][];
        };
        /** @description One kind of file a network accepts, with its formats and its weight limit. */
        CatalogAttachmentType: {
            /**
             * @description How the file travels on the network. `document` is a PDF.
             * @enum {string}
             */
            kind: "image" | "video" | "document";
            /** @description The heaviest file of this kind the network takes, in MB (1 MB = 1,048,576 bytes). */
            max_size_mb: number;
            /** @description The MIME types it accepts, ready for an `<input accept>`. */
            mime_types: string[];
        };
        /**
         * @description How a network counts the length of a text. See `character_units` in `SocialLimits`.
         * @enum {string}
         */
        CatalogCharacterUnit: "utf16" | "graphemes" | "x_weighted";
        CatalogPlannerTemplate: {
            /** @description Does it accept `options.gallery_uploads` (visual references for the generated images)? */
            allows_gallery?: boolean;
            /** @description Does it accept `options.shared` (one content replicated across every account)? */
            allows_shared?: boolean;
            /** @description false = the pictures come from the source, and the plan spends no image credits. */
            generates_images?: boolean;
            /** @description Hard cap of source units accepted. 0 = this template has no unit-based source. */
            max_source_items?: number;
            /** @description Estimated credits for this template's orchestration pass. The real charge is per use. */
            orchestration_cost?: number;
            /** @description Extra estimated credits per unit of source (per image, in `from_images`). 0 when the source does not scale the prompt. */
            orchestration_cost_per_source_item?: number;
            /** @description What can be regenerated on a publication of this plan. */
            regenerate?: {
                image?: boolean;
                text?: boolean;
            };
            source_fields?: components["schemas"]["CatalogPlannerTemplateField"][];
            /**
             * @description Fields of which AT LEAST ONE is needed, even though none of them is required on its own: `from_text` takes the URL or the pasted text, never both empty (2116); `from_catalog` takes `id_account_catalog` or `id_integration_catalog`, and exactly one (2112 with both).
             *
             *     It exists because a field's `required` cannot say "one or the other", and without it your UI would have to hardcode that rule — exactly the copy this catalogue exists to avoid. Absent = there is nothing of the sort to resolve.
             */
            source_requires_any?: string[];
            /**
             * @description What the plan is generated FROM, and what you send as `template` when creating it:
             *
             *     • **`standard`** — a theme prompt, images generated by the model. What every plan was before templates existed.
             *     • **`from_images`** — the user's own photos, each with its own description. One vision pass over ALL of them at once, so the model can sequence a narrative (photo 3 the "before", photo 7 the "after") instead of writing seven independent posts. It generates no images.
             *     • **`from_text`** — an article: a URL that is downloaded at creation, or the text pasted by hand.
             *     • **`from_catalog`** — products read LIVE from a connected catalogue (a Meta catalogue through a connected account, or a connected store such as WooCommerce), with their name, their description, their price, their picture and the link to their page. The one template that cannot be copied by a generic AI tool, because it needs the catalogue connection.
             *     • **`campaign`** — a countdown towards a date, with a narrative arc: teaser, announcement, reminder, today, thank you. The only plan that is a story instead of seven loose posts.
             * @enum {string}
             */
            template?: "standard" | "from_images" | "from_text" | "from_catalog" | "campaign";
            /**
             * @description Networks whose accounts cannot be in a plan of this template: creating one is refused with 2120, before anything is read or charged. The ones that do not publish (`whatsapp`, `google_business`) on every template; and on the templates where every publication is the photo of its source (`from_images`, `from_catalog`), also the ones that do not publish images: `youtube`, which only uploads video.
             *
             *     It is computed from the same data that validates publishing, not from a list: a new network that does not publish photos drops out on its own. Filter the accounts you offer with it.
             * @example [
             *       "whatsapp",
             *       "google_business",
             *       "youtube"
             *     ]
             */
            unsupported_networks?: components["schemas"]["SocialNetwork"][];
        };
        /** @description One field of the source step. `uploads_with_description` (photos, each with its own description) and `catalog_products` (products read live from a connected catalogue) need a dedicated component; the rest are ordinary controls. */
        CatalogPlannerTemplateField: {
            default?: unknown;
            /** @description Cap in the field's **own units**: characters of a text, items of a list, and **days** of a `date` — the `event_date` of `campaign` carries 60, which is how far ahead of the plan week the countdown may point. */
            max?: number;
            /** @description Floor in the field's own units. Today only `from_text`: under 200 characters it is not an article, it is the theme, which is `prompt` and another field. Published for the same reason as `max` — without it your UI hardcodes the 200 and the user gets a 2116 AFTER pasting the text instead of while pasting it. */
            min?: number;
            name?: string;
            options?: string[];
            required?: boolean;
            /** @enum {string} */
            type?: "text" | "textarea" | "url" | "boolean" | "select" | "date" | "uploads_with_description" | "catalog_products";
        };
        /** @description What a network accepts when you answer. */
        CatalogReplyAttachments: {
            comments: components["schemas"]["CatalogAttachments"];
            messages: components["schemas"]["CatalogAttachments"];
        };
        CatalogSocialLimits: {
            /**
             * @description The unit each network counts `characters` in. One value per network, and every network in `/social_networks` is present. `telegram_media` has no entry of its own: it is counted like `telegram`.
             *
             *     - `utf16`: UTF-16 code units, what `String.length` returns in JavaScript. Most networks.
             *     - `graphemes`: what a person calls one character (`Intl.Segmenter` in JavaScript, `grapheme` clusters elsewhere). Bluesky and Threads. A family emoji is one grapheme and eleven `String.length` units, so counting it with `.length` rejects posts the network accepts.
             *     - `x_weighted`: X's weighted length, as computed by the open-source `twitter-text` library (`parseTweet().weightedLength`). Every URL counts 23 however long it is, Latin text counts 1 per character, and any emoji or Chinese, Japanese or Korean character counts 2, after NFC normalisation. A 250-character post with an 80-character link weighs 274 and fits; 141 kanji weigh 282 and do not.
             *
             *     Bluesky also has a second limit in UTF-8 bytes, in `max_post_bytes`. The server counts in exactly these units, so a client that does too gets the same verdict before sending.
             */
            character_units: {
                [key: string]: components["schemas"]["CatalogCharacterUnit"];
            };
            /**
             * @description Maximum length of a publication's text, **in the unit `character_units` gives for that network**. A number alone is not enough: Bluesky and Threads count graphemes, X counts weight (280 of it), and everyone else counts UTF-16 code units, which is what `String.length` returns in JavaScript.
             *
             *     On Telegram there are **two numbers for the same field**: `telegram` (4.096) while the publication is text only, and `telegram_media` (1.024) the moment it carries an image or a video, because then the text is a media caption and not a message. Switch the counter when the file is attached, not when publish is pressed.
             */
            characters: components["schemas"]["CatalogSocialLimitsMap"];
            /** @description Maximum length of a reply to a comment. `0` means the network has no comments. */
            comment_characters: components["schemas"]["CatalogSocialLimitsMap"];
            /**
             * @description Maximum size of one file, in megabytes.
             *
             *     **On `slack` this one is a ceiling, not a promise.** 1.024 MB is what the network allows; the real limit is the lesser of that and the storage the client's own workspace plan still has, which no API exposes. A file inside this number can still come back as error 986. It is the only key in this map with that property.
             *
             *     **On `pinterest` this number is the IMAGE one** (~20 MB); a video is allowed two orders of magnitude more. It is the one entry in this map that does not apply to every file of its network, so a size warning shown against it would be wrong on every video. Over whichever ceiling applies, the publication is created in state `withErrors` with `publication_errors[].code = 996` and `data.max_mb`.
             */
            max_file_size_mb: components["schemas"]["CatalogSocialLimitsMap"];
            /** @description Second text limit, in UTF-8 bytes. `0` means the network does not measure text in bytes; only Bluesky does, at 3.000. */
            max_post_bytes: components["schemas"]["CatalogSocialLimitsMap"];
            /** @description Maximum length of the title. `0` means the network has no title field at all. */
            title_characters: components["schemas"]["CatalogSocialLimitsMap"];
            /** @description The unit each network counts `title_characters` in, one value per network. `code_points` on Pinterest, whose pin title accepts 100 emojis (200 `String.length` units); `utf16` everywhere else. */
            title_units: {
                [key: string]: components["schemas"]["CatalogTitleUnit"];
            };
            /**
             * @description How many images one publication accepts. `0` means images are not a publication on that network.
             *
             *     **On `discord`, `threads` and `slack` it counts images and videos together**, because there the carousel is one message carrying several attachments and not several publications: what is validated is the total number of files. Over it, the publication is created in state `withErrors` — on `slack` with `publication_errors[].code = 982`.
             *
             *     **On `pinterest` it is a ceiling with a floor under it.** Several images are a carousel of 2 to 5: one image is not a small carousel (it is a plain image pin, which is a different call) and six is not a trimmed one. Outside that range the publication is created in state `withErrors` with `publication_errors[].code = 990`.
             */
            total_images: components["schemas"]["CatalogSocialLimitsMap"];
            /** @description Maximum video duration. A network that limits weight instead of duration is not here but in `max_file_size_mb`. */
            video_duration_in_seconds: components["schemas"]["CatalogSocialLimitsMap"];
        };
        /**
         * @description One number per network. Every network in `/social_networks` is present.
         *
         *     **And a few keys are not a network.** Some limits depend on the *kind* of publication rather than on the network alone, and those get a compound key next to the plain one: `instagram_story`, `facebook_reel`, `telegram_media`. Read the plain key by default and the compound one when it applies.
         */
        CatalogSocialLimitsMap: {
            [key: string]: number;
        };
        /**
         * @description How a network counts the length of a title. `code_points` is `Array.from(text).length` in JavaScript.
         * @enum {string}
         */
        CatalogTitleUnit: "utf16" | "code_points";
        /** @description AI provider configuration for a single scope (BYOK). On write, api_key is required the first time and is stored encrypted; on subsequent writes it can be omitted to keep the existing key (send only provider/model). On read, the api_key is NEVER returned — only has_api_key is exposed. */
        ClientsAiScopeSetting: {
            /** @description Provider API key. Write-only: accepted on PUT, stored encrypted (AES-256-GCM), never returned. */
            api_key?: string;
            /** @description Read-only. True when an encrypted API key is stored for this scope. */
            readonly has_api_key?: boolean;
            /** @description Model identifier at the chosen provider (e.g. google/gemini-3-flash). */
            model: string;
            /**
             * @description Fixed catalogue of allowed providers. The provider must support the capability of the scope (text for orchestrator/text, image for image).
             * @enum {string}
             */
            provider: "openrouter" | "openai" | "google" | "anthropic";
        };
        /** @description Per-scope AI provider configuration (BYOK). Only the scopes you send are touched; a scope set to `null` clears its configuration and returns that scope to PlanVortex credits. `orchestrator` and `text` need a text-capable provider, `image` needs an image-capable one. `video` is reserved for a later phase. */
        ClientsAiSettings: {
            /** @description Configuration of the `image` scope. **`null` clears it** and returns the scope to PlanVortex credits. */
            image?: components["schemas"]["ClientsAiScopeSetting"] | null;
            /** @description Configuration of the `orchestrator` scope. **`null` clears it** and returns the scope to PlanVortex credits. */
            orchestrator?: components["schemas"]["ClientsAiScopeSetting"] | null;
            /** @description Configuration of the `text` scope. **`null` clears it** and returns the scope to PlanVortex credits. */
            text?: components["schemas"]["ClientsAiScopeSetting"] | null;
        };
        /** @description Who contracts the plan and whom the organizations hang from. */
        ClientsClient: {
            /** @example 66d04a6a427f4c43b9d97f54 */
            _id: string;
            /** @description What is already handed out to organizations with a plan of their own (root organizations, or organizations under a folder), which is not available to the shared pool any more. **Only present with `getUse=true`.** */
            actual_asigned?: components["schemas"]["PlanData"];
            actual_plan: components["schemas"]["ClientsPlan"];
            /** @description Current consumption across every organization of the client. **Only present with `getUse=true`.** `twitter_credits` and `ai_credits` are what has been spent this calendar month. */
            actual_use?: components["schemas"]["PlanUseData"];
            /** @description Read-only view of the client's own AI provider configuration (BYOK). Written via `PUT /clients/{id_client}/ai-settings`. API keys are stored encrypted and are NEVER returned: each scope only exposes provider, model and has_api_key. */
            ai_settings?: components["schemas"]["ClientsAiSettings"];
            /** @enum {string} */
            client_type?: "personal" | "company";
            /** Format: date-time */
            creation_date: string;
            /** @description What the client has uploaded today, all its organizations together, and how much it can upload. **Only present with `getUse=true`.** */
            daily_upload?: components["schemas"]["DailyUpload"];
            name: string;
            /** @description What the client's shared pool is using: the root organizations without a plan of their own and the folders below them, which is the `actual_use` each of them shows. **Only present with `getUse=true`.** Together with `actual_asigned` and the plan it splits the plan in three: used by the shared pool, free in the shared pool, and handed out to organizations with a plan of their own. `apps` is not here: apps belong to the client, not to an organization. */
            pool_use?: components["schemas"]["PlanUseData"];
            /** @description The replies the client has sent from the inbox this month, all its organizations together, and its monthly limit. **Only present with `getUse=true`.** */
            replies?: components["schemas"]["MonthlyReplies"];
            /** @description Whether this client has already used its trial. */
            trial_tested?: boolean;
        };
        ClientsClientList: {
            clients: components["schemas"]["ClientsClient"][];
            total: number;
        };
        ClientsClientOne: {
            client: components["schemas"]["ClientsClient"];
        };
        /** @description Body accepted when creating an organization. Only these properties are read. */
        ClientsOrganizationCreate: {
            /** @description Resources assigned to this organization, taken from what the client has contracted. */
            actual_plan?: components["schemas"]["PlanData"];
            /** @description Organization name. */
            name: string;
        };
        ClientsOrganizationList: {
            organizations: components["schemas"]["Organization"][];
            total: number;
        };
        ClientsOrganizationOne: {
            organization: components["schemas"]["Organization"];
        };
        /** @description Body accepted when updating an organization. NOTE: `name` and `parent_organization` are NOT updatable through this endpoint - the server keeps their current value and silently ignores them. */
        ClientsOrganizationUpdate: {
            /** @description New resource assignment. Validated against what is left of the client's contracted plan; lowering it below what the organization already uses is rejected. */
            actual_plan?: components["schemas"]["PlanData"];
            /** @description Statistics collection settings. */
            stats_settings?: components["schemas"]["StatsSettings"];
        };
        /** @description The client's SUBSCRIPTION, which is not the same thing as the resources it grants: the numbers live in `plan_data`. */
        ClientsPlan: {
            /** @description There are more accounts than slots and nobody has chosen yet which ones stay active. Until then the most used ones stay active and the rest are `paused`. The choice is made once, in the PlanVortex dashboard. */
            accounts_choice_pending?: boolean;
            /**
             * @description How often the plan is billed. A yearly plan costs ten monthly fees, paid up front, and every resource in it is still counted per calendar month (AI and X credits included). Clients from before yearly billing existed read `month`. It means nothing on `free`.
             * @enum {string}
             */
            billing_interval?: "month" | "year";
            /**
             * Format: date-time
             * @description The subscription has been cancelled and ends on this date: there are no more charges, and from then on the client is on the `free` plan. Absent while the plan renews, and gone again if the cancellation is withdrawn before that date.
             */
            cancel_at?: string;
            /**
             * @description The currency the plan is charged in: euros in the European Economic Area, dollars everywhere else. It is fixed when the subscription starts and cannot change while it lives, so a different currency means cancelling and subscribing again. Clients from before dollar pricing existed read `eur`. It means nothing on `free`.
             * @enum {string}
             */
            currency?: "eur" | "usd";
            /**
             * Format: date-time
             * @description When the current billing period ends. A cancelled plan keeps working until then.
             */
            current_period_end?: string;
            /** Format: date-time */
            current_period_start?: string;
            /**
             * Format: date-time
             * @description When the client last moved to a plan with fewer slots than the accounts it had connected, which left some of them `paused`. Cleared once it moves up again and no account is paused.
             */
            downgraded_at?: string;
            /** @description Whether the plan is usable. A disabled client cannot connect accounts or publish. */
            enabled: boolean;
            /** @description The same thing as `enabled`, recomputed on read rather than stored. Read either; they only disagree if the plan was never saved after changing. */
            isEnabled: boolean;
            /** @description **The client's actual limits**, resolved: the named plan's table, or the agreed numbers when `plan_identifier` is `custom`. This is what to read, not the plan's name. */
            plan_data: components["schemas"]["PlanData"];
            /**
             * @description Which plan was contracted. `custom` carries its own numbers in `plan_data`.
             * @enum {string}
             */
            plan_identifier: "free" | "basic" | "pro" | "custom";
            /** @description The payment needs the customer to do something (3-D Secure, a new card). */
            require_action?: boolean;
            /** @description A plan change that starts at the next renewal: a lower plan, fewer resources on a custom plan, or yearly to monthly billing. Until `date` the client keeps the plan it has. Absent when nothing is scheduled. Moving up is charged at once and never shows here. */
            scheduled_change?: {
                /** @enum {string} */
                billing_interval: "month" | "year";
                /** @enum {string} */
                currency: "eur" | "usd";
                /** @description The resources of the custom plan it moves to. Absent on `basic` and `pro`, whose numbers are fixed. */
                custom_plan?: components["schemas"]["PlanData"];
                /**
                 * Format: date-time
                 * @description When the change starts: the renewal date.
                 */
                date: string;
                /**
                 * @description The plan the client moves to.
                 * @enum {string}
                 */
                plan_identifier: "free" | "basic" | "pro" | "custom";
                /** @description What the new plan will cost each billing period, before tax, in `currency`. Absent when it could not be read from the payment provider. */
                price?: number;
            };
            /** @description The subscription's state at the payment provider (`active`, `past_due`, `canceled`, `trialing`, `unpaid`...). A cancelled subscription still works until `current_period_end`. */
            status: string;
            stripe_customer_id?: string;
        };
        /** @enum {string} */
        ClientsRolesClientPermissions: "client:update" | "client:read" | "client:delete" | "client_app:create" | "client_app:update" | "client_app:read" | "client_app:delete" | "client_roles:create" | "client_roles:update" | "client_roles:read" | "client_roles:delete" | "client_roles_users:read" | "client_roles_users:create" | "client_roles_users:delete" | "client_organization:create" | "client_organization:update" | "client_organization:read" | "client_organization:delete" | "client_organization_roles:read" | "client_organization_roles:create" | "client_organization_roles:update" | "client_organization_roles:delete" | "client_organization_users_roles:read" | "client_organization_users_roles:create" | "client_organization_users_roles:delete" | "client_organization_accounts:read" | "client_organization_accounts:create" | "client_organization_accounts:update" | "client_organization_accounts:delete" | "client_organization_files:read" | "client_organization_files:create" | "client_organization_files:update" | "client_organization_files:delete" | "client_organization_publications:read" | "client_organization_publications:create" | "client_organization_publications:update" | "client_organization_publications:delete" | "client_organization_publications_stats:read" | "client_organization_account_stats:read";
        ClientsRolesClientPermissionsList: components["schemas"]["ClientsRolesClientPermissions"][];
        ClientsRolesClientPermissionsOne: {
            permissions?: components["schemas"]["ClientsRolesClientPermissionsList"];
        };
        ClientsRolesRole: {
            name?: string;
            permissions?: components["schemas"]["ClientsRolesClientPermissionsList"];
        };
        /** @description Name and permission list of a role. */
        ClientsRolesRoleInput: {
            /** @description Role name, shown when inviting a user. */
            name: string;
            /** @description Permissions granted by this role. */
            permissions: ("client:update" | "client:read" | "client:delete" | "client_app:create" | "client_app:update" | "client_app:read" | "client_app:delete" | "client_roles:create" | "client_roles:update" | "client_roles:read" | "client_roles:delete" | "client_roles_users:read" | "client_roles_users:create" | "client_roles_users:delete" | "client_organization:create" | "client_organization:update" | "client_organization:read" | "client_organization:delete" | "client_organization_roles:read" | "client_organization_roles:create" | "client_organization_roles:update" | "client_organization_roles:delete" | "client_organization_users_roles:read" | "client_organization_users_roles:create" | "client_organization_users_roles:delete" | "client_organization_accounts:read" | "client_organization_accounts:create" | "client_organization_accounts:update" | "client_organization_accounts:delete" | "client_organization_products:create" | "client_organization_products:update" | "client_organization_products:read" | "client_organization_products:delete" | "client_organization_files:read" | "client_organization_files:create" | "client_organization_files:update" | "client_organization_files:delete" | "client_organization_publications:read" | "client_organization_publications:create" | "client_organization_publications:update" | "client_organization_publications:delete" | "client_organization_publications_stats:read" | "client_organization_account_stats:read" | "client_organization_messages:create" | "client_organization_messages:read" | "client_organization_messages:delete" | "client_organization_contacts:create" | "client_organization_contacts:read" | "client_organization_contacts:update" | "client_organization_contacts:delete" | "client_organization_ai_plans:create" | "client_organization_ai_plans:read" | "client_organization_ai_plans:update" | "client_organization_ai_plans:delete")[];
        };
        ClientsRolesRoleList: {
            roles?: components["schemas"]["ClientsRolesRole"][];
            total?: number;
        };
        ClientsRolesRoleOne: {
            rol?: components["schemas"]["ClientsRolesRole"];
        };
        ClientsRolesUser: {
            email?: string;
            firstname?: string;
            id?: string;
            lastname?: string;
            username?: string;
        };
        ClientsRolesUserList: {
            total?: number;
            users?: components["schemas"]["ClientsRolesUser"][];
        };
        /**
         * @description One change in the array PlanVortex posts to your app's `webhook_url`, when an **AI plan finished**: `ai_plan_generated` when it came out, `ai_plan_failed` when it gave up.
         *
         *     Like `IntegrationWebhookChange`, it carries no `id_account` and no `social_network`: a plan can span several networks, and it hangs off the organization. It carries ids and numbers only. Read the plan itself with `GET /clients/{id_client}/organizations/{id_organization}/ai_plans/{id_ai_plan}`.
         */
        CommentsAiPlanWebhookChange: {
            /** @description AI credits the generation consumed, the same figure as `AiPlan.credits_spent`. A failed plan can have spent credits too, and they are not refunded. */
            credits_spent: number;
            /** @description Only on `ai_plan_failed`: why the plan failed, the same `code` and `message` as `AiPlan.error`. Its `data` does not travel here; read the plan for it. */
            error?: components["schemas"]["CommentsAiPlanWebhookError"];
            /** @enum {string} */
            field: "ai_plan_generated" | "ai_plan_failed";
            id_ai_plan: string;
            id_organization: string;
            /**
             * @description The state the plan finished in. It always matches `field`: `generated` with `ai_plan_generated`, `failed` with `ai_plan_failed`.
             * @enum {string}
             */
            state: "generated" | "failed";
            /**
             * @description What the plan was generated from, the same value as `AiPlan.template`.
             * @enum {string}
             */
            template: "standard" | "from_images" | "from_text" | "from_catalog" | "campaign";
            /** @description Only present on a **test** delivery, sent with the «Test webhook» button of the dashboard. A real event never carries it. A test also carries the header `x-planvortex-test: 1`, and its ids are made up except `id_organization`, which is a real organization of yours. */
            test?: boolean;
            /** @description How many draft publications the plan holds. A failed plan can still hold the drafts of its failed attempt; retrying it discards them. */
            total_publications: number;
            /** @description **How many** non-blocking notices the plan has, not the notices themselves: those are in `AiPlan.warnings`. Above zero the plan is still generated and usable. */
            warnings: number;
        };
        /** @description Why an AI plan failed, inside `AiPlanWebhookChange.error`: the same `code` and `message` as `AiPlan.error`. Its `data` is left out, because it can carry what the AI provider answered; read the plan for it. */
        CommentsAiPlanWebhookError: {
            code: number;
            message: string;
        };
        /** @description A comment — or a review — as PlanVortex stores it. Remember it is a **snapshot** of what the network said at `collected_date`; the live thread endpoints return the same shape reconciled against the network. */
        CommentsComment: {
            _id: string;
            author: components["schemas"]["CommentsCommentAuthor"];
            /**
             * Format: date-time
             * @description When PlanVortex last read it. The inbox is a photograph and this says how old it is.
             */
            collected_date: string;
            /**
             * Format: date-time
             * @description When it was written **on the network**. This is what orders the inbox.
             */
            creation_date: string;
            /** @description Gone from the network. The row is kept so it is not created again by the next read or by a repeated webhook; it stops appearing in the inbox. */
            deleted: boolean;
            /**
             * @description The comment's id on the network. Unique per account, and what makes repeated webhook deliveries idempotent.
             *
             *     Two exceptions worth knowing, and both are composite ids you should treat as opaque:
             *
             *     • A Google Business reply has no id of its own — it is a *field* of the review — so PlanVortex fabricates a stable one, `{reviewId}/reply`.
             *     • A Telegram comment lives in a **different chat** from the post it answers (the channel's linked discussion group), so it needs two ids at once and travels as `{thread}/{message}`: replying wants the first, deleting wants the second.
             *     • A TikTok comment travels as `{video_id}/{comment_id}`, because TikTok asks for the video to hide a comment or to reply to it.
             */
            external_id: string;
            /**
             * @description The comment's files: a photo, a GIF, a sticker, a video. **PlanVortex does not store them** (see `SocialFileUrl`): open `url` when there is one, and when there is not, or it stops loading, fetch the file with `GET /organizations/{id_organization}/comments/{id_comment}/files/{index}`.
             *
             *     Facebook, Threads, LinkedIn, X, Bluesky, Discord and Telegram give a comment's files, and on Google Business they are the photos and videos of a review. Instagram and YouTube do not expose them in their APIs, so there the list is always empty. A comment that is only a photo has an empty `text` and one file here.
             */
            files_urls?: components["schemas"]["SocialFileUrl"][];
            /**
             * @description Hidden on the network. A hidden comment is never swept as deleted: on YouTube, hiding one makes the API stop returning it forever, and without that exception hiding would be indistinguishable from deleting.
             *
             *     On TikTok every new comment is hidden for a few minutes while TikTok reviews it. That state is not reported here: during a comment's first ten minutes this keeps the value it already had.
             */
            hidden: boolean;
            /**
             * @description The connected account it arrived on.
             *
             *     **It is not always the same shape.** The inbox listing (`GET /organizations/{id}/comments`) returns the whole account resolved; every other operation — the live threads, the reply, the update — returns its identifier as a string. Check before using it.
             */
            id_account: string | components["schemas"]["Account"];
            id_organization: string;
            /**
             * @description **Your** publication, when there is one — and there often is not: a video uploaded to the channel by hand, a post that predates PlanVortex, and every Google Business review have comments with no publication of ours behind them. What always identifies the target is `publication_external_id`.
             *
             *     On Discord, a comment written in the channel itself hangs off the channel and not off this publication: here it says which of your posts it answers.
             *
             *     Same asymmetry as `id_account`: the inbox listing resolves it into the whole publication, every other operation returns the identifier as a string.
             */
            id_publication?: string | components["schemas"]["Publication"];
            /** @description Absent when the network does not publish it — not zero */
            like_count?: number;
            /** @description The network id of your reply, so you can find it or delete it later */
            our_reply_external_id?: string;
            /** @description Present only when this is a reply to another comment */
            parent_external_id?: string;
            /** @description What the comment hangs off, on the network: the post/video id in most networks, the **listing** (`locations/{id}`) for a Google Business review, the **channel** for what is written in a Discord channel outside the threads of your posts, and the published message's id on Telegram — where the thread that holds the comments *is* the forwarded post. */
            publication_external_id: string;
            /**
             * @description Star rating of a **review**. Present only on review networks — today Google Business. Its absence means "this network has no such thing", never zero.
             *
             *     It is not decorative: without it a one-star review and a five-star one are the same row, and a stars-only review is a blank line.
             */
            rating?: number;
            /** @description Yours, not the network's. A live read never overwrites it. */
            read: boolean;
            /** @description Yours, not the network's. Set when the comment is answered through PlanVortex or, once PlanVortex learns of it, in the network's own app. */
            replied: boolean;
            /**
             * Format: date-time
             * @description When the comment was answered for the **first** time, through PlanVortex or in the network's own app. A second reply does not change it.
             *
             *     Absent while there is no answer, and also on some comments answered before December 2026, when PlanVortex did not keep this date.
             */
            replied_date?: string;
            /** @description Absent when the network does not publish it — not zero */
            reply_count?: number;
            social_network: components["schemas"]["CommentsCommentNetworkName"];
            /** @description **May legitimately be empty.** A stars-only review carries no text at all, and a comment can be only a photo or a sticker (see `files_urls`), so render `rating` and the files alongside it and never assume a blank comment is a loading failure. */
            text: string;
        };
        /** @description What one network lets you do to a comment. Four booleans and never fewer: an absent key would be indistinguishable from an oversight. */
        CommentsCommentActions: {
            /** @description Delete somebody else's comment */
            delete_others: boolean;
            /** @description Delete a comment **you** wrote. On Google Business this means your reply to a review — the review itself is never deletable. */
            delete_own: boolean;
            hide: boolean;
            reply: boolean;
        };
        /** @description Who wrote it. Embedded in the comment and **not** a contact: a YouTube commenter has no private inbox you could ever write to, so they get no contact record. */
        CommentsCommentAuthor: {
            /** @description The author's id on the network. When the network gives none — Google Business publishes no identifier for a reviewer — this falls back to the review's own id, which means two reviews by the same person look like two different authors. There is no way around it from the API. */
            external_id: string;
            /** @description Whether the connected account wrote it. This is what separates "delete mine" from "delete theirs", and what keeps your own replies out of the inbox. */
            is_own: boolean;
            /** @description Display name. Always present for a review, including anonymous ones, which get a placeholder rather than an empty string. On LinkedIn it is read from LinkedIn on every request and is not stored by PlanVortex: it is absent when LinkedIn does not return the member's profile, and LinkedIn only lets you cache it for 24 hours (see the LinkedIn section above). */
            name?: string;
            /** @description Link to the author's picture, when the network gives one. On LinkedIn it is read on every request like `name`, it is a signed link that expires after a few weeks, and LinkedIn's servers refuse most downloads that do not come from a browser: show it in an `<img>`, do not copy it. */
            profile_pic?: string;
        };
        /**
         * @description A network that has comments. Treat it as an open list: a new one is added before your integration hears about it.
         * @enum {string}
         */
        CommentsCommentNetworkName: "facebook" | "instagram" | "twitter" | "linkedin" | "youtube" | "tiktok" | "google_business" | "bluesky" | "discord" | "telegram" | "threads";
        /** @description A live read: asked of the network and reconciled with what was stored. */
        CommentsCommentThread: {
            comments: components["schemas"]["CommentsComment"][];
            /** @description X credits this read spent from the client's monthly pool. `0` on every other network. Charged after the fact and by real units, so a failed read charges nothing. */
            credits_consumed: number;
            /** @description Opaque page token from the network. Pass it back as `offset`; absent means there is no next page. */
            next_cursor?: string;
            /** @description What the network says the total is. On a Google Business listing it is the number of **reviews**, which is not the length of `comments`: your replies travel in the same array as children of the review they answer. */
            total: number;
        };
        /**
         * @description One change in the array PlanVortex posts to your app's `webhook_url`, when an **integration** stopped working: a revoked Google Drive token, a feed that no longer answers, a publication quota that ran out.
         *
         *     It carries neither `id_account` nor `social_network`, because an integration hangs off the organization and not off any account — which is exactly why it is a type of its own. A consumer that only understands account changes sees a `field` it does not know and ignores it, which is what should happen.
         */
        CommentsIntegrationWebhookChange: {
            /** @description PlanVortex error code saying what went wrong. Integration codes live in the 2200-2299 range. */
            error_code: number;
            /** @enum {string} */
            field: "integration_error";
            id_integration: string;
            id_organization: string;
            /** @description `google_drive` or `rss` today. **This list grows**: treat it as an open enumeration. */
            provider: string;
            /** @description Only present on a **test** delivery, sent with the «Test webhook» button of the dashboard. A real event never carries it. A test also carries the header `x-planvortex-test: 1`, and its ids are made up except `id_organization`, which is a real organization of yours. */
            test?: boolean;
        };
        /**
         * @description One change in the array PlanVortex posts to your app's `webhook_url`, when a **publication finished**: `publication_published` when it went out to the network, `publication_failed` when it ended in `withErrors`.
         *
         *     It carries ids, the state and, on failure, the first error. Read the publication itself with `GET /organizations/{id_organization}/publish/{id_publication}`, which stays the source of truth if a delivery is lost.
         * @example {
         *       "field": "publication_published",
         *       "id_publication": "6748c2a1f0e4b7a91c3d5e20",
         *       "id_organization": "6748c2a1f0e4b7a91c3d5e10",
         *       "id_account": "6748c2a1f0e4b7a91c3d5e11",
         *       "social_network": "instagram",
         *       "state": "sended",
         *       "external_identifier": "17890000000000000",
         *       "publish_date": "2026-11-28T09:00:04.000Z"
         *     }
         */
        CommentsPublicationWebhookChange: {
            /** @description Only in `publication_failed`: the first entry of `publication_errors`, without its `data`. */
            error?: components["schemas"]["CommentsPublicationWebhookError"];
            /** @description Only in `publication_published`: the publication's id on the network. */
            external_identifier?: string;
            /** @enum {string} */
            field: "publication_published" | "publication_failed";
            id_account: string;
            id_organization: string;
            id_publication: string;
            /**
             * Format: date-time
             * @description Only in `publication_published`: when it went out.
             */
            publish_date?: string;
            social_network: components["schemas"]["SocialNetwork"];
            /**
             * @description `sended` when it went out, `withErrors` when it failed.
             * @enum {string}
             */
            state: "sended" | "withErrors";
            /** @description Only present on a **test** delivery, sent with the «Test webhook» button of the dashboard. A real event never carries it. A test also carries the header `x-planvortex-test: 1`, and its ids are made up except `id_organization`, which is a real organization of yours. */
            test?: boolean;
        };
        /** @description Why a publication failed: the first entry of its `publication_errors`, without its `data`. The `code` is from the PlanVortex error catalogue. */
        CommentsPublicationWebhookError: {
            code: number;
            message: string;
        };
        /** @description The coarse gates of one network */
        CommentsSocialCapabilities: {
            comments: boolean;
            /** @description The publication can declare that it is **commercial content** (`commercial_content`: your brand, branded content). On a network that answers `false` the field is deleted on save, so do not offer it. Today only `tiktok`. */
            commercial_content: boolean;
            /** @description The network publishes into **places inside the account**, and every publication has to name one: a Pinterest board. When this is `true`, read `GET /organizations/{id_organization}/accounts/{id_account}/destinations` and send one back in `destination` — a publication created without it lands in state `withErrors` with `publication_errors[].code = 987`. Today only `pinterest`. */
            destinations: boolean;
            /** @description The publication can say **what the audience can do** with it (`interactions`: comment, Duet, Stitch). On a network that answers `false` the field is deleted on save, so do not offer it. Today only `tiktok`. */
            interactions: boolean;
            /** @description The publication carries a **destination link of its own** (`link`), separate from its text: where a pin takes whoever clicks it. On a network that answers `false` the field is deleted on save, so do not offer it. Today only `pinterest`. */
            link: boolean;
            /** @description The publication can say whether it is **made for kids** (`made_for_kids`, COPPA). On a network that answers `false` the field is deleted on save, so do not offer it. Today only `youtube`. */
            made_for_kids: boolean;
            messages: boolean;
            persistent_menu: boolean;
            products: boolean;
            publications: boolean;
            /** @description What each **account** allows when publishing is read from the network: `GET /organizations/{id_organization}/accounts/{id_account}/publish_settings` (privacy options, interactions the creator switched off, longest video, whether it can post now). Offer the `visibility` values from there, not a fixed list. Today only `tiktok`. */
            publish_settings: boolean;
            /** @description The publication can say **who can reply** to it (`reply_control`): anyone, the account's followers, the profiles it follows or the profiles mentioned in the text. It is set when the publication goes out and cannot be changed afterwards. On a network that answers `false` the field is deleted on save, so do not offer it. Today only `threads`. */
            reply_control: boolean;
            /** @description PlanVortex reads **statistics** for this network: account metrics (`GET /organizations/{id_organization}/accounts/{id_account}/metrics`, whose names come from `.../metric_list`) and, on the networks that publish, the metrics of each publication. It is `true` exactly when the network declares at least one account metric, so it never promises a statistics screen that would stay empty. Today every network but `whatsapp`, which does not publish and has none. */
            statistics: boolean;
            /** @description The publication can say **who can see it** when it goes out (`visibility`). On a network that answers `false` the field is deleted on save, so do not offer it. Today `youtube` (public, unlisted, private) and `tiktok` (public, friends, followers, private; which ones each account allows comes from `publish_settings`). */
            visibility: boolean;
            webhooks: boolean;
        };
        /**
         * @description One change in the array PlanVortex posts to your app's `webhook_url`, when the change concerns a social **account**.
         *
         *     A publication that finished has a shape of its own (`PublicationWebhookChange`), and so do an integration that stopped working (`IntegrationWebhookChange`) and an AI plan that finished (`AiPlanWebhookChange`). One delivery can mix them. Switch on `field`, and ignore what you do not handle.
         */
        CommentsWebhookChange: {
            /** @description The comment. Present only when `field` is `comments`, and absent even then if the author deleted a comment we had never seen. */
            commentObj?: components["schemas"]["CommentsComment"];
            /**
             * @description What kind of change this is. **Treat it as an open list** and ignore what you do not handle: it grows with the product.
             *
             *     - `new_account` / `change_state_account`: an account was connected, or its state changed — it stopped working, its token was refreshed, it was disconnected. A WhatsApp number disconnected from the WhatsApp Business app (or by Meta, after about 14 days without the phone using the app) arrives here with `error_code` 717. On `telegram` this is the **only** way to hear about a connection: there is no callback there, so no request of yours ever returns that account.
             *     - `messages`: a message came in. It travels in `messageObj`.
             *     - `messaging_postbacks`: the contact pressed a button or a quick reply. Also in `messageObj`.
             *     - `messaging_seen`: the contact read the conversation. `messageObj` carries the message they read, when we still have it.
             *     - `messaging_error`: the network refused a message we sent. The reason is in `messageObj.message_errors`.
             *     - `message_echoes`: WhatsApp, Instagram and Facebook. The business replied outside PlanVortex (from the WhatsApp Business or the Instagram app, or from its Page's Messenger inbox), and the reply travels in `messageObj` as **our** message (`contact_id` is set, `from_contact_id` is not). It is a separate `field` on purpose: a bot that answers every `messages` must not answer the business itself.
             *     - `comments`: a comment came in. It travels in `commentObj`, never in `messageObj`.
             * @enum {string}
             */
            field: "new_account" | "change_state_account" | "messages" | "messaging_postbacks" | "messaging_seen" | "messaging_error" | "message_echoes" | "comments";
            id_account: string;
            /** @description Only for messaging fields. A comment has no contact: its author is not someone you can write to. */
            id_contact?: string;
            id_organization: string;
            /**
             * @description The message. Present for the messaging fields, never for a comment — a comment is not a message and does not travel in here.
             *
             *     It arrives **populated**: `contact_id`, `from_contact_id` and `message_options.files` carry whole objects. On `messaging_seen` and `messaging_error` it can be absent, because the message being acknowledged may not be one of ours.
             */
            messageObj?: components["schemas"]["Message"];
            /** @description The raw payload the social network sent, passed through untouched. Absent on the changes PlanVortex raises itself, such as `new_account`. */
            originalChange?: {
                [key: string]: unknown;
            };
            social_network: components["schemas"]["SocialNetwork"];
            /** @description Only present on a **test** delivery, sent with the «Test webhook» button of the dashboard. A real event never carries it. A test also carries the header `x-planvortex-test: 1`, and its ids are made up except `id_organization`, which is a real organization of yours. */
            test?: boolean;
        };
        /** @description A person the organization exchanges messages with. The same contact can be reachable on several channels — that is what `social_identifiers` is. */
        Contact: {
            _id: string;
            /** Format: date-time */
            creation_date: string;
            /** @description The user who created the contact, when it was created from the panel instead of arriving from a network. */
            creator_keycloak_identifier?: string;
            extra_data?: components["schemas"]["ContactExtraData"];
            id_organization: string;
            /**
             * Format: date-time
             * @description Last time the contact's profile was refreshed from the network.
             */
            last_contact_update: string;
            name?: string;
            /** @description URL of the contact's avatar on the network. It belongs to the network and it can stop working. */
            profile_image?: string;
            social_identifiers: components["schemas"]["SocialIdentifier"][];
        };
        /**
         * @description Where a contact can be reached. Every social network that has messaging, plus `email` for a contact created by hand instead of arriving from a network.
         *
         *     **This list grows** with the networks: treat it as an open enumeration.
         * @enum {string}
         */
        ContactChannel: "facebook" | "instagram" | "linkedin" | "tiktok" | "twitter" | "whatsapp" | "youtube" | "google_business" | "bluesky" | "discord" | "email";
        /** @description Your own fields on the contact. The address block is known to PlanVortex; the six generic properties are yours to use, and they are what `extra_data` filters on. */
        ContactExtraData: {
            address?: string;
            boolean_property?: boolean;
            boolean_property2?: boolean;
            building?: string | number;
            city?: string;
            /** @description Longitude and latitude, in that order. */
            coords?: number[];
            country?: string;
            country_code?: string;
            door?: string | number;
            floor?: string | number;
            number?: string | number;
            number_property?: number;
            number_property2?: number;
            place_id?: string;
            state?: string;
            string_property?: string;
            string_property2?: string;
            zip_code?: string | number;
        };
        /**
         * @description A new contact. **At least one identifier is mandatory** (`ERROR_CODE_1601` otherwise): a contact with no channel is a contact nobody can write to.
         *
         *     Creating is idempotent on the FIRST identifier: if the organization already has a contact with that channel and that `external_identifier`, you get the existing one back untouched — `name`, `profile_image` and `extra_data` of the request are ignored. There is no "already exists" error.
         */
        ContactsContactCreate: {
            extra_data?: components["schemas"]["ContactExtraData"];
            name?: string;
            profile_image?: string;
            social_identifiers: components["schemas"]["ContactsSocialIdentifierInput"][];
        };
        /**
         * @description Changes to a contact. `name`, `profile_image` and `social_identifiers` are left alone when you omit them.
         *
         *     **`extra_data` is the exception and it is destructive**: it is written with whatever the body carries, so omitting it ERASES every custom field on the contact. Read the contact, change what you need and send the whole block back.
         */
        ContactsContactUpdate: {
            /** @description Written as sent. **Omitting it erases the contact's custom fields.** */
            extra_data?: components["schemas"]["ContactExtraData"];
            name?: string;
            profile_image?: string;
            /** @description Replaces the whole list, it does not merge into it. Omit it to keep the current one. */
            social_identifiers?: components["schemas"]["ContactsSocialIdentifierInput"][];
        };
        /** @description The same person on one channel, as you SEND it. `_id` is optional here and PlanVortex mints one when it is missing — which is the difference with `SocialIdentifier`, where it always travels back. */
        ContactsSocialIdentifierInput: {
            /** @description Only when you are keeping an identifier the API already gave you. */
            _id?: string;
            /** @description The contact id on that channel — the phone number on WhatsApp, the PSID on Messenger. Optional in the model, but a contact without it cannot be written to, and it is what deduplicates on create. On WhatsApp, for someone whose number you don't have, the `user_id` (BSUID) of a contact the API already returned also works: PlanVortex then writes to them through it. */
            external_identifier?: string;
            social_network: components["schemas"]["ContactChannel"];
        };
        /**
         * @description How much a client has uploaded today and how much it can upload per day, in bytes. The daily limit is **1 GB for every account of the plan** (1 GB in total on Free), and on Custom that is every account contracted, with no ceiling.
         *
         *     It belongs to the client: all its organizations share it. It counts what is uploaded and imported, not what PlanVortex generates, and deleting a file does not give it back. Over it, uploading is error `815`.
         */
        DailyUpload: {
            limit: number;
            /**
             * Format: date-time
             * @description Midnight in the server's time zone (Europe/Madrid), when `used` goes back to `0`.
             */
            resets_at: string;
            used: number;
        };
        /** @description A connected account that has stopped working: an expired token or a revoked permission. Until it is reconnected it neither publishes nor measures. */
        DashboardAccountWithError: {
            _id: string;
            /** @description PlanVortex error code that broke it. `0` means healthy, so anything here is non-zero. */
            error_code: number;
            image?: string;
            name: string;
            social_network: components["schemas"]["SocialNetwork"];
            username?: string;
        };
        /**
         * @description Everything the home screen needs, in ONE round trip.
         *
         *     **A missing block is not an error.** Each one is checked against its own permission and omitted when the caller cannot read it, instead of failing the whole request; `available_blocks` says which ones were allowed. A block that is `true` in `available_blocks` and absent from the body means there was no data.
         */
        DashboardDashboard: {
            account_metrics?: {
                by_day: components["schemas"]["DashboardMetricRow"][];
                by_network: components["schemas"]["DashboardMetricRow"][];
                previous_total: components["schemas"]["NormalizedMetrics"];
                total: components["schemas"]["NormalizedMetrics"];
            };
            /**
             * @description The best AI plans of the range, by interactions per measured publication — the short version of `GET /clients/{id}/organizations/{id}/ai_plans/results`, with the same rules: the range filters on the plan's **week**, and only plans with at least 3 measured publications compete.
             *
             *     Unlike that endpoint it covers the organization **and its children**, like the rest of this screen, so each plan carries its `id_organization`.
             */
            ai_plan_results?: {
                /** @description Interactions per measured publication across every plan of the range. */
                engagement_per_publication?: number;
                /** @description Interactions per post of every plan of the range over what your usual posts would get on the same networks. 1 means like your average. */
                engagement_vs_average?: number;
                /** @description Plans with results in the range. */
                plans: number;
                /** @description How many of those compete in the ranking. `plans > 0` with `ranked_plans: 0` means there are results, just not enough measured yet. */
                ranked_plans: number;
                /** @description Up to three plans, best first. Only ranked ones. */
                top: components["schemas"]["AiPlanResult"][];
            };
            ai_plans?: {
                by_state: {
                    state?: string;
                    total?: number;
                }[];
                credits_spent: number;
                /** @description Publications generated by the plans of the range. */
                generated_publications: number;
                /** @description The most recent plan of the organization, **whatever the range**. Absent when there has never been one. */
                last_plan?: components["schemas"]["DashboardDashboardAiPlanRef"];
                /** @description Plans already generated and **waiting for someone to validate them**: work paid for that is not publishing anything yet. */
                pending_validation: number;
                total: number;
            };
            /** @description Which blocks the caller was allowed to see. A `false` here is a permission answer; a block that is `true` but empty means there is no data. */
            available_blocks: {
                account_metrics: boolean;
                /** @description Needs both `ai_plans:read` and `publication_stats:read`: the block shows plans and their publications' metrics. */
                ai_plan_results: boolean;
                ai_plans: boolean;
                /** @description Needs `comments:read` or `messages:read`. With only one of them the block counts that half, and its `sources` says which. */
                conversations: boolean;
                health: boolean;
                messages: boolean;
                plan_use: boolean;
                publication_metrics: boolean;
                publications: boolean;
            };
            conversations?: components["schemas"]["DashboardDashboardConversations"];
            /** @description What needs fixing today. Each half has its own permission: somebody who cannot read accounts still sees the failed publications. */
            health?: {
                accounts_with_errors?: components["schemas"]["DashboardAccountWithError"][];
                /** @description Up to ten publications in state `with_errors`, newest first. */
                publications_with_errors?: components["schemas"]["DashboardDashboardPublicationRef"][];
                total_drafts?: number;
                /** @description Reviews of one or two stars without an answer, whatever their date. Absent when no Google Business listing is connected, or without `comments:read`. */
                unanswered_low_reviews?: number;
                /** @description Comments and reviews nobody has read yet, whatever their date. Absent when no account has a comment inbox, or without `comments:read`. */
                unread_comments?: number;
                /** @description Up to ten publications due in the next 48 hours. */
                upcoming_publications?: components["schemas"]["DashboardDashboardPublicationRef"][];
            };
            messages?: {
                /** @description Private messages nobody has read yet, in the organization and the children the caller can read. */
                unread: number;
            };
            /** @description Where the pending comments, reviews and messages are. `health` and `messages` add up the whole tree, and an inbox belongs to one organization: use this to know which one to open. Sorted by name, empty when nothing is pending, and absent without `comments:read` and `messages:read`. */
            pending_by_organization?: components["schemas"]["DashboardDashboardPendingOrganization"][];
            plan_use?: components["schemas"]["DashboardPlanUse"];
            publication_metrics?: {
                by_network: {
                    metrics?: components["schemas"]["NormalizedMetrics"];
                    publications?: number;
                    social_network?: components["schemas"]["SocialNetwork"];
                }[];
                previous_total: components["schemas"]["NormalizedMetrics"];
                top: components["schemas"]["DashboardTopPublication"][];
                total: components["schemas"]["NormalizedMetrics"];
            };
            publications?: components["schemas"]["DashboardPublicationsSummary"] & {
                /** @description The same count for the previous period, for the delta. */
                previous_total?: number;
            };
            range: components["schemas"]["DashboardDashboardRange"];
        };
        /** @description The most recent AI plan, projected: enough to tell at a glance whether one is still generating, failed, or is waiting to be validated. `publications` are identifiers here. */
        DashboardDashboardAiPlanRef: {
            _id: string;
            /** Format: date-time */
            creation_date: string;
            credits_spent?: number;
            error?: {
                code: number;
                data?: {
                    [key: string]: unknown;
                };
                message: string;
            };
            /** Format: date-time */
            generation_end_date?: string;
            prompt?: string;
            publications?: string[];
            /** @enum {string} */
            state: "pending" | "generating" | "generated" | "validated" | "failed" | "cancelled";
        };
        /**
         * @description What arrived in the range, how much of it was answered and how long that took. The unit is **something that asks for an answer**, which is either a comment or review written by somebody else, or a run of private messages from the same person until your next one. Three messages in a row from one customer count once.
         *
         *     An answer counts whether it was sent through PlanVortex or in the network's own app. On the free plan X is left out, as it is in the inbox.
         */
        DashboardDashboardConversations: {
            /** @description `received` split by the day each one arrived, in UTC. Days with nothing are not listed. */
            by_day?: {
                /** Format: date */
                day: string;
                received: number;
            }[];
            /** @description The same count for the previous period. */
            previous_received?: number;
            /** @description The same rate for the previous period. */
            previous_response_rate?: number;
            /** @description The same median for the previous period. */
            previous_response_time_seconds?: number;
            /** @description Things that arrived in the range and ask for an answer. **Absent when no connected account has an inbox**, which is not the same as `0`. */
            received?: number;
            /** @description How many of `received` have an answer, whenever it was sent. */
            replied?: number;
            /** @description `replied` over `received` minus `set_aside`, from 0 to 1. Absent when there was nothing to answer. */
            response_rate?: number;
            /** @description How many answers the median comes from. It can be lower than `replied`: an old answer whose date is not known counts in the rate and not in the time. */
            response_time_sample?: number;
            /** @description **Median** time to the first answer, in seconds of clock time (nights and weekends included). Absent when no answer of the range has a known date. */
            response_time_seconds?: number;
            /** @description The reviews that arrived in the range. Absent when there were none. */
            reviews?: {
                /** @description From 1 to 5. */
                average_rating: number;
                count: number;
                /** @description The average of the previous period. Absent when no review arrived in it. */
                previous_average_rating?: number;
            };
            /** @description Comments of the range that were hidden or deleted without an answer. They are part of `received` but do not lower `response_rate`. */
            set_aside?: number;
            /** @description What was counted: only what the caller can read. With `comments:read` alone the block covers comments and reviews, with `messages:read` alone private messages. */
            sources: ("comments" | "messages")[];
        };
        /** @description What is waiting in the inboxes of one organization. Only the counters above zero are present. */
        DashboardDashboardPendingOrganization: {
            id_organization: string;
            /** @description The organization's name. */
            name: string;
            unanswered_low_reviews?: number;
            unread_comments?: number;
            unread_messages?: number;
        };
        /** @description A publication as the health block projects it: a handful of fields, not a whole `Publication`. `state` is not among them — the list it came from already says what state it is in. */
        DashboardDashboardPublicationRef: {
            _id: string;
            /** Format: date-time */
            creation_date?: string;
            name?: string;
            /** @description Only on the failed ones. Same shape as in a full `Publication`. */
            publication_errors?: {
                code: number;
                data?: {
                    [key: string]: unknown;
                };
                message: string;
            }[];
            /**
             * @description What still has to be done **by hand on the network** for a publication that DID go out. Same shape as `publication_errors`, and an empty array when there is nothing to do.
             *
             *     It is a separate field because these are not failures: the publication stays in state `sended` and must **not** be retried, because retrying would publish it twice. Like `publication_errors`, it belongs to the last attempt.
             *
             *     Today there is one code. **2400** (YouTube): YouTube accepted the upload but did not make the video public, so YouTube Studio shows it as a draft or private until someone sets its audience and visibility there. The upload does not fail when this happens; PlanVortex reads the video back right after uploading it to find out. `data` carries `requested_privacy_status`, `privacy_status` (what YouTube actually left), `upload_status`, `made_for_kids` and `studio_url`, the YouTube Studio page where it is finished.
             */
            publication_warnings?: {
                code: number;
                data?: {
                    [key: string]: unknown;
                };
                message: string;
            }[];
            /** Format: date-time */
            publish_date?: string;
            social_network: components["schemas"]["SocialNetwork"];
            text?: string;
        };
        /** @description The range that was actually used, plus the previous period of exactly the same length. The previous one is not "last month": comparing 30 days against a calendar month would move the delta with the calendar. */
        DashboardDashboardRange: {
            /** Format: date-time */
            from_date: string;
            /** Format: date-time */
            previous_from_date: string;
            /** Format: date-time */
            previous_to_date: string;
            /** Format: date-time */
            to_date: string;
        };
        /**
         * @description A metric in PlanVortex's common vocabulary. Each network reports what it reports and PlanVortex translates it; a metric a network does not publish is absent, never zero.
         * @enum {string}
         */
        DashboardMetricName: "impressions" | "reach" | "engagement" | "likes" | "comments" | "shares" | "saves" | "clicks" | "video_views" | "profile_views" | "followers" | "followers_gained";
        DashboardMetricRow: {
            /** @description The value of the axis: the day, the network or the account identifier. **`null` when `group_by` was `total`** — the field is always there, the value is not always a string. */
            group: string | null;
            name: components["schemas"]["DashboardMetricName"];
            value: number;
        };
        DashboardPlanUse: {
            /** @description What has been handed down to child organizations out of this organization's plan. */
            actual_asigned: components["schemas"]["PlanData"];
            /** @description What the organization and its children are consuming right now. */
            actual_use: components["schemas"]["PlanUseData"];
            /** @description What the **client** has uploaded today and how much it can upload. It is not split between organizations, so all of them show the same figures. */
            daily_upload: components["schemas"]["DailyUpload"];
            /** @description The plan in force. An organization with no plan of its own inherits the closest parent that has one. */
            limits: components["schemas"]["PlanData"];
            /** @description The replies the **client** has sent from the inbox this month (comments and private messages together) and its monthly limit. Like `daily_upload` it is not split between organizations. On the free plan this is what tells you how many replies are left. */
            replies: components["schemas"]["MonthlyReplies"];
        };
        DashboardPublicationsSummary: {
            /** @description Publications **created** each day, split by state. */
            by_day: {
                /** @description `YYYY-MM-DD`, in UTC. */
                day?: string;
                state?: string;
                total?: number;
            }[];
            by_network: {
                social_network?: components["schemas"]["SocialNetwork"];
                total?: number;
            }[];
            by_state: {
                state?: string;
                total?: number;
            }[];
            /** @description Publications that actually **went out** each day, split by network. Only the ones in state `sended`. */
            published_by_day: {
                /** @description `YYYY-MM-DD`, in UTC. */
                day?: string;
                social_network?: components["schemas"]["SocialNetwork"];
                total?: number;
            }[];
            /** @description Publications created in the range. */
            total: number;
        };
        /**
         * @description One row of the ranking. It comes out of the stats aggregation, not out of the publications collection, so it does **not** have the shape of a `Publication`: there is no `_id` (the identifier is `id_publication`) and the content travels nested under `publication`.
         *
         *     Only publications that have already been measured can appear here. For a listing that includes the unmeasured ones, use `GET /organizations/{id}/publications/stats`.
         */
        DashboardTopPublication: {
            /**
             * Format: date-time
             * @description When this measurement was taken.
             */
            collected_date?: string;
            /**
             * @description What this row's engagement rate is divided by. **Two rows with different bases are not comparable**, so say which one it is when you put them in the same table.
             * @enum {string}
             */
            engagement_base?: "reach" | "impressions" | "followers";
            id_publication: string;
            metrics: components["schemas"]["NormalizedMetrics"];
            /** @description The bit of the publication needed to render the row. Nothing else is projected. */
            publication: {
                external_identifier?: string;
                files?: components["schemas"]["Upload"][];
                publication_type?: string;
                text?: string;
                title?: string;
                url?: string;
            };
            /** Format: date-time */
            publish_date?: string;
            social_network: components["schemas"]["SocialNetwork"];
        };
        /**
         * @description Error payload returned by every failing request.
         *
         *     **Classify by `code`, never by the HTTP status.** Almost every domain error travels with HTTP 400: a disconnected account, a feature the plan does not include and a text that is too long are all 400. Three codes answer 401 (`501` invalid token, `522` expired token, `520` missing permission), the rate and volume limits answer 429 (`545`, `557`, `815`, `926`, `978`, `979`, `991`), with a `Retry-After` header when the wait is known, and an unexpected failure answers 500.
         *
         *     The catalogue grows with the product, so treat an unknown `code` as a generic failure instead of rejecting it.
         */
        Error: {
            /** @description PlanVortex error code. Ranges: 500-557 auth, tokens, client apps and connect sessions · 601-612 user · 700-718 social accounts · 800-815 files · 900-996 publications · 1000-1003 general · 1100-1111 organizations · 1200-1207 roles · 1300-1311 client plan · 1400-1408 organization plan · 1500-1517 messaging · 1600-1601 contacts · 1900-1906 payments · 2000-2099 products · 2100-2199 AI plans · 2200-2299 integrations · 2500-2599 publication fields, the ones that no longer fit in 900-996 (visibility, made for kids, TikTok's interactions and commercial content) · 2600-2699 comments, the ones that no longer fit in 945-948 · 2700-2799 Discord · 2800-2899 TikTok comments, the ones that go through TikTok API for Business. */
            code: number;
            /** @description Extra context attached to the error, when there is any. */
            data?: {
                [key: string]: unknown;
            };
            /** @description Human readable description of the error. */
            message: string;
        };
        /** @description Measurements taken when the file was ingested. Always present on an upload. */
        FileProperties: {
            /** @description The networks whose accepted crops this file's ratio matches, with a 0.1 margin. It is about the RATIO only: a network listed here can still reject the file for its duration or its weight (see `GET /social_limits`). */
            allowed_social_networks: string[];
            /** @description Width divided by height, as a number and as a person writes it. */
            aspect_ratio: {
                /** @example 16:9 */
                text: string;
                /** @example 1.7777777777777777 */
                value: number;
            };
            /** @description Seconds. `0` on an image. */
            duration: number;
            height: number;
            size_in_bytes: number;
            /** @description `0` on a file whose dimensions could not be read. */
            width: number;
        };
        IntegrationsGoogleDriveConnectRequest: {
            /** @description OAuth code returned to the redirect of connect_link. Single-use. */
            code: string;
            /** @enum {string} */
            provider: "google_drive";
        };
        /** @description Credentials are never returned. `connected` is the summary the panel paints: false means the connection failed and needs attention. */
        IntegrationsIntegration: {
            _id: string;
            /** @description Provider-specific configuration, built by the server. **Empty object for `google_drive`** (the Picker supplies everything), the feed settings for `rss` and the store connection for `woocommerce`, so every field here is optional. It never carries a secret. */
            config: components["schemas"]["IntegrationsIntegrationConfig"];
            /** @description `error_code` is empty. It is computed on the way out, not stored: the panel needs to know whether the connection is alive, not with which credentials. */
            connected: boolean;
            /** Format: date-time */
            creation_date: string;
            /** @description Only enabled integrations consume plan allowance. */
            enabled: boolean;
            /** @description PlanVortex error code of the last failure (2203 token revoked, 2205 feed unreachable, 2211 the store rejected its key, 924 no publication allowance left…). **2219 is not a failure**: a store connected with the button is being checked, for a few seconds; if it stays there, the check never finished and the store has to be reconnected. */
            error_code?: number | null;
            /**
             * @description The Google account email, the feed URL, or the store URL.
             * @example ana@empresa.com
             */
            external_identifier?: string;
            id_client: string;
            id_organization: string;
            /** Format: date-time */
            last_used_date?: string;
            /**
             * @description The Google account, the feed title, or the store's site name.
             * @example Drive de ana@empresa.com
             */
            name: string;
            provider: components["schemas"]["IntegrationsIntegrationProviderName"];
        };
        IntegrationsIntegrationCatalogPage: {
            items: components["schemas"]["IntegrationsIntegrationCatalogProduct"][];
            /** @description Absent on the last page. **Opaque**: send it back as `cursor` exactly as it came, and never build or parse one. A cursor the server did not issue is a `2208`. */
            next_cursor?: string;
        };
        /** @description A product of a connected store, already normalised: the same shape whatever the store is. */
        IntegrationsIntegrationCatalogProduct: {
            /** @description Can it be chosen? **false for what is out of stock**: show it, marked, but do not let it be picked. Advertising what cannot be bought is worse than not advertising, and a plan with one is rejected (`2112`). A product on backorder is available. */
            available: boolean;
            /** @description Plain text, already stripped of HTML, entities and page-builder shortcodes, cut at 400 characters without splitting a word. */
            description?: string;
            /**
             * @description The id it has in the store. **Always a string**, even where the store uses numbers. It is what goes into `source.products` of a `from_catalog` plan.
             * @example 68
             */
            external_id: string;
            /** @description The first image of the product. It is the store's own URL: it can be slow, or blocked when loaded from another domain. */
            image_url?: string;
            /** @example Taza de cerámica */
            name: string;
            /** @description The product's public page in the store. */
            permalink?: string;
            /**
             * @description Text ready to be copied **verbatim**, as the store displays it: with its tax suffix, its currency symbol and the range of a variable product ("36,30 € - 48,40 € IVA incluido"); for a product on sale, the sale price alone. Never a number to do arithmetic with. **Absent = no price**: the product has none, or it is taxable and the store's `config.tax_location_missing` is true.
             * @example 14,52 € IVA incluido
             */
            price?: string;
        };
        /** @description What `config` holds, per provider. `google_drive`: nothing. `rss`: the feed settings. `woocommerce`: how to reach the store, which the server detects when connecting. None of it is a secret. */
        IntegrationsIntegrationConfig: {
            /**
             * @description `woocommerce`. Where the store's REST API answers: `wp-json` (`/wp-json/wc/v3/…`) or `rest_route` (`/?rest_route=/wc/v3/…`), the fallback for stores with plain permalinks. A `rest_route` store cannot use the approval button (`2216`).
             * @enum {string}
             */
            api_base?: "wp-json" | "rest_route";
            /**
             * @description `woocommerce`. How the key travels: `basic` (the `Authorization` header) or `query` (in the URL, only for hostings that drop that header). Detected when connecting.
             * @enum {string}
             */
            auth_mode?: "basic" | "query";
            /** @description `rss`. */
            auto_publish?: boolean;
            /**
             * @description `woocommerce`. The store currency, when the key could read it (it needs a shop manager's key). Only used for a product that comes without `price_html`.
             * @example EUR
             */
            currency?: string;
            /** @description `rss`. */
            id_accounts?: string[];
            /** @description `rss`. */
            import_image?: boolean;
            /**
             * @description `woocommerce`. The last 7 characters of the consumer key, which is what WooCommerce shows in its key list (WooCommerce → Settings → Advanced → REST API). Disconnecting cannot revoke the key: this is how the user finds which one to delete there.
             * @example 3f9a2c1
             */
            key_ending?: string;
            /**
             * Format: date-time
             * @description `rss`.
             */
            last_checked?: string;
            /** @description `rss`. */
            publication_type?: string;
            /** @description `rss`. Entries already processed (last 200, FIFO). Owned by the job: filled at connection time with everything the feed already had, so the back catalogue is never published. */
            seen_guids?: string[];
            /** @description `woocommerce`. **true when the store's API gives prices WITHOUT tax, labelled as tax included.** It happens with the default customer location set to geolocate (or to no location), prices entered without tax and tax based on the customer's address: an API request has no customer, so WooCommerce has nowhere to charge tax, and `price_html` reads "20,00 € IVA incluido" where the shop charges 24,20 €. While it is true, the store's **taxable products come back without a price** rather than with a wrong one; products with no tax keep theirs. It is checked when connecting, so after fixing the setting (WooCommerce → Settings → General → Default customer location → Shop country/region) the store has to be reconnected. Always present on a store, also as `false`. */
            tax_location_missing?: boolean;
            /** @description `rss`. */
            template?: string;
            /** @description `rss`: the feed. `woocommerce`: the store, as it was resolved when connecting (after its own redirects, which from then on are never followed). **A store's `url` cannot be changed with `PUT`** (`2220`): it decides which server receives the stored key. Changing store is reconnecting. */
            url?: string;
        };
        /** @description One field of a provider's form. Build the form from these, not from a copy of your own: the server that validates the field is the one that announces it. */
        IntegrationsIntegrationFormField: {
            default?: unknown;
            name: string;
            options?: string[];
            required: boolean;
            /**
             * @description `accounts` is a picker of the organization's accounts. `secret` is a credential (WooCommerce's consumer secret): mask it, never prefill it when editing, and mark the input as a new password (`autocomplete="new-password"`), or the browser's password manager fills it with the user's own PlanVortex password and the store answers `2211`.
             * @enum {string}
             */
            type: "url" | "text" | "textarea" | "boolean" | "accounts" | "select" | "secret";
        };
        IntegrationsIntegrationProvider: {
            /**
             * @description File formats accepted at the door. **Empty when `file_import` is false** — that is what `rss` returns, and it does not mean "anything goes". heic/heif are accepted and converted to JPEG on ingestion, so what ends up stored is always jpeg.
             * @example [
             *       "mp4",
             *       "jpeg",
             *       "gif",
             *       "png",
             *       "jpg",
             *       "heic",
             *       "heif"
             *     ]
             */
            accepted_formats: string[];
            /** @description Has a product catalogue: `GET .../integrations/{id_integration}/products`, and a source for the `from_catalog` planner template (`source.id_integration_catalog`). WooCommerce. */
            catalog: boolean;
            /** @description The connection form. Empty when the provider connects through OAuth alone. */
            config_fields: components["schemas"]["IntegrationsIntegrationFormField"][];
            /** @description Can be connected by sending the user to `GET .../integrations/{provider}/connect_link`: Google Drive (its OAuth) and WooCommerce (the store's approval button, which creates the key without anyone copying it). A provider with a link can ALSO have `config_fields`: a WooCommerce store accepts API keys by hand too. */
            connect_link: boolean;
            /** @description What `connect_link` needs in its query before it can build the link: the store `url` on WooCommerce, because the link points at the store's own WordPress. Empty on Google Drive. */
            connect_link_fields: components["schemas"]["IntegrationsIntegrationFormField"][];
            /** @description Polled by the poll-feeds job, which turns new entries into publications. */
            content_feed: boolean;
            /** @description Contributes files to the library through POST /uploads/import. */
            file_import: boolean;
            provider: components["schemas"]["IntegrationsIntegrationProviderName"];
            /** @description true = there is an OAuth token behind the connection (Google Drive): connect with `connect_link` + `code`, one per organization and provider. false = no token to renew. **Having a link is not being OAuth**: read `connect_link` for that. */
            requires_oauth: boolean;
        };
        /** @enum {string} */
        IntegrationsIntegrationProviderName: "google_drive" | "rss" | "woocommerce";
        /** @description Provider-specific configuration. Empty for google_drive. */
        IntegrationsRssConfig: {
            auto_publish?: boolean;
            id_accounts?: string[];
            import_image?: boolean;
            /** Format: date-time */
            last_checked?: string;
            publication_type?: string;
            /** @description Entries already processed (last 200, FIFO). Owned by the job: filled at connection time with everything the feed already had, so the back catalogue is never published. */
            seen_guids?: string[];
            template?: string;
            url?: string;
        };
        IntegrationsRssConnectRequest: {
            /** @description false (the default) creates each entry as a draft for review. true schedules it a few minutes out, so there is a window to catch it before it goes out on the client's networks. Optional; defaults to `false`. */
            auto_publish?: boolean;
            /** @description Accounts of this organization the entries will be published to. At least one, otherwise 2206. */
            id_accounts: string[];
            /** @description Import the entry's featured image (enclosure, media:content or the first <img> of the content) into the library and attach it. Optional; defaults to `true`. */
            import_image?: boolean;
            /** @enum {string} */
            provider: "rss";
            /** @description Optional; defaults to `"profile"`. */
            publication_type?: string;
            /** @description Text template. Placeholders: {{title}}, {{link}}, {{summary}}. The result is truncated to the character limit of each network, taken from GET /social_limits. Optional; defaults to `"{{title}}\n\n{{link}}"`. */
            template?: string;
            /**
             * @description Public feed URL (RSS 2.0 or Atom). Private or authenticated feeds are not supported.
             * @example https://blog.cliente.com/feed
             */
            url: string;
        };
        IntegrationsWooCommerceConnectRequest: {
            /** @description Starts with `ck_`. Created in WooCommerce → Settings → Advanced → REST API with **Read** permission. */
            consumer_key: string;
            /** @description Starts with `cs_`. Stored encrypted and never returned by any endpoint. */
            consumer_secret: string;
            /** @enum {string} */
            provider: "woocommerce";
            /**
             * @description The store address. **https only**: a store that only answers on http is not connected, because the key would travel in the clear. Its redirects (http to https, bare domain to www) are resolved now, without credentials, and the final URL is what gets stored.
             * @example https://tienda.example.com
             */
            url: string;
        };
        /**
         * @description A message exchanged with a contact.
         *
         *     **Careful with the three reference fields.** `contact_id`, `from_contact_id` and `message_options.files` arrive **populated** — the whole object, not the identifier — in the messages list and in the webhook PlanVortex posts to your app, and as plain identifiers everywhere else. The types say `string | object` because both really happen.
         */
        Message: {
            _id: string;
            /** @description Set when **we** wrote to the contact. Exactly one of `contact_id` and `from_contact_id` is present, and which one tells you the direction of the message. */
            contact_id?: string | components["schemas"]["Contact"];
            /** Format: date-time */
            creation_date: string;
            /**
             * Format: date-time
             * @description When the contact **deleted** this message for everyone (WhatsApp allows it for two days). The message stays in the thread with no `text` and no files.
             */
            deleted_date?: string;
            /**
             * @description Only on messages **we** sent (`contact_id`): how far the message got, like the ticks in WhatsApp. `sent` means the network accepted it, `delivered` that it reached the contact's device, `read` that the contact saw it, and `failed` that the network rejected it (`message_errors` says why).
             *
             *     It only moves forward, and each network reports what it can. WhatsApp and Messenger report all three steps, Instagram reports `sent` and `read` (it does not report delivery), and Bluesky only `sent`. A read receipt also covers the earlier messages to that contact, the same as opening the chat.
             *
             *     Absent when PlanVortex does not know: messages from the contact, messages sent before 15 November 2026 and messages imported from the network's history.
             *
             *     No webhook event is sent for `delivered`: read the field on the message. A `read` arrives as `messaging_seen`.
             * @enum {string}
             */
            delivery_status?: "sent" | "delivered" | "read" | "failed";
            /**
             * Format: date-time
             * @description When the contact **edited** this message on the network (WhatsApp allows it for 15 minutes). `text` is already the edited text; the original is not kept.
             */
            edit_date?: string;
            /** @description Identifier of this message on the network. */
            element_external_id?: string;
            /** @description Set when the **contact** wrote to us. */
            from_contact_id?: string | components["schemas"]["Contact"];
            id_account: string;
            /** @description Identifier on the network of the publication, comment or message this one answers. */
            in_response_external_id?: string;
            /** @description Identifier of the PlanVortex message this one answers. */
            in_response_to?: string;
            /** @description Why the network refused this message, if it did. Same shape as an API error. Empty when nothing went wrong. */
            message_errors: components["schemas"]["Error"][];
            message_options: components["schemas"]["MessageOptions"];
            message_type: components["schemas"]["MessageType"];
            /**
             * @description The emoji reactions this message has on the network: WhatsApp, Instagram, Messenger and Bluesky. On WhatsApp, Instagram and Messenger each side has at most one reaction per message, and a new one replaces the old; on Bluesky one person can add several. Empty when there are none.
             *
             *     A reaction is not a new message and **no webhook event is sent** for it: the message itself changes, and the next read returns it with its `reactions`. A reaction to a message PlanVortex never received (sent before the account was connected) is not recorded. On Bluesky, which has no webhook, a new reaction is picked up within a few minutes, and a removed one the next time the conversation is read.
             */
            reactions?: {
                /**
                 * @description Who reacted: the `contact`, or the `account` itself (the business, from the network's own app or inbox).
                 * @enum {string}
                 */
                by: "contact" | "account";
                /**
                 * Format: date-time
                 * @description When the reaction was added.
                 */
                date: string;
                /**
                 * @description The emoji, as the network sends it.
                 * @example 👍
                 */
                emoji: string;
            }[];
            /** @description On a message from the contact, whether someone has read it in PlanVortex. On one of ours it is **not** a read receipt (messages sent from the WhatsApp Business app, or imported from the network, are stored as read): use `delivery_status`. */
            read: boolean;
            /** @description Absent on the messages that carry no text of their own, such as a `messaging_seen` acknowledgement. */
            text?: string;
        };
        /** @description Everything a message can carry besides its text. Which block is required depends on `message_type`. */
        MessageOptions: {
            /** @description The uploads attached to the message. To send a `file_message` from the file library, one upload id of this organization (a file from the computer is sent as multipart and is not here). **Populated** wherever the message itself is: the messages list and webhook deliveries carry whole uploads, everything else carries their identifiers. Handle both. A file sent from the library is also in `files_urls`: show it from here while it exists, and from the network once it has expired or been deleted. */
            files: (string | components["schemas"]["Upload"])[];
            /** @description The files that live on the network (see `SocialFileUrl`): those that arrived with the message and, for a message you sent, the one that went out, so it can be downloaded from the network like any other. PlanVortex does not store them. On WhatsApp every file is here, photos and videos included, and none has a `url`. Only the network writes this list: what a request sends here is ignored. */
            files_urls: components["schemas"]["SocialFileUrl"][];
            /** @description Meta cards, for `elements_message` and `button_message`. */
            metaElements?: {
                [key: string]: unknown;
            }[];
            /** @description Meta quick replies, for `quick_reply_message`. */
            metaQuickReplies?: {
                [key: string]: unknown;
            }[];
            /** @description Payload of a Meta postback. */
            payload?: string;
            /** @description Required for `template_message`, as the network's language code. */
            template_language?: string;
            /** @description Required for `template_message`. */
            template_name?: string;
            /** @description For a `template_message` whose body has variables: their values, in order. The first one fills `{{1}}`, the second `{{2}}`, and so on. Without them WhatsApp rejects a template that has variables, so a reminder with the customer's name and time needs this. Each value is a non-empty string with no line breaks, no tabs and no more than four consecutive spaces; anything else answers `1511` with `data.field` = `template_parameters` and `data.index` pointing at the bad value. Only positional body variables are supported: named variables (`{{name}}`) and variables in the header or in a button URL are not sent yet. */
            template_parameters?: string[];
            /** @description WhatsApp interactive list, for `interactive_message`. It needs at least one section. */
            whatsappInteractive?: {
                [key: string]: unknown;
            };
        };
        /** @description One contact's thread, as it looks in an inbox list. */
        MessagesConversation: {
            contact: components["schemas"]["Contact"];
            /**
             * Format: date-time
             * @description When the last message of the thread was written, which is what the list is sorted by.
             */
            date: string;
            /** @description Unread messages **from the contact**. Ours never count. */
            unread_messages: number;
        };
        /**
         * @example {
         *       "success": true,
         *       "network_read": true
         *     }
         */
        MessagesConversationRead: {
            /** @description Whether the contact now sees the conversation as read on the network. `false` when the network has no read receipts, refused the request (call again to retry), or the latest WhatsApp message is older than 30 days. */
            network_read: boolean;
            /** @constant */
            success: true;
        };
        /** @description Two different answers, not one with optional fields: **without** `group_by` you get `{total}`, **with** it you get `{stats, group}`. Never both. */
        MessagesConversationTotals: {
            /** @description Conversations in the range. A conversation is one contact on one day, so the same person writing on Monday and on Tuesday counts twice. */
            total: number;
        } | {
            /**
             * @description The grouping that was applied.
             * @enum {string}
             */
            group: "day" | "month" | "year";
            /** @description The series, sorted ascending. Empty when the range has no conversations. */
            stats: {
                /** @description The **number** Mongo's `$dayOfYear` / `$month` / `$year` gives, not a date: 240 for day, 8 for month, 2026 for year. Two years in the same `day` series collide on the same value — narrow the range instead. */
                groupValue: number;
                totalConversations: number;
            }[];
        };
        /**
         * @description What you send to write a message.
         *
         *     `comment_message` and `publication_message` need `in_response_external_id`, the identifier of the comment or the publication being answered ON THE NETWORK. The endpoint did not read it from the body until 2026-08-24, which left both types unreachable from the public API; it does now.
         */
        MessagesMessageInput: {
            /**
             * @description Required by `comment_message` and `publication_message`, and ignored by every other type (error `1510` when it is missing). It is the identifier the NETWORK gives: a comment's `external_id` or a publication's `external_identifier`, never a PlanVortex `_id`.
             *
             *     Only Facebook and Instagram do anything with it: `comment_message` sends a private reply to a public comment (Meta's `recipient.comment_id`) and `publication_message` attaches the post as a `MEDIA_SHARE`.
             */
            in_response_external_id?: string;
            message_options?: components["schemas"]["MessageOptions"];
            message_type: components["schemas"]["MessageType"];
            /**
             * @description Required for the text-based types. Validated against `characters` in `GET /social_limits`.
             *
             *     Optional in a `file_message`: on WhatsApp it is the file's caption (`caption_characters` in `GET /social_reply_attachments`), and on Messenger and Instagram it goes first as a message of its own.
             */
            text?: string;
        };
        /**
         * @description What kind of message this is. `simple_message` and `file_message` work everywhere; the rest are network-specific shapes.
         *
         *     `unsupported_message` only ever **arrives**: a message the network does not let the API show. On WhatsApp it is a type the API cannot read, with WhatsApp's reason in `message_errors`; if the number is also in the WhatsApp Business app, the message can be read there. On Instagram and Messenger it is something that is not a file, such as an audio shared from Instagram's own library, which arrives as an empty template. It carries no files and keeps the caption as `text` when there is one. Sending one is refused.
         * @enum {string}
         */
        MessageType: "simple_message" | "file_message" | "comment_message" | "publication_message" | "quick_reply_message" | "button_message" | "elements_message" | "postback_message" | "template_message" | "interactive_message" | "unsupported_message";
        /**
         * @description How many replies the client has sent from the inbox this calendar month, and how many its plan allows. A reply is an answer to a comment or a review, or a private message. Reading, hiding, deleting and marking as read do not count.
         *
         *     On the free plan the limit is 30 a month, comments and private messages together, and past it replying is error `515` until `resets_at`. On the paid plans `limit` is `null` because there is no cap, and `used` still counts.
         *
         *     It belongs to the client: all its organizations share it.
         */
        MonthlyReplies: {
            /** @description `null` on the paid plans, which have no cap. */
            limit: number | null;
            /**
             * Format: date-time
             * @description The first moment of next month in the server's time zone (Europe/Madrid), when `used` goes back to `0`.
             */
            resets_at: string;
            used: number;
        };
        /**
         * @description Metrics translated to a **common vocabulary** shared by every network, which is what makes two networks comparable and summable (each network names them differently: `page_post_engagements`, `total_interactions`, `views`…).
         *
         *     **A missing key means the network does not publish that metric** — it is never an implicit zero. A key present with value `0` means it was measured and came out zero. Never default a missing key to 0 when displaying it.
         *
         *     `engagement` is the network's own total when it provides one, and otherwise the sum of likes, comments, shares, saves and clicks. Video views are deliberately excluded from it: a view is not an interaction.
         */
        NormalizedMetrics: {
            clicks?: number;
            comments?: number;
            /** @description Total interactions */
            engagement?: number;
            /** @description Followers accumulated at that date, not the day's gain. */
            followers?: number;
            /** @description Followers gained that day. */
            followers_gained?: number;
            /** @description Times the content was shown (not unique) */
            impressions?: number;
            likes?: number;
            profile_views?: number;
            /** @description Unique users reached */
            reach?: number;
            saves?: number;
            shares?: number;
            video_views?: number;
        };
        /** @description The container of accounts, publications and files. Organizations can nest. */
        Organization: {
            /** @example 66d04a6a427f4c43b9d97f54 */
            _id: string;
            /** @description What is already handed out to the organizations sharing this plan, which is what is left to assign. **Only present with `getUse=true`.** */
            actual_asigned?: components["schemas"]["PlanData"];
            /** @description The slice of the client's plan assigned to this organization. **Absent when nothing was assigned**, and then the organization shares whatever its nearest parent with a plan has — or, failing that, the client's unassigned remainder. Ask `GET /organizations/{id_organization}/limits` for the effective numbers instead of reading this. */
            actual_plan?: components["schemas"]["PlanData"];
            /** @description What the plan this organization draws from is using, which is the figure the server checks before letting one more account or integration in: the owner of that plan (this organization if it has a plan of its own, otherwise its nearest parent with one, otherwise the client's shared pool) plus the folders without a plan below it. Organizations sharing a pool therefore show the same `actual_use`; what each one uses on its own is `own_use`. **Only present with `getUse=true`.** `twitter_credits` and `ai_credits` are what has been spent in the current calendar month; the rest is what exists right now. */
            actual_use?: components["schemas"]["PlanUseData"];
            ai_context?: components["schemas"]["AiContext"];
            /** @description What the organizations below this one already have as a plan of their own, counting through the ones that have none. It is the minimum for this organization's own plan: giving it less answers `1400`, `1404`, `1407` or `1408`, with the figure in `data.children_asigned`. **Only present with `getUse=true`.** */
            children_asigned?: components["schemas"]["PlanData"];
            /** Format: date-time */
            creation_date: string;
            /** @description What the **client** has uploaded today and how much it can upload. Every organization of the client shows the same figures. **Only present with `getUse=true`.** */
            daily_upload?: components["schemas"]["DailyUpload"];
            /** @description The client this organization belongs to. */
            id_client: string;
            name: string;
            /** @description What THIS organization uses on its own, without the folders it shares a plan with. **Only present with `getUse=true`.** `actual_use` is the consumption of the whole pool this organization draws from (the same figure the server checks before letting one more account in), so every organization without a plan of its own shows the same `actual_use`; `own_use` is what hangs from this one. Adding up the `own_use` of the organizations that share a pool gives that pool's `actual_use`. On an organization with a plan of its own and no folders below it, both are the same. */
            own_use?: components["schemas"]["PlanUseData"];
            /** @description The organization this one hangs from. Absent on a root organization. */
            parent_organization?: string;
            /** @description The replies the **client** has sent from the inbox this month, and its monthly limit. Every organization of the client shows the same figures. **Only present with `getUse=true`.** */
            replies?: components["schemas"]["MonthlyReplies"];
            /** @description The organization's own application credentials, by network. A network that is absent is not configured, and then it does not even appear as connectable. */
            social_credentials?: {
                discord?: components["schemas"]["SocialCredentials"];
            };
            stats_settings?: components["schemas"]["StatsSettings"];
        };
        /** @description What this organization may actually use. An organization with no plan of its own inherits the nearest parent's, and failing that the share of the client's plan that is not assigned to anyone. */
        OrganizationsLimit: components["schemas"]["PlanData"];
        /** @description Body accepted when creating an organization. Only these properties are read. */
        OrganizationsOrganizationCreate: {
            /** @description Resources assigned to this organization, taken from what the client has contracted. */
            actual_plan?: components["schemas"]["PlanData"];
            /** @description Organization name. */
            name: string;
        };
        OrganizationsOrganizationList: {
            organizations: components["schemas"]["Organization"][];
            total: number;
        };
        OrganizationsOrganizationOne: {
            organization: components["schemas"]["Organization"];
        };
        /** @description Body accepted when updating an organization. NOTE: `name` and `parent_organization` are NOT updatable through this endpoint - the server keeps their current value and silently ignores them. */
        OrganizationsOrganizationUpdate: {
            /** @description New resource assignment. Validated against what is left of the client's contracted plan; lowering it below what the organization already uses is rejected. */
            actual_plan?: components["schemas"]["PlanData"];
            /** @description Statistics collection settings. */
            stats_settings?: components["schemas"]["StatsSettings"];
        };
        /** @description An organization role as the API returns it. Note it exposes `total_users` and never the list of user identifiers. */
        OrganizationsRolesOrganizationRole: {
            /** @description Role identifier. */
            _id?: string;
            /**
             * Format: date-time
             * @description When the role was created.
             */
            creation_date?: string;
            /** @description Whether this is a default role. Default roles cannot be updated or deleted, and their last user cannot be removed. */
            default?: boolean;
            /** @description Organization the role belongs to. */
            id_organization?: string;
            /** @description Role name. */
            name?: string;
            /** @description Organization permissions granted by this role. */
            permissions?: ("organization:create" | "organization:update" | "organization:read" | "organization:delete" | "organization_roles:create" | "organization_roles:update" | "organization_roles:read" | "organization_roles:delete" | "organization_users_roles:read" | "organization_users_roles:create" | "organization_users_roles:delete" | "accounts:create" | "accounts:update" | "accounts:read" | "accounts:delete" | "products:create" | "products:update" | "products:read" | "products:delete" | "files:create" | "files:update" | "files:read" | "files:delete" | "publications:create" | "publications:update" | "publications:read" | "publications:delete" | "account_stats:read" | "publication_stats:read" | "messages:create" | "messages:read" | "messages:delete" | "contacts:create" | "contacts:read" | "contacts:update" | "contacts:delete" | "ai_plans:create" | "ai_plans:read" | "ai_plans:update" | "ai_plans:delete")[];
            /** @description Number of users in the role. */
            total_users?: number;
        };
        /** @description Name and permission list of an organization role. Both properties overwrite the stored value. */
        OrganizationsRolesOrganizationRoleInput: {
            /** @description Role name. Must be unique inside the organization. */
            name: string;
            /** @description Complete list of organization permissions granted by this role. */
            permissions: ("organization:create" | "organization:update" | "organization:read" | "organization:delete" | "organization_roles:create" | "organization_roles:update" | "organization_roles:read" | "organization_roles:delete" | "organization_users_roles:read" | "organization_users_roles:create" | "organization_users_roles:delete" | "accounts:create" | "accounts:update" | "accounts:read" | "accounts:delete" | "products:create" | "products:update" | "products:read" | "products:delete" | "files:create" | "files:update" | "files:read" | "files:delete" | "publications:create" | "publications:update" | "publications:read" | "publications:delete" | "account_stats:read" | "publication_stats:read" | "messages:create" | "messages:read" | "messages:delete" | "contacts:create" | "contacts:read" | "contacts:update" | "contacts:delete" | "ai_plans:create" | "ai_plans:read" | "ai_plans:update" | "ai_plans:delete")[];
        };
        OrganizationsRolesOrganizationRoleList: {
            roles?: components["schemas"]["OrganizationsRolesOrganizationRole"][];
            /** @description Total number of roles in the organization, ignoring pagination. */
            total?: number;
        };
        OrganizationsRolesOrganizationRoleOne: {
            rol?: components["schemas"]["OrganizationsRolesOrganizationRole"];
        };
        OrganizationsRolesPermissionList: {
            permissions?: ("organization:create" | "organization:update" | "organization:read" | "organization:delete" | "organization_roles:create" | "organization_roles:update" | "organization_roles:read" | "organization_roles:delete" | "organization_users_roles:read" | "organization_users_roles:create" | "organization_users_roles:delete" | "accounts:create" | "accounts:update" | "accounts:read" | "accounts:delete" | "products:create" | "products:update" | "products:read" | "products:delete" | "files:create" | "files:update" | "files:read" | "files:delete" | "publications:create" | "publications:update" | "publications:read" | "publications:delete" | "account_stats:read" | "publication_stats:read" | "messages:create" | "messages:read" | "messages:delete" | "contacts:create" | "contacts:read" | "contacts:update" | "contacts:delete" | "ai_plans:create" | "ai_plans:read" | "ai_plans:update" | "ai_plans:delete")[];
        };
        OrganizationsRolesUserInOrganization: {
            /** Format: email */
            email?: string;
            /** @description `false` while an invitation is still pending acceptance. */
            enabled?: boolean;
            firstname?: string;
            /** @description User identifier. */
            id?: string;
            lastname?: string;
            /** @description Roles this user holds in the organization. */
            roles?: {
                _id?: string;
                name?: string;
            }[];
            username?: string;
        };
        OrganizationsRolesUserInOrganizationList: {
            /** @description Total number of users, ignoring pagination. May be higher than the length of `users` if some user no longer exists in the identity provider. */
            total?: number;
            users?: components["schemas"]["OrganizationsRolesUserInOrganization"][];
        };
        /**
         * @description Credentials of the organization's own Discord application. **Write-only**: nothing sent here ever comes back.
         *
         *     All three are required the first time. Afterwards, what you leave out is kept — so the `client_id` can be fixed without resending the secrets.
         */
        OrganizationsSocialCredentialsInput: {
            /** @description The bot's token. Stored encrypted, and validated against Discord before anything is saved. */
            bot_token?: string;
            /** @description The Discord application's id (its *Application ID*, which is also its client id). */
            client_id?: string;
            /** @description The application's OAuth2 secret. Stored encrypted. */
            client_secret?: string;
        };
        OrganizationsUser: {
            email?: string;
            firstname?: string;
            id?: string;
            lastname?: string;
            username?: string;
        };
        OrganizationsUserList: {
            total?: number;
            users?: components["schemas"]["OrganizationsUser"][];
        };
        /**
         * @description The resources a plan grants. On a client it is what was contracted; on an organization, the slice of it that was assigned. The sum across all the organizations of a client can never exceed what the client has contracted.
         *
         *     Users are NOT here: every plan has unlimited users, so they are neither charged nor split between organizations. They are still counted, in `PlanUseData.users`. Storage is not here either: no plan limits how much space the files take up. What they take up is in `PlanUseData.space`, and a `space` sent when a plan is assigned is ignored. There are no `artificial_inteligence`, `whatsapp` or `stats` flags either: statistics and WhatsApp are on every plan, and what gates AI is `ai_credits` — a plan with credits has AI, and Free has zero.
         */
        PlanData: {
            /** @description Social accounts that may be connected. */
            accounts: number;
            /** @description Monthly AI credits (1 credit = $0.001 of provider cost): 15 per plan orchestration pass, 2 per generated text, 70 per generated image. Resets monthly and does not roll over. A client using its own provider key (BYOK) does not consume them in that scope. */
            ai_credits?: number;
            /** @description Apps this plan allows: 1 on Free, 2 on Basic, 5 on Pro, 10 on Custom. Each one is a `client_id` with a secret, so each one is a key to the whole public API — which every plan has, Free included. Unlike accounts this is NOT split between organizations: an app belongs to the client. On a use payload it is how many exist right now. */
            apps?: number;
            /** @description Connections to a third-party tool material is pulled from (Google Drive, an RSS feed). Not the same thing as an app: an app is API access, and it has its own allowance in `apps`. */
            integrations: number;
            /** @description Monthly X (Twitter) credits. X bills per use: 15 per post, 200 if the text contains a link, 10 per reply, 10 per deletion, and 5 per post read (stats, timeline items and replies). The pool resets on the 1st of each calendar month and does not roll over. */
            twitter_credits?: number;
        };
        /** @description What is being consumed right now. Same shape as PlanData plus `space`, `publications` and `users`, which are counted but neither charged nor split between organizations. */
        PlanUseData: {
            /** @description Publications created in the current calendar month. A METRIC, not a quota: publications are unlimited on every plan, so there is no limit to compare it against. What throttles publishing is rate, not plan — see the per-hour and per-network daily caps. */
            publications?: number;
            /** @description What the stored files take up, in BYTES. A METRIC, not a quota: no plan has a storage limit, so there is nothing to compare it against. What does apply to files is the daily upload limit (`DailyUpload`) and that the ones nobody uses expire. */
            space: number;
            /** @description Users with access right now. A METRIC, not a quota: users are unlimited on every plan, so there is no limit to compare it against. */
            users?: number;
        } & components["schemas"]["PlanData"];
        /** @description A product as the network returns it. `id` is always present here. */
        ProductsProduct: components["schemas"]["ProductsProductInput"];
        /** @description A Meta commerce catalogue, as the network returns it. */
        ProductsProductCatalog: {
            default_image_url?: string;
            feed_count?: number;
            id?: string;
            is_catalog_segment?: boolean;
            is_local_catalog?: boolean;
            name?: string;
            product_count?: number;
        } & {
            [key: string]: unknown;
        };
        ProductsProductCatalogInput: {
            name: string;
        };
        /** @description A product in Meta's Commerce vocabulary. Only the fields PlanVortex depends on are listed; anything else Meta accepts travels through untouched. */
        ProductsProductInput: {
            additional_image_urls?: string[];
            /** @enum {string} */
            availability?: "in stock" | "out of stock" | "preorder" | "available for order" | "discontinued" | "pending" | "mark_as_sold";
            brand?: string;
            category?: string;
            color?: string;
            /** @enum {string} */
            condition?: "new" | "refurbished" | "used" | "used_like_new" | "used_good" | "used_fair" | "cpo" | "open_box_new";
            /** @description ISO 4217 code, for example `EUR`. */
            currency: string;
            description?: string;
            /** @description Send it to update an existing product. Leave it out to create one. */
            id?: string;
            image_url: string;
            name: string;
            /** @description In **cents** of `currency`. 1250 is 12,50. */
            price: number;
            /** @description **Your** identifier for the product. It is what ties the Meta catalogue to your system. */
            retailer_id: string;
            /** @description The product's page on your site. */
            url?: string;
        } & {
            [key: string]: unknown;
        };
        Publication: {
            _id: string;
            ai_generated?: components["schemas"]["PublicationAiGenerated"];
            /**
             * @description Whether the publication is **commercial content** (`your_brand`, `branded_content`), on the networks that answer `commercial_content: true` in `GET /social_capabilities` (today `tiktok`). Absent means it is not.
             *
             *     **On every other network the field is deleted on save**, like `reply_control`.
             */
            commercial_content?: components["schemas"]["PublicationCommercialContent"];
            /** Format: date-time */
            creation_date: string;
            /** @description Where inside the account this publication goes. Only present on the networks that answer `destinations: true` in `GET /social_capabilities`. */
            destination?: components["schemas"]["PublicationDestination"];
            /**
             * @description What this publication's engagement rate is divided by.
             * @enum {string}
             */
            engagement_base?: "reach" | "impressions" | "followers";
            /**
             * @description The files this publication has lost because the automatic cleanup deleted them while it was a `draft` or `withErrors`. They are no longer in `files`.
             *
             *     **While there are any, the publication does not go out**: scheduling, publishing or retrying it leaves it in `withErrors` with `publication_errors[].code = 2509`. The list is emptied by changing `files`, `text` or `title`, or by updating the publication with `expired_files: null`, which means "publish it without them".
             */
            expired_files?: {
                /** @description The identifier the file had. It no longer exists. */
                _id: string;
                /**
                 * Format: date-time
                 * @description When it was deleted.
                 */
                expired_at: string;
                /** @enum {string} */
                file_type: "video" | "image";
                name: string;
            }[];
            /** @description The network's own identifier, once published. On `telegram` an album is one publication that is **several messages**, and this holds the first one; the rest travel in `extra_data.telegram_message_ids`. */
            external_identifier?: string;
            /**
             * @description What one network needs to remember about **this** publication and that has no common field. Absent on a publication whose network needs nothing, which is almost all of them.
             *
             *     Today only `telegram` writes here, and only `telegram_message_ids`: the ids of every message an album turned into, because deleting the album means deleting all of them.
             */
            extra_data?: {
                [key: string]: unknown;
            };
            /** @description The attached files, **already resolved**: every read and write path returns full uploads, not identifiers. Identifiers are what you SEND (see `PublicationInput.files`). */
            files: components["schemas"]["Upload"][];
            group?: components["schemas"]["PublicationGroupRef"];
            /**
             * @description The account the publication goes out through.
             *
             *     **It is not always the same shape.** The single-publication operations (create, read, retry) return the account already resolved; the listing and the update return its identifier as a string. Check before using it.
             */
            id_account: string | components["schemas"]["Account"];
            /** @description The integration this publication came from — an RSS feed, for instance. Set when it is created and never changed afterwards. */
            id_integration?: string;
            id_organization: string;
            /**
             * @description **What the audience can do with the publication** (comment, Duet, Stitch), on the networks that answer `interactions: true` in `GET /social_capabilities` (today `tiktok`). `true` allows it; a missing key is the network's default (allowed).
             *
             *     **On every other network the field is deleted on save**, like `reply_control`.
             */
            interactions?: components["schemas"]["PublicationInteractions"];
            /**
             * @description **The destination link**: where the publication takes whoever clicks it. Not to be confused with `url`, which is the link to the publication *on the network* and only exists once it is published.
             *
             *     Only the networks that answer `link: true` in `GET /social_capabilities` carry it — today `pinterest` alone, where a pin has a `link` field of its own and sending traffic somewhere is the whole point of publishing there. Putting the URL inside `text` instead leaves it visible and unclickable.
             *
             *     **On every other network the field is deleted on save**, like `destination`.
             */
            link?: string;
            /**
             * @description Whether the video is **made for kids** (COPPA), on the networks that answer `made_for_kids: true` in `GET /social_capabilities` (today `youtube`). Absent means `false`.
             *
             *     **On every other network the field is deleted on save**, like `reply_control`.
             */
            made_for_kids?: boolean;
            /** @description Last known measurement, in the common vocabulary. Absent until it is measured. */
            metrics?: components["schemas"]["NormalizedMetrics"];
            /** @description Internal name. Never shown on the social network. */
            name?: string;
            /** Format: date-time */
            next_stats_update?: string;
            origin?: components["schemas"]["PublicationOrigin"];
            pending_publish?: components["schemas"]["PublicationPending"];
            /**
             * @description Why the publication failed, one entry per problem. **It is an array**, and it is empty on a publication that has not failed.
             *
             *     For a scheduled X (Twitter) publication that runs out of credits at publish time, `code` is 940 and `data` is `{ used, limit }`; the publication stays in state `withErrors`. Your app's webhook receives `publication_failed` when that happens.
             *
             *     On Instagram, two codes tell you whether a retry makes sense. **998**: Meta rejected the media while processing it (a codec, a duration, a URL it could not download). `data` carries `container_id`, `status_code` and, when Meta gives one, its reason in `status`. Retrying the same file fails the same way: change it first. **999**: Meta had not finished processing the media 10 minutes after it was sent. `data` carries `container_ids` and `minutes`. The file is not the problem, and a retry usually works.
             *
             *     **2509**: a file of the publication is no longer in the library. `data.expired_files` lists the ones the cleanup deleted (same shape as `expired_files`) and `data.missing_files` the identifiers in `files` that do not exist. Retrying as it is fails the same way: update the publication first.
             */
            publication_errors: {
                code: number;
                data?: {
                    [key: string]: unknown;
                };
                message: string;
            }[];
            /** @enum {string} */
            publication_type: "profile" | "page" | "group" | "reels" | "stories" | "message";
            /**
             * @description What still has to be done **by hand on the network** for a publication that DID go out. Same shape as `publication_errors`, and an empty array when there is nothing to do.
             *
             *     It is a separate field because these are not failures: the publication stays in state `sended` and must **not** be retried, because retrying would publish it twice. Like `publication_errors`, it belongs to the last attempt.
             *
             *     Two codes today. **2401** (YouTube, Facebook, LinkedIn): the network did not accept the cover chosen for the video and used its own. `data` carries `social_network`, `error` with the network's reason and, on YouTube, `studio_url`. **2400** (YouTube): YouTube accepted the upload but did not make the video public, so YouTube Studio shows it as a draft or private until someone sets its audience and visibility there. The upload does not fail when this happens; PlanVortex reads the video back right after uploading it to find out. `data` carries `requested_privacy_status`, `privacy_status` (what YouTube actually left), `upload_status`, `made_for_kids` and `studio_url`, the YouTube Studio page where it is finished.
             */
            publication_warnings?: {
                code: number;
                data?: {
                    [key: string]: unknown;
                };
                message: string;
            }[];
            /** Format: date-time */
            publish_date?: string;
            /**
             * @description **Who can reply** to the publication, on the networks that answer `reply_control: true` in `GET /social_capabilities` (today `threads`). Absent means the network's default, which is anyone. It is set when the publication goes out and cannot be changed afterwards.
             *
             *     **On every other network the field is deleted on save**, like `link`.
             * @enum {string}
             */
            reply_control?: "everyone" | "accounts_you_follow" | "mentioned_only" | "followers_only";
            /** @description Manual retries already spent on a failed publication, against the `max_retries` published by `GET /publication_limits`. Only `POST .../retry` increases it; updating the publication resets it to 0. */
            retries: number;
            /** @description Always the network of the account in `id_account`. */
            social_network: components["schemas"]["SocialNetwork"];
            /**
             * @description `draft` is never sent; `ready` is scheduled; `publishing` is in the network's hands right now; `sended` went out; `withErrors` failed and carries the reason in `publication_errors`.
             *
             *     `publishing` usually lasts a few seconds, but it can last **up to 10 minutes** when the network is still processing a video (today, Instagram). Then `pending_publish` is present: wait and read the publication again, do not retry it.
             * @enum {string}
             */
            state: "ready" | "withErrors" | "sended" | "draft" | "publishing";
            statistics?: components["schemas"]["PublicationStats"];
            /** Format: date-time */
            stats_updated_date?: string;
            text?: string;
            /** @description Only the networks that have a title field use it. */
            title?: string;
            /** @description Link to the publication on the network, when there is one. A **private** Telegram channel has no public URL, so it comes back empty even though the post went out. */
            url?: string;
            /**
             * @description **Who can see the publication** when it goes out, on the networks that answer `visibility: true` in `GET /social_capabilities` (today `youtube` and `tiktok`). Absent means `public`. It is set when the publication goes out.
             *
             *     `unlisted` exists only on YouTube; `friends` and `followers` only on TikTok.
             *
             *     **On every other network the field is deleted on save**, like `reply_control`.
             * @enum {string}
             */
            visibility?: "public" | "unlisted" | "friends" | "followers" | "private";
        };
        /**
         * @description Which part of a publication was generated by AI. **Absent means nothing was.**
         *
         *     Use it to show your own AI label: under article 50(4) of the EU AI Act, telling the audience is the job of whoever publishes.
         */
        PublicationAiGenerated: {
            /** @description At least one of the files carries `ai_generated`. Recomputed every time the publication is saved, so replacing an AI image with a photo of your own turns it off. */
            image: boolean;
            /** @description The text was written by an AI: the PlanVortex planner, or yours if you said so with `written_with_assistant`. Rewriting the text does not turn it off: it says where the text came from, not who reviewed it. */
            text: boolean;
            /**
             * @description Who says the text is from an AI. Only with `text: true`.
             *
             *     - `planvortex`: the AI planner wrote it. It cannot be removed.
             *     - `user`: whoever created or edited the publication declared it with `written_with_assistant`, and can take it back.
             *
             *     It can be missing on old drafts of the planner: read those as `planvortex`.
             * @enum {string}
             */
            text_source?: "planvortex" | "user";
        };
        /** @description Whether a publication is commercial content. Both `false` is the same as omitting it. */
        PublicationCommercialContent: {
            /** @description It is a paid partnership promoting a third party. TikTok labels it "Paid partnership", and it cannot be private. */
            branded_content?: boolean;
            /** @description It promotes the creator or their own business. TikTok labels it "Promotional content". */
            your_brand?: boolean;
        };
        /**
         * @description **Where inside the account** a publication goes, on the networks where choosing the account is not yet choosing the destination. Today that is `pinterest` alone, where it is the board the pin is saved to.
         *
         *     Ask `destinations` in `GET /social_capabilities` instead of keeping a list of your own, and read the account's boards with `GET /organizations/{id_organization}/accounts/{id_account}/destinations`.
         *
         *     **On Pinterest it is required.** A publication created without it is created in state `withErrors` with `publication_errors[].code = 987` and the background job will not attempt it — the same treatment as a YouTube video with no title, and for the same reason: a scheduled publication that dies at 3 a.m. over a board that was missing from the start is a failure that could have been told to the person while they were still there.
         *
         *     **On every other network the field is deleted, not rejected.** A `destination` on a Facebook publication would be a field that does nothing, and giving it back in the response would be worse than dropping it.
         *
         *     `name` and `section_name` are labels for display ("Recipes > Desserts"). The server never checks them and nothing is decided by them: what publishes is `id`.
         */
        PublicationDestination: {
            /** @description The board id. **Always a string**, never a number: Pinterest's ids are long integers, so a client that sends one as a JSON number has already lost digits to rounding before the request arrives. That is refused — `publication_errors[].code = 987` with `data.reason = "invalid_id"` — rather than published to some other board. Sending the board's *name* instead of its id fails the same way, which is the likeliest first mistake of an integration. */
            id?: string;
            /** @description The board's label, for display. Decides nothing. */
            name?: string;
            /** @description Pinterest only: the section of the board, optional. Absent or empty means the board itself. Same rule as `id` — anything that is not a string of digits is `data.reason = "invalid_section_id"`. A board's sections arrive in the detail of one destination, not in the list of them. */
            section_id?: string;
            /** @description The section's label, for display. Decides nothing. */
            section_name?: string;
        };
        /** @description The group a publication belongs to. **Absent when it is in none.** */
        PublicationGroupRef: {
            /** @description What the `group` filter of the publication listing takes, and what you can send back to put another publication in the same group. */
            _id: string;
            name: string;
        };
        /** @description What the audience can do with a publication. `true` allows it; a missing key is the network's default. */
        PublicationInteractions: {
            /** @description The audience can comment. */
            comments?: boolean;
            /** @description The audience can make a Duet with the video. Ignored on a photo post. */
            duet?: boolean;
            /** @description The audience can make a Stitch with the video. Ignored on a photo post. */
            stitch?: boolean;
        };
        /**
         * @description **Where the publication was created**: the panel, an assistant, the API, the AI planner or an RSS feed. PlanVortex sets it when the publication is created and no edit changes it, so a draft made from Claude and corrected in the panel still says Claude.
         *
         *     It does not say who wrote the text: a person may have dictated it to the assistant. For that, see `ai_generated` and `written_with_assistant`.
         *
         *     Absent on publications created before PlanVortex started recording it.
         */
        PublicationOrigin: {
            /** @description The assistant or the tool, when it is known: `claude`, `claude_code` or `chatgpt` with `mcp_hosted`, and the name your client sends in its `User-Agent` with `api` (`planvortex-node`, `curl`). New values can appear. */
            agent?: string;
            /** @description The app whose credentials created it. Absent when a person or PlanVortex did. */
            id_app?: string;
            /**
             * @description - `panel`: the PlanVortex panel.
             *     - `mcp_hosted`: an assistant connected to PlanVortex, such as Claude or ChatGPT. `agent` says which.
             *     - `mcp_local`: the `planvortex-mcp` server running with the credentials of an app.
             *     - `api`: any other call with the credentials of an app.
             *     - `ai_plan`: the AI planner.
             *     - `feed`: an RSS integration.
             *     - `connect` and `other`: a connection session, or any other signed-in client.
             * @enum {string}
             */
            surface: "panel" | "api" | "mcp_local" | "mcp_hosted" | "connect" | "other" | "ai_plan" | "feed";
        };
        /**
         * @description Present only while the network is still **processing** what was sent, and PlanVortex is waiting to publish it. Today that happens on Instagram alone, when Meta takes longer than the ~30 seconds the request waits to process the media. In practice, that means videos.
         *
         *     The publication stays in state `publishing`, and the background job asks Instagram again about once a minute until it goes out (`sended`) or fails (`withErrors`). It gives up 10 minutes after the media was sent to Instagram, and then the publication ends in `withErrors` with code 999. The object disappears as soon as the publication is resolved.
         *
         *     **Wait for it. Do not retry it and do not create it again**: it has not failed, and a second publication would put the same video out twice. Your app's webhook receives `publication_published` or `publication_failed` when it is resolved; without a webhook, read the publication again after `next_check`. While this object is present the publication **cannot be updated** (error 921), for the same reason.
         */
        PublicationPending: {
            /** @description PlanVortex's own bookkeeping to resume the publication (on Instagram, the ids of Meta's containers). Its content may change without notice. */
            data?: {
                [key: string]: unknown;
            };
            /**
             * Format: date-time
             * @description When PlanVortex stops waiting. If the network has not finished by then, the publication ends in `withErrors` (999 on Instagram).
             */
            deadline?: string;
            /**
             * Format: date-time
             * @description When PlanVortex will ask the network again. A good moment to read the publication again: asking before it changes nothing.
             */
            next_check?: string;
            /** @description PlanVortex's own bookkeeping: the temporary cropped files the network may still be downloading. Do not rely on it. */
            temp_keys?: string[];
        };
        /** @description A place inside the account a publication can be sent to: on Pinterest, a board. */
        PublicationsDestination: {
            /** @description The destination's own description, when the network has one. */
            description?: string;
            /** @description What goes in `destination.id` when creating a publication. **Always a string**, even though Pinterest's are long integers — parse it as text or you will lose digits. */
            id: string;
            /** @description A cover image for the picker, when the network has one. */
            image?: string;
            /** @description The name to show in a picker. */
            name: string;
            /** @description Pinterest: `PUBLIC`, `PROTECTED` or `SECRET`. Worth showing: a pin on a secret board is seen by nobody else, and afterwards there is nothing in the statistics that explains why it has no impressions. */
            privacy?: string;
            /** @description Pinterest: the board's sections, which is what goes in `destination.section_id`. **Only in the detail of one destination** — listing them for every board would cost one call to the network per board. */
            sections?: {
                id: string;
                name: string;
            }[];
        };
        PublicationsPublicationGroup: {
            _id: string;
            /** Format: date-time */
            creation_date: string;
            name: string;
            /** @description How many publications it has, in any state. Deleted ones do not count. */
            total_publications: number;
        };
        /** @description One of the two. If both come, `_id` decides and `name` is not read, so you can send back the `group` of a publication you have just read. */
        PublicationsPublicationGroupInput: {
            /** @description A group of this organization. */
            _id?: string;
            /** @description Capital letters and extra spaces do not count: `January launch` and `JANUARY  LAUNCH` are the same group, and it keeps the name it was created with. Several requests at once with the same name end in one group. */
            name?: string;
        };
        PublicationsPublicationGroupList: {
            groups: components["schemas"]["PublicationsPublicationGroup"][];
            total: number;
        };
        PublicationsPublicationGroupOne: {
            group: components["schemas"]["PublicationsPublicationGroup"];
        };
        /**
         * @description What one group, or one AI plan, achieved with what it published. It adds up the last known metrics of its publications, the same ones `GET /organizations/{id}/publications/stats` returns.
         *
         *     Only the publications that went out and were measured count in the figures (`publications.measured`). If no publication of the group reports a metric, such as `reach`, that key is missing from `metrics`: a missing metric is not a zero.
         */
        PublicationsPublicationGroupResult: {
            /** @description Identifier of the group, or of the AI plan. */
            _id: string;
            /** @description Interactions per measured publication. Groups are ordered by this figure and not by the total, which a group wins by being bigger. Absent when nothing is measured yet. */
            engagement_per_publication?: number;
            /** @description `engagement_per_publication` divided by `expected_engagement_per_publication`: `1` is like your average, `2` twice as much and `0.5` half. The first group of the list can be below 1. Absent with nothing measured or no average to compare with. */
            engagement_vs_average?: number;
            /**
             * @description What the usual posts of the organization would get with the same mix of networks: the average interactions per measured post on each network, weighted by how many measured posts the group has there. Two measured posts on Instagram (average 5) and two on LinkedIn (average 1) expect (2·5 + 2·1) / 4 = 3.
             *
             *     The average covers every measured post of the organization in the range, those of the group included.
             */
            expected_engagement_per_publication?: number;
            /** Format: date-time */
            last_publish_date?: string;
            /** @description Its numbers are still moving, because something is still scheduled or its last post is less than 7 days old. */
            maturing: boolean;
            metrics: components["schemas"]["NormalizedMetrics"];
            /** @description The name of the group. An AI plan has no name, so here goes its `prompt`. */
            name: string;
            publications: {
                /** @description Failed to publish. */
                failed: number;
                /** @description Published and with metrics collected. The averages use only these. */
                measured: number;
                /** @description Went out to the network. */
                published: number;
                /** @description Scheduled, or being published right now. In a group they count whatever the range is, because their date is still to come. */
                scheduled: number;
            };
            /** @description Whether it competes for the first places: it needs at least 3 measured publications, or all of them if it published fewer. With a single measurement, one lucky post would put its group first. */
            ranked: boolean;
            /** @description Networks of the publications counted here. */
            social_networks: components["schemas"]["SocialNetwork"][];
            /**
             * @description What the AI plan was generated from. Only on AI plans.
             * @enum {string}
             */
            template?: "standard" | "from_images" | "from_text" | "from_catalog" | "campaign";
            /**
             * @description `group` is a publication group and `ai_plan` a plan of the AI planner.
             * @enum {string}
             */
            type: "group" | "ai_plan";
            /**
             * Format: date-time
             * @description The week the AI plan publishes in. Only on AI plans.
             */
            week_start?: string;
        };
        PublicationsPublicationGroupResults: {
            /** @description The page of groups and AI plans, in `sort` order. */
            groups: components["schemas"]["PublicationsPublicationGroupResult"][];
            /** @description The days that were measured. With `group` and no dates, from the first post to the last. */
            range: {
                /** Format: date-time */
                from_date: string;
                /** Format: date-time */
                to_date: string;
            };
            /** @description The order that was applied. */
            sort: string;
            /** @description Groups and AI plans with results, across every page. */
            total: number;
        };
        /** @description Body accepted when creating or updating a publication. Only these properties are read; anything else in the payload is ignored. */
        PublicationsPublicationInput: {
            /**
             * @description Whether the publication is **commercial content**. Only on the networks that answer `commercial_content: true` in `GET /social_capabilities` (today `tiktok`), and **deleted** on every other one. Absent, or both `false`, means it is not.
             *
             *     TikTok's guidelines ask for a disclosure switch that is **off by default** and, when it is on, for at least one of the two boxes before the post can go out. Send the object only when the user switched it on.
             *
             *     A paid partnership (`branded_content: true`) **cannot be private**: with `visibility` `private` or `followers` the publication is created in state `withErrors` with `publication_errors[].code = 2504`. Any other key, or a value that is not a JSON boolean, is code 2503.
             *
             *     On an update: omit it to keep what was there, send `null` or `""` to remove it.
             */
            commercial_content?: components["schemas"]["PublicationCommercialContent"];
            /**
             * @description Where inside the account the publication goes. **Required on the networks that answer `destinations: true` in `GET /social_capabilities`** — today `pinterest`, where it is the board — and **deleted** on every other one.
             *
             *     Read the account's destinations with `GET /organizations/{id_organization}/accounts/{id_account}/destinations` and send back the `id` you got from there. Missing or malformed, the publication is still created, in state `withErrors` with `publication_errors[].code = 987` and a `data.reason` of `missing`, `invalid_id` or `invalid_section_id`. It is **not** checked against the network at creation: that would cost a call to Pinterest on every publication and make creating one depend on Pinterest answering.
             *
             *     On an update, omitting it keeps the destination that was there.
             */
            destination?: components["schemas"]["PublicationDestination"];
            /** @description Only `null` does something, and only when updating: it accepts that the files in the publication's `expired_files` are gone, so that it can go out without them. Any other value is ignored, so sending a whole publication back does not accept it by accident. Not needed when the same call changes `files`, `text` or `title`. */
            expired_files?: null;
            /**
             * @description Identifiers of uploads previously created through the uploads endpoints, attached to this publication. They have to be uploads of this organization: one of another organization answers error `806`. An identifier that does not exist any more leaves it in state `withErrors` with `publication_errors[].code = 2509`, unless it is a `draft`: files that go unused for a while are deleted (see `cleanup_date` in the file listing).
             *
             *     **On Slack the files travel inside the message**, not as publications of their own: up to 10 attachments counting images and videos together (`publication_errors[].code = 982` over it), each one under the `max_file_size_mb.slack` ceiling (code 983), and anything the upload itself refuses comes back as code 986.
             *
             *     **On Pinterest a pin is an image or a video, never text alone** (code 922 with neither), and it is of one kind only: two to five images make a carousel — outside that range, code 990 — images and videos are not mixed and there is no more than one video (code 916). The weight ceilings are two orders of magnitude apart, so `max_file_size_mb.pinterest` is the **image** one (~20 MB) while a video is allowed far more; over either, code 996 with `data.max_mb`.
             */
            files?: string[];
            /**
             * @description Puts the publication in a **group**, a name you choose to look at several publications together (a launch, a month, a client's campaign). Never shown on the social network.
             *
             *     Send a `name` and PlanVortex uses the group of the organization that has it, or creates it. The answer brings the group with its `_id`.
             *
             *     On an update: omit it to keep the group that was there, send `null` to take the publication out of it.
             */
            group?: components["schemas"]["PublicationsPublicationGroupInput"] | null;
            /**
             * @description **What the audience can do with the publication**: comment and, on a video, Duet and Stitch. Only on the networks that answer `interactions: true` in `GET /social_capabilities` (today `tiktok`), and **deleted** on every other one.
             *
             *     `true` allows it, `false` turns it off. A missing key, or the whole field missing, leaves the network's default, which on TikTok is allowed.
             *
             *     TikTok's content sharing guidelines require this to be **the user's choice**, with **nothing ticked in advance**: if your software publishes on behalf of someone, show the three boxes unticked and send what they tick. Whatever the creator has switched off in their TikTok privacy settings is sent switched off, whatever this says (`interactions.*.disabled` in `GET /organizations/{id_organization}/accounts/{id_account}/publish_settings`).
             *
             *     A key other than these three, or a value that is not a JSON boolean, does not fail the request: the publication is still created, in state `withErrors` with `publication_errors[].code = 2502`.
             *
             *     On an update: omit it to keep what was there, send `null` or `""` to go back to the network's default.
             */
            interactions?: components["schemas"]["PublicationInteractions"];
            /**
             * @description **The destination link**: where the publication takes whoever clicks it. Only on the networks that answer `link: true` in `GET /social_capabilities` — today `pinterest`, where it is the whole point of a pin — and **deleted** on every other one. It is not `url`, which is the link to the publication on the network once published.
             *
             *     It is optional (a pin with no link is legitimate), but if it is sent it must be a real `http(s)://` URL of at most 2.048 characters: a bare domain such as `mysite.com/recipe` is created in state `withErrors` with `publication_errors[].code = 994` and `data.reason` of `invalid_url` or `too_long`. It is checked when the publication is **created**, not when it is published, so a scheduled pin does not die at 3 a.m. over a link that was already wrong.
             *
             *     On an update: omit it to keep what was there, send `null` or `""` to remove it.
             */
            link?: string;
            /**
             * @description Whether the video is **made for kids**. Only on the networks that answer `made_for_kids: true` in `GET /social_capabilities` (today `youtube`), and **deleted** on every other one. Absent means `false`.
             *
             *     The law (COPPA) and YouTube's policies require a video directed at children to be uploaded with `true`, and it is the **user's** call: if your software publishes on behalf of someone, ask them. YouTube then turns off features such as comments and personalised ads on that video.
             *
             *     It must be a JSON boolean. Anything else (`"yes"`, `"no"`, `1`) is not guessed: the publication is still created, in state `withErrors` with `publication_errors[].code = 2501`.
             *
             *     On an update: omit it to keep what was there, send `null` or `""` to go back to `false`.
             */
            made_for_kids?: boolean;
            /** @description Internal name for the publication, to recognise it in a list. Never shown on the social network. To put several publications together, use `group`. */
            name?: string;
            /**
             * @description Defaults to `profile`. Not every network accepts every type, and an unsupported combination returns error 923. Allowed values are: facebook and instagram -> profile, reels, stories; twitter, linkedin, tiktok and youtube -> profile; whatsapp -> stories. YouTube has no separate type for Shorts: any vertical video of 3 minutes or less is classified as one automatically.
             * @enum {string}
             */
            publication_type?: "profile" | "page" | "group" | "reels" | "stories";
            /**
             * Format: date-time
             * @description When the publication must go out. If omitted, it is published immediately. An invalid date returns error 938.
             */
            publish_date?: string;
            /**
             * @description **Who can reply** to the publication. Only on the networks that answer `reply_control: true` in `GET /social_capabilities` (today `threads`), and **deleted** on every other one.
             *
             *     - `everyone`: anyone. It is the network's default, and what applies when the field is omitted.
             *     - `followers_only`: only the account's followers.
             *     - `accounts_you_follow`: only the profiles the account follows.
             *     - `mentioned_only`: only the profiles mentioned in the text.
             *
             *     **It is set when the publication goes out and cannot be changed afterwards**: Threads has no way to change it on a published post through its API. A value the network does not accept does not fail the request: the publication is still created, in state `withErrors` with `publication_errors[].code = 997`, whose `data` carries the `allowed` values. It is checked when the publication is **created**, so a scheduled post does not fail at 3 a.m. over a value that was already wrong.
             *
             *     On an update: omit it to keep what was there, send `null` or `""` to go back to the network's default.
             * @enum {string}
             */
            reply_control?: "everyone" | "accounts_you_follow" | "mentioned_only" | "followers_only";
            /**
             * @description Network the publication targets. **Required when creating**: the request fails with error 702 if it is missing or not one of these values. It must match the network of the account in the path.
             *
             *     Not every connectable network publishes — a local business listing receives reviews, not posts — so this list is shorter than the one in `GET /social_networks`. Ask `GET /allowed_social_publications` rather than hardcoding it, because it grows.
             * @enum {string}
             */
            social_network?: "facebook" | "instagram" | "twitter" | "linkedin" | "tiktok" | "whatsapp" | "youtube" | "bluesky" | "discord" | "telegram" | "threads" | "slack" | "pinterest";
            /**
             * @description Send `draft` to store the publication without publishing it. If omitted, the state is resolved automatically: `ready` when everything validates, `withErrors` otherwise. Forcing `sended` marks it as published without actually sending it.
             * @enum {string}
             */
            state?: "ready" | "withErrors" | "sended" | "draft" | "publishing";
            /**
             * @description Body text of the publication. Either `text` or at least one entry in `files` is required: if both are empty the publication is still created, but in state `withErrors` with `publication_errors[].code = 915`. Maximum length depends on the network. On YouTube this is the video **description** (5,000 characters), and the publication must carry exactly one video file and no images — otherwise it is created in state `withErrors` with `publication_errors[].code = 943`. For X (Twitter), a text containing a link costs 200 credits instead of 15.
             *
             *     **On Telegram the limit depends on what else the publication carries**: 4.096 characters while it is text only, and **1.024** the moment it has an image or a video, because then the text is the caption of a photo, a video or an album and no longer a message. Over the limit it is created in state `withErrors` with `publication_errors[].code = 967`, whose `data` carries `characters`, `max_characters` and `has_media`. Both numbers are published, as `characters.telegram` and `characters.telegram_media` in `GET /social_limits`.
             *
             *     **On Slack the limit is 4.000 characters** and it is counted over the text you send, not over what travels: `&`, `<` and `>` are escaped before publishing, so a text made of ampersands grows on the wire and is still measured here. Over the limit the publication is created in state `withErrors` with `publication_errors[].code = 981`. And because the escaped text is what is measured on the wire, a text that passed at 4.000 characters and is full of `&` is **trimmed** before going out — Slack does not reject a long `text`, it truncates it or splits it into several messages, and one publication showing up as two posts is worse. The text goes out **plain**: Slack speaks *mrkdwn* and not Markdown, and PlanVortex sends no `blocks`, so `**bold**` is published literally.
             *
             *     **On Pinterest `text` is the pin's description**, at most 800 characters — the title is the separate `title` field, which is the first thing anyone arriving from Facebook gets wrong. Over it, `publication_errors[].code = 995` with `data.field = "description"`.
             */
            text?: string;
            /**
             * @description Title for the publication. Only some networks use it: optional on LinkedIn, and **required on YouTube**, where it is the video title and must be 100 characters or fewer — a publication without it, or with a longer one, is created in state `withErrors` with `publication_errors[].code = 944`.
             *
             *     **On Pinterest it is the pin's title**, optional and at most 100 characters; over it the publication is created in state `withErrors` with `publication_errors[].code = 995` and `data.field = "title"`.
             */
            title?: string;
            /**
             * @description **Who can see the publication** when it goes out. Only on the networks that answer `visibility: true` in `GET /social_capabilities` (today `youtube` and `tiktok`), and **deleted** on every other one.
             *
             *     - `public`: anyone. It is what applies when the field is omitted.
             *     - `unlisted` (YouTube only): only people with the link. It does not show on the channel or in search.
             *     - `friends` (TikTok only): followers the account follows back.
             *     - `followers` (TikTok only, private accounts): the account's followers.
             *     - `private`: only the owner (on YouTube, also the people they invite from YouTube Studio).
             *
             *     Both networks require this to be **the user's choice**: if your software publishes on behalf of someone, ask them. On TikTok your interface must have **no default**, and the options to offer are the ones this account allows right now, from `GET /organizations/{id_organization}/accounts/{id_account}/publish_settings`. If, by the time the publication goes out, the account no longer allows the chosen one (it went from public to private), it is not swapped for another: the publication ends in `withErrors` with `publication_errors[].code = 2505`. Omitting it on TikTok keeps the old behaviour (public if the account allows it, otherwise the first value it allows), which is fine for a script but not for a screen a person uses.
             *
             *     A value the network does not accept does not fail the request: the publication is still created, in state `withErrors` with `publication_errors[].code = 2500`, whose `data` carries the `allowed` values. It is checked when the publication is **created**, so a scheduled video does not fail at 3 a.m. over a value that was already wrong.
             *
             *     If YouTube does not leave the video with the visibility that was asked for, the publication still ends up `sended` (the video is on the channel) and carries a warning in `publication_warnings` with `code = 2400`.
             *
             *     On an update: omit it to keep what was there, send `null` or `""` to go back to `public`.
             * @enum {string}
             */
            visibility?: "public" | "unlisted" | "friends" | "followers" | "private";
            /**
             * @description `true` says that **an AI wrote the text**: your own model, or the assistant that is calling. It comes back in `ai_generated`, as `text: true` with `text_source: "user"`, so you can tell those publications apart and show your own AI label.
             *
             *     PlanVortex does not guess it, not even for what an assistant creates, because a person may have dictated the text. It is never sent to the social network and puts no label on the post there. For images and videos made with AI, mark the file instead.
             *
             *     On an update: omit it to keep what was there, send `false` or `null` to take it back.
             */
            written_with_assistant?: boolean | null;
        };
        PublicationsPublicationList: {
            publications: components["schemas"]["Publication"][];
            total: number;
        };
        PublicationsPublicationOne: {
            publication: components["schemas"]["Publication"];
        };
        PublicationsPublicationRetry: {
            /** @description Retries a failed publication accepts in total. Read it from here instead of hardcoding it: it is the same number the server enforces. */
            max_retries: number;
            publication: components["schemas"]["Publication"];
        };
        PublicationsPublicationsStatsList: {
            /** @description Metric the listing is ordered by */
            metric?: string;
            /** @description The requested page. Each publication carries its last known `metrics`, `engagement_base` and `stats_updated_date`; a publication that has not been measured yet has none of them. */
            publications?: components["schemas"]["Publication"][];
            /** @description The resolved range and the immediately preceding period of the same length, which is what `summary.previous_total` covers. */
            range?: {
                /** Format: date-time */
                from_date?: string;
                /** Format: date-time */
                previous_from_date?: string;
                /** Format: date-time */
                previous_to_date?: string;
                /** Format: date-time */
                to_date?: string;
            };
            /** @description Aggregates for the whole organization in the range. Omitted when `summary=false`. */
            summary?: {
                by_network?: {
                    metrics?: components["schemas"]["NormalizedMetrics"];
                    publications?: number;
                    social_network?: string;
                }[];
                previous_total?: components["schemas"]["NormalizedMetrics"];
                total?: components["schemas"]["NormalizedMetrics"];
            };
            /** @description Publications matching the filters, for paging */
            total?: number;
        };
        /** @description A publication's measured history plus its last known values. */
        PublicationsPublicationStatsHistory: {
            /** @enum {string} */
            engagement_base?: "reach" | "impressions" | "followers";
            id_publication: string;
            /** @description The most recent row of the series, with the network's raw payload attached. Absent when the series is empty. */
            latest?: {
                /** Format: date-time */
                collected_date: string;
                /** @enum {string} */
                engagement_base?: "reach" | "impressions" | "followers";
                metrics: components["schemas"]["NormalizedMetrics"];
                /** @description What the network answered, unprocessed. */
                raw?: components["schemas"]["PublicationStats"];
            };
            metrics?: components["schemas"]["NormalizedMetrics"];
            /**
             * Format: date-time
             * @description When the collector will look again. Absent means the 30-day window is over
             */
            next_stats_update?: string;
            /** Format: date-time */
            publish_date?: string;
            /** @description One row per measured day, oldest first. Empty is valid: nothing has been measured yet. */
            series: components["schemas"]["PublicationsPublicationStatsPoint"][];
            social_network: components["schemas"]["SocialNetwork"];
            statistics?: components["schemas"]["PublicationStats"];
            /**
             * Format: date-time
             * @description Last time it was measured. Absent means never
             */
            stats_updated_date?: string;
        };
        /** @description One measurement of a publication. `metrics` is the **running total** at `collected_date`, not that day's increment. */
        PublicationsPublicationStatsPoint: {
            /**
             * Format: date-time
             * @description Day of the measurement, normalized to 00:00
             */
            collected_date: string;
            /**
             * @description What the engagement rate is divided by. Two rows with different bases are not comparable: state the base whenever you put them in the same table.
             * @enum {string}
             */
            engagement_base?: "reach" | "impressions" | "followers";
            metrics: components["schemas"]["NormalizedMetrics"];
        };
        /** @description What the network says, right now, about publishing on one account. Values are in the publication's vocabulary: what you read here is what you send back. */
        PublicationsPublishSettings: {
            /** @description `false` means the network will not take a post from this account now. Ask the user to try later instead of sending it: it would end in `withErrors` with `publication_errors[].code = 2507`. */
            can_post: boolean;
            /** @description Who the post goes to. TikTok's guidelines ask to show the creator's nickname on the compose screen. */
            creator?: {
                /** @description Expires after about two hours: do not store it. */
                avatar_url?: string;
                nickname?: string;
                username?: string;
            };
            /** @description One entry per interaction. `disabled: true` means the creator switched it off in their TikTok privacy settings: show it greyed out. It is sent switched off whatever the publication says. */
            interactions: {
                comments?: components["schemas"]["PublicationsPublishSettingsInteraction"];
                duet?: components["schemas"]["PublicationsPublishSettingsInteraction"];
                stitch?: components["schemas"]["PublicationsPublishSettingsInteraction"];
            };
            /** @description The longest video this account can post, in seconds. A longer one ends in `withErrors` with `publication_errors[].code = 2506`, before anything is uploaded. */
            max_video_duration_sec?: number;
            /** @description When `can_post` is `false`, the network's code: `spam_risk_too_many_posts` (daily limit of the creator), `spam_risk_user_banned_from_posting`, `reached_active_user_cap`. */
            reason?: string;
            social_network: components["schemas"]["SocialNetwork"];
            /** @description The `visibility` values this account allows now. A public account gets `public`, `friends` and `private`; a private one gets `followers` instead of `public`. Offer these and nothing else, with no default. */
            visibility_options: ("public" | "friends" | "followers" | "private")[];
        };
        PublicationsPublishSettingsInteraction: {
            disabled: boolean;
        };
        /**
         * @description Raw, per-network metrics for a publication. Only the fields that belong to the publication's own social network are returned.
         *
         *     **An absent field is not a zero.** A field is present only when the network actually reported it; `0` means the network measured zero. This matters most on X (Twitter), where metrics are split into groups with different access levels: `public_metrics` (likes, replys, retwets, quotes, bookmarks, impressions) is always available, while clicks, the pre-computed `engagement` and the video playback quartiles come from X's non-public metrics — only for your own posts, within 30 days of publishing, and only if the app is entitled to them. When they are unavailable they are omitted rather than returned as `0`. Do not default missing fields to zero when displaying them.
         *
         *     On `discord` there are only two: `likes` (the reactions on the message) and `comments` (the messages in its thread). There is no impressions figure anywhere in Discord's API, so engagement is computed over the server's member count.
         *
         *     On `bluesky` there are no impressions and no reach either — only the public counters — so engagement is computed over followers.
         *
         *     On `threads` there are six, and the one that matters is `views`: it is the only one of the four newest networks with something like impressions, so its engagement rate is computed over a real base and not over followers. Sharing arrives split in three — `reposts`, `quotes` and `shares` (outside Threads) — and the three are added into one figure, the same criterion as on X; the breakdown stays in `raw`. A reply is what every other network calls a comment.
         *
         *     On `telegram` there are two as well, and **neither of them is asked for**: the Bot API has no method that returns a message's metrics, so `reactions` arrives on its own through the bot and `comments` is counted in PlanVortex's own inbox. There are no impressions, no reach, no views and no forwards to be had anywhere in it, so engagement is computed over followers.
         *
         *     On `slack` there is exactly **one**, `reactions`, and the other absences are the informative part: the Web API publishes no impressions, no reach, no views and no clicks for a message, so those keys are missing rather than zero. There is no `comments` either — Slack threads are not read at all (`comments` is `false` in `GET /social_capabilities`). Engagement is computed over the channel's members.
         *
         *     On `pinterest` there are seven, and three of them exist nowhere else: `saves` — the gesture the whole network is built on —, `outbound_clicks` (clicks that left the pin towards its `link`, which is the one normalised as the common `clicks`) and `pin_clicks` (clicks that opened the pin inside Pinterest, with no common equivalent). `impressions` is real here, so the engagement rate is computed over it and not over followers. `video_views` only exists on a video pin. And `comments` is the odd one: Pinterest **counts** them and offers no way to read them, so the number is reported while `comments` is `false` in `GET /social_capabilities` — this network has no comment inbox, and it is not a gap waiting to be filled.
         */
        PublicationStats: {
            angers?: number;
            /** @description X (Twitter). Times the post was saved to bookmarks. Always available (`public_metrics`). Normalised as `saves` and counted towards engagement. */
            bookmarks?: number;
            clicks?: number;
            comments?: number;
            /** @description Total interactions. LinkedIn reports it directly. On X it comes from the non-public metrics and, when present, takes precedence over the sum of the individual interactions — it includes interactions the API does not break down. */
            engagement?: number;
            follows?: number;
            hahas?: number;
            impressions?: number;
            likes?: number;
            loves?: number;
            negative_feedback?: number;
            /** @description Pinterest. Clicks that left the pin towards its `link`. This is the one normalised as the common `clicks`. */
            outbound_clicks?: number;
            page_likes?: number;
            /** @description Pinterest. Clicks that opened the pin inside Pinterest without leaving it. No common equivalent, so it lives only here. */
            pin_clicks?: number;
            /** @description X (Twitter). Video playbacks that reached 0% — i.e. started. Comes from X's non-public metrics: omitted when unavailable. */
            playback_0_count?: number;
            /** @description X (Twitter). Video playbacks that reached 25%. Comes from X's non-public metrics: omitted when unavailable. */
            playback_25_count?: number;
            /** @description X (Twitter). Video playbacks that reached 50%. Comes from X's non-public metrics: omitted when unavailable. */
            playback_50_count?: number;
            /** @description X (Twitter). Video playbacks that reached 75%. Comes from X's non-public metrics: omitted when unavailable. */
            playback_75_count?: number;
            /** @description X (Twitter). Video playbacks that reached 100%. Comes from X's non-public metrics: omitted when unavailable. */
            playback_100_count?: number;
            profile_activity?: number;
            profile_visits?: number;
            quotes?: number;
            reach?: number;
            /** @description Telegram, Slack and Pinterest. Every reaction on the post, all emoji together, normalised as `likes`. On `telegram` and `slack` it is the **complete state and not an increment**: it goes down when somebody takes theirs back. On `slack` it is the only metric the network gives. */
            reactions?: number;
            /** @description Telegram. The same total broken down by emoji. Reactions with a custom emoji are grouped under a single key: their identifier means nothing outside the server that created it. */
            reactions_by_emoji?: {
                [key: string]: number;
            };
            replys?: number;
            retwets?: number;
            saved?: number;
            /** @description Pinterest. Times the pin was saved to a board — the gesture the network is built on. Normalised as `saves` and counted towards engagement. Not the same key as `saved`, which is Instagram's. */
            saves?: number;
            share?: number;
            shareMentions?: number;
            shares?: number;
            sorrys?: number;
            /** @description X (Twitter). Clicks on links in the post. Comes from X's non-public metrics: omitted when unavailable. */
            url_link_clicks?: number;
            /** @description X (Twitter). Clicks on the author's profile from the post. Comes from X's non-public metrics: omitted when unavailable. */
            user_profile_clicks?: number;
            video_views?: number;
            views?: number;
            wows?: number;
        };
        /** @description What can be read back about an organization's own application. The secrets are not here and never will be. */
        SocialCredentials: {
            /** @description The application's name, as Discord returned it when the credentials were validated. */
            application_name?: string;
            client_id?: string;
            /** @description Whether a bot token is stored. Never the token. */
            has_bot_token?: boolean;
            /** @description Whether a secret is stored. Never the secret. */
            has_client_secret?: boolean;
            /**
             * Format: date-time
             * @description When the credentials were last validated against Discord.
             */
            verified_date?: string;
        };
        /**
         * @description A file that arrived from the network: a photo, a video, a voice note, a document or a sticker in a private message or a comment. **PlanVortex does not store it**: it stays on the network, and this says where to find it.
         *
         *     • **With `url`**: the network's own link, which your page can load directly. On Instagram, Messenger, Facebook, Threads and Discord it **expires**; on X and Bluesky it does not.
         *     • **Without `url`**: the network only hands the file over with a token that never leaves PlanVortex (WhatsApp, and Telegram, whose download link carries the bot's token), or gives only an identifier (LinkedIn, a Bluesky video). Fetch it through the API.
         *
         *     Either way, when `url` is missing or stops loading, fetch the file with `GET .../messages/{id_message}/files/{index}` or `GET .../comments/{id_comment}/files/{index}`, where `index` is its position in the list. PlanVortex asks the network for it at that moment and streams it back without keeping a copy.
         */
        SocialFileUrl: {
            /** @description The file's id on the network (WhatsApp's media id, Telegram's `file_id`, a Bluesky CID, a LinkedIn image URN). Treat it as opaque. */
            external_id?: string;
            /** @description Always present, so you can decide how to show it. When the network does not say, it is the most likely type: the file fetched through the API comes with its real `Content-Type`. */
            mime_type: string;
            /** @description The document's file name, when the network gives one. */
            name?: string;
            /** @description The network's direct link, when there is one a browser can open. It may expire. Never present on WhatsApp, Telegram, LinkedIn or a Bluesky video. */
            url?: string;
        };
        /** @description The same person, on one channel. */
        SocialIdentifier: {
            _id: string;
            /** @description Identifier of the contact on that channel. On WhatsApp it is the phone number, digits only, **except** for someone who uses a WhatsApp username and has not shared their number with that business number: then it is their `user_id` (the BSUID, e.g. `ES.13491208655302741918`). It has a country code and a dot in front, so it never looks like a phone number. Don't show it or dial it as one. */
            external_identifier?: string;
            /**
             * Format: date-time
             * @description Last message received from the contact. On WhatsApp it is what opens the 24-hour window in which a free-form message is allowed.
             */
            last_send_date?: string;
            social_network: components["schemas"]["ContactChannel"];
            /** @description **WhatsApp only.** The person's business-scoped user id at Meta (BSUID), e.g. `ES.13491208655302741918`. Meta sends it with every message, and since 2026 it may leave the phone number out for people who use a username and have not dealt with that business number by phone in the last 30 days. When there is no phone number it is also the `external_identifier`, and PlanVortex writes to the contact through it. Treat it as opaque: it is scoped to Meta's business portfolio, and it changes when the person changes their number (PlanVortex updates the contact when that happens). */
            user_id?: string;
        };
        /**
         * @description A social network supported by PlanVortex.
         *
         *     **This list grows.** Treat it as an open enumeration: a client that rejects an unknown value breaks the day a network is added, which happens several times a year. Not every network does everything — ask `GET /social_capabilities`.
         * @enum {string}
         */
        SocialNetwork: "facebook" | "instagram" | "linkedin" | "tiktok" | "twitter" | "whatsapp" | "youtube" | "google_business" | "bluesky" | "discord" | "telegram" | "threads" | "slack" | "pinterest";
        /** @description Statistics collection settings. Only `auto_refresh_twitter` is read; any other key is ignored. */
        StatsSettings: {
            /**
             * @description Whether the background job refreshes X (Twitter) statistics automatically. Every other network is free and always refreshed; X charges 5 credits per read, and each post is read four times in its first month (after 1, 3, 7 and 21 days), so this is the one setting that makes the robot spend the client's credits. Anything other than an explicit `false` is treated as `true`.
             * @default true
             */
            auto_refresh_twitter: boolean;
        };
        /** @description What an operation with nothing to return answers. A failure never looks like this: it comes back as an `Error` with HTTP 400. */
        Success: {
            success: boolean;
        };
        /**
         * @description A file in the organization's library.
         *
         *     **`public_path` is a signed, temporary URL, not a permanent link.** Do not store it: it expires. Ask for the upload again when you need it.
         */
        Upload: {
            _id: string;
            ai_generated?: components["schemas"]["AiImageOrigin"];
            /** @description Cover of a video, which is another upload of its own and comes back already resolved. It never appears on its own in the library listing. */
            cover_image?: components["schemas"]["Upload"];
            /** @description Point of the video, in milliseconds, used as the cover frame by TikTok, and by Instagram reels when there is no `cover_image`. */
            cover_offset?: number;
            /** Format: date-time */
            creation_date: string;
            /** @description Where this file ended up on each network it has been published to. Some networks keep their own copy and give it an identifier that is reused instead of uploading the bytes again. */
            file_externals: {
                external_identifier: string;
                external_url: string;
                social_network: components["schemas"]["SocialNetwork"];
            }[];
            /**
             * @description The format of the stored bytes. `heic`/`heif` are accepted at the door — that is what an iPhone produces — but never stored: they are converted to JPEG while being ingested, so an upload never comes back with one.
             * @enum {string}
             */
            file_format: "mp4" | "jpeg" | "gif" | "png" | "jpg";
            file_properties: components["schemas"]["FileProperties"];
            /** @enum {string} */
            file_type: "video" | "image";
            id_organization: string;
            /** @description `true` on a file the platform created for itself — a crop made to fit a network's aspect ratio. Temporary files are deleted after a month, on every plan. */
            is_temporal: boolean;
            /**
             * Format: date-time
             * @description When the file was last used: uploaded, imported or generated, put in a publication, or the moment a publication that carries it went out or failed. The automatic cleanup counts from here (see `cleanup_date` in the file listing).
             */
            last_used_at?: string;
            name: string;
            /**
             * Format: uri
             * @description Download URL. IMPORTANT: it is a TEMPORARY, signed URL, not a permanent link. It expires (24 hours by default) and must not be stored or shared: ask for the upload again to get a valid one. The URL stays byte-identical within the same hour, so it can be cached for that long.
             * @example https://a1b2c3d4e5f6.eu.r2.cloudflarestorage.com/planvortex-prod/orgs/60b.../60c.../foto.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=86400&X-Amz-Signature=...
             */
            public_path: string;
        };
        /** @description A file of the library with its use: what the listing and the detail return. */
        UploadsLibraryUpload: components["schemas"]["Upload"] & {
            /**
             * Format: date-time
             * @description When the automatic cleanup will delete this file if nobody uses it before: 30 days after `last_used_at` on Free, 60 on Basic and 90 on Pro and Custom. Using it again moves the date. After moving to a plan that keeps files for fewer days, those days count from the change.
             *
             *     Absent while the file is in a publication that is scheduled (`ready`) or going out (`publishing`), because then it is not deleted. A `draft` or a `withErrors` publication does not protect it. A temporary file is kept for a month on every plan.
             */
            cleanup_date?: string;
            /** @description How many publications that have not gone out yet use this file (`draft`, `ready`, `publishing` or `withErrors`). While it is above `0`, the file cannot be deleted in bulk. One already published does not count. */
            pending_publications: number;
        };
        UploadsUploadDetail: {
            /** @description The pending publications that use the file, the earliest first. Empty when there are none, and also when whoever asks cannot read publications: `upload.pending_publications` still gives the number. */
            publications: components["schemas"]["UploadsUploadPublication"][];
            upload: components["schemas"]["UploadsLibraryUpload"];
        };
        UploadsUploadList: {
            /** @description How many files match the filters, not how many came back. */
            total: number;
            uploads: components["schemas"]["UploadsLibraryUpload"][];
        };
        UploadsUploadOne: {
            upload: components["schemas"]["Upload"];
        };
        /** @description A pending publication that uses a file. Ask for the publication itself to get the rest. */
        UploadsUploadPublication: {
            _id: string;
            id_account: string;
            /** @description Internal name, when the publication has one. */
            name?: string;
            /** Format: date-time */
            publish_date?: string;
            social_network: components["schemas"]["SocialNetwork"];
            /** @enum {string} */
            state: "draft" | "ready" | "publishing" | "withErrors";
            text?: string;
            /** @description Title, on the networks that have one. */
            title?: string;
        };
        UploadsUploadsBulkDelete: {
            /** @description Identifiers of the files deleted. With `dry_run`, of the ones that would be. */
            deleted: string[];
            /** @description `true` when nothing was deleted. */
            dry_run: boolean;
            /** @description Storage freed, covers included. With `dry_run`, what would be freed. */
            freed_bytes: number;
            /** @description Files that matched and did not fit in this call. Repeat it until this is `0`. Always `0` with `dry_run`, which counts every match. */
            remaining: number;
            /** @description The files that were not deleted, and why. */
            skipped: {
                _id: string;
                /** @description `808`: a pending publication uses it. `806`: it does not exist, or whoever asks cannot see it. Any other code is a failure while deleting that file, and the call can be repeated. */
                code: number;
                /** @description With `808`, the publications that use it. */
                publications?: string[];
            }[];
        };
        /** @description The filters of `GET .../uploads`, with the same meaning. They combine with each other (AND). */
        UploadsUploadsFilter: {
            /** @description `true`: only files marked as made with AI. `false`: only the rest. */
            ai_generated?: boolean;
            /**
             * Format: date-time
             * @description Uploaded before this date (ISO 8601).
             */
            before?: string;
            /** @description Only files the automatic cleanup will delete within this many days if nobody uses them before. */
            expires_within?: number;
            /** @enum {string} */
            file_type?: "image" | "video";
            /** @description At least this many bytes. */
            min_size?: number;
            /** @description Uploaded more than this many days ago. */
            older_than?: number;
            /** @description Part of the file name, case-insensitive. */
            q?: string;
            /** @description `true`: only files that no pending publication uses. The ones in use are skipped anyway; with this they do not appear in `skipped` either. */
            unused?: boolean;
        };
        UploadsUploadsSpace: {
            bytes: number;
            files: number;
        };
        UploadsUploadsSummary: {
            daily_upload: components["schemas"]["DailyUpload"];
            /** @description What the automatic cleanup will delete in the next 7 days if nobody uses it before. */
            expiring_soon: {
                /** @description What they take up, covers included. */
                bytes: number;
                /** @description Files, covers aside. */
                count: number;
            };
            /** @description This organization alone. */
            organization: {
                /** @description The sum of the four kinds. */
                bytes: number;
                /** @description Covers of videos. They are not in the listing and go away with their video. */
                covers: components["schemas"]["UploadsUploadsSpace"];
                /** @description Images, covers aside. */
                images: components["schemas"]["UploadsUploadsSpace"];
                /** @description Files the platform created for itself (`is_temporal`). They are deleted after a month, on every plan. */
                temporal: components["schemas"]["UploadsUploadsSpace"];
                /** @description Videos. */
                videos: components["schemas"]["UploadsUploadsSpace"];
            };
            /** @description What the files of every organization sharing a plan with this one take up. */
            pool: {
                used_bytes: number;
            };
            /** @description How many days without use a file is kept on the client's plan: 30 on Free, 60 on Basic, 90 on Pro and Custom. `null` if there is no limit. */
            retention_days: number | null;
        };
    };
    responses: {
        /** @description Error. Classify by `code` in the body, never by the HTTP status. */
        AppsError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /**
         * @description The request failed. The body carries the PlanVortex error code in `code`:
         *
         *     | Code | Meaning |
         *     | --- | --- |
         *     | `515` | Free plan: the month's replies are used up, comments and private messages together. Only when replying. Carries `used`, `limit` and `resets_at` (when it starts again) in `data`. |
         *     | `516` | Free plan: X comments are only on the paid plans. Carries `social_network` in `data`. |
         *     | `700` | The account is not connected — no valid token, or nothing to ask the network about. |
         *     | `936` | The publication was never sent, so it has no thread to read. |
         *     | `940` | The client's monthly X credits are exhausted. Only X. |
         *     | `945` | This network has no comments (WhatsApp, Slack, Pinterest). Carries `social_network` in `data`. |
         *     | `946` | The network has comments but does not allow **this action**: hiding on LinkedIn or Google Business, deleting someone else's on Instagram, X or TikTok, deleting a review. Carries `social_network` and `action` in `data`. See `GET /social_comment_actions`. |
         *     | `947` | The comment no longer exists on the network. What is stored is a photograph; the network always wins. Carries `external_id` in `data`. |
         *     | `948` | The reply is empty or longer than the network allows. Carries the limit in `data.max`; the same number is published in `comment_characters` of `GET /social_limits`. |
         *     | `951` | The Google Business listing is not verified, so it cannot reply to its reviews. It is the state of the customer's profile, not of your token. |
         *     | `952` | PlanVortex's Google Cloud project has no approved access to the Google Business API yet. Until it does, reviews cannot be read or replied to. |
         *     | `965` | This Telegram channel has no linked discussion group, so it has no comments. The network gate says `true`; what is missing is a setting of **that channel**, which its owner fixes in two taps. Carries `chat_id` in `data`. |
         *     | `969` | The PlanVortex bot is not allowed to delete messages in this Telegram discussion group. The network allows it; this installation does not. Carries `chat_id` in `data`. |
         *     | `970` | Telegram is rate limiting the bot and the wait was longer than PlanVortex is willing to hold the request for. Carries `retry_after_seconds` in `data`: retry after it. |
         *     | `1101` | Invalid organization. |
         *     | `1501` | The comment's account could not be resolved. |
         *     | `2600` | The network has comments but **this account** has none: a LinkedIn personal profile (LinkedIn does not let any app read a member's comments, so only pages have an inbox), or a TikTok account whose comments have not been turned on in the dashboard. Carries `social_network` and `id_account` in `data`. |
         *     | `2601` | The network refused the action on the comment: a permission the app lacks, a comment that does not accept replies, an account that lost its access. |
         *     | `2603` | Hiding or showing one of **your own** comments. No network allows it: delete it instead. |
         *     | `2804` | TikTok: the authorization behind this account's comments expired or was revoked. Comments have to be turned on again in the dashboard; publishing is not affected. |
         *     | `2805` | TikTok is rate limiting PlanVortex's app. Temporary: retry shortly. |
         *     | `2809` | TikTok keeps this comment hidden (its moderation, or the privacy settings of whoever wrote it), so showing it had no effect. |
         */
        CommentsCommentError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Error. Classify by `code` in the body, never by the HTTP status. */
        ContactsError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Error. Classify by `code` in the body, never by the HTTP status. */
        DashboardError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Error. Classify by `code` in the body, never by the HTTP status. */
        MessagesError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Error. Classify by `code` in the body, never by the HTTP status. */
        ProductsError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: {
        /** @description Start of the range, ISO 8601. Defaults to 30 days before `to_date`. A range longer than 366 days answers error 1003. */
        AiPlansfromDate: string;
        /** @description AI plan identifier */
        AiPlansidAiPlan: string;
        /** @description Client identifier */
        AiPlansidClient: string;
        /** @description Organization identifier */
        AiPlansidOrganization: string;
        /** @description End of the range, ISO 8601. Defaults to now. */
        AiPlanstoDate: string;
        /** @description App identifier */
        AppsidApp: string;
        /** @description Client identifier */
        AppsidClient: string;
        /** @description Records per page (pagination) */
        Appslimit: number;
        /** @description Records to skip (pagination) */
        Appsoffset: number;
        /** @description Connected account identifier */
        CommentsidAccount: string;
        /** @description Comment identifier (PlanVortex's `_id`, not the network's `external_id`) */
        CommentsidComment: string;
        /** @description Organization identifier */
        CommentsidOrganization: string;
        /** @description Publication identifier */
        CommentsidPublication: string;
        /** @description How many to read from the network. **On X it is capped** regardless of what you send: a page there is a spending ceiling, not a pagination preference. */
        CommentsthreadLimit: number;
        /** @description Page cursor. Pass back the `next_cursor` of the previous response — it is an opaque token from the network, not a numeric offset. */
        CommentsthreadOffset: string;
        /** @description Contact identifier */
        ContactsidContact: string;
        /** @description Organization identifier */
        ContactsidOrganization: string;
        /** @description Records per page (pagination) */
        Contactslimit: number;
        /** @description Records to skip (pagination) */
        Contactsoffset: number;
        /** @description Start of the range, ISO 8601. Defaults to 30 days before `to_date`. A range longer than 366 days answers error 1003. */
        DashboardfromDate: string;
        /** @description Organization identifier */
        DashboardidOrganization: string;
        /** @description End of the range, ISO 8601. Defaults to now. */
        DashboardtoDate: string;
        /** @description Integration identifier */
        IntegrationsidIntegration: string;
        /** @description Organization identifier */
        IntegrationsidOrganization: string;
        /** @description Start of the range, ISO 8601. Defaults to the start of the current month. */
        MessagesfromDate: string;
        /** @description Group the count into a series. Omit it and the answer is a single `total` instead. */
        MessagesgroupBy: "day" | "month" | "year";
        /** @description Connected account identifier */
        MessagesidAccount: string;
        /** @description Contact identifier */
        MessagesidContact: string;
        /** @description Organization identifier */
        MessagesidOrganization: string;
        /** @description Records per page (pagination) */
        Messageslimit: number;
        /** @description Records to skip (pagination) */
        Messagesoffset: number;
        /** @description End of the range, ISO 8601. Defaults to the end of the current month. */
        MessagestoDate: string;
        /** @description Organization identifier */
        OrganizationsRolesidOrganization: string;
        /** @description Role identifier */
        OrganizationsRolesidRol: string;
        /** @description User identifier */
        OrganizationsRolesidUser: string;
        /** @description Maximum number of records returned (pagination) */
        OrganizationsRoleslimit: number;
        /** @description Number of records to skip (pagination) */
        OrganizationsRolesoffset: number;
        /** @description Connected account identifier */
        ProductsidAccount: string;
        /** @description Organization identifier */
        ProductsidOrganization: string;
        /** @description Records per page (pagination) */
        Productslimit: number;
        /** @description Records to skip (pagination) */
        Productsoffset: number;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getAllowedAspectRatios: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Aspect ratios per network */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "instagram": {
                     *         "values": [
                     *           1,
                     *           0.8,
                     *           1.91,
                     *           0.5625
                     *         ],
                     *         "text": [
                     *           "1:1",
                     *           "4:5",
                     *           "1.91:1",
                     *           "9:16"
                     *         ]
                     *       },
                     *       "facebook_reels": {
                     *         "values": [
                     *           0.5625
                     *         ],
                     *         "text": [
                     *           "9:16"
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        [key: string]: components["schemas"]["CatalogAspectRatios"];
                    };
                };
            };
            /** @description Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getAllowedSocialMessages: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Networks with conversations */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SocialNetwork"][];
                };
            };
            /** @description Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getAllowedSocialPublications: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Networks that accept publications */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SocialNetwork"][];
                };
            };
            /** @description Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getClients: {
        parameters: {
            query?: {
                /** @description Boolean determine if the server will response with the actual use of each client */
                getUse?: boolean;
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description Number of records from which you will get clients (pagination) */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsClientList"];
                };
            };
            /** @description Error. Classify by `code` in the body, never by the HTTP status: every domain error travels with HTTP 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getClientsWithOrganizations: {
        parameters: {
            query?: {
                /** @description Send `true` to add each client's plan consumption. It costs several aggregations per client, so leave it off for a picker. */
                getUse?: boolean;
                /** @description Clients per page */
                limit?: number;
                /** @description Organizations per page inside each client */
                limitOrganizations?: number;
                /** @description Clients to skip */
                offset?: number;
                /** @description Organizations to skip inside each client */
                offsetOrganizations?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Clients, each with its organizations */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        clients: (components["schemas"]["ClientsClient"] & {
                            organizations: components["schemas"]["Organization"][];
                            /** @description Organizations this client has, ignoring the pagination. */
                            total: number;
                        })[];
                        /** @description Clients the caller can see. */
                        total: number;
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getClientPermissions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsRolesClientPermissionsOne"];
                };
            };
            /** @description Error. Classify by `code` in the body, never by the HTTP status: every domain error travels with HTTP 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getClient: {
        parameters: {
            query?: {
                /** @description Boolean determine if the server will response with the actual use of each client */
                getUse?: boolean;
            };
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsClientOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateClient: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description Type of client.
                     * @enum {string}
                     */
                    client_type?: "personal" | "professional" | "enterprise" | "agency";
                    /** @description Client name. */
                    name?: string;
                };
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsClientOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateAiSettings: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
            };
            cookie?: never;
        };
        /** @description AI provider configuration keyed by scope */
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientsAiSettings"];
            };
        };
        responses: {
            /** @description Successful operation. Returns the client with the sanitized ai_settings (no API keys). */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsClientOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `2104` | Invalid AI provider, scope or model. Returned when the scope is unknown, the provider is not in the catalogue, the provider does not support the scope's capability, or model/api_key are missing. |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getClientApps: {
        parameters: {
            query?: {
                /** @description Records per page (pagination) */
                limit?: components["parameters"]["Appslimit"];
                /** @description Records to skip (pagination) */
                offset?: components["parameters"]["Appsoffset"];
            };
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: components["parameters"]["AppsidClient"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Apps */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        client_apps: components["schemas"]["AppsClientApp"][];
                        total: number;
                    };
                };
            };
            400: components["responses"]["AppsError"];
        };
    };
    createClientApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: components["parameters"]["AppsidClient"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppsClientAppInput"];
            };
        };
        responses: {
            /** @description The created app */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        client_app: components["schemas"]["AppsClientApp"];
                    };
                };
            };
            400: components["responses"]["AppsError"];
        };
    };
    getClientApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description App identifier */
                id_app: components["parameters"]["AppsidApp"];
                /** @description Client identifier */
                id_client: components["parameters"]["AppsidClient"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The app */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        client_app: components["schemas"]["AppsClientApp"];
                    };
                };
            };
            400: components["responses"]["AppsError"];
        };
    };
    updateClientApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description App identifier */
                id_app: components["parameters"]["AppsidApp"];
                /** @description Client identifier */
                id_client: components["parameters"]["AppsidClient"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppsClientAppInput"];
            };
        };
        responses: {
            /** @description The updated app */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        client_app: components["schemas"]["AppsClientApp"];
                    };
                };
            };
            400: components["responses"]["AppsError"];
        };
    };
    deleteClientApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description App identifier */
                id_app: components["parameters"]["AppsidApp"];
                /** @description Client identifier */
                id_client: components["parameters"]["AppsidClient"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            400: components["responses"]["AppsError"];
        };
    };
    getClientAppSecret: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description App identifier */
                id_app: components["parameters"]["AppsidApp"];
                /** @description Client identifier */
                id_client: components["parameters"]["AppsidClient"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The secret */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        secret: string;
                    };
                };
            };
            400: components["responses"]["AppsError"];
        };
    };
    regenerateClientAppSecret: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description App identifier */
                id_app: components["parameters"]["AppsidApp"];
                /** @description Client identifier */
                id_client: components["parameters"]["AppsidClient"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The new secret */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        secret: string;
                    };
                };
            };
            400: components["responses"]["AppsError"];
        };
    };
    getClientOrganizations: {
        parameters: {
            query?: {
                /** @description Boolean determine if the server will response with the actual use of each client */
                getUse?: boolean;
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description The limit of records will be retrieved (pagination) */
                name?: string;
                /** @description Number of records from which you will get clients (pagination) */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsOrganizationList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    addParentOrganization: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client the organization will belong to */
                id_client: string;
            };
            cookie?: never;
        };
        /** @description Creates a top-level organization for the client. `parent_organization` is ignored: this endpoint always creates a root organization. */
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientsOrganizationCreate"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsOrganizationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1400` | Account limit reached for the organization plan |
             *     | `1404` | Integrations limit reached for the organization plan |
             *     | `1406` | Organization plan invalid: a resource is missing or negative. `data.property_error` says which |
             *     | `1407` | Twitter credits limit reached for the organization plan. The sum of twitter_credits assigned to the client's organizations cannot exceed the client's plan twitter_credits. |
             *     | `1408` | AI credits limit reached for the organization plan. The sum of ai_credits assigned to the client's organizations cannot exceed the client's plan ai_credits. |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateParentOrganization: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client the organization belongs to */
                id_client: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientsOrganizationUpdate"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsOrganizationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `1400` | Account limit reached for the organization plan |
             *     | `1404` | Integrations limit reached for the organization plan |
             *     | `1406` | Organization plan invalid: a resource is missing or negative. `data.property_error` says which |
             *     | `1407` | Twitter credits limit reached for the organization plan. The sum of twitter_credits assigned to the client's organizations cannot exceed the client's plan twitter_credits. |
             *     | `1408` | AI credits limit reached for the organization plan. The sum of ai_credits assigned to the client's organizations cannot exceed the client's plan ai_credits. |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteClientOrganization: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAiPlans: {
        parameters: {
            query?: {
                /** @description `true` returns the archived plans instead of the active ones. Anything other than the literal string `true` is read as false. */
                archived?: boolean;
                /** @description Maximum number of records to return (pagination) */
                limit?: number;
                /** @description Number of records to skip (pagination) */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiPlansAiPlanList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    addAiPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AiPlansAiPlanCreateRequest"];
            };
        };
        responses: {
            /** @description Plan created and queued. estimated_cost is the deterministic upper bound in AI credits; the actual credits_spent may be lower if the model produces fewer publications/images. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiPlansAiPlanCreateResponse"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `806` | Invalid upload identifier. One of the gallery_uploads, or one of the `source.images`, does not belong to the organization. |
             *     | `924` | Max publications reached per month. There is no room in the organization's monthly publication limit for the generated posts. |
             *     | `941` | AI credits exhausted for this month. The base cost of the plan exceeds the remaining AI credits. The response data carries { used, limit, cost }. |
             *     | `2101` | This functionality requires a plan with artificial intelligence (available from the basic plan). |
             *     | `2103` | All accounts must belong to the organization. Also when `source.id_account_catalog` is not one of them. |
             *     | `2105` | AI plan requires at least one account. |
             *     | `2106` | Invalid AI plan options (missing prompt, invalid timezone, invalid week_start, invalid max_images or invalid publish_days). Also when an option is not accepted by the chosen template: `shared` on one whose `allows_shared` is false, or `gallery_uploads` on one whose `allows_gallery` is false. |
             *     | `2108` | The selected publish days leave no available slot in the plan week: every slot of the chosen days is already in the past. Pick more days or a later week_start. The response data carries { publish_days, week_start, timezone }. |
             *     | `2111` | Invalid planner template: `template` is not one of the ones published by `GET /planner_templates`. |
             *     | `2112` | Invalid or missing `source` for the chosen template: a field is missing, an id is not valid, there are more units than `max_source_items`, an image has no description, a product is no longer in the catalogue or is out of stock, both `id_account_catalog` and `id_integration_catalog` were sent (the catalogue comes from one of them), or the event date falls before the plan week or more than 60 days after it. `data` says which one and why. |
             *     | `2113` | Could not read the source URL (`from_text`): the download failed, answered something that is not text or HTML, or the page carried no usable text. Paste the article in `source.text` instead. |
             *     | `2114` | The source URL points to a non-public address (`from_text`): loopback, private, link-local or CGNAT. Checked before every redirect and again when the socket opens. |
             *     | `2115` | The selected account has no usable product catalogue (`from_catalog` with `id_account_catalog`): its network has no products, or the catalogue could not be read — expired token, deleted catalogue, missing permission — or came back empty. |
             *     | `2116` | The source has no usable items: no images, no products, or no text at all (neither `url` nor `text`, or a pasted text under 200 characters). |
             *     | `994` | Invalid `options.link` with a network that uses it (`pinterest`) in the plan. `data.reason` is `invalid_url` or `too_long`. |
             *     | `2118` | A Pinterest account of the plan has no valid board in `destinations`. `data.accounts[]` lists every one that fails, as `{ _id, social_network, reason }`, with `reason` `missing`, `invalid_id` or `invalid_section_id`. |
             *     | `2119` | The plan would leave pins without an image: a pin is never text-only. Only checked with Pinterest in the plan and a template that GENERATES images (`from_images` and `from_catalog` bring their own photo). `data.reason` is `images_disabled` (`allow_images: false`), `max_images` (a cap below what is needed) or `credits` (not enough credits for that many images); `data` also carries `{ required, images_target, social_networks }`. The images needed are one per day and per account of a network that requires one — Instagram included, because both networks draw on the same image budget. |
             *     | `2120` | An account of the plan is on a network this template cannot publish to: the networks in the template's `unsupported_networks` (`GET /planner_templates`). Today that is `youtube` on `from_images` and `from_catalog`, whose every publication is the photo of its source, while YouTube only uploads video. Checked before the store is read or a picture downloaded, and `data.accounts[]` lists every account that does not fit, as `{ _id, social_network }`. |
             *     | `2200` | `source.id_integration_catalog` is not an integration of this organization. |
             *     | `2207` | `source.id_integration_catalog` has no product catalogue (a Google Drive or a feed). |
             *     | `2209` | `source.id_integration_catalog` is disabled. |
             *     | `2208`, `2210`-`2214` | The store could not be read. They are the same errors as `GET .../integrations/{id_integration}/products`, and a `2211` (the store rejected its key) also marks the integration until it is reconnected. |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAiPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description AI plan identifier */
                id_ai_plan: components["parameters"]["AiPlansidAiPlan"];
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiPlansAiPlanOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `2100` | AI plan doesn't exist. The identifier is invalid or doesn't exist. |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteAiPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description AI plan identifier */
                id_ai_plan: components["parameters"]["AiPlansidAiPlan"];
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `2100` | AI plan doesn't exist. The identifier is invalid or doesn't exist. |
             *     | `2102` | Invalid AI plan state for this operation. |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    archiveAiPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description AI plan identifier */
                id_ai_plan: components["parameters"]["AiPlansidAiPlan"];
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation. Returns the plan with `archived_date` set. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiPlansAiPlanOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `2100` | AI plan doesn't exist. The identifier is invalid or doesn't exist. |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    regenerateAiPlanPublication: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description AI plan identifier */
                id_ai_plan: string;
                /** @description Client identifier */
                id_client: string;
                /** @description Organization identifier */
                id_organization: string;
                /** @description Identifier of the plan's publication to regenerate */
                id_publication: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description What to regenerate. `image` needs the plan to have been created with images allowed.
                     * @enum {string}
                     */
                    target: "text" | "image";
                };
            };
        };
        responses: {
            /** @description The regenerated publication and what the plan has spent so far */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description AI credits this plan has spent in total, this regeneration included. */
                        credits_spent: number;
                        publication: components["schemas"]["Publication"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `2102` | The plan is not under review (only a `generated` plan can be regenerated), or this plan template does not allow regenerating that target — read `regenerate` in `GET /planner_templates` |
             *     | `2106` | Invalid `target`: it has to be `text` or `image` |
             *     | `935` | That publication does not belong to this plan, or is no longer a draft |
             *     | `941` | AI credits exhausted for this month |
             *     | `2101` | This functionality requires a plan with artificial intelligence |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    retryAiPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description AI plan identifier */
                id_ai_plan: components["parameters"]["AiPlansidAiPlan"];
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation. Returns the plan back in state 'pending'. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiPlansAiPlanOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `2100` | AI plan doesn't exist. The identifier is invalid or doesn't exist. |
             *     | `2102` | Invalid AI plan state for this operation. Only a plan in state 'failed' can be retried. |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unarchiveAiPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description AI plan identifier */
                id_ai_plan: components["parameters"]["AiPlansidAiPlan"];
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation. Returns the plan without `archived_date`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiPlansAiPlanOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `2100` | AI plan doesn't exist. The identifier is invalid or doesn't exist. |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    validateAiPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description AI plan identifier */
                id_ai_plan: components["parameters"]["AiPlansidAiPlan"];
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation. Returns the plan (state validated) with its publications populated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiPlansAiPlanOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `2100` | AI plan doesn't exist. The identifier is invalid or doesn't exist. |
             *     | `2102` | Invalid AI plan state for this operation. Only a plan in state 'generated' can be validated. |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAiPlanResultsService: {
        parameters: {
            query?: {
                /** @description Start of the range, ISO 8601. Defaults to 30 days before `to_date`. A range longer than 366 days answers error 1003. */
                from_date?: components["parameters"]["AiPlansfromDate"];
                /** @description Plans per page. At most 100. */
                limit?: number;
                /** @description Number of plans to skip (pagination) */
                offset?: number;
                /** @description Recompute every plan with **only** its publications on these networks, which is what makes plans on different networks comparable. Repeat the parameter for several. `credits_per_engagement` disappears with this filter. */
                social_network?: components["schemas"]["SocialNetwork"][];
                /** @description Order of the plans. Each one has its natural direction — `credits_per_engagement` cheapest first, `week_start` newest first, everything else highest first — and plans without that value go last. */
                sort?: "engagement_per_publication" | "engagement" | "impressions" | "reach" | "credits_per_engagement" | "credits_spent" | "week_start";
                /** @description Only plans generated from this template. An unknown one answers error 2111. */
                template?: "standard" | "from_images" | "from_text" | "from_catalog" | "campaign";
                /** @description End of the range, ISO 8601. Defaults to now. */
                to_date?: components["parameters"]["AiPlanstoDate"];
            };
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: components["parameters"]["AiPlansidClient"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["AiPlansidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiPlansAiPlanResults"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1000` | Invalid `from_date`, or an unknown `sort` or `social_network` (`data.allowed` lists the valid values) |
             *     | `1001` | Invalid `to_date` |
             *     | `1003` | Range longer than 366 days |
             *     | `2111` | Unknown `template` |
             *     | `1101` | Invalid organization |
             *     | `521` | Invalid client. The identifier is invalid or doesn't exist |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getClientRoles: {
        parameters: {
            query?: {
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description Number of records from which you will get roles (pagination) */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsRolesRoleList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    createClientRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client the role belongs to */
                id_client: string;
            };
            cookie?: never;
        };
        /** @description Creates a client-level role. Valid values for `permissions` are the client permissions listed in the schema. */
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientsRolesRoleInput"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsRolesRoleOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateClientRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client the role belongs to */
                id_client: string;
                /** @description Role identifier */
                id_rol: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientsRolesRoleInput"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsRolesRoleOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1203` | Invalid client role |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
                /** @description Rol identifier */
                id_rol: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1203` | Invalid client role |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    inviteRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client the role belongs to */
                id_client: string;
                /** @description Role the invited user will be assigned */
                id_rol: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: email
                     * @description Email address to invite. Returns error 609 if it is not a valid address. If no user exists with that address, a disabled one is created and an invitation email is sent with a temporary token; the account is enabled when the invitation is accepted.
                     */
                    email: string;
                };
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1203` | Invalid client role |
             *     | `609` | Invalid email |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             *     | `508` | Error sending the invitation |
             *     | `509` | User already invited to the rol |
             *     | `546` | The person inviting has not verified their email. It is not asked of an app token |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getUsersInClientRole: {
        parameters: {
            query?: {
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description Number of records from which you will get users (pagination) */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
                /** @description Rol identifier */
                id_rol: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsRolesUserList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1203` | Invalid client role |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    addUserRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
                /** @description Rol identifier */
                id_rol: string;
                /** @description User identifier */
                id_user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1203` | Invalid client role |
             *     | `605` | User id invalid |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    removeUserRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
                /** @description Rol identifier */
                id_rol: string;
                /** @description User identifier */
                id_user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1203` | Invalid client role |
             *     | `605` | User id invalid |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getClientUsers: {
        parameters: {
            query?: {
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description Number of records from which you will get users (pagination) */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description Client identifier */
                id_client: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientsRolesUserList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `521` | Invalid client. The identifier is invalid o doesn't exists |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getIntegrationProviders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        providers: components["schemas"]["IntegrationsIntegrationProvider"][];
                    };
                };
            };
            /** @description Error. Classify by `code` in the body, never by the HTTP status: every domain error travels with HTTP 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    issueToken: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppsTokenRequest"];
                "application/x-www-form-urlencoded": components["schemas"]["AppsTokenRequest"];
            };
        };
        responses: {
            /** @description The access token. The response is never cached (`Cache-Control: no-store`). */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppsTokenResponse"];
                };
            };
            /** @description `invalid_request` when `client_id` or `client_secret` is missing, `unsupported_grant_type` when `grant_type` is not `client_credentials`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppsOAuthError"];
                };
            };
            /** @description `invalid_client`: the credentials are not valid, or the app no longer exists. **The message does not say which**, on purpose — telling the two apart is exactly what somebody enumerating clients wants to know. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppsOAuthError"];
                };
            };
            /** @description `slow_down`: too many attempts, or too many failures. The `Retry-After` header says how many seconds to wait. */
            429: {
                headers: {
                    /** @description Seconds to wait before trying again. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppsOAuthError"];
                };
            };
        };
    };
    getOrganizationPermissions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsRolesPermissionList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getOrganization: {
        parameters: {
            query?: {
                /** @description Determine if the query will return the actual use of the organization plan */
                getUse?: boolean;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsOrganizationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateOrganizationInsideOrganization: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrganizationsOrganizationUpdate"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsOrganizationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteChildOrganization: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    connectAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description The network being connected. */
                social_network: components["schemas"]["SocialNetwork"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The result of the connection. **Read `errorCode` before trusting `accounts`.** */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description The accounts that were connected. Can be empty when the authorization produced nothing usable. */
                        accounts?: components["schemas"]["Account"][];
                        /** @description PlanVortex error code as a string, or an empty string when it all went well. **It travels in a 200.** */
                        errorCode?: string;
                        /** @description The matching message, or an empty string. */
                        errorMsg?: string;
                        /** @description Where to send the user next. Only present when the call was made with a temporal connect token that carried one. */
                        redirect_uri?: string;
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `519` | This endpoint does not accept app credentials |
             *     | `543` | This temporal connect token has already connected an account. Issue a new one |
             *     | `544` | This temporal connect token was issued for a different social network |
             *     | `554` | The temporal token was issued with `account_selection=integrator`. In that mode the return goes through the connect session, which checks the `state` that ties it to whoever started |
             *     | `700` | The connection cannot be completed through this endpoint. It is what `telegram` always answers here: that network's accounts are created from the bot being added to a channel, never from a call of yours |
             *     | `1101` | Invalid organization, or a temporal token for a different one |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAccountList: {
        parameters: {
            query?: {
                /** @description Only these accounts, by identifier. Repeat the parameter for more than one. */
                accounts?: string[];
                /**
                 * @description Only accounts whose network can do this. It is the same matrix `GET /social_capabilities` publishes, applied server-side: the way to ask for 'the accounts I can publish with' without keeping your own table of which network does what.
                 *
                 *     `comments` also looks at each account, not only at its network: a LinkedIn **personal profile** is left out, because only LinkedIn pages have a comment inbox, and so is a TikTok account whose comments have not been turned on (or stopped working, `extra_data.tiktok_business.error_code`). `total` counts the same way.
                 *
                 *     `statistics` leaves out the networks PlanVortex reads no metric from (today `whatsapp`): the accounts worth offering on a statistics screen.
                 */
                capability?: "publications" | "messages" | "products" | "webhooks" | "persistent_menu" | "comments" | "statistics";
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description Free-text search over the account's name and username. */
                name?: string;
                /** @description Number of records from which you will get roles (pagination) */
                offset?: number;
                /** @description Only accounts of these networks. Repeat the parameter for more than one. */
                social_network?: components["schemas"]["SocialNetwork"][];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccountsAccountList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccountsAccountOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `701` | Account doesn't exists or invalid |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected social account identifier */
                id_account: string;
                /** @description Organization the account belongs to */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description What goes into this account's comment inbox. Only `discord` uses it: on any other network it is ignored, and the account comes back without it. */
                    comments_settings?: {
                        /** @description Discord only. `false` (the default): the inbox gets what is addressed to the brand, that is, replies to your posts in the channel and mentions of your bot. `true`: it gets every message a person writes in the channel, which is meant for a support or questions channel where nobody mentions the bot. Turning it off later keeps what already came in. */
                        all_channel_messages?: boolean;
                    };
                    /** @description Display name for the connected account inside PlanVortex. It does not rename anything on the social network. If omitted, the current name is kept. */
                    name?: string;
                };
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccountsAccountOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `701` | IAccount doesn't exists or invalid |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `701` | Account doesn't exists or invalid |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAccountComments: {
        parameters: {
            query?: {
                /** @description How many to read from the network. **On X it is capped** regardless of what you send: a page there is a spending ceiling, not a pagination preference. */
                limit?: components["parameters"]["CommentsthreadLimit"];
                /** @description Page cursor. Pass back the `next_cursor` of the previous response — it is an opaque token from the network, not a numeric offset. */
                offset?: components["parameters"]["CommentsthreadOffset"];
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["CommentsidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentsCommentThread"];
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    getConversations: {
        parameters: {
            query?: {
                /** @description Records per page (pagination) */
                limit?: components["parameters"]["Messageslimit"];
                /** @description Records to skip (pagination) */
                offset?: components["parameters"]["Messagesoffset"];
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Conversations */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        conversations: components["schemas"]["MessagesConversation"][];
                        /** @description Conversations this account has in total, ignoring the pagination. */
                        total: number;
                    };
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    getAccountConversationsTotal: {
        parameters: {
            query?: {
                /** @description Start of the range, ISO 8601. Defaults to the start of the current month. */
                from_date?: components["parameters"]["MessagesfromDate"];
                /** @description Group the count into a series. Omit it and the answer is a single `total` instead. */
                group_by?: components["parameters"]["MessagesgroupBy"];
                /** @description End of the range, ISO 8601. Defaults to the end of the current month. */
                to_date?: components["parameters"]["MessagestoDate"];
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Conversation counts */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessagesConversationTotals"];
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    getAccountDestinations: {
        parameters: {
            query?: {
                /** @description `true` skips the short cache and asks the network again. For a board that was created a moment ago — not on every call: all of PlanVortex's Pinterest traffic leaves through one application, and the cache is what keeps a picker that opens on every compose from spending it. */
                refresh?: "true" | "false";
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The account's destinations */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "destinations": [
                     *         {
                     *           "id": "1093847562910384756",
                     *           "name": "Recipes",
                     *           "privacy": "PUBLIC",
                     *           "image": "https://i.pinimg.com/…/board.jpg"
                     *         },
                     *         {
                     *           "id": "1093847562910384799",
                     *           "name": "Drafts",
                     *           "privacy": "SECRET"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        destinations: components["schemas"]["PublicationsDestination"][];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `992` | This network has no destinations: the account itself is where publications go. `data` carries `social_network` |
             *     | `701` | Account not found in this organization |
             *     | `700` | Account not connected, missing authorization tokens |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Pinterest is rate limiting, and the request was correct: wait and repeat it. `code` is 991 and `data.retry_after_seconds` says how long. The ceiling is the **application's**, shared by every PlanVortex client on the network, so this is not a sign that the account is broken. */
            429: {
                headers: {
                    /** @description Seconds to wait before trying again. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAccountDestination: {
        parameters: {
            query?: {
                /** @description `true` skips the short cache and asks the network again. For a board that was created a moment ago — not on every call: all of PlanVortex's Pinterest traffic leaves through one application, and the cache is what keeps a picker that opens on every compose from spending it. */
                refresh?: "true" | "false";
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: string;
                /** @description The destination's id **on the network** — the `id` of an entry in the listing, not a PlanVortex identifier. */
                id_destination: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The destination */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "destination": {
                     *         "id": "1093847562910384756",
                     *         "name": "Recipes",
                     *         "privacy": "PUBLIC",
                     *         "sections": [
                     *           {
                     *             "id": "5039281746501928374",
                     *             "name": "Desserts"
                     *           },
                     *           {
                     *             "id": "5039281746501928375",
                     *             "name": "Breakfast"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        destination: components["schemas"]["PublicationsDestination"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `993` | That destination is not in this account. `data` carries `social_network` and `destination_id` |
             *     | `992` | This network has no destinations: the account itself is where publications go |
             *     | `701` | Account not found in this organization |
             *     | `700` | Account not connected, missing authorization tokens |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Pinterest is rate limiting, and the request was correct: wait and repeat it. `code` is 991 and `data.retry_after_seconds` says how long. The ceiling is the **application's**, shared by every PlanVortex client on the network, so this is not a sign that the account is broken. */
            429: {
                headers: {
                    /** @description Seconds to wait before trying again. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    enableAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Enabled. When the call came from a temporal connect token with a `redirect_uri`, the answer is that URL instead of `{success: true}`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        redirect_uri?: string;
                        success?: boolean;
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `700` | The account has no usable token: it has to be connected again |
             *     | `706` | The organization has no account slots left in its plan |
             *     | `519` | This endpoint does not accept app credentials |
             *     | `544` | This temporal connect token was issued for a different social network |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getMessageTemplates: {
        parameters: {
            query?: {
                /** @description Records per page (pagination) */
                limit?: components["parameters"]["Messageslimit"];
                /** @description Records to skip (pagination) */
                offset?: components["parameters"]["Messagesoffset"];
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Templates */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description Whether the account can start conversations. WhatsApp only, and absent when it couldn't be read. */
                        health?: {
                            /** @enum {string} */
                            can_send_message: "AVAILABLE" | "LIMITED" | "BLOCKED";
                            /** @description What blocks or limits it. Calling (SIP) errors are left out: they don't affect messaging. */
                            issues: {
                                /** @description WhatsApp's code: 141006 = payment method, 141010 = business not verified. */
                                code: number;
                                description?: string;
                                /** @description Where the problem is: `PHONE_NUMBER`, `WABA`, `BUSINESS` or `APP`. */
                                entity_type: string;
                                solution?: string;
                            }[];
                            /** @description Warnings that are not errors, such as a display name still pending approval. */
                            notes: string[];
                        };
                        /** @description Templates as the network returns them. For WhatsApp: `id`, `name`, `status`, `category`, `language`, `components` and, when rejected, `rejected_reason`. */
                        templates: {
                            [key: string]: unknown;
                        }[];
                        total: number;
                    };
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    createMessageTemplate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description The created template */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        template: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    deleteMessageTemplate: {
        parameters: {
            query: {
                /** @description Identifier of the template on the network. */
                template_id: string;
                /** @description Name of the template on the network. */
                template_name: string;
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    deleteMessagesByAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    getMessages: {
        parameters: {
            query?: {
                /** @description Records per page (pagination) */
                limit?: components["parameters"]["Messageslimit"];
                /** @description Records to skip (pagination) */
                offset?: components["parameters"]["Messagesoffset"];
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Contact identifier */
                id_contact: components["parameters"]["MessagesidContact"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Messages */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        messages: components["schemas"]["Message"][];
                        total: number;
                    };
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    createMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Contact identifier */
                id_contact: components["parameters"]["MessagesidContact"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MessagesMessageInput"];
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description The file, from the computer. It is not stored. What each network takes, by type and weight, is in `GET /social_reply_attachments`.
                     */
                    file: string;
                    /**
                     * @description Only `file_message` carries a file. Any other value answers `1505`.
                     * @default file_message
                     * @enum {string}
                     */
                    message_type?: "file_message";
                    /** @description Optional. On WhatsApp it is the caption; on Messenger and Instagram it goes first as a message of its own. */
                    text?: string;
                };
            };
        };
        responses: {
            /** @description The message that was sent */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description The message you asked to send. If it did not go out, `message_errors` says why. */
                        message: components["schemas"]["Message"];
                        /** @description Everything that was saved, in order. Usually one message. Two on Messenger and Instagram when a `file_message` carries text: the text first, as a `simple_message`, and then the file, which is also `message`. If the text went out and the file did not, the text is here and the file carries its `message_errors`. */
                        messages: components["schemas"]["Message"][];
                    };
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    markConversationRead: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description Contact identifier */
                id_contact: components["parameters"]["MessagesidContact"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Marked as read in PlanVortex, and `network_read` says whether the network has it too */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessagesConversationRead"];
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    getMessageFile: {
        parameters: {
            query?: {
                /** @description `1` (or `true`) returns an audio or a video in a format every browser plays: audio as AAC in an M4A (`audio/mp4`), video as H.264 with AAC in an MP4 (`video/mp4`). Ask for it only when your player can't open the original. Images and documents come back unchanged. **1517** means it could not be converted (`data.reason`: `too_big` past 64 MB, or `unreadable`); the original is still there without this parameter. Offer the original for download, not the converted copy. */
                playable?: "1" | "true";
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["MessagesidAccount"];
                /** @description The message's `_id`. */
                id_message: string;
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
                /** @description Position of the file in `message_options.files_urls`, from 0. */
                index: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The file, with the network's `Content-Type`. With `playable`, an audio comes back as `audio/mp4` and a video as `video/mp4`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": string;
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    getMetricList: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccountsMetricList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `701` | Account doesn't exists or invalid |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAccountStats: {
        parameters: {
            query?: {
                /** @description Start of the range. Defaults to a day before `to_date`. */
                from_date?: string;
                /** @description Only these metrics, by their RAW name — the ones `GET .../metric_list` returns. Repeat the parameter for more than one. Without it, every measured metric comes back. */
                names?: string[];
                /** @description End of the range. Defaults to now. */
                to_date?: string;
            };
            header?: never;
            path: {
                /** @description Account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccountsMetricModel"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `701` | Account doesn't exists or invalid |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPersistentMenu: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The menu */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        persistent_menu?: components["schemas"]["AccountsPersistentMenu"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `710` | This network has no persistent menu |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    setPersistentMenu: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    persistent_menu?: components["schemas"]["AccountsPersistentMenu"];
                };
            };
        };
        responses: {
            /** @description The menu as the network stored it */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        persistent_menu?: components["schemas"]["AccountsPersistentMenu"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `710` | This network has no persistent menu |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getProducts: {
        parameters: {
            query?: {
                /** @description Records per page (pagination) */
                limit?: components["parameters"]["Productslimit"];
                /** @description Records to skip (pagination) */
                offset?: components["parameters"]["Productsoffset"];
                /** @description The catalogue to list. **Effectively required**: without it the request fails with `ERROR_CODE_2000`. Get one from `GET .../products_catalogs`. */
                product_catalog_id?: string;
                /**
                 * @description One product, by its identifier on the network. It takes precedence over `product_catalog_id`, and one of the two has to travel or the call answers `ERROR_CODE_2000`. It used to be forwarded under a name the SDK does not read, so it never reached the network; that was fixed on 2026-08-24.
                 *
                 *     **The answer is shaped differently.** Asking for one product goes to that product's node, so the network answers with the product itself and `items` carries an object rather than an array. Handle both shapes, or use `product_catalog_id` and pick the product out of the page.
                 */
                product_id?: string;
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["ProductsidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["ProductsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Products */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["ProductsProduct"][];
                        /** @description **Always 0 today.** It is read from Meta's `summary.total_count`, and PlanVortex does not ask for the summary, so the field never arrives. Page until you get a short page instead of trusting this number. */
                        total: number;
                    };
                };
            };
            400: components["responses"]["ProductsError"];
        };
    };
    createProduct: {
        parameters: {
            query?: {
                /** @description Catalogue the product is created in. Required unless the body carries an `id`. */
                product_catalog_id?: string;
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["ProductsidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["ProductsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProductsProductInput"];
            };
        };
        responses: {
            /** @description Identifier of the created or updated product */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        product_id: string;
                    };
                };
            };
            400: components["responses"]["ProductsError"];
        };
    };
    getProductCatalogs: {
        parameters: {
            query?: {
                /** @description Records per page (pagination) */
                limit?: components["parameters"]["Productslimit"];
                /** @description Records to skip (pagination) */
                offset?: components["parameters"]["Productsoffset"];
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["ProductsidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["ProductsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Catalogues */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["ProductsProductCatalog"][];
                        /** @description How many catalogues came back **in this page**, not how many exist. It is the length of `items`, so it can never tell you there is another page. */
                        total: number;
                    };
                };
            };
            400: components["responses"]["ProductsError"];
        };
    };
    createProductCatalog: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: components["parameters"]["ProductsidAccount"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["ProductsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProductsProductCatalogInput"];
            };
        };
        responses: {
            /** @description Identifier of the created catalogue */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description Identifier of the catalogue on the network. **A string, not the catalogue**: the name says otherwise and it is the id. Read it back with `GET .../products_catalogs` if you need the rest. */
                        product_catalog: string;
                    };
                };
            };
            400: components["responses"]["ProductsError"];
        };
    };
    getAccountPublications: {
        parameters: {
            query?: {
                /** @description Retrieve publications based on a list of identifier accounts */
                accounts?: string[];
                /** @description Date from which records will be returned */
                from_date?: string;
                /** @description Only publications in these groups, by identifier. Repeat the parameter for more than one. */
                group?: string[];
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description Number of records from which you will get publications (pagination) */
                offset?: number;
                /** @description Determine if the results will be ordered by publication_date instead of creation_date */
                orderByPublish?: boolean;
                /** @description Only publications created through these places (`origin.surface`). Repeat the parameter for more than one. Publications created before PlanVortex started recording it have no origin and never match. */
                origin?: ("panel" | "api" | "mcp_local" | "mcp_hosted" | "connect" | "other" | "ai_plan" | "feed")[];
                /** @description String used to search results */
                search?: string;
                /** @description Only publications of these networks. Repeat the parameter for more than one. */
                social_network?: components["schemas"]["SocialNetwork"][];
                /** @description Retrieve publications based on a list of states */
                state?: ("ready" | "withErrors" | "sended" | "draft" | "publishing")[];
                /** @description Date until which records will be returned */
                to_date?: string;
            };
            header?: never;
            path: {
                /** @description Account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `503` | Invalid identifier in `group`. |
             *     | `2513` | `origin` is not one of the values a publication can have. Response data: { origin, allowed }. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    addPublication: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected social account the publication will be published to */
                id_account: string;
                /** @description Organization the publication belongs to */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PublicationsPublicationInput"] & unknown;
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `806` | Invalid upload identifier. One of the `files` belongs to another organization, or is not an identifier at all; `data.id_upload` says which. Nothing is saved. An upload that no longer exists is not this error: see `files`. |
             *     | `924` | Max publication reached per month |
             *     | `918` | Publications must be attached to an account. Missing property: id_account |
             *     | `913` | Invalid publication type |
             *     | `914` | Invalid publication state |
             *     | `923` | Social network doesn't allow this publication type |
             *     | `700` | Account not connected, missing authorizations tokens |
             *     | `915` | You should write a text or, at least, upload some image or video |
             *     | `940` | X (Twitter) credits exhausted. Not enough monthly credits to publish this tweet. Response data: { used, limit }. |
             *     | `2510` | `group` is not an object with the `_id` of one of your groups or with a `name` that fits. A plain text is this error too. Response data: { max_characters }. Nothing is saved. |
             *     | `2511` | That group does not exist in this organization. Response data: { id_group }. Nothing is saved. |
             *     | `2515` | `written_with_assistant` is not `true` or `false`. Response data: { written_with_assistant }. Nothing is saved. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAccountPublishSettings: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description What the account allows now */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "publish_settings": {
                     *         "social_network": "tiktok",
                     *         "creator": {
                     *           "username": "nordwindcafe",
                     *           "nickname": "Nordwind Café",
                     *           "avatar_url": "https://p16-sign.tiktokcdn.com/…/avatar.jpeg"
                     *         },
                     *         "visibility_options": [
                     *           "public",
                     *           "friends",
                     *           "private"
                     *         ],
                     *         "interactions": {
                     *           "comments": {
                     *             "disabled": false
                     *           },
                     *           "duet": {
                     *             "disabled": false
                     *           },
                     *           "stitch": {
                     *             "disabled": true
                     *           }
                     *         },
                     *         "max_video_duration_sec": 600,
                     *         "can_post": true
                     *       }
                     *     }
                     */
                    "application/json": {
                        publish_settings: components["schemas"]["PublicationsPublishSettings"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `2508` | This network has no publish settings to read. `data` carries `social_network` |
             *     | `919` | The network did not answer. `data` carries its detail |
             *     | `701` | Account not found in this organization |
             *     | `700` | Account not connected, missing authorization tokens |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updatePublicationByAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
                /** @description Publication identifier */
                id_publication: string;
            };
            cookie?: never;
        };
        /** @description Only the properties you send are updated; the rest keep their current value. `social_network` is already set on the publication, so it is optional here. */
        requestBody: {
            content: {
                "application/json": components["schemas"]["PublicationsPublicationInput"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `806` | Invalid upload identifier. One of the `files` this edit adds belongs to another organization, or is not an identifier at all; `data.id_upload` says which. The files the publication already had are not checked again. |
             *     | `917` | Publication doesn't exists |
             *     | `935` | Invalid publication |
             *     | `921` | Can't update a publication already sended, **or one the network is still processing** (state `publishing` with `pending_publish`; then `data.state` is `publishing`). Editing it would publish it twice. It can be edited again if it fails. |
             *     | `940` | X (Twitter) credits exhausted. Not enough monthly credits to publish this tweet (same link detection and 15/200 tariff as on create). Response data: { used, limit }. |
             *     | `2510` | `group` is not an object with the `_id` of one of your groups or with a `name` that fits. A plain text is this error too. Response data: { max_characters }. Nothing is saved. |
             *     | `2511` | That group does not exist in this organization. Response data: { id_group }. Nothing is saved. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getSocialPublications: {
        parameters: {
            query?: {
                /** @description Records per page. On X this is also the ceiling of what the call can cost. */
                limit?: number;
                /** @description Records to skip (pagination) */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description Connected account identifier */
                id_account: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The timeline */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        publications: components["schemas"]["Publication"][];
                        total: number;
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `940` | X (Twitter) credits exhausted: the most this call could cost (5 credits per post, up to `limit`) does not fit in what is left this month. Nothing was read. Response data: { used, limit, cost }. |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateOrganizationAiContext: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AiContext"];
            };
        };
        responses: {
            /** @description The organization with its new context */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsOrganizationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getComments: {
        parameters: {
            query?: {
                /** @description Only comments on this connected account */
                id_account?: string;
                /** @description Only comments on this publication of yours. Reviews never match it: a review hangs off the listing and has no publication. */
                id_publication?: string;
                limit?: number;
                offset?: number;
                /**
                 * @description Only comments with these star ratings. **Repeat the parameter** for several (`?rating=1&rating=2`), which is the usual way to work a listing: show me the one- and two-star reviews first.
                 *
                 *     Only review networks carry a rating, so this filter leaves everything else out — it is not a way to select "comments without a rating".
                 */
                rating?: number[];
                /** @description Case-insensitive substring match on the comment text */
                search?: string;
                /** @description Filter by network. **Repeat the parameter** for several (`?social_network=youtube&social_network=instagram`); a comma-separated string is read as one network name and silently matches nothing. */
                social_network?: components["schemas"]["CommentsCommentNetworkName"][];
                /** @description Only unread ones. Any value other than the literal `false` turns the filter on. */
                unread?: boolean;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        comments: components["schemas"]["CommentsComment"][];
                        /** @description Rows matching the filters, not rows returned */
                        total: number;
                    };
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    updateComment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Comment identifier (PlanVortex's `_id`, not the network's `external_id`) */
                id_comment: components["parameters"]["CommentsidComment"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Hide or show it **on the social network**. Only the literal `true` hides. */
                    hidden?: boolean;
                    /** @description Your own state. Only the literal `true` marks it read. */
                    read?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        comment: components["schemas"]["CommentsComment"];
                    };
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    deleteComment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Comment identifier (PlanVortex's `_id`, not the network's `external_id`) */
                id_comment: components["parameters"]["CommentsidComment"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted on the network */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success: boolean;
                    };
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    getCommentFile: {
        parameters: {
            query?: {
                /** @description `1` (or `true`) returns an audio or a video in a format every browser plays: audio as AAC in an M4A (`audio/mp4`), video as H.264 with AAC in an MP4 (`video/mp4`). Ask for it only when your player can't open the original. Images and documents come back unchanged. **1517** means it could not be converted (`data.reason`: `too_big` past 64 MB, or `unreadable`); the original is still there without this parameter. Offer the original for download, not the converted copy. */
                playable?: "1" | "true";
            };
            header?: never;
            path: {
                /** @description Comment identifier (PlanVortex's `_id`, not the network's `external_id`) */
                id_comment: components["parameters"]["CommentsidComment"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
                /** @description Position of the file in the comment's `files_urls`, from 0. */
                index: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The file, with the network's `Content-Type`. With `playable`, an audio comes back as `audio/mp4` and a video as `video/mp4`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": string;
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    getCommentReplies: {
        parameters: {
            query?: {
                /** @description How many to read from the network. **On X it is capped** regardless of what you send: a page there is a spending ceiling, not a pagination preference. */
                limit?: components["parameters"]["CommentsthreadLimit"];
                /** @description Page cursor. Pass back the `next_cursor` of the previous response — it is an opaque token from the network, not a numeric offset. */
                offset?: components["parameters"]["CommentsthreadOffset"];
            };
            header?: never;
            path: {
                /** @description Comment identifier (PlanVortex's `_id`, not the network's `external_id`) */
                id_comment: components["parameters"]["CommentsidComment"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentsCommentThread"];
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    replyComment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Comment identifier (PlanVortex's `_id`, not the network's `external_id`) */
                id_comment: components["parameters"]["CommentsidComment"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Optional. One upload of this organization, an image or a video. What each network takes is in `GET /social_reply_attachments`, under `comments`; anything else answers `1518`. An upload of another organization answers `806`. */
                    files?: string[];
                    /** @description The public reply, within the network's `comment_characters`. Required, unless the reply carries a file and the network's `text_required` is `false`. With a file it is the caption, within `caption_characters` in `GET /social_reply_attachments`. */
                    text?: string;
                };
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description A file from the computer, which is not stored. What each network takes, by type and weight, is in `GET /social_reply_attachments`, under `comments`.
                     */
                    file: string;
                    /** @description The caption, as in the JSON body. It can be left out where the network's `text_required` is `false`. */
                    text?: string;
                };
            };
        };
        responses: {
            /** @description Reply published */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        comment: components["schemas"]["CommentsComment"];
                        /** @description X credits this reply spent. `0` on every other network. */
                        credits_consumed: number;
                        /** @description Your reply as it was stored. **It can arrive without `_id`**: the reply is published on the network first and stored afterwards, and storing it is deliberately not allowed to fail the request — the network already published it. When that write fails you get what the network returned, which has no PlanVortex identifier. `comment.our_reply_external_id` is the field that always identifies it. */
                        reply: components["schemas"]["CommentsComment"];
                    };
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    getConnectLinks: {
        parameters: {
            query?: {
                /** @description Which PlanVortex front the network sends the user back to, for a white-labelled deployment. It has to be one of the fronts the server has registered (`FRONT_URL_REDIRECT`) or the call answers error 532 — it is **not** your app's `redirect_urls`, and it cannot be a URL of yours: the networks only accept redirect URIs registered in their own app settings. Where your user goes once they have finished is the `redirect_uri` of `GET /organizations/{id_organization}/temporal_connect_token`. */
                redirect_uri?: string;
                /** @description Only these networks. Repeat the parameter for several. Omit it and every connectable network comes back. */
                social_network?: components["schemas"]["SocialNetwork"][];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccountsSocialLinksList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `523` | Invalid application |
             *     | `532` | `redirect_uri` is not one of the fronts registered on the server |
             *     | `551` | The temporal token is for `account_selection=integrator` and its connect session has expired or is no longer waiting for the person |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getConnectSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description The `connect_session` that came back in your `redirect_uri` */
                id_session: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The session and its accounts. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        connect_session: components["schemas"]["AccountsConnectSession"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `514` | This endpoint needs app credentials |
             *     | `551` | Connect session not found, expired, or issued by another app |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    confirmConnectSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description The `connect_session` that came back in your `redirect_uri` */
                id_session: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Ids of the session's accounts to enable. */
                    accounts: string[];
                };
            };
        };
        responses: {
            /** @description The accounts that were enabled. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        accounts: components["schemas"]["Account"][];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `514` | This endpoint needs app credentials |
             *     | `551` | Connect session not found, expired, or issued by another app |
             *     | `552` | The session is not waiting for a confirmation: the person has not come back yet, or it was already confirmed. `data.status` says which |
             *     | `553` | Some account is not part of this session. `data.accounts` lists them |
             *     | `706` | The new accounts do not fit in the plan. `data` carries `limit`, `used` and `requested`, and none was enabled |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getContacts: {
        parameters: {
            query?: {
                /** @description Filter by your own fields, as `key`/`value` pairs. A `value` that is an array matches any of its entries. */
                extra_data?: {
                    key?: string;
                    /** @description A string, a number, or an array of either. */
                    value?: unknown;
                }[];
                /** @description Records per page (pagination) */
                limit?: components["parameters"]["Contactslimit"];
                /** @description Records to skip (pagination) */
                offset?: components["parameters"]["Contactsoffset"];
                /** @description Full-text search over the contact's name. */
                search?: string;
                /** @description Only the contacts reachable on this network. It matches on `social_identifiers[].social_network`, so a contact with several channels comes back through any of them. It used to return an empty list always, because the server compared the whole array of objects against the network name; that was fixed on 2026-08-24. */
                social_network?: components["schemas"]["SocialNetwork"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["ContactsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Contacts */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        contacts: components["schemas"]["Contact"][];
                        total: number;
                    };
                };
            };
            400: components["responses"]["ContactsError"];
        };
    };
    createContact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["ContactsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ContactsContactCreate"];
            };
        };
        responses: {
            /** @description The created contact */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        contact: components["schemas"]["Contact"];
                    };
                };
            };
            400: components["responses"]["ContactsError"];
        };
    };
    deleteOrganizationContacts: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["ContactsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            400: components["responses"]["ContactsError"];
        };
    };
    getContact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Contact identifier */
                id_contact: components["parameters"]["ContactsidContact"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["ContactsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The contact */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        contact: components["schemas"]["Contact"];
                    };
                };
            };
            400: components["responses"]["ContactsError"];
        };
    };
    updateContact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Contact identifier */
                id_contact: components["parameters"]["ContactsidContact"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["ContactsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ContactsContactUpdate"];
            };
        };
        responses: {
            /** @description Updated. **It does not return the contact**: read it again if you need the new state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            400: components["responses"]["ContactsError"];
        };
    };
    deleteContact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Contact identifier */
                id_contact: components["parameters"]["ContactsidContact"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["ContactsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            400: components["responses"]["ContactsError"];
        };
    };
    getOrganizationConversationsTotal: {
        parameters: {
            query?: {
                /** @description Start of the range, ISO 8601. Defaults to the start of the current month. */
                from_date?: components["parameters"]["MessagesfromDate"];
                /** @description Group the count into a series. Omit it and the answer is a single `total` instead. */
                group_by?: components["parameters"]["MessagesgroupBy"];
                /** @description End of the range, ISO 8601. Defaults to the end of the current month. */
                to_date?: components["parameters"]["MessagestoDate"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Conversation counts */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessagesConversationTotals"];
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    getDashboard: {
        parameters: {
            query?: {
                /** @description Start of the range, ISO 8601. Defaults to 30 days before `to_date`. A range longer than 366 days answers error 1003. */
                from_date?: components["parameters"]["DashboardfromDate"];
                /** @description End of the range, ISO 8601. Defaults to now. */
                to_date?: components["parameters"]["DashboardtoDate"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["DashboardidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The dashboard */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DashboardDashboard"];
                };
            };
            400: components["responses"]["DashboardError"];
        };
    };
    getIntegrations: {
        parameters: {
            query?: {
                /** @description How many to return. **Without it there is no limit at all** and the whole list comes back — unlike every other listing in this API, which caps at 10. */
                limit?: number;
                offset?: number;
                /** @description Filter by provider */
                provider?: components["schemas"]["IntegrationsIntegrationProviderName"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        integrations: components["schemas"]["IntegrationsIntegration"][];
                        total: number;
                    };
                };
            };
            /** @description Error. Classify by `code` in the body, never by the HTTP status: every domain error travels with HTTP 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    addIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["IntegrationsGoogleDriveConnectRequest"] | components["schemas"]["IntegrationsRssConnectRequest"] | components["schemas"]["IntegrationsWooCommerceConnectRequest"];
            };
        };
        responses: {
            /** @description Integration connected */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        integration: components["schemas"]["IntegrationsIntegration"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1404` | Integrations limit reached for the organization plan. On the free plan the allowance is 0, so this always fires. |
             *     | `2201` | Integration provider not supported (or the payload is missing what that provider needs). |
             *     | `2202` | Integration already connected for this organization and provider. Applies to OAuth providers; the body carries its `id_integration` in `data`, and the `code` you sent is still unused — post it to that integration's `/reconnect` to renew it. |
             *     | `2203` | Integration token expired or revoked, reconnect required. |
             *     | `2205` | Feed URL unreachable or not a valid feed. |
             *     | `2206` | Feed has no target accounts configured. |
             *     | `2210` | The store URL cannot be used. `data.reason`: `invalid_url`, `not_https` (the store only answers on http, and a key never travels in the clear), `non_public_address`, `redirect` (the store redirected a request carrying credentials, which is never followed) or `too_many_redirects`. |
             *     | `2211` | The store rejected the API key: it does not exist, it was deleted in WordPress, the secret does not match, or it has no read permission. `data` carries what the store said. |
             *     | `2212` | A firewall or a security plugin in front of the store answered instead of WooCommerce (an HTML challenge from Cloudflare, Wordfence…). **It is not the keys**: the store's hosting has to let PlanVortex's server through. |
             *     | `2213` | The store could not be reached, timed out or failed on its side (a 5xx). |
             *     | `2214` | There is no WooCommerce REST API at this URL: not a WordPress, WooCommerce not active, or the REST API disabled. |
             *     | `2215` | The keys are missing or do not have WooCommerce's shape: the consumer key starts with `ck_` and the secret with `cs_`. Pasting them the other way round is the usual mistake. |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Integration identifier */
                id_integration: components["parameters"]["IntegrationsidIntegration"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        integration: components["schemas"]["IntegrationsIntegration"];
                    };
                };
            };
            /** @description `2200` Integration not found, or `1102` if it belongs to another organization. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Integration identifier */
                id_integration: components["parameters"]["IntegrationsidIntegration"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    config?: components["schemas"]["IntegrationsRssConfig"];
                    enabled?: boolean;
                    name?: string;
                };
            };
        };
        responses: {
            /** @description Integration updated */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        integration: components["schemas"]["IntegrationsIntegration"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `2200` | Integration not found. |
             *     | `2220` | This `config` key cannot be edited on this provider (on WooCommerce, none can): reconnect the integration to change it. `data.keys` lists the ones that were refused. |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Integration identifier */
                id_integration: components["parameters"]["IntegrationsidIntegration"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Integration deleted */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success: boolean;
                    };
                };
            };
            /** @description Error. Classify by `code` in the body, never by the HTTP status: every domain error travels with HTTP 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getIntegrationPickerConfig: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Integration identifier */
                id_integration: components["parameters"]["IntegrationsidIntegration"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        access_token: string;
                        /** @description Google Cloud project NUMBER. With scope drive.file the permission over a picked file is granted to the project that picked it, so this must belong to the same project as the OAuth client. */
                        app_id: string;
                        developer_key: string;
                        /** Format: date-time */
                        expires_in: string;
                    };
                };
            };
            /** @description Error. Classify by `code` in the body, never by the HTTP status: every domain error travels with HTTP 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getIntegrationProducts: {
        parameters: {
            query?: {
                /** @description The `next_cursor` of the previous page, as it came. Absent = the first page. */
                cursor?: string;
                /** @description Products per page. A value outside 1-100 is clamped, not refused. */
                limit?: number;
                /** @description Text to look for, with the store's own product search. A store's catalogue is not something to walk through 50 at a time. */
                search?: string;
            };
            header?: never;
            path: {
                /** @description Integration identifier */
                id_integration: components["parameters"]["IntegrationsidIntegration"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IntegrationsIntegrationCatalogPage"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `2200` | Integration not found (`1102` if it belongs to another organization). |
             *     | `2207` | This integration has no product catalogue (a Google Drive or a feed). |
             *     | `2208` | The catalogue could not be read and the store gave nothing more specific, or `cursor` is not one this API issued. `data.error` carries the cause. |
             *     | `2209` | The integration is disabled. Enable it first: a disabled one does not take allowance, so it cannot be read either. |
             *     | `2210` | The store URL cannot be used. `data.reason`: `invalid_url`, `not_https` (the store only answers on http, and a key never travels in the clear), `non_public_address`, `redirect` (the store redirected a request carrying credentials, which is never followed) or `too_many_redirects`. |
             *     | `2211` | The store rejected the API key: it does not exist, it was deleted in WordPress, the secret does not match, or it has no read permission. `data` carries what the store said. |
             *     | `2212` | A firewall or a security plugin in front of the store answered instead of WooCommerce (an HTML challenge from Cloudflare, Wordfence…). **It is not the keys**: the store's hosting has to let PlanVortex's server through. |
             *     | `2213` | The store could not be reached, timed out or failed on its side (a 5xx). |
             *     | `2214` | There is no WooCommerce REST API at this URL: not a WordPress, WooCommerce not active, or the REST API disabled. |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    reconnectIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Integration identifier */
                id_integration: components["parameters"]["IntegrationsidIntegration"];
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["IntegrationsGoogleDriveConnectRequest"] | components["schemas"]["IntegrationsRssConnectRequest"] | components["schemas"]["IntegrationsWooCommerceConnectRequest"];
            };
        };
        responses: {
            /** @description Integration reconnected */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        integration: components["schemas"]["IntegrationsIntegration"];
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `2200` | Integration not found. |
             *     | `2201` | The `provider` in the body is not the one of this integration, or the payload is missing what that provider needs. |
             *     | `2203` | The provider refused the new credentials. |
             *     | `2205` | Feed URL unreachable or not a valid feed. |
             *     | `2206` | Feed has no target accounts configured. |
             *     | `2210` | The store URL cannot be used. `data.reason`: `invalid_url`, `not_https` (the store only answers on http, and a key never travels in the clear), `non_public_address`, `redirect` (the store redirected a request carrying credentials, which is never followed) or `too_many_redirects`. |
             *     | `2211` | The store rejected the API key: it does not exist, it was deleted in WordPress, the secret does not match, or it has no read permission. `data` carries what the store said. |
             *     | `2212` | A firewall or a security plugin in front of the store answered instead of WooCommerce (an HTML challenge from Cloudflare, Wordfence…). **It is not the keys**: the store's hosting has to let PlanVortex's server through. |
             *     | `2213` | The store could not be reached, timed out or failed on its side (a 5xx). |
             *     | `2214` | There is no WooCommerce REST API at this URL: not a WordPress, WooCommerce not active, or the REST API disabled. |
             *     | `2215` | The keys are missing or do not have WooCommerce's shape: the consumer key starts with `ck_` and the secret with `cs_`. Pasting them the other way round is the usual mistake. |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getIntegrationConnectLink: {
        parameters: {
            query?: {
                /** @description `woocommerce`: reconnect THIS store with the button instead of connecting a new one. The key is renewed on the same document and no allowance is taken. Requires `integrations:update`. */
                id_integration?: string;
                /** @description Alternative return URL. It must be one of the redirects allowed for the installation, otherwise the request fails with `532`. */
                redirect_uri?: string;
                /** @description `woocommerce`: the store address. Required for that provider, ignored by the rest. */
                url?: string;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["IntegrationsidOrganization"];
                provider: components["schemas"]["IntegrationsIntegrationProviderName"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example https://accounts.google.com/o/oauth2/v2/auth?response_type=code&... */
                        url: string;
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1404` | Integrations limit reached for the organization plan. On the free plan the allowance is 0, so this always fires. |
             *     | `2201` | The provider does not connect with a link (`rss`), or `id_integration` is of another provider. |
             *     | `2200` | `id_integration` does not exist (`1102` if it belongs to another organization). |
             *     | `2210` | The store URL cannot be used. `data.reason`: `invalid_url`, `not_https` (the store only answers on http, and a key never travels in the clear), `non_public_address`, `redirect` (the store redirected a request carrying credentials, which is never followed) or `too_many_redirects`. |
             *     | `2212` | A firewall or a security plugin in front of the store answered instead of WooCommerce (an HTML challenge from Cloudflare, Wordfence…). **It is not the keys**: the store's hosting has to let PlanVortex's server through. |
             *     | `2213` | The store could not be reached, timed out or failed on its side (a 5xx). |
             *     | `2214` | There is no WooCommerce REST API at this URL: not a WordPress, WooCommerce not active, or the REST API disabled. |
             *     | `2216` | This store cannot use the approval button: connect it with API keys instead. `data.reason`: `plain_permalinks` (the store uses plain permalinks, and without rewrite rules WooCommerce's approval page does not exist) or `callback_not_https` (this PlanVortex deployment has no public https address for the store to send the key to). |
             *     | `532` | `redirect_uri` is not one of the allowed redirects. |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getOrganizationLimits: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsLimit"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getOrganizationMetrics: {
        parameters: {
            query?: {
                /** @description Start of the range, ISO 8601. Defaults to 30 days before `to_date`. A range longer than 366 days answers error 1003. */
                from_date?: components["parameters"]["DashboardfromDate"];
                /** @description The axis of the answer. `day` for a series, `network` or `account` for a breakdown, `total` for one number per metric. */
                group_by?: "day" | "network" | "account" | "total";
                /** @description Only these metrics. Repeat the parameter for several. An unknown name answers error 1000 with the list of valid ones. */
                names?: components["schemas"]["DashboardMetricName"][];
                /** @description End of the range, ISO 8601. Defaults to now. */
                to_date?: components["parameters"]["DashboardtoDate"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["DashboardidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Metrics */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description The axis that was applied. Defaults to `day`; anything else is rejected with 1000.
                         * @enum {string}
                         */
                        group_by: "day" | "network" | "account" | "total";
                        range: components["schemas"]["DashboardDashboardRange"];
                        stats: components["schemas"]["DashboardMetricRow"][];
                    };
                };
            };
            400: components["responses"]["DashboardError"];
        };
    };
    getChildOrganizations: {
        parameters: {
            query?: {
                /** @description Boolean determine if the server will response with the actual use of each client */
                getUse?: boolean;
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description The limit of records will be retrieved (pagination) */
                name?: string;
                /** @description Number of records from which you will get clients (pagination) */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsOrganizationList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    createOrganizationInsideOrganization: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Parent organization. The new organization hangs from this one */
                id_organization: string;
            };
            cookie?: never;
        };
        /** @description Creates a child organization. `parent_organization` is taken from the path, so sending it in the body has no effect. */
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrganizationsOrganizationCreate"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsOrganizationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `1107` | Organizations doesn't allow set parent_organization as his own _id |
             *     | `1100` | Max deep of parents allowed |
             *     | `1400` | Account limit reached for the organization plan |
             *     | `1404` | Integrations limit reached for the organization plan |
             *     | `1406` | Organization plan invalid: a resource is missing or negative. `data.property_error` says which |
             *     | `1407` | Twitter credits limit reached for the organization plan. The sum of twitter_credits assigned to the client's organizations cannot exceed the client's plan twitter_credits. |
             *     | `1408` | AI credits limit reached for the organization plan. The sum of ai_credits assigned to the client's organizations cannot exceed the client's plan ai_credits. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPublicationGroups: {
        parameters: {
            query?: {
                /** @description Maximum number of groups to return (pagination) */
                limit?: number;
                /** @description Number of records to skip (pagination) */
                offset?: number;
                /** @description Only groups whose name contains this text */
                search?: string;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationGroupList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updatePublicationGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Publication group identifier */
                id_group: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @example January launch */
                    name: string;
                };
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationGroupOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `2511` | That group does not exist in this organization. Response data: { id_group }. |
             *     | `2510` | `name` is missing or does not fit. Response data: { max_characters }. |
             *     | `2512` | Another group of the organization already has that name. Response data: { _id, name }, those of the other group. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deletePublicationGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Publication group identifier */
                id_group: string;
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `2511` | That group does not exist in this organization. Response data: { id_group }. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPublicationGroupResults: {
        parameters: {
            query?: {
                /** @description Start of the range, by publication date. Defaults to 30 days before `to_date`, except with `group` and no dates. The range cannot be longer than 366 days. */
                from_date?: string;
                /** @description Only these groups, by identifier, and no AI plan. Repeat the parameter for more than one. Without dates, the range goes from the first post of any of them to the last. */
                group?: string[];
                /** @description Maximum number of rows to return (pagination) */
                limit?: number;
                /** @description Number of rows to skip (pagination) */
                offset?: number;
                /** @description Count only the posts on these networks, in the groups and in the AI plans. Repeat the parameter for more than one. */
                social_network?: components["schemas"]["SocialNetwork"][];
                /** @description What the list is ordered by, always from most to least. Rows without that value go last. */
                sort?: "engagement_per_publication" | "engagement" | "impressions" | "reach" | "last_publish_date";
                /** @description End of the range, by publication date. Defaults to now. */
                to_date?: string;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationGroupResults"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `503` | Invalid identifier in `group`. |
             *     | `2511` | A group in `group` does not exist in this organization. Response data: { id_group }. |
             *     | `1000` | Invalid `from_date`, or an unknown `sort` or `social_network` (`data.allowed` lists the valid values) |
             *     | `1001` | Invalid `to_date` |
             *     | `1003` | Range longer than 366 days. Response data: { max_days } |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPublicationsStats: {
        parameters: {
            query?: {
                /** @description Filter the listing by account identifier. Repeat the parameter for several. Does not affect `summary`. */
                accounts?: string[];
                /** @description Start of the range, filtered by publication date. Defaults to 30 days before `to_date`. The range cannot be longer than 366 days. */
                from_date?: string;
                /** @description Publications per page */
                limit?: number;
                /** @description Normalized metric the listing is ordered by, descending. Publications that lack it are not dropped: they sort last. */
                metric?: "impressions" | "reach" | "engagement" | "likes" | "comments" | "shares" | "saves" | "clicks" | "video_views" | "profile_views";
                /** @description Publications to skip */
                offset?: number;
                /** @description Filter the listing by network. Repeat the parameter for several. Does not affect `summary`. */
                social_network?: string[];
                /** @description Set to `false` to skip the aggregates and return only the listing page. They depend on the range alone, so paging with `summary=false` avoids recomputing them. */
                summary?: boolean;
                /** @description End of the range, filtered by publication date. Defaults to now. */
                to_date?: string;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationsStatsList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `1000` | Invalid `from_date` or `metric` |
             *     | `1001` | Invalid `to_date` |
             *     | `1003` | Range longer than 366 days. Response data: { max_days } |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPublicationsSummary: {
        parameters: {
            query?: {
                /** @description Start of the range, ISO 8601. Defaults to 30 days before `to_date`. A range longer than 366 days answers error 1003. */
                from_date?: components["parameters"]["DashboardfromDate"];
                /** @description End of the range, ISO 8601. Defaults to now. */
                to_date?: components["parameters"]["DashboardtoDate"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["DashboardidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Counts */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        range: components["schemas"]["DashboardDashboardRange"];
                    } & components["schemas"]["DashboardPublicationsSummary"];
                };
            };
            400: components["responses"]["DashboardError"];
        };
    };
    getTopPublications: {
        parameters: {
            query?: {
                /** @description Start of the range, ISO 8601. Defaults to 30 days before `to_date`. A range longer than 366 days answers error 1003. */
                from_date?: components["parameters"]["DashboardfromDate"];
                /** @description How many publications to return. */
                limit?: number;
                /** @description Metric to rank by. */
                metric?: components["schemas"]["DashboardMetricName"];
                /** @description End of the range, ISO 8601. Defaults to now. */
                to_date?: components["parameters"]["DashboardtoDate"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["DashboardidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Top publications */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        metric: components["schemas"]["DashboardMetricName"];
                        publications: components["schemas"]["DashboardTopPublication"][];
                        range: components["schemas"]["DashboardDashboardRange"];
                    };
                };
            };
            400: components["responses"]["DashboardError"];
        };
    };
    getPublications: {
        parameters: {
            query?: {
                /** @description Retrieve publications based on a list of identifier accounts */
                accounts?: string[];
                /** @description Date from which records will be returned */
                from_date?: string;
                /** @description Only publications in these groups, by identifier. Repeat the parameter for more than one. */
                group?: string[];
                /** @description The limit of records will be retrieved (pagination) */
                limit?: number;
                /** @description Number of records from which you will get publications (pagination) */
                offset?: number;
                /** @description Determine if the results will be ordered by publication_date instead of creation_date */
                orderByPublish?: boolean;
                /** @description Only publications created through these places (`origin.surface`). Repeat the parameter for more than one. Publications created before PlanVortex started recording it have no origin and never match. */
                origin?: ("panel" | "api" | "mcp_local" | "mcp_hosted" | "connect" | "other" | "ai_plan" | "feed")[];
                /** @description String used to search results */
                search?: string;
                /** @description Only publications of these networks. Repeat the parameter for more than one. */
                social_network?: components["schemas"]["SocialNetwork"][];
                /** @description Retrieve publications based on a list of states */
                state?: ("ready" | "withErrors" | "sended" | "draft" | "publishing")[];
                /** @description Date until which records will be returned */
                to_date?: string;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `503` | Invalid identifier in `group`. |
             *     | `2513` | `origin` is not one of the values a publication can have. Response data: { origin, allowed }. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPublication: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description Publication identifier */
                id_publication: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `917` | Publication doesn't exists |
             *     | `935` | Invalid publication |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updatePublication: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization the publication belongs to */
                id_organization: string;
                /** @description Publication identifier */
                id_publication: string;
            };
            cookie?: never;
        };
        /** @description Only the properties you send are updated; the rest keep their current value. `social_network` is already set on the publication, so it is optional here. */
        requestBody: {
            content: {
                "application/json": components["schemas"]["PublicationsPublicationInput"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `806` | Invalid upload identifier. One of the `files` this edit adds belongs to another organization, or is not an identifier at all; `data.id_upload` says which. The files the publication already had are not checked again. |
             *     | `917` | Publication doesn't exists |
             *     | `935` | Invalid publication |
             *     | `921` | Can't update a publication already sended, **or one the network is still processing** (state `publishing` with `pending_publish`; then `data.state` is `publishing`). Editing it would publish it twice. It can be edited again if it fails. |
             *     | `940` | X (Twitter) credits exhausted. Not enough monthly credits to publish this tweet (same link detection and 15/200 tariff as on create). Response data: { used, limit }. |
             *     | `2510` | `group` is not an object with the `_id` of one of your groups or with a `name` that fits. A plain text is this error too. Response data: { max_characters }. Nothing is saved. |
             *     | `2511` | That group does not exist in this organization. Response data: { id_group }. Nothing is saved. |
             *     | `2514` | `written_with_assistant` is `false` or `null` on a text that the PlanVortex AI planner wrote. Nothing is saved. |
             *     | `2515` | `written_with_assistant` is not `true` or `false`. Response data: { written_with_assistant }. Nothing is saved. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deletePublication: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description Publication identifier */
                id_publication: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `917` | Publication doesn't exists |
             *     | `935` | Invalid publication |
             *     | `940` | X (Twitter) credits exhausted. Deleting the tweet on X could not be charged. Response data: { used, limit }. |
             *     | `966` | The Telegram message is older than 48 hours and the Bot API will not delete it any more. Response data: { published_date, max_hours }. |
             *     | `969` | The PlanVortex bot is not allowed to delete messages in that Telegram chat. Response data: { chat_id }. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPublicationComments: {
        parameters: {
            query?: {
                /** @description How many to read from the network. **On X it is capped** regardless of what you send: a page there is a spending ceiling, not a pagination preference. */
                limit?: components["parameters"]["CommentsthreadLimit"];
                /** @description Page cursor. Pass back the `next_cursor` of the previous response — it is an opaque token from the network, not a numeric offset. */
                offset?: components["parameters"]["CommentsthreadOffset"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
                /** @description Publication identifier */
                id_publication: components["parameters"]["CommentsidPublication"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentsCommentThread"];
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    getPublicationMetrics: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description Publication identifier */
                id_publication: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationStats"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `917` | Publication doesn't exists |
             *     | `935` | Invalid publication |
             *     | `940` | X (Twitter) credits exhausted. Not enough monthly credits to fetch these metrics. Response data: { used, limit }. |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    retryPublication: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization the publication belongs to */
                id_organization: string;
                /** @description Publication identifier */
                id_publication: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The attempt ran. `publication.state` and `publication.publication_errors` carry the outcome. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationRetry"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `917` | Publication doesn't exists |
             *     | `935` | Invalid publication |
             *     | `949` | Only a publication with errors can be retried. Response data: { state }. |
             *     | `950` | Publication retry limit reached. Response data: { retries, max_retries }. Update the publication to reset the counter. |
             *     | `940` | X (Twitter) credits exhausted. Nothing was sent and no retry was spent. Response data: { used, limit }. |
             *     | `942` | Social network doesn't allow publications |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPublicationStatsHistory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description Publication identifier */
                id_publication: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationsPublicationStatsHistory"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `917` | Publication doesn't exists |
             *     | `935` | Invalid publication |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getOrganizationRoles: {
        parameters: {
            query?: {
                /** @description Maximum number of records returned (pagination) */
                limit?: components["parameters"]["OrganizationsRoleslimit"];
                /** @description Number of records to skip (pagination) */
                offset?: components["parameters"]["OrganizationsRolesoffset"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["OrganizationsRolesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsRolesOrganizationRoleList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    createOrganizationRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["OrganizationsRolesidOrganization"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrganizationsRolesOrganizationRoleInput"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsRolesOrganizationRoleOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             *     | `1101` | Invalid organization |
             *     | `1201` | Invalid organization permission detected |
             *     | `1205` | Role name already exists in this organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateOrganizationRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["OrganizationsRolesidOrganization"];
                /** @description Role identifier */
                id_rol: components["parameters"]["OrganizationsRolesidRol"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrganizationsRolesOrganizationRoleInput"];
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsRolesOrganizationRoleOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             *     | `1101` | Invalid organization |
             *     | `1201` | Invalid organization permission detected |
             *     | `1202` | Invalid organization role |
             *     | `1205` | Role name already exists in this organization |
             *     | `1207` | Default roles cannot be updated or deleted |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteOrganizationRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["OrganizationsRolesidOrganization"];
                /** @description Role identifier */
                id_rol: components["parameters"]["OrganizationsRolesidRol"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             *     | `1101` | Invalid organization |
             *     | `1202` | Invalid organization role |
             *     | `1207` | Default roles cannot be updated or deleted |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    inviteUserToOrganizationRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["OrganizationsRolesidOrganization"];
                /** @description Role identifier */
                id_rol: components["parameters"]["OrganizationsRolesidRol"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: email
                     * @description Address to invite.
                     */
                    email: string;
                };
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `508` | Error sending invitation |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             *     | `609` | Invalid email |
             *     | `1101` | Invalid organization |
             *     | `1202` | Invalid organization role |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getUsersInOrganizationRole: {
        parameters: {
            query?: {
                /** @description Maximum number of records returned (pagination) */
                limit?: components["parameters"]["OrganizationsRoleslimit"];
                /** @description Number of records to skip (pagination) */
                offset?: components["parameters"]["OrganizationsRolesoffset"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["OrganizationsRolesidOrganization"];
                /** @description Role identifier */
                id_rol: components["parameters"]["OrganizationsRolesidRol"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsRolesUserInOrganizationList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             *     | `1101` | Invalid organization |
             *     | `1202` | Invalid organization role |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    addUserToOrganizationRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["OrganizationsRolesidOrganization"];
                /** @description Role identifier */
                id_rol: components["parameters"]["OrganizationsRolesidRol"];
                /** @description User identifier */
                id_user: components["parameters"]["OrganizationsRolesidUser"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             *     | `1101` | Invalid organization |
             *     | `1202` | Invalid organization role |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    removeUserFromOrganizationRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["OrganizationsRolesidOrganization"];
                /** @description Role identifier */
                id_rol: components["parameters"]["OrganizationsRolesidRol"];
                /** @description User identifier */
                id_user: components["parameters"]["OrganizationsRolesidUser"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `501` | Invalid authorization token |
             *     | `518` | User or application deleted |
             *     | `522` | Invalid token: expired |
             *     | `1101` | Invalid organization |
             *     | `1202` | Invalid organization role |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Insufficient permissions. The body carries error code `520` with the permissions that were required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server (PlanVortex error code `500`). */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateOrganizationSocialCredentials: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description The network the credentials belong to. Only `discord` has its own application today; any other value answers error 702. */
                social_network: "discord";
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrganizationsSocialCredentialsInput"];
            };
        };
        responses: {
            /** @description The organization, with the credentials it now has. Never with their values. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsOrganizationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `702` | That network has no own-application credentials |
             *     | `1406` | A required field is missing: `client_id`, `client_secret` or `bot_token` |
             *     | `959` | Discord refused the credentials, or the application is misconfigured in the portal |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteOrganizationSocialCredentials: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description The network whose credentials are removed. */
                social_network: "discord";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The organization without those credentials */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsOrganizationOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `702` | That network has no own-application credentials |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    createTemporalConnectToken: {
        parameters: {
            query?: {
                /** @description Who shows the screen where the person picks which accounts to enable. `planvortex` (the default) is the PlanVortex screen. `integrator` sends the person back to your `redirect_uri` with a connect session, and the picking is yours: see above. Requires `redirect_uri` and `social_network` (error 549). */
                account_selection?: "planvortex" | "integrator";
                /** @description Where the user comes back after connecting. Has to be one of the app's `redirect_urls` (error 532). */
                redirect_uri?: string;
                /** @description Network the user is going to connect. It travels inside the returned URL **and inside the token itself**, so the token will only connect that network (error 544 otherwise). A network outside the allowed list is rejected here with error 702. */
                social_network?: components["schemas"]["SocialNetwork"];
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The URL to send the user to, the bare token, and when it expires. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description Only with `account_selection=integrator`: the id of the connect session. It comes back in your `redirect_uri` as `connect_session`; compare the two, so a session somebody else started cannot land in your user's browser. */
                        connect_session?: string;
                        /**
                         * Format: date-time
                         * @description When the token stops working. Fifteen minutes after it was issued.
                         */
                        expires_at: string;
                        /** @description The same token, on its own. This is what you pass to a client that authenticates with a temporal token; do not parse it out of `url`. */
                        token: string;
                        /** @description Ready to redirect to. Carries the token in its `token` query parameter, and the network in `social_network` when one was asked for. With `account_selection=integrator` it is the network's authorization page instead (on `whatsapp`, the PlanVortex page that opens Meta's popup). */
                        url: string;
                    };
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `514` | This endpoint needs app credentials: neither a user token nor a temporal connect token can issue one |
             *     | `532` | `redirect_uri` is not one of the app's registered `redirect_urls` |
             *     | `549` | `account_selection` is not `planvortex` or `integrator`, or it is `integrator` without `redirect_uri` or `social_network`. `data` says which |
             *     | `550` | `account_selection=integrator` on a network with no return to the browser (`telegram`) |
             *     | `702` | `social_network` is not one of the networks PlanVortex supports |
             *     | `1101` | Invalid organization |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getTotalUnreadComments: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["CommentsidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        total: number;
                    };
                };
            };
            400: components["responses"]["CommentsCommentError"];
        };
    };
    getUnreadMessages: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["MessagesidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Unread count */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "total": 5,
                     *       "accounts": [
                     *         {
                     *           "id_account": "6650f1c2a8b4e1d2c3f4a5b6",
                     *           "total": 3
                     *         },
                     *         {
                     *           "id_account": "6650f1c2a8b4e1d2c3f4a5b7",
                     *           "total": 2
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /** @description The same count per account. Only accounts with something unread are listed, most unread first; an account that is missing has none. */
                        accounts: {
                            /** @description The account's `_id`. */
                            id_account: string;
                            total: number;
                        }[];
                        /** @description Unread incoming messages across every account. Always the sum of `accounts`. */
                        total: number;
                    };
                };
            };
            400: components["responses"]["MessagesError"];
        };
    };
    getUploads: {
        parameters: {
            query?: {
                /** @description `true`: only files marked as made with AI, whoever says so (see `AiImageOrigin`). `false`: only the rest. */
                ai_generated?: boolean;
                /** @description Uploaded before this date (ISO 8601). */
                before?: string;
                /** @description Only files the automatic cleanup will delete within this many days if nobody uses them before. A file in a scheduled publication never matches; one in a draft can. */
                expires_within?: number;
                /** @description Only images or only videos. */
                file_type?: "image" | "video";
                /** @description Maximum number of files to return (pagination). Without it, or with `0`, every file that matches comes back. */
                limit?: number;
                /** @description At least this many bytes. */
                min_size?: number;
                /** @description Number of files to skip (pagination). */
                offset?: number;
                /** @description Uploaded more than this many days ago. */
                older_than?: number;
                /** @description Sort direction. By default `desc` for `creation_date` and `size` (newest or largest first) and `asc` for `name` and `cleanup_date` (the first to be deleted first). */
                order?: "asc" | "desc";
                /** @description Part of the file name, case-insensitive. */
                q?: string;
                /** @description Whose files to list, for a signed-in user. `mine`: their own, plus the ones uploaded by apps and integrations. `organization`: everyone's, which needs the `client_organization_files:delete` permission (error `520` without it). An app always sees every file. */
                scope?: "mine" | "organization";
                /** @description What to sort by. With `cleanup_date`, the files that have no date (the ones in a scheduled publication) always come last, whatever the `order`. */
                sort?: "creation_date" | "size" | "name" | "cleanup_date";
                /** @description `true`: only files that no pending publication uses, which are the ones `bulk_delete` can delete. Pending means `draft`, `ready`, `publishing` or `withErrors`. `false` does not filter. */
                unused?: boolean;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UploadsUploadList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             *     | `813` | Invalid filter or sort value. `data.field` names it, and `data.allowed` lists what it accepts when that is a closed list |
             *     | `520` | HTTP 401. Missing permission. `scope=organization` needs `client_organization_files:delete` |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    addUpload: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /**
                     * @description Optional. `true`: made or retouched with AI (`source: "user"`). `false`: not, even if the file's metadata says otherwise. Absent: the file's metadata decides. Any other value is error `812`, and nothing is stored.
                     * @enum {string}
                     */
                    ai_generated?: "true" | "false";
                    /** @description Optional: the AI tool, for instance `ElevenLabs`. Stored as `ai_generated.tool`. */
                    ai_tool?: string;
                    /**
                     * Format: binary
                     * @description file uploaded as multipart/formdata
                     */
                    file: string;
                };
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UploadsUploadOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `815` | HTTP 429. This upload does not fit in what the client can upload today. `data` carries `limit_bytes`, `used_bytes`, `resets_at` and `retry_after`, and the `Retry-After` header says how many seconds are left until midnight |
             *     | `800` | Invalid image format file, only allow:  JPEG, PNG, BMP, GIF, JPG |
             *     | `801` | Invalid video format, only mp4 allowed |
             *     | `802` | Invalid image size, max allowed 5mb |
             *     | `803` | Invalid video size, max allowed 512mb |
             *     | `805` | Invalid file type, only allow videos and images |
             *     | `809` | Only videos con have a thumbnail image |
             *     | `810` | Thumbnail must be an image |
             *     | `523` | Invalid application |
             *     | `812` | Invalid AI declaration: `ai_generated` must be true or false, and `ai_tool` a text of up to 100 characters |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getUpload: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description Upload identifier */
                id_upload: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UploadsUploadDetail"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `806` | Invalid upload identifier |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateUpload: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization the upload belongs to */
                id_organization: string;
                /** @description Upload identifier */
                id_upload: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description `true`: made or retouched with AI. `false`: not (error `811` if PlanVortex generated it). An object here, such as the upload's own `ai_generated` sent back unchanged, is ignored. */
                    ai_generated?: boolean;
                    /** @description Optional: the AI tool, for instance `ElevenLabs`. Stored as `ai_generated.tool`. */
                    ai_tool?: string;
                    /** @description Identifier of ANOTHER upload, which must be an image, to use as the cover on YouTube, Facebook, LinkedIn, Pinterest and Instagram reels. Returns error 810 if it does not exist or is not an image. Replacing an existing cover deletes the previous file. */
                    cover_image?: string;
                    /** @description Point of the video, in milliseconds, used as the cover frame by TikTok, and by Instagram reels when there is no `cover_image`. Only changed when sent. */
                    cover_offset?: number;
                };
            };
        };
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UploadsUploadOne"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `806` | Invalid upload identifier |
             *     | `809` | Only videos con have a thumbnail image |
             *     | `810` | Thumbnail must be an image |
             *     | `523` | Invalid application |
             *     | `811` | This file was generated with AI by PlanVortex and cannot be unmarked |
             *     | `812` | Invalid AI declaration: `ai_generated` must be true or false, and `ai_tool` a text of up to 100 characters |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteUpload: {
        parameters: {
            query?: {
                /** @description Delete the file even if pending publications use it, and take it out of all of them: they go out without it, or fail if the network requires a file. Without it, a file in use is not deleted and the answer is error `808`. */
                forceDelete?: boolean;
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
                /** @description Upload identifier */
                id_upload: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Success"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `806` | Invalid upload identifier |
             *     | `808` | A pending publication uses this file. `data.publications` lists their identifiers. Repeat with `forceDelete=true` to delete it anyway |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    bulkDeleteUploads: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description `true`: say what would be deleted, without deleting it.
                     * @default false
                     */
                    dry_run?: boolean;
                    filter?: components["schemas"]["UploadsUploadsFilter"];
                    /** @description Identifiers of the files to delete. One that does not exist, or that whoever asks cannot see, comes back in `skipped` with code `806`. */
                    ids?: string[];
                    /**
                     * @description As in the listing: `organization` also reaches the files uploaded by the other members, and needs the `client_organization_files:delete` permission (error `520` without it). It applies to `ids` too. An app always reaches every file.
                     * @default mine
                     * @enum {string}
                     */
                    scope?: "mine" | "organization";
                };
            };
        };
        responses: {
            /** @description Finished. Check `skipped` and `remaining` even on 200. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UploadsUploadsBulkDelete"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             *     | `814` | Neither `ids` nor `filter`, both at once, more than 500 ids, or a filter that everything matches. `data.reason` says which: `ids_or_filter`, `empty_ids`, `too_many_ids` or `empty_filter` |
             *     | `813` | Invalid value. `data.field` names it: a filter, a filter with no value, an unknown key, an identifier or `dry_run` |
             *     | `520` | HTTP 401. Missing permission |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    importUploads: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Optional: the AI mark for the whole batch, as on upload. `true` declares every file, `false` none; absent lets each file's metadata decide. A file can override it with its own `ai_generated`. */
                    ai_generated?: boolean;
                    /** @description Optional: the AI tool, for instance `ElevenLabs`. Stored as `ai_generated.tool`. */
                    ai_tool?: string;
                    files: {
                        /** @description Optional: the AI mark of this file. Wins over the batch's. */
                        ai_generated?: boolean;
                        /** @description Optional: the AI tool, for instance `ElevenLabs`. Stored as `ai_generated.tool`. */
                        ai_tool?: string;
                        /** @description File identifier at the provider (the Drive file id). */
                        external_id: string;
                        /** @description Type reported by the picker. Used to reject early; the real type of the body wins. */
                        mime_type?: string;
                        /** @description File name as shown by the picker. Used for the visible name and to report which file failed. */
                        name?: string;
                    }[];
                    /** @description A connected integration of this organization whose provider has file_import: true. */
                    id_integration: string;
                };
            };
        };
        responses: {
            /** @description Import finished. Partial by design: check `errors` even on 200. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description One entry per file that did not get in.
                         *
                         *     | Code | Meaning |
                         *     | --- | --- |
                         *     | `800` | Invalid image format. |
                         *     | `801` | Invalid video format. |
                         *     | `802` | Image over the size limit (5 MB). |
                         *     | `803` | Video over the size limit (200 MB). |
                         *     | `815` | It does not fit in what the client can upload today. `data` says when that resets. |
                         *     | `805` | Not an image or a video. |
                         *     | `2204` | Not downloadable from the provider: a native Google file (Doc, Sheet, Slides) has no bytes to download, or the file is not reachable with the granted permission. |
                         */
                        errors: {
                            code: number;
                            data?: Record<string, never>;
                            external_id?: string;
                            message: string;
                            name?: string;
                        }[];
                        uploads: components["schemas"]["Upload"][];
                    };
                };
            };
            /** @description `2200` the integration does not exist or belongs to another organization; `2201` its provider does not contribute files; `807` the body carries no files. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getUploadsSummary: {
        parameters: {
            query?: {
                /** @description Whose files `expiring_soon` counts, for a signed-in user, as in the listing. `organization` needs the `client_organization_files:delete` permission (error `520` without it). It changes nothing else in the answer. */
                scope?: "mine" | "organization";
            };
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UploadsUploadsSummary"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             *     | `813` | Invalid `scope` |
             *     | `520` | HTTP 401. Missing permission. `scope=organization` needs `client_organization_files:delete` |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getOrganizationUse: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: components["parameters"]["DashboardidOrganization"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consumption */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DashboardPlanUse"];
                };
            };
            400: components["responses"]["DashboardError"];
        };
    };
    getUserInOrganizationRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Organization identifier */
                id_organization: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganizationsUserList"];
                };
            };
            /**
             * @description The request failed. The body carries the PlanVortex error code in `code`:
             *
             *     | Code | Meaning |
             *     | --- | --- |
             *     | `1101` | Invalid organization |
             *     | `523` | Invalid application |
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Unhandled error by the server */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getPlannerTemplates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Available planner templates */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        templates?: components["schemas"]["CatalogPlannerTemplate"][];
                    };
                };
            };
            /** @description Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getPublicationLimits: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Publication limits */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "max_retries": 3
                     *     }
                     */
                    "application/json": {
                        /** @description How many manual retries a failed publication accepts before `retry` starts answering an error. */
                        max_retries: number;
                    };
                };
            };
            /** @description Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSocialCapabilities: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "instagram": {
                     *         "publications": true,
                     *         "messages": true,
                     *         "products": false,
                     *         "webhooks": true,
                     *         "persistent_menu": false,
                     *         "comments": true,
                     *         "destinations": false,
                     *         "link": false,
                     *         "reply_control": false,
                     *         "visibility": false,
                     *         "made_for_kids": false,
                     *         "interactions": false,
                     *         "commercial_content": false,
                     *         "publish_settings": false,
                     *         "statistics": true
                     *       },
                     *       "google_business": {
                     *         "publications": false,
                     *         "messages": false,
                     *         "products": false,
                     *         "webhooks": false,
                     *         "persistent_menu": false,
                     *         "comments": true,
                     *         "destinations": false,
                     *         "link": false,
                     *         "reply_control": false,
                     *         "visibility": false,
                     *         "made_for_kids": false,
                     *         "interactions": false,
                     *         "commercial_content": false,
                     *         "publish_settings": false,
                     *         "statistics": true
                     *       },
                     *       "pinterest": {
                     *         "publications": true,
                     *         "messages": false,
                     *         "products": false,
                     *         "webhooks": false,
                     *         "persistent_menu": false,
                     *         "comments": false,
                     *         "destinations": true,
                     *         "link": true,
                     *         "reply_control": false,
                     *         "visibility": false,
                     *         "made_for_kids": false,
                     *         "interactions": false,
                     *         "commercial_content": false,
                     *         "publish_settings": false,
                     *         "statistics": true
                     *       },
                     *       "threads": {
                     *         "publications": true,
                     *         "messages": false,
                     *         "products": false,
                     *         "webhooks": true,
                     *         "persistent_menu": false,
                     *         "comments": true,
                     *         "destinations": false,
                     *         "link": false,
                     *         "reply_control": true,
                     *         "visibility": false,
                     *         "made_for_kids": false,
                     *         "interactions": false,
                     *         "commercial_content": false,
                     *         "publish_settings": false,
                     *         "statistics": true
                     *       },
                     *       "whatsapp": {
                     *         "publications": false,
                     *         "messages": true,
                     *         "products": false,
                     *         "webhooks": true,
                     *         "persistent_menu": false,
                     *         "comments": false,
                     *         "destinations": false,
                     *         "link": false,
                     *         "reply_control": false,
                     *         "visibility": false,
                     *         "made_for_kids": false,
                     *         "interactions": false,
                     *         "commercial_content": false,
                     *         "publish_settings": false,
                     *         "statistics": false
                     *       }
                     *     }
                     */
                    "application/json": {
                        [key: string]: components["schemas"]["CommentsSocialCapabilities"];
                    };
                };
            };
            /** @description Error. Classify by `code` in the body, never by the HTTP status: every domain error travels with HTTP 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSocialCommentActions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "linkedin": {
                     *         "reply": true,
                     *         "hide": false,
                     *         "delete_own": true,
                     *         "delete_others": true
                     *       },
                     *       "google_business": {
                     *         "reply": true,
                     *         "hide": false,
                     *         "delete_own": true,
                     *         "delete_others": false
                     *       }
                     *     }
                     */
                    "application/json": {
                        [key: string]: components["schemas"]["CommentsCommentActions"];
                    };
                };
            };
            /** @description Error. Classify by `code` in the body, never by the HTTP status: every domain error travels with HTTP 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSocialLimits: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Limits per network */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogSocialLimits"];
                };
            };
            /** @description Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSocialNetworks: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Supported networks */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       "facebook",
                     *       "twitter",
                     *       "instagram",
                     *       "linkedin",
                     *       "whatsapp",
                     *       "tiktok",
                     *       "youtube",
                     *       "google_business",
                     *       "bluesky",
                     *       "discord",
                     *       "telegram",
                     *       "threads",
                     *       "slack",
                     *       "pinterest"
                     *     ]
                     */
                    "application/json": components["schemas"]["SocialNetwork"][];
                };
            };
            /** @description Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSocialReplyAttachments: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description What each network accepts, by network */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "whatsapp": {
                     *         "messages": {
                     *           "types": [
                     *             {
                     *               "kind": "image",
                     *               "mime_types": [
                     *                 "image/jpeg",
                     *                 "image/png"
                     *               ],
                     *               "max_size_mb": 5
                     *             },
                     *             {
                     *               "kind": "video",
                     *               "mime_types": [
                     *                 "video/mp4",
                     *                 "video/3gpp"
                     *               ],
                     *               "max_size_mb": 16
                     *             },
                     *             {
                     *               "kind": "document",
                     *               "mime_types": [
                     *                 "application/pdf"
                     *               ],
                     *               "max_size_mb": 100
                     *             }
                     *           ],
                     *           "max_files": 1,
                     *           "text_with_file": true,
                     *           "caption_characters": 1024,
                     *           "text_required": false
                     *         },
                     *         "comments": {
                     *           "types": [],
                     *           "max_files": 0,
                     *           "text_with_file": false,
                     *           "caption_characters": 0,
                     *           "text_required": true
                     *         }
                     *       },
                     *       "bluesky": {
                     *         "messages": {
                     *           "types": [],
                     *           "max_files": 0,
                     *           "text_with_file": false,
                     *           "caption_characters": 0,
                     *           "text_required": true
                     *         },
                     *         "comments": {
                     *           "types": [
                     *             {
                     *               "kind": "image",
                     *               "mime_types": [
                     *                 "image/jpeg",
                     *                 "image/png"
                     *               ],
                     *               "max_size_mb": 20
                     *             },
                     *             {
                     *               "kind": "video",
                     *               "mime_types": [
                     *                 "video/mp4"
                     *               ],
                     *               "max_size_mb": 100
                     *             }
                     *           ],
                     *           "max_files": 1,
                     *           "text_with_file": true,
                     *           "caption_characters": 300,
                     *           "text_required": false
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": {
                        [key: string]: components["schemas"]["CatalogReplyAttachments"];
                    };
                };
            };
            /** @description Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    onCommentsWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example [
                 *       {
                 *         "field": "comments",
                 *         "id_account": "66b0f4a1c2d3e4f5a6b7c8d9",
                 *         "id_organization": "66b0f4a1c2d3e4f5a6b7c8d0",
                 *         "social_network": "instagram",
                 *         "commentObj": {
                 *           "_id": "66c1a2b3c4d5e6f7a8b9c0d1",
                 *           "id_account": "66b0f4a1c2d3e4f5a6b7c8d9",
                 *           "id_organization": "66b0f4a1c2d3e4f5a6b7c8d0",
                 *           "publication_external_id": "17900000000000000",
                 *           "external_id": "17800000000000001",
                 *           "social_network": "instagram",
                 *           "author": {
                 *             "external_id": "9988776655",
                 *             "name": "un_seguidor",
                 *             "is_own": false
                 *           },
                 *           "text": "Me interesa, ¿cuánto cuesta?",
                 *           "creation_date": "2026-08-19T09:12:00.000Z",
                 *           "collected_date": "2026-08-19T09:12:01.000Z",
                 *           "read": false,
                 *           "replied": false,
                 *           "hidden": false,
                 *           "deleted": false
                 *         }
                 *       }
                 *     ]
                 */
                "application/json": (components["schemas"]["CommentsWebhookChange"] | components["schemas"]["CommentsPublicationWebhookChange"] | components["schemas"]["CommentsIntegrationWebhookChange"] | components["schemas"]["CommentsAiPlanWebhookChange"])[];
            };
        };
        responses: {
            /** @description Your endpoint acknowledged the delivery with a 2xx within 10 seconds. Redirects are not followed. PlanVortex does not retry: a delivery that fails is logged and dropped, so treat the inbox endpoints as the way to catch up on anything you missed. The dashboard shows each app's recent deliveries. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
