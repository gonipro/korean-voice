# korean-voice · Korean writing-style score · AI-tone eraser

**English** | [한국어](README.md)

Give it 5 posts you wrote and it builds a baseline of **your own style** (the more posts, the better).
Then it scores a new post: how much it **sounds like you**, and how much it **sounds like AI**.
It points out the AI-sounding sentences and rewrites them **in your voice**.

This tool is for **Korean** text. It reads Korean sentence endings and rhythm, which English style checkers do not cover.

<p align="center"><img src="docs/example-1.png" alt="Two posts on the same topic with their sounds-like-me and AI scores" width="48%"> <img src="docs/example-2.png" alt="AI-sounding sentences flagged with reasons" width="48%"></p>

The numbers in the images are real results from the posts in [`examples/`](examples) (written for a made-up person). The text in the images is Korean.

> ### No coding needed. Just tell Claude:
> **"Install the skill from github.com/gonipro/korean-voice and build my writing-style baseline from my posts."**
>
> It starts working with 5 posts. If you have years of blog or Threads posts, adding more makes it more accurate.

## Two ways to use it

### 1. Try it without installing (easiest)
1. Open [PROMPT.en.md](PROMPT.en.md) and copy everything in the box.
2. Paste it into the AI you already use (Claude, ChatGPT, Gemini).
3. Paste 5 Korean posts you wrote yourself.

The AI counts by eye, so the scores are rough. Your posts are sent to that AI service.

### 2. Use it as a Claude Code skill
Tell Claude:
> "Install the skill from github.com/gonipro/korean-voice and build my writing-style baseline from my posts."

[`skills/korean-voice/SKILL.md`](skills/korean-voice/SKILL.md) is the instruction sheet for Claude. It builds the baseline, scores new posts and rewrites them in your voice.
Scores are calculated on your own computer, so the same post always gets the same number.

## Why I made it

I have been blogging since 2007, as a sports reporter and later as a fitness creator.
When I started writing with AI, everything began to sound the same: "다양한" (various), "효과적으로" (effectively), "도움이 되셨기를" (hope this helped).
There was no tool that measured the feel of Korean writing, so I built one with an AI team, even though I am not a developer.
The AI writes the code. People who write for a living decide what is right.

— Gowoon · [GoniPro](https://gonipro.app)

## What it measures (first version)

| What | Example |
|---|---|
| **Sentence endings** | How often you end with ~다 / ~음·됨·임 / ~요 / ~습니다 / casual (~어·~지) |
| **Sentence rhythm** | Average length, how much it varies, share of short sentences |
| **AI-sounding phrases** | "해 보세요" (try it), "결론적으로" (in conclusion), "다양한" (various), "도움이 되셨기를" (hope this helped) |
| **First person** | How often 나·내가·저는 (I, me) appear |

## Example

A baseline built from five everyday posts (a made-up person, `examples/samples`), then two drafts on the same weekend camping trip:

```
Written in my voice            Sounds like AI
Sounds like me  84             Sounds like me  23
AI score        14             AI score        81
                               Sentences worth fixing
                                 1. 주말에는 다양한 활동을 통해 효과적으로 휴식을 취하는 것이 중요합니다.
                                    → 다양한 · 효과적·효율적 · 중요합니다·핵심은
```

## The Korean AI-phrase dictionary

This is the heart of the repo. [`data/ai-tells.json`](data/ai-tells.json) collects Korean phrases that show up a lot in AI writing, each with an example and the reason it reads as AI.

Anyone can add to it. Editors, Korean teachers, translators and copywriters spot these better than developers do. [Report a phrase](../../issues/new/choose) by filling in a few boxes, no code needed. Your name and field go into the dictionary with it. See [CONTRIBUTING.md](CONTRIBUTING.md) (Korean).

## Run it yourself (for developers)

You only need Node.js 18 or later. Nothing to install, no internet. Your posts never leave your computer.

```bash
# 1) Build your baseline (5 to 10 of your posts)
node scripts/kv.mjs profile my-samples/*.txt > my-voice.json

# 2) Score a new post
node scripts/kv.mjs score my-voice.json new-post.txt

# Output as JSON
node scripts/kv.mjs score my-voice.json new-post.txt --json
```

Try it with the examples:

```bash
node scripts/kv.mjs profile examples/samples/*.txt > examples/my-voice.json
node scripts/kv.mjs score examples/my-voice.json examples/draft_ai.txt
```

## Good to know

- The score shows **how close a post is to your own style**. It does not predict views or comments.
- **It only uses a baseline built from your own writing. It is not for copying someone else's style.** If you feed it another writer's posts or ask it to "write like author X", it politely declines and suggests using your own posts.
- **The best material is what you typed to an AI.** Export your data from ChatGPT or Claude, and it keeps only your own lines and drops the AI's replies (`scripts/from-chats.mjs`; KakaoTalk chat exports work too).
- A blog URL is only extra material. A URL alone cannot prove you wrote it, so it never builds a baseline from blog posts alone.
- Keep channels separate (Threads with Threads, blog with blog) for a more accurate baseline.

---

Made by Gowoon ([@plz_no_rain](https://www.threads.com/@plz_no_rain)) · [GoniPro](https://gonipro.app)

MIT License · © GoniPro
