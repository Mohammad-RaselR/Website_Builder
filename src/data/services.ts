import type { LocalizedText } from "./company";

export interface ServicePillar {
  slug: string;
  code: string;
  image: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  heroSubtitle: LocalizedText;
  overview: LocalizedText;
  checklist: LocalizedText[];
  scopeItems: { title: LocalizedText; desc: LocalizedText }[];
  capabilitiesTitle: LocalizedText;
  capabilities: { label: LocalizedText; value: LocalizedText }[];
  referenceProjects: { year: string; title: LocalizedText; client: LocalizedText; metric: LocalizedText }[];
  faqs: { q: LocalizedText; a: LocalizedText }[];
  kpis: { value: string; label: LocalizedText }[];
}

export interface MajorServiceDirectoryItem {
  id: string;
  number: string;
  pillarSlug: string;
  category: "Civil & Infrastructure" | "MEP & Fabrication" | "Equipment & Fleet" | "Manpower & Safety" | "Industrial & Environmental";
  title: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
}

export interface EquipmentItem {
  name: string;
  category: "Cranes & Lifting" | "Earthmoving & Compaction" | "Power & Welding" | "Transport & Tankers";
  spec: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "civil",
    code: "01",
    image: "/images/civil-construction.jpg",
    title: { en: "Civil & Turnkey Contracting", ar: "الأعمال المدنية والمقاولات المتكاملة" },
    shortDesc: {
      en: "Substation buildings, heavy concrete foundations, cable trenches, pre-cast structures, asphalt roads, and dewatering systems.",
      ar: "مباني المحطات الفرعية، القواعد الخرسانية الثقيلة، خنادق الكابلات، الهياكل مسبقة الصب، أعمال السفلتة، وأنظمة نزح المياه.",
    },
    heroSubtitle: {
      en: "Turnkey small & medium contracting, structural civil engineering, asphalt road works, and groundwater dewatering built for Saudi industrial standards.",
      ar: "مقاولات متكاملة للمشاريع الصغيرة والمتوسطة، الهندسة المدنية، أعمال السفلتة والطرق، وأنظمة نزح المياه وفق أعلى المعايير الصناعية.",
    },
    overview: {
      en: "AL NASR undertakes turnkey civil engineering and contracting scopes spanning substation buildings, underground duct-banks, cable trenches, heavy concrete structures, equipment foundations, pre-cast manholes and pipe-rack frames, U-ditch/V-ditch drainage, asphalt paving, and industrial site dewatering.",
      ar: "تنفذ مؤسسة النصر مشاريع المقاولات المتكاملة والأعمال المدنية التي تشمل مباني المحطات الفرعية، ومجاري الكابلات الأرضية، والأساسات الخرسانية الثقيلة للمعدات، وغرف التفتيش مسبقة الصب، وأعمال الطرق والسفلتة ونزح المياه.",
    },
    checklist: [
      { en: "Turnkey Small & Medium Building & Industrial Contracts", ar: "تنفيذ مشاريع المباني والمستودعات والورش بنظام تسليم المفتاح" },
      { en: "Heavy Equipment Foundations & Underground Duct-Banks", ar: "الأساسات الخرسانية الثقيلة وقنوات الكابلات الأرضية" },
      { en: "Road Surfacing, Asphalt Paving, Backfilling & Soil Stabilization", ar: "رصف الطرق والسفلتة والردم والتسوية وتثبيت التربة" },
      { en: "Complete Dewatering Design, Drilling & Groundwater Control", ar: "تصميم وحفر وتوريد وتشغيل أنظمة نزح المياه الجوفية" },
    ],
    scopeItems: [
      {
        title: { en: "Heavy Concrete & Equipment Foundations", ar: "الخرسانة الثقيلة وأساسات المعدات" },
        desc: { en: "Substation buildings, heavy concrete structures, equipment foundations, pre-cast manholes, and pre-cast pipe-rack frames.", ar: "مباني المحطات الفرعية والأساسات الثقيلة وغرف التفتيش وإطارات حوامل الأنابيب مسبقة الصب." },
      },
      {
        title: { en: "Cable Trenches & Underground Duct-Banks", ar: "خنادق الكابلات والقنوات الأرضية" },
        desc: { en: "Excavation, backfilling, concrete duct-bank encasement, U-ditch, V-ditch, and concrete paving corridors.", ar: "أعمال الحفر والردم وتغليف قنوات الكابلات وقنوات تصريف المياه الخرسانية." },
      },
      {
        title: { en: "Turnkey Buildings & City Beautification", ar: "المباني المتكاملة وتحسين المواقع" },
        desc: { en: "Warehouses, workshops, administrative buildings, mosques, prefabricated structures, and sewerage/water treatment works.", ar: "المستودعات والورش والمباني الإدارية والمساجد والمباني الجاهزة ومحطات الصرف ومعالجة المياه." },
      },
      {
        title: { en: "Asphalt Works & Earthworks", ar: "أعمال السفلتة والتمهيد الترابي" },
        desc: { en: "On-site surveys, road construction, car-park surfacing, motorway & trunk-road markings, excavation, and leveling.", ar: "رصف الطرق ومواقف السيارات وتخطيط المسارات وأعمال الحفر والردم والتسوية." },
      },
      {
        title: { en: "Dewatering Systems", ar: "أنظمة نزح المياه الجوفية" },
        desc: { en: "Result-oriented groundwater control covering initial engineering design, drilling, pump equipment supply, and full installation.", ar: "حلول متكاملة للتحكم بالمياه الجوفية تشمل التصميم الهندسي والحفر وتوريد وتركيب المضخات." },
      },
      {
        title: { en: "Fencing, Portacabins & Signage Civil Prep", ar: "التسوير والغرف الجاهزة وتأسيس اللوحات" },
        desc: { en: "SSD-type perimeter fences, modular portacabin pads, and heavy foundation bases for road gantries and safety pylons.", ar: "أسيجة الحماية، وقواعد الغرف الجاهزة، وأساسات اللوحات المرورية والإنشائية." },
      },
    ],
    capabilitiesTitle: { en: "Civil & Infrastructure Execution Snapshot", ar: "ملخص القدرات التنفيذية المدنية" },
    capabilities: [
      { label: { en: "Concrete & Civil Structures", ar: "المنشآت الخرسانية" }, value: { en: "Substation buildings, pipe racks, heavy foundations", ar: "محطات فرعية، حوامل أنابيب، أساسات ثقيلة" } },
      { label: { en: "Underground & Drainage", ar: "الأعمال الأرضية والتصريف" }, value: { en: "Duct-banks, cable trenches, U-ditch & V-ditch", ar: "قنوات كابلات، خنادق، قنوات تصريف خرسانية" } },
      { label: { en: "Turnkey Facilities", ar: "المرافق المتكاملة" }, value: { en: "Warehouses, workshops, admin blocks, mosques", ar: "مستودعات، ورش، مبانٍ إدارية، مساجد" } },
      { label: { en: "Surfacing & Earthworks", ar: "السفلتة والتمهيد" }, value: { en: "Asphalt paving, road marking, soil stabilization", ar: "رصف أسفلتي، تخطيط طرق، تثبيت تربة" } },
      { label: { en: "Groundwater Control", ar: "التحكم بالمياه الجوفية" }, value: { en: "Design, well-drilling, dewatering installation", ar: "تصميم، حفر آبار، تركيب أنظمة نزح" } },
      { label: { en: "Safety Compliance", ar: "الالتزام بالسلامة" }, value: { en: "8+ yrs zero fatalities & zero serious injuries", ar: "+8 سنوات دون وفيات أو إصابات جسيمة" } },
    ],
    referenceProjects: [
      { year: "2025", title: { en: "Substation Building & Underground Duct-Banks", ar: "مبنى محطة فرعية وقنوات كابلات أرضية" }, client: { en: "Industrial Power Corridor · Jazan", ar: "الممر الصناعي للطاقة · جازان" }, metric: { en: "Civil + cable trench package", ar: "حزمة مدنية + خنادق كابلات" } },
      { year: "2024", title: { en: "Pre-Cast Pipe-Rack Frames & Equipment Foundations", ar: "إطارات حوامل أنابيب مسبقة الصب وأساسات معدات" }, client: { en: "Petrochemical Facility Support", ar: "دعم منشأة بتروكيماوية" }, metric: { en: "Heavy concrete + manholes", ar: "خرسانة ثقيلة + غرف تفتيش" } },
      { year: "2024", title: { en: "Access Road Asphalt Surfacing & Dewatering", ar: "سفلتة طرق خدمية ونزح مياه جوفية" }, client: { en: "Baysh Industrial Development", ar: "التطوير الصناعي · بيش" }, metric: { en: "Full earthworks + road marking", ar: "أعمال ترابية + سفلتة وتخطيط" } },
    ],
    faqs: [
      { q: { en: "Do you handle turnkey building projects from excavation to handover?", ar: "هل تنفذون المشاريع الإنشائية المتكاملة من الحفر حتى التسليم؟" }, a: { en: "Yes. We execute small and medium construction projects on a turnkey basis including excavation, backfilling, heavy concrete, MEP/electro-mechanical works, paving, and finishing.", ar: "نعم، ننفذ المشاريع الإنشائية الصغيرة والمتوسطة بنظام تسليم المفتاح بدءاً من الحفر والردم والخرسانة حتى الأعمال الكهروميكانيكية والتشطيب." } },
      { q: { en: "Do you provide dewatering engineering as well as pumps?", ar: "هل تشمل خدمات نزح المياه التصميم الهندسي وتوريد المعدات معاً؟" }, a: { en: "Yes, our dewatering division covers initial groundwater design, drilling, equipment supply, and full on-site installation and operation.", ar: "نعم، يغطي قسم نزح المياه التصميم الأولي والحفر وتوريد المضخات والتركيب والتشغيل الكامل بالموقع." } },
    ],
    kpis: [
      { value: "8+ Yrs", label: { en: "Zero-Fatality Safety Record", ar: "سجل سلامة خالٍ من الحوادث" } },
      { value: "Turnkey", label: { en: "Civil + Electro-Mechanical", ar: "مدني + كهروميكانيكي متكامل" } },
      { value: "Pre-Cast", label: { en: "Manholes & Pipe Racks", ar: "غرف تفتيش وحوامل أنابيب" } },
      { value: "24/7", label: { en: "Dewatering & Site Control", ar: "تشغيل متواصل لنزح المياه" } },
    ],
  },
  {
    slug: "fabrication-ei",
    code: "02",
    image: "/images/fabrication-ei.jpg",
    title: { en: "Fabrication, Welding & E&I", ar: "التصنيع واللحام والكهرباء والأجهزة الدقيقة" },
    shortDesc: {
      en: "PEB structural steel fabrication & erection, high-pressure pipeline welding, and turnkey Electrical & Instrumentation with DCS/PLC/SCADA.",
      ar: "تصنيع وتركيب الهياكل الحديدية (PEB)، لحام خطوط الضغط العالي، وأعمال الكهرباء والأجهزة الدقيقة وأنظمة DCS/PLC/SCADA.",
    },
    heroSubtitle: {
      en: "Single-source PEB steel fabrication, ASME/carbon-steel pipe spooling, and full E&I engineering, installation, calibration, and loop checking.",
      ar: "مصدر موحد لتصنيع الهياكل الفولاذية ولحام الأنابيب عالية الضغط والتركيبات الكهربائية والأجهزة الدقيقة والمعايرة.",
    },
    overview: {
      en: "AL NASR delivers PEB structural fabrication & erection, plate work, bridge girders, skids, metering sets, and high-pressure pipeline welding alongside full-scope Electrical & Instrumentation (E&I) contracting—covering substations, DCS/PLC/SCADA, transmitters, control valves, cabling, loop checking, and commissioning.",
      ar: "تقدم مؤسسة النصر خدمات تصنيع وتركيب الهياكل الفولاذية والمباني سابقة التجهيز (PEB) وأعمال الألواح والأنابيب ذات الضغط العالي، إلى جانب عقود الكهرباء والأجهزة الدقيقة الكاملة من المحطات الفرعية وأنظمة التحكم حتى الاختبار والمعايرة.",
    },
    checklist: [
      { en: "PEB Structural Steel Fabrication & Erection", ar: "تصنيع وتركيب المباني والهياكل الحديدية (PEB)" },
      { en: "Carbon Steel, Heavy Wall & In-Service Pipeline Welding", ar: "لحام الفولاذ الكربوني والأنابيب عالية الضغط" },
      { en: "DCS, PLC, SCADA & Hazardous Area Control Systems", ar: "أنظمة DCS وPLC وSCADA وأنظمة المناطق الخطرة" },
      { en: "Certified Calibration, Loop Checking & Commissioning", ar: "اختبار ومعايرة وفحص الدوائر والتشغيل التجريبي" },
    ],
    scopeItems: [
      {
        title: { en: "Structural Steel & PEB Erection", ar: "الهياكل الفولاذية ومباني PEB" },
        desc: { en: "Design, workshop fabrication, and site erection of structural steel, miscellaneous steel, plate work, and bridge girders.", ar: "تصميم وتصنيع وتركيب الهياكل الفولاذية، وأعمال الألواح، وكمرات الجسور." },
      },
      {
        title: { en: "Pipe Spooling, Skids & Pipeline Welding", ar: "تجميع الأنابيب واللحام الصناعي" },
        desc: { en: "Skids & metering sets, field pipe spooling, cross-country pipelines, and welding on in-service high-pressure lines.", ar: "تصنيع وحدات القياس والأنابيب الميدانية ولحام الخطوط العابرة وخطوط الضغط العالي." },
      },
      {
        title: { en: "Instrumentation & Field Devices", ar: "الأجهزة الدقيقة وصمامات التحكم" },
        desc: { en: "Supply & installation of pressure/temp/flow/level transmitters, gauges, control/on-off/safety/breather valves, panels, and junction boxes.", ar: "توريد وتركيب مرسلات الضغط والحرارة والتدفق، وصمامات التحكم والأمان، ولوحات التوصيل." },
      },
      {
        title: { en: "DCS, PLC, SCADA & Fire/Gas Systems", ar: "أنظمة التحكم والإنذار" },
        desc: { en: "Marshalling panels, impulse piping, instrument air/gas tubing, cable laying, perforated cable trays, and fire & gas loops.", ar: "لوحات الربط، وأنابيب الإشارة، وتمديد الكابلات وحواملها، وأنظمة الحريق والغاز." },
      },
    ],
    capabilitiesTitle: { en: "Fabrication & E&I Technical Scope", ar: "القدرات الفنية للتصنيع والكهرباء والأجهزة" },
    capabilities: [
      { label: { en: "Steel & Workshop", ar: "التصنيع الفولاذي" }, value: { en: "PEB buildings, plate work, bridge girders, machining", ar: "مباني PEB، ألواح، كمرات، تشغيل ميكانيكي" } },
      { label: { en: "Piping & Welding", ar: "الأنابيب واللحام" }, value: { en: "Carbon steel, heavy-wall piping, skids, metering sets", ar: "فولاذ كربوني، أنابيب سميكة، وحدات قياس" } },
      { label: { en: "Control Systems", ar: "أنظمة التحكم" }, value: { en: "DCS, PLC, SCADA, Fire & Gas, Hazardous area", ar: "DCS / PLC / SCADA وأنظمة المناطق الخطرة" } },
      { label: { en: "Testing & QA", ar: "الاختبار والمعايرة" }, value: { en: "Calibration, loop checking with certified test gear", ar: "معايرة وفحص حلقات بأجهزة اختبار معتمدة" } },
      { label: { en: "Facilities Served", ar: "القطاعات المستفيدة" }, value: { en: "Oil & Gas, Petrochemical, Power, Commercial, Hotels", ar: "النفط والغاز، البتروكيماويات، الطاقة، المجمعات" } },
    ],
    referenceProjects: [
      { year: "2025", title: { en: "PEB Warehouse Fabrication & Erection", ar: "تصنيع وتركيب مستودعات هيكلية (PEB)" }, client: { en: "Industrial Logistics Yard · Jizan", ar: "ساحة لوجستية صناعية · جازان" }, metric: { en: "Workshop + site erection", ar: "تصنيع بالورشة + تركيب ميداني" } },
      { year: "2024", title: { en: "Process E&I Loop Checking & Valve Instrumentation", ar: "فحص الدوائر وتركيب أجهزة القياس والصمامات" }, client: { en: "Petrochemical Turnaround Scope", ar: "أعمال صيانة وتطوير بتروكيماوية" }, metric: { en: "DCS / PLC + impulse tubing", ar: "لوحات تحكم + أنابيب قياس" } },
    ],
    faqs: [
      { q: { en: "Do you handle both fabrication in workshop and installation on site?", ar: "هل تتولون التصنيع في الورشة والتركيب في الموقع معاً؟" }, a: { en: "Yes. We provide complete design, engineering, workshop fabrication (plus strategic fabricator partnerships for peak tonnage), and site erection.", ar: "نعم، نغطي التصميم والهندسة والتصنيع بالورشة والتركيب الميداني الكامل عبر فريقنا وشركائنا الاستراتيجيين." } },
      { q: { en: "Are your E&I technicians equipped for live calibration and loop checking?", ar: "هل فنيو الكهرباء والأجهزة مجهزون لأعمال المعايرة وفحص الحلقات؟" }, a: { en: "Yes. Our engineers, draughtsmen, supervisors, and technicians execute full testing, calibration, and loop checking using certified test equipment.", ar: "نعم، ينفذ مهندسونا وفنيونا اختبارات المعايرة وفحص الدوائر باستخدام أجهزة فحص ومعايرة معتمدة." } },
    ],
    kpis: [
      { value: "PEB", label: { en: "Structural Fabrication & Erection", ar: "تصنيع وتركيب الهياكل" } },
      { value: "DCS/PLC", label: { en: "SCADA & Instrumentation", ar: "أنظمة التحكم والأجهزة" } },
      { value: "6G / HP", label: { en: "Carbon & Pipeline Welding", ar: "لحام خطوط الضغط العالي" } },
      { value: "100%", label: { en: "Certified Calibration Gear", ar: "أجهزة فحص ومعايرة معتمدة" } },
    ],
  },
  {
    slug: "rental",
    code: "03",
    image: "/images/equipment-fleet.jpg",
    title: { en: "Heavy Equipment & Vehicle Rental", ar: "تأجير المعدات الثقيلة والمركبات" },
    shortDesc: {
      en: "35+ machinery categories: cranes (RT/Mobile/Crawler), excavators, loaders, manlifts, scissor lifts, compactors, generators, tankers & buses.",
      ar: "أكثر من 35 فئة من المعدات: الرافعات، الحفارات، الشيولات، الرافعات التلسكوبية والمقصية، الدكاكات، المولدات، الصهاريج والحافلات.",
    },
    heroSubtitle: {
      en: "Well-maintained construction equipment, power generators (with O&M), earthmoving machinery, tankers, trailers, and crew transport ready for dispatch.",
      ar: "أسطول جاهز ومؤمن بالكامل من معدات الإنشاء والمولدات الكهربائية وناقلات المياه والوقود وحافلات نقل الكوادر.",
    },
    overview: {
      en: "AL NASR Equipment Rental Division provides construction and industrial contractors with reliable heavy machinery, power generation equipment (diesel generators with full operation & maintenance), lifting cranes, earthmoving units, water/fuel tankers, and crew buses covered by motor and equipment insurance.",
      ar: "يوفر قسم تأجير المعدات بمؤسسة النصر للشركات الصناعية والإنشائية أحدث المعدات الثقيلة، ومولدات الديزل مع التشغيل والصيانة، والرافعات، وصهاريج المياه والوقود، وحافلات النقل المغطاة تأمينياً بالكامل.",
    },
    checklist: [
      { en: "35+ Heavy Equipment & Vehicle Categories", ar: "أكثر من 35 نوعاً من المعدات الثقيلة والمركبات" },
      { en: "Diesel Generator Operation & Maintenance (O&M)", ar: "تشغيل وصيانة مولدات الديزل والطاقة" },
      { en: "Full Motor & Equipment Insurance Coverage", ar: "تغطية تأمينية شاملة لجميع المركبات والمعدات" },
      { en: "Available Bare or with Certified Operators", ar: "متوفرة للتأجير مع مشغلين معتمدين أو بدون" },
    ],
    scopeItems: [
      {
        title: { en: "Cranes, Forklifts & Aerial Work Platforms", ar: "الرافعات والرافعات الشوكية والمصاعد" },
        desc: { en: "RT/Mobile/Crawler Cranes, Boom Trucks, Forklifts, Telehandlers, Telescopic & Articulated Man Lifts, Diesel & Electric Scissor Lifts.", ar: "رافعات متحركة ومجنزرة، سيارات بوم، رافعات شوكية وتلسكوبية، مصاعد أفراد مقصية وتلسكوبية." },
      },
      {
        title: { en: "Earthmoving & Compaction Fleet", ar: "معدات الحفر والتمهيد والدك" },
        desc: { en: "Bulldozers, Graders, Wheel Loaders, Bobcats, Excavators & Jack-Hammer Excavators, Roller/Plate/Jumping Compactors.", ar: "بلدوزرات، جريدرات، شيولات، بوب كات، حفارات مع دقاقات، ودكاكات بمختلف الأحجام." },
      },
      {
        title: { en: "Power, Air, Lighting & Welding", ar: "المولدات والضواغط ومكائن اللحام" },
        desc: { en: "Diesel Generators (with O&M), Air Compressors, Tower Lights, Electrical & Diesel Welding Machines.", ar: "مولدات ديزل مع الصيانة، ضواغط هواء، أبراج إنارة، مكائن لحام كهربائية وديزل." },
      },
      {
        title: { en: "Tankers, Trailers, Mixers & Crew Transport", ar: "الصهاريج والمقطورات وحافلات النقل" },
        desc: { en: "Diesel & Water Tankers, Vacuum & Super Sucker Trucks, 16m³/24m³ Dump Trucks, Skip Trucks, Concrete Mixers, Low/Flat Bed Trailers, Dyna, Pickups, Tata/GMC/Coaster/Hiace Buses.", ar: "صهاريج ديزل ومياه، شاحنات شفط، قلابات 16 و24م³، خلاطات خرسانة، لو بد وفلات بد، وحافلات نقل عمال." },
      },
    ],
    capabilitiesTitle: { en: "Fleet Readiness & Rental Standards", ar: "معايير الجاهزية وتأجير الأسطول" },
    capabilities: [
      { label: { en: "Fleet Breadth", ar: "تنوع الأسطول" }, value: { en: "35+ distinct machine & vehicle types listed", ar: "أكثر من 35 فئة من المعدات والمركبات" } },
      { label: { en: "Generator O&M", ar: "تشغيل المولدات" }, value: { en: "Full operation, fuel supply & servicing", ar: "تشغيل وصيانة وإمداد وقود كامل" } },
      { label: { en: "Transport Logistics", ar: "خدمات النقل" }, value: { en: "Loading, unloading, low-bed mobilization", ar: "تحميل وتنزيل ونقل بالمقطورات المنخفضة" } },
      { label: { en: "Insurance Policy", ar: "الغطاء التأميني" }, value: { en: "Active motor & heavy equipment insurance", ar: "تأمين سارٍ للمركبات والمعدات" } },
    ],
    referenceProjects: [
      { year: "2025", title: { en: "Turnaround Crane, Manlift & Tower Light Package", ar: "تأجير رافعات ومصاعد وأبراج إنارة لمشروع صيانة" }, client: { en: "Petrochemical Plant · KSA", ar: "منشأة بتروكيماوية" }, metric: { en: "24/7 fleet + generator O&M", ar: "أسطول 24/7 + صيانة مولدات" } },
      { year: "2024", title: { en: "Earthmoving, Dump Trucks & Water Tanker Mobilization", ar: "توفير معدات الحفر والقلابات وصهاريج المياه" }, client: { en: "Civil Infrastructure Project · Jazan", ar: "مشروع بنية تحتية · جازان" }, metric: { en: "Excavators, loaders & 24m³ dumpers", ar: "حفارات وشيولات وقلابات" } },
    ],
    faqs: [
      { q: { en: "Do you provide Water & Fuel supply alongside equipment rental?", ar: "هل توفرون إمداد المياه والوقود مع تأجير المعدات والمولدات؟" }, a: { en: "Yes. Our allied services include Water & Fuel supply tankers as well as loading, unloading, and Diesel Generator operation & maintenance.", ar: "نعم، تشمل خدماتنا توفير صهاريج المياه والوقود وأعمال التحميل والتنزيل وتشغيل وصيانة مولدات الديزل." } },
      { q: { en: "Are all rental equipment units insured?", ar: "هل جميع المعدات والمركبات المؤجرة مؤمنة؟" }, a: { en: "Yes. All vehicles and heavy equipment are covered under active motor and equipment insurance policies.", ar: "نعم، تخضع جميع المركبات والمعدات لتغطية تأمينية كاملة سارية المفعول." } },
    ],
    kpis: [
      { value: "35+", label: { en: "Equipment & Vehicle Types", ar: "نوع من المعدات والمركبات" } },
      { value: "O&M", label: { en: "Diesel Generator Operations", ar: "تشغيل وصيانة المولدات" } },
      { value: "100%", label: { en: "Motor & Fleet Insurance", ar: "تأمين شامل للأسطول" } },
      { value: "24m³", label: { en: "Heavy Dump & Tanker Fleet", ar: "قلابات وصهاريج ثقيلة" } },
    ],
  },
  {
    slug: "manpower",
    code: "04",
    image: "/images/scaffolding-manpower.jpg",
    title: { en: "Manpower Supply & Scaffolding", ar: "توريد القوى العاملة وخدمات السقالات" },
    shortDesc: {
      en: "TUV & Aramco-certified manpower across Civil, Mechanical, QC, Safety & Welding, plus end-to-end industrial scaffolding.",
      ar: "كوادر معتمدة وفق TUV وأرامكو في الهندسة المدنية والميكانيكية والجودة والسلامة واللحام، مع خدمات السقالات الصناعية المتكاملة.",
    },
    heroSubtitle: {
      en: "Certified engineers, supervisors, safety officers, welders, riggers, and full-cycle industrial scaffolding engineered for zero-incident execution.",
      ar: "مهندسون ومشرفون وضباط سلامة ولحامون وفنيو سقالات معتمدون مغطون بالكامل بالتأمين الطبي والتأمينات الاجتماعية.",
    },
    overview: {
      en: "AL NASR Project Support Services supplies experienced, certified manpower—covering TUV & Aramco trades, QC/Safety officers, supervisors, welders, riggers, scaffolders, and helpers—supported by a specialized Scaffolding division delivering structural design, safety analysis, erection, and removal for power plants, refineries, and civil works.",
      ar: "يوفر قسم دعم المشاريع كوادر مؤهلة ومعتمدة (TUV وأرامكو) تشمل المهندسين ومراقبي الجودة وضباط السلامة والمشرفين واللحامين وفنيي السقالات، مدعوماً بقسم متكامل لتصميم وتركيب وفك السقالات الصناعية للمصافي ومحطات الطاقة.",
    },
    checklist: [
      { en: "Manpower Rental (TUV & Aramco Approved Categories)", ar: "تأجير قوى عاملة معتمدة وفق TUV وأرامكو" },
      { en: "Engineers (Civil/Mechanical), QC, Safety Officers & Admin", ar: "مهندسون مدني وميكانيكا، جودة، سلامة وإدارة" },
      { en: "Supervisors (Scaffolding, Mechanical, Civil, Electrical)", ar: "مشرفو سقالات وميكانيكا ومدني وكهرباء" },
      { en: "Full GOSI, Workmen Comp & KSA Medical Insurance", ar: "تأمينات اجتماعية (GOSI) وتأمين طبي وإصابات عمل" },
    ],
    scopeItems: [
      {
        title: { en: "Project Engineering, QC & Safety Leadership", ar: "الهندسة وضبط الجودة والسلامة" },
        desc: { en: "Civil & Mechanical Engineers, QA/QC Inspectors, Safety Officers, Safety Supervisors, and Site Administration Staff.", ar: "مهندسون مدني وميكانيكي، مفتشو جودة، ضباط ومشرفو سلامة، وكوادر إدارية." },
      },
      {
        title: { en: "Skilled Crafts & Certified Trades", ar: "الحرفيون والفنيون المعتمدون" },
        desc: { en: "Certified Welders, Riggers, Scaffolders, Mechanical/Civil/Electrical Helpers, and Trade Supervisors.", ar: "لحامون، ريجرز، فنيو سقالات، ومساعدو ميكانيكا ومدني وكهرباء." },
      },
      {
        title: { en: "Power Plant, Chemical & Refinery Scaffolding", ar: "سقالات المصافي ومحطات الطاقة" },
        desc: { en: "Complete scaffolding value chain from structural & safety design to erection, commissioning, and disassembly.", ar: "سلسلة خدمات السقالات الكاملة من التصميم الإنشائي وتحليل السلامة حتى التركيب والفك." },
      },
      {
        title: { en: "System, Frame, Tube & Clamp & Swing Stage", ar: "أنظمة السقالات والمعلقات" },
        desc: { en: "System scaffolding, frame & brace, tube & clamp, suspended platforms, high-rise swing stages, and multi-trade exterior access.", ar: "سقالات النظام والأنابيب والمنصات المعلقة وسقالات الأبراج العالية." },
      },
    ],
    capabilitiesTitle: { en: "Workforce Welfare & Scaffolding Standards", ar: "معايير رعاية الكوادر والسقالات" },
    capabilities: [
      { label: { en: "Approvals & Testing", ar: "الاعتمادات" }, value: { en: "TUV & Saudi Aramco category compliance", ar: "كوادر معتمدة وفق TUV وأرامكو" } },
      { label: { en: "Medical Coverage", ar: "التأمين الطبي" }, value: { en: "Approved hospitals across Saudi Arabia", ar: "علاج في المستشفيات المعتمدة بالمملكة" } },
      { label: { en: "GOSI & Comp", ar: "التأمينات الاجتماعية" }, value: { en: "100% GOSI (641665282) + Workmen Comp", ar: "تسجيل كامل بالتأمينات وإصابات العمل" } },
      { label: { en: "Scaffolding Systems", ar: "أنظمة السقالات" }, value: { en: "System, Tube & Clamp, Suspended, Swing Stage", ar: "أنظمة سقالات متنوعة ومنصات معلقة" } },
    ],
    referenceProjects: [
      { year: "2025", title: { en: "Refinery Scaffolding & Certified Mechanical Crew", ar: "سقالات مصفاة وكوادر ميكانيكية معتمدة" }, client: { en: "Oil & Gas Operations Support", ar: "دعم عمليات النفط والغاز" }, metric: { en: "TUV/Aramco certified crews", ar: "كوادر معتمدة وفق TUV وأرامكو" } },
      { year: "2024", title: { en: "Multi-Discipline Manpower Mobilization", ar: "توفير قوى عاملة متعددة التخصصات" }, client: { en: "Power & Desalination Facility", ar: "محطة طاقة وتحلية مياه" }, metric: { en: "Welders, riggers & safety officers", ar: "لحامون وريجرز وضباط سلامة" } },
    ],
    faqs: [
      { q: { en: "Can AL NASR source additional manpower categories on request?", ar: "هل يمكنكم تلبية احتياجات إضافية غير مدرجة بناءً على طلب العميل؟" }, a: { en: "Yes. As stated in our capability charter, we cover extra client-specific technical, inspection, and craft manpower requirements upon request.", ar: "نعم، نمتلك المرونة لتغطية أي متطلبات فنية أو ميدانية إضافية وفق احتياجات المشروع." } },
      { q: { en: "What industries does your scaffolding division serve?", ar: "ما القطاعات التي يخدمها قسم السقالات؟" }, a: { en: "Power plants, chemical plants, refineries, oil & gas, petrochemical, pipeline, naval, and civil construction.", ar: "محطات الطاقة، المصانع الكيميائية، المصافي، النفط والغاز، البتروكيماويات، الموانئ والإنشاءات المدنية." } },
    ],
    kpis: [
      { value: "TUV", label: { en: "& Aramco Approved Trades", ar: "واعتمادات أرامكو الفنية" } },
      { value: "8+ Yrs", label: { en: "Zero-Fatality Safety Record", ar: "دون وفيات أو إصابات جسيمة" } },
      { value: "100%", label: { en: "GOSI & Medical Insured", ar: "تأمين طبي واجتماعي كامل" } },
      { value: "E2E", label: { en: "Scaffold Design to Removal", ar: "تصميم وتركيب وفك السقالات" } },
    ],
  },
  {
    slug: "industrial-support",
    code: "05",
    image: "/images/hero-industrial.jpg",
    title: { en: "Industrial Maintenance, Hydro Jetting & Waste", ar: "الصيانة الصناعية والضغط العالي وإدارة النفايات" },
    shortDesc: {
      en: "Plant & facility maintenance, high-pressure hydro jetting & chemical cleaning, solid/liquid waste (4,000+ MT tankers), and portable toilets.",
      ar: "صيانة المنشآت والمصانع، التنظيف الكيميائي والضغط العالي، إدارة النفايات الصلبة والسائلة (+4000 طن متري)، ودورات المياه المتنقلة.",
    },
    heroSubtitle: {
      en: "Keeping oil & gas, petrochemical, manufacturing, and commercial facilities clean, safe, compliant, and operating with zero downtime.",
      ar: "الحفاظ على كفاءة ونظافة وسلامة المصافي والمصانع والمجمعات وفق الضوابط البيئية والحكومية السعودية.",
    },
    overview: {
      en: "Our Industrial Support divisions combine comprehensive industrial & commercial maintenance, high-pressure hydro jetting and chemical cleaning for exchangers/vessels/towers, and environmentally compliant solid & liquid waste management backed by 4,000+ metric tons of tanker capacity and portable sanitation units.",
      ar: "يجمع هذا القطاع بين عقود الصيانة الصناعية والتجارية الشاملة، والتنظيف بالضغط العالي والمعالجة الكيميائية للمبادلات والأبراج، وإدارة النفايات الصلبة والسائلة بأسطول يتجاوز 4,000 طن متري مع خدمات دورات المياه المتنقلة.",
    },
    checklist: [
      { en: "Industrial Maintenance (Oil & Gas, Cement, Steel, Food)", ar: "الصيانة الصناعية للنفط والغاز والأسمنت والحديد والغذاء" },
      { en: "Hydro Jetting & Chemical Cleaning of Process Vessels", ar: "التنظيف بالضغط العالي والمعالجة الكيميائية للأوعية والمبادلات" },
      { en: "Solid & Liquid Waste Collection (4,000+ MT Fleet)", ar: "جمع النفايات الصلبة والسائلة بأسطول يتجاوز 4,000 طن متري" },
      { en: "Portable Toilet Hire, Disinfection & Effluent Removal", ar: "تأجير وتعقيم وصيانة دورات المياه المتنقلة" },
    ],
    scopeItems: [
      {
        title: { en: "Industrial & Facility Maintenance", ar: "الصيانة الصناعية والعامة" },
        desc: { en: "General works, electrical support, plumbing maintenance, power wash & painting, window/glass installation, cleaning, landscaping & pest control.", ar: "الأعمال العامة والكهرباء والسباكة والغسيل والدهان وتركيب الزجاج والتنظيف والتشجير ومكافحة الآفات." },
      },
      {
        title: { en: "Hydro Jetting & Chemical Cleaning", ar: "التنظيف بالضغط العالي والكيميائي" },
        desc: { en: "Safe fouling & deposit removal from heat exchangers, towers, vessels, industrial pipelines, sewers, and contaminated surfaces.", ar: "إزالة الترسبات من المبادلات الحرارية والأبراج والأوعية والخطوط الصناعية بطرق آمنة بيئياً." },
      },
      {
        title: { en: "Solid Waste Collection & Compactors", ar: "جمع النفايات الصلبة والضاغطات" },
        desc: { en: "Compactors, skip luggers, and multi-size containers serving industrial zones, camps, hospitals, shopping malls, and construction sites.", ar: "ضاغطات وحاويات بأحجام متعددة للمصانع والمخيمات والمستشفيات والمجمعات ومواقع البناء." },
      },
      {
        title: { en: "Liquid Waste (4,000+ MT) & Portable Toilets", ar: "النفايات السائلة ودورات المياه المتنقلة" },
        desc: { en: "Vacuum & sewage tankers exceeding 4,000 MT capacity plus sanitary portable cabin hire with regular effluent removal & chemical recharge.", ar: "صهاريج شفط بسعة تتجاوز 4,000 طن متري وتأجير وتعقيم دورات المياه المتنقلة." },
      },
    ],
    capabilitiesTitle: { en: "Environmental & Maintenance Specifications", ar: "مواصفات الصيانة والخدمات البيئية" },
    capabilities: [
      { label: { en: "Liquid Waste Capacity", ar: "سعة النفايات السائلة" }, value: { en: "4,000+ metric tons tanker & vacuum fleet", ar: "أسطول يتجاوز 4,000 طن متري" } },
      { label: { en: "Process Cleaning", ar: "تنظيف المعدات" }, value: { en: "Heat exchangers, towers, vessels, sewers", ar: "مبادلات حرارية، أبراج، أوعية، خطوط صرف" } },
      { label: { en: "Facility Scope", ar: "نطاق الصيانة" }, value: { en: "Oil & Gas, Food, Steel, Cement, Commercial", ar: "النفط والغاز، الغذاء، الحديد، الأسمنت" } },
      { label: { en: "Environmental Policy", ar: "السياسة البيئية" }, value: { en: "Government guideline compliant · zero-waste aim", ar: "متوافق مع الأنظمة الحكومية وهدف صفر نفايات" } },
    ],
    referenceProjects: [
      { year: "2025", title: { en: "Heat Exchanger & Tower Hydro Jetting", ar: "تنظيف المبادلات الحرارية والأبراج بالضغط العالي" }, client: { en: "Process Facility Maintenance", ar: "صيانة منشأة معالجة صناعية" }, metric: { en: "High-pressure jetting + chem wash", ar: "ضغط عالٍ + غسيل كيميائي" } },
      { year: "2024", title: { en: "Camp & Site Solid/Liquid Waste & Sanitation Contract", ar: "عقد إدارة النفايات والنظافة لمخيمات ومواقع العمل" }, client: { en: "Industrial Workforce Camp · Jazan", ar: "مخيم كوادر صناعية · جازان" }, metric: { en: "Vacuum tankers + portable toilets", ar: "صهاريج شفط + دورات مياه متنقلة" } },
    ],
    faqs: [
      { q: { en: "Are your waste management services compliant with Saudi municipal & environmental rules?", ar: "هل خدمات إدارة النفايات متوافقة مع الاشتراطات الحكومية والبيئية؟" }, a: { en: "Yes. All solid and liquid waste collection, transport, and disposal follow Government environmental guidelines with zero-waste orientation.", ar: "نعم، تتم جميع عمليات جمع ونقل والتخلص من النفايات وفق الضوابط البيئية والحكومية المعتمدة." } },
    ],
    kpis: [
      { value: "4,000+", label: { en: "Metric Tons Liquid Fleet", ar: "طن متري سعة الصهاريج" } },
      { value: "0-Waste", label: { en: "Environmental Commitment", ar: "التزام بيئي لتقليل النفايات" } },
      { value: "HP Jet", label: { en: "Exchangers, Towers & Vessels", ar: "تنظيف المبادلات والأبراج" } },
      { value: "Full", label: { en: "Sanitation & Maintenance", ar: "صيانة وتعقيم متكامل" } },
    ],
  },
  {
    slug: "trading",
    code: "06",
    image: "/images/asphalt-dewatering.jpg",
    title: { en: "Materials Trading, Signage, Fencing & Portacabins", ar: "توريد المواد الصناعية واللوحات والتسوير والغرف الجاهزة" },
    shortDesc: {
      en: "Industrial materials supply & special orders, security fencing, prefabricated portacabins, industrial painting, and illuminated safety signage.",
      ar: "توريد المواد الصناعية والطلبات الخاصة، أسيجة الحماية، الغرف الجاهزة، الدهانات الصناعية، وتصميم وتركيب اللوحات الإرشادية.",
    },
    heroSubtitle: {
      en: "Complete site outfitting under one supplier: structural steel, pipes & flanges, PPE, security fencing, modular portacabins, coatings, and road/safety boards.",
      ar: "تجهيز متكامل للمواقع من مورد واحد: الحديد والأنابيب ومستلزمات السلامة والأسيجة والغرف المسبقة الصنع واللوحات التحذيرية.",
    },
    overview: {
      en: "AL NASR supplies complete construction and industrial materials—from structural steel, pipes, fittings, flanges, PPE, and installation hardware to custom special orders—while fabricating and installing chain-link/SSD fencing, sandwich-panel portacabins, industrial & decorative painting, and highway/safety sign boards.",
      ar: "توفر مؤسسة النصر مواد البناء والمستلزمات الصناعية شاملة الحديد الإنشائي والأنابيب والفلانشات ومعدات السلامة مع توفير الطلبات الخاصة، إلى جانب تنفيذ أسيجة الحماية، والغرف الجاهزة، والدهانات، وتصنيع وتركيب اللوحات المرورية ولوحات السلامة.",
    },
    checklist: [
      { en: "Structural Steel, Pipes, Flanges, PPE & Tools (+ Special Orders)", ar: "الحديد والأنابيب والفلانشات ومعدات السلامة والطلبات الخاصة" },
      { en: "Chain Link, Mesh, Barbed Wire & SSD Perimeter Fencing", ar: "توريد وتركيب الأسيجة الشبكية والشائكة وأسيجة الحماية" },
      { en: "Sandwich-Panel Modular Portacabins & Site Offices", ar: "غرف ومكاتب جاهزة بهياكل فولاذية وألواح معزولة" },
      { en: "Heavy Workshop Sign Boards, Safety Boards & Traffic Signals", ar: "تصميم وتنفيذ اللوحات المضيئة ولوحات السلامة وإشارات المرور" },
    ],
    scopeItems: [
      {
        title: { en: "Industrial Material Trading & Special Orders", ar: "توريد المواد الصناعية والطلبات الخاصة" },
        desc: { en: "Safety equipment, pipes & fittings, flanges, structural steel, scaffolding materials, building materials, machinery, adhesives, welding accessories, electrical & plumbing parts.", ar: "معدات السلامة، الأنابيب والفلانشات، الحديد الإنشائي، مواد السقالات، العدد الكهربائية والصحية، واللوازم الصناعية." },
      },
      {
        title: { en: "Fencing & Perimeter Security", ar: "أعمال التسوير والحماية المحيطية" },
        desc: { en: "In-house fabricated chain fencing, heavy mesh, chain-link, barbed wire, SSD fences, gates, and telescoping security fencing.", ar: "الأسيجة الشبكية والثقيلة والأسلاك الشائكة وأسيجة SSD والبوابات الأمنية بتصنيع محلي." },
      },
      {
        title: { en: "Portacabin & Modular Prefab Solutions", ar: "خدمات الغرف الجاهزة (بورتاكابن)" },
        desc: { en: "Insulated sandwich-panel and light-steel modular site offices, cold stores, and workforce housing with rapid turnaround.", ar: "مكاتب مواقع وغرف سكن ومستودعات مبردة بهياكل فولاذية خفيفة وألواح ساندوتش بانل." },
      },
      {
        title: { en: "Sign Boards, Safety Boards & Painting", ar: "اللوحات الإرشادية ولوحات السلامة والدهانات" },
        desc: { en: "Back-lit & front-lit signs, highway/campus pylons, hoarding billboards, photoluminescent aluminum safety boards, traffic signals, plus interior/exterior industrial & decorative painting.", ar: "لوحات مضيئة وعاكسة ولوحات سلامة فوسفورية وإشارات مرورية مع خدمات الدهان الداخلي والخارجي." },
      },
    ],
    capabilitiesTitle: { en: "Supply, Fabrication & Site Outfitting", ar: "تجهيزات المواقع والتوريد" },
    capabilities: [
      { label: { en: "Stock & Sourcing", ar: "المخزون والتوريد" }, value: { en: "Complete fastener/tool/material stock + special orders", ar: "مخزون متكامل مع خدمة تأمين الطلبات الخاصة" } },
      { label: { en: "Fencing Fabrication", ar: "تصنيع الأسيجة" }, value: { en: "In-house value-engineered fencing & gates", ar: "تصنيع داخلي للأسيجة والبوابات حسب المواصفات" } },
      { label: { en: "Signage Workshop", ar: "ورشة اللوحات" }, value: { en: "Heavy billboards to indoor photoluminescent signs", ar: "من اللوحات الطرقية الضخمة حتى لوحات السلامة الداخلية" } },
      { label: { en: "Portacabins", ar: "الغرف الجاهزة" }, value: { en: "Light steel + sandwich panel fast construction", ar: "هياكل حديدية خفيفة سريعة التنفيذ وعالية العزل" } },
    ],
    referenceProjects: [
      { year: "2025", title: { en: "Campus & Industrial Wayfinding Sign Pylons", ar: "لوحات إرشادية وبوابات مجمعات" }, client: { en: "Regional Infrastructure · KSA", ar: "مشاريع البنية التحتية" }, metric: { en: "Back-lit & aluminum safety boards", ar: "لوحات مضيئة وألمنيوم سلامة" } },
      { year: "2024", title: { en: "Modular Portacabin Site Complex & Perimeter Fence", ar: "مجمع مكاتب جاهزة وتسوير محيطي" }, client: { en: "Site Mobilization · Baysh", ar: "تجهيز موقع عمل · بيش" }, metric: { en: "Sandwich-panel units + chain-link", ar: "وحدات معزولة + تسوير أمني" } },
    ],
    faqs: [
      { q: { en: "Can you source hard-to-find industrial materials?", ar: "هل توفرون القطع والمواد النادرة غير المتوفرة محلياً؟" }, a: { en: "Yes. If an item isn't in stock, our procurement division special-orders directly per your project specifications.", ar: "نعم، في حال عدم توفر الصنف بالمخزون، يتولى فريق المشتريات تأمينه بالطلب الخاص." } },
    ],
    kpis: [
      { value: "100%", label: { en: "Special-Order Sourcing", ar: "توريد الطلبات الخاصة" } },
      { value: "In-House", label: { en: "Signage & Fence Workshop", ar: "ورشة لوحات وأسيجة متكاملة" } },
      { value: "Prefab", label: { en: "Sandwich-Panel Portacabins", ar: "وحدات جاهزة معزولة" } },
      { value: "KSA-Wide", label: { en: "Industrial & Commercial Supply", ar: "تغطية شاملة للمملكة" } },
    ],
  },
];

