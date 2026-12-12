/* Classroom Lesson Slide Decks for Teachers (#/slides).
   Structured for calm, low-stimulation pacing:
   Intro -> Focused Vocab (4 items/slide) -> Reading Fluency -> Conversation Confidence.
   Uses Traditional Chinese (繁體字) and Hong Kong Cantonese Jyutping (粵拼, tones 1-6). */
window.TEACHER_DECKS = [
  {
    id: "c1-01",
    level: "c1",
    no: "01",
    title: "Greetings & Pronouns",
    zh: "問候與代詞",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Welcome to Cantonese",
        zh: "歡迎學廣東話",
        tip: "Today's goal: greet people naturally in Hong Kong, say thank you properly, and use core pronouns with the 6 tones.",
        teacher: "Warm-up: Greet the class with 你好 (nei5 hou2) and 早晨 (zou2 san4). Remind students that Cantonese has 6 tones, so tone numbers matter.",
        items: []
      },
      {
        kind: "vocab",
        title: "Essential Greetings",
        zh: "基本問候",
        tip: "早晨 (zou2 san4) is used only in the morning; 早唞 (zou2 tau2) means good night when going to sleep.",
        teacher: "Have students greet two classmates with 早晨 and practise saying 再見 (zoi3 gin3) clearly.",
        items: [
          ["你好", "nei5 hou2", "hello"],
          ["早晨", "zou2 san4", "good morning"],
          ["早唞", "zou2 tau2", "good night"],
          ["再見", "zoi3 gin3", "goodbye"]
        ]
      },
      {
        kind: "vocab",
        title: "Thank You & Politeness",
        zh: "禮貌用語",
        tip: "唔該 (m4 goi1) is for favours, services, or excuse me; 多謝 (do1 ze6) is for gifts or heartfelt thanks.",
        teacher: "Role-play handing a pen (多謝) vs asking someone to pass the water (唔該).",
        items: [
          ["唔該", "m4 goi1", "please; thank you (service); excuse me"],
          ["多謝", "do1 ze6", "thank you (gift or favour)"],
          ["對唔住", "deoi3 m4 zyu6", "sorry; excuse me"],
          ["唔緊要", "m4 gan2 jiu3", "it's okay; never mind"]
        ]
      },
      {
        kind: "vocab",
        title: "Singular & Plural Pronouns",
        zh: "人稱代詞",
        tip: "Add 哋 (dei6) after a singular pronoun to make it plural: 我 -> 我哋!",
        teacher: "Point out that 佢 (keoi5) covers he, she, and it in spoken Cantonese.",
        items: [
          ["我 / 我哋", "ngo5 / ngo5 dei6", "I, me / we, us"],
          ["你 / 你哋", "nei5 / nei5 dei6", "you (singular) / you (plural)"],
          ["佢 / 佢哋", "keoi5 / keoi5 dei6", "he, she, it / they, them"],
          ["大家", "daai6 gaa1", "everyone; everybody"]
        ]
      },
      {
        kind: "vocab",
        title: "Names & Introductions",
        zh: "介紹姓名",
        tip: "請問 (cing2 man6) softens any question: 'Excuse me, may I ask...'",
        teacher: "Drill: 我叫…… (ngo5 giu3...) and 我係…… (ngo5 hai6...).",
        items: [
          ["請問", "cing2 man6", "excuse me; may I ask"],
          ["貴姓", "gwai3 sing3", "your surname (polite)"],
          ["叫", "giu3", "to be called"],
          ["係", "hai6", "to be (am, is, are)"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Hide Jyutping on the second pass and focus on smooth tone transitions!",
        teacher: "Have students read each sentence aloud in pairs, checking tone 5 on 我 (ngo5) and 你 (nei5).",
        items: [
          ["早晨！請問你貴姓呀？我叫陳小明。", "Zou2 san4! Cing2 man6 nei5 gwai3 sing3 aa3? Ngo5 giu3 Can4 Siu2 ming4.", "Good morning! May I ask your surname? My name is Chan Siu Ming."],
          ["佢係我朋友，我哋都好鍾意學廣東話。", "Keoi5 hai6 ngo5 pang4 jau5, ngo5 dei6 dou1 hou2 zung1 ji3 hok6 Gwong2 dung1 waa2.", "He/she is my friend, and we both love learning Cantonese."],
          ["唔該晒！唔緊要，我哋聽日再見啦。", "M4 goi1 saai3! M4 gan2 jiu3, ngo5 dei6 ting1 jat6 zoi3 gin3 laa1.", "Thanks a lot! No problem, see you tomorrow."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: First Meeting",
        zh: "情景對話：初次見面",
        tip: "Greet warmly, ask a name politely with 請問, and thank each other naturally.",
        teacher: "Have pairs introduce themselves using their real names and greet each other.",
        prompt: ["Your Turn", "你好！請問你叫乜嘢名？", "Nei5 hou2! Cing2 man6 nei5 giu3 mat1 je5 meng2?", "Hello! May I ask what your name is?"],
        items: [
          ["早晨！請問你貴姓呀？", "Zou2 san4! Cing2 man6 nei5 gwai3 sing3 aa3?", "Good morning! May I ask your surname?", "A"],
          ["我姓李，叫李美玲。你呢？", "Ngo5 sing3 Lei5, giu3 Lei5 Mei5 ling4. Nei5 ne1?", "My surname is Lee, I'm Lee Mei Ling. And you?", "B"],
          ["我叫大衛，係新同學。好高興認識你！", "Ngo5 giu3 Daai6 wai6, hai6 san1 tung4 hok6. Hou2 gou1 hing3 jing6 sik1 nei5!", "I'm David, a new classmate. Nice to meet you!", "A"],
          ["我哋大家都係同學，有問題唔該講聲！", "Ngo5 dei6 daai6 gaa1 dou1 hai6 tung4 hok6, jau5 man6 tai4 m4 goi1 gong2 seng1!", "We're all classmates—please let me know if you have questions!", "B"]
        ]
      }
    ]
  },
  {
    id: "c1-02",
    level: "c1",
    no: "02",
    title: "Numbers, Time & Measure Words",
    zh: "數字、時間與量詞",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Counting & Telling Time",
        zh: "數字與時間表達",
        tip: "Today's goal: count from 0 to 100, tell the time like a Hong Konger, and pair nouns with essential measure words.",
        teacher: "Highlight 二 (ji6) for counting vs 兩 (loeng5) before measure words like 兩點 (two o'clock) or 兩個 (two items).",
        items: []
      },
      {
        kind: "vocab",
        title: "Numbers 0 to 10",
        zh: "基本數字",
        tip: "Use 二 (ji6) in phone numbers and counting (一二三), but 兩 (loeng5) before measure words!",
        teacher: "Practice hand gestures and fast counting 1-10 in chorus.",
        items: [
          ["零 / 一 / 二 / 兩", "ling4 / jat1 / ji6 / loeng5", "zero / one / two (counting) / two (before MW)"],
          ["三 / 四 / 五", "saam1 / sei3 / ng5", "three / four / five"],
          ["六 / 七 / 八", "luk6 / cat1 / baat3", "six / seven / eight"],
          ["九 / 十 / 百", "gau2 / sap6 / baak3", "nine / ten / hundred"]
        ]
      },
      {
        kind: "vocab",
        title: "Clock Time & 5-Minute 字",
        zh: "時間與鐘點",
        tip: "In Hong Kong, every 5 minutes on the clock is one 字 (zi6): 三點兩個字 = 3:10!",
        teacher: "Draw a clock face on the board and quiz students on 一個字 (05) up to 十一個字 (55).",
        items: [
          ["幾點", "gei2 dim2", "what time"],
          ["點 / 半", "dim2 / bun3", "o'clock / half past"],
          ["字 / 分鐘", "zi6 / fan1 zung1", "5-minute unit / minute"],
          ["個鐘頭", "go3 zung1 tau4", "hour (duration)"]
        ]
      },
      {
        kind: "vocab",
        title: "Days & Time Words",
        zh: "日期與時間詞",
        tip: "Notice the clean trio: 尋日 (yesterday), 今日 (today), 聽日 (tomorrow).",
        teacher: "Contrast 禮拜 (lai5 baai3, spoken) with 星期 (sing1 kei4, slightly more formal).",
        items: [
          ["尋日 / 今日 / 聽日", "cam4 jat6 / gam1 jat6 / ting1 jat6", "yesterday / today / tomorrow"],
          ["而家 / 頭先", "ji4 gaa1 / tau4 sin1", "now / just now"],
          ["禮拜 / 星期", "lai5 baai3 / sing1 kei4", "week"],
          ["朝早 / 夜晚", "ziu1 zou2 / je6 maan5", "morning / evening, night"]
        ]
      },
      {
        kind: "vocab",
        title: "Core Measure Words",
        zh: "常用量詞",
        tip: "In Cantonese, measure words sit directly between the demonstrative and noun too: 呢個人 (this person)!",
        teacher: "Drill: 一個人, 兩杯茶, 三本書, 四隻貓.",
        items: [
          ["個", "go3", "general MW (people, things, hours)"],
          ["杯 / 碗", "bui1 / wun2", "cup, glass / bowl"],
          ["本 / 張", "bun2 / zoeng1", "MW for books / flat things, tables"],
          ["隻 / 件", "zek3 / gin6", "MW for animals, single items / clothes, matters"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Watch out for 兩點 (loeng5 dim2) and 兩個鐘頭 (loeng5 go3 zung1 tau4)!",
        teacher: "Have students convert each spoken clock time into digital numbers.",
        items: [
          ["請問而家幾點呀？而家三點兩個字。", "Cing2 man6 ji4 gaa1 gei2 dim2 aa3? Ji4 gaa1 saam1 dim2 loeng5 go3 zi6.", "Excuse me, what time is it now? It's 3:10 now."],
          ["今日禮拜六，我朝早九點半要返學。", "Gam1 jat6 lai5 baai3 luk6, ngo5 ziu1 zou2 gau2 dim2 bun3 jiu3 faan1 hok6.", "Today is Saturday; I have to go to school at 9:30 in the morning."],
          ["我買咗兩本書同埋三杯咖啡。", "Ngo5 maai5 zo2 loeng5 bun2 syu1 tung4 maai4 saam1 bui1 gaa3 fe1.", "I bought two books and three cups of coffee."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Making Plans",
        zh: "情景對話：約時間見面",
        tip: "Use 聽日, 幾點, and measure words like 個鐘頭 or 杯!",
        teacher: "Have pairs arrange a coffee meetup for tomorrow using Hong Kong clock expressions.",
        prompt: ["Your Turn", "聽日幾點見面好呀？", "Ting1 jat6 gei2 dim2 gin3 min6 hou2 aa3?", "What time should we meet tomorrow?"],
        items: [
          ["喂，你聽日禮拜日有冇空呀？", "Wai3, nei5 ting1 jat6 lai5 baai3 jat6 jau5 mou5 hung1 aa3?", "Hey, are you free tomorrow on Sunday?", "A"],
          ["有呀！我下晝兩點半之後都得。", "Jau5 aa3! Ngo5 haa6 zau3 loeng5 dim2 bun3 zi1 hau6 dou1 dak1.", "Yes! I'm free anytime after 2:30 p.m.", "B"],
          ["咁我哋三點搭正喺咖啡店見，飲杯咖啡傾兩句。", "Gam2 ngo5 dei6 saam1 dim2 daap3 zeng3 hai2 gaa3 fe1 dim3 gin3, jam2 bui1 gaa3 fe1 king1 loeng5 geoi3.", "Then let's meet at the cafe at 3:00 sharp, grab a coffee and chat.", "A"],
          ["好呀！我哋可以傾一個鐘頭，聽日見！", "Hou2 aa3! Ngo5 dei6 ho2 ji5 king1 jat1 go3 zung1 tau4, ting1 jat6 gin3!", "Sounds good! We can chat for an hour—see you tomorrow!", "B"]
        ]
      }
    ]
  },
  {
    id: "c1-03",
    level: "c1",
    no: "03",
    title: "Food, Drink & Daily Verbs",
    zh: "飲食與日常動詞",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Everyday Actions & Meals",
        zh: "日常飲食與動作",
        tip: "Today's goal: talk about eating, drinking, and everyday routines using natural Hong Kong Cantonese verbs.",
        teacher: "Point out 食飯 (sik6 faan6) means both 'to eat rice' and 'to have a meal'.",
        items: []
      },
      {
        kind: "vocab",
        title: "Food & Drinks",
        zh: "常見食物與飲品",
        tip: "水 (seoi2) is tone 2; 飯 (faan6) is tone 6; 麵 (min6) is tone 6.",
        teacher: "Have students name their favourite drink: 我鍾意飲……",
        items: [
          ["飯 / 麵", "faan6 / min6", "rice, meal / noodles"],
          ["菜 / 肉 / 魚", "coi3 / juk6 / jyu2", "vegetables, dishes / meat / fish"],
          ["水 / 茶 / 咖啡", "seoi2 / caa4 / gaa3 fe1", "water / tea / coffee"],
          ["生果 / 麵包", "saang1 gwo2 / min6 baau1", "fruit / bread"]
        ]
      },
      {
        kind: "vocab",
        title: "Eating & Drinking Verbs",
        zh: "飲食動詞",
        tip: "煮飯 (zyu2 faan6) means to cook a meal; 叫外賣 (giu3 ngoi6 maai6) means to order takeaway!",
        teacher: "Contrast 食 (sik6, eat) and 飲 (jam2, drink) with Mandarin 吃/喝.",
        items: [
          ["食 / 食飯", "sik6 / sik6 faan6", "to eat / to have a meal"],
          ["飲 / 飲水", "jam2 / jam2 seoi2", "to drink / to drink water"],
          ["煮 / 煮飯", "zyu2 / zyu2 faan6", "to cook / to cook a meal"],
          ["好食 / 好飲", "hou2 sik6 / hou2 jam2", "delicious (food) / delicious (drink)"]
        ]
      },
      {
        kind: "vocab",
        title: "Daily Movement Verbs",
        zh: "日常起居動詞",
        tip: "返 (faan1) means 'return' and is used for commuting to work (返工) or school (返學)!",
        teacher: "Ask students: 你幾點起身？幾點瞓覺？",
        items: [
          ["去 / 嚟", "heoi3 / lai4", "to go / to come"],
          ["返工 / 返學", "faan1 gung1 / faan1 hok6", "to go to work / to go to school"],
          ["起身 / 瞓覺", "hei2 san1 / fan3 gaau3", "to get up / to sleep"],
          ["屋企", "uk1 kei2", "home; family"]
        ]
      },
      {
        kind: "vocab",
        title: "Everyday Study & Leisure Verbs",
        zh: "學習與休閒動詞",
        tip: "睇 (tai2) covers look, watch, and read (睇書, 睇電視, 睇戲)!",
        teacher: "Model 睇書 (read), 聽歌 (listen to music), 講廣東話 (speak Cantonese).",
        items: [
          ["睇 / 睇書", "tai2 / tai2 syu1", "to look, watch, read / to read a book"],
          ["聽 / 講", "teng1 / gong2", "to listen / to speak, say"],
          ["寫 / 學", "se2 / hok6", "to write / to learn, study"],
          ["買 / 鍾意", "maai5 / zung1 ji3", "to buy / to like"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Read smoothly and notice how verbs never change form for tense or person!",
        teacher: "Have students underline all the verbs in these three sentences.",
        items: [
          ["我每日朝早七點起身，飲一杯熱咖啡，然後返工。", "Ngo5 mui5 jat6 ziu1 zou2 cat1 dim2 hei2 san1, jam2 jat1 bui1 jit6 gaa3 fe1, jin4 hau6 faan1 gung1.", "Every day I get up at 7 a.m., drink a cup of hot coffee, and then go to work."],
          ["放工之後我返屋企煮飯，食完飯睇一陣書。", "Fong3 gung1 zi1 hau6 ngo5 faan1 uk1 kei2 zyu2 faan6, sik6 jyun4 faan6 tai2 jat1 zan6 syu1.", "After work I go home to cook dinner, and after eating I read for a bit."],
          ["週末我好鍾意同朋友去食麵，啲牛肉麵好好食！", "Zau1 mut6 ngo5 hou2 zung1 ji3 tung4 pang4 jau5 heoi3 sik6 min6, di1 ngau4 juk6 min6 hou2 hou2 sik6!", "On weekends I love going out for noodles with friends—the beef noodles are delicious!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: What Do You Want to Eat?",
        zh: "情景對話：今日食乜嘢？",
        tip: "Ask what someone likes to eat or drink using 想 (soeng2) and 鍾意 (zung1 ji3).",
        teacher: "Have pairs swap food and drink choices.",
        prompt: ["Your Turn", "你今日想食乜嘢呀？", "Nei5 gam1 jat6 soeng2 sik6 mat1 je5 aa3?", "What do you want to eat today?"],
        items: [
          ["喂，好肚餓呀！你今晚想食飯定食麵？", "Wai3, hou2 tou5 ngo6 aa3! Nei5 gam1 maan5 soeng2 sik6 faan6 ding6 sik6 min6?", "Hey, I'm so hungry! Do you want to eat rice or noodles tonight?", "A"],
          ["我想食麵呀，好耐冇食雲吞麵喇。", "Ngo5 soeng2 sik6 min6 aa3, hou2 noi6 mou5 sik6 wan4 tan1 min6 laa3.", "I feel like noodles—I haven't had wonton noodles in a long time.", "B"],
          ["好呀！你想飲乜嘢？凍茶定熱水？", "Hou2 aa3! Nei5 soeng2 jam2 mat1 je5? Dung3 caa4 ding6 jit6 seoi2?", "Great! What do you want to drink? Iced tea or hot water?", "A"],
          ["我飲杯熱茶啦，唔該你！", "Ngo5 jam2 bui1 jit6 caa4 laa1, m4 goi1 nei5!", "I'll have a cup of hot tea, please!", "B"]
        ]
      }
    ]
  },
  {
    id: "c2-01",
    level: "c2",
    no: "01",
    title: "Dim Sum & Cha Chaan Teng",
    zh: "飲茶與茶餐廳",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Eating Out in Hong Kong",
        zh: "香港地道飲食文化",
        tip: "Today's goal: order dim sum and Hong Kong cafe (茶餐廳) favourites smoothly, including customising ice and sweetness!",
        teacher: "Explain that 飲茶 (jam2 caa4) literally means 'to drink tea', i.e. going for dim sum.",
        items: []
      },
      {
        kind: "vocab",
        title: "At the Dim Sum Restaurant",
        zh: "去茶樓飲茶",
        tip: "Tap two fingers on the table (叩茶) when someone pours tea for you—a classic Cantonese thank-you gesture!",
        teacher: "Have students practise asking for the bill: 唔該，埋單！(m4 goi1, maai4 daan1!)",
        items: [
          ["飲茶 / 點心", "jam2 caa4 / dim2 sam1", "to go for dim sum / dim sum"],
          ["茶位 / 開茶", "caa4 wai2 / hoi1 caa4", "tea charge / order a pot of tea"],
          ["一籠 / 一碟", "jat1 lung4 / jat1 dip6", "one steamer basket / one plate"],
          ["埋單 / 打包", "maai4 daan1 / daa2 baau1", "get the bill / pack leftovers to go"]
        ]
      },
      {
        kind: "vocab",
        title: "Dim Sum Classics",
        zh: "必點點心",
        tip: "蝦餃 (haa1 gaau2) and 燒賣 (siu1 maai2) are the iconic pair at every yum cha table.",
        teacher: "Ask students which of these four dim sum dishes they've tried before.",
        items: [
          ["蝦餃 / 燒賣", "haa1 gaau2 / siu1 maai2", "har gow (shrimp dumpling) / siu mai"],
          ["叉燒包", "caa1 siu1 baau1", "BBQ pork bun"],
          ["腸粉", "coeng2 fan2", "steamed rice noodle roll"],
          ["蛋撻", "daan6 taat1", "egg tart"]
        ]
      },
      {
        kind: "vocab",
        title: "Cha Chaan Teng Drinks",
        zh: "茶餐廳飲品",
        tip: "熱 (hot) vs 凍 (iced): iced drinks at a cha chaan teng usually cost a couple dollars extra!",
        teacher: "Explain 鴛鴦 (jin1 joeng1): Hong Kong milk tea mixed with coffee.",
        items: [
          ["茶餐廳", "caa4 caan1 teng1", "Hong Kong-style cafe"],
          ["奶茶 / 凍檸茶", "naai5 caa4 / dung3 ning4 caa4", "milk tea / iced lemon tea"],
          ["鴛鴦", "jin1 joeng1", "coffee-milk tea mix"],
          ["熱 / 凍", "jit6 / dung3", "hot / iced, cold"]
        ]
      },
      {
        kind: "vocab",
        title: "Customising Your Order",
        zh: "落單術語",
        tip: "少 (siu2) means 'less' and 走 (zau2) means 'skip/none'—super handy for drinks and toppings!",
        teacher: "Drill combinations: 凍奶茶少甜少冰 (iced milk tea, less sweet, less ice).",
        items: [
          ["少甜 / 走甜", "siu2 tim4 / zau2 tim4", "less sweet / no sugar"],
          ["少冰 / 走冰", "siu2 bing1 / zau2 bing1", "less ice / no ice"],
          ["落單", "lok6 daan1", "to place an order"],
          ["唔該借借", "m4 goi1 ze3 ze3", "excuse me (coming through)"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Read with brisk Hong Kong restaurant pacing!",
        teacher: "Have students read aloud and identify every food/drink item and customisation.",
        items: [
          ["星期日朝早，我同屋企人一齊去茶樓飲茶，叫咗一籠蝦餃同一籠燒賣。", "Sing1 kei4 jat6 ziu1 zou2, ngo5 tung4 uk1 kei2 jan4 jat1 cai4 heoi3 caa4 lau4 jam2 caa4, giu3 zo2 jat1 lung4 haa1 gaau2 tung4 jat1 lung4 siu1 maai2.", "On Sunday morning, my family and I went for dim sum and ordered a basket of har gow and a basket of siu mai."],
          ["唔該，我要一杯凍檸茶，少甜走冰，仲有一份菠蘿油。", "M4 goi1, ngo5 jiu3 jat1 bui1 dung3 ning4 caa4, siu2 tim4 zau2 bing1, zung6 jau5 jat1 fan6 bo1 lo4 jau4.", "Excuse me, I'd like an iced lemon tea, less sweet and no ice, plus a pineapple bun with butter."],
          ["啲腸粉熱辣辣好好食，食完唔該叫侍應埋單。", "Di1 coeng2 fan2 jit6 laat6 laat6 hou2 hou2 sik6, sik6 jyun4 m4 goi1 giu3 si6 jing3 maai4 daan1.", "The rice noodle rolls are piping hot and delicious—when we're done, let's ask the waiter for the bill."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Ordering at a Cha Chaan Teng",
        zh: "情景對話：茶餐廳落單",
        tip: "Keep your order crisp and polite with 唔該 and customisations like 少冰 or 走甜!",
        teacher: "Role-play waiter and diner in a busy Hong Kong cha chaan teng.",
        prompt: ["Your Turn", "唔該，我要一杯……少甜少冰。", "M4 goi1, ngo5 jiu3 jat1 bui1... siu2 tim4 siu2 bing1.", "Excuse me, I'd like a cup of... less sweet, less ice."],
        items: [
          ["兩位呢邊坐！請問想食啲乜嘢呀？", "Loeng5 wai2 ni1 bin1 co5! Cing2 man6 soeng2 sik6 di1 mat1 je5 aa3?", "Two people, sit over here! What would you like to eat?", "A"],
          ["唔該，我要一個叉燒飯，加一隻蛋撻。", "M4 goi1, ngo5 jiu3 jat1 go3 caa1 siu1 faan6, gaa1 jat1 zek3 daan6 taat1.", "Please, I'd like a BBQ pork rice, plus an egg tart.", "B"],
          ["飲乜嘢呀？熱定凍？", "Jam2 mat1 je5 aa3? Jit6 ding6 dung3?", "What would you like to drink? Hot or iced?", "A"],
          ["凍奶茶少甜走冰，唔該晒！", "Dung3 naai5 caa4 siu2 tim4 zau2 bing1, m4 goi1 saai3!", "Iced milk tea, less sweet, no ice—thanks a lot!", "B"]
        ]
      }
    ]
  },
  {
    id: "c2-02",
    level: "c2",
    no: "02",
    title: "Shopping, Money & MTR",
    zh: "購物、金錢與港鐵",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Getting Around & Shopping",
        zh: "交通與購物實用廣東話",
        tip: "Today's goal: ask prices, bargain politely, tap your Octopus card, and navigate the Hong Kong MTR.",
        teacher: "Remind students that 蚊 (man1) is the everyday Cantonese word for dollars.",
        items: []
      },
      {
        kind: "vocab",
        title: "Money & Prices",
        zh: "金錢與價錢",
        tip: "幾多錢 (gei2 do1 cin2) uses tone 2 on 錢 (cin2) in Hong Kong Cantonese!",
        teacher: "Quiz prices: 廿蚊 (20 dollars), 三十五蚊 (35 dollars), 一百蚊 (100 dollars).",
        items: [
          ["幾多錢", "gei2 do1 cin2", "how much money"],
          ["蚊 / 毫子", "man1 / hou4 zi2", "dollar / ten cents"],
          ["平 / 貴", "peng4 / gwai3", "cheap / expensive"],
          ["八達通 / 現金", "baat3 daat6 tung1 / jin6 gam1", "Octopus card / cash"]
        ]
      },
      {
        kind: "vocab",
        title: "Shopping Expressions",
        zh: "買嘢常用語",
        tip: "平啲得唔得 (peng4 di1 dak1 m4 dak1) = 'Could you make it a bit cheaper?'",
        teacher: "Have students practise asking to try something on: 可唔可以試下？",
        items: [
          ["試下", "si3 haa5", "to try on; try out"],
          ["平啲", "peng4 di1", "a bit cheaper"],
          ["找錢 / 收據", "zaau2 cin2 / sau1 geoi3", "give change / receipt"],
          ["碌卡 / 掃碼", "luk1 kaat1 / sou3 maa5", "pay by card / scan QR code"]
        ]
      },
      {
        kind: "vocab",
        title: "Hong Kong Transport",
        zh: "香港交通工具",
        tip: "Use 搭 (daap3) for riding any public transport: 搭港鐵, 搭巴士, 搭的士!",
        teacher: "Ask students how they commute: 你平時搭乜嘢車返學？",
        items: [
          ["港鐵 / 地鐵", "gong2 tit3 / dei6 tit3", "MTR / subway"],
          ["巴士 / 小巴", "baa1 si2 / siu2 baa1", "bus / minibus"],
          ["的士 / 電車", "dik1 si2 / din6 ce1", "taxi / tram"],
          ["搭車 / 轉車", "daap3 ce1 / zyun3 ce1", "take transit / transfer lines"]
        ]
      },
      {
        kind: "vocab",
        title: "Directions & Stations",
        zh: "問路與車站",
        tip: "In Hong Kong, 'exit' is 出口 (ceot1 hau2) and 'station' is 站 (zaam6)!",
        teacher: "Drill left/right/straight: 轉左 (turn left), 轉右 (turn right), 直行 (go straight).",
        items: [
          ["站 / 出口", "zaam6 / ceot1 hau2", "station, stop / exit"],
          ["左邊 / 右邊", "zo2 bin1 / jau6 bin1", "left side / right side"],
          ["直行 / 轉彎", "zik6 haang4 / zyun3 waan1", "go straight / turn"],
          ["行過去", "haang4 gwo3 heoi3", "walk over there"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Pay attention to tone contrasts: 平 (peng4) vs 貴 (gwai3), 買 (maai5) vs 賣 (maai6)!",
        teacher: "Have students read each sentence twice, speeding up naturally on the second pass.",
        items: [
          ["呢件衫好靚呀，請問幾多錢？可唔可以平啲呀？", "Ni1 gin6 saam1 hou2 leng3 aa3, cing2 man6 gei2 do1 cin2? Ho2 m4 ho2 ji5 peng4 di1 aa3?", "This shirt is really nice—how much is it? Could you make it a bit cheaper?"],
          ["我用八達通畀錢，唔該要張收據。", "Ngo5 jung6 baat3 daat6 tung1 bei2 cin2, m4 goi1 jiu3 zoeng1 sau1 geoi3.", "I'll pay by Octopus card; could I have a receipt, please?"],
          ["由呢度去旺角，搭港鐵兩個站就到，唔使轉車。", "Jau4 ni1 dou6 heoi3 Wong6 gok3, daap3 gong2 tit3 loeng5 go3 zaam6 zau6 dou3, m4 sai2 zyun3 ce1.", "From here to Mong Kok, it's just two stops on the MTR—no need to transfer."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Asking the Way to the MTR",
        zh: "情景對話：問路去港鐵站",
        tip: "Start with 唔該借問聲 (Excuse me, may I ask) and thank them with 唔該晒!",
        teacher: "Have pairs act out asking for directions to Central or Tsim Sha Tsui station.",
        prompt: ["Your Turn", "唔該借問聲，港鐵站喺邊度呀？", "M4 goi1 ze3 man6 seng1, gong2 tit3 zaam6 hai2 bin1 dou6 aa3?", "Excuse me, may I ask where the MTR station is?"],
        items: [
          ["唔該借問聲，請問尖沙咀港鐵站點行呀？", "M4 goi1 ze3 man6 seng1, cing2 man6 Zim1 saa1 zeoi2 gong2 tit3 zaam6 dim2 haang4 aa3?", "Excuse me, may I ask how to walk to Tsim Sha Tsui MTR station?", "A"],
          ["好近咋！你一直行過去，過咗馬路轉左就見到A出口。", "Hou2 gan6 zaa3! Nei5 jat1 zik6 haang4 gwo3 heoi3, gwo3 zo2 maa5 lou6 zyun3 zo2 zau6 gin3 dou2 A ceot1 hau2.", "It's super close! Walk straight ahead, cross the road, turn left and you'll see Exit A.", "B"],
          ["明白，大概要行幾耐呀？", "Ming4 baak6, daai6 koi3 jiu3 haang4 gei2 noi6 aa3?", "Got it, roughly how long does it take to walk?", "A"],
          ["三分鐘左右啫，可以用八達通直接入閘！", "Saam1 fan1 zung1 zo2 jau2 ze1, ho2 ji5 jung6 baat3 daat6 tung1 zik6 zip3 jap6 zaap6!", "Just about three minutes—you can tap your Octopus card straight through the gate!", "B"]
        ]
      }
    ]
  },
  {
    id: "c3-01",
    level: "c3",
    no: "01",
    title: "Work, Office & Health",
    zh: "工作、辦公室與健康",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Office Life & Feeling Well",
        zh: "職場日常與身體狀況",
        tip: "Today's goal: talk about meetings, deadlines, working overtime, and how to describe feeling sick in Cantonese.",
        teacher: "Point out OT (ou1 ti1) is commonly mixed into Hong Kong office speech alongside 加班 (gaa1 baan1).",
        items: []
      },
      {
        kind: "vocab",
        title: "At the Office",
        zh: "辦公室日常",
        tip: "開會 (hoi1 wui2) = have a meeting; 放假 (fong3 gaa3) = take leave / go on holiday.",
        teacher: "Have students share their job or study routine using 公司 and 同事.",
        items: [
          ["公司 / 同事 / 老細", "gung1 si1 / tung4 si6 / lou5 sai3", "company / colleague / boss"],
          ["開會 / 報告", "hoi1 wui2 / bou3 gou3", "have a meeting / report"],
          ["加班 / 放工", "gaa1 baan1 / fong3 gung1", "work overtime / finish work"],
          ["請假 / 放假", "ceng2 gaa3 / fong3 gaa3", "take leave / have a day off"]
        ]
      },
      {
        kind: "vocab",
        title: "Schedules & Deadlines",
        zh: "工作安排",
        tip: "忙到飛起 (mong4 dou3 fei1 hei2) is a lively expression for being crazy busy!",
        teacher: "Practice: 我今日好忙，要趕個報告。",
        items: [
          ["忙 / 趕時間", "mong4 / gon2 si4 gaan3", "busy / in a rush"],
          ["電郵 / 文件", "din6 jau4 / man4 gin2", "email / document"],
          ["準時 / 遲到", "zeon2 si4 / ci4 dou3", "on time / late"],
          ["辛苦", "san1 fu2", "hardworking; tough"]
        ]
      },
      {
        kind: "vocab",
        title: "Feeling Unwell",
        zh: "身體唔舒服",
        tip: "唔舒服 (m4 syu1 fuk6) is the most natural way to say 'not feeling well'.",
        teacher: "Model asking gently: 你邊度唔舒服呀？ (Where does it hurt / feel unwell?)",
        items: [
          ["唔舒服 / 病咗", "m4 syu1 fuk6 / beng6 zo2", "unwell / got sick"],
          ["發燒 / 咳", "faat3 siu1 / kat1", "have a fever / cough"],
          ["頭痛 / 肚痛", "tau4 tung3 / tou5 tung3", "headache / stomachache"],
          ["感冒", "gam2 mou6", "catch a cold"]
        ]
      },
      {
        kind: "vocab",
        title: "Seeing a Doctor",
        zh: "睇醫生",
        tip: "In Cantonese, you 'watch/see' a doctor (睇醫生) and 'eat' medicine (食藥)!",
        teacher: "Remind students: 早啲休息 (rest early) and 飲多啲水 (drink more water).",
        items: [
          ["睇醫生", "tai2 ji1 sang1", "to see a doctor"],
          ["食藥", "sik6 joek6", "to take medicine"],
          ["休息", "jau1 sik1", "to rest"],
          ["醫院 / 診所", "ji1 jyun2 / can2 so2", "hospital / clinic"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Notice the difference between 睇醫生 (see a doctor) and 食藥 (take medicine)!",
        teacher: "Have students read each sentence and point out the cause-and-effect link.",
        items: [
          ["我今朝起身覺得有啲頭痛同發燒，所以要請一日病假。", "Ngo5 gam1 ziu1 hei2 san1 gok3 dak1 jau5 di1 tau4 tung3 tung4 faat3 siu1, so2 ji5 jiu3 ceng2 jat1 jat6 beng6 gaa3.", "I woke up this morning with a bit of a headache and fever, so I need to take a day of sick leave."],
          ["最近公司好多嘢做，個個同事都要加班趕報告。", "Zeoi3 gan6 gung1 si1 hou2 do1 je5 zou6, go3 go3 tung4 si6 dou1 jiu3 gaa1 baan1 gon2 bou3 gou3.", "Lately there's a lot to do at the office; every colleague has to work overtime to rush the report."],
          ["醫生叫我準時食藥，飲多啲暖水，早啲返屋企休息。", "Ji1 sang1 giu3 ngo5 zeon2 si4 sik6 joek6, jam2 do1 di1 nyun5 seoi2, zou2 di1 faan1 uk1 kei2 jau1 sik1.", "The doctor told me to take my medicine on time, drink more warm water, and go home early to rest."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Calling in Sick",
        zh: "情景對話：同同事請假",
        tip: "Use 唔好意思 (sorry for the trouble) and 辛苦晒 (thanks for your hard work)!",
        teacher: "Have pairs role-play messaging or calling a colleague before work.",
        prompt: ["Your Turn", "唔好意思，我今日唔舒服……", "M4 hou2 ji3 si3, ngo5 gam1 jat6 m4 syu1 fuk6...", "Sorry, I'm not feeling well today..."],
        items: [
          ["喂，阿明，我今日感冒發燒，頭好痛，要請病假。", "Wai3, Aa3 Ming4, ngo5 gam1 jat6 gam2 mou6 faat3 siu1, tau4 hou2 tung3, jiu3 ceng2 beng6 gaa3.", "Hey Ming, I caught a cold with a fever today and have a bad headache—I need to take sick leave.", "A"],
          ["哎呀，咁大件事！你有冇去睇醫生呀？", "Aai1 jaa3, gam3 daai6 gin6 si6! Nei5 jau5 mou5 heoi3 tai2 ji1 sang1 aa3?", "Oh no, that's serious! Have you gone to see a doctor?", "B"],
          ["約咗十點去診所，睇完就返屋企食藥休息。", "Joek3 zo2 sap6 dim2 heoi3 can2 so2, tai2 jyun4 zau6 faan1 uk1 kei2 sik6 joek6 jau1 sik1.", "I booked the clinic for 10 o'clock; after that I'll head home to take medicine and rest.", "A"],
          ["公事唔使擔心，我幫你同老細講聲，你好好休息啦！", "Gung1 si6 m4 sai2 daam1 sam1, ngo5 bong1 nei5 tung4 lou5 sai3 gong2 seng1, nei5 hou2 hou2 jau1 sik1 laa1!", "Don't worry about work—I'll let the boss know for you. Get plenty of rest!", "B"]
        ]
      }
    ]
  },
  {
    id: "c3-02",
    level: "c3",
    no: "02",
    title: "Travel, Hobbies & Weather",
    zh: "旅遊、興趣與天氣",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Weekends, Trips & Forecasts",
        zh: "旅行、嗜好與天氣變化",
        tip: "Today's goal: talk about Hong Kong weather (especially typhoons and humidity), hobbies, and weekend trips.",
        teacher: "Highlight 打風 (daa2 fung1) and 落雨 (lok6 jyu5) as signature Hong Kong weather words.",
        items: []
      },
      {
        kind: "vocab",
        title: "Hong Kong Weather",
        zh: "香港天氣",
        tip: "Hong Kong spring is famously 潮濕 (ciu4 sap1, humid); summer brings 打風 (typhoons)!",
        teacher: "Ask: 你最鍾意邊個季節？ (Which season do you like best?)",
        items: [
          ["天氣 / 好天", "tin1 hei3 / hou2 tin1", "weather / nice sunny weather"],
          ["落雨 / 打風", "lok6 jyu5 / daa2 fung1", "to rain / typhoon hits"],
          ["凍 / 熱 / 涼爽", "dung3 / jit6 / loeng4 song2", "cold / hot / cool and pleasant"],
          ["潮濕 / 曬", "ciu4 sap1 / saai3", "humid / sunny, bright"]
        ]
      },
      {
        kind: "vocab",
        title: "Hobbies & Free Time",
        zh: "興趣同娛樂",
        tip: "行山 (haang4 saan1, hiking) is one of Hong Kong's favourite weekend activities!",
        teacher: "Have students build sentences with 放假我鍾意……",
        items: [
          ["行山 / 游水", "haang4 saan1 / jau4 seoi2", "to go hiking / to swim"],
          ["影相 / 睇戲", "jing2 soeng2 / tai2 hei3", "to take photos / to watch a movie"],
          ["做運動 / 跑步", "zou6 wan6 dung6 / paau2 bou6", "to exercise / to go jogging"],
          ["聽音樂 / 彈琴", "teng1 jam1 ngok6 / taan4 kam4", "listen to music / play piano"]
        ]
      },
      {
        kind: "vocab",
        title: "Planning a Trip",
        zh: "計劃去旅行",
        tip: "去旅行 (heoi3 leoi5 hang4) = go on a trip; 訂酒店 (deng6 zau2 dim3) = book a hotel (note colloquial deng6!).",
        teacher: "Contrast 護照 (passport) and 機票 (flight ticket).",
        items: [
          ["去旅行", "heoi3 leoi5 hang4", "to go travelling"],
          ["機票 / 護照", "gei1 piu3 / wu6 ziu3", "plane ticket / passport"],
          ["訂酒店", "deng6 zau2 dim3", "to book a hotel"],
          ["行李 / 景點", "hang4 lei5 / ging2 dim2", "luggage / scenic spot"]
        ]
      },
      {
        kind: "vocab",
        title: "Nature & Outings",
        zh: "郊外與風景",
        tip: "去離島 (heoi3 lei4 dou2) means taking a ferry to Hong Kong's outlying islands like Cheung Chau or Lamma!",
        teacher: "Discuss Lantau, Sai Kung, or Victoria Peak using 山, 海, and 風景.",
        items: [
          ["沙灘 / 海邊", "saa1 taan1 / hoi2 bin1", "beach / seaside"],
          ["離島 / 渡輪", "lei4 dou2 / dou6 leon4", "outlying islands / ferry"],
          ["風景 / 靚", "fung1 ging2 / leng3", "scenery / pretty, scenic"],
          ["帶遮", "daai3 ze1", "bring an umbrella"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Notice how 趁好天 (while the weather is nice) sets up weekend plans!",
        teacher: "Have students read aloud and note the weather words and activity verbs.",
        items: [
          ["今日好天又涼爽，最啱約朋友去西貢行山影相。", "Gam1 jat6 hou2 tin1 jau6 loeng4 song2, zeoi3 ngaam1 joek3 pang4 jau5 heoi3 Sai1 gung3 haang4 saan1 jing2 soeng2.", "Today is sunny and cool—perfect for meeting friends to hike and take photos in Sai Kung."],
          ["天文台話聽日可能會落大雨，出街記得帶遮呀！", "Tin1 man4 toi4 waa6 ting1 jat6 ho2 nang4 wui5 lok6 daai6 jyu5, ceot1 gaai1 gei3 dak1 daai3 ze1 aa3!", "The Observatory says it might rain heavily tomorrow—remember to bring an umbrella when going out!"],
          ["我下個月放假想去日本旅行，已經買好機票同訂好酒店喇。", "Ngo5 haa6 go3 jyut6 fong3 gaa3 soeng2 heoi3 Jat6 bun2 leoi5 hang4, ji5 ging1 maai5 hou2 gei1 piu3 tung4 deng6 hou2 zau2 dim3 laa3.", "Next month when I'm on holiday I want to travel to Japan; I've already bought the flights and booked the hotel."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Weekend Hiking Plans",
        zh: "情景對話：週末去邊度玩",
        tip: "React to the weather forecast and suggest a backup indoor plan!",
        teacher: "Have pairs plan a Saturday outing and adjust if it rains.",
        prompt: ["Your Turn", "如果好天，我哋去……", "Jyu4 gwo2 hou2 tin1, ngo5 dei6 heoi3...", "If the weather is nice, let's go to..."],
        items: [
          ["今個禮拜六你有乜嘢計劃呀？", "Gam1 go3 lai5 baai3 luk6 nei5 jau5 mat1 je5 gai3 waak6 aa3?", "What plans do you have this Saturday?", "A"],
          ["如果唔落雨，我想去大嶼山行山，睇下海邊風景。", "Jyu4 gwo2 m4 lok6 jyu5, ngo5 soeng2 heoi3 Daai6 jyu4 saan1 haang4 saan1, tai2 haa5 hoi2 bin1 fung1 ging2.", "If it doesn't rain, I want to hike on Lantau Island and check out the coastal scenery.", "B"],
          ["聽講禮拜六有少少潮濕，仲可能會落雨喎。", "Teng1 gong2 lai5 baai3 luk6 jau5 siu2 siu2 ciu4 sap1, zung6 ho2 nang4 wui5 lok6 jyu5 wo3.", "I heard Saturday will be a bit humid and might even rain.", "A"],
          ["唔緊要，如果落雨就改去睇戲同飲咖啡啦！", "M4 gan2 jiu3, jyu4 gwo2 lok6 jyu5 zau6 goi2 heoi3 tai2 hei3 tung4 jam2 gaa3 fe1 laa1!", "No worries—if it rains, we'll switch to watching a movie and grabbing coffee!", "B"]
        ]
      }
    ]
  },
  {
    id: "c4-01",
    level: "c4",
    no: "01",
    title: "Housing & Hong Kong City Life",
    zh: "住屋與香港都市生活",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Living in the City",
        zh: "香港居住同生活節奏",
        tip: "Today's goal: discuss renting a flat, neighbourhoods, commute convenience, and the fast pace of Hong Kong life.",
        teacher: "Explain that 屋企 (uk1 kei2) means home, while 單位 (daan1 wai2) or 層樓 (cang4 lau4) refers to an apartment.",
        items: []
      },
      {
        kind: "vocab",
        title: "Housing & Renting",
        zh: "租樓與住屋",
        tip: "租 (zou1) = rent; 業主 (jip6 zyu2) = landlord; 租客 (zou1 haak3) = tenant.",
        teacher: "Discuss what matters most when renting: 租金 (rent) vs 地點 (location).",
        items: [
          ["單位 / 唐樓", "daan1 wai2 / tong4 lau2", "apartment unit / walk-up tenement building"],
          ["屋苑 / 大廈", "uk1 jyun2 / daai6 haa6", "housing estate / high-rise building"],
          ["租樓 / 租金", "zou1 lau2 / zou1 gam1", "rent an apartment / rent price"],
          ["業主 / 租客", "jip6 zyu2 / zou1 haak3", "landlord / tenant"]
        ]
      },
      {
        kind: "vocab",
        title: "Inside the Home",
        zh: "家居環境",
        tip: "客廳 (haak3 teng1) is living room; 廚房 (cyu4 fong2) is kitchen; 露台 (lou6 toi4) is balcony.",
        teacher: "Have students describe their flat: 我間屋有……",
        items: [
          ["客廳 / 睡房", "haak3 teng1 / seoi6 fong2", "living room / bedroom"],
          ["廚房 / 廁所", "cyu4 fong2 / ci3 so2", "kitchen / bathroom"],
          ["傢俬 / 冷氣機", "gaa1 si1 / laang5 hei3 gei1", "furniture / air conditioner"],
          ["實用面積", "sat6 jung6 min6 zik1", "saleable floor area"]
        ]
      },
      {
        kind: "vocab",
        title: "Neighbourhood Convenience",
        zh: "社區配套",
        tip: "街市 (gaai1 si5) is a traditional Hong Kong wet market, distinct from 超市 (supermarket)!",
        teacher: "Ask students what is near their home: 樓下有乜嘢舖頭？",
        items: [
          ["便利店 / 超市", "bin6 lei6 dim3 / ciu1 si5", "convenience store / supermarket"],
          ["街市 / 商場", "gaai1 si5 / soeng1 coeng4", "wet market / shopping mall"],
          ["交通方便", "gaau1 tung1 fong1 bin6", "convenient transport"],
          ["治安 / 寧靜", "zi6 on1 / ning4 zing6", "public safety / quiet, peaceful"]
        ]
      },
      {
        kind: "vocab",
        title: "Urban Pace & Pressures",
        zh: "都市生活節奏",
        tip: "迫 (bik1) means crowded/packed; 塞車 (sak1 ce1) means traffic jam!",
        teacher: "Contrast 節奏快 (fast pace) with 壓力大 (high stress).",
        items: [
          ["生活節奏", "sang1 wut6 zit3 zau3", "pace of life"],
          ["擠迫 / 塞車", "zai1 bik1 / sak1 ce1", "crowded / traffic jam"],
          ["樓價 / 物價", "lau4 gaa3 / mat6 gaa3", "property prices / cost of living"],
          ["適應", "sik1 jing3", "to adapt to"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Read smoothly and compare the pros and cons in each sentence.",
        teacher: "Ask students to summarise the trade-offs mentioned in sentences 1 and 2.",
        items: [
          ["呢個單位雖然實用面積唔算大，但係近港鐵站，樓下又有街市同超市，非常方便。", "Ni1 go3 daan1 wai2 seoi1 jin4 sat6 jung6 min6 zik1 m4 syun3 daai6, daan6 hai6 gan6 gong2 tit3 zaam6, lau4 haa6 jau6 jau5 gaai1 si5 tung4 ciu1 si5, fei1 soeng4 fong1 bin6.", "Although this flat's usable area isn't huge, it's close to the MTR station and has a wet market and supermarket downstairs—super convenient."],
          ["香港生活節奏好快，返工放工時間地鐵特別迫，不過治安好好，夜晚出街都好安心。", "Hoeng1 gong2 sang1 wut6 zit3 zau3 hou2 faai3, faan1 gung1 fong3 gung1 si4 gaan3 dei6 tit3 dak6 bit6 bik1, bat1 gwo3 zi6 on1 hou2 hou2, je6 maan5 ceot1 gaai1 dou1 hou2 on1 sam1.", "Life in Hong Kong moves fast and the MTR is especially crowded during rush hour, yet safety is great and going out at night feels reassuring."],
          ["搬新屋之後，我買咗新傢俬，日日返屋企吹住冷氣睇書好寫意。", "Bun1 san1 uk1 zi1 hau6, ngo5 maai5 zo2 san1 gaa1 si1, jat6 jat6 faan1 uk1 kei2 ceoi1 zyu6 laang5 hei3 tai2 syu1 hou2 se2 ji3.", "After moving into the new place, I bought new furniture—coming home each day to read with the AC on is so relaxing."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Apartment Hunting",
        zh: "情景對話：睇樓傾租屋",
        tip: "Discuss transport, rent, and neighbourhood facilities using 雖然……但係……",
        teacher: "Pairs act as flatmates comparing two neighbourhoods.",
        prompt: ["Your Turn", "你覺得呢個區住得舒唔舒服？", "Nei5 gok3 dak1 ni1 go3 keoi1 zyu6 dak1 syu1 m4 syu1 fuk6?", "Do you think living in this district is comfortable?"],
        items: [
          ["你頭先去睇嗰個單位點呀？滿唔滿意呀？", "Nei5 tau4 sin1 heoi3 tai2 go2 go3 daan1 wai2 dim2 aa3? Mun5 m4 mun5 ji3 aa3?", "How was that flat you viewed earlier? Are you happy with it?", "A"],
          ["環境唔錯呀，光線充足又夠寧靜，行五分鐘就到港鐵站。", "Waan4 ging2 m4 co3 aa3, gwong1 sin3 cung1 zuk1 jau6 gau3 ning4 zing6, haang4 ng5 fan1 zung1 zau6 dou3 gong2 tit3 zaam6.", "The environment's pretty good—bright and quiet enough, and just a five-minute walk to the MTR.", "B"],
          ["租金貴唔貴呀？包唔包傢俬同冷氣？", "Zou1 gam1 gwai3 m4 gwai3 aa3? Baau1 m4 baau1 gaa1 si1 tung4 laang5 hei3?", "Is the rent expensive? Does it include furniture and air conditioning?", "A"],
          ["比我預算貴少少，不過交通方便又近街市，慳返唔少車費同時間！", "Bei2 ngo5 jyu6 syun3 gwai3 siu2 siu2, bat1 gwo3 gaau1 tung1 fong1 bin6 jau6 gan6 gaai1 si5, haan1 faan1 m4 siu2 ce1 fai3 tung4 si4 gaan3!", "A little above my budget, but with convenient transport and a wet market nearby, I'll save plenty on fares and time!", "B"]
        ]
      }
    ]
  },
  {
    id: "c4-02",
    level: "c4",
    no: "02",
    title: "Opinions, Media & Society",
    zh: "觀點、媒體與社會",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Sharing Opinions Clearly",
        zh: "表達意見與討論時事",
        tip: "Today's goal: state your viewpoint politely, weigh pros and cons, and discuss social media, AI, and environmental issues in Cantonese.",
        teacher: "Encourage connectors like 我認為 (I think), 一方面……另一方面…… (on one hand... on the other hand).",
        items: []
      },
      {
        kind: "vocab",
        title: "Stating & Debating Views",
        zh: "表達觀點",
        tip: "支持 (zi1 ci4) = support; 反對 (faan2 deoi3) = oppose; 同意 (tung4 ji3) = agree.",
        teacher: "Have students respond to a prompt using 我認為 or 睇法.",
        items: [
          ["認為 / 睇法", "jing6 wai4 / tai2 faat3", "to think, consider / viewpoint"],
          ["同意 / 反對", "tung4 ji3 / faan2 deoi3", "agree / oppose"],
          ["支持 / 批評", "zi1 ci4 / pai1 ping4", "support / criticize"],
          ["好處 / 壞處", "hou2 cyu3 / waai6 cyu3", "advantage / disadvantage"]
        ]
      },
      {
        kind: "vocab",
        title: "Media & Online Culture",
        zh: "媒體與網絡",
        tip: "社交媒體 (se5 gaau1 mui4 tai2) = social media; 熱話 (jit6 waa6) = trending topic.",
        teacher: "Discuss how people get daily news: 睇新聞 vs 碌手機.",
        items: [
          ["新聞 / 報道", "san1 man4 / bou3 dou6", "news / news report"],
          ["社交媒體", "se5 gaau1 mui4 tai2", "social media"],
          ["假消息 / 事實", "gaa2 siu1 sik1 / si6 sat6", "fake news / fact"],
          ["私隱 / 網民", "si1 jan2 / mong5 man4", "privacy / netizens"]
        ]
      },
      {
        kind: "vocab",
        title: "Technology & Environment",
        zh: "科技與環保",
        tip: "Notice 膠袋徵費 (plastic bag levy) and 走塑 (going plastic-free) are big everyday topics in Hong Kong!",
        teacher: "Ask: 你平時點樣做環保？",
        items: [
          ["人工智能", "jan4 gung1 zi3 nang4", "artificial intelligence (AI)"],
          ["環保 / 回收", "waan4 bou2 / wui4 sau1", "environmental protection / recycle"],
          ["減少浪費", "gaam2 siu2 long6 fai3", "reduce waste"],
          ["影響 / 改變", "jing2 hoeng2 / goi2 bin3", "impact, influence / change"]
        ]
      },
      {
        kind: "vocab",
        title: "Balancing Arguments",
        zh: "正反論證",
        tip: "Pair 值得 (worthwhile) and 值得深思 (worth reflecting deeply on) to elevate discussions.",
        teacher: "Model: 一方面慳時間，另一方面要留意私隱問題。",
        items: [
          ["一方面 / 另一方面", "jat1 fong1 min6 / ling6 jat1 fong1 min6", "on one hand / on the other hand"],
          ["視乎情況", "si6 fu4 cing4 fong3", "depends on the situation"],
          ["長遠嚟講", "coeng4 jyun5 lai4 gong2", "in the long run"],
          ["值得關注", "zik6 dak1 gwaan1 zyu3", "worth paying attention to"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Read with measured, articulate pacing as if speaking on a podcast or panel!",
        teacher: "Have students identify the thesis and supporting reason in each sentence.",
        items: [
          ["我認為社交媒體一方面令資訊傳播得好快，但另一方面亦容易出現假消息。", "Ngo5 jing6 wai4 se5 gaau1 mui4 tai2 jat1 fong1 min6 ling6 zi1 seon3 cyun4 bo3 dak1 hou2 faai3, daan6 ling6 jat1 fong1 min6 jik6 jung4 ji6 ceot1 jin6 gaa2 siu1 sik1.", "I think social media makes information spread fast on one hand, yet on the other hand fake news easily appears."],
          ["人工智能幫到我哋提升工作效率，不過個人私隱問題好值得大家關注。", "Jan4 gung1 zi3 nang4 bong1 dou2 ngo5 dei6 tai4 sing1 gung1 zok3 haau6 leot6, bat1 gwo3 go3 jan4 si1 jan2 man6 tai4 hou2 zik6 dak1 daai6 gaa1 gwaan1 zyu3.", "AI helps us boost work efficiency, though personal privacy issues deserve everyone's attention."],
          ["長遠嚟講，減少用膠同回收唔單止保護環境，仲可以減少資源浪費。", "Coeng4 jyun5 lai4 gong2, gaam2 siu2 jung6 gaau1 tung4 wui4 sau1 m4 daan1 zi2 bou2 wu6 waan4 ging2, zung6 ho2 ji5 gaam2 siu2 zi1 jyun4 long6 fai3.", "In the long run, reducing plastic use and recycling not only protect the environment but also cut down on wasted resources."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Debating AI at Work",
        zh: "情景對話：傾下人工智能",
        tip: "Use 一方面……另一方面…… and politely agree or push back!",
        teacher: "Have pairs debate whether AI helps or hurts creative work.",
        prompt: ["Your Turn", "對於呢件事，我嘅睇法係……", "Deoi3 jyu1 ni1 gin6 si6, ngo5 ge3 tai2 faat3 hai6...", "Regarding this issue, my view is..."],
        items: [
          ["最近好多公司都用人工智能寫報告，你點睇呀？", "Zeoi3 gan6 hou2 do1 gung1 si1 dou1 jung6 jan4 gung1 zi3 nang4 se2 bou3 gou3, nei5 dim2 tai2 aa3?", "Lately lots of companies use AI to write reports—what do you think?", "A"],
          ["我同意佢幫到手整理資料，但係啲內容有時唔夠準確，一定要人手核對。", "Ngo5 tung4 ji3 keoi5 bong1 dou2 sau2 zing2 lei5 zi1 liu2, daan6 hai6 di1 noi6 jung4 jau5 si4 m4 gau3 zeon2 kok3, jat1 ding6 jiu3 jan4 sau2 hat6 deoi3.", "I agree it helps organize info, but the content isn't always accurate—a human definitely has to fact-check it.", "B"],
          ["冇錯，而且我哋仲要小心唔好將公司機密資料放上網。", "Mou5 co3, ji4 ce2 ngo5 dei6 zung6 jiu3 siu2 sam1 m4 hou2 zoeng1 gung1 si1 gei1 mat6 zi1 liu2 fong3 soeng5 mong5.", "Right, and we also have to be careful not to put confidential company data online.", "A"],
          ["係呀，長遠嚟講，科技應該係輔助人類，而唔係完全取代我哋。", "Hai6 aa3, coeng4 jyun5 lai4 gong2, fo1 gei6 jing1 goi1 hai6 fu6 zo6 jan4 leoi6, ji4 m4 hai6 jyun4 cyun4 ceoi2 doi6 ngo5 dei6.", "Yeah, in the long run technology should assist humans rather than completely replace us.", "B"]
        ]
      }
    ]
  },
  {
    id: "c5-01",
    level: "c5",
    no: "01",
    title: "Everyday Hong Kong Spoken Expressions",
    zh: "地道香港口語表達",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Sound Like a Local",
        zh: "超越課本的地道廣東話",
        tip: "Today's goal: master colourful everyday Hong Kong spoken words like 搞掂, 醒目, 爭啲, and 冇所謂.",
        teacher: "Encourage expressive delivery—these words carry strong attitude and rhythm in real conversation!",
        items: []
      },
      {
        kind: "vocab",
        title: "Getting Things Done",
        zh: "辦事與行動",
        tip: "搞掂 (gaau2 dim6) = 'sorted / done!' One of the most useful words in Hong Kong Cantonese.",
        teacher: "Contrast 順便 (conveniently while at it) with 專登 (deliberately / specially).",
        items: [
          ["搞掂", "gaau2 dim6", "sorted out; done; handled"],
          ["順便", "seon6 bin2", "while at it; on the way"],
          ["專登", "zyun1 dang1", "on purpose; specially"],
          ["求其 / 隨便", "kau4 kei4 / ceoi4 bin2", "casually; whatever / as you like"]
        ]
      },
      {
        kind: "vocab",
        title: "Near Misses & Outcomes",
        zh: "差啲同結局",
        tip: "爭啲 (zaang1 di1) means 'almost / barely missed'—often followed by 跌親 (fell) or 遲到 (was late)!",
        teacher: "Have students share a close call using 爭啲……",
        items: [
          ["爭啲", "zaang1 di1", "almost; nearly"],
          ["難怪", "naan4 gwaai3", "no wonder"],
          ["橫掂", "waang4 dim6", "anyway; might as well"],
          ["總算", "zung2 syun3", "finally; all in all"]
        ]
      },
      {
        kind: "vocab",
        title: "Sharp, Worth It & Value",
        zh: "醒目與抵唔抵",
        tip: "抵 (dai2) means 'worth it / great value'! 好抵 = such a bargain; 唔抵 = not worth it.",
        teacher: "Contrast 醒目 (sharp/street-smart) with 懵盛盛 (clueless).",
        items: [
          ["醒目", "sing2 muk6", "smart; sharp; quick-witted"],
          ["好抵 / 唔抵", "hou2 dai2 / m4 dai2", "great value / not worth it"],
          ["著數 / 蝕底", "zoek3 sou3 / sit6 dai2", "perk, bargain / suffer a loss"],
          ["抵讚", "dai2 zaan3", "praiseworthy; deserves praise"]
        ]
      },
      {
        kind: "vocab",
        title: "Reactions & Attitude",
        zh: "自然反應",
        tip: "冇所謂 (mou5 so2 wai6) = 'doesn't matter to me / I don't mind either way'.",
        teacher: "Model natural reactions: 唔係掛？！ (No way?!) and 有冇搞錯！ (Come on / seriously?!).",
        items: [
          ["冇所謂", "mou5 so2 wai6", "doesn't matter; either is fine"],
          ["唔係掛", "m4 hai6 gwaa3", "really?!; no way?!"],
          ["有冇搞錯", "jau5 mou5 gaau2 co3", "what's going on?!; seriously?!"],
          ["算啦", "syun3 laa1", "forget it; let it go"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Deliver these sentences with lively Hong Kong conversational rhythm!",
        teacher: "Have students act out the emotion behind 爭啲, 難怪, and 搞掂.",
        items: [
          ["頭先出門唔記得帶鎖匙，爭啲返唔到屋企，好彩室友啱啱返嚟！", "Tau4 sin1 ceot1 mun4 m4 gei3 dak1 daai3 so2 si4, zaang1 di1 faan1 m4 dou2 uk1 kei2, hou2 coi2 sat1 jau5 ngaam1 ngaam1 faan1 lai4!", "Earlier I forgot my keys when leaving and almost couldn't get home—luckily my flatmate just got back!"],
          ["聽講佢專登坐頭班車過去買限量版波鞋，點知去到已經賣晒，真係唔抵！", "Teng1 gong2 keoi5 zyun1 dang1 co5 tau4 baan1 ce1 gwo3 heoi3 maai5 haan6 loeng6 baan2 bo1 haai4, dim2 zi1 heoi3 dou3 ji5 ging1 maai6 saai3, zan1 hai6 m4 dai2!", "Heard he specially took the first train to buy limited-edition sneakers, only to find them sold out—such a shame!"],
          ["橫掂今日順便經過銅鑼灣，不如一齊食埋晏晝飯先返公司啦。", "Waang4 dim6 gam1 jat6 seon6 bin2 ging1 gwo3 Tung4 lo4 waan1, bat1 jyu4 jat1 cai4 sik6 maai4 aan3 zau3 faan6 sin1 faan1 gung1 si1 laa1.", "Since we're passing through Causeway Bay anyway today, why don't we grab lunch together before heading back to the office?"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Catching Up After a Busy Week",
        zh: "情景對話：朋友吹水",
        tip: "Work in at least three local expressions like 搞掂, 爭啲, 難怪, or 冇所謂!",
        teacher: "Have pairs improvise a quick chat outside an MTR exit.",
        prompt: ["Your Turn", "搞掂未呀？ / 橫掂順便……", "Gaau2 dim6 mei6 aa3? / Waang4 dim6 seon6 bin2...", "Got it sorted yet? / Anyway, while we're at it..."],
        items: [
          ["喂！你個大項目搞掂未呀？見你成個禮拜都咁忙。", "Wai3! Nei5 go3 daai6 hong6 muk6 gaau2 dim6 mei6 aa3? Gin3 nei5 seng4 go3 lai5 baai3 dou1 gam3 mong4.", "Hey! Is your big project sorted yet? Saw you looking busy all week.", "A"],
          ["總算搞掂喇！尋晚爭啲要通頂，好彩有個醒目同事幫手。", "Zung2 syun3 gaau2 dim6 laa3! Cam4 maan5 zaang1 di1 jiu3 tung1 deng2, hou2 coi2 jau5 go3 sing2 muk6 tung4 si6 bong1 sau2.", "Finally got it done! Last night I almost had to pull an all-nighter—luckily a sharp colleague helped out.", "B"],
          ["難怪你今日睇落咁攰！橫掂放工早，不如順便去飲杯嘢放鬆下？", "Naan4 gwaai3 nei5 gam1 jat6 tai2 lok6 gam3 gui6! Waang4 dim6 fong3 gung1 zou2, bat1 jyu4 seon6 bin2 heoi3 jam2 bui1 je5 fong3 sung1 haa5?", "No wonder you look so tired today! Since we're off early anyway, want to grab a drink and unwind?", "A"],
          ["好呀，去邊間我都冇所謂，最緊要有得坐低傾偈！", "Hou2 aa3, heoi3 bin1 gaan1 ngo5 dou1 mou5 so2 wai6, zeoi3 gan2 jiu3 jau5 dak1 co5 dai1 king1 gai2!", "Sure, I don't mind where we go—the main thing is having somewhere to sit down and chat!", "B"]
        ]
      }
    ]
  },
  {
    id: "c6-01",
    level: "c6",
    no: "01",
    title: "Formal Cantonese & Classic Proverbs",
    zh: "書面語與經典粵語諺語",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Register Shift & Cantonese Wisdom",
        zh: "書面語切換與俗語智慧",
        tip: "Today's goal: recognize how written Standard Chinese (書面語) maps to spoken Cantonese (口語), and master classic Hong Kong proverbs.",
        teacher: "Explain that Hong Kong signage, news broadcasts, and contracts use formal/written forms, while speech uses colloquial forms.",
        items: []
      },
      {
        kind: "vocab",
        title: "Written vs Spoken Pairs",
        zh: "書面語與口語對照",
        tip: "In Hong Kong news and formal speeches, people read 書面語 aloud in Cantonese pronunciation!",
        teacher: "Quiz students by giving the formal word and asking for the casual spoken equivalent.",
        items: [
          ["什麼 / 乜嘢", "sam6 mo1 / mat1 je5", "what (written / spoken)"],
          ["沒有 / 冇", "mut6 jau5 / mou5", "don't have (written / spoken)"],
          ["在哪裡 / 喺邊度", "zoi6 naa5 leoi5 / hai2 bin1 dou6", "where (written / spoken)"],
          ["現在 / 而家", "jin6 zoi6 / ji4 gaa1", "now (written / spoken)"]
        ]
      },
      {
        kind: "vocab",
        title: "Formal Discourse Connectors",
        zh: "正式場合用語",
        tip: "承蒙 (sing4 mung4) and 敬請 (ging3 cing2) often appear in invitations, announcements, and polite emails.",
        teacher: "Point out MTR announcement style: 請勿 (please do not) and 多謝合作 (thank you for your cooperation).",
        items: [
          ["敬請留意", "ging3 cing2 lau4 ji3", "kindly pay attention; please note"],
          ["請勿 / 切勿", "cing2 mat6 / cit3 mat6", "please do not (formal notice)"],
          ["多謝合作", "do1 ze6 hap6 zok3", "thank you for your cooperation"],
          ["由此可見", "jau4 ci2 ho2 gin3", "from this it can be seen that"]
        ]
      },
      {
        kind: "vocab",
        title: "Classic Cantonese Proverbs (1)",
        zh: "經典粵語諺語（一）",
        tip: "Cantonese proverbs (俗語) pack vivid imagery—listen for metaphors about bridges, rice, and horses!",
        teacher: "Have students guess the literal meaning before revealing the idiomatic sense.",
        items: [
          ["船到橋頭自然直", "syun4 dou3 kiu4 tau4 zi6 jin4 zik6", "things will work out in the end (boat reaches bridge)"],
          ["食鹽多過你食米", "sik6 jim4 do1 gwo3 nei5 sik6 mai5", "I have far more life experience than you"],
          ["一分耕耘，一分收穫", "jat1 fan1 gaang1 wan4, jat1 fan1 sau1 wok6", "no pain, no gain; reap what you sow"],
          ["有志者事竟成", "jau5 zi3 ze2 si6 ging2 sing4", "where there is a will, there is a way"]
        ]
      },
      {
        kind: "vocab",
        title: "Classic Cantonese Proverbs (2)",
        zh: "經典粵語諺語（二）",
        tip: "手停口停 (sau2 ting4 hau2 ting4) captures Hong Kong's hardworking spirit: 'when hands stop, mouth stops'.",
        teacher: "Ask students which proverb matches a situation in their own life.",
        items: [
          ["手停口停", "sau2 ting4 hau2 ting4", "live hand to mouth; stop working, stop eating"],
          ["各花入各眼", "gok3 faa1 jap6 gok3 ngaan5", "beauty is in the eye of the beholder"],
          ["馬死落地行", "maa5 sei2 lok6 dei6 haang4", "make do when plans fail (horse dies, walk)"],
          ["講得出，做得到", "gong2 dak1 ceot1, zou6 dak1 dou3", "walk the talk; keep one's word"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Notice how speakers smoothly blend formal news phrasing with vivid Cantonese proverbs!",
        teacher: "Have students spot the register shift between the formal announcement and spoken commentary.",
        items: [
          ["敬請各位乘客留意，車門即將關上，請勿靠近車門，多謝合作。", "Ging3 cing2 gok3 wai2 sing4 haak3 lau4 ji3, ce1 mun4 zik1 zoeng1 gwaan1 soeng5, cing2 mat6 kaau3 gan6 ce1 mun4, do1 ze6 hap6 zok3.", "Passengers please note, the train doors are closing soon; please stand clear of the doors. Thank you for your cooperation."],
          ["唔使咁擔心嘅，船到橋頭自然直，我哋一步一步做好佢就得。", "M4 sai2 gam3 daam1 sam1 ge3, syun4 dou3 kiu4 tau4 zi6 jin4 zik6, ngo5 dei6 jat1 bou6 jat1 bou6 zou6 hou2 keoi5 zau6 dak1.", "Don't worry so much—everything works out when the time comes; we just take it step by step."],
          ["呢個項目雖然辛苦，但係一分耕耘，一分收穫，大家嘅努力冇白費到。", "Ni1 go3 hong6 muk6 seoi1 jin4 san1 fu2, daan6 hai6 jat1 fan1 gaang1 wan4, jat1 fan1 sau1 wok6, daai6 gaa1 ge3 nou5 lik6 mou5 baak6 fai3 dou3.", "Although this project was tough, you reap what you sow—everyone's hard work wasn't wasted."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Offering Encouragement",
        zh: "情景對話：用諺語鼓勵朋友",
        tip: "Weave at least one classic proverb into natural spoken Cantonese!",
        teacher: "Pairs practise encouraging a friend facing a tough exam or career change.",
        prompt: ["Your Turn", "正所謂「船到橋頭自然直」……", "Zing3 so2 wai6 syun4 dou3 kiu4 tau4 zi6 jin4 zik6...", "As the saying goes, things will sort themselves out..."],
        items: [
          ["就嚟考試喇，我溫書溫到好大壓力，成日驚考唔好。", "Zau6 lai4 haau2 si3 laa3, ngo5 wan1 syu1 wan1 dou3 hou2 daai6 aat3 lik6, seng4 jat6 geng1 haau2 m4 hou2.", "Exams are coming up—I'm so stressed from revising and keep worrying I won't do well.", "A"],
          ["你準備咗咁耐，一分耕耘，一分收穫，實力一定喺度嘅！", "Nei5 zeon2 bei6 zo2 gam3 noi6, jat1 fan1 gaang1 wan4, jat1 fan1 sau1 wok6, sat6 lik6 jat1 ding6 hai2 dou6 ge3!", "You've prepared for so long—you reap what you sow, your ability is definitely there!", "B"],
          ["萬一失手點算呀？個個都話競爭好大。", "Maan6 jat1 sat1 sau2 dim2 syun3 aa3? Go3 go3 dou1 waa6 ging6 zang1 hou2 daai6.", "What if I slip up? Everyone says the competition is fierce.", "A"],
          ["馬死落地行啫，最緊要盡咗力！船到橋頭自然直，今晚早啲瞓啦。", "Maa5 sei2 lok6 dei6 haang4 ze1, zeoi3 gan2 jiu3 zeon6 zo2 lik6! Syun4 dou3 kiu4 tau4 zi6 jin4 zik6, gam1 maan5 zou2 di1 fan3 laa1.", "If plans don't pan out we just adapt—what matters is giving your best! Things work out in the end, so get to bed early tonight.", "B"]
        ]
      }
    ]
  },
  {
    id: "grammar-01",
    level: "grammar",
    no: "01",
    title: "Word Order, 係 & 有/冇",
    zh: "基本語序：係同有冇",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Word Order, 係 & 有/冇",
        zh: "基本語序：係同有冇",
        tip: "Today's goal: build clean Cantonese sentences with Subject + Verb + Object, link nouns with 係, and express possession or existence with 有/冇.",
        teacher: "Remind students: never put 係 before a plain adjective (say 佢好高, NOT 佢係高); and always negate 有 with 冇 (mou5), never 唔有.",
        items: []
      },
      {
        kind: "vocab",
        title: "SVO, Time & Place Order",
        zh: "主謂賓與時間地點語序",
        tip: "Time sits near the front, and location with 喺 (hai2) usually comes right before the action!",
        teacher: "Have students move time words before or after the subject, keeping 喺 + Place before the verb.",
        items: [
          ["Subject + Verb + Object | 我飲茶。", "Ngo5 jam2 caa4.", "Basic SVO order (no verb conjugation): I drink tea."],
          ["Subject + Time + Verb | 我聽日去香港。", "Ngo5 ting1 jat6 heoi3 Hoeng1 gong2.", "Time sits before the verb: I am going to Hong Kong tomorrow."],
          ["Time + Subject + Verb | 聽日我去香港。", "Ting1 jat6 ngo5 heoi3 Hoeng1 gong2.", "Time can precede the subject for emphasis."],
          ["Subject + 喺 + Place + Verb | 我喺屋企做功課。", "Ngo5 hai2 uk1 kei2 zou6 gung1 fo3.", "Location with 喺 sits before the action: I do homework at home."]
        ]
      },
      {
        kind: "vocab",
        title: "Linking Nouns with 係",
        zh: "名詞謂語：係",
        tip: "係 (hai6) equates two nouns; negate it with 唔係 (m4 hai6), never 冇係!",
        teacher: "Contrast 係 (noun linking) with 好 (adjective linking) on the board.",
        items: [
          ["Subject + 係 + Noun | 我係學生。", "Ngo5 hai6 hok6 saang1.", "Equative 'to be' linking two nouns: I am a student."],
          ["Subject + 唔係 + Noun | 佢唔係老師。", "Keoi5 m4 hai6 lou5 si1.", "Negates noun identity: He/she is not a teacher."],
          ["呢個係 / 嗰個係 + Noun | 呢個係我朋友。", "Ni1 go3 hai6 ngo5 pang4 jau5.", "Identifies people or objects: This is my friend."],
          ["Subject + 係咪 + Noun | 你係咪香港人？", "Nei5 hai6 mai6 Hoeng1 gong2 jan4?", "A-not-A yes/no question with 係: Are you from Hong Kong?"]
        ]
      },
      {
        kind: "vocab",
        title: "Adjectives with 好 (No 係!)",
        zh: "形容詞謂語：好",
        tip: "In positive statements, 好 (hou2) links subject and adjective smoothly—it often just sounds natural rather than 'very'!",
        teacher: "Drill dropping 好 in negatives: 今日好熱 -> 今日唔熱.",
        items: [
          ["Subject + 好 + Adj | 今日好熱。", "Gam1 jat6 hou2 jit6.", "Links subject and adjective without 係: Today is hot."],
          ["Subject + 唔 + Adj | 我唔攰。", "Ngo5 m4 gui6.", "Drop 好 when negating an adjective: I am not tired."],
          ["Subject + 真係 / 太 + Adj | 呢間舖頭真係靚！", "Ni1 gaan1 pou3 tau2 zan1 hai6 leng3!", "Stronger degree adverbs replace 好: This shop is really pretty!"],
          ["Subject + Adj + 唔 + Adj | 你忙唔忙呀？", "Nei5 mong4 m4 mong4 aa3?", "A-not-A question with an adjective: Are you busy?"]
        ]
      },
      {
        kind: "vocab",
        title: "Possession & Existence: 有 / 冇",
        zh: "擁有同存在：有同冇",
        tip: "有 (jau5) = have / there is; 冇 (mou5) = don't have / there isn't. Never say 唔有!",
        teacher: "Contrast 枱上面有咖啡 (there is coffee on the table) vs 咖啡喺枱上面 (the coffee is on the table).",
        items: [
          ["Subject + 有 + Object | 我有一隻貓。", "Ngo5 jau5 jat1 zek3 maau1.", "Possession: I have a cat."],
          ["Subject + 冇 + Object | 我冇時間。", "Ngo5 mou5 si4 gaan3.", "Negating 有 always uses 冇 (never 唔有): I don't have time."],
          ["Place + 有 + Noun | 枱上面有杯茶。", "Toi2 soeng6 min6 jau5 bui1 caa4.", "Existence ('there is/are'): There is a cup of tea on the table."],
          ["Subject + 有冇 + Object | 你有冇散紙呀？", "Nei5 jau5 mou5 saan2 zi2 aa3?", "Yes/no question with 有: Do you have small change?"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Hide Jyutping on the second pass and check where 係, 好, 喺, and 有/冇 appear!",
        teacher: "Have students circle every 係, 喺, 好, 有, and 冇 in these three sentences.",
        items: [
          ["我叫陳大文，係大學生，而家喺香港大學讀書。", "Ngo5 giu3 Can4 Daai6 man4, hai6 daai6 hok6 saang1, ji4 gaa1 hai2 Hoeng1 gong2 Daai6 hok6 duk6 syu1.", "My name is Chan Tai Man, I'm a university student, and now I study at HKU."],
          ["今日天氣好涼爽，我冇工作，打算同朋友喺公園散步。", "Gam1 jat6 tin1 hei3 hou2 loeng4 song2, ngo5 mou5 gung1 zok3, daa2 syun3 tung4 pang4 jau5 hai2 gung1 jyun2 saan3 bou6.", "Today the weather is cool; I have no work and plan to stroll in the park with friends."],
          ["課室入面有好多新書，嗰本好厚嘅書係我嘅。", "Fo3 sat1 jap6 min6 jau5 hou2 do1 san1 syu1, go2 bun2 hou2 hau5 ge3 syu1 hai6 ngo5 ge3.", "There are many new books inside the classroom; that thick book is mine."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: At a Bookstore",
        zh: "情景對話：喺書店問嘢",
        tip: "Practise 係, 喺, 好, and 有冇 naturally in a shop conversation!",
        teacher: "Pairs swap roles and ask about different items and locations.",
        prompt: ["Your Turn", "請問呢度有冇……", "Cing2 man6 ni1 dou6 jau5 mou5...", "Excuse me, do you have... here?"],
        items: [
          ["你好！我係新同學，請問呢度有冇廣東話書賣呀？", "Nei5 hou2! Ngo5 hai6 san1 tung4 hok6, cing2 man6 ni1 dou6 jau5 mou5 Gwong2 dung1 waa2 syu1 maai6 aa3?", "Hello! I'm a new student—do you sell Cantonese books here?", "A"],
          ["有呀！我哋嘅語言書喺二樓左邊。", "Jau5 aa3! Ngo5 dei6 ge3 jyu5 jin4 syu1 hai2 ji6 lau2 zo2 bin1.", "Yes we do! Our language books are on the second floor to the left.", "B"],
          ["嗰本黃色封面嘅係咪粵拼字典呀？", "Go2 bun2 wong4 sik1 fung1 min2 ge3 hai6 mai6 Jyut6 ping3 zi6 din2 aa3?", "Is that yellow-covered one a Jyutping dictionary?", "A"],
          ["係呀，嗰本內容好實用，而且今日冇人買晒，仲有好多存貨！", "Hai6 aa3, go2 bun2 noi6 jung4 hou2 sat6 jung6, ji4 ce2 gam1 jat6 mou5 jan4 maai5 saai3, zung6 jau5 hou2 do1 cyun4 fo3!", "Yes, that one is really practical—and it hasn't sold out today, there are still plenty in stock!", "B"]
        ]
      }
    ]
  },
  {
    id: "grammar-02",
    level: "grammar",
    no: "02",
    title: "Negation & Questions: 唔/冇/乜嘢/點解",
    zh: "否定同疑問句：唔、冇、乜嘢、點解",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Negation & Asking Questions",
        zh: "否定同疑問句結構",
        tip: "Today's goal: choose accurately between 唔 (habit, willingness, future) and 冇 (past actions, possession), and ask crisp WH- and A-not-A questions.",
        teacher: "Golden rule: question words stay IN PLACE in Cantonese—never move 乜嘢 or 邊度 to the front of the sentence!",
        items: []
      },
      {
        kind: "vocab",
        title: "唔 vs 冇 (Two Negatives)",
        zh: "唔同冇嘅分別",
        tip: "唔 (m4) negates habits, likes, or choices; 冇 (mou5) negates possession OR completed past actions ('didn't')!",
        teacher: "Contrast 我唔飲咖啡 (I don't drink coffee) with 我今朝冇飲咖啡 (I didn't drink coffee this morning).",
        items: [
          ["Subject + 唔 + Verb | 我唔飲咖啡。", "Ngo5 m4 jam2 gaa3 fe1.", "Negates habits, preferences, or future intention: I don't drink coffee."],
          ["Subject + 冇 + Verb | 我尋日冇返工。", "Ngo5 cam4 jat6 mou5 faan1 gung1.", "Negates a past action ('did not'): I didn't go to work yesterday."],
          ["Subject + 唔想 / 唔識 + Verb | 我唔識講法文。", "Ngo5 m4 sik1 gong2 Faat3 man2.", "Modal negation (don't want / don't know how): I can't speak French."],
          ["Subject + 仲未 + Verb | 我仲未食飯。", "Ngo5 zung6 mei6 sik6 faan6.", "Negates expected completion ('not yet'): I haven't eaten yet."]
        ]
      },
      {
        kind: "vocab",
        title: "Yes/No Questions: A-唔-A & 有冇",
        zh: "正反疑問句",
        tip: "Repeat the verb or adjective around 唔 (去唔去, 好唔好), or use 有冇 for possession and past events!",
        teacher: "Note for two-syllable words, only the first syllable repeats: 鍾意 -> 鍾唔鍾意 (zung1 m4 zung1 ji3).",
        items: [
          ["Subject + Verb + 唔 + Verb | 你去唔去呀？", "Nei5 heoi3 m4 heoi3 aa3?", "A-not-A question for actions/wishes: Are you going?"],
          ["Subject + FirstSyllable + 唔 + Word | 你鍾唔鍾意飲茶？", "Nei5 zung1 m4 zung1 ji3 jam2 caa4?", "Two-syllable A-not-A repeats only the first syllable: Do you like yum cha?"],
          ["Subject + 有冇 + Verb | 你尋日有冇睇戲？", "Nei5 cam4 jat6 jau5 mou5 tai2 hei3?", "Past yes/no question ('did you...?'): Did you watch a movie yesterday?"],
          ["Statement + 定 + Option | 你飲茶定咖啡？", "Nei5 jam2 caa4 ding6 gaa3 fe1?", "Choice question using 定 ('or'): Do you drink tea or coffee?"]
        ]
      },
      {
        kind: "vocab",
        title: "WH-Questions: In-Situ Order",
        zh: "疑問代詞語序",
        tip: "Put 乜嘢 (what), 邊個 (who), 邊度 (where) in the exact slot where the answer goes!",
        teacher: "Show: 你食乜嘢？ -> 我食麵。 (Same word order!)",
        items: [
          ["Subject + Verb + 乜嘢 | 你想買乜嘢？", "Nei5 soeng2 maai5 mat1 je5?", "What (in object slot): What do you want to buy?"],
          ["邊個 + Verb + Object | 邊個係你老師？", "Bin1 go3 hai6 nei5 lou5 si1?", "Who (in subject slot): Who is your teacher?"],
          ["Subject + 喺 + 邊度 + Verb | 你喺邊度做嘢？", "Nei5 hai2 bin1 dou6 zou6 je5?", "Where (in place slot): Where do you work?"],
          ["Subject + 幾時 + Verb | 你幾時返香港？", "Nei5 gei2 si4 faan1 Hoeng1 gong2?", "When (in time slot): When are you returning to Hong Kong?"]
        ]
      },
      {
        kind: "vocab",
        title: "Asking Why & How: 點解 / 點樣",
        zh: "點解同點樣",
        tip: "點解 (why) usually sits before the subject or right after it; 點樣 (how) goes right before the verb!",
        teacher: "Practice answering 點解 with 因為…… (because...).",
        items: [
          ["點解 + Subject + Verb | 點解你唔食肉？", "Dim2 gaai2 nei5 m4 sik6 juk6?", "Why (asks for reason): Why don't you eat meat?"],
          ["Subject + 點樣 + Verb | 呢個字點樣讀？", "Ni1 go3 zi6 dim2 joeng2 duk6?", "How (asks for method): How is this character read?"],
          ["Noun + 幾多錢 | 呢碗麵幾多錢？", "Ni1 wun2 min6 gei2 do1 cin2?", "How much (price): How much is this bowl of noodles?"],
          ["Verb + 幾耐 | 由呢度去機場要幾耐？", "Jau4 ni1 dou6 heoi3 gei1 coeng4 jiu3 gei2 noi6?", "How long (duration): How long does it take from here to the airport?"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Notice how 冇 negates past events while 唔 negates habits and wishes!",
        teacher: "Have students convert each question into a full-sentence answer.",
        items: [
          ["點解你尋日冇去上堂呀？因為我唔舒服，仲未好返晒。", "Dim2 gaai2 nei5 cam4 jat6 mou5 heoi3 soeng5 tong4 aa3? Jan1 wai6 ngo5 m4 syu1 fuk6, zung6 mei6 hou2 faan1 saai3.", "Why didn't you go to class yesterday? Because I wasn't feeling well and haven't fully recovered yet."],
          ["請問你知唔知去中環點樣搭車？搭港鐵定巴士快啲呀？", "Cing2 man6 nei5 zi1 m4 zi1 heoi3 Zung1 waan4 dim2 joeng2 daap3 ce1? Daap3 gong2 tit3 ding6 baa1 si2 faai3 di1 aa3?", "Excuse me, do you know how to take transit to Central? Is taking the MTR or the bus faster?"],
          ["你今日想食乜嘢？我唔想食飯，不如去食點心啦！", "Nei5 gam1 jat6 soeng2 sik6 mat1 je5? Ngo5 m4 soeng2 sik6 faan6, bat1 jyu4 heoi3 sik6 dim2 sam1 laa1!", "What do you want to eat today? I don't feel like eating rice—why don't we go eat dim sum!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Checking Weekend Plans",
        zh: "情景對話：問清楚週末安排",
        tip: "Use at least two WH-questions and contrast 唔 with 冇!",
        teacher: "Have pairs ask each other about yesterday and this weekend.",
        prompt: ["Your Turn", "你尋日有冇……？點解……？", "Nei5 cam4 jat6 jau5 mou5...? Dim2 gaai2...?", "Did you... yesterday? Why...?"],
        items: [
          ["喂，你尋晚有冇睇嗰套新戲呀？", "Wai3, nei5 cam4 maan5 jau5 mou5 tai2 go2 tou3 san1 hei3 aa3?", "Hey, did you watch that new movie last night?", "A"],
          ["冇呀，我尋晚仲未做完功課，所以冇出街。", "Mou5 aa3, ngo5 cam4 maan5 zung6 mei6 zou6 jyun4 gung1 fo3, so2 ji5 mou5 ceot1 gaai1.", "No, last night I still hadn't finished my homework, so I didn't go out.", "B"],
          ["原來係咁！咁你聽日去唔去行山呀？定係留喺屋企休息？", "Jyun4 loi4 hai6 gam2! Gam2 nei5 ting1 jat6 heoi3 m4 heoi3 haang4 saan1 aa3? Ding6 hai6 lau4 hai2 uk1 kei2 jau1 sik1?", "I see! So are you going hiking tomorrow, or staying home to rest?", "A"],
          ["我去呀！請問我哋幾點喺邊度集合呀？", "Ngo5 heoi3 aa3! Cing2 man6 ngo5 dei6 gei2 dim2 hai2 bin1 dou6 zaap6 hap6 aa3?", "I'm going! What time and where are we meeting up?", "B"]
        ]
      }
    ]
  },
  {
    id: "grammar-03",
    level: "grammar",
    no: "03",
    title: "Aspect: 咗、緊、過",
    zh: "動態助詞：咗、緊、過",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Cantonese Aspect Markers",
        zh: "動作狀態：咗、緊、過",
        tip: "Today's goal: express completed actions with 咗 (zo2), ongoing actions with 緊 (gan2), and past life experiences with 過 (gwo3).",
        teacher: "Remind students: Cantonese marks aspect (completion, progress, experience) right after the verb rather than changing verb endings for tense.",
        items: []
      },
      {
        kind: "vocab",
        title: "Completed Action: 咗 (zo2)",
        zh: "完成體：咗",
        tip: "Verb + 咗 (zo2) shows an action is finished! To negate it, drop 咗 and use 冇 (mou5) before the verb.",
        teacher: "Drill: 我食咗飯 -> 我冇食飯 (never 我冇食咗飯!).",
        items: [
          ["Subject + Verb + 咗 + Object | 我買咗兩本書。", "Ngo5 maai5 zo2 loeng5 bun2 syu1.", "Completed action: I bought two books."],
          ["Subject + 冇 + Verb + Object | 我冇買嗰本書。", "Ngo5 mou5 maai5 go2 bun2 syu1.", "Drop 咗 when negating with 冇: I didn't buy that book."],
          ["Verb + 咗 + Duration | 我學咗三年廣東話。", "Ngo5 hok6 zo2 saam1 nin4 Gwong2 dung1 waa2.", "Action started and elapsed up to now: I've studied Cantonese for three years."],
          ["Verb + 咗 + 幾耐 | 你等咗幾耐呀？", "Nei5 dang2 zo2 gei2 noi6 aa3?", "Asking completed/elapsed duration: How long have you been waiting?"]
        ]
      },
      {
        kind: "vocab",
        title: "Ongoing Action: 緊 (gan2)",
        zh: "進行體：緊",
        tip: "Verb + 緊 (gan2) means '-ing' (happening right now)! You can also put 喺度 (hai2 dou6) before the verb.",
        teacher: "Contrast 食緊飯 (eating right now) with 食咗飯 (already ate).",
        items: [
          ["Subject + Verb + 緊 + Object | 我睇緊新聞。", "Ngo5 tai2 gan2 san1 man4.", "Action in progress right now: I am watching/reading the news."],
          ["Subject + 喺度 + Verb + 緊 | 佢喺度煮緊飯。", "Keoi5 hai2 dou6 zyu2 gan2 faan6.", "Emphasizes ongoing action in progress: He/she is cooking right now."],
          ["Subject + 唔係 + Verb + 緊 | 我唔係玩緊手機。", "Ngo5 m4 hai6 waan2 gan2 sau2 gei1.", "Negating ongoing action: I'm not playing on my phone."],
          ["Subject + Verb + 緊 + 乜嘢 | 你聽緊乜嘢歌呀？", "Nei5 teng1 gan2 mat1 je5 go1 aa3?", "Asking about current activity: What song are you listening to?"]
        ]
      },
      {
        kind: "vocab",
        title: "Life Experience: 過 (gwo3)",
        zh: "經歷體：過",
        tip: "Verb + 過 (gwo3) means 'have ever done before'. Unlike 咗, KEEP 過 when negating with 冇: 冇去過!",
        teacher: "Emphasize the rule: 冇食 (didn't eat just now) vs 冇食過 (have never eaten in my life).",
        items: [
          ["Subject + Verb + 過 + Object | 我去過澳門。", "Ngo5 heoi3 gwo3 Ou3 mun2.", "Past life experience ('have been/done'): I have been to Macau."],
          ["Subject + 冇 + Verb + 過 | 我冇食過榴槤。", "Ngo5 mou5 sik6 gwo3 lau4 lin4.", "Keep 過 in negative ('never'): I have never eaten durian."],
          ["Subject + Verb + 過 + 幾次 | 我睇過呢套戲兩次。", "Ngo5 tai2 gwo3 ni1 tou3 hei3 loeng5 ci3.", "Counting experiences: I've seen this movie twice."],
          ["Subject + 有冇 + Verb + 過 | 你有冇坐過電車？", "Nei5 jau5 mou5 co5 gwo3 din6 ce1?", "Asking about life experience: Have you ever ridden a tram?"]
        ]
      },
      {
        kind: "vocab",
        title: "Comparing 咗, 緊 & 過",
        zh: "三個助詞對比",
        tip: "Same verb, three completely different meanings: 飲緊 (drinking now), 飲咗 (drank it), 飲過 (have tried it before)!",
        teacher: "Write one verb on the board (e.g. 食, 去, 睇) and have students generate all three aspect sentences.",
        items: [
          ["Action in Progress: Verb + 緊 | 我寫緊電郵。", "Ngo5 se2 gan2 din6 jau4.", "Happening right now: I'm writing an email."],
          ["Finished Specific Action: Verb + 咗 | 我寫咗封電郵。", "Ngo5 se2 zo2 fung1 din6 jau4.", "Completed specific event: I wrote an email."],
          ["Ever Experienced: Verb + 過 | 我寫過中文信。", "Ngo5 se2 gwo3 Zung1 man2 seon3.", "At least once in the past: I have written a Chinese letter before."],
          ["Verb + 完 + 咗 | 我做完咗功課喇。", "Ngo5 zou6 jyun4 zo2 gung1 fo3 laa3.", "Resultative 完 + 咗 stresses full completion: I've finished my homework."]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Spot 咗, 緊, and 過 in each sentence and picture the exact timeline!",
        teacher: "Have students explain why each aspect marker was chosen in the three sentences.",
        items: [
          ["我而家做緊功課，做完咗就打電話俾你。", "Ngo5 ji4 gaa1 zou6 gan2 gung1 fo3, zou6 jyun4 zo2 zau6 daa2 din6 waa2 bei2 nei5.", "I'm doing homework right now; once I've finished, I'll call you."],
          ["你食過香港嘅菠蘿油未呀？我上個禮拜食過一次，真係好好食！", "Nei5 sik6 gwo3 Hoeng1 gong2 ge3 bo1 lo4 jau4 mei6 aa3? Ngo5 soeng6 go3 lai5 baai3 sik6 gwo3 jat1 ci3, zan1 hai6 hou2 hou2 sik6!", "Have you ever eaten a Hong Kong pineapple bun? I tried it once last week—it's really delicious!"],
          ["佢頭先已經飲咗兩杯咖啡，而家仲沖緊第三杯。", "Keoi5 tau4 sin1 ji5 ging1 jam2 zo2 loeng5 bui1 gaa3 fe1, ji4 gaa1 zung6 cung1 gan2 dai6 saam1 bui1.", "He already drank two cups of coffee earlier, and right now he's brewing a third cup."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Checking Progress & Experiences",
        zh: "情景對話：問下進度同經歷",
        tip: "Mix 緊 (what you're doing), 咗 (what you finished), and 過 (what you've tried)!",
        teacher: "Have pairs ask each other about a trip or dish they have tried.",
        prompt: ["Your Turn", "你做緊乜嘢？有冇試過……？", "Nei5 zou6 gan2 mat1 je5? Jau5 mou5 si3 gwo3...?", "What are you doing? Have you ever tried...?"],
        items: [
          ["喂，你喺度做緊乜嘢呀？", "Wai3, nei5 hai2 dou6 zou6 gan2 mat1 je5 aa3?", "Hey, what are you doing right now?", "A"],
          ["我執緊行李呀，聽日飛去台北。你去過台灣未呀？", "Ngo5 zap1 gan2 hang4 lei5 aa3, ting1 jat6 fei1 heoi3 Toi4 bak1. Nei5 heoi3 gwo3 Toi4 waan1 mei6 aa3?", "I'm packing my luggage—flying to Taipei tomorrow. Have you ever been to Taiwan?", "B"],
          ["我去過兩次喇！你訂咗酒店同買咗電話卡未？", "Ngo5 heoi3 gwo3 loeng5 ci3 laa3! Nei5 deng6 zo2 zau2 dim3 tung4 maai5 zo2 din6 waa2 kaat1 mei6?", "I've been twice! Have you booked your hotel and bought a SIM card yet?", "A"],
          ["酒店訂咗喇，不過我仲未買電話卡，一陣落樓下買。", "Zau2 dim3 deng6 zo2 laa3, bat1 gwo3 ngo5 zung6 mei6 maai5 din6 waa2 kaat1, jat1 zan6 lok6 lau2 haa6 maai5.", "I've booked the hotel, though I haven't bought a SIM card yet—I'll go downstairs to buy one in a bit.", "B"]
        ]
      }
    ]
  },
  {
    id: "grammar-04",
    level: "grammar",
    no: "04",
    title: "Sentence-Final Particles: 啦/呀/喎/咩/㗎",
    zh: "句末語氣助詞：啦/呀/喎/咩/㗎",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Mastering Sentence-Final Particles",
        zh: "語氣助詞嘅靈魂",
        tip: "Today's goal: add warmth, surprise, certainty, and nuance to your Cantonese using 啦, 呀, 喎, 咩, and 㗎.",
        teacher: "Remind students: in Cantonese, sentence-final particles carry the emotional tone that English expresses through pitch and stress!",
        items: []
      },
      {
        kind: "vocab",
        title: "Softening & Suggestions: 啦 & 呀",
        zh: "建議同柔和語氣：啦、呀",
        tip: "啦 (laa1) makes requests friendly; 啦 (laa3) marks a new situation ('already/now'); 呀 (aa3) softens statements and questions!",
        teacher: "Have students hear the tone contrast between 食飯啦 (laa1, let's eat!) and 食飯喇 (laa3, time to eat / already eating).",
        items: [
          ["Sentence + 啦 (laa1) | 我哋一齊去飲茶啦！", "Ngo5 dei6 jat1 cai4 heoi3 jam2 caa4 laa1!", "Friendly suggestion or gentle request (laa1): Let's go for dim sum together!"],
          ["Sentence + 喇 (laa3) | 落雨喇，快啲入屋！", "Lok6 jyu5 laa3, faai3 di1 jap6 uk1!", "Change of state / 'now, already' (laa3): It's raining now, hurry inside!"],
          ["Question + 呀 (aa3) | 你去邊度呀？", "Nei5 heoi3 bin1 dou6 aa3?", "Softens WH-questions (aa3): Where are you going?"],
          ["Statement + 呀 (aa3) | 我今日好忙呀。", "Ngo5 gam1 jat6 hou2 mong4 aa3.", "Adds warmth and conversational ease (aa3): I'm really busy today."]
        ]
      },
      {
        kind: "vocab",
        title: "Realization & Hearsay: 喎 (wo3 / wo4)",
        zh: "提醒同新發現：喎",
        tip: "喎 (wo3) marks a new realization, reminder, or hearsay ('you know / turns out / I heard')!",
        teacher: "Model: 好似會落雨喎 (Looks like it might rain, you know!).",
        items: [
          ["Clause + 喎 (wo3) | 呢間茶餐廳幾好食喎！", "Ni1 gaan1 caa4 caan1 teng1 gei2 hou2 sik6 wo3!", "Pleasant discovery / realization (wo3): This cafe is actually quite good!"],
          ["Reminder + 喎 (wo3) | 聽日放假喎，唔好返錯工。", "Ting1 jat6 fong3 gaa3 wo3, m4 hou2 faan1 co3 gung1.", "Friendly reminder (wo3): Tomorrow's a holiday, you know—don't go to work by mistake."],
          ["Hearsay + 喎 (wo3) | 佢話唔嚟喎。", "Keoi5 waa6 m4 lai4 wo3.", "Reporting what someone said (wo3): He said he's not coming."],
          ["Surprise + 喎 (wo4) | 你識講廣東話喎！", "Nei5 sik1 gong2 Gwong2 dung1 waa2 wo4!", "Mild surprise at a new fact (wo4): Oh, you speak Cantonese!"]
        ]
      },
      {
        kind: "vocab",
        title: "Disbelief & Assertion: 咩 & 㗎",
        zh: "反問同肯定：咩、㗎",
        tip: "咩 (me1) turns a statement into an incredulous 'Really?!'; 㗎 (gaa3) fuses 嘅 + 呀 for confident explanations!",
        teacher: "Contrast 係咩？ (Really?!) with 係㗎！ (Yes, that's right / indeed!).",
        items: [
          ["Statement + 咩 (me1) | 你唔食辣嘢咩？", "Nei5 m4 sik6 laat6 je5 me1?", "Surprised or rhetorical question ('really?!'): You don't eat spicy food?!"],
          ["Statement + 㗎 (gaa3) | 呢度夏天好熱㗎。", "Ni1 dou6 haa6 tin1 hou2 jit6 gaa3.", "Stating a general fact or explanation (gaa3 = 嘅 + 呀): It's really hot here in summer."],
          ["Question + 㗎 (gaa4) | 你住喺九龍㗎？", "Nei5 zyu6 hai2 Gau2 lung4 gaa4?", "Checking an assumption (gaa4 = 嘅 + 呀4): Oh, you live in Kowloon?"],
          ["係 + 㗎 | 係㗎，我每日都搭港鐵。", "Hai6 gaa3, ngo5 mui5 jat6 dou1 daap3 gong2 tit3.", "Warm confirmation: Yes indeed, I take the MTR every day."]
        ]
      },
      {
        kind: "vocab",
        title: "Everyday Nuance: 啫, 囉 & 嘛",
        zh: "補充語氣：啫、囉、嘛",
        tip: "啫 (ze1) downplays ('just/only'); 囉 (lo1) sounds matter-of-fact; 嘛 (maa3) says 'obviously / you see'!",
        teacher: "Have students practise saying 好近啫 (it's just close by!) with a relaxed shrug.",
        items: [
          ["Phrase + 啫 (ze1) | 好平啫，二十蚊咋！", "Hou2 peng4 ze1, ji6 sap6 man1 zaa3!", "Downplaying ('just, only'): It's super cheap, just twenty dollars!"],
          ["Clause + 囉 (lo1) | 落雨咪搭的士囉。", "Lok6 jyu5 mai6 daap3 dik1 si2 lo1.", "Obvious/matter-of-fact suggestion: If it rains, just take a taxi then."],
          ["Reason + 嘛 (maa3) | 我未食過嘛，想試下。", "Ngo5 mei6 sik6 gwo3 maa3, soeng2 si3 haa5.", "Explaining an obvious reason ('you see'): I haven't tried it yet, so I want to."],
          ["Question + 呢 (ne1) | 你覺得呢？", "Nei5 gok3 dak1 ne1?", "Bouncing a question back ('what about...?'): What do you think?"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Read the same sentences aloud and notice how the particles at the end bring the speaker's attitude to life!",
        teacher: "Have students read each sentence twice—first neutrally, then with full particle expression.",
        items: [
          ["呢間新開嘅麵舖幾抵食喎，一碗牛腩麵先至四十蚊啫！", "Ni1 gaan1 san1 hoi1 ge3 min6 pou3 gei2 dai2 sik6 wo3, jat1 wun2 ngau4 naam5 min6 sin1 zi3 sei3 sap6 man1 ze1!", "This newly opened noodle shop is actually great value—a bowl of beef brisket noodles is only forty dollars!"],
          ["乜你聽日唔使返工咩？係㗎，聽日係公眾假期呀嘛！", "Mat1 nei5 ting1 jat6 m4 sai2 faan1 gung1 me1? Hai6 gaa3, ting1 jat6 hai6 gung1 zung3 gaa3 kei4 aa3 maa3!", "Wait, you don't have to work tomorrow?! Nope, tomorrow's a public holiday, you see!"],
          ["好晏喇，唔好再睇手機啦，早啲休息聽日精神啲嘛。", "Hou2 aan3 laa3, m4 hou2 zoi3 tai2 sau2 gei1 laa1, zou2 di1 jau1 sik1 ting1 jat6 zing1 san4 di1 maa3.", "It's late now—stop scrolling on your phone and rest early so you'll feel fresher tomorrow!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Sounding Natural with Particles",
        zh: "情景對話：語氣助詞實戰",
        tip: "Try to end every single line with a natural particle (呀, 喎, 咩, 㗎, 啦)!",
        teacher: "Pairs read the dialogue aloud, exaggerating the emotional nuance of each particle.",
        prompt: ["Your Turn", "原來係咁喎！咁我哋……啦！", "Jyun4 loi4 hai6 gam2 wo3! Gam2 ngo5 dei6... laa1!", "Oh, so that's how it is! Then let's...!"],
        items: [
          ["喂，你唔係去咗旅行咩？做乜仲喺香港呀？", "Wai3, nei5 m4 hai6 heoi3 zo2 leoi5 hang4 me1? Zou6 mat1 zung6 hai2 Hoeng1 gong2 aa3?", "Hey, didn't you go travelling?! How come you're still in Hong Kong?", "A"],
          ["我改咗下個禮拜先飛呀嘛，呢兩日仲要處理少少工作嘛。", "Ngo5 goi2 zo2 haa6 go3 lai5 baai3 sin1 fei1 aa3 maa3, ni1 loeng5 jat6 zung6 jiu3 cyu5 lei5 siu2 siu2 gung1 zok3 maa3.", "I changed my flight to next week, you see—I still have a bit of work to wrap up these couple days.", "B"],
          ["原來係咁喎！我仲以為你已經喺日本食緊拉麵添。", "Jyun4 loi4 hai6 gam2 wo3! Ngo5 zung6 ji5 wai4 nei5 ji5 ging1 hai2 Jat6 bun2 sik6 gan2 laai1 min6 tim1.", "Oh, I see! I thought you were already in Japan eating ramen.", "A"],
          ["未呀，好快㗎喇！橫掂今晚得閒，一齊去食飯啦！", "Mei6 aa3, hou2 faai3 gaa3 laa3! Waang4 dim6 gam1 maan5 dak1 haan4, jat1 cai4 heoi3 sik6 faan6 laa1!", "Not yet, soon though! Since we're free tonight anyway, let's go grab dinner together!", "B"]
        ]
      }
    ]
  },
  {
    id: "extra-01",
    level: "extra",
    no: "01",
    title: "Hong Kong Dim Sum & Café Classics",
    zh: "香港點心同茶餐廳經典",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Hong Kong's Culinary Icons",
        zh: "地道港式美食精選",
        tip: "Today's goal: explore beloved Hong Kong dim sum treasures and cha chaan teng comfort classics, and order them like a regular!",
        teacher: "Share the story of 絲襪奶茶 (silk-stocking milk tea) and 菠蘿油 (pineapple bun with cold butter).",
        items: []
      },
      {
        kind: "vocab",
        title: "Four Heavenly Kings of Dim Sum",
        zh: "點心四大天王",
        tip: "Ask locals for the 'Four Heavenly Kings' of dim sum: 蝦餃, 燒賣, 叉燒包, 蛋撻!",
        teacher: "Point out that 鳳爪 (fung6 zaau2) and 蘿蔔糕 (lo4 baak6 gou1) are also table staples.",
        items: [
          ["蝦餃 / 燒賣", "haa1 gaau2 / siu1 maai2", "crystal shrimp dumpling / pork & shrimp siu mai"],
          ["叉燒包 / 蛋撻", "caa1 siu1 baau1 / daan6 taat1", "fluffy BBQ pork bun / flaky egg tart"],
          ["鳳爪 / 排骨", "fung6 zaau2 / paai4 gwat1", "braised chicken feet / steamed pork ribs"],
          ["蘿蔔糕 / 春卷", "lo4 baak6 gou1 / ceon1 gyun2", "pan-fried turnip cake / crispy spring roll"]
        ]
      },
      {
        kind: "vocab",
        title: "Yum Cha Tea & Table Culture",
        zh: "茶樓文化",
        tip: "一盅兩件 (jat1 zung1 loeng5 gin2) literally means 'one pot of tea and two dim sum dishes'—classic HK morning leisure!",
        teacher: "Teach common teas: 香片 (jasmine), 普洱 (pu-erh), 壽眉 (shoumei).",
        items: [
          ["一盅兩件", "jat1 zung1 loeng5 gin2", "tea and dim sum (traditional yum cha)"],
          ["普洱 / 香片", "pou2 nei2 / hoeng1 pin2", "pu-erh tea / jasmine tea"],
          ["滾水 / 添水", "gwan2 seoi2 / tim1 seoi2", "hot water / refill the teapot"],
          ["搭枱", "daap3 toi2", "share a table with strangers"]
        ]
      },
      {
        kind: "vocab",
        title: "Cha Chaan Teng Icons",
        zh: "茶餐廳招牌美食",
        tip: "菠蘿油 has no pineapple—its crackly golden crust looks like a pineapple, served hot with cold butter inside!",
        teacher: "Explain 常餐 (regular set meal) and 下午茶餐 (afternoon tea set).",
        items: [
          ["菠蘿油", "bo1 lo4 jau4", "pineapple bun with a slab of butter"],
          ["西多士", "sai1 do1 si2", "Hong Kong French toast with syrup & butter"],
          ["沙爹牛肉麵", "saa1 de1 ngau4 juk6 min6", "satay beef instant noodles"],
          ["乾炒牛河", "gon1 caau2 ngau4 ho2", "wok-fried beef hor fun noodles"]
        ]
      },
      {
        kind: "vocab",
        title: "Signature Café Drinks",
        zh: "港式經典飲品",
        tip: "茶走 (caa4 zau2) replaces evaporated milk and sugar with condensed milk for extra richness!",
        teacher: "Have students name their ideal cafe combo: 一份……配一杯……",
        items: [
          ["絲襪奶茶", "si1 mat6 naai5 caa4", "Hong Kong silk-stocking milk tea"],
          ["茶走", "caa4 zau2", "milk tea with condensed milk"],
          ["紅豆冰", "hung4 dau2 bing1", "red bean ice drink"],
          ["鹹檸七", "haam4 ning4 cat1", "salted pickled lime with 7-Up"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Read with mouth-watering enthusiasm and natural Hong Kong cafe rhythm!",
        teacher: "Have students pick their favourite dish from the three sentences.",
        items: [
          ["週末早上同長輩去茶樓一盅兩件，點一壺普洱，再叫蝦餃、燒賣同香煎蘿蔔糕。", "Zau1 mut6 zou2 soeng6 tung4 zoeng2 bui3 heoi3 caa4 lau4 jat1 zung1 loeng5 gin2, dim2 jat1 wu2 pou2 nei2, zoi3 giu3 haa1 gaau2, siu1 maai2 tung4 hoeng1 zin1 lo4 baak6 gou1.", "On weekend mornings, going with elders for tea and dim sum—a pot of pu-erh plus har gow, siu mai, and pan-fried turnip cake."],
          ["下午茶時間去茶餐廳，新鮮出爐嘅菠蘿油配一杯熱奶茶或者茶走，簡直係絕配！", "Haa6 zau3 caa4 si4 gaan3 heoi3 caa4 caan1 teng1, san1 sin1 ceot1 lou4 ge3 bo1 lo4 jau4 pui3 jat1 bui1 jit6 naai5 caa4 waak6 ze2 caa4 zau2, gaan2 zik6 hai6 zyut6 pui3!", "At afternoon tea time in a cha chaan teng, a freshly baked pineapple bun with butter paired with hot milk tea or condensed-milk tea is an unbeatable match!"],
          ["如果唔介意搭枱，茶餐廳出菜好快，食完乾炒牛河飲杯凍鹹檸七就夠晒滿足。", "Jyu4 gwo2 m4 gaai3 ji3 daap3 toi2, caa4 caan1 teng1 ceot1 coi3 hou2 faai3, sik6 jyun4 gon1 caau2 ngau4 ho2 jam2 bui1 dung3 haam4 ning4 cat1 zau6 gau3 saai3 mun5 zuk1.", "If you don't mind sharing a table, cha chaan teng food comes out super fast—a plate of beef hor fun with an iced salted lime 7-Up is completely satisfying."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Afternoon Tea at a Café",
        zh: "情景對話：茶餐廳下午茶",
        tip: "Recommend a classic dish and practise 搭枱 or 茶走!",
        teacher: "Have pairs role-play introducing a visiting friend to a traditional Hong Kong cha chaan teng.",
        prompt: ["Your Turn", "我推薦你試下……配……", "Ngo5 teoi1 zin3 nei5 si3 haa5... pui3...", "I recommend you try... paired with..."],
        items: [
          ["第一次嚟香港茶餐廳，餐牌咁多嘢揀，有乜嘢招牌菜推薦呀？", "Dai6 jat1 ci3 lai4 Hoeng1 gong2 caa4 caan1 teng1, caan1 paai2 gam3 do1 je5 gaan2, jau5 mat1 je5 ziu1 paai2 coi3 teoi1 zin3 aa3?", "It's my first time at a Hong Kong cafe—there's so much on the menu! What signature dishes do you recommend?", "A"],
          ["下午茶必試新鮮菠蘿油同西多士，外脆內軟好香牛油味！", "Haa6 zau3 caa4 bit1 si3 san1 sin1 bo1 lo4 jau4 tung4 sai1 do1 si2, ngoi6 ceoi3 noi6 jyun5 hou2 hoeng1 ngau4 jau4 mei6!", "For afternoon tea you must try a fresh pineapple bun with butter and French toast—crispy outside, soft inside, rich with butter!", "B"],
          ["聽落流晒口水！飲品方面呢？聽講奶茶好出名。", "Teng1 lok6 lau4 saai3 hau2 seoi2! Jam2 ban2 fong1 min6 ne1? Teng1 gong2 naai5 caa4 hou2 ceot1 meng2.", "That makes my mouth water! What about drinks? I heard the milk tea is famous.", "A"],
          ["一定要試絲襪奶茶或者茶走，鍾意凍飲可以試下紅豆冰或鹹檸七！", "Jat1 ding6 jiu3 si3 si1 mat6 naai5 caa4 waak6 ze2 caa4 zau2, zung1 ji3 dung3 jam2 ho2 ji5 si3 haa5 hung4 dau2 bing1 waak6 haam4 ning4 cat1!", "Definitely try silk-stocking milk tea or condensed-milk tea—or if you want something cold, try red bean ice or salted lime 7-Up!", "B"]
        ]
      }
    ]
  },
  {
    id: "extra-02",
    level: "extra",
    no: "02",
    title: "Festivals & Cultural Traditions",
    zh: "節日與傳統",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Festivals & Cultural Traditions",
        zh: "香港傳統節日精選",
        tip: "Today's goal: celebrate Hong Kong's biggest traditional festivals with authentic Cantonese greetings, foods, and customs!",
        teacher: "Highlight how Cantonese speakers exchange lucky four-character phrases (揮春/賀詞) during Lunar New Year.",
        items: []
      },
      {
        kind: "vocab",
        title: "Lunar New Year Greetings",
        zh: "新年賀詞",
        tip: "Say 恭喜發財 first, then add 身體健康 for elders or 心想事成 for friends!",
        teacher: "Have students practise pairing two greetings smoothly in one breath.",
        items: [
          ["恭喜發財", "gung1 hei2 faat3 coi4", "wishing you prosperity and wealth"],
          ["身體健康", "san1 tai2 gin6 hong1", "wishing you good health"],
          ["心想事成", "sam1 soeng2 si6 sing4", "may all your wishes come true"],
          ["龍馬精神", "lung4 maa5 zing1 san4", "wishing you boundless energy"]
        ]
      },
      {
        kind: "vocab",
        title: "Lunar New Year Customs",
        zh: "農曆新年習俗",
        tip: "In Hong Kong, married couples give 利是 (red packets) to unmarried friends, kids, and service staff!",
        teacher: "Explain that 年糕 sounds like 年高 (rising higher every year).",
        items: [
          ["逗利是", "dau6 lai6 si6", "receive red packets"],
          ["行花市", "haang4 faa1 si5", "stroll the Lunar New Year flower market"],
          ["團年飯", "tyun4 nin4 faan6", "New Year's Eve reunion dinner"],
          ["年糕", "nin4 gou1", "sweet glutinous rice cake (New Year cake)"]
        ]
      },
      {
        kind: "vocab",
        title: "Mid-Autumn & Dragon Boat",
        zh: "中秋節與端午節",
        tip: "During Mid-Autumn Festival, families eat 月餅, carry 燈籠, and admire the full moon together.",
        teacher: "Compare the two festivals: autumn moon-viewing vs. summer dragon boat races.",
        items: [
          ["中秋節", "zung1 cau1 zit3", "Mid-Autumn Festival"],
          ["月餅 / 燈籠", "jyut6 beng2 / dang1 lung4", "mooncake / lantern"],
          ["端午節", "dyun1 ng5 zit3", "Dragon Boat Festival"],
          ["糭 / 扒龍舟", "zung2 / paa4 lung4 zau1", "sticky rice dumpling / dragon boat racing"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Read with festive warmth and clear four-character phrase rhythm!",
        teacher: "Ask students which festival tradition they would most like to join in Hong Kong.",
        items: [
          ["年三十晚食完團年飯，好多香港家庭都會去維園行花市，買年花同迎新歲。", "Nin4 saam1 sap6 maan5 sik6 jyun4 tyun4 nin4 faan6, hou2 do1 Hoeng1 gong2 gaa1 ting4 dou1 wui5 heoi3 Wai4 jyun4 haang4 faa1 si5, maai5 nin4 faa1 tung4 jing4 san1 seoi3.", "After reunion dinner on New Year's Eve, many Hong Kong families go to Victoria Park to stroll the flower market, buy blossoms, and welcome the new year."],
          ["年初一見到親戚朋友，記得講聲恭喜發財、身體健康，仲可以開心逗利是！", "Nin4 co1 jat1 gin3 dou2 can1 cik1 pang4 jau5, gei3 dak1 gong2 seng1 gung1 hei2 faat3 coi4, san1 tai2 gin6 hong1, zung6 ho2 ji5 hoi1 sam1 dau6 lai6 si6!", "When you see relatives and friends on New Year's Day, remember to say 'Kung Hei Fat Choi' and 'good health'—and happily collect red packets!"],
          ["端午節可以去海邊睇扒龍舟同食糭，而中秋節就會一家人賞月、食月餅同玩燈籠。", "Dyun1 ng5 zit3 ho2 ji5 heoi3 hoi2 bin1 tai2 paa4 lung4 zau1 tung4 sik6 zung2, ji4 zung1 cau1 zit3 zau6 wui5 jat1 gaa1 jan4 soeng2 jyut6, sik6 jyut6 beng2 tung4 waan2 dang1 lung4.", "At Dragon Boat Festival you can watch dragon boat races by the sea and eat zongzi, while at Mid-Autumn Festival families gaze at the moon, eat mooncakes, and play with lanterns."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Lunar New Year Plans",
        zh: "情景對話：新年拜年",
        tip: "Use at least two lucky greetings and mention a festival food or custom!",
        teacher: "Have pairs role-play greeting a friend during Lunar New Year.",
        prompt: ["Your Turn", "恭喜發財！祝你……我今年會……", "Gung1 hei2 faat3 coi4! Zuk1 nei5... Ngo5 gam1 nin2 wui5...", "Happy New Year! Wishing you... This year I will..."],
        items: [
          ["恭喜發財！祝你新年快樂、身體健康、心想事成！", "Gung1 hei2 faat3 coi4! Zuk1 nei5 san1 nin4 faai3 lok6, san1 tai2 gin6 hong1, sam1 soeng2 si6 sing4!", "Happy New Year! Wishing you a joyful year, good health, and all your wishes come true!", "A"],
          ["多謝晒！祝你龍馬精神！你昨晚有冇去行花市呀？", "Do1 ze6 saai3! Zuk1 nei5 lung4 maa5 zing1 san4! Nei5 zok3 maan5 jau5 mou5 heoi3 haang4 faa1 si5 aa3?", "Thank you so much! Wishing you boundless energy! Did you go to the flower market last night?", "B"],
          ["有呀，食完團年飯就同屋企人去行，買咗好多桃花同年糕。", "Jau5 aa3, sik6 jyun4 tyun4 nin4 faan6 zau6 tung4 uk1 kei2 jan4 heoi3 haang4, maai5 zo2 hou2 do1 tou4 faa1 tung4 nin4 gou1.", "Yes! Right after reunion dinner I went with my family and bought lots of peach blossoms and New Year cake.", "A"],
          ["好熱鬧呀！聽日去長輩屋企拜年，仲有得逗利是添！", "Hou2 jit6 naau6 aa3! Ting1 jat6 heoi3 zoeng2 bui3 uk1 kei2 baai3 nin4, zung6 jau5 dak1 dau6 lai6 si6 tim1!", "So festive! Tomorrow when we visit elders for New Year greetings, we even get to collect red packets!", "B"]
        ]
      }
    ]
  },
  {
    id: "extra-03",
    level: "extra",
    no: "03",
    title: "Travel & Emergencies Survival",
    zh: "旅行與應急",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Travel & Emergencies Survival",
        zh: "香港出行與應急必備",
        tip: "Today's goal: navigate the MTR, taxis, hotels, directions, and unexpected pharmacy or clinic visits with confidence!",
        teacher: "Remind learners that 八達通 (Octopus card) works on almost all HK transit and convenience stores.",
        items: []
      },
      {
        kind: "vocab",
        title: "Airport & MTR",
        zh: "機場與港鐵",
        tip: "Listen for 轉線 (change lines) and check 幾多號出口 (which exit number) before leaving any MTR station!",
        teacher: "Practise asking: 請問點樣轉線？ and 邊個出口最近？",
        items: [
          ["港鐵 / 八達通", "Gong2 tit3 / baat3 daat6 tung1", "MTR / Octopus card"],
          ["轉線 / 出閘", "zyun3 sin3 / ceot1 zaap6", "change lines / exit the fare gate"],
          ["機場快線", "gei1 coeng4 faai3 sin3", "Airport Express"],
          ["幾多號出口", "gei2 do1 hou6 ceot1 hau2", "which exit number?"]
        ]
      },
      {
        kind: "vocab",
        title: "Taking a Taxi",
        zh: "搭的士",
        tip: "Say 唔該前面停 when you see your destination, or 有落 when riding a minibus!",
        teacher: "Note that HK taxis are colour-coded: red (urban), green (New Territories), blue (Lantau).",
        items: [
          ["的士 / 跳錶", "dik1 si2 / tiu3 biu1", "taxi / taxi meter"],
          ["唔該前面停", "m4 goi1 cin4 min6 ting4", "please stop ahead"],
          ["有落", "jau5 lok6", "getting off here! (minibus / stop call)"],
          ["過海隧道", "gwo3 hoi2 seoi6 dou6", "cross-harbour tunnel"]
        ]
      },
      {
        kind: "vocab",
        title: "Hotel & Asking Directions",
        zh: "酒店與問路",
        tip: "Start politely with 唔該，請問……點去？ before asking for left, right, or straight ahead.",
        teacher: "Drill 轉左 (turn left), 轉右 (turn right), and 一直行 (go straight).",
        items: [
          ["登記入住", "dang1 gei3 jap6 zyu6", "check in (at a hotel)"],
          ["請問……點去？", "cing2 man6 ... dim2 heoi3?", "excuse me, how do I get to...?"],
          ["轉左 / 轉右", "zyun3 zo2 / zyun3 jau6", "turn left / turn right"],
          ["一直行", "jat1 zik6 haang4", "walk straight ahead"]
        ]
      },
      {
        kind: "vocab",
        title: "Pharmacy & Emergencies",
        zh: "藥房與緊急求助",
        tip: "In Hong Kong, 999 is the emergency number for police, fire, and ambulance (白車).",
        teacher: "Teach 唔舒服 (unwell) as the most useful catch-all phrase at a pharmacy or clinic.",
        items: [
          ["唔舒服", "m4 syu1 fuk6", "feeling unwell"],
          ["藥房 / 診所", "joek6 fong4 / can2 so2", "pharmacy / clinic"],
          ["唔該幫幫忙", "m4 goi1 bong1 bong1 mong4", "please help me"],
          ["報警 / 叫白車", "bou3 ging2 / giu3 baak6 ce1", "call the police / call an ambulance"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Speak clearly and calmly—especially when giving taxi or emergency instructions!",
        teacher: "Have students read each scenario as if they are really talking to a driver or passer-by.",
        items: [
          ["落機之後買一張八達通，坐機場快線出市區再轉港鐵，好快就到酒店登記入住。", "Lok6 gei1 zi1 hau6 maai5 jat1 zoeng1 baat3 daat6 tung1, co5 gei1 coeng4 faai3 sin3 ceot1 si5 keoi1 zoi3 zyun3 Gong2 tit3, hou2 faai3 zau6 dou3 zau2 dim3 dang1 gei3 jap6 zyu6.", "After landing, buy an Octopus card, take the Airport Express into the city, then transfer to the MTR—you'll reach your hotel to check in quickly."],
          ["唔該師傅，行西區過海隧道去中環，到咗路口麻煩前面停。", "M4 goi1 si1 fu2, haang4 Sai1 keoi1 gwo3 hoi2 seoi6 dou6 heoi3 Zung1 waan4, dou3 zo2 lou6 hau2 maa4 faan4 cin4 min6 ting4.", "Excuse me driver, take the Western Harbour Crossing to Central, and when we reach the junction please stop ahead."],
          ["如果覺得唔舒服，可以去附近藥房買藥，或者去診所睇醫生；緊急情況就即刻報警或叫白車。", "Jyu4 gwo2 gok3 dak1 m4 syu1 fuk6, ho2 ji5 heoi3 fu6 gan6 joek6 fong4 maai5 joek6, waak6 ze2 heoi3 can2 so2 tai2 ji1 sang1; gan2 gap1 cing4 fong3 zau6 zik1 hak1 bou3 ging2 waak6 giu3 baak6 ce1.", "If you feel unwell, you can go to a nearby pharmacy for medicine or visit a clinic; in an emergency, call the police or an ambulance right away."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Asking Directions & Finding a Pharmacy",
        zh: "情景對話：問路去藥房",
        tip: "Ask politely with 唔該，請問 and confirm left/right turns!",
        teacher: "Have pairs role-play a traveller asking a local for directions to the nearest pharmacy.",
        prompt: ["Your Turn", "唔該，請問……點去？係咪一直行再轉……？", "M4 goi1, cing2 man6... dim2 heoi3? Hai6 mai6 jat1 zik6 haang4 zoi3 zyun3...?", "Excuse me, how do I get to...? Do I walk straight and turn...?"],
        items: [
          ["唔該幫幫忙，我有點唔舒服，請問附近邊度有藥房呀？", "M4 goi1 bong1 bong1 mong4, ngo5 jau5 dim2 m4 syu1 fuk6, cing2 man6 fu6 gan6 bin1 dou6 jau5 joek6 fong4 aa3?", "Please help me—I'm feeling a bit unwell. Excuse me, where is there a pharmacy nearby?", "A"],
          ["好近㗎咋！你由呢度一直行，到前面十字路口轉右就見到。", "Hou2 gan6 gaa3 zaa3! Nei5 jau4 ni1 dou6 jat1 zik6 haang4, dou3 cin4 min6 sap6 zi6 lou6 hau2 zyun3 jau6 zau6 gin3 dou2.", "It's very close! Walk straight from here, and turn right at the crossroads ahead—you'll see it.", "B"],
          ["唔該晒！另外我想問港鐵站係咪喺左邊嗰條街？", "M4 goi1 saai3! Ling6 ngoi6 ngo5 soeng2 man6 Gong2 tit3 zaam6 hai6 mai6 hai2 zo2 bin1 go2 tiu4 gaai1?", "Thank you so much! Also, is the MTR station on that street to the left?", "A"],
          ["係呀，轉左行兩分鐘就係B出口，好易搵！", "Hai6 aa3, zyun3 zo2 haang4 loeng5 fan1 zung1 zau6 hai6 B ceot1 hau2, hou2 ji6 wan2!", "Yes, turn left and walk two minutes to Exit B—very easy to find!", "B"]
        ]
      }
    ]
  },
  {
    id: "extra-04",
    level: "extra",
    no: "04",
    title: "Tongue Twisters & Tone Drills",
    zh: "繞口令與聲調練習",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Tongue Twisters & Tone Drills",
        zh: "粵語聲調與繞口令挑戰",
        tip: "Today's goal: sharpen your ear and tongue across all 6 Cantonese tones, crisp -p/-t/-k endings, gw/kw & n/l contrasts, and classic tongue twisters!",
        teacher: "Start slow and accurate, then speed up once every tone contour is clean.",
        items: []
      },
      {
        kind: "vocab",
        title: "6-Tone Minimal Pairs",
        zh: "六聲調對比練習",
        tip: "Chant 1-2-3-4-5-6 like a musical scale: high flat, rising, mid flat, low falling, low rising, low flat!",
        teacher: "Have students hold each pitch steadily on 詩史試時市事 and 分粉訓焚奮份.",
        items: [
          ["詩 / 史 / 試", "si1 / si2 / si3", "poem / history / try (tones 1, 2, 3)"],
          ["時 / 市 / 事", "si4 / si5 / si6", "time / market / matter (tones 4, 5, 6)"],
          ["分 / 粉 / 訓", "fan1 / fan2 / fan3", "divide / powder / sleep (tones 1, 2, 3)"],
          ["焚 / 奮 / 份", "fan4 / fan5 / fan6", "burn / strive / portion (tones 4, 5, 6)"]
        ]
      },
      {
        kind: "vocab",
        title: "Entering Tones (-p / -t / -k)",
        zh: "入聲韻尾 -p / -t / -k",
        tip: "Entering tones end with an unreleased stop—close your lips (-p), tongue tip (-t), or back of throat (-k) without puffing air!",
        teacher: "Check that students don't add an extra vowel after -p, -t, or -k.",
        items: [
          ["十 / 七 / 百", "sap6 / cat1 / baak3", "ten (-p) / seven (-t) / hundred (-k)"],
          ["食 / 色 / 適", "sik6 / sik1 / sik1", "eat / colour / suitable (tones 6, 1, 1)"],
          ["濕 / 失 / 塞", "sap1 / sat1 / sak1", "wet (-p) / lose (-t) / blocked (-k)"],
          ["集 / 實 / 賊", "zaap6 / sat6 / caak6", "collect (-p) / solid (-t) / thief (-k)"]
        ]
      },
      {
        kind: "vocab",
        title: "gw/kw & n/l Contrasts",
        zh: "gw/kw 與 n/l 聲母對比",
        tip: "Round your lips for gw-/kw- (廣 gwong2 vs 講 gong2), and touch the ridge behind your teeth cleanly for n- vs l-!",
        teacher: "Note that many HK speakers merge n- into l-, but keeping 你 nei5 distinct from 李 lei5 builds great clarity.",
        items: [
          ["廣 / 講", "gwong2 / gong2", "wide (gw-) / speak (g-)"],
          ["國 / 各", "gwok3 / gok3", "country (gw-) / each (g-)"],
          ["狂 / 抗", "kwong4 / kong3", "wild (kw-) / resist (k-)"],
          ["你 / 李", "nei5 / lei5", "you (n-) / Lee or plum (l-)"]
        ]
      },
      {
        kind: "vocab",
        title: "Classic Cantonese Tongue Twisters",
        zh: "經典粵語繞口令",
        tip: "Say each tongue twister three times in a row—accuracy first, speed second!",
        teacher: "Break 入實驗室撳緊急掣 into two halves: 入實驗室 + 撳緊急掣.",
        items: [
          ["入實驗室撳緊急掣", "jap6 sat6 jim6 sat1 gam6 gan2 gap1 zai3", "enter the lab and press the emergency button"],
          ["床腳撞牆角", "cong4 goek3 zong6 coeng4 gok3", "the bed leg bumps the wall corner"],
          ["郵差叔叔送信純熟迅速", "jau4 caai1 suk1 suk1 sung3 seon3 seon4 suk6 seon3 cuk1", "the postman delivers letters skillfully and swiftly"],
          ["掘橘掘桔骨", "gwat6 gwat1 gwat6 gat1 gwat1", "digging tangerines and digging tangerine pits"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Keep every tone and final stop crisp even in full sentences!",
        teacher: "Time students on the second and third sentences for fun—without sacrificing tone accuracy.",
        items: [
          ["詩史試時市事，六個聲調分明，讀準聲調先至唔會講錯意思。", "Si1 si2 si3 si4 si5 si6, luk6 go3 sing1 diu6 fan1 ming4, duk6 zeon2 sing1 diu6 sin1 zi3 m4 wui5 gong2 co3 ji3 si1.", "Poems, history, trying, time, market, matters—the six tones are distinct; pronouncing tones accurately keeps you from saying the wrong meaning."],
          ["郵差叔叔送信純熟迅速，入實驗室撳緊急掣之前記得睇清楚床腳撞牆角。", "Jau4 caai1 suk1 suk1 sung3 seon3 seon4 suk6 seon3 cuk1, jap6 sat6 jim6 sat1 gam6 gan2 gap1 zai3 zi1 cin4 gei3 dak1 tai2 cing1 co2 cong4 goek3 zong6 coeng4 gok3.", "Uncle Postman delivers mail skillfully and swiftly; before entering the lab to press the emergency button, watch out for the bed leg bumping the wall corner."],
          ["廣東話講求聲調同韻尾，分粉訓焚奮份同十七百都要咬字清楚。", "Gwong2 dung1 waa2 gong2 kau4 sing1 diu6 tung4 wan5 mei5, fan1 fan2 fan3 fan4 fan5 fan6 tung4 sap6 cat1 baak3 dou1 jiu3 ngaau5 zi6 cing1 co2.", "Cantonese emphasizes tones and final endings—both 'fan' across all six tones and 'ten, seven, hundred' need crisp articulation."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Tone & Tongue Twister Challenge",
        zh: "情景對話：聲調大挑戰",
        tip: "Challenge a partner with a minimal pair or tongue twister!",
        teacher: "Have pairs test each other on 詩史試時市事 and 入實驗室撳緊急掣.",
        prompt: ["Your Turn", "你試下連續讀三次：……", "Nei5 si3 haa5 lin4 zuk6 duk6 saam1 ci3: ...", "Try reading this three times in a row: ..."],
        items: [
          ["今日不如玩粵語聲調挑戰！你可唔可以順住讀出「詩史試時市事」？", "Gam1 jat6 bat1 jyu4 waan2 Jyut6 jyu5 sing1 diu6 tiu1 zin3! Nei5 ho2 m4 ho2 ji5 seon6 zyu6 duk6 ceot1 'si1 si2 si3 si4 si5 si6'?", "Let's play a Cantonese tone challenge today! Can you read 'si1 si2 si3 si4 si5 si6' in order?", "A"],
          ["好呀！詩、史、試、時、市、事！六個聲調我都分得好清楚！", "Hou2 aa3! Si1, si2, si3, si4, si5, si6! Luk6 go3 sing1 diu6 ngo5 dou1 fan1 dak1 hou2 cing1 co2!", "Sure! Poem, history, try, time, market, matter! I can distinguish all six tones clearly!", "B"],
          ["好勁喎！咁再難啲：試下快讀「入實驗室撳緊急掣」同「床腳撞牆角」！", "Hou2 ging6 wo3! Gam2 zoi3 naan4 di1: si3 haa5 faai3 duk6 'jap6 sat6 jim6 sat1 gam6 gan2 gap1 zai3' tung4 'cong4 goek3 zong6 coeng4 gok3'!", "Impressive! Then something harder: try saying 'enter the lab and press the emergency button' and 'bed leg bumps wall corner' fast!", "A"],
          ["入實驗室撳緊急掣、床腳撞牆角——哎呀，講到最後差啲打蹻呀！", "Jap6 sat6 jim6 sat1 gam6 gan2 gap1 zai3, cong4 goek3 zong6 coeng4 gok3—ai1 jaa3, gong2 dou3 zeoi3 hau6 caa1 di1 daa2 kik1 aa3!", "Enter the lab and press the emergency button, bed leg bumps wall corner—whoops, I almost tripped over my tongue at the end!", "B"]
        ]
      }
    ]
  },
  {
    id: "extra-05",
    level: "extra",
    no: "05",
    title: "Polite Etiquette & Workplace Softeners",
    zh: "禮貌用語與職場",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Polite Etiquette & Workplace Softeners",
        zh: "地道禮貌與職場軟化語氣",
        tip: "Today's goal: sound naturally polite and considerate in daily Hong Kong life and workplace conversations!",
        teacher: "Clarify the golden rule: 唔該 for actions/services/excuse me; 多謝 for gifts, compliments, or big favours.",
        items: []
      },
      {
        kind: "vocab",
        title: "Everyday Courtesy",
        zh: "日常禮貌用語",
        tip: "Adding 晒 (saai3) at the end—like 唔該晒 or 麻煩晒—makes your gratitude feel extra warm!",
        teacher: "Give examples of when to use 唔該 vs. 多謝.",
        items: [
          ["唔該", "m4 goi1", "thank you (for a service) / excuse me"],
          ["多謝", "do1 ze6", "thank you (for a gift or compliment)"],
          ["唔好意思", "m4 hou2 ji3 si1", "excuse me / sorry to bother you"],
          ["麻煩晒", "maa4 faan4 saai3", "sorry for the trouble / thanks so much"]
        ]
      },
      {
        kind: "vocab",
        title: "Workplace Appreciation",
        zh: "職場溝通與感謝",
        tip: "Say 辛苦晒 to colleagues at the end of a long shift or big project—it's the most appreciated HK office phrase!",
        teacher: "Have students practise introducing themselves to a new team using 請多指教.",
        items: [
          ["辛苦晒", "san1 fu2 saai3", "thank you for your hard work"],
          ["多多關照", "do1 do1 gwaan1 ziu3", "please look after me / guide me"],
          ["請多指教", "cing2 do1 zi2 gaau3", "please share your advice"],
          ["冇問題", "mou5 man6 tai4", "no problem"]
        ]
      },
      {
        kind: "vocab",
        title: "Gentle Softeners",
        zh: "委婉緩衝語氣",
        tip: "Adding 先 (sin1) softens requests and gives everyone breathing room—like 等陣先 (wait a sec first) or 睇下點先 (let's see first)!",
        teacher: "Demonstrate how tone of voice makes 慢慢嚟 sound warm and reassuring.",
        items: [
          ["唔該借借", "m4 goi1 ze3 ze3", "excuse me, coming through"],
          ["等陣先", "dang2 zan6 sin1", "wait a moment first"],
          ["睇下點先", "tai2 haa5 dim2 sin1", "let's see how it goes first"],
          ["慢慢嚟", "maan6 maan2 lei4", "take your time / no rush"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Keep your tone warm, unhurried, and respectful!",
        teacher: "Ask students which softener they can start using immediately at work or in shops.",
        items: [
          ["第一日返新工，記得同同事講聲「請多指教、多多關照」，人哋幫完你手就講「唔該晒、麻煩晒」。", "Dai6 jat1 jat6 faan1 san1 gung1, gei3 dak1 tung4 tung4 si6 gong2 seng1 'cing2 do1 zi2 gaau3, do1 do1 gwaan1 ziu3', jan4 dei6 bong1 jyun4 nei5 sau2 zau6 gong2 'm4 goi1 saai3, maa4 faan4 saai3'.", "On your first day at a new job, remember to tell colleagues 'please guide me and look after me', and when someone helps you, say 'thank you so much, sorry for the trouble'."],
          ["喺繁忙時間行街或者搭地鐵，想行過前面可以禮貌講句「唔好意思，唔該借借」。", "Hai2 faan4 mong4 si4 gaan3 haang4 gaai1 waak6 ze2 daap3 dei6 tit3, soeng2 haang4 gwo3 cin4 min6 ho2 ji5 lai5 maau6 gong2 geoi3 'm4 hou2 ji3 si1, m4 goi1 ze3 ze3'.", "When walking or taking the MTR during rush hour, if you need to squeeze past, you can politely say 'excuse me, coming through'."],
          ["老細問進度點樣，你可以答：「等陣先，我哋睇下點先，不過唔使急，慢慢嚟，冇問題嘅。」", "Lou5 sai3 man6 zeon3 dou6 dim2 joeng6, nei5 ho2 ji5 daap3: 'Dang2 zan6 sin1, ngo5 dei6 tai2 haa5 dim2 sin1, bat1 gwo3 m4 sai2 gap1, maan6 maan2 lei4, mou5 man6 tai4 ge3.'", "When the boss asks how progress is going, you can reply: 'One moment first, let's see how things look, but no need to rush—take it steady, no problem.'"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: First Day & Teamwork",
        zh: "情景對話：職場新同事",
        tip: "Practise both polite requests and warm workplace responses!",
        teacher: "Have pairs role-play a new colleague asking for help and receiving a supportive reply.",
        prompt: ["Your Turn", "唔好意思，麻煩晒你…… / 冇問題，辛苦晒！", "M4 hou2 ji3 si1, maa4 faan4 saai3 nei5... / Mou5 man6 tai4, san1 fu2 saai3!", "Excuse me, sorry to trouble you... / No problem, thanks for your hard work!"],
        items: [
          ["大家好，我係新嚟嘅同事，以後請多指教、多多關照！", "Daai6 gaa1 hou2, ngo5 hai6 san1 lai4 ge3 tung4 si6, ji5 hau6 cing2 do1 zi2 gaau3, do1 do1 gwaan1 ziu3!", "Hello everyone, I'm the new colleague—please guide me and look after me from now on!", "A"],
          ["歡迎歡迎！有咩唔明隨時問我，慢慢嚟唔使急。", "Fun1 jing4 fun1 jing4! Jau5 me1 m4 ming4 ceoi4 si4 man6 ngo5, maan6 maan2 lei4 m4 sai2 gap1.", "Welcome! If there's anything you're unsure about, ask me anytime—take your time, no rush.", "B"],
          ["唔好意思，份報告可唔可以等陣先交？我想再睇下點先。", "M4 hou2 ji3 si1, fan6 bou3 gou3 ho2 m4 ho2 ji5 dang2 zan6 sin1 gaau1? Ngo5 soeng2 zoi3 tai2 haa5 dim2 sin1.", "Excuse me, could I hand in the report in a little bit? I'd like to review how it looks first.", "A"],
          ["冇問題！做完再同我講就得，今日辛苦晒你喇！", "Mou5 man6 tai4! Zou6 jyun4 zoi3 tung4 ngo5 gong2 zau6 dak1, gam1 jat6 san1 fu2 saai3 nei5 laa3!", "No problem! Just let me know once you're done—thanks for your hard work today!", "B"]
        ]
      }
    ]
  },
  {
    id: "extra-06",
    level: "extra",
    no: "06",
    title: "Real-Life Responses & HK Slang",
    zh: "地道回應與港式潮語",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Real-Life Responses & HK Slang",
        zh: "港式日常反應與潮語",
        tip: "Today's goal: react naturally like a Hong Konger with authentic everyday responses, casual shrugs, and popular HK slang!",
        teacher: "Remind learners that sentence-final particles (咩, 㗎, 掛, 啦) carry all the emotion!",
        items: []
      },
      {
        kind: "vocab",
        title: "Everyday Reactions",
        zh: "自然反應",
        tip: "Notice the rising surprise in 係咩？ (really?), 真係㗎？ (for real?), and 唔係掛？ (no way!).",
        teacher: "Have students exaggerate the surprised vs. relieved intonation on 搞掂！",
        items: [
          ["係咩？", "hai6 me1?", "oh really? / is that so?"],
          ["真係㗎？", "zan1 hai6 gaa3?", "for real? / seriously?"],
          ["唔係掛？", "m4 hai6 gwaa3?", "no way! / you're kidding?"],
          ["搞掂！", "gaau2 dim6!", "all sorted! / done!"]
        ]
      },
      {
        kind: "vocab",
        title: "Casual Agreeing & Shrugging",
        zh: "隨意回應",
        tip: "冇所謂 is your go-to easygoing answer when friends ask where to eat!",
        teacher: "Contrast 應該係 (probably yes) with 睇情況 (depends).",
        items: [
          ["冇所謂", "mou5 so2 wai6", "I don't mind / either way is fine"],
          ["睇情況", "tai2 cing4 fong3", "depends on the situation"],
          ["應該係", "jing1 goi1 hai6", "I think so / probably"],
          ["算啦", "syun3 laa1", "never mind / forget it"]
        ]
      },
      {
        kind: "vocab",
        title: "Popular HK Expressions",
        zh: "常用港式潮語",
        tip: "hea (he3) is one of Hong Kong's most iconic words—chilling out, lazing around, or taking it super easy!",
        teacher: "Explain that 好正 works for food, music, movies, and great plans alike.",
        items: [
          ["好正", "hou2 zeng3", "awesome / super good"],
          ["勁呀", "ging6 aa3", "impressive! / amazing!"],
          ["笑死", "siu3 sei2", "hilarious / dying of laughter"],
          ["hea", "he3", "chill / laze around / slack off"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "閱讀流利度練習",
        tip: "Deliver these with relaxed, expressive Hong Kong conversational energy!",
        teacher: "Have students act out the reactions rather than reading flatly.",
        items: [
          ["「你聽日真係唔使返工？」——「係咩？冇理由呀！唔係掛，原來係公眾假期，真係好正！」", "'Nei5 ting1 jat6 zan1 hai6 m4 sai2 faan1 gung1?' — 'Hai6 me1? Mou5 lei5 jau4 aa3! M4 hai6 gwaa3, jyun4 loi4 hai6 gung1 zung3 gaa3 kei4, zan1 hai6 hou2 zeng3!'", "'You really don't have to work tomorrow?' — 'Oh really? No way! You're kidding—it's actually a public holiday? Awesome!'"],
          ["今晚食邊間餐廳我冇所謂，睇情況再決定啦；如果間鋪太多人排隊就算啦。", "Gam1 maan5 sik6 bin1 gaan1 caan1 teng1 ngo5 mou5 so2 wai6, tai2 cing4 fong3 zoi3 kyut3 ding6 laa1; jyu4 gwo2 gaan1 pou3 taai3 do1 jan4 paai4 deoi2 zau6 syun3 laa1.", "I don't mind which restaurant we eat at tonight—let's decide depending on the situation; if the queue is too long, forget it."],
          ["搞掂晒啲功課之後，週末最啱約埋朋友去café hea下、傾下計，笑死我喇！", "Gaau2 dim6 saai3 di1 gung1 fo3 zi1 hau6, zau1 mut6 zeoi3 ngaam1 joek3 maai4 pang4 jau5 heoi3 café he3 haa5, king1 haa5 gai2, siu3 sei2 ngo5 laa3!", "Once all the homework is sorted, the weekend is perfect for meeting friends to chill at a café and chat—I'm dying of laughter!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Weekend Plans with Friends",
        zh: "情景對話：週末hea下",
        tip: "React naturally with 係咩, 冇所謂, 好正, or hea!",
        teacher: "Have pairs improvise a casual chat about weekend plans using at least three slang/reaction phrases.",
        prompt: ["Your Turn", "真係㗎？我冇所謂呀，不如去……hea下！", "Zan1 hai6 gaa3? Ngo5 mou5 so2 wai6 aa3, bat1 jyu4 heoi3... he3 haa5!", "For real? I don't mind—how about we go... and chill!"],
        items: [
          ["我啱啱搞掂晒成個星期嘅project，終於可以放假喇！", "Ngo5 ngaam1 ngaam1 gaau2 dim6 saai3 seng4 go3 sing1 kei4 ge3 project, zung1 jyu1 ho2 ji5 fong3 gaa3 laa3!", "I just finished the whole week's project—finally time for a break!", "A"],
          ["勁呀！咁快手？你週末打算做咩呀？", "Ging6 aa3! Gam3 faai3 sau2? Nei5 zau1 mut6 daa2 syun3 zou6 me1 aa3?", "Amazing! That fast? What are you planning to do this weekend?", "B"],
          ["應該係去海邊hea下或者飲咖啡，你去唔去呀？", "Jing1 goi1 hai6 heoi3 hoi2 bin1 he3 haa5 waak6 ze2 jam2 gaa3 fe1, nei5 heoi3 m4 heoi3 aa3?", "Probably going to chill by the waterfront or grab coffee—want to come?", "A"],
          ["好正喎！我去邊都冇所謂，睇情況再約時間啦！", "Hou2 zeng3 wo3! Ngo5 heoi3 bin1 dou1 mou5 so2 wai6, tai2 cing4 fong3 zoi3 joek3 si4 gaan3 laa1!", "Sounds awesome! I don't mind where we go—let's see how things look and set a time!", "B"]
        ]
      }
    ]
  }
];
