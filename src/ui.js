export function HTML_PAGE(models) {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pro AI Agent Studio v5 — Auto-Fix Coding Agent — Voice, Vision, Files, PDF & ZIP</title>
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
      background: var(--bg); color: var(--text); height: 100dvh; display: flex; overflow: hidden;
    }
    aside {
      width: 270px; background: var(--sidebar); border-right: 1px solid var(--border);
      display: flex; flex-direction: column; flex-shrink: 0; transition: transform 0.25s ease; z-index: 30;
    }
    .side-head { padding: 14px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
    .brand { font-weight: 800; font-size: 0.98rem; background: linear-gradient(90deg, #38bdf8, #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .new-chat-btn {
      margin: 12px; padding: 10px 12px; border-radius: 10px; border: 1px dashed var(--border);
      background: rgba(56,189,248,0.08); color: var(--accent); font-weight: 600; font-size: 0.88rem; cursor: pointer;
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
    .del-chat { background: transparent; border: none; color: var(--muted); cursor: pointer; padding: 2px 4px; }
    .del-chat:hover { color: var(--danger); }
    .side-foot { padding: 12px; border-top: 1px solid var(--border); font-size: 0.78rem; color: var(--muted); display: flex; flex-direction: column; gap: 6px; }
    .main { flex: 1; display: flex; flex-direction: column; min-width: 0; height: 100dvh; }
    header {
      background: rgba(22,31,51,0.88); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border);
      padding: 10px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
    }
    .hdr-left, .hdr-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .icon-btn, select {
      background: var(--bg); color: var(--text); border: 1px solid var(--border);
      border-radius: 8px; padding: 6px 10px; font-size: 0.82rem; cursor: pointer;
    }
    .icon-btn:hover { border-color: var(--accent); }
    select { max-width: 230px; }
    #menuBtn { display: none; }
    #chat { flex: 1; overflow-y: auto; padding: 20px 16px; display: flex; flex-direction: column; gap: 16px; max-width: 920px; width: 100%; margin: 0 auto; }
    .welcome { margin: auto; text-align: center; max-width: 660px; padding: 20px 10px; }
    .welcome h1 { font-size: 1.5rem; margin-bottom: 8px; background: linear-gradient(90deg, #f1f5f9, #38bdf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .welcome p { color: var(--muted); font-size: 0.9rem; line-height: 1.6; margin-bottom: 18px; }
    .starter-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap: 10px; text-align: left; }
    .starter { background: var(--panel); border: 1px solid var(--border); border-radius: 12px; padding: 12px; cursor: pointer; }
    .starter:hover { border-color: var(--accent); }
    .starter strong { display: block; font-size: 0.86rem; margin-bottom: 4px; color: var(--text); }
    .starter span { font-size: 0.78rem; color: var(--muted); }
    .msg-wrap { display: flex; flex-direction: column; gap: 4px; max-width: 92%; }
    .msg-wrap.user { align-self: flex-end; align-items: flex-end; }
    .msg-wrap.assistant { align-self: flex-start; width: 100%; }
    .msg { padding: 12px 16px; border-radius: 14px; line-height: 1.65; font-size: 0.94rem; word-break: break-word; }
    .msg.user { background: var(--user-bg); color: #fff; border-bottom-right-radius: 4px; white-space: pre-wrap; }
    .msg.assistant { background: var(--panel); border: 1px solid var(--border); border-bottom-left-radius: 4px; width: 100%; }
    .msg img.chat-img { max-width: 240px; border-radius: 10px; margin-bottom: 8px; display: block; border: 1px solid rgba(255,255,255,0.2); }
    .msg.assistant h1, .msg.assistant h2, .msg.assistant h3 { margin: 12px 0 6px; color: #e2e8f0; }
    .msg.assistant p { margin: 6px 0; }
    .msg.assistant ul, .msg.assistant ol { margin: 6px 0 6px 20px; }
    .msg.assistant blockquote { border-left: 3px solid var(--accent); padding: 4px 12px; margin: 8px 0; color: var(--muted); background: rgba(56,189,248,0.06); }
    .msg.assistant table { border-collapse: collapse; width: 100%; margin: 10px 0; font-size: 0.86rem; overflow-x: auto; display: block; }
    .msg.assistant th, .msg.assistant td { border: 1px solid var(--border); padding: 6px 10px; text-align: left; }
    .tool-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
    .tool-badge { font-size: 0.72rem; padding: 3px 8px; border-radius: 999px; background: rgba(16,185,129,0.14); color: #6ee7b7; border: 1px solid rgba(16,185,129,0.3); }
    .code-box { margin: 10px 0; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; background: #050811; }
    .code-head { background: #0f172a; border-bottom: 1px solid var(--border); padding: 5px 10px; display: flex; align-items: center; justify-content: space-between; font-size: 0.74rem; color: var(--muted); }
    .code-actions { display: flex; gap: 6px; }
    .mini-btn { background: #1e293b; color: #e2e8f0; border: 1px solid #334155; border-radius: 5px; padding: 2px 8px; font-size: 0.72rem; cursor: pointer; }
    .mini-btn:hover { background: var(--accent); color: #0f172a; border-color: var(--accent); }
    pre { padding: 12px; overflow-x: auto; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.84rem; white-space: pre; color: #e2e8f0; }
    code.inline { background: rgba(148,163,184,0.18); color: #7dd3fc; padding: 1px 5px; border-radius: 5px; font-family: ui-monospace, monospace; font-size: 0.86em; }
    details.think-box { background: rgba(99,102,241,0.08); border: 1px solid rgba(99,102,241,0.3); border-radius: 8px; padding: 6px 10px; margin-bottom: 10px; font-size: 0.84rem; }
    details.think-box summary { cursor: pointer; font-weight: 600; color: #a5b4fc; }
    details.think-box p { margin-top: 6px; white-space: pre-wrap; color: #cbd5e1; font-size: 0.82rem; }
    .msg-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 0.72rem; color: var(--muted); padding: 0 4px; }
    .msg-meta button { background: transparent; border: none; color: var(--muted); font-size: 0.72rem; cursor: pointer; }
    .msg-meta button:hover { color: var(--accent); }
    footer { border-top: 1px solid var(--border); background: var(--sidebar); padding: 10px 14px; }
    .attach-preview { max-width: 920px; margin: 0 auto 8px; display: none; flex-wrap: wrap; gap: 6px; }
    .attach-preview.has-items { display: flex; }
    .chip { font-size: 0.76rem; background: var(--panel); border: 1px solid var(--border); border-radius: 999px; padding: 4px 10px; display: inline-flex; align-items: center; gap: 6px; }
    .chip button { background: transparent; border: none; color: var(--danger); cursor: pointer; font-weight: 700; }
    .composer { max-width: 920px; margin: 0 auto; background: var(--panel); border: 1px solid var(--border); border-radius: 14px; padding: 6px 8px; display: flex; align-items: flex-end; gap: 6px; }
    .composer:focus-within { border-color: var(--accent); }
    .tool-ico { background: transparent; border: 1px solid var(--border); color: var(--text); border-radius: 9px; width: 36px; height: 36px; cursor: pointer; font-size: 1rem; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .tool-ico:hover { border-color: var(--accent); color: var(--accent); }
    .tool-ico.listening { background: rgba(239,68,68,0.2); border-color: var(--danger); color: var(--danger); }
    textarea { flex: 1; background: transparent; border: none; color: var(--text); font-size: 0.94rem; font-family: inherit; resize: none; outline: none; min-height: 28px; max-height: 160px; padding: 5px 4px; }
    #sendBtn { background: linear-gradient(135deg, #38bdf8, #6366f1); color: #0b0f19; font-weight: 700; border: none; border-radius: 10px; padding: 8px 14px; font-size: 0.88rem; cursor: pointer; height: 36px; }
    #sendBtn:disabled { opacity: 0.45; cursor: not-allowed; }
    .foot-note { text-align: center; font-size: 0.71rem; color: var(--muted); margin-top: 6px; }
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
    @media print {
      aside, header, footer, .msg-meta, .code-actions, .backdrop { display: none !important; }
      body, .main, #chat, .msg.assistant, .msg.user { background: #fff !important; color: #111 !important; height: auto !important; overflow: visible !important; border-color: #ccc !important; }
      pre { background: #f3f4f6 !important; color: #111 !important; }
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
    <div class="side-head"><div class="brand">🤖 Pro AI Agent v5</div></div>
    <button class="new-chat-btn" id="newChatBtn">+ নতুন চ্যাট</button>
    <div class="chat-list" id="chatList"></div>
    <div class="side-foot">
      <div>ছবি · ভয়েস · ফাইল/ZIP · PDF · Auto-ZIP</div>
      <div>কোটা: <strong>10,000 Neurons/দিন</strong></div>
      <button class="icon-btn" id="pdfBtn" style="width:100%">📄 PDF হিসেবে সেভ / প্রিন্ট</button>
      <button class="icon-btn" id="exportBtn" style="width:100%">⬇ চ্যাট এক্সপোর্ট (.md)</button>
    </div>
  </aside>

  <div class="main">
    <header>
      <div class="hdr-left">
        <button class="icon-btn" id="menuBtn">☰</button>
        <select id="modelSelect"></select>
        <select id="personaSelect">
          <option value="agent">🤖 AI Agent</option>
          <option value="coder">💻 Coding Expert</option>
          <option value="general">🌟 All-Rounder Pro</option>
          <option value="reasoner">🧠 Deep Reasoner</option>
          <option value="security">🛡️ Security Review</option>
        </select>
      </div>
      <div class="hdr-right">
        <button class="icon-btn" id="autoFixBtn" title="কোড লিখে নিজেই চেক ও ফিক্স করবে">🔄 Auto-Fix: ON</button><button class="icon-btn" id="settingsBtn">⚙</button>
      </div>
    </header>

    <main id="chat"></main>

    <footer>
      <div class="attach-preview" id="attachPreview"></div>
      <div class="composer">
        <input type="file" id="fileInput" hidden accept="image/*,.txt,.md,.js,.ts,.py,.html,.css,.json,.csv,.xml,.sql,.sh,.zip" />
        <button class="tool-ico" id="attachBtn" title="ছবি, কোড বা ZIP ফাইল আপলোড">📎</button>
        <button class="tool-ico" id="micBtn" title="ভয়েস দিয়ে লিখুন (বাংলা/English)">🎤</button>
        <textarea id="prompt" rows="1" placeholder="লিখুন, বলুন (🎤) বা ফাইল/ছবি/ZIP দিন (📎)..."></textarea>
        <button id="sendBtn">পাঠান</button>
      </div>
      <div class="foot-note">Cloudflare Workers AI · Voice, Vision, ZIP, PDF & Multi-Tool Agent</div>
    </footer>
  </div>

  <div class="modal-bg" id="settingsModal">
    <div class="modal">
      <h3>⚙ এজেন্ট সেটিংস</h3>
      <div class="field"><label>Temperature: <span id="tempVal">0.4</span></label><input type="range" id="tempRange" min="0" max="1" step="0.05" value="0.4" /></div>
      <div class="field"><label>Max Output Tokens</label><input type="number" id="maxTokensInput" min="256" max="4096" step="256" value="2048" /></div>
      <div class="field"><label>কাস্টম System Prompt</label><textarea id="customSys" rows="3"></textarea></div>
      <div class="field"><label>Access Key (ঐচ্ছিক)</label><input type="password" id="accessKeyInput" /></div>
      <div class="modal-actions">
        <button class="icon-btn" id="closeSettings">বন্ধ</button>
        <button id="saveSettings" style="background:var(--accent);color:#0b0f19;border:none;border-radius:8px;padding:6px 14px;font-weight:700;cursor:pointer">সেভ</button>
      </div>
    </div>
  </div>

  <script>
    const MODELS = ${JSON.stringify(models)};
    const STARTERS = [
      { title: "📦 মাল্টি-ফাইল ZIP প্রজেক্ট", desc: "HTML/CSS/JS বানিয়ে ZIP ডাউনলোড", prompt: "একটি আধুনিক পোর্টফোলিও ওয়েবসাইটের জন্য আলাদা আলাদা কোড ব্লকে index.html এবং style.css লিখে দাও।" },
      { title: "📸 ছবি বা ফাইল আপলোড", desc: "নিচের 📎 বাটনে ছবি/ZIP/কোড দিন", prompt: "এখন ঢাকায় কয়টা বাজে? আর (4850 * 1.15) - 320 এর হিসাব দাও।" },
      { title: "🎤 ভয়েস চ্যাট ও পড়া", desc: "মাইক বাটনে বাংলায় কথা বলুন", prompt: "একটি ছোট Python স্ক্রিপ্ট লেখো যা একটি ফোল্ডারের সব ফাইল লিস্ট করে।" },
      { title: "📄 PDF ডকুমেন্ট তৈরি", desc: "রিপোর্ট বা নোট লিখে PDF সেভ করুন", prompt: "একজন ফ্রিল্যান্স ওয়েব ডেভেলপারের জন্য সুন্দর বাংলা প্রজেক্ট প্রপোজাল টেমপ্লেট তৈরি করো।" }
    ];

    const STORE_KEY = "pro_ai_agent_chats_v4";
    const CFG_KEY = "pro_ai_agent_cfg_v4";
    const $ = (id) => document.getElementById(id);
    const chatEl = $("chat"), chatListEl = $("chatList"), promptEl = $("prompt");
    const sendBtn = $("sendBtn"), modelSel = $("modelSelect"), personaSel = $("personaSelect");

    let cfg = JSON.parse(localStorage.getItem(CFG_KEY) || "null") || { autoFix: true,
      model: MODELS[0].id, persona: "agent", temperature: 0.4, maxTokens: 2048, customSys: "", accessKey: ""
    };
    let chats = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    let activeId = chats[0]?.id || null;
    let isBusy = false;
    let pendingImage = null;
    let pendingFiles = [];

    MODELS.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id; opt.textContent = m.name + " (" + m.tag + ")";
      modelSel.appendChild(opt);
    });
    modelSel.value = cfg.model; personaSel.value = cfg.persona;

    const saveState = () => { localStorage.setItem(STORE_KEY, JSON.stringify(chats.slice(0, 30))); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); };
    const getActive = () => chats.find((c) => c.id === activeId) || null;
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    function createChat() {
      const c = { id: "c_" + Date.now(), title: "নতুন চ্যাট", messages: [], created: Date.now() };
      chats.unshift(c); activeId = c.id; saveState(); const updateAutoFixBtn = () => {
      const on = cfg.autoFix !== false;
      const b = $("autoFixBtn");
      b.textContent = on ? "🔄 Auto-Fix: ON" : "🔄 Auto-Fix: OFF";
      b.style.borderColor = on ? "#10b981" : "var(--border)";
      b.style.color = on ? "#6ee7b7" : "var(--muted)";
    };
    $("autoFixBtn").onclick = () => { cfg.autoFix = !(cfg.autoFix !== false); saveState(); updateAutoFixBtn(); };
    updateAutoFixBtn();
    renderSidebar(); renderChat(); closeMobileSide();
    }

    // Pure-JS Zero-Dependency ZIP Creator (STORE method)
    function buildZipBlob(files) {
      const enc = new TextEncoder();
      const crcTable = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        crcTable[i] = c >>> 0;
      }
      const crc32 = (bytes) => {
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        return (c ^ 0xFFFFFFFF) >>> 0;
      };
      const localParts = [], centralParts = [];
      let offset = 0;
      for (const f of files) {
        const nameB = enc.encode(f.name);
        const dataB = enc.encode(f.content);
        const crc = crc32(dataB);
        const lh = new ArrayBuffer(30 + nameB.length);
        const lv = new DataView(lh);
        lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0, true); lv.setUint16(8, 0, true);
        lv.setUint32(10, 0, true); lv.setUint32(14, crc, true); lv.setUint32(18, dataB.length, true); lv.setUint32(22, dataB.length, true);
        lv.setUint16(26, nameB.length, true); lv.setUint16(28, 0, true);
        new Uint8Array(lh, 30).set(nameB);
        localParts.push(new Uint8Array(lh), dataB);

        const ch = new ArrayBuffer(46 + nameB.length);
        const cv = new DataView(ch);
        cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
        cv.setUint16(8, 0, true); cv.setUint16(10, 0, true); cv.setUint32(12, 0, true);
        cv.setUint32(16, crc, true); cv.setUint32(20, dataB.length, true); cv.setUint32(24, dataB.length, true);
        cv.setUint16(28, nameB.length, true); cv.setUint16(30, 0, true); cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true); cv.setUint16(36, 0, true); cv.setUint32(38, 0, true); cv.setUint32(42, offset, true);
        new Uint8Array(ch, 46).set(nameB);
        centralParts.push(new Uint8Array(ch));
        offset += 30 + nameB.length + dataB.length;
      }
      const cSize = centralParts.reduce((s, p) => s + p.length, 0);
      const eocd = new ArrayBuffer(22);
      const ev = new DataView(eocd);
      ev.setUint32(0, 0x06054b50, true); ev.setUint16(4, 0, true); ev.setUint16(6, 0, true);
      ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
      ev.setUint32(12, cSize, true); ev.setUint32(16, offset, true); ev.setUint16(20, 0, true);
      return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], { type: "application/zip" });
    }

    function extractCodeFiles(markdownText) {
      const files = [];
      const extMap = { javascript: "js", js: "js", typescript: "ts", python: "py", py: "py", html: "html", css: "css", json: "json", bash: "sh", sh: "sh", sql: "sql", toml: "toml" };
      const re = /\\\`\\\`\\\`([a-zA-Z0-9_+-]*)\\n?([\\s\\S]*?)\\\`\\\`\\\`/g;
      let m, idx = 1;
      while ((m = re.exec(markdownText)) !== null) {
        const lang = (m[1] || "txt").toLowerCase();
        const code = m[2].replace(/\\n$/, "");
        const firstLine = code.split("\\n")[0] || "";
        const fnMatch = firstLine.match(/(?:\\/\\/|#|<!--)\\s*([a-zA-Z0-9_.\\-\\/]+\\.[a-zA-Z0-9]+)/);
        const name = fnMatch ? fnMatch[1] : ("file_" + (idx++) + "." + (extMap[lang] || "txt"));
        files.push({ name, content: code });
      }
      return files;
    }

    // Lightweight ZIP reader for uploaded .zip files (lists filenames + extracts small uncompressed/deflated text)
    async function readUploadedZip(file) {
      const buf = await file.arrayBuffer();
      const dv = new DataView(buf);
      const u8 = new Uint8Array(buf);
      const dec = new TextDecoder("utf-8", { fatal: false });
      const results = [];
      let pos = 0;
      while (pos + 30 < u8.length) {
        if (dv.getUint32(pos, true) !== 0x04034b50) break;
        const method = dv.getUint16(pos + 8, true);
        const compSize = dv.getUint32(pos + 18, true);
        const nameLen = dv.getUint16(pos + 26, true);
        const extraLen = dv.getUint16(pos + 28, true);
        const name = dec.decode(u8.subarray(pos + 30, pos + 30 + nameLen));
        const dataStart = pos + 30 + nameLen + extraLen;
        const dataSlice = u8.subarray(dataStart, dataStart + compSize);
        if (!name.endsWith("/") && /\\.(txt|md|js|ts|py|html|css|json|csv|toml|xml|sql|sh)$/i.test(name) && compSize > 0 && compSize < 40000) {
          let content = "";
          if (method === 0) {
            content = dec.decode(dataSlice);
          } else if (method === 8 && typeof DecompressionStream !== "undefined") {
            try {
              const ds = new DecompressionStream("deflate-raw");
              const writer = ds.writable.getWriter();
              writer.write(dataSlice); writer.close();
              const outBuf = await new Response(ds.readable).arrayBuffer();
              content = dec.decode(outBuf);
            } catch (_) { content = "[কমপ্রেসড ফাইল]"; }
          }
          if (content) results.push("--- FILE: " + name + " ---\\n" + content.slice(0, 3500));
        } else {
          results.push("[ZIP entry: " + name + "]");
        }
        pos = dataStart + compSize;
      }
      return results.join("\\n\\n").slice(0, 12000);
    }

    function renderAttachments() {
      const box = $("attachPreview");
      box.innerHTML = "";
      if (pendingImage) {
        const c = document.createElement("span"); c.className = "chip";
        c.innerHTML = "📸 " + esc(pendingImage.name) + ' <button onclick="clearImg()">✕</button>';
        box.appendChild(c);
      }
      pendingFiles.forEach((f, i) => {
        const c = document.createElement("span"); c.className = "chip";
        c.innerHTML = "📄 " + esc(f.name) + ' <button onclick="rmFile(' + i + ')">✕</button>';
        box.appendChild(c);
      });
      box.classList.toggle("has-items", Boolean(pendingImage || pendingFiles.length));
    }
    window.clearImg = () => { pendingImage = null; renderAttachments(); };
    window.rmFile = (i) => { pendingFiles.splice(i, 1); renderAttachments(); };

    $("attachBtn").onclick = () => $("fileInput").click();
    $("fileInput").onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => { pendingImage = { name: file.name, dataUrl: reader.result }; renderAttachments(); };
        reader.readAsDataURL(file);
      } else if (/\\.zip$/i.test(file.name)) {
        const text = await readUploadedZip(file);
        pendingFiles.push({ name: file.name, content: text || "[খালি ZIP ফাইল]" });
        renderAttachments();
      } else {
        const text = (await file.text()).slice(0, 10000);
        pendingFiles.push({ name: file.name, content: text });
        renderAttachments();
      }
      e.target.value = "";
    };

    // Voice Input (Speech-to-Text: bn-BD)
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec = null, listening = false;
    $("micBtn").onclick = () => {
      if (!SpeechRec) { alert("এই ব্রাউজারে ভয়েস ইনপুট সাপোর্ট করে না। Google Chrome ব্যবহার করুন।"); return; }
      if (!rec) {
        rec = new SpeechRec();
        rec.lang = "bn-BD";
        rec.interimResults = false;
        rec.onresult = (ev) => {
          const t = ev.results?.[0]?.[0]?.transcript || "";
          promptEl.value = (promptEl.value + " " + t).trim();
        };
        rec.onend = () => { listening = false; $("micBtn").classList.remove("listening"); };
      }
      if (listening) { rec.stop(); } else { listening = true; $("micBtn").classList.add("listening"); rec.start(); }
    };

    window.speakMsg = (idx) => {
      const m = getActive()?.messages[idx]; if (!m || !window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(m.content.replace(/\\\`\\\`\\\`[\\s\\S]*?\\\`\\\`\\\`/g, " কোড ব্লক। "));
      u.lang = "bn-BD";
      window.speechSynthesis.speak(u);
    };

    window.dlZipMsg = (idx) => {
      const m = getActive()?.messages[idx]; if (!m) return;
      const files = extractCodeFiles(m.content);
      if (!files.length) { alert("এই উত্তরে কোনো কোড ব্লক পাওয়া যায়নি।"); return; }
      const blob = buildZipBlob(files);
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "ai-project.zip"; a.click();
    };

    function renderMarkdown(raw) {
      let thinkHtml = ""; let text = String(raw || "");
      const thinkMatch = text.match(/<think>([\\s\\S]*?)<\\/think>/i);
      if (thinkMatch) {
        thinkHtml = '<details class="think-box"><summary>🧠 চিন্তাভাবনা দেখুন</summary><p>' + esc(thinkMatch[1].trim()) + '</p></details>';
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
      const inlineFmt = (line) => esc(line).replace(/\\\`([^\\\`]+)\\\`/g, '<code class="inline">$1</code>').replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>").replace(/\\*([^*]+)\\*/g, "<em>$1</em>");
      const closeLists = () => { if (inUl) { html += "</ul>"; inUl = false; } if (inOl) { html += "</ol>"; inOl = false; } if (inTable) { html += "</table>"; inTable = false; } };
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
        if (/^[-*•]\\s+/.test(trim)) { if (inOl) { html += "</ol>"; inOl = false; } if (!inUl) { html += "<ul>"; inUl = true; } html += "<li>" + inlineFmt(trim.replace(/^[-*•]\\s+/, "")) + "</li>"; continue; }
        if (/^\\d+\\.\\s+/.test(trim)) { if (inUl) { html += "</ul>"; inUl = false; } if (!inOl) { html += "<ol>"; inOl = true; } html += "<li>" + inlineFmt(trim.replace(/^\\d+\\.\\s+/, "")) + "</li>"; continue; }
        closeLists(); html += "<p>" + inlineFmt(l) + "</p>";
      }
      closeLists();
      codeBlocks.forEach((blk, idx) => { html = html.replace("@@CODEBLOCK_" + idx + "@@", blk); });
      return thinkHtml + html;
    }

    window.copyCode = (btn) => { navigator.clipboard.writeText(btn.closest(".code-box").querySelector("code").innerText).then(() => { btn.textContent = "Copied!"; setTimeout(() => (btn.textContent = "Copy"), 1400); }); };
    window.dlCode = (btn, name) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([btn.closest(".code-box").querySelector("code").innerText], { type: "text/plain" })); a.download = name; a.click(); };
    window.copyMsg = (idx) => { const a = getActive(); if (a?.messages[idx]) navigator.clipboard.writeText(a.messages[idx].content); };

    function renderSidebar() {
      chatListEl.innerHTML = "";
      if (!chats.length) { chatListEl.innerHTML = '<div style="padding:14px;color:var(--muted);font-size:0.8rem;text-align:center">এখনো কোনো চ্যাট নেই</div>'; return; }
      chats.forEach((c) => {
        const el = document.createElement("div");
        el.className = "chat-item" + (c.id === activeId ? " active" : "");
        el.innerHTML = '<span class="chat-title">' + esc(c.title) + '</span><button class="del-chat">✕</button>';
        el.querySelector(".chat-title").onclick = () => { activeId = c.id; const updateAutoFixBtn = () => {
      const on = cfg.autoFix !== false;
      const b = $("autoFixBtn");
      b.textContent = on ? "🔄 Auto-Fix: ON" : "🔄 Auto-Fix: OFF";
      b.style.borderColor = on ? "#10b981" : "var(--border)";
      b.style.color = on ? "#6ee7b7" : "var(--muted)";
    };
    $("autoFixBtn").onclick = () => { cfg.autoFix = !(cfg.autoFix !== false); saveState(); updateAutoFixBtn(); };
    updateAutoFixBtn();
    renderSidebar(); renderChat(); closeMobileSide(); };
        el.querySelector(".del-chat").onclick = (e) => { e.stopPropagation(); chats = chats.filter((x) => x.id !== c.id); if (activeId === c.id) activeId = chats[0]?.id || null; saveState(); const updateAutoFixBtn = () => {
      const on = cfg.autoFix !== false;
      const b = $("autoFixBtn");
      b.textContent = on ? "🔄 Auto-Fix: ON" : "🔄 Auto-Fix: OFF";
      b.style.borderColor = on ? "#10b981" : "var(--border)";
      b.style.color = on ? "#6ee7b7" : "var(--muted)";
    };
    $("autoFixBtn").onclick = () => { cfg.autoFix = !(cfg.autoFix !== false); saveState(); updateAutoFixBtn(); };
    updateAutoFixBtn();
    renderSidebar(); renderChat(); };
        chatListEl.appendChild(el);
      });
    }

    function renderChat() {
      chatEl.innerHTML = "";
      const active = getActive();
      if (!active || !active.messages.length) {
        const div = document.createElement("div"); div.className = "welcome";
        div.innerHTML = '<h1>আপনার Claude-স্টাইল AI Agent v5</h1><p>ভয়েস ইনপুট, ছবি বিশ্লেষণ, ফাইল/ZIP আপলোড, PDF সেভ এবং কোড থেকে এক ক্লিকে ZIP ডাউনলোড!</p><div class="starter-grid"></div>';
        const grid = div.querySelector(".starter-grid");
        STARTERS.forEach((st) => {
          const card = document.createElement("div"); card.className = "starter";
          card.innerHTML = "<strong>" + esc(st.title) + "</strong><span>" + esc(st.desc) + "</span>";
          card.onclick = () => { promptEl.value = st.prompt; sendMessage(); };
          grid.appendChild(card);
        });
        chatEl.appendChild(div); return;
      }
      active.messages.forEach((m, i) => {
        const wrap = document.createElement("div"); wrap.className = "msg-wrap " + m.role;
        const bub = document.createElement("div"); bub.className = "msg " + m.role;
        if (m.role === "assistant") {
          let badges = Array.isArray(m.tool_trace) && m.tool_trace.length
            ? '<div class="tool-badges">' + m.tool_trace.map((t) => '<span class="tool-badge">⚙ ' + esc(t.name) + (t.ok ? " ✓" : " ✕") + '</span>').join("") + '</div>'
            : "";
          bub.innerHTML = badges + renderMarkdown(m.content);
        } else {
          if (m.imgPreview) {
            const im = document.createElement("img"); im.src = m.imgPreview; im.className = "chat-img"; bub.appendChild(im);
          }
          const span = document.createElement("span"); span.textContent = m.displayText || m.content; bub.appendChild(span);
        }
        wrap.appendChild(bub);
        if (m.role === "assistant") {
          const meta = document.createElement("div"); meta.className = "msg-meta";
          const mLabel = MODELS.find((x) => x.id === m.model)?.name || m.model || "";
          const hasCode = /\\\`\\\`\\\`/.test(m.content);
          meta.innerHTML = '<span>' + esc(mLabel) + (m.ms ? " · " + (m.ms / 1000).toFixed(1) + "s" : "") + '</span>' +
            '<button onclick="copyMsg(' + i + ')">📋 Copy</button>' +
            '<button onclick="speakMsg(' + i + ')">🔊 শুনুন</button>' +
            (hasCode ? '<button onclick="dlZipMsg(' + i + ')">📦 ZIP</button>' : "");
          if (i === active.messages.length - 1) {
            const regen = document.createElement("button"); regen.textContent = "↻ Regenerate"; regen.onclick = () => regenerateLast(); meta.appendChild(regen);
          }
          wrap.appendChild(meta);
        }
        chatEl.appendChild(wrap);
      });
      chatEl.scrollTop = chatEl.scrollHeight;
    }

    async function callApi(active, imgToSend) {
      isBusy = true; sendBtn.disabled = true;
      const loadWrap = document.createElement("div"); loadWrap.className = "msg-wrap assistant";
      loadWrap.innerHTML = '<div class="msg assistant"><div class="typing"><i></i><i></i><i></i></div></div>';
      chatEl.appendChild(loadWrap); chatEl.scrollTop = chatEl.scrollHeight;

      const t0 = performance.now();
      try {
        const headers = { "Content-Type": "application/json" };
        if (cfg.accessKey) headers["X-Access-Key"] = cfg.accessKey;
        const res = await fetch("/api/chat", {
          method: "POST", headers,
          body: JSON.stringify({
            model: modelSel.value, persona: personaSel.value, enableTools: true, autoFix: cfg.autoFix !== false,
            customSystem: cfg.customSys, temperature: Number(cfg.temperature), maxTokens: Number(cfg.maxTokens),
            image: imgToSend || undefined,
            messages: active.messages.map(({ role, content }) => ({ role, content })),
          }),
        });
        const data = await res.json();
        const ms = Math.round(performance.now() - t0);
        if (!res.ok || data.error) active.messages.push({ role: "assistant", content: "⚠️ সমস্যা: " + (data.error || res.statusText), model: modelSel.value, ms });
        else active.messages.push({ role: "assistant", content: data.reply, model: data.model || modelSel.value, tool_trace: data.tool_trace || [], ms });
      } catch (err) {
        active.messages.push({ role: "assistant", content: "⚠️ নেটওয়ার্ক এরর: " + err.message, model: modelSel.value });
      } finally {
        isBusy = false; sendBtn.disabled = false; saveState(); renderChat(); promptEl.focus();
      }
    }

    async function sendMessage() {
      const rawText = promptEl.value.trim();
      if ((!rawText && !pendingImage && !pendingFiles.length) || isBusy) return;
      if (!getActive()) createChat();
      const active = getActive();

      let fullContent = rawText || (pendingImage ? "এই ছবিটি বিশ্লেষণ করে বাংলায় বিস্তারিত বলো।" : "এই ফাইলগুলো বিশ্লেষণ করো।");
      if (pendingFiles.length) {
        fullContent += "\\n\\n" + pendingFiles.map((f) => "[Attached File: " + f.name + "]\\n" + f.content).join("\\n\\n");
      }
      const imgData = pendingImage ? pendingImage.dataUrl : null;
      const displayLabel = rawText + (pendingFiles.length ? "\\n📎 " + pendingFiles.map((f) => f.name).join(", ") : "");

      if (!active.messages.length) active.title = (rawText || pendingImage?.name || pendingFiles[0]?.name || "নতুন চ্যাট").slice(0, 32);
      active.messages.push({ role: "user", content: fullContent, displayText: displayLabel.trim(), imgPreview: null });

      promptEl.value = ""; promptEl.style.height = "auto";
      pendingImage = null; pendingFiles = []; renderAttachments();
      saveState(); const updateAutoFixBtn = () => {
      const on = cfg.autoFix !== false;
      const b = $("autoFixBtn");
      b.textContent = on ? "🔄 Auto-Fix: ON" : "🔄 Auto-Fix: OFF";
      b.style.borderColor = on ? "#10b981" : "var(--border)";
      b.style.color = on ? "#6ee7b7" : "var(--muted)";
    };
    $("autoFixBtn").onclick = () => { cfg.autoFix = !(cfg.autoFix !== false); saveState(); updateAutoFixBtn(); };
    updateAutoFixBtn();
    renderSidebar(); renderChat();
      await callApi(active, imgData);
    }

    async function regenerateLast() {
      const active = getActive(); if (!active || isBusy) return;
      if (active.messages[active.messages.length - 1]?.role === "assistant") { active.messages.pop(); renderChat(); await callApi(active, null); }
    }

    sendBtn.onclick = sendMessage;
    promptEl.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
    promptEl.addEventListener("input", () => { promptEl.style.height = "auto"; promptEl.style.height = Math.min(promptEl.scrollHeight, 160) + "px"; });
    modelSel.onchange = () => { cfg.model = modelSel.value; saveState(); };
    personaSel.onchange = () => { cfg.persona = personaSel.value; saveState(); };
    $("newChatBtn").onclick = createChat;
    $("pdfBtn").onclick = () => { closeMobileSide(); window.print(); };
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

    const updateAutoFixBtn = () => {
      const on = cfg.autoFix !== false;
      const b = $("autoFixBtn");
      b.textContent = on ? "🔄 Auto-Fix: ON" : "🔄 Auto-Fix: OFF";
      b.style.borderColor = on ? "#10b981" : "var(--border)";
      b.style.color = on ? "#6ee7b7" : "var(--muted)";
    };
    $("autoFixBtn").onclick = () => { cfg.autoFix = !(cfg.autoFix !== false); saveState(); updateAutoFixBtn(); };
    updateAutoFixBtn();
    renderSidebar(); renderChat();
  </script>
</body>
</html>`;
}
