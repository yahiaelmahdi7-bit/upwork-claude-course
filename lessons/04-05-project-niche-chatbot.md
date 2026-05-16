# 4.5 — Project 5: A niche AI chatbot trained on a knowledge base

## Why this matters

"Build me an AI chatbot for my [business / website / docs]" is one of the hottest job categories on Upwork in 2026. Most freelancers approach it wrong — they try to fine-tune models or set up complex infrastructure. The simple, correct approach is **retrieval-augmented generation (RAG)**: stuff the client's content into a vector index, and have the chatbot retrieve the relevant chunks before answering. With Claude + a managed vector DB, this is a 1-day build for $500-$1500. The infrastructure is boring now, which means you can build fast and charge well.

## What you'll learn

RAG demystified, the 4-component architecture you'll use on every chatbot job, a worked example using a client's docs, how to ship it as an embeddable widget, and the pricing tiers that work.

## The lesson

### What RAG is in 60 seconds

Without RAG, you ask a chatbot "what's our refund policy?" and it makes something up.

With RAG, before answering, the chatbot:

1. Takes your question and converts it to a "vector" (a list of numbers representing meaning).
2. Searches a database of your content (also stored as vectors) for the most similar chunks.
3. Retrieves the top 3-5 chunks (usually a paragraph or two each).
4. Sends them to the LLM along with your question: "Given these passages from our docs, answer the user's question."
5. LLM produces an answer grounded in the actual content.

That's it. No fine-tuning. No model retraining. The whole thing runs on existing infrastructure.

### The 4 components

**1. Content source.** What you're indexing. Docs, FAQ, website pages, PDFs, transcripts. For a website, you scrape every page.

**2. Vector index.** A database that stores embeddings (the vector form of your content). Options:
- **Pinecone Starter (free)** — managed, simple, and as of 2026 the free tier includes 2 GB storage, up to 5 indexes, *plus* 5M embedding tokens/month and 500 rerank calls/month using their bundled inference models (`llama-text-embed-v2`, `multilingual-e5-large`, `sparse-english-v0` for embeddings; their rerank model). This means a small client project can run end-to-end on Pinecone alone with no separate embedding provider. Verified at `pinecone.io/pricing` 2026-05-15. Next tier ("Builder") is $20/mo flat.
- **Supabase pgvector** — Postgres with vector support, low cost. Better when the client already uses Postgres or you want vectors in a SQL database alongside structured data.
- **Local files** (for small corpora — under 10,000 chunks). LangChain or LlamaIndex with a JSON file. Zero cost, zero infrastructure, but no concurrent access.

**3. The retrieval + generation logic.** Code that takes a question, queries the index, sends to LLM, returns answer.

**4. The interface.** Where the client's users interact with it. Options:
- A standalone web page (you host).
- A widget you embed in the client's site (a small `<script>` tag).
- A Slack bot, Discord bot, Intercom integration, etc.

### Worked example: FAQ chatbot for a small SaaS

The client has 60 pages of help docs and an FAQ. Customers email support with questions that are already answered in the docs, because customers don't read docs. The client wants a chatbot on their site that answers from the docs first, escalating to email only when stumped. Classic support deflection play — you've seen this job posting a hundred times.

**Step 1 — Scrape the docs.**

```
mkdir -p ~/claude-projects/clients/2026-05-saas-chatbot
cd ~/claude-projects/clients/2026-05-saas-chatbot
git init
claude
```

```
Build scrape.py that:
1. Crawls https://docs.example.com/ — follow internal links, don't go off-domain.
2. For each page, extracts the visible text (skip nav, footer).
3. Splits each page into chunks of ~500 tokens, with 50-token overlap.
4. Saves chunks to chunks.jsonl, with fields: source_url, title, chunk_text.

Use requests + bs4. Be polite — 1 req/sec.
```

Run it. You should end up with `chunks.jsonl` containing a few hundred chunks.

**Step 2 — Build the index.**

