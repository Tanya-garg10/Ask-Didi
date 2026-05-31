# 🌸 Ask Didi — Demo Script

**Total time:** 5–6 minutes  
**Goal:** Show the problem, the unique angle, and let judges *feel* the product.

> Live URL: https://ask-didi-p4f1.vercel.app  
> Repo: https://github.com/Tanya-garg10/Ask-Didi

---

## 0 · Pre-demo checklist (do 5 min before)

- [ ] Open https://ask-didi-p4f1.vercel.app in **incognito** window (no cached login).
- [ ] **Wake up Render** by visiting `<backend-url>/api/health` once. Free tier sleeps after 15 min.
- [ ] Clear localStorage so demo starts fresh: open DevTools → Application → Local Storage → clear `askdidi:*` keys.
- [ ] Have a 2nd tab ready with the GitHub repo for the tech-stack slide.
- [ ] Plug in mic; allow mic permission once before the demo so the popup doesn't interrupt.

---

## 🎬 THE SCRIPT

### 1 · The Hook (45 sec)

> "Imagine you're 19. It's 2 AM. You just got your first job offer — but the salary is lower than you expected. You can't ask your dad — he'll just say 'take it'. You can't ask your friends — they're as confused as you are. There's no big sister to call.
>
> **That's the gap. Crores of Indian girls grow up without an elder sister to ask the awkward, scary, important questions of life — career, money, periods, harassment, breakups.**
>
> So we built one. Meet Didi 🌸 — your AI big sister, anytime, anonymous, judgment-free."

*Open* https://ask-didi-p4f1.vercel.app

### 2 · The Login Flow (30 sec)

> "Three ways to get in — Email/Password for regulars, Google for one-tap, or Anonymous Guest if you want zero footprint. All powered by Firebase Auth."

*Click "Continue as Guest"* → land on home.

### 3 · The Hero & Hub (30 sec)

> "First thing you see: 'Your AI Big Sister, Anytime'. And right below — Didi Hub. **18 specialized modes**, each tuned for a different conversation. Career today, period care tomorrow, interview prep next week. One sister, every form you need."

*Scroll past hero into Didi Hub.* Pause for cards to animate in.

### 4 · Live Chat — The Core (1 min)

*Click "Talk to Didi" button or scroll to ChatDemo.*

> "Watch what happens when I tell her something real."

Type:
```
Mujhe interview se bahut darr lag raha hai kal
```

> "Notice three things: One — she replies in Hinglish because *I* wrote in Hinglish. Two — the orb on the left is now pulsing in 'anxious' mode, because Hugging Face emotion AI tagged my message as fear. Three — her response isn't a generic chatbot 'don't worry, you'll do great' — she validates first, then gives a concrete grounding exercise."

*Wait for reply, point at orb mood, click "Speak Response".*

> "And she can speak it out loud — browser TTS so it feels human."

### 5 · Voice Input (30 sec)

*Click the mic icon.* Speak:

> "Didi, I want to start a side hustle but I'm scared of failing."

*Click mic again to stop. Wait for transcription + reply.*

> "That's Whisper Large v3 transcribing my voice through Groq, then the reply pipeline. Multilingual mic input, zero typing — for women who'd rather just talk."

### 6 · The Killer Feature — What Would Didi Do? (45 sec)

*Scroll up, click navbar's "✨ Hub" → click "What Would Didi Do?" card.*

Type:
```
Should I quit my stable IT job to start my own thing?
```

> "Most chatbots dodge decisions. Didi doesn't. She gives you 4 pros, 4 cons, names the risks, and tells you what *she'd* lean towards — and ends by reminding you the choice is yours. This is what an actual older sister does."

### 7 · Mood Tracker (45 sec)

*Back to home, click "Mood Tracker" card.*

> "One tap a day. After 3 days, Didi spots patterns. After 14, she gives you a one-paragraph reading of your week."

*Tap "Happy", show the bar chart filling in.* Click **"Summarize"** if you have demo data.

### 8 · Diary + AI Insights (45 sec)

*Click "Didi Diary" card.*

> "Your private journal. Encrypted in localStorage — never leaves your device. But when *you* choose, Didi reads your last 7 entries and shares observations: 'You used the word *exhausted* 4 times this week — what's draining you?' That's pattern recognition with empathy."

Type a sample entry → Save → Click **"Get Insight"**.

