# Media & Moments

The public archive is driven by `src/data/media-items.ts`. A record is visible
only when it is published, rights-confirmed, complete, linked to its original
source and paired with an approved local poster.

`SHOW_MEDIA` activates with one safe public record. The Homepage carousel uses a
stricter threshold: at least six public records including one featured item.
Drafts, rejected imports, rights-unconfirmed records and incomplete records are
always excluded.

## Current source mode

The current collection uses `MANUAL_APPROVED` records from the client's official
website and videos embedded by its official gallery. A visit is described as a
visit; endorsement wording is reserved for explicitly approved recorded context.

## Future official-account adapters

`media-adapter.ts` provides a source-neutral API boundary for Instagram,
YouTube and TikTok. Before `API_SYNC` is enabled, the client must provide the
official account identifiers and the server-side credentials documented in
`.env.example`. Never expose access tokens through `NEXT_PUBLIC_` variables.
Imported records must remain moderation candidates until title, context, rights,
poster and original-post URL are approved.
