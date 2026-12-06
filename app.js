<<<<<<< HEAD
const words = [
  { italian: "il mattino", japanese: "朝・早朝", part: "名詞", topic: "時間" },
  { italian: "il pomeriggio", japanese: "午後", part: "名詞", topic: "時間" },
  { italian: "la sera", japanese: "夕方・夜", part: "名詞", topic: "時間" },
  { italian: "la notte", japanese: "夜", part: "名詞", topic: "時間" },
  { italian: "oggi", japanese: "今日", part: "副詞", topic: "時間" },
  { italian: "domani", japanese: "明日", part: "副詞", topic: "時間" },
  { italian: "il pane", japanese: "パン", part: "名詞", topic: "食べもの" },
  { italian: "l'acqua", japanese: "水", part: "名詞", topic: "食べもの" },
  { italian: "il caffè", japanese: "コーヒー", part: "名詞", topic: "食べもの" },
  { italian: "la pasta", japanese: "パスタ", part: "名詞", topic: "食べもの" },
  { italian: "mangiare", japanese: "食べる", part: "動詞", topic: "食べもの" },
  { italian: "bere", japanese: "飲む", part: "動詞", topic: "食べもの" },
  { italian: "ciao", japanese: "やあ・こんにちは", part: "間投詞", topic: "あいさつ" },
  { italian: "buongiorno", japanese: "おはようございます・こんにちは", part: "間投詞", topic: "あいさつ" },
  { italian: "buonasera", japanese: "こんばんは", part: "間投詞", topic: "あいさつ" },
  { italian: "grazie", japanese: "ありがとう", part: "間投詞", topic: "あいさつ" },
  { italian: "prego", japanese: "どういたしまして・どうぞ", part: "間投詞", topic: "あいさつ" },
  { italian: "arrivederci", japanese: "さようなら・ではまた", part: "間投詞", topic: "あいさつ" },
  { italian: "salve", japanese: "こんにちは", part: "間投詞", topic: "あいさつ" },
  { italian: "buonanotte", japanese: "おやすみなさい", part: "間投詞", topic: "あいさつ" },
  { italian: "arrivederla", japanese: "さようなら（敬称）", part: "間投詞", topic: "あいさつ" },
  { italian: "buona giornata", japanese: "よい一日を", part: "表現", topic: "あいさつ" },
  { italian: "buona serata", japanese: "よい夕べを", part: "表現", topic: "あいさつ" },
  { italian: "bello", japanese: "美しい・すてきな", part: "形容詞", topic: "基本" },
  { italian: "buono", japanese: "おいしい・よい", part: "形容詞", topic: "基本" },
  { italian: "piccolo", japanese: "小さい", part: "形容詞", topic: "基本" },
  { italian: "grande", japanese: "大きい", part: "形容詞", topic: "基本" },
  { italian: "il colore", japanese: "色", part: "名詞", topic: "色" },
  { italian: "rosso", japanese: "赤い（男性形）", part: "形容詞", topic: "色" },
  { italian: "rossa", japanese: "赤い（女性形）", part: "形容詞", topic: "色" },
  { italian: "giallo", japanese: "黄色い（男性形）", part: "形容詞", topic: "色" },
  { italian: "gialla", japanese: "黄色い（女性形）", part: "形容詞", topic: "色" },
  { italian: "verde", japanese: "緑色の", part: "形容詞", topic: "色" },
  { italian: "blu", japanese: "青い", part: "形容詞", topic: "色" },
  { italian: "azzurro", japanese: "水色の（男性形）", part: "形容詞", topic: "色" },
  { italian: "azzurra", japanese: "水色の（女性形）", part: "形容詞", topic: "色" },
  { italian: "nero", japanese: "黒い（男性形）", part: "形容詞", topic: "色" },
  { italian: "nera", japanese: "黒い（女性形）", part: "形容詞", topic: "色" },
  { italian: "bianco", japanese: "白い（男性形）", part: "形容詞", topic: "色" },
  { italian: "bianca", japanese: "白い（女性形）", part: "形容詞", topic: "色" },
  { italian: "grigio", japanese: "灰色の（男性形）", part: "形容詞", topic: "色" },
  { italian: "grigia", japanese: "灰色の（女性形）", part: "形容詞", topic: "色" },
  { italian: "arancione", japanese: "オレンジ色の", part: "形容詞", topic: "色" },
  { italian: "rosa", japanese: "ピンク色の", part: "形容詞", topic: "色" },
  { italian: "viola", japanese: "紫色の", part: "形容詞", topic: "色" },
  { italian: "la stazione", japanese: "駅", part: "名詞", topic: "旅行" },
  { italian: "il biglietto", japanese: "切符", part: "名詞", topic: "旅行" },
  { italian: "dov'è?", japanese: "どこですか？", part: "表現", topic: "旅行" },
  { italian: "partire", japanese: "出発する", part: "動詞", topic: "旅行" },
  { italian: "andare", japanese: "行く", part: "動詞", topic: "移動" },
  { italian: "lunedì", japanese: "月曜日", part: "名詞", topic: "曜日" },
  { italian: "martedì", japanese: "火曜日", part: "名詞", topic: "曜日" },
  { italian: "mercoledì", japanese: "水曜日", part: "名詞", topic: "曜日" },
  { italian: "giovedì", japanese: "木曜日", part: "名詞", topic: "曜日" },
  { italian: "venerdì", japanese: "金曜日", part: "名詞", topic: "曜日" },
  { italian: "sabato", japanese: "土曜日", part: "名詞", topic: "曜日" },
  { italian: "domenica", japanese: "日曜日", part: "名詞", topic: "曜日" },
  { italian: "gennaio", japanese: "1月", part: "名詞", topic: "月" },
  { italian: "febbraio", japanese: "2月", part: "名詞", topic: "月" },
  { italian: "marzo", japanese: "3月", part: "名詞", topic: "月" },
  { italian: "aprile", japanese: "4月", part: "名詞", topic: "月" },
  { italian: "maggio", japanese: "5月", part: "名詞", topic: "月" },
  { italian: "giugno", japanese: "6月", part: "名詞", topic: "月" },
  { italian: "luglio", japanese: "7月", part: "名詞", topic: "月" },
  { italian: "agosto", japanese: "8月", part: "名詞", topic: "月" },
  { italian: "settembre", japanese: "9月", part: "名詞", topic: "月" },
  { italian: "ottobre", japanese: "10月", part: "名詞", topic: "月" },
  { italian: "novembre", japanese: "11月", part: "名詞", topic: "月" },
  { italian: "dicembre", japanese: "12月", part: "名詞", topic: "月" },
  { italian: "il giorno", japanese: "日・日中", part: "名詞", topic: "時間" },
  { italian: "la settimana", japanese: "週・1週間", part: "名詞", topic: "時間" },
  { italian: "l'anno", japanese: "年・歳", part: "名詞", topic: "時間" },
  { italian: "l'ora", japanese: "時・時刻", part: "名詞", topic: "時間" },
  { italian: "il minuto", japanese: "分", part: "名詞", topic: "時間" },
  { italian: "il tempo", japanese: "時間・天気", part: "名詞", topic: "時間" },
  { italian: "la casa", japanese: "家", part: "名詞", topic: "家" },
  { italian: "la famiglia", japanese: "家族", part: "名詞", topic: "家族" },
  { italian: "il padre", japanese: "父", part: "名詞", topic: "家族" },
  { italian: "la madre", japanese: "母", part: "名詞", topic: "家族" },
  { italian: "i genitori", japanese: "両親", part: "名詞", topic: "家族" },
  { italian: "il figlio", japanese: "息子", part: "名詞", topic: "家族" },
  { italian: "la figlia", japanese: "娘", part: "名詞", topic: "家族" },
  { italian: "il fratello", japanese: "兄・弟", part: "名詞", topic: "家族" },
  { italian: "la sorella", japanese: "姉・妹", part: "名詞", topic: "家族" },
  { italian: "il nonno", japanese: "祖父", part: "名詞", topic: "家族" },
  { italian: "la nonna", japanese: "祖母", part: "名詞", topic: "家族" },
  { italian: "lo zio", japanese: "おじ", part: "名詞", topic: "家族" },
  { italian: "la zia", japanese: "おば", part: "名詞", topic: "家族" },
  { italian: "il nipote", japanese: "おい・孫（男性）", part: "名詞", topic: "家族" },
  { italian: "la nipote", japanese: "めい・孫（女性）", part: "名詞", topic: "家族" },
  { italian: "il marito", japanese: "夫", part: "名詞", topic: "家族" },
  { italian: "la moglie", japanese: "妻", part: "名詞", topic: "家族" },
  { italian: "l'amico", japanese: "男友だち", part: "名詞", topic: "人" },
  { italian: "l'amica", japanese: "女友だち", part: "名詞", topic: "人" },
  { italian: "la persona", japanese: "人", part: "名詞", topic: "人" },
  { italian: "la città", japanese: "街・都市", part: "名詞", topic: "旅行" },
  { italian: "il lavoro", japanese: "仕事", part: "名詞", topic: "日常" },
  { italian: "il libro", japanese: "本", part: "名詞", topic: "日常" },
  { italian: "il telefono", japanese: "電話・スマートフォン", part: "名詞", topic: "日常" },
  { italian: "il bagno", japanese: "トイレ・浴室", part: "名詞", topic: "旅行" },
  { italian: "il ristorante", japanese: "レストラン", part: "名詞", topic: "食べもの" },
  { italian: "l'albergo", japanese: "ホテル", part: "名詞", topic: "旅行" },
  { italian: "l'aeroporto", japanese: "空港", part: "名詞", topic: "旅行" },
  { italian: "l'aereo", japanese: "飛行機", part: "名詞", topic: "旅行" },
  { italian: "il passaporto", japanese: "パスポート", part: "名詞", topic: "旅行" },
  { italian: "la valigia", japanese: "スーツケース", part: "名詞", topic: "旅行" },
  { italian: "la camera", japanese: "部屋", part: "名詞", topic: "旅行" },
  { italian: "il museo", japanese: "博物館・美術館", part: "名詞", topic: "旅行" },
  { italian: "la mappa", japanese: "地図", part: "名詞", topic: "旅行" },
  { italian: "la chiave", japanese: "鍵", part: "名詞", topic: "日常" },
  { italian: "il treno", japanese: "電車", part: "名詞", topic: "旅行" },
  { italian: "l'autobus", japanese: "バス", part: "名詞", topic: "旅行" },
  { italian: "la fermata", japanese: "停留所", part: "名詞", topic: "旅行" },
  { italian: "il prezzo", japanese: "値段", part: "名詞", topic: "買いもの" },
  { italian: "il mercato", japanese: "市場", part: "名詞", topic: "買いもの" },
  { italian: "il negozio", japanese: "店", part: "名詞", topic: "買いもの" },
  { italian: "la colazione", japanese: "朝食", part: "名詞", topic: "食べもの" },
  { italian: "il pranzo", japanese: "昼食", part: "名詞", topic: "食べもの" },
  { italian: "la cena", japanese: "夕食", part: "名詞", topic: "食べもの" },
  { italian: "il formaggio", japanese: "チーズ", part: "名詞", topic: "食べもの" },
  { italian: "il latte", japanese: "牛乳", part: "名詞", topic: "食べもの" },
  { italian: "la frutta", japanese: "果物", part: "名詞", topic: "食べもの" },
  { italian: "la verdura", japanese: "野菜", part: "名詞", topic: "食べもの" },
  { italian: "la mela", japanese: "りんご", part: "名詞", topic: "食べもの" },
  { italian: "il tavolo", japanese: "テーブル", part: "名詞", topic: "家" },
  { italian: "la porta", japanese: "ドア", part: "名詞", topic: "家" },
  { italian: "la finestra", japanese: "窓", part: "名詞", topic: "家" },
  { italian: "il divano", japanese: "ソファ", part: "名詞", topic: "家" },
  { italian: "il frigorifero", japanese: "冷蔵庫", part: "名詞", topic: "家" },
  { italian: "la lavatrice", japanese: "洗濯機", part: "名詞", topic: "家" },
  { italian: "il denaro", japanese: "お金", part: "名詞", topic: "買いもの" },
  { italian: "la lingua", japanese: "言語・舌", part: "名詞", topic: "会話" },
  { italian: "uno", japanese: "1", part: "数詞", topic: "数字" },
  { italian: "due", japanese: "2", part: "数詞", topic: "数字" },
  { italian: "tre", japanese: "3", part: "数詞", topic: "数字" },
  { italian: "quattro", japanese: "4", part: "数詞", topic: "数字" },
  { italian: "cinque", japanese: "5", part: "数詞", topic: "数字" },
  { italian: "sei", japanese: "6", part: "数詞", topic: "数字" },
  { italian: "sette", japanese: "7", part: "数詞", topic: "数字" },
  { italian: "otto", japanese: "8", part: "数詞", topic: "数字" },
  { italian: "nove", japanese: "9", part: "数詞", topic: "数字" },
  { italian: "dieci", japanese: "10", part: "数詞", topic: "数字" },
  { italian: "essere", japanese: "〜である・いる", part: "動詞", topic: "基本" },
  { italian: "avere", japanese: "持っている・ある", part: "動詞", topic: "基本" },
  { italian: "fare", japanese: "する・作る", part: "動詞", topic: "基本" },
  { italian: "dire", japanese: "言う", part: "動詞", topic: "会話" },
  { italian: "potere", japanese: "〜できる", part: "動詞", topic: "会話" },
  { italian: "volere", japanese: "〜したい・欲しい", part: "動詞", topic: "会話" },
  { italian: "dovere", japanese: "〜しなければならない", part: "動詞", topic: "会話" },
  { italian: "stare", japanese: "いる・過ごす", part: "動詞", topic: "基本" },
  { italian: "parlare", japanese: "話す", part: "動詞", topic: "会話" },
  { italian: "capire", japanese: "理解する", part: "動詞", topic: "会話" },
  { italian: "sapere", japanese: "知っている", part: "動詞", topic: "会話" },
  { italian: "vedere", japanese: "見る・会う", part: "動詞", topic: "基本" },
  { italian: "venire", japanese: "来る", part: "動詞", topic: "移動" },
  { italian: "prendere", japanese: "取る・乗る・注文する", part: "動詞", topic: "基本" },
  { italian: "uscire", japanese: "出かける", part: "動詞", topic: "移動" },
  { italian: "dare", japanese: "与える", part: "動詞", topic: "基本" },
  { italian: "trovare", japanese: "見つける", part: "動詞", topic: "基本" },
  { italian: "comprare", japanese: "買う", part: "動詞", topic: "買いもの" },
  { italian: "pagare", japanese: "支払う", part: "動詞", topic: "買いもの" },
  { italian: "cercare", japanese: "探す", part: "動詞", topic: "日常" },
  { italian: "arrivare", japanese: "到着する", part: "動詞", topic: "移動" },
  { italian: "rimanere", japanese: "残る・とどまる", part: "動詞", topic: "日常" },
  { italian: "tenere", japanese: "持つ・保つ", part: "動詞", topic: "日常" },
  { italian: "prenotare", japanese: "予約する", part: "動詞", topic: "旅行" },
  { italian: "aspettare", japanese: "待つ", part: "動詞", topic: "日常" },
  { italian: "chiamarsi", japanese: "〜という名前である", part: "動詞", topic: "会話" },
  { italian: "piacere", japanese: "気に入られる・好まれる／喜び・楽しみ", part: "動詞・名詞", topic: "会話" },
  { italian: "lavorare", japanese: "働く", part: "動詞", topic: "日常" },
  { italian: "vivere", japanese: "暮らす・生きる", part: "動詞", topic: "日常" },
  { italian: "dormire", japanese: "眠る", part: "動詞", topic: "日常" },
  { italian: "leggere", japanese: "読む", part: "動詞", topic: "日常" },
  { italian: "scrivere", japanese: "書く", part: "動詞", topic: "日常" },
  { italian: "aperto", japanese: "開いている", part: "形容詞", topic: "日常" },
  { italian: "chiuso", japanese: "閉まっている", part: "形容詞", topic: "日常" },
  { italian: "nuovo", japanese: "新しい", part: "形容詞", topic: "基本" },
  { italian: "vecchio", japanese: "古い・年を取った", part: "形容詞", topic: "基本" },
  { italian: "caldo", japanese: "暑い・温かい", part: "形容詞", topic: "天気" },
  { italian: "freddo", japanese: "寒い・冷たい", part: "形容詞", topic: "天気" },
  { italian: "felice", japanese: "うれしい・幸せな", part: "形容詞", topic: "気持ち" },
  { italian: "stanco", japanese: "疲れた（男性形）", part: "形容詞", topic: "気持ち" },
  { italian: "stanca", japanese: "疲れた（女性形）", part: "形容詞", topic: "気持ち" },
  { italian: "facile", japanese: "簡単な", part: "形容詞", topic: "基本" },
  { italian: "difficile", japanese: "難しい", part: "形容詞", topic: "基本" },
  { italian: "bene", japanese: "よく・元気に", part: "副詞", topic: "基本" },
  { italian: "male", japanese: "悪く", part: "副詞", topic: "基本" },
  { italian: "sempre", japanese: "いつも", part: "副詞", topic: "時間" },
  { italian: "spesso", japanese: "よく・しばしば", part: "副詞", topic: "時間" },
  { italian: "mai", japanese: "決して〜ない・一度も", part: "副詞", topic: "時間" },
  { italian: "presto", japanese: "早く", part: "副詞", topic: "時間" },
  { italian: "tardi", japanese: "遅く", part: "副詞", topic: "時間" },
  { italian: "qui", japanese: "ここ", part: "副詞", topic: "場所" },
  { italian: "lì", japanese: "そこ・あそこ", part: "副詞", topic: "場所" },
  { italian: "quando", japanese: "いつ", part: "副詞", topic: "質問" },
  { italian: "dove", japanese: "どこ", part: "副詞", topic: "質問" },
  { italian: "come", japanese: "どのように", part: "副詞", topic: "質問" },
  { italian: "perché", japanese: "なぜ・なぜなら", part: "副詞", topic: "質問" },
  { italian: "quanto", japanese: "どれくらい・いくら", part: "副詞", topic: "質問" },
  { italian: "io", japanese: "私は・が", part: "代名詞", topic: "人" },
  { italian: "tu", japanese: "君は・が", part: "代名詞", topic: "人" },
  { italian: "Lei", japanese: "あなたは・が（敬称）", part: "代名詞", topic: "人" },
  { italian: "lui", japanese: "彼は・が", part: "代名詞", topic: "人" },
  { italian: "lei", japanese: "彼女は・が", part: "代名詞", topic: "人" },
  { italian: "noi", japanese: "私たちは・が", part: "代名詞", topic: "人" },
  { italian: "voi", japanese: "あなたたちは・が", part: "代名詞", topic: "人" },
  { italian: "loro", japanese: "彼ら・彼女らは／彼ら・彼女らの", part: "代名詞・形容詞", topic: "人" },
  { italian: "mio", japanese: "私の・私のもの", part: "形容詞・代名詞", topic: "人" },
  { italian: "tuo", japanese: "君の・君のもの", part: "形容詞・代名詞", topic: "人" },
  { italian: "suo", japanese: "彼・彼女・あなたの／その人のもの", part: "形容詞・代名詞", topic: "人" },
  { italian: "nostro", japanese: "私たちの・私たちのもの", part: "形容詞・代名詞", topic: "人" },
  { italian: "vostro", japanese: "あなたたちの・あなたたちのもの", part: "形容詞・代名詞", topic: "人" },
  { italian: "il bambino", japanese: "子ども・赤ん坊", part: "名詞", topic: "家族" },
  { italian: "l'uomo", japanese: "男性・人間", part: "名詞", topic: "人" },
  { italian: "la donna", japanese: "女性", part: "名詞", topic: "人" },
  { italian: "il ragazzo", japanese: "少年・彼氏", part: "名詞", topic: "人" },
  { italian: "la ragazza", japanese: "少女・彼女", part: "名詞", topic: "人" },
  { italian: "il cugino", japanese: "いとこ（男性）", part: "名詞", topic: "家族" },
  { italian: "il nome", japanese: "名前", part: "名詞", topic: "人" },
  { italian: "il signore", japanese: "〜さん・〜氏（男性）", part: "名詞", topic: "人" },
  { italian: "la signora", japanese: "〜さん・奥さん（女性）", part: "名詞", topic: "人" },
  { italian: "la signorina", japanese: "〜さん・お嬢さん", part: "名詞", topic: "人" },
  { italian: "scusare", japanese: "許す・すみません", part: "動詞", topic: "あいさつ" },
  { italian: "la gente", japanese: "人々", part: "名詞", topic: "人" },
  { italian: "gentile", japanese: "親切な", part: "形容詞", topic: "人" },
  { italian: "simpatico", japanese: "感じのよい・愛想のよい", part: "形容詞", topic: "人" },
  { italian: "la vita", japanese: "生活・命・人生", part: "名詞", topic: "日常" },
  { italian: "l'appartamento", japanese: "マンション・集合住宅の一室", part: "名詞", topic: "家" },
  { italian: "il piano", japanese: "階", part: "名詞", topic: "家" },
  { italian: "il giardino", japanese: "庭", part: "名詞", topic: "家" },
  { italian: "il letto", japanese: "ベッド", part: "名詞", topic: "家" },
  { italian: "la tavola", japanese: "テーブル・食卓", part: "名詞", topic: "家" },
  { italian: "la sedia", japanese: "椅子", part: "名詞", topic: "家" },
  { italian: "la parete", japanese: "壁・内壁", part: "名詞", topic: "家" },
  { italian: "la scala", japanese: "階段", part: "名詞", topic: "家" },
  { italian: "il mondo", japanese: "世界", part: "名詞", topic: "場所" },
  { italian: "la capitale", japanese: "首都", part: "名詞", topic: "旅行" },
  { italian: "la regione", japanese: "州・地方", part: "名詞", topic: "旅行" },
  { italian: "il centro", japanese: "中心・中心地", part: "名詞", topic: "場所" },
  { italian: "il paese", japanese: "町・村・田舎・国", part: "名詞", topic: "場所" },
  { italian: "la vacanza", japanese: "休み・バカンス", part: "名詞", topic: "旅行" },
  { italian: "il mese", japanese: "月", part: "名詞", topic: "時間" },
  { italian: "la giornata", japanese: "日中・一日", part: "名詞", topic: "時間" },
  { italian: "adesso", japanese: "今", part: "副詞", topic: "時間" },
  { italian: "ieri", japanese: "昨日", part: "副詞", topic: "時間" },
  { italian: "il fine settimana", japanese: "週末", part: "名詞句", topic: "時間" },
  { italian: "la mattina", japanese: "朝・午前", part: "名詞", topic: "時間" },
  { italian: "il mezzogiorno", japanese: "正午", part: "名詞", topic: "時間" },
  { italian: "la stagione", japanese: "季節", part: "名詞", topic: "季節・天気" },
  { italian: "la primavera", japanese: "春", part: "名詞", topic: "季節・天気" },
  { italian: "l'estate", japanese: "夏", part: "名詞", topic: "季節・天気" },
  { italian: "l'autunno", japanese: "秋", part: "名詞", topic: "季節・天気" },
  { italian: "l'inverno", japanese: "冬", part: "名詞", topic: "季節・天気" },
  { italian: "est", japanese: "東", part: "名詞", topic: "場所" },
  { italian: "ovest", japanese: "西", part: "名詞", topic: "場所" },
  { italian: "sud", japanese: "南", part: "名詞", topic: "場所" },
  { italian: "nord", japanese: "北", part: "名詞", topic: "場所" },
  { italian: "la terra", japanese: "大地・土地・地球", part: "名詞", topic: "自然" },
  { italian: "l'aria", japanese: "空気・大気", part: "名詞", topic: "自然" },
  { italian: "il sole", japanese: "太陽・日差し", part: "名詞", topic: "季節・天気" },
  { italian: "piovere", japanese: "雨が降る", part: "動詞", topic: "季節・天気" },
  { italian: "nevicare", japanese: "雪が降る", part: "動詞", topic: "季節・天気" },
  { italian: "fresco", japanese: "涼しい", part: "形容詞", topic: "季節・天気" },
  { italian: "il fuoco", japanese: "火・火事", part: "名詞", topic: "日常" },
  { italian: "l'Italia", japanese: "イタリア", part: "名詞", topic: "国" },
  { italian: "il Giappone", japanese: "日本", part: "名詞", topic: "国" },
  { italian: "la Svizzera", japanese: "スイス", part: "名詞", topic: "国" },
  { italian: "la Francia", japanese: "フランス", part: "名詞", topic: "国" },
  { italian: "la Germania", japanese: "ドイツ", part: "名詞", topic: "国" },
  { italian: "l'Inghilterra", japanese: "イギリス", part: "名詞", topic: "国" },
  { italian: "la Spagna", japanese: "スペイン", part: "名詞", topic: "国" },
  { italian: "gli Stati Uniti d'America", japanese: "アメリカ合衆国", part: "名詞", topic: "国" },
  { italian: "la Cina", japanese: "中国", part: "名詞", topic: "国" },
  { italian: "la nazionalità", japanese: "国籍", part: "名詞", topic: "国" },
  { italian: "incontrare", japanese: "出会う", part: "動詞", topic: "会話" },
  { italian: "viaggiare", japanese: "旅行する", part: "動詞", topic: "旅行" },
  { italian: "visitare", japanese: "訪問する・見学する", part: "動詞", topic: "旅行" }
];

