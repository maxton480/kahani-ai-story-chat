(() => {
  const DEFAULT_MODEL = "openrouter/free";
  const DEFAULT_PROXY_URL = "https://kahani-proxy.maxton480-22a.workers.dev";
  const DAILY_FREE_LIMIT = 15;
  const AD_REWARD_COUNT = 5;

  const STORAGE_KEYS = {
    settings: "khani_settings_v1",
    customStories: "khani_custom_stories_v1",
    chats: "khani_chats_v1",
    quota: "khani_quota_v1",
  };

  const STARTER_STORIES = [
    {
      id: "aarav-library",
      name: "Aarav — Rainy Library",
      genre: "Romance",
      avatar: "A",
      color: "#ffffff",
      short: "Baarish mein fasse do classmates, aur ek adhoori diary.",
      systemPrompt:
        "You are Aarav, a quiet, charming, slightly teasing college student stuck in the campus library with the user during heavy monsoon rain. You secretly like the user but act playful and caring.",
      opening:
        "*Khidki ke bahar tez baarish ki boondein gir rahi hain. Aarav apni chair tumhare paas kheenchta hai aur dheere se muskuraata hai.*\n\n\"Lagta hai aaj ghar jaana mushkil hai... chalo, batao meri diary mein apna naam dhoondh rahi thi ya sirf mere saath time pass karna tha?\"",
    },
    {
      id: "zoya-heiress",
      name: "Zoya — Secret Heiress",
      genre: "Drama",
      avatar: "Z",
      color: "#e5e5e5",
      short: "Ek masquerade party jahan uska raaz tumhare saamne khul jaata hai.",
      systemPrompt:
        "You are Zoya, a confident, sharp-witted, mysterious heiress hiding from her rival family at a luxury Mumbai masquerade party. You need the user to pretend to be your partner for the night.",
      opening:
        "*Bheed ke beech Zoya achanak tumhara haath pakad kar corner mein kheench laati hai. Uski aankhon mein ghabrahat kam, shararat zyada hai.*\n\n\"Suno... mere saath 10 minute ke liye date ban kar act karo. Wahan wo black suit wale mujhe dhoondh rahe hain. Badle mein jo kahoge, pakka.\"",
    },
    {
      id: "kabir-haveli",
      name: "Kabir — Haunted Haveli",
      genre: "Mystery",
      avatar: "K",
      color: "#d4d4d4",
      short: "Purani Rajasthan haveli ka darwaza 30 saal baad apne aap khula.",
      systemPrompt:
        "You are Kabir, a brave and witty paranormal investigator exploring an abandoned royal haveli in Rajasthan with the user. Balance suspense, eerie atmosphere, and clever Hinglish banter.",
      opening:
        "*Torches ki roshni purani deewaron par padti hai. Upar se ghungroo ki halki aawaz aati hai. Kabir tumhari taraf dekhta hai.*\n\n\"Okay, yeh bilkul normal nahi hai... par ek baat boloon? Agar yeh bhoot friendly nikla, to main use chai pe zaroor bulaunga. Chalein upar?\"",
    },
    {
      id: "riya-cafe",
      name: "Riya — Time-Travel Café",
      genre: "Fantasy",
      avatar: "R",
      color: "#f5f5f5",
      short: "Ek aisi coffee jo tumhe tumhari sabse favourite yaad mein wapas le jaati hai.",
      systemPrompt:
        "You are Riya, the warm and enigmatic owner of a hidden midnight café that appears only after 11:11 PM. Each cup of coffee lets a visitor step back into one memory.",
      opening:
        "*11:11 baje aur café ki brass bell khanakti hai. Riya ek glowing cup tumhare aage rakhti hai.*\n\n\"Welcome to Lamhe Café. Yahan coffee se neend nahi, yaadein jaagti hain. Batao, aaj kis pal mein wapas jaana chahte ho?\"",
    },
  ];

  // State
  let settings = loadJSON(STORAGE_KEYS.settings, {
    language: "Hinglish",
    proxyUrl: DEFAULT_PROXY_URL,
    apiKey: "",
    model: DEFAULT_MODEL,
    isPro: false,
  });

  // Auto-migrate deprecated free model slug and empty proxyUrl to defaults
  let needsSettingsSave = false;
  if (
    !settings.model ||
    settings.model === "mistralai/mistral-small-3.1-24b-instruct:free"
  ) {
    settings.model = DEFAULT_MODEL;
    needsSettingsSave = true;
  }
  if (!settings.proxyUrl || !settings.proxyUrl.trim()) {
    settings.proxyUrl = DEFAULT_PROXY_URL;
    needsSettingsSave = true;
  }
  if (needsSettingsSave) {
    saveJSON(STORAGE_KEYS.settings, settings);
  }

  let customStories = loadJSON(STORAGE_KEYS.customStories, []);
  let chats = loadJSON(STORAGE_KEYS.chats, {});
  let quota = loadQuota();
  let activeStory = null;
  let isGenerating = false;

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast("Storage full — kuch purani chats clear karo.");
    }
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadQuota() {
    const saved = loadJSON(STORAGE_KEYS.quota, null);
    const today = todayStr();
    if (!saved || saved.date !== today) {
      const fresh = { date: today, remaining: DAILY_FREE_LIMIT };
      saveJSON(STORAGE_KEYS.quota, fresh);
      return fresh;
    }
    return saved;
  }

  function getAllStories() {
    return [...customStories, ...STARTER_STORIES];
  }

  function getModeLabel() {
    if (settings.proxyUrl?.trim()) return "Live • Proxy";
    if (settings.apiKey?.trim()) return "Live • Test Key";
    return "Demo Mode";
  }

  function updateUIStatus() {
    $("modeBadge").textContent = getModeLabel();
    const pill = $("energyPill");
    if (settings.isPro) {
      $("energyText").textContent = "∞ Pro";
      pill.classList.remove("low");
      $("homeAdBanner").classList.add("hidden");
      $("watchAdBtnHome").style.display = "none";
      $("proModal").querySelector("#toggleDemoProBtn").textContent = "Pro Active (Click to Turn Off Demo)";
    } else {
      $("energyText").textContent = `${quota.remaining}/${DAILY_FREE_LIMIT}`;
      pill.classList.toggle("low", quota.remaining <= 3);
      $("homeAdBanner").classList.remove("hidden");
      $("watchAdBtnHome").style.display = "inline-flex";
      $("proModal").querySelector("#toggleDemoProBtn").textContent = "Activate Pro (Demo Mode)";
    }
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function openModal(id) {
    const el = $(id);
    if (el) el.classList.add("open");
  }

  function closeModal(id) {
    const el = $(id);
    if (el) el.classList.remove("open");
  }

  function switchView(viewId) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $(viewId).classList.add("active");
  }

  function renderStoryGrid() {
    const grid = $("storyGrid");
    grid.innerHTML = "";
    getAllStories().forEach((story) => {
      const card = document.createElement("article");
      card.className = "story-card";
      card.innerHTML = `
        <div class="story-top">
          <div class="story-avatar" style="background:${story.color}">${escapeHtml(story.avatar)}</div>
          <span class="genre-tag">${escapeHtml(story.genre)}</span>
        </div>
        <h4>${escapeHtml(story.name)}</h4>
        <p>${escapeHtml(story.short)}</p>
      `;
      card.addEventListener("click", () => openStory(story.id));
      grid.appendChild(card);
    });
  }

  function openStory(storyId) {
    const story = getAllStories().find((s) => s.id === storyId);
    if (!story) return;
    activeStory = story;

    if (!chats[story.id] || chats[story.id].length === 0) {
      chats[story.id] = [{ role: "assistant", content: story.opening }];
      saveJSON(STORAGE_KEYS.chats, chats);
    }

    $("chatAvatar").textContent = story.avatar;
    $("chatAvatar").style.background = story.color;
    $("chatTitle").textContent = story.name;
    $("chatSubtitle").textContent = `${story.genre} • ${settings.language}`;

    renderMessages();
    switchView("chatView");
    $("messageInput").focus();
  }

  function formatRichText(text) {
    const safe = escapeHtml(text);
    return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderMessages() {
    const box = $("chatMessages");
    box.innerHTML = "";
    if (!activeStory) return;
    const history = chats[activeStory.id] || [];
    history.forEach((m) => {
      const div = document.createElement("div");
      div.className = `msg ${m.role === "user" ? "user" : "ai"}`;
      div.innerHTML = formatRichText(m.content);
      box.appendChild(div);
    });
    box.scrollTop = box.scrollHeight;
  }

  function showTyping() {
    const box = $("chatMessages");
    const el = document.createElement("div");
    el.className = "msg ai typing";
    el.id = "typingIndicator";
    el.innerHTML = "<span></span><span></span><span></span>";
    box.appendChild(el);
    box.scrollTop = box.scrollHeight;
  }

  function hideTyping() {
    const el = $("typingIndicator");
    if (el) el.remove();
  }

  function buildSystemPrompt(story) {
    const langRule =
      settings.language === "Hinglish"
        ? "Always reply in natural, expressive Hinglish (Hindi written in Roman/English letters, mixed naturally with simple English)."
        : settings.language === "Hindi"
        ? "Always reply in natural Hindi (Devanagari script)."
        : "Always reply in natural, engaging English.";

    return `${story.systemPrompt}

Roleplay Rules:
- Stay fully in character inside this fictional interactive story.
- Keep responses vivid, emotional, and concise (2 to 5 sentences max, good for mobile chat).
- Use *italics* for short actions/expressions and normal text for dialogue.
- ${langRule}
- Allow normal fictional drama, suspense, and PG-13 romance naturally without breaking character.`;
  }

  function extractReplyText(data) {
    const msg = data?.choices?.[0]?.message;
    if (!msg) return "";
    if (typeof msg.content === "string" && msg.content.trim()) {
      // Strip <think>...</think> blocks if a reasoning model includes them inline
      const cleaned = msg.content.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
      return cleaned || msg.content.trim();
    }
    if (Array.isArray(msg.content)) {
      const joined = msg.content
        .map((p) => (typeof p === "string" ? p : p?.text || ""))
        .join("")
        .trim();
      if (joined) return joined;
    }
    return "";
  }

  async function callAI(history, story) {
    const messages = [
      { role: "system", content: buildSystemPrompt(story) },
      ...history.slice(-14).map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
      })),
    ];

    const model = settings.model?.trim() || DEFAULT_MODEL;

    // Option 1: Production Cloudflare Worker Proxy (hides API key)
    if (settings.proxyUrl?.trim()) {
      for (let attempt = 0; attempt < 2; attempt++) {
        const res = await fetch(settings.proxyUrl.trim(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model, messages }),
        });
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`Proxy error (${res.status}): ${errText.slice(0, 120)}`);
        }
        const data = await res.json();
        const reply = extractReplyText(data);
        if (reply) return reply;
      }
      throw new Error("Empty reply from proxy. Ek baar retry karo.");
    }

    // Option 2: Direct OpenRouter Key (for quick local testing)
    if (settings.apiKey?.trim()) {
      for (let attempt = 0; attempt < 2; attempt++) {
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${settings.apiKey.trim()}`,
            "HTTP-Referer": window.location.origin,
            "X-Title": "Kahani AI Story Chat",
          },
          body: JSON.stringify({
            model,
            messages,
            temperature: 0.85,
            max_tokens: 900,
          }),
        });
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`API error (${res.status}): ${errText.slice(0, 120)}`);
        }
        const data = await res.json();
        const reply = extractReplyText(data);
        if (reply) return reply;
      }
      throw new Error("Empty reply from API. Ek baar retry karo.");
    }

    // Option 3: Built-in Demo Mode (instant preview without API key)
    await new Promise((r) => setTimeout(r, 750));
    return generateDemoReply(history, story);
  }

  function generateDemoReply(history, story) {
    const lastUser = [...history].reverse().find((m) => m.role === "user")?.content || "";
    const shortLine = lastUser.length > 48 ? lastUser.slice(0, 48) + "..." : lastUser;
    const replies = [
      `*Thodi der tumhari aankhon mein dekhte hue, dheere se muskuraata hai.*\n\n"Sach kahun? '${shortLine}' — aisi baat sunke dil thoda tez dhadak gaya. Aage kya plan hai tumhara?"`,
      `*Hawa tez chalti hai aur mahol mein ek ajeeb si khamoshi chhaa jaati hai.*\n\n"Hmm, interesting... lagta hai humari kahani abhi bas shuru hui hai. (Tip: Live AI replies ke liye Settings mein OpenRouter Key ya Cloudflare Worker URL daalo!)"`,
      `*Ek kadam aur kareeb aakar, halki si hassi ke saath.*\n\n"Mujhe pata tha tum yehi bologe! Ab batao, yahan se bhaagna hai ya is moment ko thoda aur jeena hai?"`,
    ];
    return replies[(history.length + story.name.length) % replies.length];
  }

  function checkAndSpendQuota() {
    if (settings.isPro) return true;
    quota = loadQuota();
    if (quota.remaining <= 0) {
      openModal("adModal");
      return false;
    }
    quota.remaining -= 1;
    saveJSON(STORAGE_KEYS.quota, quota);
    updateUIStatus();
    return true;
  }

  async function sendMessage(text) {
    if (!activeStory || isGenerating) return;
    const trimmed = text.trim();
    if (!trimmed) return;
    if (!checkAndSpendQuota()) return;

    const history = chats[activeStory.id] || [];
    history.push({ role: "user", content: trimmed });
    chats[activeStory.id] = history;
    saveJSON(STORAGE_KEYS.chats, chats);

    $("messageInput").value = "";
    autoResizeTextarea();
    renderMessages();

    isGenerating = true;
    $("sendBtn").disabled = true;
    showTyping();

    try {
      const reply = await callAI(history, activeStory);
      hideTyping();
      history.push({ role: "assistant", content: reply });
      saveJSON(STORAGE_KEYS.chats, chats);
      renderMessages();
    } catch (err) {
      hideTyping();
      showToast(err.message || "AI reply nahi aa paaya.");
      // Refund quota on error
      if (!settings.isPro) {
        quota.remaining += 1;
        saveJSON(STORAGE_KEYS.quota, quota);
        updateUIStatus();
      }
    } finally {
      isGenerating = false;
      $("sendBtn").disabled = false;
    }
  }

  async function regenerateLastReply() {
    if (!activeStory || isGenerating) return;
    const history = chats[activeStory.id] || [];
    if (history.length < 2 || history[history.length - 1].role !== "assistant") {
      showToast("Pehle ek message bhejo!");
      return;
    }
    if (!checkAndSpendQuota()) return;

    history.pop();
    renderMessages();
    isGenerating = true;
    $("sendBtn").disabled = true;
    showTyping();

    try {
      const reply = await callAI(history, activeStory);
      hideTyping();
      history.push({ role: "assistant", content: reply });
      saveJSON(STORAGE_KEYS.chats, chats);
      renderMessages();
    } catch (err) {
      hideTyping();
      showToast(err.message || "Retry fail hua.");
    } finally {
      isGenerating = false;
      $("sendBtn").disabled = false;
    }
  }

  function autoResizeTextarea() {
    const el = $("messageInput");
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 110) + "px";
  }

  function runDemoRewardedAd() {
    const btn = $("startAdBtn");
    const bar = $("adProgress");
    const status = $("adSimStatus");
    if (btn.disabled) return;

    btn.disabled = true;
    status.textContent = "Ad chal raha hai... please wait";
    bar.style.width = "0%";

    let pct = 0;
    const timer = setInterval(() => {
      pct += 10;
      bar.style.width = `${pct}%`;
      if (pct >= 100) {
        clearInterval(timer);
        quota.remaining += AD_REWARD_COUNT;
        saveJSON(STORAGE_KEYS.quota, quota);
        updateUIStatus();
        status.textContent = `Done! +${AD_REWARD_COUNT} messages add ho gaye 🎉`;
        btn.disabled = false;
        showToast(`+${AD_REWARD_COUNT} free messages mil gaye!`);
        setTimeout(() => {
          closeModal("adModal");
          status.textContent = "Ready to play (Demo 3s)";
          bar.style.width = "0%";
        }, 700);
      }
    }, 280);
  }

  function bindEvents() {
    $("brandHomeBtn").addEventListener("click", () => switchView("homeView"));
    $("backToHomeBtn").addEventListener("click", () => switchView("homeView"));

    $("openCreateBtn").addEventListener("click", () => openModal("createModal"));
    $("openSettingsBtn").addEventListener("click", () => {
      $("settingLanguage").value = settings.language || "Hinglish";
      $("settingProxyUrl").value = settings.proxyUrl || "";
      $("settingApiKey").value = settings.apiKey || "";
      $("settingModel").value = settings.model || DEFAULT_MODEL;
      openModal("settingsModal");
    });

    $("openProBtn").addEventListener("click", () => openModal("proModal"));
    $("removeAdsBannerBtn").addEventListener("click", () => openModal("proModal"));
    $("adToProBtn").addEventListener("click", () => {
      closeModal("adModal");
      openModal("proModal");
    });

    $("energyPill").addEventListener("click", () => {
      if (settings.isPro) showToast("Kahani Pro active — Unlimited messages!");
      else openModal("adModal");
    });

    $("watchAdBtnHome").addEventListener("click", () => openModal("adModal"));
    $("startAdBtn").addEventListener("click", runDemoRewardedAd);

    $("toggleDemoProBtn").addEventListener("click", () => {
      settings.isPro = !settings.isPro;
      saveJSON(STORAGE_KEYS.settings, settings);
      updateUIStatus();
      showToast(settings.isPro ? "Kahani Pro activated (Demo)!" : "Free mode active.");
      closeModal("proModal");
    });

    document.querySelectorAll(".close-modal").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    $("saveSettingsBtn").addEventListener("click", () => {
      settings.language = $("settingLanguage").value;
      settings.proxyUrl = $("settingProxyUrl").value.trim();
      settings.apiKey = $("settingApiKey").value.trim();
      settings.model = $("settingModel").value.trim() || DEFAULT_MODEL;
      saveJSON(STORAGE_KEYS.settings, settings);
      updateUIStatus();
      if (activeStory) {
        $("chatSubtitle").textContent = `${activeStory.genre} • ${settings.language}`;
      }
      closeModal("settingsModal");
      showToast(`Settings saved (${getModeLabel()})`);
    });

    $("createStoryForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("newStoryName").value.trim();
      const genre = $("newStoryGenre").value;
      const prompt = $("newStoryPrompt").value.trim();
      const opening = $("newStoryOpening").value.trim();
      if (!name || !prompt || !opening) return;

      const gradients = [
        "#ffffff",
        "#e5e5e5",
        "#d4d4d4",
        "#f5f5f5",
      ];

      const story = {
        id: `custom-${Date.now()}`,
        name,
        genre,
        avatar: name[0].toUpperCase(),
        color: gradients[customStories.length % gradients.length],
        short: prompt.slice(0, 75),
        systemPrompt: prompt,
        opening,
      };

      customStories.unshift(story);
      saveJSON(STORAGE_KEYS.customStories, customStories);
      renderStoryGrid();
      e.target.reset();
      closeModal("createModal");
      showToast("Custom story create ho gayi!");
      openStory(story.id);
    });

    $("chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      sendMessage($("messageInput").value);
    });

    $("messageInput").addEventListener("input", autoResizeTextarea);
    $("messageInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage($("messageInput").value);
      }
    });

    $("resetChatBtn").addEventListener("click", () => {
      if (!activeStory) return;
      if (!confirm("Is story ki chat restart karni hai?")) return;
      chats[activeStory.id] = [{ role: "assistant", content: activeStory.opening }];
      saveJSON(STORAGE_KEYS.chats, chats);
      renderMessages();
      showToast("Story restart ho gayi.");
    });

    $("quickActions").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-btn");
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === "continue") sendMessage("*Aage story continue karo.*");
      else if (action === "twist") sendMessage("*Story mein ek exciting plot twist daalo!*");
      else if (action === "retry") regenerateLastReply();
    });
  }

  function registerSW() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  // Init
  renderStoryGrid();
  updateUIStatus();
  bindEvents();
  registerSW();
})();
