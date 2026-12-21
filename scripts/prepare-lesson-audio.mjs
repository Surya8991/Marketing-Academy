import { readFileSync, mkdirSync, writeFileSync, renameSync } from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { parseArgs } from "node:util";
import { scriptFor } from "./lesson-speech.mjs";

const { canonicalLessonId, flatLessons } = createRequire(import.meta.url)("../src/lib/curriculum.ts");
const root = "scratch/lesson-audio";
const { values: { category } } = parseArgs({ options: { category: { type: "string" } } });
const jobs = new Map();
for (const lesson of flatLessons()) {
  if (!lesson.sourceCategory) jobs.set(canonicalLessonId(lesson.categorySlug, lesson), lesson.title);
}
for (const lesson of flatLessons()) {
  const key = canonicalLessonId(lesson.categorySlug,lesson);
  if (!jobs.has(key)) throw Error("No canonical lesson for " + key);
}
const selected = [...jobs].filter(([key]) => category === undefined || key.split("/")[0] === category);
if (!selected.length) throw Error("Unknown or empty canonical category: " + category);
let count = 0, words = 0;
const errors = [];
const queue = [];
for (const [key,title] of selected) {
  try {
    const source = readFileSync("src/content/" + key + ".mdx","utf8").replace(/\r\n?/g,"\n");
    const sourceHash = createHash("sha256").update(source).digest("hex");
    const script = scriptFor(source, title);
    if (script.length < 8 || !script[0].chapter || script.some(p => /https?:\/\/|from undefined\.|object Object|lessonMeta|ResourceList/.test(p.text))) {
      throw Error("Inspect invalid passages: " + script.filter(p=>/https?:\/\/|undefined|object Object|lessonMeta|ResourceList/.test(p.text)).map(p=>p.text).join(", "));
    }
    count += script.length;
    words += script.reduce((sum,p)=>sum+p.text.split(/\s+/).length,0);
    queue.push({key,sourceHash,script});
  } catch (error) { errors.push(key + " " + error.message); }
}
console.log(queue.length,"lessons,",count,"passages,",words,"spoken words,",errors.length,"errors");
if (errors.length) {
  console.error(errors.slice(0,15));
  process.exitCode = 1;
} else {
  mkdirSync(root,{recursive:true});
  writeFileSync(root + "/queue.tmp", JSON.stringify(queue));
  renameSync(root + "/queue.tmp", root + "/queue.json");
}
