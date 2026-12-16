# FACTS: infer pack (Running AI models)

One schematic comparison of input computation with an empty cache and with an identical saved start. Vendor prices are reported list-price rules read December 16, 2026, not universal prices. The animation's ten blocks, cost units and timing are teaching examples.

## Bibliographic basis

- [O-PC] OpenAI, Prompt caching API guide. Read December 16, 2026; no update date shown. Numeric key/value states, exact rendered prefix, machine routing, organization isolation, input prices, minimum lengths and lifetimes.
- [A-PC] Anthropic, Prompt caching API guide. Read December 16, 2026; no update date shown. Exact segments, organization isolation and cache lifetimes.
- [A-PRICE] Anthropic, Pricing. Read December 16, 2026; no update date shown. Read and write multipliers by model and lifetime.
- [A-APP] Anthropic, application prompt-caching documentation. Read December 16, 2026. The app sends the entire context again each turn; the model has no memory between requests.
- [A-BLOG] Anthropic, Lessons from building a coding assistant: Prompt caching is everything, April 30, 2026. Any change anywhere in the prefix invalidates everything after it.
- [TRANS] Vaswani et al., Attention Is All You Need, arXiv 1706.03762, version 7, August 2, 2023. Causal attention looks backward; key and value vectors at each layer.
- [VLLM] vLLM, Automatic Prefix Caching design, June 23, 2026. Cache blocks depend on their tokens and all preceding tokens.
- [OR26] OpenRouter, State of AI 2026, December 8, 2026. Global marketplace data, not a US-only sample. October agentic request size and the 2026 cached share of paid input.

## General visual conventions

| On screen / behavior | Meaning and limit |
|---|---|
| Navy and blue structure; amber computed slots; teal reused slots; coral cost gap | FLAT.C Night lab palette. These are categorical states, not measured hardware colors. Only the difference is highlighted. |
| Motion | Two copies share one layout and the same 16-second comparison clock. Only the labelled cache setting differs. The scans and dependent meters are the mechanism and its result; timing does not measure latency. |
| Blocks and slots | Ten blocks stand for thousands of tokens. One slot per token stands for keys and values at every attention layer. Empty outlines are present from the first frame. |
| Cost | Example units: ten computed blocks cost 10; nine reads at 0.1 plus one computed block cost 1.9. Write fees and output charges are omitted. The first row illustrates base input computation, not a complete first-request bill. |
| Labels | 1280 by 720 design frame; 36 px minimum text, 44 px title. Turning labels off hides title, current stage and bottom notes, while depicted cost values, settings, groups and state legend stay. Complete shorter annotations accommodate wider fonts. |

## Why is the second AI request cheaper?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| I001 | Every turn the app re-sends instructions, tools, history and the new message; the model remembers nothing between requests. | [A-APP]. Display order is schematic, not an API ordering specification. |
| I002 | Reading computes a key vector and value vector for every token at every attention layer. Saved keys and values are numbers, not text. | [TRANS], [O-PC], [A-PC]. One small slot stands for all layers. |
| I003 | Each token looks only backward. Reuse requires exactly the same tokens from token one; similar prompts do not count. Any change anywhere in the prefix invalidates everything after it. | [TRANS], [VLLM], [O-PC], [A-BLOG] (April 30, 2026). |
| I004 | The provider reuses the saved prefix instead of recomputing it. Output is never cached; the answer is generated afresh. Caching is not personal memory and does not change answer quality. | [O-PC], [A-APP]. The drawing shows input only, with no answer panel. |
| I005 | On most Anthropic and OpenAI models, cache reads cost 0.1x base input. | [A-PRICE], [O-PC]. Vendor-reported, read December 16, 2026. Model-specific lower rates exist; this is not universal. |
| I006 | Writing can cost more: Anthropic 1.25x for a 5-minute cache; OpenAI 1.25x on GPT-5.6 and later for the default 30-minute cache. | [A-PRICE], [O-PC]. Vendor-reported, read December 16, 2026; longer-lived writes can cost more. |
| I007 | Caches last minutes to hours: Anthropic defaults to 5 minutes; OpenAI GPT-5.6 and later defaults to at least 30 minutes. | [A-PC], [O-PC]. Vendor-reported, read December 16, 2026; longer options exist. |
| I008 | Anthropic and OpenAI never share caches across organizations. | [A-PC], [O-PC], read December 16, 2026. This does not promise anything beyond cache isolation. |
| I009 | OpenRouter reports that the cached share of paid input rose from 28% to 85% during 2026. | [OR26], December 8, 2026; global marketplace data, January to November 2026, not all AI usage. |
| I010 | October 2026 agentic requests averaged 86,200 tokens, about 24 times a human request. | [OR26], December 8, 2026; global marketplace data, descriptive rather than causal. |
| I011 | An exact match does not guarantee a hit: saved states live on particular machines and routing can miss them. | [O-PC], read December 16, 2026. Scan speed is a teaching choice, not a latency promise. |
| I012 | Caching does not always save money. Writes can cost more, and OpenAI GPT-5.6 and later requires at least 1,024 input tokens. | [O-PC], [A-PRICE]. Vendor-reported, read December 16, 2026; thresholds vary by model. |
| I013 | Two ten-block rows have the same nine-block start (instructions, tools, history) plus a distinct new-message chip. Brackets span each group. One cache is empty; one holds that start. | Authored schematic based on I001-I004. Ten blocks stand for thousands of tokens; one slot per token stands for keys and values at every layer. These are successive requests compared on one teaching clock. |
| I014 | First row computes all ten slots amber and reaches 10 input units; second reuses nine slots teal at 0.1 each, computes one amber at 1, and stops at 1.9. | Arithmetic on the example rate in I005: 9 x 0.1 + 1 = 1.9, about a fifth of 10. Example units omit writes and output. Same layout, one clock, only cache setting differs. The growing coral interval on the first meter marks the difference; its caption is below the second meter. |

## Bibliography URLs

The source links below identify the bibliography above. They are not part of the public excerpts.

- [O-PC] https://developers.openai.com/api/docs/guides/prompt-caching
- [A-PC] https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- [A-PRICE] https://platform.claude.com/docs/en/about-claude/pricing
- [A-APP] https://code.claude.com/docs/en/prompt-caching
- [A-BLOG] https://claude.dev/blog/lessons-from-building-claude-code-prompt-caching-is-everything
- [TRANS] https://arxiv.org/abs/1706.03762
- [VLLM] https://docs.vllm.ai/en/latest/design/prefix_caching.html
- [OR26] https://openrouter.ai/data/newsletter/state-of-ai-2026