const conjugationTenses = [
  { key: "present", name: "現在形", note: "今の行動や習慣を表します。" },
  { key: "passatoProssimo", name: "近過去", note: "過去に完了した行動を表します。" },
  { key: "imperfect", name: "半過去", note: "過去の習慣や、そのとき続いていた行動を表します。" },
  { key: "future", name: "単純未来", note: "これから起こることや予定を表します。" }
];

const pronouns = ["io（私）", "tu（君）", "lui / lei（彼／彼女）", "noi（私たち）", "voi（あなたたち）", "loro（彼ら／彼女ら）"];
const esserePresent = ["sono", "sei", "è", "siamo", "siete", "sono"];
const averePresent = ["ho", "hai", "ha", "abbiamo", "avete", "hanno"];

const irregularVerbs = [
  {
    italian: "andare", japanese: "行く", auxiliary: "essere", pastParticiple: "andato",
    present: ["vado", "vai", "va", "andiamo", "andate", "vanno"],
    imperfect: ["andavo", "andavi", "andava", "andavamo", "andavate", "andavano"],
    future: ["andrò", "andrai", "andrà", "andremo", "andrete", "andranno"]
  },
  {
    italian: "essere", japanese: "〜である・いる", auxiliary: "essere", pastParticiple: "stato",
    present: ["sono", "sei", "è", "siamo", "siete", "sono"],
    imperfect: ["ero", "eri", "era", "eravamo", "eravate", "erano"],
    future: ["sarò", "sarai", "sarà", "saremo", "sarete", "saranno"]
  },
  {
    italian: "avere", japanese: "持っている・ある", auxiliary: "avere", pastParticiple: "avuto",
    present: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
    imperfect: ["avevo", "avevi", "aveva", "avevamo", "avevate", "avevano"],
    future: ["avrò", "avrai", "avrà", "avremo", "avrete", "avranno"]
  },
  {
    italian: "fare", japanese: "する・作る", auxiliary: "avere", pastParticiple: "fatto",
    present: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"],
    imperfect: ["facevo", "facevi", "faceva", "facevamo", "facevate", "facevano"],
    future: ["farò", "farai", "farà", "faremo", "farete", "faranno"]
  },
  {
    italian: "dire", japanese: "言う", auxiliary: "avere", pastParticiple: "detto",
    present: ["dico", "dici", "dice", "diciamo", "dite", "dicono"],
    imperfect: ["dicevo", "dicevi", "diceva", "dicevamo", "dicevate", "dicevano"],
    future: ["dirò", "dirai", "dirà", "diremo", "direte", "diranno"]
  },
  {
    italian: "potere", japanese: "〜できる", auxiliary: "avere", pastParticiple: "potuto",
    present: ["posso", "puoi", "può", "possiamo", "potete", "possono"],
    imperfect: ["potevo", "potevi", "poteva", "potevamo", "potevate", "potevano"],
    future: ["potrò", "potrai", "potrà", "potremo", "potrete", "potranno"]
  },
  {
    italian: "volere", japanese: "〜したい・欲しい", auxiliary: "avere", pastParticiple: "voluto",
    present: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"],
    imperfect: ["volevo", "volevi", "voleva", "volevamo", "volevate", "volevano"],
    future: ["vorrò", "vorrai", "vorrà", "vorremo", "vorrete", "vorranno"]
  },
  {
    italian: "dovere", japanese: "〜しなければならない", auxiliary: "avere", pastParticiple: "dovuto",
    present: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"],
    imperfect: ["dovevo", "dovevi", "doveva", "dovevamo", "dovevate", "dovevano"],
    future: ["dovrò", "dovrai", "dovrà", "dovremo", "dovrete", "dovranno"]
  },
  {
    italian: "stare", japanese: "いる・過ごす", auxiliary: "essere", pastParticiple: "stato",
    present: ["sto", "stai", "sta", "stiamo", "state", "stanno"],
    imperfect: ["stavo", "stavi", "stava", "stavamo", "stavate", "stavano"],
    future: ["starò", "starai", "starà", "staremo", "starete", "staranno"]
  },
  {
    italian: "sapere", japanese: "知っている", auxiliary: "avere", pastParticiple: "saputo",
    present: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"],
    imperfect: ["sapevo", "sapevi", "sapeva", "sapevamo", "sapevate", "sapevano"],
    future: ["saprò", "saprai", "saprà", "sapremo", "saprete", "sapranno"]
  },
  {
    italian: "venire", japanese: "来る", auxiliary: "essere", pastParticiple: "venuto",
    present: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"],
    imperfect: ["venivo", "venivi", "veniva", "venivamo", "venivate", "venivano"],
    future: ["verrò", "verrai", "verrà", "verremo", "verrete", "verranno"]
  },
  {
    italian: "uscire", japanese: "出かける", auxiliary: "essere", pastParticiple: "uscito",
    present: ["esco", "esci", "esce", "usciamo", "uscite", "escono"],
    imperfect: ["uscivo", "uscivi", "usciva", "uscivamo", "uscivate", "uscivano"],
    future: ["uscirò", "uscirai", "uscirà", "usciremo", "uscirete", "usciranno"]
  },
  {
    italian: "dare", japanese: "与える", auxiliary: "avere", pastParticiple: "dato",
    present: ["do", "dai", "dà", "diamo", "date", "danno"],
    imperfect: ["davo", "davi", "dava", "davamo", "davate", "davano"],
    future: ["darò", "darai", "darà", "daremo", "darete", "daranno"]
  },
  {
    italian: "bere", japanese: "飲む", auxiliary: "avere", pastParticiple: "bevuto",
    present: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"],
    imperfect: ["bevevo", "bevevi", "beveva", "bevevamo", "bevevate", "bevevano"],
    future: ["berrò", "berrai", "berrà", "berremo", "berrete", "berranno"]
  },
  {
    italian: "vedere", japanese: "見る・会う", auxiliary: "avere", pastParticiple: "visto",
    present: ["vedo", "vedi", "vede", "vediamo", "vedete", "vedono"],
    imperfect: ["vedevo", "vedevi", "vedeva", "vedevamo", "vedevate", "vedevano"],
    future: ["vedrò", "vedrai", "vedrà", "vedremo", "vedrete", "vedranno"]
  },
  {
    italian: "prendere", japanese: "取る・乗る・注文する", auxiliary: "avere", pastParticiple: "preso",
    present: ["prendo", "prendi", "prende", "prendiamo", "prendete", "prendono"],
    imperfect: ["prendevo", "prendevi", "prendeva", "prendevamo", "prendevate", "prendevano"],
    future: ["prenderò", "prenderai", "prenderà", "prenderemo", "prenderete", "prenderanno"]
  },
  {
    italian: "leggere", japanese: "読む", auxiliary: "avere", pastParticiple: "letto",
    present: ["leggo", "leggi", "legge", "leggiamo", "leggete", "leggono"],
    imperfect: ["leggevo", "leggevi", "leggeva", "leggevamo", "leggevate", "leggevano"],
    future: ["leggerò", "leggerai", "leggerà", "leggeremo", "leggerete", "leggeranno"]
  },
  {
    italian: "scrivere", japanese: "書く", auxiliary: "avere", pastParticiple: "scritto",
    present: ["scrivo", "scrivi", "scrive", "scriviamo", "scrivete", "scrivono"],
    imperfect: ["scrivevo", "scrivevi", "scriveva", "scrivevamo", "scrivevate", "scrivevano"],
    future: ["scriverò", "scriverai", "scriverà", "scriveremo", "scriverete", "scriveranno"]
  },
  {
    italian: "aprire", japanese: "開ける", auxiliary: "avere", pastParticiple: "aperto",
    present: ["apro", "apri", "apre", "apriamo", "aprite", "aprono"],
    imperfect: ["aprivo", "aprivi", "apriva", "aprivamo", "aprivate", "aprivano"],
    future: ["aprirò", "aprirai", "aprirà", "apriremo", "aprirete", "apriranno"]
  },
  {
    italian: "vivere", japanese: "暮らす・生きる", auxiliary: "avere", pastParticiple: "vissuto",
    present: ["vivo", "vivi", "vive", "viviamo", "vivete", "vivono"],
    imperfect: ["vivevo", "vivevi", "viveva", "vivevamo", "vivevate", "vivevano"],
    future: ["vivrò", "vivrai", "vivrà", "vivremo", "vivrete", "vivranno"]
  },
  {
    italian: "piacere", japanese: "気に入られる・好まれる", auxiliary: "essere", pastParticiple: "piaciuto",
    present: ["piaccio", "piaci", "piace", "piacciamo", "piacete", "piacciono"],
    imperfect: ["piacevo", "piacevi", "piaceva", "piacevamo", "piacevate", "piacevano"],
    future: ["piacerò", "piacerai", "piacerà", "piaceremo", "piacerete", "piaceranno"]
  },
  {
    italian: "rimanere", japanese: "残る・とどまる", auxiliary: "essere", pastParticiple: "rimasto",
    present: ["rimango", "rimani", "rimane", "rimaniamo", "rimanete", "rimangono"],
    imperfect: ["rimanevo", "rimanevi", "rimaneva", "rimanevamo", "rimanevate", "rimanevano"],
    future: ["rimarrò", "rimarrai", "rimarrà", "rimarremo", "rimarrete", "rimarranno"]
  },
  {
    italian: "tenere", japanese: "持つ・保つ", auxiliary: "avere", pastParticiple: "tenuto",
    present: ["tengo", "tieni", "tiene", "teniamo", "tenete", "tengono"],
    imperfect: ["tenevo", "tenevi", "teneva", "tenevamo", "tenevate", "tenevano"],
    future: ["terrò", "terrai", "terrà", "terremo", "terrete", "terranno"]
  }
];

