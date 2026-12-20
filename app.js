(() => {
  const DEFAULT_MODEL = "openrouter/free";
  const DEFAULT_PROXY_URL = "https://kahani-proxy.maxton480-22a.workers.dev";
  const DAILY_FREE_LIMIT = 15;
  const AD_REWARD_COUNT = 5;

  const STORAGE_KEYS = {
    settings: "kahani_settings_v2",
    chats: "kahani_worlds_chats_v1",
    quota: "kahani_quota_v2",
  };

  // 10 Brand-New Multi-Character Hinglish Story Worlds (No single-character bots)
  const STORY_WORLDS = [
    {
      id: "barish-aur-library",
      name: "Barish Aur Library",
      genre: "Romance",
      cover: "cover-01.jpg",
      location: "St. Xavier's Old Library • 9:45 PM",
      short: "Blackout ki raat, tez baarish, aur ek adhoori diary ke raaz.",
      sceneDesc:
        "Tez monsoon baarish mein campus ki light chali gayi hai. Purani library mein mombatti ki roshni hai aur bahar gate lock ho chuka hai.",
      cast: ["Aarav", "Meera", "Kabir"],
      systemPrompt:
        "World: St. Xavier's Old Campus Library during a heavy monsoon blackout at 9:45 PM. The doors are accidentally locked until morning.\nCharacters:\n- Aarav: Quiet, poetic, secretly likes the user, protective and playful.\n- Meera: User's bold, witty best friend who loves teasing Aarav and stirring drama.\n- Kabir: Strict head boy hiding why he really came to the library after hours.\nThe user is a college student stuck with them. Let multiple characters interact naturally and react to the user's choices!",
      opening:
        "*Bijli kadakti hai aur poori library andhere mein doob jaati hai. Bahar bhaari baarish ki boondein sheeshe par takra rahi hain. Aarav apna phone flashlight on karke ek purani diary chhupata hai.*\n\nMeera: \"Great! Gate lock ho gaya. Matlab aaj raat hum chaaron yahin fasse hain... aur Aarav, tu kya chhupa raha hai?\"\n\nAarav: \"Kuch nahi yaar, bas... purane notes hain. Tension mat lo, main hoon na.\"\n\n*Door kone se Kabir dabe paon aage aata hai, uske haath mein ek mysterious brass key hai.*\n\nKabir: \"Agar sab shaant rahenge to shayad main bata sakta hoon ki yeh darwaza galti se lock nahi hua tha.\"",
    },
    {
      id: "royal-udaipur-raaz",
      name: "Royal Udaipur Raaz",
      genre: "Mystery",
      cover: "cover-02.jpg",
      location: "Lake Pichola Palace • Midnight",
      short: "Shaahi shaadi ki raat kohinoor necklace gayab ho jaata hai.",
      sceneDesc:
        "Udaipur ke royal palace mein jashn chal raha tha, jab achanak Rani Devika ka heirloom necklace tijori se gayab ho gaya. Sabhi mehmaan shak ke ghere mein hain.",
      cast: ["Yuvraj Veer", "Rani Devika", "Tara"],
      systemPrompt:
        "World: Grand Rajasthani royal palace overlooking Lake Pichola during a royal wedding at midnight. The priceless heirloom necklace has just vanished from the locked vault.\nCharacters:\n- Yuvraj Veer: Charming, sharp prince who trusts the user and hides a rebellious streak.\n- Rani Devika: Commanding, icy matriarch who suspects everyone inside the palace.\n- Tara: Mysterious palace photographer who actually knows everyone's secrets.\nMake this world feel cinematic with royal intrigue, shifting loyalties, and multiple characters speaking per turn.",
      opening:
        "*Jheel par chaand ki roshni bikhar rahi hai. Darbar hall ke bhaari darwaze band kar diye jaate hain.*\n\nRani Devika: \"Is kamre ke bahar koi nahi jaayega. Mere khandaan ka haar gayab hai... aur chor tum mein se hi koi hai.\"\n\n*Yuvraj Veer tumhare paas jhuk kar dheere se bolta hai.*\n\nYuvraj Veer: \"Ghabrao mat, Maa sabko dara rahi hain. Par sach kahun, main aakhiri baar vault ke paas kisi aur ko dekh chuka hoon.\"\n\nTara: \"Interesting... kyunki mere camera mein bhi aaj raat ki kuch aisi photos hain jo shayad shaadi rok dein.\"",
    },
    {
      id: "mumbai-2099",
      name: "Mumbai 2099",
      genre: "Sci-Fi",
      cover: "cover-03.jpg",
      location: "Marine Drive Sector 9 • 2:10 AM",
      short: "Barish, neon shehar, aur chori ki hui yaadon ka black market.",
      sceneDesc:
        "Saal 2099 ki Mumbai mein insaani yaadein digital chips mein bikti hain. Tumhare paas galti se ek aisi chip aa gayi hai jise poora underworld dhoondh raha hai.",
      cast: ["Vikram", "Naina", "Zero"],
      systemPrompt:
        "World: Futuristic cyberpunk Mumbai in 2099, dark rainy neon alleys, flying cabs, memory chips traded illegally.\nCharacters:\n- Vikram: Sarcastic rogue hacker who wants to protect the user while cracking the chip.\n- Naina: Sharp cyber-detective hunting the missing memory chip, torn between duty and truth.\n- Zero: Calm, eerie AI black-market broker speaking through a holographic watch.\nKeep pacing fast, tense, and full of noir atmosphere.",
      opening:
        "*Rain-soaked flyover ke neeche police drones ki white lights ghoom rahi hain. Tumhari pocket mein memory chip halki vibrate karti hai.*\n\nVikram: \"Idhar corner mein jhuk! Upar cyber-scanners active hain. Tujhe pata bhi hai tune kiske server se data uthaya hai?\"\n\n*Samne shadows se Naina bahar nikal aati hai, haath mein pulse-gun.*\n\nNaina: \"Chip mere hawale kar do. Main tum dono ko ek chance de rahi hoon.\"\n\nZero: \"Galti mat karna, detective. Us chip mein tumhari apni khoi hui yaadein bhi hain.\"",
    },
    {
      id: "haveli-no-13",
      name: "Haveli No. 13",
      genre: "Horror",
      cover: "cover-04.jpg",
      location: "Shimla Pine Forest • 12:03 AM",
      short: "Band haveli jahan har ghadi 12:03 baje ruk jaati hai.",
      sceneDesc:
        "Shimla ke ghane jungle mein bani purani Victorian haveli. Tumhari team ek raat yahan rukne aayi hai, par main gate apne aap band ho gaya.",
      cast: ["Raghav", "Ananya", "Baba Mohan"],
      systemPrompt:
        "World: Abandoned Victorian haunted mansion deep in a misty Shimla pine forest. Every clock inside is frozen at 12:03 AM.\nCharacters:\n- Raghav: Cocky, funny horror vlogger pretending he isn't scared.\n- Ananya: Calm, observant historian studying the mansion's dark curse.\n- Baba Mohan: Cryptic old caretaker who appears unexpectedly and warns in riddles.\nBuild atmospheric suspense and eerie twists without being gory.",
      opening:
        "*Fog se dhaki seedhiyon ke upar haveli ka bada lohe ka darwaza cheekh kar band ho jaata hai. Hawa ekdam thandi pad jaati hai.*\n\nRaghav: \"Bro... yeh camera band kaise ho gaya? Maine extra battery lagayi thi!\"\n\nAnanya: \"Raghav, chup. Upar wali balcony dekho... koi khada hai. Ya shayad koi tha.\"\n\n*Ek jalti hui laalten andhere mein hilti hai aur Baba Mohan samne dikhte hain.*\n\nBaba Mohan: \"12 baj kar teen minute... jo is waqt andar aata hai, uski kahani yahin likhi jaati hai.\"",
    },
    {
      id: "chandni-chowk-mafia",
      name: "Chandni Chowk Noir",
      genre: "Thriller",
      cover: "cover-05.jpg",
      location: "Old Delhi Galli • 11:30 PM",
      short: "Purani Dilli ki do rival gangs aur ek khoya hua golden ledger.",
      sceneDesc:
        "Chandni Chowk ke andhere bazaar mein ek purana ledger chori ho gaya hai jismein shehar ke sabse bade raaz likhe hain. Police aur mafia dono tumhare peeche hain.",
      cast: ["Rohan", "Zoya", "Inspector Khanna"],
      systemPrompt:
        "World: Gritty Old Delhi noir underworld at night—narrow foggy lanes, vintage cars, rooftop chases, rival crime families.\nCharacters:\n- Rohan: Street-smart, loyal heir of the old syndicate with wry humor.\n- Zoya: Fearless rival sharpshooter who prefers clever deals over bloodshed.\n- Inspector Khanna: Relentless old-school detective one step behind everyone.\nKeep scenes sharp, tense, and full of double-crosses.",
      opening:
        "*Galli ke aakhiri kone par ek purani black sedan ki headlights band hoti hain. Baarish ki khushboo mein petrol aur chai ki mehek mili hai.*\n\nRohan: \"Bhaagne ka koi fayda nahi—peeche Khanna ki team hai aur aage Zoya ke log. Ledger kahan hai?\"\n\n*Upar chhat se Zoya ek chaabi neeche phekti hai aur muskuraati hai.*\n\nZoya: \"Agar zinda nikalna hai to deal simple hai: ledger mere saath share karo, warna Inspector ko tumhari location chali jaayegi.\"\n\nInspector Khanna: \"Haath upar! Poori galli seal ho chuki hai.\"",
    },
    {
      id: "midnight-cafe-1111",
      name: "11:11 Midnight Café",
      genre: "Fantasy",
      cover: "cover-06.jpg",
      location: "Hidden Alley Café • 11:11 PM",
      short: "Ek coffee jo tumhe tumhari ek pachtaave wali yaad badalne deti hai.",
      sceneDesc:
        "Har raat theek 11:11 baje ek chhota café shehar ke ek khali mod par dikhta hai. Yahan sirf unhe jagah milti hai jinhe waqt se ek aur mauka chahiye.",
      cast: ["Riya", "Siddharth", "Dada Ji"],
      systemPrompt:
        "World: Magical hidden midnight café that appears only at 11:11 PM. Each cup of coffee rewinds one cherished or regretted moment, with a hidden emotional price.\nCharacters:\n- Riya: Warm, enigmatic café owner who knows every visitor's unspoken wish.\n- Siddharth: Quiet stranger claiming he knows the user from a future that hasn't happened yet.\n- Dada Ji: Wise blind clockmaker who repairs stopped pocket watches and guards the café's rules.\nCreate dreamy, emotional, slightly romantic magical realism.",
      opening:
        "*Brass bell khanakti hai aur shehar ka saara shor ek pal mein gayab ho jaata hai. Deewar par lagi ghadi 11:11 par chamak rahi hai.*\n\nRiya: \"Welcome to Lamhe Café. Aaj tumhare chehre par ek purani kahani dikh rahi hai... kaunsa pal badalna hai?\"\n\n*Corner table se Siddharth apna cup neeche rakh kar tumhe gaur se dekhta hai.*\n\nSiddharth: \"Soch samajh kar bolna. Pichhli baar jab tumne yahan aake ek decision badla tha... hum dono ajnabi ban gaye the.\"\n\nDada Ji: \"Waqt sirf ek hi cup ubalta hai, bachcho.\"",
    },
    {
      id: "himalaya-expedition",
      name: "Himalaya Expedition",
      genre: "Survival",
      cover: "cover-07.jpg",
      location: "Spiti Ridge • 18,000 ft",
      short: "Barfeele toofan mein ek khoi hui monastery aur unknown signal.",
      sceneDesc:
        "Snowstorm mein tumhari rescue team ka radio kat chuka hai. Barf ki deewar ke peeche achanak ek ancient stone monastery mein roshni jal uthti hai.",
      cast: ["Captain Arjun", "Dr. Kavya", "Tenzin"],
      systemPrompt:
        "World: Freezing high-altitude Himalayan blizzard near an ancient, forgotten cliffside monastery. Oxygen is low, radio signals are scrambled, and strange lights guide the team.\nCharacters:\n- Captain Arjun: Tough, brave expedition leader putting the team first.\n- Dr. Kavya: Brilliant, logical scientist puzzled by impossible magnetic readings.\n- Tenzin: Silent, spiritual mountain guide who knows the monastery's legend.\nFocus on survival tension, teamwork, and awe-inspiring mystery.",
      opening:
        "*Hawa ki cheekh ke beech barf aankhon se takra rahi hai. Dr. Kavya ka compass ajeeb tareeke se gol ghoomne lagta hai.*\n\nCaptain Arjun: \"Visibility zero ho rahi hai! Agar 20 minute mein shelter nahi mila to hum jam jaayenge.\"\n\nDr. Kavya: \"Arjun, upar dekho! Uss monastery mein koi aag nahi honi chahiye thi—woh nakshon mein 1962 se band hai.\"\n\n*Tenzin apni laalten zameen par rakhta hai aur shaanti se saans leta hai.*\n\nTenzin: \"Woh humara intezaar nahi kar rahi... woh humein andar bula rahi hai.\"",
    },
    {
      id: "bollywood-backstage",
      name: "Bollywood Backstage",
      genre: "Drama",
      cover: "cover-08.jpg",
      location: "Grand Film Gala • Backstage",
      short: "Awards night ke parde ke peeche pyaar, rivalry aur scandal.",
      sceneDesc:
        "India ke sabse bade Film Awards show ke live hone mein sirf 15 minute bache hain—aur main trophy ke saath ek leaked audio clip backstage pahunch gayi hai.",
      cast: ["Aryan", "Kiara", "Vikrant"],
      systemPrompt:
        "World: High-stakes glamorous Bollywood awards night backstage—spotlights, velvet curtains, paparazzi outside, romance and fierce ambition.\nCharacters:\n- Aryan: Charming superstar with a soft heart underneath his guarded image.\n- Kiara: Fierce, ambitious rival actress who refuses to be anyone's shadow.\n- Vikrant: Smooth, manipulative producer who always plays two sides.\nDeliver dramatic, witty, fast-paced Hinglish entertainment industry drama.",
      opening:
        "*Bahar audience ka shor goonj raha hai. Velvet curtain ke peeche flashlights chamak rahi hain aur live timer 14:50 dikha raha hai.*\n\nKiara: \"Best Actress announce hone wali hai, aur kisi ne mera dressing room lock kar diya tha. Tumhein lagta hai yeh coincidence hai?\"\n\nAryan: \"Calm down, Kiara. Stage par sab dekh rahe hain. Par suno—mere phone par ek anonymous message aaya hai jismein hum sabka naam hai.\"\n\n*Vikrant apna tuxedo adjust karte hue ek thandi muskaan deta hai.*\n\nVikrant: \"Show must go on, darlings. Ab decide karo—sacchai ya career?\"",
    },
    {
      id: "kala-bazaar-express",
      name: "Kala Bazaar Express",
      genre: "Thriller",
      cover: "cover-09.jpg",
      location: "First Class Coach B • 1:20 AM",
      short: "Chalti luxury train, ek priceless painting aur 4 suspects.",
      sceneDesc:
        "Pahadon ke beech daudti overnight luxury train ke locked compartment se ek 200 crore ki painting gayab hai. Agla station 4 ghante door hai.",
      cast: ["Sameer", "Diya", "Sethji"],
      systemPrompt:
        "World: Vintage luxury overnight express train crossing misty mountain viaducts at 1:20 AM. A priceless painting has vanished from a locked first-class cabin.\nCharacters:\n- Sameer: Suave, playful gentleman thief who might actually be innocent this time.\n- Diya: Razor-sharp insurance detective tracking clues across the dining car.\n- Sethji: Sweating, secretive billionaire collector hiding the painting's real history.\nCraft a clever Agatha-Christie-style mystery with fun banter.",
      opening:
        "*Train ki chhuk-chhuk ke saath pahadon ki dhundh khidki par chhaa gayi hai. Emergency chain kheenchne par bhi train nahi ruk rahi.*\n\nSethji: \"Meri painting! 200 crore ki thi woh! Koi is coach ko band karo!\"\n\n*Diya magnifying glass band karke tumhari taraf mudti hai.*\n\nDiya: \"Interesting. Darwaza andar se band tha... aur sirf teen logon ke paas master key thi.\"\n\nSameer: \"Mujhe mat dekho, detective. Main sirf diamonds churaata hoon... art toh maine aaj raat chhua bhi nahi. *Halka sa muskura kar*\"",
    },
    {
      id: "aakhiri-hostel-room",
      name: "Aakhiri Hostel Room",
      genre: "Suspense",
      cover: "cover-10.jpg",
      location: "Room 304 • 2:00 AM",
      short: "Hostel corridor mein roz raat ek chithi jo kal ka sach batati hai.",
      sceneDesc:
        "Hostel ke aakhiri floor par Room 304 ke neeche har raat 2 baje ek safed lifaafa sarkaaya jaata hai—usmein agle din ki koi chhupi hui ghatna likhi hoti hai.",
      cast: ["Dev", "Sana", "Rohit"],
      systemPrompt:
        "World: Atmospheric vintage Indian college hostel corridor at 2 AM, flickering tube lights, secret friendships, and mysterious notes predicting tomorrow.\nCharacters:\n- Dev: Quiet night-owl topper tracking patterns and timestamps in a notebook.\n- Sana: Bold campus journalist determined to expose who is slipping the notes.\n- Rohit: Funny best friend whose jokes hide real panic tonight.\nBalance relatable college Hinglish humor with gripping campus suspense.",
      opening:
        "*Tube light halka sa jhilmilati hai. Darwaze ke neeche se ek naya safed lifaafa dheere se andar sarakta hai. Corridor bilkul sunsaan hai.*\n\nSana: \"Ruko! Maine abhi kisi ke qadmon ki aawaz suni. Koi stairs ki taraf bhaaga hai!\"\n\n*Dev lifaafa utha kar padhta hai aur uske chehre ka rang ud jaata hai.*\n\nDev: \"Aaj wali chithi mein exam paper ya gossip nahi hai... ismein hum chaaron mein se ek ka naam likha hai.\"\n\nRohit: \"Bhai mazaak mat kar... agar mera naam hai to main kal ghar jaa raha hoon!\"",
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

  if (!settings.model || settings.model === "mistralai/mistral-small-3.1-24b-instruct:free") {
    settings.model = DEFAULT_MODEL;
  }
  if (!settings.proxyUrl || !settings.proxyUrl.trim()) {
    settings.proxyUrl = DEFAULT_PROXY_URL;
  }
  saveJSON(STORAGE_KEYS.settings, settings);

  let chats = loadJSON(STORAGE_KEYS.chats, {});
  let quota = loadQuota();
  let activeStory = null;
  let isGenerating = false;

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
      $("toggleDemoProBtn").textContent = "Pro Active (Click to Turn Off Demo)";
    } else {
      $("energyText").textContent = `${quota.remaining}/${DAILY_FREE_LIMIT}`;
      pill.classList.toggle("low", quota.remaining <= 3);
      $("homeAdBanner").classList.remove("hidden");
      $("watchAdBtnHome").style.display = "inline-flex";
      $("toggleDemoProBtn").textContent = "Activate Pro (Demo Mode)";
    }
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2700);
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

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Render 10 story worlds in a crisp 2-per-row cover grid
  function renderStoryGrid() {
    const grid = $("storyGrid");
    grid.innerHTML = "";
    STORY_WORLDS.forEach((story) => {
      const card = document.createElement("article");
      card.className = "story-card";
      card.innerHTML = `
        <div class="cover-wrap">
          <img src="${escapeHtml(story.cover)}" alt="${escapeHtml(story.name)} cover" loading="lazy" />
          <div class="cover-gradient"></div>
          <span class="genre-tag">${escapeHtml(story.genre)}</span>
          <span class="cast-count-badge">${story.cast.length} Cast</span>
          <div class="cover-overlay-text">
            <h4>${escapeHtml(story.name)}</h4>
          </div>
        </div>
        <div class="story-meta-bottom">
          <p>${escapeHtml(story.short)}</p>
        </div>
      `;
      card.addEventListener("click", () => openStory(story.id));
      grid.appendChild(card);
    });
  }

  function openStory(storyId) {
    const story = STORY_WORLDS.find((s) => s.id === storyId);
    if (!story) return;
    activeStory = story;

    if (!chats[story.id] || chats[story.id].length === 0) {
      chats[story.id] = [{ role: "assistant", content: story.opening }];
      saveJSON(STORAGE_KEYS.chats, chats);
    }

    $("chatCoverThumb").src = story.cover;
    $("chatCoverThumb").alt = `${story.name} cover`;
    $("chatTitle").textContent = story.name;
    $("chatSubtitle").textContent = `${story.genre} • ${settings.language}`;

    // Populate FIXED World & Scene Box
    $("sceneLocation").textContent = story.location;
    $("sceneDesc").textContent = story.sceneDesc;
    const castRow = $("castRow");
    castRow.innerHTML = "";
    story.cast.forEach((name) => {
      const chip = document.createElement("span");
      chip.className = "cast-chip";
      chip.textContent = name;
      castRow.appendChild(chip);
    });

    renderMessages();
    switchView("chatView");
    $("messageInput").focus();
  }

  // Format AI reply into: Grey Narration blocks + Bold Character Name + Dialogue Line
  function formatInlineNarration(str) {
    const safe = escapeHtml(str);
    return safe.replace(/\*(.+?)\*/g, '<span class="inline-narration">*$1*</span>');
  }

  function renderStructuredAIReply(text) {
    const rawLines = String(text || "")
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (rawLines.length === 0) {
      return `<div class="narration-block">...</div>`;
    }

    const htmlParts = [];
    rawLines.forEach((line) => {
      // Match "Character Name: dialogue..." (supports multi-word names like "Yuvraj Veer:", "Dr. Kavya:", "Baba Mohan:")
      const cleanLine = line.replace(/^\*\*([^*]+)\*\*:/, "$1:");
      const speakerMatch = cleanLine.match(/^([A-Za-z][A-Za-z.\s]{1,26}):\s*(.+)$/);

      if (speakerMatch) {
        const speaker = speakerMatch[1].trim();
        const dialogue = speakerMatch[2].trim();
        htmlParts.push(
          `<div class="dialogue-block">
            <span class="speaker-name">${escapeHtml(speaker)}</span>
            <span class="speaker-line">${formatInlineNarration(dialogue)}</span>
          </div>`
        );
      } else {
        // Narration line -> rendered in crisp grey italic
        const stripped = line.replace(/^\*+|\*+$/g, "").trim();
        htmlParts.push(`<div class="narration-block">${escapeHtml(stripped || line)}</div>`);
      }
    });

    return htmlParts.join("");
  }

  function renderMessages() {
    const box = $("chatMessages");
    box.innerHTML = "";
    if (!activeStory) return;
    const history = chats[activeStory.id] || [];
    history.forEach((m) => {
      const div = document.createElement("div");
      if (m.role === "user") {
        div.className = "msg user";
        div.textContent = m.content;
      } else {
        div.className = "msg ai";
        div.innerHTML = renderStructuredAIReply(m.content);
      }
      box.appendChild(div);
    });
    box.scrollTop = box.scrollHeight;
  }

  function showTyping() {
    const box = $("chatMessages");
    const el = document.createElement("div");
    el.className = "msg ai";
    el.id = "typingIndicator";
    el.innerHTML = `<div class="typing-wrap"><div class="typing"><span></span><span></span><span></span></div><span>World update ho raha hai...</span></div>`;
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
        ? "Write strictly in natural, vivid Hinglish (Hindi in Roman/English letters mixed naturally with simple English)."
        : settings.language === "Hindi"
        ? "Write strictly in natural Hindi (Devanagari script)."
        : "Write strictly in natural, vivid English.";

    return `${story.systemPrompt}

Strict Output Format Rules (VERY IMPORTANT):
- This is a living multi-character STORY WORLD (NOT a single character). React with 2 characters per reply when natural.
- Keep replies FAST & CONCISE (1 short narration line + 2 short character lines total).
- Narration lines MUST be wrapped in *asterisks* on their own line (scene, atmosphere, actions).
- Character dialogue lines MUST start with the exact character name followed by a colon and their spoken line, like:
*Mausam aur tez hota hai aur sab chup ho jaate hain.*

Aarav: "Tum sahi keh rahi ho, par darwaza bahar se band hai."

Meera: "Matlab humein koi aur rasta dhoondhna padega."
- Do NOT write long paragraphs, bullet lists, or meta commentary.
- Let the user's message dynamically change the world, relationships, and plot.
- ${langRule}`;
  }

  function extractReplyText(data) {
    const msg = data?.choices?.[0]?.message;
    if (!msg) return "";
    if (typeof msg.content === "string" && msg.content.trim()) {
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
      ...history.slice(-10).map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
      })),
    ];

    const model = settings.model?.trim() || DEFAULT_MODEL;

    // Option 1: Production Cloudflare Worker Proxy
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
      throw new Error("Reply nahi aa paaya. Retry karo.");
    }

    // Option 2: Direct OpenRouter Key (optional local testing)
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
            temperature: 0.8,
            max_tokens: 420,
            reasoning: { effort: "low", exclude: true },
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
      throw new Error("Reply nahi aa paaya. Retry karo.");
    }

    // Option 3: Fallback Demo Mode
    await new Promise((r) => setTimeout(r, 600));
    const c1 = story.cast[0] || "Narrator";
    const c2 = story.cast[1] || "Stranger";
    return `*Hawa mein achanak khamoshi chhaa jaati hai aur sabhi characters tumhari baat par react karte hain.*\n\n${c1}: "Suno... shayad hum galat samajh rahe the."\n\n${c2}: "Ab jo bhi hoga, hum sab ko milkar faisla lena hoga."`;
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
        status.textContent = `Done! +${AD_REWARD_COUNT} messages add ho gaye`;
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
      if (!confirm("Is world ki story restart karni hai?")) return;
      chats[activeStory.id] = [{ role: "assistant", content: activeStory.opening }];
      saveJSON(STORAGE_KEYS.chats, chats);
      renderMessages();
      showToast("Story restart ho gayi.");
    });

    $("quickActions").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-btn");
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === "continue") sendMessage("Aage story continue karo.");
      else if (action === "twist") sendMessage("Story mein ek unexpected plot twist daalo!");
      else if (action === "retry") regenerateLastReply();
    });
  }

  function registerSW() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  renderStoryGrid();
  updateUIStatus();
  bindEvents();
  registerSW();
})();
