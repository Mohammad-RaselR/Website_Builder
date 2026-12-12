import type { LocalizedText } from "./company";

export interface BlogArticle {
  slug: string;
  category: "Safety" | "Civil & Infra" | "Case Study" | "Operations";
  date: string;
  readTime: string;
  author: LocalizedText;
  authorRole: LocalizedText;
  featured?: boolean;
  image: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText[];
}

export interface IndustryEvent {
  slug: string;
  status: "upcoming" | "past";
  type: LocalizedText;
  day: string;
  month: string;
  dateFull: LocalizedText;
  location: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  agenda: { time: string; topic: LocalizedText }[];
}

export const ARTICLES: BlogArticle[] = [
  {
    slug: "eight-years-zero-fatality-safety-culture",
    category: "Safety",
    date: "Dec 02, 2026",
    readTime: "6 min read",
    author: { en: "AL NASR EHS Department", ar: "إدارة السلامة والبيئة – النصر" },
    authorRole: { en: "Safety & Compliance Team", ar: "فريق السلامة والامتثال" },
    featured: true,
    image: "/images/scaffolding-manpower.jpg",
    title: {
      en: "Eight Consecutive Years Without a Single Fatality: How Line-Management Accountability Works",
      ar: "ثماني سنوات متتالية دون أي وفيات أو إصابات جسيمة: منظومة المساءلة الميدانية للسلامة",
    },
    excerpt: {
      en: "Safety isn't a poster on a site cabin wall. Here is how AL NASR embeds its EHS Manual, GOSI & medical coverage, and supervisor ownership into daily shifts.",
      ar: "السلامة ليست شعارات مكتبية؛ نستعرض كيف تطبق مؤسسة النصر دليل السلامة والبيئة والتأمين الطبي الشامل عبر مساءلة جميع مستويات الإشراف.",
    },
    body: [
      {
        en: "Over the past eight years across civil works, PEB structural erection, high-pressure pipeline welding, hydro jetting, and heavy crane lifting, AL NASR has maintained zero fatalities and zero serious injuries—earning multiple Safety and Quality Control awards from industrial clients.",
        ar: "خلال السنوات الثماني الماضية عبر مشاريع الأعمال المدنية وتركيب الهياكل الفولاذية واللحام والتنظيف بالضغط العالي والرفع الثقيل، حافظت مؤسسة النصر على سجل خالٍ من الوفيات والإصابات الجسيمة وحصدت تكريمات السلامة والجودة.",
      },
      {
        en: "Our Safety & Environmental Policy holds every level of line management directly accountable for enforcing safety standards in their area of operation. From scaffolding safety inspections before every shift to mandatory PPE and approved medical insurance at Saudi hospitals for every employee, protection is engineered before tools hit steel.",
        ar: "تنص سياسة السلامة والبيئة لدينا على مسؤولية جميع مستويات الإدارة المباشرة في تطبيق اشتراطات السلامة داخل نطاق عملها، بدءاً من فحص السقالات يومياً وحتى توفير مهمات الوقاية والتأمين الطبي والاجتماعي لكل عامل.",
      },
      {
        en: "Alongside physical safety, AL NASR was established with a clear mandate to reduce carbon footprint and work toward zero waste—combining disciplined waste segregation, eco-compliant hydro jetting, and routine equipment maintenance.",
        ar: "وإلى جانب سلامة الأفراد، تلتزم المؤسسة بخفض البصمة الكربونية والوصول إلى صفر نفايات عبر فرز المخلفات وإدارة النفايات السائلة والصلبة والصيانة الوقائية للمعدات.",
      },
    ],
  },
  {
    slug: "substation-civil-ductbanks-baysh-jazan",
    category: "Case Study",
    date: "Nov 18, 2026",
    readTime: "5 min read",
    author: { en: "Civil Engineering Division", ar: "قسم الهندسة المدنية" },
    authorRole: { en: "Baysh – Jizan Project Desk", ar: "مكتب مشاريع بيش – جازان" },
    image: "/images/civil-construction.jpg",
    title: {
      en: "Delivering Substation Buildings, Underground Duct-Banks & Pre-Cast Pipe Racks Under One Roof",
      ar: "تنفيذ مباني المحطات الفرعية وقنوات الكابلات الأرضية وحوامل الأنابيب مسبقة الصب تحت سقف واحد",
    },
    excerpt: {
      en: "Why combining excavation, dewatering, pre-cast concrete structures, and E&I cable termination under a single contractor eliminates interface delays.",
      ar: "كيف يسهم دمج الحفر ونزح المياه والأعمال الخرسانية مسبقة الصب وتمديد الكابلات في تسريع التسليم وتقليل تداخل المقاولين.",
    },
    body: [
      {
        en: "Substation and utility corridor packages often stall at contractor hand-offs: one subcontractor excavates and dewaters, a second pours duct-banks and pre-cast manholes, and a third pulls and terminates instrumentation and power cables.",
        ar: "تتعثر كثير من مشاريع المحطات الفرعية عند نقاط التسليم بين المقاولين المنفصلين؛ مقاول للحفر ونزح المياه، وآخر للخرسانة، وثالث لتمديد وربط الكابلات.",
      },
      {
        en: "AL NASR streamlines this critical path by deploying our own civil crews, dewatering pumps, concrete teams, and E&I installation supervisors together—delivering U-ditch/V-ditch drainage, SSD perimeter fencing, and tested electrical loops seamlessly.",
        ar: "تختصر مؤسسة النصر هذا المسار الحرج عبر توحيد فرق المدني ونزح المياه والخرسانة ومشرفي الكهرباء والأجهزة الدقيقة في فريق تنفيذي متكامل.",
      },
    ],
  },
  {
    slug: "groundwater-dewatering-asphalt-corridors",
    category: "Civil & Infra",
    date: "Oct 29, 2026",
    readTime: "5 min read",
    author: { en: "Infrastructure & Roads Team", ar: "فريق الطرق ونزح المياه" },
    authorRole: { en: "Civil Operations", ar: "العمليات المدنية" },
    image: "/images/asphalt-dewatering.jpg",
    title: {
      en: "Coastal Groundwater Dewatering & Heavy Asphalt Surfacing in Jazan Province",
      ar: "التحكم بالمياه الجوفية الساحلية ورصف الطرق الثقيلة في منطقة جازان",
    },
    excerpt: {
      en: "How proper initial groundwater design, wellpoint drilling, and soil stabilization protect deep foundations and motorway pavements along the Red Sea coast.",
      ar: "أهمية التصميم المسبق لنزح المياه وتثبيت التربة لحماية الأساسات العميقة والطرق السريعة في المناطق الساحلية.",
    },
    body: [
      {
        en: "Excavations near coastal water tables across Baysh, Al-Shuqaiq, and Jazan require engineered dewatering before formwork or underground piping begins. Without controlled drawdown, subgrade bearing capacity drops and concrete pours risk honeycombing or uplift.",
        ar: "تتطلب الحفريات القريبة من السواحل في بيش والشقيق وجازان منظومة دقيقة لنزح المياه قبل بدء صب الأساسات لضمان ثبات التربة وسلامة الخرسانة.",
      },
      {
        en: "AL NASR handles initial groundwater control design, drilling, pump installation, standby generator O&M, backfilling, soil stabilization, and final asphalt paving and marking under a single operational schedule.",
        ar: "تتولى مؤسسة النصر التصميم وحفر الآبار وتشغيل المضخات مع المولدات الاحتياطية وصولاً إلى الردم وتثبيت التربة والسفلتة والتخطيط النهائي.",
      },
    ],
  },
  {
    slug: "preventative-equipment-fleet-readiness",
    category: "Operations",
    date: "Oct 11, 2026",
    readTime: "4 min read",
    author: { en: "Equipment Rental Division", ar: "قسم تأجير المعدات" },
    authorRole: { en: "Fleet & Maintenance", ar: "إدارة الأسطول والصيانة" },
    image: "/images/equipment-fleet.jpg",
    title: {
      en: "Maintaining 35+ Equipment Categories for Uninterrupted Turnarounds & Generator O&M",
      ar: "جاهزية أكثر من 35 فئة من المعدات الثقيلة وخدمات تشغيل وصيانة المولدات",
    },
    excerpt: {
      en: "From RT cranes and telehandlers to diesel generators and 4,000+ MT vacuum tankers—how preventive maintenance eliminates site downtime.",
      ar: "من الرافعات والشيولات حتى مولدات الديزل وصهاريج الشفط؛ كيف تضمن الصيانة الوقائية استمرارية العمل بالموقع دون توقف.",
    },
    body: [
      {
        en: "On remote or high-tempo industrial plots, a single generator failure or crane breakdown stalls dozens of tradesmen. AL NASR backs its 35+ rental equipment categories with scheduled servicing, full motor/equipment insurance, and dedicated fuel and water tanker replenishment.",
        ar: "يؤدي تعطل معدة واحدة أو مولد كهربائي في المواقع الصناعية إلى تأخير عشرات الفنيين؛ لذا تدعم النصر أسطولها بالصيانة الدورية والتأمين الشامل وإمدادات الوقود والمياه.",
      },
    ],
  },
];

