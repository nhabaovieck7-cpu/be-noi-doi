/* Bé Nói Đôi — từ vựng MVP. Đã kiểm tra lời Việt và cách đọc Nhật (hiragana/katakana, lời trẻ 2 tuổi). */
window.BND_TOPICS = [
  { id: "gia-dinh", vi: "Gia đình", ja: "かぞく", emo: "👨‍👩‍👧", tip: "Khi thấy người nhà, chỉ và nói tên bằng tiếng Việt trước." },
  { id: "do-an", vi: "Đồ ăn", ja: "たべもの", emo: "🍎", tip: "Lúc ăn, chỉ món và nói chậm, rồi chờ bé nói theo." },
  { id: "dong-vat", vi: "Động vật", ja: "どうぶつ", emo: "🐶", tip: "Chỉ thú nhồi bông hoặc tranh trong sách, hỏi: đây là con gì?" },
  { id: "co-the", vi: "Cơ thể", ja: "からだ", emo: "✋", tip: "Khi tắm hoặc mặc áo, chỉ từng bộ phận và nói tên." },
  { id: "sinh-hoat", vi: "Sinh hoạt", ja: "いちにち", emo: "🛁", tip: "Nói đúng lúc đang làm: đánh răng, tắm, ngủ, cảm ơn." }
];