export const ALL_MAJOR_SERVICES: MajorServiceDirectoryItem[] = [
  {
    id: "project-support",
    number: "01",
    pillarSlug: "manpower",
    category: "Manpower & Safety",
    title: { en: "Project Support Services", ar: "خدمات دعم المشاريع والقوى العاملة" },
    summary: { en: "TUV & Aramco manpower rental: Engineers (Civil/Mechanical), QC, Safety Officers, Supervisors, Welders, Riggers, Scaffolders & Helpers.", ar: "توفير مهندسين ومراقبي جودة وضباط سلامة ومشرفين ولحامين وريجرز وفنيي سقالات وعمالة معتمدة (TUV وأرامكو)." },
    highlights: [{ en: "TUV & Aramco Categories", ar: "فئات TUV وأرامكو" }, { en: "Custom Scope Coverage", ar: "تغطية أي متطلب إضافي" }],
  },
  {
    id: "equipment-rental",
    number: "02",
    pillarSlug: "rental",
    category: "Equipment & Fleet",
    title: { en: "Equipment Rental Services", ar: "تأجير المعدات الثقيلة والمركبات" },
    summary: { en: "35+ heavy machine & vehicle categories including cranes, excavators, bulldozers, loaders, manlifts, generators, tankers & buses.", ar: "أكثر من 35 فئة من المعدات تشمل الرافعات والحفارات والشيولات والمولدات والصهاريج وحافلات النقل." },
    highlights: [{ en: "Generator O&M Included", ar: "تشغيل وصيانة المولدات" }, { en: "Full Fleet Insurance", ar: "تأمين شامل للأسطول" }],
  },
  {
    id: "material-trading",
    number: "03",
    pillarSlug: "trading",
    category: "Equipment & Fleet",
    title: { en: "Material Trading / Supply", ar: "تجارة وتوريد المواد الصناعية" },
    summary: { en: "Complete stock of PPE safety gear, pipes & fittings, flanges, structural steel, scaffolding, fasteners, tools, electrical & plumbing parts.", ar: "توريد معدات السلامة والأنابيب والفلانشات والحديد ومواد السقالات والأدوات الكهربائية والصحية والطلبات الخاصة." },
    highlights: [{ en: "Special Order Sourcing", ar: "توفير الطلبات الخاصة" }, { en: "Installation Hardware", ar: "أدوات ومستلزمات التركيب" }],
  },
  {
    id: "construction-contracting",
    number: "04",
    pillarSlug: "civil",
    category: "Civil & Infrastructure",
    title: { en: "Construction & Contracting Services", ar: "خدمات الإنشاءات والمقاولات المتكاملة" },
    summary: { en: "Turnkey small & medium buildings, warehouses, workshops, prefab structures, electro-mechanical works, mosques, sewerage & water plants.", ar: "مشاريع متكاملة بنظام تسليم المفتاح للمستودعات والورش والمباني الإدارية والمساجد ومحطات المياه والصرف." },
    highlights: [{ en: "Turnkey Execution", ar: "تنفيذ تسليم المفتاح" }, { en: "Electro-Mechanical Scope", ar: "أعمال كهروميكانيكية" }],
  },
  {
    id: "civil-engineering",
    number: "05",
    pillarSlug: "civil",
    category: "Civil & Infrastructure",
    title: { en: "Civil Engineering", ar: "الهندسة المدنية والبنية التحتية" },
    summary: { en: "Substation buildings, cable trenches, underground duct-banks, heavy concrete equipment foundations, pre-cast manholes & pipe racks.", ar: "مباني المحطات الفرعية، خنادق وقنوات الكابلات الأرضية، الأساسات الثقيلة، وغرف التفتيش وإطارات الأنابيب مسبقة الصب." },
    highlights: [{ en: "Substation & Duct-Banks", ar: "محطات فرعية وقنوات كابلات" }, { en: "Pre-Cast Concrete", ar: "خرسانة مسبقة الصب" }],
  },
  {
    id: "fabrication-welding",
    number: "06",
    pillarSlug: "fabrication-ei",
    category: "MEP & Fabrication",
    title: { en: "Fabrication & Welding", ar: "التصنيع الفولاذي واللحام" },
    summary: { en: "PEB structural erection, plate work, bridge girders, skids & metering sets, field pipe spooling, carbon steel & high-pressure pipelines.", ar: "تصنيع وتركيب هياكل PEB، وحدات القياس، تجميع الأنابيب، ولحام الفولاذ الكربوني وخطوط الضغط العالي." },
    highlights: [{ en: "PEB Steel Erection", ar: "هياكل ومباني PEB" }, { en: "In-Service HP Welding", ar: "لحام خطوط الضغط العالي" }],
  },
  {
    id: "electrical-instrumentation",
    number: "07",
    pillarSlug: "fabrication-ei",
    category: "MEP & Fabrication",
    title: { en: "Electrical & Instrumentation", ar: "الأعمال الكهربائية والأجهزة الدقيقة" },
    summary: { en: "Detailed engineering, turnkey E&I, DCS/PLC/SCADA, transmitters, control/safety valves, cabling, trays, calibration & loop checking.", ar: "هندسة وتنفيذ الكهرباء والأجهزة الدقيقة، أنظمة DCS/PLC/SCADA، الصمامات، المعايرة وفحص الدوائر." },
    highlights: [{ en: "DCS / PLC / SCADA", ar: "أنظمة التحكم الآلي" }, { en: "Certified Loop Checking", ar: "فحص ومعايرة الحلقات" }],
  },
  {
    id: "maintenance-works",
    number: "08",
    pillarSlug: "industrial-support",
    category: "Industrial & Environmental",
    title: { en: "Maintenance Works", ar: "أعمال الصيانة الصناعية والتجارية" },
    summary: { en: "General works, electrical & plumbing support, cleaning, power wash, window/glass installation, pest control & landscaping for plants & facilities.", ar: "صيانة شاملة للمصانع والمنشآت تشمل الكهرباء والسباكة والنظافة والغسيل بالضغط والزجاج والتشجير ومكافحة الآفات." },
    highlights: [{ en: "Oil, Gas, Food & Steel", ar: "النفط والغذاء والحديد والأسمنت" }, { en: "Turnkey O&M Contracts", ar: "عقود صيانة وتشغيل" }],
  },
  {
    id: "waste-management",
    number: "09",
    pillarSlug: "industrial-support",
    category: "Industrial & Environmental",
    title: { en: "Waste Management", ar: "إدارة النفايات والنظافة البيئية" },
    summary: { en: "Solid waste compactors & skip luggers, liquid waste vacuum tankers (4,000+ MT capacity), and portable toilet hire & disinfection.", ar: "نقل النفايات الصلبة والسائلة بأسطول يتجاوز 4,000 طن متري، وتأجير وتعقيم دورات المياه المتنقلة." },
    highlights: [{ en: "4,000+ MT Liquid Fleet", ar: "أسطول +4000 طن متري" }, { en: "Portable Sanitation", ar: "دورات مياه متنقلة" }],
  },
  {
    id: "scaffolding-services",
    number: "10",
    pillarSlug: "manpower",
    category: "Manpower & Safety",
    title: { en: "Scaffolding Services", ar: "خدمات السقالات الصناعية" },
    summary: { en: "Structural & safety design, installation, commissioning & removal: system, frame & brace, tube & clamp, suspended & swing stage.", ar: "تصميم وتركيب وفك السقالات لمحطات الطاقة والمصافي والمباني: أنظمة معيارية، أنابيب، ومنصات معلقة." },
    highlights: [{ en: "Power & Refineries", ar: "محطات الطاقة والمصافي" }, { en: "Swing Stage & Tube/Clamp", ar: "سقالات معلقة وأنابيب" }],
  },
  {
    id: "fencing-services",
    number: "11",
    pillarSlug: "trading",
    category: "Civil & Infrastructure",
    title: { en: "Fencing Services", ar: "خدمات التسوير والحماية" },
    summary: { en: "In-house fabricated chain link, heavy welded mesh, barbed wire, SSD fences, gates, and temporary or permanent telescoping security fencing.", ar: "تصنيع وتركيب أسيجة الشبوك والأسلاك الشائكة وأسيجة SSD والبوابات الأمنية المؤقتة والدائمة." },
    highlights: [{ en: "In-House Fabrication", ar: "تصنيع داخلي بالورشة" }, { en: "SSD & Chain Link", ar: "أسيجة أمنية وشبوك" }],
  },
  {
    id: "painting-services",
    number: "12",
    pillarSlug: "trading",
    category: "Civil & Infrastructure",
    title: { en: "Painting Services", ar: "خدمات الدهانات الصناعية والتجارية" },
    summary: { en: "Cost-effective interior, exterior, decorative, textured, and protective factory/office/residential painting delivered on schedule.", ar: "دهانات داخلية وخارجية وصناعية وزخرفية للمصانع والمكاتب والمباني السكنية بجودة والتزام بالمواعيد." },
    highlights: [{ en: "Industrial & Commercial", ar: "مصانع ومكاتب ومبانٍ" }, { en: "Protective & Textured", ar: "طلاءات وقائية وزخرفية" }],
  },
  {
    id: "portacabin-services",
    number: "13",
    pillarSlug: "trading",
    category: "Civil & Infrastructure",
    title: { en: "Portacabin Services", ar: "خدمات الغرف الجاهزة (بورتاكابن)" },
    summary: { en: "Light-steel & insulated sandwich-panel modular site offices, cold stores, and worker housing engineered for harsh climates & quick delivery.", ar: "تصنيع وتوريد مكاتب المواقع ومستودعات التبريد والغرف الجاهزة من الألواح المعزولة بسرعة تنفيذ عالية." },
    highlights: [{ en: "Sandwich Panel Walls", ar: "ألواح ساندوتش بانل معزولة" }, { en: "Rapid Site Turnaround", ar: "سرعة التجهيز والتسليم" }],
  },
  {
    id: "hydro-jetting",
    number: "14",
    pillarSlug: "industrial-support",
    category: "Industrial & Environmental",
    title: { en: "Hydro Jetting & Chemical Cleaning", ar: "التنظيف بالضغط العالي والمعالجة الكيميائية" },
    summary: { en: "Specialized high-pressure water jetting & chemical cleaning removing scale and fouling from heat exchangers, towers, vessels & sewers.", ar: "إزالة الترسبات من المبادلات الحرارية والأبراج والأوعية والأنابيب الصناعية بمعدات الضغط العالي." },
    highlights: [{ en: "Exchangers & Vessels", ar: "مبادلات حرارية وأوعية" }, { en: "Eco-Safe Procedures", ar: "إجراءات آمنة بيئياً" }],
  },
  {
    id: "sign-safety-boards",
    number: "15",
    pillarSlug: "trading",
    category: "Manpower & Safety",
    title: { en: "Sign Boards & Safety Signage", ar: "تصميم وتركيب اللوحات الإرشادية ولوحات السلامة" },
    summary: { en: "Back-lit/front-lit signs, campus pylons, highway boards, reflector & photoluminescent aluminum safety boards, and traffic signals.", ar: "لوحات مضيئة وعاكسة، أبراج إرشادية، لوحات سلامة ألمنيوم وفوسفورية، وإشارات مرورية من ورشة ثقيلة متكاملة." },
    highlights: [{ en: "Heavy & Indoor Workshop", ar: "ورشة تصنيع ثقيلة ومتكاملة" }, { en: "Traffic & Safety Signals", ar: "إشارات مرورية ولوحات سلامة" }],
  },
  {
    id: "asphalt-works",
    number: "16",
    pillarSlug: "civil",
    category: "Civil & Infrastructure",
    title: { en: "Asphalt Works", ar: "أعمال السفلتة والطرق" },
    summary: { en: "Road construction, car-park surfacing, motorway & business-park road markings, excavation, backfilling, leveling, and soil stabilization.", ar: "إنشاء ورصف الطرق ومواقف السيارات وتخطيط المسارات وأعمال الحفر والردم والتسوية وتثبيت التربة." },
    highlights: [{ en: "Surfacing & Marking", ar: "رصف وتخطيط الطرق" }, { en: "Earthworks & Leveling", ar: "تمهيد وتسوية ترابية" }],
  },
  {
    id: "dewatering-system",
    number: "17",
    pillarSlug: "civil",
    category: "Civil & Infrastructure",
    title: { en: "Dewatering System", ar: "أنظمة نزح المياه الجوفية" },
    summary: { en: "End-to-end groundwater control solutions covering initial engineering design, drilling, equipment supply, and full site installation.", ar: "أنظمة متخصصة للتحكم بالمياه الجوفية تشمل التصميم الهندسي الأولي، الحفر، توريد المعدات، والتركيب الكامل." },
    highlights: [{ en: "Design & Drilling", ar: "تصميم وحفر آبار" }, { en: "Complete Pump Setup", ar: "توريد وتركيب متكامل" }],
  },
];

