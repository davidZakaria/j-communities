import coverManifest from "./newsCoverManifest.json" with { type: "json" };

const DEFAULT_COVER = "/assets/projects/jamila/hero.webp";

export const EN_BODY_FULL = `J Communities has launched the first phase of handing over hotel-style chalets to players of Egypt's national football team. The initiative honors the team's players and coaching staff in recognition of their outstanding performances and remarkable efforts, which brought joy to millions of Egyptians and marked a national achievement worthy of celebration.

Eng. Girgis Youssef, Chairman of J Communities, said the company has already begun handing over the first batch of chalets at its headquarters, emphasizing that the initiative reflects the company's commitment to corporate social responsibility and its belief in recognizing outstanding national role models who proudly represent Egypt on the international sporting stage.

The first batch of handovers included chalets for Mahmoud Hassan "Trezeguet," Mohamed Hany, Ramy Rabia, Ahmed Fattouh, Hossam Abdelmaguid, Mohamed Alaa, Tarek Alaa, Mahmoud Saber, Mohamed Abdelmonem, Marwan Attia, Egypt national team goalkeeper Mohamed El Shenawy, Mahdy Soliman, Hamdy Fathy, and Mohannad Lasheen. The remaining units are scheduled to be handed over at the Jamila project on Egypt's North Coast to the rest of the national team players.

The initiative includes gifting every Egypt national team player a luxury hotel-style chalet with a direct sea view at the Jamila project on the North Coast. In addition, Head Coach Hossam Hassan and General Manager Ibrahim Hassan will each receive a chalet within the project, while members of the coaching staff will be granted a 10-year Talé Hotel Membership at the Jura project in Ain Sokhna.

Eng. Girgis Youssef concluded that J Communities will continue to launch community-driven initiatives alongside the expansion of its real estate portfolio in Egypt.`;

export const AR_BODY_FULL = `أعلنت شركة J Communities بدء المرحلة الأولى من تسليم الشاليهات الفندقية المهداة للاعبي المنتخب الوطني المصري لكرة القدم، تنفيذًا للمبادرة التي أطلقتها الشركة لتكريم أبطال المنتخب والجهاز الفني، تقديرًا لما قدموه من أداء مميز وجهود كبيرة ساهمت في إسعاد الجماهير المصرية وتحقيق إنجاز وطني يستحق الاحتفاء.

وقال المهندس جرجس يوسف، رئيس مجلس إدارة J Communities، إن الشركة بدأت بالفعل تسليم الدفعة الأولى من الشاليهات داخل مقرها الرئيسي، مؤكدًا أن هذه المبادرة تأتي انطلاقًا من مسئولية الشركة المجتمعية وإيمانها بأهمية دعم النماذج الوطنية الناجحة والاحتفاء بمن يرفعون اسم مصر في المحافل الرياضية.

وشملت الدفعة الأولى تسليم الشاليهات لعدد من نجوم المنتخب، على أن يتم استكمال تسليم باقي الوحدات خلال الأسبوع المقبل داخل مشروع Jamila بالساحل الشمالي لبقية لاعبي المنتخب.

وتتضمن المبادرة إهداء شاليه فندقي فاخر بإطلالة مباشرة على البحر داخل مشروع Jamila بالساحل الشمالي لكل لاعب من لاعبي المنتخب الوطني، بالإضافة إلى إهداء الكابتن حسام حسن والكابتن إبراهيم حسن شاليهات ضمن المشروع، فيما يحصل أعضاء الجهاز الفني على عضوية Talé Hotel Membership لمدة 10 سنوات داخل مشروع Jura بالعين السخنة.

وأكد رئيس مجلس الإدارة أن الشركة ستواصل إطلاق المبادرات التي تعزز دورها المجتمعي بالتوازي مع خططها التوسعية في السوق العقاري المصري.`;

