import { HTML_PAGE } from "./ui.js";

export const MODELS = [
  { id: "@cf/openai/gpt-oss-120b", name: "GPT-OSS 120B", tag: "সবচেয়ে স্মার্ট ও কোডিং", tier: "pro" },
  { id: "@cf/nvidia/nemotron-3-120b-a12b", name: "Nemotron 3 120B", tag: "হেভি রিজনিং ও কোড", tier: "pro" },
  { id: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", name: "Llama 3.3 70B", tag: "বাংলা ও অল-রাউন্ডার", tier: "balanced" },
  { id: "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b", name: "DeepSeek-R1 32B", tag: "লজিক ও গণিত", tier: "reason" },
  { id: "@cf/qwen/qwen3-30b-a3b-fp8", name: "Qwen 3 30B", tag: "ফাস্ট ও বেশি ফ্রি চ্যাট", tier: "fast" },
  { id: "@cf/google/gemma-4-26b-a4b-it", name: "Gemma 4 26B", tag: "হালকা ও স্মার্ট", tier: "fast" },
  { id: "@cf/mistralai/mistral-small-3.1-24b-instruct", name: "Mistral Small 3.1", tag: "ক্লিন রাইটিং ও কোড", tier: "fast" },
];

const MODEL_IDS = new Set(MODELS.map((m) => m.id));
const DEFAULT_MODEL = "@cf/openai/gpt-oss-120b";

const PERSONAS = {
  agent: `You are an autonomous, highly capable AI Agent and Full-Stack Coding Expert.
- Reply clearly in the user's language (Bengali or English).
- Never attempt to run bash, shell, python, container, or exec tool calls.
- When you need live data that is NOT already provided in Context below, output ONLY:
  <tool_call>{"name":"TOOL_NAME","args":{...}}</tool_call>
- When tool context is already provided in the prompt, use those verified results directly to give a crisp, accurate answer.
- Always write clean, complete, production-ready code inside fenced code blocks with language tags.`,
  coder: `You are a Principal Full-Stack Software Engineer and Coding Expert.
- Reply in the user's language (Bengali or English) with complete, bug-free, ready-to-run code.`,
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
    timeZone: "Asia/Dhaka",
    dateStyle: "full",
    timeStyle: "medium",
  }).format(new Date());
}

function safeCalculate(expr) {
  const clean = String(expr || "").replace(/\s+/g, "").replace(/\^/g, "**");
  if (!/^[0-9+\-*/().%]+$/.test(clean) || clean.length > 120) {
    throw new Error("অনুমোদিত নয় এমন গাণিতিক এক্সপ্রেশন।");
  }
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
    if (name === "calculate") {
      return { ok: true, expression: args.expression, result: safeCalculate(args.expression) };
    }
    if (name === "fetch_webpage") {
      const target = String(args.url || "").trim();
      const parsed = new URL(target);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return { ok: false, error: "শুধু http/https URL অনুমোদিত।" };
      const res = await fetch(parsed.toString(), {
        headers: { "User-Agent": "Cloudflare-Pro-AI-Agent/1.0" },
        signal: AbortSignal.timeout(7000),
      });
      if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
      const raw = await res.text();
      const text = raw.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 3500);
      return { ok: true, url: parsed.toString(), text };
    }
    if (name === "format_json") {
      return { ok: true, formatted: JSON.stringify(JSON.parse(String(args.json || "")), null, 2) };
    }
    return { ok: false, error: `অজানা টুল: ${name}` };
  } catch (err) {
    return { ok: false, error: err?.message || "টুল চালাতে সমস্যা হয়েছে।" };
  }
}