const sentences = [
  { italian: "Buongiorno, come sta?", japanese: "おはようございます、お元気ですか？", category: "あいさつ" },
  { italian: "Mi chiamo Yuki.", japanese: "私の名前はユキです。", category: "あいさつ" },
  { italian: "Piacere di conoscerti.", japanese: "はじめまして。", category: "あいさつ" },
  { italian: "Grazie mille!", japanese: "本当にありがとう！", category: "あいさつ" },
  { italian: "Un caffè, per favore.", japanese: "コーヒーをひとつお願いします。", category: "食事" },
  { italian: "Il conto, per favore.", japanese: "お会計をお願いします。", category: "食事" },
  { italian: "È molto buono!", japanese: "とてもおいしいです！", category: "食事" },
  { italian: "Dov'è la stazione?", japanese: "駅はどこですか？", category: "旅行" },
  { italian: "Un biglietto per Roma, per favore.", japanese: "ローマまでの切符を1枚お願いします。", category: "旅行" },
  { italian: "Quanto costa?", japanese: "いくらですか？", category: "旅行" },
  { italian: "Non capisco.", japanese: "わかりません。", category: "基本" },
  { italian: "Può ripetere, per favore?", japanese: "もう一度言っていただけますか？", category: "基本" },
  { italian: "Come ti chiami?", japanese: "名前は何ですか？", category: "あいさつ" },
  { italian: "Di dove sei?", japanese: "どこの出身ですか？", category: "あいさつ" },
  { italian: "Vengo dal Giappone.", japanese: "日本から来ました。", category: "あいさつ" },
  { italian: "Parlo un po' d'italiano.", japanese: "イタリア語を少し話します。", category: "基本" },
  { italian: "Puoi parlare più lentamente, per favore?", japanese: "もう少しゆっくり話してくれますか？", category: "基本" },
  { italian: "Non lo so.", japanese: "知りません。", category: "基本" },
  { italian: "Tutto bene, grazie.", japanese: "すべて順調です、ありがとう。", category: "あいさつ" },
  { italian: "Mi può aiutare?", japanese: "手伝っていただけますか？", category: "旅行" },
  { italian: "Ho fame.", japanese: "お腹がすいています。", category: "食事" },
  { italian: "Ho sete.", japanese: "喉が渇いています。", category: "食事" },
  { italian: "Vorrei un tavolo per due, per favore.", japanese: "2人用のテーブルをお願いします。", category: "食事" },
  { italian: "Posso vedere il menù?", japanese: "メニューを見てもいいですか？", category: "食事" },
  { italian: "Un bicchiere d'acqua, per favore.", japanese: "水を1杯お願いします。", category: "食事" },
  { italian: "Prendo un caffè e un cornetto.", japanese: "コーヒーとクロワッサンをいただきます。", category: "食事" },
  { italian: "Senza formaggio, per favore.", japanese: "チーズ抜きでお願いします。", category: "食事" },
  { italian: "Dov'è la fermata dell'autobus?", japanese: "バス停はどこですか？", category: "旅行" },
  { italian: "Un biglietto per Firenze, per favore.", japanese: "フィレンツェまでの切符を1枚お願いします。", category: "旅行" },
  { italian: "A che ora parte il treno per Roma?", japanese: "ローマ行きの電車は何時に出ますか？", category: "旅行" },
  { italian: "Quanto tempo ci vuole per arrivare al centro?", japanese: "中心部までどのくらいかかりますか？", category: "旅行" },
  { italian: "Posso pagare con la carta?", japanese: "カードで支払えますか？", category: "買いもの" },
  { italian: "C'è un supermercato qui vicino?", japanese: "この近くにスーパーはありますか？", category: "買いもの" },
  { italian: "Vorrei prenotare una camera per due notti.", japanese: "2泊の部屋を予約したいです。", category: "旅行" },
  { italian: "Avete una camera libera per stasera?", japanese: "今夜空いている部屋はありますか？", category: "旅行" },
  { italian: "Che giorno è oggi?", japanese: "今日は何曜日ですか？", category: "曜日・月" },
  { italian: "Oggi è lunedì.", japanese: "今日は月曜日です。", category: "曜日・月" },
  { italian: "Ci vediamo sabato.", japanese: "土曜日に会いましょう。", category: "曜日・月" },
  { italian: "Il mio compleanno è a maggio.", japanese: "私の誕生日は5月です。", category: "曜日・月" },
  { italian: "Lavoro dal lunedì al venerdì.", japanese: "月曜日から金曜日まで働きます。", category: "日常" },
  { italian: "Vado a casa.", japanese: "家に帰ります。", category: "移動" },
  { italian: "Vado al lavoro ogni giorno.", japanese: "毎日仕事に行きます。", category: "移動" },
  { italian: "Ieri sono andato al mercato.", japanese: "昨日、市場へ行きました。（男性話者）", category: "移動" },
  { italian: "Quando ero piccolo, andavo al mare ogni estate.", japanese: "子どものころ、毎年夏に海へ行っていました。（男性話者）", category: "移動" },
  { italian: "Domani andrò al museo.", japanese: "明日は美術館に行きます。", category: "移動" },
  { italian: "Quest'estate andremo in Italia.", japanese: "この夏、私たちはイタリアへ行きます。", category: "移動" },
  { italian: "Che tempo fa oggi?", japanese: "今日はどんな天気ですか？", category: "天気" },
  { italian: "Oggi fa caldo.", japanese: "今日は暑いです。", category: "天気" },
  { italian: "In inverno fa freddo.", japanese: "冬は寒いです。", category: "天気" },
  { italian: "Mi piace questa città.", japanese: "この街が好きです。", category: "日常" },
  { italian: "Oggi sono molto stanco.", japanese: "今日はとても疲れています。（男性話者）", category: "日常" },
  { italian: "Che ore sono?", japanese: "今何時ですか？", category: "時間" },
  { italian: "È l'una.", japanese: "1時です。", category: "時間" },
  { italian: "Sono le tre e mezza.", japanese: "3時半です。", category: "時間" },
  { italian: "Il negozio apre alle nove.", japanese: "その店は9時に開きます。", category: "時間" },
  { italian: "Salve, signora Rossi!", japanese: "こんにちは、ロッシさん！", category: "あいさつ" },
  { italian: "Buona giornata!", japanese: "よい一日を！", category: "あいさつ" },
  { italian: "Mi scusi, dov'è la stazione?", japanese: "すみません、駅はどこですか？", category: "旅行" },
  { italian: "Lui è mio fratello e lei è mia sorella.", japanese: "彼は私の兄（弟）で、彼女は私の姉（妹）です。", category: "家族" },
  { italian: "I miei genitori vivono in Giappone.", japanese: "私の両親は日本に住んでいます。", category: "家族" },
  { italian: "Mio figlio ha un anno.", japanese: "私の息子は1歳です。", category: "家族" },
  { italian: "Mia nonna vive con mia zia.", japanese: "私の祖母は叔母（伯母）と暮らしています。", category: "家族" },
  { italian: "La mia famiglia è grande.", japanese: "私の家族は大人数です。", category: "家族" },
  { italian: "La ragazza è gentile e simpatica.", japanese: "その少女は親切で感じがよいです。", category: "人" },
  { italian: "Il suo nome è Luca.", japanese: "彼の名前はルカです。", category: "人" },
  { italian: "Il bambino è in giardino.", japanese: "子どもは庭にいます。", category: "家・暮らし" },
  { italian: "La chiave è sul tavolo.", japanese: "鍵はテーブルの上にあります。", category: "家・暮らし" },
  { italian: "Il mio appartamento è al terzo piano.", japanese: "私のマンションは4階にあります。", category: "家・暮らし" },
  { italian: "La camera ha una finestra e una porta.", japanese: "部屋には窓とドアがあります。", category: "家・暮らし" },
  { italian: "La porta è chiusa, ma la finestra è aperta.", japanese: "ドアは閉まっていますが、窓は開いています。", category: "家・暮らし" },
  { italian: "Il mio letto è vicino alla finestra.", japanese: "私のベッドは窓の近くにあります。", category: "家・暮らし" },
  { italian: "Ieri ho incontrato un amico in città.", japanese: "昨日、街で友人に会いました。", category: "日常" },
  { italian: "La domenica visitiamo i nostri nonni.", japanese: "毎週日曜日に祖父母を訪ねます。", category: "曜日・月" },
  { italian: "Ogni mattina bevo un caffè.", japanese: "毎朝コーヒーを飲みます。", category: "時間" },
  { italian: "Partiamo domani mattina.", japanese: "明日の朝、出発します。", category: "時間" },
  { italian: "Ci vediamo questo fine settimana.", japanese: "今週末に会いましょう。", category: "時間" },
  { italian: "Il treno arriva a mezzogiorno.", japanese: "電車は正午に到着します。", category: "時間" },
  { italian: "La prossima settimana andiamo in vacanza.", japanese: "来週、休暇に出かけます。", category: "時間" },
  { italian: "A che ora arriva il treno?", japanese: "電車は何時に到着しますか？", category: "旅行" },
  { italian: "Oggi piove, ma domani c'è il sole.", japanese: "今日は雨ですが、明日は晴れです。", category: "天気" },
  { italian: "In inverno nevica spesso.", japanese: "冬にはよく雪が降ります。", category: "天気" },
  { italian: "In primavera fa fresco.", japanese: "春は涼しいです。", category: "天気" },
  { italian: "La sera l'aria è fresca.", japanese: "夕方は空気が涼しいです。", category: "天気" },
  { italian: "Roma è la capitale d'Italia.", japanese: "ローマはイタリアの首都です。", category: "旅行" },
  { italian: "Il centro della città è vicino alla stazione.", japanese: "街の中心部は駅の近くにあります。", category: "旅行" },
  { italian: "La Svizzera è un paese piccolo.", japanese: "スイスは小さな国です。", category: "旅行" },
  { italian: "La mia città è nel nord dell'Italia.", japanese: "私の街はイタリア北部にあります。", category: "旅行" },
  { italian: "Voglio visitare la Francia e la Germania.", japanese: "フランスとドイツを訪れたいです。", category: "旅行" },
  { italian: "La prossima estate vogliamo visitare la Cina.", japanese: "来年の夏は中国を訪れたいです。", category: "曜日・月" },
  { italian: "I nostri amici vivono in Spagna.", japanese: "私たちの友人はスペインに住んでいます。", category: "旅行" },
  { italian: "Il mio passaporto è nella valigia.", japanese: "私のパスポートはスーツケースの中にあります。", category: "旅行" },
  { italian: "Di che nazionalità sei?", japanese: "あなたの国籍は何ですか？", category: "基本" },
  { italian: "In estate viaggiamo negli Stati Uniti.", japanese: "夏にはアメリカ合衆国を旅行します。", category: "旅行" },
  { italian: "In Inghilterra fa spesso fresco.", japanese: "イギリスでは涼しいことがよくあります。", category: "天気" },
  { italian: "Mio cugino vive in Inghilterra.", japanese: "私のいとこ（男性）はイギリスに住んでいます。", category: "家族" },
  { italian: "C'è molta gente in centro.", japanese: "中心街にはたくさんの人がいます。", category: "日常" },
  { italian: "Viaggiamo per il mondo in estate.", japanese: "夏に世界を旅します。", category: "旅行" },
  { italian: "Il sud d'Italia è caldo in estate.", japanese: "イタリア南部は夏に暑いです。", category: "天気" },
  { italian: "Loro sono in vacanza in Francia.", japanese: "彼らはフランスで休暇中です。", category: "旅行" }
];

