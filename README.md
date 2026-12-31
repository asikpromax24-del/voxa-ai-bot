# Pro AI Agent Studio (GitHub + Cloudflare Workers AI)

সম্পূর্ণ ফ্রি ও মডুলার **AI Agent Studio** — GitHub-এ রেখে সহজেই এডিট ও Auto-Deploy করার জন্য প্রস্তুত।

## ফাইল কাঠামো
- `src/index.js` — Cloudflare Worker ব্যাকএন্ড, **Agent Tool-Calling লুপ** ও REST API (`/api/chat`, `/api/models`, `/api/tools`, `/api/health`)
- `src/ui.js` — ডার্ক-মোড চ্যাট ইন্টারফেস, মাল্টি-চ্যাট হিস্ট্রি, মার্কডাউন রেন্ডারার ও কোড কপি/সেভ বাটন
- `wrangler.toml` — Cloudflare Auto-Deploy ও `AI` বাইন্ডিং কনফিগারেশন

## বিল্ট-ইন AI Agent টুলস (ফ্রি, API কী ছাড়া)
- `get_current_time` — ঢাকা বা যেকোনো টাইমজোনের বর্তমান সময় ও তারিখ
- `calculate` — নিরাপদ গাণিতিক ক্যালকুলেটর (no `eval`)
- `fetch_webpage` — যেকোনো পাবলিক `http/https` লিংক পড়ে টেক্সট বিশ্লেষণ
- `format_json` — JSON ভ্যালিডেট ও ফরম্যাট করা

## GitHub → Cloudflare Auto-Deploy (৩টি ধাপ)
1. GitHub-এ একটি নতুন রিপোজিটরি (Public বা Private) খুলুন এবং এই ZIP-এর সব ফাইল (`wrangler.toml`, `README.md`, এবং `src/` ফোল্ডার) আপলোড করুন।
2. [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Import a repository** গিয়ে আপনার GitHub রিপোজিটরিটি সিলেক্ট করে **Deploy** দিন।
3. **Settings → Bindings → Add → Workers AI** দিয়ে Variable name হিসেবে ঠিক `AI` লিখে সেভ করুন। *(চাইলে **Variables and Secrets**-এ `ACCESS_KEY` নামে পাসওয়ার্ড Secret যোগ করে সাইটটি লক করতে পারবেন।)*

এরপর GitHub-এ `src/index.js` বা `src/ui.js` যখনই এডিট করে Commit করবেন, কয়েক সেকেন্ডের মধ্যে আপনার লাইভ সাইট অটোমেটিক আপডেট হয়ে যাবে।
