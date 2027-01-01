(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/generated/language-tables.js
  var require_language_tables = __commonJS({
    "src/generated/language-tables.js"(exports, module) {
      (function initPolyscriptLanguageTables(global) {
        const GOOGLE_TRANSLATE_LANGS2 = {
          // Audited against translate_a/single itself rather than a published list: every code
          // here was verified to return a real translation from the endpoint Polyscript calls.
          // Legacy duplicates are deliberately absent — 'iw' is Hebrew, already listed as 'he',
          // and 'jv' is Javanese, already listed as 'jw'; carrying both would offer the same
          // language twice under two names.
          aa: "Afar",
          ab: "Abkhaz",
          ace: "Acehnese",
          ach: "Acholi",
          af: "Afrikaans",
          ak: "Twi",
          alz: "Alur",
          am: "Amharic",
          ar: "Arabic",
          as: "Assamese",
          av: "Avar",
          awa: "Awadhi",
          ay: "Aymara",
          az: "Azerbaijani",
          ba: "Bashkir",
          bal: "Balochi",
          ban: "Balinese",
          bbc: "Batak Toba",
          bci: "Baoul\xE9",
          be: "Belarusian",
          bem: "Bemba",
          bew: "Betawi",
          bg: "Bulgarian",
          bho: "Bhojpuri",
          bik: "Bikol",
          bm: "Bambara",
          bn: "Bengali",
          bo: "Tibetan",
          br: "Breton",
          bs: "Bosnian",
          bts: "Batak Simalungun",
          btx: "Batak Karo",
          bua: "Buryat",
          ca: "Catalan",
          ceb: "Cebuano",
          cgg: "Kiga",
          ch: "Chamorro",
          chk: "Chuukese",
          chm: "Meadow Mari",
          ckb: "Kurdish (Sorani)",
          cnh: "Hakha Chin",
          co: "Corsican",
          crh: "Crimean Tatar",
          crs: "Seychellois Creole",
          cs: "Czech",
          cv: "Chuvash",
          cy: "Welsh",
          da: "Danish",
          de: "German",
          din: "Dinka",
          doi: "Dogri",
          dov: "Dombe",
          dv: "Dhivehi",
          dyu: "Dyula",
          dz: "Dzongkha",
          ee: "Ewe",
          el: "Greek",
          en: "English",
          eo: "Esperanto",
          es: "Spanish",
          et: "Estonian",
          eu: "Basque",
          fa: "Persian",
          "fa-AF": "Dari",
          ff: "Fulfulde",
          fi: "Finnish",
          fil: "Filipino",
          fj: "Fijian",
          fo: "Faroese",
          fon: "Fon",
          fr: "French",
          "fr-CA": "French (Canada)",
          fur: "Friulian",
          fy: "Frisian",
          ga: "Irish",
          gaa: "Ga",
          gd: "Scots Gaelic",
          gl: "Galician",
          gn: "Guarani",
          gom: "Konkani",
          gu: "Gujarati",
          gv: "Manx",
          ha: "Hausa",
          haw: "Hawaiian",
          he: "Hebrew",
          hi: "Hindi",
          hil: "Hiligaynon",
          hmn: "Hmong",
          hr: "Croatian",
          hrx: "Hunsrik",
          ht: "Haitian Creole",
          hu: "Hungarian",
          hy: "Armenian",
          iba: "Iban",
          id: "Indonesian",
          ig: "Igbo",
          ilo: "Ilocano",
          is: "Icelandic",
          it: "Italian",
          ja: "Japanese",
          jam: "Jamaican Patois",
          jw: "Javanese",
          ka: "Georgian",
          kac: "Jingpo",
          kek: "Q'eqchi'",
          kg: "Kikongo",
          kha: "Khasi",
          kk: "Kazakh",
          km: "Khmer",
          kn: "Kannada",
          ko: "Korean",
          kr: "Kanuri",
          kri: "Krio",
          ktu: "Kituba",
          ku: "Kurdish",
          kv: "Komi",
          ky: "Kyrgyz",
          la: "Latin",
          lb: "Luxembourgish",
          lg: "Luganda",
          li: "Limburgish",
          lij: "Ligurian",
          lmo: "Lombard",
          ln: "Lingala",
          lo: "Lao",
          lt: "Lithuanian",
          ltg: "Latgalian",
          lua: "Luba-Kasai",
          luo: "Luo",
          lus: "Mizo",
          lv: "Latvian",
          mad: "Madurese",
          mai: "Maithili",
          mak: "Makassar",
          mfe: "Mauritian Creole",
          mg: "Malagasy",
          mh: "Marshallese",
          mi: "Maori",
          mk: "Macedonian",
          ml: "Malayalam",
          mn: "Mongolian",
          "mni-Mtei": "Meiteilon (Manipuri)",
          mr: "Marathi",
          ms: "Malay",
          "ms-Arab": "Malay (Jawi)",
          mt: "Maltese",
          mwr: "Marwadi",
          my: "Myanmar (Burmese)",
          "ndc-ZW": "Ndau",
          ne: "Nepali",
          new: "Nepalbhasa (Newari)",
          nl: "Dutch",
          no: "Norwegian",
          nr: "Southern Ndebele",
          nso: "Sepedi",
          nus: "Nuer",
          ny: "Nyanja (Chichewa)",
          oc: "Occitan",
          om: "Oromo",
          or: "Odia (Oriya)",
          os: "Ossetian",
          pa: "Punjabi",
          "pa-Arab": "Punjabi (Shahmukhi)",
          pag: "Pangasinan",
          pam: "Kapampangan",
          pap: "Papiamento",
          pl: "Polish",
          ps: "Pashto",
          pt: "Portuguese",
          "pt-PT": "Portuguese (Portugal)",
          qu: "Quechua",
          rn: "Rundi",
          ro: "Romanian",
          rom: "Romani",
          ru: "Russian",
          rw: "Kinyarwanda",
          sa: "Sanskrit",
          sah: "Yakut",
          sat: "Santali",
          scn: "Sicilian",
          sd: "Sindhi",
          se: "Northern Sami",
          sg: "Sango",
          shn: "Shan",
          si: "Sinhala",
          sk: "Slovak",
          sl: "Slovenian",
          sm: "Samoan",
          sn: "Shona",
          so: "Somali",
          sq: "Albanian",
          sr: "Serbian",
          ss: "Swati",
          st: "Sesotho",
          su: "Sundanese",
          sus: "Susu",
          sv: "Swedish",
          sw: "Swahili",
          szl: "Silesian",
          ta: "Tamil",
          tcy: "Tulu",
          te: "Telugu",
          tet: "Tetum",
          tg: "Tajik",
          th: "Thai",
          ti: "Tigrinya",
          tiv: "Tiv",
          tk: "Turkmen",
          tl: "Tagalog (Filipino)",
          tn: "Tswana",
          to: "Tongan",
          tpi: "Tok Pisin",
          tr: "Turkish",
          trp: "Kokborok",
          ts: "Tsonga",
          tt: "Tatar",
          tum: "Tumbuka",
          ty: "Tahitian",
          tyv: "Tuvan",
          udm: "Udmurt",
          ug: "Uyghur",
          uk: "Ukrainian",
          ur: "Urdu",
          uz: "Uzbek",
          ve: "Venda",
          vec: "Venetian",
          vi: "Vietnamese",
          war: "Waray",
          wo: "Wolof",
          xh: "Xhosa",
          yi: "Yiddish",
          yo: "Yoruba",
          yua: "Yucatec Maya",
          yue: "Cantonese",
          zap: "Zapotec",
          "zh-CN": "Chinese (Simplified)",
          "zh-TW": "Chinese (Traditional)",
          zu: "Zulu"
        };
        function trim(value) {
          return String(value == null ? "" : value).trim();
        }
        function getLanguageLabel(code) {
          const raw = trim(code);
          if (!raw) return "";
          if (Object.prototype.hasOwnProperty.call(GOOGLE_TRANSLATE_LANGS2, raw)) return GOOGLE_TRANSLATE_LANGS2[raw];
          const lower = raw.toLowerCase();
          const entry = Object.entries(GOOGLE_TRANSLATE_LANGS2).find(([c]) => c.toLowerCase() === lower);
          return entry ? entry[1] : raw;
        }
        function isGoogleTranslateLanguage(code) {
          const raw = trim(code);
          if (!raw) return false;
          if (Object.prototype.hasOwnProperty.call(GOOGLE_TRANSLATE_LANGS2, raw)) return true;
          const lower = raw.toLowerCase();
          return Object.keys(GOOGLE_TRANSLATE_LANGS2).some((c) => c.toLowerCase() === lower);
        }
        function resolveLanguageInput2(input) {
          const raw = trim(input);
          if (!raw) return null;
          const lower = raw.toLowerCase();
          if (Object.prototype.hasOwnProperty.call(GOOGLE_TRANSLATE_LANGS2, raw)) return raw;
          const exact = Object.entries(GOOGLE_TRANSLATE_LANGS2).find(
            ([code, name]) => code.toLowerCase() === lower || String(name).toLowerCase() === lower
          );
          if (exact) return exact[0];
          const partial = Object.entries(GOOGLE_TRANSLATE_LANGS2).find(
            ([, name]) => String(name).toLowerCase().includes(lower)
          );
          return partial ? partial[0] : null;
        }
        const api = {
          GOOGLE_TRANSLATE_LANGS: GOOGLE_TRANSLATE_LANGS2,
          getLanguageLabel,
          isGoogleTranslateLanguage,
          resolveLanguageInput: resolveLanguageInput2
        };
        if (global) {
          global.PolyscriptLanguageTables = global.PolyscriptLanguageTables || api;
        }
        if (typeof module !== "undefined" && module.exports) {
          module.exports = api;
        }
      })(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : null);
    }
  });

  // src/generated/translation-helpers.js
  var require_translation_helpers = __commonJS({
    "src/generated/translation-helpers.js"(exports, module) {
      (function initPolyscriptTranslationHelpers(global) {
        const GOOGLE_TRANSLATE_SEPARATOR = "\n\u27EA\xA7\xA7\xA7PS99991\xA7\xA7\xA7\u27EB\n";
        const GOOGLE_TRANSLATE_URL_CAP = 1800;
        const GOOGLE_TRANSLATE_CLIENT2 = "dict-chrome-ex";
        function trim(value) {
          return String(value == null ? "" : value).trim();
        }
        function sanitizeTranslatedText(text) {
          return trim(
            String(text || "").replace(/<\s*[|!/iIlL]?\s*polyscript-[^>\n]{0,120}>?/gi, " ").replace(/\|\s*polyscript-[^\s<>{}[\]]+/gi, " ").replace(/[⟪《【\[]?\s*(?:§\s*)*P\s*S\s*9\s*9\s*9\s*9\s*1\s*(?:§\s*)*[⟫》】\]]?/gi, " ").replace(/\s{2,}/g, " ")
          );
        }
        function whitespaceTolerantMarker(marker) {
          const pattern = String(marker || "").trim().split("").map((character) => character.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s*");
          return pattern ? new RegExp(pattern, "g") : null;
        }
        function splitBulkTranslationByMarkers(combinedTranslation, separator, expectedCount) {
          const source = String(combinedTranslation || "");
          if (!source) return [];
          const exactSplit = source.split(separator).map((part) => sanitizeTranslatedText(part));
          if (exactSplit.length === expectedCount) return exactSplit;
          const spaced = whitespaceTolerantMarker(separator);
          const markerNormalized = source.replace(spaced || /$^/g, separator).replace(/<\s*[|!/iIlL]?\s*polyscript-[^>\n]{0,120}>?/gi, separator).replace(/\|\s*polyscript-[^\s<>{}[\]]+/gi, separator);
          const markerSplit = markerNormalized.split(separator).map((part) => sanitizeTranslatedText(part)).filter((part) => part.length > 0);
          if (markerSplit.length === expectedCount) return markerSplit;
          return exactSplit;
        }
        const GOOGLE_SOURCE_LANGS = {
          zh: "zh-CN",
          "zh-cn": "zh-CN",
          "zh-hans": "zh-CN",
          cmn: "zh-CN",
          "zh-tw": "zh-TW",
          "zh-hant": "zh-TW",
          "zh-hk": "zh-TW",
          yue: "zh-TW",
          "zh-yue": "zh-TW"
        };
        function googleSourceLang(sourceLang) {
          const tag = String(sourceLang || "").trim().toLowerCase().replace(/_/g, "-");
          if (!tag || tag === "auto") return "auto";
          if (GOOGLE_SOURCE_LANGS[tag]) return GOOGLE_SOURCE_LANGS[tag];
          const base = tag.split("-")[0];
          return GOOGLE_SOURCE_LANGS[base] || base || "auto";
        }
        function buildGoogleTranslateUrl(text, targetLang2, sourceLang) {
          return `https://translate.googleapis.com/translate_a/single?client=${GOOGLE_TRANSLATE_CLIENT2}&sl=${encodeURIComponent(googleSourceLang(sourceLang))}&tl=${encodeURIComponent(targetLang2 || "en")}&dt=t&dt=rm&q=${encodeURIComponent(String(text || ""))}`;
        }
        function parseGoogleTranslatePayload(text) {
          try {
            const data = JSON.parse(String(text || ""));
            let translation = "";
            if (Array.isArray(data && data[0])) {
              data[0].forEach((segment) => {
                if (segment && Array.isArray(segment) && segment[0]) {
                  translation += segment[0];
                }
              });
            }
            return sanitizeTranslatedText(translation);
          } catch (_) {
            return "";
          }
        }
        function parseGoogleRomanizationPayload(text) {
          try {
            const data = JSON.parse(String(text || ""));
            if (Array.isArray(data && data[0])) {
              for (let i = data[0].length - 1; i >= 0; i -= 1) {
                const segment = data[0][i];
                if (segment && Array.isArray(segment) && (segment[0] === null || segment[0] === void 0) && typeof segment[3] === "string" && segment[3].trim()) {
                  return segment[3];
                }
              }
            }
          } catch (_) {
          }
          return "";
        }
        function chunkTextsForGoogle(texts, urlCap = GOOGLE_TRANSLATE_URL_CAP) {
          const list = Array.isArray(texts) ? texts : [];
          const chunks = [];
          let current = [];
          let currentLen = 0;
          for (const text of list) {
            const encodedLength = encodeURIComponent(String(text || "")).length;
            if (current.length && currentLen + encodedLength + GOOGLE_TRANSLATE_SEPARATOR.length > urlCap) {
              chunks.push({ texts: current, combined: current.join(GOOGLE_TRANSLATE_SEPARATOR) });
              current = [];
              currentLen = 0;
            }
            current.push(text);
            currentLen += encodedLength + GOOGLE_TRANSLATE_SEPARATOR.length;
          }
          if (current.length) {
            chunks.push({ texts: current, combined: current.join(GOOGLE_TRANSLATE_SEPARATOR) });
          }
          return chunks;
        }
        const api = {
          GOOGLE_TRANSLATE_SEPARATOR,
          GOOGLE_TRANSLATE_URL_CAP,
          sanitizeTranslatedText,
          splitBulkTranslationByMarkers,
          buildGoogleTranslateUrl,
          parseGoogleTranslatePayload,
          parseGoogleRomanizationPayload,
          chunkTextsForGoogle
        };
        if (global) {
          global.PolyscriptTranslationHelpers = global.PolyscriptTranslationHelpers || api;
        }
        if (typeof module !== "undefined" && module.exports) {
          module.exports = api;
        }
      })(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : null);
    }
  });

  // node_modules/koroman/src/koroman.core.js
  var CHO = [
    "\u1100",
    "\u1101",
    "\u1102",
    "\u1103",
    "\u1104",
    "\u1105",
    "\u1106",
    "\u1107",
    "\u1108",
    "\u1109",
    "\u110A",
    "\u110B",
    "\u110C",
    "\u110D",
    "\u110E",
    "\u110F",
    "\u1110",
    "\u1111",
    "\u1112"
  ];
  var JUNG = [
    "\u1161",
    "\u1162",
    "\u1163",
    "\u1164",
    "\u1165",
    "\u1166",
    "\u1167",
    "\u1168",
    "\u1169",
    "\u116A",
    "\u116B",
    "\u116C",
    "\u116D",
    "\u116E",
    "\u116F",
    "\u1170",
    "\u1171",
    "\u1172",
    "\u1173",
    "\u1174",
    "\u1175"
  ];
  var JONG = [
    "",
    "\u11A8",
    "\u11A9",
    "\u11AA",
    "\u11AB",
    "\u11AC",
    "\u11AD",
    "\u11AE",
    "\u11AF",
    "\u11B0",
    "\u11B1",
    "\u11B2",
    "\u11B3",
    "\u11B4",
    "\u11B5",
    "\u11B6",
    "\u11B7",
    "\u11B8",
    "\u11B9",
    "\u11BA",
    "\u11BB",
    "\u11BC",
    "\u11BD",
    "\u11BE",
    "\u11BF",
    "\u11C0",
    "\u11C1",
    "\u11C2"
  ];
  var ZWSP = "\u200A";
  var CASING_ALIASES = {
    "lowercase": "lowercase",
    "lower": "lowercase",
    "l": "lowercase",
    "lc": "lowercase",
    "0": "lowercase",
    "uppercase": "uppercase",
    "upper": "uppercase",
    "u": "uppercase",
    "uc": "uppercase",
    "1": "uppercase",
    "capitalize-line": "capitalize-line",
    "cap-line": "capitalize-line",
    "cline": "capitalize-line",
    "cl": "capitalize-line",
    "2": "capitalize-line",
    "capitalize-word": "capitalize-word",
    "cap-word": "capitalize-word",
    "cword": "capitalize-word",
    "cw": "capitalize-word",
    "3": "capitalize-word"
  };
  function normalizeCasingOption(opt) {
    var _a5;
    if (opt === null || opt === void 0) return "lowercase";
    const key = String(opt).toLowerCase();
    return (_a5 = CASING_ALIASES[key]) != null ? _a5 : "lowercase";
  }
  function formatRoman(str, casingOption = "lowercase") {
    switch (normalizeCasingOption(casingOption)) {
      case "uppercase":
        return str.toUpperCase();
      case "capitalize-line":
        return str.split("\n").map((line) => line.length > 0 ? line.charAt(0).toUpperCase() + line.slice(1) : "").join("\n");
      case "capitalize-word":
        return str.split("\n").map((line) => line.split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")).join("\n");
      default:
        return str.toLowerCase();
    }
  }
  function splitHangulToJamos(str) {
    const result = [];
    let jamoString = "";
    let plainJamoString = "";
    for (let char of str) {
      const code = char.charCodeAt(0);
      if (code < 44032 || code > 55203) {
        result.push({ char, type: "non-hangul" });
        jamoString += char;
        plainJamoString += char;
        continue;
      }
      const syllableIndex = code - 44032;
      const cho = Math.floor(syllableIndex / (21 * 28));
      const jung = Math.floor(syllableIndex % (21 * 28) / 28);
      const jong = syllableIndex % 28;
      const jamo = { \uCD08\uC131: CHO[cho], \uC911\uC131: JUNG[jung], \uC885\uC131: JONG[jong] || null };
      result.push(jamo);
      jamoString += jamo.\uCD08\uC131 + jamo.\uC911\uC131 + (jamo.\uC885\uC131 || "");
      plainJamoString += jamo.\uCD08\uC131 + ZWSP + jamo.\uC911\uC131;
      if (jamo.\uC885\uC131) plainJamoString += ZWSP + jamo.\uC885\uC131;
    }
    return { jamoArray: result, jamoString, plainJamoString };
  }
  var N_INSERTION_TRIGGERS = /* @__PURE__ */ new Set(["\uC78E"]);
  function hangulSyllableIndices(ch) {
    const n = ch.charCodeAt(0) - 44032;
    return {
      cho: Math.floor(n / (21 * 28)),
      jung: Math.floor(n % (21 * 28) / 28),
      jong: n % 28
    };
  }
  function composeHangulSyllable(cho, jung, jong = 0) {
    return String.fromCharCode(44032 + (cho * 21 + jung) * 28 + jong);
  }
  function applyNInsertionTriggers(text) {
    return text.replace(/[\uAC00-\uD7A3]+/g, (word) => {
      const chars = [...word];
      if (chars.length < 2) return word;
      const last = chars[chars.length - 1];
      if (!N_INSERTION_TRIGGERS.has(last)) return word;
      const prev = chars[chars.length - 2];
      const prevParts = hangulSyllableIndices(prev);
      if (prevParts.jong === 0) return word;
      const lastParts = hangulSyllableIndices(last);
      if (lastParts.cho !== 11) return word;
      const nip = composeHangulSyllable(2, lastParts.jung, lastParts.jong);
      return chars.slice(0, -1).join("") + nip;
    });
  }
  function applyPronunciationRules(jamoStr) {
    const replaceArr = [
      // ==============================
      // 1. 무효화 처리
      // ==============================
      { p: /\u11a7/g, r: "" },
      // 'ᆧ'(U+11A7) → 제거 (사용되지 않는 종성)
      // ==============================
      // 2. 비음화 (ㄴ, ㅁ, ㅇ)
      // ==============================
      { p: /[\u11b8\u11c1\u11b9\u11b2\u11b5](?=[\u1102\u1106])/g, r: "\u11B7" },
      // 종성 'ᆸ(ㅂ)' 'ᇁ(ㅍ)' 'ᆹ(ㅂㅅ)' 'ᆲ(ㄹㅂ)' 'ᆵ(ㄹㅍ)' + 다음 초성 'ᄂ(ㄴ)' or 'ᄆ(ㅁ)' → 'ᆷ'
      { p: /[\u11ae\u11c0\u11bd\u11be\u11ba\u11bb\u11c2](?=[\u1102\u1106])/g, r: "\u11AB" },
      // 종성 'ᆮ(ㄷ)' 'ᇀ(ㅌ)' 'ᆽ(ㅈ)' 'ᆾ(ㅊ)' 'ᆺ(ㅅ)' 'ᆻ(ㅆ)' 'ᇂ(ㅎ)' + 다음 초성 'ᄂ(ㄴ)' or 'ᄆ(ㅁ)' → 'ᆫ'
      { p: /[\u11a8\u11a9\u11bf\u11aa\u11b0](?=[\u1102\u1106])/g, r: "\u11BC" },
      // 종성 'ᆨ(ㄱ)' 'ᆩ(ㄲ)' 'ᆿ(ㅋ)' 'ᆪ(ㄱㅅ)' 'ᆰ(ㄹㄱ)' + 다음 초성 'ᄂ'/'ᄆ' → 'ᆼ'
      // ==============================
      // 3. 연음/연철
      // ==============================
      { p: /\u11a8\u110b(?=[\u1163\u1164\u1167\u1168\u116d\u1172])/g, r: "\u11BC\u1102" },
      // 'ᆨ' + 'ᄋ' + 중성 'ㅑㅒㅕㅖㅛㅠ' → 'ᆼᄂ' (연음화)
      { p: /\u11af\u110b(?=[\u1163\u1164\u1167\u1168\u116d\u1172])/g, r: "\u11AF\u1105" },
      // 'ᆯ' + 'ᄋ' + 중성 위와 같음 → 'ᆯᄅ'
      { p: /[\u11a8\u11bc]\u1105/g, r: "\u11BC\u1102" },
      // 'ᆨ(ㄱ)', 'ᆼ(ㅇ)' + 'ᄅ(ㄹ)' → 'ᆼᄂ'
      { p: /\u11ab\u1105(?=\u1169)/g, r: "\u11AB\u1102" },
      // 'ᆫ(ㄴ)' + 'ᄅ' + 중성 'ㅗ' → 'ᆫᄂ'
      { p: /\u11af\u1102|\u11ab\u1105/g, r: "\u11AF\u1105" },
      // 'ᆯ(ㄹ)' + 'ᄂ(ㄴ)', 'ᆫ(ㄴ)' + 'ᄅ(ㄹ)' → 'ᆯᄅ'
      { p: /[\u11b7\u11b8]\u1105/g, r: "\u11B7\u1102" },
      // 'ᆷ(ㅁ)', 'ᆸ(ㅂ)' + 'ᄅ' → 'ᆷᄂ'
      { p: /\u11b0\u1105/g, r: "\u11A8\u1105" },
      // 'ᆰ(ㄹㄱ)' + 'ᄅ' → 'ᆨᄅ'
      // ==============================
      // 4. 격음화 / 자음군 분해
      // ==============================
      { p: /\u11a8\u110f/g, r: "\u11A8-\u110F" },
      // 'ᆨ' + 'ᄏ' → 'ᆨ-ᄏ'
      { p: /\u11b8\u1111/g, r: "\u11B8-\u1111" },
      // 'ᆸ' + 'ᄑ' → 'ᆸ-ᄑ'
      { p: /\u11ae\u1110/g, r: "\u11AE-\u1110" },
      // 'ᆮ' + 'ᄐ' → 'ᆮ-ᄐ'
      // ==============================
      // 5. 복합 종성(자음군) + 'ᄋ' 모음 연음 처리 (표준발음법 14항)
      //    뒤 자음만 다음 음절 초성으로 옮겨감. 분해보다 먼저 적용해야
      //    이중종성 dedup 규칙으로 자음이 잘못 사라지지 않는다.
      //    예: 닭이[달기] → ᆰᄋ → ᆯᄀ → "dalgi"
      //        잃어[이러] → ᆶᄋ → ᆯᄋ → 후속 연음으로 ᄅ → "ireo"
      //    (된소리는 표기에 반영하지 않음 — 넋이[넉씨] → "neoksi")
      // ==============================
      { p: /\u11aa\u110b/g, r: "\u11A8\u1109" },
      // ᆪ + 'ᄋ' → ᆨ + 'ᄉ' (넋이 → 넉시)
      { p: /\u11ac\u110b/g, r: "\u11AB\u110C" },
      // ᆬ + 'ᄋ' → ᆫ + 'ᄌ' (앉아 → 안자)
      { p: /\u11ad\u110b/g, r: "\u11AB\u110B" },
      // ᆭ + 'ᄋ' → ᆫ + 'ᄋ' (ㅎ만 탈락; 일관성)
      { p: /\u11b0\u110b/g, r: "\u11AF\u1100" },
      // ᆰ + 'ᄋ' → ᆯ + 'ᄀ' (닭이 → 달기)
      { p: /\u11b1\u110b/g, r: "\u11AF\u1106" },
      // ᆱ + 'ᄋ' → ᆯ + 'ᄆ' (삶이 → 살미)
      { p: /\u11b2\u110b/g, r: "\u11AF\u1107" },
      // ᆲ + 'ᄋ' → ᆯ + 'ᄇ' (밟아 → 발바)
      { p: /\u11b3\u110b/g, r: "\u11AF\u1109" },
      // ᆳ + 'ᄋ' → ᆯ + 'ᄉ' (곬이 → 골시)
      { p: /\u11b4\u110b/g, r: "\u11AF\u1110" },
      // ᆴ + 'ᄋ' → ᆯ + 'ᄐ' (핥아 → 할타)
      { p: /\u11b5\u110b/g, r: "\u11AF\u1111" },
      // ᆵ + 'ᄋ' → ᆯ + 'ᄑ' (읊어 → 을퍼)
      { p: /\u11b6\u110b/g, r: "\u11AF\u110B" },
      // ᆶ + 'ᄋ' → ᆯ + 'ᄋ' (잃어 → 이러; ㅎ만 탈락)
      { p: /\u11b9\u110b/g, r: "\u11B8\u1109" },
      // ᆹ + 'ᄋ' → ᆸ + 'ᄉ' (값이 → 갑시)
      // ==============================
      // 5b. 밟- 어간 예외 (표준발음법 제10항 예외)
      //    'ㄼ' 받침은 일반적으로 [ㄹ]로 발음되지만, '밟-' 어간은 자음 앞에서 [ㅂ]로 발음.
      //    예: 밟다[밥따] → bapda, 밟지[밥찌] → bapji, 밟고[밥꼬] → bapgo, 밟는[밤는] → bamneun (비음화 우선)
      //    위 5번 규칙으로 'ᆲ+ᄋ' (밟아) 케이스는 이미 처리됨.
      // ==============================
      { p: /\u1107\u1161\u11b2(?=[\u1100-\u110A\u110C-\u1112])/g, r: "\u1107\u1161\u11B8" },
      // ==============================
      // 6. 복합 종성 분해 (자음군 단순화)
      //    분해 순서: 받침 위치에서 [표준 발음법상 남는 자음]을 첫 자모로 둠.
      //    뒤이은 이중종성 dedup 규칙으로 두 번째 자모가 떨어져 나가도록 함.
      //    (예: 흙[흑] → ᆨᆯ → ᆨ, 삶[삼] → ᆷᆯ → ᆷ, 읊[읍] → ᇁᆯ → ᇁ)
      // ==============================
      { p: /\u11aa/g, r: "\u11A8\u11BA" },
      // 'ᆪ(ㄱㅅ)' → [ㄱ] 우세
      { p: /\u11ac/g, r: "\u11AB\u11BD" },
      // 'ᆬ(ㄴㅈ)' → [ㄴ] 우세
      { p: /\u11ad/g, r: "\u11AB\u11C2" },
      // 'ᆭ(ㄴㅎ)' → [ㄴ] 우세
      { p: /\u11b0/g, r: "\u11A8\u11AF" },
      // 'ᆰ(ㄹㄱ)' → [ㄱ] 우세 (예: 흙→heuk)
      { p: /\u11b1/g, r: "\u11B7\u11AF" },
      // 'ᆱ(ㄹㅁ)' → [ㅁ] 우세 (예: 삶→sam)
      { p: /\u11b2/g, r: "\u11AF\u11B8" },
      // 'ᆲ(ㄹㅂ)' → [ㄹ] 우세 (밟- 예외 [ㅂ]는 형태소 정보 필요)
      { p: /\u11b3/g, r: "\u11AF\u11BA" },
      // 'ᆳ(ㄹㅅ)' → [ㄹ] 우세
      { p: /\u11b4/g, r: "\u11AF\u11C0" },
      // 'ᆴ(ㄹㅌ)' → [ㄹ] 우세
      { p: /\u11b5/g, r: "\u11C1\u11AF" },
      // 'ᆵ(ㄹㅍ)' → [ㅂ] 우세 (예: 읊→eup)
      { p: /\u11b6/g, r: "\u11AF\u11C2" },
      // 'ᆶ(ㄹㅎ)' → [ㄹ] 우세 (모음 앞은 위 5단계에서 선처리)
      { p: /\u11b9/g, r: "\u11B8\u11BA" },
      // 'ᆹ(ㅂㅅ)' → [ㅂ] 우세
      // ==============================
      // 7. 구개음화 (ㄷ/ㅌ + ᄋㅣ → 지/치) + ㄷ+ㅎ+ㅣ → 치 (격음화+구개음화 통합)
      // ==============================
      { p: /\u11ae\u110b\u1175/g, r: "\u110C\u1175" },
      // 'ᆮ' + 'ᄋ' + 'ᅵ' → '지'
      { p: /\u11c0\u110b\u1175/g, r: "\u110E\u1175" },
      // 'ᇀ' + 'ᄋ' + 'ᅵ' → '치'
      // ==============================
      // 7b. ㄷ + ㅎ + ㅣ → 치 (받침 ㄷ + 초성 ㅎ + 중성 ㅣ: 격음화 결과인 ㅌ가 다시 구개음화)
      //     예: 굳히다 → 구치다, 닫히다 → 다치다
      { p: /\u11ae\u1112\u1175/g, r: "\u110E\u1175" },
      // ==============================
      // 8. 연음 / 이음자 제거 (받침 + ᄋ)
      // ==============================
      { p: /\u11a8\u110b/g, r: "\u1100" },
      // 'ᆨ' + 'ᄋ' → 'ᄀ'
      { p: /\u11a9\u110b/g, r: "\u1101" },
      // 'ᆩ' + 'ᄋ' → 'ᄁ'
      { p: /\u11ae\u110b/g, r: "\u1103" },
      // 'ᆮ' + 'ᄋ' → 'ᄃ'
      { p: /\u11af\u110b/g, r: "\u1105" },
      // 'ᆯ' + 'ᄋ' → 'ᄅ'
      { p: /\u11b8\u110b/g, r: "\u1107" },
      // 'ᆸ' + 'ᄋ' → 'ᄇ'
      { p: /\u11ba\u110b/g, r: "\u1109" },
      // 'ᆺ' + 'ᄋ' → 'ᄉ'
      { p: /\u11bb\u110b/g, r: "\u110A" },
      // 'ᆻ' + 'ᄋ' → 'ᄊ'
      { p: /\u11bd\u110b/g, r: "\u110C" },
      // 'ᆽ' + 'ᄋ' → 'ᄌ'
      { p: /\u11be\u110b/g, r: "\u110E" },
      // 'ᆾ' + 'ᄋ' → 'ᄎ'
      { p: /\u11c2\u110b/g, r: "" },
      // 'ᇂ' + 'ᄋ' → 제거
      // ==============================
      // 9. 거센소리되기 (Aspiration) — ROMANIZE_RULE 4 기본 정책
      //    체언 예외(묵호→Mukho, 집현전→Jiphyeonjeon)는 형태소 분석 없이는 분리 불가하므로
      //    일관되게 단일 격음(k/t/p/ch)으로 처리. 표준 발음 결과 기준.
      // ==============================
      { p: /\u11c2\u1100|\u11a8\u1112/g, r: "\u110F" },
      // 'ᇂ'+'ᄀ' or 'ᆨ'+'ᄒ' → 'ᄏ' (좋고→joko)
      { p: /\u11c2\u1103|\u11ae\u1112/g, r: "\u1110" },
      // 'ᇂ'+'ᄃ' or 'ᆮ'+'ᄒ' → 'ᄐ' (놓다→nota)
      { p: /\u11c2\u110c|\u11bd\u1112/g, r: "\u110E" },
      // 'ᇂ'+'ᄌ' or 'ᆽ'+'ᄒ' → 'ᄎ' (낳지→nachi, 맞히다→machida)
      { p: /\u11c2\u1107/g, r: "\u1107" },
      // 'ᇂ'+'ᄇ' → 'ᄇ'
      { p: /\u11b8\u1112/g, r: "\u1111" },
      // 'ᆸ'+'ᄒ' → 'ᄑ' (잡혀→japyeo)
      // ==============================
      // 10. 특수 처리 및 최종 정리
      // ==============================
      { p: /\u11af\u1105/g, r: "ll" },
      // 'ᆯ' + 'ᄅ' → ll
      { p: /\u11c2(?!\s|$)/g, r: "" },
      // 'ᇂ' (종성) 단독 → 제거
      { p: /([\u11a8-\u11c2])([\u11a8-\u11c2])/g, r: "$1" }
      // 이중 종성 제거 (자음군 단순화 마무리)
    ];
    for (const { p, r } of replaceArr) {
      jamoStr = jamoStr.replace(p, r);
    }
    return jamoStr;
  }
  var ROMAN_MAP_STD = {
    "\u1100": "g",
    "\u1101": "kk",
    "\u1102": "n",
    "\u1103": "d",
    "\u1104": "tt",
    "\u1105": "r",
    "\u1106": "m",
    "\u1107": "b",
    "\u1108": "pp",
    "\u1109": "s",
    "\u110A": "ss",
    "\u110B": "",
    "\u110C": "j",
    "\u110D": "jj",
    "\u110E": "ch",
    "\u110F": "k",
    "\u1110": "t",
    "\u1111": "p",
    "\u1112": "h",
    "\u1161": "a",
    "\u1162": "ae",
    "\u1163": "ya",
    "\u1164": "yae",
    "\u1165": "eo",
    "\u1166": "e",
    "\u1167": "yeo",
    "\u1168": "ye",
    "\u1169": "o",
    "\u116A": "wa",
    "\u116B": "wae",
    "\u116C": "oe",
    "\u116D": "yo",
    "\u116E": "u",
    "\u116F": "wo",
    "\u1170": "we",
    "\u1171": "wi",
    "\u1172": "yu",
    "\u1173": "eu",
    "\u1174": "ui",
    "\u1175": "i",
    "\u11A8": "k",
    "\u11A9": "k",
    "\u11AA": "k",
    "\u11AB": "n",
    "\u11AC": "n",
    "\u11AD": "n",
    "\u11AE": "t",
    "\u11AF": "l",
    "\u11B0": "k",
    "\u11B1": "m",
    "\u11B2": "p",
    "\u11B3": "t",
    "\u11B4": "t",
    "\u11B5": "p",
    "\u11B6": "l",
    "\u11B7": "m",
    "\u11B8": "p",
    "\u11B9": "p",
    "\u11BA": "t",
    "\u11BB": "t",
    "\u11BC": "ng",
    "\u11BD": "t",
    "\u11BE": "t",
    "\u11BF": "k",
    "\u11C0": "t",
    "\u11C1": "p",
    "\u11C2": "t"
  };
  var ROMAN_MAP_LITERAL = {
    ...ROMAN_MAP_STD,
    "\u11AE": "d",
    "\u11C2": "h"
  };
  function applyRomanMapping(jamoStr, map = ROMAN_MAP_STD) {
    return [...jamoStr].map((ch) => {
      var _a5;
      return (_a5 = map[ch]) != null ? _a5 : ch;
    }).join("");
  }
  var CHO_RANGE = [4352, 4370];
  var JUNG_RANGE = [4449, 4469];
  var JONG_RANGE = [4520, 4546];
  function inRange(code, [lo, hi]) {
    return code >= lo && code <= hi;
  }
  function regroupJamosToSyllables(jamoStr) {
    const groups = [];
    let i = 0;
    while (i < jamoStr.length) {
      const ch = jamoStr[i];
      const code = ch.charCodeAt(0);
      if (inRange(code, CHO_RANGE) && i + 1 < jamoStr.length && inRange(jamoStr.charCodeAt(i + 1), JUNG_RANGE)) {
        const cho = ch;
        const jung = jamoStr[i + 1];
        let jong = "";
        let step = 2;
        if (i + 2 < jamoStr.length && inRange(jamoStr.charCodeAt(i + 2), JONG_RANGE)) {
          jong = jamoStr[i + 2];
          step = 3;
        }
        groups.push({ type: "syllable", cho, jung, jong });
        i += step;
        continue;
      }
      groups.push({ type: "other", char: ch });
      i++;
    }
    return groups;
  }
  function romanizeGroup(g, map) {
    var _a5, _b, _c, _d;
    if (g.type === "syllable") {
      return ((_a5 = map[g.cho]) != null ? _a5 : "") + ((_b = map[g.jung]) != null ? _b : "") + (g.jong ? (_c = map[g.jong]) != null ? _c : "" : "");
    }
    return (_d = map[g.char]) != null ? _d : g.char;
  }
  function needsHyphen(prev, cur) {
    if (!prev || !cur || prev.type !== "syllable" || cur.type !== "syllable") return false;
    const prevJong = prev.jong;
    const curCho = cur.cho;
    if (prevJong === "\u11BC" && curCho === "\u110B") return true;
    if (prevJong === "\u11AB" && curCho === "\u1100") return true;
    if (!prevJong && curCho === "\u110B") return true;
    return false;
  }
  function applyRomanMappingWithHyphen(jamoStr, map = ROMAN_MAP_STD) {
    const groups = regroupJamosToSyllables(jamoStr);
    let out = "";
    for (let i = 0; i < groups.length; i++) {
      const cur = groups[i];
      if (i > 0 && needsHyphen(groups[i - 1], cur)) {
        if (!out.endsWith("-")) out += "-";
      }
      out += romanizeGroup(cur, map);
    }
    return out;
  }
  var DICT_MARK = "";
  var DICT_PATTERN = /\u0001(\d+)\u0001/g;
  var _customDictionaryStore = {};
  function _isPlainObject(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }
  function applyCustomDictionary(text, dict) {
    if (!dict) return { text, values: [] };
    const keys = Object.keys(dict).filter((k) => k && k.length > 0).sort((a, b) => b.length - a.length);
    if (keys.length === 0) return { text, values: [] };
    const values = [];
    for (const key of keys) {
      const value = dict[key];
      let pos = 0;
      while (true) {
        const idx = text.indexOf(key, pos);
        if (idx === -1) break;
        const placeholder = `${DICT_MARK}${values.length}${DICT_MARK}`;
        values.push(value);
        text = text.slice(0, idx) + placeholder + text.slice(idx + key.length);
        pos = idx + placeholder.length;
      }
    }
    return { text, values };
  }
  function restoreCustomDictionary(text, values) {
    if (!values || values.length === 0) return text;
    return text.replace(DICT_PATTERN, (_, n) => {
      const i = parseInt(n, 10);
      return i >= 0 && i < values.length ? values[i] : "";
    });
  }
  function _resolveEffectiveDictionary(useCustomDictionary, customDictionary) {
    const internal = useCustomDictionary ? _customDictionaryStore : null;
    if (!internal && !_isPlainObject(customDictionary)) return null;
    const out = internal ? { ...internal } : {};
    if (_isPlainObject(customDictionary)) Object.assign(out, customDictionary);
    return out;
  }
  function romanize(str, {
    usePronunciationRules = true,
    casingOption = "lowercase",
    useHyphen = false,
    useCustomDictionary = true,
    customDictionary
  } = {}) {
    const effectiveDict = _resolveEffectiveDictionary(useCustomDictionary, customDictionary);
    const { text: prepped, values } = applyCustomDictionary(str, effectiveDict);
    const textForJamo = usePronunciationRules ? applyNInsertionTriggers(prepped) : prepped;
    const { jamoString } = splitHangulToJamos(textForJamo);
    const replaced = usePronunciationRules ? applyPronunciationRules(jamoString) : jamoString;
    const map = usePronunciationRules ? ROMAN_MAP_STD : ROMAN_MAP_LITERAL;
    const romanized = useHyphen ? applyRomanMappingWithHyphen(replaced, map) : applyRomanMapping(replaced, map);
    const cased = formatRoman(romanized, casingOption);
    return restoreCustomDictionary(cased, values);
  }

  // src/index.js
  var {
    core,
    event,
    console,
    menu,
    mpv,
    overlay,
    sidebar,
    http,
    file,
    utils,
    preferences
  } = iina;
  var GOOGLE_TRANSLATE_CLIENT = "dict-chrome-ex";
  console.log("Polyscript Plugin: Restoring to the last working state.");
  var lastSubtitleText = "";
  var subtitleChangeSerial = 0;
  var pendingAutoSpeakSerial = 0;
  var lastAutoSpokenSerial = 0;
  var overlayLoaded = false;
  var iinaWindowLoaded = false;
  var translatingFile = false;
  var googleTranslationCooldownUntil = 0;
  var GOOGLE_TRANSLATION_COOLDOWN_MS = 2 * 60 * 1e3;
  var retranslateWhenFree = false;
  var llmEmptyTranslations = 0;
  var lastRenderedText = "";
  var lastOriginalText = "";
  var lastOriginalCueToken = "";
  var lastOriginalSourceText = "";
  var showTransliteration = true;
  var translitCache = /* @__PURE__ */ new Map();
  var translitPending = /* @__PURE__ */ new Set();
  var translitTokenUpgradeAttempted = /* @__PURE__ */ new Set();
  var translitCharCache = /* @__PURE__ */ new Map();
  var translitBackendFailureLogged = false;
  var translitPrefetchRunning = false;
  var lastLetterboxLogPct = null;
  var lastAnimatedCueToken = "";
  var primaryOnlyHoldText = "";
  var primaryOnlyHoldSince = 0;
  var PRIMARY_ONLY_HOLD_MS = 250;
  var dictRefreshBatchedCueToken = "";
  var dictCache = /* @__PURE__ */ new Map();
  var dictPending = /* @__PURE__ */ new Set();
  var wordInfoQueue = [];
  var wordInfoActive = 0;
  var WORD_INFO_CONCURRENCY = 1;
  var DICT_PREFETCH_LIMIT = 4;
  var lineTranslationCache = /* @__PURE__ */ new Map();
  var lineTranslationPending = /* @__PURE__ */ new Set();
  var lineTranslationQueue = [];
  var lineTranslationQueued = /* @__PURE__ */ new Set();
  var lineTranslationActive = 0;
  var lineTranslationGeneration = 0;
  var secondaryTranslationCache = /* @__PURE__ */ new Map();
  var secondaryTranslationPending = /* @__PURE__ */ new Set();
  var secondaryTranslationGeneration = 0;
  var nativeSecondaryLoadFailedKey = "";
  var exactTimelineTranslationGeneration = 0;
  var exactTimelineTranslationJobKey = "";
  var exactTimelineTranslationActive = false;
  var exactTimelineWindowGeneration = 0;
  var exactTimelineWindowAnchorIndex = -1;
  var exactTimelineWindowActive = false;
  var exactTimelineFullFileTranslationRequestKey = "";
  var usingFullFileTranslation = false;
  var showedLineTranslateOsd = false;
  var targetLang = preferences && typeof preferences.get === "function" && preferences.get("targetLang") || "en";
  var _a;
  var secondaryTargetLang = String(((_a = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a.call(preferences, "secondaryTargetLang")) || "").trim();
  var sentenceMode = coerceBoolean(
    preferences && typeof preferences.get === "function" && preferences.get("sentenceMode") || false,
    false
  );
  var subtitleEntries = null;
  var sourceSubtitleEntries = null;
  var lastSentenceIndex = -1;
  var lastActiveSubtitleIndex = -1;
  var lastSourceSubtitleIndex = -1;
  var TRANSLATION_PROVIDERS = ["auto", "apple", "google", "polyscript"];
  function normalizeTranslationProvider(value) {
    const raw = String(value || "").trim().toLowerCase();
    return TRANSLATION_PROVIDERS.includes(raw) ? raw : "google";
  }
  var translationProvider = normalizeTranslationProvider(
    preferences && typeof preferences.get === "function" && preferences.get("translationProvider")
  );
  var polyscriptToken = preferences && typeof preferences.get === "function" && preferences.get("polyscriptToken") || "";
  var DEFAULT_POLYSCRIPT_BASE_URL = "https://polyscript.app";
  var DEFAULT_NATIVE_BASE_URL = "http://127.0.0.1:8123";
  var polyscriptBaseUrl = normalizeServiceBaseUrl(
    preferences && typeof preferences.get === "function" && preferences.get("polyscriptBaseUrl") || DEFAULT_POLYSCRIPT_BASE_URL,
    DEFAULT_POLYSCRIPT_BASE_URL
  );
  var llmModel = preferences && typeof preferences.get === "function" && preferences.get("llmModel") || "gpt-4o-mini";
  var llmTemperature = preferences && typeof preferences.get === "function" && preferences.get("llmTemperature") || 0.3;
  var llmMaxTokens = preferences && typeof preferences.get === "function" && preferences.get("llmMaxTokens") || 2e3;
  var llmMode = preferences && typeof preferences.get === "function" && preferences.get("llmMode") || "translate";
  var llmMetaPrompt = preferences && typeof preferences.get === "function" && preferences.get("llmMetaPrompt") || "";
  var llmCustomPrompt = preferences && typeof preferences.get === "function" && preferences.get("llmCustomPrompt") || "";
  var llmCustomTarget = preferences && typeof preferences.get === "function" && preferences.get("llmCustomTarget") || "";
  var _a2;
  var polyscriptEnabledRaw = (_a2 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a2.call(preferences, "polyscriptEnabled");
  var polyscriptEnabled = coerceBoolean(polyscriptEnabledRaw, true);
  var deviceLoginTimer = null;
  var deviceLoginDeviceId = null;
  var deviceLoginVerificationUrl = "";
  var deviceLoginPollInFlight = false;
  var subtitlePollTimer = null;
  var subtitleEntriesSourceKey = "";
  var sourceSubtitleEntriesSourceKey = "";
  var BASE_MIN_SUB_DISPLAY_MS = 800;
  var PER_CHAR_MS = 30;
  var MAX_MIN_SUB_DISPLAY_MS = 3500;
  var MAX_SUB_DISPLAY_MS = 8e3;
  var FILE_TIMELINE_SUBTITLE_POLL_MS = 40;
  var FILE_TIMELINE_SENTENCE_PAUSE_LEAD_MS = 120;
  var LIVE_SUBTITLE_POLL_MS = 100;
  var PREPARED_SUBTITLE_LLM_CONCURRENCY = 4;
  var TRANSCRIPT_TIME_POLL_MS = 120;
  var TRANSCRIPT_TIME_EMIT_GRANULARITY_MS = 90;
  function contentAwareMinDisplay(text) {
    const len = (text || "").length;
    return Math.min(BASE_MIN_SUB_DISPLAY_MS + len * PER_CHAR_MS, MAX_MIN_SUB_DISPLAY_MS);
  }
  function hashString(value) {
    const input = String(value || "");
    let hash = 5381;
    for (let i = 0; i < input.length; i += 1) {
      hash = (hash << 5) + hash ^ input.charCodeAt(i);
    }
    return (hash >>> 0).toString(36);
  }
  function preparedTranslationIsUntranslated(cachedEntries, sourceEntries) {
    var _a5, _b;
    const compared = Math.min(cachedEntries.length, sourceEntries.length);
    if (compared < 8) return false;
    let identical = 0;
    let counted = 0;
    for (let index = 0; index < compared; index += 1) {
      const cached = String(((_a5 = cachedEntries[index]) == null ? void 0 : _a5.content) || "").trim();
      const source = String(((_b = sourceEntries[index]) == null ? void 0 : _b.content) || "").trim();
      if (source.length < 12) continue;
      counted += 1;
      if (cached === source) identical += 1;
    }
    return counted >= 8 && identical / counted > 0.8;
  }
  function preparedTranslationLooksCorrupt(text) {
    const raw = String(text || "");
    if (!raw) return false;
    return /<\s*\|\s*p\s*s\s*_\s*l\s*i\s*n\s*e\s*\|\s*>/i.test(raw) || /P\s*S\s*9\s*9\s*9\s*9\s*1/i.test(raw);
  }
  function buildPreparedSubtitleCachePath(sourceKey) {
    return `/tmp/polyscript_prepared_${hashString(sourceKey)}.srt`;
  }
  var subFirstShownAt = 0;
  var subLastDisplayedText = "";
  var subLastDisplayedSub = null;
  var subSuppressedText = "";
  var subLastDisplayedCueToken = "";
  var subSuppressedCueToken = "";
  var lastSourceOverlayText = "";
  var lastCueSecondarySourceText = "";
  var lastRenderedSourceText = "";
  var lastRenderedCueToken = "";
  var lastNativeSubId = null;
  var lastTranslatedSubPath = null;
  var transcriptTimePollTimer = null;
  var lastTranscriptTimePos = -1;
  var liveTranscriptEntries = [];
  var pendingRenderText = null;
  var pendingRenderSourceText = "";
  var pendingRenderCueToken = "";
  var renderScheduled = false;
  var currentTranslateJobId = 0;
  var originalSubPositions = { captured: false, primary: null, secondary: null };
  var originalSubVisibility = { captured: false, primary: null, secondary: null };
  var originalPrimarySubStyle = { captured: false, color: null, outlineColor: null, backColor: null, outlineSize: null };
  var lastNativeSubtitleSuppressionMode = "none";
  var lastHoverWord = "";
  var lastHoverLine = "";
  var lastOverlayInteractionAt = 0;
  var ttsActive = false;
  var ttsQueued = null;
  var cachedVoices = [];
  var cachedVoicesAt = 0;
  var cachedVoicesPending = null;
  var cachedVoicesBootstrapped = false;
  var nativeVoices = [];
  var nativeVoicesAt = 0;
  var nativeVoicesPending = null;
  var cloudVoices = [];
  var cloudVoicesAt = 0;
  var cloudVoicesPending = null;
  var cloudVoicesBootstrapped = false;
  var entitlementSnapshot = null;
  var entitlementSnapshotAt = 0;
  var entitlementSnapshotPending = null;
  var tokenRefreshPromise = null;
  var aiStatusCheckPromise = null;
  var aiStatusState = {
    checking: false,
    available: null,
    statusCode: 0,
    reason: "idle",
    checkedAt: 0
  };
  var TOKEN_REFRESH_THRESHOLD_SECONDS = 10 * 60;
  var VOICE_CACHE_TTL_MS = 5 * 60 * 1e3;
  var ENTITLEMENT_CACHE_TTL_MS = 60 * 1e3;
  var PERSONAL_VOICE_TOKEN = "__personal__";
  var VOICE_SELECTOR_PERSONAL = "personal";
  var VOICE_CHOICE_AUTO = "auto";
  var VOICE_CHOICE_SYSTEM_PREFIX = "system:";
  var VOICE_CHOICE_CLOUD_PREFIX = "cloud:";
  var SIDEBAR_VOICE_REFRESH_COOLDOWN_MS = 10 * 1e3;
  var sidebarVoiceRefreshPromise = null;
  var sidebarVoiceRefreshAt = 0;
  var lastCloudTtsDisabledOsdAt = 0;
  var lastTtsUnsupportedNoticeAt = 0;
  var lastTtsUnsupportedNoticeKey = "";
  var lastTtsSubstitutionNoticeAt = 0;
  var lastTtsSubstitutionNoticeKey = "";
  var sentenceResumeTimer = null;
  var sentencePauseToken = 0;
  var sentencePausedByPlugin = false;
  var lastPausedSentenceIndex = -1;
  var sentenceLiveMode = false;
  var sentenceLiveIndex = 0;
  var sentenceLivePendingAccept = false;
  var lastTimePos = null;
  var sourceTrackAutoSelectedForFile = false;
  var sourceTrackSelectionAttempts = 0;
  var lastSourceTrackSelectionAttemptAt = 0;
  var sourceTrackAutoSelectRetryTimer = null;
  var primarySubtitleSelectionVerificationTimer = null;
  var sourceTrackAutoProbeRetryTimer = null;
  var sourceTrackAutoRejectedIds = /* @__PURE__ */ new Set();
  var sourceTrackAutoProbePendingId = null;
  var lastSourceSubId = null;
  var lastMissingLoginOsdAt = 0;
  var lastSessionExpiredOsdAt = 0;
  var autoPickSourceSubtitlesEnabled = (() => {
    var _a5;
    const raw = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "autoPickSourceSubtitles");
    return coerceBoolean(raw, true);
  })();
  var segmentationEnabledSetting = (() => {
    var _a5;
    const raw = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "segmentationEnabled");
    return coerceBoolean(raw, true);
  })();
  var autoArrangeSubsSetting = (() => {
    var _a5;
    const raw = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "autoArrangeSubs");
    return coerceBoolean(raw, false);
  })();
  var hideNativeSubtitleRendering = true;
  var showSourceSubtitles = (() => {
    var _a5;
    const raw = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "showSourceSubtitles");
    return coerceBoolean(raw, false);
  })();
  var showOriginalTranscript = (() => {
    var _a5;
    const raw = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "showOriginalTranscript");
    return coerceBoolean(raw, true);
  })();
  var primarySubPositionSetting = (() => {
    var _a5;
    const raw = String(((_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "primarySubPosition")) || "bottom");
    return raw === "top" ? "top" : "bottom";
  })();
  var secondarySubPositionSetting = (() => {
    var _a5;
    const raw = String(((_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "secondarySubPosition")) || "bottom");
    return raw === "top" ? "top" : "bottom";
  })();
  var appearanceSettingsCache = null;
  var PRESET_SLOTS = ["1", "2", "3"];
  var RECENT_LANG_LIMIT = 6;
  var BETA_SIMPLE_MENU = true;
  var sidebarHandlersRegistered = false;
  var telemetryDeviceIdCache = null;
  var menuForceUpdateScheduled = false;
  var sidebarVisible = false;
  var AUTH_FLOW_ACTIVE_PHASES = /* @__PURE__ */ new Set(["starting", "awaiting_approval", "polling"]);
  var AUTH_FLOW_PHASES = /* @__PURE__ */ new Set(["idle", "starting", "awaiting_approval", "polling", "error", "signed_in"]);
  var authFlowState = {
    phase: polyscriptToken ? "signed_in" : "idle",
    message: "",
    verificationUrl: "",
    updatedAt: Date.now()
  };
  function requestMenuForceUpdate() {
    if (menuForceUpdateScheduled) return;
    menuForceUpdateScheduled = true;
    setTimeout(() => {
      menuForceUpdateScheduled = false;
      try {
        menu.forceUpdate();
      } catch (e) {
        console.log(`POLYSCRIPT-ERROR: menu.forceUpdate failed: ${e.message}`);
      }
    }, 0);
  }
  function showSidebarPanel() {
    var _a5;
    try {
      (_a5 = sidebar == null ? void 0 : sidebar.show) == null ? void 0 : _a5.call(sidebar);
      sidebarVisible = true;
      emitSidebarSettings();
    } catch {
    }
  }
  function hideSidebarPanel() {
    try {
      if (sidebar && typeof sidebar.hide === "function") {
        sidebar.hide();
      }
    } catch {
    }
    sidebarVisible = false;
  }
  function toggleSidebarPanel() {
    if (sidebarVisible) {
      hideSidebarPanel();
      return;
    }
    showSidebarPanel();
  }
  function normalizeAuthFlowPhase(raw) {
    const phase = String(raw || "").trim();
    if (AUTH_FLOW_PHASES.has(phase)) return phase;
    return "idle";
  }
  function defaultAuthFlowMessage(phase) {
    switch (phase) {
      case "starting":
        return "Starting secure sign-in...";
      case "awaiting_approval":
        return "Approve sign-in in your browser or email.";
      case "polling":
        return "Waiting for approval...";
      case "signed_in":
        return "Signed in.";
      case "error":
        return "Sign-in failed. Try again.";
      case "idle":
      default:
        return "";
    }
  }
  function setAuthFlowState(next = {}, options = {}) {
    const phase = normalizeAuthFlowPhase(next.phase || authFlowState.phase);
    const verificationUrl = typeof next.verificationUrl === "string" ? next.verificationUrl.trim() : authFlowState.verificationUrl;
    const message = typeof next.message === "string" ? next.message.trim() : defaultAuthFlowMessage(phase);
    if (phase === authFlowState.phase && message === authFlowState.message && verificationUrl === authFlowState.verificationUrl) {
      return;
    }
    authFlowState = {
      phase,
      message,
      verificationUrl,
      updatedAt: Date.now()
    };
    if (options.emit !== false) {
      emitSidebarSettings({ skipAutoAiRefresh: true, skipVoiceRefresh: true });
    }
  }
  function stopDeviceLoginFlow(options = {}) {
    pumpDeviceLoginTask = null;
    pumpDeviceLoginDueAt = 0;
    deviceLoginTimer = null;
    deviceLoginPollInFlight = false;
    deviceLoginDeviceId = null;
    if (!options.keepVerificationUrl) {
      deviceLoginVerificationUrl = "";
    }
  }
  function parseRecentLangs(raw) {
    if (typeof raw === "string") {
      try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.filter((code) => typeof code === "string" && code) : [];
      } catch {
        return [];
      }
    }
    if (Array.isArray(raw)) {
      return raw.filter((code) => typeof code === "string" && code);
    }
    return [];
  }
  function parseTtsVoiceMap(raw) {
    if (!raw) return {};
    if (typeof raw === "object") return raw;
    try {
      const parsed = JSON.parse(String(raw));
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }
  function normalizeServiceBaseUrl(raw, fallback) {
    const fallbackValue = String(fallback || "").trim() || DEFAULT_POLYSCRIPT_BASE_URL;
    const input = String(raw || "").trim();
    if (!input) return fallbackValue;
    let candidate = input;
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(candidate)) {
      const lower = candidate.toLowerCase();
      const localLike = lower === "localhost" || lower.startsWith("localhost:") || lower.startsWith("127.") || lower.startsWith("0.0.0.0") || lower.startsWith("10.") || lower.startsWith("192.168.") || /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(lower);
      candidate = `${localLike ? "http" : "https"}://${candidate}`;
    }
    const match = candidate.match(/^(https?):\/\/([^\/\s?#]+)(\/[^?#\s]*)?(?:[?#].*)?$/i);
    if (!match) return fallbackValue;
    const protocol = String(match[1] || "").toLowerCase();
    const authority = String(match[2] || "").trim();
    const pathname = String(match[3] || "").replace(/\/+$/, "");
    if (!authority || !/^(https?)$/.test(protocol)) return fallbackValue;
    return `${protocol}://${authority}${pathname}`;
  }
  function coerceBoolean(raw, fallback = false) {
    if (typeof raw === "boolean") return raw;
    if (typeof raw === "number") {
      if (raw === 1) return true;
      if (raw === 0) return false;
    }
    if (typeof raw === "string") {
      const normalized = raw.trim().toLowerCase();
      if (!normalized) return false;
      if (normalized === "true" || normalized === "1" || normalized === "yes" || normalized === "on") return true;
      if (normalized === "false" || normalized === "0" || normalized === "no" || normalized === "off") return false;
    }
    return fallback;
  }
  function isSafeHttpRequestUrl(raw) {
    const value = String(raw || "").trim();
    if (!value || /\s/.test(value)) return false;
    return /^(https?):\/\/[^\/\s?#]+(?:[\/?#]|$)/i.test(value);
  }
  function safeHttpGet(url, options) {
    const normalized = String(url || "").trim();
    if (!http || !isSafeHttpRequestUrl(normalized)) {
      throw new Error(`Invalid HTTP GET URL: ${normalized}`);
    }
    return http.get(normalized, options);
  }
  function safeHttpPost(url, options) {
    const normalized = String(url || "").trim();
    if (!http || !isSafeHttpRequestUrl(normalized)) {
      throw new Error(`Invalid HTTP POST URL: ${normalized}`);
    }
    return http.post(normalized, options);
  }
  function safeHttpPut(url, options) {
    const normalized = String(url || "").trim();
    if (!http || !isSafeHttpRequestUrl(normalized)) {
      throw new Error(`Invalid HTTP PUT URL: ${normalized}`);
    }
    return http.put(normalized, options);
  }
  function normalizeSentenceSettings(raw = {}) {
    const delay = Number(raw.delay);
    return {
      autoResume: coerceBoolean(raw.autoResume, false),
      delay: Number.isFinite(delay) ? Math.max(0, Math.min(15, delay)) : 2,
      ttsOnPause: coerceBoolean(raw.ttsOnPause, false)
    };
  }
  function resolveExistingPath(pathValue) {
    const raw = String(pathValue || "").trim();
    if (!raw) return "";
    if (!raw.startsWith("/")) return "";
    let resolved = raw;
    try {
      if (typeof (utils == null ? void 0 : utils.resolvePath) === "function") {
        resolved = utils.resolvePath(raw) || "";
      }
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: Ignoring unusable path "${raw}": ${e.message}`);
      return "";
    }
    if (!resolved) return "";
    if ((file == null ? void 0 : file.exists) && !file.exists(resolved)) return "";
    return resolved;
  }
  function resolveBundledNativeHelperPath() {
    return "";
  }
  function normalizeTtsSettings(raw = {}) {
    const configuredNativeHelperPath = resolveExistingPath(raw.nativeHelperPath);
    return {
      enabled: coerceBoolean(raw.enabled, true),
      wordClick: coerceBoolean(raw.wordClick, true),
      lineClick: coerceBoolean(raw.lineClick, true),
      rate: typeof raw.rate === "number" ? raw.rate : 190,
      voice: typeof raw.voice === "string" ? raw.voice : "",
      autoVoice: coerceBoolean(raw.autoVoice, false),
      engine: raw.engine === "native" ? "native" : raw.engine === "cloud" ? "cloud" : "say",
      nativeBaseUrl: normalizeServiceBaseUrl(raw.nativeBaseUrl, DEFAULT_NATIVE_BASE_URL),
      nativeHelperPath: configuredNativeHelperPath || resolveBundledNativeHelperPath(),
      nativeAutoStart: coerceBoolean(raw.nativeAutoStart, true),
      preferPersonal: coerceBoolean(raw.preferPersonal, true),
      nativeEngine: raw.nativeEngine === "av" ? "av" : "nss",
      cloudFallback: coerceBoolean(raw.cloudFallback, true)
    };
  }
  function loadSentenceSettingsFromPreferences() {
    var _a5, _b, _c;
    return normalizeSentenceSettings({
      autoResume: (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "sentenceAutoResume"),
      delay: (_b = preferences == null ? void 0 : preferences.get) == null ? void 0 : _b.call(preferences, "sentenceAutoResumeDelay"),
      ttsOnPause: (_c = preferences == null ? void 0 : preferences.get) == null ? void 0 : _c.call(preferences, "sentenceTtsOnPause")
    });
  }
  function loadTtsSettingsFromPreferences() {
    var _a5, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
    return normalizeTtsSettings({
      enabled: (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "ttsEnabled"),
      wordClick: (_b = preferences == null ? void 0 : preferences.get) == null ? void 0 : _b.call(preferences, "ttsOnWordClick"),
      lineClick: (_c = preferences == null ? void 0 : preferences.get) == null ? void 0 : _c.call(preferences, "ttsOnLineClick"),
      rate: (_d = preferences == null ? void 0 : preferences.get) == null ? void 0 : _d.call(preferences, "ttsRate"),
      voice: (_e = preferences == null ? void 0 : preferences.get) == null ? void 0 : _e.call(preferences, "ttsVoice"),
      autoVoice: (_f = preferences == null ? void 0 : preferences.get) == null ? void 0 : _f.call(preferences, "ttsAutoVoice"),
      engine: (_g = preferences == null ? void 0 : preferences.get) == null ? void 0 : _g.call(preferences, "ttsEngine"),
      nativeBaseUrl: (_h = preferences == null ? void 0 : preferences.get) == null ? void 0 : _h.call(preferences, "ttsNativeBaseUrl"),
      nativeHelperPath: (_i = preferences == null ? void 0 : preferences.get) == null ? void 0 : _i.call(preferences, "ttsNativeHelperPath"),
      nativeAutoStart: (_j = preferences == null ? void 0 : preferences.get) == null ? void 0 : _j.call(preferences, "ttsNativeAutoStart"),
      preferPersonal: (_k = preferences == null ? void 0 : preferences.get) == null ? void 0 : _k.call(preferences, "ttsPreferPersonal"),
      nativeEngine: (_l = preferences == null ? void 0 : preferences.get) == null ? void 0 : _l.call(preferences, "ttsNativeEngine"),
      cloudFallback: (_m = preferences == null ? void 0 : preferences.get) == null ? void 0 : _m.call(preferences, "ttsCloudFallback")
    });
  }
  function safeLoadFromPreferences(loader, fallback) {
    try {
      const value = loader();
      return value == null ? fallback : value;
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: Failed to load settings from preferences: ${e.message}`);
      return fallback;
    }
  }
  var savedLoginEmailCache = (() => {
    var _a5;
    const raw = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "polyscriptLoginEmail");
    return typeof raw === "string" ? raw.trim() : "";
  })();
  var sentenceSettingsCache = safeLoadFromPreferences(loadSentenceSettingsFromPreferences, normalizeSentenceSettings({}));
  var ttsSettingsCache = safeLoadFromPreferences(loadTtsSettingsFromPreferences, normalizeTtsSettings({}));
  var _a3;
  var ttsVoiceMapCache = parseTtsVoiceMap((_a3 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a3.call(preferences, "ttsVoiceMap"));
  var ttsDebugEnabledCache = (() => {
    var _a5;
    const raw = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "ttsDebug");
    return coerceBoolean(raw, false);
  })();
  var _a4;
  var recentLangsCache = parseRecentLangs((_a4 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a4.call(preferences, "psRecentLangs"));
  var autoLoadSubtitlesEnabled = (() => {
    var _a5;
    const raw = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, "autoLoadSubtitles");
    return coerceBoolean(raw, false);
  })();
  var useNativeSubsWhenAvailable = true;
  var usingNativeTargetSubs = false;
  function updatePreferenceCachesOnSet(key, value) {
    switch (key) {
      case "polyscriptLoginEmail":
        savedLoginEmailCache = typeof value === "string" ? value.trim() : "";
        return;
      case "sentenceAutoResume":
        sentenceSettingsCache = normalizeSentenceSettings({
          ...sentenceSettingsCache,
          autoResume: coerceBoolean(value, sentenceSettingsCache.autoResume)
        });
        return;
      case "sentenceAutoResumeDelay":
        sentenceSettingsCache = normalizeSentenceSettings({
          ...sentenceSettingsCache,
          delay: Number(value)
        });
        return;
      case "sentenceTtsOnPause":
        sentenceSettingsCache = normalizeSentenceSettings({
          ...sentenceSettingsCache,
          ttsOnPause: coerceBoolean(value, sentenceSettingsCache.ttsOnPause)
        });
        return;
      case "ttsEnabled":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          enabled: coerceBoolean(value, ttsSettingsCache.enabled)
        });
        return;
      case "ttsOnWordClick":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          wordClick: coerceBoolean(value, ttsSettingsCache.wordClick)
        });
        return;
      case "ttsOnLineClick":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          lineClick: coerceBoolean(value, ttsSettingsCache.lineClick)
        });
        return;
      case "ttsRate":
        ttsSettingsCache = normalizeTtsSettings({ ...ttsSettingsCache, rate: Number(value) });
        return;
      case "ttsVoice":
        ttsSettingsCache = normalizeTtsSettings({ ...ttsSettingsCache, voice: String(value || "") });
        return;
      case "ttsAutoVoice":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          autoVoice: coerceBoolean(value, ttsSettingsCache.autoVoice)
        });
        return;
      case "ttsEngine":
        ttsSettingsCache = normalizeTtsSettings({ ...ttsSettingsCache, engine: value });
        return;
      case "ttsNativeBaseUrl":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          nativeBaseUrl: normalizeServiceBaseUrl(value, DEFAULT_NATIVE_BASE_URL)
        });
        return;
      case "ttsNativeHelperPath":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          nativeHelperPath: String(value || "").trim()
        });
        return;
      case "ttsNativeAutoStart":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          nativeAutoStart: coerceBoolean(value, ttsSettingsCache.nativeAutoStart)
        });
        return;
      case "ttsPreferPersonal":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          preferPersonal: coerceBoolean(value, ttsSettingsCache.preferPersonal)
        });
        return;
      case "ttsNativeEngine":
        ttsSettingsCache = normalizeTtsSettings({ ...ttsSettingsCache, nativeEngine: value });
        return;
      case "ttsCloudFallback":
        ttsSettingsCache = normalizeTtsSettings({
          ...ttsSettingsCache,
          cloudFallback: coerceBoolean(value, ttsSettingsCache.cloudFallback)
        });
        return;
      case "ttsVoiceMap":
        ttsVoiceMapCache = parseTtsVoiceMap(value);
        return;
      case "ttsDebug":
        ttsDebugEnabledCache = coerceBoolean(value, ttsDebugEnabledCache);
        return;
      case "psRecentLangs":
        recentLangsCache = parseRecentLangs(value);
        return;
      case "autoLoadSubtitles":
        autoLoadSubtitlesEnabled = coerceBoolean(value, autoLoadSubtitlesEnabled);
        return;
      case "autoPickSourceSubtitles":
        autoPickSourceSubtitlesEnabled = coerceBoolean(value, autoPickSourceSubtitlesEnabled);
        return;
      case "secondaryTargetLang":
        secondaryTargetLang = String(value || "").trim();
        return;
      case "showOriginalTranscript":
        showOriginalTranscript = coerceBoolean(value, showOriginalTranscript);
        return;
      case "showSourceSubtitles":
        showSourceSubtitles = coerceBoolean(value, showSourceSubtitles);
        return;
      default:
        return;
    }
  }
  if (preferences && typeof preferences.set === "function") {
    try {
      const rawPreferenceSet = preferences.set.bind(preferences);
      preferences.set = (key, value) => {
        updatePreferenceCachesOnSet(key, value);
        return rawPreferenceSet(key, value);
      };
    } catch {
    }
  }
  var PLUGIN_SESSION_ID = (() => {
    try {
      return typeof crypto !== "undefined" && crypto.randomUUID ? `iina_sess_${crypto.randomUUID()}` : `iina_sess_${Date.now()}`;
    } catch {
      return `iina_sess_${Date.now()}`;
    }
  })();
  var TELEMETRY_DEVICE_ID_PREF_KEY = "psTelemetryDeviceId";
  function randomId(prefix) {
    try {
      const raw = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      return `${prefix}_${raw}`;
    } catch {
      return `${prefix}_${Date.now()}`;
    }
  }
  function getTelemetryDeviceId() {
    var _a5, _b, _c;
    if (telemetryDeviceIdCache) return telemetryDeviceIdCache;
    const existing = (_a5 = preferences == null ? void 0 : preferences.get) == null ? void 0 : _a5.call(preferences, TELEMETRY_DEVICE_ID_PREF_KEY);
    if (existing) {
      telemetryDeviceIdCache = String(existing);
      return telemetryDeviceIdCache;
    }
    const created = randomId("iina_dev");
    telemetryDeviceIdCache = created;
    (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, TELEMETRY_DEVICE_ID_PREF_KEY, created);
    (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
    return telemetryDeviceIdCache;
  }
  getTelemetryDeviceId();
  async function postTelemetryEvent(eventName, options = {}) {
    if (!eventName || !http) return;
    const {
      level = "info",
      feature = null,
      outcome = null,
      properties = {},
      metrics = {}
    } = options;
    try {
      const payload = {
        events: [
          {
            source: "iina_plugin",
            event_name: String(eventName),
            level,
            feature,
            outcome,
            session_id: PLUGIN_SESSION_ID,
            device_id: getTelemetryDeviceId(),
            platform: "iina",
            app_version: "1.0.0",
            timestamp_ms: Date.now(),
            properties,
            metrics
          }
        ]
      };
      const headers = { "Content-Type": "application/json" };
      if (polyscriptToken) headers.Authorization = `Bearer ${polyscriptToken}`;
      await safeHttpPost(`${polyscriptBaseUrl}/api/telemetry/events`, { headers, data: payload });
    } catch {
    }
  }
  var FONT_SIZE_PRESETS = {
    small: { primary: "24px", translit: "10px" },
    medium: { primary: "28px", translit: "12px" },
    large: { primary: "32px", translit: "13px" },
    xl: { primary: "40px", translit: "16px" }
  };
  var BG_COLORS = {
    "Black": "0, 0, 0",
    "Dark Gray": "24, 24, 27",
    "Navy": "15, 23, 42",
    "Slate": "30, 41, 59"
  };
  var TEXT_COLORS = {
    "White": "#ffffff",
    "Soft White": "#f8fafc",
    "Warm": "#fef3c7"
  };
  var BG_OPACITIES = [0.2, 0.4, 0.6, 0.8, 0.9];
  var DICT_LANG = "en";
  var OVERLAY_PLACEMENTS = {
    auto: "Auto (Avoid Overlap)",
    //: Full screen letterboxes a wide film, and the black bar under the picture is the natural home
    //: for subtitles — off the image entirely. "Normal" sits 60px up, which lands them back on it.
    lowered: "Lowered (into letterbox)",
    normal: "Normal",
    raised: "Raised",
    high: "High",
    custom: "Custom"
  };
  var { GOOGLE_TRANSLATE_LANGS, getLanguageLabel: sharedGetLanguageLabel, resolveLanguageInput: sharedResolveLanguageInput } = require_language_tables();
  var {
    GOOGLE_TRANSLATE_SEPARATOR: SHARED_GT_SEPARATOR,
    splitBulkTranslationByMarkers: sharedSplitBulkTranslation,
    chunkTextsForGoogle: sharedChunkTextsForGoogle
  } = require_translation_helpers();
  if (!GOOGLE_TRANSLATE_LANGS[targetLang]) {
    targetLang = "en";
  }
  var LLM_MODES = {
    translate: "Translate",
    simplify: "Simplify",
    eli5: "Explain Like I'm 5",
    beginner: "Beginner Friendly",
    addEmojis: "Add Emojis",
    addTimestamps: "Add Context Hints",
    addVocab: "Highlight Vocab",
    explainCulture: "Explain Culture",
    formal: "Formal Tone",
    casual: "Casual Tone",
    poetic: "Poetic Tone",
    humorous: "Humorous Tone",
    custom: "Custom Prompt"
  };
  var LLM_TARGET_PRESETS = [
    "Ancient Greek",
    "Latin",
    "Pali",
    "Old English",
    "Sanskrit",
    "Classical Chinese",
    "Biblical Hebrew",
    "Old Norse",
    "Gothic",
    "Coptic"
  ];
  var TTS_LANGUAGE_SUBSTITUTIONS = [
    {
      aliases: ["ancient greek", "ancient-greek", "grc"],
      code: "el",
      voiceLabel: "Modern Greek"
    },
    {
      aliases: ["latin", "la", "lat"],
      code: "it",
      voiceLabel: "Italian"
    },
    {
      aliases: ["sanskrit", "sa", "san"],
      code: "hi",
      voiceLabel: "Hindi"
    }
  ];
  function getLangLabel(code) {
    return sharedGetLanguageLabel(code);
  }
  function resolveLanguageInput(input) {
    return sharedResolveLanguageInput(input);
  }
  function resolveTtsLanguageSubstitution(input) {
    const normalizeAlias = (value) => String(value || "").toLowerCase().replace(/[_-]/g, " ").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    const raw = normalizeAlias(input);
    if (!raw) return null;
    const rawTokens = raw.split(" ").filter(Boolean);
    return TTS_LANGUAGE_SUBSTITUTIONS.find(
      (entry) => entry.aliases.some((alias) => {
        const normAlias = normalizeAlias(alias);
        if (!normAlias) return false;
        if (raw === normAlias) return true;
        if (normAlias.length <= 3 && /^[a-z0-9]+$/.test(normAlias)) {
          return rawTokens.includes(normAlias);
        }
        return raw.includes(normAlias);
      })
    ) || null;
  }
  function getTtsLanguageContext() {
    const key = String(getVoicePreferenceKey() || "").trim();
    if (!key) {
      return {
        requestedKey: "",
        requestedLabel: "current language",
        langCode: "",
        substitution: null
      };
    }
    const keyLower = key.toLowerCase();
    let substitution = resolveTtsLanguageSubstitution(keyLower);
    let langCode = "";
    if (isProbablyLangCode(key)) {
      const normalized = normalizeLangCode(key);
      const byCodeSubstitution = resolveTtsLanguageSubstitution(normalized);
      substitution = byCodeSubstitution || substitution;
      langCode = substitution ? substitution.code : normalized;
    } else {
      const resolved = resolveLanguageInput(key);
      if (resolved) {
        const normalizedResolved = normalizeLangCode(resolved);
        const byResolvedSubstitution = resolveTtsLanguageSubstitution(normalizedResolved);
        substitution = byResolvedSubstitution || substitution;
        langCode = substitution ? substitution.code : normalizedResolved;
      } else if (substitution) {
        langCode = substitution.code;
      }
    }
    const resolvedForLabel = resolveLanguageInput(key);
    const requestedLabel = resolvedForLabel ? getLangLabel(resolvedForLabel) : key;
    return {
      requestedKey: key,
      requestedLabel,
      langCode: langCode ? normalizeLangCode(langCode) : "",
      substitution
    };
  }
  function getPresets() {
    if (!preferences || typeof preferences.get !== "function") return {};
    const raw = preferences.get("psPresets");
    if (!raw) return {};
    if (typeof raw === "object") return raw;
    try {
      return JSON.parse(String(raw));
    } catch {
      return {};
    }
  }
  function savePresets(presets) {
    var _a5;
    if (!preferences || typeof preferences.set !== "function") return;
    preferences.set("psPresets", JSON.stringify(presets));
    (_a5 = preferences.sync) == null ? void 0 : _a5.call(preferences);
  }
  function getCurrentSettingsSnapshot() {
    const appearance = getAppearanceSettings();
    return {
      targetLang,
      secondaryTargetLang,
      translationProvider,
      llmMode,
      llmMetaPrompt,
      llmCustomPrompt,
      llmCustomTarget,
      llmModel,
      llmTemperature,
      llmMaxTokens,
      sentenceMode,
      polyscriptEnabled,
      hideNativeSubtitleRendering,
      showSourceSubtitles,
      showOriginalTranscript,
      autoArrangeSubs: autoArrangeSubsSetting,
      primarySubPosition: primarySubPositionSetting,
      secondarySubPosition: secondarySubPositionSetting,
      segmentationEnabled: isSegmentationEnabled(),
      appearance
    };
  }
  function applySettingsSnapshot(snapshot) {
    var _a5, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B;
    if (!snapshot || typeof snapshot !== "object") return;
    const nextTarget = snapshot.targetLang;
    if (nextTarget && GOOGLE_TRANSLATE_LANGS[nextTarget]) {
      targetLang = nextTarget;
      (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "targetLang", targetLang);
    }
    const nextProvider = normalizeTranslationProvider(snapshot.translationProvider);
    if (TRANSLATION_PROVIDERS.includes(String(snapshot.translationProvider || "").trim().toLowerCase())) {
      translationProvider = nextProvider;
      (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "translationProvider", translationProvider);
    }
    const nextMode = snapshot.llmMode;
    if (nextMode && LLM_MODES[nextMode]) {
      llmMode = nextMode;
      (_c = preferences == null ? void 0 : preferences.set) == null ? void 0 : _c.call(preferences, "llmMode", llmMode);
    }
    if (typeof snapshot.llmMetaPrompt === "string") {
      llmMetaPrompt = snapshot.llmMetaPrompt;
      (_d = preferences == null ? void 0 : preferences.set) == null ? void 0 : _d.call(preferences, "llmMetaPrompt", llmMetaPrompt);
    }
    if (typeof snapshot.llmCustomPrompt === "string") {
      llmCustomPrompt = snapshot.llmCustomPrompt;
      (_e = preferences == null ? void 0 : preferences.set) == null ? void 0 : _e.call(preferences, "llmCustomPrompt", llmCustomPrompt);
    }
    if (typeof snapshot.llmCustomTarget === "string") {
      llmCustomTarget = snapshot.llmCustomTarget;
      (_f = preferences == null ? void 0 : preferences.set) == null ? void 0 : _f.call(preferences, "llmCustomTarget", llmCustomTarget);
    }
    if (typeof snapshot.secondaryTargetLang === "string") {
      secondaryTargetLang = String(snapshot.secondaryTargetLang || "").trim();
      (_g = preferences == null ? void 0 : preferences.set) == null ? void 0 : _g.call(preferences, "secondaryTargetLang", secondaryTargetLang);
    }
    if (typeof snapshot.llmModel === "string") {
      llmModel = snapshot.llmModel;
      (_h = preferences == null ? void 0 : preferences.set) == null ? void 0 : _h.call(preferences, "llmModel", llmModel);
    }
    if (typeof snapshot.llmTemperature === "number") {
      llmTemperature = snapshot.llmTemperature;
      (_i = preferences == null ? void 0 : preferences.set) == null ? void 0 : _i.call(preferences, "llmTemperature", llmTemperature);
    }
    if (typeof snapshot.llmMaxTokens === "number") {
      llmMaxTokens = snapshot.llmMaxTokens;
      (_j = preferences == null ? void 0 : preferences.set) == null ? void 0 : _j.call(preferences, "llmMaxTokens", llmMaxTokens);
    }
    if (typeof snapshot.sentenceMode === "boolean") {
      sentenceMode = snapshot.sentenceMode;
      (_k = preferences == null ? void 0 : preferences.set) == null ? void 0 : _k.call(preferences, "sentenceMode", sentenceMode);
    }
    if (typeof snapshot.polyscriptEnabled === "boolean") {
      polyscriptEnabled = snapshot.polyscriptEnabled;
      (_l = preferences == null ? void 0 : preferences.set) == null ? void 0 : _l.call(preferences, "polyscriptEnabled", polyscriptEnabled);
    }
    hideNativeSubtitleRendering = true;
    (_m = preferences == null ? void 0 : preferences.set) == null ? void 0 : _m.call(preferences, "hideNativeSubtitleRendering", true);
    if (typeof snapshot.showSourceSubtitles === "boolean") {
      showSourceSubtitles = snapshot.showSourceSubtitles;
      (_n = preferences == null ? void 0 : preferences.set) == null ? void 0 : _n.call(preferences, "showSourceSubtitles", showSourceSubtitles);
    }
    if (typeof snapshot.showOriginalTranscript === "boolean") {
      showOriginalTranscript = snapshot.showOriginalTranscript;
      (_o = preferences == null ? void 0 : preferences.set) == null ? void 0 : _o.call(preferences, "showOriginalTranscript", showOriginalTranscript);
    }
    if (typeof snapshot.autoArrangeSubs === "boolean") {
      autoArrangeSubsSetting = snapshot.autoArrangeSubs;
      (_p = preferences == null ? void 0 : preferences.set) == null ? void 0 : _p.call(preferences, "autoArrangeSubs", snapshot.autoArrangeSubs);
    }
    if (typeof snapshot.primarySubPosition === "string") {
      primarySubPositionSetting = snapshot.primarySubPosition === "top" ? "top" : "bottom";
      (_q = preferences == null ? void 0 : preferences.set) == null ? void 0 : _q.call(preferences, "primarySubPosition", snapshot.primarySubPosition);
    }
    if (typeof snapshot.secondarySubPosition === "string") {
      secondarySubPositionSetting = snapshot.secondarySubPosition === "top" ? "top" : "bottom";
      (_r = preferences == null ? void 0 : preferences.set) == null ? void 0 : _r.call(preferences, "secondarySubPosition", snapshot.secondarySubPosition);
    }
    if (typeof snapshot.segmentationEnabled === "boolean") {
      segmentationEnabledSetting = snapshot.segmentationEnabled;
      (_s = preferences == null ? void 0 : preferences.set) == null ? void 0 : _s.call(preferences, "segmentationEnabled", snapshot.segmentationEnabled);
    }
    if (snapshot.appearance && typeof snapshot.appearance === "object") {
      const app = snapshot.appearance;
      if (app.fontSize) (_t = preferences == null ? void 0 : preferences.set) == null ? void 0 : _t.call(preferences, "overlayFontSize", app.fontSize);
      if (app.bgColor) (_u = preferences == null ? void 0 : preferences.set) == null ? void 0 : _u.call(preferences, "overlayBgColor", app.bgColor);
      if (typeof app.bgOpacity === "number") (_v = preferences == null ? void 0 : preferences.set) == null ? void 0 : _v.call(preferences, "overlayBgOpacity", app.bgOpacity);
      if (app.textColor) (_w = preferences == null ? void 0 : preferences.set) == null ? void 0 : _w.call(preferences, "overlayTextColor", app.textColor);
      if (typeof app.showTranslit === "boolean") (_x = preferences == null ? void 0 : preferences.set) == null ? void 0 : _x.call(preferences, "showTransliteration", app.showTranslit);
      if (app.placement) (_y = preferences == null ? void 0 : preferences.set) == null ? void 0 : _y.call(preferences, "overlayPlacement", app.placement);
      if (typeof app.customOffset === "number") (_z = preferences == null ? void 0 : preferences.set) == null ? void 0 : _z.call(preferences, "overlayCustomOffset", app.customOffset);
      if (app.overlayDock) (_A = preferences == null ? void 0 : preferences.set) == null ? void 0 : _A.call(preferences, "overlayDock", app.overlayDock);
    }
    (_B = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _B.call(preferences);
    appearanceSettingsCache = null;
    applyAppearanceSettings();
    syncNativeSubtitleVisibility();
    clearTranslationCaches();
    usingFullFileTranslation = false;
    subtitleEntries = null;
    lastSentenceIndex = -1;
    currentTranslateJobId += 1;
    translateCurrentSubtitleFile();
    buildMenu();
  }
  function savePreset(slot, name) {
    var _a5;
    const presets = getPresets();
    presets[slot] = {
      name: name || ((_a5 = presets[slot]) == null ? void 0 : _a5.name) || `Preset ${slot}`,
      settings: getCurrentSettingsSnapshot(),
      updatedAt: Date.now()
    };
    savePresets(presets);
  }
  function clearPreset(slot) {
    const presets = getPresets();
    delete presets[slot];
    savePresets(presets);
  }
  function applyPreset(slot) {
    const presets = getPresets();
    const preset = presets[slot];
    if (!preset || !preset.settings) {
      core.osd(`POLYSCRIPT: Preset ${slot} is empty`, 2e3);
      return;
    }
    applySettingsSnapshot(preset.settings);
    core.osd(`POLYSCRIPT: Applied ${preset.name || `Preset ${slot}`}`, 2e3);
  }
  function updateRecentLangs(code) {
    var _a5;
    if (!preferences || typeof preferences.set !== "function") return;
    let recent = Array.isArray(recentLangsCache) ? [...recentLangsCache] : [];
    recent = recent.filter((c) => c && c !== code);
    recent.unshift(code);
    recent = recent.slice(0, RECENT_LANG_LIMIT);
    recentLangsCache = recent;
    preferences.set("psRecentLangs", JSON.stringify(recent));
    (_a5 = preferences.sync) == null ? void 0 : _a5.call(preferences);
  }
  function isSegmentationEnabled() {
    return segmentationEnabledSetting;
  }
  function readAppearanceSettingsFromPreferences() {
    const fontSize = preferences && preferences.get && preferences.get("overlayFontSize") || "large";
    const bgColor = preferences && preferences.get && preferences.get("overlayBgColor") || BG_COLORS.Black;
    const bgOpacityRaw = preferences && preferences.get && preferences.get("overlayBgOpacity");
    const bgOpacity = typeof bgOpacityRaw === "number" ? bgOpacityRaw : 0.85;
    const textColor = preferences && preferences.get && preferences.get("overlayTextColor") || TEXT_COLORS.White;
    const showTranslit = preferences && preferences.get && preferences.get("showTransliteration");
    const placement = preferences && preferences.get && preferences.get("overlayPlacement") || "auto";
    const customOffset = preferences && preferences.get && preferences.get("overlayCustomOffset");
    const overlayDock = preferences && preferences.get && preferences.get("overlayDock") || "bottom";
    return {
      fontSize: FONT_SIZE_PRESETS[fontSize] ? fontSize : "large",
      bgColor,
      bgOpacity,
      textColor,
      showTranslit: typeof showTranslit === "boolean" ? showTranslit : true,
      placement: OVERLAY_PLACEMENTS[placement] ? placement : "auto",
      customOffset: typeof customOffset === "number" ? customOffset : 140,
      overlayDock: overlayDock === "top" ? "top" : "bottom"
    };
  }
  function getAppearanceSettings() {
    if (!appearanceSettingsCache) {
      appearanceSettingsCache = readAppearanceSettingsFromPreferences();
    }
    return appearanceSettingsCache;
  }
  appearanceSettingsCache = readAppearanceSettingsFromPreferences();
  function applyAppearanceSettings() {
    const settings = getAppearanceSettings();
    showTransliteration = settings.showTranslit;
    const preset = FONT_SIZE_PRESETS[settings.fontSize];
    overlay.setStyle(`
      .ps-container {
        position: fixed;
        bottom: 60px;
        left: 0;
        right: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        text-align: center;
        font: ${preset.primary} -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-weight: 600;
        color: ${settings.textColor};
        text-shadow: 0 1px 2px rgba(0,0,0,0.85);
        pointer-events: none;
        user-select: text;
      }
      /* One shared backdrop for the whole cue stack (primary + secondary lines) instead of
         a separate pill per line: stable edges within a cue, softer presence over picture. */
      .ps-backdrop {
        background: rgba(${settings.bgColor}, ${settings.bgOpacity});
        -webkit-backdrop-filter: ${settings.bgOpacity > 0 ? "blur(10px) saturate(1.3)" : "none"};
        backdrop-filter: ${settings.bgOpacity > 0 ? "blur(10px) saturate(1.3)" : "none"};
        border-radius: 12px;
        box-shadow: ${settings.bgOpacity > 0 ? "0 6px 24px rgba(0,0,0,0.35)" : "none"};
        padding: 8px 14px 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        max-width: min(94vw, 1150px);
        pointer-events: auto;
      }
      /* No entrance animation: a 140ms fade-from-transparent + slide on every
         cue change read as flicker at normal dialogue pace (measured on
         Beast Games S03E07: ~32 transitions/80s, each starting invisible).
         Native subtitles swap instantly; so do these. */
      .ps-line {
        display: block;
        width: fit-content;
        background: transparent;
        padding: 0;
        margin: 0 auto;
        border-radius: 6px;
        pointer-events: auto;
        cursor: pointer;
        transition: background-color 80ms ease;
      }
      .ps-line:hover {
        background: rgba(255, 255, 255, 0.08);
      }
      .ps-line-source {
        /* preset.secondary does not exist (pre-existing bug: English inherited primary size);
           derive secondary size from primary so hierarchy actually applies. */
        font: calc(${preset.primary} * 0.82) -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-weight: 500;
        color: rgba(255, 255, 255, 0.92);
        background: transparent;
        margin: 0 auto;
        opacity: 0.88;
      }
      .ps-word-container {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        margin: 0 2px;
        vertical-align: bottom;
        position: relative;
        pointer-events: auto;
      }
      /* Space words OFF: word containers remain for hover/dictionary interaction, but all
         visual grouping is removed so the line reads as natural, unbroken subtitles. */
      .ps-container[data-segmentation="off"] .ps-word-container {
        margin: 0;
      }
      .ps-container[data-segmentation="off"] .ps-word {
        padding: 0;
      }
      .ps-word-container[data-open="true"]::before {
        content: "";
        position: absolute;
        left: -18px;
        right: -18px;
        bottom: 100%;
        height: 18px;
        pointer-events: auto;
      }
      .ps-transliteration {
        font-size: ${preset.translit};
        color: #fcd34d;
        /* Match ruby rt line-height exactly: flat words and ruby words sit in the same line,
           and differing line boxes made their readings jump up/down relative to each other.
           Fixed height reserves the reading row even when empty/hidden, so a late-arriving
           reading fills in place instead of shifting the base text. */
        line-height: 1.15;
        height: calc(${preset.translit} * 1.15);
        overflow: hidden;
        /* No bottom margin: pill readings must share ruby rt's exact baseline, or
           flat-only words (e.g. \u6211\u4EEC -> w\u01D2men) visibly float above their neighbours. */
        margin-bottom: 0;
        font-weight: 500;
        opacity: 0.9;
        display: ${showTransliteration ? "block" : "none"};
      }
      /* Per-character ruby (backend token path): reading sits directly above each character,
         matching the amber transliteration color the plugin has always used. */
      .ps-word ruby { ruby-align: center; }
      .ps-word ruby rt {
        font-size: ${preset.translit};
        color: #fcd34d;
        /* The subtitle's own emphasis wraps the whole word, ruby included. The reading is ours,
           not the author's, and italic romanisation at this size is hard to scan \u2014 opt it out. */
        font-style: normal;
        font-weight: 500;
        opacity: 0.9;
        line-height: 1.15;
        display: ${showTransliteration ? "ruby-text" : "none"};
      }
      .ps-word {
        cursor: pointer;
        padding: 0 2px;
        border-radius: 2px;
        position: relative;
        display: inline-block;
      }
      .ps-word:hover {
        background: rgba(255,255,255,0.2);
        color: #4ade80;
      }
      .ps-tooltip {
        position: absolute;
        bottom: 110%;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(15, 15, 15, 0.95);
        color: #f8fafc;
        padding: 10px 12px;
        border-radius: 8px;
        font-size: 12px;
        line-height: 1.3;
        min-width: 180px;
        max-width: 320px;
        max-height: min(62vh, 520px);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        overflow: auto;
        transition: opacity 0.14s ease, visibility 0.14s ease;
        z-index: 9999;
        text-align: left;
        border: 1px solid rgba(148, 163, 184, 0.35);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        overscroll-behavior: contain;
      }
      .ps-tooltip * {
        pointer-events: auto;
      }
      .ps-word-container[data-open="true"] .ps-tooltip {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
      }
      .ps-word-container[data-open="true"] .ps-word {
        background: rgba(255,255,255,0.2);
        color: #4ade80;
      }
      .ps-dict-word {
        font-size: 14px;
        font-weight: 700;
        color: #f8fafc;
      }
      .ps-dict-translit {
        font-size: 12px;
        font-style: italic;
        color: #fcd34d;
        margin-top: 2px;
      }
      .ps-dict-section {
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid rgba(148, 163, 184, 0.2);
      }
      .ps-dict-pos {
        font-size: 10px;
        font-weight: 700;
        color: #9ca3af;
        text-transform: uppercase;
        margin-top: 6px;
        margin-bottom: 2px;
      }
      .ps-dict-def {
        font-size: 12px;
        color: #e5e7eb;
        margin-top: 2px;
      }
      .ps-dict-example {
        font-size: 11px;
        font-style: italic;
        color: #94a3b8;
        margin-top: 2px;
        margin-left: 8px;
        border-left: 2px solid rgba(148, 163, 184, 0.3);
        padding-left: 6px;
      }
      .ps-dict-translation {
        font-size: 12px;
        color: #93c5fd;
        font-weight: 600;
        margin-top: 4px;
      }
      .ps-dict-morphology {
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid rgba(148, 163, 184, 0.2);
      }
      .ps-dict-lemma {
        font-size: 12px;
        font-weight: 700;
        color: #f8fafc;
      }
      .ps-dict-morph-summary {
        margin-top: 4px;
        font-size: 12px;
        color: #cbd5f5;
        line-height: 1.4;
      }
      .ps-dict-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 6px;
      }
      .ps-dict-chip {
        display: inline-flex;
        align-items: center;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(99, 102, 241, 0.18);
        color: #c7d2fe;
        font-size: 10px;
        font-weight: 700;
        line-height: 1.2;
      }
      .ps-dict-note {
        margin-top: 6px;
        font-size: 11px;
        color: #94a3b8;
        line-height: 1.4;
      }
      .ps-dict-paradigm {
        margin-top: 8px;
        padding: 8px 9px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(148, 163, 184, 0.16);
        overflow-x: auto;
      }
      .ps-dict-paradigm-title {
        font-size: 10px;
        font-weight: 700;
        color: #93c5fd;
        margin-bottom: 6px;
      }
      .ps-dict-paradigm-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 10px;
        color: #e5e7eb;
      }
      .ps-dict-paradigm-table th,
      .ps-dict-paradigm-table td {
        padding: 4px 5px;
        text-align: left;
        vertical-align: top;
        border-top: 1px solid rgba(148, 163, 184, 0.16);
        min-width: 54px;
      }
      .ps-dict-paradigm-table thead th {
        border-top: none;
        color: #94a3b8;
        font-size: 9px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .ps-dict-paradigm-table tbody th {
        color: #cbd5f5;
        font-weight: 700;
        white-space: nowrap;
      }
      .ps-dict-details {
        margin-top: 8px;
        border-top: 1px solid rgba(148, 163, 184, 0.2);
        padding-top: 8px;
      }
      .ps-dict-details > summary {
        list-style: none;
        cursor: pointer;
        user-select: none;
        color: #c7d2fe;
        font-size: 11px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .ps-dict-details > summary::-webkit-details-marker {
        display: none;
      }
      .ps-dict-details > summary::before {
        content: "\u25B8";
        font-size: 11px;
        color: #93c5fd;
        transition: transform 120ms ease;
      }
      .ps-dict-details[open] > summary::before {
        transform: rotate(90deg);
      }
      .ps-dict-details-body {
        margin-top: 8px;
      }
      .ps-dict-links {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }
      .ps-dict-link {
        display: inline-flex;
        align-items: center;
        padding: 4px 8px;
        border-radius: 999px;
        background: rgba(255,255,255,0.08);
        border: 1px solid rgba(148, 163, 184, 0.24);
        color: #e2e8f0;
        font-size: 10px;
        font-weight: 700;
        text-decoration: none;
        white-space: nowrap;
      }
      .ps-dict-link:hover {
        background: rgba(99, 102, 241, 0.18);
        border-color: rgba(129, 140, 248, 0.42);
        color: #ffffff;
      }
      .ps-muted { color: #aaa; }
    `);
  }
  function clearSecondaryTranslationCache() {
    secondaryTranslationCache.clear();
    secondaryTranslationPending.clear();
    secondaryTranslationGeneration += 1;
  }
  function clearTranslationCaches() {
    translitCache.clear();
    translitPending.clear();
    dictCache.clear();
    dictPending.clear();
    lineTranslationCache.clear();
    lineTranslationPending.clear();
    lineTranslationQueue.length = 0;
    lineTranslationQueued.clear();
    clearSecondaryTranslationCache();
    lineTranslationGeneration += 1;
    exactTimelineTranslationGeneration += 1;
    exactTimelineTranslationJobKey = "";
    exactTimelineTranslationActive = false;
    exactTimelineWindowGeneration += 1;
    exactTimelineWindowAnchorIndex = -1;
    exactTimelineWindowActive = false;
    exactTimelineFullFileTranslationRequestKey = "";
    if (Array.isArray(subtitleEntries)) {
      subtitleEntries.forEach((entry) => {
        if (entry && typeof entry === "object") {
          delete entry.translatedContent;
        }
      });
    }
    lastRenderedText = "";
    lastRenderedSourceText = "";
    lastRenderedCueToken = "";
    lastOriginalText = "";
    lastOriginalCueToken = "";
    lastOriginalSourceText = "";
    showedLineTranslateOsd = false;
    usingNativeTargetSubs = false;
  }
  var MAIN_PUMP_INTERVAL_MS = 16;
  var pumpRenderDueAt = 0;
  var pumpTranslitSaveDueAt = 0;
  var pumpDictRefreshDueAt = 0;
  var pumpDeviceLoginDueAt = 0;
  var pumpDeviceLoginIntervalMs = 0;
  var pumpDeviceLoginTask = null;
  var pumpSleepers = [];
  function runMainPump() {
    const now = Date.now();
    if (pumpRenderDueAt && now >= pumpRenderDueAt) {
      pumpRenderDueAt = 0;
      try {
        runPendingRender();
      } catch (error) {
        console.log(`POLYSCRIPT-WARN: pump render failed: ${String((error == null ? void 0 : error.message) || error)}`);
      }
    }
    if (pumpDictRefreshDueAt && now >= pumpDictRefreshDueAt) {
      try {
        if (!lastRenderedText) {
          pumpDictRefreshDueAt = 0;
        } else if (Date.now() - lastOverlayInteractionAt < 320) {
          pumpDictRefreshDueAt = lastOverlayInteractionAt + 340;
        } else {
          pumpDictRefreshDueAt = 0;
          dictRefreshBatchedCueToken = "";
          scheduleRender(lastRenderedText);
        }
      } catch (_) {
        pumpDictRefreshDueAt = 0;
      }
    }
    if (pumpTranslitSaveDueAt && now >= pumpTranslitSaveDueAt) {
      pumpTranslitSaveDueAt = 0;
      try {
        saveTranslitCachesNow();
      } catch (_) {
      }
    }
    if (pumpSleepers.length) {
      for (let i = pumpSleepers.length - 1; i >= 0; i -= 1) {
        if (now >= pumpSleepers[i].dueAt) {
          const [sleeper] = pumpSleepers.splice(i, 1);
          try {
            sleeper.resolve();
          } catch (_) {
          }
        }
      }
    }
    if (pumpDeviceLoginTask && pumpDeviceLoginDueAt && now >= pumpDeviceLoginDueAt) {
      pumpDeviceLoginDueAt = now + pumpDeviceLoginIntervalMs;
      try {
        pumpDeviceLoginTask();
      } catch (_) {
      }
    }
  }
  setInterval(runMainPump, MAIN_PUMP_INTERVAL_MS);
  function runPendingRender() {
    renderScheduled = false;
    const toRender = pendingRenderText;
    const sourceText = pendingRenderSourceText;
    const cueToken = pendingRenderCueToken;
    pendingRenderText = null;
    pendingRenderSourceText = "";
    pendingRenderCueToken = "";
    if (cueToken && cueToken !== subLastDisplayedCueToken) return;
    if (toRender) renderCuePairOrPrimaryOnly(toRender, sourceText);
  }
  function scheduleRender(text, options = {}) {
    if (!text) return;
    const textString = String(text || "");
    pendingRenderText = text;
    pendingRenderSourceText = typeof options.sourceText === "string" ? options.sourceText : textString === lastRenderedText ? lastRenderedSourceText : "";
    pendingRenderCueToken = typeof options.cueToken === "string" ? options.cueToken : textString === lastRenderedText ? lastRenderedCueToken : "";
    if (renderScheduled) return;
    renderScheduled = true;
    const delayMs = hasExactSubtitleTimeline() ? 0 : 80;
    pumpRenderDueAt = Date.now() + delayMs;
  }
  function scheduleDictionaryOverlayRefresh() {
    if (!lastRenderedText) return;
    const cueToken = lastRenderedCueToken || lastRenderedText;
    if (dictRefreshBatchedCueToken === cueToken) return;
    dictRefreshBatchedCueToken = cueToken;
    const now = Date.now();
    const elapsed = now - lastOverlayInteractionAt;
    pumpDictRefreshDueAt = now + Math.max(340 - elapsed, 250);
  }
  function enqueueWordInfo(word) {
    const key = normalizeWord(word);
    if (!key) return;
    if (dictCache.has(key) || dictPending.has(key)) return;
    wordInfoQueue.push(key);
    pumpWordInfoQueue();
  }
  function pumpWordInfoQueue() {
    if (wordInfoActive >= WORD_INFO_CONCURRENCY) return;
    const next = wordInfoQueue.shift();
    if (!next) return;
    wordInfoActive += 1;
    fetchWordInfo(next).catch(() => {
    }).finally(() => {
      wordInfoActive -= 1;
      pumpWordInfoQueue();
    });
  }
  function setAppearanceSetting(key, value) {
    if (!preferences || typeof preferences.set !== "function") return;
    preferences.set(key, value);
    if (typeof preferences.sync === "function") preferences.sync();
    appearanceSettingsCache = null;
    applyAppearanceSettings();
    applySubtitleLayout();
    if (lastRenderedText) {
      scheduleRender(lastRenderedText);
    }
  }
  function llmSignInWarningFor(language) {
    const name = String(language || "").trim();
    if (!name) return "";
    if (polyscriptToken) return "";
    if (!shouldUseLlmTranslation(name)) return "";
    return ` \u2014 needs Sign In (Google cannot translate ${getLangLabel(name) || name})`;
  }
  function setTargetLang(code, options = {}) {
    var _a5;
    if (!GOOGLE_TRANSLATE_LANGS[code]) return;
    const shouldClearCustomTarget = options.clearCustomTarget !== false;
    targetLang = code;
    if (shouldClearCustomTarget && llmCustomTarget) {
      llmCustomTarget = "";
      (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "llmCustomTarget", "");
    }
    if (preferences && typeof preferences.set === "function") {
      preferences.set("targetLang", code);
      if (typeof preferences.sync === "function") preferences.sync();
    }
    updateRecentLangs(code);
    clearTranslationCaches();
    usingFullFileTranslation = false;
    usingNativeTargetSubs = false;
    subtitleEntries = null;
    lastSentenceIndex = -1;
    currentTranslateJobId += 1;
    const signInWarning = llmSignInWarningFor(code);
    core.osd(
      `POLYSCRIPT: Primary subtitle language set to ${getLangLabel(code)}${signInWarning}`,
      signInWarning ? 5e3 : 2e3
    );
    translateCurrentSubtitleFile();
    buildMenu();
  }
  function promptSetLlmTargetLang() {
    var _a5;
    const lang = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "LLM target language (e.g., Ancient Greek)", llmCustomTarget || targetLang);
    if (lang == null) return;
    setLlmTargetLang(lang.trim());
  }
  function setLlmTargetLang(lang) {
    var _a5, _b;
    llmCustomTarget = (lang || "").trim();
    (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "llmCustomTarget", llmCustomTarget);
    (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
    clearTranslationCaches();
    usingFullFileTranslation = false;
    usingNativeTargetSubs = false;
    subtitleEntries = null;
    lastSentenceIndex = -1;
    currentTranslateJobId += 1;
    translateCurrentSubtitleFile();
    const target = llmCustomTarget || targetLang;
    const signInWarning = llmSignInWarningFor(target);
    core.osd(`POLYSCRIPT: LLM Target set to ${target}${signInWarning}`, signInWarning ? 5e3 : 2e3);
  }
  function getOverlayBottomPx() {
    const settings = getAppearanceSettings();
    const base = 60;
    if (settings.placement === "lowered") return -28;
    if (settings.placement === "normal") return base;
    if (settings.placement === "raised") return 120;
    if (settings.placement === "high") return 180;
    if (settings.placement === "custom") {
      return Math.max(-60, Math.min(400, settings.customOffset));
    }
    if (autoArrangeSubsSetting) {
      return base;
    }
    if (lastNativeSubtitleSuppressionMode !== "none") {
      return -14;
    }
    if (shouldHideNativeSubtitleRendering() || shouldUseTransparentPrimarySuppression()) {
      return base;
    }
    let hasBuiltInSubs = false;
    try {
      const subText = typeof mpv.getString === "function" ? mpv.getString("sub-text") : "";
      const secText = typeof mpv.getString === "function" ? mpv.getString("secondary-sub-text") : "";
      const primaryVisible = safeGetBoolean("sub-visibility");
      const secondaryVisible = safeGetBoolean("secondary-sub-visibility");
      hasBuiltInSubs = primaryVisible !== false && !!(subText && subText.trim()) || secondaryVisible !== false && !!(secText && secText.trim());
    } catch {
    }
    return base + (hasBuiltInSubs ? 80 : 0);
  }
  function letterboxBarPercentOfWindowHeight() {
    const osdW = safeGetNumber("osd-width");
    const osdH = safeGetNumber("osd-height");
    const dw = safeGetNumber("video-out-params/dw");
    const dh = safeGetNumber("video-out-params/dh");
    if (!osdW || !osdH || !dw || !dh || osdW <= 0 || osdH <= 0 || dw <= 0 || dh <= 0) return null;
    const zoom = safeGetNumber("video-zoom");
    const panY = safeGetNumber("video-pan-y");
    const alignY = safeGetNumber("video-align-y");
    if (zoom !== null && Math.abs(zoom) > 0.01 || panY !== null && Math.abs(panY) > 0.01 || alignY !== null && Math.abs(alignY) > 0.01) return null;
    const windowAspect = osdW / osdH;
    const videoAspect = dw / dh;
    if (!isFinite(windowAspect) || !isFinite(videoAspect) || windowAspect <= 0 || videoAspect <= 0) return null;
    const ratio = videoAspect / windowAspect;
    if (!isFinite(ratio) || ratio < 0.2 || ratio > 6) return null;
    const barPct = (1 - 1 / ratio) / 2 * 100;
    if (!isFinite(barPct)) return null;
    const clamped = Math.max(0, Math.min(45, barPct));
    if (lastLetterboxLogPct === null || Math.abs(clamped - lastLetterboxLogPct) > 0.01) {
      lastLetterboxLogPct = clamped;
      console.log(`POLYSCRIPT: letterbox bar=${clamped.toFixed(2)}% of window (windowAspect=${windowAspect.toFixed(3)} videoAspect=${videoAspect.toFixed(3)} osd=${osdW}x${osdH} out=${dw}x${dh})`);
    }
    return clamped;
  }
  function getAnchoredAdjPx(settings) {
    if (settings.placement === "lowered") return { factor: 0, adj: 6 };
    if (settings.placement === "normal") return { factor: 0, adj: 34 };
    if (settings.placement === "raised") return { factor: 1, adj: 60 };
    if (settings.placement === "high") return { factor: 1, adj: 120 };
    if (settings.placement === "custom") {
      return { factor: 1, adj: Math.max(-60, Math.min(400, settings.customOffset)) };
    }
    if (autoArrangeSubsSetting) return { factor: 0, adj: 34 };
    if (lastNativeSubtitleSuppressionMode !== "none") return { factor: 0, adj: 10 };
    if (shouldHideNativeSubtitleRendering() || shouldUseTransparentPrimarySuppression()) return { factor: 0, adj: 34 };
    let hasBuiltInSubs = false;
    try {
      const subText = typeof mpv.getString === "function" ? mpv.getString("sub-text") : "";
      const secText = typeof mpv.getString === "function" ? mpv.getString("secondary-sub-text") : "";
      const primaryVisible = safeGetBoolean("sub-visibility");
      const secondaryVisible = safeGetBoolean("secondary-sub-visibility");
      hasBuiltInSubs = primaryVisible !== false && !!(subText && subText.trim()) || secondaryVisible !== false && !!(secText && secText.trim());
    } catch {
    }
    return hasBuiltInSubs ? { factor: 1, adj: 80 } : { factor: 0, adj: 34 };
  }
  function getOverlayPositionStyle() {
    const settings = getAppearanceSettings();
    const barPct = letterboxBarPercentOfWindowHeight();
    if (barPct !== null) {
      const { factor, adj } = getAnchoredAdjPx(settings);
      const anchored = `calc(${(barPct * factor).toFixed(2)}% + ${adj}px)`;
      if (settings.overlayDock === "top") {
        return `top:${anchored}; bottom:auto;`;
      }
      return `bottom:${anchored}; top:auto;`;
    }
    const offset = getOverlayBottomPx();
    if (settings.overlayDock === "top") {
      return `top:${offset}px; bottom:auto;`;
    }
    return `bottom:${offset}px; top:auto;`;
  }
  function safeGetNumber(prop) {
    try {
      if (typeof mpv.getNumber === "function") {
        const val = mpv.getNumber(prop);
        return typeof val === "number" ? val : null;
      }
    } catch {
    }
    return null;
  }
  function safeGetBoolean(prop) {
    try {
      if (typeof mpv.getFlag === "function") {
        const val = mpv.getFlag(prop);
        if (typeof val === "boolean") return val;
      }
    } catch {
    }
    try {
      if (typeof mpv.getString === "function") {
        const raw = mpv.getString(prop);
        if (typeof raw === "string" && raw.trim()) {
          return coerceBoolean(raw, null);
        }
      }
    } catch {
    }
    return null;
  }
  function safeGetString(prop) {
    try {
      if (typeof mpv.getString === "function") {
        const raw = mpv.getString(prop);
        return typeof raw === "string" && raw.length ? raw : null;
      }
    } catch {
    }
    return null;
  }
  function safeSetNumber(prop, value) {
    try {
      if (typeof mpv.set === "function") {
        mpv.set(prop, value);
        return true;
      }
    } catch {
    }
    return false;
  }
  function safeSetString(prop, value) {
    try {
      if (typeof mpv.set === "function") {
        mpv.set(prop, value);
        return true;
      }
    } catch {
    }
    return false;
  }
  function safeSetBoolean(prop, value) {
    try {
      if (typeof mpv.set === "function") {
        mpv.set(prop, value ? "yes" : "no");
        return true;
      }
    } catch {
    }
    try {
      if (typeof mpv.set === "function") {
        mpv.set(prop, !!value);
        return true;
      }
    } catch {
    }
    return false;
  }
  function setSecondarySubPos(value) {
    if (safeSetNumber("secondary-sub-pos", value)) return true;
    if (safeSetNumber("sub2-pos", value)) return true;
    return false;
  }
  function captureSubPositions() {
    if (originalSubPositions.captured) return;
    originalSubPositions.primary = safeGetNumber("sub-pos");
    originalSubPositions.secondary = safeGetNumber("secondary-sub-pos");
    if (originalSubPositions.secondary == null) {
      originalSubPositions.secondary = safeGetNumber("sub2-pos");
    }
    originalSubPositions.captured = true;
  }
  function restoreSubPositions() {
    if (!originalSubPositions.captured) return;
    if (originalSubPositions.primary != null) {
      safeSetNumber("sub-pos", originalSubPositions.primary);
    }
    if (originalSubPositions.secondary != null) {
      setSecondarySubPos(originalSubPositions.secondary);
    }
  }
  function captureSubVisibility() {
    if (originalSubVisibility.captured) return;
    originalSubVisibility.primary = safeGetBoolean("sub-visibility");
    originalSubVisibility.secondary = safeGetBoolean("secondary-sub-visibility");
    originalSubVisibility.captured = true;
  }
  function restoreSubVisibility() {
    if (originalSubVisibility.captured) {
      safeSetBoolean("sub-visibility", originalSubVisibility.primary !== false);
      safeSetBoolean("secondary-sub-visibility", originalSubVisibility.secondary !== false);
      return;
    }
    safeSetBoolean("sub-visibility", true);
    safeSetBoolean("secondary-sub-visibility", true);
  }
  function capturePrimarySubStyle() {
    if (originalPrimarySubStyle.captured) return;
    originalPrimarySubStyle.color = safeGetString("sub-color");
    originalPrimarySubStyle.outlineColor = safeGetString("sub-outline-color") || safeGetString("sub-border-color");
    originalPrimarySubStyle.backColor = safeGetString("sub-back-color") || safeGetString("sub-shadow-color");
    originalPrimarySubStyle.outlineSize = safeGetNumber("sub-outline-size");
    if (originalPrimarySubStyle.outlineSize == null) {
      originalPrimarySubStyle.outlineSize = safeGetNumber("sub-border-size");
    }
    originalPrimarySubStyle.captured = true;
  }
  function restorePrimarySubStyle() {
    if (!originalPrimarySubStyle.captured) return;
    if (originalPrimarySubStyle.color != null) {
      safeSetString("sub-color", originalPrimarySubStyle.color);
    }
    if (originalPrimarySubStyle.outlineColor != null) {
      safeSetString("sub-outline-color", originalPrimarySubStyle.outlineColor);
      safeSetString("sub-border-color", originalPrimarySubStyle.outlineColor);
    }
    if (originalPrimarySubStyle.backColor != null) {
      safeSetString("sub-back-color", originalPrimarySubStyle.backColor);
      safeSetString("sub-shadow-color", originalPrimarySubStyle.backColor);
    }
    if (originalPrimarySubStyle.outlineSize != null) {
      safeSetNumber("sub-outline-size", originalPrimarySubStyle.outlineSize);
      safeSetNumber("sub-border-size", originalPrimarySubStyle.outlineSize);
    }
  }
  function setSecondarySubtitleTrack(id) {
    try {
      const desiredId = id == null || id === "no" ? null : Number(id);
      try {
        if ((core == null ? void 0 : core.subtitle) && Number.isFinite(desiredId)) {
          core.subtitle.secondID = desiredId;
        }
      } catch {
      }
      try {
        if (Number.isFinite(desiredId)) {
          mpv.command("set", ["secondary-sid", String(desiredId)]);
        } else {
          mpv.command("set", ["secondary-sid", "no"]);
        }
      } catch {
      }
      if (id == null || id === "no") {
        mpv.set("secondary-sid", "no");
      } else {
        mpv.set("secondary-sid", Number.isFinite(desiredId) ? desiredId : id);
      }
      return true;
    } catch {
    }
    return false;
  }
  function pickSecondarySourceTrack(excludedTrackId = null) {
    const tracks = listSubtitleTracks().filter((track) => track.id !== excludedTrackId);
    const candidate = pickBestSourceSubtitleTrack(tracks, void 0, { honorSelected: false });
    return candidate && typeof candidate.id === "number" ? candidate : null;
  }
  var nativeSecondaryTrackCache = { key: "", track: null };
  function findNativeSecondaryTrack() {
    const target = getSecondaryTargetLang();
    if (!target) return null;
    const primary = getSelectedSubTrack();
    const primaryId = primary && typeof primary.id === "number" ? primary.id : null;
    const tracks = listSubtitleTracks();
    const key = `${target}|${primaryId}|${tracks.map((t) => `${t.id}:${t.lang || t.language || ""}`).join(",")}`;
    if (nativeSecondaryTrackCache.key === key) return nativeSecondaryTrackCache.track;
    const matches = tracks.filter(
      (track2) => track2.id !== primaryId && langMatchesTarget(getTrackLanguageHint(track2), target)
    );
    const candidate = matches.length ? pickBestSourceSubtitleTrack(matches, target, { honorSelected: false }) : null;
    const track = candidate && typeof candidate.id === "number" ? candidate : null;
    nativeSecondaryTrackCache = { key, track };
    if (!track) void probeAmbiguousSubtitleTracks("native-secondary-missing");
    return track;
  }
  function nativeSecondaryLoadFailed(track) {
    if (!track || typeof track.id !== "number" || !nativeSecondaryLoadFailedKey) return false;
    return nativeSecondaryLoadFailedKey === `${track.id}:${String(getVideoPath() || "").trim()}`;
  }
  function syncSourceSubtitleTrack() {
    const shouldShowSource = polyscriptEnabled && (showSourceSubtitles || !!getSecondaryTargetLang());
    if (!shouldShowSource) {
      sourceSubtitleEntries = null;
      sourceSubtitleEntriesSourceKey = "";
      lastSourceSubtitleIndex = -1;
      lastSourceOverlayText = "";
      setSecondarySubtitleTrack("no");
      safeSetBoolean("secondary-sub-visibility", false);
      return;
    }
    if (hasExactSubtitleTimeline()) {
      void ensureSourceSubtitleEntries().then((ok) => {
        if (ok && lastRenderedText) {
          const timePos = typeof mpv.getNumber === "function" ? mpv.getNumber("time-pos") : null;
          const nativeText = findNativeSecondaryTrack() ? getSynchronizedSourceSubtitleText({
            activeEntry: subtitleEntries && typeof timePos === "number" ? findEntryAtTime(subtitleEntries, timePos * 1e3, lastActiveSubtitleIndex) : null,
            timeMs: typeof timePos === "number" ? timePos * 1e3 : null
          }) : "";
          scheduleRender(lastRenderedText, {
            sourceText: nativeText ? getDistinctSecondarySubtitleText(nativeText, lastRenderedText) : lastRenderedSourceText,
            cueToken: subLastDisplayedCueToken
          });
        }
        if (ok && (subtitleEntries == null ? void 0 : subtitleEntries.length)) {
          emitTranscriptEntries();
        }
      }).catch(() => {
      });
      setSecondarySubtitleTrack("no");
      safeSetBoolean("secondary-sub-visibility", false);
      return;
    }
    const nativeSecondaryTrack = findNativeSecondaryTrack();
    if (!usingFullFileTranslation && !usingNativeTargetSubs && !nativeSecondaryTrack) {
      sourceSubtitleEntries = null;
      sourceSubtitleEntriesSourceKey = "";
      lastSourceSubtitleIndex = -1;
      setSecondarySubtitleTrack("no");
      safeSetBoolean("secondary-sub-visibility", false);
      return;
    }
    const primaryTrack = getSelectedSubTrack();
    const primaryId = primaryTrack && typeof primaryTrack.id === "number" ? primaryTrack.id : null;
    let desiredSecondaryId = null;
    if (nativeSecondaryTrack) {
      desiredSecondaryId = nativeSecondaryTrack.id;
      lastSourceSubId = nativeSecondaryTrack.id;
    } else if (lastSourceSubId != null && lastSourceSubId !== primaryId) {
      desiredSecondaryId = lastSourceSubId;
    } else {
      const candidate = pickSecondarySourceTrack(primaryId);
      if (candidate) {
        desiredSecondaryId = candidate.id;
        lastSourceSubId = candidate.id;
      }
    }
    if (desiredSecondaryId == null) {
      setSecondarySubtitleTrack("no");
      safeSetBoolean("secondary-sub-visibility", false);
      return;
    }
    setSecondarySubtitleTrack(desiredSecondaryId);
    safeSetBoolean(
      "secondary-sub-visibility",
      !(overlayLoaded && getSecondaryTargetLang())
    );
  }
  function shouldHideNativeSubtitleRendering() {
    return polyscriptEnabled && overlayLoaded && hideNativeSubtitleRendering && !hasExactSubtitleTimeline() && (usingFullFileTranslation && !!(subtitleEntries == null ? void 0 : subtitleEntries.length) || usingNativeTargetSubs && !!(subtitleEntries == null ? void 0 : subtitleEntries.length) || false);
  }
  function shouldUseTransparentPrimarySuppression() {
    return polyscriptEnabled && overlayLoaded && hideNativeSubtitleRendering && (hasExactSubtitleTimeline() || usingNativeTargetSubs && !(subtitleEntries == null ? void 0 : subtitleEntries.length) || !usingNativeTargetSubs && !usingFullFileTranslation);
  }
  function selectedSubtitleIsAssStyled() {
    try {
      const track = getSelectedSubTrack();
      const codec = String((track == null ? void 0 : track.codec) || "").toLowerCase();
      return codec.includes("ass") || codec.includes("ssa");
    } catch (_) {
      return false;
    }
  }
  function wantsNativeSubtitleSuppression() {
    return hasExactSubtitleTimeline() && overlayLoaded && hideNativeSubtitleRendering || shouldHideNativeSubtitleRendering() || shouldUseTransparentPrimarySuppression();
  }
  var __lastSuppressionResyncAt = 0;
  var __suppressionSettled = false;
  function resetSuppressionResync() {
    __suppressionSettled = false;
    __lastSuppressionResyncAt = 0;
  }
  function maybeResyncNativeSubtitleVisibility() {
    if (__suppressionSettled) return;
    const now = Date.now();
    if (now - __lastSuppressionResyncAt < 1500) return;
    __lastSuppressionResyncAt = now;
    try {
      syncNativeSubtitleVisibility();
      if (lastNativeSubtitleSuppressionMode !== "none") __suppressionSettled = true;
    } catch (_) {
    }
  }
  function syncNativeSubtitleVisibility() {
    if (selectedSubtitleIsAssStyled() && hasExactSubtitleTimeline() && wantsNativeSubtitleSuppression()) {
      if (lastNativeSubtitleSuppressionMode !== "visibility-ass") {
        console.log("POLYSCRIPT: Native subtitle suppression mode=visibility-ass");
        lastNativeSubtitleSuppressionMode = "visibility-ass";
      }
      restorePrimarySubStyle();
      captureSubVisibility();
      safeSetBoolean("sub-visibility", false);
      safeSetBoolean("secondary-sub-visibility", false);
      syncSourceSubtitleTrack();
      return;
    }
    if (hasExactSubtitleTimeline() && overlayLoaded && hideNativeSubtitleRendering) {
      if (lastNativeSubtitleSuppressionMode !== "transparent-primary-exact") {
        console.log("POLYSCRIPT: Native subtitle suppression mode=transparent-primary-exact");
        lastNativeSubtitleSuppressionMode = "transparent-primary-exact";
      }
      restoreSubVisibility();
      capturePrimarySubStyle();
      safeSetString("sub-color", "1/1/1/0");
      safeSetString("sub-outline-color", "0/0/0/0");
      safeSetString("sub-border-color", "0/0/0/0");
      safeSetString("sub-back-color", "0/0/0/0");
      safeSetString("sub-shadow-color", "0/0/0/0");
      safeSetNumber("sub-outline-size", 0);
      safeSetNumber("sub-border-size", 0);
      safeSetBoolean("secondary-sub-visibility", false);
      syncSourceSubtitleTrack();
      return;
    }
    if (shouldHideNativeSubtitleRendering()) {
      if (lastNativeSubtitleSuppressionMode !== "visibility") {
        console.log("POLYSCRIPT: Native subtitle suppression mode=visibility");
        lastNativeSubtitleSuppressionMode = "visibility";
      }
      restorePrimarySubStyle();
      captureSubVisibility();
      safeSetBoolean("sub-visibility", false);
      syncSourceSubtitleTrack();
      return;
    }
    if (shouldUseTransparentPrimarySuppression()) {
      if (lastNativeSubtitleSuppressionMode !== "transparent-primary") {
        console.log("POLYSCRIPT: Native subtitle suppression mode=transparent-primary");
        lastNativeSubtitleSuppressionMode = "transparent-primary";
      }
      restoreSubVisibility();
      capturePrimarySubStyle();
      safeSetString("sub-color", "1/1/1/0");
      safeSetString("sub-outline-color", "0/0/0/0");
      safeSetString("sub-border-color", "0/0/0/0");
      safeSetString("sub-back-color", "0/0/0/0");
      safeSetString("sub-shadow-color", "0/0/0/0");
      safeSetNumber("sub-outline-size", 0);
      safeSetNumber("sub-border-size", 0);
      syncSourceSubtitleTrack();
      return;
    }
    if (lastNativeSubtitleSuppressionMode !== "none") {
      console.log("POLYSCRIPT: Native subtitle suppression mode=none");
      lastNativeSubtitleSuppressionMode = "none";
    }
    restoreSubVisibility();
    restorePrimarySubStyle();
    syncSourceSubtitleTrack();
  }
  function applySubtitleLayout() {
    const autoArrange = autoArrangeSubsSetting;
    const primaryPref = primarySubPositionSetting;
    const secondaryPref = secondarySubPositionSetting;
    if (autoArrange) {
      captureSubPositions();
      const dock = getAppearanceSettings().overlayDock;
      if (dock === "bottom") {
        safeSetNumber("sub-pos", 15);
        setSecondarySubPos(30);
      } else {
        safeSetNumber("sub-pos", 90);
        setSecondarySubPos(75);
      }
      return;
    }
    const primaryPos = primaryPref === "top" ? 15 : 90;
    const secondaryPos = secondaryPref === "top" ? 30 : 75;
    safeSetNumber("sub-pos", primaryPos);
    setSecondarySubPos(secondaryPos);
  }
  function getTtsSettings() {
    return { ...ttsSettingsCache };
  }
  function getTtsVoiceMap() {
    return { ...ttsVoiceMapCache };
  }
  function saveTtsVoiceMap(map) {
    var _a5;
    if (!(preferences == null ? void 0 : preferences.set)) return;
    ttsVoiceMapCache = parseTtsVoiceMap(map);
    preferences.set("ttsVoiceMap", JSON.stringify(map));
    (_a5 = preferences.sync) == null ? void 0 : _a5.call(preferences);
  }
  function getVoicePreferenceKey() {
    if (llmCustomTarget) {
      return String(llmCustomTarget).trim();
    }
    return targetLang || "";
  }
  function getVoicePreferenceLabel(key) {
    if (!key) return "current";
    if (GOOGLE_TRANSLATE_LANGS[key]) return `${GOOGLE_TRANSLATE_LANGS[key]} (${key})`;
    return key;
  }
  function isProbablyLangCode(value) {
    return /^[a-z]{2,3}([_-][a-z0-9]{2,4})?$/i.test(String(value || "").trim());
  }
  function normalizeLangCode(value) {
    return String(value || "").trim().replace("_", "-").toLowerCase();
  }
  function sleep(ms) {
    return new Promise((resolve) => {
      pumpSleepers.push({ dueAt: Date.now() + Math.max(0, Number(ms) || 0), resolve });
    });
  }
  function shellQuote(text) {
    if (text == null) return "''";
    return `'${String(text).replace(/'/g, `'"'"'`)}'`;
  }
  function getNativePort(baseUrl) {
    const match = String(baseUrl || "").match(/:(\d+)/);
    if (match) {
      const port = Number(match[1]);
      if (!Number.isNaN(port)) return port;
    }
    return 8123;
  }
  function getAutoVoiceLangCode() {
    const context = getTtsLanguageContext();
    return context.langCode || "";
  }
  function maybeShowTtsSubstitutionNotice(context) {
    const substitution = context == null ? void 0 : context.substitution;
    if (!(substitution == null ? void 0 : substitution.voiceLabel) || !(context == null ? void 0 : context.requestedLabel)) return;
    const key = `${context.requestedKey || context.requestedLabel}:${substitution.code}`;
    const now = Date.now();
    if (lastTtsSubstitutionNoticeKey === key && now - lastTtsSubstitutionNoticeAt < 1e4) return;
    lastTtsSubstitutionNoticeKey = key;
    lastTtsSubstitutionNoticeAt = now;
    core.osd(`POLYSCRIPT: Using ${substitution.voiceLabel} voice for ${context.requestedLabel}.`, 2200);
  }
  function maybeShowTtsUnsupportedNotice(context) {
    const label = String((context == null ? void 0 : context.requestedLabel) || (context == null ? void 0 : context.requestedKey) || "this language").trim();
    const key = String((context == null ? void 0 : context.requestedKey) || label).toLowerCase();
    const now = Date.now();
    if (lastTtsUnsupportedNoticeKey === key && now - lastTtsUnsupportedNoticeAt < 8e3) return;
    lastTtsUnsupportedNoticeKey = key;
    lastTtsUnsupportedNoticeAt = now;
    core.osd(`POLYSCRIPT: Language not supported for TTS (${label}).`, 2500);
  }
  function getMappedVoiceForCurrentTarget() {
    const map = getTtsVoiceMap();
    const key = getVoicePreferenceKey();
    if (!key) return "";
    return String(map[key] || "").trim();
  }
  function setMappedVoiceForCurrentTarget(nextVoice) {
    var _a5;
    const key = getVoicePreferenceKey();
    const voice = String(nextVoice || "").trim();
    if (!key) {
      (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsVoice", voice);
      return;
    }
    const map = getTtsVoiceMap();
    if (voice) {
      map[key] = voice;
    } else {
      delete map[key];
    }
    saveTtsVoiceMap(map);
  }
  function hasPersonalVoiceForLanguage(langCode) {
    if (!langCode || !nativeVoices.length) return false;
    const norm = normalizeLangCode(langCode);
    const base = norm.split("-")[0];
    return nativeVoices.some((voice) => {
      if (!(voice == null ? void 0 : voice.isPersonal)) return false;
      const voiceLang = normalizeLangCode(voice.language || "");
      if (!voiceLang) return false;
      return voiceLang === norm || voiceLang.split("-")[0] === base;
    });
  }
  function encodeVoiceChoice(value, prefix) {
    return `${prefix}${encodeURIComponent(String(value || "").trim())}`;
  }
  function decodeVoiceChoice(rawValue, prefix) {
    const text = String(rawValue || "");
    if (!text.startsWith(prefix)) return "";
    return decodeURIComponent(text.slice(prefix.length));
  }
  function buildVoiceSelectorState() {
    const settings = getTtsSettings();
    const mappedVoice = getMappedVoiceForCurrentTarget();
    const langCode = getAutoVoiceLangCode();
    const personalAvailable = hasPersonalVoiceForLanguage(langCode);
    const cloudAvailable = !!polyscriptToken;
    const systemVoiceOptions = filterVoicesByLang(cachedVoices, langCode).map((voice, index) => {
      const name = String((voice == null ? void 0 : voice.name) || "").trim();
      if (!name) return null;
      const locale = String((voice == null ? void 0 : voice.locale) || "").trim().toUpperCase();
      const badge = index === 0 ? "Recommended" : "System";
      return {
        value: encodeVoiceChoice(name, VOICE_CHOICE_SYSTEM_PREFIX),
        label: locale ? `${name} (${badge}, ${locale})` : `${name} (${badge})`,
        group: "System voices"
      };
    }).filter(Boolean);
    const cloudVoiceOptions = Array.isArray(cloudVoices) ? cloudVoices.map((voice) => String((voice == null ? void 0 : voice.name) || "").trim()).filter((name) => name).map((name) => ({
      value: encodeVoiceChoice(name, VOICE_CHOICE_CLOUD_PREFIX),
      label: name,
      group: "Polyscript voices"
    })) : [];
    const options = [{ value: VOICE_CHOICE_AUTO, label: "Auto voice (best available)" }];
    options.push(...cloudVoiceOptions);
    options.push(...systemVoiceOptions);
    if (personalAvailable) {
      options.push({ value: VOICE_SELECTOR_PERSONAL, label: "Mac Personal Voice", group: "System voices" });
    }
    let value = VOICE_CHOICE_AUTO;
    if (settings.engine === "cloud" && cloudAvailable) {
      const selectedCloudVoice = String(mappedVoice || settings.voice || "").trim();
      value = selectedCloudVoice ? encodeVoiceChoice(selectedCloudVoice, VOICE_CHOICE_CLOUD_PREFIX) : VOICE_CHOICE_AUTO;
    } else if (mappedVoice === PERSONAL_VOICE_TOKEN || settings.engine === "native" && personalAvailable) {
      value = VOICE_SELECTOR_PERSONAL;
    } else {
      const resolvedSystemVoice = String(mappedVoice || settings.voice || "").trim();
      if (resolvedSystemVoice) {
        value = encodeVoiceChoice(resolvedSystemVoice, VOICE_CHOICE_SYSTEM_PREFIX);
      }
    }
    const hasValue = options.some((option) => option.value === value);
    if (!hasValue && value.startsWith(VOICE_CHOICE_SYSTEM_PREFIX)) {
      const saved = decodeVoiceChoice(value, VOICE_CHOICE_SYSTEM_PREFIX);
      options.push({
        value,
        label: `${saved || "Saved voice"} (saved system voice)`,
        group: "System voices"
      });
    } else if (!hasValue && value.startsWith(VOICE_CHOICE_CLOUD_PREFIX)) {
      const saved = decodeVoiceChoice(value, VOICE_CHOICE_CLOUD_PREFIX);
      options.push({
        value,
        label: `${saved || "Saved voice"} (saved cloud voice)`,
        group: "Polyscript voices"
      });
    }
    return {
      value,
      options,
      personalAvailable,
      cloudAvailable,
      targetLabel: getVoicePreferenceLabel(getVoicePreferenceKey())
    };
  }
  function applyVoiceSelectorChoice(rawValue) {
    var _a5, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D;
    const value = String(rawValue || "").trim();
    if (!value) return;
    if (value === VOICE_CHOICE_AUTO) {
      (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsEnabled", true);
      (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "ttsEngine", "say");
      (_c = preferences == null ? void 0 : preferences.set) == null ? void 0 : _c.call(preferences, "ttsAutoVoice", true);
      (_d = preferences == null ? void 0 : preferences.set) == null ? void 0 : _d.call(preferences, "ttsPreferPersonal", false);
      (_e = preferences == null ? void 0 : preferences.set) == null ? void 0 : _e.call(preferences, "ttsVoice", "");
      setMappedVoiceForCurrentTarget("");
      (_f = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _f.call(preferences);
      buildMenu();
      return;
    }
    if (value === VOICE_SELECTOR_PERSONAL) {
      const langCode = getAutoVoiceLangCode();
      if (!hasPersonalVoiceForLanguage(langCode)) {
        core.osd("POLYSCRIPT: Personal Voice unavailable for this language", 1800);
        return;
      }
      (_g = preferences == null ? void 0 : preferences.set) == null ? void 0 : _g.call(preferences, "ttsEnabled", true);
      (_h = preferences == null ? void 0 : preferences.set) == null ? void 0 : _h.call(preferences, "ttsEngine", "native");
      (_i = preferences == null ? void 0 : preferences.set) == null ? void 0 : _i.call(preferences, "ttsAutoVoice", true);
      (_j = preferences == null ? void 0 : preferences.set) == null ? void 0 : _j.call(preferences, "ttsPreferPersonal", true);
      (_k = preferences == null ? void 0 : preferences.set) == null ? void 0 : _k.call(preferences, "ttsVoice", "");
      setMappedVoiceForCurrentTarget(PERSONAL_VOICE_TOKEN);
      (_l = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _l.call(preferences);
      buildMenu();
      return;
    }
    const selectedCloudVoice = decodeVoiceChoice(value, VOICE_CHOICE_CLOUD_PREFIX);
    if (selectedCloudVoice) {
      (_m = preferences == null ? void 0 : preferences.set) == null ? void 0 : _m.call(preferences, "ttsEnabled", true);
      (_n = preferences == null ? void 0 : preferences.set) == null ? void 0 : _n.call(preferences, "ttsEngine", "cloud");
      (_o = preferences == null ? void 0 : preferences.set) == null ? void 0 : _o.call(preferences, "ttsAutoVoice", false);
      (_p = preferences == null ? void 0 : preferences.set) == null ? void 0 : _p.call(preferences, "ttsPreferPersonal", false);
      (_q = preferences == null ? void 0 : preferences.set) == null ? void 0 : _q.call(preferences, "ttsVoice", selectedCloudVoice);
      setMappedVoiceForCurrentTarget(selectedCloudVoice);
      (_r = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _r.call(preferences);
      buildMenu();
      return;
    }
    const selectedSystemVoice = decodeVoiceChoice(value, VOICE_CHOICE_SYSTEM_PREFIX);
    if (selectedSystemVoice) {
      (_s = preferences == null ? void 0 : preferences.set) == null ? void 0 : _s.call(preferences, "ttsEnabled", true);
      (_t = preferences == null ? void 0 : preferences.set) == null ? void 0 : _t.call(preferences, "ttsEngine", "say");
      (_u = preferences == null ? void 0 : preferences.set) == null ? void 0 : _u.call(preferences, "ttsAutoVoice", false);
      (_v = preferences == null ? void 0 : preferences.set) == null ? void 0 : _v.call(preferences, "ttsPreferPersonal", false);
      (_w = preferences == null ? void 0 : preferences.set) == null ? void 0 : _w.call(preferences, "ttsVoice", selectedSystemVoice);
      setMappedVoiceForCurrentTarget(selectedSystemVoice);
      (_x = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _x.call(preferences);
      buildMenu();
      return;
    }
    (_y = preferences == null ? void 0 : preferences.set) == null ? void 0 : _y.call(preferences, "ttsEnabled", true);
    (_z = preferences == null ? void 0 : preferences.set) == null ? void 0 : _z.call(preferences, "ttsEngine", "say");
    (_A = preferences == null ? void 0 : preferences.set) == null ? void 0 : _A.call(preferences, "ttsAutoVoice", true);
    (_B = preferences == null ? void 0 : preferences.set) == null ? void 0 : _B.call(preferences, "ttsVoice", "");
    (_C = preferences == null ? void 0 : preferences.set) == null ? void 0 : _C.call(preferences, "ttsPreferPersonal", false);
    setMappedVoiceForCurrentTarget("");
    (_D = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _D.call(preferences);
    buildMenu();
  }
  function parseSayVoices(stdout) {
    const lines = String(stdout || "").split("\n");
    const voices = [];
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const match = trimmed.match(/^(.+?)\s+([A-Za-z]{2,3}[_-][A-Za-z]{2,4})\s+#\s*(.*)$/);
      let name = "";
      let locale = "";
      let desc = "";
      if (match) {
        name = match[1].trim();
        locale = match[2].trim();
        desc = match[3].trim();
      } else {
        const parts = trimmed.split(/\s+/);
        name = parts.shift() || "";
        locale = parts.shift() || "";
        desc = parts.join(" ");
      }
      if (!name) continue;
      const normLocale = normalizeLangCode(locale);
      const lang = normLocale ? normLocale.split("-")[0] : "";
      voices.push({ name, locale, normLocale, lang, desc });
    }
    return voices;
  }
  async function refreshVoiceList(force = false) {
    if (!(utils == null ? void 0 : utils.exec)) return cachedVoices;
    const now = Date.now();
    if (!force && cachedVoices.length && now - cachedVoicesAt < VOICE_CACHE_TTL_MS) {
      return cachedVoices;
    }
    if (cachedVoicesPending) return cachedVoicesPending;
    cachedVoicesPending = (async () => {
      try {
        const result = await utils.exec("/usr/bin/say", ["-v", "?"]);
        cachedVoices = parseSayVoices((result == null ? void 0 : result.stdout) || "");
        cachedVoicesAt = Date.now();
      } catch (e) {
        core.osd(`POLYSCRIPT: Unable to list voices (${e.message || e})`, 2e3);
      } finally {
        cachedVoicesPending = null;
        buildMenu();
      }
      return cachedVoices;
    })();
    return cachedVoicesPending;
  }
  function pickVoiceForLang(langCode) {
    if (!langCode || !cachedVoices.length) return "";
    const norm = normalizeLangCode(langCode);
    const exact = cachedVoices.find((v) => v.normLocale === norm);
    if (exact) return exact.name;
    const base = norm.split("-")[0];
    const byLang = cachedVoices.find((v) => v.lang === base);
    if (byLang) return byLang.name;
    const langLabel = String(GOOGLE_TRANSLATE_LANGS[norm] || GOOGLE_TRANSLATE_LANGS[base] || "").trim().toLowerCase();
    if (langLabel) {
      const tokens = langLabel.split(/[^a-z]+/g).map((token) => token.trim()).filter((token) => token.length >= 3);
      if (tokens.length) {
        const byDesc = cachedVoices.find((voice) => {
          const haystack = `${voice.name || ""} ${voice.desc || ""}`.toLowerCase();
          return tokens.some((token) => haystack.includes(token));
        });
        if (byDesc) return byDesc.name;
      }
    }
    return "";
  }
  function filterVoicesByLang(voices, langCode) {
    if (!langCode || !voices.length) return voices || [];
    const norm = normalizeLangCode(langCode);
    const base = norm.split("-")[0];
    return voices.filter((voice) => {
      const locale = normalizeLangCode(voice.locale || voice.language || "");
      if (!locale) return false;
      return locale === norm || locale.split("-")[0] === base;
    });
  }
  function normalizeVoiceToken(value) {
    return String(value || "").toLowerCase().replace(/[\u2018\u2019\u201A\u201B\u2032\u2035\u00B4]/g, "'").replace(/[^a-z0-9]+/g, "");
  }
  function resolveVoiceByName(input, voices) {
    const raw = String(input || "").trim();
    if (!raw) return { voice: null, reason: "empty" };
    const lower = raw.toLowerCase();
    const norm = normalizeVoiceToken(raw);
    const exact = voices.find((v) => {
      const nameNorm = normalizeVoiceToken(v.name);
      const idNorm = normalizeVoiceToken(v.identifier || "");
      return nameNorm === norm || idNorm === norm || v.name.toLowerCase() === lower || v.identifier && v.identifier.toLowerCase() === lower;
    });
    if (exact) return { voice: exact, reason: "exact" };
    const matches = voices.filter((v) => {
      const name = v.name.toLowerCase();
      const id = (v.identifier || "").toLowerCase();
      const nameNorm = normalizeVoiceToken(v.name);
      const idNorm = normalizeVoiceToken(v.identifier || "");
      return name.includes(lower) || id.includes(lower) || norm && (nameNorm.includes(norm) || idNorm.includes(norm));
    });
    if (matches.length === 1) return { voice: matches[0], reason: "partial" };
    if (matches.length > 1) return { voice: null, reason: "multiple", matches };
    return { voice: null, reason: "not_found" };
  }
  function resolveTtsVoiceForCurrentLang() {
    const settings = getTtsSettings();
    const map = getTtsVoiceMap();
    const key = getVoicePreferenceKey();
    const mapped = key ? String(map[key] || "").trim() : "";
    const resolveSayVoice = (candidate) => {
      const raw = String(candidate || "").trim();
      if (!raw || !cachedVoices.length) return "";
      const resolved = resolveVoiceByName(raw, cachedVoices);
      return resolved.voice ? resolved.voice.name : "";
    };
    if (mapped === PERSONAL_VOICE_TOKEN) return "";
    const mappedVoice = resolveSayVoice(mapped);
    if (mappedVoice) return mappedVoice;
    if (settings.autoVoice) {
      const langCode = getAutoVoiceLangCode();
      const autoVoice = pickVoiceForLang(langCode);
      if (autoVoice) return autoVoice;
    }
    const fallbackVoice = resolveSayVoice(settings.voice || "");
    if (fallbackVoice) return fallbackVoice;
    return "";
  }
  async function refreshNativeVoices(force = false) {
    const settings = getTtsSettings();
    const now = Date.now();
    if (!force && nativeVoices.length && now - nativeVoicesAt < VOICE_CACHE_TTL_MS) {
      return nativeVoices;
    }
    if (nativeVoicesPending) return nativeVoicesPending;
    nativeVoicesPending = (async () => {
      const ready = await ensureNativeHelperReady();
      if (!ready) {
        nativeVoicesPending = null;
        return nativeVoices;
      }
      try {
        const endpoint = settings.nativeEngine === "nss" ? "voices-ns" : "voices";
        const resp = await safeHttpGet(`${settings.nativeBaseUrl}/${endpoint}`, { timeout: 1.5 });
        if (resp.statusCode && resp.statusCode >= 400) {
          core.osd(`POLYSCRIPT: Native voices failed (HTTP ${resp.statusCode})`, 2e3);
        } else if (Array.isArray(resp.data)) {
          nativeVoices = resp.data.map((v) => ({
            name: v.name || v.identifier || "",
            identifier: v.identifier || "",
            language: v.language || "",
            isPersonal: !!v.isPersonal
          })).filter((v) => v.name);
          nativeVoicesAt = Date.now();
        }
      } catch (e) {
        core.osd(`POLYSCRIPT: Native voices error (${e.message || e})`, 2e3);
      } finally {
        nativeVoicesPending = null;
        buildMenu();
      }
      return nativeVoices;
    })();
    return nativeVoicesPending;
  }
  function pickNativeVoiceForLang(langCode, preferPersonal) {
    if (!langCode || !nativeVoices.length) return "";
    const norm = normalizeLangCode(langCode);
    const base = norm.split("-")[0];
    const candidates = nativeVoices.filter((v) => {
      const lang = normalizeLangCode(v.language);
      return lang === norm || lang.split("-")[0] === base;
    });
    if (!candidates.length) return "";
    if (preferPersonal) {
      const personal = candidates.find((v) => v.isPersonal);
      if (personal) return personal.identifier || personal.name;
    }
    return candidates[0].identifier || candidates[0].name;
  }
  async function checkNativeHelper() {
    const settings = getTtsSettings();
    try {
      const resp = await safeHttpGet(`${settings.nativeBaseUrl}/health`, { timeout: 1 });
      if (resp.statusCode && resp.statusCode >= 400) return false;
      return true;
    } catch {
      return false;
    }
  }
  async function fetchPersonalVoiceStatus() {
    var _a5;
    const settings = getTtsSettings();
    const ready = await ensureNativeHelperReady();
    if (!ready) return null;
    try {
      const resp = await safeHttpGet(`${settings.nativeBaseUrl}/personal-voice-status`, { timeout: 1.5 });
      if (resp.statusCode && resp.statusCode >= 400) return null;
      return ((_a5 = resp.data) == null ? void 0 : _a5.status) || null;
    } catch {
      return null;
    }
  }
  async function requestPersonalVoiceAccess() {
    var _a5;
    const settings = getTtsSettings();
    const ready = await ensureNativeHelperReady();
    if (!ready) {
      core.osd("POLYSCRIPT: Native helper not ready", 1500);
      return;
    }
    try {
      const resp = await safeHttpPost(`${settings.nativeBaseUrl}/personal-voice-request`, {
        headers: { "Content-Type": "application/json" },
        data: {},
        timeout: 3
      });
      const status = ((_a5 = resp.data) == null ? void 0 : _a5.status) || "unknown";
      core.osd(`POLYSCRIPT: Personal Voice ${status}`, 2e3);
      if (status === "authorized") {
        refreshNativeVoices(true);
      }
    } catch (e) {
      core.osd("POLYSCRIPT: Personal Voice request failed", 2e3);
    }
  }
  var HOME_DIR_LOOKUP = "/usr/bin/dscl . -read /Users/$(/usr/bin/id -un) NFSHomeDirectory 2>/dev/null | /usr/bin/awk '{print $2}'";
  function bundledNativeHelperSpawnScript(port) {
    return [
      `HOME_DIR=$(${HOME_DIR_LOOKUP})`,
      `BASE="$HOME_DIR/Library/Application Support/com.colliderli.iina/plugins"`,
      `for c in "$BASE/app.polyscript.iina-plugin.iinaplugin/dist/native/PolyscriptTTSHelper" "$BASE/polyplugin.iinaplugin-dev/dist/native/PolyscriptTTSHelper"; do`,
      `  if [ -x "$c" ]; then "$c" --port ${port} >>/tmp/polyscript_tts.log 2>&1 & exit 0; fi`,
      `done`,
      `exit 1`
    ].join("\n");
  }
  async function startNativeHelper() {
    const settings = getTtsSettings();
    if (!(utils == null ? void 0 : utils.exec)) return false;
    const port = getNativePort(settings.nativeBaseUrl);
    const configured = String(settings.nativeHelperPath || "").trim();
    const cmd = configured ? `${shellQuote(configured)} --port ${port} >/tmp/polyscript_tts.log 2>&1 &` : `${bundledNativeHelperSpawnScript(port)}`;
    try {
      const result = await utils.exec("/bin/sh", ["-c", cmd]);
      if (result && typeof result.status === "number" && result.status !== 0) {
        console.log(`POLYSCRIPT-WARN: Native helper spawn exited ${result.status}: ${String(result.stderr || "").trim()}`);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }
  async function ensureNativeHelperReady() {
    const settings = getTtsSettings();
    if (await checkNativeHelper()) return true;
    if (!settings.nativeAutoStart) return false;
    const started = await startNativeHelper();
    if (!started) return false;
    for (let i = 0; i < 6; i += 1) {
      await sleep(250);
      if (await checkNativeHelper()) return true;
    }
    return false;
  }
  function decodeBase64ToBytes(base64) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const lookup = new Uint8Array(256);
    for (let i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;
    const clean = String(base64).replace(/[=\s]/g, "");
    const len = clean.length;
    const bytes = new Uint8Array(Math.floor(len * 3 / 4));
    let p = 0;
    for (let i = 0; i < len; i += 4) {
      const c1 = lookup[clean.charCodeAt(i)];
      const c2 = lookup[clean.charCodeAt(i + 1)];
      const c3 = lookup[clean.charCodeAt(i + 2)];
      const c4 = lookup[clean.charCodeAt(i + 3)];
      bytes[p++] = c1 << 2 | c2 >> 4;
      if (i + 2 < len) bytes[p++] = (c2 & 15) << 4 | c3 >> 2;
      if (i + 3 < len) bytes[p++] = (c3 & 3) << 6 | c4;
    }
    return bytes;
  }
  function encodeBytesToBase64(bytes) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const len = bytes.length;
    let output = "";
    const parts = [];
    const chunk = 8192;
    for (let i = 0; i < len; i += 3) {
      const b1 = bytes[i];
      const b2 = bytes[i + 1];
      const b3 = bytes[i + 2];
      const t = b1 << 16 | b2 << 8 | b3;
      let s = chars[t >> 18 & 63] + chars[t >> 12 & 63];
      s += i + 1 < len ? chars[t >> 6 & 63] : "=";
      s += i + 2 < len ? chars[t & 63] : "=";
      parts.push(s);
      if (parts.length >= chunk) {
        output += parts.join("");
        parts.length = 0;
      }
    }
    if (parts.length) output += parts.join("");
    return output;
  }
  function buildWavBytesFromPcm16(chunks, sampleRate = 24e3, channels = 1) {
    const bytesPerSample = 2;
    const dataSize = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
    const out = new Uint8Array(44 + dataSize);
    const view = new DataView(out.buffer);
    let offset = 0;
    const writeAscii = (value) => {
      for (let i = 0; i < value.length; i += 1) {
        view.setUint8(offset++, value.charCodeAt(i));
      }
    };
    writeAscii("RIFF");
    view.setUint32(offset, 36 + dataSize, true);
    offset += 4;
    writeAscii("WAVE");
    writeAscii("fmt ");
    view.setUint32(offset, 16, true);
    offset += 4;
    view.setUint16(offset, 1, true);
    offset += 2;
    view.setUint16(offset, channels, true);
    offset += 2;
    view.setUint32(offset, sampleRate, true);
    offset += 4;
    view.setUint32(offset, sampleRate * channels * bytesPerSample, true);
    offset += 4;
    view.setUint16(offset, channels * bytesPerSample, true);
    offset += 2;
    view.setUint16(offset, bytesPerSample * 8, true);
    offset += 2;
    writeAscii("data");
    view.setUint32(offset, dataSize, true);
    offset += 4;
    chunks.forEach((chunk) => {
      out.set(chunk, offset);
      offset += chunk.length;
    });
    return out;
  }
  function parseJsonPayload(raw) {
    if (!raw) return null;
    if (typeof raw === "object") return raw;
    try {
      return JSON.parse(String(raw));
    } catch {
      return null;
    }
  }
  function getNestedValue(obj, path) {
    if (!obj || typeof obj !== "object") return void 0;
    let current = obj;
    for (const key of path) {
      if (!current || typeof current !== "object" || !(key in current)) return void 0;
      current = current[key];
    }
    return current;
  }
  function extractAccessToken(payload) {
    if (!payload || typeof payload !== "object") return "";
    const candidatePaths = [
      ["access_token"],
      ["accessToken"],
      ["token"],
      ["id_token"],
      ["idToken"],
      ["jwt"],
      ["bearer_token"],
      ["bearerToken"],
      ["auth", "access_token"],
      ["auth", "accessToken"],
      ["auth", "token"],
      ["session", "access_token"],
      ["session", "accessToken"],
      ["session", "token"],
      ["tokens", "access_token"],
      ["tokens", "accessToken"],
      ["tokens", "token"],
      ["data", "access_token"],
      ["data", "accessToken"],
      ["data", "token"],
      ["result", "access_token"],
      ["result", "accessToken"],
      ["result", "token"]
    ];
    for (const path of candidatePaths) {
      const value = getNestedValue(payload, path);
      const token = typeof value === "string" ? value.trim() : "";
      if (token) return token;
    }
    const authHeader = String(payload.authorization || payload.Authorization || "").trim();
    if (authHeader.toLowerCase().startsWith("bearer ")) {
      return authHeader.slice(7).trim();
    }
    return "";
  }
  function extractDeviceAuthorized(payload) {
    if (!payload || typeof payload !== "object") return false;
    const direct = [
      payload.authorized,
      payload.approved,
      getNestedValue(payload, ["data", "authorized"]),
      getNestedValue(payload, ["data", "approved"]),
      getNestedValue(payload, ["result", "authorized"]),
      getNestedValue(payload, ["result", "approved"])
    ];
    if (direct.some((value) => value === true)) return true;
    const status = String(
      payload.status || payload.state || getNestedValue(payload, ["data", "status"]) || getNestedValue(payload, ["data", "state"]) || getNestedValue(payload, ["result", "status"]) || getNestedValue(payload, ["result", "state"]) || ""
    ).toLowerCase();
    return status === "authorized" || status === "approved" || status === "complete" || status === "completed" || status === "success";
  }
  function extractDeviceId(payload) {
    if (!payload || typeof payload !== "object") return "";
    const value = payload.device_id || payload.deviceId || getNestedValue(payload, ["device", "id"]) || getNestedValue(payload, ["data", "device_id"]) || getNestedValue(payload, ["data", "deviceId"]) || getNestedValue(payload, ["result", "device_id"]) || getNestedValue(payload, ["result", "deviceId"]) || "";
    return String(value || "").trim();
  }
  function extractUserCode(payload) {
    if (!payload || typeof payload !== "object") return "";
    const value = payload.user_code || payload.userCode || payload.code || getNestedValue(payload, ["data", "user_code"]) || getNestedValue(payload, ["data", "userCode"]) || getNestedValue(payload, ["data", "code"]) || getNestedValue(payload, ["result", "user_code"]) || getNestedValue(payload, ["result", "userCode"]) || getNestedValue(payload, ["result", "code"]) || "";
    return String(value || "").trim();
  }
  function extractVerificationUrl(payload) {
    if (!payload || typeof payload !== "object") return "";
    const value = payload.verification_url || payload.verificationUrl || payload.verify_url || payload.verifyUrl || getNestedValue(payload, ["data", "verification_url"]) || getNestedValue(payload, ["data", "verificationUrl"]) || getNestedValue(payload, ["result", "verification_url"]) || getNestedValue(payload, ["result", "verificationUrl"]) || "";
    return String(value || "").trim();
  }
  function buildApiDeviceVerificationUrl(deviceId, userCode) {
    const base = String(polyscriptBaseUrl || DEFAULT_POLYSCRIPT_BASE_URL).replace(/\/+$/, "");
    if (!deviceId || !userCode) return "";
    return `${base}/api/auth/device/verify?device_id=${encodeURIComponent(deviceId)}&code=${encodeURIComponent(userCode)}`;
  }
  function normalizeDeviceVerificationUrl(rawUrl, deviceId, userCode) {
    const direct = String(rawUrl || "").trim();
    if (!direct) return buildApiDeviceVerificationUrl(deviceId, userCode);
    const normalized = direct.replace(
      /^(https?:\/\/[^\/]+)\/auth\/device\/verify\?/i,
      "$1/api/auth/device/verify?"
    );
    return normalized || buildApiDeviceVerificationUrl(deviceId, userCode);
  }
  function buildTrialOnboardingUrl(email) {
    const base = String(polyscriptBaseUrl || DEFAULT_POLYSCRIPT_BASE_URL).replace(/\/+$/, "");
    const params = ["source=iina_plugin", "intent=free_trial", "utm_medium=plugin", "utm_campaign=iina_beta"];
    const normalizedEmail = String(email || "").trim();
    if (normalizedEmail) {
      params.push(`email=${encodeURIComponent(normalizedEmail)}`);
    }
    return `${base}/login?${params.join("&")}`;
  }
  async function openTrialOnboarding() {
    const email = getSavedLoginEmail();
    const targetUrl = buildTrialOnboardingUrl(email);
    const opened = await openUrlExternal(targetUrl);
    if (opened) {
      core.osd("POLYSCRIPT: Opened free trial in browser", 2200);
    } else {
      core.osd("POLYSCRIPT: Could not open browser for trial", 2500);
    }
    void postTelemetryEvent("onboarding.trial_cta_clicked", {
      feature: "onboarding",
      outcome: opened ? "opened" : "failed",
      properties: {
        has_email: !!email,
        target_url: targetUrl
      }
    });
  }
  async function exchangeDeviceAccessToken(deviceId) {
    if (!http || !deviceId) return "";
    const encoded = encodeURIComponent(deviceId);
    const attempts = [
      { method: "post", url: `${polyscriptBaseUrl}/api/auth/device/token`, data: { device_id: deviceId } },
      { method: "get", url: `${polyscriptBaseUrl}/api/auth/device/token?device_id=${encoded}` },
      { method: "post", url: `${polyscriptBaseUrl}/api/auth/device/exchange`, data: { device_id: deviceId } },
      { method: "get", url: `${polyscriptBaseUrl}/api/auth/device/exchange?device_id=${encoded}` }
    ];
    for (const attempt of attempts) {
      try {
        const resp = attempt.method === "post" ? await safeHttpPost(attempt.url, {
          headers: { "Content-Type": "application/json" },
          data: attempt.data || {},
          timeout: 3
        }) : await safeHttpGet(attempt.url, { timeout: 3 });
        if ((resp == null ? void 0 : resp.statusCode) && resp.statusCode >= 400) continue;
        const payload = parseJsonPayload((resp == null ? void 0 : resp.data) || (resp == null ? void 0 : resp.text)) || {};
        const token = extractAccessToken(payload);
        if (token) return token;
      } catch {
      }
    }
    return "";
  }
  async function openUrlExternal(url) {
    const target = String(url || "").trim();
    if (!target || !(utils == null ? void 0 : utils.exec)) return false;
    try {
      await utils.exec("/usr/bin/open", [target]);
      return true;
    } catch {
      return false;
    }
  }
  function getSavedLoginEmail() {
    return savedLoginEmailCache;
  }
  function saveLoginEmail(email) {
    var _a5, _b;
    const normalized = String(email || "").trim();
    savedLoginEmailCache = normalized;
    (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "polyscriptLoginEmail", normalized);
    (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
  }
  function setPolyscriptToken(token) {
    var _a5, _b;
    const previous = polyscriptToken;
    polyscriptToken = String(token || "").trim();
    (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "polyscriptToken", polyscriptToken);
    if (previous !== polyscriptToken) {
      try {
        (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
      } catch (error) {
        console.log(`POLYSCRIPT-WARN: Could not persist sign-in: ${String((error == null ? void 0 : error.message) || error)}`);
      }
    }
    if (polyscriptToken) {
      stopDeviceLoginFlow();
    }
    cloudVoices = [];
    cloudVoicesAt = 0;
    cloudVoicesPending = null;
    cloudVoicesBootstrapped = false;
    entitlementSnapshot = null;
    entitlementSnapshotAt = 0;
    entitlementSnapshotPending = null;
    sidebarVoiceRefreshAt = 0;
    console.log(`POLYSCRIPT: ${polyscriptToken ? "Token set" : "Token cleared"} (${polyscriptToken.length} chars)`);
    if (!polyscriptToken) {
      aiStatusState = {
        checking: false,
        available: false,
        statusCode: 401,
        reason: "missing_token",
        checkedAt: Date.now()
      };
    } else {
      aiStatusState = {
        checking: true,
        available: null,
        statusCode: 0,
        reason: "pending",
        checkedAt: 0
      };
    }
    if (polyscriptToken) {
      setAuthFlowState({ phase: "signed_in", message: "Signed in.", verificationUrl: "" }, { emit: false });
    } else if (authFlowState.phase !== "error") {
      setAuthFlowState({ phase: "idle", message: "", verificationUrl: "" }, { emit: false });
    }
  }
  function decodeJwtPayload(token) {
    try {
      const parts = String(token || "").split(".");
      if (parts.length < 2) return null;
      const payloadPart = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = payloadPart + "=".repeat((4 - payloadPart.length % 4) % 4);
      const bytes = decodeBase64ToBytes(padded);
      if (!bytes || !bytes.length) return null;
      let json = "";
      for (let i = 0; i < bytes.length; i += 1) {
        json += String.fromCharCode(bytes[i]);
      }
      return JSON.parse(json);
    } catch {
      return null;
    }
  }
  function isTokenExpiringSoon(token, thresholdSeconds = TOKEN_REFRESH_THRESHOLD_SECONDS) {
    const payload = decodeJwtPayload(token);
    const exp = Number(payload == null ? void 0 : payload.exp);
    if (!Number.isFinite(exp) || exp <= 0) return false;
    const nowSeconds = Math.floor(Date.now() / 1e3);
    return exp - nowSeconds <= Math.max(30, Number(thresholdSeconds) || TOKEN_REFRESH_THRESHOLD_SECONDS);
  }
  function getTokenExpiresInSeconds(token) {
    const payload = decodeJwtPayload(token);
    const exp = Number(payload == null ? void 0 : payload.exp);
    if (!Number.isFinite(exp) || exp <= 0) return null;
    const nowSeconds = Math.floor(Date.now() / 1e3);
    return exp - nowSeconds;
  }
  function buildAiStatusSummary() {
    if (!shouldUseLlmTranslation(getEffectiveTargetLang())) {
      return {
        state: "fast_mode",
        label: "Standard translation active."
      };
    }
    if (!polyscriptToken) {
      return {
        state: "signin_required",
        label: "Use Sign In to enable LLM mode."
      };
    }
    if (aiStatusState.checking || !aiStatusState.checkedAt) {
      return {
        state: "checking",
        label: "Checking LLM status..."
      };
    }
    if (aiStatusState.available === true) {
      return {
        state: "ready",
        label: "LLM ready."
      };
    }
    if (aiStatusState.available === false) {
      if (aiStatusState.reason === "missing_token") {
        return {
          state: "signin_required",
          label: "Use Sign In to enable LLM mode."
        };
      }
      if (aiStatusState.reason === "unavailable") {
        return {
          state: "unavailable",
          label: "LLM temporarily unavailable."
        };
      }
      if (aiStatusState.statusCode > 0) {
        return {
          state: "unavailable",
          label: `LLM unavailable (HTTP ${aiStatusState.statusCode}).`
        };
      }
      return {
        state: "unavailable",
        label: "LLM unavailable."
      };
    }
    const expiresIn = getTokenExpiresInSeconds(polyscriptToken);
    if (typeof expiresIn === "number") {
      if (expiresIn <= 0) {
        return {
          state: "expired",
          label: "Session expired. Sign in again."
        };
      }
    }
    return {
      state: "ready",
      label: "LLM ready."
    };
  }
  async function refreshPolyscriptToken(token) {
    if (!http || !token) return "";
    try {
      const resp = await safeHttpPost(`${polyscriptBaseUrl}/api/auth/refresh`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        data: {},
        timeout: 3
      });
      if (resp.statusCode && resp.statusCode >= 400) return "";
      const payload = parseJsonPayload(resp.data || resp.text);
      const nextToken = String((payload == null ? void 0 : payload.access_token) || "").trim();
      if (!nextToken) return "";
      setPolyscriptToken(nextToken);
      return nextToken;
    } catch {
      return "";
    }
  }
  async function maybeRefreshPolyscriptToken(token) {
    if (!token || !isTokenExpiringSoon(token)) return token;
    if (!tokenRefreshPromise) {
      tokenRefreshPromise = (async () => {
        try {
          const refreshed = await refreshPolyscriptToken(token);
          return refreshed || token;
        } catch {
          return token;
        } finally {
          tokenRefreshPromise = null;
        }
      })();
    }
    return await tokenRefreshPromise;
  }
  async function getValidPolyscriptToken(options = {}) {
    const { forceRefresh = false } = options || {};
    const current = String(polyscriptToken || "").trim();
    if (!current) return "";
    const expiresIn = getTokenExpiresInSeconds(current);
    if (typeof expiresIn === "number" && expiresIn <= 0) {
      handleExpiredPolyscriptSession();
      return "";
    }
    if (forceRefresh) {
      const refreshed = await refreshPolyscriptToken(current);
      if (!refreshed) {
        handleExpiredPolyscriptSession();
        return "";
      }
      return refreshed;
    }
    return await maybeRefreshPolyscriptToken(current);
  }
  function handleExpiredPolyscriptSession() {
    const hadToken = !!polyscriptToken;
    const now = Date.now();
    setPolyscriptToken("");
    setAuthFlowState({ phase: "error", message: "Session expired. Sign in again.", verificationUrl: "" }, { emit: false });
    emitSidebarSettings({ skipAutoAiRefresh: true });
    if (hadToken && now - lastSessionExpiredOsdAt > 3e4) {
      lastSessionExpiredOsdAt = now;
      core.osd("POLYSCRIPT: Session expired. Please sign in again.", 2500);
    }
    buildMenu();
  }
  async function authedGet(url, options = {}) {
    const invalidateOnUnauthorized = !!(options == null ? void 0 : options.invalidateOnUnauthorized);
    const { invalidateOnUnauthorized: _unusedInvalidateOnUnauthorized, ...requestOptions } = options || {};
    const token = await getValidPolyscriptToken();
    if (!token) return { statusCode: 401, text: "missing_token", data: null };
    const headers = { ...requestOptions.headers || {}, Authorization: `Bearer ${token}` };
    let resp = await safeHttpGet(url, { ...requestOptions, headers });
    if ((resp == null ? void 0 : resp.statusCode) === 401) {
      const refreshed = await getValidPolyscriptToken({ forceRefresh: true });
      if (refreshed && refreshed !== token) {
        resp = await safeHttpGet(url, {
          ...requestOptions,
          headers: { ...requestOptions.headers || {}, Authorization: `Bearer ${refreshed}` }
        });
      }
      if ((resp == null ? void 0 : resp.statusCode) === 401 && invalidateOnUnauthorized) {
        handleExpiredPolyscriptSession();
      }
    }
    return resp;
  }
  async function authedPut(url, options = {}) {
    const token = await getValidPolyscriptToken();
    if (!token) return { statusCode: 401, text: "missing_token", data: null };
    const headers = { ...options.headers || {}, Authorization: `Bearer ${token}` };
    let resp = await safeHttpPut(url, { ...options, headers });
    if ((resp == null ? void 0 : resp.statusCode) === 401) {
      const refreshed = await getValidPolyscriptToken({ forceRefresh: true });
      if (refreshed && refreshed !== token) {
        resp = await safeHttpPut(url, {
          ...options,
          headers: { ...options.headers || {}, Authorization: `Bearer ${refreshed}` }
        });
      }
    }
    return resp;
  }
  async function authedPost(url, options = {}) {
    const invalidateOnUnauthorized = !!(options == null ? void 0 : options.invalidateOnUnauthorized);
    const { invalidateOnUnauthorized: _unusedInvalidateOnUnauthorized, ...requestOptions } = options || {};
    const token = await getValidPolyscriptToken();
    if (!token) return { statusCode: 401, text: "missing_token", data: null };
    const headers = { ...requestOptions.headers || {}, Authorization: `Bearer ${token}` };
    let resp = await safeHttpPost(url, { ...requestOptions, headers });
    if ((resp == null ? void 0 : resp.statusCode) === 401) {
      const refreshed = await getValidPolyscriptToken({ forceRefresh: true });
      if (refreshed && refreshed !== token) {
        resp = await safeHttpPost(url, {
          ...requestOptions,
          headers: { ...requestOptions.headers || {}, Authorization: `Bearer ${refreshed}` }
        });
      }
      if ((resp == null ? void 0 : resp.statusCode) === 401 && invalidateOnUnauthorized) {
        handleExpiredPolyscriptSession();
      }
    }
    return resp;
  }
  function isEntitlementFeatureEnabled(snapshot, featureKey) {
    const features = snapshot && typeof snapshot === "object" ? snapshot.features || {} : {};
    return !!(features == null ? void 0 : features[String(featureKey || "").trim()]);
  }
  async function fetchEntitlementSnapshot(force = false) {
    const token = await getValidPolyscriptToken();
    if (!token) return { ok: false, statusCode: 401, data: null, error: "missing_token" };
    const now = Date.now();
    if (!force && entitlementSnapshot && now - entitlementSnapshotAt < ENTITLEMENT_CACHE_TTL_MS) {
      return { ok: true, statusCode: 200, data: entitlementSnapshot };
    }
    if (!force && entitlementSnapshotPending) return entitlementSnapshotPending;
    entitlementSnapshotPending = (async () => {
      try {
        const resp = await authedGet(`${polyscriptBaseUrl}/api/entitlements/me`, {
          timeout: 3
        });
        if (resp.statusCode && resp.statusCode >= 400) {
          return { ok: false, statusCode: resp.statusCode, data: null, error: String(resp.text || "entitlements_failed") };
        }
        const payload = parseJsonPayload(resp.data || resp.text);
        entitlementSnapshot = payload && typeof payload === "object" ? payload : null;
        entitlementSnapshotAt = Date.now();
        return { ok: true, statusCode: 200, data: entitlementSnapshot };
      } catch (error) {
        return { ok: false, statusCode: 0, data: null, error: String((error == null ? void 0 : error.message) || error || "entitlements_failed") };
      } finally {
        entitlementSnapshotPending = null;
      }
    })();
    return entitlementSnapshotPending;
  }
  async function checkLlmStatus(showOsd = true, options = {}) {
    const force = !!(options == null ? void 0 : options.force);
    if (aiStatusCheckPromise && !force) {
      return aiStatusCheckPromise;
    }
    aiStatusState = {
      ...aiStatusState,
      checking: true
    };
    emitSidebarSettings({ skipAutoAiRefresh: true });
    aiStatusCheckPromise = (async () => {
      if (!http) return { ok: false, statusCode: 0, available: false, reason: "no_http" };
      const token = await getValidPolyscriptToken();
      if (!token) {
        aiStatusState = {
          checking: false,
          available: false,
          statusCode: 401,
          reason: "missing_token",
          checkedAt: Date.now()
        };
        emitSidebarSettings({ skipAutoAiRefresh: true });
        if (showOsd) {
          core.osd("POLYSCRIPT: Not signed in. Use Sign In in the panel.", 2500);
        }
        return { ok: false, statusCode: 401, available: false, reason: "missing_token" };
      }
      try {
        const resp = await authedGet(`${polyscriptBaseUrl}/api/llm/status`, {
          timeout: 3,
          invalidateOnUnauthorized: true
        });
        if (resp.statusCode && resp.statusCode >= 400) {
          aiStatusState = {
            checking: false,
            available: false,
            statusCode: Number(resp.statusCode) || 0,
            reason: "http_error",
            checkedAt: Date.now()
          };
          emitSidebarSettings({ skipAutoAiRefresh: true });
          if (showOsd) {
            core.osd(`POLYSCRIPT: LLM status failed (HTTP ${resp.statusCode})`, 2500);
          }
          return { ok: false, statusCode: resp.statusCode, available: false, reason: "http_error" };
        }
        const data = parseJsonPayload(resp.data || resp.text) || {};
        const state = String(data.state || data.status || "").toLowerCase();
        const available = typeof data.available === "boolean" ? data.available : typeof data.ready === "boolean" ? data.ready : typeof data.ok === "boolean" ? data.ok : typeof data.enabled === "boolean" ? data.enabled : state === "ok" || state === "ready" || state === "available";
        aiStatusState = {
          checking: false,
          available,
          statusCode: 200,
          reason: available ? "ready" : "unavailable",
          checkedAt: Date.now()
        };
        emitSidebarSettings({ skipAutoAiRefresh: true });
        if (showOsd) {
          core.osd(`POLYSCRIPT: LLM ${available ? "ready" : "unavailable"}`, 2e3);
        }
        return { ok: true, statusCode: 200, available, reason: available ? "ready" : "unavailable" };
      } catch {
        aiStatusState = {
          checking: false,
          available: false,
          statusCode: 0,
          reason: "request_error",
          checkedAt: Date.now()
        };
        emitSidebarSettings({ skipAutoAiRefresh: true });
        if (showOsd) {
          core.osd("POLYSCRIPT: LLM status check failed", 2e3);
        }
        return { ok: false, statusCode: 0, available: false, reason: "request_error" };
      }
    })();
    try {
      return await aiStatusCheckPromise;
    } finally {
      aiStatusCheckPromise = null;
    }
  }
  function maybeAutoRefreshAiStatus(force = false) {
    if (!shouldUseLlmTranslation(getEffectiveTargetLang())) return;
    if (!polyscriptToken) return;
    if (aiStatusCheckPromise) return;
    if (!force && aiStatusState.checkedAt > 0) return;
    void checkLlmStatus(false, { force });
  }
  async function fetchCloudVoices(force = false) {
    if (!http) return [];
    const token = await getValidPolyscriptToken();
    if (!token) return [];
    const entitlements = await fetchEntitlementSnapshot(force);
    if (entitlements.ok && !isEntitlementFeatureEnabled(entitlements.data, "cloud_tts")) {
      cloudVoices = [];
      cloudVoicesAt = Date.now();
      return [];
    }
    const now = Date.now();
    if (!force && cloudVoices.length && now - cloudVoicesAt < VOICE_CACHE_TTL_MS) {
      return cloudVoices;
    }
    if (cloudVoicesPending) return cloudVoicesPending;
    cloudVoicesPending = (async () => {
      try {
        const resp = await authedGet(`${polyscriptBaseUrl}/api/synthesis/voices`, {
          timeout: 3
        });
        if (resp.statusCode && resp.statusCode >= 400) {
          return cloudVoices;
        }
        const payload = parseJsonPayload(resp.data || resp.text);
        if (Array.isArray(payload)) {
          cloudVoices = payload.map((voice) => ({ id: Number((voice == null ? void 0 : voice.id) || 0), name: String((voice == null ? void 0 : voice.name) || "").trim() })).filter((voice) => voice.name);
          cloudVoicesAt = Date.now();
        }
      } catch {
      } finally {
        cloudVoicesPending = null;
      }
      return cloudVoices;
    })();
    return cloudVoicesPending;
  }
  async function resolveCloudVoiceForCurrentLang(settings) {
    const map = getTtsVoiceMap();
    const key = getVoicePreferenceKey();
    const mapped = key ? String(map[key] || "").trim() : "";
    const fallback = String(settings.voice || "").trim();
    const requested = mapped || fallback;
    const voices = await fetchCloudVoices(false);
    if (!voices.length) return requested || "";
    if (requested) {
      const matched = voices.find((voice) => voice.name === requested);
      if (matched) return matched.name;
    }
    return voices[0].name;
  }
  function buildCloudStreamWebsocketUrl(token) {
    const base = String(polyscriptBaseUrl || "https://polyscript.app").replace(/\/+$/, "");
    const endpoint = `${base}/api/synthesis/stream/ws`;
    const wsEndpoint = endpoint.replace(/^https:/i, "wss:").replace(/^http:/i, "ws:");
    const sep = wsEndpoint.includes("?") ? "&" : "?";
    return `${wsEndpoint}${sep}token=${encodeURIComponent(String(token || ""))}`;
  }
  function appendQueryParam(url, key, value) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    const encodedKey = encodeURIComponent(String(key || ""));
    if (!encodedKey) return raw;
    const encodedVal = encodeURIComponent(String(value || ""));
    const hashIndex = raw.indexOf("#");
    const base = hashIndex >= 0 ? raw.slice(0, hashIndex) : raw;
    const hash = hashIndex >= 0 ? raw.slice(hashIndex) : "";
    const hasQuery = base.includes("?");
    const sep = hasQuery ? "&" : "?";
    return `${base}${sep}${encodedKey}=${encodedVal}${hash}`;
  }
  function buildCloudHttpAudioUrlCandidates(token, sessionData = null) {
    const base = String(polyscriptBaseUrl || "https://polyscript.app").trim().replace(/\/+$/, "");
    const pushUnique = (list, seen2, value) => {
      const raw = String(value || "").trim();
      if (!raw || seen2.has(raw)) return;
      seen2.add(raw);
      list.push(raw);
    };
    const resolved = [];
    const seen = /* @__PURE__ */ new Set();
    const session = sessionData && typeof sessionData === "object" ? sessionData : {};
    const audioIdCandidates = [
      session.audio_id,
      session.audioId,
      session.id,
      session.stream_id,
      session.streamId
    ].map((value) => String(value || "").trim()).filter((value) => value);
    const urlFields = [
      session.stream_url,
      session.streamUrl,
      session.audio_url,
      session.audioUrl,
      session.url
    ];
    urlFields.forEach((value) => {
      let url = String(value || "").trim();
      if (!url) return;
      url = url.replace(/^wss:/i, "https:").replace(/^ws:/i, "http:");
      if (/\/synthesis\/stream\/ws(?:[/?#]|$)/i.test(url) && audioIdCandidates.length) {
        audioIdCandidates.forEach((id) => {
          const replaced = url.replace(/\/synthesis\/stream\/ws(?=[/?#]|$)/i, `/synthesis/stream/${encodeURIComponent(id)}`);
          pushUnique(resolved, seen, replaced);
        });
        return;
      }
      pushUnique(resolved, seen, url);
    });
    audioIdCandidates.forEach((id) => {
      pushUnique(resolved, seen, `${base}/api/synthesis/stream/${encodeURIComponent(id)}`);
      pushUnique(resolved, seen, `${base}/synthesis/stream/${encodeURIComponent(id)}`);
    });
    if (token) {
      const withToken = [];
      const withTokenSeen = /* @__PURE__ */ new Set();
      resolved.forEach((url) => {
        pushUnique(withToken, withTokenSeen, appendQueryParam(url, "token", token));
        pushUnique(withToken, withTokenSeen, url);
      });
      return withToken;
    }
    return resolved;
  }
  async function playCloudAudioUrl(url) {
    if (!(utils == null ? void 0 : utils.exec)) return false;
    const cleanUrl = String(url || "").trim();
    if (!cleanUrl) return false;
    const token = `${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
    const audioPath = `/tmp/polyscript_cloud_tts_${token}.audio`;
    try {
      await utils.exec("/usr/bin/curl", ["-sS", "-L", "--max-time", "35", cleanUrl, "-o", audioPath]);
      if ((file == null ? void 0 : file.exists) && !file.exists(audioPath)) {
        return false;
      }
      await utils.exec("/bin/sh", [
        "-c",
        `(/usr/bin/killall afplay || true); /usr/bin/afplay ${shellQuote(audioPath)} >/dev/null 2>&1 & (/bin/sleep 45; /bin/rm -f ${shellQuote(audioPath)} >/dev/null 2>&1) &`
      ]);
      return true;
    } catch {
      try {
        await utils.exec("/bin/rm", ["-f", audioPath]);
      } catch {
      }
      return false;
    }
  }
  async function tryCloudHttpAudioFallback(sessionData, token) {
    const candidates = buildCloudHttpAudioUrlCandidates(token, sessionData);
    if (!candidates.length) {
      return { ok: false, reason: "http_audio_url_missing", error: "No HTTP audio URL candidates from session response." };
    }
    const errors = [];
    for (const candidate of candidates) {
      try {
        const played = await playCloudAudioUrl(candidate);
        if (played) {
          return { ok: true, candidate };
        }
        errors.push(`play_failed:${candidate}`);
      } catch (e) {
        errors.push(`${String((e == null ? void 0 : e.message) || e)}:${candidate}`);
      }
    }
    return { ok: false, reason: "http_audio_play_failed", error: errors.join(" | ") };
  }
  function buildCloudStreamWebsocketCandidates(token, sessionData = null) {
    const base = String(polyscriptBaseUrl || "https://polyscript.app");
    const buildCandidate = (rawUrl) => {
      const value = String(rawUrl || "").trim();
      if (!value) return "";
      let resolved = value;
      const baseTrimmed = String(base || "").trim().replace(/\/+$/, "");
      const isAbsolute = /^(https?|wss?):\/\//i.test(value);
      if (!isAbsolute) {
        if (!baseTrimmed) return "";
        resolved = value.startsWith("/") ? `${baseTrimmed}${value}` : `${baseTrimmed}/${value}`;
      }
      const wsResolved = resolved.replace(/^https:/i, "wss:").replace(/^http:/i, "ws:");
      const sep = wsResolved.includes("?") ? "&" : "?";
      return `${wsResolved}${sep}token=${encodeURIComponent(String(token || ""))}`;
    };
    const wsCandidates = [];
    const preferred = buildCandidate((sessionData == null ? void 0 : sessionData.url) || "");
    if (preferred) wsCandidates.push(preferred);
    const apiDefault = buildCandidate(`${base.replace(/\/+$/, "")}/api/synthesis/stream/ws`);
    if (apiDefault) wsCandidates.push(apiDefault);
    if ((sessionData == null ? void 0 : sessionData.url) && String(sessionData.url).startsWith("/api/")) {
      const noApiPath = String(sessionData.url).replace(/^\/api\//, "/");
      const fallbackNoApi = buildCandidate(noApiPath);
      if (fallbackNoApi) wsCandidates.push(fallbackNoApi);
    }
    if (!wsCandidates.length) {
      const direct = buildCloudStreamWebsocketUrl(token);
      if (direct) wsCandidates.push(direct);
    }
    return Array.from(new Set(wsCandidates.filter(Boolean)));
  }
  async function streamCloudSynthesisToWavBase64(payload, token, wsCandidatesInput = null) {
    if (typeof WebSocket === "undefined") {
      throw new Error("WebSocket is unavailable in this IINA runtime.");
    }
    if (!token) {
      throw new Error("Cloud stream requires a valid login token.");
    }
    const wsCandidates = Array.isArray(wsCandidatesInput) && wsCandidatesInput.length ? Array.from(new Set(wsCandidatesInput.filter(Boolean))) : [buildCloudStreamWebsocketUrl(token)];
    if (!wsCandidates.length) {
      throw new Error("Cloud stream websocket URL missing.");
    }
    const streamOverWebSocket = async (wsUrl) => await new Promise((resolve, reject) => {
      const chunks = [];
      let sampleRate = Number(payload.sample_rate || 24e3);
      let settled = false;
      let timeoutHandle = null;
      const startedAt = Date.now();
      let firstChunkAt = null;
      let chunkCount = 0;
      let audioBytes = 0;
      let sawSocketError = false;
      const fail = (message) => {
        if (settled) return;
        settled = true;
        if (timeoutHandle) clearTimeout(timeoutHandle);
        reject(new Error(message));
      };
      const succeed = (socket2) => {
        var _a5;
        if (settled) return;
        settled = true;
        if (timeoutHandle) clearTimeout(timeoutHandle);
        try {
          (_a5 = socket2 == null ? void 0 : socket2.close) == null ? void 0 : _a5.call(socket2);
        } catch {
        }
        if (!chunks.length) {
          reject(new Error("Cloud stream returned no audio chunks."));
          return;
        }
        const wavBytes = buildWavBytesFromPcm16(chunks, sampleRate, 1);
        resolve({
          audioBase64: encodeBytesToBase64(wavBytes),
          metrics: {
            elapsedMs: Date.now() - startedAt,
            ttfbMs: firstChunkAt != null ? firstChunkAt - startedAt : null,
            chunkCount,
            audioBytes
          }
        });
      };
      timeoutHandle = setTimeout(() => fail(`Cloud stream timed out. URL: ${wsUrl}`), 3e4);
      let socket = null;
      try {
        socket = new WebSocket(wsUrl);
      } catch (socketCreateError) {
        fail(`Cloud websocket unavailable: ${(socketCreateError == null ? void 0 : socketCreateError.message) || socketCreateError}. URL: ${wsUrl}`);
        return;
      }
      socket.onerror = () => {
        sawSocketError = true;
      };
      socket.onclose = (event2) => {
        if (settled) return;
        const code = Number.isFinite(Number(event2 == null ? void 0 : event2.code)) ? Number(event2.code) : null;
        const reason = String((event2 == null ? void 0 : event2.reason) || "").trim();
        if (code === 4401) {
          fail(`Cloud websocket unauthorized (4401). URL: ${wsUrl}`);
          return;
        }
        const prefix = sawSocketError ? "Cloud websocket failed." : "Cloud websocket closed.";
        fail(`${prefix} code=${code != null ? code : "unknown"} reason=${reason || "n/a"} URL: ${wsUrl}`);
      };
      socket.onmessage = (event2) => {
        const data = parseJsonPayload(event2 == null ? void 0 : event2.data);
        const type = String((data == null ? void 0 : data.type) || "").toLowerCase();
        if (type === "connection.ready") {
          try {
            socket.send(JSON.stringify({ type: "session.start", payload }));
          } catch (sendError) {
            fail(`Cloud websocket send failed: ${(sendError == null ? void 0 : sendError.message) || sendError}. URL: ${wsUrl}`);
          }
          return;
        }
        if (type === "session.started") {
          const negotiated = Number(data == null ? void 0 : data.sample_rate);
          if (Number.isFinite(negotiated) && negotiated > 0) sampleRate = negotiated;
          return;
        }
        if (type === "audio.chunk") {
          const chunk = String((data == null ? void 0 : data.payload_b64) || "");
          if (chunk) {
            const decoded = decodeBase64ToBytes(chunk);
            if (decoded.length) {
              chunks.push(decoded);
              chunkCount += 1;
              audioBytes += decoded.length;
              if (firstChunkAt == null) firstChunkAt = Date.now();
            }
          }
          return;
        }
        if (type === "session.error") {
          fail(String((data == null ? void 0 : data.error) || `Cloud stream failed. URL: ${wsUrl}`));
          try {
            socket.close();
          } catch {
          }
          return;
        }
        if (type === "session.completed") {
          succeed(socket);
        }
      };
    });
    const attemptErrors = [];
    for (const candidateUrl of wsCandidates) {
      try {
        return await streamOverWebSocket(candidateUrl);
      } catch (attemptError) {
        attemptErrors.push(String((attemptError == null ? void 0 : attemptError.message) || attemptError));
      }
    }
    throw new Error(`Cloud stream failed after ${wsCandidates.length} attempt(s): ${attemptErrors.join(" | ")}`);
  }
  async function playCloudAudioBase64(audioBase64) {
    if (!(utils == null ? void 0 : utils.exec) || !(file == null ? void 0 : file.write)) return false;
    const token = `${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
    const base64Path = `/tmp/polyscript_cloud_tts_${token}.b64`;
    const wavPath = `/tmp/polyscript_cloud_tts_${token}.wav`;
    try {
      file.write(base64Path, String(audioBase64 || ""));
      const decodeAndPlay = [
        "(/usr/bin/killall afplay || true);",
        "/usr/bin/base64 -D -i",
        shellQuote(base64Path),
        "-o",
        shellQuote(wavPath),
        "&& /usr/bin/afplay",
        shellQuote(wavPath),
        "; /bin/rm -f",
        shellQuote(base64Path),
        shellQuote(wavPath),
        ">/dev/null 2>&1 &"
      ].join(" ");
      await utils.exec("/bin/sh", ["-c", decodeAndPlay]);
      return true;
    } catch {
      try {
        await utils.exec("/bin/rm", ["-f", base64Path, wavPath]);
      } catch {
      }
      return false;
    }
  }
  var activeCloudPcmBridgePidPath = "";
  function buildCloudNodeBridgeScript() {
    return String.raw`const fs = require("fs");
const { spawn } = require("child_process");
const inputPath = process.argv[2];
if (!inputPath) process.exit(1);
const input = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const payload = input.payload || {};
const wsUrls = Array.isArray(input.wsUrls) ? input.wsUrls.filter(Boolean) : [];
const statusPath = String(input.statusPath || "");
const pidPath = String(input.pidPath || "");
if (!wsUrls.length || !statusPath || !pidPath) process.exit(1);

let sampleRate = Number(payload.sample_rate || 24000);
let settled = false;
let started = false;
let mpv = null;
let ws = null;
const startedAt = Date.now();
// A scale-to-zero GPU takes ~40-50s to wake and load the model, so a 30s
// budget guaranteed that the first cloud voice after an idle period always
// failed -- and worse, left its job running to block the next request.
const timeout = setTimeout(() => fail("timeout"), 120000);
fs.writeFileSync(pidPath, String(process.pid));

function writeStatus(value) {
  try { fs.writeFileSync(statusPath, JSON.stringify(value)); } catch {}
}
function cleanup() {
  clearTimeout(timeout);
  try { fs.unlinkSync(pidPath); } catch {}
  try { fs.unlinkSync(inputPath); } catch {}
}
function fail(message) {
  if (settled) return;
  settled = true;
  writeStatus({ ok: false, error: String(message || "unknown_error") });
  try { ws?.close(); } catch {}
  try { mpv?.stdin?.end(); } catch {}
  cleanup();
  process.exit(1);
}
function startMpv() {
  if (mpv) return;
  // Raw signed 16-bit little-endian PCM from the backend. mpv starts before
  // the first write, so audio can begin as soon as this first frame arrives.
  mpv = spawn(process.env.POLYSCRIPT_MPV || "mpv", [
    "--no-config", "--no-video", "--no-terminal", "--really-quiet",
    "--demuxer=rawaudio", "--demuxer-rawaudio-format=s16le",
    // mpv calls this "rate", not "samplerate". The wrong spelling is a fatal
    // option error, so mpv exited before playing a single frame and cloud
    // voices failed on every machine with a stock mpv.
    "--demuxer-rawaudio-channels=1", "--demuxer-rawaudio-rate=" + sampleRate,
    "-",
  ], { stdio: ["pipe", "ignore", "ignore"] });
  mpv.on("error", (error) => fail("mpv_" + (error.message || error)));
  mpv.on("exit", (code) => {
    if (!settled && code && code !== 0) fail("mpv_exit_" + code);
  });
}
function connect(index) {
  if (index >= wsUrls.length) return fail("all_websocket_candidates_failed");
  try { ws = new WebSocket(wsUrls[index]); }
  catch (error) { connect(index + 1); return; }
  ws.onerror = () => {
    if (!started) connect(index + 1);
    else fail("websocket_error");
  };
  ws.onclose = (event) => {
    if (!settled && !started) connect(index + 1);
    else if (!settled) fail("closed_" + (event?.code || "unknown"));
  };
  ws.onmessage = (event) => {
    let data;
    try { data = JSON.parse(String(event.data || "")); }
    catch (error) { fail("json_" + (error.message || error)); return; }
    const type = String(data?.type || "").toLowerCase();
    if (type === "connection.ready") { ws.send(JSON.stringify({ type: "session.start", payload })); return; }
    if (type === "session.started") {
      const nextRate = Number(data?.sample_rate || 0);
      if (Number.isFinite(nextRate) && nextRate > 0) sampleRate = nextRate;
      return;
    }
    if (type === "audio.chunk") {
      const pcm = Buffer.from(String(data?.payload_b64 || ""), "base64");
      if (!pcm.length) return;
      startMpv();
      if (!started) {
        started = true;
        writeStatus({ ok: true, firstPcmMs: Date.now() - startedAt, sampleRate });
      }
      mpv.stdin.write(pcm);
      return;
    }
    if (type === "session.error") { fail(data?.error || "session_error"); return; }
    if (type === "session.completed") {
      if (settled) return;
      settled = true;
      try { mpv?.stdin?.end(); } catch {}
      try { ws?.close(); } catch {}
      cleanup();
      process.exit(0);
    }
  };
}
process.on("SIGTERM", () => { settled = true; try { ws?.close(); } catch {}; try { mpv?.kill("SIGTERM"); } catch {}; cleanup(); process.exit(0); });
process.on("SIGINT", () => process.emit("SIGTERM"));
connect(0);`;
  }
  async function tryCloudNodeWebSocketFallback(payload, token, wsCandidates = null) {
    var _a5;
    if (!(utils == null ? void 0 : utils.exec) || !(file == null ? void 0 : file.write)) {
      return { ok: false, error: "node_bridge_unavailable" };
    }
    const tmpToken = `${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
    const inputPath = `/tmp/polyscript_cloud_tts_input_${tmpToken}.json`;
    const helperPath = `/tmp/polyscript_cloud_tts_bridge_${tmpToken}.cjs`;
    const statusPath = `/tmp/polyscript_cloud_tts_bridge_${tmpToken}.status.json`;
    const pidPath = `/tmp/polyscript_cloud_tts_bridge_${tmpToken}.pid`;
    try {
      const wsUrls = Array.isArray(wsCandidates) && wsCandidates.length ? wsCandidates : buildCloudStreamWebsocketCandidates(token);
      file.write(inputPath, JSON.stringify({ token, payload, wsUrls, statusPath, pidPath }));
      file.write(helperPath, buildCloudNodeBridgeScript());
      const command = `PATH=/opt/homebrew/bin:/usr/local/bin:$PATH; node ${shellQuote(helperPath)} ${shellQuote(inputPath)} >/dev/null 2>&1 &`;
      await utils.exec("/bin/sh", ["-lc", command]);
      for (let attempt = 0; attempt < 100; attempt += 1) {
        await sleep(100);
        if (!((_a5 = file.exists) == null ? void 0 : _a5.call(file, statusPath))) continue;
        const status = parseJsonPayload(file.read(statusPath));
        if (status == null ? void 0 : status.ok) {
          activeCloudPcmBridgePidPath = pidPath;
          return { ok: true, firstPcmMs: Number(status.firstPcmMs) || null };
        }
        if (status == null ? void 0 : status.error) {
          return { ok: false, error: String(status.error) };
        }
      }
      return { ok: false, error: "node_bridge_start_timeout" };
    } catch (error) {
      return { ok: false, error: String((error == null ? void 0 : error.message) || error || "node_bridge_failed") };
    } finally {
      try {
        await utils.exec("/bin/rm", ["-f", helperPath, statusPath]);
      } catch {
      }
    }
  }
  function absolutizePolyscriptUrl(rawUrl) {
    const value = String(rawUrl || "").trim();
    if (!value) return "";
    if (/^https?:\/\//i.test(value)) return value;
    const base = String(polyscriptBaseUrl || "https://polyscript.app").replace(/\/+$/, "");
    return value.startsWith("/") ? `${base}${value}` : `${base}/${value}`;
  }
  async function resolveGeneratedAudioUrl(jobId) {
    const numericJobId = Number(jobId);
    if (!Number.isFinite(numericJobId) || numericJobId <= 0) {
      throw new Error("Generated audio job missing a valid job id.");
    }
    for (let attempt = 0; attempt < 18; attempt += 1) {
      if (attempt > 0) {
        await sleep(700);
      }
      const jobResp = await authedGet(`${polyscriptBaseUrl}/api/jobs/${numericJobId}`, {
        timeout: 4
      });
      if (jobResp.statusCode && jobResp.statusCode >= 400) {
        throw new Error(`Generated audio job poll failed (${jobResp.statusCode}).`);
      }
      const jobData = parseJsonPayload(jobResp.data || jobResp.text) || {};
      const status = String(jobData.status || "").trim().toUpperCase();
      if (status === "FAILED") {
        throw new Error(String(jobData.error || "Generated audio job failed."));
      }
      if (status !== "COMPLETED") {
        continue;
      }
      const result = jobData.result && typeof jobData.result === "object" ? jobData.result : {};
      const directUrl = absolutizePolyscriptUrl(result.audio_url || "");
      if (directUrl) {
        return directUrl;
      }
      const generatedAudioId = Number(result.generated_audio_id || 0);
      if (Number.isFinite(generatedAudioId) && generatedAudioId > 0) {
        const urlResp = await authedGet(`${polyscriptBaseUrl}/api/synthesis/stream_url/${generatedAudioId}`, {
          timeout: 4
        });
        if (urlResp.statusCode && urlResp.statusCode >= 400) {
          throw new Error(`Generated audio stream URL failed (${urlResp.statusCode}).`);
        }
        const urlPayload = parseJsonPayload(urlResp.data || urlResp.text) || {};
        const resolvedUrl = absolutizePolyscriptUrl(urlPayload.url || "");
        if (resolvedUrl) {
          return resolvedUrl;
        }
      }
      break;
    }
    throw new Error("Generated audio job timed out before audio became available.");
  }
  async function tryGeneratedAudioFallback(payload) {
    const generationResp = await authedPost(`${polyscriptBaseUrl}/api/synthesis/generate-audio`, {
      headers: {
        "Content-Type": "application/json"
      },
      data: {
        voice_name: payload.voice_name,
        text_segment: payload.text,
        document_id: 0,
        language: payload.language || "auto",
        quality_options: {
          quality_profile: "balanced"
        }
      },
      timeout: 4
    });
    if (generationResp.statusCode && generationResp.statusCode >= 400) {
      return {
        ok: false,
        error: `generate_audio_http_${generationResp.statusCode}`
      };
    }
    const generationData = parseJsonPayload(generationResp.data || generationResp.text) || {};
    const jobId = Number(generationData.job_id || 0);
    if (!Number.isFinite(jobId) || jobId <= 0) {
      return { ok: false, error: "generate_audio_missing_job" };
    }
    try {
      const audioUrl = await resolveGeneratedAudioUrl(jobId);
      const played = await playCloudAudioUrl(audioUrl);
      if (!played) {
        return { ok: false, error: "generated_audio_play_failed" };
      }
      return { ok: true, audioUrl, jobId };
    } catch (error) {
      return {
        ok: false,
        error: String((error == null ? void 0 : error.message) || error || "generated_audio_failed"),
        jobId
      };
    }
  }
  async function speakTextCloud(text, settings) {
    var _a5, _b, _c, _d, _e, _f, _g, _h, _i;
    if (!http) return { ok: false, reason: "http_unavailable", message: "POLYSCRIPT: Cloud TTS unavailable (HTTP unavailable), using fallback" };
    const fail = (reason, message, extra = {}) => ({ ok: false, reason, message, ...extra });
    const token = await getValidPolyscriptToken();
    if (!token) return fail("missing_token", "POLYSCRIPT: Cloud TTS unavailable (not signed in), using fallback");
    const entitlements = await fetchEntitlementSnapshot(false);
    if (entitlements.ok && !isEntitlementFeatureEnabled(entitlements.data, "cloud_tts")) {
      return fail("upgrade_required", "POLYSCRIPT: Cloud voices are a Pro feature. Start a trial or upgrade on polyscript.app.", {
        upgradeRequired: true
      });
    }
    const startedAt = Date.now();
    const language = getAutoVoiceLangCode() || void 0;
    void postTelemetryEvent("tts.stream.started", {
      feature: "tts_stream",
      outcome: "started",
      properties: {
        source: "polyplugin",
        language: language || null,
        text_chars: String(text || "").length
      }
    });
    const voiceName = await resolveCloudVoiceForCurrentLang(settings);
    if (!voiceName) {
      void postTelemetryEvent("tts.stream.failed", {
        level: "error",
        feature: "tts_stream",
        outcome: "no_voice",
        properties: {
          source: "polyplugin",
          language: language || null
        }
      });
      return fail("no_voice", "POLYSCRIPT: Cloud TTS unavailable (no cloud voice for this language), using fallback");
    }
    const payload = {
      text,
      voice_name: voiceName,
      language,
      sample_rate: 24e3,
      frame_ms: 120,
      max_chunk_chars: 220,
      first_chunk_chars: 120,
      prefetch_chunks: 2
    };
    try {
      const sessionResp = await authedPost(`${polyscriptBaseUrl}/api/synthesis/stream/session`, {
        headers: {
          "Content-Type": "application/json"
        },
        data: payload,
        timeout: 3
      });
      if (sessionResp.statusCode && sessionResp.statusCode >= 400) {
        void postTelemetryEvent("tts.stream.failed", {
          level: "error",
          feature: "tts_stream",
          outcome: "session_http_error",
          properties: {
            source: "polyplugin",
            language: language || null,
            voice_name: voiceName,
            status: sessionResp.statusCode,
            elapsed_ms: Date.now() - startedAt
          }
        });
        return fail(
          "session_http_error",
          `POLYSCRIPT: Cloud TTS unavailable (session HTTP ${sessionResp.statusCode}), using fallback`,
          { statusCode: sessionResp.statusCode }
        );
      }
      const sessionData = parseJsonPayload(sessionResp.data || sessionResp.text) || {};
      const streamingToken = await getValidPolyscriptToken();
      const effectiveToken = streamingToken || token;
      if (typeof WebSocket === "undefined") {
        const nodeBridge2 = await tryCloudNodeWebSocketFallback(payload, effectiveToken);
        if (nodeBridge2.ok) {
          void postTelemetryEvent("tts.stream.success", {
            feature: "tts_stream",
            outcome: "success_node_ws_bridge",
            properties: {
              source: "polyplugin",
              language: language || null,
              voice_name: voiceName,
              elapsed_ms: Date.now() - startedAt
            }
          });
          return { ok: true, reason: "success_node_ws_bridge" };
        }
        const httpFallback = await tryCloudHttpAudioFallback(sessionData, effectiveToken);
        if (httpFallback.ok) {
          void postTelemetryEvent("tts.stream.success", {
            feature: "tts_stream",
            outcome: "success_http_fallback",
            properties: {
              source: "polyplugin",
              language: language || null,
              voice_name: voiceName,
              elapsed_ms: Date.now() - startedAt,
              candidate_url: httpFallback.candidate || null
            }
          });
          return { ok: true, reason: "success_http_fallback" };
        }
        const generatedFallback2 = await tryGeneratedAudioFallback(payload);
        if (generatedFallback2.ok) {
          void postTelemetryEvent("tts.stream.success", {
            feature: "tts_stream",
            outcome: "success_generated_audio_fallback",
            properties: {
              source: "polyplugin",
              language: language || null,
              voice_name: voiceName,
              elapsed_ms: Date.now() - startedAt,
              job_id: generatedFallback2.jobId || null
            }
          });
          return { ok: true, reason: "success_generated_audio_fallback" };
        }
        return fail(
          "websocket_unavailable",
          "POLYSCRIPT: Cloud TTS unavailable (cloud playback bridge and fallback audio failed), using fallback",
          {
            nodeBridgeError: nodeBridge2.error || "",
            error: httpFallback.error || "HTTP fallback failed.",
            generatedFallbackError: generatedFallback2.error || ""
          }
        );
      }
      const wsCandidates = buildCloudStreamWebsocketCandidates(streamingToken || token, sessionData);
      if (!wsCandidates.length) {
        return fail("stream_url_missing", "POLYSCRIPT: Cloud TTS unavailable (stream URL missing), using fallback");
      }
      const nodeBridge = await tryCloudNodeWebSocketFallback(payload, effectiveToken, wsCandidates);
      if (nodeBridge.ok) {
        void postTelemetryEvent("tts.stream.success", {
          feature: "tts_stream",
          outcome: "success_pcm_mpv",
          properties: {
            source: "polyplugin",
            language: language || null,
            voice_name: voiceName,
            first_pcm_ms: (_a5 = nodeBridge.firstPcmMs) != null ? _a5 : null,
            elapsed_ms: Date.now() - startedAt
          }
        });
        return { ok: true, reason: "success_pcm_mpv" };
      }
      const streamed = await streamCloudSynthesisToWavBase64(payload, effectiveToken, wsCandidates);
      const played = await playCloudAudioBase64(streamed.audioBase64);
      if (played) {
        void postTelemetryEvent("tts.stream.success", {
          feature: "tts_stream",
          outcome: "success",
          properties: {
            source: "polyplugin",
            language: language || null,
            voice_name: voiceName,
            ttfb_ms: (_c = (_b = streamed == null ? void 0 : streamed.metrics) == null ? void 0 : _b.ttfbMs) != null ? _c : null,
            elapsed_ms: (_e = (_d = streamed == null ? void 0 : streamed.metrics) == null ? void 0 : _d.elapsedMs) != null ? _e : Date.now() - startedAt,
            chunks: (_g = (_f = streamed == null ? void 0 : streamed.metrics) == null ? void 0 : _f.chunkCount) != null ? _g : null,
            audio_bytes: (_i = (_h = streamed == null ? void 0 : streamed.metrics) == null ? void 0 : _h.audioBytes) != null ? _i : null
          }
        });
        return { ok: true, reason: "success" };
      }
      const generatedFallback = await tryGeneratedAudioFallback(payload);
      if (generatedFallback.ok) {
        void postTelemetryEvent("tts.stream.success", {
          feature: "tts_stream",
          outcome: "success_generated_audio_fallback",
          properties: {
            source: "polyplugin",
            language: language || null,
            voice_name: voiceName,
            elapsed_ms: Date.now() - startedAt,
            job_id: generatedFallback.jobId || null
          }
        });
        return { ok: true, reason: "success_generated_audio_fallback" };
      }
      void postTelemetryEvent("tts.stream.failed", {
        level: "error",
        feature: "tts_stream",
        outcome: "playback_failed",
        properties: {
          source: "polyplugin",
          language: language || null,
          voice_name: voiceName,
          elapsed_ms: Date.now() - startedAt,
          generated_fallback_error: generatedFallback.error || null
        }
      });
      return fail("playback_failed", "POLYSCRIPT: Cloud TTS unavailable (audio playback failed), using fallback");
    } catch (sessionError) {
      const detailRaw = String((sessionError == null ? void 0 : sessionError.message) || sessionError || "unknown");
      const detail = detailRaw.replace(/\s+/g, " ").trim();
      const compactDetail = detail.length > 110 ? `${detail.slice(0, 107)}...` : detail;
      const isStreamError = /cloud stream|cloud websocket|websocket|stream/i.test(detail.toLowerCase());
      const outcome = isStreamError ? "stream_error" : "session_error";
      void postTelemetryEvent("tts.stream.failed", {
        level: "error",
        feature: "tts_stream",
        outcome,
        properties: {
          source: "polyplugin",
          language: language || null,
          voice_name: voiceName,
          elapsed_ms: Date.now() - startedAt,
          message: detail
        }
      });
      console.log(`POLYSCRIPT: Cloud TTS ${outcome}: ${detail}`);
      const generatedFallback = await tryGeneratedAudioFallback(payload);
      if (generatedFallback.ok) {
        void postTelemetryEvent("tts.stream.success", {
          feature: "tts_stream",
          outcome: "success_generated_audio_fallback",
          properties: {
            source: "polyplugin",
            language: language || null,
            voice_name: voiceName,
            elapsed_ms: Date.now() - startedAt,
            job_id: generatedFallback.jobId || null,
            stream_error: detail
          }
        });
        return { ok: true, reason: "success_generated_audio_fallback" };
      }
      return fail(
        outcome,
        `POLYSCRIPT: Cloud TTS unavailable (${outcome === "stream_error" ? "stream" : "session"}: ${compactDetail}), using fallback`,
        { error: detail, generatedFallbackError: generatedFallback.error || "" }
      );
    }
  }
  function stopSpeaking() {
    if (!(utils == null ? void 0 : utils.exec)) return;
    try {
      utils.exec("/usr/bin/killall", ["say"]);
    } catch {
    }
    try {
      utils.exec("/usr/bin/killall", ["afplay"]);
    } catch {
    }
    if (activeCloudPcmBridgePidPath) {
      const pidPath = activeCloudPcmBridgePidPath;
      activeCloudPcmBridgePidPath = "";
      try {
        utils.exec("/bin/sh", ["-c", `if [ -f ${shellQuote(pidPath)} ]; then /bin/kill -TERM "$(/bin/cat ${shellQuote(pidPath)})" 2>/dev/null || true; fi; /bin/rm -f ${shellQuote(pidPath)}`]);
      } catch {
      }
    }
    try {
      const settings = getTtsSettings();
      if (settings.engine === "native") {
        safeHttpPost(`${settings.nativeBaseUrl}/stop`, { headers: { "Content-Type": "application/json" }, data: {} });
      }
    } catch {
    }
  }
  async function speakText(text) {
    let settings = getTtsSettings();
    const clean = String(text || "").trim();
    if (!settings.enabled || !clean) return;
    const ttsLang = getTtsLanguageContext();
    if (!ttsLang.langCode) {
      maybeShowTtsUnsupportedNotice(ttsLang);
      return;
    }
    if (ttsLang.substitution) {
      maybeShowTtsSubstitutionNotice(ttsLang);
    }
    if (!cachedVoices.length) {
      await refreshVoiceList(false);
    }
    if ((settings.nativeHelperPath || nativeVoices.length) && !nativeVoices.length) {
      await refreshNativeVoices(false);
    }
    if (settings.engine === "cloud") {
      const cloudResult = await speakTextCloud(clean, settings);
      if (cloudResult == null ? void 0 : cloudResult.ok) return;
      if (!settings.cloudFallback) {
        if (cloudResult == null ? void 0 : cloudResult.message) {
          core.osd(cloudResult.message, 2200);
        }
        return;
      }
      if (cloudResult == null ? void 0 : cloudResult.message) {
        const now = Date.now();
        if (now - lastCloudTtsDisabledOsdAt > 5e3) {
          lastCloudTtsDisabledOsdAt = now;
          core.osd(cloudResult.message, 2200);
        }
      }
      const nativeFallbackSettings = normalizeTtsSettings({
        ...settings,
        engine: "native",
        autoVoice: true,
        voice: ""
      });
      const preferPersonalFallback = nativeFallbackSettings.preferPersonal || hasPersonalVoiceForLanguage(ttsLang.langCode);
      const nativeFallbackOk = await speakTextNative(clean, nativeFallbackSettings, {
        language: ttsLang.langCode,
        forcePersonal: preferPersonalFallback,
        ignoreMappedVoice: true
      });
      if (nativeFallbackOk) return;
      settings = normalizeTtsSettings({ ...nativeFallbackSettings, engine: "say", autoVoice: true });
    } else if (settings.engine === "native") {
      const nativeOk = await speakTextNative(clean, settings, {
        language: ttsLang.langCode
      });
      if (nativeOk) return;
      settings = normalizeTtsSettings({ ...settings, engine: "say", autoVoice: true });
    }
    const resolvedVoice = resolveTtsVoiceForCurrentLang();
    const autoSystemVoice = settings.autoVoice ? pickVoiceForLang(ttsLang.langCode) : "";
    if (!resolvedVoice && !autoSystemVoice) {
      maybeShowTtsUnsupportedNotice(ttsLang);
      return;
    }
    if (!(utils == null ? void 0 : utils.exec)) return;
    if (ttsActive) {
      ttsQueued = clean;
      stopSpeaking();
      return;
    }
    ttsActive = true;
    try {
      if (ttsDebugEnabledCache) {
        core.osd(`POLYSCRIPT: Speaking "${clean.slice(0, 24)}"`, 1200);
      }
      const args = [];
      const selectedVoice = resolvedVoice || autoSystemVoice;
      if (selectedVoice) {
        args.push("-v", selectedVoice);
      }
      if (settings.rate) {
        args.push("-r", String(settings.rate));
      }
      args.push(clean);
      const result = await utils.exec("/usr/bin/say", args);
      if (result == null ? void 0 : result.stderr) {
        core.osd(`POLYSCRIPT: TTS error ${String(result.stderr).slice(0, 80)}`, 2e3);
      }
    } catch (e) {
      core.osd(`POLYSCRIPT: TTS failed (${e.message || e})`, 2e3);
    } finally {
      ttsActive = false;
      if (ttsQueued) {
        const next = ttsQueued;
        ttsQueued = null;
        speakText(next);
      }
    }
  }
  async function speakTextNative(text, settings, options = {}) {
    if (!http) return false;
    const useMappedVoice = !(options == null ? void 0 : options.ignoreMappedVoice);
    const map = getTtsVoiceMap();
    const key = getVoicePreferenceKey();
    const mappedVoice = useMappedVoice && key ? String(map[key] || "").trim() : "";
    const forcedLangCode = normalizeLangCode((options == null ? void 0 : options.language) || "");
    const langCode = forcedLangCode || getAutoVoiceLangCode();
    const forcePersonal = !!(options == null ? void 0 : options.forcePersonal);
    const personalRequested = forcePersonal || mappedVoice === PERSONAL_VOICE_TOKEN;
    let voice = forcePersonal ? PERSONAL_VOICE_TOKEN : mappedVoice || settings.voice || "";
    if (personalRequested) {
      voice = PERSONAL_VOICE_TOKEN;
    } else if (settings.autoVoice && !voice && nativeVoices.length) {
      voice = pickNativeVoiceForLang(langCode, settings.preferPersonal);
    }
    const payload = {
      text,
      voice: voice || void 0,
      language: langCode || void 0,
      rate: settings.rate || void 0,
      preferPersonal: personalRequested ? true : settings.preferPersonal
    };
    const endpoint = settings.nativeEngine === "nss" ? "speak-ns" : "speak";
    const url = `${settings.nativeBaseUrl}/${endpoint}`;
    if ((utils == null ? void 0 : utils.exec) && file) {
      if (settings.nativeAutoStart) {
        await ensureNativeHelperReady();
      }
      const tmpPath = `/tmp/polyscript_tts_${Date.now()}_${Math.floor(Math.random() * 1e6)}.json`;
      try {
        file.write(tmpPath, JSON.stringify(payload));
        const cmd = `curl -s --max-time 2 -X POST ${shellQuote(url)} -H 'Content-Type: application/json' --data-binary @${shellQuote(tmpPath)} >/dev/null 2>&1; rm -f ${shellQuote(tmpPath)}`;
        await utils.exec("/bin/sh", ["-c", `${cmd} &`]);
        return true;
      } catch {
      }
    }
    try {
      const resp = await safeHttpPost(url, {
        headers: { "Content-Type": "application/json" },
        data: payload,
        timeout: 2
      });
      if (resp.statusCode && resp.statusCode >= 400) return false;
      return true;
    } catch {
      return false;
    }
  }
  function handleOverlaySpeak(payload) {
    if (!payload || typeof payload !== "object") return;
    const { kind, text } = payload;
    const settings = getTtsSettings();
    if (!settings.enabled) return;
    if (kind === "word" && !settings.wordClick) return;
    if (kind === "line" && !settings.lineClick) return;
    const speakable = getSpeakableText(text);
    if (!speakable) return;
    if (ttsDebugEnabledCache) {
      core.osd(`POLYSCRIPT: Speak ${kind}: ${speakable.slice(0, 24)}`, 1200);
    }
    speakText(speakable);
  }
  function getSentenceSettings() {
    return { ...sentenceSettingsCache };
  }
  function getPreferredSpokenSubtitleText(options = {}) {
    const allowSourceFallback = options.allowSourceFallback !== false;
    const rendered = getSpeakableText(lastRenderedText || "");
    if (rendered) return rendered;
    if (allowSourceFallback) {
      const source = getSpeakableText(lastSubtitleText || "");
      if (source) return source;
    }
    return "";
  }
  function clearSentenceAutoResume(resetPauseState = true) {
    if (sentenceResumeTimer) {
      clearTimeout(sentenceResumeTimer);
      sentenceResumeTimer = null;
    }
    if (resetPauseState) {
      sentencePausedByPlugin = false;
    }
  }
  async function handleSentencePause(entry, index) {
    if (!sentenceMode) return;
    if (index === lastPausedSentenceIndex) return;
    lastPausedSentenceIndex = index;
    sentencePauseToken += 1;
    const token = sentencePauseToken;
    sentencePausedByPlugin = true;
    core.pause();
    const settings = getSentenceSettings();
    if (settings.ttsOnPause) {
      const prefersLlmTarget = shouldUseLlmTranslation(getEffectiveTargetLang());
      const speakTextValue = getSpeakableText((entry == null ? void 0 : entry.content) || "") || getPreferredSpokenSubtitleText({ allowSourceFallback: !prefersLlmTarget });
      if (speakTextValue) {
        await speakText(speakTextValue);
      }
    }
    if (!settings.autoResume) return;
    clearSentenceAutoResume(false);
    const delayMs = Math.max(0, settings.delay * 1e3);
    sentenceResumeTimer = setTimeout(() => {
      var _a5;
      if (token !== sentencePauseToken) return;
      if (!sentenceMode) return;
      if (!sentencePausedByPlugin) return;
      if (!mpv.getFlag("pause")) {
        sentencePausedByPlugin = false;
        return;
      }
      (_a5 = core.resume) == null ? void 0 : _a5.call(core);
      sentencePausedByPlugin = false;
    }, delayMs);
  }
  function setPolyscriptEnabled(nextEnabled) {
    var _a5, _b, _c, _d, _e, _f;
    polyscriptEnabled = !!nextEnabled;
    (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "polyscriptEnabled", polyscriptEnabled);
    (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
    if (!polyscriptEnabled) {
      usingFullFileTranslation = false;
      subtitleEntries = null;
      lastSentenceIndex = -1;
      lastSubtitleText = "";
      lastOriginalText = "";
      lastRenderedText = "";
      subtitleChangeSerial = 0;
      pendingAutoSpeakSerial = 0;
      lastAutoSpokenSerial = 0;
      currentTranslateJobId += 1;
      clearSubtitleOverlay();
      try {
        if (lastNativeSubId != null) {
          setPrimarySubtitleTrack(lastNativeSubId);
        }
        mpv.set("secondary-sid", "no");
      } catch {
      }
      syncNativeSubtitleVisibility();
      try {
        (_c = overlay == null ? void 0 : overlay.setOpacity) == null ? void 0 : _c.call(overlay, 0);
        (_d = overlay == null ? void 0 : overlay.hide) == null ? void 0 : _d.call(overlay);
      } catch {
      }
    } else {
      ensureOverlayLoaded();
      (_e = overlay == null ? void 0 : overlay.show) == null ? void 0 : _e.call(overlay);
      (_f = overlay == null ? void 0 : overlay.setOpacity) == null ? void 0 : _f.call(overlay, 1);
      syncNativeSubtitleVisibility();
      translateCurrentSubtitleFile();
    }
    core.osd(`POLYSCRIPT: Subtitles ${polyscriptEnabled ? "On" : "Off"}`, 1500);
    buildMenu();
  }
  function refreshSidebarVoiceData(force = false) {
    if (sidebarVoiceRefreshPromise) return sidebarVoiceRefreshPromise;
    const now = Date.now();
    if (!force && now - sidebarVoiceRefreshAt < SIDEBAR_VOICE_REFRESH_COOLDOWN_MS) {
      return Promise.resolve();
    }
    sidebarVoiceRefreshPromise = Promise.allSettled([
      refreshVoiceList(force),
      refreshNativeVoices(force),
      fetchCloudVoices(force)
    ]).then(() => {
      sidebarVoiceRefreshAt = Date.now();
      emitSidebarSettings({ skipAutoAiRefresh: true, skipVoiceRefresh: true });
    }).catch(() => {
    }).finally(() => {
      sidebarVoiceRefreshPromise = null;
    });
    return sidebarVoiceRefreshPromise;
  }
  function buildSidebarSettings() {
    const appearance = getAppearanceSettings();
    const sentenceSettings = getSentenceSettings();
    const aiStatus = buildAiStatusSummary();
    return {
      targetLang,
      secondaryTargetLang,
      translationProvider,
      llmMode,
      llmCustomTarget,
      llmMetaPrompt,
      llmModel,
      llmTemperature,
      llmMaxTokens,
      sentenceMode,
      sentenceAutoResume: sentenceSettings.autoResume,
      sentenceAutoResumeDelay: sentenceSettings.delay,
      sentenceTtsOnPause: sentenceSettings.ttsOnPause,
      polyscriptEnabled,
      appearance,
      segmentationEnabled: isSegmentationEnabled(),
      showSourceSubtitles,
      showOriginalTranscript,
      autoArrangeSubs: autoArrangeSubsSetting,
      primarySubPosition: primarySubPositionSetting,
      secondarySubPosition: secondarySubPositionSetting,
      tts: getTtsSettings(),
      voiceSelector: buildVoiceSelectorState(),
      overlayPlacements: OVERLAY_PLACEMENTS,
      llmModes: LLM_MODES,
      googleLangs: GOOGLE_TRANSLATE_LANGS,
      llmTargetPresets: LLM_TARGET_PRESETS,
      isLoggedIn: !!polyscriptToken,
      loginEmail: getSavedLoginEmail(),
      aiStatus,
      authFlow: {
        ...authFlowState,
        active: AUTH_FLOW_ACTIVE_PHASES.has(authFlowState.phase)
      }
    };
  }
  function sendSidebarMessage(name, data) {
    try {
      if (sidebar && typeof sidebar.postMessage === "function") {
        sidebar.postMessage(name, data);
        return true;
      }
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: sidebar sendMessage failed: ${e.message}`);
    }
    return false;
  }
  function emitSidebarSettings(options = {}) {
    const sent = sendSidebarMessage("ps:settings", buildSidebarSettings());
    if (sent && !(options == null ? void 0 : options.skipVoiceRefresh)) {
      void refreshSidebarVoiceData(false);
    }
    if (!(options == null ? void 0 : options.skipAutoAiRefresh)) {
      maybeAutoRefreshAiStatus(false);
    }
  }
  function applySidebarLanguageDrafts(payload = {}) {
    var _a5, _b, _c;
    let changed = false;
    let targetChanged = false;
    const nextCustomTarget = typeof payload.llmCustomTarget === "string" ? String(payload.llmCustomTarget || "").trim() : null;
    const nextMetaPrompt = typeof payload.llmMetaPrompt === "string" ? String(payload.llmMetaPrompt || "") : null;
    if (nextCustomTarget != null && nextCustomTarget !== llmCustomTarget) {
      llmCustomTarget = nextCustomTarget;
      (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "llmCustomTarget", llmCustomTarget);
      changed = true;
      targetChanged = true;
    }
    if (nextMetaPrompt != null && nextMetaPrompt !== llmMetaPrompt) {
      llmMetaPrompt = nextMetaPrompt;
      (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "llmMetaPrompt", llmMetaPrompt);
      changed = true;
    }
    if (changed) {
      (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
    }
    if (targetChanged) {
      void refreshSidebarVoiceData(true);
    }
    return changed;
  }
  function applySidebarSetting(key, value) {
    var _a5, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K, _L, _M, _N, _O, _P, _Q, _R, _S, _T, _U, _V, _W, _X, _Y, _Z, __, _$, _aa, _ba, _ca, _da, _ea, _fa;
    switch (key) {
      case "targetLang":
        setTargetLang(value);
        void refreshSidebarVoiceData(true);
        return;
      case "secondaryTargetLang":
        secondaryTargetLang = String(value || "").trim();
        (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "secondaryTargetLang", secondaryTargetLang);
        (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
        clearSecondaryTranslationCache();
        if (lastRenderedText) {
          scheduleRender(lastRenderedText, {
            sourceText: getCachedSecondarySubtitleText(lastOriginalSourceText || lastOriginalText, lastRenderedText),
            cueToken: subLastDisplayedCueToken
          });
        }
        emitSidebarSettings({ skipAutoAiRefresh: true });
        buildMenu();
        return;
      case "translationProvider":
        translationProvider = normalizeTranslationProvider(value);
        (_c = preferences == null ? void 0 : preferences.set) == null ? void 0 : _c.call(preferences, "translationProvider", translationProvider);
        (_d = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _d.call(preferences);
        clearTranslationCaches();
        usingFullFileTranslation = false;
        subtitleEntries = null;
        lastSentenceIndex = -1;
        translateCurrentSubtitleFile();
        buildMenu();
        if (shouldUseLlmTranslation(getEffectiveTargetLang())) {
          maybeAutoRefreshAiStatus(true);
        }
        return;
      case "llmMode":
        if (LLM_MODES[value]) {
          llmMode = value;
          (_e = preferences == null ? void 0 : preferences.set) == null ? void 0 : _e.call(preferences, "llmMode", llmMode);
          (_f = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _f.call(preferences);
          clearTranslationCaches();
          usingFullFileTranslation = false;
          subtitleEntries = null;
          lastSentenceIndex = -1;
          translateCurrentSubtitleFile();
          buildMenu();
        }
        return;
      case "llmCustomTarget":
        setLlmTargetLang(value || "");
        void refreshSidebarVoiceData(true);
        return;
      case "llmMetaPrompt":
        llmMetaPrompt = String(value || "");
        (_g = preferences == null ? void 0 : preferences.set) == null ? void 0 : _g.call(preferences, "llmMetaPrompt", llmMetaPrompt);
        (_h = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _h.call(preferences);
        return;
      case "llmModel":
        llmModel = String(value || llmModel);
        (_i = preferences == null ? void 0 : preferences.set) == null ? void 0 : _i.call(preferences, "llmModel", llmModel);
        (_j = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _j.call(preferences);
        return;
      case "llmTemperature": {
        const num = Number(value);
        if (!Number.isNaN(num)) {
          llmTemperature = Math.max(0, Math.min(1, num));
          (_k = preferences == null ? void 0 : preferences.set) == null ? void 0 : _k.call(preferences, "llmTemperature", llmTemperature);
          (_l = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _l.call(preferences);
        }
        return;
      }
      case "llmMaxTokens": {
        const num = Number(value);
        if (!Number.isNaN(num)) {
          llmMaxTokens = Math.max(256, num);
          (_m = preferences == null ? void 0 : preferences.set) == null ? void 0 : _m.call(preferences, "llmMaxTokens", llmMaxTokens);
          (_n = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _n.call(preferences);
        }
        return;
      }
      case "sentenceMode":
        if (value) {
          ensureSentenceEntries().then((ok) => {
            var _a6, _b2;
            if (!ok) {
              sentenceLiveMode = true;
              sentenceLiveIndex = 0;
              sentenceLivePendingAccept = false;
              core.osd("POLYSCRIPT: Sentence mode using live timing", 2e3);
            }
            sentenceMode = true;
            (_a6 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a6.call(preferences, "sentenceMode", true);
            (_b2 = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b2.call(preferences);
            lastSentenceIndex = -1;
            lastPausedSentenceIndex = -1;
            clearSentenceAutoResume();
            buildMenu();
            emitSidebarSettings();
          });
          return;
        }
        sentenceMode = false;
        sentenceLiveMode = false;
        sentenceLivePendingAccept = false;
        (_o = preferences == null ? void 0 : preferences.set) == null ? void 0 : _o.call(preferences, "sentenceMode", false);
        (_p = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _p.call(preferences);
        clearSentenceAutoResume();
        buildMenu();
        return;
      case "sentenceAutoResume":
        (_q = preferences == null ? void 0 : preferences.set) == null ? void 0 : _q.call(preferences, "sentenceAutoResume", coerceBoolean(value, false));
        (_r = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _r.call(preferences);
        return;
      case "sentenceAutoResumeDelay": {
        const num = Number(value);
        if (!Number.isNaN(num)) {
          (_s = preferences == null ? void 0 : preferences.set) == null ? void 0 : _s.call(preferences, "sentenceAutoResumeDelay", Math.max(0, Math.min(15, num)));
          (_t = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _t.call(preferences);
        }
        return;
      }
      case "sentenceTtsOnPause":
        (_u = preferences == null ? void 0 : preferences.set) == null ? void 0 : _u.call(preferences, "sentenceTtsOnPause", coerceBoolean(value, false));
        (_v = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _v.call(preferences);
        return;
      case "loginEmail":
        saveLoginEmail(value || "");
        return;
      case "polyscriptEnabled":
        setPolyscriptEnabled(coerceBoolean(value, true));
        return;
      case "overlayDock":
        setAppearanceSetting("overlayDock", value === "top" ? "top" : "bottom");
        return;
      case "overlayPlacement":
        if (OVERLAY_PLACEMENTS[value]) {
          setAppearanceSetting("overlayPlacement", value);
        }
        return;
      case "overlayCustomOffset": {
        const num = Number(value);
        if (!Number.isNaN(num)) {
          setAppearanceSetting("overlayCustomOffset", Math.max(0, Math.min(400, num)));
        }
        return;
      }
      case "fontSize":
        if (FONT_SIZE_PRESETS[value]) {
          setAppearanceSetting("overlayFontSize", value);
        }
        return;
      case "overlayBgOpacity": {
        const num = Number(value);
        if (!Number.isNaN(num)) {
          setAppearanceSetting("overlayBgOpacity", Math.max(0, Math.min(1, num)));
        }
        return;
      }
      case "showTransliteration":
        setAppearanceSetting("showTransliteration", coerceBoolean(value, true));
        return;
      case "segmentationEnabled":
        segmentationEnabledSetting = coerceBoolean(value, segmentationEnabledSetting);
        (_w = preferences == null ? void 0 : preferences.set) == null ? void 0 : _w.call(preferences, "segmentationEnabled", segmentationEnabledSetting);
        (_x = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _x.call(preferences);
        if (lastRenderedText) scheduleRender(lastRenderedText);
        return;
      case "hideNativeSubtitleRendering":
        hideNativeSubtitleRendering = true;
        (_y = preferences == null ? void 0 : preferences.set) == null ? void 0 : _y.call(preferences, "hideNativeSubtitleRendering", true);
        (_z = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _z.call(preferences);
        syncNativeSubtitleVisibility();
        buildMenu();
        return;
      case "showSourceSubtitles":
        showSourceSubtitles = coerceBoolean(value, showSourceSubtitles);
        (_A = preferences == null ? void 0 : preferences.set) == null ? void 0 : _A.call(preferences, "showSourceSubtitles", showSourceSubtitles);
        (_B = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _B.call(preferences);
        syncNativeSubtitleVisibility();
        if (lastRenderedText) {
          scheduleRender(lastRenderedText, {
            sourceText: showSourceSubtitles ? lastOriginalSourceText || lastSourceOverlayText : "",
            cueToken: subLastDisplayedCueToken
          });
        }
        emitSidebarSettings({ skipAutoAiRefresh: true });
        buildMenu();
        return;
      case "showOriginalTranscript":
        showOriginalTranscript = coerceBoolean(value, showOriginalTranscript);
        (_C = preferences == null ? void 0 : preferences.set) == null ? void 0 : _C.call(preferences, "showOriginalTranscript", showOriginalTranscript);
        (_D = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _D.call(preferences);
        emitSidebarSettings({ skipAutoAiRefresh: true });
        return;
      case "autoArrangeSubs":
        autoArrangeSubsSetting = coerceBoolean(value, autoArrangeSubsSetting);
        (_E = preferences == null ? void 0 : preferences.set) == null ? void 0 : _E.call(preferences, "autoArrangeSubs", autoArrangeSubsSetting);
        (_F = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _F.call(preferences);
        applySubtitleLayout();
        return;
      case "primarySubPosition":
        primarySubPositionSetting = value === "top" ? "top" : "bottom";
        (_G = preferences == null ? void 0 : preferences.set) == null ? void 0 : _G.call(preferences, "primarySubPosition", value === "top" ? "top" : "bottom");
        (_H = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _H.call(preferences);
        applySubtitleLayout();
        return;
      case "secondarySubPosition":
        secondarySubPositionSetting = value === "top" ? "top" : "bottom";
        (_I = preferences == null ? void 0 : preferences.set) == null ? void 0 : _I.call(preferences, "secondarySubPosition", value === "top" ? "top" : "bottom");
        (_J = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _J.call(preferences);
        applySubtitleLayout();
        return;
      case "ttsEnabled":
        (_K = preferences == null ? void 0 : preferences.set) == null ? void 0 : _K.call(preferences, "ttsEnabled", coerceBoolean(value, true));
        (_L = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _L.call(preferences);
        return;
      case "ttsOnWordClick":
        (_M = preferences == null ? void 0 : preferences.set) == null ? void 0 : _M.call(preferences, "ttsOnWordClick", coerceBoolean(value, true));
        (_N = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _N.call(preferences);
        return;
      case "ttsOnLineClick":
        (_O = preferences == null ? void 0 : preferences.set) == null ? void 0 : _O.call(preferences, "ttsOnLineClick", coerceBoolean(value, true));
        (_P = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _P.call(preferences);
        return;
      case "ttsRate": {
        const num = Number(value);
        if (!Number.isNaN(num)) {
          (_Q = preferences == null ? void 0 : preferences.set) == null ? void 0 : _Q.call(preferences, "ttsRate", Math.max(100, Math.min(400, num)));
          (_R = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _R.call(preferences);
        }
        return;
      }
      case "ttsVoice":
        (_S = preferences == null ? void 0 : preferences.set) == null ? void 0 : _S.call(preferences, "ttsVoice", String(value || ""));
        setMappedVoiceForCurrentTarget(String(value || ""));
        (_T = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _T.call(preferences);
        return;
      case "ttsVoiceSelector":
        applyVoiceSelectorChoice(value);
        return;
      case "ttsAutoVoice":
        (_U = preferences == null ? void 0 : preferences.set) == null ? void 0 : _U.call(preferences, "ttsAutoVoice", coerceBoolean(value, false));
        (_V = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _V.call(preferences);
        return;
      case "ttsEngine":
        (_W = preferences == null ? void 0 : preferences.set) == null ? void 0 : _W.call(preferences, "ttsEngine", value === "native" ? "native" : value === "cloud" ? "cloud" : "say");
        (_X = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _X.call(preferences);
        buildMenu();
        return;
      case "ttsNativeBaseUrl":
        (_Y = preferences == null ? void 0 : preferences.set) == null ? void 0 : _Y.call(preferences, "ttsNativeBaseUrl", normalizeServiceBaseUrl(value, DEFAULT_NATIVE_BASE_URL));
        (_Z = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _Z.call(preferences);
        return;
      case "ttsNativeHelperPath":
        (__ = preferences == null ? void 0 : preferences.set) == null ? void 0 : __.call(preferences, "ttsNativeHelperPath", String(value || "").trim());
        (_$ = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _$.call(preferences);
        return;
      case "ttsNativeAutoStart":
        (_aa = preferences == null ? void 0 : preferences.set) == null ? void 0 : _aa.call(preferences, "ttsNativeAutoStart", coerceBoolean(value, true));
        (_ba = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _ba.call(preferences);
        return;
      case "ttsPreferPersonal":
        (_ca = preferences == null ? void 0 : preferences.set) == null ? void 0 : _ca.call(preferences, "ttsPreferPersonal", coerceBoolean(value, true));
        (_da = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _da.call(preferences);
        return;
      case "ttsNativeEngine":
        (_ea = preferences == null ? void 0 : preferences.set) == null ? void 0 : _ea.call(preferences, "ttsNativeEngine", value === "av" ? "av" : "nss");
        (_fa = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _fa.call(preferences);
        nativeVoices = [];
        nativeVoicesAt = 0;
        buildMenu();
        return;
      default:
        return;
    }
  }
  async function reopenDeviceLoginApprovalLink() {
    const verifyUrl = String(deviceLoginVerificationUrl || "").trim();
    if (!verifyUrl) {
      core.osd("POLYSCRIPT: No pending approval link", 1800);
      return;
    }
    const opened = await openUrlExternal(verifyUrl);
    if (opened) {
      core.osd("POLYSCRIPT: Opened approval link", 1800);
      if (AUTH_FLOW_ACTIVE_PHASES.has(authFlowState.phase)) {
        setAuthFlowState({
          phase: "awaiting_approval",
          message: "Approve sign-in in your browser or email.",
          verificationUrl: verifyUrl
        });
      }
      return;
    }
    core.osd("POLYSCRIPT: Could not open approval link", 2200);
  }
  async function startDeviceLogin(options = {}) {
    stopDeviceLoginFlow();
    setAuthFlowState({ phase: "starting", message: "Starting secure sign-in...", verificationUrl: "" });
    const explicitEmail = String((options == null ? void 0 : options.email) || "").trim();
    const savedEmail = getSavedLoginEmail();
    const promptDefault = explicitEmail || savedEmail;
    const skipPrompt = !!(options == null ? void 0 : options.skipPrompt);
    const canPrompt = typeof (utils == null ? void 0 : utils.prompt) === "function";
    let email = explicitEmail;
    if (!email) {
      if ((skipPrompt || !canPrompt) && promptDefault) {
        email = promptDefault;
      } else if (canPrompt) {
        const prompted = utils.prompt("Polyscript email for device login", promptDefault);
        if (!prompted) {
          setAuthFlowState({ phase: "idle", message: "", verificationUrl: "" });
          return;
        }
        email = String(prompted).trim();
      } else {
        setAuthFlowState({
          phase: "error",
          message: "Cannot prompt for email in this environment.",
          verificationUrl: ""
        });
        core.osd("POLYSCRIPT: Please enter your sign-in email in the sidebar.", 2500);
        return;
      }
    }
    if (!email) {
      setAuthFlowState({ phase: "error", message: "Please enter your email to sign in.", verificationUrl: "" });
      core.osd("POLYSCRIPT: Please enter your email to sign in.", 2e3);
      return;
    }
    saveLoginEmail(email);
    aiStatusState = {
      checking: true,
      available: null,
      statusCode: 0,
      reason: "pending",
      checkedAt: 0
    };
    emitSidebarSettings({ skipAutoAiRefresh: true });
    try {
      const resp = await safeHttpPost(`${polyscriptBaseUrl}/api/auth/device-code`, {
        headers: { "Content-Type": "application/json" },
        data: { email }
      });
      if (resp.statusCode && resp.statusCode >= 400) {
        const message = `Device login failed (HTTP ${resp.statusCode}).`;
        setAuthFlowState({ phase: "error", message, verificationUrl: "" });
        core.osd(`POLYSCRIPT: ${message}`, 2500);
        return;
      }
      const data = parseJsonPayload(resp.data || resp.text) || {};
      const immediateToken = extractAccessToken(data);
      console.log(`POLYSCRIPT: Device-code response received (immediateToken=${!!immediateToken})`);
      if (immediateToken) {
        setPolyscriptToken(immediateToken);
        core.osd("POLYSCRIPT: Signed in", 1500);
        emitSidebarSettings({ skipAutoAiRefresh: true });
        maybeAutoRefreshAiStatus(true);
        if (shouldUseLlmTranslation(getEffectiveTargetLang())) {
          clearTranslationCaches();
          usingFullFileTranslation = false;
          subtitleEntries = null;
          lastSentenceIndex = -1;
          currentTranslateJobId += 1;
          translateCurrentSubtitleFile();
        }
        buildMenu();
        return;
      }
      const deviceId = extractDeviceId(data);
      const userCode = extractUserCode(data);
      const verificationUrl = extractVerificationUrl(data);
      console.log(`POLYSCRIPT: Device-code parsed (deviceId=${deviceId ? "present" : "missing"})`);
      if (!deviceId) {
        setAuthFlowState({ phase: "error", message: "Device sign-in link unavailable. Try again.", verificationUrl: "" });
        core.osd("POLYSCRIPT: Device login failed", 2e3);
        aiStatusState = {
          checking: false,
          available: false,
          statusCode: 0,
          reason: "request_error",
          checkedAt: Date.now()
        };
        emitSidebarSettings({ skipAutoAiRefresh: true });
        return;
      }
      deviceLoginDeviceId = deviceId;
      const verifyUrl = normalizeDeviceVerificationUrl(verificationUrl, deviceLoginDeviceId, userCode);
      deviceLoginVerificationUrl = verifyUrl || "";
      if (verifyUrl) {
        const opened = await openUrlExternal(verifyUrl);
        if (opened) {
          core.osd("POLYSCRIPT: Approve sign-in in your browser", 2500);
        } else {
          core.osd("POLYSCRIPT: Check email to approve login", 3e3);
        }
      } else {
        core.osd("POLYSCRIPT: Check email to approve login", 3e3);
      }
      setAuthFlowState({
        phase: "awaiting_approval",
        message: "Approve sign-in in your browser or email.",
        verificationUrl: deviceLoginVerificationUrl
      });
      const started = Date.now();
      let lastExchangeAttemptAt = 0;
      pumpDeviceLoginIntervalMs = 2500;
      pumpDeviceLoginDueAt = Date.now() + 2500;
      deviceLoginTimer = "pump";
      pumpDeviceLoginTask = (async () => {
        if (!deviceLoginDeviceId || deviceLoginPollInFlight) return;
        deviceLoginPollInFlight = true;
        try {
          const status = await safeHttpGet(
            `${polyscriptBaseUrl}/api/auth/device/status?device_id=${encodeURIComponent(deviceLoginDeviceId)}`
          );
          const statusCode = Number((status == null ? void 0 : status.statusCode) || 0);
          if (statusCode === 401 || statusCode === 404 || statusCode === 410) {
            stopDeviceLoginFlow({ keepVerificationUrl: true });
            const message = statusCode === 401 ? "Device login expired. Start again." : "Device login no longer available. Start again.";
            setAuthFlowState({
              phase: "error",
              message,
              verificationUrl: deviceLoginVerificationUrl
            });
            core.osd(`POLYSCRIPT: ${message}`, 2200);
            aiStatusState = {
              checking: false,
              available: false,
              statusCode,
              reason: statusCode === 401 ? "missing_token" : "http_error",
              checkedAt: Date.now()
            };
            emitSidebarSettings({ skipAutoAiRefresh: true });
            return;
          }
          if (statusCode >= 400) {
            return;
          }
          const sdata = parseJsonPayload(status.data || status.text) || {};
          const authorized = extractDeviceAuthorized(sdata);
          let accessToken = extractAccessToken(sdata);
          if (!accessToken && authorized && Date.now() - lastExchangeAttemptAt > 8e3) {
            lastExchangeAttemptAt = Date.now();
            accessToken = await exchangeDeviceAccessToken(deviceLoginDeviceId);
            if (!accessToken) {
              console.log("POLYSCRIPT: Device authorized but token exchange returned empty token.");
            }
          }
          if (accessToken) {
            setPolyscriptToken(accessToken);
            core.osd("POLYSCRIPT: Signed in", 1500);
            emitSidebarSettings({ skipAutoAiRefresh: true });
            maybeAutoRefreshAiStatus(true);
            if (shouldUseLlmTranslation(getEffectiveTargetLang())) {
              clearTranslationCaches();
              usingFullFileTranslation = false;
              subtitleEntries = null;
              lastSentenceIndex = -1;
              currentTranslateJobId += 1;
              translateCurrentSubtitleFile();
            }
            buildMenu();
            return;
          }
          const loginError = String(sdata.error || getNestedValue(sdata, ["data", "error"]) || "").toLowerCase();
          if (loginError === "expired") {
            stopDeviceLoginFlow({ keepVerificationUrl: true });
            core.osd("POLYSCRIPT: Device login expired", 2e3);
            setAuthFlowState({
              phase: "error",
              message: "Device login expired. Start again.",
              verificationUrl: deviceLoginVerificationUrl
            });
            aiStatusState = {
              checking: false,
              available: false,
              statusCode: 401,
              reason: "missing_token",
              checkedAt: Date.now()
            };
            emitSidebarSettings({ skipAutoAiRefresh: true });
            return;
          }
          if (loginError === "not_found") {
            stopDeviceLoginFlow({ keepVerificationUrl: true });
            core.osd("POLYSCRIPT: Device login not found", 2e3);
            setAuthFlowState({
              phase: "error",
              message: "Device login was not found. Start again.",
              verificationUrl: deviceLoginVerificationUrl
            });
            aiStatusState = {
              checking: false,
              available: false,
              statusCode: 404,
              reason: "http_error",
              checkedAt: Date.now()
            };
            emitSidebarSettings({ skipAutoAiRefresh: true });
            return;
          }
          if (Date.now() - started > 10 * 60 * 1e3) {
            stopDeviceLoginFlow({ keepVerificationUrl: true });
            core.osd("POLYSCRIPT: Device login timed out", 2e3);
            setAuthFlowState({
              phase: "error",
              message: "Device login timed out. Start again.",
              verificationUrl: deviceLoginVerificationUrl
            });
            aiStatusState = {
              checking: false,
              available: false,
              statusCode: 408,
              reason: "request_error",
              checkedAt: Date.now()
            };
            emitSidebarSettings({ skipAutoAiRefresh: true });
            return;
          }
          setAuthFlowState({
            phase: "polling",
            message: "Waiting for approval...",
            verificationUrl: deviceLoginVerificationUrl
          });
        } catch {
        } finally {
          deviceLoginPollInFlight = false;
        }
      });
    } catch {
      stopDeviceLoginFlow();
      setAuthFlowState({ phase: "error", message: "Device login failed. Try again.", verificationUrl: "" });
      core.osd("POLYSCRIPT: Device login failed", 2e3);
      aiStatusState = {
        checking: false,
        available: false,
        statusCode: 0,
        reason: "request_error",
        checkedAt: Date.now()
      };
      emitSidebarSettings({ skipAutoAiRefresh: true });
    }
  }
  function handleSidebarAction(action, payload = {}) {
    var _a5, _b, _c;
    switch (action) {
      case "applyLanguageDrafts": {
        const changed = applySidebarLanguageDrafts(payload);
        if (coerceBoolean(payload.retranslate, false)) {
          clearTranslationCaches();
          usingFullFileTranslation = false;
          subtitleEntries = null;
          lastSentenceIndex = -1;
          currentTranslateJobId += 1;
          translateCurrentSubtitleFile();
          core.osd(changed ? "POLYSCRIPT: Applied AI target changes" : "POLYSCRIPT: Re-translating current subtitles", 1800);
        } else if (changed) {
          core.osd("POLYSCRIPT: Saved AI target settings", 1500);
        }
        return;
      }
      case "retranslate":
        translateCurrentSubtitleFile();
        return;
      case "toggleSentence":
        sentenceMode = !sentenceMode;
        (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "sentenceMode", sentenceMode);
        (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
        buildMenu();
        return;
      case "deviceLogin":
        startDeviceLogin();
        return;
      case "deviceLoginSaved":
        startDeviceLogin({ skipPrompt: true, email: payload == null ? void 0 : payload.email });
        return;
      case "trialThenSignIn":
        void openTrialOnboarding();
        startDeviceLogin({ skipPrompt: true, email: payload == null ? void 0 : payload.email });
        return;
      case "openTrial":
        void openTrialOnboarding();
        return;
      case "openApprovalLink":
        void reopenDeviceLoginApprovalLink();
        return;
      case "cancelDeviceLogin":
        stopDeviceLoginFlow();
        setAuthFlowState({
          phase: "idle",
          message: "Sign-in canceled.",
          verificationUrl: ""
        });
        core.osd("POLYSCRIPT: Device sign-in canceled", 1800);
        return;
      case "signOut":
        stopDeviceLoginFlow();
        setPolyscriptToken("");
        setAuthFlowState({ phase: "idle", message: "", verificationUrl: "" });
        (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
        core.osd("POLYSCRIPT: Signed out", 1500);
        return;
      case "llmStatus":
        checkLlmStatus(true);
        return;
      case "applyLayout":
        applySubtitleLayout();
        core.osd("POLYSCRIPT: Subtitle layout applied", 1500);
        return;
      case "restoreLayout":
        restoreSubPositions();
        core.osd("POLYSCRIPT: Restored IINA subtitle positions", 1500);
        return;
      case "openSidebar":
        showSidebarPanel();
        return;
      case "toggleSidebar":
        toggleSidebarPanel();
        return;
      case "personalVoiceRequest":
        requestPersonalVoiceAccess();
        return;
      case "personalVoiceStatus":
        fetchPersonalVoiceStatus().then((status) => {
          if (!status) {
            core.osd("POLYSCRIPT: Personal Voice status unavailable", 2e3);
          } else {
            core.osd(`POLYSCRIPT: Personal Voice ${status}`, 2e3);
          }
        });
        return;
      default:
        return;
    }
  }
  function registerSidebarHandlers() {
    if (sidebarHandlersRegistered) return;
    sidebarHandlersRegistered = true;
    if (sidebar && typeof sidebar.onMessage === "function") {
      sidebar.onMessage("sidebarReady", () => {
        sidebarVisible = true;
        emitSidebarSettings();
        maybeAutoRefreshAiStatus(true);
        void refreshSidebarVoiceData(true);
        startTranscriptTimePoll();
        loadTranscriptFromCurrentSubs();
      });
      sidebar.onMessage("sidebarClosed", () => {
        sidebarVisible = false;
        stopTranscriptTimePoll();
      });
      sidebar.onMessage("ps:getTranscript", () => {
        loadTranscriptFromCurrentSubs();
      });
      sidebar.onMessage("ps:transcriptSeek", (payload) => {
        if (payload && payload.time != null) {
          handleTranscriptSeek(payload.time);
        }
      });
      sidebar.onMessage("ps:exportTranscript", () => {
        exportTranscript();
      });
      sidebar.onMessage("ps:getSettings", () => {
        emitSidebarSettings();
        maybeAutoRefreshAiStatus(false);
        void refreshSidebarVoiceData(false);
      });
      sidebar.onMessage("ps:setSetting", (payload) => {
        if (!payload) return;
        applySidebarSetting(payload.key, payload.value);
        emitSidebarSettings();
      });
      sidebar.onMessage("ps:action", (payload) => {
        if (!payload) return;
        handleSidebarAction(payload.action, payload);
        emitSidebarSettings();
      });
    }
    if (event && typeof event.on === "function") {
      event.on("iina.message", (message) => {
        const { name, data } = message || {};
        if (name === "sidebarReady" || name === "ps:getSettings") {
          if (name === "sidebarReady") {
            sidebarVisible = true;
            startTranscriptTimePoll();
            loadTranscriptFromCurrentSubs();
          }
          emitSidebarSettings();
          maybeAutoRefreshAiStatus(name === "sidebarReady");
          void refreshSidebarVoiceData(name === "sidebarReady");
        } else if (name === "sidebarClosed") {
          sidebarVisible = false;
          stopTranscriptTimePoll();
        } else if (name === "ps:getTranscript") {
          loadTranscriptFromCurrentSubs();
        } else if (name === "ps:transcriptSeek") {
          if (data && data.time != null) handleTranscriptSeek(data.time);
        } else if (name === "ps:exportTranscript") {
          exportTranscript();
        } else if (name === "ps:setSetting") {
          applySidebarSetting(data == null ? void 0 : data.key, data == null ? void 0 : data.value);
          emitSidebarSettings();
        } else if (name === "ps:action") {
          handleSidebarAction(data == null ? void 0 : data.action, data || {});
          emitSidebarSettings();
        }
      });
    }
  }
  function toggleSentenceModeSimple() {
    var _a5, _b;
    sentenceMode = !sentenceMode;
    (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "sentenceMode", sentenceMode);
    (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
    if (!sentenceMode) {
      sentenceLiveMode = false;
      sentenceLivePendingAccept = false;
    }
    clearSentenceAutoResume();
    core.osd(`POLYSCRIPT: Sentence Mode ${sentenceMode ? "On" : "Off"}`, 1500);
    buildMenu();
    emitSidebarSettings();
  }
  function toggleSpeakingModeSimple() {
    var _a5, _b;
    const settings = getTtsSettings();
    const next = !settings.enabled;
    (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsEnabled", next);
    (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
    if (!next) {
      stopSpeaking();
    }
    core.osd(`POLYSCRIPT: Speaking Mode ${next ? "On" : "Off"}`, 1500);
    buildMenu();
    emitSidebarSettings();
  }
  function buildBetaMenu() {
    menu.removeAllItems();
    menu.addItem(
      menu.item(
        "Toggle Polyscript Panel",
        () => {
          toggleSidebarPanel();
        },
        { keyBinding: "cmd+a" }
      )
    );
    menu.addItem(
      menu.item(`Polyscript Subtitles (${polyscriptEnabled ? "On" : "Off"})`, () => {
        setPolyscriptEnabled(!polyscriptEnabled);
      })
    );
    menu.addItem(
      menu.item(`Sentence Mode (${sentenceMode ? "On" : "Off"})`, () => {
        toggleSentenceModeSimple();
      }, { keyBinding: "cmd+shift+s" })
    );
    menu.addItem(
      menu.item(`Speaking Mode (${getTtsSettings().enabled ? "On" : "Off"})`, () => {
        toggleSpeakingModeSimple();
      }, { keyBinding: "cmd+shift+v" })
    );
    menu.addItem(
      menu.item("Cast to TV via Polyscript", () => {
        void castToTvViaPolyscript();
      })
    );
    const providerMenuItem = menu.item(`Translation Provider (${translationProviderLabel()})`);
    providerMenuItem.addSubMenuItem(
      menu.item("Auto (Apple \u2192 Google \u2192 AI)", () => {
        applyTranslationProvider("auto");
      })
    );
    providerMenuItem.addSubMenuItem(
      menu.item(appleTranslationMenuLabel(), () => {
        applyTranslationProvider("apple");
      })
    );
    providerMenuItem.addSubMenuItem(
      menu.item("Google Translate", () => {
        applyTranslationProvider("google");
      })
    );
    providerMenuItem.addSubMenuItem(
      menu.item("Polyscript LLM", () => {
        applyTranslationProvider("polyscript");
      })
    );
    providerMenuItem.addSubMenuItem(
      menu.item("Check Apple Translation Support...", () => {
        if (!appleTranslationCapsCache) {
          core.osd("POLYSCRIPT: Checking Apple Translation support...", 1500);
        }
        probeAppleTranslationCapabilities({ force: true }).then((result) => {
          buildMenu();
          if (!result.available) {
            core.osd(`POLYSCRIPT: Apple translation unavailable \u2014 ${result.reason || "unknown reason"}`, 5e3);
            return;
          }
          core.osd(`POLYSCRIPT: Apple translation supports ${result.languages.length} languages`, 3e3);
        });
      })
    );
    menu.addItem(providerMenuItem);
    menu.addItem(
      menu.item("Re-translate Subtitles", () => {
        translateCurrentSubtitleFile();
      }, { keyBinding: "cmd+shift+r" })
    );
    if (polyscriptToken) {
      menu.addItem(
        menu.item("Sign Out", () => {
          var _a5;
          stopDeviceLoginFlow();
          setPolyscriptToken("");
          setAuthFlowState({ phase: "idle", message: "", verificationUrl: "" });
          (_a5 = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _a5.call(preferences);
          core.osd("POLYSCRIPT: Signed out", 1500);
          emitSidebarSettings({ skipAutoAiRefresh: true });
          buildMenu();
        })
      );
    } else {
      menu.addItem(
        menu.item("Sign In...", async () => {
          await startDeviceLogin({ skipPrompt: true });
        })
      );
    }
    requestMenuForceUpdate();
  }
  function buildMenu() {
    try {
      if (BETA_SIMPLE_MENU) {
        buildBetaMenu();
        return;
      }
      menu.removeAllItems();
      if (!cachedVoices.length && !cachedVoicesBootstrapped) {
        cachedVoicesBootstrapped = true;
        refreshVoiceList(false).finally(() => {
          cachedVoicesBootstrapped = false;
        });
      }
      menu.addItem(
        menu.item("Toggle Polyscript Panel", () => {
          toggleSidebarPanel();
        }, { keyBinding: "cmd+a" })
      );
      menu.addItem(
        menu.item(`Polyscript Subtitles (${polyscriptEnabled ? "On" : "Off"})`, () => {
          setPolyscriptEnabled(!polyscriptEnabled);
        })
      );
      menu.addItem(
        menu.item("Cast to TV via Polyscript", () => {
          void castToTvViaPolyscript();
        })
      );
      menu.addItem(
        menu.item("Device Login (Email)...", async () => {
          await startDeviceLogin();
        })
      );
      menu.addItem(
        menu.item("Primary Subtitle Language...", () => {
          var _a5;
          const input = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Primary subtitle language (name or code)", getLangLabel(targetLang));
          const resolved = resolveLanguageInput(input);
          if (!resolved) {
            core.osd("POLYSCRIPT: Language not found", 1500);
            return;
          }
          setTargetLang(resolved);
        })
      );
      menu.addItem(
        menu.item(`Translation Provider (${translationProviderLabel()})`, () => {
          applyTranslationProvider(translationProvider === "google" ? "polyscript" : "google");
        })
      );
      menu.addItem(
        menu.item("LLM Primary Subtitle Language...", () => {
          promptSetLlmTargetLang();
          buildMenu();
        }, { keyBinding: "cmd+shift+l" })
      );
      const sentenceSettings = getSentenceSettings();
      const sentenceRoot = menu.item(`Sentence Mode (${sentenceMode ? "On" : "Off"})`);
      sentenceRoot.addSubMenuItem(
        menu.item(`Enable (${sentenceMode ? "On" : "Off"})`, async () => {
          var _a5, _b;
          if (!sentenceMode) {
            const ok = await ensureSentenceEntries();
            if (!ok) {
              sentenceLiveMode = true;
              sentenceLiveIndex = 0;
              sentenceLivePendingAccept = false;
              core.osd("POLYSCRIPT: Sentence mode using live timing", 2e3);
            }
          }
          sentenceMode = !sentenceMode;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "sentenceMode", sentenceMode);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          lastSentenceIndex = -1;
          lastPausedSentenceIndex = -1;
          if (!sentenceMode) {
            sentenceLiveMode = false;
            sentenceLivePendingAccept = false;
          }
          clearSentenceAutoResume();
          core.osd(`POLYSCRIPT: Sentence Mode ${sentenceMode ? "On" : "Off"}`, 1500);
          buildMenu();
        }, { keyBinding: "cmd+shift+s", selected: sentenceMode })
      );
      sentenceRoot.addSubMenuItem(
        menu.item(`Auto Resume (${sentenceSettings.autoResume ? "On" : "Off"})`, () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "sentenceAutoResume", !sentenceSettings.autoResume);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: sentenceSettings.autoResume })
      );
      sentenceRoot.addSubMenuItem(
        menu.item(`Auto Resume Delay (${sentenceSettings.delay}s)`, () => {
          var _a5, _b, _c;
          const next = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Auto resume delay (seconds)", String(sentenceSettings.delay));
          const num = Number(next);
          if (!Number.isNaN(num)) {
            (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "sentenceAutoResumeDelay", Math.max(0, Math.min(15, num)));
            (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            buildMenu();
          }
        })
      );
      sentenceRoot.addSubMenuItem(
        menu.item(`Speak Translation On Pause (${sentenceSettings.ttsOnPause ? "On" : "Off"})`, () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "sentenceTtsOnPause", !sentenceSettings.ttsOnPause);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: sentenceSettings.ttsOnPause })
      );
      menu.addItem(sentenceRoot);
      menu.addItem(
        menu.item("Toggle Transliteration", () => {
          const appearance2 = getAppearanceSettings();
          setAppearanceSetting("showTransliteration", !appearance2.showTranslit);
        }, { keyBinding: "cmd+shift+t" })
      );
      menu.addItem(
        menu.item("Re-translate Subtitles", () => translateCurrentSubtitleFile(), { keyBinding: "cmd+shift+r" })
      );
      menu.addItem(menu.separator());
      const quickRoot = menu.item("Quick Actions");
      quickRoot.addSubMenuItem(
        menu.item("Toggle Provider (Google/LLM)", () => {
          var _a5, _b;
          translationProvider = translationProvider === "google" ? "polyscript" : "google";
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "translationProvider", translationProvider);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          clearTranslationCaches();
          usingFullFileTranslation = false;
          subtitleEntries = null;
          lastSentenceIndex = -1;
          translateCurrentSubtitleFile();
          buildMenu();
        })
      );
      quickRoot.addSubMenuItem(
        menu.item(`LLM Primary Subtitle Language: ${llmCustomTarget || targetLang}`, () => {
          promptSetLlmTargetLang();
          buildMenu();
        })
      );
      const llmPresetRoot = menu.item("LLM Target Presets");
      LLM_TARGET_PRESETS.forEach((lang) => {
        llmPresetRoot.addSubMenuItem(
          menu.item(lang, () => {
            setLlmTargetLang(lang);
            buildMenu();
          })
        );
      });
      llmPresetRoot.addSubMenuItem(
        menu.item("Use Default Primary Subtitle Language", () => {
          setLlmTargetLang("");
          buildMenu();
        })
      );
      quickRoot.addSubMenuItem(llmPresetRoot);
      quickRoot.addSubMenuItem(menu.item("Set LLM Primary Subtitle Language...", () => {
        promptSetLlmTargetLang();
        buildMenu();
      }, { keyBinding: "cmd+shift+l" }));
      menu.addItem(quickRoot);
      menu.addItem(menu.separator());
      menu.addItem(menu.separator());
      const speechRoot = menu.item("Speech");
      const ttsSettings = getTtsSettings();
      const engineLabel = ttsSettings.engine === "native" ? "Native Helper" : "macOS say";
      const engineRoot = menu.item(`TTS Engine (${engineLabel})`);
      engineRoot.addSubMenuItem(
        menu.item("macOS say (Built-in)", () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsEngine", "say");
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: ttsSettings.engine === "say" })
      );
      engineRoot.addSubMenuItem(
        menu.item("Native Helper (Personal Voice)", () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsEngine", "native");
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: ttsSettings.engine === "native" })
      );
      engineRoot.addSubMenuItem(menu.separator());
      engineRoot.addSubMenuItem(
        menu.item("Set Helper Path...", () => {
          var _a5, _b, _c;
          const current = ttsSettings.nativeHelperPath || "";
          const next = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Path to PolyscriptTTSHelper", current);
          if (next != null) {
            (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "ttsNativeHelperPath", next.trim());
            (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            buildMenu();
          }
        })
      );
      engineRoot.addSubMenuItem(
        menu.item(`Auto-Start Helper (${ttsSettings.nativeAutoStart ? "On" : "Off"})`, () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsNativeAutoStart", !ttsSettings.nativeAutoStart);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: ttsSettings.nativeAutoStart })
      );
      engineRoot.addSubMenuItem(
        menu.item("Start Helper Now", async () => {
          const ok = await startNativeHelper();
          if (ok) {
            core.osd("POLYSCRIPT: Native TTS helper started", 1500);
          } else {
            core.osd("POLYSCRIPT: Failed to start helper", 2e3);
          }
        })
      );
      if (ttsSettings.engine === "native") {
        const nativeEngineRoot = menu.item(`Native Engine (${ttsSettings.nativeEngine === "nss" ? "NSSpeechSynthesizer" : "AVSpeechSynthesizer"})`);
        nativeEngineRoot.addSubMenuItem(
          menu.item("NSSpeechSynthesizer (Personal Voice)", () => {
            var _a5, _b;
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsNativeEngine", "nss");
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            nativeVoices = [];
            nativeVoicesAt = 0;
            buildMenu();
          }, { selected: ttsSettings.nativeEngine === "nss" })
        );
        nativeEngineRoot.addSubMenuItem(
          menu.item("AVSpeechSynthesizer", () => {
            var _a5, _b;
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsNativeEngine", "av");
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            nativeVoices = [];
            nativeVoicesAt = 0;
            buildMenu();
          }, { selected: ttsSettings.nativeEngine === "av" })
        );
        speechRoot.addSubMenuItem(nativeEngineRoot);
      }
      speechRoot.addSubMenuItem(engineRoot);
      speechRoot.addSubMenuItem(
        menu.item(`TTS Enabled (${ttsSettings.enabled ? "On" : "Off"})`, () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsEnabled", !ttsSettings.enabled);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: ttsSettings.enabled })
      );
      speechRoot.addSubMenuItem(
        menu.item(`Speak On Word Click (${ttsSettings.wordClick ? "On" : "Off"})`, () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsOnWordClick", !ttsSettings.wordClick);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: ttsSettings.wordClick })
      );
      speechRoot.addSubMenuItem(
        menu.item(`Speak On Line Click (${ttsSettings.lineClick ? "On" : "Off"})`, () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsOnLineClick", !ttsSettings.lineClick);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: ttsSettings.lineClick })
      );
      speechRoot.addSubMenuItem(
        menu.item("Speak Hovered Word", () => {
          if (!lastHoverWord) {
            core.osd("POLYSCRIPT: Hover a word first", 1500);
            return;
          }
          speakText(getSpeakableText(lastHoverWord));
        }, { keyBinding: "cmd+shift+w" })
      );
      speechRoot.addSubMenuItem(
        menu.item("Speak Current Line", () => {
          if (!lastHoverLine) {
            core.osd("POLYSCRIPT: Hover a line first", 1500);
            return;
          }
          speakText(getSpeakableText(lastHoverLine));
        }, { keyBinding: "cmd+shift+e" })
      );
      speechRoot.addSubMenuItem(
        menu.item("Set TTS Rate...", () => {
          var _a5, _b, _c;
          const current = String(ttsSettings.rate);
          const next = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "TTS rate (words per minute)", current);
          const num = Number(next);
          if (!Number.isNaN(num)) {
            (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "ttsRate", Math.max(100, Math.min(400, num)));
            (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            buildMenu();
          }
        })
      );
      speechRoot.addSubMenuItem(
        menu.item("Set TTS Voice...", () => {
          var _a5, _b, _c;
          const current = ttsSettings.voice || "";
          const engineHint = ttsSettings.engine === "native" ? "native voice name or identifier" : ttsSettings.engine === "cloud" ? "cloud voice name" : "macOS say -v voice";
          const next = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, `TTS voice (${engineHint})`, current);
          if (next != null) {
            (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "ttsVoice", next.trim());
            (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            buildMenu();
          }
        })
      );
      speechRoot.addSubMenuItem(
        menu.item(`Auto Select Voice (${ttsSettings.autoVoice ? "On" : "Off"})`, () => {
          var _a5, _b;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsAutoVoice", !ttsSettings.autoVoice);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: ttsSettings.autoVoice })
      );
      if (ttsSettings.engine === "native") {
        speechRoot.addSubMenuItem(
          menu.item("Request Personal Voice Access", () => {
            requestPersonalVoiceAccess();
          })
        );
        speechRoot.addSubMenuItem(
          menu.item("Check Personal Voice Status", async () => {
            const status = await fetchPersonalVoiceStatus();
            if (!status) {
              core.osd("POLYSCRIPT: Personal Voice status unavailable", 2e3);
            } else {
              core.osd(`POLYSCRIPT: Personal Voice ${status}`, 2e3);
            }
          })
        );
      }
      const voiceKey = getVoicePreferenceKey();
      const voiceLabel = getVoicePreferenceLabel(voiceKey);
      const voiceMap = getTtsVoiceMap();
      const voiceForLang = voiceKey ? voiceMap[voiceKey] : "";
      const voiceList = ttsSettings.engine === "native" ? nativeVoices : ttsSettings.engine === "cloud" ? cloudVoices : cachedVoices;
      const voiceForLangEntry = voiceList.find(
        (v) => v.identifier && v.identifier === voiceForLang || v.name === voiceForLang
      );
      const voiceForLangLabel = voiceForLang === PERSONAL_VOICE_TOKEN ? "Personal" : (voiceForLangEntry == null ? void 0 : voiceForLangEntry.name) || voiceForLang || "Auto";
      const voiceForLangRoot = menu.item(`Voice for ${voiceLabel} (${voiceForLangLabel})`);
      const langCode = getAutoVoiceLangCode();
      const langVoices = ttsSettings.engine === "native" ? filterVoicesByLang(voiceList, langCode) : voiceList;
      if (langVoices.length) {
        const limit = ttsSettings.engine === "native" ? 40 : 80;
        langVoices.slice(0, limit).forEach((voice) => {
          const extra = ttsSettings.engine === "native" && voice.isPersonal ? " Personal" : "";
          const locale = voice.locale || voice.language || "";
          const label = `${voice.name}${locale ? ` (${locale}${extra})` : extra}`;
          voiceForLangRoot.addSubMenuItem(
            menu.item(label, () => {
              if (!voiceKey) {
                core.osd("POLYSCRIPT: No language key available", 1500);
                return;
              }
              const nextMap = getTtsVoiceMap();
              nextMap[voiceKey] = voice.identifier || voice.name;
              saveTtsVoiceMap(nextMap);
              buildMenu();
            }, { selected: voiceForLang === (voice.identifier || voice.name) })
          );
        });
        if (langVoices.length > limit) {
          voiceForLangRoot.addSubMenuItem(
            menu.item(`(${langVoices.length - limit} more hidden)`, () => {
              core.osd("POLYSCRIPT: Use 'Set Voice by Name' to pick hidden voices", 2e3);
            })
          );
        }
      } else {
        voiceForLangRoot.addSubMenuItem(
          menu.item("Load voices\u2026", () => {
            if (ttsSettings.engine === "native") {
              refreshNativeVoices(true);
            } else if (ttsSettings.engine === "cloud") {
              fetchCloudVoices(true).then(() => buildMenu());
            } else {
              refreshVoiceList(true);
            }
          })
        );
      }
      voiceForLangRoot.addSubMenuItem(
        menu.item("Set Voice by Name...", () => {
          var _a5;
          if (!voiceKey) {
            core.osd("POLYSCRIPT: No language key available", 1500);
            return;
          }
          const input = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Voice name or identifier", voiceForLang || "");
          if (input == null) return;
          if (!voiceList.length) {
            const nextMap = getTtsVoiceMap();
            nextMap[voiceKey] = input.trim();
            saveTtsVoiceMap(nextMap);
            core.osd("POLYSCRIPT: Voice set (unverified)", 1500);
            buildMenu();
            return;
          }
          const result = resolveVoiceByName(input, voiceList);
          if (result.voice) {
            const nextMap = getTtsVoiceMap();
            nextMap[voiceKey] = result.voice.identifier || result.voice.name;
            saveTtsVoiceMap(nextMap);
            buildMenu();
            return;
          }
          if (result.reason === "multiple") {
            const names = result.matches.slice(0, 6).map((v) => v.name).join(", ");
            core.osd(`POLYSCRIPT: Multiple matches (${names})`, 2500);
          } else {
            const nextMap = getTtsVoiceMap();
            nextMap[voiceKey] = input.trim();
            saveTtsVoiceMap(nextMap);
            core.osd("POLYSCRIPT: Voice set (fallback)", 1500);
            buildMenu();
          }
        })
      );
      voiceForLangRoot.addSubMenuItem(menu.separator());
      voiceForLangRoot.addSubMenuItem(
        menu.item("Clear for this language", () => {
          if (!voiceKey) return;
          const nextMap = getTtsVoiceMap();
          delete nextMap[voiceKey];
          saveTtsVoiceMap(nextMap);
          buildMenu();
        })
      );
      speechRoot.addSubMenuItem(voiceForLangRoot);
      if (ttsSettings.engine === "say") {
        const voiceListRoot = menu.item("Available Voices (say)");
        if (voiceList.length) {
          voiceList.forEach((voice) => {
            const label = `${voice.name}${voice.locale ? ` (${voice.locale})` : ""}`;
            voiceListRoot.addSubMenuItem(
              menu.item(label, () => {
                var _a5, _b;
                (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsVoice", voice.name);
                (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
                buildMenu();
              }, { selected: ttsSettings.voice === voice.name })
            );
          });
        } else {
          voiceListRoot.addSubMenuItem(
            menu.item("Load voices\u2026", () => {
              refreshVoiceList(true);
            })
          );
        }
        speechRoot.addSubMenuItem(voiceListRoot);
      } else {
        const globalVoiceRoot = menu.item(
          ttsSettings.engine === "cloud" ? "Set Global Voice (Cloud)" : "Set Global Voice (Native)"
        );
        globalVoiceRoot.addSubMenuItem(
          menu.item("Set by Name...", () => {
            var _a5, _b, _c, _d, _e;
            const input = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Voice name or identifier", ttsSettings.voice || "");
            if (input == null) return;
            if (!voiceList.length) {
              (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "ttsVoice", String(input || "").trim());
              (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
              core.osd("POLYSCRIPT: Voice set (unverified)", 1500);
              buildMenu();
              return;
            }
            const result = resolveVoiceByName(input, voiceList);
            if (result.voice) {
              (_d = preferences == null ? void 0 : preferences.set) == null ? void 0 : _d.call(preferences, "ttsVoice", result.voice.identifier || result.voice.name);
              (_e = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _e.call(preferences);
              buildMenu();
              return;
            }
            if (result.reason === "multiple") {
              const names = result.matches.slice(0, 6).map((v) => v.name).join(", ");
              core.osd(`POLYSCRIPT: Multiple matches (${names})`, 2500);
            } else {
              core.osd("POLYSCRIPT: Voice not found", 1500);
            }
          })
        );
        globalVoiceRoot.addSubMenuItem(
          menu.item("Clear Global Voice", () => {
            var _a5, _b;
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsVoice", "");
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            buildMenu();
          })
        );
        speechRoot.addSubMenuItem(globalVoiceRoot);
      }
      speechRoot.addSubMenuItem(
        menu.item("Refresh Voice List", () => {
          if (ttsSettings.engine === "native") {
            refreshNativeVoices(true);
          } else if (ttsSettings.engine === "cloud") {
            fetchCloudVoices(true).then(() => buildMenu());
          } else {
            refreshVoiceList(true);
          }
        })
      );
      if (ttsSettings.engine === "native") {
        speechRoot.addSubMenuItem(
          menu.item("Use Personal Voice for Current Language", () => {
            var _a5, _b;
            if (!voiceKey) {
              core.osd("POLYSCRIPT: No language key available", 1500);
              return;
            }
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsNativeEngine", "nss");
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            const nextMap = getTtsVoiceMap();
            nextMap[voiceKey] = PERSONAL_VOICE_TOKEN;
            saveTtsVoiceMap(nextMap);
            core.osd("POLYSCRIPT: Personal voice enabled", 1800);
            buildMenu();
          })
        );
        speechRoot.addSubMenuItem(
          menu.item(`Prefer Personal Voice (${ttsSettings.preferPersonal ? "On" : "Off"})`, () => {
            var _a5, _b;
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsPreferPersonal", !ttsSettings.preferPersonal);
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            buildMenu();
          }, { selected: ttsSettings.preferPersonal })
        );
      }
      speechRoot.addSubMenuItem(
        menu.item("Stop Speaking", () => {
          stopSpeaking();
        })
      );
      speechRoot.addSubMenuItem(
        menu.item(`Debug TTS (${ttsDebugEnabledCache ? "On" : "Off"})`, () => {
          var _a5, _b;
          const next = !ttsDebugEnabledCache;
          ttsDebugEnabledCache = next;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "ttsDebug", next);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          buildMenu();
        }, { selected: !!ttsDebugEnabledCache })
      );
      menu.addItem(speechRoot);
      menu.addItem(menu.separator());
      const layoutRoot = menu.item("Subtitle Rendering");
      layoutRoot.addSubMenuItem(
        menu.item(`Hide Native Rendering (${hideNativeSubtitleRendering ? "On" : "Off"})`, () => {
          var _a5, _b;
          hideNativeSubtitleRendering = !hideNativeSubtitleRendering;
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "hideNativeSubtitleRendering", hideNativeSubtitleRendering);
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          syncNativeSubtitleVisibility();
          buildMenu();
        }, { selected: hideNativeSubtitleRendering })
      );
      const primaryPos = primarySubPositionSetting;
      const secondaryPos = secondarySubPositionSetting;
      const primaryRoot = menu.item(`Primary Sub Position (${primaryPos})`);
      ["top", "bottom"].forEach((pos) => {
        primaryRoot.addSubMenuItem(
          menu.item(pos, () => {
            var _a5, _b;
            primarySubPositionSetting = pos === "top" ? "top" : "bottom";
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "primarySubPosition", pos);
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            applySubtitleLayout();
            buildMenu();
          }, { selected: primaryPos === pos })
        );
      });
      layoutRoot.addSubMenuItem(primaryRoot);
      const secondaryRoot = menu.item(`Secondary Sub Position (${secondaryPos})`);
      ["top", "bottom"].forEach((pos) => {
        secondaryRoot.addSubMenuItem(
          menu.item(pos, () => {
            var _a5, _b;
            secondarySubPositionSetting = pos === "top" ? "top" : "bottom";
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "secondarySubPosition", pos);
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            applySubtitleLayout();
            buildMenu();
          }, { selected: secondaryPos === pos })
        );
      });
      layoutRoot.addSubMenuItem(secondaryRoot);
      layoutRoot.addSubMenuItem(
        menu.item("Apply Layout Now", () => {
          applySubtitleLayout();
          core.osd("POLYSCRIPT: Subtitle layout applied", 1500);
        })
      );
      layoutRoot.addSubMenuItem(
        menu.item("Restore IINA Defaults", () => {
          restoreSubPositions();
          core.osd("POLYSCRIPT: Restored IINA subtitle positions", 1500);
        })
      );
      menu.addItem(layoutRoot);
      menu.addItem(menu.separator());
      const langRoot = menu.item(`Primary Subtitle Language (${getLangLabel(targetLang)})`);
      const entries = Object.entries(GOOGLE_TRANSLATE_LANGS).sort((a, b) => {
        const nameA = a[1].toLowerCase();
        const nameB = b[1].toLowerCase();
        if (nameA < nameB) return -1;
        if (nameA > nameB) return 1;
        return 0;
      });
      entries.forEach(([code, name]) => {
        const item = menu.item(`${name} (${code})`, () => setTargetLang(code), {
          selected: code === targetLang
        });
        langRoot.addSubMenuItem(item);
      });
      const recentLangs = Array.isArray(recentLangsCache) ? recentLangsCache : [];
      if (recentLangs.length) {
        langRoot.addSubMenuItem(menu.separator());
        recentLangs.forEach((code) => {
          if (!GOOGLE_TRANSLATE_LANGS[code]) return;
          langRoot.addSubMenuItem(
            menu.item(`Recent: ${getLangLabel(code)} (${code})`, () => setTargetLang(code), {
              selected: code === targetLang
            })
          );
        });
      }
      menu.addItem(langRoot);
      const secondaryLangRoot = menu.item(`Secondary Subtitle (${secondaryTargetLang ? getLangLabel(normalizeSubtitleTargetLang(secondaryTargetLang)) || secondaryTargetLang : "Off"})`);
      secondaryLangRoot.addSubMenuItem(
        menu.item("Off", () => {
          var _a5, _b;
          secondaryTargetLang = "";
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "secondaryTargetLang", "");
          (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
          clearSecondaryTranslationCache();
          if (lastRenderedText) {
            scheduleRender(lastRenderedText, { sourceText: "", cueToken: subLastDisplayedCueToken });
          }
          emitSidebarSettings({ skipAutoAiRefresh: true });
          buildMenu();
        }, { selected: !secondaryTargetLang })
      );
      entries.forEach(([code, name]) => {
        secondaryLangRoot.addSubMenuItem(
          menu.item(`${name} (${code})`, () => {
            var _a5, _b;
            secondaryTargetLang = code;
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "secondaryTargetLang", secondaryTargetLang);
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            clearSecondaryTranslationCache();
            emitSidebarSettings({ skipAutoAiRefresh: true });
            buildMenu();
          }, { selected: normalizeSubtitleTargetLang(secondaryTargetLang) === code })
        );
      });
      menu.addItem(secondaryLangRoot);
      const presetsRoot = menu.item("Presets");
      const presets = getPresets();
      PRESET_SLOTS.forEach((slot) => {
        const preset = presets[slot];
        const label = (preset == null ? void 0 : preset.name) ? `Preset ${slot}: ${preset.name}` : `Preset ${slot}`;
        const slotRoot = menu.item(label);
        slotRoot.addSubMenuItem(menu.item("Apply", () => applyPreset(slot)));
        slotRoot.addSubMenuItem(
          menu.item("Save Current", () => {
            var _a5;
            const name = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Preset name", (preset == null ? void 0 : preset.name) || `Preset ${slot}`);
            savePreset(slot, name || `Preset ${slot}`);
            buildMenu();
          })
        );
        slotRoot.addSubMenuItem(
          menu.item("Rename", () => {
            var _a5;
            const name = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Preset name", (preset == null ? void 0 : preset.name) || `Preset ${slot}`);
            if (!name) return;
            const next = getPresets();
            if (!next[slot]) next[slot] = { settings: getCurrentSettingsSnapshot() };
            next[slot].name = name;
            next[slot].updatedAt = Date.now();
            savePresets(next);
            buildMenu();
          })
        );
        slotRoot.addSubMenuItem(menu.item("Clear", () => {
          clearPreset(slot);
          buildMenu();
        }));
        presetsRoot.addSubMenuItem(slotRoot);
      });
      presetsRoot.addSubMenuItem(
        menu.item("Reset to Defaults", () => {
          var _a5, _b, _c, _d, _e, _f, _g, _h;
          const defaults = {
            targetLang: "en",
            secondaryTargetLang: "",
            translationProvider: "google",
            llmMode: "translate",
            llmMetaPrompt: "",
            llmCustomPrompt: "",
            llmCustomTarget: "",
            llmModel: "gpt-4o-mini",
            llmTemperature: 0.3,
            llmMaxTokens: 2e3,
            sentenceMode: false,
            hideNativeSubtitleRendering: true,
            showSourceSubtitles: false,
            showOriginalTranscript: true,
            appearance: {
              fontSize: "large",
              bgColor: BG_COLORS.Black,
              bgOpacity: 0.85,
              textColor: TEXT_COLORS.White,
              showTranslit: true,
              placement: "auto",
              customOffset: 140,
              overlayDock: "bottom"
            }
          };
          (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "autoArrangeSubs", true);
          (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "hideNativeSubtitleRendering", true);
          (_c = preferences == null ? void 0 : preferences.set) == null ? void 0 : _c.call(preferences, "showSourceSubtitles", false);
          (_d = preferences == null ? void 0 : preferences.set) == null ? void 0 : _d.call(preferences, "secondaryTargetLang", "");
          (_e = preferences == null ? void 0 : preferences.set) == null ? void 0 : _e.call(preferences, "showOriginalTranscript", true);
          (_f = preferences == null ? void 0 : preferences.set) == null ? void 0 : _f.call(preferences, "primarySubPosition", "bottom");
          (_g = preferences == null ? void 0 : preferences.set) == null ? void 0 : _g.call(preferences, "secondarySubPosition", "bottom");
          (_h = preferences == null ? void 0 : preferences.set) == null ? void 0 : _h.call(preferences, "segmentationEnabled", true);
          autoArrangeSubsSetting = true;
          hideNativeSubtitleRendering = true;
          showSourceSubtitles = false;
          secondaryTargetLang = "";
          showOriginalTranscript = true;
          primarySubPositionSetting = "bottom";
          secondarySubPositionSetting = "bottom";
          segmentationEnabledSetting = true;
          applySettingsSnapshot(defaults);
        })
      );
      menu.addItem(presetsRoot);
      menu.addItem(menu.separator());
      const appearance = getAppearanceSettings();
      const appearanceRoot = menu.item("Appearance");
      const sizeRoot = menu.item(`Font Size (${appearance.fontSize})`);
      Object.keys(FONT_SIZE_PRESETS).forEach((sizeKey) => {
        sizeRoot.addSubMenuItem(
          menu.item(sizeKey, () => setAppearanceSetting("overlayFontSize", sizeKey), {
            selected: appearance.fontSize === sizeKey
          })
        );
      });
      appearanceRoot.addSubMenuItem(sizeRoot);
      const bgRoot = menu.item("Background Color");
      Object.entries(BG_COLORS).forEach(([label, value]) => {
        bgRoot.addSubMenuItem(
          menu.item(label, () => setAppearanceSetting("overlayBgColor", value), {
            selected: appearance.bgColor === value
          })
        );
      });
      appearanceRoot.addSubMenuItem(bgRoot);
      const opacityRoot = menu.item("Background Opacity");
      BG_OPACITIES.forEach((op) => {
        const label = `${Math.round(op * 100)}%`;
        opacityRoot.addSubMenuItem(
          menu.item(label, () => setAppearanceSetting("overlayBgOpacity", op), {
            selected: Math.abs(appearance.bgOpacity - op) < 0.01
          })
        );
      });
      appearanceRoot.addSubMenuItem(opacityRoot);
      const textRoot = menu.item("Text Color");
      Object.entries(TEXT_COLORS).forEach(([label, value]) => {
        textRoot.addSubMenuItem(
          menu.item(label, () => setAppearanceSetting("overlayTextColor", value), {
            selected: appearance.textColor === value
          })
        );
      });
      appearanceRoot.addSubMenuItem(textRoot);
      appearanceRoot.addSubMenuItem(
        menu.item(
          `Transliteration (${appearance.showTranslit ? "On" : "Off"})`,
          () => setAppearanceSetting("showTransliteration", !appearance.showTranslit),
          { selected: appearance.showTranslit }
        )
      );
      appearanceRoot.addSubMenuItem(
        menu.item(
          `Space words (${isSegmentationEnabled() ? "On" : "Off"})`,
          () => {
            var _a5, _b;
            const next = !isSegmentationEnabled();
            segmentationEnabledSetting = next;
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "segmentationEnabled", next);
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            if (lastRenderedText) scheduleRender(lastRenderedText);
          },
          { selected: isSegmentationEnabled() }
        )
      );
      const placementRoot = menu.item(`Subtitle Placement (${OVERLAY_PLACEMENTS[appearance.placement]})`);
      Object.entries(OVERLAY_PLACEMENTS).forEach(([key, label]) => {
        placementRoot.addSubMenuItem(
          menu.item(label, () => {
            setAppearanceSetting("overlayPlacement", key);
            buildMenu();
          }, { selected: appearance.placement === key })
        );
      });
      placementRoot.addSubMenuItem(
        menu.item("Set Custom Offset (px)...", () => {
          var _a5;
          const current = String(appearance.customOffset);
          const next = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Overlay bottom offset (px)", current);
          const num = Number(next);
          if (!Number.isNaN(num)) {
            setAppearanceSetting("overlayCustomOffset", Math.max(0, Math.min(400, num)));
            buildMenu();
          }
        })
      );
      appearanceRoot.addSubMenuItem(placementRoot);
      menu.addItem(appearanceRoot);
      menu.addItem(menu.separator());
      const providerRoot = menu.item(`Translation Provider (${translationProvider})`);
      providerRoot.addSubMenuItem(
        menu.item("Google Translate", () => {
          applyTranslationProvider("google");
        }, { selected: translationProvider === "google" })
      );
      providerRoot.addSubMenuItem(
        menu.item("Polyscript LLM", () => {
          applyTranslationProvider("polyscript");
        }, { selected: translationProvider === "polyscript" })
      );
      providerRoot.addSubMenuItem(
        menu.item("Auto (Apple \u2192 Google \u2192 AI)", () => {
          applyTranslationProvider("auto");
        }, { selected: translationProvider === "auto" })
      );
      providerRoot.addSubMenuItem(
        menu.item(appleTranslationMenuLabel(), () => {
          applyTranslationProvider("apple");
        }, { selected: translationProvider === "apple" })
      );
      providerRoot.addSubMenuItem(
        menu.item("Check Apple Translation Support...", () => {
          const caps = appleTranslationCapsCache ? appleTranslationCapsCache.value : null;
          if (!caps) {
            core.osd("POLYSCRIPT: Checking Apple Translation support...", 1500);
          }
          probeAppleTranslationCapabilities({ force: true }).then((result) => {
            buildMenu();
            if (!result.available) {
              core.osd(`POLYSCRIPT: Apple translation unavailable \u2014 ${result.reason || "unknown reason"}`, 5e3);
              return;
            }
            core.osd(`POLYSCRIPT: Apple translation supports ${result.languages.length} languages`, 3e3);
          });
        })
      );
      providerRoot.addSubMenuItem(
        menu.item("Set Polyscript Token...", () => {
          if (!(utils == null ? void 0 : utils.prompt)) return;
          const token = utils.prompt("Enter Polyscript API token", polyscriptToken || "");
          if (token != null) {
            setPolyscriptToken(token.trim());
            core.osd("POLYSCRIPT: Token saved", 1500);
            buildMenu();
          }
        })
      );
      providerRoot.addSubMenuItem(
        menu.item("Sign In (Email/Password)...", async () => {
          if (!(utils == null ? void 0 : utils.prompt) || !(utils == null ? void 0 : utils.exec)) return;
          const email = utils.prompt("Polyscript email", getSavedLoginEmail() || "");
          if (!email) return;
          saveLoginEmail(email);
          const password = utils.prompt("Polyscript password (not stored)");
          if (!password) return;
          try {
            const url = `${polyscriptBaseUrl}/api/auth/token`;
            const body = `username=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
            const result = await utils.exec("curl", [
              "-sS",
              "-X",
              "POST",
              url,
              "-H",
              "Content-Type: application/x-www-form-urlencoded",
              "-d",
              body
            ]);
            const output = (result.stdout || result.stderr || "").trim();
            let data = {};
            try {
              data = JSON.parse(output || "{}");
            } catch {
            }
            if (data.access_token) {
              setPolyscriptToken(data.access_token);
              core.osd("POLYSCRIPT: Signed in", 1500);
              buildMenu();
            } else {
              core.osd("POLYSCRIPT: Sign-in failed (try Device Login)", 2500);
            }
          } catch (e) {
            core.osd("POLYSCRIPT: Sign-in failed (try Device Login)", 2500);
          }
        })
      );
      providerRoot.addSubMenuItem(
        menu.item("Device Login (Email)...", async () => {
          await startDeviceLogin();
        })
      );
      providerRoot.addSubMenuItem(
        menu.item("Set Polyscript Base URL...", () => {
          var _a5, _b;
          if (!(utils == null ? void 0 : utils.prompt)) return;
          const base = utils.prompt("Polyscript API base URL", polyscriptBaseUrl);
          if (base != null) {
            polyscriptBaseUrl = normalizeServiceBaseUrl(base, DEFAULT_POLYSCRIPT_BASE_URL);
            (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "polyscriptBaseUrl", polyscriptBaseUrl);
            (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
            core.osd("POLYSCRIPT: Base URL saved", 1500);
          }
        })
      );
      providerRoot.addSubMenuItem(
        menu.item("LLM Status Check", async () => {
          await checkLlmStatus(true);
        })
      );
      menu.addItem(providerRoot);
      if (translationProvider === "polyscript") {
        const llmRoot = menu.item(`LLM Mode (${LLM_MODES[llmMode] || llmMode})`);
        Object.entries(LLM_MODES).forEach(([modeKey, label]) => {
          llmRoot.addSubMenuItem(
            menu.item(label, () => {
              var _a5, _b;
              llmMode = modeKey;
              (_a5 = preferences == null ? void 0 : preferences.set) == null ? void 0 : _a5.call(preferences, "llmMode", llmMode);
              (_b = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _b.call(preferences);
              clearTranslationCaches();
              usingFullFileTranslation = false;
              subtitleEntries = null;
              lastSentenceIndex = -1;
              translateCurrentSubtitleFile();
              buildMenu();
            }, { selected: llmMode === modeKey })
          );
        });
        llmRoot.addSubMenuItem(
          menu.item("Set Meta Prompt...", () => {
            var _a5, _b, _c;
            const prompt = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Additional LLM instructions (optional)", llmMetaPrompt);
            if (prompt != null) {
              llmMetaPrompt = prompt;
              (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "llmMetaPrompt", llmMetaPrompt);
              (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            }
          })
        );
        llmRoot.addSubMenuItem(
          menu.item("Set Custom Prompt...", () => {
            var _a5, _b, _c;
            const prompt = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "Custom LLM prompt", llmCustomPrompt);
            if (prompt != null) {
              llmCustomPrompt = prompt;
              (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "llmCustomPrompt", llmCustomPrompt);
              (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            }
          })
        );
        llmRoot.addSubMenuItem(
          menu.item("Set LLM Primary Subtitle Language...", () => {
            promptSetLlmTargetLang();
            buildMenu();
          })
        );
        const llmPresetRoot2 = menu.item("LLM Target Presets");
        LLM_TARGET_PRESETS.forEach((lang) => {
          llmPresetRoot2.addSubMenuItem(
            menu.item(lang, () => {
              setLlmTargetLang(lang);
              buildMenu();
            })
          );
        });
        llmPresetRoot2.addSubMenuItem(
          menu.item("Use Default Primary Subtitle Language", () => {
            setLlmTargetLang("");
            buildMenu();
          })
        );
        llmRoot.addSubMenuItem(llmPresetRoot2);
        llmRoot.addSubMenuItem(
          menu.item("Set LLM Model...", () => {
            var _a5, _b, _c;
            const model = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "LLM model", llmModel);
            if (model != null) {
              llmModel = model.trim();
              (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "llmModel", llmModel);
              (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            }
          })
        );
        llmRoot.addSubMenuItem(
          menu.item("Set LLM Temperature...", () => {
            var _a5, _b, _c;
            const temp = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "LLM temperature (0-1)", String(llmTemperature));
            const num = Number(temp);
            if (!Number.isNaN(num)) {
              llmTemperature = Math.max(0, Math.min(1, num));
              (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "llmTemperature", llmTemperature);
              (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            }
          })
        );
        llmRoot.addSubMenuItem(
          menu.item("Set LLM Max Tokens...", () => {
            var _a5, _b, _c;
            const mt = (_a5 = utils == null ? void 0 : utils.prompt) == null ? void 0 : _a5.call(utils, "LLM max tokens", String(llmMaxTokens));
            const num = Number(mt);
            if (!Number.isNaN(num)) {
              llmMaxTokens = Math.max(256, num);
              (_b = preferences == null ? void 0 : preferences.set) == null ? void 0 : _b.call(preferences, "llmMaxTokens", llmMaxTokens);
              (_c = preferences == null ? void 0 : preferences.sync) == null ? void 0 : _c.call(preferences);
            }
          })
        );
        menu.addItem(llmRoot);
      }
      requestMenuForceUpdate();
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: Failed to build menu: ${e.message}`);
    }
  }
  function escapeHtml(text) {
    return String(text != null ? text : "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&#039;");
  }
  var LOOKAHEAD_COUNT = 8;
  var PREFETCH_INITIAL_COUNT = 24;
  var EXACT_TIMELINE_WINDOW_LOOKAHEAD = 40;
  var EXACT_TIMELINE_WINDOW_REFRESH_DISTANCE = 12;
  var lastLookaheadIndex = -1;
  function prefetchUpcomingTranslations(currentText) {
    if (!subtitleEntries || !subtitleEntries.length) return;
    if (usingFullFileTranslation) return;
    if (hasExactSubtitleTimeline()) return;
    const timePos = typeof mpv.getNumber === "function" ? mpv.getNumber("time-pos") : null;
    let idx = -1;
    if (typeof timePos === "number") {
      const result = findEntryAtTime(subtitleEntries, timePos * 1e3, lastLookaheadIndex > 0 ? lastLookaheadIndex - 1 : 0);
      idx = result.index;
    }
    if (idx < 0 && currentText) {
      const trimmed = currentText.trim();
      for (let i = Math.max(0, lastLookaheadIndex - 2); i < subtitleEntries.length; i++) {
        if (subtitleEntries[i].content && subtitleEntries[i].content.trim() === trimmed) {
          idx = i;
          break;
        }
      }
    }
    if (idx < 0) return;
    lastLookaheadIndex = idx;
    for (let i = 1; i <= LOOKAHEAD_COUNT; i++) {
      const next = idx + i;
      if (next >= subtitleEntries.length) break;
      const nextText = subtitleEntries[next].content;
      if (nextText && !lineTranslationCache.has(nextText)) {
        translateLine(nextText);
      }
      if (nextText && getSecondaryTargetLang()) {
        ensureSecondarySubtitleTranslation(nextText);
      }
    }
  }
  function prefetchFirstLines() {
    if (!subtitleEntries || !subtitleEntries.length) return;
    if (usingFullFileTranslation) {
      if (hasExactSubtitleTimeline()) {
        void prefetchSecondarySubtitleWindow(0, EXACT_TIMELINE_WINDOW_LOOKAHEAD).catch(() => {
        });
      }
      return;
    }
    if (hasExactSubtitleTimeline()) {
      maybeStartExactTimelineFullFileTranslation("prefetch");
      if (translatingFile) return;
      void ensureExactTimelineTranslationWindow(0).catch(() => {
      });
      void prefetchSecondarySubtitleWindow(0, EXACT_TIMELINE_WINDOW_LOOKAHEAD).catch(() => {
      });
      return;
    }
    const count = Math.min(PREFETCH_INITIAL_COUNT, subtitleEntries.length);
    for (let i = 0; i < count; i++) {
      const text = subtitleEntries[i].content;
      if (text && !lineTranslationCache.has(text)) {
        translateLine(text);
      }
      if (text && getSecondaryTargetLang()) {
        ensureSecondarySubtitleTranslation(text);
      }
    }
  }
  function prefetchExactTimelineTranslations(activeEntry, reason = "playback") {
    if (!hasExactSubtitleTimeline()) return;
    if (!Array.isArray(subtitleEntries) || !subtitleEntries.length) return;
    if (translatingFile) return;
    const anchorIndex = Number(activeEntry == null ? void 0 : activeEntry.index);
    if (!Number.isFinite(anchorIndex) || anchorIndex < 0 || anchorIndex >= subtitleEntries.length) return;
    const entry = activeEntry == null ? void 0 : activeEntry.entry;
    const sourceText = String((entry == null ? void 0 : entry.sourceContent) || (entry == null ? void 0 : entry.content) || "").trim();
    if (getSecondaryTargetLang()) {
      void prefetchSecondarySubtitleWindow(anchorIndex, EXACT_TIMELINE_WINDOW_LOOKAHEAD).catch(() => {
      });
    }
    if (usingFullFileTranslation || usingNativeTargetSubs) return;
    const currentNeedsTranslation = !!sourceText && !String((entry == null ? void 0 : entry.translatedContent) || "").trim() && !String(lineTranslationCache.get(sourceText) || "").trim();
    const currentNeedsSecondary = !!sourceText && getSecondarySubtitleState(sourceText, String((entry == null ? void 0 : entry.translatedContent) || lineTranslationCache.get(sourceText) || "")).required && !getSecondarySubtitleState(sourceText, String((entry == null ? void 0 : entry.translatedContent) || lineTranslationCache.get(sourceText) || "")).ready;
    const shouldRefreshWindow = currentNeedsTranslation || currentNeedsSecondary || exactTimelineWindowAnchorIndex < 0 || anchorIndex < exactTimelineWindowAnchorIndex || anchorIndex >= exactTimelineWindowAnchorIndex + EXACT_TIMELINE_WINDOW_REFRESH_DISTANCE;
    if (!shouldRefreshWindow) return;
    if (exactTimelineWindowActive && exactTimelineWindowAnchorIndex === anchorIndex) return;
    console.log(`POLYSCRIPT: Prefetching exact subtitle window (${reason}) at ${anchorIndex}.`);
    void ensureExactTimelineTranslationWindow(anchorIndex).catch((error) => {
      console.log(`POLYSCRIPT-ERROR: Exact subtitle window prefetch failed: ${String((error == null ? void 0 : error.message) || error)}`);
    });
  }
  async function translateLine(text) {
    if (!text) return "";
    if (lineTranslationCache.has(text)) return lineTranslationCache.get(text);
    if (lineTranslationPending.has(text) || lineTranslationQueued.has(text)) return null;
    lineTranslationQueue.push(text);
    lineTranslationQueued.add(text);
    pumpLineTranslationQueue();
    return null;
  }
  function getLineTranslationConcurrency() {
    return shouldUseLlmTranslation(getEffectiveTargetLang()) ? 1 : 3;
  }
  function pumpLineTranslationQueue() {
    const maxConcurrency = getLineTranslationConcurrency();
    while (lineTranslationActive < maxConcurrency && lineTranslationQueue.length > 0) {
      const text = lineTranslationQueue.shift();
      if (!text) continue;
      lineTranslationQueued.delete(text);
      if (lineTranslationPending.has(text)) continue;
      const generation = lineTranslationGeneration;
      lineTranslationPending.add(text);
      lineTranslationActive += 1;
      translateLineNow(text, generation).catch(() => {
      }).finally(() => {
        lineTranslationActive = Math.max(0, lineTranslationActive - 1);
        lineTranslationPending.delete(text);
        pumpLineTranslationQueue();
      });
    }
  }
  async function translateLineNow(text, generation) {
    const effectiveTarget = getEffectiveTargetLang();
    const prefersLlmTarget = shouldUseLlmTranslation(effectiveTarget);
    try {
      if (!showedLineTranslateOsd) {
        showedLineTranslateOsd = true;
        core.osd("POLYSCRIPT: Line-by-line translation active", 2e3);
      }
      const translation = await translateText(text, effectiveTarget);
      if (generation !== lineTranslationGeneration) return;
      if (translation) {
        lineTranslationCache.set(text, translation);
      } else if (!prefersLlmTarget) {
        lineTranslationCache.set(text, text);
      }
    } catch (e) {
      if (generation !== lineTranslationGeneration) return;
      if (!prefersLlmTarget) {
        lineTranslationCache.set(text, text);
      } else {
        lineTranslationCache.delete(text);
      }
    } finally {
      if (generation === lineTranslationGeneration && lastOriginalText === text && lastOriginalCueToken && lastOriginalCueToken === subLastDisplayedCueToken) {
        const translatedLine = lineTranslationCache.get(text);
        if (translatedLine) {
          const secondaryState = getSecondarySubtitleState(text, translatedLine);
          ensureSecondarySubtitleTranslation(text, lastOriginalCueToken);
          if (isSecondarySubtitleSatisfied(secondaryState)) {
            scheduleRender(translatedLine, {
              sourceText: secondaryState.text || (!secondaryState.required ? lastOriginalSourceText : ""),
              cueToken: lastOriginalCueToken
            });
          }
        }
      }
      if (generation === lineTranslationGeneration) {
        if (hasExactSubtitleTimeline()) {
          emitTranscriptEntries();
        } else if (liveTranscriptEntries.length) {
          emitLiveTranscriptEntries();
        }
      }
    }
  }
  function getSecondaryTranslationCacheKey(text, target = getSecondaryTargetLang()) {
    const source = String(text || "").trim();
    const lang = normalizeSubtitleTargetLang(target);
    if (!source || !lang) return "";
    return JSON.stringify([lang, source]);
  }
  function getCachedSecondarySubtitleText(sourceText, primaryText = "") {
    const target = getSecondaryTargetLang();
    if (!target) return "";
    const source = String(sourceText || "").trim();
    if (!source) return "";
    if (normalizeSubtitleComparisonText(target) === normalizeSubtitleComparisonText(getEffectiveTargetLang())) return "";
    const cached = secondaryTranslationCache.get(getSecondaryTranslationCacheKey(source, target));
    return getDistinctSecondarySubtitleText(cached, primaryText);
  }
  function getSecondarySubtitleState(sourceText, primaryText = "") {
    const target = getSecondaryTargetLang();
    const source = String(sourceText || "").trim();
    if (!target || !source) {
      return { required: false, ready: true, text: "" };
    }
    if (normalizeSubtitleComparisonText(target) === normalizeSubtitleComparisonText(getEffectiveTargetLang())) {
      return { required: false, ready: true, text: "" };
    }
    const key = getSecondaryTranslationCacheKey(source, target);
    if (!key) {
      return { required: false, ready: true, text: "" };
    }
    if (secondaryTranslationCache.has(key)) {
      const text = getDistinctSecondarySubtitleText(secondaryTranslationCache.get(key), primaryText);
      return {
        required: true,
        ready: true,
        text,
        // Cached but identical to the primary line — the secondary language is the source
        // language, or a name/number both languages share. The pair is complete; there is
        // simply no distinct second line to show, so this must not block rendering (which
        // previously left the previous cue's pair frozen on screen until the next cue).
        duplicate: !text
      };
    }
    ensureSecondarySubtitleTranslation(source);
    return { required: true, ready: false, text: "" };
  }
  function isSecondarySubtitleSatisfied(state) {
    if (!(state == null ? void 0 : state.required)) return true;
    return !!state.ready && (!!String(state.text || "").trim() || !!state.duplicate);
  }
  function ensureSecondarySubtitleTranslation(sourceText, cueToken = subLastDisplayedCueToken) {
    const target = getSecondaryTargetLang();
    const source = String(sourceText || "").trim();
    const key = getSecondaryTranslationCacheKey(source, target);
    if (!key || secondaryTranslationCache.has(key) || secondaryTranslationPending.has(key)) return;
    const nativeTrack = findNativeSecondaryTrack();
    if (nativeTrack && !nativeSecondaryLoadFailed(nativeTrack)) return;
    const generation = secondaryTranslationGeneration;
    secondaryTranslationPending.add(key);
    translateText(source, target).then((translated) => {
      if (generation !== secondaryTranslationGeneration) return;
      const text = String(translated || "").trim();
      secondaryTranslationCache.set(key, text || source);
    }).catch(() => {
      if (generation !== secondaryTranslationGeneration) return;
      secondaryTranslationCache.set(key, source);
    }).finally(() => {
      if (generation === secondaryTranslationGeneration) {
        secondaryTranslationPending.delete(key);
      }
    }).then(() => {
      maybeScheduleRenderForCompletedSecondary();
    });
  }
  function maybeScheduleRenderForCompletedSecondary() {
    const source = String(lastCueSecondarySourceText || "").trim();
    if (!source || !lastRenderedText) return;
    if (!lastRenderedCueToken || lastRenderedCueToken !== subLastDisplayedCueToken) return;
    const secondaryState = getSecondarySubtitleState(source, lastRenderedText);
    if (!isSecondarySubtitleSatisfied(secondaryState)) return;
    scheduleRender(lastRenderedText, {
      sourceText: secondaryState.text || "",
      cueToken: subLastDisplayedCueToken
    });
  }
  async function prefetchSecondarySubtitleWindow(anchorIndex, count = EXACT_TIMELINE_WINDOW_LOOKAHEAD) {
    var _a5, _b;
    if (translatingFile) return false;
    const target = getSecondaryTargetLang();
    if (!target || !Array.isArray(subtitleEntries) || !subtitleEntries.length) return false;
    if (normalizeSubtitleComparisonText(target) === normalizeSubtitleComparisonText(getEffectiveTargetLang())) return false;
    const nativeTrack = findNativeSecondaryTrack();
    if (nativeTrack && !nativeSecondaryLoadFailed(nativeTrack)) return false;
    if (!Number.isFinite(Number(anchorIndex)) || anchorIndex < 0 || anchorIndex >= subtitleEntries.length) return false;
    const start = Math.max(0, Number(anchorIndex) - 2);
    const end = Math.min(subtitleEntries.length, Number(anchorIndex) + count);
    const batch = [];
    for (let i = start; i < end; i += 1) {
      const source = String(((_a5 = subtitleEntries[i]) == null ? void 0 : _a5.sourceContent) || ((_b = subtitleEntries[i]) == null ? void 0 : _b.content) || "").trim();
      const key = getSecondaryTranslationCacheKey(source, target);
      if (!key || secondaryTranslationCache.has(key) || secondaryTranslationPending.has(key)) continue;
      secondaryTranslationPending.add(key);
      batch.push({ key, source });
    }
    if (!batch.length) return true;
    const generation = secondaryTranslationGeneration;
    try {
      const texts = batch.map((item) => item.source.replace(/\n/g, " <|ps_line|> "));
      const translated = await translateBatch(texts, target);
      if (generation === secondaryTranslationGeneration) {
        batch.forEach((item, index) => {
          const restored = restoreLineBreaks(translated[index]).trim();
          secondaryTranslationCache.set(item.key, restored || item.source);
        });
      }
      return true;
    } catch (error) {
      if (generation === secondaryTranslationGeneration) {
        batch.forEach((item) => {
          secondaryTranslationCache.set(item.key, item.source);
        });
      }
      console.log(`POLYSCRIPT-WARN: Secondary subtitle prefetch failed: ${String((error == null ? void 0 : error.message) || error)}`);
      return false;
    } finally {
      if (generation === secondaryTranslationGeneration) {
        batch.forEach((item) => {
          secondaryTranslationPending.delete(item.key);
        });
      }
      maybeScheduleRenderForCompletedSecondary();
    }
  }
  function getExactTimelineFullFileTranslationRequestKey() {
    if (!polyscriptEnabled || usingFullFileTranslation || usingNativeTargetSubs) return "";
    if (!subtitleEntriesSourceKey) return "";
    if (!hasExactSubtitleTimeline()) return "";
    return JSON.stringify([
      subtitleEntriesSourceKey,
      getEffectiveTargetLang(),
      translationProvider,
      llmMode,
      llmCustomTarget,
      llmMetaPrompt,
      llmModel,
      "full-file"
    ]);
  }
  function maybeStartExactTimelineFullFileTranslation(reason = "exact-timeline") {
    const requestKey = getExactTimelineFullFileTranslationRequestKey();
    if (!requestKey) return false;
    if (translatingFile) return false;
    if (exactTimelineFullFileTranslationRequestKey === requestKey) return false;
    exactTimelineFullFileTranslationRequestKey = requestKey;
    console.log(`POLYSCRIPT: Starting full-file translation for exact timeline (${reason}).`);
    void translateCurrentSubtitleFile();
    return true;
  }
  async function ensureExactTimelineTranslationWindow(anchorIndex) {
    if (translatingFile || !hasExactSubtitleTimeline() || usingFullFileTranslation || usingNativeTargetSubs) return false;
    if (!Array.isArray(subtitleEntries) || !subtitleEntries.length) return false;
    if (!Number.isFinite(Number(anchorIndex)) || anchorIndex < 0 || anchorIndex >= subtitleEntries.length) return false;
    const windowStart = Math.max(0, Number(anchorIndex) - 2);
    const windowEnd = Math.min(subtitleEntries.length, Number(anchorIndex) + EXACT_TIMELINE_WINDOW_LOOKAHEAD);
    const entriesToTranslate = subtitleEntries.slice(windowStart, windowEnd).filter((entry) => {
      const source = String((entry == null ? void 0 : entry.content) || "").trim();
      return source && !String((entry == null ? void 0 : entry.translatedContent) || "").trim();
    });
    if (!entriesToTranslate.length) {
      exactTimelineWindowAnchorIndex = Number(anchorIndex);
      return true;
    }
    if (exactTimelineWindowAnchorIndex === Number(anchorIndex) && exactTimelineWindowActive) {
      return false;
    }
    const effectiveTarget = getEffectiveTargetLang();
    const batchSize = shouldUseLlmTranslation(effectiveTarget) ? 8 : 18;
    const generation = ++exactTimelineWindowGeneration;
    exactTimelineWindowAnchorIndex = Number(anchorIndex);
    exactTimelineWindowActive = true;
    try {
      for (let i = 0; i < entriesToTranslate.length; i += batchSize) {
        if (generation !== exactTimelineWindowGeneration) return false;
        const batch = entriesToTranslate.slice(i, i + batchSize);
        const batchTexts = batch.map((entry) => stripSubtitleFormatting(entry.content).replace(/\n/g, " <|ps_line|> "));
        const translations = await translateBatch(batchTexts, effectiveTarget);
        if (generation !== exactTimelineWindowGeneration) return false;
        batch.forEach((entry, index) => {
          const restored = restoreLineBreaks(translations[index]).trim();
          entry.translatedContent = restored;
          if (entry.content && entry.translatedContent) {
            lineTranslationCache.set(entry.content, entry.translatedContent);
          }
        });
        emitTranscriptEntries();
        const timePos = typeof mpv.getNumber === "function" ? mpv.getNumber("time-pos") : null;
        const timeMs = typeof timePos === "number" ? timePos * 1e3 : null;
        const activeEntry = timeMs != null ? findEntryAtTime(subtitleEntries, timeMs, lastActiveSubtitleIndex) : { entry: null, index: -1 };
        if ((activeEntry == null ? void 0 : activeEntry.entry) && batch.includes(activeEntry.entry)) {
          const scene = composeSubtitleScene({
            activeEntry,
            timeMs,
            rawCurrentText: getLiveSubtitleText(),
            exactTimelineMode: true
          });
          if (scene.hasRenderableCue) {
            scheduleRender(scene.currentText, { sourceText: scene.sourceText, cueToken: scene.cueToken });
          }
        }
      }
      return true;
    } catch (error) {
      console.log(`POLYSCRIPT-ERROR: Exact timeline window translation failed: ${String((error == null ? void 0 : error.message) || error)}`);
      return false;
    } finally {
      if (generation === exactTimelineWindowGeneration) {
        exactTimelineWindowActive = false;
      }
    }
  }
  var PS_LINE_PLACEHOLDER = "<|ps_line|>";
  var PS_LINE_PLACEHOLDER_PATTERN = new RegExp(
    "\\s*" + PS_LINE_PLACEHOLDER.split("").map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s*") + "\\s*",
    "gi"
  );
  function restoreLineBreaks(text) {
    return String(text || "").replace(PS_LINE_PLACEHOLDER_PATTERN, "\n");
  }
  var translitTokensCache = /* @__PURE__ */ new Map();
  var TRANSLIT_CACHE_FILE = "@data/translit-cache-v2.json";
  var translitCacheLang = null;
  var TRANSLIT_CACHE_LIMITS = { translit: 5e3, tokens: 3e3, dict: 500 };
  var translitCacheSaveTimer = null;
  function trimMapToLimit(map, limit) {
    while (map.size > limit) {
      const oldest = map.keys().next().value;
      map.delete(oldest);
    }
  }
  function loadPersistedTranslitCaches() {
    try {
      if (!file || typeof file.read !== "function") return;
      if (typeof file.exists === "function" && !file.exists(TRANSLIT_CACHE_FILE)) return;
      const raw = file.read(TRANSLIT_CACHE_FILE);
      if (!raw) return;
      const data = JSON.parse(raw);
      translitCacheLang = typeof data.lang === "string" ? data.lang : null;
      for (const [k, v] of Object.entries(data.translit || {})) {
        if (typeof v === "string" && v) translitCache.set(k, v);
      }
      for (const [k, v] of Object.entries(data.tokens || {})) {
        if (Array.isArray(v) && v.length) {
          translitTokensCache.set(k, v);
          indexTranslitTokens(v);
        }
      }
      for (const [k, v] of Object.entries(data.dict || {})) {
        if (v && typeof v === "object" && !dictCache.has(k)) dictCache.set(k, v);
      }
      console.log(`POLYSCRIPT: Loaded persisted caches (translit=${translitCache.size} tokens=${translitTokensCache.size} dict=${dictCache.size})`);
    } catch (error) {
      console.log(`POLYSCRIPT-WARN: Failed to load persisted translit caches: ${String((error == null ? void 0 : error.message) || error)}`);
    }
  }
  function saveTranslitCachesNow() {
    translitCacheSaveTimer = null;
    try {
      if (!file || typeof file.write !== "function") return;
      trimMapToLimit(translitCache, TRANSLIT_CACHE_LIMITS.translit);
      trimMapToLimit(translitTokensCache, TRANSLIT_CACHE_LIMITS.tokens);
      trimMapToLimit(dictCache, TRANSLIT_CACHE_LIMITS.dict);
      const data = { lang: String(translitCacheLang || ""), translit: {}, tokens: {}, dict: {} };
      for (const [k, v] of translitCache) {
        if (typeof v === "string" && v) data.translit[k] = v;
      }
      for (const [k, v] of translitTokensCache) {
        if (Array.isArray(v) && v.length) data.tokens[k] = v;
      }
      for (const [k, v] of dictCache) {
        if (v && (v.translation || v.translit || Array.isArray(v.dictionary) && v.dictionary.length)) {
          data.dict[k] = v;
        }
      }
      file.write(TRANSLIT_CACHE_FILE, JSON.stringify(data));
    } catch (error) {
      console.log(`POLYSCRIPT-WARN: Failed to save translit caches: ${String((error == null ? void 0 : error.message) || error)}`);
    }
  }
  function scheduleTranslitCacheSave() {
    pumpTranslitSaveDueAt = Date.now() + 3e3;
  }
  loadPersistedTranslitCaches();
  function readingSourceLang() {
    return normalizeLangForSubtitleMatch(getEffectiveTargetLang() || "");
  }
  function ensureTranslitCacheMatchesLanguage() {
    const lang = String(readingSourceLang() || "");
    if (translitCacheLang === lang) return;
    if (translitCacheLang !== null) {
      console.log(`POLYSCRIPT: Reading language changed (${translitCacheLang} -> ${lang}); clearing cached readings.`);
      translitCache.clear();
      translitTokensCache.clear();
      translitPending.clear();
      translitTokenUpgradeAttempted.clear();
      translitCharCache.clear();
    }
    translitCacheLang = lang;
  }
  function isKoreanReadingLanguage(language = readingSourceLang()) {
    const normalized = normalizeLangForSubtitleMatch(language || "");
    return normalized === "ko" || normalized.startsWith("ko-");
  }
  function getLocalKoreanRomanization(text) {
    const value = String(text || "").trim();
    if (!value || !/[\p{Script=Hangul}]/u.test(value)) return "";
    try {
      const romanized = romanize(value, {
        usePronunciationRules: true,
        useHyphen: true
      });
      return String(romanized || "").trim();
    } catch (error) {
      console.log(`POLYSCRIPT-WARN: Local Korean romanization failed: ${String((error == null ? void 0 : error.message) || error)}`);
      return "";
    }
  }
  async function fetchTransliterationBatch(texts) {
    var _a5;
    ensureTranslitCacheMatchesLanguage();
    const wanted = Array.from(new Set((texts || []).map((t) => String(t || "")).filter(Boolean))).filter((t) => !translitTokensCache.has(t) && !translitPending.has(t)).slice(0, 40);
    if (!wanted.length) return;
    wanted.forEach((t) => translitPending.add(t));
    let anyStored = false;
    try {
      if (isKoreanReadingLanguage()) {
        wanted.forEach((text) => {
          const reading = getLocalKoreanRomanization(text);
          if (!reading) return;
          translitTokensCache.set(text, [{ t: text, r: reading }]);
          translitCache.set(normalizeWord(text), reading);
          anyStored = true;
        });
        if (anyStored) return;
      }
      try {
        const base = String(polyscriptBaseUrl || DEFAULT_POLYSCRIPT_BASE_URL).replace(/\/+$/, "");
        const resp = await authedPost(`${base}/api/transcript/transliterate`, {
          headers: { "Content-Type": "application/json" },
          data: { texts: wanted, source_lang: readingSourceLang() }
        });
        const json = (resp == null ? void 0 : resp.data) && typeof resp.data === "object" ? resp.data : null;
        if ((resp == null ? void 0 : resp.statusCode) >= 200 && (resp == null ? void 0 : resp.statusCode) < 300 && json) {
          wanted.forEach((text, i) => {
            const reading = Array.isArray(json.readings) ? String(json.readings[i] || "").trim() : "";
            const tokens = Array.isArray(json.tokens) && Array.isArray(json.tokens[i]) ? json.tokens[i] : null;
            if (tokens && tokens.some((t) => t && String(t.r || "").trim())) {
              tokens.forEach((tok) => {
                if (tok && typeof tok.r === "string") tok.r = normalizeReadingCasing(tok.r, tok.t || text);
              });
              translitTokensCache.set(text, tokens);
              indexTranslitTokens(tokens);
              anyStored = true;
            }
            if (reading) {
              translitCache.set(normalizeWord(text), normalizeReadingCasing(reading, text));
              anyStored = true;
            }
          });
          if (anyStored) return;
        }
        if (!translitBackendFailureLogged) {
          translitBackendFailureLogged = true;
          console.log(`POLYSCRIPT: transliteration backend unavailable (status=${(_a5 = resp == null ? void 0 : resp.statusCode) != null ? _a5 : "none"}), Google fallback in use \u2014 sign in if this persists`);
        }
      } catch (backendError) {
        if (!translitBackendFailureLogged) {
          translitBackendFailureLogged = true;
          console.log(`POLYSCRIPT: transliteration backend request failed (${String((backendError == null ? void 0 : backendError.message) || backendError)}), Google fallback in use`);
        }
      }
      for (let start = 0; start < wanted.length; start += 4) {
        await Promise.all(wanted.slice(start, start + 4).map(async (text) => {
          try {
            const url = `https://translate.googleapis.com/translate_a/single?client=${GOOGLE_TRANSLATE_CLIENT}&sl=${encodeURIComponent(readingSourceLang())}&tl=${encodeURIComponent(DICT_LANG)}&dt=rm&q=${encodeURIComponent(text)}`;
            const res = await safeHttpGet(url);
            const data = res.data;
            let translit = "";
            if (data && data[0] && data[0][data[0].length - 1] && data[0][data[0].length - 1][3]) {
              translit = data[0][data[0].length - 1][3] || "";
            }
            if (translit) {
              translitCache.set(normalizeWord(text), normalizeReadingCasing(translit, text));
              anyStored = true;
            }
          } catch (_) {
          }
        }));
      }
    } finally {
      wanted.forEach((t) => {
        const key = normalizeWord(t);
        if (!translitTokensCache.has(t) && !translitCache.has(key)) {
          translitCache.set(key, "");
        }
        translitPending.delete(t);
      });
      if (anyStored) {
        scheduleTranslitCacheSave();
        if (lastRenderedText) scheduleRender(lastRenderedText);
      }
    }
  }
  var TRANSLIT_PREFETCH_CUES = 30;
  function prefetchUpcomingTransliterations() {
    if (!showTransliteration || !Array.isArray(subtitleEntries) || !subtitleEntries.length) return;
    let nowMs = null;
    try {
      const timePos = typeof mpv.getNumber === "function" ? mpv.getNumber("time-pos") : null;
      if (Number.isFinite(timePos)) nowMs = timePos * 1e3;
    } catch (_) {
    }
    if (nowMs == null) return;
    const segs = /* @__PURE__ */ new Set();
    let taken = 0;
    for (const entry of subtitleEntries) {
      if (taken >= TRANSLIT_PREFETCH_CUES || segs.size >= 240) break;
      const start = Number(entry == null ? void 0 : entry.startMs);
      if (!Number.isFinite(start) || start < nowMs) continue;
      taken += 1;
      const text = String(entry.translatedContent || entry.content || "").replace(/\\n|\\N/g, "\n");
      for (const line of text.split("\n")) {
        const lang = detectSegmentationLangForText(line);
        if (!lang) continue;
        for (const seg of segmentText(line, lang, true)) {
          const segText = seg.text || "";
          if (!seg.isWord || !segText.trim()) continue;
          if (!shouldTransliterate(segText)) continue;
          if (translitTokensCache.has(segText) || translitCache.has(normalizeWord(segText))) continue;
          segs.add(segText);
          if (segs.size >= 240) break;
        }
      }
    }
    if (segs.size && !translitPrefetchRunning) {
      const all = Array.from(segs);
      translitPrefetchRunning = true;
      void (async () => {
        try {
          for (let i = 0; i < all.length; i += 40) {
            await fetchTransliterationBatch(all.slice(i, i + 40));
          }
        } catch (_) {
        } finally {
          translitPrefetchRunning = false;
        }
      })();
    }
  }
  function normalizeReadingCasing(reading, baseText) {
    const value = String(reading || "");
    return value && /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/u.test(String(baseText || "")) ? value.toLocaleLowerCase("en-US") : value;
  }
  function syntheticTokensFromFlatUnits(segText, flatReading) {
    const chars = Array.from(String(segText || ""));
    const hanRe = /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/u;
    const hanCount = chars.filter((ch) => hanRe.test(ch)).length;
    if (!hanCount) return null;
    const syllables = String(flatReading || "").trim().split(/\s+/).filter(Boolean);
    if (syllables.length !== hanCount) return null;
    let i = 0;
    return chars.map((ch) => hanRe.test(ch) ? { t: ch, r: normalizeReadingCasing(syllables[i++], ch) } : { t: ch, r: "" });
  }
  function indexTranslitTokens(tokens) {
    const hanRe = /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/u;
    for (const tok of tokens || []) {
      const t = String((tok == null ? void 0 : tok.t) || "");
      const r = String((tok == null ? void 0 : tok.r) || "").trim();
      if (!r || Array.from(t).length !== 1 || !hanRe.test(t)) continue;
      if (!translitCharCache.has(t)) translitCharCache.set(t, normalizeReadingCasing(r, t));
    }
  }
  function tokensFromCharCache(segText) {
    const hanRe = /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/u;
    const chars = Array.from(String(segText || ""));
    if (!chars.length || !chars.some((ch) => hanRe.test(ch))) return null;
    if (!chars.every((ch) => !hanRe.test(ch) || translitCharCache.has(ch))) return null;
    return chars.map((ch) => hanRe.test(ch) ? { t: ch, r: translitCharCache.get(ch) } : { t: ch, r: "" });
  }
  function buildWordRubyHtml(word, tokens) {
    const list = Array.isArray(tokens) ? tokens : [];
    const concat = list.map((t) => String((t == null ? void 0 : t.t) || "")).join("");
    if (!concat || concat.replace(/\s+/g, "") !== String(word).replace(/\s+/g, "")) return "";
    let html = "";
    for (const tok of list) {
      const bare = String((tok == null ? void 0 : tok.t) || "");
      if (!bare) continue;
      const readingRaw = String((tok == null ? void 0 : tok.r) || "").trim();
      const reading = normalizeReadingCasing(readingRaw, bare);
      html += reading ? `<ruby>${escapeHtml(bare)}<rt>${escapeHtml(reading)}</rt></ruby>` : escapeHtml(bare);
    }
    return html;
  }
  function cleanWord(word) {
    return word.replace(/[.,!?;:"'()]/g, "").trim();
  }
  function normalizeWord(word) {
    return cleanWord(word).toLowerCase();
  }
  function getSpeakableText(text) {
    const raw = String(text || "");
    try {
      const trimmed = raw.replace(/^[\s\p{P}]+|[\s\p{P}]+$/gu, "").trim();
      return trimmed || raw.trim();
    } catch {
      return cleanWord(raw) || raw.trim();
    }
  }
  function shouldTransliterate(word) {
    if (!word || word.length > 20) return false;
    if (/^[a-zA-Z0-9\s.,!?'"-]+$/.test(word)) return false;
    return true;
  }
  function shouldLookup(word) {
    if (!word || word.length > 24) return false;
    if (/^\s+$/.test(word)) return false;
    return true;
  }
  function parseDictionary(data) {
    if (!data || !data[12]) return [];
    return data[12].map((posEntry) => ({
      pos: posEntry[0],
      definitions: (posEntry[1] || []).map((defEntry) => ({
        def: defEntry[0],
        example: defEntry[2] || null
      }))
    }));
  }
  function inferMorphologyLanguage(text) {
    const sourceText = String(text || "");
    if (/[\u1F00-\u1FFF]/u.test(sourceText)) return "grc";
    const selectedTrack = getSelectedSubTrack();
    const trackLang = normalizeLangForSubtitleMatch((selectedTrack == null ? void 0 : selectedTrack.lang) || (selectedTrack == null ? void 0 : selectedTrack.language) || "");
    if (trackLang === "la") return "lat";
    return "";
  }
  function mergeDictionaryEntries(primaryEntries, extraEntries) {
    const merged = Array.isArray(primaryEntries) ? [...primaryEntries] : [];
    const seen = new Set(merged.map((entry) => JSON.stringify(entry)));
    (Array.isArray(extraEntries) ? extraEntries : []).forEach((entry) => {
      const key = JSON.stringify(entry);
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(entry);
      }
    });
    return merged;
  }
  function morphologyDefinitionsToDictionaryEntries(morphology) {
    var _a5;
    if (!morphology || !Array.isArray(morphology.definitions) || morphology.definitions.length === 0) {
      return [];
    }
    const preferredPos = String(((_a5 = morphology.preferredAnalysis) == null ? void 0 : _a5.partOfSpeech) || "").trim();
    return [
      {
        pos: preferredPos ? `${preferredPos} \xB7 LSJ` : "LSJ",
        definitions: morphology.definitions.map((definition) => ({
          def: (definition == null ? void 0 : definition.gloss) || "",
          example: null
        })).filter((definition) => definition.def)
      }
    ].filter((entry) => entry.definitions.length > 0);
  }
  async function fetchMorphologyAssist(text) {
    const language = inferMorphologyLanguage(text);
    if (!language) return null;
    try {
      const resp = await safeHttpPost(`${polyscriptBaseUrl}/api/morphology/analyze-word`, {
        headers: {
          "Content-Type": "application/json"
        },
        data: {
          language,
          surface: String(text || ""),
          includeDefinitions: true,
          includeParadigms: true
        },
        timeout: 3
      });
      const data = resp == null ? void 0 : resp.data;
      if (data && typeof data === "object") {
        if (!data.language) data.language = language;
        return data;
      }
      return null;
    } catch (_) {
      return null;
    }
  }
  function normalizeLookupInfo(data) {
    if (data && typeof data === "object" && !Array.isArray(data)) {
      return {
        translation: typeof data.translation === "string" ? data.translation : "",
        translit: typeof data.transliteration === "string" ? data.transliteration : typeof data.translit === "string" ? data.translit : "",
        dictionary: Array.isArray(data.dictionary) ? data.dictionary : [],
        morphology: data.morphology && typeof data.morphology === "object" ? data.morphology : null
      };
    }
    let translation = "";
    if (data && data[0]) {
      data[0].forEach((seg) => {
        if (seg[0]) translation += seg[0];
      });
    }
    let translit = "";
    if (data && data[0] && data[0][data[0].length - 1] && data[0][data[0].length - 1][3]) {
      translit = data[0][data[0].length - 1][3] || "";
    }
    return {
      translation,
      translit,
      dictionary: parseDictionary(data),
      morphology: null
    };
  }
  function formatMorphologyFeatureLabel(key) {
    const labels = {
      partOfSpeech: "Part of speech",
      citationForm: "Citation form"
    };
    if (labels[key]) return labels[key];
    return String(key || "").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/\b\w/g, (match) => match.toUpperCase());
  }
  function summarizeMorphologyAnalysis(analysis) {
    if (!analysis || typeof analysis !== "object") return "";
    const parts = [];
    if (analysis.partOfSpeech) parts.push(analysis.partOfSpeech);
    const featureOrder = ["case", "number", "gender", "person", "tense", "voice", "mood", "degree", "declension", "dialect"];
    const features = analysis.features && typeof analysis.features === "object" ? analysis.features : {};
    const seen = /* @__PURE__ */ new Set();
    featureOrder.forEach((key) => {
      const value = features[key];
      if (value) {
        parts.push(value);
        seen.add(key);
      }
    });
    Object.entries(features).filter(([key, value]) => value && !seen.has(key)).sort(([left], [right]) => left.localeCompare(right)).forEach(([, value]) => {
      parts.push(value);
    });
    return parts.join(" \u2022 ");
  }
  function buildParadigmPreview(morphology) {
    const firstParadigm = Array.isArray(morphology == null ? void 0 : morphology.paradigms) ? morphology.paradigms.find((item) => item && Array.isArray(item.rows) && item.rows.length > 0) : null;
    if (!firstParadigm) return null;
    const headers = Array.isArray(firstParadigm.headers) ? firstParadigm.headers.filter(Boolean).slice(0, 4) : [];
    const rows = Array.isArray(firstParadigm.rows) ? firstParadigm.rows.filter((row) => Array.isArray(row) && row.length > 1).filter((row) => String(row[0] || "").trim().toLowerCase() !== "notes:").slice(0, 4).map((row) => row.slice(0, Math.max(headers.length || 0, 4)).map((cell) => String(cell || "").trim())) : [];
    if (rows.length === 0) return null;
    return {
      title: firstParadigm.title || "Paradigm",
      headers,
      rows
    };
  }
  function buildParadigmPreviewHtml(morphology) {
    const preview = buildParadigmPreview(morphology);
    if (!preview) return "";
    const headerHtml = preview.headers.length ? `<thead><tr>${preview.headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>` : "";
    const rowsHtml = preview.rows.map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<th>${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("");
    return `
    <div class="ps-dict-paradigm">
      <div class="ps-dict-paradigm-title">${escapeHtml(preview.title)}</div>
      <table class="ps-dict-paradigm-table">
        ${headerHtml}
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
  }
  function buildMorphologyTooltipHtml(morphology) {
    var _a5;
    if (!morphology || typeof morphology !== "object") return "";
    const preferred = morphology.preferredAnalysis || ((_a5 = morphology.analyses) == null ? void 0 : _a5[0]) || null;
    const featureSource = (preferred == null ? void 0 : preferred.features) && typeof preferred.features === "object" ? preferred.features : {};
    const featureEntries = Object.entries(featureSource).filter(([, value]) => value != null && value !== "");
    const summary = summarizeMorphologyAnalysis(preferred);
    const lemma = morphology.citationForm || morphology.lemma || (preferred == null ? void 0 : preferred.lemma) || "";
    const parts = [];
    if (lemma) {
      parts.push(`<div class="ps-dict-lemma">${escapeHtml(lemma)}</div>`);
    }
    if (summary) {
      parts.push(`<div class="ps-dict-morph-summary">${escapeHtml(summary)}</div>`);
    }
    if (featureEntries.length > 0) {
      const chips = featureEntries.map(([key, value]) => `<span class="ps-dict-chip">${escapeHtml(`${formatMorphologyFeatureLabel(key)}: ${value}`)}</span>`).join("");
      parts.push(`<div class="ps-dict-chips">${chips}</div>`);
    }
    const alternateAnalyses = Array.isArray(morphology.analyses) ? morphology.analyses.filter((analysis) => analysis && analysis !== preferred).map((analysis) => summarizeMorphologyAnalysis(analysis)).filter(Boolean).slice(0, 2) : [];
    if (alternateAnalyses.length > 0) {
      parts.push(`<div class="ps-dict-note">Also possible: ${escapeHtml(alternateAnalyses.join(" / "))}</div>`);
    } else if (Array.isArray(morphology.paradigms) && morphology.paradigms.length > 0) {
      parts.push(`<div class="ps-dict-note">Paradigm preview</div>`);
    }
    const paradigmHtml = buildParadigmPreviewHtml(morphology);
    if (paradigmHtml) {
      parts.push(paradigmHtml);
    }
    if (!parts.length) return "";
    return `<div class="ps-dict-morphology">${parts.join("")}</div>`;
  }
  function truncateLookupCopy(text, maxLength = 180) {
    const normalized = String(text || "").replace(/\s+/g, " ").trim();
    if (!normalized || normalized.length <= maxLength) return normalized;
    const sliced = normalized.slice(0, maxLength);
    const boundary = sliced.lastIndexOf(" ");
    return `${(boundary > 80 ? sliced.slice(0, boundary) : sliced).trim()}\u2026`;
  }
  function hasExpandedLookupDetails(info) {
    const morphology = info == null ? void 0 : info.morphology;
    const analysesCount = Array.isArray(morphology == null ? void 0 : morphology.analyses) ? morphology.analyses.length : 0;
    const hasParadigms = Array.isArray(morphology == null ? void 0 : morphology.paradigms) && morphology.paradigms.length > 0;
    const hasRichCitation = Boolean(String((morphology == null ? void 0 : morphology.citationForm) || "").trim());
    const dictionaryEntries = Array.isArray(info == null ? void 0 : info.dictionary) ? info.dictionary : [];
    const hasDenseDictionary = dictionaryEntries.some((entry) => {
      const definitions = Array.isArray(entry == null ? void 0 : entry.definitions) ? entry.definitions : [];
      return definitions.length > 1 || definitions.some((definition) => String((definition == null ? void 0 : definition.def) || "").trim().length > 180);
    });
    return analysesCount > 1 || hasParadigms || hasRichCitation || hasDenseDictionary;
  }
  function inferLookupLanguage(word, info = null) {
    var _a5;
    const morphologyLanguage = normalizeLangForSubtitleMatch(((_a5 = info == null ? void 0 : info.morphology) == null ? void 0 : _a5.language) || "");
    if (morphologyLanguage === "grc" || morphologyLanguage === "lat") return morphologyLanguage;
    const selectedTrack = getSelectedSubTrack();
    const selectedTrackLang = normalizeLangForSubtitleMatch((selectedTrack == null ? void 0 : selectedTrack.lang) || (selectedTrack == null ? void 0 : selectedTrack.language) || "");
    if (selectedTrackLang === "la") return "lat";
    const sourceText = String(word || "");
    if (/[\u1F00-\u1FFF]/u.test(sourceText)) return "grc";
    return "";
  }
  function getLookupReferenceTerm(word, info = null) {
    var _a5, _b;
    const candidates = [
      (_a5 = info == null ? void 0 : info.morphology) == null ? void 0 : _a5.lemma,
      (_b = info == null ? void 0 : info.morphology) == null ? void 0 : _b.citationForm,
      word
    ];
    for (const candidate of candidates) {
      const text = String(candidate || "").trim();
      if (!text) continue;
      const headword = text.split(/[;,/]/)[0].trim();
      if (headword) return headword;
    }
    return String(word || "").trim();
  }
  function buildLookupLinks(word, info = null) {
    const cleanWord2 = String(word || "").trim();
    const lookupLanguage = inferLookupLanguage(cleanWord2, info);
    const referenceTerm = getLookupReferenceTerm(cleanWord2, info);
    const encodedWord = encodeURIComponent(cleanWord2);
    const encodedReferenceTerm = encodeURIComponent(referenceTerm);
    const googleSourceLanguage = lookupLanguage === "lat" ? "la" : "auto";
    const links = [
      {
        label: "Google Translate",
        href: `https://translate.google.com/?sl=${googleSourceLanguage}&tl=en&text=${encodedWord}&op=translate`
      }
    ];
    if (lookupLanguage === "grc" || lookupLanguage === "lat") {
      links.push(
        {
          label: "Logeion",
          href: `https://logeion.uchicago.edu/${encodedReferenceTerm}`
        },
        {
          label: "Wiktionary",
          href: `https://en.wiktionary.org/wiki/${encodedReferenceTerm}`
        }
      );
    }
    links.push({
      label: "Search",
      href: `https://www.google.com/search?q=define+${encodedReferenceTerm}`
    });
    return links;
  }
  function buildLookupLinksHtml(word, info = null) {
    const links = buildLookupLinks(word, info);
    if (!links.length) return "";
    return `<div class="ps-dict-links">${links.map((link) => `<a class="ps-dict-link" href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`).join("")}</div>`;
  }
  async function fetchWordInfo(word) {
    const key = normalizeWord(word);
    if (!key || dictCache.has(key) || dictPending.has(key)) return;
    if (!shouldLookup(key)) return;
    dictPending.add(key);
    try {
      if (isKoreanReadingLanguage()) {
        const [translation, morphology2] = await Promise.all([
          translateTextGoogle(key, DICT_LANG, "ko"),
          fetchMorphologyAssist(key)
        ]);
        const info2 = {
          translation: String(translation || "").trim(),
          translit: getLocalKoreanRomanization(key),
          dictionary: [],
          morphology: morphology2 || null
        };
        info2.dictionary = mergeDictionaryEntries(info2.dictionary, morphologyDefinitionsToDictionaryEntries(morphology2));
        dictCache.set(key, info2);
        if (info2.translit) translitCache.set(key, info2.translit);
        scheduleTranslitCacheSave();
        return;
      }
      const url = `https://translate.googleapis.com/translate_a/single?client=${GOOGLE_TRANSLATE_CLIENT}&sl=${encodeURIComponent(readingSourceLang())}&tl=${encodeURIComponent(DICT_LANG)}&dt=t&dt=rm&dt=md&dt=ex&q=${encodeURIComponent(key)}`;
      const [translationResp, morphology] = await Promise.all([
        safeHttpGet(url),
        fetchMorphologyAssist(key)
      ]);
      const info = normalizeLookupInfo(translationResp.data);
      info.dictionary = mergeDictionaryEntries(info.dictionary, morphologyDefinitionsToDictionaryEntries(morphology));
      info.morphology = morphology || info.morphology || null;
      dictCache.set(key, info);
      const { translit } = info;
      if (translit) translitCache.set(key, translit);
      scheduleTranslitCacheSave();
    } catch (e) {
      dictCache.set(key, { translation: "", translit: "", dictionary: [], morphology: null });
    } finally {
      dictPending.delete(key);
      scheduleDictionaryOverlayRefresh();
    }
  }
  function segmentText(text, lang, forceSegmentation = false) {
    if (!isSegmentationEnabled() && !forceSegmentation) {
      return text.split(/(\s+)/).filter((t) => t.length > 0).map((t) => ({
        text: t,
        isWord: !/^\s+$/.test(t)
      }));
    }
    const needsSegmentation = ["th", "zh", "ja", "lo", "km", "my"].some(
      (l) => lang && lang.startsWith(l)
    );
    if (needsSegmentation && typeof Intl !== "undefined" && Intl.Segmenter) {
      try {
        const segmenter = new Intl.Segmenter(lang, { granularity: "word" });
        return Array.from(segmenter.segment(text)).map((s) => ({
          text: s.segment,
          isWord: !!s.isWordLike
        }));
      } catch (e) {
      }
    }
    return text.split(/(\s+)/).filter((t) => t.length > 0).map((t) => ({
      text: t,
      isWord: !/^\s+$/.test(t)
    }));
  }
  function buildTooltipHtml(wordKey, displayWord) {
    var _a5;
    const info = dictCache.get(wordKey);
    if (!info) {
      const headerWord2 = String(displayWord || wordKey || "").trim();
      if (!headerWord2) return "";
      return `<div class="ps-dict-word">${escapeHtml(headerWord2)}</div><div class="ps-dict-translation">\u2026</div>`;
    }
    const parts = [];
    const headerWord = String(displayWord || wordKey || "").trim();
    if (headerWord) {
      parts.push(`<div class="ps-dict-word">${escapeHtml(headerWord)}</div>`);
    }
    if (info.translit) {
      parts.push(`<div class="ps-dict-translit">${escapeHtml(normalizeReadingCasing(info.translit, displayWord))}</div>`);
    }
    if (info.translation) {
      parts.push(`<div class="ps-dict-translation">${escapeHtml(info.translation)}</div>`);
    }
    const morphologyHtml = buildMorphologyTooltipHtml(info.morphology);
    if (morphologyHtml) {
      parts.push(morphologyHtml);
    }
    if (info.dictionary && info.dictionary.length) {
      const section = [];
      info.dictionary.slice(0, 1).forEach((pos) => {
        section.push(`<div class="ps-dict-pos">${escapeHtml(pos.pos)}</div>`);
        pos.definitions.slice(0, 1).forEach((def) => {
          section.push(`<div class="ps-dict-def">- ${escapeHtml(truncateLookupCopy(def.def, 220))}</div>`);
        });
      });
      if (section.length) {
        parts.push(`<div class="ps-dict-section">${section.join("")}</div>`);
      }
    }
    if (hasExpandedLookupDetails(info)) {
      const expandedSection = [];
      if (Array.isArray(info.dictionary) && info.dictionary.length) {
        const dictionaryRows = [];
        info.dictionary.forEach((pos) => {
          dictionaryRows.push(`<div class="ps-dict-pos">${escapeHtml(pos.pos)}</div>`);
          pos.definitions.forEach((def) => {
            dictionaryRows.push(`<div class="ps-dict-def">- ${escapeHtml(def.def)}</div>`);
            if (def.example) {
              dictionaryRows.push(`<div class="ps-dict-example">e.g. "${escapeHtml(def.example)}"</div>`);
            }
          });
        });
        if (dictionaryRows.length) {
          expandedSection.push(`<div class="ps-dict-section">${dictionaryRows.join("")}</div>`);
        }
      }
      if (Array.isArray((_a5 = info == null ? void 0 : info.morphology) == null ? void 0 : _a5.paradigms) && info.morphology.paradigms.length > 0) {
        const paradigmTables = info.morphology.paradigms.filter((item) => item && Array.isArray(item.rows) && item.rows.length > 0).slice(0, 6).map((paradigm) => {
          const headers = Array.isArray(paradigm.headers) ? paradigm.headers.filter((header) => String(header || "").trim()) : [];
          const headerHtml = headers.length ? `<thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>` : "";
          const rowsHtml = paradigm.rows.filter((row) => Array.isArray(row) && row.length > 0).map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<th>${escapeHtml(String(cell || "").trim())}</th>` : `<td>${escapeHtml(String(cell || "").trim())}</td>`).join("")}</tr>`).join("");
          return `
            <div class="ps-dict-paradigm">
              <div class="ps-dict-paradigm-title">${escapeHtml(paradigm.title || "Paradigm")}</div>
              <table class="ps-dict-paradigm-table">
                ${headerHtml}
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          `;
        }).join("");
        if (paradigmTables) expandedSection.push(paradigmTables);
      }
      if (expandedSection.length) {
        parts.push(`<div class="ps-dict-details-body">${expandedSection.join("")}</div>`);
      }
    }
    parts.push(buildLookupLinksHtml(displayWord || wordKey, info));
    return parts.join("");
  }
  var LLM_PROMPTS = {
    translate: (text, target, metaPrompt) => ({
      system: `You are a translator. Translate the following numbered subtitle lines to ${target}.
Output each translation on its own line, keeping the same [number] prefix.
Only output the translations, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    simplify: (text, metaPrompt) => ({
      system: `Simplify the following numbered subtitle lines to make them easier to understand. Use simple words and short sentences.
Output each simplified line with the same [number] prefix.
Only output the simplified text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    eli5: (text, metaPrompt) => ({
      system: `Explain the following numbered subtitle lines as if talking to a 5-year-old. Use very simple words and concepts.
Output each line with the same [number] prefix.
Only output the simplified text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    beginner: (text, metaPrompt) => ({
      system: `Rewrite the following numbered subtitle lines for language learners. Use simple vocabulary, clear grammar, and avoid idioms.
Output each line with the same [number] prefix.
Only output the simplified text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    addEmojis: (text, metaPrompt) => ({
      system: `Add relevant emojis to the following numbered subtitle lines to make them more engaging. Keep the original text intact, just add emojis where appropriate.
Output each line with the same [number] prefix.
Only output the enhanced text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    addTimestamps: (text, metaPrompt) => ({
      system: `Add brief context hints in brackets to the following numbered subtitle lines when helpful. These hints should clarify who is speaking, the tone, or situational context.
Output each line with the same [number] prefix.
Only output the enhanced text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    addVocab: (text, metaPrompt) => ({
      system: `For the following numbered subtitle lines, identify and mark key vocabulary words by putting them in **bold**. These should be words that are useful for language learners.
Output each line with the same [number] prefix.
Only output the enhanced text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    explainCulture: (text, sourceLang, metaPrompt) => ({
      system: `For each numbered subtitle line, add a brief cultural note in parentheses if there are idioms, cultural references, or context that might not be obvious to non-native speakers.
Keep the original text and add explanation in parentheses after it.
Output each line with the same [number] prefix.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    formal: (text, metaPrompt) => ({
      system: `Rewrite the following numbered subtitle lines in a formal, professional tone. Use proper grammar and sophisticated vocabulary.
Output each line with the same [number] prefix.
Only output the transformed text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    casual: (text, metaPrompt) => ({
      system: `Rewrite the following numbered subtitle lines in a casual, conversational tone. Use relaxed language as if talking to a friend.
Output each line with the same [number] prefix.
Only output the transformed text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    poetic: (text, metaPrompt) => ({
      system: `Rewrite the following numbered subtitle lines in a poetic, lyrical style. Use beautiful language, metaphors, and rhythm where appropriate.
Output each line with the same [number] prefix.
Only output the transformed text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    humorous: (text, metaPrompt) => ({
      system: `Rewrite the following numbered subtitle lines in a humorous, witty way. Add jokes, puns, or funny observations where appropriate while keeping the meaning.
Output each line with the same [number] prefix.
Only output the transformed text, nothing else.
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}`,
      user: text
    }),
    custom: (text, prompt, metaPrompt) => ({
      system: `${prompt}
${metaPrompt ? `
Additional instructions: ${metaPrompt}` : ""}

The input has numbered lines like [0], [1], etc.
Output each transformed line with the same [number] prefix.
Only output the transformed text, nothing else.`,
      user: text
    })
  };
  async function callPolyscriptLLM(messages, options = {}) {
    var _a5, _b, _c;
    const token = await getValidPolyscriptToken();
    if (!token) {
      const now = Date.now();
      if ((llmMode === "translate" || llmMode === "custom" || llmMode === "explainCulture") && now - lastMissingLoginOsdAt > 3e4) {
        lastMissingLoginOsdAt = now;
        const blocked = getLangLabel(getEffectiveTargetLang()) || getEffectiveTargetLang();
        core.osd(`POLYSCRIPT: ${blocked} subtitles need Sign In (Polyscript Panel -> Account).`, 4e3);
      }
      void postTelemetryEvent("llm.request_failed", {
        level: "warning",
        feature: "llm",
        outcome: "missing_token"
      });
      throw new Error("Polyscript token not set.");
    }
    void postTelemetryEvent("llm.request_submitted", {
      feature: "llm",
      outcome: "submitted",
      properties: {
        model: options.model || llmModel,
        message_count: Array.isArray(messages) ? messages.length : 0,
        llm_mode: llmMode
      }
    });
    const resp = await authedPost(`${polyscriptBaseUrl}/api/llm/chat`, {
      headers: {
        "Content-Type": "application/json"
      },
      invalidateOnUnauthorized: true,
      data: {
        messages,
        model: options.model || llmModel,
        max_tokens: options.maxTokens || llmMaxTokens,
        temperature: options.temperature || llmTemperature
      }
    });
    if ((resp == null ? void 0 : resp.statusCode) === 401) {
      throw new Error("Session expired. Sign in again.");
    }
    if (resp.statusCode && resp.statusCode >= 400) {
      void postTelemetryEvent("llm.request_failed", {
        level: "error",
        feature: "llm",
        outcome: "http_error",
        properties: { status: resp.statusCode }
      });
      throw new Error(`Polyscript API error: ${resp.statusCode} ${resp.text || ""}`);
    }
    const data = parseJsonPayload(resp.data || resp.text) || {};
    const content = data.content || data.text || data.result || data.translation || data.output_text || ((_c = (_b = (_a5 = data.choices) == null ? void 0 : _a5[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "";
    void postTelemetryEvent("llm.request_completed", {
      feature: "llm",
      outcome: "success",
      properties: {
        model: options.model || llmModel,
        response_chars: String(content || "").length
      }
    });
    return String(content || "");
  }
  function describeTranslationError(error) {
    if (!error) return "unknown error";
    if (typeof error === "string") return error;
    const fields = ["message", "localizedDescription", "description", "code", "statusCode", "status"];
    const details = fields.map((field) => {
      var _a5;
      return `${field}=${String((_a5 = error[field]) != null ? _a5 : "").trim()}`;
    }).filter((field) => !field.endsWith("="));
    if (details.length) return details.join(", ");
    try {
      const encoded = JSON.stringify(error);
      if (encoded && encoded !== "{}") return encoded;
    } catch (_) {
    }
    return String(error);
  }
  async function translateTextGoogleRelay(text, target, source = "auto") {
    const base = String(polyscriptBaseUrl || DEFAULT_POLYSCRIPT_BASE_URL).replace(/\/+$/, "");
    const relay = await safeHttpPost(`${base}/api/transcript/translate/free`, {
      headers: { "Content-Type": "application/json" },
      data: { texts: [String(text || "")], source_lang: source || "auto", target_lang: target }
    });
    const payload = typeof (relay == null ? void 0 : relay.data) === "object" && (relay == null ? void 0 : relay.data) ? relay.data : parseJsonPayload((relay == null ? void 0 : relay.data) || (relay == null ? void 0 : relay.text));
    const translated = Array.isArray(payload == null ? void 0 : payload.translations) ? String(payload.translations[0] || "").trim() : "";
    if (Number(relay == null ? void 0 : relay.statusCode) >= 200 && Number(relay == null ? void 0 : relay.statusCode) < 300 && translated) {
      return translated;
    }
    throw new Error(`Free translation relay returned HTTP ${(relay == null ? void 0 : relay.statusCode) || "unknown"}`);
  }
  async function translateTextGoogle(text, target, source = "auto") {
    const remainingCooldown = googleTranslationCooldownUntil - Date.now();
    if (remainingCooldown > 0) {
      throw new Error(`Google Translate is temporarily rate-limited; retry in ${Math.ceil(remainingCooldown / 1e3)}s`);
    }
    const url = `https://translate.googleapis.com/translate_a/single?client=${GOOGLE_TRANSLATE_CLIENT}&sl=${encodeURIComponent(source || "auto")}&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`;
    let lastError = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const resp = await safeHttpGet(url);
        const status = Number(resp == null ? void 0 : resp.statusCode);
        if (Number.isFinite(status) && status >= 400) {
          throw new Error(`Google Translate returned HTTP ${status}`);
        }
        const data = typeof (resp == null ? void 0 : resp.data) === "string" ? parseJsonPayload(resp.data) : (resp == null ? void 0 : resp.data) || parseJsonPayload(resp == null ? void 0 : resp.text);
        let translation = "";
        if (Array.isArray(data == null ? void 0 : data[0])) {
          data[0].forEach((seg) => {
            if (seg == null ? void 0 : seg[0]) translation += seg[0];
          });
        }
        if (translation.trim()) return translation;
        throw new Error("Google Translate returned no translated text");
      } catch (error) {
        lastError = error;
        if (/\b429\b/.test(describeTranslationError(error))) break;
        if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
      }
    }
    try {
      return await translateTextGoogleRelay(text, target, source);
    } catch (relayError) {
      if (/\b429\b/.test(describeTranslationError(lastError)) || /\b429\b|\b502\b/.test(describeTranslationError(relayError))) {
        googleTranslationCooldownUntil = Date.now() + GOOGLE_TRANSLATION_COOLDOWN_MS;
        notifyTranslationFallback("POLYSCRIPT: Google is temporarily rate-limited; showing original subtitles.");
      }
      throw new Error(
        `Google Translate failed: ${describeTranslationError(lastError)}; relay: ${describeTranslationError(relayError)}`
      );
    }
  }
  function buildNumberedInput(texts, startIndex = 0) {
    return texts.map((t, i) => `[${i + startIndex}] ${t}`).join("\n");
  }
  function parseNumberedOutput(output, count, startIndex = 0) {
    const lines = String(output || "").split("\n");
    const results = new Array(count).fill("");
    lines.forEach((line) => {
      const match = line.match(/^\[(\d+)\]\s*(.*)$/);
      if (!match) return;
      const idx = Number(match[1]) - startIndex;
      if (idx >= 0 && idx < count) {
        results[idx] = match[2].trim();
      }
    });
    return results;
  }
  function getEffectiveTargetLang() {
    if (llmCustomTarget) {
      return llmCustomTarget;
    }
    return targetLang;
  }
  function normalizeSubtitleTargetLang(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    return resolveLanguageInput(raw) || raw;
  }
  function getSecondaryTargetLang() {
    return normalizeSubtitleTargetLang(secondaryTargetLang);
  }
  function hasSecondaryOverlayRequirement() {
    const target = getSecondaryTargetLang();
    if (!target) return false;
    return normalizeSubtitleComparisonText(target) !== normalizeSubtitleComparisonText(getEffectiveTargetLang());
  }
  var APPLE_TRANSLATION_CAPS_TTL_MS = 5 * 60 * 1e3;
  var appleTranslationCapsCache = null;
  var appleTranslationStatusCache = /* @__PURE__ */ new Map();
  var appleTranslationHintShownFor = "";
  function unavailableAppleTranslationCaps(reason) {
    return { available: false, sessionCapable: false, reason: String(reason || ""), languages: [] };
  }
  async function probeAppleTranslationCapabilities(options) {
    var _a5, _b, _c, _d;
    const force = !!(options && options.force);
    const cached = appleTranslationCapsCache;
    if (!force && cached && Date.now() - cached.at < APPLE_TRANSLATION_CAPS_TTL_MS) {
      return cached.value;
    }
    let value = unavailableAppleTranslationCaps("Native helper unavailable.");
    if (await ensureNativeHelperReady()) {
      const settings = getTtsSettings();
      try {
        const resp = await safeHttpGet(`${settings.nativeBaseUrl}/translate-capabilities`, {
          timeout: 4
        });
        if (!resp.statusCode || resp.statusCode < 400) {
          value = {
            available: !!((_a5 = resp.data) == null ? void 0 : _a5.available),
            sessionCapable: !!((_b = resp.data) == null ? void 0 : _b.sessionCapable),
            reason: ((_c = resp.data) == null ? void 0 : _c.reason) || "",
            languages: Array.isArray((_d = resp.data) == null ? void 0 : _d.languages) ? resp.data.languages : []
          };
        }
      } catch (e) {
        value = unavailableAppleTranslationCaps(`Capability probe failed: ${e && e.message}`);
      }
    }
    appleTranslationCapsCache = { at: Date.now(), value };
    return value;
  }
  async function probeAppleTranslationStatus(from, to, options) {
    const source = String(from || "").trim();
    const target = String(to || "").trim();
    if (!source || !target) return null;
    const force = !!(options && options.force);
    const key = `${source}>${target}`;
    const cached = appleTranslationStatusCache.get(key);
    if (!force && cached && Date.now() - cached.at < APPLE_TRANSLATION_CAPS_TTL_MS) {
      return cached.value;
    }
    let value = null;
    if (await ensureNativeHelperReady()) {
      const settings = getTtsSettings();
      try {
        const resp = await safeHttpPost(`${settings.nativeBaseUrl}/translate-status`, {
          headers: { "Content-Type": "application/json" },
          data: { from: source, to: target },
          timeout: 4
        });
        if (!resp.statusCode || resp.statusCode < 400) value = resp.data || null;
      } catch {
        value = null;
      }
    }
    appleTranslationStatusCache.set(key, { at: Date.now(), value });
    return value;
  }
  async function maybeHintAppleTranslationDownload(from, to) {
    const caps = await probeAppleTranslationCapabilities();
    if (!caps.available) return null;
    const status = await probeAppleTranslationStatus(from, to);
    if (!status || status.status !== "supported" || !status.needsDownload) return null;
    const key = `${from}>${to}`;
    if (appleTranslationHintShownFor === key) return status;
    appleTranslationHintShownFor = key;
    core.osd(`POLYSCRIPT: Enable ${status.resolvedTarget || to} in System Settings \u2192 General \u2192 Language & Region \u2192 Translation to use Apple translation`, 6e3);
    return status;
  }
  function translationProviderLabel() {
    switch (translationProvider) {
      case "auto":
        return "Auto";
      case "apple":
        return "Apple";
      case "polyscript":
        return "LLM";
      default:
        return "Google";
    }
  }
  function appleTranslationMenuLabel() {
    const caps = appleTranslationCapsCache && appleTranslationCapsCache.value;
    if (!caps) return "Apple Translation";
    if (!caps.available) return "Apple Translation (unavailable)";
    if (!caps.sessionCapable) return "Apple Translation (needs macOS 26)";
    return `Apple Translation (${caps.languages.length} languages)`;
  }
  function applyTranslationProvider(next) {
    var _a5;
    const normalized = normalizeTranslationProvider(next);
    if (normalized === translationProvider) return;
    translationProvider = normalized;
    if (preferences == null ? void 0 : preferences.set) {
      preferences.set("translationProvider", normalized);
      (_a5 = preferences.sync) == null ? void 0 : _a5.call(preferences);
    }
    clearTranslationCaches();
    usingFullFileTranslation = false;
    subtitleEntries = null;
    lastSentenceIndex = -1;
    translateCurrentSubtitleFile();
    buildMenu();
  }
  function shouldUseLlmTranslation(target) {
    const resolved = String(target || "").trim();
    if (!resolved) return false;
    if (translationProvider === "polyscript") return true;
    return !Object.prototype.hasOwnProperty.call(GOOGLE_TRANSLATE_LANGS, resolved);
  }
  function getSegmentationLang() {
    const lang = targetLang || "";
    if (/^[a-z]{2,3}(-[A-Za-z]{2})?$/.test(lang)) {
      return lang;
    }
    return "en";
  }
  function detectSegmentationLangForText(text) {
    const value = String(text || "");
    if (!value) return "";
    if (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(value)) return "ja";
    if (/[\p{Script=Han}]/u.test(value)) return "zh";
    if (/[\p{Script=Thai}]/u.test(value)) return "th";
    if (/[\p{Script=Lao}]/u.test(value)) return "lo";
    if (/[\p{Script=Khmer}]/u.test(value)) return "km";
    if (/[\p{Script=Myanmar}]/u.test(value)) return "my";
    return "";
  }
  async function translateTextLLM(text, target) {
    const input = buildNumberedInput([text], 0);
    let prompt;
    if (llmMode === "translate") {
      prompt = LLM_PROMPTS.translate(input, target, llmMetaPrompt);
    } else if (llmMode === "custom") {
      prompt = LLM_PROMPTS.custom(input, llmCustomPrompt || "Transform the text", llmMetaPrompt);
    } else if (llmMode === "explainCulture") {
      prompt = LLM_PROMPTS.explainCulture(input, target, llmMetaPrompt);
    } else {
      prompt = LLM_PROMPTS[llmMode](input, llmMetaPrompt);
    }
    const messages = [
      { role: "system", content: prompt.system },
      { role: "user", content: prompt.user }
    ];
    const result = await callPolyscriptLLM(messages, { temperature: llmTemperature });
    const parsed = parseNumberedOutput(result, 1, 0);
    const fallback = String(result || "").trim();
    const translated = parsed[0] || fallback;
    if (!translated) {
      llmEmptyTranslations += 1;
      if (llmEmptyTranslations === 1 || llmEmptyTranslations % 25 === 0) {
        console.log(
          `POLYSCRIPT-WARN: LLM returned nothing for ${target}; showing the source instead (${llmEmptyTranslations} so far). Raw reply was ${String(result || "").length} chars.`
        );
        writeSubtitleDebugSnapshot("llm-empty-translation", {
          target,
          replyChars: String(result || "").length,
          emptyCount: llmEmptyTranslations
        });
      }
      return text;
    }
    return translated;
  }
  var shownTranslationFallbacks = /* @__PURE__ */ new Set();
  function notifyTranslationFallback(message) {
    if (shownTranslationFallbacks.has(message)) return;
    shownTranslationFallbacks.add(message);
    core.osd(message, 2500);
  }
  async function translateTextViaPreferredProvider(text, target) {
    const googleSupported = !!Object.prototype.hasOwnProperty.call(GOOGLE_TRANSLATE_LANGS, String(target || "").trim());
    const preferPolyscript = translationProvider === "polyscript";
    if (preferPolyscript) {
      try {
        return await translateTextLLM(text, target);
      } catch (e) {
        console.log(`POLYSCRIPT-WARN: LLM translation failed, falling back${googleSupported ? " to Google" : ""}: ${e.message || e}`);
        if (googleSupported) {
          notifyTranslationFallback("POLYSCRIPT: LLM unavailable, using Google Translate.");
          return await translateTextGoogle(text, target);
        }
        throw e;
      }
    }
    if (googleSupported) {
      return await translateTextGoogle(text, target);
    }
    notifyTranslationFallback("POLYSCRIPT: Language not supported by Google, using LLM.");
    return await translateTextLLM(text, target);
  }
  async function translateBatchLLM(texts, target) {
    const results = new Array(texts.length).fill("");
    const MAX_LINES = 12;
    const MAX_CHARS = 2e3;
    let start = 0;
    while (start < texts.length) {
      let end = Math.min(texts.length, start + MAX_LINES);
      let chunk = texts.slice(start, end);
      let combined = buildNumberedInput(chunk, start);
      while (combined.length > MAX_CHARS && end - start > 1) {
        end -= 1;
        chunk = texts.slice(start, end);
        combined = buildNumberedInput(chunk, start);
      }
      let prompt;
      if (llmMode === "translate") {
        prompt = LLM_PROMPTS.translate(combined, target, llmMetaPrompt);
      } else if (llmMode === "custom") {
        prompt = LLM_PROMPTS.custom(combined, llmCustomPrompt || "Transform the text", llmMetaPrompt);
      } else if (llmMode === "explainCulture") {
        prompt = LLM_PROMPTS.explainCulture(combined, target, llmMetaPrompt);
      } else {
        prompt = LLM_PROMPTS[llmMode](combined, llmMetaPrompt);
      }
      const messages = [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user }
      ];
      const result = await callPolyscriptLLM(messages, { temperature: llmTemperature });
      const parsed = parseNumberedOutput(result, end - start, start);
      parsed.forEach((line, i) => {
        results[start + i] = line || texts[start + i];
      });
      start = end;
    }
    return results;
  }
  async function translateText(text, target) {
    return await translateTextViaPreferredProvider(text, target);
  }
  function getSynchronizedSourceSubtitleText({ activeEntry = null, timeMs = null } = {}) {
    var _a5, _b, _c;
    if (!showSourceSubtitles && !getSecondaryTargetLang() || !hasExactSubtitleTimeline()) return "";
    if (usingFullFileTranslation && (activeEntry == null ? void 0 : activeEntry.entry)) {
      const indexAligned = String(sourceSubtitleEntriesSourceKey || "").startsWith("translated:");
      if (indexAligned) {
        const indexedSource = typeof activeEntry.index === "number" ? String(((_a5 = sourceSubtitleEntries == null ? void 0 : sourceSubtitleEntries[activeEntry.index]) == null ? void 0 : _a5.content) || "").trim() : "";
        if (indexedSource) return indexedSource;
        const directSource = String(activeEntry.entry.sourceContent || "").trim();
        if (directSource) return directSource;
      } else if (!Array.isArray(sourceSubtitleEntries) || !sourceSubtitleEntries.length) {
        const directSource = String(activeEntry.entry.sourceContent || "").trim();
        if (directSource) return directSource;
      }
    }
    if (!Array.isArray(sourceSubtitleEntries) || !sourceSubtitleEntries.length) {
      return "";
    }
    const primaryStart = Number((_b = activeEntry == null ? void 0 : activeEntry.entry) == null ? void 0 : _b.startMs);
    const primaryEnd = Number((_c = activeEntry == null ? void 0 : activeEntry.entry) == null ? void 0 : _c.endMs);
    if (Number.isFinite(primaryStart) && Number.isFinite(primaryEnd) && primaryEnd > primaryStart) {
      const joined = [];
      for (const entry of sourceSubtitleEntries) {
        const start = Number(entry == null ? void 0 : entry.startMs);
        const end = Number(entry == null ? void 0 : entry.endMs);
        if (!Number.isFinite(start) || !Number.isFinite(end)) continue;
        if (end <= primaryStart) continue;
        if (start >= primaryEnd) break;
        const text = String(entry.content || "").trim();
        if (text && joined[joined.length - 1] !== text) joined.push(text);
      }
      if (joined.length) return joined.join("\n");
      return "";
    }
    if (!Number.isFinite(Number(timeMs))) return "";
    const sourceMatch = findEntryAtTime(sourceSubtitleEntries, Number(timeMs), lastSourceSubtitleIndex);
    if (sourceMatch == null ? void 0 : sourceMatch.entry) {
      lastSourceSubtitleIndex = sourceMatch.index;
      return String(sourceMatch.entry.content || "").trim();
    }
    if (typeof (sourceMatch == null ? void 0 : sourceMatch.index) === "number" && sourceMatch.index >= 0) {
      lastSourceSubtitleIndex = Math.max(0, sourceMatch.index - 1);
    }
    return "";
  }
  function buildSubtitleCueToken({ exactTimelineMode, activeEntry, currentText, sourceText, timeMs }) {
    if (exactTimelineMode && (activeEntry == null ? void 0 : activeEntry.entry)) {
      const entry = activeEntry.entry;
      const start = Number(entry == null ? void 0 : entry.startMs);
      const end = Number(entry == null ? void 0 : entry.endMs);
      const index = String((entry == null ? void 0 : entry.index) || activeEntry.index || "");
      return JSON.stringify([
        index,
        Number.isFinite(start) ? start : "",
        Number.isFinite(end) ? end : "",
        String(currentText || "")
      ]);
    }
    return JSON.stringify(["live", String(currentText || "")]);
  }
  function normalizeSubtitleComparisonText(text) {
    return String(text || "").replace(/\\n|\\N/g, "\n").replace(/\s+/g, " ").trim().toLowerCase();
  }
  function getDistinctSecondarySubtitleText(sourceText, targetText) {
    const source = String(sourceText || "").trim();
    if (!source) return "";
    return normalizeSubtitleComparisonText(source) !== normalizeSubtitleComparisonText(targetText) ? source : "";
  }
  function composeSubtitleScene({ activeEntry, rawCurrentText, timeMs, exactTimelineMode }) {
    const exactEntry = exactTimelineMode && (activeEntry == null ? void 0 : activeEntry.entry) ? activeEntry.entry : null;
    if (!exactEntry) {
      const currentText2 = String(rawCurrentText || "");
      const plainCurrentText = stripSubtitleFormatting(currentText2);
      const secondaryTarget2 = getSecondaryTargetLang();
      const selectedTrack = getSelectedSubTrack();
      const verbatimLiveSource = !!secondaryTarget2 && !!plainCurrentText.trim() && langMatchesTarget(getTrackLanguageHint(selectedTrack), secondaryTarget2);
      const nativeSecondaryTrack2 = verbatimLiveSource ? null : findNativeSecondaryTrack();
      if (verbatimLiveSource || nativeSecondaryTrack2) {
        let nativeText = "";
        if (verbatimLiveSource) {
          nativeText = plainCurrentText;
        } else {
          const secondarySid = typeof mpv.getString === "function" ? Number(mpv.getString("secondary-sid")) : NaN;
          if (secondarySid === nativeSecondaryTrack2.id) {
            nativeText = stripSubtitleFormatting(
              typeof mpv.getString === "function" ? mpv.getString("secondary-sub-text") || "" : ""
            );
          } else {
            syncSourceSubtitleTrack();
          }
        }
        return {
          currentText: currentText2,
          sourceText: getDistinctSecondarySubtitleText(nativeText, plainCurrentText),
          secondarySourceText: "",
          cueToken: buildSubtitleCueToken({
            exactTimelineMode: false,
            activeEntry,
            currentText: plainCurrentText,
            sourceText: nativeText,
            timeMs
          }),
          hasRenderableCue: !!plainCurrentText.trim()
        };
      }
      const secondaryState = getSecondarySubtitleState(plainCurrentText, plainCurrentText);
      if (plainCurrentText && secondaryTarget2) {
        ensureSecondarySubtitleTranslation(plainCurrentText);
      }
      return {
        currentText: currentText2,
        sourceText: secondaryState.text,
        secondarySourceText: plainCurrentText,
        cueToken: buildSubtitleCueToken({
          exactTimelineMode: false,
          activeEntry,
          currentText: plainCurrentText,
          sourceText: plainCurrentText,
          timeMs
        }),
        hasRenderableCue: !!plainCurrentText.trim() && isSecondarySubtitleSatisfied(secondaryState)
      };
    }
    const synchronizedSourceText = getSynchronizedSourceSubtitleText({ activeEntry, timeMs });
    const sourceText = synchronizedSourceText || String(exactEntry.sourceContent || "").trim();
    const entryContent = String(exactEntry.content || "").trim();
    const sourceContent = String(exactEntry.sourceContent || "").trim();
    let currentText = "";
    let primaryReady = false;
    if (usingFullFileTranslation || usingNativeTargetSubs) {
      currentText = entryContent;
      primaryReady = !!currentText;
    } else {
      const translatedText = String(exactEntry.translatedContent || "").trim();
      const cachedText = lineTranslationCache.get(sourceContent || entryContent);
      currentText = translatedText || String(cachedText || "").trim() || sourceContent || entryContent;
      primaryReady = !!currentText;
      if (!translatedText && !String(cachedText || "").trim() && (sourceContent || entryContent)) {
        translateLine(sourceContent || entryContent);
      }
    }
    const cueSourceText = sourceContent || entryContent;
    const secondaryTarget = getSecondaryTargetLang();
    const sourceTrackForVerbatim = usingFullFileTranslation ? lastSourceSubId != null ? getSubtitleTrackById(lastSourceSubId) : null : !usingNativeTargetSubs ? getSelectedSubTrack() : null;
    const verbatimSource = !!secondaryTarget && !!cueSourceText && langMatchesTarget(getTrackLanguageHint(sourceTrackForVerbatim), secondaryTarget);
    const nativeSecondaryTrack = verbatimSource ? null : findNativeSecondaryTrack();
    const nativeSecondaryUsable = !!nativeSecondaryTrack && !nativeSecondaryLoadFailed(nativeSecondaryTrack);
    let secondarySourceText = cueSourceText;
    let renderSourceText = "";
    let secondarySatisfied = true;
    if (verbatimSource) {
      secondarySourceText = "";
      renderSourceText = getDistinctSecondarySubtitleText(cueSourceText, currentText);
    } else if (nativeSecondaryUsable) {
      secondarySourceText = "";
      const nativeEntriesLoaded = usingFullFileTranslation || Array.isArray(sourceSubtitleEntries) && sourceSubtitleEntries.length > 0 && lastSourceSubId === nativeSecondaryTrack.id;
      if (nativeEntriesLoaded) {
        renderSourceText = getDistinctSecondarySubtitleText(synchronizedSourceText, currentText);
      } else {
        void ensureSourceSubtitleEntries().catch(() => {
        });
        renderSourceText = "";
      }
    } else {
      const secondaryState = getSecondarySubtitleState(secondarySourceText, currentText);
      renderSourceText = secondaryState.text || (!secondaryState.required && showSourceSubtitles ? getDistinctSecondarySubtitleText(sourceText, currentText) : "");
      secondarySatisfied = isSecondarySubtitleSatisfied(secondaryState);
    }
    const hasRenderableCue = primaryReady && !!currentText && secondarySatisfied;
    const cueToken = buildSubtitleCueToken({
      exactTimelineMode: true,
      activeEntry,
      currentText,
      sourceText: secondarySourceText,
      timeMs
    });
    return {
      currentText,
      sourceText: renderSourceText,
      secondarySourceText,
      cueToken,
      hasRenderableCue
    };
  }
  function renderCuePairOrPrimaryOnly(text, sourceText) {
    if (sourceText || !hasSecondaryOverlayRequirement()) {
      primaryOnlyHoldText = "";
      primaryOnlyHoldSince = 0;
      if (renderSubtitleOverlay(text, sourceText)) return true;
      return renderSubtitleOverlay(text, "", { forcePrimaryOnly: true });
    }
    if (lastRenderedText && lastRenderedText !== text) {
      const now = Date.now();
      if (primaryOnlyHoldText !== text) {
        primaryOnlyHoldText = text;
        primaryOnlyHoldSince = now;
        return false;
      }
      if (now - primaryOnlyHoldSince < PRIMARY_ONLY_HOLD_MS) return false;
    }
    primaryOnlyHoldText = "";
    primaryOnlyHoldSince = 0;
    if (renderSubtitleOverlay(text, sourceText)) return true;
    return renderSubtitleOverlay(text, "", { forcePrimaryOnly: true });
  }
  function shouldJoinSubtitleLines(lineTexts) {
    return Array.isArray(lineTexts) && lineTexts.length > 1 && !lineTexts.some((t) => /^\s*-/.test(String(t || "")));
  }
  function subtitleLineJoiner(prevText, nextText) {
    const prev = String(prevText || "").trimEnd();
    const next = String(nextText || "").trimStart();
    if (!prev || !next) return "";
    const cjk = /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}\u3000-\u303F\u3040-\u30FF\uAC00-\uD7A3]/u;
    return cjk.test(prev[prev.length - 1]) && cjk.test(next[0]) ? "" : " ";
  }
  function renderSubtitleOverlay(rawText, sourceText = lastSourceOverlayText, options = {}) {
    const formatted = parseInlineSubtitleFormatting((rawText || "").replace(/\\n|\\N/g, "\n"));
    const text = formatted.text;
    const sourceFormatted = parseInlineSubtitleFormatting(String(sourceText || "").replace(/\\n|\\N/g, "\n"));
    const sourceLineText = getDistinctSecondarySubtitleText(sourceFormatted.text, text);
    if (!(options == null ? void 0 : options.forcePrimaryOnly) && hasSecondaryOverlayRequirement() && !sourceLineText) {
      return false;
    }
    lastRenderedText = text;
    lastRenderedSourceText = sourceLineText;
    lastRenderedCueToken = subLastDisplayedCueToken || "";
    const sourceLineHtml = sourceLineText ? `<div class="ps-line ps-line-source">${sourceLineText === sourceFormatted.text ? formattedSubtitleToHtml(sourceFormatted) : escapeHtml(sourceLineText)}</div>` : "";
    const dismissAllPopupsJs = "document.querySelectorAll('.ps-word-container[data-open=true]').forEach((el)=>el.removeAttribute('data-open'));";
    const closeOtherCardsJs = "document.querySelectorAll('.ps-word-container[data-open=true]').forEach((el)=>{ if(el!==container) el.removeAttribute('data-open'); }); ";
    const scheduleOpenJs = "const container=this.closest('.ps-word-container')||this.parentElement; if(!container)return; clearTimeout(container._psCloseTimer); clearTimeout(container._psHoverTimer); container._psHoverTimer=setTimeout(()=>{ " + closeOtherCardsJs + "container.setAttribute('data-open','true'); }, 190);";
    const keepOpenJs = "const container=this.closest('.ps-word-container')||this.parentElement; if(!container)return; clearTimeout(container._psCloseTimer); clearTimeout(container._psHoverTimer); " + closeOtherCardsJs + "container.setAttribute('data-open','true');";
    const scheduleCloseJs = "const container=this.closest('.ps-word-container')||this.parentElement; if(!container)return; clearTimeout(container._psHoverTimer); clearTimeout(container._psCloseTimer); container._psCloseTimer=setTimeout(()=>{ container.removeAttribute('data-open'); }, 900);";
    applySubtitleLayout();
    const formattedLines = splitFormattedSubtitleLines(formatted);
    const wordsToTranslit = /* @__PURE__ */ new Set();
    const segmentsToTranslit = /* @__PURE__ */ new Set();
    const lineInners = formattedLines.map(({ text: line, masks: lineMasks }) => {
      let styleOffset = 0;
      const detectedSegLang = detectSegmentationLangForText(line);
      const segments = segmentText(
        line,
        detectedSegLang || getSegmentationLang(),
        Boolean(detectedSegLang)
      );
      const words = segments.map((seg) => {
        const segText = seg.text || "";
        const segStart = styleOffset;
        styleOffset += segText.length;
        if (!segText) return "";
        const segMask = subtitleStyleMaskForRange(lineMasks, segStart, styleOffset);
        if (!seg.isWord || /^\s+$/.test(segText)) {
          return wrapSubtitleStyleMask(escapeHtml(segText), segMask);
        }
        const key = normalizeWord(segText);
        const cachedTranslit = translitCache.get(key);
        const segmentationOn = isSegmentationEnabled();
        if (shouldLookup(key) && !dictCache.has(key)) {
          wordsToTranslit.add(key);
        }
        const segHasHanEarly = /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/u.test(segText);
        const flatSynthOk = segHasHanEarly && cachedTranslit && syntheticTokensFromFlatUnits(segText, cachedTranslit);
        const wantsTokenUpgrade = segHasHanEarly && cachedTranslit && !flatSynthOk && !translitTokenUpgradeAttempted.has(segText);
        if (showTransliteration && (shouldTransliterate(segText) || segText.trim()) && !translitTokensCache.has(segText) && (!translitCache.has(key) || wantsTokenUpgrade)) {
          if (translitCache.has(key)) translitTokenUpgradeAttempted.add(segText);
          segmentsToTranslit.add(segText);
        }
        const cachedTokens = translitTokensCache.get(key) || translitTokensCache.get(segText);
        const segHasHan = /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/u.test(segText);
        const segIsHanWord = segHasHan && Array.from(segText).every((ch) => /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/u.test(ch));
        const effectiveTokens = cachedTokens || (segHasHan ? tokensFromCharCache(segText) : null);
        let wordRubyHtml = "";
        if (showTransliteration && effectiveTokens) {
          wordRubyHtml = buildWordRubyHtml(segText, effectiveTokens);
        }
        if (!wordRubyHtml && showTransliteration && cachedTranslit) {
          const synthTokens = segHasHan ? syntheticTokensFromFlatUnits(segText, cachedTranslit) : null;
          if (synthTokens) {
            wordRubyHtml = buildWordRubyHtml(segText, synthTokens);
          } else {
            const flatReading = normalizeReadingCasing(cachedTranslit, segText);
            const joinedFlat = flatReading;
            wordRubyHtml = `<ruby>${escapeHtml(segText)}<rt>${escapeHtml(joinedFlat)}</rt></ruby>`;
          }
        }
        if (!wordRubyHtml && showTransliteration && shouldTransliterate(segText)) {
          wordRubyHtml = `<ruby>${escapeHtml(segText)}<rt style="visibility:hidden"> </rt></ruby>`;
        }
        const translitHtml = `<span class="ps-transliteration" style="display:none"></span>`;
        const tooltipHtml = buildTooltipHtml(key, segText);
        const tooltip = tooltipHtml ? `<div class="ps-tooltip" onclick="event.stopPropagation();" onmousedown="event.stopPropagation();" onmouseup="event.stopPropagation();" onmouseenter="${keepOpenJs}" onmouseleave="${scheduleCloseJs}" onwheel="event.stopPropagation(); event.preventDefault(); this.scrollTop += event.deltaY;">${tooltipHtml}</div>` : "";
        const wordAttrs = `data-clickable data-word="${escapeHtml(segText)}" onclick="event.stopPropagation();" onmouseenter="${scheduleOpenJs} if (window.iina && window.iina.postMessage){window.iina.postMessage('ps:hover',{kind:'word',text:this.getAttribute('data-word')});} else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iina){window.webkit.messageHandlers.iina.postMessage({name:'ps:hover',data:{kind:'word',text:this.getAttribute('data-word')}});} "`;
        const wordInnerHtml = wrapSubtitleStyleMask(wordRubyHtml || escapeHtml(segText), segMask);
        return `<span class="ps-word-container" onmouseleave="${scheduleCloseJs}">${translitHtml}<span class="ps-word" ${wordAttrs}>${wordInnerHtml}</span>${tooltip}</span>`;
      }).join("");
      return words;
    });
    const lineTexts = formattedLines.map((entry) => entry.text);
    let htmlLines = "";
    if (shouldJoinSubtitleLines(lineTexts)) {
      let joined = "";
      lineInners.forEach((inner, idx) => {
        if (idx > 0) joined += subtitleLineJoiner(lineTexts[idx - 1], lineTexts[idx]);
        joined += inner;
      });
      const combinedSay = getSpeakableText(text);
      const combinedAttrs = `data-clickable data-line="${escapeHtml(text)}" data-say="${escapeHtml(combinedSay)}" onclick="${dismissAllPopupsJs} if (window.iina && window.iina.postMessage){window.iina.postMessage('ps:tts',{kind:'line',text:this.getAttribute('data-say')});} else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iina){window.webkit.messageHandlers.iina.postMessage({name:'ps:tts',data:{kind:'line',text:this.getAttribute('data-say')}});} " onmouseenter="if (window.iina && window.iina.postMessage){window.iina.postMessage('ps:hover',{kind:'line',text:this.getAttribute('data-line')});} else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iina){window.webkit.messageHandlers.iina.postMessage({name:'ps:hover',data:{kind:'line',text:this.getAttribute('data-line')}});} "`;
      htmlLines = `<div class="ps-line" ${combinedAttrs}>${joined}</div>`;
    } else {
      htmlLines = lineInners.map((inner, idx) => {
        const line = lineTexts[idx];
        const lineSay = getSpeakableText(line);
        const lineAttrs = `data-clickable data-line="${escapeHtml(line)}" data-say="${escapeHtml(lineSay)}" onclick="${dismissAllPopupsJs} if (window.iina && window.iina.postMessage){window.iina.postMessage('ps:tts',{kind:'line',text:this.getAttribute('data-say')});} else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iina){window.webkit.messageHandlers.iina.postMessage({name:'ps:tts',data:{kind:'line',text:this.getAttribute('data-say')}});} " onmouseenter="if (window.iina && window.iina.postMessage){window.iina.postMessage('ps:hover',{kind:'line',text:this.getAttribute('data-line')});} else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iina){window.webkit.messageHandlers.iina.postMessage({name:'ps:hover',data:{kind:'line',text:this.getAttribute('data-line')}});} "`;
        return `<div class="ps-line" ${lineAttrs}>${inner}</div>`;
      }).join("");
    }
    const positionStyle = getOverlayPositionStyle();
    const cueAnimKey = text;
    const backdropEnterClass = "";
    lastAnimatedCueToken = cueAnimKey;
    overlay.setContent(`
    <div class="ps-container" data-segmentation="${isSegmentationEnabled() ? "on" : "off"}" style="${positionStyle}" onclick="${dismissAllPopupsJs}">
      <div class="ps-backdrop${backdropEnterClass}">
        ${htmlLines || '<div class="ps-line ps-muted">Listening for subtitles...</div>'}
        ${sourceLineHtml}
      </div>
    </div>
  `);
    maybeAutoSpeakRenderedText(text);
    if (wordsToTranslit.size > 0) {
      let count = 0;
      wordsToTranslit.forEach((w) => {
        if (count >= DICT_PREFETCH_LIMIT) return;
        enqueueWordInfo(w);
        count += 1;
      });
    }
    if (segmentsToTranslit.size > 0) {
      void fetchTransliterationBatch(Array.from(segmentsToTranslit));
    }
    prefetchUpcomingTransliterations();
    return true;
  }
  function maybeAutoSpeakRenderedText(text) {
    const settings = getTtsSettings();
    if (!settings.enabled || sentenceMode) return;
    if (!pendingAutoSpeakSerial || pendingAutoSpeakSerial === lastAutoSpokenSerial) return;
    const speakable = getSpeakableText(text);
    if (!speakable) return;
    lastAutoSpokenSerial = pendingAutoSpeakSerial;
    void speakText(speakable);
  }
  function clearSubtitleOverlay() {
    lastRenderedText = "";
    lastRenderedSourceText = "";
    lastRenderedCueToken = "";
    pendingRenderText = null;
    pendingRenderSourceText = "";
    pendingRenderCueToken = "";
    pendingAutoSpeakSerial = 0;
    overlay.setContent(`<div class="ps-container"></div>`);
  }
  function ensureOverlayLoaded() {
    if (overlayLoaded || !polyscriptEnabled || !iinaWindowLoaded) return;
    try {
      overlay.simpleMode();
      applyAppearanceSettings();
      if (typeof overlay.setClickable === "function") {
        overlay.setClickable(true);
      }
      if (typeof overlay.onMessage === "function") {
        overlay.onMessage("ps:tts", (payload) => {
          handleOverlaySpeak(payload);
        });
        overlay.onMessage("ps:hover", (payload) => {
          if (!payload || typeof payload !== "object") return;
          lastOverlayInteractionAt = Date.now();
          if (payload.kind === "word") {
            lastHoverWord = payload.text || "";
            if (lastHoverWord) enqueueWordInfo(lastHoverWord);
          } else if (payload.kind === "line") {
            lastHoverLine = payload.text || "";
          }
        });
      }
      overlay.show();
      overlay.setOpacity(1);
      overlayLoaded = true;
      syncNativeSubtitleVisibility();
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: Failed to load overlay: ${e.message}`);
    }
  }
  function pollForSubtitleChanges() {
    try {
      if (typeof mpv.getString !== "function" || !polyscriptEnabled) {
        return;
      }
      const currentSourceKey = getSelectedSubtitleSourceKey();
      if (subtitleEntries && subtitleEntriesSourceKey && currentSourceKey && subtitleEntriesSourceKey !== currentSourceKey) {
        usingFullFileTranslation = false;
        usingNativeTargetSubs = false;
        primeSubtitleEntriesForSelectedTrack("track-change");
        return;
      }
      if (!getSelectedSubTrack()) {
        maybeAutoSelectSourceSubtitleTrack("poll");
      }
      maybeResyncNativeSubtitleVisibility();
      const rawCurrentText = getLiveSubtitleText();
      const timePos = typeof mpv.getNumber === "function" ? mpv.getNumber("time-pos") : null;
      const isPaused = typeof mpv.getFlag === "function" ? mpv.getFlag("pause") : false;
      const tMs = typeof timePos === "number" ? timePos * 1e3 : null;
      const activeEntry = subtitleEntries && tMs != null ? findEntryAtTime(subtitleEntries, tMs, lastActiveSubtitleIndex) : { entry: null, index: -1 };
      if (typeof (activeEntry == null ? void 0 : activeEntry.index) === "number") {
        if (activeEntry.entry) {
          lastActiveSubtitleIndex = activeEntry.index;
        } else if (activeEntry.index >= 0) {
          lastActiveSubtitleIndex = Math.max(0, activeEntry.index - 1);
        }
      } else if (!(activeEntry == null ? void 0 : activeEntry.entry)) {
        lastActiveSubtitleIndex = -1;
      }
      const exactTimelineMode = hasExactSubtitleTimeline();
      if (exactTimelineMode && (activeEntry == null ? void 0 : activeEntry.entry)) {
        prefetchExactTimelineTranslations(activeEntry, "poll");
      }
      const subtitleScene = composeSubtitleScene({
        activeEntry,
        rawCurrentText,
        timeMs: tMs,
        exactTimelineMode
      });
      const currentText = subtitleScene.currentText;
      lastSourceOverlayText = subtitleScene.sourceText;
      const cueToken = subtitleScene.cueToken;
      if (typeof timePos === "number") {
        if (lastTimePos != null && timePos < lastTimePos - 0.5) {
          lastPausedSentenceIndex = -1;
        }
        lastTimePos = timePos;
      }
      if (sentenceMode && (activeEntry == null ? void 0 : activeEntry.entry) && tMs != null) {
        const { entry, index } = activeEntry;
        if (entry && entry.endMs != null) {
          const pauseLeadMs = exactTimelineMode ? FILE_TIMELINE_SENTENCE_PAUSE_LEAD_MS : 250;
          if (tMs >= entry.endMs - pauseLeadMs && !isPaused) {
            lastSentenceIndex = index;
            handleSentencePause(entry, index);
          }
        }
      }
      if (sentenceMode && sentenceLiveMode && lastSubtitleText && currentText !== lastSubtitleText) {
        if (sentenceLivePendingAccept && !isPaused) {
          sentenceLivePendingAccept = false;
        } else if (!isPaused) {
          sentenceLiveIndex += 1;
          sentenceLivePendingAccept = true;
          handleSentencePause({ content: lastRenderedText || "" }, sentenceLiveIndex);
          return;
        } else {
          return;
        }
      }
      const now = Date.now();
      const trimmedText = currentText.trim();
      const hasRenderableCue = subtitleScene.hasRenderableCue;
      const elapsed = subFirstShownAt ? now - subFirstShownAt : Infinity;
      const needsMinHold = !!subLastDisplayedSub && elapsed < contentAwareMinDisplay(subLastDisplayedText);
      const allowMaxDisplayCap = !sentenceMode;
      const useDisplaySmoothing = !exactTimelineMode;
      if (!exactTimelineMode && !usingFullFileTranslation && !usingNativeTargetSubs && trimmedText) {
        translateLine(currentText);
        ensureSecondarySubtitleTranslation(currentText, cueToken);
        prefetchUpcomingTranslations(currentText);
      }
      if (hasRenderableCue) {
        if (cueToken === subSuppressedCueToken) {
          if (lastSubtitleText || lastSourceOverlayText) {
            lastSubtitleText = "";
            lastOriginalText = "";
            lastOriginalCueToken = "";
            lastOriginalSourceText = "";
            pendingAutoSpeakSerial = 0;
            clearSubtitleOverlay();
          }
          return;
        }
        if (cueToken !== subLastDisplayedCueToken) {
          subSuppressedText = "";
          subSuppressedCueToken = "";
          if (useDisplaySmoothing && needsMinHold) {
            return;
          }
          subFirstShownAt = now;
          subLastDisplayedText = currentText;
          subLastDisplayedCueToken = cueToken;
          lastSubtitleText = currentText;
          lastOriginalText = currentText;
          lastOriginalCueToken = cueToken;
          lastOriginalSourceText = lastSourceOverlayText;
          lastCueSecondarySourceText = subtitleScene.secondarySourceText || "";
          subtitleChangeSerial += 1;
          pendingAutoSpeakSerial = !sentenceMode && !isPaused ? subtitleChangeSerial : 0;
          console.log(`POLYSCRIPT: New subtitle: ${currentText}`);
          if (!exactTimelineMode && typeof timePos === "number" && trimmedText && !(activeEntry == null ? void 0 : activeEntry.entry)) {
            const tMs2 = Math.round(timePos * 1e3);
            liveTranscriptEntries.push({
              i: liveTranscriptEntries.length,
              s: tMs2,
              e: tMs2 + contentAwareMinDisplay(trimmedText),
              src: trimmedText,
              t: trimmedText
              // will be replaced with translation below
            });
            emitLiveTranscriptEntries();
          }
          if (overlayLoaded) {
            if (usingFullFileTranslation) {
              subLastDisplayedSub = renderCuePairOrPrimaryOnly(currentText, lastSourceOverlayText) ? currentText : null;
            } else if (usingNativeTargetSubs) {
              subLastDisplayedSub = renderCuePairOrPrimaryOnly(currentText, lastSourceOverlayText) ? currentText : null;
            } else if (exactTimelineMode) {
              subLastDisplayedSub = renderCuePairOrPrimaryOnly(currentText, lastSourceOverlayText) ? currentText : null;
              maybeStartExactTimelineFullFileTranslation("playback");
            } else {
              const cached = lineTranslationCache.get(currentText);
              if (cached) {
                const secondaryState = getSecondarySubtitleState(currentText, cached);
                ensureSecondarySubtitleTranslation(currentText, cueToken);
                if (isSecondarySubtitleSatisfied(secondaryState)) {
                  subLastDisplayedSub = renderCuePairOrPrimaryOnly(cached, secondaryState.text) ? cached : null;
                } else {
                  subLastDisplayedSub = null;
                  if (lastRenderedText) {
                    const speakSerial = pendingAutoSpeakSerial;
                    clearSubtitleOverlay();
                    pendingAutoSpeakSerial = speakSerial;
                  }
                }
              } else {
                subLastDisplayedSub = null;
                if (lastRenderedText) {
                  const speakSerial = pendingAutoSpeakSerial;
                  clearSubtitleOverlay();
                  pendingAutoSpeakSerial = speakSerial;
                }
                translateLine(currentText);
                ensureSecondarySubtitleTranslation(currentText, cueToken);
              }
              prefetchUpcomingTranslations(currentText);
            }
          }
        } else {
          if (overlayLoaded && hasRenderableCue && subLastDisplayedSub && (usingFullFileTranslation || usingNativeTargetSubs || exactTimelineMode) && lastSourceOverlayText !== lastRenderedSourceText) {
            lastOriginalSourceText = lastSourceOverlayText;
            renderCuePairOrPrimaryOnly(currentText, lastSourceOverlayText);
          }
          if (overlayLoaded && hasRenderableCue && !subLastDisplayedSub) {
            if (usingFullFileTranslation || usingNativeTargetSubs || exactTimelineMode) {
              subLastDisplayedSub = renderCuePairOrPrimaryOnly(currentText, lastSourceOverlayText) ? currentText : null;
            } else {
              const cached = lineTranslationCache.get(currentText);
              if (cached) {
                const secondaryState = getSecondarySubtitleState(currentText, cached);
                ensureSecondarySubtitleTranslation(currentText, cueToken);
                if (isSecondarySubtitleSatisfied(secondaryState)) {
                  subLastDisplayedSub = renderCuePairOrPrimaryOnly(cached, secondaryState.text) ? cached : null;
                }
              }
            }
          }
          if (useDisplaySmoothing && allowMaxDisplayCap && elapsed > MAX_SUB_DISPLAY_MS) {
            subSuppressedText = trimmedText;
            subSuppressedCueToken = cueToken;
            subLastDisplayedText = "";
            subLastDisplayedCueToken = "";
            subFirstShownAt = 0;
            subLastDisplayedSub = null;
            lastSubtitleText = "";
            lastOriginalText = "";
            lastOriginalCueToken = "";
            lastOriginalSourceText = "";
            pendingAutoSpeakSerial = 0;
            clearSubtitleOverlay();
          }
        }
      } else {
        if (useDisplaySmoothing && needsMinHold) {
          return;
        }
        subLastDisplayedText = "";
        subLastDisplayedCueToken = "";
        lastCueSecondarySourceText = "";
        subFirstShownAt = 0;
        subLastDisplayedSub = null;
        if (lastSubtitleText) {
          lastSubtitleText = "";
          lastOriginalText = "";
          lastOriginalCueToken = "";
          lastOriginalSourceText = "";
          pendingAutoSpeakSerial = 0;
          clearSubtitleOverlay();
        }
      }
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: Polling failed: ${e.message}`);
    }
  }
  var cachedTrackList = null;
  function invalidateTrackListCache() {
    cachedTrackList = null;
  }
  function readTrackList() {
    if (cachedTrackList) return cachedTrackList;
    try {
      const tracks = typeof mpv.getNative === "function" ? mpv.getNative("track-list") : null;
      if (Array.isArray(tracks) && tracks.length) {
        cachedTrackList = tracks;
        return tracks;
      }
    } catch (_) {
    }
    return cachedTrackList || [];
  }
  function getSelectedSubTrack() {
    try {
      const tracks = readTrackList();
      if (Array.isArray(tracks)) {
        const sid = typeof (mpv == null ? void 0 : mpv.getString) === "function" ? String(mpv.getString("sid") || "") : "";
        const sidNumber = Number(sid);
        if (sid && Number.isFinite(sidNumber)) {
          const bySid = tracks.find((t) => t.type === "sub" && Number(t.id) === sidNumber);
          if (bySid) return bySid;
        }
        const selected = tracks.find((t) => t.type === "sub" && t.selected);
        if (selected) return selected;
      }
    } catch {
    }
    return null;
  }
  function getSubtitleTrackById(id) {
    try {
      const tracks = readTrackList();
      if (!Array.isArray(tracks)) return null;
      return tracks.find((t) => t && t.type === "sub" && Number(t.id) === Number(id)) || null;
    } catch {
      return null;
    }
  }
  function isPrimarySubtitleTrackSelected(id) {
    var _a5;
    const desiredId = Number(id);
    if (!Number.isFinite(desiredId)) return false;
    try {
      const coreSubtitleId = (_a5 = core == null ? void 0 : core.subtitle) == null ? void 0 : _a5.id;
      if (Number(coreSubtitleId) === desiredId) return true;
    } catch {
    }
    const selected = getSelectedSubTrack();
    if (selected && Number(selected.id) === desiredId) return true;
    try {
      const sid = typeof mpv.getString === "function" ? mpv.getString("sid") : "";
      return String(sid) === String(desiredId);
    } catch {
      return false;
    }
  }
  function setPrimarySubtitleTrack(id) {
    const desiredId = id == null || id === "no" ? null : Number(id);
    try {
      if ((core == null ? void 0 : core.subtitle) && Number.isFinite(desiredId)) {
        core.subtitle.id = desiredId;
      }
    } catch {
    }
    try {
      if (Number.isFinite(desiredId)) {
        mpv.command("set", ["sid", String(desiredId)]);
      } else {
        mpv.command("set", ["sid", "no"]);
      }
    } catch {
    }
    try {
      if (Number.isFinite(desiredId)) {
        mpv.set("sid", desiredId);
      } else {
        mpv.set("sid", "no");
      }
    } catch {
    }
  }
  function findSubtitleTrackByExternalPath(path) {
    const target = String(path || "").trim();
    if (!target) return null;
    try {
      const tracks = readTrackList();
      if (!Array.isArray(tracks)) return null;
      return tracks.find((track) => {
        if (!track || track.type !== "sub") return false;
        const externalPath = String(track["external-filename"] || track["external_filename"] || "").trim();
        return externalPath === target;
      }) || null;
    } catch {
      return null;
    }
  }
  function isAutoSourceSubtitleSelectionEnabled() {
    return autoPickSourceSubtitlesEnabled;
  }
  function listSubtitleTracks() {
    try {
      const tracks = readTrackList();
      if (!Array.isArray(tracks)) return [];
      return tracks.filter((t) => t && t.type === "sub" && typeof t.id === "number").filter((t) => {
        const title = String(t.title || "").toLowerCase();
        const forced = !!t.forced;
        if (forced) return false;
        if (title.includes("forced")) return false;
        return true;
      });
    } catch {
      return [];
    }
  }
  var SUBTITLE_DEBUG_PREFIX = "/tmp/psdebug_";
  var SUBTITLE_DEBUG_MAX_LINES = 240;
  var SUBTITLE_DEBUG_ENABLED = false;
  var subtitleDebugLines = [];
  var subtitleDebugSequence = 0;
  function sanitizeSubtitleTrackForDebug(track) {
    if (!track || typeof track !== "object") return null;
    return {
      id: track.id,
      type: track.type,
      selected: !!track.selected,
      default: !!track.default,
      forced: !!track.forced,
      title: String(track.title || ""),
      lang: String(track.lang || track.language || ""),
      external: !!(track["external-filename"] || track["external_filename"]),
      codec: String(track.codec || ""),
      dependent: !!track.dependent,
      image: !!track.image
    };
  }
  function writeSubtitleDebugSnapshot(reason, extra = {}) {
    if (!SUBTITLE_DEBUG_ENABLED) return;
    try {
      const snapshot = {
        at: (/* @__PURE__ */ new Date()).toISOString(),
        reason: String(reason || ""),
        // What the reader asked for.
        targetLang: getEffectiveTargetLang(),
        llmCustomTarget,
        translationProvider,
        // How the plugin decided to answer, which is where the bugs live.
        usingNativeTargetSubs,
        usingFullFileTranslation,
        translatingFile,
        polyscriptEnabled,
        useNativeSubsWhenAvailable,
        entries: Array.isArray(subtitleEntries) ? subtitleEntries.length : 0,
        signedIn: !!polyscriptToken,
        ...extra
      };
      const line = JSON.stringify(snapshot);
      subtitleDebugLines.push(line);
      while (subtitleDebugLines.length > SUBTITLE_DEBUG_MAX_LINES) {
        subtitleDebugLines.shift();
      }
      subtitleDebugSequence += 1;
      file.write(`${SUBTITLE_DEBUG_PREFIX}${String(subtitleDebugSequence).padStart(4, "0")}.json`, `${line}
`);
    } catch (error) {
      console.log(`POLYSCRIPT-WARN: Subtitle debug snapshot failed: ${String((error == null ? void 0 : error.message) || error)}`);
    }
  }
  var NATIVE_SUBTITLE_LANG_ALIASES = {
    iw: "he",
    jw: "jv",
    in: "id",
    mo: "ro",
    sh: "sr",
    eng: "en",
    spa: "es",
    fra: "fr",
    fre: "fr",
    deu: "de",
    ger: "de",
    ita: "it",
    por: "pt",
    rus: "ru",
    jpn: "ja",
    kor: "ko",
    zho: "zh",
    chi: "zh",
    ell: "el",
    gre: "el",
    heb: "he",
    ara: "ar",
    hin: "hi",
    nld: "nl",
    dut: "nl",
    nor: "no-family",
    nb: "no",
    nn: "no",
    nob: "no-family",
    nno: "no-family",
    fil: "fil",
    tgl: "fil",
    lat: "la",
    ces: "cs",
    cze: "cs",
    dan: "da",
    fin: "fi",
    hun: "hu",
    pol: "pl",
    tur: "tr",
    ukr: "uk",
    vie: "vi",
    tha: "th",
    ind: "id",
    msa: "ms",
    may: "ms",
    ron: "ro",
    rum: "ro",
    bul: "bg",
    hrv: "hr",
    srp: "sr",
    slk: "sk",
    slo: "sk",
    slv: "sl",
    est: "et",
    lav: "lv",
    lit: "lt",
    kat: "ka",
    geo: "ka",
    urd: "ur",
    tam: "ta",
    tel: "te",
    mal: "ml",
    kan: "kn",
    guj: "gu",
    mar: "mr",
    pan: "pa",
    ben: "bn",
    eus: "eu",
    baq: "eu",
    cat: "ca",
    glg: "gl",
    swe: "sv",
    isl: "is",
    ice: "is",
    mkd: "mk",
    mac: "mk",
    sqi: "sq",
    alb: "sq",
    hye: "hy",
    arm: "hy",
    aze: "az",
    bel: "be",
    bos: "bs",
    mya: "my",
    bur: "my",
    khm: "km",
    lao: "lo",
    mon: "mn",
    nep: "ne",
    sin: "si",
    amh: "am",
    hbs: "sr",
    yue: "yue",
    cmn: "zh"
  };
  function normalizeLangForSubtitleMatch(code) {
    const raw = String(code || "").trim().toLowerCase().replace(/_/g, "-");
    if (!raw) return "";
    const zhSimplified = ["zh", "zh-cn", "zh-sg", "zh-my", "zh-hans"];
    if (zhSimplified.includes(raw) || raw.startsWith("zh-hans-") || raw.startsWith("zh-cn-") || raw.startsWith("zh-sg-")) {
      return "zh-hans";
    }
    const zhTraditional = ["zh-tw", "zh-hk", "zh-mo", "zh-hant"];
    if (zhTraditional.includes(raw) || raw.startsWith("zh-hant-") || raw.startsWith("zh-tw-") || raw.startsWith("zh-hk-")) {
      return "zh-hant";
    }
    if (raw === "no" || raw === "nb" || raw === "nn") return "no-family";
    if (raw === "tl" || raw === "fil") return "fil";
    if (NATIVE_SUBTITLE_LANG_ALIASES[raw]) return NATIVE_SUBTITLE_LANG_ALIASES[raw];
    const [base, ...rest] = raw.split("-");
    const canonicalBase = NATIVE_SUBTITLE_LANG_ALIASES[base] || base;
    if (canonicalBase === "no-family" || canonicalBase === "fil" || canonicalBase === "zh-hans" || canonicalBase === "zh-hant") {
      return canonicalBase;
    }
    return rest.length ? `${canonicalBase}-${rest.join("-")}` : canonicalBase;
  }
  function normalizeBaseLang(langCode) {
    const normalized = normalizeLangForSubtitleMatch(langCode);
    if (!normalized) return "";
    if (normalized === "no-family") return "no";
    if (normalized === "zh-hans" || normalized === "zh-hant" || normalized === "fil") {
      return normalized;
    }
    return normalized.split(/[-_]/)[0];
  }
  function langMatchesTarget(trackLang, target) {
    const available = normalizeLangForSubtitleMatch(trackLang);
    const requested = normalizeLangForSubtitleMatch(target);
    if (!available || !requested) return false;
    if (available === requested) return true;
    if (available.startsWith(requested + "-")) return true;
    if (requested.startsWith(available + "-")) return true;
    return normalizeBaseLang(available) === normalizeBaseLang(requested);
  }
  function findNativeTargetTrack(target) {
    const tracks = listSubtitleTracks();
    const matches = tracks.filter((track) => langMatchesTarget(getTrackLanguageHint(track), target));
    if (!matches.length) {
      void probeAmbiguousSubtitleTracks("native-target-missing");
      return null;
    }
    const candidate = pickBestSourceSubtitleTrack(matches, target, { honorSelected: false });
    return candidate && typeof candidate.id === "number" ? candidate : matches[0];
  }
  function primeSubtitleEntriesForSelectedTrack(reason = "selected-track", options = {}) {
    clearSubtitleEntriesState();
    void ensureSentenceEntries().then((ok) => {
      if (!ok) {
        console.log(`POLYSCRIPT: No parsed subtitle entries available for ${reason}.`);
        syncNativeSubtitleVisibility();
        if (options.autoSourceTrackId != null) {
          handleAutoSourceTrackProbeFailure(options.autoSourceTrackId, reason);
        }
        return;
      }
      if (options.autoSourceTrackId != null) {
        confirmAutoSourceTrack(options.autoSourceTrackId);
      }
      maybeStartExactTimelineFullFileTranslation(reason);
      loadTranscriptFromCurrentSubs();
      restartSubtitlePoller();
      syncNativeSubtitleVisibility();
      prefetchUpcomingTransliterations();
    }).catch((error) => {
      console.log(`POLYSCRIPT-ERROR: Failed to prepare subtitle entries for ${reason}: ${String((error == null ? void 0 : error.message) || error)}`);
      syncNativeSubtitleVisibility();
      if (options.autoSourceTrackId != null) {
        handleAutoSourceTrackProbeFailure(options.autoSourceTrackId, reason);
      }
    });
  }
  function tryUseNativeTargetSubtitles() {
    if (!useNativeSubsWhenAvailable || !polyscriptEnabled) {
      writeSubtitleDebugSnapshot("try-native-target-disabled", {
        useNativeSubsWhenAvailable,
        polyscriptEnabled
      });
      return false;
    }
    const effectiveTarget = getEffectiveTargetLang();
    if (!effectiveTarget) {
      writeSubtitleDebugSnapshot("try-native-target-no-target");
      return false;
    }
    if (shouldUseLlmTranslation(effectiveTarget)) {
      writeSubtitleDebugSnapshot("try-native-target-skipped-llm", { effectiveTarget });
      return false;
    }
    writeSubtitleDebugSnapshot("try-native-target-start", {
      effectiveTarget
    });
    let nativeTrack = null;
    try {
      nativeTrack = findNativeTargetTrack(effectiveTarget);
    } catch (error) {
      writeSubtitleDebugSnapshot("try-native-target-error", {
        effectiveTarget,
        error: String((error == null ? void 0 : error.message) || error)
      });
      console.log(`POLYSCRIPT-WARN: Native target subtitle probe failed for ${effectiveTarget}: ${String((error == null ? void 0 : error.message) || error)}`);
      return false;
    }
    writeSubtitleDebugSnapshot("try-native-target", {
      effectiveTarget,
      nativeCandidate: sanitizeSubtitleTrackForDebug(nativeTrack)
    });
    if (!nativeTrack || typeof nativeTrack.id !== "number") return false;
    const current = getSelectedSubTrack();
    if (current && current.id === nativeTrack.id && usingNativeTargetSubs) return true;
    return requestPrimarySubtitleTrackSelection(
      nativeTrack,
      "native-target",
      () => {
        var _a5;
        lastNativeSubId = nativeTrack.id;
        usingFullFileTranslation = false;
        usingNativeTargetSubs = true;
        sourceTrackAutoSelectedForFile = true;
        const sourceCandidate = pickSecondarySourceTrack(nativeTrack.id);
        lastSourceSubId = (_a5 = sourceCandidate == null ? void 0 : sourceCandidate.id) != null ? _a5 : null;
        primeSubtitleEntriesForSelectedTrack("native-target");
        const label = String(nativeTrack.title || nativeTrack.lang || nativeTrack.language || nativeTrack.id);
        core.osd(`POLYSCRIPT: Using native ${label} subtitles`, 2e3);
        console.log(`POLYSCRIPT: Switched to native target-language subtitle track id=${nativeTrack.id} lang=${label}`);
      },
      () => {
        console.log(`POLYSCRIPT-ERROR: Failed to verify native target subtitle selection id=${nativeTrack.id}`);
        scheduleAutoSelectSourceSubtitleRetry("native-target-verify-failed");
      }
    );
  }
  var LANGUAGE_ROUTING_MATRIX = { "en": ["de", "nl", "no", "sv", "es", "fr", "da", "en"], "es": ["pt", "fr", "it", "en", "gl", "ca", "de"], "fr": ["es", "pt", "it", "en", "de", "ca", "ru"], "de": ["en", "nl", "no", "da", "sv", "ru", "fr"], "it": ["es", "fr", "pt", "en", "de", "ca", "ru"], "pt": ["es", "fr", "it", "en", "gl", "ca", "de"], "ru": ["uk", "pl", "en", "cs", "de", "es", "fr"], "ja": ["en", "de", "zh", "fr", "ko", "es", "ru"], "ko": ["en", "ja", "de", "zh", "ru", "es", "fr"], "zh": ["en", "de", "es", "ru", "fr", "ja", "pt"], "ar": ["he", "en", "es", "fr", "de", "ru", "it"], "hi": ["ur", "en", "de", "es", "ru", "fr", "pt"], "bn": ["en", "de", "ru", "fr", "es", "hi", "nl"], "tr": ["en", "de", "es", "fr", "ja", "ru", "he"], "pl": ["ru", "cs", "uk", "en", "de", "es", "fr"], "nl": ["de", "en", "no", "sv", "es", "da", "fr"], "sv": ["en", "de", "da", "no", "nl", "ru", "es"], "da": ["en", "de", "sv", "no", "nl", "ru", "fr"], "no": ["en", "de", "da", "sv", "nl", "ru", "es"], "fi": ["en", "es", "ru", "de", "fr", "pt", "it"], "cs": ["ru", "pl", "en", "uk", "de", "es", "fr"], "el": ["en", "es", "de", "ru", "fr", "it", "pt"], "he": ["en", "es", "fr", "de", "ru", "pt", "it"], "hu": ["fi", "en", "de", "es", "fr", "ru", "pt"], "ro": ["es", "fr", "it", "pt", "en", "de", "ru"], "th": ["en", "fr", "es", "de", "ru", "he", "pt"], "vi": ["en", "fr", "es", "de", "ru", "he", "pt"], "id": ["ms", "en", "fr", "es", "de", "ru", "he"], "ms": ["id", "en", "fr", "es", "de", "ru", "he"], "uk": ["ru", "pl", "en", "de", "cs", "fr", "es"], "bg": ["ru", "en", "pl", "uk", "es", "de", "cs"], "hr": ["ru", "en", "pl", "uk", "de", "es", "cs"], "sr": ["ru", "en", "pl", "uk", "de", "es", "cs"], "sk": ["ru", "cs", "pl", "en", "uk", "de", "es"], "sl": ["ru", "pl", "en", "uk", "cs", "de", "es"], "et": ["fi", "en", "es", "de", "ru", "fr", "pt"], "lv": ["ru", "en", "de", "pl", "uk", "fr", "cs"], "lt": ["ru", "en", "pl", "cs", "de", "uk", "es"], "ka": ["en", "de", "es", "fr", "ru", "nl", "pt"], "ur": ["hi", "en", "es", "de", "ru", "fr", "pt"], "ta": ["en", "de", "ja", "es", "fr", "ru", "zh"], "te": ["en", "de", "ja", "es", "fr", "ru", "zh"], "ml": ["en", "ja", "de", "zh", "ru", "fr", "es"], "kn": ["en", "ja", "de", "es", "fr", "ru", "zh"], "gu": ["hi", "en", "de", "es", "ru", "fr", "it"], "mr": ["en", "de", "fr", "hi", "ru", "es", "nl"], "pa": ["en", "de", "ru", "es", "fr", "hi", "pl"], "af": ["de", "en", "nl", "no", "fr", "sv", "da"], "ca": ["es", "pt", "fr", "it", "en", "gl", "de"], "eu": ["en", "es", "fr", "de", "ru", "he", "pt"], "gl": ["es", "pt", "fr", "it", "en", "ca", "de"], "la": ["it", "es", "pt", "fr", "en", "de", "ru"], "tl": ["en", "es", "fr", "ru", "ms", "de", "pt"], "iw": ["he", "en", "es", "fr", "de", "ru", "pt"], "jw": ["ms", "en", "id", "fr", "de", "es", "ru"], "lzh": ["zh", "ja", "ko", "en", "de", "es", "ru"] };
  LANGUAGE_ROUTING_MATRIX.grc = ["es", "en", "la", "el", "it", "fr", "de"];
  var TRACK_TITLE_LANGUAGE_NAMES = {
    en: ["english", "american english", "british english"],
    cs: ["czech", "\u010De\u0161tina", "cestina", "\u010Desky", "cesky"],
    fr: ["french", "fran\xE7ais", "francais", "fran\xE7ais canadien", "francais canadien"],
    es: ["spanish", "espa\xF1ol", "espanol", "castellano"],
    de: ["german", "deutsch"],
    pt: ["portuguese", "portugu\xEAs", "portugues", "portugu\xEAs europeu", "portugu\xEAs brasileiro"],
    it: ["italian", "italiano"],
    nl: ["dutch", "nederlands", "flemish", "vlaams"],
    pl: ["polish", "polski"],
    ru: ["russian", "\u0440\u0443\u0441\u0441\u043A\u0438\u0439"],
    uk: ["ukrainian", "\u0443\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430"],
    zh: ["chinese", "\u4E2D\u6587", "\u7B80\u4F53\u4E2D\u6587", "\u7E41\u9AD4\u4E2D\u6587", "\u7B80\u4F53", "\u7E41\u9AD4", "\u6C49\u8BED", "\u6F22\u8A9E", "mandarin", "\u666E\u901A\u8BDD"],
    ja: ["japanese", "\u65E5\u672C\u8A9E"],
    ko: ["korean", "\uD55C\uAD6D\uC5B4"],
    ar: ["arabic", "\u0627\u0644\u0639\u0631\u0628\u064A\u0629"],
    hi: ["hindi", "\u0939\u093F\u0928\u094D\u0926\u0940"],
    tr: ["turkish", "t\xFCrk\xE7e", "turkce"],
    sv: ["swedish", "svenska"],
    da: ["danish", "dansk"],
    no: ["norwegian", "norsk", "norsk bokm\xE5l", "bokm\xE5l", "nynorsk"],
    fi: ["finnish", "suomi"],
    hu: ["hungarian", "magyar"],
    ro: ["romanian", "rom\xE2n\u0103", "romana"],
    bg: ["bulgarian", "\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438"],
    hr: ["croatian", "hrvatski"],
    sr: ["serbian", "\u0441\u0440\u043F\u0441\u043A\u0438", "srpski"],
    sk: ["slovak", "sloven\u010Dina", "slovencina"],
    sl: ["slovenian", "sloven\u0161\u010Dina", "slovenscina"],
    et: ["estonian", "eesti"],
    lv: ["latvian", "latvie\u0161u", "latviesu"],
    lt: ["lithuanian", "lietuvi\u0173", "lietuviu"],
    el: ["greek", "\u03B5\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC"],
    he: ["hebrew", "\u05E2\u05D1\u05E8\u05D9\u05EA"],
    fa: ["persian", "\u0641\u0627\u0631\u0633\u06CC", "farsi"],
    th: ["thai", "\u0E44\u0E17\u0E22"],
    vi: ["vietnamese", "ti\u1EBFng vi\u1EC7t", "tieng viet"],
    id: ["indonesian", "indonesia", "bahasa indonesia"],
    ms: ["malay", "melayu", "bahasa melayu"],
    ca: ["catalan", "catal\xE0", "catala"],
    eu: ["basque", "euskara"],
    gl: ["galician", "galego"],
    fil: ["filipino", "tagalog"],
    bn: ["bengali", "\u09AC\u09BE\u0982\u09B2\u09BE"],
    ta: ["tamil", "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD"],
    te: ["telugu", "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41"],
    ml: ["malayalam", "\u0D2E\u0D32\u0D2F\u0D3E\u0D33\u0D02"],
    kn: ["kannada", "\u0C95\u0CA8\u0CCD\u0CA8\u0CA1"],
    gu: ["gujarati", "\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0"],
    mr: ["marathi", "\u092E\u0930\u093E\u0920\u0940"],
    pa: ["punjabi", "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40"],
    ur: ["urdu", "\u0627\u0631\u062F\u0648"],
    ne: ["nepali", "\u0928\u0947\u092A\u093E\u0932\u0940"],
    ka: ["georgian", "\u10E5\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8"],
    hy: ["armenian", "\u0570\u0561\u0575\u0565\u0580\u0565\u0576"],
    az: ["azerbaijani", "az\u0259rbaycan"],
    be: ["belarusian", "\u0431\u0435\u043B\u0430\u0440\u0443\u0441\u043A\u0430\u044F"],
    bs: ["bosnian", "bosanski"],
    mk: ["macedonian", "\u043C\u0430\u043A\u0435\u0434\u043E\u043D\u0441\u043A\u0438"],
    sq: ["albanian", "shqip"],
    is: ["icelandic", "\xEDslenska", "islenska"],
    ga: ["irish", "gaeilge"],
    cy: ["welsh", "cymraeg"],
    la: ["latin", "latina"]
  };
  function foldTrackTitle(value) {
    return String(value || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function parseTrackTitleLanguages(title) {
    const raw = String(title || "").trim().toLowerCase();
    if (!raw) return [];
    const folded = foldTrackTitle(raw);
    const found = [];
    const claim = (lang, index) => {
      if (index >= 0 && !found.some((f) => f.lang === lang)) found.push({ lang, index });
    };
    for (const [lang, names] of Object.entries(TRACK_TITLE_LANGUAGE_NAMES)) {
      for (const name of names) {
        const needle = foldTrackTitle(name);
        let idx = folded.indexOf(needle);
        while (idx >= 0) {
          const before = idx === 0 ? "" : folded[idx - 1];
          const after = folded[idx + needle.length] || "";
          const latinEdge = /[a-z]/.test(needle[0]);
          if (!latinEdge || !/[a-z]/.test(before) && !/[a-z]/.test(after)) break;
          idx = folded.indexOf(needle, idx + 1);
        }
        if (idx >= 0) {
          claim(lang, idx);
          break;
        }
      }
    }
    const tokens = folded.split(/[^a-z]+/).filter(Boolean);
    const qualifiers = /* @__PURE__ */ new Set(["sdh", "cc", "forced", "full", "hi", "subs", "subtitles", "subtitle"]);
    const codeOf = (token) => {
      const code = normalizeBaseLang(token);
      if (!code || code === "no-family") return "";
      if (token.length === 3 && !NATIVE_SUBTITLE_LANG_ALIASES[token] && !TRACK_TITLE_LANGUAGE_NAMES[token]) return "";
      if (!TRACK_TITLE_LANGUAGE_NAMES[code]) return "";
      if (!(token === code || NATIVE_SUBTITLE_LANG_ALIASES[token])) return "";
      return code;
    };
    const labelOnly = tokens.length > 0 && tokens.length <= 4 && tokens.every((t) => qualifiers.has(t) || codeOf(t));
    for (const token of tokens) {
      const code = codeOf(token);
      if (!code) continue;
      if (token.length === 3 || labelOnly) claim(code, folded.indexOf(token));
    }
    return found.sort((a, b) => a.index - b.index).map((f) => f.lang);
  }
  var trackContentLanguageByKey = /* @__PURE__ */ new Map();
  var trackContentProbePromise = null;
  var trackContentProbeDoneKeys = /* @__PURE__ */ new Set();
  function trackContentKey(track) {
    const external = String((track == null ? void 0 : track["external-filename"]) || (track == null ? void 0 : track["external_filename"]) || "");
    return `${String(getVideoPath() || "")}|${track == null ? void 0 : track.id}|${external}`;
  }
  function getTrackContentLanguage(track) {
    if (!track || typeof track.id !== "number") return null;
    return trackContentLanguageByKey.get(trackContentKey(track)) || null;
  }
  function getTrackLanguageHint(track) {
    if (!track) return "";
    const content = getTrackContentLanguage(track);
    if (content) return content.pureLang || "";
    const direct = String(track.lang || track.language || "").trim();
    const titleLangs = parseTrackTitleLanguages(track.title);
    if (titleLangs.length > 1) return "";
    if (direct) {
      const directBase = normalizeBaseLang(direct);
      if (titleLangs.length === 1 && directBase && normalizeBaseLang(titleLangs[0]) !== directBase) return "";
      return direct;
    }
    return titleLangs[0] || "";
  }
  function trackLanguageLabelIsAmbiguous(track) {
    if (!track || getTrackContentLanguage(track)) return false;
    const titleLangs = parseTrackTitleLanguages(track.title);
    if (titleLangs.length > 1) return true;
    const direct = String(track.lang || track.language || "").trim();
    if (direct && titleLangs.length === 1 && normalizeBaseLang(titleLangs[0]) !== normalizeBaseLang(direct)) return true;
    return false;
  }
  var SUBTITLE_STOPWORDS = {
    en: "the and you that was for are with his they this have from one had not but what all were when your can said there use each which she how their will other about out many then them these so some her would make like him into time has look two more go see no way could people my than first been call who oil its now find long down day did get come made may part i am is it of to a in",
    es: "el la los las un una unos unas de del en y o que es se no por con para como m\xE1s pero sus le ya este s\xED porque esta entre cuando muy sin sobre tambi\xE9n me hasta hay donde quien desde todo nos durante uno ni contra eso ante ellos esto m\xED antes algunos qu\xE9 unos yo otro otras otra \xE9l tanto esa estos mucho quienes nada muchos cual poco ella estar estas algunas algo nosotros mi mis t\xFA te ti tu tus ellas nosotras vosotros vosotras os m\xEDo m\xEDa",
    fr: "le la les un une des de du au aux en et ou que qui est se ne pas pour avec dans sur plus par ce il elle nous vous ils elles je tu on mais comme tout faire son sa ses leur leurs \xEAtre avoir \xE9t\xE9 suis es sommes sont ai as a avons avez ont y lui m\xEAme aussi tr\xE8s bien peut cette ces cet mon ma mes ton ta tes notre nos votre vos",
    de: "der die das den dem des ein eine einen einem einer eines und oder aber ist sind war waren ich du er sie es wir ihr sie nicht mit von zu in im am an auf f\xFCr als auch so wie bei nach aus \xFCber unter vor durch um wenn dann noch nur schon mehr sehr kann muss will soll habe hast hat haben sein meine deine seine ihre unsere eure dieser diese dieses jedem alle alles etwas nichts man da hier dort wo was wer wen wem",
    pt: "o a os as um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para com sem que e ou mas se n\xE3o como mais muito j\xE1 eu voc\xEA ele ela n\xF3s eles elas meu minha seu sua nosso nossa este esta isso esse essa aquele aquela quando onde quem porque tamb\xE9m s\xF3 at\xE9 depois antes entre sobre",
    it: "il lo la i gli le un uno una di del della dei delle in nel nella con per tra fra che e o ma se non come pi\xF9 molto gi\xE0 io tu lui lei noi voi loro mio mia suo sua nostro vostra questo questa quello quella quando dove chi perch\xE9 anche solo fino dopo prima tra sopra sotto",
    nl: "de het een van ik te dat die in een hij het niet zijn is wel aan met als voor had er maar om hem door over ze bij ook tot je mij uit der daar haar naar heb hoe heeft hebben deze aan mijn hun dit zo door over ze bij ook",
    cs: "a i o u v ve s se z ze k ke do na je jsou byl byla bylo byli jsem jsi jsme jste nen\xED to ten ta ty tohle tento tato toto tak jak ale nebo kdy\u017E proto\u017Ee aby a\u017E u\u017E je\u0161t\u011B tak\xE9 velmi m\u016F\u017Ee mus\xED chce m\xE1m m\xE1\u0161 m\xE1 m\xE1me m\xE1te maj\xED pro p\u0159i po p\u0159ed pod nad mezi bez od za",
    sk: "a i o u v vo s so z zo k ku do na je s\xFA bol bola bolo boli som si sme ste nie je to ten t\xE1 tie toto tento t\xE1to tak ako ale alebo ke\u010F preto\u017Ee aby a\u017E u\u017E e\u0161te tie\u017E ve\u013Emi m\xF4\u017Ee mus\xED chce m\xE1m m\xE1\u0161 m\xE1 m\xE1me m\xE1te maj\xFA pre pri po pred pod nad medzi bez od za",
    pl: "i a o u w we z ze do na jest s\u0105 by\u0142 by\u0142a by\u0142o byli jestem jeste\u015B jeste\u015Bmy jeste\u015Bcie nie to ten ta ci te to tak jak ale lub gdy poniewa\u017C aby a\u017C ju\u017C jeszcze tak\u017Ce bardzo mo\u017Ce musi chce mam masz ma mamy macie maj\u0105 dla przy po przed pod nad mi\u0119dzy bez od za si\u0119",
    hr: "i a o u v s sa z do na je su bio bila bilo bili sam si smo ste nije to taj ta ti to ovaj ova ovo tako kako ali ili kad jer da bi do ve\u0107 jo\u0161 tako\u0111er vrlo mo\u017Ee mora \u017Eeli imam ima\u0161 ima imamo imate imaju za pri po pred pod nad me\u0111u bez od",
    sl: "in a o u v s z do na je so bil bila bilo bili sem si smo ste ni to ta ti to ta tako kako ampak ali ko ker da bi do \u017Ee \u0161e tudi zelo lahko mora \u017Eeli imam ima\u0161 ima imamo imate imajo za pri po pred pod nad med brez od se",
    tr: "bir ve bu da de ne \xE7ok i\xE7in gibi daha en hi\xE7 kadar sonra \xF6nce ben sen o biz siz onlar benim senin onun bizim sizin onlar\u0131n ne neden nas\u0131l kim kime kimi nerede ne zaman ama fakat ancak \xE7\xFCnk\xFC e\u011Fer hem ya veya ile mi m\u0131 mu m\xFC",
    id: "yang dan di ke dari ini itu dengan untuk tidak ada akan saya kamu dia kami kita mereka bisa sudah juga atau tetapi karena jika saat ketika lebih sangat hanya saja lagi masih harus ingin mau tahu",
    ms: "yang dan di ke dari ini itu dengan untuk tidak ada akan saya awak dia kami kita mereka boleh sudah juga atau tetapi kerana jika apabila lebih sangat hanya sahaja lagi masih harus ingin mahu tahu",
    vi: "v\xE0 c\u1EE7a l\xE0 trong m\u1ED9t c\xF3 kh\xF4ng ng\u01B0\u1EDDi \u0111\u01B0\u1EE3c cho v\u1EDBi c\xE1c n\xE0y \u0111\xE3 t\xF4i b\u1EA1n anh ch\u1ECB em ch\xFAng h\u1ECD khi n\u1EBFu nh\u01B0 nh\u01B0ng v\xEC \u0111\u1EC3 t\u1EEB \u0111\u1EBFn c\u0169ng r\u1EA5t ch\u1EC9 c\xF2n l\u1EA1i ph\u1EA3i mu\u1ED1n bi\u1EBFt",
    da: "og det at i en jeg hun han som p\xE5 de med han af til er var mig sig men et har om vi min havde ham hun nu over da fra du ud sin dem os op man hans hvor eller hvad skal selv her alle vil blev kunne ind n\xE5r v\xE6re dog noget ville jo deres efter ned skulle denne end dette mit ogs\xE5 under have dag kunne hende over meget siden denne",
    sv: "och det att i en jag hon han som p\xE5 den med var sig f\xF6r s\xE5 till \xE4r men ett om hade de av icke mig du henne d\xE5 sin nu har inte hans hennes d\xE4r min man ej vid kunde skulle fr\xE5n ut n\xE4r efter upp vi dem vara vad \xF6ver \xE4n dig kan sina h\xE4r ha mot alla under n\xE5gon eller allt mycket sedan ju denna sj\xE4lv detta \xE5t utan varit hur ingen mitt ni bli blev oss din dessa n\xE5gra deras blir mina samma vilken er s\xE5dan v\xE5r blivit dess inom mellan s\xE5dant varf\xF6r varje vilka ditt vem vilket sitta s\xE5dana vart dina vars v\xE5rt v\xE5ra ert era vilkas",
    no: "og det at i en jeg hun han som p\xE5 den med var seg for s\xE5 til er men et om hadde de av ikke meg du henne da sin n\xE5 har hans hennes der min man ei ved kunne skulle fra ut n\xE5r etter opp vi dem v\xE6re hva over enn deg kan sine her ha mot alle under noen eller alt mye siden jo denne selv dette \xE5t uten v\xE6rt hvordan ingen mitt ni bli ble oss din disse noen deres blir mine samme hvilken er slik v\xE5r blitt dess innen mellom slikt hvorfor hver hvilke ditt hvem hvilket sitte slike hvor dine vars v\xE5rt v\xE5re ert deres vilkas",
    fi: "ja on se ett\xE4 ei kun niin kuin mutta ovat oli olen olet olemme olette olla t\xE4m\xE4 n\xE4m\xE4 tuo nuo joka jotka mik\xE4 mitk\xE4 kuka ketk\xE4 miss\xE4 mist\xE4 mihin milloin miten miksi jos koska vaikka jotta kunnes ennen j\xE4lkeen my\xF6s viel\xE4 vain jo nyt sitten hyvin paljon v\xE4h\xE4n enemm\xE4n eniten voi t\xE4ytyy haluaa",
    hu: "a az \xE9s hogy nem van volt meg el is de mint egy \xE9n te \u0151 mi ti \u0151k ez az ezt azt ami aki ahol amikor hogyan mi\xE9rt ha mert b\xE1r hogy am\xEDg el\u0151tt ut\xE1n is m\xE9g csak m\xE1r most azt\xE1n nagyon sok kev\xE9s t\xF6bb legt\xF6bb lehet kell akar",
    ro: "\u0219i cel care de la \xEEn un o pe cu pentru este sunt fost fi eu tu el ea noi voi ei ele acest aceasta ace\u0219ti aceste acel aceea c\xE2nd unde cum de ce dac\u0103 pentru c\u0103 de\u0219i p\xE2n\u0103 \xEEnainte dup\u0103 de asemenea \xEEnc\u0103 doar deja acum apoi foarte mult pu\u021Bin mai cel mai poate trebuie vrea",
    ca: "i el la els les un una uns unes de del en a amb per que \xE9s se no com m\xE9s per\xF2 els se ja aquest s\xED perqu\xE8 aquesta entre quan molt sense sobre tamb\xE9 em fins hi ha on qui des de tot nosaltres durant un ni contra aix\xF2 abans alguns qu\xE8 jo altre altres altra ell tant aquesta aquests molt qui res molts qual poc ella estar aquestes algunes alguna nosaltres meu meva teu teva seu seva nostre nostra vostre vostra",
    fil: "ang ng sa ay na at ito iyon ako ikaw siya kami tayo kayo sila hindi oo para kung kapag dahil pero o at saka rin din lang pa ba naman kasi nga pala talaga"
  };
  function classifySubtitleLineLanguage(text) {
    const value = String(text || "").replace(/\[[^\]]*\]/g, " ").trim();
    if (!value) return "";
    const counts = {};
    const bump = (lang, n) => {
      counts[lang] = (counts[lang] || 0) + n;
    };
    bump("ja", (value.match(/[぀-ヿ]/g) || []).length * 2);
    bump("ko", (value.match(/[가-힯]/g) || []).length * 2);
    bump("zh", (value.match(/[一-鿿]/g) || []).length * 2);
    bump("th", (value.match(/[฀-๿]/g) || []).length * 2);
    bump("lo", (value.match(/[຀-໿]/g) || []).length * 2);
    bump("km", (value.match(/[ក-៿]/g) || []).length * 2);
    bump("my", (value.match(/[က-႟]/g) || []).length * 2);
    bump("he", (value.match(/[֐-׿]/g) || []).length * 2);
    bump("ar", (value.match(/[؀-ۿ]/g) || []).length * 2);
    bump("el", (value.match(/[Ͱ-Ͽ]/g) || []).length * 2);
    bump("hy", (value.match(/[԰-֏]/g) || []).length * 2);
    bump("ka", (value.match(/[Ⴀ-ჿ]/g) || []).length * 2);
    bump("hi", (value.match(/[ऀ-ॿ]/g) || []).length * 2);
    bump("bn", (value.match(/[ঀ-৿]/g) || []).length * 2);
    bump("ta", (value.match(/[஀-௿]/g) || []).length * 2);
    bump("te", (value.match(/[ఀ-౿]/g) || []).length * 2);
    bump("kn", (value.match(/[ಀ-೿]/g) || []).length * 2);
    bump("ml", (value.match(/[ഀ-ൿ]/g) || []).length * 2);
    bump("gu", (value.match(/[઀-૿]/g) || []).length * 2);
    bump("pa", (value.match(/[਀-੿]/g) || []).length * 2);
    const cyrillic = (value.match(/[Ѐ-ӿ]/g) || []).length;
    if (cyrillic) {
      if (/[іїєґІЇЄҐ]/.test(value)) bump("uk", cyrillic * 2);
      else if (/[ђћџЂЋЏ]/.test(value)) bump("sr", cyrillic * 2);
      else if (/[ѓќЃЌ]/.test(value)) bump("mk", cyrillic * 2);
      else if (/[ўЎ]/.test(value)) bump("be", cyrillic * 2);
      else bump("ru", cyrillic * 2);
    }
    const scriptBest = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (scriptBest && scriptBest[1] >= 4) return scriptBest[0];
    const lower = value.toLowerCase();
    const words = lower.split(/[^a-zà-öø-ÿā-ž']+/u).filter(Boolean);
    if (words.length < 2) return "";
    const scores = {};
    for (const [lang, list] of Object.entries(SUBTITLE_STOPWORDS)) {
      const set = new Set(list.split(" "));
      let score = 0;
      for (const w of words) if (set.has(w)) score += 1;
      if (score) scores[lang] = score;
    }
    const diacritics = [
      ["cs", /[řěůďťň]/g],
      ["sk", /[ľäô]/g],
      ["pl", /[łżźąę]/g],
      ["hr", /[ćđ]/g],
      ["tr", /[ıİğş]/g],
      ["vi", /[ăâêôơưđ]/g],
      ["es", /[ñ¡¿]/g],
      ["pt", /[ãõ]/g],
      ["ro", /[șț]/g]
    ];
    for (const [lang, re] of diacritics) {
      const n = (lower.match(re) || []).length;
      if (n) scores[lang] = (scores[lang] || 0) + n * 1.5;
    }
    const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    if (!ranked.length || ranked[0][1] < 2) return "";
    if (ranked[1] && ranked[0][1] < ranked[1][1] * 1.3) return "";
    return ranked[0][0];
  }
  function detectTrackContentLanguage(texts) {
    const units = [];
    for (const text of texts || []) {
      for (const line of String(text || "").split(/\n+/)) {
        const trimmed = line.trim();
        if (trimmed) units.push(trimmed);
      }
    }
    if (!units.length) return null;
    const step = Math.max(1, Math.floor(units.length / 240));
    const counts = {};
    let classified = 0;
    for (let i = 0; i < units.length; i += step) {
      const lang = classifySubtitleLineLanguage(units[i]);
      if (lang) {
        counts[lang] = (counts[lang] || 0) + 1;
        classified += 1;
      }
    }
    if (classified < 8) return null;
    const ranked = Object.entries(counts).map(([lang, n]) => ({ lang, share: n / classified })).sort((a, b) => b.share - a.share);
    const top = ranked[0];
    const second = ranked[1] || null;
    const dual = !!(second && second.share >= 0.25);
    return {
      lang: top.lang,
      secondaryLang: second ? second.lang : "",
      shares: ranked,
      dual,
      pureLang: top.share >= 0.7 ? top.lang : "",
      classified
    };
  }
  async function probeTrackContentLanguage(track) {
    if (!track || typeof track.id !== "number") return null;
    const key = trackContentKey(track);
    if (trackContentLanguageByKey.has(key)) return trackContentLanguageByKey.get(key);
    let result = null;
    try {
      let path = getSubtitleFilePathForTrack(track);
      if (path && !path.toLowerCase().endsWith(".srt")) {
        path = isConvertibleSubtitlePath(path) ? await convertExternalSubtitleToSrt(path) : null;
      }
      if (!path) path = await extractEmbeddedSubToSrtForTrack(track);
      if (path) {
        const raw = file.read(path);
        if (raw) {
          const entries = parseSrt(raw);
          result = detectTrackContentLanguage(entries.map((e) => e.content));
        }
      }
    } catch (_) {
      result = null;
    }
    trackContentLanguageByKey.set(key, result);
    if (result) {
      nativeSecondaryTrackCache = { key: "", track: null };
      console.log(
        `POLYSCRIPT: Track ${track.id} "${track.title || ""}" lang=${track.lang || ""} content=${result.lang}${result.dual ? `+${result.secondaryLang} (dual)` : ""} shares=${result.shares.map((s) => `${s.lang}:${s.share.toFixed(2)}`).join(",")}`
      );
    }
    return result;
  }
  function probeAmbiguousSubtitleTracks(reason = "probe") {
    if (trackContentProbePromise) return trackContentProbePromise;
    const wanted = [getEffectiveTargetLang(), getSecondaryTargetLang()].map((l) => normalizeBaseLang(l || "")).filter(Boolean);
    const probeKey = `${String(getVideoPath() || "")}|${wanted.join(",")}`;
    if (trackContentProbeDoneKeys.has(probeKey)) return Promise.resolve();
    trackContentProbeDoneKeys.add(probeKey);
    trackContentProbePromise = (async () => {
      try {
        const tracks = listSubtitleTracks();
        if (!tracks.length) return;
        const probed = /* @__PURE__ */ new Set();
        const probe = async (track) => {
          if (!track || probed.has(track.id)) return;
          probed.add(track.id);
          await probeTrackContentLanguage(track);
        };
        for (const track of tracks) {
          if (trackLanguageLabelIsAmbiguous(track)) await probe(track);
        }
        for (const track of tracks) {
          const hint = normalizeBaseLang(getTrackLanguageHint(track));
          if (hint && wanted.includes(hint)) await probe(track);
        }
        for (const lang of wanted) {
          const havePure = tracks.some((t) => {
            const c = getTrackContentLanguage(t);
            return c && c.pureLang && normalizeBaseLang(c.pureLang) === lang;
          });
          if (havePure) continue;
          const haveClaim = tracks.some((t) => normalizeBaseLang(getTrackLanguageHint(t)) === lang);
          if (haveClaim) continue;
          for (const track of tracks) {
            if (probed.has(track.id)) continue;
            await probe(track);
            const c = getTrackContentLanguage(track);
            if (c && c.pureLang && normalizeBaseLang(c.pureLang) === lang) break;
          }
        }
        if (typeof syncSourceSubtitleTrack === "function") syncSourceSubtitleTrack();
        if (!usingNativeTargetSubs && typeof tryUseNativeTargetSubtitles === "function") {
          tryUseNativeTargetSubtitles();
        }
      } catch (_) {
      }
    })().finally(() => {
      trackContentProbePromise = null;
    });
    return trackContentProbePromise;
  }
  function getRoutingTargetCode(targetLanguage) {
    const normalized = normalizeSubtitleComparisonText(targetLanguage);
    if (normalized === "ancient greek" || normalized === "grc") return "grc";
    return normalizeBaseLang(targetLanguage);
  }
  function getOptimalSourceLang(targetLanguage, availableLangs) {
    if (!availableLangs || availableLangs.length === 0) return { lang: null, reason: "no_captions" };
    if (!targetLanguage) return { lang: availableLangs[0], reason: "no_target" };
    let targetCode = getRoutingTargetCode(targetLanguage);
    const idealSources = (LANGUAGE_ROUTING_MATRIX[targetCode] || ["en"]).slice();
    if (!idealSources.includes(targetCode)) {
      idealSources.unshift(targetCode);
    }
    for (const preferred of idealSources) {
      for (const avail of availableLangs) {
        const baseAvail = normalizeBaseLang(avail);
        if (baseAvail === preferred) {
          let reason = "routing_matrix";
          if (preferred === targetCode) reason = "direct_match";
          else if (preferred === "en") reason = "fallback_english";
          return { lang: avail, reason, preferred };
        }
      }
    }
    const enTrack = availableLangs.find((l) => normalizeBaseLang(l) === "en");
    if (enTrack) return { lang: enTrack, reason: "absolute_fallback_en" };
    return { lang: availableLangs[0], reason: "last_resort" };
  }
  function pickBestSourceSubtitleTrack(tracks, targetLangOverride, options = {}) {
    var _a5, _b;
    if (!Array.isArray(tracks) || !tracks.length) return null;
    const availableLangs = tracks.map(getTrackLanguageHint).filter(Boolean);
    const effectiveTarget = targetLangOverride || getEffectiveTargetLang();
    const routing = availableLangs.length > 1 ? getOptimalSourceLang(effectiveTarget, availableLangs) : null;
    const scored = tracks.map((track) => {
      let score = 0;
      if (options.honorSelected !== false && track.selected) score += 1e4;
      if (track.default) score += 400;
      if (track["external-filename"] || track["external_filename"]) score += 120;
      const title = String(track.title || "").toLowerCase();
      if (title.includes("forced")) {
        score -= 200;
      }
      if (title.includes("sdh") || title.includes("hearing") || title.includes("commentary")) {
        score -= 60;
      }
      if (title.includes("sign")) {
        score -= 25;
      }
      if (routing && routing.lang) {
        const trackLang = normalizeBaseLang(getTrackLanguageHint(track));
        const routedLang = normalizeBaseLang(routing.lang);
        if (trackLang && routedLang && trackLang === routedLang) {
          score += 500;
        }
      }
      return { track, score };
    });
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return Number(a.track.id) - Number(b.track.id);
    });
    if (routing) {
      const winner = (_a5 = scored[0]) == null ? void 0 : _a5.track;
      const winnerLang = winner ? getTrackLanguageHint(winner) || "?" : "?";
      console.log(`POLYSCRIPT: Source language routing: target=${effectiveTarget}, optimal=${routing.lang} (${routing.reason}), selected=${winnerLang}`);
    }
    return ((_b = scored[0]) == null ? void 0 : _b.track) || null;
  }
  var AUTO_SOURCE_TRACK_MAX_ATTEMPTS = 36;
  var AUTO_SOURCE_TRACK_RETRY_MS = 900;
  function clearAutoSelectSourceSubtitleRetry() {
    if (sourceTrackAutoSelectRetryTimer) {
      clearTimeout(sourceTrackAutoSelectRetryTimer);
      sourceTrackAutoSelectRetryTimer = null;
    }
  }
  function clearPrimarySubtitleSelectionVerification() {
    if (primarySubtitleSelectionVerificationTimer) {
      clearTimeout(primarySubtitleSelectionVerificationTimer);
      primarySubtitleSelectionVerificationTimer = null;
    }
  }
  function clearAutoSourceProbeRetry() {
    if (sourceTrackAutoProbeRetryTimer) {
      clearTimeout(sourceTrackAutoProbeRetryTimer);
      sourceTrackAutoProbeRetryTimer = null;
    }
  }
  function scheduleAutoSelectSourceSubtitleRetry(reason = "retry", delayMs = AUTO_SOURCE_TRACK_RETRY_MS) {
    if (sourceTrackAutoSelectRetryTimer) return;
    if (primarySubtitleSelectionVerificationTimer) return;
    if (!polyscriptEnabled || !isAutoSourceSubtitleSelectionEnabled()) return;
    if (getSelectedSubTrack()) return;
    if (sourceTrackAutoSelectedForFile) return;
    if (sourceTrackSelectionAttempts >= AUTO_SOURCE_TRACK_MAX_ATTEMPTS) return;
    sourceTrackAutoSelectRetryTimer = setTimeout(() => {
      sourceTrackAutoSelectRetryTimer = null;
      if (!getSelectedSubTrack()) {
        maybeAutoSelectSourceSubtitleTrack(reason);
      }
    }, delayMs);
  }
  function getAutoSelectableSourceTracks() {
    return listSubtitleTracks().filter((track) => track && typeof track.id === "number" && !sourceTrackAutoRejectedIds.has(track.id));
  }
  function confirmAutoSourceTrack(trackId) {
    if (typeof trackId === "number") {
      lastNativeSubId = trackId;
      lastSourceSubId = trackId;
    }
    sourceTrackAutoProbePendingId = null;
    clearAutoSelectSourceSubtitleRetry();
    clearAutoSourceProbeRetry();
    sourceTrackAutoSelectedForFile = true;
  }
  function handleAutoSourceTrackProbeFailure(trackId, reason = "auto-source") {
    if (typeof trackId === "number") {
      sourceTrackAutoRejectedIds.add(trackId);
    }
    sourceTrackAutoProbePendingId = null;
    clearSubtitleEntriesState();
    sourceTrackAutoSelectedForFile = false;
    const remaining = getAutoSelectableSourceTracks();
    if (!remaining.length) {
      sourceTrackAutoSelectedForFile = true;
      console.log(`POLYSCRIPT-WARN: No usable subtitle source track found after trying ${sourceTrackAutoRejectedIds.size} tracks.`);
      core.osd("POLYSCRIPT: No usable subtitle track found", 2200);
      return;
    }
    setPrimarySubtitleTrack("no");
    sourceTrackAutoProbeRetryTimer = setTimeout(() => {
      sourceTrackAutoProbeRetryTimer = null;
      maybeAutoSelectSourceSubtitleTrack(`${reason}-next-track`);
    }, 250);
  }
  function requestPrimarySubtitleTrackSelection(track, reason, onConfirmed, onRejected) {
    if (!track || typeof track.id !== "number") return false;
    clearPrimarySubtitleSelectionVerification();
    try {
      writeSubtitleDebugSnapshot(`${reason}-set-before`, {
        candidate: sanitizeSubtitleTrackForDebug(track)
      });
      safeSetBoolean("sub-visibility", true);
      setPrimarySubtitleTrack(track.id);
      const immediateSelected = isPrimarySubtitleTrackSelected(track.id);
      writeSubtitleDebugSnapshot(`${reason}-set-immediate`, {
        candidate: sanitizeSubtitleTrackForDebug(track),
        immediateSelected
      });
      if (immediateSelected) {
        onConfirmed == null ? void 0 : onConfirmed(track, "immediate");
        return true;
      }
      primarySubtitleSelectionVerificationTimer = setTimeout(() => {
        primarySubtitleSelectionVerificationTimer = null;
        const confirmed = isPrimarySubtitleTrackSelected(track.id);
        writeSubtitleDebugSnapshot(`${reason}-set-verified`, {
          candidate: sanitizeSubtitleTrackForDebug(track),
          confirmed
        });
        if (confirmed) {
          onConfirmed == null ? void 0 : onConfirmed(track, "verified");
        } else {
          onRejected == null ? void 0 : onRejected(track);
        }
      }, 300);
      return true;
    } catch (error) {
      writeSubtitleDebugSnapshot(`${reason}-set-error`, {
        candidate: sanitizeSubtitleTrackForDebug(track),
        error: String((error == null ? void 0 : error.message) || error)
      });
      onRejected == null ? void 0 : onRejected(track);
      return false;
    }
  }
  function maybeAutoSelectSourceSubtitleTrack(reason = "unknown") {
    try {
      return maybeAutoSelectSourceSubtitleTrackUnsafe(reason);
    } catch (error) {
      writeSubtitleDebugSnapshot(`auto-select-fatal:${reason}`, {
        error: String((error == null ? void 0 : error.message) || error),
        stack: String((error == null ? void 0 : error.stack) || "")
      });
      console.log(`POLYSCRIPT-ERROR: Auto-select subtitle track crashed: ${String((error == null ? void 0 : error.message) || error)}`);
      scheduleAutoSelectSourceSubtitleRetry(`${reason}-fatal`);
      return false;
    }
  }
  function maybeAutoSelectSourceSubtitleTrackUnsafe(reason = "unknown") {
    if (!polyscriptEnabled) {
      writeSubtitleDebugSnapshot(`auto-select-disabled:${reason}`, { polyscriptEnabled });
      return false;
    }
    if (!isAutoSourceSubtitleSelectionEnabled()) {
      writeSubtitleDebugSnapshot(`auto-select-disabled:${reason}`, { autoPickSourceSubtitlesEnabled });
      return false;
    }
    writeSubtitleDebugSnapshot(`auto-select-start:${reason}`);
    try {
      if (tryUseNativeTargetSubtitles()) return true;
    } catch (error) {
      writeSubtitleDebugSnapshot(`auto-select-native-error:${reason}`, {
        error: String((error == null ? void 0 : error.message) || error)
      });
      console.log(`POLYSCRIPT-WARN: Native subtitle probing failed; falling back to source auto-select: ${String((error == null ? void 0 : error.message) || error)}`);
    }
    writeSubtitleDebugSnapshot(`auto-select-after-native:${reason}`);
    const selected = getSelectedSubTrack();
    if (selected && typeof selected.id === "number") {
      if (sourceTrackAutoProbePendingId === selected.id) {
        writeSubtitleDebugSnapshot(`auto-select-probe-pending:${reason}`, {
          selected: sanitizeSubtitleTrackForDebug(selected)
        });
        return false;
      }
      const preferredTrack = pickBestSourceSubtitleTrack(getAutoSelectableSourceTracks(), void 0, { honorSelected: false });
      if (preferredTrack && preferredTrack.id !== selected.id) {
        console.log(`POLYSCRIPT: Switching source subtitle from track ${selected.id} to preferred track ${preferredTrack.id}.`);
      } else {
        writeSubtitleDebugSnapshot(`auto-select-existing:${reason}`, {
          selected: sanitizeSubtitleTrackForDebug(selected)
        });
        clearAutoSelectSourceSubtitleRetry();
        lastNativeSubId = selected.id;
        lastSourceSubId = selected.id;
        sourceTrackAutoSelectedForFile = true;
        if (!(Array.isArray(subtitleEntries) && subtitleEntries.length)) {
          primeSubtitleEntriesForSelectedTrack("auto-source-existing", { autoSourceTrackId: selected.id });
        }
        return false;
      }
    }
    if (sourceTrackAutoSelectedForFile) {
      writeSubtitleDebugSnapshot(`auto-select-already-done:${reason}`);
      return false;
    }
    if (sourceTrackSelectionAttempts >= AUTO_SOURCE_TRACK_MAX_ATTEMPTS) {
      writeSubtitleDebugSnapshot(`auto-select-max-attempts:${reason}`);
      return false;
    }
    const now = Date.now();
    writeSubtitleDebugSnapshot(`auto-select-before-attempt:${reason}`, {
      lastSourceTrackSelectionAttemptAt,
      sinceLastAttemptMs: now - lastSourceTrackSelectionAttemptAt
    });
    if (now - lastSourceTrackSelectionAttemptAt < AUTO_SOURCE_TRACK_RETRY_MS) {
      writeSubtitleDebugSnapshot(`auto-select-cooldown:${reason}`, {
        lastSourceTrackSelectionAttemptAt,
        sinceLastAttemptMs: now - lastSourceTrackSelectionAttemptAt
      });
      scheduleAutoSelectSourceSubtitleRetry(`${reason}-cooldown`);
      return false;
    }
    lastSourceTrackSelectionAttemptAt = now;
    sourceTrackSelectionAttempts += 1;
    const tracks = getAutoSelectableSourceTracks();
    if (!tracks.length) {
      writeSubtitleDebugSnapshot(`auto-select-no-tracks:${reason}`);
      if (sourceTrackAutoRejectedIds.size > 0) {
        sourceTrackAutoSelectedForFile = true;
        core.osd("POLYSCRIPT: No usable subtitle track found", 2200);
      } else {
        scheduleAutoSelectSourceSubtitleRetry(`${reason}-tracks-pending`);
      }
      return false;
    }
    const candidate = pickBestSourceSubtitleTrack(tracks, void 0, { honorSelected: false });
    if (!candidate || typeof candidate.id !== "number") {
      writeSubtitleDebugSnapshot(`auto-select-no-candidate:${reason}`, {
        filteredTracks: tracks.map(sanitizeSubtitleTrackForDebug)
      });
      scheduleAutoSelectSourceSubtitleRetry(`${reason}-no-candidate`);
      return false;
    }
    try {
      writeSubtitleDebugSnapshot(`auto-select-candidate:${reason}`, {
        candidate: sanitizeSubtitleTrackForDebug(candidate),
        filteredTracks: tracks.map(sanitizeSubtitleTrackForDebug)
      });
      return requestPrimarySubtitleTrackSelection(
        candidate,
        `auto-select:${reason}`,
        (confirmedTrack, confirmationMode) => {
          clearAutoSelectSourceSubtitleRetry();
          lastNativeSubId = confirmedTrack.id;
          lastSourceSubId = confirmedTrack.id;
          sourceTrackAutoProbePendingId = confirmedTrack.id;
          const label = String(confirmedTrack.title || confirmedTrack.lang || confirmedTrack.language || confirmedTrack.id);
          core.osd(`POLYSCRIPT: Trying subtitles (${label})`, 1200);
          console.log(`POLYSCRIPT: Trying source subtitle track id=${confirmedTrack.id} reason=${reason} mode=${confirmationMode}`);
          writeSubtitleDebugSnapshot(`auto-select-applied:${reason}`, {
            candidate: sanitizeSubtitleTrackForDebug(confirmedTrack),
            confirmationMode
          });
          primeSubtitleEntriesForSelectedTrack("auto-source", { autoSourceTrackId: confirmedTrack.id });
        },
        (rejectedTrack) => {
          console.log(`POLYSCRIPT-WARN: Auto-select subtitle track did not stick id=${rejectedTrack.id} reason=${reason}`);
          writeSubtitleDebugSnapshot(`auto-select-rejected:${reason}`, {
            candidate: sanitizeSubtitleTrackForDebug(rejectedTrack)
          });
          scheduleAutoSelectSourceSubtitleRetry(`${reason}-verify-failed`);
        }
      );
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: Auto-select subtitle track failed: ${e.message}`);
      scheduleAutoSelectSourceSubtitleRetry(`${reason}-set-failed`);
      return false;
    }
  }
  function getSubtitleFilePath() {
    try {
      const track = getSelectedSubTrack();
      if (!track) return null;
      return track["external-filename"] || track["external_filename"] || null;
    } catch {
      return null;
    }
  }
  function getSubtitleFilePathForTrack(track) {
    try {
      if (!track) return null;
      return track["external-filename"] || track["external_filename"] || null;
    } catch {
      return null;
    }
  }
  function getEmbeddedSubTrackIndexForTrack(track) {
    try {
      if (!track || track.external) return null;
      const tracks = readTrackList();
      if (Array.isArray(tracks)) {
        const embeddedSubs = tracks.filter((t) => t && t.type === "sub" && !t.external).sort((a, b) => Number(a.id) - Number(b.id));
        const position = embeddedSubs.findIndex((t) => Number(t.id) === Number(track.id));
        if (position >= 0) return position;
      }
      const id = Number(track.id);
      return Number.isFinite(id) && id >= 1 ? id - 1 : null;
    } catch {
      return null;
    }
  }
  function getEmbeddedSubTrackIndex() {
    try {
      const track = getSelectedSubTrack();
      return getEmbeddedSubTrackIndexForTrack(track);
    } catch {
      return null;
    }
  }
  function getVideoWebUrl() {
    try {
      const path = String(mpv.getString("path") || "");
      if (/^https?:\/\//.test(path)) return path;
      if (path.startsWith("ytdl://")) return `https://www.youtube.com/watch?v=${path.slice(7)}`;
      return null;
    } catch {
      return null;
    }
  }
  async function castToTvViaPolyscript() {
    const webUrl = getVideoWebUrl();
    if (!webUrl) {
      core.osd("POLYSCRIPT: Casting needs a web video (YouTube etc.) \u2014 local files can't be cast yet.", 3200);
      return;
    }
    let mediaTitle = "";
    try {
      mediaTitle = String(mpv.getString("media-title") || "").slice(0, 300);
    } catch {
    }
    let positionSeconds = 0;
    try {
      positionSeconds = Math.max(0, Math.round(Number(mpv.getNumber("time-pos") || 0) * 100) / 100);
    } catch {
    }
    let durationSeconds = null;
    try {
      const rawDuration = Number(mpv.getNumber("duration") || 0);
      durationSeconds = rawDuration > 0 ? Math.round(rawDuration * 100) / 100 : null;
    } catch {
    }
    let ytId = "";
    try {
      ytId = (webUrl.match(/[?&]v=([A-Za-z0-9_-]{11})/) || [])[1] || "";
    } catch {
    }
    const secondaryLang = getSecondaryTargetLang();
    const isDual = !!secondaryLang || showSourceSubtitles;
    const ctx = {
      source: "iina_plugin",
      media_key: ytId || webUrl,
      page_url: webUrl,
      media_url: webUrl,
      media_title: mediaTitle,
      source_language: "",
      target_language: String(targetLang || ""),
      subtitle_mode: isDual ? "dual" : "single",
      position_seconds: positionSeconds,
      duration_seconds: durationSeconds,
      metadata: {
        transliteration: !!showTransliteration,
        config: {
          primaryLanguage: String(targetLang || ""),
          secondaryLanguage: String(secondaryLang || ""),
          transliteration: !!showTransliteration,
          segmentation: true
        }
      }
    };
    try {
      const base = String(polyscriptBaseUrl || DEFAULT_POLYSCRIPT_BASE_URL).replace(/\/+$/, "");
      const resp = await authedPut(`${base}/api/sync/watch-state`, {
        headers: { "Content-Type": "application/json" },
        data: ctx
      });
      if ((resp == null ? void 0 : resp.statusCode) === 401) {
        core.osd("POLYSCRIPT: Sign in first (Polyscript Panel -> Account) to cast.", 3200);
        return;
      }
      if (!((resp == null ? void 0 : resp.statusCode) >= 200 && (resp == null ? void 0 : resp.statusCode) < 300)) {
        core.osd(`POLYSCRIPT: Cast handoff failed (${(resp == null ? void 0 : resp.statusCode) || "network"}).`, 3200);
        return;
      }
      core.osd("POLYSCRIPT: Session sent \u2014 continue or cast from your other devices.", 2600);
      const timestamp = positionSeconds > 5 ? Math.floor(positionSeconds) : 0;
      const separator = webUrl.includes("?") ? "&" : "?";
      await openUrlExternal(timestamp > 0 ? `${webUrl}${separator}t=${timestamp}s` : webUrl);
    } catch (e) {
      core.osd("POLYSCRIPT: Cast handoff failed.", 2600);
    }
  }
  function getVideoPath() {
    try {
      const path = mpv.getString("path");
      if (!path || path.startsWith("http://") || path.startsWith("https://")) return null;
      return path;
    } catch {
      return null;
    }
  }
  function getSelectedSubtitleSourceKey() {
    var _a5, _b;
    try {
      const track = getSelectedSubTrack();
      if (!track) return "";
      const externalPath = String(track["external-filename"] || track["external_filename"] || "").trim();
      const ffIndex = (_b = (_a5 = track["ff-index"]) != null ? _a5 : track["ff_index"]) != null ? _b : "";
      const trackId = typeof track.id === "number" ? track.id : "";
      const videoPath = String(getVideoPath() || "").trim();
      return JSON.stringify([trackId, externalPath, ffIndex, videoPath]);
    } catch {
      return "";
    }
  }
  function hasTimedSubtitleEntry(entry) {
    return Number.isFinite(Number(entry == null ? void 0 : entry.startMs)) && Number.isFinite(Number(entry == null ? void 0 : entry.endMs));
  }
  function hasExactSubtitleTimeline() {
    return Array.isArray(subtitleEntries) && subtitleEntries.length > 0 && subtitleEntries.some((entry) => hasTimedSubtitleEntry(entry)) && !sentenceLiveMode;
  }
  function clearSubtitleEntriesState() {
    resetSuppressionResync();
    subtitleEntries = null;
    sourceSubtitleEntries = null;
    subtitleEntriesSourceKey = "";
    sourceSubtitleEntriesSourceKey = "";
    lastSentenceIndex = -1;
    lastActiveSubtitleIndex = -1;
    lastSourceSubtitleIndex = -1;
    lastPausedSentenceIndex = -1;
    sentenceLiveMode = false;
    sentenceLivePendingAccept = false;
    lastSourceOverlayText = "";
  }
  function getSubtitlePollIntervalMs() {
    return hasExactSubtitleTimeline() ? FILE_TIMELINE_SUBTITLE_POLL_MS : LIVE_SUBTITLE_POLL_MS;
  }
  function stableStringHash(value) {
    let h = 5381;
    const str = String(value || "");
    for (let i = 0; i < str.length; i += 1) {
      h = (h << 5) + h + str.charCodeAt(i) >>> 0;
    }
    return h.toString(36);
  }
  var FFMPEG_CANDIDATE_PATHS = [
    "/opt/homebrew/bin/ffmpeg",
    "/usr/local/bin/ffmpeg",
    "/usr/bin/ffmpeg"
  ];
  function resolveFfmpegBinary() {
    for (const candidate of FFMPEG_CANDIDATE_PATHS) {
      try {
        if (file.exists(candidate)) return candidate;
      } catch (_) {
      }
    }
    try {
      if (utils && typeof utils.fileInPath === "function" && utils.fileInPath("ffmpeg")) return "ffmpeg";
    } catch (_) {
    }
    return null;
  }
  var CONVERTIBLE_SUBTITLE_EXTENSIONS = [".ass", ".ssa", ".vtt", ".sub", ".sbv", ".smi"];
  function isConvertibleSubtitlePath(path) {
    const lower = String(path || "").toLowerCase();
    return CONVERTIBLE_SUBTITLE_EXTENSIONS.some((ext) => lower.endsWith(ext));
  }
  async function convertExternalSubtitleToSrt(sourcePath) {
    if (!utils || typeof utils.exec !== "function") return null;
    const ffmpegBin = resolveFfmpegBinary();
    if (!ffmpegBin) return null;
    const source = String(sourcePath || "").trim();
    if (!source) return null;
    const outPath = `/tmp/polyscript_external_${stableStringHash(source)}.srt`;
    try {
      if (typeof (file == null ? void 0 : file.exists) === "function" && file.exists(outPath)) return outPath;
      const result = await utils.exec(ffmpegBin, ["-y", "-i", source, outPath], null, null, null);
      if (result && result.status === 0 && file.exists(outPath)) {
        console.log(`POLYSCRIPT: converted subtitle ${source} -> ${outPath}`);
        return outPath;
      }
      console.log(`POLYSCRIPT-WARN: could not convert subtitle ${source}`);
    } catch (error) {
      console.log(`POLYSCRIPT-WARN: subtitle conversion failed: ${String((error == null ? void 0 : error.message) || error)}`);
    }
    return null;
  }
  async function extractEmbeddedSubToSrt() {
    if (!utils || typeof utils.exec !== "function") {
      return null;
    }
    const ffmpegBin = resolveFfmpegBinary();
    if (!ffmpegBin) return null;
    const videoPath = getVideoPath();
    const ffIndex = getEmbeddedSubTrackIndex();
    if (!videoPath || ffIndex == null) return null;
    const outPath = `/tmp/polyscript_embedded_${stableStringHash(videoPath)}_s${ffIndex}.srt`;
    if (typeof (file == null ? void 0 : file.exists) === "function" && file.exists(outPath)) return outPath;
    const args = ["-y", "-i", videoPath, "-map", `0:s:${ffIndex}`, outPath];
    const result = await utils.exec(ffmpegBin, args, null, null, null);
    if (result && result.status === 0 && file.exists(outPath)) {
      return outPath;
    }
    return null;
  }
  async function extractEmbeddedSubToSrtForTrack(track) {
    if (!utils || typeof utils.exec !== "function") {
      return null;
    }
    const ffmpegBin = resolveFfmpegBinary();
    if (!ffmpegBin) return null;
    const videoPath = getVideoPath();
    const ffIndex = getEmbeddedSubTrackIndexForTrack(track);
    if (!videoPath || ffIndex == null) return null;
    const outPath = `/tmp/polyscript_embedded_${stableStringHash(videoPath)}_s${ffIndex}.srt`;
    if (typeof (file == null ? void 0 : file.exists) === "function" && file.exists(outPath)) return outPath;
    const args = ["-y", "-i", videoPath, "-map", `0:s:${ffIndex}`, outPath];
    const result = await utils.exec(ffmpegBin, args, null, null, null);
    if (result && result.status === 0 && file.exists(outPath)) {
      return outPath;
    }
    return null;
  }
  function stripUnrenderedSubtitleTags(value) {
    return String(value || "").replace(/<\/?font\b[^>]*>/gi, "").replace(/[ \t]{2,}/g, " ");
  }
  function stripAssOverrideTags(value) {
    return String(value || "").replace(/\{\\[^}]*\}/g, "").replace(/\{an\d\}/gi, "").replace(/[ \t]{2,}/g, " ");
  }
  var PS_STYLE_ITALIC = 1;
  var PS_STYLE_BOLD = 2;
  var PS_STYLE_UNDERLINE = 4;
  var PS_STYLE_BITS = [PS_STYLE_ITALIC, PS_STYLE_BOLD, PS_STYLE_UNDERLINE];
  function subtitleStyleBitFor(name) {
    const key = String(name || "").toLowerCase();
    if (key === "i" || key === "em") return PS_STYLE_ITALIC;
    if (key === "b" || key === "strong") return PS_STYLE_BOLD;
    if (key === "u") return PS_STYLE_UNDERLINE;
    return 0;
  }
  var PS_SUBTITLE_TAG_RE = /\{\\([ibu])([01])\}|<\s*(\/?)\s*(i|b|u|em|strong|font)\b[^>]*>|<\s*br\s*\/?\s*>|\{\\[^}]*\}|\{an\d\}/gi;
  function parseInlineSubtitleFormatting(value) {
    const raw = String(value || "");
    let text = "";
    const masks = [];
    let mask = 0;
    const depth = new Map(PS_STYLE_BITS.map((bit) => [bit, 0]));
    const applyDepth = () => {
      mask = 0;
      for (const bit of PS_STYLE_BITS) {
        if (depth.get(bit) > 0) mask |= bit;
      }
    };
    const push = (chunk) => {
      for (let i = 0; i < chunk.length; i += 1) {
        text += chunk[i];
        masks.push(mask);
      }
    };
    let cursor = 0;
    let match;
    PS_SUBTITLE_TAG_RE.lastIndex = 0;
    while (match = PS_SUBTITLE_TAG_RE.exec(raw)) {
      push(raw.slice(cursor, match.index));
      cursor = match.index + match[0].length;
      if (match[1]) {
        const bit = subtitleStyleBitFor(match[1]);
        if (bit) {
          depth.set(bit, match[2] === "1" ? depth.get(bit) + 1 : 0);
          applyDepth();
        }
        continue;
      }
      if (match[4]) {
        const bit = subtitleStyleBitFor(match[4]);
        if (!bit) continue;
        depth.set(bit, match[3] ? Math.max(0, depth.get(bit) - 1) : depth.get(bit) + 1);
        applyDepth();
        continue;
      }
      if (/^<\s*br/i.test(match[0])) {
        push("\n");
        continue;
      }
    }
    push(raw.slice(cursor));
    for (let i = text.length - 1; i > 0; i -= 1) {
      if (/[ \t]/.test(text[i]) && /[ \t]/.test(text[i - 1])) {
        text = text.slice(0, i) + text.slice(i + 1);
        masks.splice(i, 1);
      }
    }
    return { text, masks };
  }
  function stripSubtitleFormatting(value) {
    return parseInlineSubtitleFormatting(value).text;
  }
  function getLiveSubtitleText() {
    if (typeof mpv.getString !== "function") return "";
    return mpv.getString("sub-text") || "";
  }
  function splitFormattedSubtitleLines(formatted) {
    const text = String((formatted == null ? void 0 : formatted.text) || "");
    const masks = Array.isArray(formatted == null ? void 0 : formatted.masks) ? formatted.masks : [];
    const lines = [];
    let start = 0;
    for (let i = 0; i <= text.length; i += 1) {
      if (i === text.length || text[i] === "\n") {
        lines.push({ text: text.slice(start, i), masks: masks.slice(start, i) });
        start = i + 1;
      }
    }
    return lines;
  }
  function wrapSubtitleStyleMask(html, mask) {
    let out = String(html || "");
    if (mask & PS_STYLE_UNDERLINE) out = `<u>${out}</u>`;
    if (mask & PS_STYLE_BOLD) out = `<b>${out}</b>`;
    if (mask & PS_STYLE_ITALIC) out = `<i>${out}</i>`;
    return out;
  }
  function formattedSubtitleToHtml(formatted) {
    const text = String((formatted == null ? void 0 : formatted.text) || "");
    const masks = Array.isArray(formatted == null ? void 0 : formatted.masks) ? formatted.masks : [];
    let html = "";
    let runStart = 0;
    const maskAt = (index) => Number(masks[index]) || 0;
    for (let i = 1; i <= text.length; i += 1) {
      if (i === text.length || maskAt(i) !== maskAt(runStart)) {
        html += wrapSubtitleStyleMask(escapeHtml(text.slice(runStart, i)), maskAt(runStart));
        runStart = i;
      }
    }
    return html;
  }
  function subtitleStyleMaskForRange(masks, start, end) {
    for (let i = start; i < end && i < masks.length; i += 1) {
      const mask = Number(masks[i]) || 0;
      if (mask) return mask;
    }
    return 0;
  }
  function parseSrt(text) {
    const blocks = text.replace(/\r/g, "").split(/\n\n+/);
    const entries = [];
    for (const block of blocks) {
      const lines = block.split("\n").filter(Boolean);
      if (lines.length < 2) continue;
      const index = lines[0].trim();
      const time = lines[1].trim();
      const timeMatch = time.match(
        /(\d{2}):(\d{2}):(\d{2}),(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})/
      );
      let startMs = null;
      let endMs = null;
      if (timeMatch) {
        const toMs = (h, m, s, ms) => (Number(h) * 3600 + Number(m) * 60 + Number(s)) * 1e3 + Number(ms);
        startMs = toMs(timeMatch[1], timeMatch[2], timeMatch[3], timeMatch[4]);
        endMs = toMs(timeMatch[5], timeMatch[6], timeMatch[7], timeMatch[8]);
      }
      const content = stripUnrenderedSubtitleTags(
        stripAssOverrideTags(lines.slice(2).join("\n"))
      ).trim();
      entries.push({ index, time, content, startMs, endMs });
    }
    return entries;
  }
  function msToSrtTimestamp(ms) {
    const h = Math.floor(ms / 36e5);
    const m = Math.floor(ms % 36e5 / 6e4);
    const s = Math.floor(ms % 6e4 / 1e3);
    const f = ms % 1e3;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(f).padStart(3, "0")}`;
  }
  function enforceMinCueDuration(entries) {
    if (!entries || !entries.length) return entries;
    if (entries.some((entry) => hasTimedSubtitleEntry(entry))) {
      return entries;
    }
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      if (e.startMs == null || e.endMs == null) continue;
      const minDur = contentAwareMinDisplay(e.content);
      const dur = e.endMs - e.startMs;
      if (dur >= minDur) continue;
      let newEnd = e.startMs + minDur;
      if (i + 1 < entries.length && entries[i + 1].startMs != null) {
        newEnd = Math.min(newEnd, entries[i + 1].startMs);
      }
      if (newEnd > e.endMs) {
        e.endMs = newEnd;
        e.time = `${msToSrtTimestamp(e.startMs)} --> ${msToSrtTimestamp(e.endMs)}`;
      }
    }
    return entries;
  }
  var sentenceEntriesPromise = null;
  async function ensureSentenceEntries() {
    if (sentenceEntriesPromise) return sentenceEntriesPromise;
    sentenceEntriesPromise = ensureSentenceEntriesInner().finally(() => {
      sentenceEntriesPromise = null;
    });
    return sentenceEntriesPromise;
  }
  async function ensureSentenceEntriesInner() {
    const currentSourceKey = getSelectedSubtitleSourceKey();
    if (subtitleEntries && subtitleEntries.length && subtitleEntriesSourceKey === currentSourceKey) {
      sentenceLiveMode = false;
      sentenceLivePendingAccept = false;
      return true;
    }
    clearSubtitleEntriesState();
    let path = getSubtitleFilePath();
    if (path && !path.toLowerCase().endsWith(".srt")) {
      path = isConvertibleSubtitlePath(path) ? await convertExternalSubtitleToSrt(path) : null;
    }
    if (!path) {
      path = await extractEmbeddedSubToSrt();
    }
    if (!path) return false;
    const selectedNowKey = getSelectedSubtitleSourceKey();
    if (currentSourceKey && selectedNowKey && selectedNowKey !== currentSourceKey) {
      return ensureSentenceEntriesInner();
    }
    try {
      const raw = file.read(path);
      if (!raw) return false;
      subtitleEntries = parseSrt(raw);
      subtitleEntriesSourceKey = currentSourceKey || path;
      sentenceLiveMode = false;
      sentenceLivePendingAccept = false;
      return !!subtitleEntries.length;
    } catch {
      clearSubtitleEntriesState();
      return false;
    }
  }
  var sourceSubtitleEntriesPromise = null;
  async function ensureSourceSubtitleEntries() {
    if (sourceSubtitleEntriesPromise) return sourceSubtitleEntriesPromise;
    sourceSubtitleEntriesPromise = ensureSourceSubtitleEntriesInner().finally(() => {
      sourceSubtitleEntriesPromise = null;
    });
    return sourceSubtitleEntriesPromise;
  }
  async function ensureSourceSubtitleEntriesInner() {
    var _a5;
    if (!showSourceSubtitles && !getSecondaryTargetLang() || !hasExactSubtitleTimeline()) {
      sourceSubtitleEntries = null;
      sourceSubtitleEntriesSourceKey = "";
      lastSourceSubtitleIndex = -1;
      lastSourceOverlayText = "";
      return false;
    }
    const nativeSecondaryTrack = findNativeSecondaryTrack();
    const secondaryTarget = getSecondaryTargetLang();
    const originalSourceTrack = lastSourceSubId != null ? getSubtitleTrackById(lastSourceSubId) : null;
    const sourceAlreadySecondaryLang = !!secondaryTarget && langMatchesTarget(getTrackLanguageHint(originalSourceTrack), secondaryTarget);
    if (usingFullFileTranslation && Array.isArray(subtitleEntries) && subtitleEntries.length && (!nativeSecondaryTrack || sourceAlreadySecondaryLang)) {
      const sourceKey2 = `translated:${subtitleEntriesSourceKey}`;
      if (sourceSubtitleEntriesSourceKey === sourceKey2 && (sourceSubtitleEntries == null ? void 0 : sourceSubtitleEntries.length)) {
        return true;
      }
      sourceSubtitleEntries = subtitleEntries.map((entry) => ({
        index: entry.index,
        time: entry.time,
        content: String(entry.sourceContent || "").trim(),
        startMs: entry.startMs,
        endMs: entry.endMs
      })).filter((entry) => entry.content);
      sourceSubtitleEntriesSourceKey = sourceKey2;
      lastSourceSubtitleIndex = -1;
      return sourceSubtitleEntries.length > 0;
    }
    if (!usingNativeTargetSubs && !nativeSecondaryTrack) {
      sourceSubtitleEntries = null;
      sourceSubtitleEntriesSourceKey = "";
      lastSourceSubtitleIndex = -1;
      lastSourceOverlayText = "";
      return false;
    }
    const selectedTrack = getSelectedSubTrack();
    const selectedId = selectedTrack && typeof selectedTrack.id === "number" ? selectedTrack.id : null;
    const sourceTrack = nativeSecondaryTrack || (lastSourceSubId != null && lastSourceSubId !== selectedId ? getSubtitleTrackById(lastSourceSubId) : pickSecondarySourceTrack(selectedId));
    if (!sourceTrack || typeof sourceTrack.id !== "number") {
      sourceSubtitleEntries = null;
      sourceSubtitleEntriesSourceKey = "";
      lastSourceSubtitleIndex = -1;
      lastSourceOverlayText = "";
      return false;
    }
    lastSourceSubId = sourceTrack.id;
    const sourceKey = JSON.stringify([sourceTrack.id, getSubtitleFilePathForTrack(sourceTrack) || "", (_a5 = getEmbeddedSubTrackIndexForTrack(sourceTrack)) != null ? _a5 : "", String(getVideoPath() || "").trim()]);
    if (sourceSubtitleEntriesSourceKey === sourceKey && (sourceSubtitleEntries == null ? void 0 : sourceSubtitleEntries.length)) {
      return true;
    }
    let path = getSubtitleFilePathForTrack(sourceTrack);
    if (path && !path.toLowerCase().endsWith(".srt")) {
      path = isConvertibleSubtitlePath(path) ? await convertExternalSubtitleToSrt(path) : null;
    }
    if (!path) {
      path = await extractEmbeddedSubToSrtForTrack(sourceTrack);
    }
    const markLoadFailed = () => {
      if (nativeSecondaryTrack && sourceTrack.id === nativeSecondaryTrack.id) {
        nativeSecondaryLoadFailedKey = `${sourceTrack.id}:${String(getVideoPath() || "").trim()}`;
        console.log(
          `POLYSCRIPT-WARN: Native secondary subtitle entries unavailable for track ${sourceTrack.id}; falling back to machine translation.`
        );
      }
    };
    if (!path) {
      markLoadFailed();
      sourceSubtitleEntries = null;
      sourceSubtitleEntriesSourceKey = "";
      lastSourceSubtitleIndex = -1;
      lastSourceOverlayText = "";
      return false;
    }
    try {
      const raw = file.read(path);
      if (!raw) {
        markLoadFailed();
        return false;
      }
      sourceSubtitleEntries = parseSrt(raw);
      sourceSubtitleEntriesSourceKey = sourceKey;
      lastSourceSubtitleIndex = -1;
      if (sourceSubtitleEntries.length) {
        nativeSecondaryLoadFailedKey = "";
        return true;
      }
      markLoadFailed();
      return false;
    } catch {
      markLoadFailed();
      sourceSubtitleEntries = null;
      sourceSubtitleEntriesSourceKey = "";
      lastSourceSubtitleIndex = -1;
      lastSourceOverlayText = "";
      return false;
    }
  }
  function buildSrt(entries) {
    return entries.map((e) => `${e.index}
${e.time}
${e.content}
`).join("\n");
  }
  function findEntryAtTime(entries, tMs, lastIndex) {
    if (!entries || !entries.length || tMs == null) return { entry: null, index: -1 };
    let i = Math.max(0, lastIndex || 0);
    if (entries[i] && entries[i].startMs != null && tMs < entries[i].startMs) {
      i = Math.max(0, i - 2);
    }
    while (i < entries.length) {
      const e = entries[i];
      if (e.startMs != null && e.endMs != null) {
        const nextEntry = entries[i + 1];
        const nextStart = Number(nextEntry == null ? void 0 : nextEntry.startMs);
        const effectiveEnd = Number.isFinite(nextStart) ? Math.min(Number(e.endMs), nextStart) : Number(e.endMs);
        if (tMs >= e.startMs && tMs < effectiveEnd) return { entry: e, index: i };
        if (tMs < e.startMs) return { entry: null, index: i };
      }
      i += 1;
    }
    return { entry: null, index: -1 };
  }
  async function translateBatchApple(texts, targetLang2) {
    var _a5;
    if (!texts.length) return null;
    const caps = await probeAppleTranslationCapabilities();
    if (!caps.available || !caps.sessionCapable) {
      console.log(`POLYSCRIPT: Apple translation skipped \u2014 available=${caps.available} sessionCapable=${caps.sessionCapable} ${caps.reason || ""}`);
      return null;
    }
    if (!await ensureNativeHelperReady()) {
      console.log("POLYSCRIPT: Apple translation skipped \u2014 native helper would not start");
      return null;
    }
    const MAX_LINES_PER_REQUEST = 40;
    const source = detectSegmentationLangForText(texts[0] || "") || "en";
    const settings = getTtsSettings();
    const results = [];
    for (let start = 0; start < texts.length; start += MAX_LINES_PER_REQUEST) {
      const chunk = texts.slice(start, start + MAX_LINES_PER_REQUEST);
      try {
        const resp = await safeHttpPost(`${settings.nativeBaseUrl}/translate`, {
          headers: { "Content-Type": "application/json" },
          data: { from: source, to: String(targetLang2 || "").trim(), texts: chunk },
          // On-device, but still not instant. Give a chunk room to finish before giving up.
          timeout: 20
        });
        if (resp.statusCode && resp.statusCode >= 400) return null;
        const translations = (_a5 = resp.data) == null ? void 0 : _a5.translations;
        if (!Array.isArray(translations) || translations.length !== chunk.length) return null;
        results.push(...translations.map((value, i) => String(value != null ? value : chunk[i])));
      } catch {
        return null;
      }
    }
    if (results.length !== texts.length) {
      console.log(`POLYSCRIPT: Apple translation returned ${results.length}/${texts.length} lines; falling back`);
      return null;
    }
    console.log(`POLYSCRIPT: Apple translated ${results.length} line(s) via native helper`);
    return results;
  }
  async function translateBatch(texts, targetLang2) {
    if (translationProvider === "apple" || translationProvider === "auto") {
      const viaApple = await translateBatchApple(texts, targetLang2);
      if (viaApple) return viaApple;
    }
    if (shouldUseLlmTranslation(targetLang2)) {
      return translateBatchLLM(texts, targetLang2);
    }
    const chunks = sharedChunkTextsForGoogle(texts);
    const results = new Array(chunks.length);
    let nextChunk = 0;
    const workerCount = Math.min(1, chunks.length);
    const worker = async () => {
      while (nextChunk < chunks.length) {
        const index = nextChunk;
        nextChunk += 1;
        const chunk = chunks[index];
        const combinedTranslation = await translateText(chunk.combined, targetLang2);
        const translatedTexts = sharedSplitBulkTranslation(
          combinedTranslation,
          SHARED_GT_SEPARATOR,
          chunk.texts.length
        );
        results[index] = chunk.texts.map((source, lineIndex) => translatedTexts[lineIndex] || source);
        if (nextChunk < chunks.length) await new Promise((resolve) => setTimeout(resolve, 1100));
      }
    };
    await Promise.all(Array.from({ length: workerCount }, worker));
    return results.flat();
  }
  async function translatePreparedSubtitleEntries(entries, targetLang2) {
    var _a5;
    const texts = entries.map((entry) => String((entry == null ? void 0 : entry.content) || "").replace(/\n/g, " <|ps_line|> "));
    if (!texts.length) return [];
    if (translationProvider === "apple" || translationProvider === "auto") {
      maybeHintAppleTranslationDownload(getSegmentationLang(), targetLang2);
    }
    const viaLlm = shouldUseLlmTranslation(targetLang2);
    writeSubtitleDebugSnapshot("translate-prepared", { lines: texts.length, viaLlm, targetLang: targetLang2 });
    if (!viaLlm) {
      return translateBatch(texts, targetLang2);
    }
    const CHUNK = 12;
    const chunkStarts = [];
    for (let start = 0; start < texts.length; start += CHUNK) chunkStarts.push(start);
    const positionSeconds = Number((_a5 = mpv.getNumber) == null ? void 0 : _a5.call(mpv, "time-pos")) || 0;
    const entryStart = (index) => {
      const entry = entries[index];
      const ms = Number(entry == null ? void 0 : entry.startMs);
      return Number.isFinite(ms) ? ms / 1e3 : Number.MAX_SAFE_INTEGER;
    };
    chunkStarts.sort(
      (a, b) => Math.abs(entryStart(a) - positionSeconds) - Math.abs(entryStart(b) - positionSeconds)
    );
    const results = new Array(texts.length).fill("");
    let nextChunk = 0;
    let done = 0;
    const workerCount = Math.max(1, Math.min(PREPARED_SUBTITLE_LLM_CONCURRENCY, chunkStarts.length));
    const worker = async () => {
      while (nextChunk < chunkStarts.length) {
        const which = nextChunk;
        nextChunk += 1;
        const start = chunkStarts[which];
        const slice = texts.slice(start, start + CHUNK);
        try {
          const translated = await translateBatchLLM(slice, targetLang2);
          slice.forEach((_, offset) => {
            results[start + offset] = translated[offset] || "";
          });
        } catch (error) {
          if (which === 0) {
            writeSubtitleDebugSnapshot("translate-chunk-failed", {
              start,
              error: String((error == null ? void 0 : error.message) || error)
            });
          }
          console.log(
            `POLYSCRIPT-WARN: Prepared subtitle chunk at ${start} failed: ${String((error == null ? void 0 : error.message) || error)}`
          );
        }
        done += 1;
        if (done === 1 || done % 10 === 0 || done === chunkStarts.length) {
          console.log(
            `POLYSCRIPT: Translated ${Math.min(done * CHUNK, texts.length)}/${texts.length} lines into ${targetLang2} (from ${Math.round(positionSeconds)}s outwards).`
          );
        }
      }
    };
    await Promise.all(Array.from({ length: workerCount }, () => worker()));
    return results;
  }
  function getPreparedSubtitleTranslationKey(sourcePath, targetLang2) {
    return JSON.stringify([
      String(sourcePath || "").trim(),
      String(getVideoPath() || "").trim(),
      String(targetLang2 || "").trim(),
      translationProvider,
      llmMode,
      llmCustomTarget,
      llmMetaPrompt,
      llmCustomPrompt,
      llmModel
    ]);
  }
  async function activatePreparedSubtitleTrack(outPath, entries) {
    let selectedTrack = findSubtitleTrackByExternalPath(outPath);
    if (!selectedTrack) {
      mpv.command("sub-add", [outPath, "select"]);
      await new Promise((resolve) => setTimeout(resolve, 300));
      selectedTrack = findSubtitleTrackByExternalPath(outPath);
    }
    if (!selectedTrack || typeof selectedTrack.id !== "number") {
      throw new Error("Prepared translated subtitle track was not added to mpv.");
    }
    setPrimarySubtitleTrack(selectedTrack.id);
    lastTranslatedSubPath = outPath;
    usingFullFileTranslation = true;
    usingNativeTargetSubs = false;
    subtitleEntries = entries;
    subtitleEntriesSourceKey = JSON.stringify([selectedTrack.id, outPath, "", String(getVideoPath() || "").trim()]);
    lastSentenceIndex = -1;
    exactTimelineFullFileTranslationRequestKey = "";
    emitTranscriptEntries();
    loadTranscriptFromCurrentSubs();
    restartSubtitlePoller();
    syncNativeSubtitleVisibility();
  }
  function activatePreparedSubtitleTimeline(entries, sourceKey) {
    lastTranslatedSubPath = "";
    usingFullFileTranslation = true;
    usingNativeTargetSubs = false;
    subtitleEntries = entries;
    subtitleEntriesSourceKey = String(sourceKey || getSelectedSubtitleSourceKey() || "").trim();
    sourceSubtitleEntries = entries.map((entry) => ({
      index: entry.index,
      time: entry.time,
      content: String(entry.sourceContent || "").trim(),
      startMs: entry.startMs,
      endMs: entry.endMs
    })).filter((entry) => entry.content);
    sourceSubtitleEntriesSourceKey = `prepared:${subtitleEntriesSourceKey}`;
    lastSentenceIndex = -1;
    lastSourceSubtitleIndex = -1;
    exactTimelineFullFileTranslationRequestKey = "";
    emitTranscriptEntries();
    loadTranscriptFromCurrentSubs();
    restartSubtitlePoller();
    syncNativeSubtitleVisibility();
  }
  async function translateCurrentSubtitleFile() {
    var _a5, _b;
    console.log(`POLYSCRIPT: Translation requested (enabled=${polyscriptEnabled}, active=${translatingFile}).`);
    if (!polyscriptEnabled) return;
    invalidateTrackListCache();
    if (translatingFile) {
      retranslateWhenFree = true;
      return;
    }
    if (tryUseNativeTargetSubtitles()) return;
    const jobId = ++currentTranslateJobId;
    let path = getSubtitleFilePath();
    if (path && !path.toLowerCase().endsWith(".srt")) {
      path = isConvertibleSubtitlePath(path) ? await convertExternalSubtitleToSrt(path) : null;
      if (!path) console.log("POLYSCRIPT: subtitle file is not SRT and could not be converted");
    }
    if (!path) {
      const embeddedPath = await extractEmbeddedSubToSrt();
      if (embeddedPath) {
        path = embeddedPath;
      } else {
        console.log("POLYSCRIPT: No subtitle file available for full translation.");
        return;
      }
    }
    translatingFile = true;
    writeSubtitleDebugSnapshot("translate-start", { path });
    core.osd("POLYSCRIPT: Translating subtitles...", 3e3);
    try {
      const raw = file.read(path);
      if (!raw) throw new Error("Could not read subtitle file.");
      const entries = parseSrt(raw);
      const sourceSelectionKey = getSelectedSubtitleSourceKey() || path;
      const usePreparedOverlayTimeline = entries.some((entry) => hasTimedSubtitleEntry(entry));
      const effectiveTarget = getEffectiveTargetLang();
      const cachePath = buildPreparedSubtitleCachePath(getPreparedSubtitleTranslationKey(path, effectiveTarget));
      if (file.exists(cachePath)) {
        const cachedRaw = file.read(cachePath);
        writeSubtitleDebugSnapshot("translate-cache-hit", { cachePath });
        if (cachedRaw && preparedTranslationLooksCorrupt(cachedRaw)) {
          console.log("POLYSCRIPT: Prepared translation contains our own markers; discarding it and translating again.");
          try {
            (_a5 = file.delete) == null ? void 0 : _a5.call(file, cachePath);
          } catch (_) {
          }
        } else if (cachedRaw) {
          const cachedEntries = parseSrt(cachedRaw).map((entry, index) => {
            var _a6;
            return {
              ...entry,
              sourceContent: String(((_a6 = entries[index]) == null ? void 0 : _a6.content) || "")
            };
          });
          if (jobId !== currentTranslateJobId) return;
          if (preparedTranslationIsUntranslated(cachedEntries, entries)) {
            console.log(
              "POLYSCRIPT: Prepared translation is the source text; discarding it and translating again."
            );
            writeSubtitleDebugSnapshot("translate-cache-untranslated", { cachePath });
            try {
              (_b = file.delete) == null ? void 0 : _b.call(file, cachePath);
            } catch (_) {
            }
          } else if (usePreparedOverlayTimeline) {
            activatePreparedSubtitleTimeline(cachedEntries, sourceSelectionKey);
            core.osd("POLYSCRIPT: Loaded prepared translated timeline.", 2500);
          } else {
            await activatePreparedSubtitleTrack(cachePath, cachedEntries);
            core.osd("POLYSCRIPT: Loaded prepared translated subtitles.", 2500);
          }
          return;
        }
      }
      const translations = await translatePreparedSubtitleEntries(entries, effectiveTarget);
      if (jobId !== currentTranslateJobId) return;
      translations.forEach((t, i) => {
        entries[i].sourceContent = entries[i].content;
        const restored = restoreLineBreaks(t).trim();
        entries[i].content = restored || entries[i].content;
      });
      enforceMinCueDuration(entries);
      const untranslated = preparedTranslationIsUntranslated(
        entries.map((entry) => ({ content: entry.content })),
        entries.map((entry) => ({ content: entry.sourceContent }))
      );
      if (untranslated) {
        console.log(
          `POLYSCRIPT-WARN: Translation into ${effectiveTarget} came back as the source text; not caching it.`
        );
        writeSubtitleDebugSnapshot("translate-result-untranslated", { target: effectiveTarget });
        core.osd(`POLYSCRIPT: ${effectiveTarget} translation failed \u2014 showing the original.`, 4e3);
      }
      const translatedSrt = buildSrt(entries);
      const outPath = cachePath;
      if (!untranslated) file.write(outPath, translatedSrt);
      const prevTrack = getSelectedSubTrack();
      const prevId = prevTrack && typeof prevTrack.id === "number" ? prevTrack.id : null;
      if (prevId != null) {
        lastNativeSubId = prevId;
        lastSourceSubId = prevId;
      }
      if (usePreparedOverlayTimeline) {
        activatePreparedSubtitleTimeline(entries, sourceSelectionKey);
        core.osd("POLYSCRIPT: Translated timeline ready.", 3e3);
      } else if (!untranslated) {
        await activatePreparedSubtitleTrack(outPath, entries);
        core.osd("POLYSCRIPT: Translated subtitles loaded.", 3e3);
      }
      writeSubtitleDebugSnapshot("translate-complete", {
        path,
        target: effectiveTarget,
        translatedLines: entries.filter(
          (entry) => normalizeSubtitleComparisonText(entry.content) !== normalizeSubtitleComparisonText(entry.sourceContent)
        ).length
      });
    } catch (e) {
      exactTimelineFullFileTranslationRequestKey = "";
      const error = describeTranslationError(e);
      console.log(`POLYSCRIPT-ERROR: Subtitle translation failed: ${error}`);
      writeSubtitleDebugSnapshot("translate-failed", { path, error });
      core.osd(
        /temporarily rate-limited/.test(error) ? "POLYSCRIPT: Google is temporarily rate-limited; showing original subtitles." : "POLYSCRIPT: Subtitle translation failed.",
        3e3
      );
    } finally {
      translatingFile = false;
      if (retranslateWhenFree) {
        retranslateWhenFree = false;
        void Promise.resolve().then(() => translateCurrentSubtitleFile());
      }
    }
  }
  function transcriptTextForLine(sourceText) {
    if (usingNativeTargetSubs || usingFullFileTranslation) return sourceText;
    const cached = lineTranslationCache.get(sourceText);
    return cached || sourceText;
  }
  function getEntryDisplayText(entry) {
    if (!entry || typeof entry !== "object") return "";
    const sourceText = String(entry.sourceContent || entry.content || "");
    if (usingNativeTargetSubs || usingFullFileTranslation) {
      return String(entry.content || "");
    }
    const translatedText = String(entry.translatedContent || "").trim();
    if (translatedText) return translatedText;
    const cached = lineTranslationCache.get(sourceText);
    if (cached && String(cached).trim()) return String(cached);
    return sourceText;
  }
  function getEntryPrimaryTranscriptText(entry) {
    if (!entry || typeof entry !== "object") return "";
    if (usingNativeTargetSubs || usingFullFileTranslation || !hasExactSubtitleTimeline()) {
      return getEntryDisplayText(entry);
    }
    const sourceText = String(entry.sourceContent || entry.content || "");
    const translatedText = String(entry.translatedContent || "").trim();
    if (translatedText) return translatedText;
    const cached = String(lineTranslationCache.get(sourceText) || "").trim();
    return cached || sourceText;
  }
  function dedupeTranscriptRows(rows) {
    if (!Array.isArray(rows) || rows.length <= 1) return Array.isArray(rows) ? rows : [];
    const seen = /* @__PURE__ */ new Set();
    const deduped = [];
    rows.forEach((row) => {
      if (isNearDuplicateTranscriptRow(row, deduped)) return;
      const exactKey = JSON.stringify([
        Number(row == null ? void 0 : row.s),
        Number(row == null ? void 0 : row.e),
        String((row == null ? void 0 : row.t) || ""),
        String((row == null ? void 0 : row.src) || "")
      ]);
      const start = Number(row == null ? void 0 : row.s);
      const displayKey = JSON.stringify([
        Number.isFinite(start) ? Math.floor(start / 1e3) : "",
        normalizeTranscriptRowText(row == null ? void 0 : row.t),
        normalizeTranscriptRowText(row == null ? void 0 : row.src)
      ]);
      if (seen.has(exactKey) || seen.has(displayKey)) return;
      seen.add(exactKey);
      seen.add(displayKey);
      deduped.push(row);
    });
    return deduped;
  }
  function normalizeTranscriptRowText(value) {
    return normalizeSubtitleComparisonText(value);
  }
  function isNearDuplicateTranscriptRow(row, previousRows) {
    const text = normalizeTranscriptRowText((row == null ? void 0 : row.t) || (row == null ? void 0 : row.src));
    if (!text || !Array.isArray(previousRows) || !previousRows.length) return false;
    const start = Number(row == null ? void 0 : row.s);
    const end = Number(row == null ? void 0 : row.e);
    const source = normalizeTranscriptRowText(row == null ? void 0 : row.src);
    const NEAR_DUPLICATE_WINDOW_MS = 3200;
    for (let i = previousRows.length - 1; i >= 0; i -= 1) {
      const previous = previousRows[i];
      const previousText = normalizeTranscriptRowText((previous == null ? void 0 : previous.t) || (previous == null ? void 0 : previous.src));
      if (!previousText) continue;
      const previousStart = Number(previous == null ? void 0 : previous.s);
      if (Number.isFinite(start) && Number.isFinite(previousStart) && start - previousStart > NEAR_DUPLICATE_WINDOW_MS) {
        break;
      }
      if (previousText !== text) continue;
      const previousEnd = Number(previous == null ? void 0 : previous.e);
      const startsClose = Number.isFinite(start) && Number.isFinite(previousStart) ? Math.abs(start - previousStart) <= NEAR_DUPLICATE_WINDOW_MS : false;
      const overlapsPrevious = Number.isFinite(start) && Number.isFinite(previousEnd) ? start <= previousEnd + NEAR_DUPLICATE_WINDOW_MS : false;
      if (startsClose || overlapsPrevious) {
        if (source && !normalizeTranscriptRowText(previous.src)) {
          previous.src = row.src;
        }
        if (Number.isFinite(end)) {
          previous.e = Number.isFinite(previousEnd) ? Math.max(previousEnd, end) : end;
        }
        return true;
      }
    }
    return false;
  }
  function entryTimesOverlap(a, b) {
    const aStart = Number(a == null ? void 0 : a.startMs);
    const aEnd = Number(a == null ? void 0 : a.endMs);
    const bStart = Number(b == null ? void 0 : b.startMs);
    const bEnd = Number(b == null ? void 0 : b.endMs);
    if (![aStart, aEnd, bStart, bEnd].every(Number.isFinite)) return false;
    return aStart <= bEnd && bStart <= aEnd;
  }
  function getTranscriptSourceTextForEntry(entry, index) {
    var _a5;
    const directSource = String((entry == null ? void 0 : entry.sourceContent) || "").trim();
    const targetText = String((entry == null ? void 0 : entry.content) || "").trim();
    if (directSource && normalizeSubtitleComparisonText(directSource) !== normalizeSubtitleComparisonText(targetText)) {
      return directSource;
    }
    if (!Array.isArray(sourceSubtitleEntries) || !sourceSubtitleEntries.length) {
      return directSource || targetText;
    }
    const indexed = sourceSubtitleEntries[index];
    if ((indexed == null ? void 0 : indexed.content) && (!hasTimedSubtitleEntry(entry) || entryTimesOverlap(entry, indexed))) {
      return String(indexed.content || "").trim();
    }
    if (hasTimedSubtitleEntry(entry)) {
      const start = Number(entry.startMs);
      const end = Number(entry.endMs);
      const probe = Number.isFinite(start) && Number.isFinite(end) ? start + Math.max(0, Math.min(500, (end - start) / 2)) : start;
      const match = findEntryAtTime(sourceSubtitleEntries, probe, Math.max(0, Number(index) - 2));
      if ((_a5 = match == null ? void 0 : match.entry) == null ? void 0 : _a5.content) {
        return String(match.entry.content || "").trim();
      }
    }
    return String((indexed == null ? void 0 : indexed.content) || directSource || targetText || "").trim();
  }
  function getTranscriptSecondaryTextForEntry(entry, index, primaryText) {
    const sourceText = getTranscriptSourceTextForEntry(entry, index);
    const cachedSecondary = getCachedSecondarySubtitleText(sourceText, primaryText);
    if (cachedSecondary) return cachedSecondary;
    return getDistinctSecondarySubtitleText(sourceText, primaryText);
  }
  function transcriptRowsHaveSecondary(rows) {
    if (!Array.isArray(rows)) return false;
    return rows.some((row) => {
      const primary = String((row == null ? void 0 : row.t) || "").trim();
      const secondary = String((row == null ? void 0 : row.src) || "").trim();
      return primary && secondary && normalizeTranscriptRowText(primary) !== normalizeTranscriptRowText(secondary);
    });
  }
  function emitTranscriptEntries() {
    if (!subtitleEntries || !subtitleEntries.length) return;
    const sortedEntries = [...subtitleEntries].sort((a, b) => {
      const aStart = Number(a == null ? void 0 : a.startMs);
      const bStart = Number(b == null ? void 0 : b.startMs);
      if (Number.isFinite(aStart) && Number.isFinite(bStart) && aStart !== bStart) {
        return aStart - bStart;
      }
      return String((a == null ? void 0 : a.index) || "").localeCompare(String((b == null ? void 0 : b.index) || ""), void 0, { numeric: true });
    });
    const lightweight = dedupeTranscriptRows(sortedEntries.map((e, i) => {
      const primaryText = getEntryPrimaryTranscriptText(e);
      return {
        i,
        s: e.startMs,
        e: e.endMs,
        t: primaryText,
        src: getTranscriptSecondaryTextForEntry(e, i, primaryText)
      };
    }).filter((entry) => String(entry.t || "").trim()));
    sendSidebarMessage("ps:transcript", {
      entries: lightweight,
      hasSecondary: transcriptRowsHaveSecondary(lightweight)
    });
  }
  function emitLiveTranscriptEntries() {
    if (!liveTranscriptEntries.length) return;
    const mapped = liveTranscriptEntries.map((e) => ({
      ...e,
      t: transcriptTextForLine(e.src || e.t)
    }));
    sendSidebarMessage("ps:transcript", {
      entries: mapped,
      hasSecondary: transcriptRowsHaveSecondary(mapped)
    });
  }
  function emitTranscriptTimePos() {
    try {
      const timePos = typeof mpv.getNumber === "function" ? mpv.getNumber("time-pos") : null;
      if (typeof timePos !== "number") return;
      const tMs = Math.round(timePos * 1e3);
      if (Math.abs(tMs - lastTranscriptTimePos) < TRANSCRIPT_TIME_EMIT_GRANULARITY_MS) return;
      lastTranscriptTimePos = tMs;
      sendSidebarMessage("ps:transcriptTime", { t: tMs });
    } catch {
    }
  }
  function startTranscriptTimePoll() {
    stopTranscriptTimePoll();
    if (!sidebarVisible) return;
    transcriptTimePollTimer = setInterval(emitTranscriptTimePos, TRANSCRIPT_TIME_POLL_MS);
  }
  function stopTranscriptTimePoll() {
    if (transcriptTimePollTimer) {
      clearInterval(transcriptTimePollTimer);
      transcriptTimePollTimer = null;
    }
  }
  function handleTranscriptSeek(timeMs) {
    try {
      const timeSec = Number(timeMs) / 1e3;
      if (!isFinite(timeSec) || timeSec < 0) return;
      mpv.set("time-pos", timeSec);
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: transcript seek failed: ${e.message}`);
    }
  }
  function exportTranscript() {
    try {
      const entries = subtitleEntries && subtitleEntries.length ? subtitleEntries.map((e) => ({
        startMs: e.startMs,
        endMs: e.endMs,
        source: String(e.sourceContent || e.content || ""),
        translated: getEntryDisplayText(e)
      })) : liveTranscriptEntries.map((e) => ({
        startMs: e.s,
        endMs: e.e,
        source: e.src || e.t,
        translated: transcriptTextForLine(e.src || e.t)
      }));
      if (!entries.length) {
        core.osd("POLYSCRIPT: No transcript to export.", 2e3);
        return;
      }
      const payload = {
        exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
        targetLang: getEffectiveTargetLang(),
        lineCount: entries.length,
        entries
      };
      const outPath = `/tmp/polyscript_transcript_${Date.now()}.json`;
      file.write(outPath, JSON.stringify(payload, null, 2));
      core.osd(`POLYSCRIPT: Transcript exported to ${outPath}`, 4e3);
      console.log(`POLYSCRIPT: Transcript exported (${entries.length} lines) \u2192 ${outPath}`);
      sendSidebarMessage("ps:transcriptExported", { path: outPath, lineCount: entries.length });
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: Transcript export failed: ${e.message}`);
      core.osd("POLYSCRIPT: Export failed.", 2e3);
    }
  }
  function loadTranscriptFromCurrentSubs() {
    try {
      if (subtitleEntries && subtitleEntries.length) {
        if (hasExactSubtitleTimeline()) {
          maybeStartExactTimelineFullFileTranslation("transcript-load");
        }
        emitTranscriptEntries();
        return;
      }
      ensureSentenceEntries().then((ok) => {
        if (ok && subtitleEntries && subtitleEntries.length) {
          if (hasExactSubtitleTimeline()) {
            maybeStartExactTimelineFullFileTranslation("transcript-load");
          }
          emitTranscriptEntries();
        } else {
          if (liveTranscriptEntries.length) {
            sendSidebarMessage("ps:transcript", {
              entries: liveTranscriptEntries,
              hasSecondary: transcriptRowsHaveSecondary(liveTranscriptEntries)
            });
          }
          console.log("POLYSCRIPT: No subtitle entries for transcript (no SRT found or ffmpeg unavailable).");
        }
      }).catch(() => {
      });
    } catch {
    }
  }
  function restartSubtitlePoller() {
    if (subtitlePollTimer) {
      clearInterval(subtitlePollTimer);
    }
    subtitlePollTimer = setInterval(pollForSubtitleChanges, getSubtitlePollIntervalMs());
  }
  function initializeSubtitleSystem() {
    core.osd("Polyscript is active.", 5e3);
    if (polyscriptEnabled) {
      ensureOverlayLoaded();
      syncNativeSubtitleVisibility();
      maybeAutoSelectSourceSubtitleTrack("initialize");
      ensureSentenceEntries().then((ok) => {
        if (ok) {
          maybeStartExactTimelineFullFileTranslation("initialize");
          prefetchFirstLines();
          loadTranscriptFromCurrentSubs();
          restartSubtitlePoller();
        }
      }).catch(() => {
      });
    }
    restartSubtitlePoller();
    startTranscriptTimePoll();
  }
  event.on("iina.file-loaded", () => {
    invalidateTrackListCache();
    trackContentLanguageByKey = /* @__PURE__ */ new Map();
    trackContentProbeDoneKeys = /* @__PURE__ */ new Set();
    usingFullFileTranslation = false;
    usingNativeTargetSubs = false;
    clearSubtitleEntriesState();
    lastTimePos = null;
    sourceTrackAutoSelectedForFile = false;
    sourceTrackSelectionAttempts = 0;
    lastSourceTrackSelectionAttemptAt = 0;
    sourceTrackAutoRejectedIds = /* @__PURE__ */ new Set();
    sourceTrackAutoProbePendingId = null;
    clearAutoSelectSourceSubtitleRetry();
    clearPrimarySubtitleSelectionVerification();
    clearAutoSourceProbeRetry();
    clearSentenceAutoResume();
    currentTranslateJobId += 1;
    subFirstShownAt = 0;
    subLastDisplayedText = "";
    subLastDisplayedSub = null;
    subSuppressedText = "";
    lastLookaheadIndex = -1;
    liveTranscriptEntries = [];
    syncNativeSubtitleVisibility();
    setTimeout(() => maybeAutoSelectSourceSubtitleTrack("file-loaded"), 450);
    setTimeout(() => {
      void probeAmbiguousSubtitleTracks("file-loaded");
    }, 900);
    setTimeout(initializeSubtitleSystem, 1500);
    if (autoLoadSubtitlesEnabled) {
      setTimeout(translateCurrentSubtitleFile, 2e3);
    }
  });
  event.on("iina.window-loaded", () => {
    var _a5;
    iinaWindowLoaded = true;
    buildMenu();
    ensureOverlayLoaded();
    syncNativeSubtitleVisibility();
    try {
      (_a5 = sidebar == null ? void 0 : sidebar.loadFile) == null ? void 0 : _a5.call(sidebar, "dist/ui/sidebar/index.html");
    } catch (e) {
      console.log(`POLYSCRIPT-ERROR: Failed to load sidebar: ${e.message}`);
    }
    registerSidebarHandlers();
    emitSidebarSettings();
    maybeAutoRefreshAiStatus(true);
    if (typeof checkNativeHelper === "function") {
      checkNativeHelper().then((running) => {
        if (!running) return;
        probeAppleTranslationCapabilities().then(() => buildMenu());
      });
    }
  });
})();
