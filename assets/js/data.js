/* لُقمة — Loqma sweets shop. Single place for shop settings and the product list. */

const SHOP = {
  whatsapp: "201000000000",            // ← رقم المحل على واتساب (يتغير من هنا بس)
  phone: "+201000000000",
  email: "orders@loqma-eg.com",
  instagram: "https://www.instagram.com/loqma.sweets",
  facebook: "https://www.facebook.com/loqma.sweets",
  maps: "https://www.google.com/maps/search/?api=1&query=Gomhoreya+Street+Assiut+Egypt",
  since: 2016
};

const CATS = [
  { id: "donuts",   ar: "دونتس",           en: "Donuts",        img: "donut-pink" },
  { id: "cupcakes", ar: "كب كيك",          en: "Cupcakes",      img: "cupcake-orange" },
  { id: "cakes",    ar: "كيك وتورتات",     en: "Cakes",         img: "cake-chocolate" },
  { id: "oriental", ar: "حلويات شرقية",    en: "Oriental",      img: "baklava-pistachio" },
  { id: "cookies",  ar: "كوكيز وسينامون",  en: "Cookies",       img: "cookies-rack" },
  { id: "boxes",    ar: "بوكسات وهدايا",   en: "Boxes",         img: "box-gift" }
];

const PRODUCTS = [
  {
    id: "donut-strawberry", cat: "donuts", img: "donut-pink", price: 32, best: true,
    ar: { name: "دونتس فراولة", desc: "عجينة خميرة خفيفة، تغطية فراولة لامعة وحبيبات سكر ملوّنة. بيتعمل كل يوم الصبح وبس." },
    en: { name: "Strawberry donut", desc: "Light yeast dough, glossy strawberry glaze and sugar sprinkles. Made fresh every morning, and that is it for the day." },
    meta: { ar: ["يكفي ١", "يتعمل كل يوم ٧ الصبح", "فيه جلو تن ولبن"], en: ["Serves 1", "Made 7am daily", "Contains gluten and milk"] }
  },
  {
    id: "donut-box", cat: "donuts", img: "donut-box", price: 175,
    ar: { name: "بوكس دونتس مشكّل (٦)", desc: "ستة دونتس بتغطيات مختلفة: شوكولاتة، فراولة، فانيلا، سكر، كراميل، ونوتيلا. مناسب للفطار الجماعي." },
    en: { name: "Mixed donut box (6)", desc: "Six donuts, six glazes: chocolate, strawberry, vanilla, sugar, caramel and nutella. Built for a table of people." },
    meta: { ar: ["٦ قطع", "تختار التغطيات في الملاحظات", "يتعمل في نفس اليوم"], en: ["6 pieces", "Pick glazes in the notes", "Made same day"] }
  },
  {
    id: "donut-trio", cat: "donuts", img: "donut-trio", price: 95,
    ar: { name: "تلات دونتس ملوّنة", desc: "تلاتة بحجم صغير، تغطية شوكولاتة وفراولة وفانيلا. طلب سريع مع القهوة." },
    en: { name: "Three mini donuts", desc: "Three small ones in chocolate, strawberry and vanilla. An easy add to a coffee order." },
    meta: { ar: ["٣ قطع صغيرة", "تغليف بوكس صغير"], en: ["3 mini pieces", "Small box"] }
  },
  {
    id: "cupcake-orange", cat: "cupcakes", img: "cupcake-orange", price: 38, best: true,
    ar: { name: "كب كيك برتقال", desc: "كيكة برتقال طريّة وكريمة زبدة بالبرتقال، بتتزيّن قبل التسليم مش قبله." },
    en: { name: "Orange cupcake", desc: "Soft orange sponge under orange buttercream, piped to order rather than sitting in a case." },
    meta: { ar: ["يكفي ١", "زبدة حقيقية", "فيه لبن وبيض وجلو تن"], en: ["Serves 1", "Real butter", "Contains milk, egg, gluten"] }
  },
  {
    id: "cupcake-box", cat: "cupcakes", img: "cupcake-box", price: 210,
    ar: { name: "بوكس كب كيك (٦)", desc: "ستة كب كيك بألوان مختلفة، مثالي لعيد ميلاد صغير أو لمكتب." },
    en: { name: "Cupcake box (6)", desc: "Six cupcakes in mixed colours. Good for a small birthday or an office." },
    meta: { ar: ["٦ قطع", "ألوان حسب الطلب", "بيتحضّر قبل التسليم بساعة"], en: ["6 pieces", "Colours on request", "Piped an hour before delivery"] }
  },
  {
    id: "cupcake-sprinkle", cat: "cupcakes", img: "cupcake-sprinkle", price: 42,
    ar: { name: "كب كيك سبرينكل", desc: "فانيلا بكريمة زبدة وحبيبات ملوّنة، الشكل اللي الأطفال بيختاروه أول واحد." },
    en: { name: "Sprinkle cupcake", desc: "Vanilla with buttercream and coloured sprinkles. The one children point at first." },
    meta: { ar: ["يكفي ١", "فيه لبن وبيض وجلو تن"], en: ["Serves 1", "Contains milk, egg, gluten"] }
  },
  {
    id: "cake-chocolate", cat: "cakes", img: "cake-chocolate", price: 420, best: true,
    ar: { name: "تورتة شوكولاتة", desc: "تلات طبقات كيك شوكولاتة، حشو جاناتش وطبقة شوكولاتة لامعة فوق. بتتكتب عليها العبارة اللي تختارها." },
    en: { name: "Chocolate cake", desc: "Three layers of chocolate sponge, ganache between them and a glossy chocolate top. We write whatever you ask on it." },
    meta: { ar: ["تكفي ١٠–١٢", "تتطلب حجز ٤٨ ساعة", "فيها لبن وبيض وجلو تن"], en: ["Serves 10–12", "48 hours notice", "Contains milk, egg, gluten"] }
  },
  {
    id: "cake-caramel", cat: "cakes", img: "cake-caramel", price: 380,
    ar: { name: "كيكة كراميل بالتفاح", desc: "كيكة كراميل بالتفاح المجفّف وطبقة كراميل مملّح. حلوة من غير ما تبقى تقيلة." },
    en: { name: "Salted caramel apple cake", desc: "Caramel sponge with dried apple and salted caramel on top. Sweet without getting heavy." },
    meta: { ar: ["تكفي ٨", "تتطلب حجز ٢٤ ساعة"], en: ["Serves 8", "24 hours notice"] }
  },
  {
    id: "cake-pink", cat: "cakes", img: "cake-pink", price: 340,
    ar: { name: "تورتة احتفال صغيرة", desc: "تورتة صغيرة بكريمة وردية وشمعات، للمناسبات الصغيرة اللي مش محتاجة تورتة كبيرة." },
    en: { name: "Small celebration cake", desc: "A small pink-iced cake with candles, for the moments that do not need a big one." },
    meta: { ar: ["تكفي ٤–٦", "تتطلب حجز ٢٤ ساعة"], en: ["Serves 4–6", "24 hours notice"] }
  },
  {
    id: "baklava-pistachio", cat: "oriental", img: "baklava-pistachio", price: 480, unit: { ar: "الكيلو", en: "per kg" }, best: true,
    ar: { name: "بقلاوة بالفستق", desc: "بقلاوة بالفستق الحلبي، طبقات رقيقة وسمنة حقيقية، تتقطّع بالسكين من غير ما تتفتّت." },
    en: { name: "Pistachio baklava", desc: "Thin layers, real ghee and Aleppo pistachio. It cuts with a knife instead of crumbling." },
    meta: { ar: ["السعر بالكيلو", "فيه مكسرات وجلو تن", "بتتحفظ أسبوعين في علبة مقفولة"], en: ["Priced per kilo", "Contains nuts and gluten", "Keeps two weeks sealed"] }
  },
  {
    id: "baklava-honey", cat: "oriental", img: "baklava-honey", price: 420, unit: { ar: "الكيلو", en: "per kg" },
    ar: { name: "بقلاوة بالعسل", desc: "بالعسل الطبيعي بدل الشربات، حلاوتها أقل وطعم العسل بيبان." },
    en: { name: "Honey baklava", desc: "Natural honey instead of syrup, so it is less sweet and the honey actually tastes of something." },
    meta: { ar: ["السعر بالكيلو", "فيه مكسرات وجلو تن"], en: ["Priced per kilo", "Contains nuts and gluten"] }
  },
  {
    id: "baklava-tea", cat: "oriental", img: "baklava-tea", price: 190, unit: { ar: "نص كيلو", en: "half kilo" },
    ar: { name: "بقلاوة بالفستق — نص كيلو", desc: "نص كيلو في علبة، أحجام صغيرة تناسب الشاي بالظبط." },
    en: { name: "Pistachio baklava — half kilo", desc: "Half a kilo boxed, cut small enough for a tray of tea." },
    meta: { ar: ["نص كيلو", "فيه مكسرات وجلو تن"], en: ["Half kilo", "Contains nuts and gluten"] }
  },
  {
    id: "cookies-rack", cat: "cookies", img: "cookies-rack", price: 22, best: true,
    ar: { name: "كوكيز شوكولاتة (قطعة)", desc: "كوكيز طري من بره وطري أكتر من جوه، شوكولاتة قطع مش حبيبات صغيرة." },
    en: { name: "Chocolate chip cookie", desc: "Crisp at the edge, softer in the middle, with chunks rather than little chips." },
    meta: { ar: ["القطعة", "تتخزن ٣ أيام في علبة"], en: ["Per piece", "Keeps 3 days boxed"] }
  },
  {
    id: "cookie-single", cat: "cookies", img: "cookie-single", price: 20,
    ar: { name: "كوكيز بالزبدة", desc: "كوكيز زبدة بسيط بسكر بنّي ورشة ملح، من غير شوكولاتة." },
    en: { name: "Butter cookie", desc: "A plain butter cookie with brown sugar and a pinch of salt, no chocolate at all." },
    meta: { ar: ["القطعة", "تتخزن ٣ أيام"], en: ["Per piece", "Keeps 3 days"] }
  },
  {
    id: "cinnamon-roll", cat: "cookies", img: "cinnamon-roll", price: 45,
    ar: { name: "سينامون رول", desc: "لفة قرفة بحشو قرفة وسكر بنّي وتغليف كريمي خفيف." },
    en: { name: "Cinnamon roll", desc: "Cinnamon swirl with a brown sugar filling and a thin cream glaze." },
    meta: { ar: ["يكفي ١", "الأحسن يتسخّن ٢٠ ثانية"], en: ["Serves 1", "Best warmed 20 seconds"] }
  },
  {
    id: "box-gift", cat: "boxes", img: "box-gift", price: 260, best: true,
    ar: { name: "بوكس هدية مشكّل", desc: "بوكس كرتون بلون المحل فيه دونتس وكوكيز وسينامون، يتغلف بشريطة وبتتكتب عليه كارت إهداء." },
    en: { name: "Mixed gift box", desc: "A kraft box in the shop colours with donuts, cookies and a cinnamon roll, ribboned, with a gift card written for you." },
    meta: { ar: ["٩ قطع", "كارت إهداء مجاني", "تغليف هدية"], en: ["9 pieces", "Free gift card", "Gift wrapped"] }
  },
  {
    id: "box-macaron", cat: "boxes", img: "box-macaron", price: 185,
    ar: { name: "بوكس ماكارون (٩)", desc: "تسع حبات ماكارون بنكهات مختلفة، قشرة ناعمة وحشو كريمي." },
    en: { name: "Macaron box (9)", desc: "Nine macarons in mixed flavours, smooth shells and a creamy filling." },
    meta: { ar: ["٩ قطع", "فيه لوز وبيض", "الأحسن يتاكل في نفس اليوم"], en: ["9 pieces", "Contains almond and egg", "Best eaten the same day"] }
  },
  {
    id: "box-sweets", cat: "boxes", img: "box-sweets", price: 320,
    ar: { name: "بوكس حلويات مشكّل", desc: "تشكيلة من الحلويات الشرقية والغربية في علبة واحدة، للزيارات والمناسبات." },
    en: { name: "Assorted sweets box", desc: "Oriental and Western sweets together in one box, for visits and occasions." },
    meta: { ar: ["١٢ قطعة", "فيه مكسرات وألبان"], en: ["12 pieces", "Contains nuts and dairy"] }
  }
];

