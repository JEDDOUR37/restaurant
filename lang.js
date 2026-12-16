/* ============================================================
   lang.js — traduction automatique FR / EN / AR (bla ma tbddl l'HTML)
   - Kay9ra l'lugha men ?lang=ar wla men localStorage "lang"
   - Kaytarjm kol nass francais li kayban f l'page (7ta li kaytsawb b JS)
   - Kaydir wa7ed sélecteur dyal langue tay9er (fo9 limn) otomatikiyan
   - Bach tzid tarjama: zid stter f DICT (l'clé = nass francais bzbt)
   ============================================================ */
(function () {
  const LANG_KEY = "lang";
  const OK = ["fr", "en", "ar"];
  let lang = new URLSearchParams(location.search).get("lang");
  try { if (!OK.includes(lang)) lang = localStorage.getItem(LANG_KEY); } catch (e) {}
  if (!OK.includes(lang)) lang = "fr";
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}

  /* ---------- DICTIONNAIRE : "français": ["English", "العربية"] ---------- */
  const T = {
    // menu / navigation
    "Intro": ["Intro", "الرئيسية"],
    "Carte & commande": ["Menu & order", "القائمة والطلب"],
    "Réservation": ["Reservation", "الحجز"],
    "Contact": ["Contact", "اتصل بنا"],
    "Panier (": ["Cart (", "السلة ("],
    "Panier": ["Cart", "السلة"],
    "8 cuisines du monde, une seule table.": ["8 world cuisines, one table.", "8 مطابخ من العالم على مائدة واحدة."],
    "Voir le menu": ["See the menu", "شاهد القائمة"],
    "La carte": ["The menu", "القائمة"],
    // réservation
    "Réservation de table": ["Table reservation", "حجز طاولة"],
    "Votre nom": ["Your name", "الاسم"],
    "Téléphone": ["Phone", "الهاتف"],
    "Adresse de livraison": ["Delivery address", "عنوان التوصيل"],
    "1 personne": ["1 person", "شخص واحد"], "2 personnes": ["2 people", "شخصان"],
    "3 personnes": ["3 people", "3 أشخاص"], "4 personnes": ["4 people", "4 أشخاص"],
    "5 personnes": ["5 people", "5 أشخاص"], "6 personnes": ["6 people", "6 أشخاص"],
    "8 personnes": ["8 people", "8 أشخاص"],
    "Occasion (optionnel)": ["Occasion (optional)", "المناسبة (اختياري)"],
    "Anniversaire": ["Birthday", "عيد ميلاد"], "Dîner romantique": ["Romantic dinner", "عشاء رومانسي"],
    "Fiançailles": ["Engagement", "خطوبة"], "Famille": ["Family", "عائلة"], "Business": ["Business", "عمل"],
    "Réserver": ["Book", "احجز"],
    "Gâteau d'anniversaire offert + décoration de table!": ["Free birthday cake + table decoration!", "كعكة عيد ميلاد مجانية + تزيين الطاولة!"],
    "Table décorée avec bougies": ["Table decorated with candles", "طاولة مزينة بالشموع"],
    "Dessert offert pour célébrer": ["Free dessert to celebrate", "حلوى مجانية للاحتفال"],
    "Nous préparons une grande table pour vous": ["We will prepare a large table for you", "سنجهز لكم طاولة كبيرة"],
    "Table calme, loin du bruit": ["Quiet table, away from the noise", "طاولة هادئة بعيدة عن الضجيج"],
    // footer
    "à modifier": ["to edit", "قابلة للتعديل"], "à ajouter": ["to be added", "سيُضاف"],
    // panier
    "Code promo": ["Promo code", "رمز الخصم"],
    "Sous-total": ["Subtotal", "المجموع الفرعي"], "Réduction": ["Discount", "التخفيض"], "Total": ["Total", "المجموع"],
    "Commander sur WhatsApp": ["Order on WhatsApp", "اطلب عبر واتساب"],
    "Votre panier est vide": ["Your cart is empty", "السلة فارغة"],
    "Ajoutez d'abord un plat au panier.": ["Add a dish to your cart first.", "أضف طبقًا إلى السلة أولاً."],
    "Code invalide": ["Invalid code", "رمز غير صالح"],
    // carte
    "Maroc": ["Morocco", "المغرب"], "Italie": ["Italy", "إيطاليا"], "France": ["France", "فرنسا"], "Chine": ["China", "الصين"],
    "Japon": ["Japan", "اليابان"], "Turquie": ["Turkey", "تركيا"], "Inde": ["India", "الهند"], "Mexique": ["Mexico", "المكسيك"],
    "La table des mille et une saveurs": ["The table of a thousand and one flavors", "مائدة ألف نكهة ونكهة"],
    "La dolce vita dans l'assiette": ["La dolce vita on your plate", "الحياة الحلوة في الطبق"],
    "L'art de la grande cuisine": ["The art of fine cooking", "فن المطبخ الراقي"],
    "Mille ans de saveurs": ["A thousand years of flavors", "ألف عام من النكهات"],
    "La précision du goût": ["The precision of taste", "دقة المذاق"],
    "Entre Orient et Occident": ["Between East and West", "بين الشرق والغرب"],
    "Un festival d'épices": ["A festival of spices", "مهرجان من التوابل"],
    "Fiesta dans l'assiette": ["Fiesta on a plate", "حفلة في الطبق"],
    "Chef célèbre": ["Famous chef", "شيف مشهور"],
    "Ajouter": ["Add", "أضف"], "Histoire": ["The story", "القصة"],
    "Photo : Wikimedia Commons": ["Photo: Wikimedia Commons", "صورة: ويكيميديا كومنز"],
    // boissons
    "Boissons typiques": ["Typical drinks", "مشروبات تقليدية"], "Boissons classiques": ["Soft drinks", "مشروبات غازية"],
    "Jus": ["Juices", "عصائر"],
    // allergènes
    "gluten": ["gluten", "الغلوتين"], "lait": ["milk", "الحليب"], "œufs": ["eggs", "البيض"], "poisson": ["fish", "السمك"],
    "fruits à coque": ["tree nuts", "المكسرات"], "arachides": ["peanuts", "الفول السوداني"], "soja": ["soy", "الصويا"],
    "crustacés": ["shellfish", "القشريات"], "sésame": ["sesame", "السمسم"], "céleri": ["celery", "الكرفس"]
  };
  const L = { en: 0, ar: 1 };

  /* ---------- phrases avec variables ---------- */
  const P = [
    [/^Horaires : (.*)$/, (r, t) => ({ en: "Hours: ", ar: "أوقات العمل: " })[lang] + r[1].replace("(à modifier)", "(" + T["à modifier"][L[lang]] + ")")],
    [/^Adresse : (.*)$/, (r, t) => ({ en: "Address: ", ar: "العنوان: " })[lang] + inner(r[1], t)],
    [/^Téléphone : (.*)$/, (r, t) => ({ en: "Phone: ", ar: "الهاتف: " })[lang] + inner(r[1], t)],
    [/^Contient: (.*)$/, (r, t) => ({ en: "Contains: ", ar: "يحتوي على: " })[lang] + inner(r[1], t)],
    [/^(\S+) Code appliqué: (.*)$/, (r) => r[1] + " " + ({ en: "Code applied: ", ar: "تم تطبيق الرمز: " })[lang] + r[2]],
    [/^Merci (.*) ! Commande #(\d+) \((.*)\)\. Terminez sur WhatsApp\.$/, (r) =>
      ({ en: `Thank you ${r[1]}! Order #${r[2]} (${r[3]}). Finish it on WhatsApp.`,
         ar: `شكرًا ${r[1]}! الطلب #${r[2]} (${r[3]}). أكمل الطلب عبر واتساب.` })[lang]],
    [/^Merci (.*) ! Table pour (.*) le (.*) à (.*) enregistrée ✅\s*(.*)$/, (r, t) =>
      ({ en: `Thank you ${r[1]}! Table for ${inner(r[2], t)} on ${r[3]} at ${r[4]} saved ✅ ${inner(r[5], t)}`,
         ar: `شكرًا ${r[1]}! تم تسجيل طاولة لـ ${inner(r[2], t)} يوم ${r[3]} الساعة ${r[4]} ✅ ${inner(r[5], t)}` })[lang]]
  ];
  function inner(s, t) { return t(s); }

  /* ---------- PLATS, CHOIX (types), DESCRIPTIONS, HISTOIRES, BOISSONS ---------- */
  Object.assign(T, {
    "Réserver une table": ["Book a table", "احجز طاولة"],
    // pub
    "Notre équipe vous accueille": ["Our team welcomes you", "فريقنا في استقبالكم"],
    "Des plats faits maison, servis avec le sourire.": ["Homemade dishes, served with a smile.", "أطباق منزلية تُقدَّم بابتسامة."],
    "Moments entre amis": ["Moments with friends", "لحظات مع الأصدقاء"],
    "Réservez votre table pour 8 cuisines du monde.": ["Book your table for 8 world cuisines.", "احجز طاولتك لـ 8 مطابخ من العالم."],
    "Livraison rapide": ["Fast delivery", "توصيل سريع"],
    "Commandez sur WhatsApp en 2 minutes.": ["Order on WhatsApp in 2 minutes.", "اطلب عبر واتساب في دقيقتين."],
    // noms des plats
    "Tajine": ["Tagine", "طاجين"], "Couscous": ["Couscous", "كسكس"], "Pastilla": ["Pastilla", "بسطيلة"],
    "Harira": ["Harira", "حريرة"], "Tanjia marrakchia": ["Marrakech tanjia", "طنجية مراكشية"], "Rfissa": ["Rfissa", "رفيسة"],
    "Pizza": ["Pizza", "بيتزا"], "Lasagnes": ["Lasagna", "لازانيا"], "Spaghetti": ["Spaghetti", "سباغيتي"], "Tiramisu": ["Tiramisu", "تيراميسو"],
    "Coq au vin": ["Coq au vin", "ديك بالنبيذ"], "Ratatouille": ["Ratatouille", "راتاتوي"], "Soupe à l'oignon": ["Onion soup", "حساء البصل"], "Crêpes": ["Crêpes", "كريب"],
    "Canard laqué": ["Peking duck", "بط مشوي على الطريقة الصينية"], "Dim Sum": ["Dim Sum", "ديم سام"], "Nouilles sautées": ["Stir-fried noodles", "نودلز مقلية"], "Kung Pao": ["Kung Pao", "كونغ باو"],
    "Sushi": ["Sushi", "سوشي"], "Ramen": ["Ramen", "رامين"], "Tempura": ["Tempura", "تمبورا"], "Takoyaki": ["Takoyaki", "تاكوياكي"],
    "Kebab": ["Kebab", "كباب"], "Pide": ["Pide", "بيدي"], "Lahmacun": ["Lahmacun", "لحم بعجين"], "Baklava": ["Baklava", "بقلاوة"],
    "Curry": ["Curry", "كاري"], "Biryani": ["Biryani", "برياني"], "Naan": ["Naan", "نان"], "Samosas": ["Samosas", "سمبوسة"],
    "Tacos": ["Tacos", "تاكو"], "Burrito": ["Burrito", "بوريتو"], "Guacamole": ["Guacamole", "غواكامولي"], "Quesadilla": ["Quesadilla", "كيساديا"],

    // choix (variantes)
    "Agneau aux pruneaux": ["Lamb with prunes", "لحم الضأن بالبرقوق"],
    "Poulet, olives et citron confit": ["Chicken, olives and preserved lemon", "دجاج بالزيتون والليمون المصبّر"],
    "Kefta aux œufs": ["Kefta with eggs", "كفتة بالبيض"],
    "Légumes": ["Vegetables", "خضار"], "Royal": ["Royal", "ملكي"], "Agneau": ["Lamb", "ضأن"], "Poulet": ["Chicken", "دجاج"],
    "Sept légumes": ["Seven vegetables", "سبع خضار"], "Viande": ["Meat", "لحم"], "Pigeon": ["Pigeon", "حمام"],
    "Fruits de mer": ["Seafood", "مأكولات بحرية"], "Bœuf": ["Beef", "لحم البقر"],
    "Margherita": ["Margherita", "مارغريتا"], "Pepperoni (bœuf)": ["Pepperoni (beef)", "بيبروني (لحم البقر)"],
    "Quatre fromages": ["Four cheeses", "أربعة أجبان"], "Végétarienne": ["Vegetarian", "نباتية"],
    "Carbonara (volaille fumée)": ["Carbonara (smoked poultry)", "كاربونارا (دجاج مدخن)"],
    "Bolognaise": ["Bolognese", "بولونيز"], "Arrabbiata": ["Arrabbiata", "أرابياتا"],
    "Suzette": ["Suzette", "سوزيت"], "Sucre": ["Sugar", "سكر"], "Chocolat": ["Chocolate", "شوكولاتة"], "Confiture": ["Jam", "مربى"],
    "Crevettes": ["Shrimp", "جمبري"], "Saumon": ["Salmon", "سلمون"], "Thon": ["Tuna", "تونة"], "Crevette": ["Shrimp", "جمبري"],
    "Assortiment": ["Assortment", "تشكيلة"], "Shoyu (poulet)": ["Shoyu (chicken)", "شويو (دجاج)"], "Miso": ["Miso", "ميسو"],
    "Piquant (poulet)": ["Spicy (chicken)", "حار (دجاج)"], "Mixte": ["Mixed", "مشكّل"], "Fromage": ["Cheese", "جبن"],
    "Pistache": ["Pistachio", "فستق"], "Noix": ["Walnut", "جوز"],
    "Poulet tikka masala": ["Chicken tikka masala", "دجاج تيكا ماسالا"], "Agneau rogan josh": ["Lamb rogan josh", "ضأن روغان جوش"],
    "Paneer": ["Paneer", "بانير"], "Nature": ["Plain", "عادي"], "Ail": ["Garlic", "ثوم"],
    "Végétarien": ["Vegetarian", "نباتي"], "Champignons": ["Mushrooms", "فطر"],

    // descriptions
    "Mijoté lentement dans son plat en terre cuite. Choisis ta recette.": ["Slow-cooked in its clay pot. Choose your recipe.", "مطبوخ ببطء في إناء فخاري. اختر وصفتك."],
    "Semoule vapeur et légumes de saison. Choisis ta garniture.": ["Steamed semolina and seasonal vegetables. Choose your topping.", "سميد مطهو بالبخار وخضار الموسم. اختر إضافتك."],
    "Feuilles de warqa croustillantes, amandes et cannelle. Choisis ta garniture.": ["Crispy warqa pastry, almonds and cinnamon. Choose your filling.", "ورق الوارقة المقرمش واللوز والقرفة. اختر حشوتك."],
    "Soupe de tomates, lentilles et pois chiches parfumée à la coriandre, servie avec des dattes.": ["Tomato, lentil and chickpea soup scented with coriander, served with dates.", "حساء الطماطم والعدس والحمص بنكهة الكزبرة، يقدَّم مع التمر."],
    "Viande de bœuf confite des heures dans une jarre en terre, ail, cumin et citron confit.": ["Beef slow-cooked for hours in a clay jar, with garlic, cumin and preserved lemon.", "لحم بقري مطهو لساعات في جرة فخارية مع الثوم والكمون والليمون المصبّر."],
    "Poulet fermier, lentilles et fenugrec sur des morceaux de msemen émiettés.": ["Free-range chicken, lentils and fenugreek over shredded msemen.", "دجاج بلدي وعدس وحلبة فوق قطع المسمن المفتّت."],
    "Pâte fine, sauce tomate et mozzarella. Choisis ta pizza.": ["Thin crust, tomato sauce and mozzarella. Choose your pizza.", "عجينة رقيقة وصلصة الطماطم والموزاريلا. اختر بيتزاك."],
    "Bolognaise maison et béchamel gratinée.": ["Homemade bolognese and baked béchamel.", "بولونيز منزلي وبشاميل مُحمَّر في الفرن."],
    "Pâtes al dente. Choisis ta sauce.": ["Al dente pasta. Choose your sauce.", "معكرونة مطهوة بإتقان. اختر صلصتك."],
    "Mascarpone, café et cacao.": ["Mascarpone, coffee and cocoa.", "ماسكاربوني وقهوة وكاكاو."],
    "Poulet mijoté au vin rouge.": ["Chicken simmered in red wine.", "دجاج مطهو ببطء في النبيذ الأحمر."],
    "Légumes du soleil confits.": ["Slow-cooked sun-ripened vegetables.", "خضار مشمسة مطهوة ببطء."],
    "Gratinée au fromage.": ["Topped with melted cheese.", "مغطّاة بالجبن المذاب."],
    "Fines crêpes faites minute. Choisis ta garniture.": ["Thin crêpes made to order. Choose your filling.", "كريب رقيق يُحضَّر عند الطلب. اختر حشوتك."],
    "Peau croustillante, crêpes et sauce hoisin.": ["Crispy skin, pancakes and hoisin sauce.", "جلد مقرمش مع فطائر رقيقة وصلصة الهويسن."],
    "Raviolis vapeur assortis.": ["Assorted steamed dumplings.", "فطائر محشوة متنوعة مطهوة بالبخار."],
    "Légumes, œuf et sauce soja.": ["Vegetables, egg and soy sauce.", "خضار وبيض وصلصة الصويا."],
    "Piquant, cacahuètes grillées. Choisis ta viande.": ["Spicy, with roasted peanuts. Choose your meat.", "حار مع فول سوداني محمّص. اختر لحمك."],
    "Riz vinaigré et poisson frais. Choisis ton poisson.": ["Vinegared rice and fresh fish. Choose your fish.", "أرز بالخل وسمك طازج. اختر سمكك."],
    "Bouillon riche, nouilles et œuf mariné. Choisis ton bouillon.": ["Rich broth, noodles and marinated egg. Choose your broth.", "مرق غني ونودلز وبيض متبّل. اختر مرقك."],
    "Légumes et crevettes croustillants.": ["Crispy vegetables and shrimp.", "خضار وجمبري مقرمش."],
    "Boulettes de poulpe grillées.": ["Grilled octopus balls.", "كرات الأخطبوط المشوية."],
    "Grillé, servi avec pain et yaourt. Choisis ta viande.": ["Grilled, served with bread and yogurt. Choose your meat.", "مشوي يُقدَّم مع الخبز واللبن. اختر لحمك."],
    "Pain en bateau garni.": ["Boat-shaped bread with toppings.", "خبز على شكل قارب محشو."],
    "Pizza turque fine à la viande.": ["Thin Turkish pizza with minced meat.", "بيتزا تركية رقيقة باللحم المفروم."],
    "Pistaches et miel.": ["Pistachios and honey.", "فستق وعسل."],
    "Sauce crémeuse aux épices. Choisis ton curry.": ["Creamy spiced sauce. Choose your curry.", "صلصة كريمية بالتوابل. اختر الكاري."],
    "Riz basmati parfumé au poulet.": ["Fragrant basmati rice with chicken.", "أرز بسمتي عطري بالدجاج."],
    "Pain cuit au tandoor. Choisis ton naan.": ["Bread baked in the tandoor. Choose your naan.", "خبز مخبوز في التنور. اختر نانك."],
    "Légumes épicés, croustillants.": ["Spiced, crispy vegetables.", "خضار متبّلة ومقرمشة."],
    "Tortillas de maïs, coriandre et oignon. Choisis ta garniture.": ["Corn tortillas, cilantro and onion. Choose your filling.", "تورتيلا الذرة مع الكزبرة والبصل. اختر حشوتك."],
    "Riz, haricots, poulet et fromage.": ["Rice, beans, chicken and cheese.", "أرز وفاصوليا ودجاج وجبن."],
    "Avocat frais et totopos.": ["Fresh avocado and totopos.", "أفوكادو طازج مع رقائق التورتيلا."],
    "Tortilla fondante au fromage.": ["Melting cheese tortilla.", "تورتيلا بالجبن الذائب."],

    // histoires (L9issa)
    "Le tajine porte le nom du plat en terre cuite à couvercle conique dans lequel il cuit. Cette forme garde la vapeur et laisse la viande mijoter doucement dans son propre jus. Le mariage sucré-salé de l'agneau et des pruneaux est un grand classique des repas de fête et des tables d'invités.":
      ["The tagine is named after the clay dish with a conical lid in which it cooks. This shape traps the steam and lets the meat simmer gently in its own juices. The sweet-and-savory pairing of lamb and prunes is a great classic of festive meals and guest tables.",
       "يحمل الطاجين اسم الإناء الفخاري ذي الغطاء المخروطي الذي يُطهى فيه. هذا الشكل يحبس البخار ويترك اللحم ينضج ببطء في عصارته. والجمع بين الحلو والمالح في لحم الضأن مع البرقوق من أشهر أطباق الولائم وموائد الضيوف."],
    "Le couscous est né chez les Imazighen (Berbères) d'Afrique du Nord il y a des siècles. Au Maroc, on le sert traditionnellement le vendredi, en famille, et pour les grandes occasions. En 2020, le savoir-faire du couscous a été inscrit au patrimoine culturel immatériel de l'UNESCO par le Maroc, l'Algérie, la Mauritanie et la Tunisie.":
      ["Couscous was born centuries ago among the Imazighen (Berbers) of North Africa. In Morocco it is traditionally served on Fridays, with family, and on big occasions. In 2020, the know-how of couscous was inscribed on UNESCO's Intangible Cultural Heritage list by Morocco, Algeria, Mauritania and Tunisia.",
       "وُلد الكسكس عند الأمازيغ في شمال إفريقيا منذ قرون. وفي المغرب يُقدَّم تقليديًا يوم الجمعة مع العائلة وفي المناسبات الكبرى. وفي سنة 2020 سُجّلت مهارات الكسكس في قائمة اليونسكو للتراث الثقافي غير المادي من طرف المغرب والجزائر وموريتانيا وتونس."],
    "La pastilla est une spécialité raffinée de la cuisine marocaine, souvent associée à Fès et à l'héritage andalou. On la prépare traditionnellement avec du pigeon, aujourd'hui souvent avec du poulet. Sa surprise : le sucre et la cannelle saupoudrés sur une garniture salée.":
      ["Pastilla is a refined specialty of Moroccan cuisine, often associated with Fez and the Andalusian heritage. It is traditionally made with pigeon, today often with chicken. Its surprise: sugar and cinnamon sprinkled over a savory filling.",
       "البسطيلة تخصص راقٍ من المطبخ المغربي، ترتبط غالبًا بفاس والتراث الأندلسي. تُحضَّر تقليديًا بالحمام، واليوم غالبًا بالدجاج. مفاجأتها: السكر والقرفة المرشوشان فوق حشوة مالحة."],
    "Le mot harira vient d'un mot arabe qui signifie « soie », à cause de la texture veloutée de la soupe. C'est le plat qui rompt le jeûne au coucher du soleil pendant le Ramadan, accompagné de dattes et de chebakia.":
      ["The word harira comes from an Arabic word meaning “silk”, because of the soup's velvety texture. It is the dish that breaks the fast at sunset during Ramadan, served with dates and chebakia.",
       "كلمة حريرة مشتقة من كلمة عربية تعني «الحرير» بسبب قوام الحساء الناعم. وهي الطبق الذي يُفطَر عليه عند غروب الشمس في رمضان، مع التمر والشباكية."],
    "La tanjia est la spécialité de Marrakech. Elle cuit dans une jarre en terre que l'on dépose dans les braises du four du hammam. On la présente souvent comme le plat des hommes, préparé entre amis pour un déjeuner.":
      ["Tanjia is the specialty of Marrakech. It cooks in a clay jar placed in the embers of the hammam's furnace. It is often described as the men's dish, prepared among friends for lunch.",
       "الطنجية تخصص مراكش. تُطهى في جرة فخارية توضع في جمر فرن الحمّام. وتُقدَّم غالبًا على أنها طبق الرجال، يُحضَّر بين الأصدقاء لوجبة الغداء."],
    "La rfissa est un plat de fête généreux, servi aux grandes occasions. On l'offre aussi aux jeunes mamans après la naissance, pour leur donner des forces.":
      ["Rfissa is a generous festive dish, served on big occasions. It is also offered to new mothers after childbirth, to give them strength.",
       "الرفيسة طبق احتفالي سخي يُقدَّم في المناسبات الكبرى. ويُقدَّم أيضًا للأمهات بعد الولادة ليستعدن قوتهن."],

    // boissons
    "Thé à la menthe": ["Mint tea", "أتاي بالنعناع"], "Café noir / café au lait": ["Black coffee / coffee with milk", "قهوة سوداء / قهوة بالحليب"],
    "Lben": ["Lben (buttermilk)", "لبن"], "Jus d'avocat": ["Avocado juice", "عصير الأفوكادو"],
    "Espresso": ["Espresso", "إسبريسو"], "Cappuccino": ["Cappuccino", "كابتشينو"], "Limonata": ["Limonata", "ليموناتا"],
    "Citron pressé": ["Fresh lemonade", "ليمون معصور"], "Café crème": ["Café crème", "قهوة بالحليب"], "Chocolat chaud": ["Hot chocolate", "شوكولاتة ساخنة"],
    "Thé vert au jasmin": ["Jasmine green tea", "شاي أخضر بالياسمين"], "Bubble tea": ["Bubble tea", "بابل تي"],
    "Thé vert (Sencha)": ["Green tea (Sencha)", "شاي أخضر (سينشا)"], "Ramune": ["Ramune", "رامونيه"],
    "Çay (thé turc)": ["Çay (Turkish tea)", "شاي تركي"], "Ayran": ["Ayran", "عيران"], "Café turc": ["Turkish coffee", "قهوة تركية"],
    "Mango Lassi": ["Mango Lassi", "مانجو لاسي"], "Masala Chai": ["Masala Chai", "شاي ماسالا"],
    "Horchata": ["Horchata", "أورتشاتا"], "Agua de Jamaica": ["Hibiscus water (Agua de Jamaica)", "مشروب الكركديه"],
    "Coca-Cola": ["Coca-Cola", "كوكا كولا"], "Fanta": ["Fanta", "فانتا"], "Sprite": ["Sprite", "سبرايت"],
    "Eau minérale": ["Mineral water", "ماء معدني"], "Eau gazeuse": ["Sparkling water", "ماء غازي"],
    "Jus d'orange": ["Orange juice", "عصير البرتقال"], "Jus de fraise": ["Strawberry juice", "عصير الفراولة"],
    "Jus de mangue": ["Mango juice", "عصير المانجو"], "Jus de pomme": ["Apple juice", "عصير التفاح"],
    "Cocktail de fruits": ["Fruit cocktail", "كوكتيل الفواكه"]
  });
  // ligne du panier : "🍲 Tajine — Agneau aux pruneaux"
  P.push([/^(\S+) (.+) — (.+)$/, (r, t) => r[1] + " " + t(r[2]) + " — " + t(r[3])]);

  /* ---------- moteur ---------- */
  function tr(s) {
    if (lang === "fr") return s;
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2];
    if (!core) return s;
    return m[1] + core2(core) + m[3];
  }
  function core2(c) {
    const d = T[c] || T[c.replace(/[\u00A0\u202F]/g, " ")]; if (d) return d[L[lang]];
    for (const [re, fn] of P) { const r = c.match(re); if (r) return fn(r, tr); }
    let r = c.match(/^(\S+) ([\s\S]+)$/);            // emoji + texte
    if (r && T[r[2]]) return r[1] + " " + T[r[2]][L[lang]];
    r = c.match(/^([\s\S]+) (\S+)$/);                 // texte + emoji
    if (r && T[r[1]]) return T[r[1]][L[lang]] + " " + r[2];
    return c;
  }

  const TXT = new WeakMap(), ATT = new WeakMap(), ATTRS = ["placeholder", "title", "aria-label"];
  function doText(n) {
    let rec = TXT.get(n);
    if (rec && n.nodeValue !== rec.out) rec = null;      // la page a écrit un nouveau texte
    const src = rec ? rec.src : n.nodeValue, out = tr(src);
    TXT.set(n, { src, out });
    if (n.nodeValue !== out) n.nodeValue = out;
  }
  function doAttrs(el) {
    let recs = ATT.get(el); if (!recs) { recs = {}; ATT.set(el, recs); }
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const cur = el.getAttribute(a); let rec = recs[a];
      if (rec && cur !== rec.out) rec = null;
      const src = rec ? rec.src : cur, out = tr(src);
      recs[a] = { src, out };
      if (cur !== out) el.setAttribute(a, out);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE|NOSCRIPT|SELECT)$/.test(root.tagName) && root.id === "langSelectAuto") return;
    if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(root.tagName)) return;
    doAttrs(root);
    const tw = document.createTreeWalker(root, 5, { acceptNode: (n) =>
      n.nodeType === 1 && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.tagName) || n.id === "langBox") ? 2 : 1 });
    let n; while ((n = tw.nextNode())) n.nodeType === 3 ? doText(n) : doAttrs(n);
  }

  const mo = new MutationObserver((muts) => {
    mo.disconnect();
    for (const m of muts) {
      if (m.type === "childList") m.addedNodes.forEach((x) => { if (x.id !== "langBox") walk(x); });
      else if (m.type === "characterData") doText(m.target);
      else if (m.type === "attributes") doAttrs(m.target);
    }
    watch();
  });
  function watch() { mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }

  function setDir() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }

  /* ---------- sélecteur de langue automatique (fixe, fo9 limn) ---------- */
  function syncButtons() {
    document.querySelectorAll("#langBox button").forEach((b) => b.classList.toggle("on", b.dataset.l === lang));
    const s = document.getElementById("langSelect");
    if (s) s.value = lang;
  }
  function buildSwitcher() {
    if (document.getElementById("langBox") || document.getElementById("langSelect")) { syncButtons(); return; }
    const box = document.createElement("div");
    box.id = "langBox";
    box.style.cssText = "position:fixed;top:12px;left:12px;z-index:99999;display:flex;gap:6px;direction:ltr";
    OK.forEach((l) => {
      const b = document.createElement("button");
      b.textContent = l.toUpperCase(); b.dataset.l = l;
      b.style.cssText = "background:#1f1913dd;color:#f3e9d8;border:1px solid #d4a53788;border-radius:16px;padding:6px 12px;font:inherit;font-size:14px;cursor:pointer";
      b.onclick = () => window.setLang(l);
      box.appendChild(b);
    });
    document.body.appendChild(box);
    const st = document.createElement("style");
    st.textContent = "#langBox button.on{background:#d4a537 !important;color:#1a1208 !important;font-weight:700}";
    document.head.appendChild(st);
    syncButtons();
  }

  function start() {
    const st = document.createElement("style");
    st.textContent = '[dir="rtl"] .plat,[dir="rtl"] .banner,[dir="rtl"] .drawer{text-align:right}' +
      '[dir="rtl"] .story{border-left:0;border-right:3px solid var(--c);border-radius:10px 0 0 10px}' +
      '[dir="rtl"] .banner .chef{margin-left:0;margin-right:auto}';
    document.head.appendChild(st);
    setDir(); buildSwitcher(); walk(document.body); watch();
    const s = document.getElementById("langSelect");
    if (s && !s.onchange) s.addEventListener("change", (e) => window.setLang(e.target.value));
  }
  // bach tbddl l'lugha men JS: setLang("ar")
  window.setLang = function (l) {
    if (!OK.includes(l)) return;
    lang = l; try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    mo.disconnect(); setDir(); walk(document.body); syncButtons(); watch();
  };
  window.getLang = () => lang;
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();