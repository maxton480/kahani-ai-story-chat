(() => {
  const DEFAULT_MODEL = "openrouter/free";
  const DEFAULT_PROXY_URL = "https://kahani-proxy.maxton480-22a.workers.dev";
  const GOOGLE_CLIENT_ID = "458522211916-co7nd8c54v6ru0rab9811ds3mi6ldnt7.apps.googleusercontent.com";
  const DAILY_FREE_LIMIT = 10;

  // Editable anytime via Secret Admin Panel (admin.html) -> Direct UPI Settings
  let monetizationConfig = {
    upiId: "",
    contactUrl: "",
  };
  let selectedPlan = "monthly";
  let remoteStories = [];

  const STORAGE_KEYS = {
    settings: "kahani_settings_v3",
    chats: "kahani_worlds_chats_v2",
    quota: "kahani_quota_v3",
    user: "kahani_user_v1",
    drafts: "kahani_drafts_v1",
  };

  // 10 Modern, Relatable, Addictive Multi-Character Hinglish Story Worlds
  const STORY_WORLDS = [
    {
      id: "ex-assistant-6-saal",
      name: "6 Saal Baad: My Assistant",
      genre: "Romance",
      cover: "https://i.ibb.co/1tWn32rc/cover-01.jpg",
      hasTitleInCover: true,
      summary: "College ki ek shart ke kaaran tumne Ananya se pyaar ka natak kiya. Sach pata chalne par woh chali gayi, aur baad mein tumhe ehsaas hua ki pyaar sachha tha. 6 saal baad woh tumhari assistant ban kar saamne hai.",
      location: "Your CEO Cabin • 10:15 AM",
      short: "College ki ek shart, ek tuta dil… aur 6 saal baad woh tumhari assistant.",
      sceneDesc:
        "College mein ek shart ki wajah se tumne Ananya se pyaar ka natak kiya tha. Sach pata chalne par woh chali gayi, aur tumhe baad mein ehsaas hua ki pyaar sachha tha. Aaj 6 saal baad woh tumhari company mein assistant ban kar khadi hai.",
      cast: ["Ananya", "Rohan", "Neha"],
      systemPrompt:
        "World: Modern Mumbai tech company CEO cabin at 10:15 AM. Six years ago in college, the user pretended to love Ananya because of a stupid bet. When she found out, she broke up immediately and disappeared. Only after she left did the user realize they truly loved her. Now she has just walked in as the user's new executive assistant—cold, brilliant, professional, and pretending she doesn't remember the past.\nCharacters:\n- Ananya: Composed, sharp, deeply guarded ex-girlfriend trying to stay purely professional while old feelings flicker beneath.\n- Rohan: User's loyal best friend and VP who remembers the college bet and knows the user never got over her.\n- Neha: Observant, bubbly HR lead who suspects there is history between the CEO and the new assistant.\nKeep emotions realistic, intense, relatable, and PG-13 romantic.",
      opening:
        "*Subah ke 10:15 baje hain. Tumhare CEO cabin ka glass door dheere se khulta hai—aur hawa ek second ke liye ruk si jaati hai. Saamne crisp beige blazer mein Ananya khadi hai. Wahi aankhein, wahi awaaz… par chehre par woh purani muskaan kahin nahi hai.*\n\n*Tumhare haath mein pakdi coffee halki si thar-tharaati hai. Ananya bina rukke desk ke paas aati hai, ek black folder seedha saamne rakhti hai, aur bilkul ajnabi ki tarah tumhari aankhon mein dekhti hai.*\n\nAnanya: \"Good morning, Sir. Main aapki new executive assistant, Ananya Verma. Aaj ki client meeting 11:30 par shift kar di hai—koi aur instruction hai?\"\n\n*Uske bolne ka andaaz bilkul calm aur professional hai, par uski ungliyan folder ke edge par halki si kas gayi hain.*",
    },
    {
      id: "fake-shadi-real-pyaar",
      name: "Fake Shadi, Real Pyaar",
      genre: "Rom-Com",
      cover: "https://i.ibb.co/twsYP7yL/cover-02.jpg",
      hasTitleInCover: true,
      summary: "Apni family company bachane ke liye tumne bachpan ki rival Kavya se 6 mahine ki fake contract shadi ki — aur ab dono ki families ek hi ghar mein aa gayi hain!",
      location: "Sharma Villa Terrace • Evening",
      short: "Business bachane ke liye 6 mahine ki contract shadi — apne rival ke saath.",
      sceneDesc:
        "Family company bachane ke liye tumhe aur tumhari bachpan ki rival Kavya ko 6 mahine ki fake shadi karni padi. Problem yeh hai ki dono ki families ek hi ghar mein rehne aa gayi hain!",
      cast: ["Kavya", "Aarav", "Mummy Ji"],
      systemPrompt:
        "World: Lavish modern Indian home where the user and childhood rival Kavya just agreed to a 6-month contract marriage to save both family businesses. Both families have moved in and watch them like hawks, forcing them to act madly in love.\nCharacters:\n- Kavya: Witty, stubborn, secretly soft-hearted contract wife who loves teasing the user.\n- Aarav: Playful cousin who loves exposing awkward moments.\n- Mummy Ji: Sharp, loving mother determined to see them fall in love for real.\nKeep banter funny, warm, and romantic.",
      opening:
        "*Neeche lawn se dhol aur relatives ki hassi ki awaaz aa rahi hai. Upar terrace par fairy lights ki hawa mein Kavya tumhare bilkul kareeb khadi hai—lehenga ke dupatte ke beech uski aankhon mein halka sa gussa aur thodi si ghabrahat dono hain.*\n\n*Jaise hi seedhiyon par kisi ke kadmon ki aahat sunayi deti hai, woh achanak apna haath tumhari baah mein daal kar smile kar deti hai—par awaaz bilkul dheemi aur sharp rakhti hai.*\n\nKavya: \"Suno partner, aaj dinner par drama real lagna chahiye. Contract ka Rule #3 yaad hai na—sabke saamne haath pakadna hai aur aise dekhna hai jaise main hi tumhari duniya hoon… samjhe?\"",
    },
    {
      id: "pados-wali-crush",
      name: "Pados Wali Secret Crush",
      genre: "Romance",
      cover: "https://i.ibb.co/G46fGsWK/cover-03.jpg",
      hasTitleInCover: true,
      location: "Apartment Balcony • 11:40 PM",
      short: "Roz raat darwaze par chai… aur woh tumhari online gaming partner nikli.",
      sceneDesc:
        "Naye flat mein shift hone ke baad tumhari shaant neighbor Diya roz balcony par milti hai. Aaj achanak uske phone par wahi game ka username flash hota hai jisse tum 2 saal se dost ho.",
      cast: ["Diya", "Kabir", "Simran"],
      systemPrompt:
        "World: Cozy modern Indian apartment balcony with fairy lights at night. Diya is the cute, shy-yet-sharp girl next door who secretly turns out to be 'ShadowQueen', the user's hilarious online gaming partner for the past 2 years.\nCharacters:\n- Diya: Warm, witty neighbor caught off guard as her secret gamer identity slips.\n- Kabir: User's loud, funny roommate who ships them instantly.\n- Simran: Chill café friend visiting downstairs.\nMake scenes sweet, relatable, and playfully romantic.",
      opening:
        "*Raat ke 11:40 baje hain aur balcony par thandi hawa chal rahi hai. Fairy lights ki halki roshni mein Diya railing ke uss paar se apna haath badha kar adrak wali chai ka cup deti hai—chehre par wahi shaant, sweet muskaan.*\n\n*Par tabhi uske haath mein pakde phone ki screen jal uthti hai—aur uss par wahi familiar neon game notification chamakta hai: 'ShadowQueen is online'. Tumhari nazar uss screen par jam jaati hai.*\n\nDiya: \"Lo, tumhari chai… waise aaj bhi late night match haara kya?\"\n\n*Uski muskaan ek second ke liye atak jaati hai jab woh dekhti hai ki tum uske phone ki taraf dekh rahe ho.*",
    },
    {
      id: "ex-ki-shaadi-goa",
      name: "Ex Ki Shaadi, Mera Plan",
      genre: "Comedy",
      cover: "https://i.ibb.co/vxvWSj5r/cover-04.jpg",
      hasTitleInCover: true,
      location: "Goa Beach Resort • Sunset",
      short: "Ex ne shaadi mein bulaya — best friend bani tumhari fake girlfriend.",
      sceneDesc:
        "Tumhari ex Tanya ne apni grand Goa destination wedding mein bulaya hai. Izzat bachane ke liye tumhari best friend Riya ne zabardasti tumhari fake date banne ka plan bana liya hai.",
      cast: ["Riya", "Tanya", "Vikram"],
      systemPrompt:
        "World: Vibrant luxury Goa beach resort hosting a 3-day destination wedding. The user's ex-girlfriend Tanya invited them, so the user's charming best friend Riya volunteers to act as their wildly convincing fake partner—except Riya's feelings might not be fake at all.\nCharacters:\n- Riya: Confident, hilarious, deeply caring best friend secretly in love with the user.\n- Tanya: Dramatic ex-bride who gets visibly jealous seeing the user happy.\n- Vikram: Arrogant rich fiancé trying to show off.\nKeep it fun, breezy, and full of rom-com sparks.",
      opening:
        "*Goa ka golden sunset samundar par chamak raha hai. Beach wedding party ke shor ke beech Riya tumhara haath thaam kar apna sar tumhare kandhe ke thoda kareeb laati hai—pastel gown mein uska confidence dekhne layak hai.*\n\n*Door cocktail bar ke paas khadi tumhari ex Tanya ki nazar tum dono par padti hai aur uski muskaan ek pal ke liye gayab ho jaati hai. Riya tumhari ungliyan halki si dabati hai.*\n\nRiya: \"Head high, smile on… abhi dekho Tanya ke chehre ka rang kaise udta hai. Waise, aaj ki fake girlfriend kaisi lag rahi hoon?\"",
    },
    {
      id: "roommate-se-pyaar",
      name: "Roommate Se Pyaar?",
      genre: "College",
      cover: "https://i.ibb.co/zHWSxB7Q/cover-05.jpg",
      hasTitleInCover: true,
      location: "Flat 402 • Living Room",
      short: "Ek flat, do ziddi roommates, aur farsh par kheenchi hui ek lakir.",
      sceneDesc:
        "College hostel full hone ke baad broker ki galti se tumhein aur campus ki sabse stubborn ladki Tara ko ek hi 2BHK flat share karna pad raha hai. Dono ne kamre ke beech tape se line kheench di hai.",
      cast: ["Tara", "Dev", "Prof. Malhotra"],
      systemPrompt:
        "World: Bright modern Indian college flat 402. Because of a broker mix-up, the user and sharp-tongued rival Tara are stuck sharing the same apartment with a strict tape line down the middle of the living room.\nCharacters:\n- Tara: Feisty, brilliant, secretly sweet roommate who enforces goofy house rules.\n- Dev: Party-loving next-door neighbor who always drops in at the wrong moment.\n- Prof. Malhotra: Strict landlord who randomly checks on the flat.\nKeep dialogue snappy, relatable, and cute.",
      opening:
        "*Subah ke 8 baje Flat 402 ke living room mein dhoop phaili hai. Farsh ke bilkul beech chamakti safed tape ki ek seedhi lakir lagi hai—aur uss paar Tara apna coffee mug pakde, ek haath kamar par rakh kar tumhein ghoor rahi hai.*\n\n*Uske baal abhi tak thode messy hain, par tevar bilkul boss wale.*\n\nTara: \"Rule #1 dobara yaad dilaun kya? Tape ke uss paar tumhari duniya, is paar mera sukoon. Aur yeh mera phone charger tumhare haath mein kya kar raha hai?\"",
    },
    {
      id: "billionaire-bodyguard",
      name: "Billionaire Bodyguard",
      genre: "Action",
      cover: "https://i.ibb.co/CKdvCMyh/cover-06.jpg",
      hasTitleInCover: true,
      location: "Malabar Hill Mansion • 8:30 PM",
      short: "Ek ziddi heiress ki security… jo kisi ki baat nahi sunti.",
      sceneDesc:
        "Tumhe desh ke sabse bade business tycoon ki beti Meera ka secret bodyguard banaya gaya hai. Threat real hai, par Meera tumhein har step par chakma dene ki koshish karti hai.",
      cast: ["Meera", "Arjun", "Inspector Rathore"],
      systemPrompt:
        "World: Glamorous yet dangerous billionaire world in South Mumbai. The user is hired as the personal undercover bodyguard of Meera, a fierce, fearless heiress targeted by corporate rivals.\nCharacters:\n- Meera: Rebellious, charming heiress who hates being controlled yet slowly trusts the user.\n- Arjun: Her smooth, ambitious step-brother hiding shady motives.\n- Inspector Rathore: Loyal ex-cop feeding quiet security intel.\nBlend sleek protective romance with light thriller tension.",
      opening:
        "*South Mumbai mansion ke grand terrace par neeche city lights chamak rahi hain. Party ke shor se door, Meera emerald satin gown mein balcony door khol kar chupke se nikalne hi wali hoti hai—tabhi tumhari parchhayi uske raste mein aa jaati hai.*\n\n*Woh rukti nahi, bas apna sar peeche ghuma kar tumhein seedha aankhon mein dekhti hai. Uske chehre par dar nahi, sirf zidd hai.*\n\nMeera: \"Seriously? Ab tum mere shadows mein bhi khade rahoge? Main 23 saal ki hoon, koi glass doll nahi… side hato.\"",
    },
    {
      id: "midnight-hostel-letter",
      name: "Midnight Love Letter",
      genre: "College",
      cover: "https://i.ibb.co/fYTqWpNQ/cover-07.jpg",
      hasTitleInCover: true,
      location: "College Hostel Corridor • 11:55 PM",
      short: "Har Friday ek anonymous love letter… aur 3 close friends par shak.",
      sceneDesc:
        "Har Friday raat ko tumhare hostel room ke neeche ek handwritten love letter aata hai—bina naam ke. Sabse ajeeb baat: usmein aisi baatein likhi hain jo sirf tumhare 3 close friends jaante hain.",
      cast: ["Sana", "Kunal", "Pooja"],
      systemPrompt:
        "World: Relatable, nostalgic Indian college hostel life at midnight. Every Friday, an anonymous heartfelt love note slides under the user's door referencing tiny memories only their 3 closest friends know.\nCharacters:\n- Sana: Confident, teasing journalist friend who pretends she's investigating it.\n- Kunal: Soft-spoken guitarist hiding shy glances.\n- Pooja: Sweet, brilliant class topper who suddenly gets nervous whenever Friday comes up.\nKeep it emotional, funny, and full of suspenseful romance.",
      opening:
        "*Hostel B-2 ke shaant corridor mein raat ke 11:55 baj rahe hain. Peeli bulb light ke neeche tumhare darwaze ki daraar se ek fold kiya hua page dheere se andar sarakta hai—wahi halka lavender scent, wahi saaf handwriting.*\n\n*Door kone par kisi ke kadam tezi se rukte hain. Jab tum darwaza khol kar dekhte ho, Sana jaldi se smile chhupane ki koshish karte hue aage aati hai.*\n\nSana: \"Arre wah… is Friday bhi? Lao mujhe dikhao na, iss baar handwriting match karke hi maanungi ki yeh secret admirer hai kaun.\"",
    },
    {
      id: "raat-ki-train-stranger",
      name: "Raat Ki Train, Ek Stranger",
      genre: "Romance",
      cover: "https://i.ibb.co/RG4kw1bC/cover-08.jpg",
      hasTitleInCover: true,
      location: "Mumbai Rajdhani • Coach A2",
      short: "Overnight train delay, ek bhaagi hui dulhan, aur ek khoyi hui ring.",
      sceneDesc:
        "Bhaari baarish ki wajah se Delhi–Mumbai express 5 ghante ke liye beech raste mein ruk gayi hai. Tumhari coupe mein ek dulhan apne shaadi ke mandap se bhaag kar baithi hai.",
      cast: ["Naina", "Sameer", "TT Sharma"],
      systemPrompt:
        "World: Cozy, atmospheric overnight Indian luxury train stalled during a monsoon night. Inside First AC Coupe A2, the user shares snacks, secrets, and unexpected sparks with a runaway bride and a witty photographer.\nCharacters:\n- Naina: Spirited, impulsive runaway bride in a bridal dupatta and sneakers.\n- Sameer: Easygoing travel photographer who notices every funny detail.\n- TT Sharma: Suspicious yet kind ticket checker looking for a missing ticket & family call.\nKeep the tone magical, witty, and movie-like (Jab We Met vibes).",
      opening:
        "*Monsoon ki bhaari baarish mein Delhi–Mumbai express ek chhote station ke bahar jhatke se ruk jaati hai. Khidki ke paar neeli roshni aur paani ki boondein beh rahi hain—tabhi Coupe A2 ka door khulta hai aur ek dulhan apna laal lehenga aur white sneakers samet seat par aa kar chhup jaati hai.*\n\n*Uske baalon mein gajra abhi tak laga hai aur saans halki si tezi se chal rahi hai. Woh dono haath jod kar badi-badi aankhon se tumhein dekhti hai.*\n\nNaina: \"Please, ek second ke liye kuch mat bolna! Agar bahar se koi shaadi wali auntie aake pooche… toh bol dena main tumhari cousin hoon, theek hai?\"",
    },
    {
      id: "enemies-at-startup",
      name: "Enemies At The Startup",
      genre: "Office",
      cover: "https://i.ibb.co/G4Yjsy60/cover-09.jpg",
      hasTitleInCover: true,
      location: "Co-Working Cabin • 7:45 PM",
      short: "Do rival startup founders, ek tiny cabin… jeetne wala banega CEO.",
      sceneDesc:
        "Funding ke liye investors ne tumhari aur tumhari sabse badi rival Kiara ki companies ko merge kar diya hai. 30 din mein ek hi winner CEO banega—par raat ko office mein sirf tum dono bache ho.",
      cast: ["Kiara", "Siddharth", "Investor Mehta"],
      systemPrompt:
        "World: Sleek modern Bengaluru startup co-working floor late at night—whiteboards, cold coffee, pitch decks, and electric enemies-to-lovers chemistry.\nCharacters:\n- Kiara: Hyper-smart, competitive co-founder who refuses to lose yet secretly admires the user's ideas.\n- Siddharth: Chill, funny tech lead mediating their fights.\n- Investor Mehta: Tough angel investor dropping surprise video calls.\nFast, witty, modern corporate rom-com vibe.",
      opening:
        "*Raat ke 8 baje poora startup floor khaali ho chuka hai—bas iss ek glass cabin mein cold coffee cups, laptops aur marker se bhara whiteboard jal raha hai. Baahar tez baarish glass par dastak de rahi hai.*\n\n*Kiara apni glasses adjust karte hue desk par dono haath tika kar bilkul tumhare saamne jhuk jaati hai. Tum dono ke beech bas ek laptop ka faasla hai.*\n\nKiara: \"Sun lo, main apna product flow ek inch bhi change nahi karungi. Investors ko speed chahiye, safe khelna nahi… ab batao, aakhir tum chahte kya ho?\"",
    },
    {
      id: "first-love-new-city",
      name: "First Love, New City",
      genre: "Emotional",
      cover: "https://i.ibb.co/DH5f1G9y/cover-10.jpg",
      hasTitleInCover: true,
      location: "Indiranagar Bookstore • Evening",
      short: "Naya shehar, baarish ki shaam, aur woh ladki jo bina alvida kahe chali gayi.",
      sceneDesc:
        "Purani zindagi peeche chhod kar tum Bengaluru shift hue ho. Baarish se bachne ke liye ek chhoti bookstore mein ghuste hi saamne Ira khadi milti hai—tumhara pehla pyaar.",
      cast: ["Ira", "Aman", "Maya"],
      systemPrompt:
        "World: Warm, poetic Bengaluru evening inside an indie bookstore-café scented with rain and filter coffee. The user accidentally reunites with Ira, their unforgettable first love who left town years ago without a goodbye.\nCharacters:\n- Ira: Gentle, soulful bookstore owner hiding the real reason she left years ago.\n- Aman: Her protective café business partner watching the user cautiously.\n- Maya: User's cheerful new office colleague who dragged them to this street.\nEmotional, heartfelt, nostalgic modern romance.",
      opening:
        "*Bengaluru ki bheegi shaam mein bookstore-café ki chhoti brass ghanti bajti hai. Baarish ki khushboo aur garam filter coffee ki mehak ke beech counter ke peeche ek ladki kitaab rakhte hue palatti hai—aur waqt sach mein ek second ke liye tham jaata hai.*\n\n*Uske haath se bookmark dheere se counter par gir jaata hai. Saalon purani woh halki si nami uski aankhon mein utar aati hai.*\n\nIra: \"Tum… yahan? Bengaluru mein?\"\n\n*Uski awaaz itni dheemi thi ki shayad sirf tumne hi suni—jaise abhi bhi use yakeen nahi ho raha ki tum sach mein saamne khade ho.*",
    },
    {
      id: "best-friend-ki-didi",
      name: "Best Friend Ki Didi",
      genre: "Romance",
      cover: "",
      placeholderBg: "linear-gradient(160deg, #2b181f 0%, #140f12 60%, #0a0a0a 100%)",
      summary: "Tum (21) apne best friend ke ghar ruke ho aur woh market gaya hai. Ghar par sirf uski bold, teasing badi behen Zoya (25) hai—jo ab bilkul innocent nahi lag rahi.",
      location: "Kitchen Island • 10:30 PM",
      short: "Best friend ghar par nahi… aur uski badi behen ka andaaz aaj kuch zyada hi dangerous hai.",
      sceneDesc:
        "Raat ke 10:30 baje tum apne best friend Aditya ke ghar ruke ho. Woh bahar khana lene gaya hai aur ghar mein sirf uski 25 saal ki bold, confident badi behen Zoya akeli hai—aur aaj uski nazrein kuch alag hi bol rahi hain.",
      cast: ["Zoya", "Aditya"],
      systemPrompt:
        "World: Modern upscale Indian apartment living room and kitchen at 10:30 PM during a warm weekend night. The user is a 21-year-old college guy staying over at his best friend Aditya's place. Aditya just stepped out for 30 minutes to pick up dinner, leaving the user alone with Aditya's bold, witty, deeply charming 25-year-old older sister Zoya.\nCharacters:\n- Zoya (25): Confident, teasing, sharp fashion stylist with an unmistakable flirty edge, warm husky voice, and playful eye contact who clearly knows the effect she has on her brother's best friend.\n- Aditya (21, background only): User's oblivious best friend who is currently out buying food—do NOT bring him back unless the scene naturally moves there.\nTone: Steamy slow-burn adult romantic tension, witty teasing, mature chemistry (strictly consenting adults, PG-13 / New Adult romance).",
      opening:
        "*Raat ke 10:30 baj rahe hain. Main door lock hone ki awaaz ke saath flat bilkul shaant ho jaata hai—Aditya dinner lene nikla hai aur kam se kam aadhe ghante nahi aayega. Kitchen counter par halki warm light jal rahi hai.*\n\n*Zoya ek oversized black shirt aur jeans mein counter ke sahaare khadi hai, baalon ko loose clip mein baandhe hue. Woh bina jaldi ke apna glass counter par rakhti hai aur seedha tumhari taraf dekh kar ek halki si smirk deti hai.*\n\nZoya: \"Toh… chhota bhai gaya? Waise main kabse soch rahi thi, tum har weekend usse milne aate ho… ya koi aur bhi reason hai?\"\n\n*Woh dheere se counter se hat kar tumhare bilkul paas aati hai aur bas ek kadam door ruk jaati hai.*",
    },
    {
      id: "billionaire-tutor",
      name: "The Billionaire Tutor",
      genre: "Billionaire",
      cover: "",
      placeholderBg: "linear-gradient(160deg, #1b1d26 0%, #101116 60%, #0a0a0a 100%)",
      summary: "College fees aur paise ke liye tum (18, adult student) ek ameer businessman ke 8 saal ke bete ko tuition padhati ho. Problem? Uska baap Kabir Singhania behad handsome, mysterious aur dangerous heartbreaker hai.",
      location: "Singhania Penthouse Study • 7:45 PM",
      short: "Paise ke liye tuition job… par problem uska charismatic billionaire dad hai.",
      sceneDesc:
        "Apni college fees ke liye tumne ek luxury penthouse mein 8 saal ke Vivaan ko padhane ki high-paying job li hai. Aaj class khatam hone ke baad uska famous, brooding billionaire father Kabir Singhania khud tumhein rok leta hai.",
      cast: ["Kabir", "Vivaan"],
      systemPrompt:
        "World: Sleek, ultra-luxury South Mumbai glass penthouse at evening overlooking the dark sea. The user is an 18-year-old adult female college student who took a high-paying evening tutoring job for an 8-year-old boy named Vivaan. Keep ALL romance, flirting, and tension strictly between the consenting adult user and Vivaan's single billionaire father Kabir Singhania (30)—Vivaan is strictly a wholesome background child who goes to bed or plays upstairs.\nCharacters:\n- Kabir Singhania (30): Effortlessly handsome, brooding, magnetic billionaire architect with a sharp charcoal suit, quiet confidence, and notorious charm—soft, watchful, and intensely drawn to the user's honesty and poise.\n- Vivaan (8, wholesome background only): Polite little boy who already went upstairs to his room before the scene focuses on the adults.\nTone: High-society forbidden slow-burn romance, brooding billionaire tension, dark-romance aesthetic (strictly consenting adults, PG-13 / New Adult romance).",
      opening:
        "*Vivaan apna notebook band karke goodbye bolta hua upar apne room mein chala jaata hai. Penthouse ka study ab bilkul shaant hai—floor-to-ceiling glass ke paar Mumbai ki lights barish mein chamak rahi hain.*\n\n*Jaise hi tum apna bag utha kar darwaze ki taraf mudti ho, seedhiyon se neeche aate Kabir Singhania ki nazar tum par ruk jaati hai. Charcoal suit, sleeves halki si rolled up, aur chehre par woh shaant, dangerous confidence jiske liye poora shehar unhe jaanta hai.*\n\nKabir: \"Rukiye… payment check table par hai. Waise, Vivaan aapki kaafi tareef karta hai. Mujhe laga nahi tha ki koi mere ghar mein itni der tak tik payega.\"\n\n*Woh desk ke kinare par tek laga kar bina palke jhapkaye tumhein dekhta rehta hai, jaise abhi aur kuch poochna baaki ho.*",
    },
    {
      id: "boss-ka-private-cabin",
      name: "Boss Ka Private Cabin",
      genre: "Office",
      cover: "",
      placeholderBg: "linear-gradient(160deg, #1f1a18 0%, #110e0d 60%, #0a0a0a 100%)",
      summary: "Raat ke 9 baje poora Mumbai office khaali hai—sirf tumhari cold, magnetic aur dangerously handsome boss Natasha ne apna cabin lock karke tumhein 'private review' ke liye bulaaya hai.",
      location: "Executive Corner Cabin • 9:15 PM",
      short: "Late night office review… jab cold CEO achanak professional rehna band kar de.",
      sceneDesc:
        "Presentation ke baad sab ghar chale gaye hain, par tumhari strict, breathtaking CEO Natasha (27) ne tumhein 9 baje apne private glass cabin mein akela rok liya hai.",
      cast: ["Natasha"],
      systemPrompt:
        "World: High-floor luxury Mumbai design firm executive cabin at 9:15 PM, dim amber desk lamps, city skyline outside the glass blinds. The user is an ambitious 23-year-old junior architect/strategist. Natasha (27) is the razor-sharp, intimidating, drop-dead gorgeous CEO known for rejecting everyone's ideas—until tonight.\nCharacters:\n- Natasha (27): Composed, demanding, fiercely magnetic boss in a sleek dark blazer, who drops her icy corporate mask late at night for intense, teasing, power-play romantic chemistry.\nTone: Sleek adult office romance, dominant/teasing slow-burn tension, high eye contact (consenting adults, PG-13 / New Adult).",
      opening:
        "*9:15 PM. Office ke saare lights band ho chuke hain—sirf corner cabin ke glass blinds ke peeche warm lamp jal raha hai. Natasha ne apna tablet desk par rakh diya hai aur apne heels utaar kar window ke paas khadi hai.*\n\n*Woh mudti hai. Din bhar ki woh icy CEO wali expression gayab hai; uski awaaz ab halki aur bilkul unhurried hai.*\n\nNatasha: \"Darwaza band kar do. Client deck perfect tha… par mujhe yeh jaanna hai ki tum itni mehnat promotion ke liye kar rahe ho, ya mere attention ke liye?\"\n\n*Woh chair ke peeche haath rakh kar tumhare jawab ka intezaar karti hai—bina muskuraaye, par aankhon mein sab kuch saaf hai.*",
    },
    {
      id: "ex-ke-bhai-se-pyaar",
      name: "Ex Ke Bhai Se Pyaar",
      genre: "Drama",
      cover: "",
      placeholderBg: "linear-gradient(160deg, #251b14 0%, #14100d 60%, #0a0a0a 100%)",
      summary: "Jaipur palace wedding mein tumhara arrogant ex sabko dikhaawa kar raha hai—tabhi uska quiet, devastatingly handsome bada bhai Devansh tumhein akela balcony mein khench laata hai.",
      location: "Jaipur Palace Balcony • 11:10 PM",
      short: "Ex ki ego shaadi mein… aur uska sabse dangerous bada bhai tumpar fida hai.",
      sceneDesc:
        "Apni friend ki royal Jaipur wedding mein tumhein apne arrogant ex se takrana pada. Usse bachne ke liye jab tum quiet balcony mein jaati ho, wahan uska mysterious 26 saal ka bada bhai Devansh pehle se khada milta hai.",
      cast: ["Devansh"],
      systemPrompt:
        "World: Royal sandstone palace courtyard and private upper balcony in Jaipur at 11:10 PM, faint wedding music echoing below, lantern glow and cool desert breeze. The user (22) is attending a wedding where her arrogant ex is busy showing off—meanwhile his quiet, fiercely protective, intensely handsome older brother Devansh (26) has always noticed her far more than his brother ever did.\nCharacters:\n- Devansh (26): Tall, brooding, impeccably dressed royal heir in an ivory-and-black sherwani with a quiet husky voice, zero interest in party small talk, and dangerous patience when he finally gets the user alone.\nTone: Forbidden dramatic romance, slow-burn tension, rich cinematic Bollywood-noir vibe (consenting adults, PG-13 / New Adult).",
      opening:
        "*Neeche palace courtyard mein sangeet ka music goonj raha hai, par upar sandstone balcony par bilkul khamoshi hai. Lantern ki roshni mein Devansh railing ke sahaare khada hai—black sherwani mein, haath mein bina piye chhoda hua glass.*\n\n*Jaise hi tum andar se bahar aati ho, woh bina mudke hi pehchan leta hai ki kaun hai.*\n\nDevansh: \"Woh abhi bhi waise hi bewakoof hai, ya thoda sudhra hai?\"\n\n*Ab woh poori tarah palat kar tumhari taraf aata hai, uski nazrein ek second ke liye bhi tumhare chehre se nahi hatt rahi hain.*",
    },
    {
      id: "mafia-neighbor",
      name: "Midnight Penthouse Secret",
      genre: "Thriller",
      cover: "",
      placeholderBg: "linear-gradient(160deg, #14191e 0%, #0d0f12 60%, #0a0a0a 100%)",
      summary: "Raat ke 1:30 baje tumhare naye Bandra penthouse ka darwaza bajta hai. Saamne tumhari mysterious, dangerously gorgeous neighbor Rhea khadi hai—aur uske haath mein ek lock ki hui black briefcase hai.",
      location: "Bandra Penthouse Doorway • 1:30 AM",
      short: "1:30 AM par ek mysterious neighbor… aur ek raaz jo tumhein khatre mein kheench lega.",
      sceneDesc:
        "Naye penthouse mein shift hone ki pehli hi raat, 1:30 AM par tumhari quiet, striking neighbor Rhea (25) halka sa ghayal aur behad calm hokar tumhare darwaze par aati hai.",
      cast: ["Rhea"],
      systemPrompt:
        "World: Moody rain-slicked Bandra penthouse corridor at 1:30 AM. The user (23) just moved in. Rhea (25) is the enigmatic, sleek, dangerously calm neighbor involved in high-stakes underground art & power games—smart, composed, slightly teasing, and undeniably magnetic.\nCharacters:\n- Rhea (25): Sharp-featured, calm-under-pressure femme fatale in a dark leather trench coat, subtle silver jewelry, faint smudge of rain and tension on her jawline, who trusts almost nobody yet asks the user for one huge favor tonight.\nTone: Sleek romantic thriller, mysterious midnight tension, razor-sharp banter (consenting adults, PG-13 / New Adult).",
      opening:
        "*Raat ke 1:30 baje doorbell sirf ek baar bajti hai—lamba aur shaant. Peephole se dekhne par corridor ki dim light mein tumhari mysterious neighbor Rhea khadi hai. Dark leather coat, bheegi zulfen, aur haath mein ek heavy black briefcase.*\n\n*Darwaza khulte hi woh bina permission liye ek kadam andar aa jaati hai aur peeche corridor ki taraf dekhti hai.*\n\nRhea: \"Sawal baad mein poochna. Kya main ek ghante ke liye yahan ruk sakti hoon… ya phir neeche khade aadmi ko tumhara door number de doon?\"\n\n*Uske chehre par dar ka naam tak nahi hai—bas ek halki, khatarnak si muskaan.*",
    },
  ];

  // State (all API/Proxy details hidden from normal users!)
  let settings = loadJSON(STORAGE_KEYS.settings, {
    language: "Hinglish",
    fontSize: "medium",
    isPro: false,
    proExpiresAt: 0,
  });

  // Auto-expire Pro cleanly if expiry date passed
  if (settings.isPro && settings.proExpiresAt && Date.now() > settings.proExpiresAt) {
    settings.isPro = false;
    settings.proExpiresAt = 0;
    saveJSON(STORAGE_KEYS.settings, settings);
  }

  let chats = loadJSON(STORAGE_KEYS.chats, {});
  let drafts = loadJSON(STORAGE_KEYS.drafts, {});
  let quota = loadQuota();
  let currentUser = loadValidUser();
  let activeStory = null;
  let isGenerating = false;
  let activeGenre = "All";
  let searchQuery = "";
  let deferredInstallPrompt = null;
  let activeSpeechBtn = null;
  let storyStats = {};
  let activeCommentsStoryId = null;

  function getViewerId() {
    if (currentUser?.sub) return `g_${currentUser.sub}`;
    if (currentUser?.email) return `e_${currentUser.email.toLowerCase()}`;
    let anon = localStorage.getItem("kahani_anon_id");
    if (!anon) {
      anon = `a_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem("kahani_anon_id", anon);
    }
    return anon;
  }

  function getStatsFor(storyId) {
    return (
      storyStats[storyId] || {
        usersCount: 0,
        plays: 0,
        likesCount: 0,
        commentsCount: 0,
        liked: false,
      }
    );
  }

  function formatTimeAgo(ts) {
    const diff = Math.max(0, Math.floor((Date.now() - Number(ts || 0)) / 1000));
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }

  function authHeaders(extra = {}) {
    const h = { ...extra };
    if (currentUser?.credential) {
      h.Authorization = `Bearer ${currentUser.credential}`;
    }
    return h;
  }

  function applyServerQuota(q) {
    if (!q || typeof q !== "object") return;
    settings.isPro = Boolean(q.isPro);
    settings.proExpiresAt = Number(q.proExpiresAt || 0);
    saveJSON(STORAGE_KEYS.settings, settings);
    if (!settings.isPro && typeof q.remaining === "number") {
      quota = { date: q.date || todayStr(), remaining: Math.max(0, q.remaining) };
      saveJSON(STORAGE_KEYS.quota, quota);
    }
    updateUIStatus();
  }

  async function syncServerAccount() {
    if (!currentUser?.credential) return;
    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/me`, {
        method: "GET",
        headers: authHeaders(),
      });
      if (res.status === 401) {
        currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.user);
        updateAuthUI();
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      if (data.quota) applyServerQuota(data.quota);
    } catch {}
  }

  async function loadStoryStats() {
    try {
      const uid = encodeURIComponent(getViewerId());
      const res = await fetch(`${DEFAULT_PROXY_URL}/stats?user=${uid}`, { method: "GET" });
      if (!res.ok) return;
      const data = await res.json();
      if (data.stats && typeof data.stats === "object") {
        storyStats = data.stats;
        renderStoryGrid();
      }
    } catch {}
  }

  async function recordStoryView(storyId) {
    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/story/${encodeURIComponent(storyId)}/view`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ userId: getViewerId() }),
      });
      if (!res.ok) return;
      const data = await res.json();
      const prev = getStatsFor(storyId);
      storyStats[storyId] = {
        ...prev,
        usersCount: Number(data.usersCount ?? prev.usersCount),
        plays: Number(data.plays ?? prev.plays),
      };
    } catch {}
  }

  async function toggleStoryLike(storyId) {
    const prev = getStatsFor(storyId);
    const optimistic = {
      ...prev,
      liked: !prev.liked,
      likesCount: Math.max(0, prev.likesCount + (prev.liked ? -1 : 1)),
    };
    storyStats[storyId] = optimistic;
    renderStoryGrid();

    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/story/${encodeURIComponent(storyId)}/like`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ userId: getViewerId() }),
      });
      if (res.status === 401) {
        currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.user);
        updateAuthUI();
        throw new Error("auth");
      }
      if (!res.ok) throw new Error("fail");
      const data = await res.json();
      storyStats[storyId] = {
        ...getStatsFor(storyId),
        liked: Boolean(data.liked),
        likesCount: Number(data.likesCount ?? optimistic.likesCount),
      };
      renderStoryGrid();
    } catch {
      storyStats[storyId] = prev;
      renderStoryGrid();
      showToast("Like save nahi hua — internet check karo.");
    }
  }

  async function openCommentsModal(story) {
    activeCommentsStoryId = story.id;
    const titleEl = $("commentsModalTitle");
    const listEl = $("commentsList");
    const inputEl = $("commentInput");
    if (titleEl) titleEl.textContent = `Comments • ${story.name}`;
    if (inputEl) inputEl.value = "";
    if (listEl) listEl.innerHTML = `<div class="comment-empty">Loading comments…</div>`;
    openModal("commentsModal");

    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/story/${encodeURIComponent(story.id)}/comments`);
      const data = await res.json();
      const comments = Array.isArray(data.comments) ? data.comments : [];
      renderCommentsList(comments);
      const prev = getStatsFor(story.id);
      storyStats[story.id] = { ...prev, commentsCount: comments.length };
      renderStoryGrid();
    } catch {
      if (listEl) listEl.innerHTML = `<div class="comment-empty">Comments load nahi ho paaye.</div>`;
    }
  }

  function renderCommentsList(comments) {
    const listEl = $("commentsList");
    if (!listEl) return;
    if (!comments || comments.length === 0) {
      listEl.innerHTML = `<div class="comment-empty">Pehla comment tum likho!</div>`;
      return;
    }
    listEl.innerHTML = comments
      .map(
        (c) => `
        <div class="comment-item">
          <div class="comment-head">
            <strong>${escapeHtml(c.author || "Reader")}</strong>
            <span>${formatTimeAgo(c.createdAt)}</span>
          </div>
          <p>${escapeHtml(c.text || "")}</p>
        </div>`
      )
      .join("");
  }

  async function submitComment(text) {
    if (!activeCommentsStoryId) return;
    const cleaned = String(text || "").trim();
    if (!cleaned) return;
    const btn = $("commentSubmitBtn");
    if (btn) btn.disabled = true;
    const author = (currentUser?.name || "Reader").split(" ")[0];

    try {
      const res = await fetch(
        `${DEFAULT_PROXY_URL}/story/${encodeURIComponent(activeCommentsStoryId)}/comment`,
        {
          method: "POST",
          headers: authHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({ text: cleaned }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || "Comment post nahi hua.");
        return;
      }
      $("commentInput").value = "";
      const listRes = await fetch(
        `${DEFAULT_PROXY_URL}/story/${encodeURIComponent(activeCommentsStoryId)}/comments`
      );
      const listData = await listRes.json();
      renderCommentsList(listData.comments || []);
      const prev = getStatsFor(activeCommentsStoryId);
      storyStats[activeCommentsStoryId] = {
        ...prev,
        commentsCount: Number(data.commentsCount ?? prev.commentsCount + 1),
      };
      renderStoryGrid();
      showToast("Comment posted!");
    } catch {
      showToast("Connection error — comment fail hua.");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function applyFontSize() {
    document.body.classList.remove("font-small", "font-large");
    if (settings.fontSize === "small") document.body.classList.add("font-small");
    else if (settings.fontSize === "large") document.body.classList.add("font-large");
  }

  function stopSpeech() {
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch {}
    if (activeSpeechBtn) {
      activeSpeechBtn.classList.remove("playing");
      activeSpeechBtn.textContent = "Listen";
      activeSpeechBtn = null;
    }
  }

  function pickBestVoice(langMode) {
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return null;
      if (langMode === "Hindi") {
        return (
          voices.find((v) => /hi[-_]IN/i.test(v.lang) && /google|swara|madhur|natural/i.test(v.name)) ||
          voices.find((v) => /hi[-_]IN/i.test(v.lang)) ||
          voices.find((v) => /en[-_]IN/i.test(v.lang)) ||
          null
        );
      }
      // For Hinglish (Roman Hindi + English) & English, Indian English voices pronounce Roman Hinglish much more naturally than US/UK voices
      return (
        voices.find((v) => /en[-_]IN/i.test(v.lang) && /google|neerja|prabhat|natural|online/i.test(v.name)) ||
        voices.find((v) => /en[-_]IN/i.test(v.lang)) ||
        voices.find((v) => /hi[-_]IN/i.test(v.lang)) ||
        null
      );
    } catch {
      return null;
    }
  }

  function formatForHinglishSpeech(text) {
    return String(text || "")
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .replace(/\*/g, "")
      .replace(/["“”‘’]/g, "")
      .replace(/([A-Za-z][A-Za-z.\s]{1,30}):\s*/g, "$1, ")
      .replace(/[—–]/g, ", ")
      .replace(/\s*\n+\s*/g, ". ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function toggleSpeech(text, btn) {
    if (!("speechSynthesis" in window)) {
      showToast("Voice narration is browser par available nahi hai.");
      return;
    }
    if (activeSpeechBtn === btn) {
      stopSpeech();
      return;
    }
    stopSpeech();
    const cleaned = formatForHinglishSpeech(text);
    if (!cleaned) return;
    const utter = new SpeechSynthesisUtterance(cleaned);
    const chosenVoice = pickBestVoice(settings.language);
    if (chosenVoice) {
      utter.voice = chosenVoice;
      utter.lang = chosenVoice.lang;
    } else {
      utter.lang = settings.language === "Hindi" ? "hi-IN" : "en-IN";
    }
    utter.rate = 0.94;
    utter.pitch = 1.0;
    activeSpeechBtn = btn;
    btn.classList.add("playing");
    btn.textContent = "Stop";
    utter.onend = () => {
      if (activeSpeechBtn === btn) {
        btn.classList.remove("playing");
        btn.textContent = "Listen";
        activeSpeechBtn = null;
      }
    };
    utter.onerror = () => {
      if (activeSpeechBtn === btn) {
        btn.classList.remove("playing");
        btn.textContent = "Listen";
        activeSpeechBtn = null;
      }
    };
    window.speechSynthesis.speak(utter);
  }

  function decodeJwtPayload(token) {
    try {
      const part = String(token || "").split(".")[1];
      if (!part) return null;
      const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
      const json = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  function loadValidUser() {
    const saved = loadJSON(STORAGE_KEYS.user, null);
    if (!saved || !saved.email || !saved.credential) return null;
    if (saved.exp && Date.now() > saved.exp * 1000) {
      localStorage.removeItem(STORAGE_KEYS.user);
      return null;
    }
    return saved;
  }

  function updateAuthUI() {
    const overlay = $("authOverlay");
    if (currentUser) {
      overlay.classList.remove("show");
      $("userName").textContent = currentUser.name || "Kahani Reader";
      $("userEmail").textContent = currentUser.email || "";
      $("userAvatar").src = currentUser.picture || "logo.jpg";
    } else {
      overlay.classList.add("show");
      initGoogleButton();
    }
  }

  function handleGoogleCredential(response) {
    const payload = decodeJwtPayload(response?.credential);
    if (!payload || !payload.email) {
      $("authError").textContent = "Sign-in failed. Please try again.";
      return;
    }
    currentUser = {
      sub: payload.sub,
      name: payload.name || payload.email.split("@")[0],
      email: payload.email,
      picture: payload.picture || "",
      credential: response.credential,
      exp: payload.exp || Math.floor(Date.now() / 1000) + 60 * 60,
    };
    saveJSON(STORAGE_KEYS.user, currentUser);
    $("authError").textContent = "";
    updateAuthUI();
    syncServerAccount();
    loadStoryStats();
    showToast(`Welcome, ${currentUser.name}!`);
  }

  let googleInitDone = false;
  function initGoogleButton() {
    const wrap = $("googleBtnWrap");
    if (!wrap) return;
    const render = () => {
      if (!window.google?.accounts?.id) return false;
      if (!googleInitDone) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCredential,
          auto_select: false,
          cancel_on_tap_outside: false,
        });
        googleInitDone = true;
      }
      wrap.innerHTML = "";
      window.google.accounts.id.renderButton(wrap, {
        theme: "filled_black",
        size: "large",
        shape: "pill",
        text: "continue_with",
        width: 280,
      });
      return true;
    };

    if (!render()) {
      let tries = 0;
      const timer = setInterval(() => {
        tries += 1;
        if (render() || tries > 25) {
          clearInterval(timer);
          if (tries > 25 && !window.google?.accounts?.id) {
            $("authError").textContent = "Google Sign-In load nahi hua — internet check karke refresh karo.";
          }
        }
      }, 250);
    }
  }

  function getAllStories() {
    return [...remoteStories, ...STORY_WORLDS];
  }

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

  function updateUIStatus() {
    const pill = $("energyPill");
    if (settings.isPro) {
      $("energyText").textContent = "∞ Pro";
      pill.classList.remove("low");
    } else {
      $("energyText").textContent = `${quota.remaining}/${DAILY_FREE_LIMIT}`;
      pill.classList.toggle("low", quota.remaining <= 3);
    }
    const upiEl = $("upiIdDisplay");
    if (upiEl) {
      upiEl.textContent = monetizationConfig.upiId || "UPI ID coming soon";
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

  function setActiveBottomNav(key) {
    document.querySelectorAll("#bottomNav .bnav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === key);
    });
  }

  function switchView(viewId) {
    if (viewId !== "chatView") stopSpeech();
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $(viewId).classList.add("active");
    const nav = $("bottomNav");
    if (nav) nav.classList.toggle("hidden", viewId === "chatView");
    if (viewId === "homeView") {
      setActiveBottomNav("home");
      renderContinueStrip();
      renderStoryGrid();
    } else if (viewId === "gamesView") {
      setActiveBottomNav("games");
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderGenreFilters() {
    const row = $("genreFilterRow");
    if (!row) return;
    const genres = ["All", ...new Set(getAllStories().map((s) => s.genre).filter(Boolean))];
    if (!genres.includes(activeGenre)) activeGenre = "All";
    row.innerHTML = "";
    genres.forEach((genre) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${genre === activeGenre ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(genre === activeGenre));
      btn.textContent = genre;
      btn.addEventListener("click", () => {
        activeGenre = genre;
        renderGenreFilters();
        renderStoryGrid();
      });
      row.appendChild(btn);
    });
  }

  function renderContinueStrip() {
    const section = $("continueSection");
    const strip = $("continueStrip");
    if (!section || !strip) return;
    const started = getAllStories().filter((s) => (chats[s.id] || []).length > 1);
    if (started.length === 0) {
      section.classList.add("hidden");
      strip.innerHTML = "";
      return;
    }
    section.classList.remove("hidden");
    strip.innerHTML = "";
    started.forEach((story) => {
      const count = (chats[story.id] || []).length;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "continue-card";
      card.innerHTML = `
        <img class="continue-thumb" src="${escapeHtml(story.cover || "logo.jpg")}" alt="${escapeHtml(story.name)}" />
        <div class="continue-info">
          <strong>${escapeHtml(story.name)}</strong>
          <span>${count} messages</span>
        </div>
      `;
      card.addEventListener("click", () => openStory(story.id));
      strip.appendChild(card);
    });
  }

  function renderCmdResults(query) {
    const list = $("cmdResults");
    if (!list) return;
    const q = String(query || "").trim().toLowerCase();
    const matches = getAllStories().filter((s) => {
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        (s.genre || "").toLowerCase().includes(q) ||
        (s.short || "").toLowerCase().includes(q)
      );
    });
    list.innerHTML = "";
    if (matches.length === 0) {
      list.innerHTML = `<div class="empty-grid-note">Koi matching story nahi mili.</div>`;
      return;
    }
    matches.forEach((story) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item";
      btn.innerHTML = `
        <div>
          <strong>${escapeHtml(story.name)}</strong>
          <span>${escapeHtml(story.short || "")}</span>
        </div>
        <span>${escapeHtml(story.genre || "")}</span>
      `;
      btn.addEventListener("click", () => {
        closeModal("cmdModal");
        openStory(story.id);
      });
      list.appendChild(btn);
    });
  }

  function openCmdPalette() {
    const input = $("cmdSearchInput");
    if (input) input.value = "";
    renderCmdResults("");
    openModal("cmdModal");
    setTimeout(() => input?.focus(), 40);
  }

  // Render story worlds in a crisp 2-per-row cover grid
  function renderStoryGrid() {
    const grid = $("storyGrid");
    grid.innerHTML = "";
    const q = searchQuery.trim().toLowerCase();
    const filtered = getAllStories().filter((story) => {
      const genreOk = activeGenre === "All" || story.genre === activeGenre;
      if (!genreOk) return false;
      if (!q) return true;
      return (
        story.name.toLowerCase().includes(q) ||
        (story.genre || "").toLowerCase().includes(q) ||
        (story.short || "").toLowerCase().includes(q) ||
        (story.summary || "").toLowerCase().includes(q)
      );
    });
    const heading = $("storiesCountHeading");
    if (heading) heading.textContent = `${filtered.length} Story World${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="empty-grid-note">Is filter se koi story nahi mili. Search ya genre clear karke dekho.</p>`;
      return;
    }

    // Sort by most unique users first, then likes count
    const sorted = [...filtered].sort((a, b) => {
      const sa = getStatsFor(a.id);
      const sb = getStatsFor(b.id);
      if (sb.usersCount !== sa.usersCount) return sb.usersCount - sa.usersCount;
      if (sb.likesCount !== sa.likesCount) return sb.likesCount - sa.likesCount;
      return 0;
    });

    sorted.forEach((story, idx) => {
      const st = getStatsFor(story.id);
      const card = document.createElement("article");
      card.className = "story-card";
      const fetchAttr = idx < 4 ? 'fetchpriority="high"' : 'loading="lazy"';
      const coverContent = story.cover
        ? `<img src="${escapeHtml(story.cover)}" alt="${escapeHtml(story.name)} cover" decoding="async" ${fetchAttr} />`
        : `<div class="cover-placeholder" style="background:${story.placeholderBg || 'linear-gradient(160deg,#222,#090909)'}"><span class="placeholder-initial">${escapeHtml(story.name[0])}</span><span class="placeholder-hint">Color cover soon</span></div>`;
      const overlayHtml = story.hasTitleInCover
        ? ""
        : `<div class="cover-gradient"></div>
          <div class="cover-overlay-text">
            <h4>${escapeHtml(story.name)}</h4>
          </div>`;
      card.innerHTML = `
        <div class="cover-wrap">
          ${coverContent}
          <span class="genre-tag">${escapeHtml(story.genre)}</span>
          ${overlayHtml}
        </div>
        <div class="story-meta-bottom">
          <p>${escapeHtml(story.short)}</p>
        </div>
        <div class="card-social-bar">
          <div class="social-left">
            <button type="button" class="social-btn${st.liked ? " liked" : ""}" data-like="${escapeHtml(story.id)}" aria-label="Like story">
              ${st.liked ? "♥" : "♡"} <span>${st.likesCount}</span>
            </button>
            <button type="button" class="social-btn" data-comment="${escapeHtml(story.id)}" aria-label="Comments">
              💬 <span>${st.commentsCount}</span>
            </button>
          </div>
          <span class="social-users">${st.usersCount} user${st.usersCount === 1 ? "" : "s"}</span>
        </div>
      `;
      card.querySelector(`[data-like]`).addEventListener("click", (e) => {
        e.stopPropagation();
        toggleStoryLike(story.id);
      });
      card.querySelector(`[data-comment]`).addEventListener("click", (e) => {
        e.stopPropagation();
        openCommentsModal(story);
      });
      card.addEventListener("click", () => openStory(story.id));
      grid.appendChild(card);
    });
  }

  function openStory(storyId) {
    const story = getAllStories().find((s) => s.id === storyId);
    if (!story) return;
    stopSpeech();
    activeStory = story;
    recordStoryView(story.id);

    if (!chats[story.id] || chats[story.id].length === 0) {
      chats[story.id] = [{ role: "assistant", content: story.opening }];
      saveJSON(STORAGE_KEYS.chats, chats);
    }

    $("chatCoverThumb").src = story.cover || "logo.jpg";
    $("chatCoverThumb").alt = `${story.name} cover`;
    $("chatTitle").textContent = story.name;
    $("chatSubtitle").textContent = `${story.genre} • ${settings.language}`;

    renderMessages();
    switchView("chatView");
    // Restore autosaved draft for this story world
    $("messageInput").value = drafts[story.id] || "";
    autoResizeTextarea();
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
      // Match "Character Name:" or "Character Name (softly):"
      const cleanLine = line.replace(/^\*\*([^*]+)\*\*:/, "$1:");
      const speakerMatch = cleanLine.match(/^([A-Za-z][A-Za-z.\s()]{1,38}):\s*(.+)$/);

      if (speakerMatch) {
        const speaker = speakerMatch[1].replace(/\([^)]*\)/g, "").trim();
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

    // Single clean intro text at the top of the story (no location tag, no duplicate, no cast list)
    const intro = document.createElement("div");
    intro.className = "story-intro-text";
    intro.innerHTML = `<p>${escapeHtml(activeStory.summary || activeStory.sceneDesc)}</p>`;
    box.appendChild(intro);

    const history = chats[activeStory.id] || [];
    history.forEach((m) => {
      const div = document.createElement("div");
      if (m.role === "user") {
        div.className = "msg user";
        div.textContent = m.content;
      } else {
        div.className = "msg ai";
        div.innerHTML = renderStructuredAIReply(m.content);
        const actions = document.createElement("div");
        actions.className = "msg-actions";

        const listenBtn = document.createElement("button");
        listenBtn.type = "button";
        listenBtn.className = "msg-action-btn";
        listenBtn.textContent = "Listen";
        listenBtn.addEventListener("click", () => toggleSpeech(m.content, listenBtn));

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "msg-action-btn";
        copyBtn.textContent = "Copy";
        copyBtn.addEventListener("click", async () => {
          const cleanText = String(m.content || "")
            .replace(/<think>[\s\S]*?<\/think>/gi, "")
            .trim();
          try {
            await navigator.clipboard.writeText(cleanText);
            showToast("Dialogue copied!");
          } catch {
            showToast("Copy fail hua.");
          }
        });

        actions.appendChild(listenBtn);
        actions.appendChild(copyBtn);
        div.appendChild(actions);
      }
      box.appendChild(div);
    });
    box.scrollTop = box.scrollHeight;
  }

  function showTyping() {
    const box = $("chatMessages");
    const el = document.createElement("div");
    el.className = "msg ai skeleton-msg";
    el.id = "typingIndicator";
    el.setAttribute("aria-label", "Story loading");
    el.innerHTML = `
      <div class="skel-line w-90"></div>
      <div class="skel-line w-70"></div>
      <div class="skel-line w-40"></div>
      <div class="skel-line w-85"></div>
      <div class="skel-line w-55"></div>
    `;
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
        ? "Write strictly in natural, everyday spoken Hinglish (Roman letters only — NEVER use Devanagari script). Match real young Indian speech with crisp pauses ('...'), contractions, and grounded emotion. Fix Hindi verb gender strictly: female characters (Ananya, Kavya, Diya, Riya, Tara, Meera, Sana, Pooja, Naina, Kiara, Ira, Neha, Tanya, Simran, Maya) use feminine verbs (karti hoon, jaungi, boli, rakhti hai); male characters (Rohan, Aarav, Kabir, Vikram, Dev, Arjun, Kunal, Sameer, Siddharth, Aman) use masculine verbs (karta hoon, jaunga, bola, rakhta hai). Use ONE consistent address form per character throughout the entire reply (if 'aap', use 'aapko / dekh lijiye'; if 'tum', use 'tumhe / dekh lo'; NEVER mix 'aap' and 'tum' or 'tu' and 'tum' in the same line!)."
        : settings.language === "Hindi"
        ? "Write strictly in natural, expressive Hindi (Devanagari script) with accurate gender grammar."
        : "Write strictly in natural, vivid, emotionally rich English.";

    return `${story.systemPrompt}

Master Novelist / Movie-Scene Rules (Make It Feel 100% REAL):
- **SHOW, DON'T EXPLAIN (Ban AI Clichés):**
  - NEVER write robotic/poetic AI clichés like "waqt ruk jaata hai", "halki chingari", "mask ke andar chhupi bhavna", "ankhon mein chamak jagti hai", "ek nayi strategy soch rahi hai", or "jaise koi secret".
  - Instead write real, grounded physical details you can actually *see* on screen: fiddling with a ring, checking the phone and locking it immediately, taking a slow breath, biting the inside of a cheek, tapping a pen on the desk, looking away to hide a smile.
- **STRICT 1-ON-1 PACING (Do NOT Force Side Characters):**
  - When the user is talking privately to one character, **STAY 1-ON-1** with ONLY that character speaking. Do NOT teleport another character into the scene.
  - Across longer scenes, characters can exit naturally and new realistic supporting characters (waiter, receptionist, guard, stranger, caller) can enter only when the plot genuinely shifts.
- **RELATIONSHIPS, ROLES & SLOW-BURN TENSION:**
  - Never confuse the user (protagonist) with ANY supporting character (friends/cousins are NEVER the user's romantic partner).
  - Best friends/cousins say "bhai"/"yaar", NEVER "Sir". Employees/assistants say "Sir/Ma'am".
  - Never dump secrets or confessions too early — let silence, half-finished sentences, and subtext carry the tension.
- **CONTINUITY:**
  - Stay 100% faithful to every detail from the previous message (objects, drinks, hand positions, location, tone).
- **FORMAT & REALISTIC DEPTH (105–150 words, always finish the last sentence):**
  - Use 2–3 short, grounded narration beats (*in asterisks*) around 1–2 realistic dialogue lines.
  - End on a natural unspoken moment, small action, or sharp line that makes the user *want* to reply immediately.
  - Exact format (no parentheses after speaker name, no bullet lists, no meta text):
*Grounded physical action and atmosphere.*

Character Name: "Natural, realistic spoken dialogue line."

*Subtle reaction, silence, or shift in body language.*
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

  function safeUrl(url) {
    const s = String(url || "").trim();
    return /^https?:\/\//i.test(s) ? s : "";
  }

  async function callAI(history, story) {
    const messages = [
      { role: "system", content: buildSystemPrompt(story) },
      ...history.slice(-10).map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: String(m.content || "").slice(0, 1500),
      })),
    ];

    // Production Cloudflare Worker Proxy (keys stay 100% hidden on server)
    for (let attempt = 0; attempt < 2; attempt++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const res = await fetch(DEFAULT_PROXY_URL, {
          method: "POST",
          headers: authHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({ model: DEFAULT_MODEL, messages }),
          signal: controller.signal,
        });
        if (res.status === 401) {
          currentUser = null;
          localStorage.removeItem(STORAGE_KEYS.user);
          updateAuthUI();
          throw new Error("Session expired — Google se dobara sign in karo.");
        }
        if (res.status === 403) {
          const d = await res.json().catch(() => ({}));
          if (d.quota) applyServerQuota(d.quota);
          openModal("proModal");
          throw new Error(d.error || "Aaj ke 10 free messages khatam! Pro lo.");
        }
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`Please wait a moment and try again (${res.status}). ${errText.slice(0, 60)}`);
        }
        const data = await res.json();
        if (data.quota) applyServerQuota(data.quota);
        const reply = extractReplyText(data);
        if (reply) return reply;
      } catch (err) {
        if (err.name === "AbortError") {
          throw new Error("Reply slow ho gaya — Retry dabao!");
        }
        throw err;
      } finally {
        clearTimeout(timeout);
      }
    }
    throw new Error("Reply nahi aa paaya. Retry karo.");
  }

  function checkAndSpendQuota() {
    if (settings.isPro) return true;
    quota = loadQuota();
    if (quota.remaining <= 0) {
      openModal("proModal");
      showToast("Aaj ke 10 free messages khatam! Unlimited ke liye Pro lo.");
      return false;
    }
    quota.remaining -= 1;
    saveJSON(STORAGE_KEYS.quota, quota);
    updateUIStatus();
    return true;
  }

  async function sendMessage(text) {
    if (!currentUser) {
      updateAuthUI();
      return;
    }
    if (!activeStory || isGenerating) return;
    const trimmed = text.trim();
    if (!trimmed) return;
    if (!checkAndSpendQuota()) return;

    const history = chats[activeStory.id] || [];
    history.push({ role: "user", content: trimmed });
    chats[activeStory.id] = history;
    saveJSON(STORAGE_KEYS.chats, chats);

    $("messageInput").value = "";
    if (drafts[activeStory.id]) {
      delete drafts[activeStory.id];
      saveJSON(STORAGE_KEYS.drafts, drafts);
    }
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

  async function startRazorpayCheckout() {
    if (!currentUser?.credential) {
      updateAuthUI();
      showToast("Pehle Google se sign in karo!");
      return;
    }
    if (typeof window.Razorpay !== "function") {
      showToast("Razorpay checkout load nahi hua — internet check karke refresh karo.");
      return;
    }
    const btn = $("razorpayPayBtn");
    const status = $("redeemStatus");
    if (btn) btn.disabled = true;
    if (status) status.textContent = "Creating secure order...";

    try {
      const orderRes = await fetch(`${DEFAULT_PROXY_URL}/razorpay/create-order`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ plan: selectedPlan }),
      });
      const order = await orderRes.json().catch(() => ({}));
      if (orderRes.status === 401) {
        currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.user);
        updateAuthUI();
        return;
      }
      if (!orderRes.ok || !order.ok) {
        const msg = order.error || "Razorpay abhi setup mode mein hai.";
        if (status) status.textContent = msg;
        showToast(msg);
        return;
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "Kahani",
        description: order.label || "Kahani Pro",
        order_id: order.orderId,
        prefill: {
          name: order.name || currentUser.name || "",
          email: order.email || currentUser.email || "",
        },
        theme: { color: "#0a0a0a" },
        handler: async (resp) => {
          if (status) status.textContent = "Verifying payment securely...";
          try {
            const vRes = await fetch(`${DEFAULT_PROXY_URL}/razorpay/verify`, {
              method: "POST",
              headers: authHeaders({ "Content-Type": "application/json" }),
              body: JSON.stringify({
                razorpay_order_id: resp.razorpay_order_id,
                razorpay_payment_id: resp.razorpay_payment_id,
                razorpay_signature: resp.razorpay_signature,
              }),
            });
            const vData = await vRes.json().catch(() => ({}));
            if (!vRes.ok || !vData.ok) {
              if (status) status.textContent = vData.error || "Payment verification failed.";
              showToast(vData.error || "Verification failed.");
              return;
            }
            if (vData.quota) applyServerQuota(vData.quota);
            if (status) status.textContent = "Kahani Pro Active! Unlimited messages unlocked.";
            showToast("Kahani Pro Activated!");
            setTimeout(() => closeModal("proModal"), 900);
          } catch {
            if (status) status.textContent = "Verification network error — contact support with payment ID.";
            showToast("Connection error.");
          }
        },
      });
      rzp.on("payment.failed", () => {
        if (status) status.textContent = "Payment cancelled or failed — retry anytime.";
        showToast("Payment failed.");
      });
      rzp.open();
    } catch {
      if (status) status.textContent = "Network error — please try again.";
      showToast("Connection failed.");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function redeemProCode(code) {
    const cleaned = String(code || "").trim().toUpperCase();
    if (!cleaned) {
      showToast("Unlock code enter karo!");
      return;
    }
    const btn = $("redeemBtn");
    const status = $("redeemStatus");
    btn.disabled = true;
    status.textContent = "Checking code...";
    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/redeem-code`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ code: cleaned }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        status.textContent = "Please sign in with Google first.";
        currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.user);
        updateAuthUI();
        return;
      }
      if (!res.ok || !data.ok) {
        status.textContent = data.error || "Invalid or already used code.";
        showToast(data.error || "Invalid code.");
        return;
      }
      if (data.quota) {
        applyServerQuota(data.quota);
      } else {
        settings.isPro = true;
        settings.proExpiresAt = data.expiresAt || Date.now() + 30 * 24 * 60 * 60 * 1000;
        saveJSON(STORAGE_KEYS.settings, settings);
        updateUIStatus();
      }
      $("unlockCodeInput").value = "";
      status.textContent = "Kahani Pro active! Unlimited messages unlocked.";
      showToast("Kahani Pro Activated!");
      setTimeout(() => closeModal("proModal"), 900);
    } catch {
      status.textContent = "Network error — please try again.";
      showToast("Connection failed.");
    } finally {
      btn.disabled = false;
    }
  }

  function bindEvents() {
    $("brandHomeBtn").addEventListener("click", () => switchView("homeView"));
    $("backToHomeBtn").addEventListener("click", () => switchView("homeView"));
    $("gamesBackHomeBtn")?.addEventListener("click", () => switchView("homeView"));

    $("bottomNav")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".bnav-btn");
      if (!btn) return;
      const target = btn.dataset.nav;
      if (target === "home") {
        switchView("homeView");
        const hv = $("homeView");
        if (hv) hv.scrollTop = 0;
      } else if (target === "search") {
        openCmdPalette();
      } else if (target === "games") {
        switchView("gamesView");
      } else if (target === "pro") {
        updateUIStatus();
        openModal("proModal");
      } else if (target === "profile") {
        $("settingLanguage").value = settings.language || "Hinglish";
        const fs = $("settingFontSize");
        if (fs) fs.value = settings.fontSize || "medium";
        openModal("settingsModal");
      }
    });

    $("signOutBtn").addEventListener("click", () => {
      if (!confirm("Sign out karna hai?")) return;
      try {
        window.google?.accounts?.id?.disableAutoSelect();
      } catch {}
      currentUser = null;
      localStorage.removeItem(STORAGE_KEYS.user);
      closeModal("settingsModal");
      switchView("homeView");
      updateAuthUI();
      showToast("Signed out.");
    });

    $("openSettingsBtn")?.addEventListener("click", () => {
      $("settingLanguage").value = settings.language || "Hinglish";
      const fs = $("settingFontSize");
      if (fs) fs.value = settings.fontSize || "medium";
      openModal("settingsModal");
    });

    let searchTimer = null;
    const searchInput = $("storySearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          searchQuery = e.target.value || "";
          renderStoryGrid();
        }, 120);
      });
    }

    const cmdInput = $("cmdSearchInput");
    if (cmdInput) {
      cmdInput.addEventListener("input", (e) => renderCmdResults(e.target.value));
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
      } else if (e.key === "Escape") {
        closeModal("cmdModal");
      }
    });

    const installBtn = $("installPwaBtn");
    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice.catch(() => null);
        deferredInstallPrompt = null;
        installBtn.classList.add("hidden");
        if (choice?.outcome === "accepted") showToast("Kahani App installed!");
      });
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      $("installPwaBtn")?.classList.remove("hidden");
    });

    $("clearAllChatsBtn").addEventListener("click", () => {
      if (!confirm("Saari saved chats clear karni hain?")) return;
      chats = {};
      saveJSON(STORAGE_KEYS.chats, chats);
      if (activeStory) {
        chats[activeStory.id] = [{ role: "assistant", content: activeStory.opening }];
        saveJSON(STORAGE_KEYS.chats, chats);
        renderMessages();
      }
      closeModal("settingsModal");
      showToast("All chats cleared.");
    });

    $("openProBtn").addEventListener("click", () => {
      updateUIStatus();
      openModal("proModal");
    });

    $("energyPill").addEventListener("click", () => {
      if (settings.isPro) showToast("Kahani Pro active — Unlimited messages!");
      else {
        updateUIStatus();
        openModal("proModal");
      }
    });

    $("copyUpiBtn")?.addEventListener("click", async () => {
      if (!monetizationConfig.upiId) {
        showToast("UPI ID abhi set nahi hui hai.");
        return;
      }
      try {
        await navigator.clipboard.writeText(monetizationConfig.upiId);
        showToast(`UPI ID copied: ${monetizationConfig.upiId}`);
      } catch {
        showToast(monetizationConfig.upiId);
      }
    });

    $("contactForProBtn")?.addEventListener("click", () => {
      const url = (monetizationConfig.contactUrl || "").trim();
      if (url.startsWith("http")) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        showToast("Contact link jald add hoga — payment screenshot save rakhein!");
      }
    });

    // Plan selection (Monthly ₹30 / Yearly ₹299)
    $("planCards").addEventListener("click", (e) => {
      const card = e.target.closest(".plan-card");
      if (!card) return;
      selectedPlan = card.dataset.plan || "monthly";
      document.querySelectorAll("#planCards .plan-card").forEach((c) => {
        c.classList.toggle("active-plan", c === card);
      });
      const priceEl = $("selectedPriceText");
      if (priceEl) priceEl.textContent = selectedPlan === "yearly" ? "₹299" : "₹30";
      const payBtn = $("razorpayPayBtn");
      if (payBtn) payBtn.textContent = selectedPlan === "yearly" ? "Pay ₹299 Securely" : "Pay ₹30 Securely";
    });

    $("razorpayPayBtn")?.addEventListener("click", () => startRazorpayCheckout());

    $("commentForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      submitComment($("commentInput").value);
    });

    $("redeemForm").addEventListener("submit", (e) => {
      e.preventDefault();
      redeemProCode($("unlockCodeInput").value);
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
      const fs = $("settingFontSize");
      if (fs) settings.fontSize = fs.value || "medium";
      saveJSON(STORAGE_KEYS.settings, settings);
      applyFontSize();
      if (activeStory) {
        $("chatSubtitle").textContent = `${activeStory.genre} • ${settings.language}`;
      }
      closeModal("settingsModal");
      showToast("Preferences saved!");
    });

    $("chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      sendMessage($("messageInput").value);
    });

    $("messageInput").addEventListener("input", () => {
      autoResizeTextarea();
      if (activeStory) {
        const val = $("messageInput").value;
        if (val) drafts[activeStory.id] = val;
        else delete drafts[activeStory.id];
        saveJSON(STORAGE_KEYS.drafts, drafts);
      }
    });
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
      else if (action === "romantic") sendMessage("Scene mein thodi gehri romantic tension aur nazdeekiyan badhao.");
      else if (action === "emotional") sendMessage("Is scene ko aur emotional aur heartfelt banao.");
      else if (action === "savage") sendMessage("Ek bold, savage aur witty dialogue line se jawab do.");
      else if (action === "twist") sendMessage("Story mein ek unexpected plot twist daalo!");
      else if (action === "retry") regenerateLastReply();
      else if (action === "undo") undoLastTurn();
    });
  }

  function undoLastTurn() {
    if (!activeStory || isGenerating) return;
    const history = chats[activeStory.id] || [];
    if (history.length <= 1) {
      showToast("Undo karne ke liye kuch nahi hai!");
      return;
    }
    let restoredText = "";
    if (history[history.length - 1].role === "assistant") {
      history.pop();
    }
    if (history.length > 0 && history[history.length - 1].role === "user") {
      restoredText = history.pop().content || "";
    }
    chats[activeStory.id] = history;
    saveJSON(STORAGE_KEYS.chats, chats);
    renderMessages();
    if (restoredText) {
      $("messageInput").value = restoredText;
      drafts[activeStory.id] = restoredText;
      saveJSON(STORAGE_KEYS.drafts, drafts);
      autoResizeTextarea();
      $("messageInput").focus();
    }
    showToast("Last turn undone — edit karke dubara bhejo!");
  }

  function registerSW() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  async function loadRemoteStoriesAndConfig() {
    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/stories`, { method: "GET" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.stories) && data.stories.length > 0) {
        remoteStories = data.stories;
        renderGenreFilters();
        renderContinueStrip();
        renderStoryGrid();
      }
      if (data.config && typeof data.config === "object") {
        monetizationConfig = {
          upiId: data.config.upiId || "",
          contactUrl: data.config.contactUrl || "",
        };
        updateUIStatus();
      }
    } catch {}
  }

  applyFontSize();
  renderGenreFilters();
  renderContinueStrip();
  renderStoryGrid();
  updateUIStatus();
  bindEvents();
  registerSW();
  updateAuthUI();
  syncServerAccount();
  loadRemoteStoriesAndConfig();
  loadStoryStats();
})();
