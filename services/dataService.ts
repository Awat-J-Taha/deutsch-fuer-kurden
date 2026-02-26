
export const initialData = {
  "meta": {
    "description": "German-Kurdish (Sorani) parallel text for language learning.",
    "languages": {
      "de": "Deutsch",
      "ckb_arab": "Kurdisch (Sorani, arabische Schrift)",
      "ckb_latn": "Kurdisch (Sorani, lateinische Umschrift)"
    },
    "warnings": []
  },
  "phrases": [
    {
      "phrase_id": "phrase_001",
      "de": "Guten Tag!",
      "ckb_arab": "سڵاو!",
      "ckb_latn": "Slav!",
      "tags": ["greeting", "polite"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_002",
      "de": "Auf Wiedersehen!",
      "ckb_arab": "خوات لەگەڵ!",
      "ckb_latn": "Xwat lagal!",
      "tags": ["farewell", "polite"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_003",
      "de": "Hier, bitte.",
      "ckb_arab": "فەرموو.",
      "ckb_latn": "Farmoo.",
      "tags": ["offering", "polite"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_004",
      "de": "Gern geschehen.",
      "ckb_arab": "شایەنی نییە.",
      "ckb_latn": "Shayani niya.",
      "tags": ["response", "polite"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_005",
      "de": "Vielen Dank!",
      "ckb_arab": "زۆر سپاس!",
      "ckb_latn": "Zor spas!",
      "tags": ["gratitude", "polite"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_006",
      "de": "Vielen Dank. Auf Wiedersehen.",
      "ckb_arab": "زۆر سپاس. خوات لەگەڵ.",
      "ckb_latn": "Zor spas. Xwat lagal.",
      "tags": ["gratitude", "farewell", "polite"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_007",
      "de": "Vielen Dank für die Information.",
      "ckb_arab": "زۆر سپاس بۆ زانیارییەکە.",
      "ckb_latn": "Zor spas bo zanyarîyaka.",
      "tags": ["gratitude", "information"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_008",
      "de": "Perfekt, danke.",
      "ckb_arab": "زۆر باشە، سپاس.",
      "ckb_latn": "Zor basha, spas.",
      "tags": ["confirmation", "gratitude"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_009",
      "de": "Vielen Dank. Auf Wiederhören.",
      "ckb_arab": "زۆر سپاس. خوات لەگەڵ.",
      "ckb_latn": "Zor spas. Xwat lagal.",
      "tags": ["gratitude", "farewell", "phone"],
      "cefr_level": "A1"
    },
    {
      "phrase_id": "phrase_010",
      "de": "Perfekt!",
      "ckb_arab": "نایابە!",
      "ckb_latn": "Nayaba!",
      "tags": ["agreement", "enthusiasm"],
      "cefr_level": "A1"
    }
  ],
  "lessons": [
    {
      "order": 1,
      "slug": "in-der-baeckerei",
      "title": "In der Bäckerei",
      "dialog": [
        { "ref": "phrase_001" },
        {
          "de": "Guten Tag! Was darf es sein?",
          "ckb_arab": "سڵاو! چیتان دەوێت؟",
          "ckb_latn": "Slav! Chitan dawet?",
          "tags": ["greeting", "question", "service", "buying"],
          "cefr_level": "A1"
        },
        {
          "de": "Ich hätte gern zwei Brötchen, bitte.",
          "ckb_arab": "من دوو نانم دەوێت، تکایە.",
          "ckb_latn": "Min du nanim dawet, tikaye.",
          "tags": ["request", "buying", "food"],
          "cefr_level": "A1"
        },
        {
          "de": "Sonst noch etwas?",
          "ckb_arab": "شتێکی تر؟",
          "ckb_latn": "Shteki tir?",
          "tags": ["question", "service", "buying"],
          "cefr_level": "A1"
        },
        {
          "de": "Ja, ein Brot, bitte.",
          "ckb_arab": "بەڵێ، یەک نان، تکایە.",
          "ckb_latn": "Bale, yek nan, tikaye.",
          "tags": ["request", "buying", "food"],
          "cefr_level": "A1"
        },
        {
          "de": "Das macht zusammen 3 Euro 50.",
          "ckb_arab": "هەمووی دەکاتە ٣ یۆرۆ و ٥٠ سەنت.",
          "ckb_latn": "Hamooi dakate 3 Euro w 50 sent.",
          "tags": ["price", "payment", "numbers"],
          "cefr_level": "A1"
        },
        { "ref": "phrase_003" },
        {
          "de": "Danke schön. Brauchen Sie eine Tüte?",
          "ckb_arab": "زۆر سپاس. کیسەت پێویستە؟",
          "ckb_latn": "Zor spas. Kisat pewiste?",
          "tags": ["gratitude", "question", "service"],
          "cefr_level": "A1"
        },
        {
          "de": "Nein, danke. Das geht so.",
          "ckb_arab": "نەخێر، سپاس. بەم شێوەیە باشە.",
          "ckb_latn": "Naxer, spas. Bam shewaya basha.",
          "tags": ["response", "polite"],
          "cefr_level": "A1"
        },
        { "ref": "phrase_002" },
        { "ref": "phrase_002" }
      ]
    },
    {
      "order": 2,
      "slug": "im-bus",
      "title": "Im Bus",
      "dialog": [
        {
          "de": "Entschuldigung, ich brauche ein Ticket nach…",
          "ckb_arab": "ببورە، من پێویستم بە بلیتێکە بۆ...",
          "ckb_latn": "Bbura, min pewistim ba blitek a bo...",
          "tags": ["getting_attention", "travel", "tickets", "request"],
          "cefr_level": "A1"
        },
        {
          "de": "Eine Einzelfahrt oder eine Tageskarte?",
          "ckb_arab": "یەک گەشتی یان بلیتی ڕۆژانە؟",
          "ckb_latn": "Yek gashti yan bliti rozhana?",
          "tags": ["question", "travel", "tickets"],
          "cefr_level": "A1"
        },
        {
          "de": "Eine Einzelfahrt, bitte.",
          "ckb_arab": "یەک گەشتی، تکایە.",
          "ckb_latn": "Yek gashti, tikaye.",
          "tags": ["response", "travel", "tickets"],
          "cefr_level": "A1"
        },
        {
          "de": "Das macht 2 Euro 80.",
          "ckb_arab": "دەکاتە ٢ یۆرۆ و ٨٠ سەنت.",
          "ckb_latn": "Dakate 2 Euro w 80 sent.",
          "tags": ["price", "payment", "numbers", "travel"],
          "cefr_level": "A1"
        },
        {
          "de": "Danke. Ist dieser Platz noch frei?",
          "ckb_arab": "سپاس. ئەم شوێنە بەتاڵە؟",
          "ckb_latn": "Spas. Am shwena batala?",
          "tags": ["gratitude", "question", "travel", "public_transport"],
          "cefr_level": "A1"
        },
        {
          "de": "Ja, der ist frei.",
          "ckb_arab": "بەڵێ، بەتاڵە.",
          "ckb_latn": "Bale, batala.",
          "tags": ["response", "affirmative"],
          "cefr_level": "A1"
        },
        {
          "de": "Können Sie mir sagen, wann die nächste Haltestelle kommt?",
          "ckb_arab": "دەتوانیت پێم بڵێیت کەی وێستگەی داهاتوو دێت؟",
          "ckb_latn": "Datwanit pem bleyt kay westgay dahatu det?",
          "tags": ["question", "information", "travel", "public_transport"],
          "cefr_level": "A2"
        },
        {
          "de": "Ja, die nächste Haltestelle ist in zwei Minuten.",
          "ckb_arab": "بەڵێ، وێستگەی داهاتوو لە دوای دوو خولەکی ترە.",
          "ckb_latn": "Bale, westgay dahatu la dway du xulaki tira.",
          "tags": ["response", "information", "time", "travel"],
          "cefr_level": "A2"
        },
        {
          "de": "Vielen Dank für die Hilfe.",
          "ckb_arab": "زۆر سپاس بۆ یارمەتیت.",
          "ckb_latn": "Zor spas bo yarmatit.",
          "tags": ["gratitude", "polite"],
          "cefr_level": "A1"
        },
        { "ref": "phrase_004" }
      ]
    },
    {
      "order": 3,
      "slug": "auf-dem-markt",
      "title": "Auf dem Markt",
      "dialog": [
        {
          "de": "Guten Tag, was kosten die Äpfel?",
          "ckb_arab": "سڵاو، نرخی ئەم سێوانە چەندە؟",
          "ckb_latn": "Slav, nrxî am sewana chanda?",
          "tags": ["greeting", "question", "buying", "price", "food"],
          "cefr_level": "A1"
        },
        {
          "de": "Ein Kilo kostet 2 Euro.",
          "ckb_arab": "کیلۆیەک بە ٢ یۆرۆیە.",
          "ckb_latn": "Kiloyak ba 2 Euroya.",
          "tags": ["price", "food", "numbers"],
          "cefr_level": "A1"
        },
        {
          "de": "Ich nehme bitte ein Kilo.",
          "ckb_arab": "یەک کیلۆم دەوێت، تکایە.",
          "ckb_latn": "Yek kilom dawet, tikaye.",
          "tags": ["request", "buying", "food"],
          "cefr_level": "A1"
        },
        {
          "de": "Gerne. Sonst noch etwas?",
          "ckb_arab": "بە خۆشحاڵییەوە. شتێکی تر؟",
          "ckb_latn": "Ba xoshhaliyawa. Shteki tir?",
          "tags": ["response", "service", "buying"],
          "cefr_level": "A1"
        },
        {
          "de": "Ja, ich hätte noch gerne drei Tomaten.",
          "ckb_arab": "بەڵێ، سێ تەماتەشم دەوێت.",
          "ckb_latn": "Bale, se tamatashim dawet.",
          "tags": ["request", "buying", "food"],
          "cefr_level": "A1"
        },
        {
          "de": "Hier, bitte. Ist das alles?",
          "ckb_arab": "فەرموو. هەر ئەوەندەیە؟",
          "ckb_latn": "Farmoo. Har awandaya?",
          "tags": ["offering", "question", "service"],
          "cefr_level": "A1"
        },
        {
          "de": "Ja, das ist alles. Was macht das zusammen?",
          "ckb_arab": "بەڵێ، هەر ئەوەندەیە. هەمووی چەند دەکات؟",
          "ckb_latn": "Bale, har awandaya. Hamooi chand dakat?",
          "tags": ["response", "question", "price", "payment"],
          "cefr_level": "A1"
        },
        {
          "de": "Das sind 3 Euro 20.",
          "ckb_arab": "دەکاتە ٣ یۆرۆ و ٢٠ سەنت.",
          "ckb_latn": "Dakate 3 Euro w 20 sent.",
          "tags": ["price", "payment", "numbers"],
          "cefr_level": "A1"
        },
        {
          "de": "Kann man am Preis noch etwas machen?",
          "ckb_arab": "دەکرێت کەمێک لە نرخەکەی کەم بکەیتەوە؟",
          "ckb_latn": "Dakret kameky la nrxakay kam bkaytawa?",
          "tags": ["negotiating", "price", "question"],
          "cefr_level": "A2"
        },
        {
          "de": "Also gut, geben Sie mir 3 Euro.",
          "ckb_arab": "باشە، ٣ یۆرۆم پێ بدە.",
          "ckb_latn": "Basha, 3 Euro'm pe bda.",
          "tags": ["agreement", "negotiating", "payment"],
          "cefr_level": "A1"
        },
        { "ref": "phrase_005" }
      ]
    }
  ]
};
