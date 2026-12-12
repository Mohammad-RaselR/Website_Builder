"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Paperclip, ShieldAlert, Trash2, ArrowLeft } from "lucide-react";
import { COMPANY } from "@/data/company";

type ComplainLang = "en" | "bn" | "hi" | "ur" | "ar";

interface ComplainCopy {
  dir: "ltr" | "rtl";
  title: string;
  subtitle: string;
  waButton: string;
  orFill: string;
  problemLabel: string;
  problemPlaceholder: string;
  categories: string[];
  siteLabel: string;
  sitePlaceholder: string;
  sites: string[];
  whoLabel: string;
  whoPlaceholder: string;
  detailsLabel: string;
  detailsPlaceholder: string;
  mediaLabel: string;
  addFiles: string;
  mediaHint: string;
  nameLabel: string;
  namePlaceholder: string;
  anonymousLabel: string;
  submitBtn: string;
  requiredErr: string;
  successTitle: string;
  successDesc: string;
  newReportBtn: string;
}

const COMPLAIN_TRANSLATIONS: Record<ComplainLang, ComplainCopy> = {
  en: {
    dir: "ltr",
    title: "Submit a complaint",
    subtitle: "Report workplace, safety, accommodation, salary, or site issues confidentially to AL NASR management.",
    waButton: "Complain directly on WhatsApp",
    orFill: "Or fill in the form below",
    problemLabel: "What is the problem about? *",
    problemPlaceholder: "Type here, or pick from the list",
    categories: [
      "Salary / Overtime Payment",
      "Accommodation / Food Quality",
      "Safety / PPE / Site Hazard",
      "Supervisor or Staff Conduct",
      "Medical Insurance / GOSI / Iqama",
      "Equipment / Tooling Issue",
      "Other",
    ],
    siteLabel: "Your site / camp *",
    sitePlaceholder: "Type here, or pick from the list",
    sites: [
      "Al Dana / Jeddah St. Head Office (Al Jubail)",
      "Jubail Industrial Site",
      "Baysh Branch / Yard (Jazan)",
      "Jazan Industrial Corridor Site",
      "Al-Shuqaiq Project Site",
      "Workforce Camp / Accommodation",
      "Other Site",
    ],
    whoLabel: "Who is it about? (name, if any)",
    whoPlaceholder: "Optional — name or role",
    detailsLabel: "Write what happened *",
    detailsPlaceholder: "Describe the issue clearly, including dates or shift details...",
    mediaLabel: "Photo or video (optional)",
    addFiles: "Add files",
    mediaHint: "Up to 5 files, 25 MB each",
    nameLabel: "Your name *",
    namePlaceholder: "Enter your full name",
    anonymousLabel: "Do not show my name",
    submitBtn: "Send complaint",
    requiredErr: "Please fill in the Problem Category, Site / Camp, Description, and Your Name (unless submitting anonymously).",
    successTitle: "Complaint Recorded",
    successDesc: "Your confidential report has been logged for AL NASR Management review.",
    newReportBtn: "Submit another report",
  },
  bn: {
    dir: "ltr",
    title: "অভিযোগ জমা দিন",
    subtitle: "কর্মক্ষেত্র, নিরাপত্তা, থাকা-খাওয়া, বেতন বা সাইটের যেকোনো সমস্যা গোপনে আল-নাসর কর্তৃপক্ষকে জানান।",
    waButton: "সরাসরি হোয়াটসঅ্যাপে অভিযোগ করুন",
    orFill: "অথবা নিচের ফর্মটি পূরণ করুন",
    problemLabel: "সমস্যাটি কী বিষয়ে? *",
    problemPlaceholder: "এখানে লিখুন বা তালিকা থেকে বেছে নিন",
    categories: [
      "বেতন / ওভারটাইম",
      "থাকা ও খাওয়ার মান",
      "নিরাপত্তা / পিপিই / কাজের ঝুঁকি",
      "সুপারভাইজার বা কর্মীর আচরণ",
      "মেডিকেল ইন্স্যুরেন্স / ইকামা / GOSI",
      "যন্ত্রপাতি বা সাইটের সমস্যা",
      "অন্যান্য",
    ],
    siteLabel: "আপনার সাইট / ক্যাম্প *",
    sitePlaceholder: "এখানে লিখুন বা তালিকা থেকে বেছে নিন",
    sites: [
      "আল দানা / জেদ্দা স্ট্রিট হেড অফিস (জুবাইল)",
      "জুবাইল ইন্ডাস্ট্রিয়াল সাইট",
      "বাইশ ব্রাঞ্চ / ইয়ার্ড (জাজান)",
      "জাজান ইন্ডাস্ট্রিয়াল করিডোর",
      "আল-শুকাইক প্রজেক্ট সাইট",
      "ওয়ার্কফোর্স ক্যাম্প / আবাসন",
      "অন্যান্য সাইট",
    ],
    whoLabel: "কার বিরুদ্ধে অভিযোগ? (নাম যদি জানা থাকে)",
    whoPlaceholder: "ঐচ্ছিক — নাম বা পদবি",
    detailsLabel: "কী ঘটেছে লিখুন *",
    detailsPlaceholder: "ঘটনাটি পরিষ্কারভাবে লিখুন...",
    mediaLabel: "ছবি বা ভিডিও (ঐচ্ছিক)",
    addFiles: "ফাইল যোগ করুন",
    mediaHint: "সর্বোচ্চ ৫টি ফাইল, প্রতিটি ২৫ মেগাবাইট পর্যন্ত",
    nameLabel: "আপনার নাম *",
    namePlaceholder: "আপনার পুরো নাম লিখুন",
    anonymousLabel: "আমার নাম প্রকাশ করবেন না",
    submitBtn: "অভিযোগ পাঠান",
    requiredErr: "অনুগ্রহ করে সমস্যার ধরন, সাইট, বিবরণ এবং আপনার নাম লিখুন (অথবা নাম গোপন রাখুন)।",
    successTitle: "অভিযোগ নথিভুক্ত হয়েছে",
    successDesc: "আপনার অভিযোগটি আল-নাসর ম্যানেজমেন্টের পর্যালোচনার জন্য সংরক্ষণ করা হয়েছে।",
    newReportBtn: "নতুন অভিযোগ জমা দিন",
  },
  hi: {
    dir: "ltr",
    title: "शिकायत दर्ज करें",
    subtitle: "कार्यस्थल, सुरक्षा, आवास, वेतन या साइट की किसी भी समस्या की गोपनीय रिपोर्ट AL NASR प्रबंधन को भेजें।",
    waButton: "सीधे WhatsApp पर शिकायत करें",
    orFill: "या नीचे दिया गया फ़ॉर्म भरें",
    problemLabel: "समस्या किस बारे में है? *",
    problemPlaceholder: "यहाँ लिखें, या सूची से चुनें",
    categories: [
      "वेतन / ओवरटाइम भुगतान",
      "आवास / भोजन की गुणवत्ता",
      "सुरक्षा / पीपीई / साइट खतरा",
      "सुपरवाइज़र या स्टाफ़ का व्यवहार",
      "मेडिकल बीमा / इक़ामा / GOSI",
      "उपकरण या साइट की समस्या",
      "अन्य",
    ],
    siteLabel: "आपकी साइट / कैंप *",
    sitePlaceholder: "यहाँ लिखें, या सूची से चुनें",
    sites: [
      "अल दाना / जेद्दा स्ट्रीट मुख्य कार्यालय (जुबैल)",
      "जुबैल औद्योगिक साइट",
      "बैश शाखा / यार्ड (जाज़ान)",
      "जाज़ान औद्योगिक परियोजना",
      "अल-शुक़ैक प्रोजेक्ट साइट",
      "वर्कर कैंप / आवास",
      "अन्य साइट",
    ],
    whoLabel: "यह किसके बारे में है? (नाम, यदि कोई हो)",
    whoPlaceholder: "वैकल्पिक — नाम या पद",
    detailsLabel: "क्या हुआ लिखें *",
    detailsPlaceholder: "पूरी जानकारी स्पष्ट रूप से लिखें...",
    mediaLabel: "फ़ोटो या वीडियो (वैकल्पिक)",
    addFiles: "फ़ाइलें जोड़ें",
    mediaHint: "अधिकतम 5 फ़ाइलें, प्रत्येक 25 MB तक",
    nameLabel: "आपका नाम *",
    namePlaceholder: "अपना पूरा नाम लिखें",
    anonymousLabel: "मेरा नाम न दिखाएँ",
    submitBtn: "शिकायत भेजें",
    requiredErr: "कृपया समस्या श्रेणी, साइट/कैंप, विवरण और अपना नाम भरें (या गुमनाम विकल्प चुनें)।",
    successTitle: "शिकायत दर्ज हो गई",
    successDesc: "आपकी गोपनीय रिपोर्ट AL NASR प्रबंधन समीक्षा के लिए दर्ज कर ली गई है।",
    newReportBtn: "नई शिकायत दर्ज करें",
  },
  ur: {
    dir: "rtl",
    title: "شکایت درج کروائیں",
    subtitle: "کام کی جگہ، سیفٹی، رہائش، تنخواہ یا سائٹ کے کسی بھی مسئلے کی خفیہ اطلاع النصر انتظامیہ کو دیں۔",
    waButton: "براہِ راست واٹس ایپ پر شکایت کریں",
    orFill: "یا نیچے دیا گیا فارم پُر کریں",
    problemLabel: "مسئلہ کس بارے میں ہے؟ *",
    problemPlaceholder: "یہاں لکھیں یا فہرست میں سے منتخب کریں",
    categories: [
      "تنخواہ / اوور ٹائم",
      "رہائش / کھانے کا معیار",
      "سیفٹی / پی پی ای / خطرہ",
      "سپروائزر یا عملے کا رویہ",
      "میڈیکل انشورنس / اقامہ / GOSI",
      "مشینری یا سائٹ کا مسئلہ",
      "دیگر",
    ],
    siteLabel: "آپ کی سائٹ / کیمپ *",
    sitePlaceholder: "یہاں لکھیں یا فہرست میں سے منتخب کریں",
    sites: [
      "الدانہ / جدہ اسٹریٹ ہیڈ آفس (الجبیل)",
      "جبیل انڈسٹریل سائٹ",
      "بیش برانچ / یارڈ (جازان)",
      "جازان انڈسٹریل کوریڈور",
      "الشقیق پروجیکٹ سائٹ",
      "ورکر کیمپ / رہائش",
      "دیگر سائٹ",
    ],
    whoLabel: "یہ کس کے بارے میں ہے؟ (نام اگر معلوم ہو)",
    whoPlaceholder: "اختیاری — نام یا عہدہ",
    detailsLabel: "جو واقعہ پیش آیا وہ لکھیں *",
    detailsPlaceholder: "تفصیل واضح طور پر لکھیں...",
    mediaLabel: "تصویر یا ویڈیو (اختیاری)",
    addFiles: "فائلیں شامل کریں",
    mediaHint: "زیادہ سے زیادہ 5 فائلیں، ہر ایک 25 MB تک",
    nameLabel: "آپ کا نام *",
    namePlaceholder: "اپنا پورا نام لکھیں",
    anonymousLabel: "میرا نام ظاہر نہ کریں",
    submitBtn: "شکایت بھیجیں",
    requiredErr: "براہ کرم مسئلے کی قسم، سائٹ/کیمپ، تفصیل اور اپنا نام درج کریں (یا گمنام آپشن منتخب کریں)۔",
    successTitle: "شکایت درج کر لی گئی",
    successDesc: "آپ کی رپورٹ النصر انتظامیہ کے جائزے کے لیے محفوظ کر لی گئی ہے۔",
    newReportBtn: "نئی شکایت درج کریں",
  },
  ar: {
    dir: "rtl",
    title: "تقديم شكوى",
    subtitle: "بلّغ عن أي ملاحظة تتعلق بالعمل أو السلامة أو السكن أو الرواتب أو الموقع بسرية تامة لإدارة مؤسسة النصر.",
    waButton: "تقديم الشكوى مباشرة عبر واتساب",
    orFill: "أو قم بتعبئة النموذج أدناه",
    problemLabel: "ما هو موضوع الشكوى؟ *",
    problemPlaceholder: "اكتب هنا، أو اختر من القائمة",
    categories: [
      "الرواتب / العمل الإضافي",
      "جودة السكن / الإعاشة",
      "السلامة المهنية / معدات الوقاية",
      "سلوك مشرف أو موظف",
      "التأمين الطبي / التأمينات / الإقامة",
      "مشكلة في المعدات أو الموقع",
      "أخرى",
    ],
    siteLabel: "الموقع / السكن التابع له *",
    sitePlaceholder: "اكتب هنا، أو اختر من القائمة",
    sites: [
      "المقر الرئيسي – حي الدانة / شارع جدة (الجبيل)",
      "موقع مشاريع الجبيل الصناعية",
      "فرع / ساحة بيش (جازان)",
      "مشاريع الممر الصناعي – جازان",
      "موقع الشقيق",
      "سكن الكوادر / المعسكر",
      "موقع آخر",
    ],
    whoLabel: "الشكوى تخص من؟ (الاسم إن وجد)",
    whoPlaceholder: "اختياري — الاسم أو الصفة",
    detailsLabel: "اكتب تفاصيل ما حدث *",
    detailsPlaceholder: "اشرح الواقعة بوضوح مع ذكر التاريخ أو الوردية...",
    mediaLabel: "صورة أو فيديو (اختياري)",
    addFiles: "إضافة ملفات",
    mediaHint: "حتى 5 ملفات، بحد أقصى 25 ميجابايت لكل ملف",
    nameLabel: "اسمك *",
    namePlaceholder: "أدخل اسمك الكامل",
    anonymousLabel: "عدم إظهار اسمي",
    submitBtn: "إرسال الشكوى",
    requiredErr: "يرجى تعبئة موضوع الشكوى والموقع والتفاصيل واسمك (ما لم تختر إخفاء الاسم).",
    successTitle: "تم تسجيل الشكوى بنجاح",
    successDesc: "تم حفظ البلاغ للمراجعة السريعة من قبل إدارة مؤسسة النصر.",
    newReportBtn: "تقديم شكوى أخرى",
  },
};

