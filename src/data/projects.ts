import type { LocalizedText } from "./company";

export interface ProjectItem {
  slug: string;
  number: string;
  featured: boolean;
  sector: LocalizedText;
  title: LocalizedText;
  location: LocalizedText;
  client: LocalizedText;
  scaleBadge: LocalizedText;
  timeline: LocalizedText;
  image: string;
  summary: LocalizedText;
  scopeBullets: LocalizedText[];
  specs: { label: LocalizedText; value: LocalizedText }[];
  faqs: { q: LocalizedText; a: LocalizedText }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "jazan-substation-ductbanks",
    number: "01",
    featured: true,
    sector: { en: "Civil & Power Infrastructure", ar: "البنية التحتية والطاقة" },
    title: { en: "Substation Building, Cable Trenches & Underground Duct-Banks", ar: "مباني المحطات الفرعية وخنادق الكابلات الأرضية" },
    location: { en: "Baysh – Jizan Industrial Corridor, KSA", ar: "الممر الصناعي بيش – جازان، السعودية" },
    client: { en: "Industrial Power & Utility Clients", ar: "مشاريع الطاقة والمرافق الصناعية" },
    scaleBadge: { en: "Turnkey Civil + E&I", ar: "مدني + كهرباء متكامل" },
    timeline: { en: "Active Program", ar: "برنامج نشط" },
    image: "/images/civil-construction.jpg",
    summary: {
      en: "Complete civil construction of substation buildings, heavy equipment foundations, concrete cable trenches, underground multi-way duct-banks, pre-cast manholes, and perimeter SSD security fencing.",
      ar: "تنفيذ متكامل لمباني المحطات الفرعية وأساسات المعدات الثقيلة وخنادق الكابلات الخرسانية والقنوات الأرضية وغرف التفتيش مسبقة الصب وأسيجة الحماية.",
    },
    scopeBullets: [
      { en: "Substation building structural concrete & finishing", ar: "الإنشاءات الخرسانية والتشطيب لمباني المحطات" },
      { en: "Excavation, backfilling & underground duct-bank encasement", ar: "الحفر والردم وتغليف مجاري الكابلات الأرضية" },
      { en: "Pre-cast manholes, U-ditch & V-ditch stormwater drainage", ar: "غرف تفتيش مسبقة الصب وقنوات تصريف الأمطار" },
      { en: "Earthing grid, cable laying, termination & panel installation", ar: "شبكات التأريض وتمديد وربط الكابلات واللوحات" },
    ],
    specs: [
      { label: { en: "Primary Discipline", ar: "التخصص الرئيسي" }, value: { en: "Civil + E&I Contracting", ar: "مقاولات مدنية وكهربائية" } },
      { label: { en: "Location", ar: "الموقع" }, value: { en: "Baysh – Jizan Region", ar: "منطقة بيش – جازان" } },
      { label: { en: "Key Structures", ar: "المنشآت الرئيسية" }, value: { en: "Substation, Manholes, Duct-Banks", ar: "محطة فرعية، مناهل، مجاري كابلات" } },
      { label: { en: "Safety Status", ar: "حالة السلامة" }, value: { en: "Zero LTI / Zero Fatalities", ar: "صفر إصابات / صفر وفيات" } },
    ],
    faqs: [
      { q: { en: "Does AL NASR self-perform both civil trenching and E&I cable termination?", ar: "هل تنفذ مؤسسة النصر الحفر المدني وأعمال ربط الكابلات معاً؟" }, a: { en: "Yes. Our Civil and Electrical & Instrumentation teams coordinate under one project team from excavation through termination and loop testing.", ar: "نعم، يعمل فريقا المدني والكهرباء تحت إدارة موحدة من الحفر حتى الاختبار والتسليم." } },
    ],
  },
  {
    slug: "petrochemical-peb-fabrication",
    number: "02",
    featured: true,
    sector: { en: "PEB Steel & Pipeline Welding", ar: "الهياكل الفولاذية ولحام الأنابيب" },
    title: { en: "PEB Structural Steel Erection & Pre-Cast Pipe-Rack Frames", ar: "تصنيع وتركيب هياكل PEB وإطارات حوامل الأنابيب" },
    location: { en: "Jazan Economic & Industrial Zone, KSA", ar: "المنطقة الاقتصادية والصناعية بجازان" },
    client: { en: "Oil, Gas & Petrochemical Contractors", ar: "مقاولو النفط والغاز والبتروكيماويات" },
    scaleBadge: { en: "Structural + Spooling", ar: "هياكل + أنابيب" },
    timeline: { en: "Multi-Phase Delivery", ar: "تنفيذ متعدد المراحل" },
    image: "/images/fabrication-ei.jpg",
    summary: {
      en: "Workshop fabrication and site erection of pre-engineered steel buildings (PEB), pre-cast pipe-rack frames, skids & metering sets, and certified carbon-steel high-pressure pipeline welding.",
      ar: "تصنيع وتركيب المباني الحديدية سابقة التجهيز (PEB) وإطارات حوامل الأنابيب ووحدات القياس ولحام خطوط الفولاذ الكربوني عالية الضغط.",
    },
    scopeBullets: [
      { en: "PEB warehouse, workshop & industrial frame erection", ar: "تركيب مباني PEB والمستودعات والورش" },
      { en: "Pre-cast pipe-rack frames & heavy equipment plinths", ar: "حوامل الأنابيب مسبقة الصب وقواعد المعدات" },
      { en: "Field pipe spooling & carbon-steel pressure welding", ar: "تجميع الأنابيب الميداني واللحام عالي الضغط" },
      { en: "Certified cranes, riggers & multi-tier scaffolding access", ar: "رافعات معتمدة وفنيو رفع وسقالات صناعية" },
    ],
    specs: [
      { label: { en: "Division", ar: "القسم" }, value: { en: "PEB & Fabrication Division", ar: "قسم التصنيع والهياكل" } },
      { label: { en: "Materials", ar: "المواد" }, value: { en: "Structural & Carbon Steel", ar: "حديد إنشائي وفولاذ كربوني" } },
      { label: { en: "Certification", ar: "الاعتماد" }, value: { en: "TUV & Aramco Qualified Crew", ar: "كوادر معتمدة (TUV وأرامكو)" } },
    ],
    faqs: [
      { q: { en: "Do you fabricate skids and metering sets as well as building steel?", ar: "هل تقومون بتصنيع وحدات القياس (Skids) إلى جانب الهياكل الحديدية؟" }, a: { en: "Yes, our Fabrication Division handles skids, metering sets, plate work, bridge girders, and general engineering machining.", ar: "نعم، يشمل نطاقنا تصنيع وحدات القياس والكمرات وأعمال الألواح والتشغيل الميكانيكي." } },
    ],
  },
  {
    slug: "refinery-manpower-scaffolding",
    number: "03",
    featured: true,
    sector: { en: "Manpower & Industrial Scaffolding", ar: "القوى العاملة والسقالات الصناعية" },
    title: { en: "Turnaround Manpower Mobilization & Industrial Scaffolding", ar: "تعبئة الكوادر المعتمدة والسقالات لمشاريع الصيانة الكبرى" },
    location: { en: "Jazan & Western Coast Industrial Sites", ar: "جازان والمواقع الصناعية بالساحل الغربي" },
    client: { en: "Oil, Gas & Power Plant Operators", ar: "مشغلو النفط والغاز ومحطات الطاقة" },
    scaleBadge: { en: "TUV / Aramco Trades", ar: "كوادر معتمدة" },
    timeline: { en: "Rapid Turnaround", ar: "استجابة سريعة" },
    image: "/images/scaffolding-manpower.jpg",
    summary: {
      en: "Rapid deployment of TUV and Aramco-certified engineers, QC inspectors, safety officers, welders, riggers, and full-cycle industrial scaffolding (system, tube-and-clamp, suspended swing stages).",
      ar: "تعبئة سريعة للمهندسين ومفتشي الجودة وضباط السلامة واللحامين والريجرز مع منظومة السقالات الصناعية الكاملة من التصميم حتى الفك.",
    },
    scopeBullets: [
      { en: "TUV & Aramco certified welders, riggers & scaffolders", ar: "لحامون وريجرز وفنيو سقالات معتمدون" },
      { en: "Safety officers, QC inspectors & discipline supervisors", ar: "ضباط سلامة ومفتشو جودة ومشرفو تخصصات" },
      { en: "Refinery, power plant & chemical process scaffolding", ar: "سقالات المصافي ومحطات الطاقة والمصانع" },
      { en: "100% GOSI & KSA approved hospital medical coverage", ar: "تغطية كاملة بالتأمينات والتأمين الطبي" },
    ],
    specs: [
      { label: { en: "Workforce Insurance", ar: "التغطية التأمينية" }, value: { en: "GOSI 641665282 + Medical", ar: "تأمينات + تأمين طبي معتمد" } },
      { label: { en: "Scaffold Types", ar: "أنواع السقالات" }, value: { en: "System, Tube & Clamp, Swing", ar: "معيارية، أنابيب، ومعلقة" } },
      { label: { en: "HSE Track Record", ar: "سجل السلامة" }, value: { en: "8+ Years Zero Fatalities", ar: "+8 سنوات بلا وفيات" } },
    ],
    faqs: [
      { q: { en: "Can scaffolding and manpower be bundled with crane or manlift rentals?", ar: "هل يمكن دمج خدمات السقالات والقوى العاملة مع تأجير الرافعات؟" }, a: { en: "Yes. Bundling manpower, scaffolding, and our owned crane/manlift fleet reduces mobilization friction under one contract.", ar: "نعم، دمج الكوادر والسقالات مع أسطول معداتنا يوفر تنسيقاً أسرع تحت عقد واحد." } },
    ],
  },
  {
    slug: "ei-dcs-scada-electrification",
    number: "04",
    featured: true,
    sector: { en: "Electrical & Instrumentation", ar: "الكهرباء والأجهزة الدقيقة" },
    title: { en: "Plant Electrification, DCS/PLC/SCADA & Loop Commissioning", ar: "كهربة المنشآت وأنظمة DCS/PLC/SCADA والفحص والتشغيل" },
    location: { en: "Southern Province Petrochemical & Commercial Sites", ar: "مواقع البتروكيماويات والمجمعات بالمنطقة الجنوبية" },
    client: { en: "Petrochemical, Commercial & Hotel Facilities", ar: "المنشآت البتروكيماوية والتجارية والفنادق" },
    scaleBadge: { en: "Turnkey E&I + O&M", ar: "كهرباء وتحكم وتشغيل" },
    timeline: { en: "Engineering to Commissioning", ar: "من التصميم للتشغيل" },
    image: "/images/hero-industrial.jpg",
    summary: {
      en: "Turnkey E&I scope encompassing marshalling panels, control & safety valves, pressure/temperature/flow instrumentation, perforated cable trays, DCS/PLC/SCADA systems, and certified loop checking.",
      ar: "أعمال كهرباء وأجهزة دقيقة متكاملة تشمل لوحات الربط وصمامات التحكم والأمان ومرسلات القياس وحوامل الكابلات وأنظمة التحكم والمعايرة.",
    },
    scopeBullets: [
      { en: "Transmitters, switches, gauges & control/breather valves", ar: "مرسلات القياس والمفاتيح وصمامات التحكم والأمان" },
      { en: "DCS, PLC, SCADA & fire/gas detection system wiring", ar: "أنظمة التحكم DCS/PLC/SCADA وأنظمة الحريق والغاز" },
      { en: "Cable laying, marshalling panels & impulse piping", ar: "تمديد الكابلات ولوحات الربط وأنابيب الإشارة" },
      { en: "Testing, calibration & loop checking by certified techs", ar: "اختبار ومعايرة وفحص الدوائر بأجهزة معتمدة" },
    ],
    specs: [
      { label: { en: "Controls Scope", ar: "نطاق التحكم" }, value: { en: "DCS, PLC, SCADA, Fire & Gas", ar: "أنظمة تحكم وإنذار متكاملة" } },
      { label: { en: "Engineering Team", ar: "الفريق الهندسي" }, value: { en: "Engineers, Draughtsmen, Techs", ar: "مهندسون ورسامون وفنيون" } },
    ],
    faqs: [
      { q: { en: "Do you support hazardous-area instrumentation?", ar: "هل تنفذون تركيبات الأجهزة الدقيقة في المناطق المصنفة خطرة؟" }, a: { en: "Yes, our E&I teams install and commission hazardous-area control systems, panels, and impulse tubing to strict client safety specs.", ar: "نعم، يتولى فريقنا تركيب ومعايرة أنظمة المناطق الخطرة وفق أدق معايير السلامة." } },
    ],
  },
  {
    slug: "baysh-asphalt-dewatering",
    number: "05",
    featured: true,
    sector: { en: "Asphalt, Earthworks & Dewatering", ar: "السفلتة والأعمال الترابية ونزح المياه" },
    title: { en: "Industrial Corridor Asphalt Surfacing, Road Marking & Dewatering", ar: "سفلتة الطرق الصناعية وتخطيطها وأنظمة نزح المياه الجوفية" },
    location: { en: "Baysh, Al-Darb & Al-Shuqaiq Corridor, Jazan", ar: "ممر بيش والدرب والشقيق، جازان" },
    client: { en: "Industrial Parks, Municipal & Civil Contractors", ar: "المناطق الصناعية والمقاولون المدنيون" },
    scaleBadge: { en: "Roads + Groundwater", ar: "طرق + مياه جوفية" },
    timeline: { en: "Ongoing Operations", ar: "عمليات مستمرة" },
    image: "/images/asphalt-dewatering.jpg",
    summary: {
      en: "Integrated road construction from site survey and soil stabilization to high-quality asphalt paving and thermoplastic road markings, combined with engineered drilling and dewatering systems for high water-table excavations.",
      ar: "أعمال طرق متكاملة من المسح الميداني وتثبيت التربة حتى الرصف الأسفلتي وتخطيط الطرق، مقترنة بحفر وتشغيل أنظمة نزح المياه الجوفية.",
    },
    scopeBullets: [
      { en: "Asphalt surfacing for motorways, access roads & car parks", ar: "رصف الطرق الرئيسية والخدمية ومواقف السيارات" },
      { en: "Backfilling, excavation, soil stabilization & debris clearing", ar: "الحفر والردم وتثبيت التربة وإزالة المخلفات" },
      { en: "Groundwater dewatering design, well-drilling & pumping", ar: "تصميم وحفر وتركيب مضخات نزح المياه الجوفية" },
      { en: "Highway reflector boards & directional traffic signage", ar: "لوحات مرورية عاكسة وإرشادية للطرق" },
    ],
    specs: [
      { label: { en: "Fleet Deployed", ar: "الأسطول المستخدم" }, value: { en: "Graders, Rollers, Dumpers, Pumps", ar: "جريدرات، دكاكات، قلابات، مضخات" } },
      { label: { en: "Service Zone", ar: "منطقة الخدمة" }, value: { en: "Baysh · Jazan · Al-Shuqaiq", ar: "بيش · جازان · الشقيق" } },
    ],
    faqs: [
      { q: { en: "Can dewatering systems run continuously 24/7 during deep foundation pours?", ar: "هل تعمل أنظمة نزح المياه على مدار الساعة أثناء صب الأساسات العميقة؟" }, a: { en: "Yes. We provide standby diesel generators alongside our dewatering pumps to ensure uninterrupted groundwater control.", ar: "نعم، نوفر مولدات ديزل احتياطية مع طواقم متابعة لضمان استمرارية النزح دون توقف." } },
    ],
  },
  {
    slug: "hydro-jetting-waste-turnaround",
    number: "06",
    featured: true,
    sector: { en: "Hydro Jetting & Waste Management", ar: "التنظيف بالضغط وإدارة النفايات" },
    title: { en: "Vessel Hydro Jetting, Chemical Cleaning & 4,000+ MT Waste Logistics", ar: "التنظيف بالضغط العالي وإدارة النفايات بأسطول +4,000 طن متري" },
    location: { en: "Jazan Industrial Belt & Camps, KSA", ar: "الحزام الصناعي والمخيمات بجازان" },
    client: { en: "Process Plants, Camps, Hospitals & Complexes", ar: "المصانع والمخيمات والمستشفيات والمجمعات" },
    scaleBadge: { en: "4,000+ MT Capacity", ar: "سعة +4000 طن متري" },
    timeline: { en: "Scheduled & On-Call", ar: "عقود دورية وفورية" },
    image: "/images/equipment-fleet.jpg",
    summary: {
      en: "High-pressure hydro jetting and chemical cleaning for heat exchangers, towers, and vessels alongside solid-waste compactor haulage, 4,000+ MT liquid vacuum tanker operations, and portable sanitation hire.",
      ar: "تنظيف المبادلات الحرارية والأبراج بالضغط العالي والمواد الكيميائية، وجمع النفايات الصلبة والسائلة بأسطول يتجاوز 4,000 طن متري وتأجير دورات المياه المتنقلة.",
    },
    scopeBullets: [
      { en: "Exchanger, tower, vessel & sewer hydro jetting", ar: "تنظيف المبادلات والأبراج والخطوط بالضغط العالي" },
      { en: "Solid waste compactors, skip luggers & multi-size bins", ar: "ضاغطات وحاويات النفايات الصلبة للمواقع والمجمعات" },
      { en: "4,000+ MT liquid waste & sewage vacuum tankers", ar: "صهاريج شفط النفايات السائلة بسعة تتجاوز 4,000 طن متري" },
      { en: "Portable toilet rental, disinfection & chemical recharge", ar: "تأجير وتعقيم وصيانة دورات المياه المتنقلة" },
    ],
    specs: [
      { label: { en: "Liquid Capacity", ar: "سعة النفايات السائلة" }, value: { en: "4,000+ Metric Tons Fleet", ar: "أسطول يتجاوز 4,000 طن متري" } },
      { label: { en: "Compliance", ar: "الامتثال البيئي" }, value: { en: "Saudi Gov. Environmental Standards", ar: "متوافق مع الضوابط البيئية الحكومية" } },
    ],
    faqs: [
      { q: { en: "Do you service remote construction labor camps as well as plants?", ar: "هل تغطي خدماتكم مخيمات العمال البعيدة بالإضافة للمصانع؟" }, a: { en: "Yes. Our solid waste, sewage tanker, and portable toilet teams regularly service labor camps, construction plots, hotels, schools, and industrial plants.", ar: "نعم، يخدم أسطولنا مخيمات العمال ومواقع الإنشاء والفنادق والمدارس والمجمعات الصناعية." } },
    ],
  },
  {
    slug: "heavy-fleet-generator-om",
    number: "07",
    featured: false,
    sector: { en: "Equipment & Power O&M", ar: "تأجير المعدات وتشغيل المولدات" },
    title: { en: "Owned Heavy Equipment Fleet & Diesel Generator O&M Supply", ar: "تأجير المعدات الثقيلة وتشغيل وصيانة مولدات الديزل" },
    location: { en: "Baysh Yard & Kingdom-Wide Sites", ar: "ساحة بيش وكافة مناطق المملكة" },
    client: { en: "EPC & Civil Subcontractors", ar: "شركات المقاولات والـ EPC" },
    scaleBadge: { en: "35+ Equipment Types", ar: "+35 نوع معدة" },
    timeline: { en: "Short & Long Term", ar: "عقود قصيرة وطويلة الأمد" },
    image: "/images/equipment-fleet.jpg",
    summary: { en: "Dispatch of insured cranes, excavators, wheel loaders, telehandlers, manlifts, compactors, and operated diesel generators with fuel and water tankers.", ar: "توريد وتشغيل الرافعات والحفارات والشيولات والمصاعد والدكاكات ومولدات الديزل مع صهاريج الوقود والمياه." },
    scopeBullets: [
      { en: "RT/Mobile/Crawler cranes, boom trucks & forklifts", ar: "رافعات متحركة ومجنزرة ورافعات شوكية" },
      { en: "Diesel generators with full operation & maintenance", ar: "تشغيل وصيانة كاملة لمولدات الديزل" },
    ],
    specs: [
      { label: { en: "Insurance", ar: "التأمين" }, value: { en: "Motor & Equipment Policy", ar: "تأمين شامل للمركبات والمعدات" } },
    ],
    faqs: [],
  },
  {
    slug: "portacabin-security-fencing",
    number: "08",
    featured: false,
    sector: { en: "Site Mobilization", ar: "تجهيز المواقع" },
    title: { en: "Modular Portacabin Site Complexes & SSD Perimeter Fencing", ar: "مجمعات الغرف الجاهزة وأسيجة الحماية المحيطية" },
    location: { en: "Baysh, Al-Shuqaiq & Jazan, KSA", ar: "بيش والشقيق وجازان" },
    client: { en: "Industrial & Project Camp Developers", ar: "مطورو المواقع والمشاريع الصناعية" },
    scaleBadge: { en: "Prefab + Security", ar: "مبانٍ جاهزة + تسوير" },
    timeline: { en: "Fast-Track Delivery", ar: "تنفيذ سريع" },
    image: "/images/civil-construction.jpg",
    summary: { en: "Turnkey temporary facilities combining insulated sandwich-panel portacabins, site cold stores, and custom-fabricated chain-link, barbed wire, and SSD fencing.", ar: "تجهيزات مؤقتة متكاملة تضم مكاتب وغرف ساندوتش بانل ومخازن مبردة مع تصنيع وتركيب الأسيجة الشبكية والشائكة وأسيجة SSD." },
    scopeBullets: [
      { en: "Light-steel sandwich-panel offices & camps", ar: "مكاتب ومعسكرات من الألواح المعزولة" },
      { en: "Chain-link, heavy mesh & SSD perimeter gates", ar: "أسيجة شبكية وثقيلة وبوابات أمنية" },
    ],
    specs: [
      { label: { en: "Fabrication", ar: "التصنيع" }, value: { en: "In-House Custom Fencing", ar: "تصنيع محلي حسب الطلب" } },
    ],
    faqs: [],
  },
  {
    slug: "safety-wayfinding-signage",
    number: "09",
    featured: false,
    sector: { en: "Safety & Wayfinding", ar: "اللوحات الإرشادية والسلامة" },
    title: { en: "Highway Wayfinding Pylons, Back-Lit Signs & Safety Boards", ar: "اللوحات الطرقية المضيئة ولوحات السلامة الصناعية" },
    location: { en: "Jazan Province & Highways, KSA", ar: "منطقة جازان والطرق السريعة" },
    client: { en: "Campuses, Industrial Parks & Municipalities", ar: "المجمعات والمدن الصناعية والبلديات" },
    scaleBadge: { en: "Heavy Workshop", ar: "ورشة تصنيع ثقيلة" },
    timeline: { en: "Design to Install", ar: "تصميم وتركيب" },
    image: "/images/asphalt-dewatering.jpg",
    summary: { en: "Fabrication and installation of back-lit/front-lit billboards, campus pylons, photoluminescent aluminum safety boards, and traffic signal systems.", ar: "تصنيع وتركيب اللوحات المضيئة وأبراج المجمعات ولوحات السلامة الألمنيوم والفوسفورية وإشارات المرور." },
    scopeBullets: [
      { en: "Back-lit, front-lit, CNG fascia & hoarding billboards", ar: "لوحات مضيئة وواجهات وإعلانات طرقية" },
      { en: "Industrial safety boards & multi-directional traffic signals", ar: "لوحات سلامة صناعية وإشارات مرورية متعددة الاتجاهات" },
    ],
    specs: [
      { label: { en: "Workshop", ar: "الورشة" }, value: { en: "Heavy & Indoor Sign Fabrication", ar: "ورشة لوحات ثقيلة وداخلية" } },
    ],
    faqs: [],
  },
  {
    slug: "warehouse-prefab-turnkey",
    number: "10",
    featured: false,
    sector: { en: "Turnkey Construction", ar: "المقاولات المتكاملة" },
    title: { en: "Industrial Warehouses, Workshops & Administrative Buildings", ar: "المستودعات الصناعية والورش والمباني الإدارية" },
    location: { en: "Jizan & Southern Region, KSA", ar: "جازان والمنطقة الجنوبية" },
    client: { en: "Industrial & Commercial Enterprises", ar: "الشركات الصناعية والتجارية" },
    scaleBadge: { en: "Turnkey EPC", ar: "تسليم مفتاح" },
    timeline: { en: "6 – 12 Months", ar: "6 – 12 شهراً" },
    image: "/images/fabrication-ei.jpg",
    summary: { en: "End-to-end delivery of industrial warehouses, maintenance workshops, administrative offices, mosques, and prefabricated complexes with MEP and exterior painting.", ar: "تنفيذ شامل للمستودعات والورش والمباني الإدارية والمساجد والمباني الجاهزة مع الأعمال الكهروميكانيكية والدهانات." },
    scopeBullets: [
      { en: "Civil foundations, PEB frame & concrete paving", ar: "الأساسات وهياكل PEB والرصف الخرساني" },
      { en: "Electrical, plumbing, glass & protective painting", ar: "الكهرباء والسباكة والزجاج والدهانات" },
    ],
    specs: [
      { label: { en: "Contract Model", ar: "نظام العقد" }, value: { en: "Turnkey Small & Medium Projects", ar: "تسليم مفتاح للمشاريع الصغيرة والمتوسطة" } },
    ],
    faqs: [],
  },
  {
    slug: "industrial-facility-maintenance",
    number: "11",
    featured: false,
    sector: { en: "Facility O&M", ar: "صيانة المرافق والمصانع" },
    title: { en: "Industrial Plant, Food, Steel & Cement Facility Maintenance", ar: "عقود الصيانة الشاملة لمصانع الأغذية والحديد والأسمنت" },
    location: { en: "Kingdom-Wide Industrial Plants", ar: "المصانع في مختلف مناطق المملكة" },
    client: { en: "Manufacturing, Food & Metals Sectors", ar: "قطاعات التصنيع والأغذية والمعادن" },
    scaleBadge: { en: "Annual O&M", ar: "عقود صيانة سنوية" },
    timeline: { en: "Continuous Contract", ar: "عقد مستمر" },
    image: "/images/scaffolding-manpower.jpg",
    summary: { en: "Cost-effective preventative and corrective facility maintenance covering electrical, plumbing, structural upkeep, glazing, power washing, pest control, and landscaping.", ar: "عقود صيانة وقائية ودورية تشمل الكهرباء والسباكة والنظافة والغسيل بالضغط والدهانات وتركيب الزجاج والتشجير." },
    scopeBullets: [
      { en: "Electrical support, plumbing & general structural repairs", ar: "الصيانة الكهربائية والصحية والأعمال العامة" },
      { en: "Power wash, interior/exterior glass & landscaping", ar: "الغسيل بالضغط والواجهات الزجاجية والتشجير" },
    ],
    specs: [
      { label: { en: "Focus", ar: "الهدف" }, value: { en: "Zero Downtime & Cost Efficiency", ar: "تقليل الأعطال ورفع الكفاءة" } },
    ],
    faqs: [],
  },
  {
    slug: "material-supply-procurement",
    number: "12",
    featured: false,
    sector: { en: "Industrial Trading", ar: "التوريد والتجارة الصناعية" },
    title: { en: "Bulk Structural Steel, Piping, Flanges & Safety PPE Procurement", ar: "توريد الحديد الإنشائي والأنابيب والفلانشات ومعدات السلامة" },
    location: { en: "Baysh Hub & Site Delivery, KSA", ar: "مركز بيش والتوصيل للمواقع" },
    client: { en: "Construction & Turnaround Contractors", ar: "شركات المقاولات والصيانة" },
    scaleBadge: { en: "Stock + Special Order", ar: "مخزون + طلبات خاصة" },
    timeline: { en: "Immediate Dispatch", ar: "توريد فوري" },
    image: "/images/civil-construction.jpg",
    summary: { en: "Single-source supply of safety equipment, pipes & fittings, flanges, structural steel, scaffolding hardware, adhesives, welding consumables, and special-order items.", ar: "مصدر موحد لتوريد معدات السلامة والأنابيب والفلانشات والحديد الإنشائي ومواد السقالات ومستلزمات اللحام مع خدمة الطلبات الخاصة." },
    scopeBullets: [
      { en: "Pipes, fittings, flanges & structural steel sections", ar: "أنابيب ووصلات وفلانشات ومقاطع حديد إنشائي" },
      { en: "Safety PPE, fasteners, electrical & plumbing parts", ar: "مهمات السلامة والمثبتات والأجزاء الكهربائية والصحية" },
    ],
    specs: [
      { label: { en: "Fulfillment", ar: "التوريد" }, value: { en: "Stocked + Special Order Procurement", ar: "مخزون جاهز + تأمين طلبات خاصة" } },
    ],
    faqs: [],
  },
];