const page = document.body.dataset.page;

function setupTranslator() {
  const form = document.querySelector("#translation-form");
  if (!form) return;

  const input = document.querySelector("#translation-input");
  const button = document.querySelector("#translation-submit");
  const status = document.querySelector("#translation-status");
  const output = document.querySelector("#translation-output");
  const result = document.querySelector("#translation-result");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    output.hidden = true;
    result.textContent = "";
    const japanese = input.value.trim();
    if (!japanese) {
      status.textContent = "日本語を入力してください。";
      return;
    }

    if (new TextEncoder().encode(japanese).length > 500) {
      status.textContent = "入力は500バイト以内にしてください。";
      return;
    }

    button.disabled = true;
    status.textContent = "翻訳しています...";

    try {
      const params = new URLSearchParams({ q: japanese, langpair: "ja|it" });
      const response = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`);
      if (!response.ok) {
        throw new Error("翻訳サービスに接続できませんでした。時間をおいて再度お試しください。");
      }

      const data = await response.json();
      if (data.quotaFinished) {
        throw new Error("MyMemoryの本日の利用上限に達しました。");
      }
      if (data.responseStatus !== 200 || !data.responseData ||
          typeof data.responseData.translatedText !== "string" ||
          !data.responseData.translatedText.trim()) {
        const details = typeof data.responseDetails === "string" ? data.responseDetails.trim() : "";
        throw new Error(details || "翻訳結果を取得できませんでした。");
      }

      result.textContent = data.responseData.translatedText;
      output.hidden = false;
      status.textContent = "翻訳しました。";
    } catch (error) {
      status.textContent = error instanceof Error
        ? `翻訳に失敗しました。${error.message}`
        : "翻訳に失敗しました。ネットワーク接続を確認してください。";
    } finally {
      button.disabled = false;
    }
  });
}

function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("nav-open", !expanded);
  });
}

function setupSpeech() {
  const status = document.querySelector("#speech-status");
  if (!status) return;

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-speak]");
    if (!button) return;

    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      status.textContent = "このブラウザは音声読み上げに対応していません。";
      return;
    }

    const utterance = new SpeechSynthesisUtterance(button.dataset.speak);
    utterance.lang = "it-IT";
    utterance.rate = 0.85;
    const italianVoice = speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("it"));
    if (!italianVoice) {
      status.textContent = "イタリア語の音声が見つかりません。OSまたはブラウザにイタリア語の音声を追加してください。";
      return;
    }
    utterance.voice = italianVoice;
    utterance.onerror = () => {
      status.textContent = "音声を再生できませんでした。ブラウザの音声設定を確認してください。";
    };

    status.textContent = "";
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  });
}

function setupVocab() {
  const list = document.querySelector("#word-list");
  if (!list) return;

  const partFilter = document.querySelector("#part-filter");
  const topicFilter = document.querySelector("#topic-filter");
  const search = document.querySelector("#vocab-search");
  const count = document.querySelector("#vocab-count");
  const empty = document.querySelector("#vocab-empty");
  const learnedStatus = document.querySelector("#learned-status");
  const quizCard = document.querySelector("#quiz-card");
  const quizHint = document.querySelector("#quiz-hint");
  const quizJapanese = document.querySelector("#quiz-japanese");
  const quizItalian = document.querySelector("#quiz-italian");
  const quizStatus = document.querySelector("#quiz-status");
  const learnedStorageKey = "ciao-learned-words-v1";
  const knownWords = new Set(words.map((word) => word.italian));
  let learnedWords = new Set();
  let display = "italian";
  let quizWord = null;

  try {
    const savedWords = localStorage.getItem(learnedStorageKey);
    if (savedWords) {
      const parsedWords = JSON.parse(savedWords);
      if (!Array.isArray(parsedWords) || parsedWords.some((word) => typeof word !== "string")) {
        throw new Error("保存データの形式が正しくありません。");
      }
      learnedWords = new Set(parsedWords.filter((word) => knownWords.has(word)));
    }
  } catch {
    learnedStatus.textContent = "覚えた単語を読み込めませんでした。このブラウザの保存設定をご確認ください。";
  }

  [...new Set(words.map((word) => word.part))].forEach((part) => {
    partFilter.add(new Option(part, part));
  });
  [...new Set(words.map((word) => word.topic))].forEach((topic) => {
    topicFilter.add(new Option(topic, topic));
  });

  function getFilteredWords() {
    const query = search.value.trim().toLocaleLowerCase();
    return words.filter((word) => {
      const matchesQuery = `${word.italian} ${word.japanese}`.toLocaleLowerCase().includes(query);
      return matchesQuery &&
        (partFilter.value === "all" || word.part === partFilter.value) &&
        (topicFilter.value === "all" || word.topic === topicFilter.value);
    });
  }

  function render() {
    const filtered = getFilteredWords();
    const grouped = new Map();
    filtered.forEach((word) => {
      if (!grouped.has(word.topic)) grouped.set(word.topic, []);
      grouped.get(word.topic).push(word);
    });

    list.innerHTML = [...grouped.entries()].map(([topic, topicWords], sectionIndex) => `
      <section class="word-topic-section" aria-labelledby="word-topic-${sectionIndex}">
        <h2 class="word-topic-heading" id="word-topic-${sectionIndex}">${topic}</h2>
        <div class="word-topic-grid">
          ${topicWords.map((word) => {
            const isLearned = learnedWords.has(word.italian);
            return `
              <article class="word-card display-${display}${isLearned ? " is-learned" : ""}">
                <div class="word-card-top">
                  <span class="word-part">${word.part}</span>
                  <button class="speech-button" type="button" data-speak="${word.italian}" aria-label="「${word.italian}」を再生" title="イタリア語を再生"><span aria-hidden="true">▶</span></button>
                </div>
                <p class="word-italian">${word.italian}</p>
                <p class="word-japanese">${word.japanese}</p>
                <button class="learned-button" type="button" data-learn="${word.italian}" aria-pressed="${isLearned}">${isLearned ? "覚えた！" : "覚えたよ"}</button>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `).join("");
    count.textContent = `${filtered.length}語`;
    empty.hidden = filtered.length !== 0;
  }

  function drawRandomWord() {
    let candidates = getFilteredWords().filter((word) => !learnedWords.has(word.italian));
    if (quizWord && candidates.length > 1) {
      candidates = candidates.filter((word) => word.italian !== quizWord.italian);
    }

    if (candidates.length === 0) {
      quizWord = null;
      quizCard.hidden = true;
      quizStatus.textContent = "条件に合う未習得の単語がありません。検索語やテーマを変えてください。";
      return;
    }

    quizWord = candidates[Math.floor(Math.random() * candidates.length)];
    quizHint.textContent = `${quizWord.part}・${quizWord.topic}`;
    quizJapanese.textContent = quizWord.japanese;
    quizItalian.textContent = quizWord.italian;
    quizItalian.hidden = true;
    quizCard.hidden = false;
    quizStatus.textContent = "";
    document.querySelector("#quiz-reveal").hidden = false;
    document.querySelector("#quiz-learned").hidden = true;
    document.querySelector("#quiz-next").hidden = true;
  }

  document.querySelector("#quiz-random").addEventListener("click", drawRandomWord);
  document.querySelector("#quiz-reveal").addEventListener("click", () => {
    if (!quizWord) return;
    quizItalian.hidden = false;
    document.querySelector("#quiz-reveal").hidden = true;
    document.querySelector("#quiz-learned").hidden = false;
    document.querySelector("#quiz-next").hidden = false;
  });
  document.querySelector("#quiz-next").addEventListener("click", drawRandomWord);
  document.querySelector("#quiz-learned").addEventListener("click", () => {
    if (!quizWord) return;
    learnedWords.add(quizWord.italian);
    try {
      localStorage.setItem(learnedStorageKey, JSON.stringify([...learnedWords]));
      learnedStatus.textContent = `「${quizWord.italian}」を覚えた単語にしました。`;
    } catch {
      learnedStatus.textContent = "状態を変更しましたが、このブラウザには保存できませんでした。";
    }
    render();
    drawRandomWord();
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-learn]");
    if (!button) return;

    const italian = button.dataset.learn;
    if (learnedWords.has(italian)) {
      learnedWords.delete(italian);
    } else {
      learnedWords.add(italian);
    }

    try {
      localStorage.setItem(learnedStorageKey, JSON.stringify([...learnedWords]));
      learnedStatus.textContent = learnedWords.has(italian)
        ? `「${italian}」を覚えた単語にしました。`
        : `「${italian}」を未習得に戻しました。`;
    } catch {
      learnedStatus.textContent = "状態を変更しましたが、このブラウザには保存できませんでした。";
    }
    render();
    if (quizWord && learnedWords.has(quizWord.italian)) drawRandomWord();
  });

  document.querySelectorAll(".display-button").forEach((button) => {
    button.addEventListener("click", () => {
      display = button.dataset.display;
      document.querySelectorAll(".display-button").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      render();
    });
  });
  [partFilter, topicFilter].forEach((filter) => filter.addEventListener("change", render));
  search.addEventListener("input", render);
  render();
}

function setupConjugations() {
  const verbSelect = document.querySelector("#verb-select");
  const verbTitle = document.querySelector("#conjugation-verb-title");
  const verbMeaning = document.querySelector("#conjugation-verb-meaning");
  const tabs = document.querySelector("#conjugation-tense-tabs");
  const note = document.querySelector("#conjugation-note");
  const content = document.querySelector("#conjugation-table");
  if (!verbSelect || !verbTitle || !verbMeaning || !tabs || !note || !content) return;

  let activeVerb = irregularVerbs[0];
  let activeTense = conjugationTenses[0];

  irregularVerbs.forEach((verb) => {
    verbSelect.add(new Option(`${verb.italian} — ${verb.japanese}`, verb.italian));
  });

  conjugationTenses.forEach((tense) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-pill";
    button.textContent = tense.name;
    button.setAttribute("aria-pressed", String(tense.key === activeTense.key));
    button.addEventListener("click", () => {
      activeTense = tense;
      render();
    });
    tabs.append(button);
  });

  function getForms(verb, tense) {
    if (tense.key !== "passatoProssimo") return verb[tense.key];

    const auxiliaries = verb.auxiliary === "essere" ? esserePresent : averePresent;
    const participleStem = verb.pastParticiple.slice(0, -1);
    return auxiliaries.map((auxiliary, index) => {
      let participle = verb.pastParticiple;
      if (verb.auxiliary === "essere") {
        if (index < 2) participle += "/a";
        else if (index === 2) participle += ` / ${participleStem}a`;
        else participle = `${participleStem}i/e`;
      }
      return `${auxiliary} ${participle}`;
    });
  }

  function render() {
    verbTitle.textContent = activeVerb.italian;
    verbMeaning.textContent = `— ${activeVerb.japanese}`;
    note.textContent = activeTense.key === "passatoProssimo"
      ? `${activeTense.note} essereを使う動詞は、過去分詞が主語の性・数に合わせて変化します。`
      : activeTense.note;
    tabs.querySelectorAll("button").forEach((button, index) => {
      button.setAttribute("aria-pressed", String(conjugationTenses[index].key === activeTense.key));
    });
    content.innerHTML = `
      <div class="conjugation-grid">
        ${getForms(activeVerb, activeTense).map((form, index) => `
          <article class="conjugation-item">
            <span class="conjugation-person">${pronouns[index]}</span>
            <strong class="conjugation-form">${form}</strong>
          </article>
        `).join("")}
      </div>
    `;
  }

  verbSelect.addEventListener("change", () => {
    activeVerb = irregularVerbs.find((verb) => verb.italian === verbSelect.value);
    render();
  });
  render();
}

