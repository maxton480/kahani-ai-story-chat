# Kahani — AI Story Chat (Hinglish)

Zero-investment, mobile-first AI Story Chat **Web App (PWA)** — GitHub Pages par free host karne aur baad mein Android App (APK) banane ke liye ready.

## Features
- **4 Starter Hinglish Stories** (Romance, Drama, Mystery, Fantasy)
- **Custom Story Creator** (apna character/story banao, phone par save rahega)
- **Monetization Ready UI**:
  - Daily free message limit (`15/day`)
  - Rewarded Ad popup (`+5 messages` demo flow)
  - Banner Ad placeholder (Pro users ke liye auto-hide)
  - **Kahani Pro** subscription modal (`₹99/mo`, `₹799/yr` placeholder)
- **3 AI Modes**:
  1. **Demo Mode** (default — bina API key ke instant test)
  2. **OpenRouter Test Key** (Settings mein direct key daal kar test)
  3. **Cloudflare Worker Proxy** (production ke liye best — key 100% hidden)
- **Installable PWA** (`manifest.json` + `sw.js`) — phone mein app ki tarah install hota hai.

---

## Step 1: Abhi Test Kaise Karein?
Is folder mein `index.html` ko browser mein open karo (ya VS Code Live Server se chalao). App seedha **Demo Mode** mein chalega!

## Step 2: GitHub Pages Par Free Host Karna (₹0)
1. GitHub par ek naya public repo banao: `khani-ai-story-chat`.
2. Is folder ki saari files (`index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`) upload / push karo.
3. Repo **Settings → Pages → Build and deployment → Branch: `main` / `/ (root)` → Save**.
4. 1–2 minute mein tumhara live app link ready: `https://<username>.github.io/khani-ai-story-chat/`.

## Step 3: Real Free AI Connect Karna (Cloudflare Worker)
1. [OpenRouter](https://openrouter.ai) par free account banao aur API key lo.
2. [Cloudflare Workers](https://workers.cloudflare.com) par free account banao aur naya Worker create karo.
3. `worker/index.js` ka code paste karke deploy karo.
4. Worker **Settings → Variables and Secrets** mein secret add karo:
   - Name: `OPENROUTER_API_KEY`
   - Value: apni OpenRouter key
5. Worker ka URL copy karke Kahani app ke **Settings → Cloudflare Worker Proxy URL** mein paste karo (ya `app.js` mein default set kar do).

## Step 4: Next Steps (Earning & Android App)
- **Android APK:** GitHub Pages URL ko **PWABuilder** ya **Capacitor** se APK/AAB mein convert karo.
- **Ads:** AdMob (Android) ya web ad network se `runDemoRewardedAd()` aur `#homeAdBanner` ko replace karo.
- **Subscription:** Google Play Billing (Android) ya Razorpay (Web) se `isPro` unlock karo.

> **Play Store Tip:** Normal romance (PG-13), drama, fantasy aur mystery apps Play Store + AdMob par safely approve ho jaate hain. Explicit 18+ content avoid karo.