export const EVENTS: IndustryEvent[] = [
  {
    slug: "jazan-industrial-vendor-briefing-2027",
    status: "upcoming",
    type: { en: "Briefing & Pre-Qualification", ar: "لقاء تعريفي وتأهيل موردين" },
    day: "18",
    month: "JAN",
    dateFull: { en: "January 18, 2027 · 10:00 – 14:00 KSA", ar: "18 يناير 2027 · 10:00 – 14:00 بتوقيت السعودية" },
    location: { en: "Al Jubail (Al Dana, Jeddah St.) / Virtual", ar: "الجبيل (حي الدانة، شارع جدة) / عن بُعد" },
    title: {
      en: "AL NASR Q1 2027 Contractor Capability & Fleet Briefing",
      ar: "اللقاء التعريفي لقدرات مؤسسة النصر وأسطول المعدات للربع الأول 2027",
    },
    summary: {
      en: "Direct briefing for procurement managers and EPC project engineers covering civil duct-banks, PEB fabrication, TUV/Aramco manpower, and Eastern & Southern fleet availability.",
      ar: "جلسة تعريفية لمديري المشتريات ومهندسي المشاريع حول قدرات الأعمال المدنية وتصنيع PEB والقوى العاملة المعتمدة وتوفر المعدات بالشرقية والجنوبية.",
    },
    agenda: [
      { time: "10:00", topic: { en: "Official Commercial Credentials, ZATCA & GOSI Compliance Pack", ar: "عرض السجلات الرسمية والامتثال الضريبي والتأمينات" } },
      { time: "11:00", topic: { en: "Civil, PEB, E&I & Dewatering Execution Overview", ar: "استعراض قدرات المدني والـ PEB والكهرباء ونزح المياه" } },
      { time: "12:30", topic: { en: "One-on-One RFQ Scoping & Equipment Allocation", ar: "جلسات ثنائية لمناقشة عروض الأسعار وتخصيص المعدات" } },
    ],
  },
  {
    slug: "zero-fatality-ehs-workshop",
    status: "upcoming",
    type: { en: "HSE Workshop", ar: "ورشة عمل السلامة المهنية" },
    day: "04",
    month: "FEB",
    dateFull: { en: "February 04, 2027 · Online + Al Jubail HQ", ar: "04 فبراير 2027 · أونلاين + المقر الرئيسي بالجبيل" },
    location: { en: "Al Dana, Al Jubail HQ & Live Stream", ar: "مقر الدانة بالجبيل وبث مباشر" },
    title: {
      en: "8+ Years Zero-Fatality Field Safety & Scaffolding Workshop",
      ar: "ورشة عمل تطبيق معايير السلامة الميدانية والسقالات (8+ سنوات بلا وفيات)",
    },
    summary: {
      en: "Practical training session for site supervisors, scaffolders, and safety officers covering permit-to-work, hydro-jetting isolation, and scaffolding tagging.",
      ar: "جلسة تدريبية عملية للمشرفين وفنيي السقالات وضباط السلامة حول تصاريح العمل والعزل والضغط العالي وفحص السقالات.",
    },
    agenda: [
      { time: "09:30", topic: { en: "AL NASR EHS Manual & Line Accountability", ar: "دليل السلامة والبيئة ومسؤولية الإشراف الميداني" } },
      { time: "11:00", topic: { en: "Scaffolding Design, Inspection & Suspended Platforms", ar: "تصميم وفحص السقالات والمنصات المعلقة" } },
    ],
  },
  {
    slug: "southern-corridor-trade-testing-drive",
    status: "past",
    type: { en: "Recruitment Drive", ar: "يوم التوظيف والاختبار الفني" },
    day: "20",
    month: "NOV",
    dateFull: { en: "November 20, 2026", ar: "20 نوفمبر 2026" },
    location: { en: "Baysh, Jazan, KSA", ar: "بيش، جازان، السعودية" },
    title: {
      en: "TUV & 6G Welder, Rigger & Scaffolder Trade Qualification Drive",
      ar: "حملة اختبار واعتماد اللحامين (6G) والريجرز وفنيي السقالات",
    },
    summary: {
      en: "Assessed and onboarded certified welders, mechanical fitters, riggers, and E&I technicians with full GOSI and approved KSA medical coverage.",
      ar: "اختبار وتأهيل دفعة جديدة من اللحامين والريجرز وفنيي الكهرباء والسقالات مع تغطية كاملة بالتأمين الطبي والاجتماعي.",
    },
    agenda: [
      { time: "08:00", topic: { en: "Practical 6G Carbon-Steel & Pipe Spool Testing", ar: "اختبارات عملية للحام الفولاذ الكربوني 6G" } },
      { time: "13:00", topic: { en: "EHS Induction & Medical Insurance Onboarding", ar: "التوجيه بالسلامة وإجراءات التأمين الطبي" } },
    ],
  },
];