function setupSentences() {
  const list = document.querySelector("#sentence-list");
  if (!list) return;

  const search = document.querySelector("#sentence-search");
  const categories = document.querySelector("#sentence-categories");
  const empty = document.querySelector("#sentence-empty");
  const categoryNames = ["すべて", ...new Set(sentences.map((sentence) => sentence.category))];
  let activeCategory = "すべて";

  categoryNames.forEach((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-pill";
    button.textContent = name;
    button.setAttribute("aria-pressed", String(name === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = name;
      categories.querySelectorAll("button").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      render();
    });
    categories.append(button);
  });

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const filtered = sentences.filter((sentence) => {
      const matchesQuery = `${sentence.italian} ${sentence.japanese}`.toLocaleLowerCase().includes(query);
      return matchesQuery && (activeCategory === "すべて" || sentence.category === activeCategory);
    });

    const grouped = new Map();
    filtered.forEach((sentence) => {
      if (!grouped.has(sentence.category)) grouped.set(sentence.category, []);
      grouped.get(sentence.category).push(sentence);
    });

    let sentenceNumber = 0;
    list.innerHTML = [...grouped.entries()].map(([category, categorySentences], sectionIndex) => `
      <section class="sentence-topic-section" aria-labelledby="sentence-topic-${sectionIndex}">
        <h2 class="sentence-topic-heading" id="sentence-topic-${sectionIndex}">${category}</h2>
        <div class="sentence-topic-grid">
          ${categorySentences.map((sentence) => `
            <article class="sentence-card">
              <span class="sentence-number">${String(++sentenceNumber).padStart(2, "0")}</span>
              <div class="sentence-copy">
                <p class="sentence-italian">${sentence.italian}</p>
                <p class="sentence-japanese">${sentence.japanese}</p>
              </div>
              <span class="sentence-category">${sentence.category}</span>
              <button class="speech-button" type="button" data-speak="${sentence.italian}" aria-label="「${sentence.italian}」を再生" title="イタリア語を再生"><span aria-hidden="true">▶</span></button>
            </article>
          `).join("")}
        </div>
      </section>
    `).join("");
    empty.hidden = filtered.length !== 0;
  }

  search.addEventListener("input", render);
  render();
}