const LANG_BUTTONS: { id: ComplainLang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "bn", label: "বাংলা" },
  { id: "hi", label: "हिन्दी" },
  { id: "ur", label: "اردو" },
  { id: "ar", label: "العربية" },
];

export default function ComplainPage() {
  const [cLang, setCLang] = useState<ComplainLang>("en");
  const copy = COMPLAIN_TRANSLATIONS[cLang];

  const [category, setCategory] = useState("");
  const [site, setSite] = useState("");
  const [person, setPerson] = useState("");
  const [details, setDetails] = useState("");
  const [files, setFiles] = useState<{ name: string; sizeMb: string }[]>([]);
  const [reporterName, setReporterName] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [err, setErr] = useState("");
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files || []);
    const valid: { name: string; sizeMb: string }[] = [];
    for (const f of picked) {
      if (files.length + valid.length >= 5) break;
      if (f.size <= 25 * 1024 * 1024) {
        valid.push({ name: f.name, sizeMb: (f.size / (1024 * 1024)).toFixed(2) });
      }
    }
    setFiles((prev) => [...prev, ...valid].slice(0, 5));
    e.target.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category.trim() || !site.trim() || !details.trim() || (!anonymous && !reporterName.trim())) {
      setErr(copy.requiredErr);
      return;
    }
    setErr("");
    const id = `AN-CMP-${Date.now().toString().slice(-6)}`;
    try {
      const prev = JSON.parse(localStorage.getItem("alnasr_complaints") || "[]");
      localStorage.setItem(
        "alnasr_complaints",
        JSON.stringify([
          ...prev,
          {
            id,
            language: cLang,
            category,
            site,
            person: person || null,
            details,
            files,
            visibility: anonymous ? "anonymous" : "named",
            reporterName: anonymous ? null : reporterName,
            at: new Date().toISOString(),
          },
        ])
      );
    } catch {
      // ignore
    }
    setTicketId(id);
  };

  const resetForm = () => {
    setCategory("");
    setSite("");
    setPerson("");
    setDetails("");
    setFiles([]);
    setReporterName("");
    setAnonymous(false);
    setTicketId(null);
    setErr("");
  };

  return (
    <div dir={copy.dir} className="bg-stone-warm min-h-[80vh] py-12 lg:py-16">
      <div className="container-wide max-w-3xl space-y-6">
        <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs text-navy hover:text-crimson">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to AL NASR
        </Link>

        {/* 5-Language Switcher */}
        <div className="border border-stone-line bg-white p-6 sm:p-10 space-y-7">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {LANG_BUTTONS.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setCLang(btn.id)}
                  className={`px-3.5 py-2 text-xs font-bold border transition-colors ${
                    cLang === btn.id
                      ? "border-navy bg-navy text-white"
                      : "border-stone-line bg-stone-warm text-navy hover:bg-stone"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="flex items-start gap-3 pt-2">
              <ShieldAlert className="h-7 w-7 text-crimson shrink-0 mt-1" />
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
                  {copy.title}
                </h1>
                <p className="mt-1.5 text-sm text-ink-muted">{copy.subtitle}</p>
              </div>
            </div>

            <a
              href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
                `Complaint Report (${cLang.toUpperCase()}) — AL NASR`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white hover:bg-emerald-800 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              {copy.waButton}
            </a>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-stone-line" />
              <span className="shrink mx-4 text-xs font-mono text-ink-subtle">{copy.orFill}</span>
              <div className="flex-grow border-t border-stone-line" />
            </div>
          </div>

          {ticketId ? (
            <div className="border border-emerald-200 bg-emerald-50 p-6 space-y-4 text-emerald-950">
              <div className="flex items-center gap-2 font-bold text-lg">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                {copy.successTitle}
              </div>
              <p className="text-sm">{copy.successDesc}</p>
              <div className="font-mono text-sm font-bold bg-white border border-emerald-200 px-3 py-2 inline-block">
                ID: {ticketId}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-navy px-5 py-2.5 text-xs font-bold text-white"
                >
                  {copy.newReportBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-sm">
              {/* Category combobox */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-navy">{copy.problemLabel}</label>
                <input
                  type="text"
                  list="complain-categories"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder={copy.problemPlaceholder}
                  className="w-full border border-stone-line px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none"
                />
                <datalist id="complain-categories">
                  {copy.categories.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                <div className="flex flex-wrap gap-1.5">
                  {copy.categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={`px-2.5 py-1 text-[11px] border ${
                        category === c ? "border-navy bg-navy text-white" : "border-stone-line bg-stone-warm text-ink-muted hover:text-navy"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Site combobox */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-navy">{copy.siteLabel}</label>
                <input
                  type="text"
                  list="complain-sites"
                  value={site}
                  onChange={(e) => setSite(e.target.value)}
                  placeholder={copy.sitePlaceholder}
                  className="w-full border border-stone-line px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none"
                />
                <datalist id="complain-sites">
                  {copy.sites.map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
                <div className="flex flex-wrap gap-1.5">
                  {copy.sites.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSite(s)}
                      className={`px-2.5 py-1 text-[11px] border ${
                        site === s ? "border-navy bg-navy text-white" : "border-stone-line bg-stone-warm text-ink-muted hover:text-navy"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Person */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-navy">{copy.whoLabel}</label>
                <input
                  type="text"
                  value={person}
                  onChange={(e) => setPerson(e.target.value)}
                  placeholder={copy.whoPlaceholder}
                  className="w-full border border-stone-line px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none"
                />
              </div>

              {/* Details */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-navy">{copy.detailsLabel}</label>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={copy.detailsPlaceholder}
                  className="w-full border border-stone-line px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none"
                />
              </div>

              {/* Media Upload */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-navy">{copy.mediaLabel}</label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 border border-stone-line bg-stone-warm px-4 py-2.5 text-xs font-bold text-navy hover:bg-stone">
                    <Paperclip className="h-4 w-4 text-steel" />
                    {copy.addFiles}
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*,.pdf"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </label>
                  <span className="text-xs text-ink-subtle">{copy.mediaHint}</span>
                </div>
                {files.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {files.map((f, i) => (
                      <div key={`${f.name}-${i}`} className="flex items-center justify-between border border-stone-line bg-stone-warm px-3 py-2 text-xs">
                        <span className="font-medium text-navy truncate">
                          {f.name} ({f.sizeMb} MB)
                        </span>
                        <button
                          type="button"
                          onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                          className="text-crimson hover:text-crimson-dark"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Name + Anonymous */}
              <div className="space-y-3 border-t border-stone-line pt-4">
                {!anonymous && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-navy">{copy.nameLabel}</label>
                    <input
                      type="text"
                      value={reporterName}
                      onChange={(e) => setReporterName(e.target.value)}
                      placeholder={copy.namePlaceholder}
                      className="w-full border border-stone-line px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none"
                    />
                  </div>
                )}

                <label className="inline-flex items-center gap-2.5 cursor-pointer text-xs font-bold text-navy select-none">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="h-4 w-4 accent-navy"
                  />
                  <span>{copy.anonymousLabel}</span>
                </label>
              </div>

              {err && <p className="text-xs font-semibold text-crimson">{err}</p>}

              <button
                type="submit"
                className="w-full bg-crimson px-6 py-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
              >
                {copy.submitBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