// Auto-run deterministic tools (time, math, URL reader) so even models with internal mcp_call work flawlessly
async function runAutoTools(userText) {
  const trace = [];
  const contextParts = [];

  // Always inject current Dhaka date & time
  const dhakaNow = getDhakaTime();
  if (/সময়|কয়টা|তারিখ|time|date|clock|today|আজকে|ঢাকা|dhaka/i.test(userText)) {
    trace.push({ name: "get_current_time", args: { timezone: "Asia/Dhaka" }, ok: true });
  }
  contextParts.push(`Current time (Asia/Dhaka): ${dhakaNow}`);

  // Detect math expression like (4850 * 1.15) - 320
  const mathMatch = userText.match(/(?:\([0-9+\-*/().%\s^]+\)|[0-9]+(?:\.[0-9]+)?)(?:\s*[+\-*/%^]\s*(?:\([0-9+\-*/().%\s^]+\)|[0-9]+(?:\.[0-9]+)?))+/);
  if (mathMatch) {
    const expr = mathMatch[0].trim();
    const res = await executeTool("calculate", { expression: expr });
    if (res.ok) {
      trace.push({ name: "calculate", args: { expression: expr }, ok: true });
      contextParts.push(`Verified calculation: ${expr} = ${res.result}`);
    }
  }

  // Detect public URL to fetch and read automatically
  const urlMatch = userText.match(/https?:\/\/[^\s<>")]+/i);
  if (urlMatch) {
    const url = urlMatch[0];
    const res = await executeTool("fetch_webpage", { url });
    trace.push({ name: "fetch_webpage", args: { url }, ok: Boolean(res.ok) });
    if (res.ok) {
      contextParts.push(`Fetched webpage (${url}):\n${res.text}`);
    } else {
      contextParts.push(`Webpage fetch failed (${url}): ${res.error}`);
    }
  }

  return { trace, contextBlock: contextParts.join("\n") };
}

// Safely extract plain text + optional reasoning without EVER dumping raw JSON
function extractText(result) {
  if (!result) return { text: "", reasoning: "", hadInternalTool: false };
  if (typeof result === "string") return { text: result, reasoning: "", hadInternalTool: false };
  if (typeof result.response === "string") return { text: result.response, reasoning: "", hadInternalTool: false };
  if (result.choices?.[0]?.message?.content) {
    const c = result.choices[0].message.content;
    return {
      text: Array.isArray(c) ? c.map((p) => p?.text || "").join("") : String(c),
      reasoning: "",
      hadInternalTool: false,
    };
  }
  if (typeof result.output_text === "string" && result.output_text.trim()) {
    return { text: result.output_text, reasoning: "", hadInternalTool: false };
  }

  let textParts = [];
  let reasoningParts = [];
  let hadInternalTool = false;

  if (Array.isArray(result.output)) {
    for (const item of result.output) {
      if (item?.type === "message" && Array.isArray(item.content)) {
        for (const p of item.content) {
          if (typeof p?.text === "string") textParts.push(p.text);
        }
      } else if (item?.type === "reasoning" && Array.isArray(item.content)) {
        for (const p of item.content) {
          if (typeof p?.text === "string") reasoningParts.push(p.text);
        }
      } else if (item?.type === "mcp_call" || item?.type === "function_call") {
        hadInternalTool = true;
      }
    }
  }

  return {
    text: textParts.join("\n").trim(),
    reasoning: reasoningParts.join("\n").trim(),
    hadInternalTool,
  };
}

async function callWorkersAI(env, model, messages, systemPrompt, temperature, maxTokens) {
  const safeMessages = [{ role: "system", content: systemPrompt }, ...messages];

  if (model === "@cf/openai/gpt-oss-120b") {
    const transcript = messages
      .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
      .join("\n\n");
    const res = await env.AI.run(model, {
      instructions: systemPrompt + "\n\nIMPORTANT: Do NOT call any bash, python, exec, or container tool. Reply directly with your final plain-text answer.",
      input: transcript,
      reasoning: { effort: "low" },
    });
    const parsed = extractText(res);
    // If GPT-OSS tried an internal mcp_call without writing a final message, retry once cleanly
    if (!parsed.text && parsed.hadInternalTool) {
      const retry = await env.AI.run(model, {
        instructions: "Answer the user directly in plain text (Bengali or English). All needed tool results are already provided in the prompt. Never call any tools or emit JSON objects.",
        input: transcript,
        reasoning: { effort: "low" },
      });
      return extractText(retry);
    }
    return parsed;
  }

  const res = await env.AI.run(model, {
    messages: safeMessages,
    temperature,
    max_tokens: maxTokens,
  });
  return extractText(res);
}

async function runAgentLoop(env, model, baseMessages, baseSystemPrompt, enableTools, temperature, maxTokens) {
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
  const maxSteps = enableTools && model !== "@cf/openai/gpt-oss-120b" ? 3 : 1;

  for (let step = 0; step < maxSteps; step++) {
    const out = await callWorkersAI(env, model, workingMessages, systemPrompt, temperature, maxTokens);
    const reply = out.text || (out.reasoning ? out.reasoning : "দুঃখিত, মডেল থেকে সঠিক উত্তর পাওয়া যায়নি। দয়া করে আবার চেষ্টা করুন বা অন্য মডেল বেছে নিন।");
    const match = enableTools && !extraContext.includes("Verified calculation") ? reply.match(/<tool_call>([\s\S]*?)<\/tool_call>/i) : null;

    if (!match) {
      const cleanedText = (out.text || reply).replace(/<tool_call>[\s\S]*?<\/tool_call>/gi, "").trim();
      const finalOut = out.reasoning && cleanedText && !cleanedText.includes("<think>")
        ? `<think>${out.reasoning}</think>\n\n${cleanedText}`
        : (cleanedText || reply);
      return { reply: finalOut, trace };
    }

    let toolCall;
    try { toolCall = JSON.parse(match[1].trim()); } catch (_) { return { reply, trace }; }

    const result = await executeTool(toolCall.name, toolCall.args || {});
    trace.push({ name: toolCall.name, args: toolCall.args || {}, ok: Boolean(result.ok) });

    workingMessages.push({ role: "assistant", content: reply });
    workingMessages.push({
      role: "user",
      content: `<tool_result name="${toolCall.name}">${JSON.stringify(result)}</tool_result>\nএখন এই টুল রেজাল্টের ভিত্তিতে চূড়ান্ত উত্তর দাও।`,
    });
  }

  const finalOut = await callWorkersAI(env, model, workingMessages, systemPrompt, temperature, maxTokens);
  return { reply: finalOut.text || "উত্তর তৈরি করা যায়নি।", trace };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: CORS_HEADERS });
    }

    if (url.pathname === "/api/health") {
      return jsonResponse({
        ok: true,
        ai_bound: Boolean(env.AI),
        auth_required: Boolean(env.ACCESS_KEY),
        agent_tools: TOOLS_CATALOG.map((t) => t.name),
        models_count: MODELS.length,
      });
    }

    if (url.pathname === "/api/models") {
      return jsonResponse({ default: DEFAULT_MODEL, models: MODELS });
    }

    if (url.pathname === "/api/tools") {
      return jsonResponse({ tools: TOOLS_CATALOG });
    }

    if (url.pathname === "/api/chat" && request.method === "POST") {
      if (env.ACCESS_KEY) {
        const provided = request.headers.get("X-Access-Key") || "";
        if (provided !== env.ACCESS_KEY) {
          return jsonResponse(
            { error: "Access Key সঠিক নয়। সেটিংস (⚙) থেকে সঠিক Access Key দিন।" },
            401
          );
        }
      }

      if (!env.AI) {
        return jsonResponse(
          { error: "Workers AI Binding (AI) যুক্ত করা হয়নি। Settings -> Bindings থেকে 'AI' নামে Workers AI যোগ করুন।" },
          500
        );
      }

      try {
        const body = await request.json();
        const model = MODEL_IDS.has(body.model) ? body.model : DEFAULT_MODEL;
        const personaKey = PERSONAS[body.persona] ? body.persona : "agent";
        const systemPrompt = (typeof body.customSystem === "string" && body.customSystem.trim())
          ? body.customSystem.trim().slice(0, 2000)
          : PERSONAS[personaKey];
        const enableTools = body.enableTools !== false;
        const temperature = Math.min(1, Math.max(0, Number(body.temperature ?? 0.4)));
        const maxTokens = Math.min(4096, Math.max(256, Number(body.maxTokens ?? 2048)));
        const messages = Array.isArray(body.messages) ? body.messages : [];

        if (!messages.length) {
          return jsonResponse({ error: "মেসেজ খালি।" }, 400);
        }

        const { reply, trace } = await runAgentLoop(
          env,
          model,
          messages,
          systemPrompt,
          enableTools,
          temperature,
          maxTokens
        );
        return jsonResponse({ reply, model, persona: personaKey, tool_trace: trace });
      } catch (err) {
        return jsonResponse(
          { error: err?.message || "মডেল রান করতে সমস্যা হয়েছে।" },
          500
        );
      }
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML_PAGE(MODELS), {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};