setupMenu();
setupSpeech();
if (page === "home") setupTranslator();
if (page === "vocab") {
  setupVocab();
}
if (page === "sentences") setupSentences();
if (page === "conjugations") setupConjugations();
=======
const words = [
  { italian: "il mattino", japanese: "朝", part: "名詞", topic: "時間" },
  { italian: "il pomeriggio", japanese: "午後", part: "名詞", topic: "時間" },
  { italian: "la sera", japanese: "夕方・夜", part: "名詞", topic: "時間" },
  { italian: "la notte", japanese: "夜", part: "名詞", topic: "時間" },
  { italian: "oggi", japanese: "今日", part: "副詞", topic: "時間" },
  { italian: "domani", japanese: "明日", part: "副詞", topic: "時間" },
  { italian: "il pane", japanese: "パン", part: "名詞", topic: "食べもの" },
  { italian: "l'acqua", japanese: "水", part: "名詞", topic: "食べもの" },
  { italian: "il caffè", japanese: "コーヒー", part: "名詞", topic: "食べもの" },
  { italian: "la pasta", japanese: "パスタ", part: "名詞", topic: "食べもの" },
  { italian: "mangiare", japanese: "食べる", part: "動詞", topic: "食べもの" },
  { italian: "bere", japanese: "飲む", part: "動詞", topic: "食べもの" },
  { italian: "ciao", japanese: "やあ・こんにちは", part: "間投詞", topic: "あいさつ" },
  { italian: "buongiorno", japanese: "おはようございます・こんにちは", part: "間投詞", topic: "あいさつ" },
  { italian: "buonasera", japanese: "こんばんは", part: "間投詞", topic: "あいさつ" },
  { italian: "grazie", japanese: "ありがとう", part: "間投詞", topic: "あいさつ" },
  { italian: "prego", japanese: "どういたしまして・どうぞ", part: "間投詞", topic: "あいさつ" },
  { italian: "arrivederci", japanese: "さようなら", part: "間投詞", topic: "あいさつ" },
  { italian: "bello", japanese: "美しい・すてきな", part: "形容詞", topic: "基本" },
  { italian: "buono", japanese: "おいしい・よい", part: "形容詞", topic: "基本" },
  { italian: "piccolo", japanese: "小さい", part: "形容詞", topic: "基本" },
  { italian: "grande", japanese: "大きい", part: "形容詞", topic: "基本" },
  { italian: "il colore", japanese: "色", part: "名詞", topic: "色" },
  { italian: "rosso", japanese: "赤い（男性形）", part: "形容詞", topic: "色" },
  { italian: "rossa", japanese: "赤い（女性形）", part: "形容詞", topic: "色" },
  { italian: "giallo", japanese: "黄色い（男性形）", part: "形容詞", topic: "色" },
  { italian: "gialla", japanese: "黄色い（女性形）", part: "形容詞", topic: "色" },
  { italian: "verde", japanese: "緑色の", part: "形容詞", topic: "色" },
  { italian: "blu", japanese: "青い", part: "形容詞", topic: "色" },
  { italian: "azzurro", japanese: "水色の（男性形）", part: "形容詞", topic: "色" },
  { italian: "azzurra", japanese: "水色の（女性形）", part: "形容詞", topic: "色" },
  { italian: "nero", japanese: "黒い（男性形）", part: "形容詞", topic: "色" },
  { italian: "nera", japanese: "黒い（女性形）", part: "形容詞", topic: "色" },
  { italian: "bianco", japanese: "白い（男性形）", part: "形容詞", topic: "色" },
  { italian: "bianca", japanese: "白い（女性形）", part: "形容詞", topic: "色" },
  { italian: "grigio", japanese: "灰色の（男性形）", part: "形容詞", topic: "色" },
  { italian: "grigia", japanese: "灰色の（女性形）", part: "形容詞", topic: "色" },
  { italian: "arancione", japanese: "オレンジ色の", part: "形容詞", topic: "色" },
  { italian: "rosa", japanese: "ピンク色の", part: "形容詞", topic: "色" },
  { italian: "viola", japanese: "紫色の", part: "形容詞", topic: "色" },
  { italian: "la stazione", japanese: "駅", part: "名詞", topic: "旅行" },
  { italian: "il biglietto", japanese: "切符", part: "名詞", topic: "旅行" },
  { italian: "dov'è?", japanese: "どこですか？", part: "表現", topic: "旅行" },
  { italian: "partire", japanese: "出発する", part: "動詞", topic: "旅行" },
  { italian: "andare", japanese: "行く", part: "動詞", topic: "移動" },
  { italian: "lunedì", japanese: "月曜日", part: "名詞", topic: "曜日" },
  { italian: "martedì", japanese: "火曜日", part: "名詞", topic: "曜日" },
  { italian: "mercoledì", japanese: "水曜日", part: "名詞", topic: "曜日" },
  { italian: "giovedì", japanese: "木曜日", part: "名詞", topic: "曜日" },
  { italian: "venerdì", japanese: "金曜日", part: "名詞", topic: "曜日" },
  { italian: "sabato", japanese: "土曜日", part: "名詞", topic: "曜日" },
  { italian: "domenica", japanese: "日曜日", part: "名詞", topic: "曜日" },
  { italian: "gennaio", japanese: "1月", part: "名詞", topic: "月" },
  { italian: "febbraio", japanese: "2月", part: "名詞", topic: "月" },
  { italian: "marzo", japanese: "3月", part: "名詞", topic: "月" },
  { italian: "aprile", japanese: "4月", part: "名詞", topic: "月" },
  { italian: "maggio", japanese: "5月", part: "名詞", topic: "月" },
  { italian: "giugno", japanese: "6月", part: "名詞", topic: "月" },
  { italian: "luglio", japanese: "7月", part: "名詞", topic: "月" },
  { italian: "agosto", japanese: "8月", part: "名詞", topic: "月" },
  { italian: "settembre", japanese: "9月", part: "名詞", topic: "月" },
  { italian: "ottobre", japanese: "10月", part: "名詞", topic: "月" },
  { italian: "novembre", japanese: "11月", part: "名詞", topic: "月" },
  { italian: "dicembre", japanese: "12月", part: "名詞", topic: "月" },
  { italian: "il giorno", japanese: "日・1日", part: "名詞", topic: "時間" },
  { italian: "la settimana", japanese: "週", part: "名詞", topic: "時間" },
  { italian: "l'anno", japanese: "年", part: "名詞", topic: "時間" },
  { italian: "l'ora", japanese: "時間・時刻", part: "名詞", topic: "時間" },
  { italian: "il minuto", japanese: "分", part: "名詞", topic: "時間" },
  { italian: "il tempo", japanese: "時間・天気", part: "名詞", topic: "時間" },
  { italian: "la casa", japanese: "家", part: "名詞", topic: "家" },
  { italian: "la famiglia", japanese: "家族", part: "名詞", topic: "家族" },
  { italian: "il padre", japanese: "父", part: "名詞", topic: "家族" },
  { italian: "la madre", japanese: "母", part: "名詞", topic: "家族" },
  { italian: "i genitori", japanese: "両親", part: "名詞", topic: "家族" },
  { italian: "il figlio", japanese: "息子", part: "名詞", topic: "家族" },
  { italian: "la figlia", japanese: "娘", part: "名詞", topic: "家族" },
  { italian: "il fratello", japanese: "兄・弟", part: "名詞", topic: "家族" },
  { italian: "la sorella", japanese: "姉・妹", part: "名詞", topic: "家族" },
  { italian: "il nonno", japanese: "祖父", part: "名詞", topic: "家族" },
  { italian: "la nonna", japanese: "祖母", part: "名詞", topic: "家族" },
  { italian: "lo zio", japanese: "おじ", part: "名詞", topic: "家族" },
  { italian: "la zia", japanese: "おば", part: "名詞", topic: "家族" },
  { italian: "il nipote", japanese: "おい・孫（男性）", part: "名詞", topic: "家族" },
  { italian: "la nipote", japanese: "めい・孫（女性）", part: "名詞", topic: "家族" },
  { italian: "il marito", japanese: "夫", part: "名詞", topic: "家族" },
  { italian: "la moglie", japanese: "妻", part: "名詞", topic: "家族" },
  { italian: "l'amico", japanese: "男友だち", part: "名詞", topic: "人" },
  { italian: "l'amica", japanese: "女友だち", part: "名詞", topic: "人" },
  { italian: "la persona", japanese: "人", part: "名詞", topic: "人" },
  { italian: "la città", japanese: "街・都市", part: "名詞", topic: "旅行" },
  { italian: "il lavoro", japanese: "仕事", part: "名詞", topic: "日常" },
  { italian: "il libro", japanese: "本", part: "名詞", topic: "日常" },
  { italian: "il telefono", japanese: "電話・スマートフォン", part: "名詞", topic: "日常" },
  { italian: "il bagno", japanese: "トイレ・浴室", part: "名詞", topic: "旅行" },
  { italian: "il ristorante", japanese: "レストラン", part: "名詞", topic: "食べもの" },
  { italian: "l'albergo", japanese: "ホテル", part: "名詞", topic: "旅行" },
  { italian: "l'aeroporto", japanese: "空港", part: "名詞", topic: "旅行" },
  { italian: "l'aereo", japanese: "飛行機", part: "名詞", topic: "旅行" },
  { italian: "il passaporto", japanese: "パスポート", part: "名詞", topic: "旅行" },
  { italian: "la valigia", japanese: "スーツケース", part: "名詞", topic: "旅行" },
  { italian: "la camera", japanese: "部屋", part: "名詞", topic: "旅行" },
  { italian: "il museo", japanese: "博物館・美術館", part: "名詞", topic: "旅行" },
  { italian: "la mappa", japanese: "地図", part: "名詞", topic: "旅行" },
  { italian: "la chiave", japanese: "鍵", part: "名詞", topic: "日常" },
  { italian: "il treno", japanese: "電車", part: "名詞", topic: "旅行" },
  { italian: "l'autobus", japanese: "バス", part: "名詞", topic: "旅行" },
  { italian: "la fermata", japanese: "停留所", part: "名詞", topic: "旅行" },
  { italian: "il prezzo", japanese: "値段", part: "名詞", topic: "買いもの" },
  { italian: "il mercato", japanese: "市場", part: "名詞", topic: "買いもの" },
  { italian: "il negozio", japanese: "店", part: "名詞", topic: "買いもの" },
  { italian: "la colazione", japanese: "朝食", part: "名詞", topic: "食べもの" },
  { italian: "il pranzo", japanese: "昼食", part: "名詞", topic: "食べもの" },
  { italian: "la cena", japanese: "夕食", part: "名詞", topic: "食べもの" },
  { italian: "il formaggio", japanese: "チーズ", part: "名詞", topic: "食べもの" },
  { italian: "il latte", japanese: "牛乳", part: "名詞", topic: "食べもの" },
  { italian: "la frutta", japanese: "果物", part: "名詞", topic: "食べもの" },
  { italian: "la verdura", japanese: "野菜", part: "名詞", topic: "食べもの" },
  { italian: "la mela", japanese: "りんご", part: "名詞", topic: "食べもの" },
  { italian: "il tavolo", japanese: "テーブル", part: "名詞", topic: "家" },
  { italian: "la sedia", japanese: "椅子", part: "名詞", topic: "家" },
  { italian: "la porta", japanese: "ドア", part: "名詞", topic: "家" },
  { italian: "la finestra", japanese: "窓", part: "名詞", topic: "家" },
  { italian: "il divano", japanese: "ソファ", part: "名詞", topic: "家" },
  { italian: "il frigorifero", japanese: "冷蔵庫", part: "名詞", topic: "家" },
  { italian: "la lavatrice", japanese: "洗濯機", part: "名詞", topic: "家" },
  { italian: "il denaro", japanese: "お金", part: "名詞", topic: "買いもの" },
  { italian: "la lingua", japanese: "言語・舌", part: "名詞", topic: "会話" },
  { italian: "uno", japanese: "1", part: "数詞", topic: "数字" },
  { italian: "due", japanese: "2", part: "数詞", topic: "数字" },
  { italian: "tre", japanese: "3", part: "数詞", topic: "数字" },
  { italian: "quattro", japanese: "4", part: "数詞", topic: "数字" },
  { italian: "cinque", japanese: "5", part: "数詞", topic: "数字" },
  { italian: "sei", japanese: "6", part: "数詞", topic: "数字" },
  { italian: "sette", japanese: "7", part: "数詞", topic: "数字" },
  { italian: "otto", japanese: "8", part: "数詞", topic: "数字" },
  { italian: "nove", japanese: "9", part: "数詞", topic: "数字" },
  { italian: "dieci", japanese: "10", part: "数詞", topic: "数字" },
  { italian: "essere", japanese: "〜である・いる", part: "動詞", topic: "基本" },
  { italian: "avere", japanese: "持っている・ある", part: "動詞", topic: "基本" },
  { italian: "fare", japanese: "する・作る", part: "動詞", topic: "基本" },
  { italian: "dire", japanese: "言う", part: "動詞", topic: "会話" },
  { italian: "potere", japanese: "〜できる", part: "動詞", topic: "会話" },
  { italian: "volere", japanese: "〜したい・欲しい", part: "動詞", topic: "会話" },
  { italian: "dovere", japanese: "〜しなければならない", part: "動詞", topic: "会話" },
  { italian: "stare", japanese: "いる・過ごす", part: "動詞", topic: "基本" },
  { italian: "parlare", japanese: "話す", part: "動詞", topic: "会話" },
  { italian: "capire", japanese: "理解する", part: "動詞", topic: "会話" },
  { italian: "sapere", japanese: "知っている", part: "動詞", topic: "会話" },
  { italian: "vedere", japanese: "見る・会う", part: "動詞", topic: "基本" },
  { italian: "venire", japanese: "来る", part: "動詞", topic: "移動" },
  { italian: "prendere", japanese: "取る・乗る・注文する", part: "動詞", topic: "基本" },
  { italian: "uscire", japanese: "出かける", part: "動詞", topic: "移動" },
  { italian: "dare", japanese: "与える", part: "動詞", topic: "基本" },
  { italian: "trovare", japanese: "見つける", part: "動詞", topic: "基本" },
  { italian: "comprare", japanese: "買う", part: "動詞", topic: "買いもの" },
  { italian: "pagare", japanese: "支払う", part: "動詞", topic: "買いもの" },
  { italian: "cercare", japanese: "探す", part: "動詞", topic: "日常" },
  { italian: "arrivare", japanese: "到着する", part: "動詞", topic: "移動" },
  { italian: "rimanere", japanese: "残る・とどまる", part: "動詞", topic: "日常" },
  { italian: "tenere", japanese: "持つ・保つ", part: "動詞", topic: "日常" },
  { italian: "prenotare", japanese: "予約する", part: "動詞", topic: "旅行" },
  { italian: "aspettare", japanese: "待つ", part: "動詞", topic: "日常" },
  { italian: "chiamarsi", japanese: "〜という名前である", part: "動詞", topic: "会話" },
  { italian: "piacere", japanese: "気に入られる・好まれる", part: "動詞", topic: "会話" },
  { italian: "lavorare", japanese: "働く", part: "動詞", topic: "日常" },
  { italian: "vivere", japanese: "暮らす・生きる", part: "動詞", topic: "日常" },
  { italian: "dormire", japanese: "眠る", part: "動詞", topic: "日常" },
  { italian: "leggere", japanese: "読む", part: "動詞", topic: "日常" },
  { italian: "scrivere", japanese: "書く", part: "動詞", topic: "日常" },
  { italian: "aperto", japanese: "開いている", part: "形容詞", topic: "日常" },
  { italian: "chiuso", japanese: "閉まっている", part: "形容詞", topic: "日常" },
  { italian: "nuovo", japanese: "新しい", part: "形容詞", topic: "基本" },
  { italian: "vecchio", japanese: "古い・年を取った", part: "形容詞", topic: "基本" },
  { italian: "caldo", japanese: "暑い・温かい", part: "形容詞", topic: "天気" },
  { italian: "freddo", japanese: "寒い・冷たい", part: "形容詞", topic: "天気" },
  { italian: "felice", japanese: "うれしい・幸せな", part: "形容詞", topic: "気持ち" },
  { italian: "stanco", japanese: "疲れた（男性形）", part: "形容詞", topic: "気持ち" },
  { italian: "stanca", japanese: "疲れた（女性形）", part: "形容詞", topic: "気持ち" },
  { italian: "facile", japanese: "簡単な", part: "形容詞", topic: "基本" },
  { italian: "difficile", japanese: "難しい", part: "形容詞", topic: "基本" },
  { italian: "bene", japanese: "よく・元気に", part: "副詞", topic: "基本" },
  { italian: "male", japanese: "悪く", part: "副詞", topic: "基本" },
  { italian: "sempre", japanese: "いつも", part: "副詞", topic: "時間" },
  { italian: "spesso", japanese: "よく・しばしば", part: "副詞", topic: "時間" },
  { italian: "mai", japanese: "決して〜ない・一度も", part: "副詞", topic: "時間" },
  { italian: "presto", japanese: "早く", part: "副詞", topic: "時間" },
  { italian: "tardi", japanese: "遅く", part: "副詞", topic: "時間" },
  { italian: "qui", japanese: "ここ", part: "副詞", topic: "場所" },
  { italian: "lì", japanese: "そこ・あそこ", part: "副詞", topic: "場所" },
  { italian: "quando", japanese: "いつ", part: "副詞", topic: "質問" },
  { italian: "dove", japanese: "どこ", part: "副詞", topic: "質問" },
  { italian: "come", japanese: "どのように", part: "副詞", topic: "質問" },
  { italian: "perché", japanese: "なぜ・なぜなら", part: "副詞", topic: "質問" },
  { italian: "quanto", japanese: "どれくらい・いくら", part: "副詞", topic: "質問" }
];

const conjugationTenses = [
  { key: "present", name: "現在形", note: "今の行動や習慣を表します。" },
  { key: "passatoProssimo", name: "近過去", note: "過去に完了した行動を表します。" },
  { key: "imperfect", name: "半過去", note: "過去の習慣や、そのとき続いていた行動を表します。" },
  { key: "future", name: "単純未来", note: "これから起こることや予定を表します。" }
];

const pronouns = ["io（私）", "tu（君）", "lui / lei（彼／彼女）", "noi（私たち）", "voi（あなたたち）", "loro（彼ら／彼女ら）"];
const esserePresent = ["sono", "sei", "è", "siamo", "siete", "sono"];
const averePresent = ["ho", "hai", "ha", "abbiamo", "avete", "hanno"];

