/* Cantonese Jyutping (粵拼) phonology engine — 19 initials, 56 finals, 6 tones. */
window.JYUTPING = (function () {
  const TONES = [
    { n: 1, name: "1st tone", zh: "陰平 · 高平", contour: "high flat (55)", ex: ["詩", "si1", "poem"] },
    { n: 2, name: "2nd tone", zh: "陰上 · 高升", contour: "high rising (25)", ex: ["史", "si2", "history"] },
    { n: 3, name: "3rd tone", zh: "陰去 · 中平", contour: "mid flat (33)", ex: ["試", "si3", "try"] },
    { n: 4, name: "4th tone", zh: "陽平 · 低降", contour: "low falling (21)", ex: ["時", "si4", "time"] },
    { n: 5, name: "5th tone", zh: "陽上 · 低升", contour: "low rising (23)", ex: ["市", "si5", "market"] },
    { n: 6, name: "6th tone", zh: "陽去 · 低平", contour: "low flat (22)", ex: ["事", "si6", "matter"] }
  ];

  const INITIAL_GROUPS = [
    {
      key: "lips",
      name: "Lips",
      zh: "雙唇 / 唇齒音",
      tip: "b, p, m, f — just like English, except b is unaspirated (no puff of air) and p has a strong puff.",
      items: [
        ["b", "爸", "baa1", "like 'p' in 'spin' (no puff of air)"],
        ["p", "怕", "paa3", "strong puff of air, like 'p' in 'pie'"],
        ["m", "媽", "maa1", "like English 'm'"],
        ["f", "花", "faa1", "like English 'f'"]
      ]
    },
    {
      key: "tip",
      name: "Tongue tip",
      zh: "舌尖音",
      tip: "d/t differ by a puff of air. n and l are distinct in careful speech, though many HK speakers merge initial n → l.",
      items: [
        ["d", "大", "daai6", "like 't' in 'stop' (no puff)"],
        ["t", "他", "taa1", "strong puff, like 't' in 'top'"],
        ["n", "你", "nei5", "like English 'n'"],
        ["l", "來", "loi4", "like English 'l'"]
      ]
    },
    {
      key: "back",
      name: "Back of tongue & throat",
      zh: "舌根 / 喉音",
      tip: "ng- starts syllables with the '-ng' sound from 'sing'. g/k differ by a puff of air.",
      items: [
        ["g", "家", "gaa1", "like 'k' in 'sky' (no puff)"],
        ["k", "卡", "kaa1", "strong puff, like 'k' in 'kite'"],
        ["ng", "我", "ngo5", "like 'ng' in 'sing', at the start"],
        ["h", "好", "hou2", "like English 'h'"]
      ]
    },
    {
      key: "labial",
      name: "Rounded back",
      zh: "圓唇舌根音",
      tip: "gw and kw round your lips as you say g or k (like 'qu' in 'queen').",
      items: [
        ["gw", "國", "gwok3", "g + w together, like 'gu' in 'guava'"],
        ["kw", "群", "kwan4", "k + w with a puff, like 'qu' in 'queen'"],
        ["w", "話", "waa6", "like English 'w'"]
      ]
    },
    {
      key: "sibilant",
      name: "Sibilants & glide",
      zh: "齒齦 / 硬齶音",
      tip: "z/c/s are crisp dental/alveolar sounds. j is ALWAYS pronounced like English 'y' in 'yes' (never like 'j' in 'jump'!).",
      items: [
        ["z", "早", "zou2", "like 'dz' in 'cards' (no puff)"],
        ["c", "茶", "caa4", "like 'ts' in 'cats' with a strong puff"],
        ["s", "三", "saam1", "like English 's'"],
        ["j", "一", "jat1", "like 'y' in 'yes' (NOT English 'j')"]
      ]
    }
  ];

  const FINAL_GROUPS = [
    {
      key: "aa",
      name: "Long 'aa' finals",
      zh: "長音 aa",
      tip: "aa is a long, open 'ah' (like 'father'). -p, -t, -k are unreleased stops: close your mouth/tongue without puffing out.",
      items: [
        ["aa", "花", "faa1", "long 'ah' as in 'father'"],
        ["aai", "大", "daai6", "long 'eye'"],
        ["aau", "包", "baau1", "long 'ow' as in 'cow'"],
        ["aam", "三", "saam1", "long 'ahm'"],
        ["aan", "山", "saan1", "long 'ahn'"],
        ["aang", "行", "haang4", "long 'ahng'"],
        ["aap", "鴨", "aap3", "'ahp' (lips close silently)"],
        ["aat", "八", "baat3", "'aht' (tongue stops at teeth)"],
        ["aak", "百", "baak3", "'ahk' (back stops silently)"]
      ]
    },
    {
      key: "a",
      name: "Short 'a' finals",
      zh: "短音 a",
      tip: "Single 'a' in Jyutping is short and clipped (like 'u' in 'but'), never on its own—always followed by a glide or consonant.",
      items: [
        ["ai", "係", "hai6", "short 'uh-ee'"],
        ["au", "口", "hau2", "short 'uh-oo'"],
        ["am", "心", "sam1", "short 'uhm' (like 'some')"],
        ["an", "新", "san1", "short 'uhn' (like 'sun')"],
        ["ang", "等", "dang2", "short 'uhng' (like 'sung')"],
        ["ap", "十", "sap6", "short 'uhp'"],
        ["at", "一", "jat1", "short 'uht'"],
        ["ak", "北", "bak1", "short 'uhk'"]
      ]
    },
    {
      key: "e",
      name: "Open 'e' finals",
      zh: "e 韻母",
      tip: "e is like 'e' in 'bet' (or 'eh'). ei is like 'ay' in 'say'.",
      items: [
        ["e", "寫", "se2", "'eh' as in 'bed'"],
        ["ei", "你", "nei5", "'ay' as in 'say'"],
        ["eu", "掉", "deu6", "'eh-oo' (rare colloquial)"],
        ["em", "舔", "lem2", "'ehm' (colloquial)"],
        ["eng", "聽", "teng1", "'ehng'"],
        ["ep", "夾", "gep6", "'ehp'"],
        ["ek", "食", "sik6", "'ehk' (as in 踢 tek3)"]
      ]
    },
    {
      key: "i",
      name: "High 'i' finals",
      zh: "i 韻母",
      tip: "i is 'ee' as in 'see'. Before -ng and -k it relaxes slightly toward 'ih' as in 'sing'/'sick'.",
      items: [
        ["i", "知", "zi1", "'ee' as in 'see'"],
        ["iu", "叫", "giu3", "'ee-oo'"],
        ["im", "點", "dim2", "'eem'"],
        ["in", "天", "tin1", "'een'"],
        ["ing", "明", "ming4", "'ihng' as in 'sing'"],
        ["ip", "接", "zip3", "'eep'"],
        ["it", "熱", "jit6", "'eet'"],
        ["ik", "食", "sik6", "'ihk' as in 'sick'"]
      ]
    },
    {
      key: "o",
      name: "Open 'o' finals",
      zh: "o 韻母",
      tip: "o is rounded 'aw' as in 'law'. ou is 'oh' as in 'go'.",
      items: [
        ["o", "多", "do1", "'aw' as in 'law'"],
        ["oi", "愛", "oi3", "'oy' as in 'boy'"],
        ["ou", "好", "hou2", "'oh' as in 'go'"],
        ["on", "安", "on1", "'awn'"],
        ["ong", "講", "gong2", "'awng'"],
        ["ot", "喝", "hot3", "'awt'"],
        ["ok", "學", "hok6", "'awk'"]
      ]
    },
    {
      key: "u",
      name: "Back 'u' finals",
      zh: "u 韻母",
      tip: "u is 'oo' as in 'food'. Before -ng and -k it is slightly shorter.",
      items: [
        ["u", "苦", "fu2", "'oo' as in 'food'"],
        ["ui", "會", "wui5", "'oo-ee'"],
        ["un", "碗", "wun2", "'oon'"],
        ["ung", "中", "zung1", "'oong'"],
        ["ut", "活", "wut6", "'oot'"],
        ["uk", "屋", "uk1", "'ook'"]
      ]
    },
    {
      key: "oe-eo",
      name: "Rounded front 'oe / eo'",
      zh: "圓唇前韻母",
      tip: "Say 'eh' or 'uh' while rounding your lips like 'oo' — unique to Cantonese!",
      items: [
        ["oe", "靴", "hoe1", "rounded 'uh' (like French 'eu')"],
        ["oeng", "想", "soeng2", "rounded 'uhng'"],
        ["oet", "𠽌", "soet1", "rounded 'uht'"],
        ["oek", "腳", "goek3", "rounded 'uhk'"],
        ["eoi", "去", "heoi3", "rounded 'uh-ee'"],
        ["eon", "春", "ceon1", "rounded 'uhn'"],
        ["eot", "出", "ceot1", "rounded 'uht'"]
      ]
    },
    {
      key: "yu",
      name: "Rounded 'yu' finals",
      zh: "yu 韻母",
      tip: "Say 'ee' while rounding your lips tightly into a small circle (like Mandarin ü or German ü).",
      items: [
        ["yu", "魚", "jyu4", "rounded 'ee' (say 'ee' with 'oo' lips)"],
        ["yun", "完", "jyun4", "rounded 'een'"],
        ["yut", "月", "jyut6", "rounded 'eet'"]
      ]
    },
    {
      key: "nasal",
      name: "Syllabic nasals",
      zh: "自成音節鼻音",
      tip: "m and ng can form full syllables on their own without any vowel!",
      items: [
        ["m", "唔", "m4", "hum 'mmm' (meaning 'not')"],
        ["ng", "五", "ng5", "hum 'nggg' (number 5)"]
      ]
    }
  ];

  const ALL_INITIALS = ["gw", "kw", "ng", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "w", "z", "c", "s", "j"];
  const VALID_FINALS = new Set(FINAL_GROUPS.flatMap((g) => g.items.map((it) => it[0])));
  const INI_TO_GROUP = {};
  INITIAL_GROUPS.forEach((g) => g.items.forEach((it) => { INI_TO_GROUP[it[0]] = g.key; }));
  const FIN_TO_GROUP = {};
  FINAL_GROUPS.forEach((g) => g.items.forEach((it) => { FIN_TO_GROUP[it[0]] = g.key; }));

  function parseOne(raw) {
    const clean = raw.toLowerCase().trim();
    if (!clean) return null;
    const m = clean.match(/^([a-z]+)([1-6])?$/);
    if (!m) return { text: raw, bad: raw };
    const letters = m[1];
    const tone = m[2] ? parseInt(m[2], 10) : 0;
    if (letters === "m" || letters === "ng") {
      return { text: clean, ini: "", fin: letters, tone, base: letters, checked: false };
    }
    let ini = "";
    for (const candidate of ALL_INITIALS) {
      if (letters.startsWith(candidate) && VALID_FINALS.has(letters.slice(candidate.length))) {
        ini = candidate;
        break;
      }
    }
    const fin = letters.slice(ini.length);
    if (!VALID_FINALS.has(fin)) return { text: raw, bad: raw };
    return { text: clean, ini, fin, tone, base: letters, checked: /[ptk]$/.test(fin) };
  }

  function split(input) {
    if (!input) return [];
    const tokens = String(input)
      .replace(/([a-zA-Z]+[1-6])(?=[a-zA-Z])/g, "$1 ")
      .replace(/['’\-]/g, " ")
      .split(/[^a-zA-Z1-6]+/)
      .filter(Boolean);
    return tokens.map(parseOne).filter(Boolean);
  }

  return {
    TONES,
    INITIAL_GROUPS,
    FINAL_GROUPS,
    split,
    groupOfInitial: (ini) => INI_TO_GROUP[ini] || "",
    groupOfFinal: (fin) => FIN_TO_GROUP[fin] || ""
  };
})();
