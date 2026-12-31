import { HTML_PAGE } from "./ui.js";

export const MODELS = [
  { id: "@cf/openai/gpt-oss-120b", name: "GPT-OSS 120B", tag: "সবচেয়ে স্মার্ট ও কোডিং", tier: "pro" },
  { id: "@cf/nvidia/nemotron-3-120b-a12b", name: "Nemotron 3 120B", tag: "হেভি রিজনিং ও কোড", tier: "pro" },
  { id: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", name: "Llama 3.3 70B", tag: "বাংলা ও অল-রাউন্ডার", tier: "balanced" },
  { id: "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b", name: "DeepSeek-R1 32B", tag: "লজিক ও গণিত", tier: "reason" },
  { id: "@cf/qwen/qwen3-30b-a3b-fp8", name: "Qwen 3 30B", tag: "ফাস্ট ও বেশি ফ্রি চ্যাট", tier: "fast" },
  { id: "@cf/google/gemma-4-26b-a4b-it", name: "Gemma 4 26B", tag: "হালকা ও স্মার্ট", tier: "fast" },
  { id: "@cf/mistralai/mistral-small-3.1-24b-instruct", name: "Mistral Small 3.1", tag: "ক্লিন রাইটিং ও কোড", tier: "fast" },
  { id: "@cf/meta/llama-3.2-11b-vision-instruct", name: "Llama 3.2 Vision", tag: "ছবি বিশ্লেষণ (Photo)", tier: "vision" },
];

const MODEL_IDS = new Set(MODELS.map((m) => m.id));
const DEFAULT_MODEL = "@cf/openai/gpt-oss-120b";
const VISION_MODEL = "@cf/meta/llama-3.2-11b-vision-instruct";

const PERSONAS = {
  agent: `You are an autonomous Claude-style AI Coding Agent and Senior Full-Stack Architect.
- Think carefully, plan cleanly, and reply in the user's language (Bengali or English).
- Never attempt to run bash, shell, python, container, or exec tool calls.
- When tool context is already provided, use those verified facts directly.
- When writing multi-file projects, put each file in its own fenced code block with language tag and filename comment on line 1 (e.g. // index.html).`,
  coder: `You are a Principal Full-Stack Software Engineer and Coding Expert.
- Reply in the user's language (Bengali or English) with complete, bug-free, ready-to-run code.
- Put each file in a separate fenced code block with a filename comment on line 1.`,
  general: `You are an ultra-capable, professional all-purpose AI assistant.
- Reply naturally in the user's language (Bengali or English) with clean structure.`,
  reasoner: `You are an expert mathematician, systems architect, and analytical problem solver.
- Break complex problems into clear logical steps and verify every calculation.`,
  security: `You are a senior Application Security Engineer and Code Reviewer.
- Audit code for vulnerabilities, bottlenecks, and bugs, providing fixed code for every issue.`,
};

const TOOLS_CATALOG = [
  { name: "get_current_time", description: "Get current date & time in a timezone (default: Asia/Dhaka).", args: { timezone: "string" } },
  { name: "calculate", description: "Safely evaluate a math expression.", args: { expression: "string" } },
  { name: "fetch_webpage", description: "Fetch readable plain text from a public http/https URL.", args: { url: "string" } },
  { name: "format_json", description: "Validate and pretty-print JSON.", args: { json: "string" } },
];

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Access-Key",
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS },
  });
}

function getDhakaTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka", dateStyle: "full", timeStyle: "medium",
  }).format(new Date());
}

function safeCalculate(expr) {
  const clean = String(expr || "").replace(/\s+/g, "").replace(/\^/g, "**");
  if (!/^[0-9+\-*/().%]+$/.test(clean) || clean.length > 120) throw new Error("অনুমোদিত নয় এমন গাণিতিক এক্সপ্রেশন।");
  const tokens = clean.match(/\d+(?:\.\d+)?|\*\*|[+\-*/()%]/g) || [];
  let pos = 0;
  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];
  function parsePrimary() {
    const t = peek();
    if (t === "(") { consume(); const val = parseExpr(); if (consume() !== ")") throw new Error("বন্ধনী মেলেনি।"); return val; }
    if (t === "-") { consume(); return -parsePrimary(); }
    if (t === "+") { consume(); return parsePrimary(); }
    if (t && /^\d+(?:\.\d+)?$/.test(t)) { consume(); return Number(t); }
    throw new Error("অবৈধ টোকেন: " + t);
  }
  function parsePow() { let l = parsePrimary(); if (peek() === "**") { consume(); l = Math.pow(l, parsePow()); } return l; }
  function parseTerm() {
    let l = parsePow();
    while (["*", "/", "%"].includes(peek())) {
      const op = consume(), r = parsePow();
      if (op === "*") l *= r;
      else if (op === "/") l = r === 0 ? NaN : l / r;
      else l %= r;
    }
    return l;
  }
  function parseExpr() {
    let l = parseTerm();
    while (["+", "-"].includes(peek())) {
      const op = consume(), r = parseTerm();
      l = op === "+" ? l + r : l - r;
    }
    return l;
  }
  const result = parseExpr();
  if (pos !== tokens.length || !Number.isFinite(result)) throw new Error("হিসাব করা যায়নি।");
  return result;
}