The cleanest 2026 path is to let Pinecone embed for you (their Starter tier includes embedding inference, so you don't have to provision a separate embedding provider for small jobs):

```
Build index.py that:
1. Reads chunks.jsonl.
2. Uploads each chunk to a Pinecone index configured with their `llama-text-embed-v2` integrated embedding model. Pinecone embeds the text server-side when you call upsert with raw text — no need to run embeddings locally.
3. Skips chunks already indexed (idempotent via Pinecone's metadata).

Use the PINECONE_API_KEY from .env. Use the `pinecone` Python SDK.
```

If you outgrow Pinecone's free tier (rare for client projects under a few thousand chunks), Voyage AI is the recommended dedicated embedding provider that pairs well with Claude — but verify their current pricing yourself at the time of building.

Run it. The chunks are now searchable by meaning, not just keyword.

**Step 3 — Build the chat logic.**

```
Build chat.py that:
- Accepts a question.
- Generates an embedding for the question.
- Queries the index for the top 5 chunks.
- Sends them to Claude with this system prompt: "You are a helpful support agent for [client]. Use the provided context to answer. If the context doesn't cover it, say 'I don't know — please email support@example.com.' Quote the source URL of any specific claim."
- Returns Claude's reply.

Wrap as a FastAPI app with one endpoint POST /chat. Add CORS for the client's domain.
```

Test locally: `python chat.py`, then `curl -X POST http://localhost:8000/chat -d '{"question": "how do I cancel my subscription?"}'`.

**Step 4 — Build the widget.**

A simple chat bubble in the corner of the client's site. ~150 lines of HTML + JS.

```
Build widget.html — a self-contained chat widget. It's a floating bubble in the bottom-right of the page. Click to open a chat panel. Sends questions to the chat API. Displays answers with markdown rendering. Mobile-friendly. The client embeds it with a single <script> tag.
```

Claude generates the widget. You host both the API (Vercel/Fly) and the widget script (CDN or Vercel static).

**Step 5 — Deploy and embed.**

```
vercel
```

Get a URL. Client adds `<script src="https://your-deploy.vercel.app/widget.js"></script>` to their site. Done.

### Pricing this service

Three tiers worth offering:

- **Basic** ($500-$800): scrape one site, simple FAQ chatbot, widget embed. No CMS sync, no auth.
- **Mid** ($1500-$3000): includes scheduled re-indexing (so the bot stays current), basic analytics, customization of look/voice.
- **Premium** ($5000+): integrated with the client's CRM/Intercom, escalation to human agent, multi-language, custom UI.

Start with Basic. Once you can build it in a day, raise the price. The work doesn't change — your speed does.

### Common variations

- **Document Q&A bot** (employee-facing): same architecture, gated by SSO.
- **Lead-qualifying chatbot** (marketing site): scripted flow + RAG for spec questions.
- **Voice chatbot** (call centers): wrap the above with Twilio or a voice provider.
- **Multi-source chatbot** (Notion + GDrive + website): just index multiple sources.

### Maintenance

Index drift is the big one — content changes, the bot serves stale answers. Solve with:

- Scheduled re-scraping (cron — Lesson 4.2's pattern).
- Versioned indexes (if v2 breaks, roll back to v1).

Charge a monthly retainer ($50-$200) for ongoing index maintenance.

## The build step

Build a smaller version of this for yourself. Pick a knowledge base you have access to:

- The Claude Code docs (`https://docs.claude.com/en/docs/claude-code/`).
- A long PDF you'd like to query (a textbook, a contract, a transcript).
- A blog you read regularly (scrape the archive).

Build the 4 components. Skip the widget if you want — query it from the command line. Use a local FAISS index instead of Pinecone if you want zero-config.

When it works, write it up as a portfolio project. Even better: deploy a small one for free and let people try it.

## Common traps

- **"My chatbot makes things up."** RAG isn't a perfect hallucination shield. Tighten the system prompt: "Only answer using the provided context. If unsure, say so." Lower the LLM temperature. Increase the number of chunks retrieved.
- **"It retrieves the wrong chunks."** Your chunks might be too big or too small. Try 300-500 tokens with 50-token overlap. Or rerank retrieved chunks (Voyage and Cohere offer rerankers).
- **"The widget isn't styled like the client's site."** Pass theme variables. Or let the client customize CSS. An hour on widget styling is the difference between "looks pro" and "looks like you dropped an iframe on their site and called it done."
- **"Token costs are high."** Cache embeddings (don't re-embed unchanged content). Use `claude-haiku-4-5` for the response, not `claude-sonnet-4-6` — fast and cheap for short answers. Only escalate to Sonnet for complex multi-step questions.

## Check yourself

1. What does RAG stand for, in plain words?
2. What are the 4 components of a RAG chatbot system?
3. Why is RAG cheaper than fine-tuning a model?

## Next lesson

→ [4.6 — Packaging each project: README, demo video, before/after, price tag](04-06-packaging-projects.md)
