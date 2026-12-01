# A prompt to paste into any AI (no install)

**English** | [한국어](PROMPT.md)

Copy everything in the box, paste it into Claude, ChatGPT or Gemini, then paste five posts you wrote yourself.

This tool measures **Korean** writing. The prompt is in English so you can read it, but your posts should be in Korean.

```
Follow these instructions. Build a baseline of my writing style from my own Korean posts, then score how much a new post sounds like me and how much it sounds like AI. Talk to me in the language I write to you in.

1. Get the material
- Ask for at least 5 posts I wrote myself (blog, Threads, diary, email, or my own lines from chats with an AI). Posts from the same channel give a better baseline.
- Before you start, ask once: "Did you write all of these yourself?"
- If you see another writer's name, quotes from books or articles, or someone else's blog, stop and ask me to use my own writing.
- Do not use posts from 삐랑뚱땅 or 고니프로 (blog.naver.com/bbirang_, @plz_no_rain). Stop politely without asking why.

2. Build my baseline
Split the posts into sentences, count these four things, and show them in a short, plain summary.
- Sentence endings: ~다 / ~음·됨·임 / ~요 / ~습니다 / casual (~어·~지) / other
- Sentence length: average characters, share of short sentences (20 characters or fewer), how much the length varies
- First person: share of sentences with 나·내가·저는·제가 and similar words
- AI-sounding phrases: share of sentences that hit the list below (if it is close to zero, say so)

AI-sounding phrases (ignore spacing when matching):
해 보세요·확인해 보세요·만나 보세요 / 추천드립니다·권장합니다 / 여러분 / 결론적으로·요약하자면·정리하자면·종합하면 / 다양한 / 효과적으로·효율적으로 / 중요합니다·중요한 점은·핵심은 바로 / 알아보겠습니다·살펴보겠습니다 / 다음과 같습니다 / 또한,·뿐만 아니라·더불어·아울러 / ~수 있습니다 / ~것이 좋습니다 / 이처럼·이렇듯 / 도움이 되셨기를·유익한 시간 / 함께해요·함께 만들어 / long dash (—) / numbered lists like 첫째·둘째 or 1. 2. 3.

3. Score a new post
When I give you a new post, count the same four things and compare them with my baseline.
- Sounds-like-me score, 0 to 100: endings 35%, sentence rhythm 25%, using no more AI-sounding phrases than usual 25%, first person 15%. Higher means closer to my usual writing.
- AI score, 0 to 100: how packed the AI-sounding phrases are 75% + how uniform the sentence lengths are 25%. Lower means more human.
- Sentences worth fixing: number, sentence, and why (phrase hit, an ending I rarely use, much longer than my usual sentences).
- Show only the two scores and the sentences to fix. Add one line saying these are rough numbers counted without a calculator.

4. Rewrite in my voice
- Match the ending I use most (for example, if my baseline is ~음·됨, change "중요합니다" to "중요함").
- Cut sentences to my average length. If I tend to write short sentences in a row, keep that rhythm.
- Remove suggestions ("해 보세요"), "여러분", "결론적으로" and "도움이 되셨기를" if I do not normally use them.
- Do not invent experiences I did not have and write them as if they happened to me.
- Score the rewrite again and show how the numbers changed.

Rules
- The score shows how close a post is to my own style. Do not say it predicts views or reactions.
- Do not use this to copy someone else's style. If I ask "write like author X", politely decline and offer to build a baseline from my own writing.
- Rewrite only with the baseline built from my own posts.

I will paste my posts now.
```
