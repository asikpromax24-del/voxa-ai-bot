export function HTML_PAGE(models) {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pro AI Agent Studio — Cloudflare Workers AI</title>
  <style>
    :root {
      --bg: #0b0f19;
      --sidebar: #111827;
      --panel: #161f33;
      --border: #263148;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --user-bg: linear-gradient(135deg, #2563eb, #4f46e5);
      --danger: #ef4444;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Bengali", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      height: 100dvh;
      display: flex;
      overflow: hidden;
    }
    aside {
      width: 270px;
      background: var(--sidebar);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
      transition: transform 0.25s ease;
      z-index: 30;
    }
    .side-head { padding: 14px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
    .brand {
      font-weight: 800; font-size: 0.98rem;
      background: linear-gradient(90deg, #38bdf8, #a78bfa);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .new-chat-btn {
      margin: 12px; padding: 10px 12px; border-radius: 10px;
      border: 1px dashed var(--border); background: rgba(56,189,248,0.08);
      color: var(--accent); font-weight: 600; font-size: 0.88rem; cursor: pointer;
    }
    .new-chat-btn:hover { background: rgba(56,189,248,0.16); border-color: var(--accent); }
    .chat-list { flex: 1; overflow-y: auto; padding: 0 8px 12px; display: flex; flex-direction: column; gap: 4px; }
    .chat-item {
      padding: 9px 10px; border-radius: 8px; font-size: 0.84rem; color: var(--muted);
      cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }
    .chat-item:hover { background: rgba(255,255,255,0.04); color: var(--text); }
    .chat-item.active { background: var(--panel); color: var(--text); border: 1px solid var(--border); }
    .chat-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }
    .del-chat { background: transparent; border: none; color: var(--muted); cursor: pointer; padding: 2px 4px; border-radius: 4px; }
    .del-chat:hover { color: var(--danger); background: rgba(239,68,68,0.12); }
    .side-foot { padding: 12px; border-top: 1px solid var(--border); font-size: 0.78rem; color: var(--muted); display: flex; flex-direction: column; gap: 6px; }
    .main { flex: 1; display: flex; flex-direction: column; min-width: 0; height: 100dvh; }
    header {
      background: rgba(22,31,51,0.88); backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border); padding: 10px 14px;
      display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
    }
    .hdr-left, .hdr-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .icon-btn, select {
      background: var(--bg); color: var(--text); border: 1px solid var(--border);
      border-radius: 8px; padding: 6px 10px; font-size: 0.82rem; cursor: pointer;
    }
    .icon-btn:hover { border-color: var(--accent); }
    select { max-width: 240px; }
    #menuBtn { display: none; }
    #chat {
      flex: 1; overflow-y: auto; padding: 20px 16px;
      display: flex; flex-direction: column; gap: 16px;
      max-width: 920px; width: 100%; margin: 0 auto;
    }
    .welcome { margin: auto; text-align: center; max-width: 660px; padding: 20px 10px; }
    .welcome h1 {
      font-size: 1.55rem; margin-bottom: 8px;
      background: linear-gradient(90deg, #f1f5f9, #38bdf8);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .welcome p { color: var(--muted); font-size: 0.92rem; line-height: 1.6; margin-bottom: 18px; }
    .starter-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap: 10px; text-align: left; }
    .starter { background: var(--panel); border: 1px solid var(--border); border-radius: 12px; padding: 12px; cursor: pointer; }
    .starter:hover { border-color: var(--accent); }
    .starter strong { display: block; font-size: 0.86rem; margin-bottom: 4px; color: var(--text); }
    .starter span { font-size: 0.78rem; color: var(--muted); line-height: 1.4; }
    .msg-wrap { display: flex; flex-direction: column; gap: 4px; max-width: 92%; }
    .msg-wrap.user { align-self: flex-end; align-items: flex-end; }
    .msg-wrap.assistant { align-self: flex-start; width: 100%; }
    .msg { padding: 12px 16px; border-radius: 14px; line-height: 1.65; font-size: 0.94rem; word-break: break-word; }
    .msg.user { background: var(--user-bg); color: #fff; border-bottom-right-radius: 4px; white-space: pre-wrap; }
    .msg.assistant { background: var(--panel); border: 1px solid var(--border); border-bottom-left-radius: 4px; width: 100%; }
    .msg.assistant h1, .msg.assistant h2, .msg.assistant h3 { margin: 12px 0 6px; color: #e2e8f0; }
    .msg.assistant p { margin: 6px 0; }
    .msg.assistant ul, .msg.assistant ol { margin: 6px 0 6px 20px; }
    .msg.assistant blockquote { border-left: 3px solid var(--accent); padding: 4px 12px; margin: 8px 0; color: var(--muted); background: rgba(56,189,248,0.06); }
    .msg.assistant table { border-collapse: collapse; width: 100%; margin: 10px 0; font-size: 0.86rem; overflow-x: auto; display: block; }
    .msg.assistant th, .msg.assistant td { border: 1px solid var(--border); padding: 6px 10px; text-align: left; }
    .tool-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
    .tool-badge {
      font-size: 0.72rem; padding: 3px 8px; border-radius: 999px;
      background: rgba(16,185,129,0.14); color: #6ee7b7; border: 1px solid rgba(16,185,129,0.3);
    }
    .code-box { margin: 10px 0; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; background: #050811; }
    .code-head { background: #0f172a; border-bottom: 1px solid var(--border); padding: 5px 10px; display: flex; align-items: center; justify-content: space-between; font-size: 0.74rem; color: var(--muted); }
    .code-actions { display: flex; gap: 6px; }
    .mini-btn { background: #1e293b; color: #e2e8f0; border: 1px solid #334155; border-radius: 5px; padding: 2px 8px; font-size: 0.72rem; cursor: pointer; }
    .mini-btn:hover { background: var(--accent); color: #0f172a; border-color: var(--accent); }
    pre { padding: 12px; overflow-x: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.84rem; white-space: pre; color: #e2e8f0; }
    code.inline { background: rgba(148,163,184,0.18); color: #7dd3fc; padding: 1px 5px; border-radius: 5px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.86em; }
    details.think-box { background: rgba(99,102,241,0.08); border: 1px solid rgba(99,102,241,0.3); border-radius: 8px; padding: 6px 10px; margin-bottom: 10px; font-size: 0.84rem; }
    details.think-box summary { cursor: pointer; font-weight: 600; color: #a5b4fc; }
    details.think-box p { margin-top: 6px; white-space: pre-wrap; color: #cbd5e1; font-size: 0.82rem; }
    .msg-meta { display: flex; align-items: center; gap: 10px; font-size: 0.72rem; color: var(--muted); padding: 0 4px; }
    .msg-meta button { background: transparent; border: none; color: var(--muted); font-size: 0.72rem; cursor: pointer; }
    .msg-meta button:hover { color: var(--accent); }
    footer { border-top: 1px solid var(--border); background: var(--sidebar); padding: 12px 14px; }
    .composer { max-width: 920px; margin: 0 auto; background: var(--panel); border: 1px solid var(--border); border-radius: 14px; padding: 8px 10px; display: flex; align-items: flex-end; gap: 8px; }
    .composer:focus-within { border-color: var(--accent); }
    textarea { flex: 1; background: transparent; border: none; color: var(--text); font-size: 0.95rem; font-family: inherit; resize: none; outline: none; min-height: 28px; max-height: 180px; padding: 4px; }
    #sendBtn { background: linear-gradient(135deg, #38bdf8, #6366f1); color: #0b0f19; font-weight: 700; border: none; border-radius: 10px; padding: 8px 16px; font-size: 0.88rem; cursor: pointer; height: 36px; }
    #sendBtn:disabled { opacity: 0.45; cursor: not-allowed; }
    .foot-note { text-align: center; font-size: 0.72rem; color: var(--muted); margin-top: 6px; }
    .modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.65); display: none; align-items: center; justify-content: center; z-index: 50; padding: 16px; }
    .modal-bg.open { display: flex; }
    .modal { background: var(--sidebar); border: 1px solid var(--border); border-radius: 14px; width: 100%; max-width: 440px; padding: 18px; display: flex; flex-direction: column; gap: 12px; }
    .field { display: flex; flex-direction: column; gap: 5px; font-size: 0.84rem; }
    .field label { color: var(--muted); }
    .field input[type="password"], .field input[type="number"], .field textarea { background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 8px 10px; color: var(--text); }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; }
    .backdrop { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 20; }
    @media (max-width: 780px) {
      aside { position: fixed; top: 0; left: 0; bottom: 0; transform: translateX(-100%); }
      aside.open { transform: translateX(0); }
      .backdrop.open { display: block; }
      #menuBtn { display: inline-flex; }
    }
    .typing { display: inline-flex; gap: 4px; align-items: center; padding: 4px 0; }
    .typing i { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: pulse 1s infinite ease-in-out; }
    .typing i:nth-child(2) { animation-delay: 0.15s; }
    .typing i:nth-child(3) { animation-delay: 0.3s; }
    @keyframes pulse { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.1); } }
  </style>
</head>
<body>
  <div class="backdrop" id="backdrop"></div>
  <aside id="sidebar">
    <div class="side-head">
      <div class="brand">🤖 Pro AI Agent</div>
    </div>
    <button class="new-chat-btn" id="newChatBtn">+ নতুন চ্যাট</button>
    <div class="chat-list" id="chatList"></div>
    <div class="side-foot">
      <div>টুলস: Time · Calc · Web Reader · JSON</div>
      <div>কোটা: <strong>10,000 Neurons/দিন</strong> (সকাল ৬টায় রিসেট)</div>
      <button class="icon-btn" id="exportBtn" style="margin-top:4px;width:100%">⬇ চ্যাট এক্সপোর্ট (.md)</button>
    </div>
  </aside>

  <div class="main">
    <header>
      <div class="hdr-left">
        <button class="icon-btn" id="menuBtn">☰</button>
        <select id="modelSelect"></select>
        <select id="personaSelect">
          <option value="agent">🤖 AI Agent (Tools চালু)</option>
          <option value="coder">💻 Coding Expert</option>
          <option value="general">🌟 All-Rounder Pro</option>
          <option value="reasoner">🧠 Deep Reasoner</option>
          <option value="security">🛡️ Security Review</option>
        </select>
      </div>
      <div class="hdr-right">
        <button class="icon-btn" id="settingsBtn">⚙ সেটিংস</button>
      </div>
    </header>

    <main id="chat"></main>

    <footer>
      <div class="composer">
        <textarea id="prompt" rows="1" placeholder="এজেন্টকে কাজ দিন... (যেমন: কোড লেখো, হিসাব করো, লিংক পড়ো)"></textarea>
        <button id="sendBtn">পাঠান</button>
      </div>
      <div class="foot-note">GitHub + Cloudflare Workers AI · Modular Agent Studio</div>
    </footer>
  </div>

  <div class="modal-bg" id="settingsModal">
    <div class="modal">
      <h3>⚙ এজেন্ট সেটিংস</h3>
      <div class="field">
        <label>Temperature: <span id="tempVal">0.4</span></label>
        <input type="range" id="tempRange" min="0" max="1" step="0.05" value="0.4" />
      </div>
      <div class="field">
        <label>Max Output Tokens</label>
        <input type="number" id="maxTokensInput" min="256" max="4096" step="256" value="2048" />
      </div>
      <div class="field">
        <label>কাস্টম System Prompt (ঐচ্ছিক)</label>
        <textarea id="customSys" rows="3" placeholder="খালি রাখলে নির্বাচিত মোড ব্যবহার হবে..."></textarea>
      </div>
      <div class="field">
        <label>Access Key (ঐচ্ছিক)</label>
        <input type="password" id="accessKeyInput" placeholder="সার্ভারে ACCESS_KEY সেট করা থাকলে দিন" />
      </div>
      <div class="modal-actions">
        <button class="icon-btn" id="closeSettings">বন্ধ</button>
        <button id="saveSettings" style="background:var(--accent);color:#0b0f19;border:none;border-radius:8px;padding:6px 14px;font-weight:700;cursor:pointer">সেভ</button>
      </div>
    </div>
  </div>

  <script>
    const MODELS = ${JSON.stringify(models)};
    const STARTERS = [
      { title: "🤖 এজেন্ট টুল টেস্ট (সময় ও হিসাব)", desc: "ঢাকার এখন সময় কত এবং (4850 * 1.15) - 320 এর হিসাব", prompt: "এখন ঢাকায় (Asia/Dhaka) কয়টা বাজে? আর (4850 * 1.15) - 320 এর সঠিক হিসাব বের করে দাও।" },
      { title: "🌐 ওয়েবপেজ রিডার এজেন্ট", desc: "যেকোনো লিংকের সারসংক্ষেপ", prompt: "https://example.com পেজটি পড়ে এর সংক্ষিপ্ত সারসংক্ষেপ বাংলায় দাও।" },
      { title: "💻 প্রো কোডিং টাস্ক", desc: "টেলিগ্রাম বট বা পূর্ণাঙ্গ অ্যাপ", prompt: "Cloudflare Worker দিয়ে একটি ফ্রি টেলিগ্রাম AI বট বানানোর সম্পূর্ণ কোড ও সেটআপ ধাপ লিখে দাও।" },
      { title: "🛡️ JSON / কোড চেক", desc: "বাগ ও সিকিউরিটি রিভিউ", prompt: "একটি REST API-তে rate limiting এবং CORS কীভাবে সঠিকভাবে সেটআপ করব? উদাহরণ দাও।" }
    ];

    const STORE_KEY = "pro_ai_agent_chats_v3";
    const CFG_KEY = "pro_ai_agent_cfg_v3";

    const $ = (id) => document.getElementById(id);
    const chatEl = $("chat"), chatListEl = $("chatList"), promptEl = $("prompt");
    const sendBtn = $("sendBtn"), modelSel = $("modelSelect"), personaSel = $("personaSelect");

    let cfg = JSON.parse(localStorage.getItem(CFG_KEY) || "null") || {
      model: MODELS[0].id,
      persona: "agent",
      temperature: 0.4,
      maxTokens: 2048,
      customSys: "",
      accessKey: "",
    };

    let chats = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    let activeId = chats[0]?.id || null;
    let isBusy = false;

    MODELS.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = m.name + " (" + m.tag + ")";
      modelSel.appendChild(opt);
    });
    modelSel.value = cfg.model;
    personaSel.value = cfg.persona;

    function saveState() {
      localStorage.setItem(STORE_KEY, JSON.stringify(chats.slice(0, 40)));
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
    }
    const getActive = () => chats.find((c) => c.id === activeId) || null;

    function createChat() {
      const c = { id: "c_" + Date.now(), title: "নতুন চ্যাট", messages: [], created: Date.now() };
      chats.unshift(c);
      activeId = c.id;
      saveState();
      renderSidebar();
      renderChat();
      closeMobileSide();
    }

    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    function renderMarkdown(raw) {
      let thinkHtml = "";
      let text = String(raw || "");
      const thinkMatch = text.match(/<think>([\\s\\S]*?)<\\/think>/i);
      if (thinkMatch) {
        thinkHtml = '<details class="think-box"><summary>🧠 চিন্তাভাবনা দেখুন (Reasoning)</summary><p>' + esc(thinkMatch[1].trim()) + '</p></details>';
        text = text.replace(/<think>[\\s\\S]*?<\\/think>/gi, "").trim();
      }
      const codeBlocks = [];
      text = text.replace(/\\\`\\\`\\\`([a-zA-Z0-9_+-]*)\\n?([\\s\\S]*?)\\\`\\\`\\\`/g, (_, lang, code) => {
        const idx = codeBlocks.length;
        const safeLang = (lang || "code").toLowerCase();
        const extMap = { javascript: "js", js: "js", typescript: "ts", python: "py", py: "py", html: "html", css: "css", json: "json", bash: "sh", sh: "sh", sql: "sql" };
        const ext = extMap[safeLang] || "txt";
        codeBlocks.push(
          '<div class="code-box"><div class="code-head"><span>' + esc(safeLang) +
          '</span><div class="code-actions"><button class="mini-btn" onclick="copyCode(this)">Copy</button>' +
          '<button class="mini-btn" onclick="dlCode(this, \\'snippet.' + ext + '\\')">⬇ Save</button></div></div>' +
          '<pre><code>' + esc(code.replace(/\\n$/, "")) + '</code></pre></div>'
        );
        return "@@CODEBLOCK_" + idx + "@@";
      });

      const lines = text.split("\\n");
      let html = "", inUl = false, inOl = false, inTable = false;
      const inlineFmt = (line) =>
        esc(line)
          .replace(/\\\`([^\\\`]+)\\\`/g, '<code class="inline">$1</code>')
          .replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>")
          .replace(/\\*([^*]+)\\*/g, "<em>$1</em>");
      const closeLists = () => {
        if (inUl) { html += "</ul>"; inUl = false; }
        if (inOl) { html += "</ol>"; inOl = false; }
        if (inTable) { html += "</table>"; inTable = false; }
      };

      for (const l of lines) {
        const trim = l.trim();
        if (!trim) { closeLists(); continue; }
        if (/^@@CODEBLOCK_\\d+@@$/.test(trim)) { closeLists(); html += trim; continue; }
        if (trim.startsWith("|") && trim.endsWith("|")) {
          if (/^\\|[\\s:-|]+\\|$/.test(trim)) continue;
          const cells = trim.slice(1, -1).split("|").map((c) => c.trim());
          if (!inTable) { closeLists(); html += "<table><tr>" + cells.map((c) => "<th>" + inlineFmt(c) + "</th>").join("") + "</tr>"; inTable = true; }
          else { html += "<tr>" + cells.map((c) => "<td>" + inlineFmt(c) + "</td>").join("") + "</tr>"; }
          continue;
        }
        if (inTable) { html += "</table>"; inTable = false; }
        if (trim.startsWith("### ")) { closeLists(); html += "<h3>" + inlineFmt(trim.slice(4)) + "</h3>"; continue; }
        if (trim.startsWith("## ")) { closeLists(); html += "<h2>" + inlineFmt(trim.slice(3)) + "</h2>"; continue; }
        if (trim.startsWith("# ")) { closeLists(); html += "<h1>" + inlineFmt(trim.slice(2)) + "</h1>"; continue; }
        if (trim.startsWith("> ")) { closeLists(); html += "<blockquote>" + inlineFmt(trim.slice(2)) + "</blockquote>"; continue; }
        if (/^[-*•]\\s+/.test(trim)) {
          if (inOl) { html += "</ol>"; inOl = false; }
          if (!inUl) { html += "<ul>"; inUl = true; }
          html += "<li>" + inlineFmt(trim.replace(/^[-*•]\\s+/, "")) + "</li>";
          continue;
        }
        if (/^\\d+\\.\\s+/.test(trim)) {
          if (inUl) { html += "</ul>"; inUl = false; }
          if (!inOl) { html += "<ol>"; inOl = true; }
          html += "<li>" + inlineFmt(trim.replace(/^\\d+\\.\\s+/, "")) + "</li>";
          continue;
        }
        closeLists();
        html += "<p>" + inlineFmt(l) + "</p>";
      }
      closeLists();
      codeBlocks.forEach((blk, idx) => { html = html.replace("@@CODEBLOCK_" + idx + "@@", blk); });
      return thinkHtml + html;
    }

    window.copyCode = (btn) => {
      navigator.clipboard.writeText(btn.closest(".code-box").querySelector("code").innerText).then(() => {
        btn.textContent = "Copied!"; setTimeout(() => (btn.textContent = "Copy"), 1400);
      });
    };
    window.dlCode = (btn, name) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([btn.closest(".code-box").querySelector("code").innerText], { type: "text/plain" }));
      a.download = name; a.click();
    };
    window.copyMsg = (idx) => {
      const active = getActive();
      if (active?.messages[idx]) navigator.clipboard.writeText(active.messages[idx].content);
    };

    function renderSidebar() {
      chatListEl.innerHTML = "";
      if (!chats.length) { chatListEl.innerHTML = '<div style="padding:14px;color:var(--muted);font-size:0.8rem;text-align:center">এখনো কোনো চ্যাট নেই</div>'; return; }
      chats.forEach((c) => {
        const el = document.createElement("div");
        el.className = "chat-item" + (c.id === activeId ? " active" : "");
        el.innerHTML = '<span class="chat-title">' + esc(c.title) + '</span><button class="del-chat">✕</button>';
        el.querySelector(".chat-title").onclick = () => { activeId = c.id; renderSidebar(); renderChat(); closeMobileSide(); };
        el.querySelector(".del-chat").onclick = (e) => {
          e.stopPropagation(); chats = chats.filter((x) => x.id !== c.id);
          if (activeId === c.id) activeId = chats[0]?.id || null;
          saveState(); renderSidebar(); renderChat();
        };
        chatListEl.appendChild(el);
      });
    }

    function renderChat() {
      chatEl.innerHTML = "";
      const active = getActive();
      if (!active || !active.messages.length) {
        const div = document.createElement("div");
        div.className = "welcome";
        div.innerHTML = '<h1>আপনার প্রো AI এজেন্ট প্রস্তুত</h1><p>টুল কলিং (সময়, ক্যালকুলেটর, ওয়েব রিডার, JSON চেক) এবং ৭টি এক্সপার্ট মডেল একসাথে যুক্ত।</p><div class="starter-grid"></div>';
        const grid = div.querySelector(".starter-grid");
        STARTERS.forEach((st) => {
          const card = document.createElement("div");
          card.className = "starter";
          card.innerHTML = "<strong>" + esc(st.title) + "</strong><span>" + esc(st.desc) + "</span>";
          card.onclick = () => { promptEl.value = st.prompt; sendMessage(); };
          grid.appendChild(card);
        });
        chatEl.appendChild(div);
        return;
      }
      active.messages.forEach((m, i) => {
        const wrap = document.createElement("div");
        wrap.className = "msg-wrap " + m.role;
        const bub = document.createElement("div");
        bub.className = "msg " + m.role;
        if (m.role === "assistant") {
          let badges = "";
          if (Array.isArray(m.tool_trace) && m.tool_trace.length) {
            badges = '<div class="tool-badges">' + m.tool_trace.map((t) => '<span class="tool-badge">⚙ ' + esc(t.name) + (t.ok ? " ✓" : " ✕") + '</span>').join("") + '</div>';
          }
          bub.innerHTML = badges + renderMarkdown(m.content);
        } else {
          bub.textContent = m.content;
        }
        wrap.appendChild(bub);
        if (m.role === "assistant") {
          const meta = document.createElement("div");
          meta.className = "msg-meta";
          const mLabel = MODELS.find((x) => x.id === m.model)?.name || m.model || "";
          meta.innerHTML = '<span>' + esc(mLabel) + (m.ms ? " · " + (m.ms / 1000).toFixed(1) + "s" : "") + '</span><button onclick="copyMsg(' + i + ')">📋 Copy</button>';
          if (i === active.messages.length - 1) {
            const regen = document.createElement("button");
            regen.textContent = "↻ Regenerate";
            regen.onclick = () => regenerateLast();
            meta.appendChild(regen);
          }
          wrap.appendChild(meta);
        }
        chatEl.appendChild(wrap);
      });
      chatEl.scrollTop = chatEl.scrollHeight;
    }

    async function callApi(active) {
      isBusy = true; sendBtn.disabled = true;
      const loadWrap = document.createElement("div");
      loadWrap.className = "msg-wrap assistant";
      loadWrap.innerHTML = '<div class="msg assistant"><div class="typing"><i></i><i></i><i></i></div></div>';
      chatEl.appendChild(loadWrap);
      chatEl.scrollTop = chatEl.scrollHeight;

      const t0 = performance.now();
      try {
        const headers = { "Content-Type": "application/json" };
        if (cfg.accessKey) headers["X-Access-Key"] = cfg.accessKey;
        const res = await fetch("/api/chat", {
          method: "POST",
          headers,
          body: JSON.stringify({
            model: modelSel.value,
            persona: personaSel.value,
            enableTools: personaSel.value === "agent",
            customSystem: cfg.customSys,
            temperature: Number(cfg.temperature),
            maxTokens: Number(cfg.maxTokens),
            messages: active.messages.map(({ role, content }) => ({ role, content })),
          }),
        });
        const data = await res.json();
        const ms = Math.round(performance.now() - t0);
        if (!res.ok || data.error) {
          active.messages.push({ role: "assistant", content: "⚠️ সমস্যা: " + (data.error || res.statusText), model: modelSel.value, ms });
        } else {
          active.messages.push({ role: "assistant", content: data.reply, model: data.model || modelSel.value, tool_trace: data.tool_trace || [], ms });
        }
      } catch (err) {
        active.messages.push({ role: "assistant", content: "⚠️ নেটওয়ার্ক এরর: " + err.message, model: modelSel.value });
      } finally {
        isBusy = false; sendBtn.disabled = false; saveState(); renderChat(); promptEl.focus();
      }
    }

    async function sendMessage() {
      const text = promptEl.value.trim();
      if (!text || isBusy) return;
      if (!getActive()) createChat();
      const active = getActive();
      if (!active.messages.length) active.title = text.slice(0, 32);
      active.messages.push({ role: "user", content: text });
      promptEl.value = ""; promptEl.style.height = "auto";
      saveState(); renderSidebar(); renderChat();
      await callApi(active);
    }

    async function regenerateLast() {
      const active = getActive();
      if (!active || isBusy) return;
      if (active.messages[active.messages.length - 1]?.role === "assistant") {
        active.messages.pop(); renderChat(); await callApi(active);
      }
    }

    sendBtn.onclick = sendMessage;
    promptEl.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
    promptEl.addEventListener("input", () => { promptEl.style.height = "auto"; promptEl.style.height = Math.min(promptEl.scrollHeight, 180) + "px"; });
    modelSel.onchange = () => { cfg.model = modelSel.value; saveState(); };
    personaSel.onchange = () => { cfg.persona = personaSel.value; saveState(); };
    $("newChatBtn").onclick = createChat;
    $("exportBtn").onclick = () => {
      const active = getActive(); if (!active?.messages.length) return;
      const md = "# " + active.title + "\\n\\n" + active.messages.map((m) => "## " + (m.role === "user" ? "User" : "AI") + "\\n\\n" + m.content).join("\\n\\n---\\n\\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([md], { type: "text/markdown" })); a.download = "ai-agent-chat.md"; a.click();
    };
    $("settingsBtn").onclick = () => {
      $("tempRange").value = cfg.temperature; $("tempVal").textContent = cfg.temperature;
      $("maxTokensInput").value = cfg.maxTokens; $("customSys").value = cfg.customSys; $("accessKeyInput").value = cfg.accessKey;
      $("settingsModal").classList.add("open");
    };
    $("tempRange").oninput = (e) => { $("tempVal").textContent = e.target.value; };
    $("closeSettings").onclick = () => $("settingsModal").classList.remove("open");
    $("saveSettings").onclick = () => {
      cfg.temperature = Number($("tempRange").value); cfg.maxTokens = Number($("maxTokensInput").value) || 2048;
      cfg.customSys = $("customSys").value.trim(); cfg.accessKey = $("accessKeyInput").value.trim();
      saveState(); $("settingsModal").classList.remove("open");
    };
    const closeMobileSide = () => { $("sidebar").classList.remove("open"); $("backdrop").classList.remove("open"); };
    $("menuBtn").onclick = () => { $("sidebar").classList.add("open"); $("backdrop").classList.add("open"); };
    $("backdrop").onclick = closeMobileSide;

    renderSidebar(); renderChat();
  </script>
</body>
</html>`;
}
