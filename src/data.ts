export type Item = {
  id: string; cat: string; icon: string; price: number; priceNoteEn: string; priceNoteAr: string;
  rating: number; reviews: number; locationEn: string; locationAr: string;
  titleEn: string; titleAr: string; descEn: string; descAr: string; detailEn: string; detailAr: string;
  metaEn: string; metaAr: string; tagEn?: string; tagAr?: string; date?: string; providerEn?: string; providerAr?: string;
}

export const PROJECT = { slug: "087-event-discovery-platform", accent: "#be185d", tint: "#fdeef4", icon: "ticket", kind: "events" as 'assets' | 'services' | 'realestate' | 'events' | 'restaurants' }

export const CATEGORIES = [
  { id: "music", icon: "music", labelEn: "Music", labelAr: "موسيقى" },
  { id: "workshops", icon: "grad", labelEn: "Workshops", labelAr: "ورش عمل" },
  { id: "markets", icon: "store", labelEn: "Markets", labelAr: "أسواق" },
  { id: "talks", icon: "brief", labelEn: "Talks", labelAr: "محاضرات" },
] as const

export const PRICE_BANDS = [
  { id: "free", min: 0, max: 0, labelEn: "Free", labelAr: "مجاني" },
  { id: "under20", min: 0.01, max: 19.99, labelEn: "Under $20", labelAr: "أقل من 20 دولاراً" },
  { id: "over20", min: 20, max: 100000, labelEn: "$20 and over", labelAr: "20 دولاراً فأكثر" },
] as const