const articles = [
  {
    slug: "tadawul-news-en-jamila-handover",
    title:
      "J Communities begins delivering first batch of Jamila North Coast chalets to Egypt's National Football Team players",
    excerpt:
      "J Communities has launched the first phase of handing over hotel-style chalets to Egypt's national football team, honoring players and coaching staff for their outstanding performances.",
    publishedAt: "2026-08-01",
    source: "Tadawul News",
    externalUrl: "https://tadawulnews.net/archives/38007",
    category: "press",
    language: "en",
    featured: true,
  },
  {
    slug: "profayly-en-jamila-handover",
    title:
      "J Communities commences handover of complimentary chalets to Egypt's National Football Team heroes at Jamila North Coast",
    excerpt:
      "Eng. Girgis Youssef, Chairman of J Communities, confirmed the first batch of chalets has begun handover at company headquarters, with remaining units scheduled at Jamila on the North Coast.",
    publishedAt: "2026-08-01",
    source: "Profiley",
    externalUrl:
      "https://profayly.com/en/j-communities-commences-handover-of-complimentary-chalets-to-egypts-national-football-team-heroes-at-jamila-north-coast/",
    category: "press",
    language: "en",
    featured: true,
  },
  {
    slug: "tadawul-news-ar-jamila-handover",
    title:
      "J Communities begins delivering the first batch of Jamila chalets to Egypt's national football team players",
    excerpt:
      "J Communities has launched the first phase of handing over hotel-style chalets to Egypt's national football team, honoring a national achievement worthy of celebration.",
    publishedAt: "2026-08-01",
    source: "Tadawul News",
    externalUrl: "https://tadawulnews.net/archives/38003",
    category: "press",
    language: "en",
    featured: true,
  },
  {
    slug: "akhbarelyom-jamila-handover",
    title: "J Communities begins first Jamila chalet handovers to national team players",
    excerpt:
      "The company started delivering the first batch at its headquarters, with remaining units scheduled at Jamila on the North Coast during the following week.",
    publishedAt: "2026-08-01",
    source: "Akhbar El Yom",
    externalUrl:
      "https://akhbarelyom.com/news/newdetails/4858519/1/%D8%B4%D8%B1%D9%83%D8%A9-J-Communities-%D8%AA%D8%A8%D8%AF%D8%A3-%D8%A3%D9%88%D9%84%D9%89-%D8%AA%D8%B3%D9%84%D9%8A%D9%85%D8%A7%D8%AA-%D8%A7%D9%84%D8%B4%D8%A7%D9%84%D9%8A%D9%87%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D9%87%D8%AF%D8%A7%D8%A9-%D9%84%D8%A3%D8%A8%D8%B7%D8%A7%D9%84-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AE%D8%A8-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A-%D9%84%D9%83%D8%B1%D8%A9-%D8%A7%D9%84%D9%82%D8%AF%D9%85-%D8%A8%D9%85%D8%B4%D8%B1%D9%88%D8%B9-jamila-%D8%A8%D8%A7%D9%84%D8%B3%D8%A7%D8%AD%D9%84-%D8%A7%D9%84%D8%B4%D9%85%D8%A7%D9%84%D9%8A",
    category: "press",
    language: "en",
  },
  {
    slug: "ppregypt-jamila-handover",
    title: "J Communities begins first Jamila chalet handovers to national team heroes on the North Coast",
    excerpt:
      "The initiative honors national team players and coaching staff, with remaining units scheduled at Jamila during the following week.",
    publishedAt: "2026-08-01",
    source: "Property Plus",
    externalUrl: "https://ppregypt.com/post/details/12901",
    category: "press",
    language: "en",
  },
  {
    slug: "sada-elarab-jamila-handover",
    title: "J Communities begins delivering gifted Jamila chalets to national team players",
    excerpt:
      "Eng. Girgis Youssef said the initiative reflects the company's community responsibility and support for national role models in sport.",
    publishedAt: "2026-07-31",
    source: "Sada El Arab",
    externalUrl: "https://www.sada-elarab.com/814522",
    category: "press",
    language: "en",
  },
  {
    slug: "tawasul24-jamila-handover",
    title: "J Communities delivers the first Jamila chalet batch to Egypt's national team",
    excerpt:
      "Each player receives a luxury sea-view hotel-style chalet at Jamila, with additional benefits for coaching staff at Jura Sokhna.",
    publishedAt: "2026-07-31",
    source: "Tawasul 24",
    externalUrl: "https://tawasul24.com/81620/",
    category: "press",
    language: "en",
  },
  {
    slug: "alnafezah-jamila-handover",
    title: "J Communities begins Jamila chalet handovers to national team heroes",
    excerpt:
      "The first batch included several national team stars, with remaining units scheduled at Jamila on the North Coast.",
    publishedAt: "2026-07-31",
    source: "Al Nafezah",
    externalUrl: "https://alnafezah.com/2026/07/31/155343/",
    category: "press",
    language: "en",
  },
  {
    slug: "elamwal-jamila-handover",
    title: "J Communities launches Jamila chalet handovers honoring Egypt's national team",
    excerpt:
      "J Communities' initiative recognizes national team players and coaching staff for their outstanding performances before Egyptian audiences.",
    publishedAt: "2026-07-31",
    source: "Alam Al Mal",
    externalUrl:
      "https://www.elamwal.com/real-estate/egyptian-real-estate/%D8%B4%D8%B1%D9%83%D8%A9-j-communities-%D8%AA%D8%A8%D8%AF%D8%A3-%D8%A3%D9%88%D9%84%D9%89-%D8%AA%D8%B3%D9%84%D9%8A%D9%85%D8%A7%D8%AA-%D8%A7%D9%84%D8%B4%D8%A7%D9%84%D9%8A%D9%87%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D9%87%D8%AF%D8%A7%D8%A9-%D9%84%D8%A3%D8%A8%D8%B7%D8%A7%D9%84-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AE%D8%A8-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A-%D9%84%D9%83%D8%B1%D8%A9-%D8%A7%D9%84%D9%82%D8%AF%D9%85-%D8%A8%D9%85%D8%B4%D8%B1%D9%88%D8%B9-jamila-%D8%A8%D8%A7%D9%84%D8%B3%D8%A7%D8%AD%D9%84-%D8%A7%D9%84%D8%B4%D9%85%D8%A7%D9%84%D9%8A",
    category: "press",
    language: "en",
  },
  {
    slug: "investoregy-jamila-handover",
    title: "J Communities delivers first Jamila chalets to national team players",
    excerpt:
      "The chairman confirmed the company moved quickly to turn the initiative into a tangible tribute to the team's achievements.",
    publishedAt: "2026-07-31",
    source: "Investor Egypt",
    externalUrl:
      "https://investoregy.com/%D8%B4%D8%B1%D9%83%D8%A9-j-communities-%D8%AA%D8%A8%D8%AF%D8%A3-%D8%AA%D8%B3%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D8%AF%D9%81%D8%B9%D8%A9-%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89-%D9%85%D9%86-%D8%B4/",
    category: "press",
    language: "en",
  },
  {
    slug: "nabd-investoregy-jamila-handover",
    title: "Press coverage: Jamila chalet gifts for Egypt's national football team",
    excerpt:
      "News coverage of J Communities' initiative to gift hotel-style chalets at Jamila North Coast to players and coaching staff.",
    publishedAt: "2026-07-31",
    source: "Nabd",
    externalUrl: "https://nabd.cc/t/176076445",
    category: "press",
    language: "en",
  },
  {
    slug: "businessmaser-jamila-handover-ar",
    title: "J Communities begins first Jamila chalet deliveries to the national team",
    excerpt:
      "Press coverage of J Communities' hotel-style chalet gifts to Egypt's national football team at Jamila North Coast.",
    publishedAt: "2026-07-31",
    source: "Business Maser",
    externalUrl: "https://businessmaser.com/33716/",
    category: "press",
    language: "en",
  },
  {
    slug: "businessmaser-jamila-handover-en",
    title: "J Communities begins first Jamila chalet handovers to national team players",
    excerpt:
      "Press coverage of J Communities' initiative to gift hotel-style chalets at Jamila North Coast to Egypt's national football team.",
    publishedAt: "2026-07-31",
    source: "Business Maser",
    externalUrl: "https://businessmaser.com/33710/",
    category: "press",
    language: "en",
  },
  {
    slug: "instagram-jamila-handover",
    title: "J Communities celebrates Jamila handover on Instagram",
    excerpt:
      "Follow J Communities on Instagram for updates on Jamila North Coast and community initiatives across our destinations.",
    publishedAt: "2026-07-31",
    source: "Instagram",
    externalUrl: "https://www.instagram.com/p/DbdW9Z5CCQ_/",
    category: "social",
    language: "en",
  },
  {
    slug: "facebook-cairo24-jamila-handover",
    title: "Cairo 24 covers J Communities Jamila initiative for Egypt's national team",
    excerpt:
      "Social coverage highlighting J Communities' handover of Jamila North Coast chalets to national team players and coaching staff.",
    publishedAt: "2026-07-31",
    source: "Facebook · Cairo 24",
    externalUrl:
      "https://www.facebook.com/cairo24/posts/pfbid02PByeeeMtjV8sunJ3XDiLgpF4ywRiTjgtfUazFRRAhDzAZhcn32KSzVTVfo8tA3PVl",
    category: "social",
    language: "en",
  },
  {
    slug: "j-communities-jamila-phase2-propertyplus",
    title:
      "J Communities reports strong demand at Jamila North Coast second-phase allocation event",
    excerpt:
      "J Communities held an allocation event for the second phase of Jamila on the North Coast, attended by company leaders and real-estate sector representatives.",
    publishedAt: "2026-09-11",
    source: "Property Plus",
    externalUrl:
      "https://propertypluseg.com/%d8%b4%d8%b1%d9%83%d8%a9-j-communities-%d8%aa%d9%83%d8%b4%d9%81-%d8%b9%d9%86-%d8%a7%d8%b1%d8%aa%d9%81%d8%a7%d8%b9-%d8%a7%d9%84%d8%a5%d9%82%d8%a8%d8%a7%d9%84-%d8%b9%d9%84%d9%89-%d8%aa%d8%b3/",
    category: "press",
    language: "en",
    linkOut: true,
  },
  {
    slug: "girgis-cityscape-awanmasr",
    title:
      "Eng. Girgis Youssef: shifting exhibition audiences require a new Cityscape model | Awan Masr",
    excerpt:
      "As Cityscape Egypt reviews its 2026 format, Eng. Girgis Youssef discusses how changing visitor behavior is reshaping Egypt's property exhibition market.",
    publishedAt: "2026-09-21",
    source: "Awan Masr",
    externalUrl:
      "https://www.awanmasr.com/%d8%ac%d8%b1%d8%ac%d8%b3-%d9%8a%d9%88%d8%b3%d9%81-%d8%aa%d8%ba%d9%8a%d8%b1-%d8%b3%d9%84%d9%88%d9%83-%d8%ac%d9%85%d9%87%d9%88%d8%b1-%d8%a7%d9%84%d9%85%d8%b9%d8%a7%d8%b1%d8%b6-%d8%a7%d9%84%d8%b9%d9%82/",
    category: "press",
    language: "en",
    linkOut: true,
  },
  {
    slug: "alamalmal-community-vision",
    title: "When does a project become a complete community — not just a destination? | Alam Al Mal",
    excerpt:
      "Eng. Girgis Youssef on when integrated planning turns a development from a destination into a full community.",
    publishedAt: "2026-11-19",
    source: "Alam Al Mal",
    externalUrl:
      "https://alamalmal.net/article/943684/%D9%85%D8%AA%D9%89-%D9%8A%D8%AA%D8%AD%D9%88%D9%84-%D8%A7%D9%84%D9%85%D8%B4%D8%B1%D9%88%D8%B9-%D9%85%D9%86-%D9%85%D8%AC%D8%B1%D8%AF-%D9%88%D8%AC%D9%87%D8%A9-%D8%A5%D9%84%D9%89",
    category: "press",
    language: "en",
    linkOut: true,
  },
  {
    slug: "masrtimes-jamila-25pct",
    title: "From vision to reality: J Communities surpasses 25% construction at Jamila on the North Coast",
    excerpt:
      "J Communities announced that construction at Jamila on the North Coast has passed 25%, reflecting the company's focus on accelerated delivery.",
    publishedAt: "2026-10-07",
    source: "Masr Times",
    externalUrl: "https://www.masrtimes.com/761192",
    category: "press",
    language: "en",
    linkOut: true,
  },
  {
    slug: "5seyasa-regional-partnerships",
    title:
      "Eng. Girgis Youssef strengthens regional investment partnerships and Egypt–UAE cooperation from the New Administrative Capital",
    excerpt:
      "Eng. Girgis Youssef, Chairman of J Communities, took part in talks on regional investment cooperation and new Egypt–UAE business ties.",
    publishedAt: "2026-11-23",
    source: "5-Seyasa",
    externalUrl: "https://www.5-seyasa.com/single/42041",
    category: "press",
    language: "en",
    linkOut: true,
  },
  {
    slug: "awanmasr-uae-delegation-jura",
    title:
      "Eng. Girgis Youssef welcomes UAE Federal National Council member to Jura Sokhna | Awan Masr",
    excerpt:
      "Eng. Girgis Youssef hosted a UAE Federal National Council member for a business visit to Jura Sokhna, strengthening regional ties.",
    publishedAt: "2026-11-25",
    source: "Awan Masr",
    externalUrl:
      "https://www.awanmasr.com/%d8%ac%d8%b1%d8%ac%d8%b3-%d9%8a%d9%88%d8%b3%d9%81-%d9%8a%d8%b3%d8%aa%d9%82%d8%a8%d9%84-%d8%b9%d8%b6%d9%88-%d8%a7%d9%84%d9%85%d8%ac%d9%84%d8%b3-%d8%a7%d9%84%d9%88%d8%b7%d9%86%d9%8a-%d8%a7%d9%84%d8%a7/",
    category: "press",
    language: "en",
    linkOut: true,
  },
  {
    slug: "masrtimes-egypt-economic-outlook",
    title: "J Communities joins Egypt Economic Outlook conference to outline its development vision",
    excerpt:
      "J Communities participated in the Egypt Economic Outlook conference, where Eng. Girgis Youssef discussed public–private partnerships and sustainable real-estate investment.",
    publishedAt: "2026-11-10",
    source: "Masr Times",
    externalUrl: "https://www.masrtimes.com/775739",
    category: "press",
    language: "en",
    linkOut: true,
  },
  {
    slug: "onemsr-egypt-economic-outlook",
    title:
      "J Communities at Egypt Economic Outlook: Eng. Girgis Youssef calls for faster procedures and market regulation",
    excerpt:
      "At the Egypt Economic Outlook conference, Eng. Girgis Youssef urged streamlined procedures and stronger regulation across Egypt's property market.",
    publishedAt: "2026-11-10",
    source: "One Masr",
    externalUrl:
      "https://onemsr.com/post/J-Communities-%D8%AA%D8%B4%D8%A7%D8%B1%D9%83-%D9%81%D9%8A-%D9%85%D8%A4%D8%AA%D9%85%D8%B1-%C2%ABEgypt-Economic-38235",
    category: "press",
    language: "en",
    linkOut: true,
  },
];