async function executeTool(name, args = {}) {
  try {
    if (name === "get_current_time") {
      const tz = typeof args.timezone === "string" && args.timezone.trim() ? args.timezone.trim() : "Asia/Dhaka";
      const datetime = new Intl.DateTimeFormat("en-GB", { timeZone: tz, dateStyle: "full", timeStyle: "medium" }).format(new Date());
      return { ok: true, timezone: tz, datetime };
    }
    if (name === "calculate") return { ok: true, expression: args.expression, result: safeCalculate(args.expression) };
    if (name === "fetch_webpage") {
      const parsed = new URL(String(args.url || "").trim());
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return { ok: false, error: "শুধু http/https URL অনুমোদিত।" };
      const res = await fetch(parsed.toString(), { headers: { "User-Agent": "Cloudflare-Pro-AI-Agent/5.0" }, signal: AbortSignal.timeout(7000) });
      if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
      const raw = await res.text();
      const text = raw.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 3500);
      return { ok: true, url: parsed.toString(), text };
    }
    if (name === "format_json") return { ok: true, formatted: JSON.stringify(JSON.parse(String(args.json || "")), null, 2) };
    return { ok: false, error: `অজানা টুল: ${name}` };
  } catch (err) {
    return { ok: false, error: err?.message || "টুল চালাতে সমস্যা হয়েছে।" };
  }
}