const irregularVerbs = [
  {
    italian: "andare", japanese: "行く", auxiliary: "essere", pastParticiple: "andato",
    present: ["vado", "vai", "va", "andiamo", "andate", "vanno"],
    imperfect: ["andavo", "andavi", "andava", "andavamo", "andavate", "andavano"],
    future: ["andrò", "andrai", "andrà", "andremo", "andrete", "andranno"]
  },
  {
    italian: "essere", japanese: "〜である・いる", auxiliary: "essere", pastParticiple: "stato",
    present: ["sono", "sei", "è", "siamo", "siete", "sono"],
    imperfect: ["ero", "eri", "era", "eravamo", "eravate", "erano"],
    future: ["sarò", "sarai", "sarà", "saremo", "sarete", "saranno"]
  },
  {
    italian: "avere", japanese: "持っている・ある", auxiliary: "avere", pastParticiple: "avuto",
    present: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
    imperfect: ["avevo", "avevi", "aveva", "avevamo", "avevate", "avevano"],
    future: ["avrò", "avrai", "avrà", "avremo", "avrete", "avranno"]
  },
  {
    italian: "fare", japanese: "する・作る", auxiliary: "avere", pastParticiple: "fatto",
    present: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"],
    imperfect: ["facevo", "facevi", "faceva", "facevamo", "facevate", "facevano"],
    future: ["farò", "farai", "farà", "faremo", "farete", "faranno"]
  },
  {
    italian: "dire", japanese: "言う", auxiliary: "avere", pastParticiple: "detto",
    present: ["dico", "dici", "dice", "diciamo", "dite", "dicono"],
    imperfect: ["dicevo", "dicevi", "diceva", "dicevamo", "dicevate", "dicevano"],
    future: ["dirò", "dirai", "dirà", "diremo", "direte", "diranno"]
  },
  {
    italian: "potere", japanese: "〜できる", auxiliary: "avere", pastParticiple: "potuto",
    present: ["posso", "puoi", "può", "possiamo", "potete", "possono"],
    imperfect: ["potevo", "potevi", "poteva", "potevamo", "potevate", "potevano"],
    future: ["potrò", "potrai", "potrà", "potremo", "potrete", "potranno"]
  },
  {
    italian: "volere", japanese: "〜したい・欲しい", auxiliary: "avere", pastParticiple: "voluto",
    present: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"],
    imperfect: ["volevo", "volevi", "voleva", "volevamo", "volevate", "volevano"],
    future: ["vorrò", "vorrai", "vorrà", "vorremo", "vorrete", "vorranno"]
  },
  {
    italian: "dovere", japanese: "〜しなければならない", auxiliary: "avere", pastParticiple: "dovuto",
    present: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"],
    imperfect: ["dovevo", "dovevi", "doveva", "dovevamo", "dovevate", "dovevano"],
    future: ["dovrò", "dovrai", "dovrà", "dovremo", "dovrete", "dovranno"]
  },
  {
    italian: "stare", japanese: "いる・過ごす", auxiliary: "essere", pastParticiple: "stato",
    present: ["sto", "stai", "sta", "stiamo", "state", "stanno"],
    imperfect: ["stavo", "stavi", "stava", "stavamo", "stavate", "stavano"],
    future: ["starò", "starai", "starà", "staremo", "starete", "staranno"]
  },
  {
    italian: "sapere", japanese: "知っている", auxiliary: "avere", pastParticiple: "saputo",
    present: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"],
    imperfect: ["sapevo", "sapevi", "sapeva", "sapevamo", "sapevate", "sapevano"],
    future: ["saprò", "saprai", "saprà", "sapremo", "saprete", "sapranno"]
  },
  {
    italian: "venire", japanese: "来る", auxiliary: "essere", pastParticiple: "venuto",
    present: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"],
    imperfect: ["venivo", "venivi", "veniva", "venivamo", "venivate", "venivano"],
    future: ["verrò", "verrai", "verrà", "verremo", "verrete", "verranno"]
  },
  {
    italian: "uscire", japanese: "出かける", auxiliary: "essere", pastParticiple: "uscito",
    present: ["esco", "esci", "esce", "usciamo", "uscite", "escono"],
    imperfect: ["uscivo", "uscivi", "usciva", "uscivamo", "uscivate", "uscivano"],
    future: ["uscirò", "uscirai", "uscirà", "usciremo", "uscirete", "usciranno"]
  },
  {
    italian: "dare", japanese: "与える", auxiliary: "avere", pastParticiple: "dato",
    present: ["do", "dai", "dà", "diamo", "date", "danno"],
    imperfect: ["davo", "davi", "dava", "davamo", "davate", "davano"],
    future: ["darò", "darai", "darà", "daremo", "darete", "daranno"]
  },
  {
    italian: "bere", japanese: "飲む", auxiliary: "avere", pastParticiple: "bevuto",
    present: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"],
    imperfect: ["bevevo", "bevevi", "beveva", "bevevamo", "bevevate", "bevevano"],
    future: ["berrò", "berrai", "berrà", "berremo", "berrete", "berranno"]
  },
  {
    italian: "vedere", japanese: "見る・会う", auxiliary: "avere", pastParticiple: "visto",
    present: ["vedo", "vedi", "vede", "vediamo", "vedete", "vedono"],
    imperfect: ["vedevo", "vedevi", "vedeva", "vedevamo", "vedevate", "vedevano"],
    future: ["vedrò", "vedrai", "vedrà", "vedremo", "vedrete", "vedranno"]
  },
  {
    italian: "prendere", japanese: "取る・乗る・注文する", auxiliary: "avere", pastParticiple: "preso",
    present: ["prendo", "prendi", "prende", "prendiamo", "prendete", "prendono"],
    imperfect: ["prendevo", "prendevi", "prendeva", "prendevamo", "prendevate", "prendevano"],
    future: ["prenderò", "prenderai", "prenderà", "prenderemo", "prenderete", "prenderanno"]
  },
  {
    italian: "leggere", japanese: "読む", auxiliary: "avere", pastParticiple: "letto",
    present: ["leggo", "leggi", "legge", "leggiamo", "leggete", "leggono"],
    imperfect: ["leggevo", "leggevi", "leggeva", "leggevamo", "leggevate", "leggevano"],
    future: ["leggerò", "leggerai", "leggerà", "leggeremo", "leggerete", "leggeranno"]
  },
  {
    italian: "scrivere", japanese: "書く", auxiliary: "avere", pastParticiple: "scritto",
    present: ["scrivo", "scrivi", "scrive", "scriviamo", "scrivete", "scrivono"],
    imperfect: ["scrivevo", "scrivevi", "scriveva", "scrivevamo", "scrivevate", "scrivevano"],
    future: ["scriverò", "scriverai", "scriverà", "scriveremo", "scriverete", "scriveranno"]
  },
  {
    italian: "aprire", japanese: "開ける", auxiliary: "avere", pastParticiple: "aperto",
    present: ["apro", "apri", "apre", "apriamo", "aprite", "aprono"],
    imperfect: ["aprivo", "aprivi", "apriva", "aprivamo", "aprivate", "aprivano"],
    future: ["aprirò", "aprirai", "aprirà", "apriremo", "aprirete", "apriranno"]
  },
  {
    italian: "vivere", japanese: "暮らす・生きる", auxiliary: "avere", pastParticiple: "vissuto",
    present: ["vivo", "vivi", "vive", "viviamo", "vivete", "vivono"],
    imperfect: ["vivevo", "vivevi", "viveva", "vivevamo", "vivevate", "vivevano"],
    future: ["vivrò", "vivrai", "vivrà", "vivremo", "vivrete", "vivranno"]
  },
  {
    italian: "piacere", japanese: "気に入られる・好まれる", auxiliary: "essere", pastParticiple: "piaciuto",
    present: ["piaccio", "piaci", "piace", "piacciamo", "piacete", "piacciono"],
    imperfect: ["piacevo", "piacevi", "piaceva", "piacevamo", "piacevate", "piacevano"],
    future: ["piacerò", "piacerai", "piacerà", "piaceremo", "piacerete", "piaceranno"]
  },
  {
    italian: "rimanere", japanese: "残る・とどまる", auxiliary: "essere", pastParticiple: "rimasto",
    present: ["rimango", "rimani", "rimane", "rimaniamo", "rimanete", "rimangono"],
    imperfect: ["rimanevo", "rimanevi", "rimaneva", "rimanevamo", "rimanevate", "rimanevano"],
    future: ["rimarrò", "rimarrai", "rimarrà", "rimarremo", "rimarrete", "rimarranno"]
  },
  {
    italian: "tenere", japanese: "持つ・保つ", auxiliary: "avere", pastParticiple: "tenuto",
    present: ["tengo", "tieni", "tiene", "teniamo", "tenete", "tengono"],
    imperfect: ["tenevo", "tenevi", "teneva", "tenevamo", "tenevate", "tenevano"],
    future: ["terrò", "terrai", "terrà", "terremo", "terrete", "terranno"]
  }
];

const sentences = [
  { italian: "Buongiorno, come sta?", japanese: "おはようございます、お元気ですか？", category: "あいさつ" },
  { italian: "Mi chiamo Yuki.", japanese: "私の名前はユキです。", category: "あいさつ" },
  { italian: "Piacere di conoscerti.", japanese: "はじめまして。", category: "あいさつ" },
  { italian: "Grazie mille!", japanese: "本当にありがとう！", category: "あいさつ" },
  { italian: "Un caffè, per favore.", japanese: "コーヒーをひとつお願いします。", category: "食事" },
  { italian: "Il conto, per favore.", japanese: "お会計をお願いします。", category: "食事" },
  { italian: "È molto buono!", japanese: "とてもおいしいです！", category: "食事" },
  { italian: "Dov'è la stazione?", japanese: "駅はどこですか？", category: "旅行" },
  { italian: "Un biglietto per Roma, per favore.", japanese: "ローマまでの切符を1枚お願いします。", category: "旅行" },
  { italian: "Quanto costa?", japanese: "いくらですか？", category: "旅行" },
  { italian: "Non capisco.", japanese: "わかりません。", category: "基本" },
  { italian: "Può ripetere, per favore?", japanese: "もう一度言っていただけますか？", category: "基本" },
  { italian: "Come ti chiami?", japanese: "名前は何ですか？", category: "あいさつ" },
  { italian: "Di dove sei?", japanese: "どこの出身ですか？", category: "あいさつ" },
  { italian: "Vengo dal Giappone.", japanese: "日本から来ました。", category: "あいさつ" },
  { italian: "Parlo un po' d'italiano.", japanese: "イタリア語を少し話します。", category: "基本" },
  { italian: "Puoi parlare più lentamente, per favore?", japanese: "もう少しゆっくり話してくれますか？", category: "基本" },
  { italian: "Non lo so.", japanese: "知りません。", category: "基本" },
  { italian: "Tutto bene, grazie.", japanese: "すべて順調です、ありがとう。", category: "あいさつ" },
  { italian: "Mi può aiutare?", japanese: "手伝っていただけますか？", category: "旅行" },
  { italian: "Ho fame.", japanese: "お腹がすいています。", category: "食事" },
  { italian: "Ho sete.", japanese: "喉が渇いています。", category: "食事" },
  { italian: "Vorrei un tavolo per due, per favore.", japanese: "2人用のテーブルをお願いします。", category: "食事" },
  { italian: "Posso vedere il menù?", japanese: "メニューを見てもいいですか？", category: "食事" },
  { italian: "Un bicchiere d'acqua, per favore.", japanese: "水を1杯お願いします。", category: "食事" },
  { italian: "Prendo un caffè e un cornetto.", japanese: "コーヒーとクロワッサンをいただきます。", category: "食事" },
  { italian: "Senza formaggio, per favore.", japanese: "チーズ抜きでお願いします。", category: "食事" },
  { italian: "Dov'è la fermata dell'autobus?", japanese: "バス停はどこですか？", category: "旅行" },
  { italian: "Un biglietto per Firenze, per favore.", japanese: "フィレンツェまでの切符を1枚お願いします。", category: "旅行" },
  { italian: "A che ora parte il treno per Roma?", japanese: "ローマ行きの電車は何時に出ますか？", category: "旅行" },
  { italian: "Quanto tempo ci vuole per arrivare al centro?", japanese: "中心部までどのくらいかかりますか？", category: "旅行" },
  { italian: "Posso pagare con la carta?", japanese: "カードで支払えますか？", category: "買いもの" },
  { italian: "C'è un supermercato qui vicino?", japanese: "この近くにスーパーはありますか？", category: "買いもの" },
  { italian: "Vorrei prenotare una camera per due notti.", japanese: "2泊の部屋を予約したいです。", category: "旅行" },
  { italian: "Avete una camera libera per stasera?", japanese: "今夜空いている部屋はありますか？", category: "旅行" },
  { italian: "Che giorno è oggi?", japanese: "今日は何曜日ですか？", category: "曜日・月" },
  { italian: "Oggi è lunedì.", japanese: "今日は月曜日です。", category: "曜日・月" },
  { italian: "Ci vediamo sabato.", japanese: "土曜日に会いましょう。", category: "曜日・月" },
  { italian: "Il mio compleanno è a maggio.", japanese: "私の誕生日は5月です。", category: "曜日・月" },
  { italian: "Lavoro dal lunedì al venerdì.", japanese: "月曜日から金曜日まで働きます。", category: "日常" },
  { italian: "Vado a casa.", japanese: "家に帰ります。", category: "移動" },
  { italian: "Vado al lavoro ogni giorno.", japanese: "毎日仕事に行きます。", category: "移動" },
  { italian: "Ieri sono andato al mercato.", japanese: "昨日、市場へ行きました。（男性話者）", category: "移動" },
  { italian: "Quando ero piccolo, andavo al mare ogni estate.", japanese: "子どものころ、毎年夏に海へ行っていました。（男性話者）", category: "移動" },
  { italian: "Domani andrò al museo.", japanese: "明日は美術館に行きます。", category: "移動" },
  { italian: "Quest'estate andremo in Italia.", japanese: "この夏、私たちはイタリアへ行きます。", category: "移動" },
  { italian: "Che tempo fa oggi?", japanese: "今日はどんな天気ですか？", category: "天気" },
  { italian: "Oggi fa caldo.", japanese: "今日は暑いです。", category: "天気" },
  { italian: "In inverno fa freddo.", japanese: "冬は寒いです。", category: "天気" },
  { italian: "Mi piace questa città.", japanese: "この街が好きです。", category: "日常" },
  { italian: "Oggi sono molto stanco.", japanese: "今日はとても疲れています。（男性話者）", category: "日常" },
  { italian: "Che ore sono?", japanese: "今何時ですか？", category: "時間" },
  { italian: "È l'una.", japanese: "1時です。", category: "時間" },
  { italian: "Sono le tre e mezza.", japanese: "3時半です。", category: "時間" },
  { italian: "Il negozio apre alle nove.", japanese: "その店は9時に開きます。", category: "時間" }
];

const page = document.body.dataset.page;

