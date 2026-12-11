/* N1Cantonese — paper library data.
   Section types: tone, match, fill, translate, grid, reading
   18 printable Cantonese worksheets (Traditional Chinese + Jyutping). */
window.PAPERS = [
  {
    id: "jyutping-initials-finals",
    no: "01",
    title: "Jyutping Initials & Finals",
    zh: "粵拼聲母同韻母",
    level: "Beginner",
    skill: "Pronunciation",
    minutes: 15,
    eyebrow: "Paper 01 · Beginner · Pronunciation · 15 min",
    summary: "Practise tricky Cantonese initials (gw, kw, ng, j, z, c) and finals (aa vs a, oe/eo, yu, -p/-t/-k, syllabic m/ng).",
    sections: [
      {
        type: "tone",
        title: "Build the syllable",
        instructions: "Combine the Jyutping initial, final, and tone into a Cantonese word.",
        items: [
          { q: "b + aa + 1 (father)", a: "爸", aPy: "baa1", aEn: "baa1 · father" },
          { q: "g + w + ok + 3 (country)", a: "國", aPy: "gwok3", aEn: "gwok3 · country" },
          { q: "k + w + an + 4 (group / skirt)", a: "群", aPy: "kwan4", aEn: "kwan4 · group" },
          { q: "j + at + 1 (one — j sounds like y in yes)", a: "一", aPy: "jat1", aEn: "jat1 · one" },
          { q: "ng + o + 5 (I / me)", a: "我", aPy: "ngo5", aEn: "ngo5 · I / me" },
          { q: "h + eoi + 3 (to go)", a: "去", aPy: "heoi3", aEn: "heoi3 · to go" },
          { q: "j + yu + 4 (fish)", a: "魚", aPy: "jyu4", aEn: "jyu4 · fish" },
          { q: "c + aa + 4 (tea — strong puff of air)", a: "茶", aPy: "caa4", aEn: "caa4 · tea" }
        ]
      },
      {
        type: "match",
        title: "Match each key sound to its pronunciation guide",
        instructions: "Write the letter of the matching English description next to each Cantonese word.",
        items: [
          { zh: "花", py: "faa1", a: "flower (long open 'ah' aa)" },
          { zh: "心", py: "sam1", a: "heart (short clipped 'uh' a + -m)" },
          { zh: "唔", py: "m4", a: "not (syllabic nasal hum 'mmm')" },
          { zh: "五", py: "ng5", a: "five (syllabic nasal hum 'nggg')" },
          { zh: "想", py: "soeng2", a: "to want / think (rounded front 'oe')" },
          { zh: "月", py: "jyut6", a: "month (rounded 'yu' + unreleased -t)" },
          { zh: "早", py: "zou2", a: "early (unaspirated 'dz' initial z)" },
          { zh: "百", py: "baak3", a: "hundred (long 'aa' + silent stop -k)" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences with core initials & finals",
        instructions: "Fill each gap with the best word from the box. Each word is used once.",
        bank: ["唔", "去", "我", "飲", "一", "魚"],
        items: [
          { zh: "___叫陳小明。", py: "___ giu3 Can4 Siu2 Ming4.", a: "我", aPy: "ngo5", aEn: "I / me" },
          { zh: "我___食肉，鍾意食菜。", py: "Ngo5 ___ sik6 juk6, zung1 ji3 sik6 coi3.", a: "唔", aPy: "m4", aEn: "not" },
          { zh: "聽日我___香港公園。", py: "Ting1 jat6 ngo5 ___ Hoeng1 Gong2 Gung1 Jyun2.", a: "去", aPy: "heoi3", aEn: "to go" },
          { zh: "請給我___杯熱水。", py: "Cing2 kap1 ngo5 ___ bui1 jit6 seoi2.", a: "一", aPy: "jat1", aEn: "one" },
          { zh: "爸爸朝早鍾意___茶。", py: "Baa4 baa1 ziu1 zou2 zung1 ji3 ___ caa4.", a: "飲", aPy: "jam2", aEn: "to drink" },
          { zh: "呢條___好新鮮。", py: "Ni1 tiu4 ___ hou2 san1 sin1.", a: "魚", aPy: "jyu4", aEn: "fish" }
        ]
      }
    ]
  },
  {
    id: "cantonese-tones",
    no: "02",
    title: "The 6 Cantonese Tones",
    zh: "六聲",
    level: "Beginner",
    skill: "Pronunciation",
    minutes: 15,
    eyebrow: "Paper 02 · Beginner · Pronunciation · 15 min",
    summary: "Master the 6 Cantonese pitch contours (high flat, high rising, mid flat, low falling, low rising, low flat) and tone minimal pairs.",
    sections: [
      {
        type: "match",
        title: "Match the 6 tones of 'si'",
        instructions: "Write the letter of the correct tone contour and English meaning next to each character.",
        items: [
          { zh: "詩", py: "si1", a: "Tone 1 · high flat (55) — poem" },
          { zh: "史", py: "si2", a: "Tone 2 · high rising (25) — history" },
          { zh: "試", py: "si3", a: "Tone 3 · mid flat (33) — to try" },
          { zh: "時", py: "si4", a: "Tone 4 · low falling (21) — time" },
          { zh: "市", py: "si5", a: "Tone 5 · low rising (23) — market / city" },
          { zh: "事", py: "si6", a: "Tone 6 · low flat (22) — matter / affair" }
        ]
      },
      {
        type: "tone",
        title: "Identify the character from its tone contour",
        instructions: "Write the Cantonese character and Jyutping that matches each syllable, tone, and meaning.",
        items: [
          { q: "fan + Tone 1 (high flat 55) — minute", a: "分", aPy: "fan1", aEn: "fan1 · Tone 1 (55) — minute" },
          { q: "fan + Tone 3 (mid flat 33) — to sleep", a: "瞓", aPy: "fan3", aEn: "fan3 · Tone 3 (33) — to sleep" },
          { q: "maai + Tone 5 (low rising 23) — to buy", a: "買", aPy: "maai5", aEn: "maai5 · Tone 5 (23) — to buy" },
          { q: "maai + Tone 6 (low flat 22) — to sell", a: "賣", aPy: "maai6", aEn: "maai6 · Tone 6 (22) — to sell" },
          { q: "tong + Tone 1 (high flat 55) — soup", a: "湯", aPy: "tong1", aEn: "tong1 · Tone 1 (55) — soup" },
          { q: "tong + Tone 2 (high rising 25) — sugar / candy", a: "糖", aPy: "tong2", aEn: "tong2 · Tone 2 (25) — sugar / candy" }
        ]
      },
      {
        type: "fill",
        title: "Tone minimal pairs in context",
        instructions: "Choose the character with the right tone to complete each sentence.",
        bank: ["買", "賣", "湯", "糖", "問", "蚊"],
        items: [
          { zh: "我想去街市___啲新鮮水果。", py: "Ngo5 soeng2 heoi3 gaai1 si5 ___ di1 san1 sin1 seoi2 gwo2.", a: "買", aPy: "maai5", aEn: "to buy (tone 5)" },
          { zh: "呢間舖頭專門___傳統蛋撻。", py: "Ni1 gaan1 pou3 tau2 zyun1 mun4 ___ cyun4 tung2 daan6 taat1.", a: "賣", aPy: "maai6", aEn: "to sell (tone 6)" },
          { zh: "晚飯有好好飲嘅老火___。", py: "Maan5 faan6 jau5 hou2 hou2 jam2 ge3 lou5 fo2 ___.", a: "湯", aPy: "tong1", aEn: "soup (tone 1)" },
          { zh: "呢杯咖啡我唔落___，多謝。", py: "Ni1 bui1 gaa3 fe1 ngo5 m4 lok6 ___, do1 ze6.", a: "糖", aPy: "tong2", aEn: "sugar (tone 2)" },
          { zh: "唔該，我想___吓洗手間喺邊度？", py: "M4 goi1, ngo5 soeng2 ___ haa5 sai2 sau2 gaan1 hai2 bin1 dou6?", a: "問", aPy: "man6", aEn: "to ask (tone 6)" },
          { zh: "一碗雲吞麵四十___。", py: "Jat1 wun2 wan4 tan1 min6 sei3 sap6 ___.", a: "蚊", aPy: "man1", aEn: "Hong Kong dollar (tone 1)" }
        ]
      }
    ]
  },
  {
    id: "traditional-strokes",
    no: "03",
    title: "Traditional Character Strokes",
    zh: "繁體字筆畫練習",
    level: "Beginner",
    skill: "Writing",
    minutes: 25,
    eyebrow: "Paper 03 · Beginner · Writing · 25 min",
    summary: "Trace and copy ten foundational Traditional Chinese characters in 田字格 grids, with Cantonese Jyutping, stroke counts, and meanings.",
    sections: [
      {
        type: "grid",
        title: "Trace, then write",
        instructions: "Trace the grey characters, then write each Traditional character on your own in the empty boxes. Follow standard stroke order.",
        items: [
          { zh: "人", py: "jan4", en: "person", strokes: 2 },
          { zh: "口", py: "hau2", en: "mouth", strokes: 3 },
          { zh: "大", py: "daai6", en: "big", strokes: 3 },
          { zh: "水", py: "seoi2", en: "water", strokes: 4 },
          { zh: "中", py: "zung1", en: "middle", strokes: 4 },
          { zh: "好", py: "hou2", en: "good", strokes: 6 },
          { zh: "你", py: "nei5", en: "you", strokes: 7 },
          { zh: "我", py: "ngo5", en: "I, me", strokes: 7 },
          { zh: "東", py: "dung1", en: "east", strokes: 8 },
          { zh: "國", py: "gwok3", en: "country", strokes: 11 }
        ]
      }
    ]
  },
  {
    id: "greetings-pronouns-particles",
    no: "04",
    title: "Greetings, Pronouns & Particles",
    zh: "問候、代詞同核心語氣詞",
    level: "Level 1",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 04 · Level 1 · Vocabulary · 20 min",
    summary: "Match everyday Cantonese greetings and plural pronouns, then practise 係, 唔係, 冇, 咗, 喺, and 嘅 in context.",
    sections: [
      {
        type: "match",
        title: "Match the Cantonese greeting or pronoun to its meaning",
        instructions: "Write the letter of the correct English meaning next to each phrase.",
        items: [
          { zh: "早晨", py: "zou2 san4", a: "Good morning" },
          { zh: "唔該", py: "m4 goi1", a: "Please / Thank you (for a service) / Excuse me" },
          { zh: "多謝", py: "do1 ze6", a: "Thank you (for a gift or favour)" },
          { zh: "對唔住", py: "deoi3 m4 zyu6", a: "Sorry" },
          { zh: "唔緊要", py: "m4 gan2 jiu3", a: "It doesn't matter / Never mind" },
          { zh: "早唞", py: "zou2 tau2", a: "Good night" },
          { zh: "我哋", py: "ngo5 dei6", a: "we / us" },
          { zh: "佢哋", py: "keoi5 dei6", a: "they / them" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences with 係, 唔係, 冇, 咗, 喺, or 嘅",
        instructions: "Fill each gap with the best word from the box. Each word is used once.",
        bank: ["係", "唔係", "冇", "咗", "喺", "嘅"],
        items: [
          { zh: "我___香港人，喺九龍出世。", py: "Ngo5 ___ Hoeng1 Gong2 jan4, hai2 Gau2 Lung4 ceot1 sai3.", a: "係", aPy: "hai6", aEn: "to be" },
          { zh: "佢___老師，佢係醫生。", py: "Keoi5 ___ lou5 si1, keoi5 hai6 ji1 sang1.", a: "唔係", aPy: "m4 hai6", aEn: "to not be" },
          { zh: "我今日___時間，唔可以去睇戲。", py: "Ngo5 gam1 jat6 ___ si4 gaan3, m4 ho2 ji5 heoi3 tai2 hei3.", a: "冇", aPy: "mou5", aEn: "to not have" },
          { zh: "我朝早飲___兩杯水。", py: "Ngo5 ziu1 zou2 jam2 ___ loeng5 bui1 seoi2.", a: "咗", aPy: "zo2", aEn: "completed action particle" },
          { zh: "哥哥而家___公司做嘢。", py: "Go4 go1 ji4 gaa1 ___ gung1 si1 zou6 je5.", a: "喺", aPy: "hai2", aEn: "to be at / in" },
          { zh: "呢本係我___中文書。", py: "Ni1 bun2 hai6 ngo5 ___ Zung1 Man2 syu1.", a: "嘅", aPy: "ge3", aEn: "possessive particle ('s / of)" }
        ]
      }
    ]
  },
  {
    id: "numbers-time-measure-words",
    no: "05",
    title: "Numbers, Time & Measure Words",
    zh: "數字、時間同量詞",
    level: "Level 1",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 05 · Level 1 · Vocabulary · 20 min",
    summary: "Tell the time in Cantonese (點, 半, 個字), pair nouns with the right measure words, and translate everyday quantity phrases.",
    sections: [
      {
        type: "match",
        title: "Match the time or quantity expression to its meaning",
        instructions: "Write the letter of the correct English meaning next to each Cantonese phrase.",
        items: [
          { zh: "兩點半", py: "loeng5 dim2 bun3", a: "2:30 (half past two)" },
          { zh: "三個字", py: "saam1 go3 zi6", a: "15 minutes (3 clock units of 5 min)" },
          { zh: "一個鐘", py: "jat1 go3 zung1", a: "one hour" },
          { zh: "星期日", py: "sing1 kei4 jat6", a: "Sunday" },
          { zh: "五十蚊", py: "ng5 sap6 man1", a: "fifty dollars" },
          { zh: "兩位", py: "loeng5 wai2", a: "two people (polite, e.g. at a restaurant)" }
        ]
      },
      {
        type: "fill",
        title: "Choose the right measure word",
        instructions: "Fill each gap with a measure word from the box. Each word is used once.",
        bank: ["個", "隻", "本", "杯", "張", "條"],
        items: [
          { zh: "我有兩___好朋友。", py: "Ngo5 jau5 loeng5 ___ hou2 pang4 jau5.", a: "個", aPy: "go3", aEn: "general classifier (people, objects)" },
          { zh: "屋企養咗一___好可愛嘅貓。", py: "Uk1 kei2 joeng5 zo2 jat1 ___ hou2 ho2 oi3 ge3 maau1.", a: "隻", aPy: "zek3", aEn: "classifier for animals" },
          { zh: "檯面有三___粵語書。", py: "Toi2 min2 jau5 saam1 ___ Jyut6 Jyu5 syu1.", a: "本", aPy: "bun2", aEn: "classifier for books" },
          { zh: "唔該畀一___熱奶茶我。", py: "M4 goi1 bei2 jat1 ___ jit6 naai5 caa4 ngo5.", a: "杯", aPy: "bui1", aEn: "cup / glass (drinks)" },
          { zh: "請問四___紙幾多錢？", py: "Cing2 man6 sei3 ___ zi2 gei2 do1 cin2?", a: "張", aPy: "zoeng1", aEn: "classifier for flat objects (paper, tables)" },
          { zh: "爸爸買咗兩___魚返嚟煮飯。", py: "Baa4 baa1 maai5 zo2 loeng5 ___ jyu4 faan1 lei4 zyu2 faan6.", a: "條", aPy: "tiu4", aEn: "classifier for long, narrow things (fish, roads)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Cantonese",
        instructions: "Write your answer in Traditional Chinese characters (use 兩 before measure words and 點).",
        items: [
          { q: "What time is it now?", a: "而家幾點？", aPy: "Ji4 gaa1 gei2 dim2?", aEn: "What time is it now?" },
          { q: "It is half past four.", a: "四點半。", aPy: "Sei3 dim2 bun3.", aEn: "Half past four." },
          { q: "two books", a: "兩本書", aPy: "loeng5 bun2 syu1", aEn: "two books" },
          { q: "ten dollars", a: "十蚊", aPy: "sap6 man1", aEn: "ten dollars" },
          { q: "five cups of water", a: "五杯水", aPy: "ng5 bui1 seoi2", aEn: "five cups of water" }
        ]
      }
    ]
  },
  {
    id: "reading-daily-routine",
    no: "06",
    title: "Reading: My Daily Routine",
    zh: "我的每一日",
    level: "Level 1",
    skill: "Reading",
    minutes: 20,
    eyebrow: "Paper 06 · Level 1 · Reading · 20 min",
    summary: "Read a short Level 1 passage about a student's daily routine in Hong Kong and answer four comprehension questions in Cantonese.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        instructions: "Read the passage carefully, then answer each question in Cantonese.",
        passage: "我叫阿文，今年二十歲，係大學生。我每日朝早七點半起身，食完早餐就搭港鐵返學。中午我同朋友喺學校餐廳食飯。下晝四點放學，有時我會去圖書館睇書，有時去公園做運動。夜晚七點我返屋企同屋企人一齊食晚飯，十一點半瞓覺。",
        pinyin: "Ngo5 giu3 Aa3 Man4, gam1 nin2 ji6 sap6 seoi3, hai6 daai6 hok6 saang1. Ngo5 mui5 jat6 ziu1 zou2 cat1 dim2 bun3 hei2 san1, sik6 jyun4 zou2 caan1 zau6 daap3 gong2 tit3 faan1 hok6. Zung1 ng5 ngo5 tung4 pang4 jau5 hai2 hok6 haau6 caan1 teng1 sik6 faan6. Haa6 zau3 sei3 dim2 fong3 hok6, jau5 si4 ngo5 wui5 heoi3 tou4 syu1 gun2 tai2 syu1, jau5 si4 heoi3 gung1 jyun2 zou6 wan6 dung6. Je6 maan5 cat1 dim2 ngo5 faan1 uk1 kei2 tung4 uk1 kei2 jan4 jat1 cai4 sik6 maan5 faan6, sap6 jat1 dim2 bun3 fan3 gaau3.",
        items: [
          { q: "阿文每日幾點起身？", py: "Aa3 Man4 mui5 jat6 gei2 dim2 hei2 san1?", a: "佢每日朝早七點半起身。", aPy: "Keoi5 mui5 jat6 ziu1 zou2 cat1 dim2 bun3 hei2 san1.", aEn: "He gets up at 7:30 every morning." },
          { q: "阿文搭乜嘢車返學？", py: "Aa3 Man4 daap3 mat1 je5 ce1 faan1 hok6?", a: "佢搭港鐵返學。", aPy: "Keoi5 daap3 gong2 tit3 faan1 hok6.", aEn: "He takes the MTR to school." },
          { q: "四點放學之後，佢有時去邊度睇書？", py: "Sei3 dim2 fong3 hok6 zi1 hau6, keoi5 jau5 si4 heoi3 bin1 dou6 tai2 syu1?", a: "佢有時去圖書館睇書。", aPy: "Keoi5 jau5 si4 heoi3 tou4 syu1 gun2 tai2 syu1.", aEn: "He sometimes goes to the library to read." },
          { q: "夜晚佢同邊個一齊食晚飯？", py: "Je6 maan5 keoi5 tung4 bin1 go3 jat1 cai4 sik6 maan5 faan6?", a: "佢同屋企人一齊食晚飯。", aPy: "Keoi5 tung4 uk1 kei2 jan4 jat1 cai4 sik6 maan5 faan6.", aEn: "He eats dinner together with his family." }
        ]
      }
    ]
  },
  {
    id: "dim-sum-cha-chaan-teng",
    no: "07",
    title: "Dim Sum & Cha Chaan Teng",
    zh: "飲茶與茶餐廳",
    level: "Level 2",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 07 · Level 2 · Vocabulary · 20 min",
    summary: "Order dim sum and cha chaan teng classics like a local, using custom drink requests (走甜, 少冰) and dining phrases (搭枱, 埋單).",
    sections: [
      {
        type: "match",
        title: "Match the Cantonese food or dining phrase to its meaning",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "蝦餃", py: "haa1 gaau2", a: "steamed shrimp dumpling (har gow)" },
          { zh: "燒賣", py: "siu1 maai2", a: "steamed pork and shrimp dumpling (siu mai)" },
          { zh: "叉燒包", py: "caa1 siu1 baau1", a: "barbecued pork bun" },
          { zh: "蛋撻", py: "daan6 taat1", a: "egg tart" },
          { zh: "菠蘿包", py: "bo1 lo4 baau1", a: "pineapple bun" },
          { zh: "凍檸茶", py: "dung3 ning2 caa4", a: "iced lemon tea" },
          { zh: "鴛鴦", py: "jin1 joeng1", a: "coffee mixed with milk tea (yuenyeung)" },
          { zh: "埋單", py: "maai4 daan1", a: "to ask for the bill" }
        ]
      },
      {
        type: "fill",
        title: "Ordering at a tea house or cha chaan teng",
        instructions: "Fill each gap with the best phrase from the box. Each phrase is used once.",
        bank: ["落單", "少冰", "走甜", "搭枱", "外賣", "餐牌"],
        items: [
          { zh: "唔該，我想睇吓___。", py: "M4 goi1, ngo5 soeng2 tai2 haa5 ___.", a: "餐牌", aPy: "caan1 paai2", aEn: "menu" },
          { zh: "茶餐廳好多人，唔該要同其他客人___。", py: "Caa4 caan1 teng1 hou2 do1 jan4, m4 goi1 jiu3 tung4 kei4 taa1 haak3 jan4 ___.", a: "搭枱", aPy: "daap3 toi2", aEn: "to share a table" },
          { zh: "揀好嘢食就可以叫侍應___。", py: "Gaan2 hou2 je5 sik6 zau6 ho2 ji5 giu3 si6 jing3 ___.", a: "落單", aPy: "lok6 daan1", aEn: "to place an order" },
          { zh: "唔該一杯凍檸茶，要___，唔想太凍。", py: "M4 goi1 jat1 bui1 dung3 ning2 caa4, jiu3 ___, m4 soeng2 taai3 dung3.", a: "少冰", aPy: "siu2 bing1", aEn: "less ice" },
          { zh: "我飲熱奶茶習慣___，唔落糖。", py: "Ngo5 jam2 jit6 naai5 caa4 zaap6 gwaan3 ___, m4 lok6 tong2.", a: "走甜", aPy: "zau2 tim4", aEn: "without sugar / unsweetened" },
          { zh: "我趕時間返公司，唔該___拎走。", py: "Ngo5 gon2 si4 gaan3 faan1 gung1 si1, m4 goi1 ___ ling1 zau2.", a: "外賣", aPy: "ngoi6 maai6", aEn: "takeaway" }
        ]
      }
    ]
  },
  {
    id: "shopping-money-mtr",
    no: "08",
    title: "Shopping, Money & MTR",
    zh: "購物與地鐵",
    level: "Level 2",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 08 · Level 2 · Vocabulary · 20 min",
    summary: "Handle prices, discounts, Octopus payments, and MTR directions cleanly in Hong Kong.",
    sections: [
      {
        type: "match",
        title: "Match each shopping or MTR term to its meaning",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "八達通", py: "baat3 daat6 tung1", a: "Octopus card (HK smart card)" },
          { zh: "散紙", py: "saan2 zi2", a: "loose change / coins" },
          { zh: "找錢", py: "zaau2 cin2", a: "to give change (money)" },
          { zh: "八折", py: "baat3 zit3", a: "20% off (pay 80%)" },
          { zh: "試身室", py: "si3 san1 sat1", a: "fitting room" },
          { zh: "月台", py: "jyut6 toi4", a: "train platform" },
          { zh: "轉車", py: "zyun3 ce1", a: "to change trains or buses" },
          { zh: "出口", py: "ceot1 hau2", a: "exit" }
        ]
      },
      {
        type: "fill",
        title: "In the shop & on the MTR",
        instructions: "Fill each gap with the best word from the box. Each word is used once.",
        bank: ["平", "貴", "排隊", "上車", "落車", "銀包"],
        items: [
          { zh: "呢件衫五百蚊，我覺得有啲___。", py: "Ni1 gin6 saam1 ng5 baak3 man1, ngo5 gok3 dak1 jau5 di1 ___.", a: "貴", aPy: "gwai3", aEn: "expensive" },
          { zh: "街市買菜比超市___好多。", py: "Gaai1 si5 maai5 coi3 bei2 ciu1 si5 ___ hou2 do1.", a: "平", aPy: "peng4", aEn: "cheap / inexpensive" },
          { zh: "買單嘅時候，大家都好有秩序咁___。", py: "Maai4 daan1 ge3 si4 hau6, daai6 gaa1 dou1 hou2 jau5 dit6 zeoi6 gam2 ___.", a: "排隊", aPy: "paai4 deoi2", aEn: "to queue up" },
          { zh: "列車到咗月台，等乘客落完先___。", py: "Lit6 ce1 dou3 zo2 jyut6 toi4, dang2 sing4 haak3 lok6 jyun4 sin1 ___.", a: "上車", aPy: "soeng5 ce1", aEn: "to get on (a train/bus)" },
          { zh: "下一個站係中環，我哋要喺嗰度___。", py: "Haa6 jat1 go3 zaam6 hai6 Zung1 Waan4, ngo5 dei6 jiu3 hai2 go2 dou6 ___.", a: "落車", aPy: "lok6 ce1", aEn: "to get off (a train/bus)" },
          { zh: "我唔記得帶___出街，好彩手機可以畀錢。", py: "Ngo5 m4 gei3 dak1 daai3 ___ ceot1 gaai1, hou2 coi2 sau2 gei1 ho2 ji5 bei2 cin2.", a: "銀包", aPy: "ngan2 baau1", aEn: "wallet" }
        ]
      }
    ]
  },
  {
    id: "reading-sunday-dim-sum",
    no: "09",
    title: "Reading: Sunday Dim Sum",
    zh: "星期日飲茶",
    level: "Level 2",
    skill: "Reading",
    minutes: 20,
    eyebrow: "Paper 09 · Level 2 · Reading · 20 min",
    summary: "Read a Level 2 story about a family Sunday morning at a Cantonese tea house, then translate key ordering sentences.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        instructions: "Read the passage, then answer each question in Cantonese.",
        passage: "每個星期日朝早，我哋一家人都會去屋企附近嘅茶樓飲茶。十點鐘茶樓已經好多人，所以我哋通常要排隊等十五分鐘先有位。坐低之後，爸爸叫咗一壺壽眉，媽媽揀咗蝦餃、燒賣同腸粉。我就最鍾意食新鮮出爐嘅蛋撻，熱辣辣又香脆。食飽之後，爸爸用八達通埋單，一共兩百二十蚊，非常抵食。",
        pinyin: "Mui5 go3 sing1 kei4 jat6 ziu1 zou2, ngo5 dei6 jat1 gaa1 jan4 dou1 wui5 heoi3 uk1 kei2 fu6 gan6 ge3 caa4 lau4 jam2 caa4. Sap6 dim2 zung1 caa4 lau4 ji5 ging1 hou2 do1 jan4, so2 ji5 ngo5 dei6 tung1 soeng4 jiu3 paai4 deoi2 dang2 sap6 ng5 fan1 zung1 sin1 jau5 wai2. Co5 dai1 zi1 hau6, baa4 baa1 giu3 zo2 jat1 wu4 Sau6 Mei4, maa4 maa1 gaan2 zo2 haa1 gaau2, siu1 maai2 tung4 coeng2 fan2. Ngo5 zau6 zeoi3 zung1 ji3 sik6 san1 sin1 ceot1 lou4 ge3 daan6 taat1, jit6 laat6 laat6 jau6 hoeng1 ceoi3. Sik6 baau2 zi1 hau6, baa4 baa1 jung6 baat3 daat6 tung1 maai4 daan1, jat1 gung6 loeng5 baak3 ji6 sap6 man1, fei1 soeng4 dai2 sik6.",
        items: [
          { q: "佢哋一家人幾時去茶樓飲茶？", py: "Keoi5 dei6 jat1 gaa1 jan4 gei2 si4 heoi3 caa4 lau4 jam2 caa4?", a: "每個星期日朝早。", aPy: "Mui5 go3 sing1 kei4 jat6 ziu1 zou2.", aEn: "Every Sunday morning." },
          { q: "點解佢哋通常要排隊等位？", py: "Dim2 gaai2 keoi5 dei6 tung1 soeng4 jiu3 paai4 deoi2 dang2 wai2?", a: "因為十點鐘茶樓已經好多人。", aPy: "Jan1 wai6 sap6 dim2 zung1 caa4 lau4 ji5 ging1 hou2 do1 jan4.", aEn: "Because at 10 o'clock the teahouse is already very crowded." },
          { q: "媽媽揀咗邊幾樣點心？", py: "Maa4 maa1 gaan2 zo2 bin1 gei2 joeng6 dim2 sam1?", a: "媽媽揀咗蝦餃、燒賣同腸粉。", aPy: "Maa4 maa1 gaan2 zo2 haa1 gaau2, siu1 maai2 tung4 coeng2 fan2.", aEn: "Mum chose har gow, siu mai, and cheung fun." },
          { q: "爸爸用乜嘢方式埋單，一共幾多錢？", py: "Baa4 baa1 jung6 mat1 je5 fong1 sik1 maai4 daan1, jat1 gung6 gei2 do1 cin2?", a: "佢用八達通埋單，一共兩百二十蚊。", aPy: "Keoi5 jung6 baat3 daat6 tung1 maai4 daan1, jat1 gung6 loeng5 baak3 ji6 sap6 man1.", aEn: "He paid by Octopus card, 220 dollars in total." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Cantonese",
        instructions: "Write natural Hong Kong Cantonese sentences in Traditional characters.",
        items: [
          { q: "Excuse me, two people please.", a: "唔該，兩位。", aPy: "M4 goi1, loeng5 wai2.", aEn: "Excuse me, a table for two." },
          { q: "One iced lemon tea, less ice and less sugar.", a: "一杯凍檸茶，少冰少甜。", aPy: "Jat1 bui1 dung3 ning2 caa4, siu2 bing1 siu2 tim4.", aEn: "One iced lemon tea, less ice and less sugar." },
          { q: "Excuse me, check please!", a: "唔該，埋單！", aPy: "M4 goi1, maai4 daan1!", aEn: "Excuse me, bill please!" },
          { q: "Can we pay with an Octopus card?", a: "可唔可以用八達通畀錢？", aPy: "Ho2 m4 ho2 ji5 jung6 baat3 daat6 tung1 bei2 cin2?", aEn: "Can we pay by Octopus card?" }
        ]
      }
    ]
  },
  {
    id: "aspect-markers-zo-gan-gwo",
    no: "10",
    title: "Aspect Markers: 咗、緊、過",
    zh: "動態助詞：咗、緊、過",
    level: "Level 3",
    skill: "Grammar",
    minutes: 20,
    eyebrow: "Paper 10 · Level 3 · Grammar · 20 min",
    summary: "Distinguish completed actions (咗), ongoing actions (緊), past life experiences (過), and not-yet negatives (未).",
    sections: [
      {
        type: "fill",
        title: "Choose 咗, 緊, 過, or 未",
        instructions: "Fill each gap with the right aspect marker or negative word from the box.",
        bank: ["咗", "緊", "過", "未"],
        items: [
          { zh: "老闆而家開___會，陣間先覆你電話。", py: "Lou5 baan2 ji4 gaa1 hoi1 ___ wui2, zan6 gaan1 sin1 fuk1 nei5 din6 waa2.", a: "緊", aPy: "gan2", aEn: "ongoing action (-ing)" },
          { zh: "我頭先已經食___晏晝飯，而家好飽。", py: "Ngo5 tau4 sin1 ji5 ging1 sik6 ___ aan3 zau3 faan6, ji4 gaa1 hou2 baau2.", a: "咗", aPy: "zo2", aEn: "completed action" },
          { zh: "你以前有冇去___日本旅行？", py: "Nei5 ji5 cin4 jau5 mou5 heoi3 ___ Jat6 Bun2 leoi5 hang4?", a: "過", aPy: "gwo3", aEn: "past experience (ever)" },
          { zh: "呢份報告我仲___寫完，要加班做埋佢。", py: "Ni1 fan6 bou3 gou3 ngo5 zung6 ___ se2 jyun4, jiu3 gaa1 baan1 zou6 maai4 keoi5.", a: "未", aPy: "mei6", aEn: "not yet" },
          { zh: "出面落___好大雨，出門記得帶遮。", py: "Ceot1 min6 lok6 ___ hou2 daai6 jyu5, ceot1 mun4 gei3 dak1 daai3 ze1.", a: "緊", aPy: "gan2", aEn: "ongoing action (-ing)" },
          { zh: "我睇___嗰套香港電影三次喇。", py: "Ngo5 tai2 ___ go2 tou3 Hoeng1 Gong2 din6 jing2 saam1 ci3 laa3.", a: "過", aPy: "gwo3", aEn: "past experience" }
        ]
      },
      {
        type: "translate",
        title: "Translate using 咗, 緊, or 過",
        instructions: "Write each sentence in natural Cantonese using the correct aspect marker.",
        items: [
          { q: "She is listening to music right now.", a: "佢而家聽緊音樂。", aPy: "Keoi5 ji4 gaa1 teng1 gan2 jam1 ngok6.", aEn: "She is listening to music right now." },
          { q: "I bought two Cantonese books yesterday.", a: "我尋日買咗兩本粵語書。", aPy: "Ngo5 cam4 jat6 maai5 zo2 loeng5 bun2 Jyut6 Jyu5 syu1.", aEn: "I bought two Cantonese books yesterday." },
          { q: "Have you ever eaten pineapple buns?", a: "你有冇食過菠蘿包？", aPy: "Nei5 jau5 mou5 sik6 gwo3 bo1 lo4 baau1?", aEn: "Have you ever eaten pineapple buns?" },
          { q: "We finished the meeting already.", a: "我哋開完咗會喇。", aPy: "Ngo5 dei6 hoi1 jyun4 zo2 wui2 laa3.", aEn: "We finished the meeting already." }
        ]
      }
    ]
  },
  {
    id: "work-health-travel",
    no: "11",
    title: "Work, Health & Travel",
    zh: "工作、健康同旅行",
    level: "Level 3",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 11 · Level 3 · Vocabulary · 20 min",
    summary: "Practise high-frequency Level 3 vocabulary across office life, visiting a clinic, and travelling through the airport.",
    sections: [
      {
        type: "match",
        title: "Match each Level 3 word to its meaning",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "開會", py: "hoi1 wui2", a: "to have a meeting" },
          { zh: "加班", py: "gaa1 baan1", a: "to work overtime" },
          { zh: "準時", py: "zeon2 si4", a: "punctual / on time" },
          { zh: "睇醫生", py: "tai2 ji1 sang1", a: "to see a doctor" },
          { zh: "發燒", py: "faat3 siu1", a: "to have a fever" },
          { zh: "休息", py: "jau1 sik1", a: "to rest" },
          { zh: "護照", py: "wu6 ziu3", a: "passport" },
          { zh: "行李", py: "haang4 lei5", a: "luggage / baggage" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences",
        instructions: "Fill each gap with the best word from the box. Each word is used once.",
        bank: ["請假", "感冒", "登機證", "出糧", "診所", "機票"],
        items: [
          { zh: "我今日發燒兼喉嚨痛，要同公司___休息一日。", py: "Ngo5 gam1 jat6 faat3 siu1 gim1 hau4 lung4 tung3, jiu3 tung4 gung1 si1 ___ jau1 sik1 jat1 jat6.", a: "請假", aPy: "cing2 gaa3", aEn: "to ask for leave" },
          { zh: "落雨唔記得帶遮，結果凍親___咗。", py: "Lok6 jyu5 m4 gei3 dak1 daai3 ze1, git3 gwo2 dung3 can1 ___ zo2.", a: "感冒", aPy: "gam2 mou6", aEn: "to catch a cold" },
          { zh: "屋企樓下就有間___，睇醫生好方便。", py: "Uk1 kei2 lau4 haa6 zau6 jau5 gaan1 ___, tai2 ji1 sang1 hou2 fong1 bin6.", a: "診所", aPy: "can2 so2", aEn: "clinic" },
          { zh: "每個月月底___嗰日我都會好開心。", py: "Mui5 go3 jyut6 jyut6 dai2 ___ go2 jat6 ngo5 dou1 wui5 hou2 hoi1 sam1.", a: "出糧", aPy: "ceot1 loeng4", aEn: "to get paid" },
          { zh: "去旅行之前要提早訂好酒店同___。", py: "Heoi3 leoi5 hang4 zi1 cin4 jiu3 tai4 zou2 deng6 hou2 zau2 dim3 tung4 ___.", a: "機票", aPy: "gei1 piu3", aEn: "flight ticket" },
          { zh: "喺機場寄艙之後，職員會畀張___你。", py: "Hai2 gei1 coeng4 gei3 cong1 zi1 hau6, zik1 jyun4 wui5 bei2 zoeng1 ___ nei5.", a: "登機證", aPy: "dang1 gei1 zing3", aEn: "boarding pass" }
        ]
      }
    ]
  },
  {
    id: "reading-busy-week",
    no: "12",
    title: "Reading: A Busy Week in Hong Kong",
    zh: "香港忙碌的一週",
    level: "Level 3",
    skill: "Reading",
    minutes: 20,
    eyebrow: "Paper 12 · Level 3 · Reading · 20 min",
    summary: "Read a Level 3 passage about balancing a busy workweek, catching a cold, and recovering in time for a weekend trip.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        instructions: "Read the passage carefully, then answer each question in Cantonese.",
        passage: "上個禮拜係我最忙碌嘅一週。因為公司有新項目要完成，我連續三晚加班到九點先放工。可能太攰加上天氣轉凍，星期四朝早起身我覺得頭暈又喉嚨痛，原來感冒咗。於是我同經理請咗一日病假去診所睇醫生。醫生叫我準時食藥同多啲休息。幸好星期六我已經康復，可以如期拎住護照同行李去機場飛去台北旅行放鬆一下。",
        pinyin: "Soeng6 go3 lai5 baai3 hai6 ngo5 zeoi3 mong4 luk1 ge3 jat1 zau1. Jan1 wai6 gung1 si1 jau5 san1 hong6 muk6 jiu3 jyun4 sing4, ngo5 lin4 zuk6 saam1 maan5 gaa1 baan1 dou3 gau2 dim2 sin1 fong3 gung1. Ho2 nang4 taai3 gui6 gaa1 soeng6 tin1 hei3 zyun2 dung3, sing1 kei4 sei3 ziu1 zou2 hei2 san1 ngo5 gok3 dak1 tau4 wan4 jau6 hau4 lung4 tung3, jyun4 loi4 gam2 mou6 zo2. Jyu1 si6 ngo5 tung4 ging1 lei5 cing2 zo2 jat1 jat6 beng6 gaa3 heoi3 can2 so2 tai2 ji1 sang1. Ji1 sang1 giu3 ngo5 zeon2 si4 sik6 joek6 tung4 do1 di1 jau1 sik1. Hang6 hou2 sing1 kei4 luk6 ngo5 ji5 ging1 hong1 fuk6, ho2 ji5 jyu4 kei4 ling1 zyu6 wu6 ziu3 tung4 haang4 lei5 heoi3 gei1 coeng4 fei1 heoi3 Toi4 Bak1 leoi5 hang4 fong3 sung1 jat1 haa5.",
        items: [
          { q: "點解作者上個禮拜要連續三晚加班？", py: "Dim2 gaai2 zok3 ze2 soeng6 go3 lai5 baai3 jiu3 lin4 zuk6 saam1 maan5 gaa1 baan1?", a: "因為公司有新項目要完成。", aPy: "Jan1 wai6 gung1 si1 jau5 san1 hong6 muk6 jiu3 jyun4 sing4.", aEn: "Because the company had a new project to complete." },
          { q: "星期四朝早作者有乜嘢唔舒服？", py: "Sing1 kei4 sei3 ziu1 zou2 zok3 ze2 jau5 mat1 je5 m4 syu1 fuk6?", a: "佢覺得頭暈又喉嚨痛，感冒咗。", aPy: "Keoi5 gok3 dak1 tau4 wan4 jau6 hau4 lung4 tung3, gam2 mou6 zo2.", aEn: "They felt dizzy and had a sore throat, having caught a cold." },
          { q: "睇醫生之後，醫生叫佢點做？", py: "Tai2 ji1 sang1 zi1 hau6, ji1 sang1 giu3 keoi5 dim2 zou6?", a: "醫生叫佢準時食藥同多啲休息。", aPy: "Ji1 sang1 giu3 keoi5 zeon2 si4 sik6 joek6 tung4 do1 di1 jau1 sik1.", aEn: "The doctor told them to take medicine on time and rest more." },
          { q: "作者康復之後星期六去咗邊度？", py: "Zok3 ze2 hong1 fuk6 zi1 hau6 sing1 kei4 luk6 heoi3 zo2 bin1 dou6?", a: "佢飛咗去台北旅行。", aPy: "Keoi5 fei1 zo2 heoi3 Toi4 Bak1 leoi5 hang4.", aEn: "They flew to Taipei for a trip." }
        ]
      }
    ]
  },
  {
    id: "comparisons-complements-particles",
    no: "13",
    title: "Comparisons, Complements & Particles",
    zh: "比較、補語同語氣詞",
    level: "Level 4",
    skill: "Grammar",
    minutes: 20,
    eyebrow: "Paper 13 · Level 4 · Grammar · 20 min",
    summary: "Contrast Cantonese comparisons (比 and 過), degree/potential complements (得 and 唔), and everyday sentence-final particles (啦 and 喎).",
    sections: [
      {
        type: "fill",
        title: "Choose 比, 過, 得, 唔, 啦, or 喎",
        instructions: "Fill each gap with the right grammar word or particle from the box.",
        bank: ["比", "過", "得", "唔", "啦", "喎"],
        items: [
          { zh: "香港嘅夏天熱___倫敦好多。", py: "Hoeng1 Gong2 ge3 haa6 tin1 jit6 ___ Leon4 Deon1 hou2 do1.", a: "過", aPy: "gwo3", aEn: "more ... than (A adj 過 B)" },
          { zh: "坐港鐵___搭巴士快啲，又唔會塞車。", py: "Co5 gong2 tit3 ___ daap3 baa1 si2 faai3 di1, jau6 m4 wui5 sak1 ce1.", a: "比", aPy: "bei2", aEn: "compared to (A 比 B adj)" },
          { zh: "佢講廣東話講___好流利，好似本地人咁。", py: "Keoi5 gong2 gwong2 dung1 waa2 gong2 ___ hou2 lau4 lei6, hou2 ci5 bun2 dei6 jan4 gam3.", a: "得", aPy: "dak1", aEn: "degree complement particle" },
          { zh: "前面太黑喇，我睇___清楚個路牌寫乜嘢。", py: "Cin4 min6 taai3 hak1 laa3, ngo5 tai2 ___ cing1 co2 go3 lou6 paai2 se2 mat1 je5.", a: "唔", aPy: "m4", aEn: "negative potential infix (cannot)" },
          { zh: "時間差唔多喇，我哋行___！", py: "Si4 gaan3 caa1 m4 do1 laa3, ngo5 dei6 haang4 ___!", a: "啦", aPy: "laa1", aEn: "suggestive / softening particle" },
          { zh: "原來佢已經搬咗去沙田住___！", py: "Jyun4 loi4 keoi5 ji5 ging1 bun1 zo2 heoi3 Saa1 Tin4 zyu6 ___!", a: "喎", aPy: "wo3", aEn: "noteworthy / realization particle" }
        ]
      },
      {
        type: "translate",
        title: "Translate into natural Cantonese",
        instructions: "Use Cantonese comparison structures, complements, and sentence-final particles.",
        items: [
          { q: "Coffee is more expensive than milk tea.", a: "咖啡貴過奶茶。", aPy: "Gaa3 fe1 gwai3 gwo3 naai5 caa4.", aEn: "Coffee is more expensive than milk tea." },
          { q: "He writes Traditional characters very neatly.", a: "佢寫繁體字寫得好靚。", aPy: "Keoi5 se2 faan4 tai2 zi6 se2 dak1 hou2 leng3.", aEn: "He writes Traditional characters very neatly." },
          { q: "There is too much noise, I can't hear clearly.", a: "太嘈喇，我聽唔清楚。", aPy: "Taai3 cou4 laa3, ngo5 teng1 m4 cing1 co2.", aEn: "It's too noisy, I can't hear clearly." },
          { q: "Let's go eat dinner together now!", a: "我哋而家一齊去食晚飯啦！", aPy: "Ngo5 dei6 ji4 gaa1 jat1 cai4 heoi3 sik6 maan5 faan6 laa1!", aEn: "Let's go eat dinner together now!" }
        ]
      }
    ]
  },
  {
    id: "reading-living-in-hk",
    no: "14",
    title: "Reading: Living in Hong Kong",
    zh: "喺香港生活",
    level: "Level 4",
    skill: "Reading",
    minutes: 20,
    eyebrow: "Paper 14 · Level 4 · Reading · 20 min",
    summary: "Read a Level 4 passage weighing convenience, public housing, street markets, and rent in Hong Kong.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        instructions: "Read the passage carefully, then answer each question in Cantonese.",
        passage: "喺香港生活有好多優點，亦有唔少挑戰。首先，香港嘅交通同社區設施非常方便，唔少屋邨樓下都有街市、超市、便利店同診所，行幾分鐘經天橋就去到港鐵站。另外，街坊同鄰居之間雖然各有各忙，但其實好樂意互相幫忙，治安亦都相當唔錯。不過，香港最大嘅問題始終係租金太貴，好多年輕人租樓壓力好大，所以政府同市民都好關注住屋政策，希望居住環境可以越嚟越好。",
        pinyin: "Hai2 Hoeng1 Gong2 sang1 wut6 jau5 hou2 do1 jau1 dim2, jik6 jau5 m4 siu2 tiu1 zin3. Sau2 sin1, Hoeng1 Gong2 ge3 gaau1 tung1 tung4 se5 keoi1 cit3 si1 fei1 soeng4 fong1 bin6, m4 siu2 uk1 cyun1 lau4 haa6 dou1 jau5 gaai1 si5, ciu1 si5, bin6 lei6 dim3 tung4 can2 so2, haang4 gei2 fan1 zung1 ging1 tin1 kiu4 zau6 heoi3 dou3 gong2 tit3 zaam6. Ling6 ngoi6, gaai1 fong1 tung4 leon4 geoi1 zi1 gaan1 seoi1 jin4 gok3 jau5 gok3 mong4, daan6 kei4 sat6 hou2 lok6 ji3 wu6 soeng1 bong1 mong4, zi6 on1 jik6 dou1 soeng1 dong1 m4 co3. Bat1 gwo3, Hoeng1 Gong2 zeoi3 daai6 ge3 man6 tai4 ci2 zung1 hai6 zou1 gam1 taai3 gwai3, hou2 do1 nin4 hing1 jan4 zou1 lau2 aat3 lik6 hou2 daai6, so2 ji5 zing3 fu2 tung4 si5 man4 dou1 hou2 gwaan1 zyu3 zyu6 uk1 zing3 caak3, hei1 mong6 geoi1 zyu6 waan4 ging2 ho2 ji5 jyut6 lei4 jyut6 hou2.",
        items: [
          { q: "點解文章話香港嘅屋邨生活好方便？", py: "Dim2 gaai2 man4 zoeng1 waa6 Hoeng1 Gong2 ge3 uk1 cyun1 sang1 wut6 hou2 fong1 bin6?", a: "因為樓下就有街市、超市、便利店同診所，行幾分鐘就到港鐵站。", aPy: "Jan1 wai6 lau4 haa6 zau6 jau5 gaai1 si5, ciu1 si5, bin6 lei6 dim3 tung4 can2 so2, haang4 gei2 fan1 zung1 zau6 dou3 gong2 tit3 zaam6.", aEn: "Because downstairs there are wet markets, supermarkets, convenience stores, and clinics, and it is a short walk to the MTR." },
          { q: "作者點樣形容香港嘅街坊鄰居同治安？", py: "Zok3 ze2 dim2 joeng2 jing4 jung4 Hoeng1 Gong2 ge3 gaai1 fong1 leon4 geoi1 tung4 zi6 on1?", a: "街坊好樂意互相幫忙，而且治安相當唔錯。", aPy: "Gaai1 fong1 hou2 lok6 ji3 wu6 soeng1 bong1 mong4, ji4 ce2 zi6 on1 soeng1 dong1 m4 co3.", aEn: "Neighbours are happy to help each other, and public order is quite good." },
          { q: "喺香港生活最大嘅挑戰係乜嘢？", py: "Hai2 Hoeng1 Gong2 sang1 wut6 zeoi3 daai6 ge3 tiu1 zin3 hai6 mat1 je5?", a: "最大嘅問題係租金太貴，年輕人租樓壓力好大。", aPy: "Zeoi3 daai6 ge3 man6 tai4 hai6 zou1 gam1 taai3 gwai3, nin4 hing1 jan4 zou1 lau2 aat3 lik6 hou2 daai6.", aEn: "The biggest issue is that rent is too high, creating heavy pressure for young people." },
          { q: "政府同市民對未來有乜嘢期望？", py: "Zing3 fu2 tung4 si5 man4 deoi3 mei6 loi4 jau5 mat1 je5 kei4 mong6?", a: "希望居住環境可以越嚟越好。", aPy: "Hei1 mong6 geoi1 zyu6 waan4 ging2 ho2 ji5 jyut6 lei4 jyut6 hou2.", aEn: "They hope the living environment can keep getting better." }
        ]
      }
    ]
  },
  {
    id: "nuanced-spoken-cantonese",
    no: "15",
    title: "Nuanced Spoken Cantonese",
    zh: "地道粵語口語詞彙",
    level: "Level 5",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 15 · Level 5 · Vocabulary · 20 min",
    summary: "Master high-value everyday spoken Cantonese expressions: 搞掂, 求其, 專登, 順便, 橫掂, 爭啲, 醒目, and 慳錢.",
    sections: [
      {
        type: "match",
        title: "Match each colloquial Cantonese expression to its meaning",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "搞掂", py: "gaau2 dim6", a: "to sort out / finish / get done" },
          { zh: "求其", py: "kau4 kei4", a: "casually / carelessly / whatever" },
          { zh: "專登", py: "zyun1 dang1", a: "on purpose / deliberately / specially" },
          { zh: "順便", py: "seon6 bin2", a: "while at it / on the way / conveniently" },
          { zh: "橫掂", py: "waang4 dim6", a: "anyway / might as well" },
          { zh: "爭啲", py: "zaang1 di1", a: "almost / nearly" },
          { zh: "醒目", py: "sing2 muk6", a: "smart / sharp / alert" },
          { zh: "慳錢", py: "haan1 cin2", a: "to save money / be thrifty" }
        ]
      },
      {
        type: "fill",
        title: "Use the right spoken expression in context",
        instructions: "Fill each gap with the best expression from the box. Each expression is used once.",
        bank: ["搞掂", "求其", "專登", "順便", "橫掂", "爭啲"],
        items: [
          { zh: "放心啦，呢單嘢我一定幫你___！", py: "Fong3 sam1 laa1, ni1 daan1 je5 ngo5 jat1 ding6 bong1 nei5 ___!", a: "搞掂", aPy: "gaau2 dim6", aEn: "sort out / get done" },
          { zh: "見工唔好著得太___，着套整齊啲嘅衫好過。", py: "Gin3 gung1 m4 hou2 zoek3 dak1 taai3 ___, zoek3 tou3 zing2 cai4 di1 ge3 saam1 hou2 gwo3.", a: "求其", aPy: "kau4 kei4", aEn: "casually / sloppy" },
          { zh: "佢今日___早一個鐘返嚟幫我慶祝生日。", py: "Keoi5 gam1 jat6 ___ zou2 jat1 go3 zung1 faan1 lei4 bong1 ngo5 hing3 zuk1 saang1 jat6.", a: "專登", aPy: "zyun1 dang1", aEn: "deliberately / specially" },
          { zh: "我去超級市場買餸，___幫你買支鮮奶返嚟。", py: "Ngo5 heoi3 ciu1 kap1 si5 coeng4 maai5 sung3, ___ bong1 nei5 maai5 zi1 sin1 naai5 faan1 lei4.", a: "順便", aPy: "seon6 bin2", aEn: "conveniently / while at it" },
          { zh: "___今日放假唔使返工，不如去郊野公園行山啦。", py: "___ gam1 jat6 fong3 gaa3 m4 sai2 faan1 gung1, bat1 jyu4 heoi3 gaau1 je5 gung1 jyun2 haang4 saan1 laa1.", a: "橫掂", aPy: "waang4 dim6", aEn: "anyway / might as well" },
          { zh: "今朝鬧鐘無響，我___遲到！", py: "Gam1 ziu1 naau6 zung1 mou5 hoeng2, ngo5 ___ ci4 dou3!", a: "爭啲", aPy: "zaang1 di1", aEn: "almost / nearly" }
        ]
      }
    ]
  },
  {
    id: "reading-work-and-leisure",
    no: "16",
    title: "Reading: Hong Kong Work & Leisure",
    zh: "工作與生活",
    level: "Level 5",
    skill: "Reading",
    minutes: 20,
    eyebrow: "Paper 16 · Level 5 · Reading · 20 min",
    summary: "Read a Level 5 reflection on work-life balance in Hong Kong using idiomatic spoken Cantonese.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        instructions: "Read the passage carefully, then answer each question in Cantonese.",
        passage: "好多香港人平時返工都好搏命，甚至成日加班到夜晚八九點。雖然大家想慳錢同儲錢買樓，但始終唔可以求其對待自己嘅健康。其實只要週末安排得好，一樣可以過得好講究。譬如約埋三五知己去茶餐廳吹水，或者專登搭車去西貢行山睇海，順便影啲靚相放鬆心情。如果同事之間識得互相體諒，返工就唔會覺得咁辛苦。",
        pinyin: "Hou2 do1 Hoeng1 Gong2 jan4 ping4 si4 faan1 gung1 dou1 hou2 bok3 meng6, sam6 zi3 sing4 jat6 gaa1 baan1 dou3 je6 maan5 baat3 gau2 dim2. Seoi1 jin4 daai6 gaa1 soeng2 haan1 cin2 tung4 cou5 cin2 maai5 lau2, daan6 ci2 zung1 m4 ho2 ji5 kau4 kei4 deoi3 doi6 zi6 gei2 ge3 gin6 hong1. Kei4 sat6 zi2 jiu3 zau1 mut6 on1 paai4 dak1 hou2, jat1 joeng6 ho2 ji5 gwo3 dak1 hou2 gong2 gau3. Pei3 jyu4 joek3 maai4 saam1 ng5 zi1 gei2 heoi3 caa4 caan1 teng1 ceoi1 seoi2, waak6 ze2 zyun1 dang1 daap3 ce1 heoi3 Sai1 Gung3 haang4 saan1 tai2 hoi2, seon6 bin2 jing2 di1 leng3 soeng2 fong3 sung1 sam1 cing4. Jyu4 gwo2 tung4 si6 zi1 gaan1 sik1 dak1 wu6 soeng1 tai2 loeng6, faan1 gung1 zau6 m4 wui5 gok3 dak1 gam3 san1 fu2.",
        items: [
          { q: "好多香港人平時返工係點樣，點解佢哋咁搏命？", py: "Hou2 do1 Hoeng1 Gong2 jan4 ping4 si4 faan1 gung1 hai6 dim2 joeng2, dim2 gaai2 keoi5 dei6 gam3 bok3 meng6?", a: "佢哋成日加班到好夜，因為想慳錢同儲錢買樓。", aPy: "Keoi5 dei6 sing4 jat6 gaa1 baan1 dou3 hou2 je6, jan1 wai6 soeng2 haan1 cin2 tung4 cou5 cin2 maai5 lau2.", aEn: "They often work overtime until late because they want to save money to buy a flat." },
          { q: "作者提醒大家唔好點樣對待自己？", py: "Zok3 ze2 tai4 sing2 daai6 gaa1 m4 hou2 dim2 joeng2 deoi3 doi6 zi6 gei2?", a: "始終唔可以求其對待自己嘅健康。", aPy: "Ci2 zung1 m4 ho2 ji5 kau4 kei4 deoi3 doi6 zi6 gei2 ge3 gin6 hong1.", aEn: "One must never treat one's health carelessly." },
          { q: "文章建議週末可以做啲乜嘢嚟放鬆心情？", py: "Man4 zoeng1 gin3 ji5 zau1 mut6 ho2 ji5 zou6 di1 mat1 je5 lei4 fong3 sung1 sam1 cing4?", a: "可以約朋友去茶餐廳吹水，或者專登去西貢行山睇海。", aPy: "Ho2 ji5 joek3 pang4 jau5 heoi3 caa4 caan1 teng1 ceoi1 seoi2, waak6 ze2 zyun1 dang1 heoi3 Sai1 Gung3 haang4 saan1 tai2 hoi2.", aEn: "You can meet friends to chat at a cha chaan teng, or make a trip to Sai Kung to hike and see the sea." },
          { q: "點樣令返工唔會覺得咁辛苦？", py: "Dim2 joeng2 ling6 faan1 gung1 m4 wui5 gok3 dak1 gam3 san1 fu2?", a: "同事之間要識得互相體諒。", aPy: "Tung4 si6 zi1 gaan1 jiu3 sik1 dak1 wu6 soeng1 tai2 loeng6.", aEn: "Colleagues should know how to empathize with and accommodate each other." }
        ]
      }
    ]
  },
  {
    id: "cantonese-proverbs-idioms",
    no: "17",
    title: "Cantonese Proverbs & Idioms",
    zh: "諺語與成語",
    level: "Level 6",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 17 · Level 6 · Vocabulary · 20 min",
    summary: "Learn colourful Cantonese proverbs and four-character idioms (歇後語與諺語) used in daily life, media, and conversation.",
    sections: [
      {
        type: "match",
        title: "Match each Cantonese idiom or proverb to its meaning",
        instructions: "Write the letter of the correct English meaning next to each expression.",
        items: [
          { zh: "雞同鴨講", py: "gai1 tung4 aap3 gong2", a: "talking past each other; completely failing to communicate" },
          { zh: "臨急抱佛腳", py: "lam4 gap1 pou5 fat6 goek3", a: "to cram or seek help only at the last minute" },
          { zh: "食得鹹魚抵得渴", py: "sik6 dak1 haam4 jyu2 dai2 dak1 hot3", a: "if you take the risk, you must bear the consequences" },
          { zh: "各花入各眼", py: "gok3 faa1 jap6 gok3 ngaan5", a: "beauty is in the eye of the beholder" },
          { zh: "眼闊肚窄", py: "ngaan5 fut3 tou5 zaak3", a: "eyes bigger than one's stomach" },
          { zh: "半斤八兩", py: "bun3 gan1 baat3 loeng5", a: "six of one, half a dozen of the other; evenly matched" },
          { zh: "船到橋頭自然直", py: "syun4 dou3 kiu4 tau4 zi6 jin4 zik6", a: "everything will sort itself out in the end" },
          { zh: "一分耕耘一分收穫", py: "jat1 fan1 gaang1 wan4 jat1 fan1 sau1 wok6", a: "you reap what you sow" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences with the right proverb or idiom",
        instructions: "Fill each gap with the best expression from the box. Each expression is used once.",
        bank: ["雞同鴨講", "臨急抱佛腳", "眼闊肚窄", "船到橋頭自然直", "半斤八兩", "一分耕耘一分收穫"],
        items: [
          { zh: "我唔識法文，佢又唔識粵語，兩個人傾偈真係___。", py: "Ngo5 m4 sik1 Faat3 Man2, keoi5 jau6 m4 sik1 Jyut6 Jyu5, loeng5 go3 jan4 king1 gai2 zan1 hai6 ___.", a: "雞同鴨講", aPy: "gai1 tung4 aap3 gong2", aEn: "talking past each other" },
          { zh: "平時唔溫書，考前先___係好難攞高分嘅。", py: "Ping4 si4 m4 wan1 syu1, haau2 cin4 sin1 ___ hai6 hou2 naan4 lo2 gou1 fan1 ge3.", a: "臨急抱佛腳", aPy: "lam4 gap1 pou5 fat6 goek3", aEn: "cramming at the last minute" },
          { zh: "佢哋兩個成日唔做功課，成績真係___。", py: "Keoi5 dei6 loeng5 go3 sing4 jat6 m4 zou6 gung1 fo3, sing4 zik1 zan1 hai6 ___.", a: "半斤八兩", aPy: "bun3 gan1 baat3 loeng5", aEn: "evenly matched (equally bad)" },
          { zh: "你唔好___，叫咁多點心最後肯定食唔晒。", py: "Nei5 m4 hou2 ___, giu3 gam3 do1 dim2 sam1 zeoi3 hau6 hang2 ding6 sik6 m4 saai3.", a: "眼闊肚窄", aPy: "ngaan5 fut3 tou5 zaak3", aEn: "eyes bigger than one's stomach" },
          { zh: "唔使咁擔心啦，做足準備，___！", py: "M4 sai2 gam3 daam1 sam1 laa1, zou6 zuk1 zeon2 bei6, ___!", a: "船到橋頭自然直", aPy: "syun4 dou3 kiu4 tau4 zi6 jin4 zik6", aEn: "everything will work itself out" },
          { zh: "每日堅持學粵語，___，好快就會講得流利。", py: "Mui5 jat6 gin1 ci4 hok6 Jyut6 Jyu5, ___, hou2 faai3 zau6 wui5 gong2 dak1 lau4 lei6.", a: "一分耕耘一分收穫", aPy: "jat1 fan1 gaang1 wan4 jat1 fan1 sau1 wok6", aEn: "you reap what you sow" }
        ]
      }
    ]
  },
  {
    id: "reading-cantonese-culture",
    no: "18",
    title: "Reading: Cantonese Language & Culture",
    zh: "粵語文化",
    level: "Level 6",
    skill: "Reading",
    minutes: 25,
    eyebrow: "Paper 18 · Level 6 · Reading · 25 min",
    summary: "Read a Level 6 essay on Cantonese phonology, historical depth, pop culture, and cultural preservation.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        instructions: "Read the essay carefully, then answer each question in Cantonese.",
        passage: "粵語唔單止係一種日常溝通工具，更承載住深厚嘅歷史同獨特嘅嶺南文化。喺語音方面，粵語保留咗豐富嘅古漢語入聲韻尾同六聲調系統，令粵劇、粵語流行曲同古詩吟誦特別有韻味。喺生活文化方面，由茶樓飲茶、街市買餸到香港電影，處處都體現出靈活變通又務實嘅香港精神。隨住時代轉型，越嚟越多學者同市民積極推動粵語保育，透過數碼字典、教育資源同跨文化交流，令呢門獨一無二嘅語言得以傳承同創新。",
        pinyin: "Jyut6 Jyu5 m4 daan1 zi2 hai6 jat1 zung2 jat6 soeng4 kau1 tung1 gung1 geoi6, gang3 sing4 zoi3 zyu6 sam1 hau5 ge3 lik6 si2 tung4 duk6 dak6 ge3 Ling5 Naam4 man4 faa3. Hai2 jyu5 jam1 fong1 min6, Jyut6 Jyu5 bou2 lau4 zo2 fung1 fu3 ge3 gu2 Hon3 Jyu5 jap6 sing1 wan6 mei5 tung4 luk6 sing1 diu6 hai6 tung2, ling6 Jyut6 kek6, Jyut6 Jyu5 lau4 hang4 kuk1 tung4 gu2 si1 jam4 zung6 dak6 bit6 jau5 wan6 mei6. Hai2 sang1 wut6 man4 faa3 fong1 min6, jau4 caa4 lau4 jam2 caa4, gaai1 si5 maai5 sung3 dou3 Hoeng1 Gong2 din6 jing2, cyu3 cyu3 dou1 tai2 jin6 ceot1 ling4 wut6 bin3 tung1 jau6 mou6 sat6 ge3 Hoeng1 Gong2 zing1 san4. Ceoi4 zyu6 si4 doi6 zyun2 jing4, jyut6 lei4 jyut6 do1 hok6 ze2 tung4 si5 man4 zik1 gik6 teoi1 dung6 Jyut6 Jyu5 bou2 juk6, tau3 gwo3 sou3 maa5 zi6 din2, gaau3 juk6 zi1 jyun4 tung4 kwaa1 man4 faa3 gaau1 lau4, ling6 ni1 mun4 duk6 jat1 mou4 ji6 ge3 jyu5 jin4 dak1 ji5 cyun4 sing4 tung4 cong3 san1.",
        items: [
          { q: "喺語音方面，粵語保留咗乜嘢特色？", py: "Hai2 jyu5 jam1 fong1 min6, Jyut6 Jyu5 bou2 lau4 zo2 mat1 je5 dak6 sik1?", a: "粵語保留咗豐富嘅古漢語入聲韻尾同六聲調系統。", aPy: "Jyut6 Jyu5 bou2 lau4 zo2 fung1 fu3 ge3 gu2 Hon3 Jyu5 jap6 sing1 wan6 mei5 tung4 luk6 sing1 diu6 hai6 tung2.", aEn: "Cantonese preserves rich Classical Chinese checked-tone endings and a six-tone system." },
          { q: "呢啲語音特色對邊幾種藝術形式特別重要？", py: "Ni1 di1 jyu5 jam1 dak6 sik1 deoi3 bin1 gei2 zung2 ngai6 seot6 jing4 sik1 dak6 bit6 zung6 jiu3?", a: "令粵劇、粵語流行曲同古詩吟誦特別有韻味。", aPy: "Ling6 Jyut6 kek6, Jyut6 Jyu5 lau4 hang4 kuk1 tung4 gu2 si1 jam4 zung6 dak6 bit6 jau5 wan6 mei6.", aEn: "It gives Cantonese opera, Cantopop, and classical poetry recitation special musical resonance." },
          { q: "香港嘅日常生活同電影體現出乜嘢精神？", py: "Hoeng1 Gong2 ge3 jat6 soeng4 sang1 wut6 tung4 din6 jing2 tai2 jin6 ceot1 mat1 je5 zing1 san4?", a: "體現出靈活變通又務實嘅香港精神。", aPy: "Tai2 jin6 ceot1 ling4 wut6 bin3 tung1 jau6 mou6 sat6 ge3 Hoeng1 Gong2 zing1 san4.", aEn: "They embody the adaptable and pragmatic Hong Kong spirit." },
          { q: "學者同市民透過乜嘢方法推動粵語保育？", py: "Hok6 ze2 tung4 si5 man4 tau3 gwo3 mat1 je5 fong1 faat3 teoi1 dung6 Jyut6 Jyu5 bou2 juk6?", a: "透過數碼字典、教育資源同跨文化交流推動保育。", aPy: "Tau3 gwo3 sou3 maa5 zi6 din2, gaau3 juk6 zi1 jyun4 tung4 kwaa1 man4 faa3 gaau1 lau4 teoi1 dung6 bou2 juk6.", aEn: "Through digital dictionaries, educational resources, and cross-cultural exchange." }
        ]
      }
    ]
  }
];