export const EQUIPMENT_FLEET: EquipmentItem[] = [
  { name: "Cranes (RT / Mobile / Crawler)", category: "Cranes & Lifting", spec: "Heavy lifting & rigging" },
  { name: "Boom Truck", category: "Cranes & Lifting", spec: "Site material hoist" },
  { name: "Forklift", category: "Cranes & Lifting", spec: "Yard & warehouse" },
  { name: "Forklift Telehandler", category: "Cranes & Lifting", spec: "High-reach material handling" },
  { name: "Man Lift Telescopic", category: "Cranes & Lifting", spec: "Elevated work access" },
  { name: "Man Lift Articulated", category: "Cranes & Lifting", spec: "Tight industrial reach" },
  { name: "Scissor Lift (Diesel)", category: "Cranes & Lifting", spec: "Outdoor platform work" },
  { name: "Scissor Lift (Electrical)", category: "Cranes & Lifting", spec: "Indoor & substation bays" },

  { name: "Excavator", category: "Earthmoving & Compaction", spec: "Trenching & bulk earthworks" },
  { name: "Excavator with Jack Hammer", category: "Earthmoving & Compaction", spec: "Rock & concrete breaking" },
  { name: "Bulldozer", category: "Earthmoving & Compaction", spec: "Heavy grading & clearing" },
  { name: "Grader", category: "Earthmoving & Compaction", spec: "Precision road leveling" },
  { name: "Wheel Loader", category: "Earthmoving & Compaction", spec: "Aggregate & site loading" },
  { name: "Bobcat (Skid-Steer)", category: "Earthmoving & Compaction", spec: "Compact civil maneuvers" },
  { name: "Roller Compactor", category: "Earthmoving & Compaction", spec: "Road & asphalt compaction" },
  { name: "Plate Compactor", category: "Earthmoving & Compaction", spec: "Trench & pad compaction" },
  { name: "Jumping Compactor", category: "Earthmoving & Compaction", spec: "Narrow backfill compaction" },

  { name: "Diesel Generator (with O&M)", category: "Power & Welding", spec: "Continuous prime/standby power" },
  { name: "Air Compressor", category: "Power & Welding", spec: "Pneumatic & hydro-test support" },
  { name: "Welding Machine (Electrical)", category: "Power & Welding", spec: "Workshop & plant tie-ins" },
  { name: "Welding Machine (Diesel)", category: "Power & Welding", spec: "Remote pipeline welding" },
  { name: "Tower Light", category: "Power & Welding", spec: "Night-shift site illumination" },

  { name: "Dump Truck (24m³)", category: "Transport & Tankers", spec: "Bulk haulage" },
  { name: "Dump Truck (16m³)", category: "Transport & Tankers", spec: "Site earth haulage" },
  { name: "Diesel Tanker", category: "Transport & Tankers", spec: "On-site fuel supply" },
  { name: "Water Tanker", category: "Transport & Tankers", spec: "Compaction & site water supply" },
  { name: "Vacuum Truck & Super Sucker", category: "Transport & Tankers", spec: "Liquid waste & sludge removal" },
  { name: "Skip Truck", category: "Transport & Tankers", spec: "Industrial waste containers" },
  { name: "Concrete Mixer", category: "Transport & Tankers", spec: "Ready-mix concrete delivery" },
  { name: "Low Bed & Flat Bed Trailers", category: "Transport & Tankers", spec: "Heavy machinery & steel haul" },
  { name: "Dyna & Pick Up Trucks", category: "Transport & Tankers", spec: "Utility site logistics" },
  { name: "Crew Buses (Tata AC/Non-AC, GMC, Coaster, Hiace)", category: "Transport & Tankers", spec: "Workforce mobilization" },
];