export const ITEMS: Item[] = [
  {
    id: "e1", cat: "music", icon: "music", price: 18.5, priceNoteEn: "per ticket", priceNoteAr: "per ticket",
    rating: 4.8, reviews: 214, locationEn: "City Hall", locationAr: "قاعة المدينة",
    titleEn: "Jazz night under the lights", titleAr: "ليلة جاز تحت الأضواء", descEn: "An evening of live jazz with a local quartet.", descAr: "أمسية جاز حي مع فرقة رباعية محلية.",
    detailEn: "Doors open at 19:00, music starts at 20:00. Seated show, drinks available. Sample event.", detailAr: "تفتح الأبواب الساعة 19:00 وتبدأ الموسيقى 20:00. عرض جلوس ومشروبات متاحة. فعالية تجريبية.", metaEn: "Doors 19:00, seated", metaAr: "الأبواب 19:00، جلوس",
    tagEn: "Selling fast", tagAr: "تباع بسرعة",
    date: "2026-12-05",
  },
  {
    id: "e2", cat: "workshops", icon: "grad", price: 24.99, priceNoteEn: "per seat", priceNoteAr: "per seat",
    rating: 4.9, reviews: 96, locationEn: "Old town studio", locationAr: "استوديو المدينة القديمة",
    titleEn: "Pottery for beginners", titleAr: "فخار للمبتدئين", descEn: "A hands on pottery workshop for complete beginners.", descAr: "ورشة فخار عملية للمبتدئين تماماً.",
    detailEn: "All materials included, two hour session, take your piece home. Sample event.", detailAr: "جميع المواد مشمولة وجلسة ساعتين وتأخذ قطعتك معك. فعالية تجريبية.", metaEn: "Materials included", metaAr: "المواد مشمولة",
  },
  {
    id: "e3", cat: "markets", icon: "store", price: 0, priceNoteEn: "free entry", priceNoteAr: "دخول مجاني",
    rating: 4.6, reviews: 187, locationEn: "Riverside park", locationAr: "حديقة النهر",
    titleEn: "Winter makers market", titleAr: "سوق صانعي الشتاء", descEn: "Local makers selling crafts, food and gifts.", descAr: "صانعون محليون يبيعون حرفاً وطعاماً وهدايا.",
    detailEn: "Outdoor market, free entry, open 10:00 to 18:00. Sample event.", detailAr: "سوق خارجي ودخول مجاني ومفتوح من 10:00 إلى 18:00. فعالية تجريبية.", metaEn: "Free entry, 10:00 to 18:00", metaAr: "دخول مجاني، 10:00 إلى 18:00",
    tagEn: "Free", tagAr: "مجاني",
    date: "2026-12-12",
  },
  {
    id: "e4", cat: "talks", icon: "brief", price: 12.0, priceNoteEn: "per ticket", priceNoteAr: "per ticket",
    rating: 4.7, reviews: 73, locationEn: "Library hall", locationAr: "قاعة المكتبة",
    titleEn: "How cities grow", titleAr: "كيف تنمو المدن", descEn: "A talk on city planning, housing and public space.", descAr: "محاضرة عن تخطيط المدن والإسكان والفضاء العام.",
    detailEn: "Talk starts at 18:30, questions at the end. Sample event.", detailAr: "تبدأ المحاضرة 18:30 وأسئلة في النهاية. فعالية تجريبية.", metaEn: "Starts 18:30", metaAr: "تبدأ 18:30",
  },
  {
    id: "e5", cat: "music", icon: "music", price: 32.5, priceNoteEn: "per ticket", priceNoteAr: "per ticket",
    rating: 4.9, reviews: 301, locationEn: "Arena hall", locationAr: "قاعة الأرينا",
    titleEn: "Indie night, three bands", titleAr: "ليلة إندي، ثلاث فرق", descEn: "Three indie bands in one night at the arena hall.", descAr: "ثلاث فرق إندي في ليلة واحدة في قاعة الأرينا.",
    detailEn: "Standing show, doors 19:30. Sample event.", detailAr: "عرض وقوف والأبواب 19:30. فعالية تجريبية.", metaEn: "Standing, doors 19:30", metaAr: "وقوف، الأبواب 19:30",
    tagEn: "Selling fast", tagAr: "تباع بسرعة",
    date: "2026-12-19",
  },
  {
    id: "e6", cat: "workshops", icon: "grad", price: 15.75, priceNoteEn: "per seat", priceNoteAr: "per seat",
    rating: 4.5, reviews: 58, locationEn: "Community centre", locationAr: "المركز المجتمعي",
    titleEn: "Bread baking basics", titleAr: "أساسيات خبز الخبز", descEn: "Learn to bake sourdough at home, step by step.", descAr: "تعلم خبز العجين المخمر في المنزل خطوة بخطوة.",
    detailEn: "Ingredients included, three hour session. Sample event.", detailAr: "المكونات مشمولة وجلسة ثلاث ساعات. فعالية تجريبية.", metaEn: "Ingredients included", metaAr: "المكونات مشمولة",
  },
  {
    id: "e7", cat: "talks", icon: "brief", price: 0, priceNoteEn: "free entry", priceNoteAr: "دخول مجاني",
    rating: 4.8, reviews: 129, locationEn: "University hall", locationAr: "قاعة الجامعة",
    titleEn: "The future of food", titleAr: "مستقبل الطعام", descEn: "A panel on food, farming and what we eat next.", descAr: "نقاش حول الطعام والزراعة وما سنأكله بعد ذلك.",
    detailEn: "Panel starts at 17:00, free entry. Sample event.", detailAr: "يبدأ النقاش 17:00 ودخول مجاني. فعالية تجريبية.", metaEn: "Free entry, starts 17:00", metaAr: "دخول مجاني، يبدأ 17:00",
    tagEn: "Free", tagAr: "مجاني",
    date: "2026-12-06",
  },
  {
    id: "e8", cat: "markets", icon: "store", price: 5.0, priceNoteEn: "per ticket", priceNoteAr: "per ticket",
    rating: 4.4, reviews: 64, locationEn: "Old town square", locationAr: "ساحة المدينة القديمة",
    titleEn: "Night food market", titleAr: "سوق طعام ليلي", descEn: "Street food stalls and live music in the old town square.", descAr: "أكشاك طعام شارع وموسيقى حية في ساحة المدينة القديمة.",
    detailEn: "Open 18:00 to 23:00, entry ticket at the gate. Sample event.", detailAr: "مفتوح من 18:00 إلى 23:00 وتذكرة دخول عند البوابة. فعالية تجريبية.", metaEn: "18:00 to 23:00", metaAr: "18:00 إلى 23:00",
  },
  {
    id: "e9", cat: "music", icon: "music", price: 22.25, priceNoteEn: "per ticket", priceNoteAr: "per ticket",
    rating: 4.7, reviews: 143, locationEn: "Riverside park", locationAr: "حديقة النهر",
    titleEn: "Open air classical evening", titleAr: "أمسية كلاسيكية في الهواء الطلق", descEn: "An orchestra plays under the sky in the riverside park.", descAr: "أوركسترا تعزف تحت السماء في حديقة النهر.",
    detailEn: "Bring a blanket, gates open 18:00. Sample event.", detailAr: "أحضر بطانية وتفتح البوابات 18:00. فعالية تجريبية.", metaEn: "Gates 18:00, bring a blanket", metaAr: "البوابات 18:00، أحضر بطانية",
  },
]
