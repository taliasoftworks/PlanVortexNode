<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/taliasoftworks/PlanVortexNode/main/assets/logo-horizontal-dark.png">
  <img src="https://raw.githubusercontent.com/taliasoftworks/PlanVortexNode/main/assets/logo-horizontal.png" alt="PlanVortex" width="300">
</picture>

# planvortex

[![npm](https://img.shields.io/npm/v/planvortex.svg?color=2036d8&label=npm)](https://www.npmjs.com/package/planvortex)
[![node](https://img.shields.io/node/v/planvortex.svg?color=2036d8)](https://nodejs.org)
[![CI](https://github.com/taliasoftworks/PlanVortexNode/actions/workflows/ci.yml/badge.svg)](https://github.com/taliasoftworks/PlanVortexNode/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/planvortex.svg?color=2036d8)](./LICENSE)

Official Node.js client for the [PlanVortex](https://planvortex.com) API: connect social accounts,
schedule and publish posts, read comments and messages, and verify webhooks.

> **This is a server-side package. Do not use it in a browser.**
> Authenticating uses the `client_credentials` flow, which needs your `client_secret`. A secret
> inside a front-end bundle is your whole account handed over. To let _an end user_ connect their
> own social account from a browser, issue a **temporal connect token** instead — it lasts an hour,
> is tied to a single organization, and can only create accounts.

```bash
npm install planvortex
```

Requires **Node 20 or newer** (`fetch`, `FormData`, `Blob` and `fs.openAsBlob` are globals there)
and has **zero runtime dependencies**.

**[API reference](https://taliasoftworks.github.io/PlanVortexNode/)** — every method, option and
type, generated from the source on every push. The guides and every endpoint of the API are at
[planvortex.com/en/docs](https://planvortex.com/en/docs), with Node samples on each page, and the
runnable examples are in [examples/](https://github.com/taliasoftworks/PlanVortexNode/tree/main/examples).

## Status

**Every endpoint of the API is covered.** Connecting accounts, publishing, the comment and
message inboxes, contacts, products, integrations, AI plans, the dashboard and the webhooks.

| Phase | What it adds                                             | State |
| ----- | -------------------------------------------------------- | ----- |
| 3     | Package skeleton: dual ESM/CJS build, tests, CI, release | done  |
| 4     | Transport, authentication and errors                     | done  |
| 5     | Types generated from the OpenAPI specification           | done  |
| 6     | Resources: the publishing path                           | done  |
| 7     | Resources: inbox and the rest                            | done  |
| 8     | Webhooks                                                 | done  |
| 9     | The account connection flow                              | done  |
| 10    | Three test layers, the third against a real PlanVortex   | done  |
| 11    | Documentation: reference, examples, guides               | done  |
| 12    | Published on npm with provenance                         | done  |

The version is a `0.x` on purpose. The shape of the client is settled and pinned by tests, but
nobody outside has used it against their own integration yet, so a break before `1.0.0` is
possible — and would arrive written down in
[MIGRATION.md](https://github.com/taliasoftworks/PlanVortexNode/blob/main/MIGRATION.md).

## Publishing

```ts
import { PlanVortex } from "planvortex";

const pv = new PlanVortex({
    clientId: process.env.PLANVORTEX_CLIENT_ID,
    clientSecret: process.env.PLANVORTEX_CLIENT_SECRET,
});

// The accounts you can actually publish with. The server applies the same capability matrix it
// publishes at GET /social_capabilities, so you never keep your own table of what each network does.
const { data: accounts } = await pv.accounts.list(orgId, { capability: "publications" });

// A path is the form that does not read the file into memory. A Buffer or a Blob also work.
// Made with AI? Add `ai_generated: true`: TikTok then shows its AI label. Leave it out and the
// file decides: one whose metadata says it was generated with AI comes back marked "detected".
const upload = await pv.uploads.create(orgId, { file: "./hogaza.jpg" });

const publication = await pv.publications.create(orgId, accounts[0]._id, {
    social_network: accounts[0].social_network,
    text: "Nuevo horno, nuevas hogazas",
    files: [upload._id],
    publish_date: new Date("2026-09-01T10:00:00Z"),
});

// A publication whose content does not fit the network is NOT an error: it is saved in state
// `withErrors` with the reason inside. A try/catch alone reports it as published.
if (publication.state === "withErrors") {
    console.error(publication.publication_errors.map((failure) => failure.message));
}
```

A complete, runnable version is in [examples/publish.ts](examples/publish.ts).

To measure several publications together, send the same `group.name` in each one. The group is created
with the first, and capital letters and extra spaces do not make a new one. And if an AI wrote the
text, say so with `written_with_assistant`: PlanVortex does not guess it, because a text sent by an
assistant may have been dictated by a person.

```ts
await pv.publications.create(orgId, accountId, {
    social_network: "linkedin",
    text: draft,
    group: { name: "January launch" },
    written_with_assistant: true, // comes back in `ai_generated`, with `text_source: "user"`
});

// These two also work on a publication that is already out. Nothing is published again.
await pv.publications.update(orgId, publicationId, { group: { name: "January launch" } });

const { data: groups } = await pv.publicationGroups.list(orgId, { search: "launch" });
const launch = await pv.publications.list(orgId, { group: [groups[0]._id] });

// How did it do? Without dates, a group asked for by id is measured whole.
const { groups: [result] } = await pv.publicationGroups.results(orgId, { group: [groups[0]._id] });
result.engagement_vs_average; // 1.6 is 60% more than your usual posts on those networks

// And which one did best this month? AI plans come in the same list, as `type: "ai_plan"`.
const month = await pv.publicationGroups.results(orgId, { from_date: "2026-12-01T00:00:00Z" });

// `origin` says where each publication was created. PlanVortex sets it and nothing changes it.
const fromAssistants = await pv.publications.list(orgId, { origin: ["mcp_hosted", "mcp_local"] });
```

Every listing pages the same way — `{data, total}` — and every one has an iterator that chains the
pages for you:

```ts
const { data, total } = await pv.publications.list(orgId, { state: ["ready"], limit: 50 });

for await (const publication of pv.publications.iterate(orgId, { state: ["ready"] })) {
    // ...
}
```

### What is available

| Resource           | Methods                                                                                                                                                                                                                                |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pv.catalog`       | `socialNetworks`, `socialLimits`, `socialCapabilities`, `socialCommentActions`, `allowedAspectRatios`, `publicationLimits`, `allowedSocialPublications`, `allowedSocialMessages`, `plannerTemplates` — all cached in memory per client |
| `pv.clients`       | `list`, `iterate`, `get`, `update`, `updateAiSettings`, `withOrganizations`, `organizations`, `iterateOrganizations`, `createOrganization`, `updateOrganization`, `deleteOrganization`                                                 |
| `pv.organizations` | `get`, `update`, `remove`, `children`, `iterateChildren`, `createChild`, `limits`, `use`, `createConnectToken`, `updateAiContext`, `updateSocialCredentials`, `deleteSocialCredentials`                                                |
| `pv.accounts`      | `list`, `iterate`, `get`, `update`, `remove`, `metrics`, `metricList`, `destinations`, `destination`, `publishSettings`, `getPersistentMenu`, `setPersistentMenu`, `connectLinks`, `connect`, `enable`                                 |
| `pv.uploads`       | `create`, `list`, `iterate`, `get`, `publications`, `summary`, `update`, `remove`, `bulkDelete`, `import`                                                                                                                              |
| `pv.publications`  | `create`, `get`, `list`, `iterate`, `listByAccount`, `update`, `updateByAccount`, `remove`, `retry`, `metrics`, `stats`, `listOnNetwork`                                                                                               |
| `pv.publicationGroups` | `list`, `iterate`, `results`, `update`, `remove`. A group is created by sending `group` in a publication |
| `pv.comments`      | `list`, `iterate`, `unreadCount`, `thread`, `threadByAccount`, `replies`, `reply`, `update`, `markRead`, `remove`, `actions`, `downloadFile`                                                                                           |
| `pv.messages`      | `conversations`, `iterateConversations`, `conversationTotals`, `list`, `iterate`, `send`, `markConversationRead`, `unreadCount`, `removeByAccount`, `templates`, `createTemplate`, `deleteTemplate`, `downloadFile`                    |
| `pv.contacts`      | `list`, `iterate`, `get`, `create`, `update`, `merge`, `remove`, `removeAll`                                                                                                                                                           |
| `pv.products`      | `list`, `iterate`, `get`, `create`, `catalogs`, `createCatalog`                                                                                                                                                                        |
| `pv.integrations`  | `providers`, `list`, `iterate`, `get`, `connectLink`, `connect`, `reconnect`, `update`, `remove`, `pickerConfig`, `products`                                                                                                           |
| `pv.aiPlans`       | `create`, `get`, `list`, `iterate`, `results`, `validate`, `retry`, `regenerate`, `archive`, `unarchive`, `remove`                                                                                                                     |
| `pv.dashboard`     | `summary`, `metrics`, `publications`, `topPublications`, `publicationStats`, `use`                                                                                                                                                     |
| `pv.apps`          | `list`, `get`, `create`, `update`, `remove`, `secret`, `rotateSecret` — **needs a user token**, not app credentials                                                                                                                    |

Every documented endpoint has a method. `pv.request(...)` is still there as an escape hatch — for
an endpoint added to the API before this package catches up — and the response types are published,
so you can annotate what comes back:

```ts
import type { Comment } from "planvortex";

const { data } = await pv.request<{ comments: Comment[]; total: number }>({
    method: "GET",
    path: "/organizations/ORG_ID/comments",
});
```

These types are generated from the same OpenAPI specification the
[API reference](https://planvortex.com/en/docs/reference) is rendered from — published whole at
[planvortex.com/openapi.json](https://planvortex.com/openapi.json), if you would rather generate
your own client — so they cannot describe an endpoint that does not exist. One deliberate
exception to "generated": every enumeration that grows
with the product — `SocialNetwork`, `PublicationState`, `FileFormat` — is **open**. The known values
autocomplete, and a network added to PlanVortex next month does not break your build.

## The file library

Files do not stay forever. One that nobody uses is deleted 30, 60 or 90 days after its last use,
depending on the plan, and `cleanup_date` says when. Files in a scheduled publication have no date,
because they are kept until it goes out. So upload close to when you publish: an `_id` stored for
months may point to a file that is gone. A draft does not keep its files alive, and a publication
that lost one is not sent: it ends in `withErrors` with `2509`, and what it lost is in
`expired_files`.

```ts
// What will be deleted in the next 7 days if nobody uses it
const expiring = await pv.uploads.list(orgId, { expires_within: 7, sort: "cleanup_date" });

// What the files take up, what is about to expire and what has been uploaded today
const { pool, expiring_soon, daily_upload } = await pv.uploads.summary(orgId);
```

The filters of `list` also choose what `bulkDelete` deletes. Deleted files cannot be recovered, so
run it with `dry_run` first: the answer is the same and nothing is deleted.

```ts
// Videos uploaded more than 90 days ago that no pending publication uses
const filter = { file_type: "video", older_than: 90, unused: true };

const preview = await pv.uploads.bulkDelete(orgId, { filter, dry_run: true });
console.log(`${preview.deleted.length} videos, ${preview.freed_bytes} bytes`);

// One call deletes up to 500 files and says how many are left
let result;
do {
    result = await pv.uploads.bulkDelete(orgId, { filter });
} while (result.remaining > 0 && result.deleted.length > 0);
```

A file that a pending publication uses is never deleted in bulk: it comes back in `skipped` with
code `808`. To delete it anyway, `pv.uploads.remove(orgId, uploadId, { force: true })` takes it out
of those publications too. And a filter whose value is `undefined`, `null` or empty throws a
`TypeError` before any request leaves. JSON drops `undefined`, so `{ file_type: "video", older_than: days }`
with `days` undefined would arrive as "every video" and the server could not tell.

No plan limits how much space your files take up. What has a limit is how much a client uploads in a
day: 1 GB for each account of its plan (1 GB in total on the free plan), shared by all its
organizations. Past it, an upload is a `FileError` with code `815` and `error.retryAfter` says how many
seconds are left until it resets at midnight. Deleting files does not give it back.

## AI plans, and what they are generated from

A plan is a **week** of drafts written by a model: you queue it, a job generates it, and what comes
out are ordinary publications in `draft` that you edit and validate. `template` says what the
content is generated FROM, and it is the only thing that changes between one plan and another —
publish days, language, tone and images stay cross-cutting options, and each template declares which
of them it accepts.

```ts
// The list, the prices and the fields of the source step. Cached, like the rest of the catalogue.
const templates = await pv.catalog.plannerTemplates();

// A week written from the customer's own photos, in the order that tells the story.
const { ai_plan, estimate } = await pv.aiPlans.create(clientId, orgId, {
    prompt: "Our autumn menu",
    accounts: [accountId],
    template: "from_images",
    source: {
        images: [
            { id_upload: first, description: "Dough resting on the bench" },
            { id_upload: second, description: "The loaf coming out of the oven" },
        ],
    },
});
console.log(estimate.images_target); // 0 — the pictures come from the source
```

Five things worth knowing before you build the screen:

- **You do not have to poll.** When the plan finishes, your app's webhook receives
  `ai_plan_generated` or `ai_plan_failed` (see [the events](#the-events)), and that is the moment to
  read it with `pv.aiPlans.get()`. Without a webhook, poll `get` while `state` is `pending` or
  `generating`. Deliveries are not retried, so if your endpoint was down, `get` still tells you how
  the plan ended.
- **The template that does not generate images does not spend image credits, and images are 94 % of
  a plan.** The same week — 7 publications, a picture on each — costs 519 credits as `standard` and
  **48** as `from_images`. Say it before the plan is created, not after it is charged.
- **`regenerate("image")` is per template**, not just per plan: the one that did not generate the
  picture cannot regenerate it. Read `regenerate.image` from the catalogue before you draw the
  button — on `from_images` it would charge 70 credits to replace the user's own photo with an
  invented one.
- **The source is validated when the plan is CREATED**, not when it is generated: the article is
  downloaded, the catalogue is read live and the product pictures are copied inside that call. So a
  broken source fails while your user is still there (2112 to 2116), and what gets stored is a
  snapshot — a `retry` three days later does not depend on the article still being online.
- **A plan is weekly and the source does not extend it.** Twelve photos with six slots left publish
  six, and the plan carries warning **2117** in `ai_plan.warnings` — a notice on a plan that
  generated fine, not an error. The slots are your publish days times your accounts, so you can say
  it in advance.

Do not hardcode the list, the costs or the field limits: `GET /planner_templates` publishes them
because the server is what charges them.

## The inbox

Comments and messages are two different sections, not one: a comment hangs off a **publication** and
its author is somebody you may never be able to write to; a message hangs off a **contact**. They
have their own permissions, and both work on every plan. On the free one, X stays out and replies have a
monthly limit, comments and messages together: `replies` in `pv.organizations.use(orgId)` says how many
are left, and past it a reply answers **515** with `used`, `limit` and `resets_at` in `data`. A message
there can only answer someone who wrote to that account first, and templates need a paid plan.

```ts
// The inbox: reads from PlanVortex's database. Free, fast, and a snapshot.
const { data: comments } = await pv.comments.list(orgId, { unread: true, rating: [1, 2] });

// The thread: asked of the network right now, and reconciled with what was stored.
const thread = await pv.comments.thread(orgId, publicationId);
console.log(thread.credits_consumed); // X charges for every comment read

// Only offer what the network allows.
const actions = await pv.comments.actions("instagram");
if (actions?.delete_others) {
    await pv.comments.remove(orgId, commentId);
}
```

Five things that surprise everybody:

- **The inbox and the thread are not the same read.** The inbox is a photograph — `collected_date`
  says how old — and costs nothing. The thread is live, and on X every comment returned
  costs credits. That is also why there is no `iterate()` for a thread.
- **They paginate differently.** The inbox takes a numeric `offset`; the thread takes back the
  opaque `next_cursor` of the previous page, as `offset`.
- **A Google Business review hangs off the listing, not off a post**, so it has its own route:
  `pv.comments.threadByAccount(orgId, accountId)`. It can arrive with a `rating` and no text at all.
- **TikTok comments are turned on per account, in the PlanVortex dashboard.** It is a second
  authorization of the account (personal or Business) that TikTok sends back to the dashboard,
  so the API cannot do it. Until then that account answers error 2600;
  `account.extra_data?.tiktok_business?.comments` says whether they are on.
- **Reading a message thread marks it read in PlanVortex, not on the network.** First page only,
  and there is no way to opt out: it is what makes `unreadCount()` go down. The contact still sees
  their messages as unread until you call `pv.messages.markConversationRead()` (blue ticks on
  WhatsApp, "Seen" on Messenger and Instagram) or reply, which marks them on its own.

A complete, runnable version is in [examples/comments.ts](examples/comments.ts) — the badge, the
inbox, the action matrix, a live thread and a reply. It only replies when you ask it to.

```ts
const { data: conversations } = await pv.messages.conversations(orgId, accountId);
await pv.messages.send(orgId, accountId, conversations[0].contact._id, {
    message_type: "simple_message",
    text: "We open from 9 to 14",
});
```

Message templates are **WhatsApp only**. Every other network answers HTTP 500 with `code: 500`
rather than the 1502 you would expect, so check the account's network first.

### Answering with a file

A private message can carry a photo, a video or a PDF, and a reply to a comment an image or a video,
on the networks that take them: today Messenger, Instagram and WhatsApp in private, and Facebook,
Threads, LinkedIn, Bluesky, Discord, Telegram and X in replies. The file comes from the library, by its
id, or straight from disk, and then **it is not stored**: it goes to the network and is gone, although
it counts toward the day's upload limit (815). A PDF can only go that way, because the library does not
keep PDFs.

```ts
// from disk, not stored
const { message, messages } = await pv.messages.sendFile(orgId, accountId, contactId, {
    file: "./quote.pdf",
    text: "Here is your quote",
});

// from the library
await pv.comments.replyWithFile(orgId, commentId, { id_upload: uploadId, text: "Here it is in blue" });
```

What each network takes, by type and by weight, is in `pv.catalog.socialReplyAttachments()`, under
`messages` and `comments`, and the server checks the file against it before anything is sent or
spent: a format or a weight that does not fit answers **1518** with `data.reason`. The text depends on
the network. On WhatsApp it is the caption; Messenger and Instagram do not join text and file, so the
text goes first as a message of its own and `messages` lists both, for one reply of the month. In a
reply to a comment the text is the caption and can be left out everywhere but LinkedIn
(`text_required`).

### Files that arrive from the network

A photo, a voice note or a document in a private message, and a photo or a sticker in a comment,
**are not stored by PlanVortex**. They stay on the network, and `files_urls` says where each one is.
When an entry has a `url`, load it directly; when it has none (every WhatsApp and Telegram file, a
LinkedIn image, a Bluesky video) or the `url` stopped loading, ask PlanVortex for it:

```ts
const file = await pv.messages.downloadFile(orgId, accountId, message._id, 0);
// or: await pv.comments.downloadFile(orgId, comment._id, 0);
console.log(file.contentType, file.fileName, file.data.byteLength);
```

The network decides how long a file lives: WhatsApp lets go of one 7 days after it arrived, and from
then on the answer is error 1515. A `disposition` of `"attachment"` is a document somebody outside
the business sent: don't render it inside your own pages.

## Connecting a social account

**An app cannot connect one.** Authorizing Instagram is an OAuth flow with a person in front of it,
so app credentials are refused (error 519) by every endpoint of this flow. What an app does instead
is mint a fifteen-minute token, hand it to its user, and wait for them to come back. Your
`client_secret` never leaves your server.

```ts
// On your server, when your user asks to connect a social account:
const connect = await pv.organizations.createConnectToken(orgId, {
    // Must be one of the app's registered redirect_urls, or you get error 532.
    redirect_uri: "https://your-app.example/done",
});

response.redirect(connect.url); // PlanVortex takes over, and returns them to your redirect_uri
```

`connect.url` is the hosted path: PlanVortex asks which network, runs the OAuth, and shows the
person which accounts to enable.

**To show your own network buttons**, mint one token per button with `social_network` and redirect
to its `url`: the person goes straight to that network. Do not build the buttons from
`connectLinks()` with the bare token. The network sends the person back to PlanVortex, and that
return only finds the token when they came in through `connect.url`.

Three things that surprise everyone:

- **A network that cannot be connected right now simply does not appear** in `connectLinks()`. That
  is an answer, not a failure — Discord in an organization that has not saved its own bot
  credentials, for instance.
- **The network sends the user back to PlanVortex, not to you.** Its `redirect_uri` has to be
  registered in the network's own app settings, so it can never be a URL of yours. Where _your_ user
  ends up afterwards is the `redirect_uri` you passed to `createConnectToken`.
- **A connected account is not an enabled account.** One authorization can produce several — a
  Facebook user with four pages — and none of them takes a plan slot or publishes until it is
  enabled. That is also the step that answers 706 when the plan is full.

### Your own account picker

With `account_selection: "integrator"` the screen where the person picks which accounts to enable
is yours. The `url` is the network's own authorization page, and when the person finishes they land
on your `redirect_uri` with `?connect_session=…&social_network=…`, without seeing anything of
PlanVortex on the way:

```ts
const connect = await pv.organizations.createConnectToken(orgId, {
    social_network: "facebook", // required in this mode, the network buttons are yours too
    redirect_uri: "https://your-app.example/pick",
    account_selection: "integrator",
});
// Store connect.connect_session with your user's session, then send them off:
response.redirect(connect.url);

// Later, on https://your-app.example/pick?connect_session=…&social_network=facebook
const session = await pv.accounts.getConnectSession(orgId, connectSession);
// Show session.accounts. `accounts_limit - accounts_used` more fit in the plan, and an account
// with `already_enabled: true` is a reconnection that takes no slot.
const enabled = await pv.accounts.confirmConnectSession(orgId, session._id, chosenIds);
```

- **Compare the `connect_session` that comes back** with the one you stored. That is what stops a
  session somebody else started from landing in your user's browser.
- **If an `error` comes back with it**, the connection did not finish: `access_denied` when the
  person cancelled, `no_accounts` when the network returned none, `connect_failed` together with
  `error_code`. The session is still open, and the same link can be tried again.
- **Confirming is all or nothing.** If the new accounts do not fit in the plan you get error 706
  with `{ limit, used, requested }` and none is enabled. Send an empty list if they picked none.
- **Only the app that minted the token can read the session**, and it lives thirty minutes once the
  person is back. Anything else answers 551.
- **Telegram cannot use this mode** (error 550): its link opens a chat that never comes back to the
  browser. On WhatsApp the `url` is still a PlanVortex page with one button, because Meta's popup
  only opens on our domain; the picker after it is yours.

A complete, runnable version of both paths is in [examples/connect-flow.ts](examples/connect-flow.ts).

## Webhooks

PlanVortex `POST`s to your app's `webhook_url` when something happens. **The body is an array of
changes**, and each one carries `field` telling you what it is.

```ts
import express from "express";
import { planvortexWebhooks, isCommentChange, isMessageChange } from "planvortex/webhooks";

const app = express();

app.post(
    "/webhooks/planvortex",
    planvortexWebhooks({
        secret: process.env.PLANVORTEX_CLIENT_SECRET!,
        onChanges: async (changes) => {
            for (const change of changes) {
                if (isCommentChange(change)) await moderate(change.commentObj);
                if (isMessageChange(change)) await reply(change.messageObj);
            }
        },
    }),
);
```

No `express.raw()` is needed in front: if nothing has parsed the body yet, the middleware reads the
stream itself. It answers 200 when your handler returns, 401 when the signature does not match, 400
when the body is not what it should be, and 500 when your handler throws.

Outside Express — Hono, Fastify, a Next route handler — use the framework-agnostic function:

```ts
import { handleWebhookRequest } from "planvortex/webhooks";

const changes = handleWebhookRequest({
    body: await request.text(), // the RAW body
    headers: request.headers, // a Headers or a plain object
    secret: process.env.PLANVORTEX_CLIENT_SECRET!,
});
```

Both throw `WebhookSignatureError` when the signature is missing or wrong, and `WebhookBodyError`
when the body is not raw bytes, not JSON, or not an array. If you only want the check,
`verifyWebhookSignature({payload, signature, secret})` returns a boolean and never throws on a
malformed signature.

### The events

| `field`                | What happened                                            | Where the payload is          |
| ---------------------- | -------------------------------------------------------- | ----------------------------- |
| `new_account`          | An account was connected                                 | —                             |
| `change_state_account` | An account changed state: broke, refreshed, disconnected | —                             |
| `publication_published`| A publication went out to the network                    | `id_publication`, `external_identifier` |
| `publication_failed`   | A publication could not be published                     | `id_publication`, `error`     |
| `messages`             | A message came in                                        | `messageObj`                  |
| `messaging_postbacks`  | The contact pressed a button or a quick reply            | `messageObj`                  |
| `messaging_seen`       | The contact read the conversation                        | `messageObj`, when we have it |
| `messaging_error`      | The network refused a message you sent                   | `messageObj.message_errors`   |
| `comments`             | A comment came in                                        | `commentObj`                  |
| `integration_error`    | An integration stopped working                           | `provider`, `error_code`      |
| `ai_plan_generated`    | An AI plan finished and is ready to review               | `id_ai_plan`, `warnings`      |
| `ai_plan_failed`       | An AI plan gave up                                       | `id_ai_plan`, `error`         |

`isAccountStateChange`, `isPublicationChange`, `isMessageChange`, `isCommentChange`,
`isIntegrationErrorChange` and `isAiPlanChange` narrow a change to its own type. `isTestChange`
tells a test sent from «Test webhook» in the dashboard (`test: true`) from a real event. Use them rather than a `switch`: the union carries a member for the
`field`s this version does not know yet — the list grows — and TypeScript cannot rule that one out
of a `case`.

Two things about the payload that are easy to get wrong. An **integration** change and an **AI
plan** change carry neither `id_account` nor `social_network`, because both hang off the
organization. And
`messageObj` arrives **populated**: `contact_id`, `from_contact_id` and `message_options.files`
carry whole objects rather than identifiers, which is what `messageContact`, `messageContactId`,
`messageDirection` and `messageFiles` are for.

**Meta repeats deliveries**, and PlanVortex does not retry a failed one. Deduplicate on
`commentObj.external_id`, and if your work is slow, queue it and return.

## Errors

```ts
import { PlanVortex, PlanLimitError, PlanVortexError } from "planvortex";

try {
    await pv.publications.create(orgId, accountId, { social_network: "instagram", text: "..." });
} catch (error) {
    if (error instanceof PlanLimitError) {
        // Plan quota exhausted (codes 1300-1408). Retrying will not help.
    } else if (error instanceof PlanVortexError) {
        console.error(error.code, error.message, error.data, error.status);
    }
}
```

The class you catch comes from the **range** the code falls in. There is no separate list to keep:
the same ranges are published in the API documentation, and `PLANVORTEX_ERROR_RANGES` exports them
if you would rather branch on `error.family`.

| Codes                | What went wrong                                                                      | Class               |
| -------------------- | ------------------------------------------------------------------------------------ | ------------------- |
| 500-557              | Authentication, tokens, permissions, client apps                                     | `AuthError`         |
| 601-612              | Users                                                                                | `UserError`         |
| 700-718, 2700-2799   | Social accounts: disconnected, revoked, paused, no slot left, a Discord setup        | `AccountError`      |
| 800-815              | Files: format, size, the AI mark, the library filters, the daily upload limit (815)  | `FileError`         |
| 900-996              | Publications, every per-network limit, the two rate brakes, Slack and Pinterest      | `PublicationError`  |
| 1000-1003            | General                                                                              | `PlanVortexError`   |
| 1100-1111            | Organizations                                                                        | `OrganizationError` |
| 1200-1207            | Roles                                                                                | `PlanVortexError`   |
| 1300-1311, 1400-1408 | Plan quota exhausted, at client and organization level                               | `PlanLimitError`    |
| 1500-1518            | Messaging                                                                            | `MessagingError`    |
| 1600-1601            | Contacts                                                                             | `ContactError`      |
| 1900-1906            | Payments                                                                             | `PlanVortexError`   |
| 2000-2099            | Products                                                                             | `ProductError`      |
| 2100-2199            | AI plans                                                                             | `AiPlanError`       |
| 2200-2299            | Integrations                                                                         | `IntegrationError`  |
| 2500-2599            | Publication fields: visibility, made for kids, TikTok settings, an expired file      | `PublicationError`  |
| 2600-2699            | Comments: an account with no inbox (a LinkedIn profile, TikTok without comments on)  | `PublicationError`  |
| 2800-2899            | TikTok comments: turn them on again (2804), TikTok throttling (2805)                 | `PublicationError`  |

A code outside every range — the catalogue grows — arrives as the base `PlanVortexError` with its
`code` and `message` untouched, never swallowed and never renamed. And when the failure never got a
code from the server, `error.code` is **0** and `error.family` says which kind it was: `connection`
(the request never completed), `oauth` (the token exchange itself was rejected, a
`PlanVortexAuthenticationError`), `config` (this package complaining about how it was constructed),
`http` (a status with no PlanVortex body, typically a proxy) or `webhook`.

Three codes deserve their own mention: **516** is "this needs a paid plan" (on the free plan, the X
inbox, message templates and writing to someone first; `data.social_network` or `data.reason` says
which), **515** is the free plan's monthly replies running out, and **519** is "an app cannot do
this", which is the whole account-connection flow.

What the core does on your behalf: exchanges your credentials at `POST /oauth/token` and caches the
token, refreshes it a minute before it expires, collapses concurrent calls into a **single** token
request, retries 429/502/503/504 and network failures with exponential backoff and jitter, honours
`Retry-After`, and turns every error body into a typed class. It never retries a domain error, and
it never repeats a `POST` that reached the server.

## Six things to know before you write any code

**Classify errors by `code`, never by the HTTP status.** Every domain error travels with HTTP 400 —
an expired token, a disconnected account, an exhausted plan quota and a text that is too long are
all 400. Only error 520 (permissions) answers 401. An `if (res.status === 401) refresh()` is a silent
bug: the token errors, 501 and 522, arrive inside a 400.

**An app cannot connect social accounts.** Authorizing Instagram is an OAuth flow with a person in
front of it, so those endpoints refuse app credentials. Your server issues a temporal connect token,
your end user completes the flow with it, and the account lands in your organization.

**A publication that does not fit the network is not an error.** It is stored with
`state: "withErrors"` and the reason in `publication_errors` — which is an **array**. Check the
state; a `try/catch` will not tell you.

**`upload.public_path` expires.** It is a signed URL, not a permanent link: identical within the
same hour, gone afterwards. Do not store it in your database — ask for the upload again.

**Some fields arrive populated and some arrive as identifiers, and it depends on the operation.**
`publication.id_account` is resolved when you read one publication and a string in the listing;
`comment.id_account` and `comment.id_publication` are the other way round — resolved in the inbox
and strings everywhere else; a message's contact and files are resolved in the listing and in the
webhook. The types say `string | object` because both really happen, and there are helpers so you
do not write the `typeof` yourself: `accountId`, `account`, `publicationId`, `publication`,
`messageContact`, `messageContactId`, `messageFiles`.

**A webhook signature is computed over the raw body.** Not over a re-serialized copy of the parsed
JSON: the bytes differ and the signature never matches. Either let `planvortexWebhooks()` read the
stream, or put `express.raw({ type: "application/json" })` in front of that one route. A global
`express.json()` is what breaks it, and it breaks it silently.

## Guides

Longer write-ups on planvortex.com:

- [Publishing to social media from Node.js without building one integration per network](https://planvortex.com/en/resources/publish-social-media-node-js)
- [Meta access token expired? Why it lasts 60 days and how to refresh it](https://planvortex.com/en/resources/meta-access-token-expiry)
- [Character limits across social APIs: .length lies, and it lies both ways](https://planvortex.com/en/resources/social-media-character-limits)
- [How much does it cost to post on X with the API in 2026](https://planvortex.com/en/resources/x-api-pricing-2026)
- [Is the LinkedIn API free? Pricing and posting access in 2026](https://planvortex.com/en/resources/linkedin-api-pricing-access)
- [All articles](https://planvortex.com/en/resources)

## Development

```bash
npm install
npm run build        # dual ESM + CJS with both sets of types
npm test             # no network, no credentials
npm run typecheck
npm run lint
npm run docs         # the TypeDoc reference, into docs/
npm run generate     # refresh the OpenAPI copy from PlanVortexHome and regenerate the types
npm run check:exports  # publint + arethetypeswrong
npm run test:live    # against a real PlanVortex; needs .env.live, and skips itself without it
```

Every example runs as it is — `npx tsx examples/publish.ts` — against whatever
`PLANVORTEX_BASE_URL` points at. Point it at a local stack while you try things: the two that write
in public, publishing for real and replying to a comment, are behind their own environment
variables and do nothing without them.

## License

MIT
