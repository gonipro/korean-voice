#!/usr/bin/env node
// korean-voice · AI 대화 기록에서 "내가 쓴 말"만 뽑아 문체 재료 만들기
// © 고니프로 (gonipro.app) · MIT License
//
// 왜: AI랑 나눈 대화에서 내가 직접 친 말은 남이 대신 쓸 수 없는 "진짜 내 말투"예요.
//     블로그 주소만 받아서는 본인 글인지 알 수 없지만, 내 계정에서 내보낸 대화 기록의 '내 말'은 내 것이에요.
//
// 사용법
//   node scripts/from-chats.mjs 내보낸파일.json [더 많은 파일...] --out my-samples
//   → my-samples/chat-01.txt, chat-02.txt ... (내 말만, 한 파일에 약 1,500자씩 묶음)
//
// 지원: 챗GPT 데이터 내보내기(conversations.json), 클로드 데이터 내보내기(conversations.json),
//       그 밖에 role/sender/author 가 user·human 인 JSON, 카카오톡 대화 내보내기(.txt, --me "내 이름")
// 빼는 것: AI 답, 너무 짧은 말(8자 미만), 붙여 넣은 긴 글·코드로 보이는 것(1,200자 넘거나 줄이 많거나 코드 기호가 많은 것), 주소.
// 글은 내 컴퓨터 밖으로 나가지 않아요.

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const outDir = args.includes("--out") ? args[args.indexOf("--out") + 1] : "my-samples";
const me = args.includes("--me") ? args[args.indexOf("--me") + 1] : "";
const files = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--out" && args[i - 1] !== "--me");
if (!files.length) { console.error("사용법: node scripts/from-chats.mjs 내보낸파일.json --out my-samples"); process.exit(1); }

const USER = /^(user|human)$/i;
const mine = [];
function walk(o) {
  if (!o || typeof o !== "object") return;
  if (Array.isArray(o)) { o.forEach(walk); return; }
  const role = (o.author && o.author.role) || o.role || o.sender || "";
  if (USER.test(String(role))) {
    let t = "";
    if (o.content && Array.isArray(o.content.parts)) t = o.content.parts.filter(x => typeof x === "string").join("\n");
    else if (typeof o.text === "string") t = o.text;
    else if (typeof o.content === "string") t = o.content;
    else if (Array.isArray(o.content)) t = o.content.map(x => (x && typeof x.text === "string" ? x.text : "")).join("\n");
    if (t) mine.push(t);
  }
  for (const k of Object.keys(o)) if (k !== "content" || !USER.test(String(role))) walk(o[k]);
}
function fromKakao(txt) {
  if (!me) { console.error("카카오톡 파일은 --me \"내 이름\" 을 같이 넣어 주세요"); return; }
  for (const line of txt.split(/\r?\n/)) {
    const m = line.match(/^\[([^\]]+)\]\s*\[[^\]]+\]\s*(.+)$/) || line.match(/^\d{4}[^,]*,\s*([^:]+?)\s*:\s*(.+)$/);
    if (m && m[1].trim() === me) mine.push(m[2]);
  }
}
for (const f of files) {
  const raw = fs.readFileSync(f, "utf8");
  if (/\.json$/i.test(f)) { try { walk(JSON.parse(raw)); } catch { console.error("JSON을 읽지 못했어요: " + f); } }
  else fromKakao(raw);
}
const looksPasted = t => t.length > 1200 || (t.match(/\n/g) || []).length > 12 || (t.match(/[{};=<>]/g) || []).length > 15 || /```/.test(t);
const clean = mine.map(t => t.replace(/https?:\/\/\S+/g, " ").replace(/[ \t]+/g, " ").trim())
  .filter(t => t.length >= 8 && !looksPasted(t));
if (!clean.length) { console.error("내가 쓴 말을 찾지 못했어요. 파일이 대화 내보내기 파일인지 확인해 주세요."); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
let buf = "", n = 0, total = 0;
const flush = () => { if (!buf.trim()) return; n++; fs.writeFileSync(path.join(outDir, `chat-${String(n).padStart(2, "0")}.txt`), buf.trim() + "\n"); buf = ""; };
for (const t of clean) { buf += t + "\n\n"; total += t.length; if (buf.length > 1500) flush(); }
flush();
console.log(`내가 쓴 말 ${clean.length}개(약 ${total.toLocaleString()}자)를 ${n}개 파일로 저장했어요 → ${outDir}/`);
if (n < 5) console.log("파일이 5개보다 적어요. 대화를 더 넣거나 직접 쓴 글을 보태면 기준이 더 정확해져요.");
