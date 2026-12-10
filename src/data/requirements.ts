import type { LocalizedText } from "./company";

export interface ManpowerRequirement {
  id: string;
  status: "urgent" | "active";
  postedAt: string;
  project: LocalizedText;
  title: LocalizedText;
  badge: LocalizedText;
  positions: number;
  rate: LocalizedText;
  duration: LocalizedText;
  salaryCycle: LocalizedText;
  food: LocalizedText;
  accommodation: LocalizedText;
  docs: LocalizedText[];
}

export interface CareerOpening {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  type: LocalizedText;
  department: LocalizedText;
  summary: LocalizedText;
  requirements: LocalizedText[];
}

export const URGENT_REQUIREMENTS: ManpowerRequirement[] = [
  {
    id: "6g-welder-baysh",
    status: "urgent",
    postedAt: "10 Dec 2026",
    project: { en: "Jazan Industrial Corridor Project", ar: "مشروع الممر الصناعي بجازان" },
    title: { en: "6G Carbon Steel Welder", ar: "لحام أنابيب 6G فولاذ كربوني" },
    badge: { en: "TUV & Aramco Approved", ar: "اعتماد TUV وأرامكو" },
    positions: 12,
    rate: { en: "35 SAR / hour", ar: "35 ريال / ساعة" },
    duration: { en: "Long Term", ar: "عقد طويل الأجل" },
    salaryCycle: { en: "Monthly", ar: "شهري" },
    food: { en: "Provided by company", ar: "مؤمن من الشركة" },
    accommodation: { en: "Provided by company", ar: "سكن مؤمن من الشركة" },
    docs: [
      { en: "Valid Iqama", ar: "إقامة سارية" },
      { en: "KSA Medical Insurance", ar: "تأمين طبي معتمد" },
      { en: "6G Welding Certificate", ar: "شهادة لحام 6G" },
    ],
  },
  {
    id: "scaffolding-supervisor-jazan",
    status: "urgent",
    postedAt: "10 Dec 2026",
    project: { en: "Baysh Power & Substation Package", ar: "مشروع محطة الطاقة والفرعية – بيش" },
    title: { en: "Scaffolding Supervisor (TUV / Aramco)", ar: "مشرف سقالات معتمد (TUV / أرامكو)" },
    badge: { en: "TUV Certified", ar: "شهادة TUV" },
    positions: 4,
    rate: { en: "42 SAR / hour", ar: "42 ريال / ساعة" },
    duration: { en: "Long Term", ar: "عقد طويل الأجل" },
    salaryCycle: { en: "Monthly", ar: "شهري" },
    food: { en: "Provided by company", ar: "مؤمن من الشركة" },
    accommodation: { en: "Provided by company", ar: "سكن مؤمن من الشركة" },
    docs: [
      { en: "Valid Iqama", ar: "إقامة سارية" },
      { en: "TUV / Aramco Supervisor Card", ar: "بطاقة إشراف معتمدة" },
    ],
  },
  {
    id: "ei-instrument-tech-shuqaiq",
    status: "urgent",
    postedAt: "08 Dec 2026",
    project: { en: "Al-Shuqaiq Process & E&I Works", ar: "أعمال الكهرباء والأجهزة – الشقيق" },
    title: { en: "E&I Technician (DCS / Loop Check)", ar: "فني كهرباء وأجهزة دقيقة (DCS / معايرة)" },
    badge: { en: "Aramco / SEC Standard", ar: "معيار أرامكو / الكهرباء" },
    positions: 6,
    rate: { en: "28 SAR / hour", ar: "28 ريال / ساعة" },
    duration: { en: "Long Term", ar: "عقد طويل الأجل" },
    salaryCycle: { en: "Monthly", ar: "شهري" },
    food: { en: "Provided by company", ar: "مؤمن من الشركة" },
    accommodation: { en: "Provided by company", ar: "سكن مؤمن من الشركة" },
    docs: [
      { en: "Valid Iqama", ar: "إقامة سارية" },
      { en: "GOSI & Medical Insurance", ar: "تأمينات وتأمين طبي" },
    ],
  },
  {
    id: "certified-rigger-baysh",
    status: "active",
    postedAt: "05 Dec 2026",
    project: { en: "Jazan Industrial Corridor Project", ar: "مشروع الممر الصناعي بجازان" },
    title: { en: "Certified Rigger (Level II / III)", ar: "فني رفع وتحميل معتمد (Rigger)" },
    badge: { en: "TUV Approved", ar: "اعتماد TUV" },
    positions: 8,
    rate: { en: "26 SAR / hour", ar: "26 ريال / ساعة" },
    duration: { en: "Long Term", ar: "عقد طويل الأجل" },
    salaryCycle: { en: "Monthly", ar: "شهري" },
    food: { en: "Provided by company", ar: "مؤمن من الشركة" },
    accommodation: { en: "Provided by company", ar: "سكن مؤمن من الشركة" },
    docs: [
      { en: "Valid Iqama", ar: "إقامة سارية" },
      { en: "Valid Rigging Card", ar: "بطاقة ريجر سارية" },
    ],
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: "civil-qc-engineer",
    title: { en: "Civil & Structural QC Engineer", ar: "مهندس جودة مدني وإنشائي" },
    location: { en: "Baysh – Jizan Sites", ar: "مواقع بيش – جازان" },
    type: { en: "Full-time", ar: "دوام كامل" },
    department: { en: "Civil Engineering & Contracting", ar: "الهندسة المدنية والمقاولات" },
    summary: {
      en: "Oversee substation buildings, equipment foundations, underground duct-banks, pre-cast pipe racks, and asphalt QA/QC testing.",
      ar: "الإشراف على جودة الأعمال الخرسانية ومباني المحطات الفرعية وقنوات الكابلات والهياكل مسبقة الصب وأعمال السفلتة.",
    },
    requirements: [
      { en: "B.Sc. Civil Engineering with 5+ yrs KSA industrial experience", ar: "بكالوريوس هندسة مدنية وخبرة +5 سنوات في المشاريع الصناعية" },
      { en: "Familiarity with ACI/ASTM concrete & road compaction specs", ar: "إلمام بمواصفات الخرسانة والاختبارات الترابية والأسفلتية" },
    ],
  },
  {
    id: "hse-safety-officer",
    title: { en: "HSE Safety Officer (NEBOSH / IOSH)", ar: "مسؤول سلامة وصحة مهنية" },
    location: { en: "Jazan & Al-Shuqaiq Sites", ar: "مواقع جازان والشقيق" },
    type: { en: "Full-time", ar: "دوام كامل" },
    department: { en: "Health, Safety & Environment", ar: "السلامة والصحة المهنية والبيئة" },
    summary: {
      en: "Enforce AL NASR's zero-fatality EHS Manual across civil, scaffolding, hydro jetting, and E&I work fronts with daily toolbox briefings.",
      ar: "تطبيق دليل السلامة والبيئة الخالي من الحوادث عبر مواقع المدني والسقالات والتنظيف بالضغط العالي والكهرباء.",
    },
    requirements: [
      { en: "NEBOSH IGC / OSHA 30-hr certification", ar: "شهادة NEBOSH IGC أو OSHA معتمدة" },
      { en: "Strong hazard inspection & permit-to-work experience", ar: "خبرة في تصاريح العمل والتفتيش الميداني اليومي" },
    ],
  },
  {
    id: "ei-site-supervisor",
    title: { en: "Electrical & Instrumentation Supervisor", ar: "مشرف أعمال الكهرباء والأجهزة الدقيقة" },
    location: { en: "Baysh / Jazan Corridor", ar: "بيش / جازان" },
    type: { en: "Full-time", ar: "دوام كامل" },
    department: { en: "Electrical & Instrumentation", ar: "الكهرباء والأجهزة الدقيقة" },
    summary: {
      en: "Lead cable tray, marshalling panel, transmitter, control valve, and DCS/PLC loop-check teams across industrial and substation packages.",
      ar: "قيادة فرق تمديد الكابلات ولوحات الربط وتركيب وفحص مرسلات القياس وصمامات التحكم وأنظمة DCS/PLC.",
    },
    requirements: [
      { en: "7+ years in petrochemical or substation E&I supervision", ar: "خبرة +7 سنوات في الإشراف على أعمال الكهرباء والأجهزة" },
      { en: "Loop-checking & calibration coordination skills", ar: "إتقان إجراءات الاختبار والمعايرة وفحص الدوائر" },
    ],
  },
  {
    id: "certified-scaffolders",
    title: { en: "Certified Industrial Scaffolders (Tube & System)", ar: "فنيو سقالات صناعية معتمدون" },
    location: { en: "Baysh & Kingdom-Wide Projects", ar: "بيش وكافة مناطق المملكة" },
    type: { en: "Full-time / Project", ar: "دوام كامل / مشاريع" },
    department: { en: "Scaffolding Services", ar: "قسم السقالات" },
    summary: {
      en: "Erect, modify, and dismantle system, frame-and-brace, tube-and-clamp, and suspended scaffolding safely at height.",
      ar: "تركيب وتعديل وفك أنظمة السقالات الصناعية والمنصات المعلقة وفق أعلى معايير السلامة.",
    },
    requirements: [
      { en: "Valid TUV or third-party scaffolder certification", ar: "شهادة اعتماد سارية في السقالات الصناعية" },
      { en: "Transferable Iqama & medical clearance", ar: "إقامة قابلة للنقل ولياقة طبية" },
    ],
  },
  {
    id: "heavy-equipment-operators",
    title: { en: "Heavy Equipment & Crane Operators", ar: "مشغلو الرافعات والمعدات الثقيلة" },
    location: { en: "Baysh Yard & Jazan Sites", ar: "ساحة بيش ومواقع جازان" },
    type: { en: "Full-time", ar: "دوام كامل" },
    department: { en: "Equipment Rental Division", ar: "قسم تأجير المعدات" },
    summary: {
      en: "Operate mobile/RT cranes, excavators with jack hammers, graders, wheel loaders, telehandlers, and articulated manlifts.",
      ar: "تشغيل الرافعات المتحركة والحفارات والجريدرات والشيولات والرافعات التلسكوبية وفق اشتراطات السلامة.",
    },
    requirements: [
      { en: "Valid KSA heavy license + TUV operator card where applicable", ar: "رخصة قيادة ثقيلة سارية + شهادة مشغل معتمدة" },
    ],
  },
  {
    id: "peb-fabricator-welder",
    title: { en: "PEB Steel Fabricators & Carbon-Steel Welders", ar: "فنيو تصنيع هياكل PEB ولحامون" },
    location: { en: "Baysh Workshop & Site", ar: "ورشة بيش والمواقع" },
    type: { en: "Full-time", ar: "دوام كامل" },
    department: { en: "Fabrication & Welding", ar: "التصنيع واللحام" },
    summary: {
      en: "Fabricate and weld structural steel, skids, metering sets, pipe spools, and high-pressure pipeline assemblies.",
      ar: "تصنيع ولحام الهياكل الفولاذية ووحدات القياس والأنابيب عالية الضغط في الورشة والمواقع.",
    },
    requirements: [
      { en: "Blueprint reading & multi-process carbon steel welding experience", ar: "قراءة المخططات الهندسية وإتقان لحام الفولاذ الكربوني" },
    ],
  },
];