/* نصوص الواجهة */
const I18N = {
  ar: {
    "nav.home": "الرئيسية", "nav.products": "المنيو", "nav.about": "من نحن", "nav.contact": "تواصل معنا",
    "nav.order": "اطلب على واتساب", "nav.menu": "القائمة", "cart.title": "طلبك", "cart.empty": "السلة فاضية لسه",
    "cart.emptyHint": "اختار حاجة من المنيو وأنا هجهّزها", "cart.subtotal": "الإجمالي", "cart.checkout": "كمّل الطلب على واتساب",
    "cart.note": "الطلب بيوصلنا على واتساب، والدفع عند الاستلام أو تحويل.", "cart.remove": "شيل",
    "hero.kicker": "فرن أسيوط · من ٢٠١٦", "hero.title1": "حلويات تتعمل النهارده", "hero.title2": "وتخلص النهارده",
    "hero.text": "دونتس وكب كيك وكيك وحلويات شرقية، بتتعمل في فرننا الصبح وبتتسلّم في نفس اليوم. مفيش حاجة بتنام ليلة.",
    "hero.cta": "شوف المنيو", "hero.cta2": "اطلب على واتساب", "hero.badge": "طازة كل يوم",
    "cats.title": "اختار من إيه", "cats.sub": "ستة أقسام، كل واحد بيتعمل في وقته",
    "best.title": "الأكثر طلباً", "best.sub": "اللي الناس بترجعله كل أسبوع", "best.all": "شوف المنيو كله",
    "box.title": "اعمل بوكسك", "box.text": "اختار ٦ أو ١٢ قطعة من أي قسم، والسعر بيتحدّث معاك. البوكس بيتغلف ويوصلك بعنوانك في أسيوط.",
    "box.size6": "بوكس ٦", "box.size12": "بوكس ١٢", "box.picked": "اخترت", "box.total": "الإجمالي",
    "box.cta": "اطلب البوكس على واتساب", "box.hint": "دوس على أي حاجة تضيفها للبوكس", "box.clear": "فضّي البوكس",
    "story.title": "بنعمل حاجة واحدة كل يوم", "story.text": "من ٢٠١٦ وإحنا بنعمل الحلويات في نفس الفرن، بنفس الطريقة، وبالكمية اللي تخلص في يومها. مش بنعمل مخزون ومش بنبيع حاجة من إمبارح.",
    "story.cta": "اعرف حكايتنا",
    "perk1": "توصيل في أسيوط خلال ساعة", "perk2": "الطلب بيوصلك على واتساب", "perk3": "تورتات بالحجز قبلها ٤٨ ساعة",
    "visit.title": "تعالى خد حاجتك بنفسك", "visit.text": "المحل مفتوح كل يوم من ١١ الصبح لـ ١١ بالليل، والعربيات بتوصل لحد باب البيت.",
    "visit.hours": "المواعيد", "visit.address": "العنوان", "visit.map": "افتح الموقع على الخريطة", "visit.call": "اتصل بينا",
    "menu.title": "المنيو", "menu.text": "كل حاجة بتتعمل في نفس اليوم. الأسعار بالجنيه المصري.",
    "menu.all": "الكل", "menu.search": "دوّر على حاجة…", "menu.sort": "ترتيب", "menu.sortDefault": "الأكثر طلباً",
    "menu.sortLow": "الأرخص الأول", "menu.sortHigh": "الأغلى الأول", "menu.count": "حاجة معروضة",
    "menu.none": "مفيش نتائج بالاسم ده", "menu.noneHint": "جرّب كلمة تانية أو اختار قسم تاني",
    "card.add": "أضف للسلة", "card.added": "اتضاف", "card.details": "التفاصيل",
    "prod.back": "رجوع للمنيو", "prod.qty": "الكمية", "prod.add": "أضف للسلة", "prod.order": "اطلبه على واتساب",
    "prod.info": "معلومات", "prod.related": "ممكن يعجبك كمان", "prod.delivery": "التوصيل داخل أسيوط خلال ساعة، والطلب بيوصلك على واتساب.",
    "about.title": "من نحن", "about.lead": "فرن صغير في أسيوط، بيشتغل كل يوم من الصبح، وبيبيع كل اللي عمله في نفس اليوم.",
    "about.p1": "بدأنا سنة ٢٠١٦ بمقاس واحد من الكيك وطريقة واحدة في الفرن. الطلب كبر، بس الطريقة ما اتغيرتش: بنعجن الصبح، بنخبز على دفعات، وبنوقف لما الكمية تخلص بدل ما نعمل زيادة ونبيعها تاني يوم.",
    "about.p2": "كل حاجة في المحل بتتعمل بإيدين، من عجين الدونتس للحشو للكريمة. مفيش خليط جاهز ولا حلويات بتوصلنا مجمّدة. عشان كده الأصناف اللي بنعلنها بتخلص، وبنقولك خلصت بدل ما نبيعك حاجة أقل.",
    "about.quote": "الحلو اللي بيتاكل في يومه غير الحلو اللي بيستنى.",
    "about.timeline": "الحكاية بالسنين", "about.t2016": "فرن صغير في شارع الجمهورية بمقاس واحد من الكيك.",
    "about.t2019": "أول بوكس دونتس، وأول توصيل لعمارة كاملة في يوم واحد.",
    "about.t2023": "قسم الحلويات الشرقية، وبقلاوة بالفستق بتتعمل بالسمنة الحقيقية.",
    "about.t2026": "الطلب بقى على واتساب، والبوكسات بتتغلف في المحل قبل ما تخرج.",
    "about.values": "اللي بنمشي عليه", "about.v1": "بنعمل كل يوم بكمية", "about.v1t": "مش بنعمل مخزون. اللي خلص خلص، وبنقولك.",
    "about.v2": "مكوّنات مش بدائل", "about.v2t": "زبدة وسمنة حقيقية، وشوكولاتة بتتاكل لوحدها.",
    "about.v3": "التغليف جزء من الشغل", "about.v3t": "كل بوكس بيتقفل ويتغلف قبل ما يخرج من المحل.",
    "contact.title": "تواصل معنا", "contact.text": "أسرع طريق للطلب على واتساب. ولو عايز تحجز تورتة، اكتب المقاس والتاريخ وأحنا نرد.",
    "contact.wa": "واتساب", "contact.waSub": "أسرع طريقة للطلب", "contact.phone": "التليفون", "contact.email": "الإيميل",
    "contact.formTitle": "ابعتلنا رسالة", "contact.name": "اسمك", "contact.yourPhone": "رقمك", "contact.type": "نوع الطلب",
    "contact.typeOrder": "طلب", "contact.typeCake": "حجز تورتة", "contact.typeOther": "استفسار", "contact.msg": "اكتب طلبك",
    "contact.send": "ابعت على واتساب", "contact.formNote": "الرسالة بتفتح في واتساب على طول، مش بتتحفظ في الموقع.",
    "contact.hours": "المواعيد", "contact.social": "تابعنا",
    "footer.tagline": "حلويات طازة من فرننا في أسيوط", "footer.links": "روابط", "footer.contact": "تواصل",
    "footer.rights": "كل الحقوق محفوظة", "footer.built": "تصميم وتطوير",
    "lang.aria": "تغيير اللغة", "cart.aria": "السلة", "menu.aria": "القائمة",
    "brand.name": "لُقمة", "contact.addr": "شارع الجمهورية، أسيوط", "contact.hoursVal": "كل يوم من ١١ ص لـ ١١ م"
  },
  en: {
    "nav.home": "Home", "nav.products": "Menu", "nav.about": "About", "nav.contact": "Contact",
    "nav.order": "Order on WhatsApp", "nav.menu": "Menu", "cart.title": "Your order", "cart.empty": "Your box is empty",
    "cart.emptyHint": "Pick something from the menu and we will make it", "cart.subtotal": "Total", "cart.checkout": "Send the order on WhatsApp",
    "cart.note": "The order lands on WhatsApp. Pay on delivery or by transfer.", "cart.remove": "Remove",
    "hero.kicker": "Assiut bakery · since 2016", "hero.title1": "Made this morning", "hero.title2": "gone this evening",
    "hero.text": "Donuts, cupcakes, cakes and oriental sweets, baked in our oven in the morning and handed over the same day. Nothing here sleeps overnight.",
    "hero.cta": "See the menu", "hero.cta2": "Order on WhatsApp", "hero.badge": "Fresh daily",
    "cats.title": "Pick a counter", "cats.sub": "Six sections, each made at its own time",
    "best.title": "Most ordered", "best.sub": "What people come back for every week", "best.all": "See the whole menu",
    "box.title": "Build your box", "box.text": "Pick 6 or 12 pieces from any section and the price follows. We wrap the box and deliver it in Assiut.",
    "box.size6": "Box of 6", "box.size12": "Box of 12", "box.picked": "Picked", "box.total": "Total",
    "box.cta": "Order the box on WhatsApp", "box.hint": "Tap anything to add it to the box", "box.clear": "Empty the box",
    "story.title": "We make one thing, every day", "story.text": "Since 2016 we have baked in the same oven, the same way, in the quantity that sells out that day. No stock, and nothing from yesterday.",
    "story.cta": "Read our story",
    "perk1": "Assiut delivery within the hour", "perk2": "Your order lands on WhatsApp", "perk3": "Cakes on 48 hours notice",
    "visit.title": "Come and get it yourself", "visit.text": "The shop is open daily from 11am to 11pm, and delivery reaches your door.",
    "visit.hours": "Hours", "visit.address": "Address", "visit.map": "Open the location on the map", "visit.call": "Call us",
    "menu.title": "The menu", "menu.text": "Everything is made the same day. Prices in Egyptian pounds.",
    "menu.all": "All", "menu.search": "Search for something…", "menu.sort": "Sort", "menu.sortDefault": "Most ordered",
    "menu.sortLow": "Cheapest first", "menu.sortHigh": "Most expensive first", "menu.count": "items",
    "menu.none": "Nothing matches that", "menu.noneHint": "Try another word or another section",
    "card.add": "Add to cart", "card.added": "Added", "card.details": "Details",
    "prod.back": "Back to the menu", "prod.qty": "Quantity", "prod.add": "Add to cart", "prod.order": "Order it on WhatsApp",
    "prod.info": "Good to know", "prod.related": "You may also like", "prod.delivery": "Delivery inside Assiut within the hour. The order lands on WhatsApp.",
    "about.title": "About us", "about.lead": "A small oven in Assiut, working every morning, selling only what it baked that day.",
    "about.p1": "We started in 2016 with one cake size and one way of baking. The orders grew; the method did not. We mix in the morning, bake in batches, and stop when the batch is gone instead of baking more and selling it tomorrow.",
    "about.p2": "Everything in the shop is made by hand, from the donut dough to the fillings and the cream. No ready-made mixes, nothing arrives frozen. That is why the list runs out, and why we tell you it ran out instead of selling you something less.",
    "about.quote": "A sweet eaten on the day it is made is not the same sweet as one that waited.",
    "about.timeline": "The years", "about.t2016": "A small oven on Gomhoreya Street, one cake size.",
    "about.t2019": "The first donut box, and the first full building delivered in a day.",
    "about.t2023": "The oriental counter, and pistachio baklava made with real ghee.",
    "about.t2026": "Orders move on WhatsApp, and every box is wrapped in the shop before it leaves.",
    "about.values": "What we hold to", "about.v1": "We bake a day's worth", "about.v1t": "No stock. When it is gone it is gone, and we say so.",
    "about.v2": "Ingredients, not substitutes", "about.v2t": "Real butter and ghee, chocolate that tastes of chocolate.",
    "about.v3": "The wrapping is part of it", "about.v3t": "Every box is closed and wrapped before it leaves the shop.",
    "contact.title": "Contact", "contact.text": "WhatsApp is the fastest way to order. For a cake, send the size and the date and we will answer.",
    "contact.wa": "WhatsApp", "contact.waSub": "Fastest way to order", "contact.phone": "Phone", "contact.email": "Email",
    "contact.formTitle": "Send us a message", "contact.name": "Your name", "contact.yourPhone": "Your number", "contact.type": "What is it about",
    "contact.typeOrder": "Order", "contact.typeCake": "Cake booking", "contact.typeOther": "Question", "contact.msg": "Write your message",
    "contact.send": "Send on WhatsApp", "contact.formNote": "The message opens in WhatsApp straight away. Nothing is stored on the site.",
    "contact.hours": "Hours", "contact.social": "Follow",
    "footer.tagline": "Fresh sweets from our oven in Assiut", "footer.links": "Pages", "footer.contact": "Contact",
    "footer.rights": "All rights reserved", "footer.built": "Design and build",
    "lang.aria": "Switch language", "cart.aria": "Cart", "menu.aria": "Menu",
    "brand.name": "Loqma", "contact.addr": "Gomhoreya St, Assiut", "contact.hoursVal": "Daily, 11am – 11pm"
  }
};