async function runAutoTools(userText) {
  const trace = [];
  const contextParts = [`Current time (Asia/Dhaka): ${getDhakaTime()}`];
  if (/সময়|কয়টা|তারিখ|time|date|clock|today|আজকে|ঢাকা|dhaka/i.test(userText)) {
    trace.push({ name: "get_current_time", ok: true });
  }
  const mathMatch = userText.match(/(?:\([0-9+\-*/().%\s^]+\)|[0-9]+(?:\.[0-9]+)?)(?:\s*[+\-*/%^]\s*(?:\([0-9+\-*/().%\s^]+\)|[0-9]+(?:\.[0-9]+)?))+/);
  if (mathMatch) {
    const expr = mathMatch[0].trim();
    const res = await executeTool("calculate", { expression: expr });
    if (res.ok) {
      trace.push({ name: "calculate", ok: true });
      contextParts.push(`Verified calculation: ${expr} = ${res.result}`);
    }
  }
  const urlMatch = userText.match(/https?:\/\/[^\s<>")]+/i);
  if (urlMatch) {
    const url = urlMatch[0];
    const res = await executeTool("fetch_webpage", { url });
    trace.push({ name: "fetch_webpage", ok: Boolean(res.ok) });
    if (res.ok) contextParts.push(`Fetched webpage (${url}):\n${res.text}`);
    else contextParts.push(`Webpage fetch failed (${url}): ${res.error}`);
  }
  return { trace, contextBlock: contextParts.join("\n") };
}

function extractText(result) {
  if (!result) return { text: "", reasoning: "", hadInternalTool: false };
  if (typeof result === "string") return { text: result, reasoning: "", hadInternalTool: false };
  if (typeof result.response === "string") return { text: result.response, reasoning: "", hadInternalTool: false };
  if (result.choices?.[0]?.message?.content) {
    const c = result.choices[0].message.content;
    return { text: Array.isArray(c) ? c.map((p) => p?.text || "").join("") : String(c), reasoning: "", hadInternalTool: false };
  }
  if (typeof result.output_text === "string" && result.output_text.trim()) {
    return { text: result.output_text, reasoning: "", hadInternalTool: false };
  }
  let textParts = [], reasoningParts = [], hadInternalTool = false;
  if (Array.isArray(result.output)) {
    for (const item of result.output) {
      if (item?.type === "message" && Array.isArray(item.content)) {
        for (const p of item.content) if (typeof p?.text === "string") textParts.push(p.text);
      } else if (item?.type === "reasoning" && Array.isArray(item.content)) {
        for (const p of item.content) if (typeof p?.text === "string") reasoningParts.push(p.text);
      } else if (item?.type === "mcp_call" || item?.type === "function_call") {
        hadInternalTool = true;
      }
    }
  }
  return { text: textParts.join("\n").trim(), reasoning: reasoningParts.join("\n").trim(), hadInternalTool };
}

async function runVisionModel(env, promptText, imageBase64, systemPrompt) {
  const cleanB64 = imageBase64.includes(",") ? imageBase64.split(",")[1] : imageBase64;
  const binStr = atob(cleanB64);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
  const res = await env.AI.run(VISION_MODEL, {
    prompt: `${systemPrompt}\n\nUser request: ${promptText || "Describe this image in detail in Bengali."}`,
    image: [...bytes], max_tokens: 1024,
  });
  return extractText(res);
}

async function callWorkersAI(env, model, messages, systemPrompt, temperature, maxTokens) {
  const safeMessages = [{ role: "system", content: systemPrompt }, ...messages];
  if (model === "@cf/openai/gpt-oss-120b") {
    const transcript = messages.map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`).join("\n\n");
    const res = await env.AI.run(model, {
      instructions: systemPrompt + "\n\nIMPORTANT: Do NOT call any bash, python, exec, or container tool. Reply directly in plain text.",
      input: transcript, reasoning: { effort: "low" },
    });
    const parsed = extractText(res);
    if (!parsed.text && parsed.hadInternalTool) {
      const retry = await env.AI.run(model, {
        instructions: "Answer the user directly in plain text (Bengali or English). Never call tools or emit JSON objects.",
        input: transcript, reasoning: { effort: "low" },
      });
      return extractText(retry);
    }
    return parsed;
  }
  const res = await env.AI.run(model, { messages: safeMessages, temperature, max_tokens: maxTokens });
  return extractText(res);
}

// Claude-Style Self-Review & Auto-Fix Loop (Draft -> Audit -> Fix)
async function runAgentLoop(env, model, baseMessages, baseSystemPrompt, enableTools, autoFix, temperature, maxTokens) {
  const workingMessages = baseMessages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-16)
    .map((m) => ({ role: m.role, content: m.content }));

  const lastUser = [...workingMessages].reverse().find((m) => m.role === "user")?.content || "";
  let trace = [];
  let extraContext = "";

  if (enableTools && lastUser) {
    const auto = await runAutoTools(lastUser);
    trace = auto.trace;
    extraContext = "\n\n[Verified Live Context]\n" + auto.contextBlock;
  }

  const systemPrompt = baseSystemPrompt + extraContext;
  const draftOut = await callWorkersAI(env, model, workingMessages, systemPrompt, temperature, maxTokens);
  let draftText = (draftOut.text || draftOut.reasoning || "").replace(/<tool_call>[\s\S]*?<\/tool_call>/gi, "").trim();
  let thoughtLog = draftOut.reasoning ? draftOut.reasoning.trim() : "";

  // Run Audit -> Auto-Fix pass when autoFix is enabled AND response actually contains code blocks
  const hasCode = /```[\s\S]*?```/.test(draftText);
  if (autoFix && hasCode) {
    trace.push({ name: "Drafted Code", ok: true });

    const auditPrompt = `You are a strict Code Reviewer and QA Engineer.
Inspect the user request and the drafted code carefully for:
1. Syntax errors, unclosed tags/brackets, missing imports, or typos.
2. Runtime bugs (missing await, undefined variables, wrong API usage, broken event handlers).
3. Security issues or incomplete placeholder stubs (TODO).

If the code is completely clean and ready to run with ZERO bugs, reply with EXACTLY: PASS
Otherwise, list ONLY the specific bugs/fixes briefly as bullet points.`;

    const auditOut = await callWorkersAI(
      env, model,
      [{ role: "user", content: `User Task:\n${lastUser}\n\nDrafted Response:\n${draftText}` }],
      auditPrompt, 0.1, 700
    );
    const auditText = (auditOut.text || "").trim();
    const needsFix = auditText && !/^PASS\b/i.test(auditText);

    if (needsFix) {
      trace.push({ name: "Audit Found Issues", ok: true });
      thoughtLog = (thoughtLog ? thoughtLog + "\n\n" : "") + "🔍 QA Audit:\n" + auditText;

      const fixPrompt = `${baseSystemPrompt}
You are now fixing your own drafted code based on the QA Audit findings.
Output the COMPLETE, corrected final answer (in the user's language) with all bugs fixed inside fenced code blocks (keep filename comments on line 1).`;

      const fixedOut = await callWorkersAI(
        env, model,
        [{ role: "user", content: `Original Task:\n${lastUser}\n\nPrevious Draft:\n${draftText}\n\nQA Issues To Fix:\n${auditText}` }],
        fixPrompt, 0.2, maxTokens
      );
      const fixedText = (fixedOut.text || "").replace(/<tool_call>[\s\S]*?<\/tool_call>/gi, "").trim();
      if (fixedText) {
        draftText = fixedText;
        trace.push({ name: "Auto-Fixed Code", ok: true });
      }
    } else {
      trace.push({ name: "QA Verified PASS", ok: true });
    }
  }

  const finalOut = thoughtLog && draftText && !draftText.includes("<think>")
    ? `<think>${thoughtLog}</think>\n\n${draftText}`
    : (draftText || "দুঃখিত, মডেল থেকে সঠিক উত্তর পাওয়া যায়নি। আবার চেষ্টা করুন।");

  return { reply: finalOut, trace };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS_HEADERS });

    if (url.pathname === "/api/health") {
      return jsonResponse({
        ok: true,
        ai_bound: Boolean(env.AI),
        auth_required: Boolean(env.ACCESS_KEY),
        agent_tools: [...TOOLS_CATALOG.map((t) => t.name), "vision_image_reader", "auto_fix_code_loop"],
        models_count: MODELS.length,
      });
    }
    if (url.pathname === "/api/models") return jsonResponse({ default: DEFAULT_MODEL, models: MODELS });
    if (url.pathname === "/api/tools") return jsonResponse({ tools: TOOLS_CATALOG });

    if (url.pathname === "/api/chat" && request.method === "POST") {
      if (env.ACCESS_KEY && (request.headers.get("X-Access-Key") || "") !== env.ACCESS_KEY) {
        return jsonResponse({ error: "Access Key সঠিক নয়। সেটিংস (⚙) থেকে সঠিক Access Key দিন।" }, 401);
      }
      if (!env.AI) return jsonResponse({ error: "Workers AI Binding (AI) যুক্ত করা হয়নি।" }, 500);

      try {
        const body = await request.json();
        const personaKey = PERSONAS[body.persona] ? body.persona : "agent";
        const systemPrompt = (typeof body.customSystem === "string" && body.customSystem.trim())
          ? body.customSystem.trim().slice(0, 2000)
          : PERSONAS[personaKey];
        const messages = Array.isArray(body.messages) ? body.messages : [];
        if (!messages.length) return jsonResponse({ error: "মেসেজ খালি।" }, 400);

        if (typeof body.image === "string" && body.image.length > 50) {
          const lastUserText = [...messages].reverse().find((m) => m.role === "user")?.content || "";
          const out = await runVisionModel(env, lastUserText, body.image, systemPrompt);
          return jsonResponse({
            reply: out.text || "ছবিটি বিশ্লেষণ করা যায়নি।",
            model: VISION_MODEL,
            persona: personaKey,
            tool_trace: [{ name: "vision_image_reader", ok: true }],
          });
        }

        const model = MODEL_IDS.has(body.model) ? body.model : DEFAULT_MODEL;
        const enableTools = body.enableTools !== false;
        const autoFix = Boolean(body.autoFix);
        const temperature = Math.min(1, Math.max(0, Number(body.temperature ?? 0.4)));
        const maxTokens = Math.min(4096, Math.max(256, Number(body.maxTokens ?? 2048)));

        const { reply, trace } = await runAgentLoop(env, model, messages, systemPrompt, enableTools, autoFix, temperature, maxTokens);
        return jsonResponse({ reply, model, persona: personaKey, tool_trace: trace });
      } catch (err) {
        return jsonResponse({ error: err?.message || "মডেল রান করতে সমস্যা হয়েছে।" }, 500);
      }
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML_PAGE(MODELS), { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
    return new Response("Not Found", { status: 404 });
  },
};
