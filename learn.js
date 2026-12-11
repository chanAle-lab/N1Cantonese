/* Learning path content for English speakers learning Cantonese (Hong Kong).
   Traditional Chinese (繁體字) with Jyutping (粵拼, tones 1-6). */
window.LEARN = {
  /* 01 Sounds English doesn't have */
  sounds: [
    {
      sym: "6 tones",
      zh: "六個聲調",
      title: "Six pitch contours change the word completely",
      tip: "Mandarin has 4 tones; Hong Kong Cantonese has 6! Pitch is part of every syllable: 1 high-flat (55), 2 high-rising (25), 3 mid-flat (33), 4 low-falling (21), 5 low-rising (23), and 6 low-flat (22). Practice saying the famous si1-si6 scale slowly.",
      pairs: [
        ["詩", "si1", "poem (1 high flat)"],
        ["史", "si2", "history (2 high rising)"],
        ["試", "si3", "to try (3 mid flat)"],
        ["時", "si4", "time (4 low falling)"],
        ["市", "si5", "market (5 low rising)"],
        ["事", "si6", "matter (6 low flat)"],
        ["買", "maai5", "to buy"],
        ["賣", "maai6", "to sell"]
      ]
    },
    {
      sym: "z / c / s",
      zh: "平舌音 z / c / s",
      title: "z has no puff, c has a strong puff",
      tip: "Unlike English 'z', Jyutping z sounds like 'dz' in 'cards' with zero puff of air. Jyutping c is NEVER like English 'k'—it sounds like 'ts' in 'cats' with a strong puff of air. Keep your tongue behind your top teeth.",
      pairs: [
        ["早", "zou2", "early; morning"],
        ["草", "cou2", "grass"],
        ["知", "zi1", "to know"],
        ["次", "ci3", "time; occurrence"],
        ["字", "zi6", "character; word"],
        ["四", "sei3", "four"]
      ]
    },
    {
      sym: "gw / kw",
      zh: "圓唇軟顎音 gw / kw",
      title: "Round your lips right at the start",
      tip: "gw and kw are single co-articulated initials: start with your lips already rounded for 'w' while releasing 'g' (no puff) or 'k' (strong puff, like 'qu' in 'queen'). Don't drop the 'w' sound!",
      pairs: [
        ["瓜", "gwaa1", "melon"],
        ["誇", "kwaa1", "to exaggerate"],
        ["廣", "gwong2", "wide; Canton"],
        ["狂", "kwong4", "wild; crazy"],
        ["國", "gwok3", "country"],
        ["擴", "kwok3", "to expand"]
      ]
    },
    {
      sym: "ng- initial",
      zh: "鼻音聲母 ng-",
      title: "Starting a word with '-ng' from 'sing'",
      tip: "English only puts 'ng' at the end of syllables ('sing', 'song'). Cantonese puts ng- right at the start! Say 'sing-o', then drop the 'si-' so the back of your tongue stays raised on the 'ng-' before releasing the vowel.",
      pairs: [
        ["我", "ngo5", "I; me"],
        ["餓", "ngo6", "hungry"],
        ["牛", "ngau4", "cow; beef"],
        ["偶", "ngau5", "even; chance"],
        ["牙", "ngaa4", "tooth"],
        ["愛", "ngoi3", "to love"]
      ]
    },
    {
      sym: "-p / -t / -k",
      zh: "入聲韻尾 -p / -t / -k",
      title: "Close your mouth without puffing out",
      tip: "Syllables ending in -p, -t, or -k are clipped 'checked' stops: seal your lips (-p), tap tongue to tooth ridge (-t), or close the back of your throat (-k) and STOP—do NOT release a little burst of air like English 'cup', 'cat', 'book'.",
      pairs: [
        ["十", "sap6", "ten (-p stop)"],
        ["心", "sam1", "heart (-m nasal)"],
        ["八", "baat3", "eight (-t stop)"],
        ["班", "baan1", "class (-n nasal)"],
        ["六", "luk6", "six (-k stop)"],
        ["龍", "lung4", "dragon (-ng nasal)"]
      ]
    },
    {
      sym: "oe / eo & yu",
      zh: "圓唇元音 oe / eo / yu",
      title: "Keep lips rounded for front vowels",
      tip: "For yu, say 'ee' and round your lips as if whistling (like French 'u'). For oe (open 'er' with rounded lips) and eo (short rounded 'e'), round your lips slightly while keeping the tongue forward—never slide back into 'oo'.",
      pairs: [
        ["書", "syu1", "book"],
        ["豬", "zyu1", "pig"],
        ["想", "soeng2", "to want; think"],
        ["水", "seoi2", "water"],
        ["靴", "hoe1", "boot"],
        ["去", "heoi3", "to go"]
      ]
    }
  ],

  /* 02 Phrase cards: [English, Traditional Chinese, Jyutping, note] */
  phrases: {
    "Greetings & Basics": [
      ["Hello!", "你好！", "nei5 hou2!", "Friendly greeting any time of day."],
      ["Good morning!", "早晨！", "zou2 san4!", "Said in the morning to coworkers, neighbours, and shopkeepers."],
      ["Long time no see!", "好耐冇見！", "hou2 noi6 mou5 gin3!", "Literal: very long time not-have seen."],
      ["Thank you (service / gift)", "唔該。 / 多謝。", "m4 goi1. / do1 ze6.", "唔該 is for services, favours, and 'excuse me'; 多謝 is for gifts and heartfelt thanks."],
      ["Sorry / Excuse me", "對唔住。 / 唔好意思。", "deoi3 m4 zyu6. / m4 hou2 ji3 si3.", "對唔住 is a real apology; 唔好意思 is polite for small bumps or getting attention."],
      ["I've gotta go / See you later!", "係咁先，拜拜！", "hai6 gam2 sin1, baai1 baai3!", "Classic casual Hong Kong sign-off."]
    ],
    "Classroom": [
      ["I don't understand.", "我唔明。", "ngo5 m4 ming4.", "明 (ming4) = understand; 唔 (m4) negates it."],
      ["Please say that again.", "唔該再講一次。", "m4 goi1 zoi3 gong2 jat1 ci3.", "講 (gong2) is the everyday Cantonese verb for 'to speak/say'."],
      ["Please speak a bit slower.", "唔該講慢啲。", "m4 goi1 gong2 maan6 di1.", "啲 (di1) after an adjective means 'a bit more'."],
      ["How do you say this in Cantonese?", "呢個廣東話點講？", "ni1 go3 Gwong2 dung1 waa2 dim2 gong2?", "點 (dim2) = how."],
      ["How do you read this character?", "呢個字點讀？", "ni1 go3 zi6 dim2 duk6?", "讀 (duk6) = read aloud."],
      ["I have a question.", "我有個問題。", "ngo5 jau5 go3 man6 tai4.", "個 (go3) is the general classifier; 'one' (一) is often dropped before it."]
    ],
    "Dim Sum & Dining": [
      ["Menu, please.", "唔該，睇吓餐牌。", "m4 goi1, tai2 haa5 caan1 paai2.", "睇吓 (tai2 haa5) means 'have a look'—very natural and polite."],
      ["A pot of Pu-erh tea, please.", "唔該一壺普洱。", "m4 goi1 jat1 wu4 pou2 nei2.", "In yum cha, tea is ordered by the pot (壺 wu4)."],
      ["Har gow and siu mai, please.", "要一籠蝦餃同一籠燒賣。", "jiu3 jat1 lung4 haa1 gaau2 tung4 jat1 lung4 siu1 maai2.", "Dim sum baskets use the classifier 籠 (lung4)."],
      ["Not spicy, please.", "唔該唔好辣。", "m4 goi1 m4 hou2 laat6.", "唔好 (m4 hou2) means 'don't' when making a request."],
      ["This is really delicious!", "好好食呀！", "hou2 hou2 sik6 aa3!", "食 (sik6) = eat; 好食 = tasty. 呀 (aa3) warms up the tone."],
      ["The bill, please!", "唔該埋單！", "m4 goi1 maai4 daan1!", "埋單 (maai4 daan1) is the universal Hong Kong phrase to ask for the cheque."]
    ],
    "Shopping & MTR": [
      ["How much is this?", "呢個幾多錢？", "ni1 go3 gei2 do1 cin2?", "幾多 (gei2 do1) = how much / how many."],
      ["Too expensive! Can you make it cheaper?", "太貴啦！平啲得唔得呀？", "taai3 gwai3 laa1! peng4 di1 dak1 m4 dak1 aa3?", "得唔得 (dak1 m4 dak1) = is it okay?"],
      ["I'll take this one.", "我要呢個。", "ngo5 jiu3 ni1 go3.", "呢個 (ni1 go3) = this one; 嗰個 (go2 go3) = that one."],
      ["Can I pay with Octopus?", "可唔可以用八達通？", "ho2 m4 ho2 ji5 jung6 Baat3 daat6 tung1?", "八達通 is Hong Kong's contactless smart card."],
      ["Where is the MTR station?", "請問地鐵站喺邊度？", "cing2 man6 dei6 tit3 zaam6 hai2 bin1 dou6?", "喺邊度 (hai2 bin1 dou6) = is where?"],
      ["Which line goes to Central?", "去中環要搭邊條線？", "heoi3 Zung1 waan4 jiu3 daap3 bin1 tiu4 sin3?", "搭 (daap3) = take (transport); 條 (tiu4) is the classifier for lines."]
    ],
    "Cantonese Slang & Particles": [
      ["Awesome! / So good!", "好正呀！", "hou2 zeng3 aa3!", "正 (zeng3) is high praise for food, music, vibes, or places."],
      ["No problem at all.", "冇問題！", "mou5 man6 tai4!", "冇 (mou5) = do not have."],
      ["Keep going! / You've got this!", "加油呀！", "gaa1 jau2 aa3!", "Literal: add oil! Used to cheer anyone on."],
      ["Really? / Is that true?", "係咪呀？", "hai6 mai6 aa3?", "Short for 係唔係呀 (hai6 m4 hai6 aa3) — 'is it or not?'."],
      ["Never mind / Forget it.", "算啦！", "syun3 laa1!", "啦 (laa1) softens suggestions or signals letting something go."],
      ["You're so smart / sharp!", "你好醒呀！", "nei5 hou2 sing2 aa3!", "醒 (sing2) literally means awake, and colloquially means clever or quick-witted."]
    ]
  },

  /* 01b Interactive Mini-Dialogues */
  dialogues: [
    {
      title: "At a Cha Chaan Teng 茶餐廳",
      zh: "茶餐廳",
      ctx: "Ordering classic Hong Kong milk tea and a pineapple bun at a local diner.",
      level: "Beginner · A1",
      lines: [
        ["夥計", "歡迎光臨，一位呀？請問食啲乜嘢？", "fun1 jing4 gwong1 lam4, jat1 wai2 aa3? cing2 man6 sik6 di1 mat1 je5?", "Welcome, table for one? What would you like to eat?"],
        ["客人", "唔該，我要一個鮮油菠蘿包，同一杯熱奶茶。", "m4 goi1, ngo5 jiu3 jat1 go3 sin1 jau4 bo1 lo4 baau1, tung4 jat1 bui1 jit6 naai5 caa4.", "Please, I'd like a buttered pineapple bun and a hot milk tea."],
        ["夥計", "好嘅，奶茶要唔要少甜？", "hou2 ge3, naai5 caa4 jiu3 m4 jiu3 siu2 tim4?", "Sure, would you like less sugar in your milk tea?"],
        ["客人", "唔使啦，正常甜就得。唔該晒！", "m4 sai2 laa1, zing3 soeng4 tim4 zau6 dak1. m4 goi1 saai3!", "No need, regular sweetness is fine. Thanks very much!"]
      ]
    },
    {
      title: "Taking the MTR 搭地鐵",
      zh: "搭地鐵",
      ctx: "Asking a local how to transfer to Central on the Hong Kong MTR.",
      level: "Elementary · A2",
      lines: [
        ["乘客", "唔該，請問去中環係咪搭荃灣線？", "m4 goi1, cing2 man6 heoi3 Zung1 waan4 hai6 mai6 daap3 Cyun4 waan1 sin3?", "Excuse me, to go to Central, do I take the Tsuen Wan Line?"],
        ["本地人", "係呀，你喺旺角上車，坐幾個站就到中環㗎啦。", "hai6 aa3, nei5 hai2 Wong6 gok3 soeng5 ce1, co5 gei2 go3 zaam6 zau6 dou3 Zung1 waan4 gaa3 laa1.", "Yes, board at Mong Kok and ride a few stops and you'll arrive at Central."],
        ["乘客", "唔該晒！用八達通拍卡入閘係咪？", "m4 goi1 saai3! jung6 Baat3 daat6 tung1 paak3 kaat1 jap6 zaap6 hai6 mai6?", "Thanks a lot! Do I tap my Octopus card to enter the gate?"],
        ["本地人", "冇錯，記住落車行去 B 出口呀。", "mou5 co3, gei3 zyu6 lok6 ce1 haang4 heoi3 B ceot1 hau2 aa3.", "That's right—remember to walk toward Exit B when you get off."]
      ]
    },
    {
      title: "Bargaining at the Market 街市買嘢",
      zh: "街市買嘢",
      ctx: "Buying fresh mangoes and negotiating a friendly price at a Hong Kong wet market.",
      level: "Intermediate · B1",
      lines: [
        ["檔主", "今日啲芒果好甜喎，買幾個返去試吓啦！", "gam1 jat6 di1 mong1 gwo2 hou2 tim4 wo3, maai5 gei2 go3 faan1 heoi3 si3 haa5 laa1!", "Today's mangoes are super sweet! Buy a few to take home and try!"],
        ["客人", "幾多錢一磅呀？", "gei2 do1 cin2 jat1 bong6 aa3?", "How much is it per pound?"],
        ["檔主", "三十蚊一磅，五十蚊兩磅。", "saam1 sap6 man1 jat1 bong6, ng5 sap6 man1 loeng5 bong6.", "Thirty dollars a pound, fifty dollars for two pounds."],
        ["客人", "買兩磅平啲得唔得呀？四十五蚊啦！", "maai5 loeng5 bong6 peng4 di1 dak1 m4 dak1 aa3? sei3 sap6 ng5 man1 laa1!", "If I buy two pounds, can you make it a bit cheaper? Forty-five dollars!"],
        ["檔主", "好啦好啦，當交個朋友，四十五蚊俾你！", "hou2 laa1 hou2 laa1, dong3 gaau1 go3 pang4 jau5, sei3 sap6 ng5 man1 bei2 nei5!", "Alright alright, just to make a friend, forty-five dollars for you!"]
      ]
    }
  ],

  /* 03 Traditional Character Structure & Six Writings (六書) */
  liushu: {
    intro: "Hong Kong Cantonese uses Traditional Chinese characters (繁體字 faan4 tai2 zi6), which preserve the original historical components explained by the Six Writings (六書 luk6 syu1). Learning how radicals and phonetic parts combine lets you decode unfamiliar characters by meaning and sound.",
    types: [
      { no: "01", name: "Pictograms", zh: "象形", py: "zoeng6 jing4", desc: "Stylized sketches of real-world objects such as sun, moon, mountain, and water." },
      { no: "02", name: "Simple Ideograms", zh: "指事", py: "zi2 si6", desc: "Abstract concepts expressed with directional marks or dots, such as 上 (up) and 下 (down)." },
      { no: "03", name: "Compound Ideograms", zh: "會意", py: "wui6 ji3", desc: "Two or more meaning components fused together to create a new idea, like 明 (sun + moon = bright) and 好 (woman + child = good)." },
      { no: "04", name: "Phono-semantic Compounds", zh: "形聲", py: "jing4 sing1", desc: "Over 80% of Traditional characters pair a meaning radical (形旁) with a sound component (聲旁), such as 飲, 睇, 講, and 聽." },
      { no: "05", name: "Derivative Cognates", zh: "轉注", py: "zyun2 zyu3", desc: "Characters sharing an ancient root and radical that mutually explain one another, like 老 and 考." },
      { no: "06", name: "Phonetic Loans", zh: "假借", py: "gaa2 ze3", desc: "Borrowing an existing character purely for its sound to write a spoken word, such as 我 and 來." }
    ],
    examples: [
      ["日", "jat6", "象形 · Pictogram", "Sun / day", "Originally a circular sun with a central dot."],
      ["月", "jyut6", "象形 · Pictogram", "Moon / month", "A crescent moon silhouette with inner lines."],
      ["山", "saan1", "象形 · Pictogram", "Mountain", "Three rising peaks side by side."],
      ["水", "seoi2", "象形 · Pictogram", "Water", "A central flowing stream flanked by droplets."],
      ["明", "ming4", "會意 · Compound Ideogram", "Bright / understand", "Sun (日) + Moon (月) shining together."],
      ["好", "hou2", "會意 · Compound Ideogram", "Good / well", "Woman (女) + Child (子) symbolizing harmony and goodness."],
      ["飲", "jam2", "形聲 · Phono-semantic", "To drink", "Food/drink radical (飠) + phonetic/mouth-open element (欠)."],
      ["睇", "tai2", "形聲 · Phono-semantic", "To look / watch", "Eye radical (目) + phonetic 弟 (dai6/tai2 series)."],
      ["講", "gong2", "形聲 · Phono-semantic", "To speak / say", "Speech radical (言) + phonetic 冓 (gau3/gong2 series)."],
      ["聽", "teng1", "會意/形聲 · Traditional Compound", "To listen / hear", "Ear (耳) + King/attention (壬/悳) + Heart (心): listening wholeheartedly with ears, eyes, and heart!"]
    ]
  },

  characters: {
    intro: "Traditional Chinese characters (繁體字) are logical visual structures, not random strokes. Across three millennia, characters evolved through the Six Writings (六書 luk6 syu1). Because Traditional characters retain intact radicals like 言 (speech), 心 (heart), and 飠 (food), recognizing meaning and sound components is even clearer in Cantonese.",
    types: [
      {
        no: "01",
        name: "Pictograms",
        zh: "象形",
        py: "zoeng6 jing4",
        summary: "Drawings of physical objects distilled into balanced strokes.",
        details: "The oldest layer of Chinese writing began as direct sketches of nature and the human body. Even after millennia of standardization, the silhouettes of sun, moon, mountains, and water remain unmistakable.",
        examples: [
          ["日", "jat6", "sun / day", "Originally a circle with a central solar mark"],
          ["月", "jyut6", "moon / month", "A curved crescent moon with inner strokes"],
          ["山", "saan1", "mountain", "Three mountain peaks rising from a baseline"],
          ["水", "seoi2", "water", "A flowing river channel flanked by water drops"],
          ["人", "jan4", "person", "A standing figure seen in side profile"],
          ["口", "hau2", "mouth", "An open mouth for speaking and eating"]
        ]
      },
      {
        no: "02",
        name: "Simple Ideograms",
        zh: "指事",
        py: "zi2 si6",
        summary: "Abstract ideas represented by directional marks and indicators.",
        details: "When an idea like 'above', 'below', or 'root' cannot be drawn as an object, scribes added pointer strokes to a reference line or pictogram.",
        examples: [
          ["上", "soeng6", "up / above", "A vertical pointer rising above the horizon line"],
          ["下", "haa6", "down / below", "A mark placed beneath the horizon line"],
          ["本", "bun2", "root / origin", "Tree (木) with a dash marking the roots below"],
          ["末", "mut6", "tip / end", "Tree (木) with an upper bar marking the treetop"],
          ["一", "jat1", "one", "A single horizontal stroke"],
          ["三", "saam1", "three", "Three parallel strokes"]
        ]
      },
      {
        no: "03",
        name: "Compound Ideograms",
        zh: "會意",
        py: "wui6 ji3",
        summary: "Combining two or more meanings to forge a new concept.",
        details: "Visual logic at work: place two meaningful components side by side and their combined story gives the new character's meaning.",
        examples: [
          ["明", "ming4", "bright / clear", "Sun (日) + Moon (月) → shining brightly"],
          ["好", "hou2", "good / well", "Woman (女) + Child (子) → warmth and goodness"],
          ["休", "jau1", "to rest", "Person (人) leaning beside a Tree (木)"],
          ["看", "hon3", "to look / watch", "Hand (手) shading the Eye (目) to peer afar"],
          ["林", "lam4", "woods", "Two Trees (木 + 木) standing together"],
          ["聽", "teng1", "to listen", "Traditional form fuses Ear (耳) + One/attentive + Heart (心)"]
        ]
      },
      {
        no: "04",
        name: "Phono-semantic Compounds",
        zh: "形聲",
        py: "jing4 sing1",
        summary: "The master formula behind 80%+ of all Traditional characters.",
        details: "Each character pairs a Meaning Radical (形旁 jing4 pong4) showing the semantic family with a Sound Component (聲旁 sing1 pong4) hinting at pronunciation. Traditional radicals like 飠 (food/drink) and 言 (speech) make these clues crystal clear.",
        examples: [
          ["飲", "jam2", "to drink", "Meaning: 飠 (food/drink) + 欠 (open mouth) → drink"],
          ["睇", "tai2", "to look / read", "Meaning: 目 (eye) + Sound: 弟 → look/watch in Cantonese"],
          ["講", "gong2", "to speak / say", "Meaning: 言 (speech) + Sound: 冓 → talk/say"],
          ["請", "cing2", "please / invite", "Meaning: 言 (speech) + Sound: 青 (cing1) → polite request"],
          ["情", "cing4", "feeling / emotion", "Meaning: 忄 (heart) + Sound: 青 (cing1) → emotion"],
          ["清", "cing1", "clear (water)", "Meaning: 氵 (water) + Sound: 青 (cing1) → clear water"],
          ["餓", "ngo6", "hungry", "Meaning: 飠 (food) + Sound: 我 (ngo5) → hungry"],
          ["媽", "maa1", "mother", "Meaning: 女 (female) + Sound: 馬 (maa5) → mom"]
        ]
      },
      {
        no: "05",
        name: "Derivative Cognates",
        zh: "轉注",
        py: "zyun2 zyu3",
        summary: "Related characters sharing a root that mutually define each other.",
        details: "As spoken dialects evolved, characters with the same historical root kept the same semantic radical and served as cross-references in early dictionaries.",
        examples: [
          ["老", "lou5", "old / elder", "Depicts an elder with hair and a cane (耂)"],
          ["考", "haau2", "examine / elder", "Shares the 耂 root with 老; historically paired in meaning"],
          ["頂", "ding2", "top / peak", "Head radical (頁); cognate with 顛 (mountain summit)"],
          ["顛", "din1", "summit / top", "Head radical (頁); shares the core sense of highest point"]
        ]
      },
      {
        no: "06",
        name: "Phonetic Loans",
        zh: "假借",
        py: "gaa2 ze3",
        summary: "Borrowing an existing character purely for its sound.",
        details: "When an abstract grammar word or pronoun had no picture of its own, ancient writers borrowed a homophone—like drawing an eye to write 'I'.",
        examples: [
          ["我", "ngo5", "I / me", "Originally a jagged halberd; loaned for the pronoun 'I'"],
          ["來", "loi4", "to come", "Originally a wheat stalk; loaned for the verb 'to come'"],
          ["要", "jiu3", "to want / need", "Originally a waist (now 腰); loaned for 'want'"],
          ["北", "bak1", "north", "Originally two people back-to-back (now 背); loaned for 'north'"]
        ]
      }
    ],
    rules: [
      ["Top to bottom", "先上後下", "三, 言, 早", "Write upper components before lower ones."],
      ["Left to right", "先左後右", "你, 好, 睇", "Write the left radical before the right component."],
      ["Horizontal before vertical", "先橫後豎", "十, 干, 豐", "Cross horizontal strokes before intersecting verticals."],
      ["Slant-left before slant-right", "先撇後捺", "人, 八, 木", "Diagonal stroke down-left precedes down-right."],
      ["Outside before inside", "先外後內", "同, 月, 風", "Draw the outer frame before filling the interior."],
      ["Enter inside before closing", "先進入後關門", "回, 國, 四", "Fill an enclosure completely before sealing the bottom stroke."],
      ["Center before two sides", "先中間後兩邊", "小, 水, 永", "Write the central vertical spine before flanking strokes."]
    ]
  },

  /* 04 Where Cantonese grammar differs */
  grammar: [
    {
      title: "Copula 係 / 唔係 vs Adjectives",
      zh: "係 / 唔係 同形容詞",
      rule: "Use 係 (hai6) for nouns; never before plain adjectives (use 好 hou2 instead).",
      en: "係 (hai6) means 'am / is / are' before nouns (我係學生), and 唔係 (m4 hai6) negates it. Never put 係 directly in front of an adjective like English 'I am busy'—use 好 (hou2) as a neutral linker.",
      wrong: "我係忙。",
      wrongPy: "ngo5 hai6 mong4.",
      right: "我好忙。",
      rightPy: "ngo5 hou2 mong4.",
      gloss: "Use 係 for nouns (我係老師), and 好 before adjectives (我好忙)."
    },
    {
      title: "Possession & Past Negation: 有 / 冇",
      zh: "有 / 冇",
      rule: "Use 冇 (mou5) for 'don't have', 'there isn't', and 'didn't'. Never say 唔有.",
      en: "有 (jau5) means 'to have' or 'there is'. Its opposite is ALWAYS 冇 (mou5), never 唔有. Even more importantly, 冇 before a verb means 'didn't do' in the past (我尋日冇去).",
      wrong: "我唔有時間。 / 我尋日唔去。",
      wrongPy: "ngo5 m4 jau5 si4 gaan3. / ngo5 cam4 jat6 m4 heoi3.",
      right: "我冇時間。 / 我尋日冇去。",
      rightPy: "ngo5 mou5 si4 gaan3. / ngo5 cam4 jat6 mou5 heoi3.",
      gloss: "冇 replaces both 'don't have' and past 'didn't'."
    },
    {
      title: "Aspect Markers: 咗 · 緊 · 過",
      zh: "動態助詞：咗 / 緊 / 過",
      rule: "Attach 咗 (completed), 緊 (in progress), or 過 (past experience) right after the verb.",
      en: "Cantonese verbs don't conjugate for tense. Instead, attach aspect markers straight to the verb: 咗 (zo2) = completed action, 緊 (gan2) = happening right now ('-ing'), 過 (gwo3) = have experienced before.",
      wrong: "我食飯了。 / 我緊食飯。",
      wrongPy: "ngo5 sik6 faan6 liu5. / ngo5 gan2 sik6 faan6.",
      right: "我食咗飯啦。 / 我食緊飯。",
      rightPy: "ngo5 sik6 zo2 faan6 laa1. / ngo5 sik6 gan2 faan6.",
      gloss: "咗, 緊, and 過 always attach immediately AFTER the verb."
    },
    {
      title: "Comparisons: Adj + 過 vs 比",
      zh: "比較句：過 / 比",
      rule: "Natural Cantonese uses A + Adj + 過 (gwo3) + B; 比 (bei2) is more formal.",
      en: "While formal writing uses A 比 B Adj, everyday spoken Cantonese prefers A + Adjective + 過 (gwo3) + B ('Today is hotter than yesterday' = 今日熱過尋日). You can also add 啲 (a bit) or 好多 (much) after the adjective.",
      wrong: "今日熱比尋日。",
      wrongPy: "gam1 jat6 jit6 bei2 cam4 jat6.",
      right: "今日熱過尋日。 / 今日比尋日熱。",
      rightPy: "gam1 jat6 jit6 gwo3 cam4 jat6. / gam1 jat6 bei2 cam4 jat6 jit6.",
      gloss: "Colloquial: A + Adj + 過 + B. Formal: A + 比 + B + Adj."
    },
    {
      title: "Possessives & Plurals: 嘅 / 啲",
      zh: "所有格同複數：嘅 / 啲",
      rule: "嘅 (ge3) links modifier + noun; 啲 (di1) marks plural/mass ('some / these / a bit').",
      en: "Use 嘅 (ge3) for possession and descriptions before a noun (我嘅書 my book). Cantonese has no '-s' plural; use 啲 (di1) after 呢/嗰 ('these/those') or after an adjective ('a bit more').",
      wrong: "書嘅我 / 呢個書好貴",
      wrongPy: "syu1 ge3 ngo5 / ni1 go3 syu1 hou2 gwai3",
      right: "我嘅書 / 呢啲書好貴",
      rightPy: "ngo5 ge3 syu1 / ni1 di1 syu1 hou2 gwai3",
      gloss: "Description + 嘅 + Noun; 呢啲 / 嗰啲 for plural nouns."
    },
    {
      title: "Location Before the Verb: 喺",
      zh: "喺 + 地方 + 動詞",
      rule: "Put 喺 (hai2) + location BEFORE the action verb, not at the end.",
      en: "English puts 'in Hong Kong' or 'at a restaurant' at the end of the sentence. Cantonese puts 喺 (at/in) + place right BEFORE the action ('I at Central work').",
      wrong: "我返工喺中環。",
      wrongPy: "ngo5 faan1 gung1 hai2 Zung1 waan4.",
      right: "我喺中環返工。",
      rightPy: "ngo5 hai2 Zung1 waan4 faan1 gung1.",
      gloss: "Subject + 喺 + Place + Verb."
    },
    {
      title: "Object-Fronting with 將",
      zh: "「將」字句",
      rule: "Move a specific object before the verb with 將 (zoeng1) + Object + Verb + Result.",
      en: "When you want to emphasize what you do TO a specific object (like putting away keys or opening a window), use 將 (zoeng1) — the Cantonese counterpart to Mandarin 把 — followed by a verb with a result or direction.",
      wrong: "唔該開隻窗將。",
      wrongPy: "m4 goi1 hoi1 zek3 coeng1 zoeng1.",
      right: "唔該將隻窗打開。",
      rightPy: "m4 goi1 zoeng1 zek3 coeng1 daa2 hoi1.",
      gloss: "將 + specific object + verb + result/complement."
    },
    {
      title: "Sentence-Final Particles: 啦 · 呀 · 喎 · 咩 · 㗎",
      zh: "語氣助詞",
      rule: "End sentences with particles to express warmth, surprise, confirmation, or disbelief.",
      en: "Particles are the soul of natural Cantonese: 呀 (aa3) softens statements/questions; 啦 (laa1) urges or signals completion; 喎 (wo3) expresses mild surprise or new info; 咩 (me1) asks 'really? / seriously?'; 㗎 (gaa3, from 嘅+呀) confirms facts.",
      wrong: "你去邊度。（生硬）",
      wrongPy: "nei5 heoi3 bin1 dou6.",
      right: "你去邊度呀？ / 原來係咁喎！",
      rightPy: "nei5 heoi3 bin1 dou6 aa3? / jyun4 loi4 hai6 gam2 wo3!",
      gloss: "呀 softens, 啦 suggests, 喎 notes surprise, 咩 questions disbelief, 㗎 asserts fact."
    }
  ],

  /* 03b Interactive Sentence Word-Order Builder (20 drills across 5 topics) */
  sentenceBuilder: [
    /* Topic 1: Word Order & 係/冇 */
    {
      topic: "Word Order & 係/冇",
      rule: "Time Before Verb",
      en: "I am going to Hong Kong tomorrow.",
      zh: "我聽日去香港。",
      py: "ngo5 ting1 jat6 heoi3 Hoeng1 Gong2.",
      tokens: [["我", "ngo5"], ["聽日", "ting1 jat6"], ["去", "heoi3"], ["香港", "Hoeng1 Gong2"]],
      note: "Time words like 聽日 (tomorrow) sit before the verb, never at the end."
    },
    {
      topic: "Word Order & 係/冇",
      rule: "喺 + Place Before Verb",
      en: "I work in Central.",
      zh: "我喺中環返工。",
      py: "ngo5 hai2 Zung1 waan4 faan1 gung1.",
      tokens: [["我", "ngo5"], ["喺中環", "hai2 Zung1 waan4"], ["返工", "faan1 gung1"]],
      note: "Place phrases introduced by 喺 (hai2) go before the action verb (返工)."
    },
    {
      topic: "Word Order & 係/冇",
      rule: "係 for Nouns",
      en: "My elder brother is a doctor.",
      zh: "我阿哥係醫生。",
      py: "ngo5 aa3 go1 hai6 ji1 sang1.",
      tokens: [["我", "ngo5"], ["阿哥", "aa3 go1"], ["係", "hai6"], ["醫生", "ji1 sang1"]],
      note: "Use 係 (hai6) to link a subject with a noun like 醫生 (doctor)."
    },
    {
      topic: "Word Order & 係/冇",
      rule: "冇 for Not Have",
      en: "I don't have cash today.",
      zh: "我今日冇現金。",
      py: "ngo5 gam1 jat6 mou5 jin6 gam1.",
      tokens: [["我", "ngo5"], ["今日", "gam1 jat6"], ["冇", "mou5"], ["現金", "jin6 gam1"]],
      note: "Always use 冇 (mou5) for 'don't have', never 唔有."
    },

    /* Topic 2: Questions & Negation */
    {
      topic: "Questions & Negation",
      rule: "Question Word in Place",
      en: "Where are you going to eat dim sum?",
      zh: "你去邊度飲茶？",
      py: "nei5 heoi3 bin1 dou6 jam2 caa4?",
      tokens: [["你", "nei5"], ["去", "heoi3"], ["邊度", "bin1 dou6"], ["飲茶", "jam2 caa4"]],
      note: "Keep statement order and place 邊度 (where) right where the place answer goes."
    },
    {
      topic: "Questions & Negation",
      rule: "A-唔-A Question",
      en: "Do you like drinking milk tea?",
      zh: "你鍾唔鍾意飲奶茶？",
      py: "nei5 zung1 m4 zung1 ji3 jam2 naai5 caa4?",
      tokens: [["你", "nei5"], ["鍾唔鍾意", "zung1 m4 zung1 ji3"], ["飲", "jam2"], ["奶茶", "naai5 caa4"]],
      note: "For two-syllable verbs like 鍾意, put 唔 after the first syllable: 鍾唔鍾意."
    },
    {
      topic: "Questions & Negation",
      rule: "Past Negation with 冇",
      en: "He didn't go to class yesterday.",
      zh: "佢尋日冇返學。",
      py: "keoi5 cam4 jat6 mou5 faan1 hok6.",
      tokens: [["佢", "keoi5"], ["尋日", "cam4 jat6"], ["冇", "mou5"], ["返學", "faan1 hok6"]],
      note: "Use 冇 (mou5), not 唔, before a verb to say an action didn't happen."
    },
    {
      topic: "Questions & Negation",
      rule: "唔係 Negating Nouns",
      en: "That person is not our teacher.",
      zh: "嗰個人唔係我哋老師。",
      py: "go2 go3 jan4 m4 hai6 ngo5 dei6 lou5 si1.",
      tokens: [["嗰個人", "go2 go3 jan4"], ["唔係", "m4 hai6"], ["我哋", "ngo5 dei6"], ["老師", "lou5 si1"]],
      note: "Negate 係 with 唔係 (m4 hai6)."
    },

    /* Topic 3: 咗 · 緊 · 過 */
    {
      topic: "咗 · 緊 · 過",
      rule: "Completed Action 咗",
      en: "I bought two cups of iced lemon tea.",
      zh: "我買咗兩杯凍檸茶。",
      py: "ngo5 maai5 zo2 loeng5 bui1 dung3 ning4 caa4.",
      tokens: [["我", "ngo5"], ["買咗", "maai5 zo2"], ["兩杯", "loeng5 bui1"], ["凍檸茶", "dung3 ning4 caa4"]],
      note: "Attach 咗 (zo2) directly after the verb 買, and use 兩 (loeng5) before 杯."
    },
    {
      topic: "咗 · 緊 · 過",
      rule: "Ongoing Action 緊",
      en: "She is listening to Cantonese songs right now.",
      zh: "佢聽緊廣東歌。",
      py: "keoi5 teng1 gan2 Gwong2 dung1 go1.",
      tokens: [["佢", "keoi5"], ["聽緊", "teng1 gan2"], ["廣東歌", "Gwong2 dung1 go1"]],
      note: "Verb + 緊 (gan2) shows an action currently in progress."
    },
    {
      topic: "咗 · 緊 · 過",
      rule: "Past Experience 過",
      en: "Have you ever been to Kowloon?",
      zh: "你有冇去過九龍？",
      py: "nei5 jau5 mou5 heoi3 gwo3 Gau2 lung4?",
      tokens: [["你", "nei5"], ["有冇", "jau5 mou5"], ["去過", "heoi3 gwo3"], ["九龍", "Gau2 lung4"]],
      note: "Use 有冇 + Verb + 過 to ask 'Have you ever...?'"
    },
    {
      topic: "咗 · 緊 · 過",
      rule: "Result + 咗",
      en: "We have finished eating dinner.",
      zh: "我哋食完晚飯啦。",
      py: "ngo5 dei6 sik6 jyun4 maan5 faan6 laa1.",
      tokens: [["我哋", "ngo5 dei6"], ["食完", "sik6 jyun4"], ["晚飯", "maan5 faan6"], ["啦", "laa1"]],
      note: "完 (jyun4) attaches after the verb for 'finish', with 啦 marking the new state."
    },

    /* Topic 4: Comparisons & 啲 */
    {
      topic: "Comparisons & 啲",
      rule: "Adj + 過 Comparison",
      en: "Today is much hotter than yesterday.",
      zh: "今日熱過尋日好多。",
      py: "gam1 jat6 jit6 gwo3 cam4 jat6 hou2 do1.",
      tokens: [["今日", "gam1 jat6"], ["熱過", "jit6 gwo3"], ["尋日", "cam4 jat6"], ["好多", "hou2 do1"]],
      note: "Colloquial Cantonese comparison: A + Adjective + 過 + B (+ 好多 'much more')."
    },
    {
      topic: "Comparisons & 啲",
      rule: "Adj + 啲 ('a bit more')",
      en: "Please speak a little bit slower.",
      zh: "唔該你講慢啲。",
      py: "m4 goi1 nei5 gong2 maan6 di1.",
      tokens: [["唔該", "m4 goi1"], ["你", "nei5"], ["講", "gong2"], ["慢啲", "maan6 di1"]],
      note: "Place 啲 (di1) directly after an adjective to mean 'a bit more'."
    },
    {
      topic: "Comparisons & 啲",
      rule: "呢啲 Plural Demonstrative",
      en: "These egg tarts are very fresh.",
      zh: "呢啲蛋撻好新鮮。",
      py: "ni1 di1 daan6 taat1 hou2 san1 sin1.",
      tokens: [["呢啲", "ni1 di1"], ["蛋撻", "daan6 taat1"], ["好", "hou2"], ["新鮮", "san1 sin1"]],
      note: "呢啲 (ni1 di1) means 'these'; 嗰啲 (go2 di1) means 'those'."
    },
    {
      topic: "Comparisons & 啲",
      rule: "同……一樣 Equal Comparison",
      en: "This shirt is just as pretty as that one.",
      zh: "呢件衫同嗰件一樣咁靚。",
      py: "ni1 gin6 saam1 tung4 go2 gin6 jat1 joeng6 gam3 leng3.",
      tokens: [["呢件衫", "ni1 gin6 saam1"], ["同", "tung4"], ["嗰件", "go2 gin6"], ["一樣", "jat1 joeng6"], ["咁靚", "gam3 leng3"]],
      note: "A + 同 + B + 一樣 + 咁 + Adjective expresses 'as Adj as'."
    },

    /* Topic 5: Connectors & Particles */
    {
      topic: "Connectors & Particles",
      rule: "將 Object-Fronting",
      en: "Please put the key inside the bag.",
      zh: "唔該將條鎖匙放落袋入面。",
      py: "m4 goi1 zoeng1 tiu4 so2 si4 fong3 lok6 doi6 jap6 min6.",
      tokens: [["唔該", "m4 goi1"], ["將", "zoeng1"], ["條鎖匙", "tiu4 so2 si4"], ["放落", "fong3 lok6"], ["袋入面", "doi6 jap6 min6"]],
      note: "Use 將 (zoeng1) + object before the verb + directional result (放落)."
    },
    {
      topic: "Connectors & Particles",
      rule: "因為……所以",
      en: "Because it's raining, we are taking a taxi.",
      zh: "因為落雨，所以我哋搭的士。",
      py: "jan1 wai6 lok6 jyu5, so2 ji5 ngo5 dei6 daap3 dik1 si2.",
      tokens: [["因為", "jan1 wai6"], ["落雨", "lok6 jyu5"], ["所以", "so2 ji5"], ["我哋", "ngo5 dei6"], ["搭的士", "daap3 dik1 si2"]],
      note: "Cantonese pairs 因為 (because) and 所以 (so) across the two clauses."
    },
    {
      topic: "Connectors & Particles",
      rule: "雖然……但係",
      en: "Although Cantonese has six tones, it is very fun.",
      zh: "雖然廣東話有六個聲調，但係好好玩。",
      py: "seoi1 jin4 Gwong2 dung1 waa2 jau5 luk6 go3 sing1 diu6, daan6 hai6 hou2 hou2 waan2.",
      tokens: [["雖然", "seoi1 jin4"], ["廣東話有六個聲調", "Gwong2 dung1 waa2 jau5 luk6 go3 sing1 diu6"], ["但係", "daan6 hai6"], ["好好玩", "hou2 hou2 waan2"]],
      note: "雖然 (although) pairs with 但係 (but) in Cantonese."
    },
    {
      topic: "Connectors & Particles",
      rule: "Surprise Particle 喎",
      en: "Oh! Today is actually really cold!",
      zh: "今日原來真係好凍喎！",
      py: "gam1 jat6 jyun4 loi4 zan1 hai6 hou2 dung3 wo3!",
      tokens: [["今日", "gam1 jat6"], ["原來", "jyun4 loi4"], ["真係", "zan1 hai6"], ["好凍", "hou2 dung3"], ["喎", "wo3"]],
      note: "喎 (wo3) at the end marks mild surprise or a newly noticed realization."
    }
  ],

  /* 05 Common English-speaker mistakes */
  mistakes: [
    [
      "我係好忙。",
      "我好忙。",
      "ngo5 hai6 hou2 mong4.",
      "ngo5 hou2 mong4.",
      "Don't put 係 (am/is/are) before an adjective. 好 (hou2) already links the subject and the adjective."
    ],
    [
      "我唔有錢。",
      "我冇錢。",
      "ngo5 m4 jau5 cin2.",
      "ngo5 mou5 cin2.",
      "Never negate 有 with 唔! Cantonese has a dedicated verb 冇 (mou5) meaning 'not have'."
    ],
    [
      "二個朋友",
      "兩個朋友",
      "ji6 go3 pang4 jau5",
      "loeng5 go3 pang4 jau5",
      "Before a classifier (個, 杯, 本, 隻), always use 兩 (loeng5), never 二 (ji6)."
    ],
    [
      "我返工喺中環。",
      "我喺中環返工。",
      "ngo5 faan1 gung1 hai2 Zung1 waan4.",
      "ngo5 hai2 Zung1 waan4 faan1 gung1.",
      "Location phrases with 喺 (hai2 + place) must go BEFORE the action verb, not at the end like English."
    ],
    [
      "你去唔去？ — 係。",
      "你去唔去？ — 去。/ 唔去。",
      "nei5 heoi3 m4 heoi3? — hai6.",
      "nei5 heoi3 m4 heoi3? — heoi3. / m4 heoi3.",
      "There isn't one universal 'yes'. Echo the verb from the question (去 for yes, 唔去 for no); only use 係 when the question asks 係."
    ],
    [
      "我可以有一杯奶茶嗎？",
      "唔該，我要一杯熱奶茶。",
      "ngo5 ho2 ji5 jau5 jat1 bui1 naai5 caa4 maa3?",
      "m4 goi1, ngo5 jiu3 jat1 bui1 jit6 naai5 caa4.",
      "'Can I have...' doesn't translate word-for-word. In Hong Kong, saying 唔該，我要…… is polite and natural."
    ],
    [
      "我尋日唔去。",
      "我尋日冇去。",
      "ngo5 cam4 jat6 m4 heoi3.",
      "ngo5 cam4 jat6 mou5 heoi3.",
      "唔 negates present habits, wishes, or future plans. For something that didn't happen in the past, use 冇 (mou5)."
    ],
    [
      "三個學生們 / 三書",
      "三個學生 / 三本書",
      "saam1 go3 hok6 saang1 mun4 / saam1 syu1",
      "saam1 go3 hok6 saang1 / saam1 bun2 syu1",
      "Numbers ALWAYS require a classifier (個 for people, 本 for books), and nouns never take a plural suffix when counted."
    ]
  ],

  /* 06 Cantonese proverbs & idioms (諺語 / 成語) */
  idioms: [
    {
      cat: "Daily Life & Culture",
      zh: "雞同鴨講",
      py: "gai1 tung4 aap3 gong2",
      literal: "Chicken talking with a duck",
      meaning: "Talking at cross purposes; complete miscommunication.",
      story: "An iconic Hong Kong Cantonese proverb: imagine a chicken clucking and a duck quacking earnestly at each other—neither understands a single word! Cantonese speakers use it humorously whenever two people speak different languages or completely miss each other's point.",
      exZh: "我唔識法文，佢又唔識英文，傾起上嚟真係雞同鴨講。",
      exPy: "ngo5 m4 sik1 Faat3 man2, keoi5 jau6 m4 sik1 Jing1 man2, king1 hei2 soeng5 lai4 zan1 hai6 gai1 tung4 aap3 gong2.",
      exEn: "I don't know French and he doesn't know English—trying to chat was like a chicken talking to a duck."
    },
    {
      cat: "Daily Life & Culture",
      zh: "畫蛇添足",
      py: "waa6 se4 tim1 zuk1",
      literal: "Draw a snake and add feet",
      meaning: "Ruining something good by adding unnecessary extras; overdoing it.",
      story: "In ancient Chu, retainers raced to draw a snake on the ground to win a jug of wine. The fastest artist finished early, grew cocky, and added feet to his snake. Before he could finish, a rival grabbed the wine, pointing out that snakes don't have feet!",
      exZh: "呢份報告已經好清楚，唔使再寫啦，再寫就畫蛇添足㗎啦。",
      exPy: "ni1 fan6 bou3 gou3 ji5 ging1 hou2 cing1 co2, m4 sai2 zoi3 se2 laa1, zoi3 se2 zau6 waa6 se4 tim1 zuk1 gaa3 laa1.",
      exEn: "This report is already super clear—no need to add more, or you'll just be painting feet on a snake."
    },
    {
      cat: "Wisdom & Perspective",
      zh: "塞翁失馬",
      py: "coi3 jung1 sat1 maa5",
      literal: "The frontier old man loses his horse",
      meaning: "A blessing in disguise; misfortune can turn into good fortune.",
      story: "An old man on the northern frontier lost his prize horse, yet stayed calm when neighbours pitied him. Months later, the horse returned with fine wild steeds. When his son broke a leg riding one, war broke out—and the son's injury spared him from conscription.",
      exZh: "塞翁失馬，焉知非福，今次面試唔成功可能係好事嚟。",
      exPy: "coi3 jung1 sat1 maa5, jin1 zi1 fei1 fuk1, gam1 ci3 min6 si3 m4 sing4 gung1 ho2 nang4 hai6 hou2 si6 lai4.",
      exEn: "A blessing in disguise—not passing this interview might actually turn out to be a good thing."
    },
    {
      cat: "Wisdom & Perspective",
      zh: "各花入各眼",
      py: "gok3 faa1 jap6 gok3 ngaan5",
      literal: "Each flower enters its own eye",
      meaning: "Beauty is in the eye of the beholder; everyone has different tastes.",
      story: "A beloved Cantonese saying celebrating personal taste. Just as one person admires roses while another prefers orchids, people naturally fall for different styles, foods, and partners without anyone being 'wrong'.",
      exZh: "你覺得呢件衫麻麻地，不過各花入各眼，我就好鍾意啦。",
      exPy: "nei5 gok3 dak1 ni1 gin6 saam1 maa4 maa2 dei2, bat1 gwo3 gok3 faa1 jap6 gok3 ngaan5, ngo5 zau6 hou2 zung1 ji3 laa1.",
      exEn: "You think this shirt is just so-so, but each to their own—I really like it!"
    },
    {
      cat: "Learning & Perseverance",
      zh: "半途而廢",
      py: "bun3 tou4 ji4 fai3",
      literal: "Halfway along the road, abandon it",
      meaning: "Give up halfway; quit before finishing.",
      story: "When scholar Yue Yangzi returned home prematurely after just one year of study, his wife took scissors to her loom and threatened to cut her half-woven silk, showing that stopping midway ruins all prior effort. Ashamed, he returned to finish seven years of study.",
      exZh: "學廣東話最緊要日日聽、日日講，千祈唔好半途而廢。",
      exPy: "hok6 Gwong2 dung1 waa2 zeoi3 gan2 jiu3 jat6 jat6 teng1, jat6 jat6 gong2, cin1 kei4 m4 hou2 bun3 tou4 ji4 fai3.",
      exEn: "The key to learning Cantonese is listening and speaking every day—whatever you do, don't give up halfway."
    },
    {
      cat: "Strategy & Action",
      zh: "一石二鳥",
      py: "jat1 sek6 ji6 niu5",
      literal: "One stone, two birds",
      meaning: "Kill two birds with one stone; achieve two aims with one effort.",
      story: "A vivid expression shared across East Asian and Western idioms for smart efficiency—solving two goals or gaining two benefits from a single well-chosen action.",
      exZh: "睇港產片既可以學廣東話，又可以放鬆心情，真係一石二鳥。",
      exPy: "tai2 Gong2 caan2 pin2 gei3 ho2 ji5 hok6 Gwong2 dung1 waa2, jau6 ho2 ji5 fong3 sung1 sam1 cing4, zan1 hai6 jat1 sek6 ji6 niu5.",
      exEn: "Watching Hong Kong movies lets you learn Cantonese and relax at the same time—truly killing two birds with one stone."
    },
    {
      cat: "Learning & Perseverance",
      zh: "慢工出細貨",
      py: "maan6 gung1 ceot1 sai3 fo3",
      literal: "Slow work produces fine goods",
      meaning: "Quality takes time; patience and care yield craftsmanship.",
      story: "Born in traditional workshops of Guangzhou and Hong Kong, this proverb reminds artisans—and language learners—that rushing produces sloppy results, while steady, attentive effort creates lasting quality.",
      exZh: "學聲調唔使急，慢工出細貨，練熟咗就自然準。",
      exPy: "hok6 sing1 diu6 m4 sai2 gap1, maan6 gung1 ceot1 sai3 fo3, lin6 suk6 zo2 zau6 zi6 jin4 zeon2.",
      exEn: "No need to rush learning tones—quality takes time, and once practiced well they become naturally accurate."
    },
    {
      cat: "Daily Life & Culture",
      zh: "入鄉隨俗",
      py: "jap6 hoeng1 ceoi4 zuk6",
      literal: "Enter the village, follow the customs",
      meaning: "When in Rome, do as the Romans do.",
      story: "Recorded in classical etiquette texts, wise guests observe and respect local customs—like tapping two fingers on the table in a Hong Kong teahouse ('kau tau') to thank someone who pours your tea.",
      exZh: "喺香港飲茶，人哋幫你斟茶要叩兩下枱，呢啲就係入鄉隨俗。",
      exPy: "hai2 Hoeng1 Gong2 jam2 caa4, jan4 dei6 bong1 nei5 zam1 caa4 jiu3 kau3 loeng5 haa5 toi2, ni1 di1 zau6 hai6 jap6 hoeng1 ceoi4 zuk6.",
      exEn: "At yum cha in Hong Kong, tapping the table twice when someone pours your tea is following local custom."
    }
  ],

  /* 07 Quick quiz: [question, options, correctIdx, explanation, optsPy, qPy] */
  quiz: [
    [
      "How do you say 'I'm very busy' in Cantonese?",
      ["我係好忙。", "我好忙。", "我忙係。"],
      1,
      "Never put 係 before an adjective. 好 (hou2) links the subject and adjective naturally.",
      ["ngo5 hai6 hou2 mong4.", "ngo5 hou2 mong4.", "ngo5 mong4 hai6."]
    ],
    [
      "How do you say 'I don't have money'?",
      ["我唔有錢。", "我冇錢。", "我沒錢。"],
      1,
      "Cantonese uses 冇 (mou5) for 'don't have / there isn't'—never 唔有.",
      ["ngo5 m4 jau5 cin2.", "ngo5 mou5 cin2.", "ngo5 mut6 cin2."]
    ],
    [
      "Which syllable means 'to buy' vs 'to sell'?",
      ["買 maai5 (buy) / 賣 maai6 (sell)", "買 maai6 (buy) / 賣 maai5 (sell)", "買 maai1 (buy) / 賣 maai3 (sell)"],
      0,
      "買 is tone 5 (low rising, maai5) and 賣 is tone 6 (low flat, maai6).",
      ["maai5 / maai6", "maai6 / maai5", "maai1 / maai3"]
    ],
    [
      "How do you say 'I didn't go yesterday'?",
      ["我尋日唔去。", "我尋日冇去。", "我唔去尋日。"],
      1,
      "Use 冇 (mou5) before a verb to negate a past action, and put the time word 尋日 before the verb.",
      ["ngo5 cam4 jat6 m4 heoi3.", "ngo5 cam4 jat6 mou5 heoi3.", "ngo5 m4 heoi3 cam4 jat6."]
    ],
    [
      "How do you say 'two cups of milk tea'?",
      ["二杯奶茶", "兩杯奶茶", "兩個奶茶"],
      1,
      "Always use 兩 (loeng5) before a classifier, and cups take 杯 (bui1).",
      ["ji6 bui1 naai5 caa4", "loeng5 bui1 naai5 caa4", "loeng5 go3 naai5 caa4"]
    ],
    [
      "How do you say 'I work in Central'?",
      ["我返工喺中環。", "我喺中環返工。", "我中環返工喺。"],
      1,
      "喺 + location always comes BEFORE the verb in Cantonese.",
      ["ngo5 faan1 gung1 hai2 Zung1 waan4.", "ngo5 hai2 Zung1 waan4 faan1 gung1.", "ngo5 Zung1 waan4 faan1 gung1 hai2."]
    ],
    [
      "What does 緊 (gan2) in 我食緊飯 mean?",
      ["I have already eaten", "I am eating right now", "I have eaten before"],
      1,
      "Verb + 緊 marks an ongoing action ('-ing'). 咗 marks completion and 過 marks past experience.",
      ["", "", ""],
      "ngo5 sik6 gan2 faan6"
    ],
    [
      "How do you naturally say 'Today is hotter than yesterday' in spoken Cantonese?",
      ["今日熱過尋日。", "今日熱比尋日。", "今日尋日熱。"],
      0,
      "Spoken Cantonese uses A + Adjective + 過 (gwo3) + B for comparisons.",
      ["gam1 jat6 jit6 gwo3 cam4 jat6.", "gam1 jat6 jit6 bei2 cam4 jat6.", "gam1 jat6 cam4 jat6 jit6."]
    ],
    [
      "When you want the bill at a Hong Kong restaurant, what should you say?",
      ["唔該埋單！", "多謝食飯！", "對唔住買單！"],
      0,
      "唔該埋單 (m4 goi1 maai4 daan1) is the standard polite way to ask for the cheque.",
      ["m4 goi1 maai4 daan1!", "do1 ze6 sik6 faan6!", "deoi3 m4 zyu6 maai5 daan1!"]
    ],
    [
      "Which Cantonese proverb means 'talking past each other / total miscommunication'?",
      ["雞同鴨講", "各花入各眼", "慢工出細貨"],
      0,
      "雞同鴨講 (gai1 tung4 aap3 gong2) literally means 'a chicken talking to a duck'.",
      ["gai1 tung4 aap3 gong2", "gok3 faa1 jap6 gok3 ngaan5", "maan6 gung1 ceot1 sai3 fo3"]
    ]
  ],

  /* 02b Visual Root Word Clouds (12 roots, 6 spokes each) */
  wordClouds: [
    {
      root: "食",
      py: "sik6",
      en: "to eat",
      note: "Combine 食 with meals of the day, utensils, or adjectives to talk about food anywhere in Hong Kong.",
      spokes: [
        ["食飯", "sik6 faan6", "eat a meal / rice"],
        ["食早餐", "sik6 zou2 caan1", "eat breakfast"],
        ["食晏", "sik6 aan3", "have lunch"],
        ["食宵夜", "sik6 siu1 je6", "eat late-night supper"],
        ["好食", "hou2 sik6", "delicious"],
        ["食物", "sik6 mat6", "food"]
      ]
    },
    {
      root: "飲",
      py: "jam2",
      en: "to drink",
      note: "From morning dim sum (飲茶) to drinks and soup, Cantonese uses 飲 for every beverage (even soup!).",
      spokes: [
        ["飲茶", "jam2 caa4", "go for dim sum"],
        ["飲水", "jam2 seoi2", "drink water"],
        ["飲湯", "jam2 tong1", "have soup"],
        ["飲酒", "jam2 zau2", "drink alcohol"],
        ["飲品", "jam2 ban2", "beverage / drink"],
        ["好飲", "hou2 jam2", "tasty (to drink)"]
      ]
    },
    {
      root: "睇",
      py: "tai2",
      en: "to look / watch / read",
      note: "In Cantonese, 睇 covers looking, reading books, watching movies, and even seeing a doctor.",
      spokes: [
        ["睇書", "tai2 syu1", "read a book"],
        ["睇戲", "tai2 hei3", "watch a movie"],
        ["睇電視", "tai2 din6 si6", "watch TV"],
        ["睇醫生", "tai2 ji1 sang1", "see a doctor"],
        ["睇新聞", "tai2 san1 man4", "read/watch the news"],
        ["好睇", "hou2 tai2", "good-looking / entertaining"]
      ]
    },
    {
      root: "講",
      py: "gong2",
      en: "to speak / say / tell",
      note: "講 is the everyday Cantonese verb for speaking languages, chatting, joking, and telling stories.",
      spokes: [
        ["講粵語", "gong2 Jyut6 jyu5", "speak Cantonese"],
        ["講英文", "gong2 Jing1 man2", "speak English"],
        ["講笑", "gong2 siu3", "joke / kid around"],
        ["講真", "gong2 zan1", "to be honest / seriously"],
        ["講電話", "gong2 din6 waa2", "talk on the phone"],
        ["講故仔", "gong2 gu2 zai2", "tell a story"]
      ]
    },
    {
      root: "行",
      py: "haang4",
      en: "to walk / go on foot",
      note: "While Mandarin uses 走 for walking, Cantonese uses 行 (haang4) for walking, shopping strolls, and hiking.",
      spokes: [
        ["行路", "haang4 lou6", "walk / go on foot"],
        ["行街", "haang4 gaai1", "go window-shopping / stroll"],
        ["行山", "haang4 saan1", "go hiking"],
        ["行開", "haang4 hoi1", "step away for a moment"],
        ["行人路", "haang4 jan4 lou6", "sidewalk / pavement"],
        ["慢慢行", "maan6 maan2 haang4", "walk safely (farewell)"]
      ]
    },
    {
      root: "打",
      py: "daa2",
      en: "to hit / do / play",
      note: "Just like English 'take' or 'make', 打 powers calls, typing, sports, discounts, and hotpot!",
      spokes: [
        ["打電話", "daa2 din6 waa2", "make a phone call"],
        ["打字", "daa2 zi6", "to type"],
        ["打邊爐", "daa2 bin1 lou4", "have hotpot"],
        ["打波", "daa2 bo1", "play ball sports"],
        ["打折", "daa2 zit3", "give a discount"],
        ["打工", "daa2 gung1", "work a job"]
      ]
    },
    {
      root: "電",
      py: "din6",
      en: "electricity",
      note: "Once you know 電 means electricity, Hong Kong's tech and transport vocabulary clicks instantly.",
      spokes: [
        ["電腦", "din6 nou5", "computer (electric brain)"],
        ["電話", "din6 waa2", "telephone"],
        ["電視", "din6 si6", "television"],
        ["電影", "din6 jing2", "movie / cinema film"],
        ["電車", "din6 ce1", "tram (HK 'ding-ding')"],
        ["電池", "din6 ci4", "battery"]
      ]
    },
    {
      root: "車",
      py: "ce1",
      en: "vehicle / wheeled transport",
      note: "Almost every wheeled vehicle and transit verb in Hong Kong centers on 車.",
      spokes: [
        ["火車", "fo2 ce1", "train"],
        ["私家車", "si1 gaa1 ce1", "private car"],
        ["單車", "daan1 ce1", "bicycle"],
        ["上車", "soeng5 ce1", "get on a vehicle"],
        ["落車", "lok6 ce1", "get off a vehicle"],
        ["轉車", "zyun3 ce1", "transfer / change trains"]
      ]
    },
    {
      root: "心",
      py: "sam1",
      en: "heart / mind / feeling",
      note: "Cantonese locates feelings and attention in the heart (心)—just add an adjective in front.",
      spokes: [
        ["開心", "hoi1 sam1", "happy / joyful"],
        ["小心", "siu2 sam1", "be careful"],
        ["關心", "gwaan1 sam1", "care about"],
        ["放心", "fong3 sam1", "feel relieved / rest assured"],
        ["細心", "sai3 sam1", "attentive / meticulous"],
        ["專心", "zyun1 sam1", "focused / concentrated"]
      ]
    },
    {
      root: "水",
      py: "seoi2",
      en: "water / liquid",
      note: "From fruit and hot water to Hong Kong's famous '吹水' (chatting), 水 flows everywhere.",
      spokes: [
        ["生果 / 水果", "saang1 gwo2 / seoi2 gwo2", "fruit"],
        ["熱水", "jit6 seoi2", "hot water"],
        ["凍水", "dung3 seoi2", "cold water"],
        ["香水", "hoeng1 seoi2", "perfume"],
        ["水平", "seoi2 ping4", "level / standard"],
        ["吹水", "ceoi1 seoi2", "chat / shoot the breeze"]
      ]
    },
    {
      root: "好",
      py: "hou2",
      en: "good / very / pleasant to...",
      note: "好 works both as 'very' before adjectives and 'pleasant to...' before sense verbs.",
      spokes: [
        ["好食", "hou2 sik6", "delicious"],
        ["好睇", "hou2 tai2", "good-looking / great to watch"],
        ["好聽", "hou2 teng1", "pleasant to listen to"],
        ["好玩", "hou2 waan2", "fun"],
        ["好似", "hou2 ci5", "seem like / resemble"],
        ["好耐", "hou2 noi6", "a very long time"]
      ]
    },
    {
      root: "家",
      py: "gaa1",
      en: "home / family / specialist",
      note: "家 means family or home, and at the end of a noun it forms experts like writer or artist.",
      spokes: [
        ["家人", "gaa1 jan4", "family members"],
        ["大家", "daai6 gaa1", "everyone"],
        ["國家", "gwok3 gaa1", "country / nation"],
        ["返屋企 / 回家", "faan1 uk1 kei2 / wui4 gaa1", "go home"],
        ["作家", "zok3 gaa1", "writer / author"],
        ["畫家", "waa6 gaa1", "painter / artist"]
      ]
    }
  ]
};
