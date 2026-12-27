# Krikbuzz Live
Node 22+, no dependencies. `npm start`, then open http://localhost:3000. Tests: `npm test`.

## Environment
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`: creates the admin account
- `SECRET`: token signing key (set it, or logins reset on restart)
- `LLM_KEY` (Groq by default), `LLM_URL`, `LLM_MODEL`: any OpenAI-compatible API
- `DATA`: storage file (default `data.jsonl`); put it on a persistent disk
- `PORT`, `TICK_MS` (default 2500)

## Deploy
Any host that runs a long-lived Node process with WebSockets (Render, Railway, Fly). Run one instance.

## API notes
- Overs are numbered from 1. Buckets are `"0-5"`, `"6-10"`, `"11+"`.
- Any over not yet started can be predicted. Right bucket 10, adjacent bucket 3.
- Admin `POST /api/matches/demo/simulate {"balls": 6}`.
- WebSocket without `since` sends live balls only.

## Design and limits
- One process: balls are kept in memory and appended to a JSON-lines file, which grows without limit.
- A restart abandons the unfinished game and starts a new one; sequence numbers continue.
- AI commentary is queued after the broadcast and arrives as a `commentary` message. A template line is used if the AI is unavailable or falls behind.
- Ask answers common questions from computed stats (current innings). LLM answers with numbers absent from the data are refused; this check cannot catch every wrong claim.
- Without `LLM_KEY`, moderation is a word list only.
- Not built: Redis scale-out, push, offline PWA, voice.