function setupTranslator() {
  const form = document.querySelector("#translation-form");
  if (!form) return;

  const input = document.querySelector("#translation-input");
  const button = document.querySelector("#translation-submit");
  const status = document.querySelector("#translation-status");
  const output = document.querySelector("#translation-output");
  const result = document.querySelector("#translation-result");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    output.hidden = true;
    result.textContent = "";
    const japanese = input.value.trim();
    if (!japanese) {
      status.textContent = "日本語を入力してください。";
      return;
    }

    if (new TextEncoder().encode(japanese).length > 500) {
      status.textContent = "入力は500バイト以内にしてください。";
      return;
    }

    button.disabled = true;
    status.textContent = "翻訳しています...";

    try {
      const params = new URLSearchParams({ q: japanese, langpair: "ja|it" });
      const response = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`);
      if (!response.ok) {
        throw new Error("翻訳サービスに接続できませんでした。時間をおいて再度お試しください。");
      }

      const data = await response.json();
      if (data.quotaFinished) {
        throw new Error("MyMemoryの本日の利用上限に達しました。");
      }
      if (data.responseStatus !== 200 || !data.responseData ||
          typeof data.responseData.translatedText !== "string" ||
          !data.responseData.translatedText.trim()) {
        const details = typeof data.responseDetails === "string" ? data.responseDetails.trim() : "";
        throw new Error(details || "翻訳結果を取得できませんでした。");
      }

      result.textContent = data.responseData.translatedText;
      output.hidden = false;
      status.textContent = "翻訳しました。";
    } catch (error) {
      status.textContent = error instanceof Error
        ? `翻訳に失敗しました。${error.message}`
        : "翻訳に失敗しました。ネットワーク接続を確認してください。";
    } finally {
      button.disabled = false;
    }
  });
}

function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("nav-open", !expanded);
  });
}

function setupSpeech() {
  const status = document.querySelector("#speech-status");
  if (!status) return;

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-speak]");
    if (!button) return;

    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      status.textContent = "このブラウザは音声読み上げに対応していません。";
      return;
    }

    const utterance = new SpeechSynthesisUtterance(button.dataset.speak);
    utterance.lang = "it-IT";
    utterance.rate = 0.85;
    const italianVoice = speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("it"));
    if (!italianVoice) {
      status.textContent = "イタリア語の音声が見つかりません。OSまたはブラウザにイタリア語の音声を追加してください。";
      return;
    }
    utterance.voice = italianVoice;
    utterance.onerror = () => {
      status.textContent = "音声を再生できませんでした。ブラウザの音声設定を確認してください。";
    };

    status.textContent = "";
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  });
}

function setupVocab() {
  const list = document.querySelector("#word-list");
  if (!list) return;

  const partFilter = document.querySelector("#part-filter");
  const topicFilter = document.querySelector("#topic-filter");
  const search = document.querySelector("#vocab-search");
  const count = document.querySelector("#vocab-count");
  const empty = document.querySelector("#vocab-empty");
  const learnedStatus = document.querySelector("#learned-status");
  const quizCard = document.querySelector("#quiz-card");
  const quizHint = document.querySelector("#quiz-hint");
  const quizJapanese = document.querySelector("#quiz-japanese");
  const quizItalian = document.querySelector("#quiz-italian");
  const quizStatus = document.querySelector("#quiz-status");
  const learnedStorageKey = "ciao-learned-words-v1";
  const knownWords = new Set(words.map((word) => word.italian));
  let learnedWords = new Set();
  let display = "both";
  let quizWord = null;

  try {
    const savedWords = localStorage.getItem(learnedStorageKey);
    if (savedWords) {
      const parsedWords = JSON.parse(savedWords);
      if (!Array.isArray(parsedWords) || parsedWords.some((word) => typeof word !== "string")) {
        throw new Error("保存データの形式が正しくありません。");
      }
      learnedWords = new Set(parsedWords.filter((word) => knownWords.has(word)));
    }
  } catch {
    learnedStatus.textContent = "覚えた単語を読み込めませんでした。このブラウザの保存設定をご確認ください。";
  }

  [...new Set(words.map((word) => word.part))].forEach((part) => {
    partFilter.add(new Option(part, part));
  });
  [...new Set(words.map((word) => word.topic))].forEach((topic) => {
    topicFilter.add(new Option(topic, topic));
  });

  function getFilteredWords() {
    const query = search.value.trim().toLocaleLowerCase();
    return words.filter((word) => {
      const matchesQuery = `${word.italian} ${word.japanese}`.toLocaleLowerCase().includes(query);
      return matchesQuery &&
        (partFilter.value === "all" || word.part === partFilter.value) &&
        (topicFilter.value === "all" || word.topic === topicFilter.value);
    });
  }

  function render() {
    const filtered = getFilteredWords();
    const grouped = new Map();
    filtered.forEach((word) => {
      if (!grouped.has(word.topic)) grouped.set(word.topic, []);
      grouped.get(word.topic).push(word);
    });

    list.innerHTML = [...grouped.entries()].map(([topic, topicWords], sectionIndex) => `
      <section class="word-topic-section" aria-labelledby="word-topic-${sectionIndex}">
        <h2 class="word-topic-heading" id="word-topic-${sectionIndex}">${topic}</h2>
        <div class="word-topic-grid">
          ${topicWords.map((word) => {
            const isLearned = learnedWords.has(word.italian);
            return `
              <article class="word-card display-${display}${isLearned ? " is-learned" : ""}">
                <div class="word-card-top">
                  <span class="word-part">${word.part}</span>
                  <button class="speech-button" type="button" data-speak="${word.italian}" aria-label="「${word.italian}」を再生" title="イタリア語を再生"><span aria-hidden="true">▶</span></button>
                </div>
                <p class="word-italian">${word.italian}</p>
                <p class="word-japanese">${word.japanese}</p>
                <button class="learned-button" type="button" data-learn="${word.italian}" aria-pressed="${isLearned}">${isLearned ? "覚えた！" : "覚えたよ"}</button>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `).join("");
    count.textContent = `${filtered.length}語`;
    empty.hidden = filtered.length !== 0;
  }

  function drawRandomWord() {
    let candidates = getFilteredWords().filter((word) => !learnedWords.has(word.italian));
    if (quizWord && candidates.length > 1) {
      candidates = candidates.filter((word) => word.italian !== quizWord.italian);
    }

    if (candidates.length === 0) {
      quizWord = null;
      quizCard.hidden = true;
      quizStatus.textContent = "条件に合う未習得の単語がありません。検索語やテーマを変えてください。";
      return;
    }

    quizWord = candidates[Math.floor(Math.random() * candidates.length)];
    quizHint.textContent = `${quizWord.part}・${quizWord.topic}`;
    quizJapanese.textContent = quizWord.japanese;
    quizItalian.textContent = quizWord.italian;
    quizItalian.hidden = true;
    quizCard.hidden = false;
    quizStatus.textContent = "";
    document.querySelector("#quiz-reveal").hidden = false;
    document.querySelector("#quiz-learned").hidden = true;
    document.querySelector("#quiz-next").hidden = true;
  }

  document.querySelector("#quiz-random").addEventListener("click", drawRandomWord);
  document.querySelector("#quiz-reveal").addEventListener("click", () => {
    if (!quizWord) return;
    quizItalian.hidden = false;
    document.querySelector("#quiz-reveal").hidden = true;
    document.querySelector("#quiz-learned").hidden = false;
    document.querySelector("#quiz-next").hidden = false;
  });
  document.querySelector("#quiz-next").addEventListener("click", drawRandomWord);
  document.querySelector("#quiz-learned").addEventListener("click", () => {
    if (!quizWord) return;
    learnedWords.add(quizWord.italian);
    try {
      localStorage.setItem(learnedStorageKey, JSON.stringify([...learnedWords]));
      learnedStatus.textContent = `「${quizWord.italian}」を覚えた単語にしました。`;
    } catch {
      learnedStatus.textContent = "状態を変更しましたが、このブラウザには保存できませんでした。";
    }
    render();
    drawRandomWord();
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-learn]");
    if (!button) return;

    const italian = button.dataset.learn;
    if (learnedWords.has(italian)) {
      learnedWords.delete(italian);
    } else {
      learnedWords.add(italian);
    }

    try {
      localStorage.setItem(learnedStorageKey, JSON.stringify([...learnedWords]));
      learnedStatus.textContent = learnedWords.has(italian)
        ? `「${italian}」を覚えた単語にしました。`
        : `「${italian}」を未習得に戻しました。`;
    } catch {
      learnedStatus.textContent = "状態を変更しましたが、このブラウザには保存できませんでした。";
    }
    render();
    if (quizWord && learnedWords.has(quizWord.italian)) drawRandomWord();
  });

  document.querySelectorAll(".display-button").forEach((button) => {
    button.addEventListener("click", () => {
      display = button.dataset.display;
      document.querySelectorAll(".display-button").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      render();
    });
  });
  [partFilter, topicFilter].forEach((filter) => filter.addEventListener("change", render));
  search.addEventListener("input", render);
  render();
}

function setupConjugations() {
  const verbSelect = document.querySelector("#verb-select");
  const verbTitle = document.querySelector("#conjugation-verb-title");
  const verbMeaning = document.querySelector("#conjugation-verb-meaning");
  const tabs = document.querySelector("#conjugation-tense-tabs");
  const note = document.querySelector("#conjugation-note");
  const content = document.querySelector("#conjugation-table");
  if (!verbSelect || !verbTitle || !verbMeaning || !tabs || !note || !content) return;

  let activeVerb = irregularVerbs[0];
  let activeTense = conjugationTenses[0];

  irregularVerbs.forEach((verb) => {
    verbSelect.add(new Option(`${verb.italian} — ${verb.japanese}`, verb.italian));
  });

  conjugationTenses.forEach((tense) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-pill";
    button.textContent = tense.name;
    button.setAttribute("aria-pressed", String(tense.key === activeTense.key));
    button.addEventListener("click", () => {
      activeTense = tense;
      render();
    });
    tabs.append(button);
  });

  function getForms(verb, tense) {
    if (tense.key !== "passatoProssimo") return verb[tense.key];

    const auxiliaries = verb.auxiliary === "essere" ? esserePresent : averePresent;
    const participleStem = verb.pastParticiple.slice(0, -1);
    return auxiliaries.map((auxiliary, index) => {
      let participle = verb.pastParticiple;
      if (verb.auxiliary === "essere") {
        if (index < 2) participle += "/a";
        else if (index === 2) participle += ` / ${participleStem}a`;
        else participle = `${participleStem}i/e`;
      }
      return `${auxiliary} ${participle}`;
    });
  }

  function render() {
    verbTitle.textContent = activeVerb.italian;
    verbMeaning.textContent = `— ${activeVerb.japanese}`;
    note.textContent = activeTense.key === "passatoProssimo"
      ? `${activeTense.note} essereを使う動詞は、過去分詞が主語の性・数に合わせて変化します。`
      : activeTense.note;
    tabs.querySelectorAll("button").forEach((button, index) => {
      button.setAttribute("aria-pressed", String(conjugationTenses[index].key === activeTense.key));
    });
    content.innerHTML = `
      <div class="conjugation-grid">
        ${getForms(activeVerb, activeTense).map((form, index) => `
          <article class="conjugation-item">
            <span class="conjugation-person">${pronouns[index]}</span>
            <strong class="conjugation-form">${form}</strong>
          </article>
        `).join("")}
      </div>
    `;
  }

  verbSelect.addEventListener("change", () => {
    activeVerb = irregularVerbs.find((verb) => verb.italian === verbSelect.value);
    render();
  });
  render();
}

function setupSentences() {
  const list = document.querySelector("#sentence-list");
  if (!list) return;

  const search = document.querySelector("#sentence-search");
  const categories = document.querySelector("#sentence-categories");
  const empty = document.querySelector("#sentence-empty");
  const categoryNames = ["すべて", ...new Set(sentences.map((sentence) => sentence.category))];
  let activeCategory = "すべて";

  categoryNames.forEach((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-pill";
    button.textContent = name;
    button.setAttribute("aria-pressed", String(name === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = name;
      categories.querySelectorAll("button").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      render();
    });
    categories.append(button);
  });

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const filtered = sentences.filter((sentence) => {
      const matchesQuery = `${sentence.italian} ${sentence.japanese}`.toLocaleLowerCase().includes(query);
      return matchesQuery && (activeCategory === "すべて" || sentence.category === activeCategory);
    });

    const grouped = new Map();
    filtered.forEach((sentence) => {
      if (!grouped.has(sentence.category)) grouped.set(sentence.category, []);
      grouped.get(sentence.category).push(sentence);
    });

    let sentenceNumber = 0;
    list.innerHTML = [...grouped.entries()].map(([category, categorySentences], sectionIndex) => `
      <section class="sentence-topic-section" aria-labelledby="sentence-topic-${sectionIndex}">
        <h2 class="sentence-topic-heading" id="sentence-topic-${sectionIndex}">${category}</h2>
        <div class="sentence-topic-grid">
          ${categorySentences.map((sentence) => `
            <article class="sentence-card">
              <span class="sentence-number">${String(++sentenceNumber).padStart(2, "0")}</span>
              <div class="sentence-copy">
                <p class="sentence-italian">${sentence.italian}</p>
                <p class="sentence-japanese">${sentence.japanese}</p>
              </div>
              <span class="sentence-category">${sentence.category}</span>
              <button class="speech-button" type="button" data-speak="${sentence.italian}" aria-label="「${sentence.italian}」を再生" title="イタリア語を再生"><span aria-hidden="true">▶</span></button>
            </article>
          `).join("")}
        </div>
      </section>
    `).join("");
    empty.hidden = filtered.length !== 0;
  }

  search.addEventListener("input", render);
  render();
}

setupMenu();
setupSpeech();
if (page === "home") setupTranslator();
if (page === "vocab") {
  setupVocab();
}
if (page === "sentences") setupSentences();
if (page === "conjugations") setupConjugations();
>>>>>>> 5b9e269267218c4550a9a832415c0e7ee2c4f9c9