function bodyFor(article) {
  if (article.linkOut) {
    return article.excerpt;
  }
  if (article.category === "social") {
    return article.language === "ar"
      ? `${article.excerpt}\n\nتابع J Communities على منصات التواصل الاجتماعي للاطلاع على آخر المستجدات حول مشروع Jamila North Coast ومبادرات الشركة المجتمعية.`
      : `${article.excerpt}\n\nFollow J Communities on social media for the latest on Jamila North Coast and our community initiatives across Egypt.`;
  }
  if (article.featured) {
    return article.language === "ar" ? AR_BODY_FULL : EN_BODY_FULL;
  }
  if (article.language === "ar") {
    return `${article.excerpt}\n\n${AR_BODY_FULL}`;
  }
  return `${article.excerpt}\n\n${EN_BODY_FULL}`;
}

export function getNewsSeedRecords() {
  return articles.map((article) => ({
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    body: bodyFor(article),
    publishedAt: new Date(`${article.publishedAt}T12:00:00.000Z`),
    source: article.source,
    externalUrl: article.externalUrl ?? null,
    category: article.category,
    language: article.language,
    featured: Boolean(article.featured),
    published: true,
    coverImageUrl: coverManifest[article.slug] || DEFAULT_COVER,
    linkOut: Boolean(article.linkOut),
  }));
}