### 9 · Resume Analyzer (30 sec)

*Click "Resume Analyzer" card.*

> "Paste your resume. You get back: first impression, what's working, what to fix, **2 of your weak bullets rewritten** with action verb + metric + impact, and a final score out of 10. Specific. Honest. Free."

Paste a sample resume, click **Analyze**.

### 10 · Future Me Simulator (30 sec)

*Click "Future Me Simulator".*

> "This one's powerful. Tell her your goals and your current habits. She generates **three vivid two-year futures**: one if you stay consistent, one if you stay where you are today (no shaming, just honest), and one wildcard year. Plus the *one habit* you should start tomorrow."

Quick fill, generate.

### 11 · Safety Shield (30 sec)

*Scroll to SOS section on home page.*

> "If a girl types 'I feel unsafe' anywhere in Didi, she gets the SOS protocol: 4-step safety guide, emergency helplines (112, 1091, AASRA), legal awareness for POSH 2013 and PWDVA 2005, and — this is special — **WhatsApp live location share** to a trusted contact in one tap."

Show the WhatsApp widget and the Call 112/1091 buttons.

### 12 · The Tech (30 sec)

> "Stack: **React + Vite + Tailwind v4** for the frontend. **Express on Render** for backend. **Groq Llama 3.3 70B** for chat — sub-second responses. **Whisper Large v3** for voice. **Hugging Face** emotion classifier so the orb reflects mood. **Firebase Auth** with Google + Email + Anonymous. **Framer Motion** for the petal animations. Hash router for instant page transitions, no loading screens between modes."

### 13 · The Close (30 sec)

> "Ask Didi isn't just a chatbot. It's a women-first product:
> - 🌸 18 modes covering every part of a young woman's life — career, mental health, periods, money, safety
> - 🔒 Anonymous by default — no logs, no judgment, your secret is safe
> - 🌐 Hinglish, Hindi, Tamil, Bengali — talk how you actually talk
> - 💕 Built with the warmth of an elder sister, not the coldness of a chatbot
>
> **Because every girl deserves someone to ask.** Thank you."

---

## 🎯 If judges interrupt with questions

### "How do you make money?"
> "Free for individuals — that's a non-negotiable for accessibility. Revenue from B2B: campus partnerships (give every female undergrad a Didi account), corporate D&I programs (POSH compliance + women's wellness), and a paid Tier ₹99/month for unlimited Whisper transcripts and priority replies."

### "What about misuse?"
> "System prompt has hard rules: she refuses to roleplay anything harmful, never gives medical/legal verdicts, and any self-harm trigger immediately routes to AASRA + iCall numbers in the reply itself. We test these prompts weekly."

### "Why not just ChatGPT?"
> "ChatGPT is generic. Didi is calibrated. Every mode has a specialized system prompt — the Resume Analyzer always returns a fixed structure with a score, the Money Mentor always stays in INR, the Safety Shield always asks 'are you safe right now?' first. Plus, ChatGPT doesn't have the local-first journaling, mood tracker, streaks, or SOS WhatsApp share — those are product features, not LLM features."

### "Privacy?"
> "Diary, mood logs, goals — all in localStorage, never leaves the device. Chat goes through our backend to Groq with no user PII attached. Firebase Auth handles identity, but anonymous mode is a first-class option."

### "What if Groq is down?"
> "Backend has heuristic fallbacks for every endpoint. If Groq is rate-limited, Didi still replies — just with shorter, rule-based responses. The UI never breaks."

### "Why Hindi/Hinglish first?"
> "Because the gap is widest there. Indian girls grow up between languages and most AI tools assume English-only. Our system prompt enforces 'reply in the same script the user wrote in' — no language gatekeeping."

---

## 🎤 30-second elevator pitch (for offline)

> "Ask Didi is an AI big sister for Indian girls — anonymous, judgment-free, multilingual. 18 specialized modes from interview prep to period care to harassment SOS. Built with Groq Llama 3.3, Whisper voice, Firebase auth, and a women-first product mindset. Because every girl deserves someone to ask."

---

## 📦 Backup demo plan (if Wi-Fi dies)

1. Have a **screen recording** of the full flow on your laptop.
2. Have the **Groq API health page** screenshotted to prove infra works.
3. Worst case — show GitHub repo and walk through the architecture diagram in the README.

Good luck, sister. You've got this. 🌸