window.BND_WORDS = [
  /* Gia đình — 12 */
  { id: "okaasan", topic: "gia-dinh", emo: "👩", ja: "おかあさん", vi: "mẹ", tip: "Khi mẹ xuất hiện, nói: mẹ / おかあさん." },
  { id: "otousan", topic: "gia-dinh", emo: "👨", ja: "おとうさん", vi: "bố", tip: "Khi bố về nhà, nói: bố / おとうさん." },
  { id: "ojiisan", topic: "gia-dinh", emo: "👴", ja: "おじいさん", vi: "ông", tip: "Khi gọi video ông, nói: ông ơi." },
  { id: "obaasan", topic: "gia-dinh", emo: "👵", ja: "おばあさん", vi: "bà", tip: "Khi gọi video bà, nói: bà ơi." },
  { id: "oniichan", topic: "gia-dinh", emo: "👦", ja: "おにいちゃん", vi: "anh", tip: "Chỉ anh (hoặc bạn trai lớn hơn): anh / おにいちゃん." },
  { id: "oneechan", topic: "gia-dinh", emo: "👧", ja: "おねえちゃん", vi: "chị", tip: "Chỉ chị (hoặc bạn gái lớn hơn): chị / おねえちゃん." },
  { id: "akachan", topic: "gia-dinh", emo: "👶", ja: "あかちゃん", vi: "em bé", tip: "Nhìn thấy em bé, nói: em bé / あかちゃん." },
  { id: "tomodachi", topic: "gia-dinh", emo: "🤝", ja: "ともだち", vi: "bạn", tip: "Khi gặp bạn, nói: bạn / ともだち." },
  { id: "obachan", topic: "gia-dinh", emo: "👩‍🦱", ja: "おばちゃん", vi: "cô", tip: "Gọi cô (dì/cô): cô / おばちゃん." },
  { id: "ojichan", topic: "gia-dinh", emo: "👨‍🦱", ja: "おじちゃん", vi: "chú", tip: "Gọi chú (cậu/chú): chú / おじちゃん." },
  { id: "kazoku", topic: "gia-dinh", emo: "🏠", ja: "かぞく", vi: "gia đình", tip: "Nhìn ảnh gia đình, nói: gia đình / かぞく." },
  { id: "sensei", topic: "gia-dinh", emo: "👩‍🏫", ja: "せんせい", vi: "cô giáo", tip: "Khi đến lớp, nói: cô giáo / せんせい." },

  /* Đồ ăn — 13 */
  { id: "gohan", topic: "do-an", emo: "🍚", ja: "ごはん", vi: "cơm", tip: "Khi bê chén cơm, nói: cơm / ごはん." },
  { id: "mizu", topic: "do-an", emo: "💧", ja: "みず", vi: "nước", tip: "Đưa cốc nước, nói: nước / みず." },
  { id: "miruku", topic: "do-an", emo: "🥛", ja: "ミルク", vi: "sữa", tip: "Lúc uống sữa, nói: sữa / ミルク." },
  { id: "banana", topic: "do-an", emo: "🍌", ja: "バナナ", vi: "chuối", tip: "Bóc chuối, nói: chuối / バナナ." },
  { id: "ringo", topic: "do-an", emo: "🍎", ja: "りんご", vi: "táo", tip: "Đưa quả táo, nói: táo / りんご." },
  { id: "pan", topic: "do-an", emo: "🍞", ja: "パン", vi: "bánh mì", tip: "Lúc ăn bánh mì, nói: bánh mì / パン." },
  { id: "tamago", topic: "do-an", emo: "🥚", ja: "たまご", vi: "trứng", tip: "Chỉ quả trứng, nói: trứng / たまご." },
  { id: "yasai", topic: "do-an", emo: "🥬", ja: "やさい", vi: "rau", tip: "Chỉ rau trên đĩa, nói: rau / やさい." },
  { id: "onigiri", topic: "do-an", emo: "🍙", ja: "おにぎり", vi: "cơm nắm", tip: "Đưa cơm nắm, nói: cơm nắm / おにぎり." },
  { id: "okashi", topic: "do-an", emo: "🍬", ja: "おかし", vi: "bánh kẹo", tip: "Khi có bánh kẹo, nói: bánh kẹo / おかし." },
  { id: "juusu", topic: "do-an", emo: "🧃", ja: "ジュース", vi: "nước trái cây", tip: "Đưa hộp nước trái cây, nói: nước trái cây / ジュース." },
  { id: "misoshiru", topic: "do-an", emo: "🍲", ja: "みそしる", vi: "canh miso", tip: "Khi bê bát canh miso, nói: canh miso / みそしる." },
  { id: "ichigo", topic: "do-an", emo: "🍓", ja: "いちご", vi: "dâu tây", tip: "Chỉ quả dâu, nói: dâu tây / いちご." },

  /* Động vật — 14 */
  { id: "inu", topic: "dong-vat", emo: "🐶", ja: "いぬ", vi: "con chó", tip: "Chỉ con chó (thật hoặc thú nhồi), nói: con chó / いぬ." },
  { id: "neko", topic: "dong-vat", emo: "🐱", ja: "ねこ", vi: "con mèo", tip: "Chỉ con mèo, nói: con mèo / ねこ." },
  { id: "usagi", topic: "dong-vat", emo: "🐰", ja: "うさぎ", vi: "con thỏ", tip: "Chỉ con thỏ, nói: con thỏ / うさぎ." },
  { id: "tori", topic: "dong-vat", emo: "🐦", ja: "とり", vi: "con chim", tip: "Nhìn thấy chim, nói: con chim / とり." },
  { id: "sakana", topic: "dong-vat", emo: "🐟", ja: "さかな", vi: "con cá", tip: "Chỉ con cá, nói: con cá / さかな." },
  { id: "uma", topic: "dong-vat", emo: "🐴", ja: "うま", vi: "con ngựa", tip: "Chỉ con ngựa, nói: con ngựa / うま." },
  { id: "ushi", topic: "dong-vat", emo: "🐮", ja: "うし", vi: "con bò", tip: "Chỉ con bò, nói: con bò / うし." },
  { id: "buta", topic: "dong-vat", emo: "🐷", ja: "ぶた", vi: "con heo", tip: "Chỉ con heo, nói: con heo / ぶた." },
  { id: "niwatori", topic: "dong-vat", emo: "🐔", ja: "にわとり", vi: "con gà", tip: "Chỉ con gà, nói: con gà / にわとり." },
  { id: "kuma", topic: "dong-vat", emo: "🐻", ja: "くま", vi: "con gấu", tip: "Chỉ gấu bông, nói: con gấu / くま." },
  { id: "zou", topic: "dong-vat", emo: "🐘", ja: "ぞう", vi: "con voi", tip: "Chỉ con voi trong sách, nói: con voi / ぞう." },
  { id: "saru", topic: "dong-vat", emo: "🐵", ja: "さる", vi: "con khỉ", tip: "Chỉ con khỉ, nói: con khỉ / さる." },
  { id: "kaeru", topic: "dong-vat", emo: "🐸", ja: "かえる", vi: "con ếch", tip: "Chỉ con ếch, nói: con ếch / かえる." },
  { id: "choucho", topic: "dong-vat", emo: "🦋", ja: "ちょうちょ", vi: "con bướm", tip: "Nhìn thấy bướm, nói: con bướm / ちょうちょ." },

  /* Cơ thể — 12 */
  { id: "te", topic: "co-the", emo: "✋", ja: "て", vi: "tay", tip: "Nắm tay bé, nói: tay / て." },
  { id: "ashi", topic: "co-the", emo: "🦶", ja: "あし", vi: "chân", tip: "Chỉ bàn chân, nói: chân / あし." },
  { id: "me", topic: "co-the", emo: "👀", ja: "め", vi: "mắt", tip: "Chỉ mắt, nói: mắt / め." },
  { id: "mimi", topic: "co-the", emo: "👂", ja: "みみ", vi: "tai", tip: "Chỉ tai, nói: tai / みみ." },
  { id: "kuchi", topic: "co-the", emo: "👄", ja: "くち", vi: "miệng", tip: "Chỉ miệng, nói: miệng / くち." },
  { id: "ohana", topic: "co-the", emo: "👃", ja: "おはな", vi: "mũi", tip: "Chỉ mũi (tiếng Nhật trẻ em: おはな), nói: mũi / おはな." },
  { id: "atama", topic: "co-the", emo: "🧠", ja: "あたま", vi: "đầu", tip: "Nhẹ nhàng chỉ đầu, nói: đầu / あたま." },
  { id: "kami", topic: "co-the", emo: "💇", ja: "かみ", vi: "tóc", tip: "Khi chải tóc, nói: tóc / かみ." },
  { id: "onaka", topic: "co-the", emo: "🟡", ja: "おなか", vi: "bụng", tip: "Khi đói hoặc no, chỉ bụng, nói: bụng / おなか." },
  { id: "ha", topic: "co-the", emo: "🦷", ja: "は", vi: "răng", tip: "Khi đánh răng, chỉ răng, nói: răng / は." },
  { id: "yubi", topic: "co-the", emo: "👆", ja: "ゆび", vi: "ngón tay", tip: "Đếm ngón tay, nói: ngón tay / ゆび." },
  { id: "hiza", topic: "co-the", emo: "🦵", ja: "ひざ", vi: "đầu gối", tip: "Chỉ đầu gối, nói: đầu gối / ひざ." },

  /* Sinh hoạt — 13 */
  { id: "ohayou", topic: "sinh-hoat", emo: "🌅", ja: "おはよう", vi: "chào buổi sáng", tip: "Buổi sáng, nói: chào buổi sáng / おはよう." },
  { id: "konnichiwa", topic: "sinh-hoat", emo: "👋", ja: "こんにちは", vi: "xin chào", tip: "Khi gặp người, nói: xin chào / こんにちは." },
  { id: "itadakimasu", topic: "sinh-hoat", emo: "🙏", ja: "いただきます", vi: "mời ăn", tip: "Trước khi ăn, nói: mời ăn / いただきます." },
  { id: "baibai", topic: "sinh-hoat", emo: "👋", ja: "ばいばい", vi: "tạm biệt", tip: "Lúc chia tay, vẫy tay: tạm biệt / ばいばい." },
  { id: "nenne", topic: "sinh-hoat", emo: "😴", ja: "ねんね", vi: "đi ngủ", tip: "Lúc vào giường, nói: đi ngủ / ねんね." },
  { id: "oyasumi", topic: "sinh-hoat", emo: "🌙", ja: "おやすみ", vi: "chúc ngủ ngon", tip: "Tắt đèn, nói: chúc ngủ ngon / おやすみ." },
  { id: "hamigaki", topic: "sinh-hoat", emo: "🪥", ja: "はみがき", vi: "đánh răng", tip: "Đưa bàn chải, nói: đánh răng / はみがき." },
  { id: "ofuro", topic: "sinh-hoat", emo: "🛁", ja: "おふろ", vi: "tắm", tip: "Lúc vào bồn tắm, nói: tắm / おふろ." },
  { id: "toire", topic: "sinh-hoat", emo: "🚽", ja: "トイレ", vi: "nhà vệ sinh", tip: "Khi đi vệ sinh, nói: nhà vệ sinh / トイレ." },
  { id: "arigatou", topic: "sinh-hoat", emo: "🤗", ja: "ありがとう", vi: "cảm ơn", tip: "Khi nhận đồ, nói: cảm ơn / ありがとう." },
  { id: "gomenne", topic: "sinh-hoat", emo: "🥺", ja: "ごめんね", vi: "xin lỗi", tip: "Khi va chạm, nói nhẹ: xin lỗi / ごめんね." },
  { id: "oishii", topic: "sinh-hoat", emo: "😋", ja: "おいしい", vi: "ngon quá", tip: "Khi ăn ngon, nói: ngon quá / おいしい." },
  { id: "fuku", topic: "sinh-hoat", emo: "👕", ja: "ふく", vi: "quần áo", tip: "Khi mặc áo, nói: quần áo / ふく." }
];

window.BND_word = function (id) {
  return window.BND_WORDS.find(function (w) { return w.id === id; });
};
window.BND_byTopic = function (topicId) {
  return window.BND_WORDS.filter(function (w) { return w.topic === topicId; });
};
window.BND_topic = function (id) {
  return window.BND_TOPICS.find(function (t) { return t.id === id; });
};
