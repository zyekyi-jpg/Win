// ===== Myanmar EPI Schedule (WHO SEARO Factsheet 2024) =====
const MYANMAR_VACCINES = [
  { id: 'v_birth', ageMonths: 0, ageLabel: 'မွေးကင်းစ (၂၄ နာရီအတွင်း)', name: 'BCG (တီဘီ) + HepB (အသည်းရောင်ဘီ မွေးစ)' },
  { id: 'v_2m', ageMonths: 2, ageLabel: 'အသက် ၂ လ', name: 'Penta-1 (DTP-Hib-HepB) + OPV-1 + PCV-1 + Rota-1' },
  { id: 'v_4m', ageMonths: 4, ageLabel: 'အသက် ၄ လ', name: 'Penta-2 + OPV-2 + PCV-2 + Rota-2 + IPV-1' },
  { id: 'v_6m', ageMonths: 6, ageLabel: 'အသက် ၆ လ', name: 'Penta-3 + OPV-3 + PCV-3 (+ Vitamin A စတင်နိုင်)' },
  { id: 'v_9m', ageMonths: 9, ageLabel: 'အသက် ၉ လ', name: 'MR-1 (ဝက်သက်-ဂျိုက်သိုး) + JE (ဂျပန်ဦးနှောက်ရောင်)' },
  { id: 'v_18m', ageMonths: 18, ageLabel: 'အသက် ၁ နှစ်ခွဲ (၁၈ လ)', name: 'MR-2 + Penta/DPT Booster' }
];

// Default Emergency Pediatric Hospitals in Myanmar
const DEFAULT_EMERGENCY_HOSPITALS = [
  { id: 'emg_ygh', name: 'ရန်ကုန်ကလေးဆေးရုံကြီး (ဟယ်လ်ပင်လမ်း)', phone: '01222807', isDefault: true },
  { id: 'emg_yankin', name: 'ရန်ကင်းကလေးဆေးရုံကြီး (ရန်ကုန်)', phone: '01542971', isDefault: true },
  { id: 'emg_mdy', name: 'မန္တလေး ခုတင်-၅၅၀ ကလေးဆေးရုံကြီး', phone: '024036051', isDefault: true },
  { id: 'emg_amb', name: 'အရေးပေါ် လူနာတင်ယာဉ် (Myanmar Rescue)', phone: '192', isDefault: true }
];

const MILESTONES_DATA = [
  { id: 'm_2m', age: '၂ လ', text: 'လူကြီးမျက်နှာကိုကြည့်ပြီး ပြန်ပြုံးပြနိုင်ခြင်း၊ အသံလာရာဘက် လှည့်ကြည့်ခြင်း' },
  { id: 'm_4m', age: '၄ လ', text: 'မှောက်လျက်ထားလျှင် ခေါင်းကို ၉၀ ဒီဂရီ မတ်မတ်ထောင်နိုင်ခြင်း၊ အသံထွက်ရယ်မောခြင်း' },
  { id: 'm_6m', age: '၆ လ', text: 'ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်ခြင်း၊ အမှီအတွယ်ဖြင့် ထိုင်နိုင်ခြင်း' },
  { id: 'm_9m', age: '၉ လ', text: 'အကူအညီမပါဘဲ ခါးမတ်မတ်ထိုင်နိုင်ခြင်း၊ လေးဖက်ထောက်သွားခြင်း၊ မေမေ/ဖေဖေ ခေါ်စပြုခြင်း' },
  { id: 'm_12m', age: '၁ နှစ်', text: 'ပရိဘောဂများကို ကိုင်၍ မတ်တပ်ရပ်နိုင်ခြင်း၊ လက်တွဲ၍ လမ်းလျှောက်နိုင်ခြင်း' },
  { id: 'm_18m', age: '၁ နှစ်ခွဲ', text: 'တစ်ယောက်တည်း လမ်းကောင်းကောင်းလျှောက်နိုင်ခြင်း၊ စကားလုံး ၅–၁၀ လုံးခန့် ပြောနိုင်ခြင်း' },
  { id: 'm_24m', age: '၂ နှစ်', text: 'ပြေးနိုင်ခြင်း၊ ဘောလုံးကန်နိုင်ခြင်း၊ စကားလုံး ၂ လုံးတွဲ (ဥပမာ - ရေသောက်မယ်) ပြောနိုင်ခြင်း' }
];


// Weekly Care & Stimulation Tips by Month/Week
const WEEKLY_CARE_TIPS = [
  { maxW: 4, title: 'မွေးကင်းစ (၁–၄ ပတ်သား) ပြုစုမှု', play: 'ကလေးမျက်နှာနှင့် ၈–၁၂ လက်မအကွာမှ မေမေ/ဖေဖေ မျက်နှာပြပြီး ညင်သာစွာ စကားပြောပေးပါ။', health: 'ချက်ကြိုးခြောက်သည်အထိ သန့်ရှင်းခြောက်သွေ့အောင်ထားပါ။ တစ်နေ့ ဆီး ၆ ကြိမ်အထက် သွား/မသွား စစ်ဆေးပါ။' },
  { maxW: 8, title: 'အသက် ၅–၈ ပတ်သား ပြုစုမှု', play: 'အဖြူအမည်း သို့မဟုတ် အရောင်တောက်သော အရုပ်လေးများကို ဘယ်/ညာ ဖြည်းညှင်းစွာ ရွှေ့ပြပြီး မျက်လုံးလိုက်ကြည့်စေပါ။', health: '၂ လပြည့် ကာကွယ်ဆေးထိုးရန် ကြိုတင်ပြင်ဆင်ပါ။ နေ့စဉ် မိနစ်အနည်းငယ် မှောက်လျက် (Tummy Time) လေ့ကျင့်ပေးပါ။' },
  { maxW: 16, title: 'အသက် ၂–၄ လသား ပြုစုမှု', play: 'ခြူသံမြည်သော အရုပ်လေးများ လက်ထဲထည့်ကိုင်စေခြင်း၊ ရယ်မောအောင် ချော့မြှူကစားခြင်း ပြုလုပ်ပေးပါ။', health: 'သွားရည်ကျများလာတတ်ပါသည်။ သန့်ရှင်းသော အဝတ်နုလေးဖြင့် ညင်သာစွာ သုတ်ပေးပါ။' },
  { maxW: 26, title: 'အသက် ၄–၆ လသား ပြုစုမှု', play: 'မှန်ထဲတွင် ကိုယ့်ပုံရိပ်ကိုယ် ပြန်ကြည့်စေခြင်း၊ ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်အောင် အားပေးခြင်း လုပ်ဆောင်ပါ။', health: '၆ လပြည့်လျှင် ဖြည့်စွက်စာ စတင်ကျွေးရန် အာဟာရပြင်ဆင်ပါ။' },
  { maxW: 40, title: 'အသက် ၆–၉ လသား ပြုစုမှု', play: 'မျက်နှာဖုံးကွယ်တမ်း (Peek-a-boo) ကစားခြင်းနှင့် အတုံးလေးများ တစ်ခုနှင့်တစ်ခု တီးခေါက်ကစားခြင်း ပြုလုပ်ပေးပါ။', health: 'ကလေး လေးဖက်ထောက်သွားနိုင်ပြီဖြစ်၍ အိမ်တွင်းရှိ ချွန်ထက်သော အရာများနှင့် ပလပ်ပေါက်များကို လုံခြုံအောင် ဖုံးအုပ်ထားပါ။' },
  { maxW: 60, title: 'အသက် ၉–၁၄ လသား ပြုစုမှု', play: 'ပုံပြင်စာအုပ် အထူလေးများ အတူတူဖတ်ပြခြင်း၊ ဘောလုံးအပျော့လေး လှိမ့်ပေးပြီး ပြန်ယူခိုင်းခြင်း ကစားပေးပါ။', health: 'သွားစပေါက်လာပြီဖြစ်၍ နူးညံ့သော ကလေးသွားပွတ်တံဖြင့် သွားသန့်ရှင်းရေး စတင်ပေးပါ။' },
  { maxW: 999, title: 'အသက် ၁ နှစ်ခွဲနှင့် အထက် ပြုစုမှု', play: 'အရောင်နှင့် ပုံသဏ္ဌာန် ခွဲခြားသည့် ဘလောက်တုံးလေးများ ဆက်ကစားခြင်း၊ သီချင်းဆိုပြခြင်း ပြုလုပ်ပါ။', health: 'နေ့စဉ် အာဟာရမျှတသော ထမင်းဟင်းနှင့် အသီးအနှံများ ကျွေးမွေးပါ။' }
];

// Wonder Weeks (Developmental Leap Weeks)
const WONDER_WEEKS = [
  { week: 5, title: 'အာရုံခံစားမှုများ ပြောင်းလဲချိန် (Leap 1)', desc: 'ပတ်ဝန်းကျင် အလင်း/အသံများကို ပိုသိလာ၍ ဂျီကျတတ်ပါသည်။ ပွေ့ဖက်နှစ်သိမ့်ပေးပါ။' },
  { week: 8, title: 'ပုံစံများကို မှတ်မိစပြုချိန် (Leap 2)', desc: 'လက်ချောင်းလေးများကို စူးစမ်းလာပြီး မိခင်အနား ပိုကပ်တတ်ပါသည်။' },
  { week: 12, title: 'ချောမွေ့သော လှုပ်ရှားမှုများ (Leap 3)', desc: 'ခေါင်းနှင့် ခြေလက် လှုပ်ရှားမှု ပိုသွက်လာပြီး အိပ်ချိန် အနည်းငယ် ပြောင်းလဲနိုင်ပါသည်။' },
  { week: 19, title: 'အဖြစ်အပျက်များကို ဆက်စပ်သိမြင်ချိန် (Leap 4)', desc: 'အရုပ်လှမ်းယူခြင်း၊ အသံတုပြုခြင်းများ စတင်လာပြီး ညဘက် နိုးတတ်ပါသည်။' },
  { week: 26, title: 'အကွာအဝေးနှင့် ဆက်နွှယ်မှု သိမြင်ချိန် (Leap 5)', desc: 'မေမေ/ဖေဖေ ခွဲခွာသွားမည်ကို စိုးရိမ်စိတ် (Separation Anxiety) စတင်တတ်ပါသည်။' },
  { week: 37, title: 'အမျိုးအစားခွဲခြား သိမြင်ချိန် (Leap 6)', desc: 'အစားအစာနှင့် အရုပ်များကို ခွဲခြားစူးစမ်းလာပြီး စိတ်ဆတ်တတ်ပါသည်။' },
  { week: 46, title: 'အစီအစဉ်တကျ လုပ်ဆောင်တတ်ချိန် (Leap 7)', desc: 'အရာဝတ္ထုများကို နေရာချခြင်း၊ စကားလုံးများ နားလည်စပြုခြင်း ဖြစ်ပေါ်ပါသည်။' }
];

// Comprehensive Age-Based Care Guide (8 Stages: Newborn to 5 Years, Detailed & Bilingual)
const AGE_CARE_GUIDES = [
  {
    minM: 0, maxM: 1,
    title: 'မွေးကင်းစ – ၁ လအထိ (Newborn 0–1 Month)',
    titleEn: 'Newborn (0–1 Month)',
    sleep: 'တစ်နေ့ ၁၅–၁၈ နာရီ (၂–၃ နာရီခြား တစ်ကြိမ် နို့စို့ရန် နိုးတတ်သည်)။ ညဘက်တွင် ပက်လက်အနေအထား (Back to Sleep) ဖြင့်သာ အိပ်စက်စေပါ။',
    sleepEn: '15–18 hrs/day (wakes every 2–3 hrs to feed). Always place baby on their back to sleep on a firm, flat surface.',
    feed: 'မွေးပြီး ၁ နာရီအတွင်း နို့ဦးရည် (Colostrum) စတိုက်ပါ။ မိခင်နို့ တစ်မျိုးတည်းသာ (Exclusive Breastfeeding) တစ်နေ့ ၈–၁၂ ကြိမ် တိုက်ပါ။ ရေ၊ ပျားရည်နှင့် အခြားအရည် လုံးဝမတိုက်ရပါ။',
    feedEn: 'Initiate breastfeeding within 1 hr (Colostrum). Exclusive breastfeeding 8–12 times/day. Do NOT give water, honey, or other fluids.',
    play: 'ကလေးမျက်နှာနှင့် ၈–၁၂ လက်မအကွာမှ မျက်လုံးချင်းဆုံ၍ ညင်သာစွာ စကားပြောပေးပါ။ အသားချင်းထိတွေ့မှု (Skin-to-Skin) များများပေးပြီး နိုးနေချိန် တစ်နေ့ ၂–၃ ကြိမ် (တစ်ကြိမ် ၃–၅ မိနစ်) မှောက်လျက်လေ့ကျင့်ခန်း (Tummy Time) စတင်ပါ။',
    playEn: 'Make eye contact 8–12 inches away, speak softly, practice daily Skin-to-Skin contact, and begin supervised Tummy Time 2–3 times/day (3–5 mins each).',
    safety: 'ချက်ကြိုးခြောက်သည်အထိ သန့်ရှင်းခြောက်သွေ့အောင် ထားပါ (မည်သည့်အမှုန့်မျှ မသိပ်ပါနှင့်)။ အိပ်ရာထဲတွင် ခေါင်းအုံးအမြင့်၊ စောင်အထူနှင့် အရုပ်များ မထားပါနှင့်။ မွေးစ BCG နှင့် HepB ကာကွယ်ဆေး ထိုးနှံပါ။',
    safetyEn: 'Keep umbilical cord stump clean and dry (apply no powders). Keep crib free of pillows, loose blankets, and toys. Complete birth BCG & HepB vaccines.',
    redFlag: 'ကိုယ်အပူချိန် 100.4°F (38°C) အထက်တက်ခြင်း၊ ကိုယ်အေးစက်ခြင်း၊ နို့မစို့နိုင်ခြင်း၊ မွေးပြီး ၂၄ နာရီအတွင်း အသားဝါခြင်း သို့မဟုတ် တစ်နေ့ ဆီး ၆ ကြိမ်အောက် နည်းခြင်း ဖြစ်ပါက ဆေးရုံအမြန်ပြပါ။',
    redFlagEn: 'Seek urgent care if temp ≥ 38°C (100.4°F) or < 36.5°C, poor feeding, jaundice within 24 hrs of birth, or fewer than 6 wet diapers/day.'
  },
  {
    minM: 1, maxM: 3,
    title: 'အသက် ၁ လ – ၃ လ (1–3 Months)',
    titleEn: 'Infant (1–3 Months)',
    sleep: 'တစ်နေ့ ၁၄–၁၆ နာရီ (ညဘက် ဆက်တိုက်အိပ်ချိန် ၄–၅ နာရီခန့် စတင်ရရှိလာပါမည်)။ နိုးနေနိုင်ချိန် (Wake Window) ၆၀–၉၀ မိနစ်ခန့်သာ ရှိသဖြင့် မျက်လုံးပွတ်/သမ်းလျှင် ချက်ချင်းသိပ်ပါ။',
    sleepEn: '14–16 hrs/day (longer 4–5 hr night stretches begin). Wake window is 60–90 mins; put down at early sleepy cues.',
    feed: 'မိခင်နို့ သို့မဟုတ် ဖော်မြူလာနို့ တစ်ကြိမ်လျှင် 90–120 ml ခန့် (တစ်နေ့ ၇–၉ ကြိမ်) တိုက်ကျွေးပါ။ နို့တိုက်ပြီးတိုင်း ကျောလေးပုတ်၍ လေထုတ်ပေးပါ (Burping)။',
    feedEn: 'Breastmilk or formula 90–120 ml per feed (7–9 times/day). Always burp baby upright after feeds.',
    play: 'နေ့စဉ် Tummy Time ကို တစ်နေ့ ၁၀–၁၅ မိနစ်ခန့် တိုးပေးပါ။ အဖြူအမည်း/အရောင်တောက်သော အရုပ်လေးများ ဘယ်/ညာ ရွှေ့ပြကစားခြင်းနှင့် ပြုံးပြစကားပြောခြင်း (Social Smile) ပြုလုပ်ပါ။',
    playEn: 'Increase supervised Tummy Time to 10–15 mins/day; track high-contrast toys side-to-side and encourage social smiling and cooing.',
    safety: 'ကလေးကို ကုတင်/ဆိုဖာပေါ်တွင် တစ်ယောက်တည်း လုံးဝမထားခဲ့ပါနှင့်။ အသက် ၂ လပြည့် ကာကွယ်ဆေး (Penta-1, OPV-1, PCV-1, Rota-1) မပျက်မကွက် ထိုးနှံပါ။',
    safetyEn: 'Never leave baby unattended on beds/sofas. Complete 2-month immunizations (Penta-1, OPV-1, PCV-1, Rota-1) on schedule.',
    redFlag: 'အသံကျယ်လောင်သော်လည်း တုံ့ပြန်မှုမရှိခြင်း၊ ၂ လကျော်သည်အထိ မျက်လုံးချင်း မဆုံ/မပြုံးပြခြင်း၊ ကိုယ်လက်ပျော့ခွေလွန်းခြင်း ရှိပါက ဆရာဝန်ပြပါ။',
    redFlagEn: 'Consult a doctor if baby does not respond to loud sounds, avoids eye contact/smiling by 2 months, or feels unusually floppy.'
  },
  {
    minM: 3, maxM: 6,
    title: 'အသက် ၃ လ – ၆ လ (3–6 Months)',
    titleEn: 'Infant (3–6 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၅ နာရီ (နေ့ခင်း ၃ ကြိမ်ခန့် တစ်ရေးအိပ် + ညအိပ်ချိန် ပိုမှန်လာပါမည်)။ ၄ လဝန်းကျင်တွင် အိပ်စက်မှုပုံစံ ပြောင်းလဲခြင်း (4-Month Sleep Regression) ခေတ္တဖြစ်တတ်ပါသည်။',
    sleepEn: '12–15 hrs/day (3 daytime naps + steadier nighttime sleep). Temporary 4-month sleep regression is normal.',
    feed: 'မိခင်နို့ တစ်မျိုးတည်းသာ ဆက်တိုက်ပါ (တစ်ကြိမ် 120–180 ml ခန့်)။ ၆ လမပြည့်မီ ဖြည့်စွက်စာ စောမကျွေးသင့်သေးပါ (ခေါင်းခိုင်ခြင်း၊ မှီမပါဘဲ ထိုင်နိုင်ခြင်း၊ လျှာဖြင့် ပြန်မတွန်းထုတ်ခြင်း စသည့် အဆင်သင့်လက္ခဏာများ စောင့်ကြည့်ပါ)။',
    feedEn: 'Continue exclusive milk feeds (120–180 ml/feed). Wait until 6 months before solids (watch for head control, sitting with support, and loss of tongue-thrust reflex).',
    play: 'Tummy Time ကို တစ်နေ့ စုစုပေါင်း မိနစ် ၂၀–၃၀ အထိ တိုးပေးပါ။ ခြူသံမြည်သော အရုပ်များ လှမ်းကိုင်စေခြင်း၊ ပက်လက်မှ မှောက်လျက် လှိမ့်စေခြင်းနှင့် မှန်ထဲကြည့်စေခြင်း လေ့ကျင့်ပါ။',
    playEn: 'Increase Tummy Time to 20–30 mins/day; offer rattles to grasp, encourage rolling both ways, and let baby look in a baby-safe mirror.',
    safety: 'ကလေး စတင်လှိမ့်တတ်ပြီဖြစ်၍ အိပ်ရာဘေး အကာအရံများ စစ်ဆေးပါ (Swaddle အနှီးထုပ်ခြင်းကို ရပ်တန့်ပါ)။ ပါးစပ်ထဲ ဝင်နိုင်သော အရုပ်အသေးလေးများ ဖယ်ရှားထားပါ။ ၄ လ ကာကွယ်ဆေး ထိုးပါ။',
    safetyEn: 'Stop swaddling once baby shows signs of rolling; use crib rails and remove small choking hazards. Complete 4-month vaccines.',
    redFlag: '၄ လကျော်သည်အထိ ခေါင်းမထောင်နိုင်ခြင်း သို့မဟုတ် အရာဝတ္ထုများကို လက်ဖြင့် လှမ်းမကိုင်ခြင်း ရှိပါက စစ်ဆေးပါ။',
    redFlagEn: 'Have baby evaluated if unable to hold head steady by 4 months or not reaching for objects.'
  },
  {
    minM: 6, maxM: 9,
    title: 'အသက် ၆ လ – ၉ လ (6–9 Months)',
    titleEn: 'Crawler Stage (6–9 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၄ နာရီ (နေ့ခင်း ၂ ကြိမ် တစ်ရေးအိပ် - မနက်ပိုင်း နှင့် နေ့လယ်ပိုင်း)။ ခွဲခွာရမှာ ကြောက်စိတ် (Separation Anxiety) စတင်တတ်၍ အိပ်ရာဝင်ချိန် ပုံမှန်ထားပေးပါ။',
    sleepEn: '12–14 hrs/day (2 consistent naps: morning and afternoon). Separation anxiety may start—keep bedtime routines predictable.',
    feed: 'မိခင်နို့အပြင် ဖြည့်စွက်စာ တစ်နေ့ ၂–၃ ကြိမ် စတင်ကျွေးပါ။ သံဓာတ်ကြွယ်ဝသော အစားအစာများ (အသား/ငါး ကြိတ်ချေ၊ ကြက်ဥအနှစ်၊ ပဲအမျိုးမျိုး၊ ဆန်ပြုတ်ပျော့ပျော့၊ ရွှေဖရုံသီး) ဦးစားပေးကျွေးပါ။ အစားအစာအသစ် တစ်မျိုးစီကို ၃ ရက်ခြား စမ်းကျွေးပါ။ ပျားရည်၊ ဆား၊ သကြား လုံးဝမထည့်ပါနှင့်။',
    feedEn: 'Start solids 2–3x/day alongside milk, prioritizing iron-rich foods (pureed meat/fish, egg yolk, lentils, fortified porridge). Introduce new foods one at a time over 3 days. No honey, salt, or sugar.',
    play: 'မှီစရာမလိုဘဲ ထိုင်နိုင်အောင် လေ့ကျင့်ပေးပါ။ မျက်နှာဖုံးကွယ်တမ်း (Peek-a-boo) ကစားခြင်း၊ အတုံးလေးများ လက်တစ်ဖက်မှ တစ်ဖက်သို့ ပြောင်းကိုင်စေခြင်းနှင့် စကားသံတုပခြင်း (Babbling) ပြုလုပ်ပါ။',
    playEn: 'Practice unsupported sitting, play Peek-a-boo, transfer blocks hand-to-hand, and respond to baby’s babbling ("ba-ba", "ma-ma").',
    safety: 'လေးဖက်ထောက်သွားနိုင်ပြီဖြစ်၍ ပလပ်ပေါက်အဖုံးများ တပ်ဆင်ပါ၊ ကြမ်းပြင်ပေါ်ရှိ အမှိုက်၊ ဓာတ်ခဲအသေးနှင့် အစေ့အဆန်များ ရှင်းလင်းထားပါ။ သွားစပေါက်လာပါက ရေစိုဝတ်သန့်သန့်ဖြင့် သွားဖုံး/သွားလေးများကို တိုက်ပေးပါ။',
    safetyEn: 'Cover electrical outlets and keep floors clear of coins, button batteries, and small items. Wipe emerging teeth gently with a clean damp cloth.',
    redFlag: 'အစားအစာအသစ် ကျွေးပြီး အနီစက်ထွက်ခြင်း၊ နှုတ်ခမ်းရောင်ခြင်း သို့မဟုတ် အဆက်မပြတ် အန်ခြင်း ဖြစ်ပါက ဆေးခန်းပြပါ။ ၉ လအထိ မှီမပါဘဲ မထိုင်နိုင်ပါက စစ်ဆေးပါ။',
    redFlagEn: 'Watch for food allergy signs (hives, lip swelling, repeated vomiting). Consult a doctor if unable to sit without support by 9 months.'
  },
  {
    minM: 9, maxM: 12,
    title: 'အသက် ၉ လ – ၁၂ လ (9–12 Months)',
    titleEn: 'Cruiser Stage (9–12 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၄ နာရီ (ညအိပ်ချိန် ၁၀–၁၁ နာရီ + နေ့ခင်း ၂ ကြိမ် တစ်ရေးအိပ်)။',
    sleepEn: '12–14 hrs/day (10–11 hrs at night + 2 daytime naps).',
    feed: 'ဖြည့်စွက်စာ တစ်နေ့ ၃ ကြိမ် + သရေစာ ၁–၂ ကြိမ် ကျွေးပါ။ လက်မနှင့် လက်ညှိုးသုံး၍ ကိုယ်တိုင်ကောက်စားနိုင်သော (Finger Foods / Pincer Grasp) အသီးပျော့ပျော့၊ ထမင်းပျော့ပျော့လေးများ ပေးပါ။ အစာစားချိန် ရေကျက်အေးကို ခွက်အဖွင့် (Open Cup) ဖြင့် စတင်သောက်ကျင့်ပေးပါ။',
    feedEn: '3 solid meals + 1–2 healthy snacks/day. Offer soft finger foods to develop pincer grasp and practice drinking water from an open cup.',
    play: 'ပရိဘောဂများကို ကိုင်၍ မတ်တပ်ရပ်ခြင်း (Cruising)၊ လက်ခုပ်တီးခြင်း၊ တာ့တာပြခြင်း၊ ခွက်ထဲသို့ အတုံးလေးများ ထည့်ခြင်း/ထုတ်ခြင်းနှင့် စာအုပ်အထူလေးများ လှန်ကြည့်ခြင်း ကစားပေးပါ။',
    playEn: 'Encourage cruising along furniture, clapping, waving bye-bye, putting blocks in/out of containers, and turning board book pages.',
    safety: 'စားပွဲထောင့်ချွန်များတွင် အကာတပ်ပါ၊ မီးဖိုချောင်နှင့် လှေကားထိပ်များတွင် အကာအရံတံခါး (Safety Gate) တပ်ဆင်ပါ။ ဘီးတပ်လမ်းလျှောက်လှည်း (Baby Walker) အသုံးမပြုပါနှင့်။ ၉ လ ကာကွယ်ဆေး (MR-1, JE) ထိုးနှံပါ။',
    safetyEn: 'Pad sharp table corners, install safety gates at stairs/kitchen, and avoid wheeled baby walkers. Complete 9-month vaccines (MR-1, JE).',
    redFlag: 'နာမည်ခေါ်သော်လည်း လှည့်မကြည့်ခြင်း၊ လက်ညှိုးထိုးမပြတတ်ခြင်း၊ ကိုယ်အလေးချိန် မတိုးဘဲ လျော့ကျလာခြင်း ရှိပါက ဆရာဝန်နှင့် တိုင်ပင်ပါ။',
    redFlagEn: 'Consult a pediatrician if baby does not respond to their name, does not point/gesture, or shows poor weight gain.'
  },
  {
    minM: 12, maxM: 18,
    title: 'အသက် ၁ နှစ် – ၁ နှစ်ခွဲ (12–18 Months)',
    titleEn: 'Early Toddler (12–18 Months)',
    sleep: 'တစ်နေ့ ၁၁–၁၄ နာရီ (နေ့ခင်း တစ်ရေးအိပ်ချိန်ကို နေ့လယ်ပိုင်း ၁ ကြိမ်တည်း ၁.၅–၂.၅ နာရီခန့်သို့ ပြောင်းလဲလာပါမည်)။',
    sleepEn: '11–14 hrs/day (transitions to 1 afternoon nap of 1.5–2.5 hrs).',
    feed: 'မိသားစု ထမင်းဟင်း (အစပ်နှင့် ဆီလျှော့၍) တစ်နေ့ ၃ ကြိမ် + သရေစာ ၂ ကြိမ် စားသုံးနိုင်ပါပြီ။ နွားနို့စစ်စစ် (Whole Milk) နှင့် ရေကို ခွက်ဖြင့် တိုက်ကျွေးပါ (နို့ဘူးကို ဖြည်းဖြည်းချင်း ဖြတ်ပါ)။',
    feedEn: 'Family meals (low spice/salt) 3x/day + 2 snacks. Serve whole cow’s milk and water in a cup and begin weaning off bottles.',
    play: 'လမ်းစလျှောက်ခြင်း၊ ဘောလုံးလှိမ့်ကစားခြင်း၊ အတုံး ၂–၃ တုံး ထပ်ဆင့်ခြင်း၊ ဇွန်းဖြင့် ကိုယ်တိုင်ခပ်စားကျင့်ခြင်းနှင့် ခန္ဓာကိုယ်အစိတ်အပိုင်းများ လက်ညှိုးထိုးပြခြင်း လေ့ကျင့်ပါ။',
    playEn: 'Practice walking, rolling a ball, stacking 2–3 blocks, self-feeding with a spoon, and pointing to body parts.',
    safety: 'ရေပုံး၊ ရေကန်များအနီး ကလေးတစ်ယောက်တည်း မထားပါနှင့်။ ဆေးဝါးနှင့် အိမ်သုံးဓာတုပစ္စည်းများကို သော့ခတ်သိမ်းဆည်းပါ။ သွားစပေါက်ပြီဖြစ်၍ ဆန်စေ့ခန့် ဖလိုရိုက်သွားတိုက်ဆေးဖြင့် မနက်/ည သွားတိုက်ပေးပါ။',
    safetyEn: 'Never leave toddlers near water buckets/tubs unattended; lock away medicines/cleaners. Brush teeth twice daily with a rice-grain smear of fluoride toothpaste.',
    redFlag: '၁၈ လပြည့်သည်အထိ လမ်းမလျှောက်နိုင်သေးခြင်း၊ အဓိပ္ပာယ်ရှိသော စကားလုံး ၃–၅ လုံးမျှ မပြောနိုင်သေးခြင်း သို့မဟုတ် တတ်ပြီးသား စွမ်းရည်များ ပြန်ပျောက်သွားခြင်း ရှိပါက စစ်ဆေးပါ။',
    redFlagEn: 'Evaluate if not walking independently by 18 months, using fewer than 3–5 words, or losing previously acquired skills.'
  },
  {
    minM: 18, maxM: 24,
    title: 'အသက် ၁ နှစ်ခွဲ – ၂ နှစ် (18–24 Months)',
    titleEn: 'Active Toddler (18–24 Months)',
    sleep: 'တစ်နေ့ ၁၁–၁၄ နာရီ (ညအိပ်ရာဝင်ချိန် ပုံမှန်သတ်မှတ်ပြီး သွားတိုက်ခြင်း၊ ပုံပြင်ဖတ်ပြခြင်းဖြင့် သိပ်ပါ)။',
    sleepEn: '11–14 hrs/day (consistent bedtime routine with toothbrushing and storybooks).',
    feed: 'အသား၊ ငါး၊ ဥ၊ ပဲ၊ အသီးအရွက် မျှတအောင် ကျွေးပါ။ အစာစားနည်းလာတတ်သော်လည်း အတင်းအကျပ် မကျွေးဘဲ အာဟာရရှိသော အစာပမာဏ နည်းနည်းစီ မကြာခဏ ကျွေးပါ။ အချိုရည်နှင့် အသင့်စား မုန့်ထုပ်များ ရှောင်ပါ။',
    feedEn: 'Balanced diet of protein, veggies, fruits, and grains. Appetite may fluctuate—offer small healthy portions without force-feeding; avoid sugary drinks.',
    play: 'ပြေးလွှားခြင်း၊ ဘောလုံးကန်ခြင်း၊ စာရွက်ပေါ်တွင် ခဲတံဖြင့် ခြစ်ဆွဲခြင်း၊ ဟန်ဆောင်ကစားခြင်း (Pretend Play) နှင့် စကားလုံး ၂ လုံးတွဲ (ဥပမာ - "မေမေ ရေ") ပြောတတ်အောင် သင်ပေးပါ။',
    playEn: 'Encourage running, kicking a ball, scribbling with crayons, pretend play, and combining 2-word phrases.',
    safety: 'ဖုန်း/တီဗီ (Screen Time) ကို တတ်နိုင်သမျှ ရှောင်ကြဉ်ပါ (၂ နှစ်အောက် ကလေးများအတွက် Screen Time မသင့်တော်ပါ)။ စိတ်ဆိုးဂျီကျချိန် (Tantrums) စိတ်ရှည်စွာ နှစ်သိမ့်ပေးပါ။',
    safetyEn: 'Avoid screen time under age 2; prioritize interactive play and outdoor movement. Stay calm and supportive during toddler tantrums.',
    redFlag: 'မျက်လုံးချင်း မဆုံခြင်း၊ အခြားသူများနှင့် မဆက်ဆံဘဲ တစ်ယောက်တည်း နေလွန်းခြင်း၊ စကားလုံး ၂ လုံးတွဲ မပြောနိုင်သေးခြင်း ရှိပါက ဆရာဝန်ပြပါ (၁၈–၂၄ လ Autism Screening စစ်ဆေးသင့်သည်)။',
    redFlagEn: 'Seek developmental check (18–24 mo autism screening) if avoiding eye contact, not using 2-word phrases by age 2, or showing minimal social interaction.'
  },
  {
    minM: 24, maxM: 60,
    title: 'အသက် ၂ နှစ် – ၅ နှစ် (2–5 Years Preschool)',
    titleEn: 'Preschooler (2–5 Years)',
    sleep: 'တစ်နေ့ ၁၀–၁၃ နာရီ (ညဘက် ၁၀–၁၁ နာရီခန့် ကောင်းစွာ အိပ်စက်ရန် လိုအပ်ပါသည်)။',
    sleepEn: '10–13 hrs/day (including 10–11 hrs of uninterrupted night sleep).',
    feed: 'မိသားစုနှင့်အတူ ထမင်းဝိုင်းတွင် ကိုယ်တိုင်ဇွန်းဖြင့် စားသုံးစေပါ။ နေ့စဉ် အသီးအရွက်၊ ပရိုတင်းနှင့် ရေလုံလောက်စွာ တိုက်ကျွေးပါ။',
    feedEn: 'Encourage independent eating with a spoon at family mealtimes with plenty of water, protein, and colorful veggies.',
    play: 'အရောင်နှင့် ပုံသဏ္ဌာန် ခွဲခြားခြင်း၊ ပုံပြင်ပြန်ပြောခိုင်းခြင်း၊ အိမ်သာတက်ကျင့်ပေးခြင်း (Potty Training) နှင့် အခြားကလေးများနှင့် အတူတကွ မျှဝေကစားခြင်း (Cooperative Play) လေ့ကျင့်ပါ။',
    playEn: 'Practice sorting colors/shapes, storytelling, potty training readiness, tricycles, and cooperative play with peers.',
    safety: 'မနက်/ည ဖလိုရိုက်ပါသော ကလေးသွားတိုက်ဆေး (ပဲစေ့ခန့်) ဖြင့် သွားတိုက်ပေးပါ။ လမ်းဖြတ်ကူးရာတွင် လက်ကိုမြဲမြဲဆွဲထားပါ။ ဖုန်း/တီဗီ ကြည့်ချိန်ကို တစ်နေ့ ၁ နာရီထက် မပိုစေရပါ။',
    safetyEn: 'Brush teeth twice daily with a pea-sized amount of fluoride toothpaste; hold hands near traffic; limit quality screen time to ≤ 1 hr/day.',
    redFlag: 'စကားပြောရာတွင် မိသားစုပင် နားမလည်နိုင်လောက်အောင် မပီသလွန်းခြင်း၊ အမြင်အာရုံ သို့မဟုတ် အကြားအာရုံ အားနည်းသည့် လက္ခဏာများ ရှိပါက စစ်ဆေးပါ။',
    redFlagEn: 'Have speech, vision, or hearing evaluated if speech is unclear to family or child squints/struggles to hear.'
  }
];

// Primary Baby Teeth (20 deciduous teeth)
const UPPER_TEETH = [
  { id: 'ut_r5', label: 'အံ၂' }, { id: 'ut_r4', label: 'အံ၁' }, { id: 'ut_r3', label: 'စွယ်' }, { id: 'ut_r2', label: 'ဘေး' }, { id: 'ut_r1', label: 'ရှေ့' },
  { id: 'ut_l1', label: 'ရှေ့' }, { id: 'ut_l2', label: 'ဘေး' }, { id: 'ut_l3', label: 'စွယ်' }, { id: 'ut_l4', label: 'အံ၁' }, { id: 'ut_l5', label: 'အံ၂' }
];
const LOWER_TEETH = [
  { id: 'lt_r5', label: 'အံ၂' }, { id: 'lt_r4', label: 'အံ၁' }, { id: 'lt_r3', label: 'စွယ်' }, { id: 'lt_r2', label: 'ဘေး' }, { id: 'lt_r1', label: 'ရှေ့' },
  { id: 'lt_l1', label: 'ရှေ့' }, { id: 'lt_l2', label: 'ဘေး' }, { id: 'lt_l3', label: 'စွယ်' }, { id: 'lt_l4', label: 'အံ၁' }, { id: 'lt_l5', label: 'အံ၂' }
];

// WHO 2006 Child Growth Standards (median)
const WHO_WEIGHT_BOY = { 0:3.3,1:4.5,2:5.6,3:6.4,4:7.0,5:7.5,6:7.9,7:8.3,8:8.6,9:8.9,10:9.2,11:9.4,12:9.6,15:10.3,18:10.9,21:11.5,24:12.2 };
const WHO_WEIGHT_GIRL = { 0:3.2,1:4.2,2:5.1,3:5.8,4:6.4,5:6.9,6:7.3,7:7.6,8:7.9,9:8.2,10:8.5,11:8.7,12:8.9,15:9.6,18:10.2,21:10.9,24:11.5 };
const WHO_LENGTH_BOY = { 0:49.9,2:58.4,4:63.9,6:67.6,9:72.0,12:75.7,18:82.3,24:87.8 };
const WHO_LENGTH_GIRL = { 0:49.1,2:57.1,4:62.1,6:65.7,9:70.1,12:74.0,18:80.7,24:86.4 };
const WHO_HEAD_BOY = { 0:34.5,2:39.1,4:41.6,6:43.3,9:45.0,12:46.1,18:47.4,24:48.3 };
const WHO_HEAD_GIRL = { 0:33.9,2:38.3,4:40.7,6:42.2,9:43.8,12:44.9,18:46.2,24:47.2 };

// ===== Permanent Store & Settings (v19.2: IndexedDB is the primary storage) =====
function defaultStore() {
  return {
    activeChildId: null,
    children: [],
    emergencyContacts: [],
    momCareLogs: [],
    momWaterByDate: {},
    lastBackupAt: null,
    settings: { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null }
  };
}
let store = defaultStore();

function normalizeStore() {
  if (!store || typeof store !== 'object') store = defaultStore();
  if (!Array.isArray(store.children)) store.children = [];
  if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null };
  if (!store.emergencyContacts) store.emergencyContacts = [];
  if (!store.momCareLogs) store.momCareLogs = [];
  if (!store.momWaterByDate) store.momWaterByDate = {};
}

// ---- IndexedDB key/value layer (no 5 MB limit, so photos are safe) ----
const IDB_NAME = 'babycare_db';
const IDB_STORE = 'kv';
const LEGACY_LS_KEY = 'babycare_mm_store';
let idbOk = true;
let _idbPromise = null;

function idbOpen() {
  if (_idbPromise) return _idbPromise;
  _idbPromise = new Promise((resolve, reject) => {
    if (!window.indexedDB) { reject(new Error('no indexedDB')); return; }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => { req.result.createObjectStore(IDB_STORE); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('idb blocked'));
  });
  return _idbPromise;
}
async function idbGet(key) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const r = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).get(key);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
async function idbSet(key, val) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(val, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('tx aborted'));
  });
}
async function idbDel(key) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
async function idbKeys() {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const r = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).getAllKeys();
    r.onsuccess = () => resolve(r.result || []);
    r.onerror = () => reject(r.error);
  });
}

// v19.0/19.1 used a second, separate IndexedDB as a "mirror". It is only READ here (once) for migration.
function readLegacyMirror() {
  return new Promise((resolve) => {
    if (!window.indexedDB) return resolve(null);
    let req;
    try { req = indexedDB.open('YinthwayDB_v18', 1); } catch (e) { return resolve(null); }
    req.onupgradeneeded = () => { try { req.transaction.abort(); } catch (e) {} };
    req.onerror = () => resolve(null);
    req.onsuccess = () => {
      try {
        const db = req.result;
        if (!db.objectStoreNames.contains('kv_store')) { db.close(); return resolve(null); }
        const g = db.transaction('kv_store', 'readonly').objectStore('kv_store').get('main_store');
        g.onsuccess = () => { db.close(); resolve(g.result || null); };
        g.onerror = () => { db.close(); resolve(null); };
      } catch (e) { resolve(null); }
    };
  });
}

// Loads the store from IndexedDB. First run on the new storage: migrate from the old
// localStorage copy and/or the old mirror DB (whichever holds more data), verify, then clean up.
async function loadStore() {
  try {
    const raw = await idbGet('store');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.children)) { store = parsed; normalizeStore(); return; }
    }
  } catch (e) { idbOk = false; }

  let ls = null;
  try { const raw = localStorage.getItem(LEGACY_LS_KEY); if (raw) ls = JSON.parse(raw); } catch (e) {}
  let mirror = null;
  try { mirror = await readLegacyMirror(); } catch (e) {}
  const cands = [ls, mirror].filter(c => c && typeof c === 'object' && Array.isArray(c.children));
  if (cands.length) {
    cands.sort((a, b) => JSON.stringify(b).length - JSON.stringify(a).length);
    store = cands[0];
    normalizeStore();
    if (idbOk) {
      try {
        await idbSet('store', JSON.stringify(store));
        const chk = JSON.parse(await idbGet('store'));
        if (chk && Array.isArray(chk.children) && chk.children.length === store.children.length) {
          try { localStorage.removeItem(LEGACY_LS_KEY); } catch (e) {} // only after the copy is verified
        }
      } catch (e) { idbOk = false; }
    }
    return;
  }
  normalizeStore();
}

let _saveTimer = null;
function saveStore() {
  if (!idbOk) { saveStoreToLocalStorage(); return; }
  clearTimeout(_saveTimer);
  _saveTimer = setTimeout(flushStore, 120);
}
async function flushStore() {
  clearTimeout(_saveTimer);
  _saveTimer = null;
  if (!idbOk) { saveStoreToLocalStorage(); return; }
  try {
    await idbSet('store', JSON.stringify(store));
  } catch (e) {
    idbOk = false;
    saveStoreToLocalStorage();
  }
}
function saveStoreToLocalStorage() {
  try {
    localStorage.setItem(LEGACY_LS_KEY, JSON.stringify(store));
  } catch (e) {
    alert('ဖုန်း Storage ပြည့်နေပါသည်။ Backup ထုတ်ပြီး ပုံအရွယ်အစား လျှော့ပါ။');
  }
}
// Make sure a pending write is not lost when the app goes to background / closes.
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && _saveTimer) flushStore(); });
window.addEventListener('pagehide', () => { if (_saveTimer) flushStore(); });

// v19.1 fix: these state variables were referenced but their declarations were missing
let activeLibraryTab = 'recipes';
let calendarCursorDate = new Date();
let selectedCalendarDayStr = getLocalDateStr();
let tempPhotoBase64 = null;
let milestoneCardImg = null;
let activeGrowthMetric = 'weight';
let activeDailyChartMetric = 'sleep';
let toastTimeoutId = null;

// PIN Lock State
let pinEntryBuffer = '';
let pinSetupMode = false;
function showToast(msg) {
  if (navigator.vibrate) {
    try { navigator.vibrate(35); } catch (e) {}
  }
  const el = document.getElementById('toastBanner');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    el.classList.remove('show');
  }, 2400);
}

function getLocalDateStr(dateObj = new Date()) {
  const offset = dateObj.getTimezoneOffset() * 60000;
  return new Date(dateObj.getTime() - offset).toISOString().split('T')[0];
}

function getLocalDateTimeStr(dateObj = new Date()) {
  const offset = dateObj.getTimezoneOffset() * 60000;
  return new Date(dateObj.getTime() - offset).toISOString().slice(0, 16);
}

// ===== 4-Digit PIN Lock Logic (SHA-256 Cryptographic Hash) =====
function checkPinOnStartup() {
  if (store.settings.pinHash || (store.settings.pinCode && store.settings.pinCode.length === 4)) {
    pinSetupMode = false;
    pinEntryBuffer = '';
    document.getElementById('pinPromptText').textContent = 'ဂဏန်း ၄ လုံး PIN နံပါတ် ရိုက်ထည့်ပါ';
    document.getElementById('pinErrorMsg').textContent = '';
    updatePinDotsUI();
    document.getElementById('pinLockOverlay').style.display = 'flex';
  }
}

function configurePinLock() {
  closeSettings();
  if (store.settings.pinHash || store.settings.pinCode) {
    if (confirm('PIN Lock ကို ပိတ်ရန် သေချာပါသလား?')) {
      store.settings.pinCode = null;
      store.settings.pinHash = null;
      saveStore();
      applySettingsUI();
      applyV10DisplaySettings();
      showToast('🔓 PIN Lock ပိတ်လိုက်ပါပြီ');
    }
    return;
  }
  pinSetupMode = true;
  pinEntryBuffer = '';
  document.getElementById('pinPromptText').textContent = 'PIN Lock အသစ် (ဂဏန်း ၄ လုံး) သတ်မှတ်ပါ';
  document.getElementById('pinErrorMsg').textContent = '';
  updatePinDotsUI();
  document.getElementById('pinLockOverlay').style.display = 'flex';
}

function pressPinKey(digit) {
  if (pinEntryBuffer.length >= 4) return;
  pinEntryBuffer += digit;
  updatePinDotsUI();

  if (pinEntryBuffer.length === 4) {
    setTimeout(async () => {
      const enteredHash = await hashPinSHA256(pinEntryBuffer);
      if (pinSetupMode) {
        store.settings.pinHash = enteredHash;
        store.settings.pinCode = null;
        saveStore();
        applySettingsUI();
        applyV10DisplaySettings();
        document.getElementById('pinLockOverlay').style.display = 'none';
        showToast('🔒 SHA-256 Encrypted PIN Lock ဖွင့်ပြီးပါပြီ');
      } else {
        const legacyMatch = store.settings.pinCode && pinEntryBuffer === store.settings.pinCode;
        const hashMatch = store.settings.pinHash && enteredHash === store.settings.pinHash;
        if (hashMatch || legacyMatch) {
          if (legacyMatch) {
            store.settings.pinHash = enteredHash;
            store.settings.pinCode = null;
            saveStore();
          }
          document.getElementById('pinLockOverlay').style.display = 'none';
        } else {
          document.getElementById('pinErrorMsg').textContent = '❌ PIN နံပါတ် မှားယွင်းနေပါသည်';
          pinEntryBuffer = '';
          updatePinDotsUI();
        }
      }
    }, 120);
  }
}

function clearPinInput() {
  pinEntryBuffer = '';
  document.getElementById('pinErrorMsg').textContent = '';
  updatePinDotsUI();
}

function backspacePinInput() {
  pinEntryBuffer = pinEntryBuffer.slice(0, -1);
  updatePinDotsUI();
}

function updatePinDotsUI() {
  const spans = document.querySelectorAll('#pinDotsDisplay span');
  spans.forEach((sp, idx) => {
    sp.classList.toggle('filled', idx < pinEntryBuffer.length);
  });
}

function applySettingsUI() {
  const s = store.settings;
  document.body.classList.toggle('dark', !!s.dark);
  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) darkToggle.checked = !!s.dark;

  const pinBtn = document.getElementById('pinSettingBtn');
  if (pinBtn) {
    pinBtn.textContent = s.pinCode ? 'ဖွင့်ထားသည် (ပိတ်ရန်)' : 'ဖွင့်မည်';
    pinBtn.style.background = s.pinCode ? 'var(--success)' : 'var(--primary)';
  }

  document.getElementById('unitKg')?.classList.toggle('active', s.weightUnit === 'kg');
  document.getElementById('unitLb')?.classList.toggle('active', s.weightUnit === 'lb');
  document.getElementById('unitCm')?.classList.toggle('active', s.lengthUnit === 'cm');
  document.getElementById('unitIn')?.classList.toggle('active', s.lengthUnit === 'in');

  const elW = document.getElementById('lblWeight');
  const elH = document.getElementById('lblHeight');
  const elHd = document.getElementById('lblHead');
  if (elW) elW.textContent = s.weightUnit === 'lb' ? 'ကိုယ်အလေးချိန် (lb)' : 'ကိုယ်အလေးချိန် (kg)';
  if (elH) elH.textContent = s.lengthUnit === 'in' ? 'အရပ်အမြင့် (in)' : 'အရပ်အမြင့် (cm)';
  if (elHd) elHd.textContent = s.lengthUnit === 'in' ? 'ဦးခေါင်းလုံးပတ် (in)' : 'ဦးခေါင်းလုံးပတ် (cm)';

  const backupTxt = document.getElementById('lastBackupStatusText');
  if (backupTxt) {
    backupTxt.textContent = store.lastBackupAt
      ? `နောက်ဆုံး Backup သိမ်းခဲ့သည့်ရက်: ${store.lastBackupAt}`
      : 'Backup မသိမ်းရသေးပါ (မှတ်တမ်းများ အမြဲတမ်း သိမ်းဆည်းထားပါသည်)';
  }
}

function toDisplayWeight(kg) {
  if (kg == null) return '';
  return store.settings.weightUnit === 'lb' ? +(kg * 2.20462).toFixed(2) : +kg.toFixed(2);
}
function fromInputWeight(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.weightUnit === 'lb' ? +(n / 2.20462).toFixed(3) : n;
}
function toDisplayLength(cm) {
  if (cm == null) return '';
  return store.settings.lengthUnit === 'in' ? +(cm / 2.54).toFixed(1) : +cm.toFixed(1);
}
function fromInputLength(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.lengthUnit === 'in' ? +(n * 2.54).toFixed(2) : n;
}
function formatWeight(kg) {
  if (kg == null) return '-';
  return store.settings.weightUnit === 'lb' ? `${toDisplayWeight(kg)} lb` : `${(+kg).toFixed(2)} kg`;
}
function formatLength(cm) {
  if (cm == null) return '-';
  return store.settings.lengthUnit === 'in' ? `${toDisplayLength(cm)} in` : `${(+cm).toFixed(1)} cm`;
}


// ===== Native Android Capacitor Bridge (Notifications, Back Button, StatusBar) =====
function initCapacitorNative() {
  const Cap = window.Capacitor;
  if (!Cap || !Cap.Plugins) return;

  // 1. Android Hardware Back Button Handler
  if (Cap.Plugins.App) {
    Cap.Plugins.App.addListener('backButton', () => {
      const openModal = document.querySelector('.modal.open');
      if (openModal) {
        openModal.classList.remove('open');
      } else {
        Cap.Plugins.App.exitApp();
      }
    });
  }

  // 2. Status Bar Color Sync
  if (Cap.Plugins.StatusBar) {
    try {
      Cap.Plugins.StatusBar.setBackgroundColor({ color: '#0284c7' });
    } catch (e) {}
  }
}


// ===== Custom Notification Sound Engine (v19.0.0) =====
const NOTIFICATION_TONE_PRESETS = {
  lullaby: {
    labelMy: 'ချော့သိပ်သံစဉ် (Gentle Lullaby)',
    labelEn: 'Gentle Lullaby',
    wavFile: 'sounds/tone_lullaby.wav',
    androidRaw: 'tone_lullaby',
    channelId: 'babycare_tone_lullaby',
    notes: [[523.25, 0.24], [659.25, 0.24], [783.99, 0.32], [1046.5, 0.42]]
  },
  chime: {
    labelMy: 'ကြည်လင်ခေါင်းလောင်းသံ (Soft Chime)',
    labelEn: 'Soft Chime',
    wavFile: 'sounds/tone_chime.wav',
    androidRaw: 'tone_chime',
    channelId: 'babycare_tone_chime',
    notes: [[659.25, 0.18], [880.0, 0.22], [1174.66, 0.34]]
  },
  bell: {
    labelMy: 'နှိုးစက်ခေါင်းလောင်းသံ (Clear Bell)',
    labelEn: 'Clear Bell',
    wavFile: 'sounds/tone_bell.wav',
    androidRaw: 'tone_bell',
    channelId: 'babycare_tone_bell',
    notes: [[783.99, 0.15], [783.99, 0.15], [1046.5, 0.38]]
  },
  marimba: {
    labelMy: 'မာရင်ဘာ ဂီတသံ (Sweet Marimba)',
    labelEn: 'Sweet Marimba',
    wavFile: 'sounds/tone_marimba.wav',
    androidRaw: 'tone_marimba',
    channelId: 'babycare_tone_marimba',
    notes: [[440.0, 0.16], [554.37, 0.16], [659.25, 0.16], [880.0, 0.3]]
  },
  custom: {
    labelMy: 'ကိုယ်ပိုင် အသံဖိုင် (Custom Audio)',
    labelEn: 'Custom Audio File',
    wavFile: null,
    androidRaw: 'tone_chime',
    channelId: 'babycare_tone_chime',
    notes: [[587.33, 0.2], [880.0, 0.3]]
  },
  silent: {
    labelMy: 'အသံပိတ် / တုန်ခါမှုသာ (Silent)',
    labelEn: 'Silent / Vibrate Only',
    wavFile: null,
    androidRaw: null,
    channelId: 'babycare_tone_silent',
    notes: []
  }
};

function getSelectedNotificationTone() {
  return store.settings?.notifTone || 'lullaby';
}

function syncNotificationToneUI() {
  const tone = getSelectedNotificationTone();
  const customName = store.settings?.customToneName || '';
  ['alarmToneSelect', 'settingsToneSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value !== tone) el.value = tone;
  });
  const showCustom = tone === 'custom';
  const r1 = document.getElementById('customTonePickerRow');
  const r2 = document.getElementById('settingsCustomToneRow');
  if (r1) r1.style.display = showCustom ? 'flex' : 'none';
  if (r2) r2.style.display = showCustom ? 'flex' : 'none';
  const n1 = document.getElementById('customToneFileName');
  const n2 = document.getElementById('settingsCustomToneName');
  if (n1) n1.textContent = customName ? `🎵 ${customName}` : '';
  if (n2) n2.textContent = customName ? `🎵 ${customName}` : '';
}

async function ensureAndroidNotificationChannels() {
  const Cap = window.Capacitor;
  if (!Cap?.Plugins?.LocalNotifications?.createChannel) return;
  const channels = [
    { id: 'babycare_tone_lullaby', name: 'Gentle Lullaby Alerts', sound: 'tone_lullaby', importance: 4, vibration: true },
    { id: 'babycare_tone_chime', name: 'Soft Chime Alerts', sound: 'tone_chime', importance: 4, vibration: true },
    { id: 'babycare_tone_bell', name: 'Clear Bell Alerts', sound: 'tone_bell', importance: 5, vibration: true },
    { id: 'babycare_tone_marimba', name: 'Sweet Marimba Alerts', sound: 'tone_marimba', importance: 4, vibration: true },
    { id: 'babycare_tone_silent', name: 'Silent / Vibrate Alerts', importance: 3, vibration: true }
  ];
  for (const ch of channels) {
    try { await Cap.Plugins.LocalNotifications.createChannel(ch); } catch (e) {}
  }
}

function setNotificationSoundPref(toneKey) {
  if (!store.settings) store.settings = {};
  store.settings.notifTone = toneKey;
  saveStore();
  syncNotificationToneUI();
  ensureAndroidNotificationChannels();
  initV18Suite(); // v19.1: loads vaccines.json, IDB fallback, vaccine notifications, widget deep link (was never called)
  runAutoBackupIfDue();
  previewNotificationSound(toneKey);
  const isEn = store.settings?.lang === 'en';
  const preset = NOTIFICATION_TONE_PRESETS[toneKey] || NOTIFICATION_TONE_PRESETS.lullaby;
  showToast(isEn
    ? `🔔 Notification sound: ${preset.labelEn}`
    : `🔔 သတိပေးချက်အသံ: ${preset.labelMy}`);
}

function handleCustomNotificationAudioUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 2.5 * 1024 * 1024) {
    alert('အသံဖိုင်အရွယ်အစား 2.5MB ထက် မကြီးရပါ (တိုတောင်းသော Notification အသံဖိုင် ရွေးပါ)။');
    event.target.value = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    if (!store.settings) store.settings = {};
    store.settings.notifTone = 'custom';
    store.settings.customToneDataUrl = e.target.result;
    store.settings.customToneName = file.name;
    saveStore();
    syncNotificationToneUI();
    previewNotificationSound('custom');
    showToast(`🎵 ကိုယ်ပိုင်အသံဖိုင် (${file.name}) သိမ်းဆည်းပြီးပါပြီ`);
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function playSynthNotificationFallback(notes) {
  if (!notes || !notes.length) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    let startAt = ctx.currentTime + 0.02;
    notes.forEach(([freq, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startAt);
      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.32, startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + dur + 0.02);
      startAt += dur + 0.05;
    });
    setTimeout(() => { try { ctx.close(); } catch (e) {} }, Math.ceil((startAt - ctx.currentTime + 0.3) * 1000));
  } catch (e) {}
}

function previewNotificationSound(overrideTone = null) {
  const tone = overrideTone || getSelectedNotificationTone();
  if (tone === 'silent') {
    if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
    return;
  }
  if (tone === 'custom' && store.settings?.customToneDataUrl) {
    try {
      const audio = new Audio(store.settings.customToneDataUrl);
      audio.volume = 0.85;
      audio.play().catch(() => playSynthNotificationFallback(NOTIFICATION_TONE_PRESETS.custom.notes));
      return;
    } catch (e) {}
  }
  const preset = NOTIFICATION_TONE_PRESETS[tone] || NOTIFICATION_TONE_PRESETS.lullaby;
  if (preset.wavFile) {
    try {
      const audio = new Audio(preset.wavFile);
      audio.volume = 0.85;
      audio.play().catch(() => playSynthNotificationFallback(preset.notes));
      return;
    } catch (e) {}
  }
  playSynthNotificationFallback(preset.notes);
}

async function requestNativeNotificationPerm() {
  previewNotificationSound();
  const tone = getSelectedNotificationTone();
  const preset = NOTIFICATION_TONE_PRESETS[tone] || NOTIFICATION_TONE_PRESETS.lullaby;
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.LocalNotifications) {
    try {
      const res = await Cap.Plugins.LocalNotifications.requestPermissions();
      if (res.display === 'granted') {
        await ensureAndroidNotificationChannels();
        const notifObj = {
          id: 1001,
          title: '👶 ရင်သွေးမှတ်တမ်း သတိပေးချက်',
          body: `ရွေးချယ်ထားသော အသံ (${preset.labelMy}) ဖြင့် စမ်းသပ်နေပါသည်။`,
          channelId: preset.channelId,
          schedule: { at: new Date(Date.now() + 1500) }
        };
        if (preset.androidRaw) notifObj.sound = preset.androidRaw;
        await Cap.Plugins.LocalNotifications.schedule({ notifications: [notifObj] });
        showToast('🔔 Android အသံမြည် သတိပေးချက် စမ်းသပ်ပြီးပါပြီ');
        return;
      }
    } catch (e) {}
  }
  if ('Notification' in window) {
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification('👶 ရင်သွေးမှတ်တမ်း', {
        body: `သတိပေးချက် စနစ် အလုပ်လုပ်နေပါပြီ! (${preset.labelMy})`,
        icon: 'icons/icon-192.png',
        silent: tone === 'silent'
      });
      showToast('🔔 သတိပေးချက် စနစ် ဖွင့်ပြီးပါပြီ');
    } else {
      alert('ဖုန်း Settings ထဲတွင် Notification ခွင့်ပြုချက် ဖွင့်ပေးပါ။');
    }
  }
}

async function scheduleNativeReminder(idNum, title, body, triggerDate) {
  if (!triggerDate || triggerDate <= new Date()) return;
  const tone = getSelectedNotificationTone();
  const preset = NOTIFICATION_TONE_PRESETS[tone] || NOTIFICATION_TONE_PRESETS.lullaby;
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.LocalNotifications) {
    try {
      await ensureAndroidNotificationChannels();
      const notifObj = {
        id: idNum,
        title,
        body,
        channelId: preset.channelId,
        schedule: { at: triggerDate }
      };
      if (preset.androidRaw) notifObj.sound = preset.androidRaw;
      await Cap.Plugins.LocalNotifications.schedule({ notifications: [notifObj] });
    } catch (e) {}
  }
}

// ===== Init =====
function init() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }
  initCapacitorNative();
  checkPinOnStartup();
  applySettingsUI();
  applyV10DisplaySettings();
  syncNotificationToneUI();
  ensureAndroidNotificationChannels();

  const today = getLocalDateStr();
  const nowLocal = getLocalDateTimeStr();
  ['gDate', 'mDate', 'fDate', 'jDate', 'docDate', 'expDate'].forEach(id => {
    if (document.getElementById(id)) document.getElementById(id).value = today;
  });
  if (document.getElementById('dTime')) document.getElementById('dTime').value = nowLocal;
  if (document.getElementById('hTime')) document.getElementById('hTime').value = nowLocal;
  if (document.getElementById('todayDateBadge')) document.getElementById('todayDateBadge').textContent = today;
  setInterval(() => {
    renderSmartFeedWakeAndTrends(getActiveChild());
    renderMedCooldown();
  }, 60000);

  if (store.children.length === 0) {
    renderNoChildWelcomeState();
    if (typeof renderSafetyChecklist === 'function') renderSafetyChecklist();
    if (typeof renderRecipeStoryLibrary === 'function') renderRecipeStoryLibrary();
    if (typeof renderCareGuideTopic === 'function') renderCareGuideTopic();
    if (typeof renderDiaperSizePredictor === 'function') renderDiaperSizePredictor();
    if (typeof renderVaccineCountdown === 'function') renderVaccineCountdown();
    if (typeof renderInteractiveTeethingChart === 'function') renderInteractiveTeethingChart();
    if (typeof renderEarlyScreening === 'function') renderEarlyScreening();
    if (typeof renderEPDSQuestions === 'function') renderEPDSQuestions();
    if (typeof renderParentingMyths === 'function') renderParentingMyths();
    if (typeof renderMomCare === 'function') renderMomCare();
    if (typeof renderEmergencyContacts === 'function') renderEmergencyContacts();
    if (typeof renderDoctorDirectory === 'function') renderDoctorDirectory();
    if (typeof renderMedicalVault === 'function') renderMedicalVault();
  } else {
    if (!store.activeChildId) store.activeChildId = store.children[0].id;
    renderAll();
    checkVaccineReminders();
  }
  registerRepeatingAlarmActionListeners();
  onDailyTypeChange();
  drawMilestoneCardCanvas();
}

function getActiveChild() {
  return store.children.find(c => c.id === store.activeChildId);
}

function calculateAgeText(dobStr) {
  const dob = new Date(dobStr);
  const now = new Date();
  let months = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
  let days = now.getDate() - dob.getDate();
  if (days < 0) { months--; days += 30; }
  if (months < 0) return 'မမွေးဖွားသေးပါ';
  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  if (years > 0) return `${years} နှစ် ${remMonths} လ (${days} ရက်)`;
  if (remMonths === 0) return `မွေးကင်းစ (${days} ရက်သား)`;
  return `${remMonths} လ နှင့် ${days} ရက်`;
}

function getAgeInMonths(dobStr, targetDateStr = null) {
  const dob = new Date(dobStr);
  const target = targetDateStr ? new Date(targetDateStr) : new Date();
  const diffDays = (target - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, +(diffDays / 30.4375).toFixed(1));
}

function getAgeInWeeks(dobStr) {
  const dob = new Date(dobStr);
  const diffDays = (new Date() - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, Math.floor(diffDays / 7));
}

function addMonthsToDate(dobStr, months) {
  const d = new Date(dobStr);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().split('T')[0];
}

// ===== Child Photo Upload =====
function handleChildPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const size = 200;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      tempPhotoBase64 = canvas.toDataURL('image/jpeg', 0.8);
      updatePhotoPreviewUI(tempPhotoBase64);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function updatePhotoPreviewUI(photoData) {
  const preview = document.getElementById('cPhotoPreview');
  const placeholder = document.getElementById('cPhotoPlaceholder');
  const removeBtn = document.getElementById('btnRemovePhoto');
  if (photoData) {
    preview.src = photoData;
    preview.style.display = 'block';
    placeholder.style.display = 'none';
    removeBtn.style.display = 'inline-block';
  } else {
    preview.src = '';
    preview.style.display = 'none';
    placeholder.style.display = 'flex';
    removeBtn.style.display = 'none';
  }
}

function removeChildPhoto() {
  tempPhotoBase64 = null;
  updatePhotoPreviewUI(null);
}

// ===== Child Management =====
function openChildModal(isFirst = false) {
  document.getElementById('editChildId').value = '';
  document.getElementById('modalTitle').innerText = isFirst ? '👶 ပထမဆုံး ကလေးအချက်အလက် ထည့်သွင်းပါ' : '👶 ကလေးအသစ် ထည့်သွင်းရန်';
  document.getElementById('cName').value = '';
  document.getElementById('cDob').value = getLocalDateStr();
  document.getElementById('cGender').value = 'boy';
  document.getElementById('cBlood').value = 'မသိရသေး';
  document.getElementById('cBirthWeight').value = '';
  document.getElementById('cAllergy').value = '';
  document.getElementById('deleteChildBtn').style.display = 'none';
  tempPhotoBase64 = null;
  updatePhotoPreviewUI(null);
  document.getElementById('childModal').classList.add('open');
}

function editCurrentChild() {
  const child = getActiveChild();
  if (!child) {
    renderNoChildWelcomeState();
    return;
  }
  document.getElementById('editChildId').value = child.id;
  document.getElementById('modalTitle').innerText = '✏️ ကလေးအချက်အလက် ပြင်ဆင်ရန်';
  document.getElementById('cName').value = child.name;
  document.getElementById('cDob').value = child.dob;
  document.getElementById('cGender').value = child.gender;
  document.getElementById('cBlood').value = child.blood;
  document.getElementById('cBirthWeight').value = child.birthWeight || '';
  document.getElementById('cAllergy').value = child.allergy || '';
  document.getElementById('deleteChildBtn').style.display = store.children.length > 1 ? 'block' : 'none';
  tempPhotoBase64 = child.photo || null;
  updatePhotoPreviewUI(tempPhotoBase64);
  document.getElementById('childModal').classList.add('open');
}

function closeChildModal() {
  document.getElementById('childModal').classList.remove('open');
  if (store.children.length === 0) {
    renderNoChildWelcomeState();
    if (typeof renderSafetyChecklist === 'function') renderSafetyChecklist();
    if (typeof renderRecipeStoryLibrary === 'function') renderRecipeStoryLibrary();
    if (typeof renderDiaperSizePredictor === 'function') renderDiaperSizePredictor();
    if (typeof renderVaccineCountdown === 'function') renderVaccineCountdown();
    if (typeof renderInteractiveTeethingChart === 'function') renderInteractiveTeethingChart();
    if (typeof renderEarlyScreening === 'function') renderEarlyScreening();
  }
}


function purgeDemoChildrenIfRealAdded() {
  const prevLen = (store.children || []).length;
  store.children = (store.children || []).filter(c =>
    !c.isDemo &&
    !String(c.id || '').startsWith('demo_') &&
    !String(c.name || '').includes('မောင်မင်းခန့်') &&
    !String(c.name || '').includes('(Demo)')
  );
  return prevLen - store.children.length;
}

function saveChild() {
  const name = document.getElementById('cName').value.trim();
  const dob = document.getElementById('cDob').value;
  if (!name || !dob) {
    alert('ကလေးအမည်နှင့် မွေးသက္ကရာဇ် မဖြစ်မနေ ဖြည့်စွက်ပါ။');
    return;
  }
  if (new Date(dob) > new Date()) {
    alert('မွေးသက္ကရာဇ်သည် အနာဂတ်ရက် မဖြစ်ရပါ။');
    return;
  }
  const editId = document.getElementById('editChildId').value;
  const gender = document.getElementById('cGender').value;
  const blood = document.getElementById('cBlood').value;
  const birthWeight = parseFloat(document.getElementById('cBirthWeight').value) || null;
  const allergy = document.getElementById('cAllergy').value.trim() || 'မရှိပါ';

  if (editId) {
    const child = store.children.find(c => c.id === editId);
    if (child) {
      const wasDemo = child.isDemo || String(child.id).startsWith('demo_') || String(child.name).includes('မောင်မင်းခန့်');
      Object.assign(child, { name, dob, gender, blood, birthWeight, allergy, photo: tempPhotoBase64 });
      if (wasDemo && !name.includes('မောင်မင်းခန့်') && !name.includes('(Demo)')) {
        delete child.isDemo;
        if (String(child.id).startsWith('demo_')) {
          const newId = 'c_' + Date.now();
          child.id = newId;
          store.activeChildId = newId;
        }
      }
    }
  } else {
    const newChild = {
      id: 'c_' + Date.now(),
      name, dob, gender, blood, birthWeight, allergy,
      photo: tempPhotoBase64,
      milkStashMl: 0,
      stockItems: [],
      vaccinesDone: {},
      growthLogs: birthWeight ? [{ id: 'g_birth', date: dob, weight: birthWeight, height: null, head: null }] : [],
      dailyLogs: [],
      milestonesDone: {},
      teethErupted: {},
      foodTrials: [],
      doctorVisits: [],
      jaundiceLogs: [],
      memoryNotes: [],
      healthLogs: []
    };
    const removedDemos = purgeDemoChildrenIfRealAdded();
    store.children.push(newChild);
    store.activeChildId = newChild.id;
    saveStore();
    document.getElementById('childModal').classList.remove('open');
    renderAll();
    checkVaccineReminders();
    showToast(removedDemos > 0
      ? '✅ ကလေးအချက်အလက် သိမ်းဆည်းပြီး နမူနာ (Demo) ကို အလိုအလျောက် ဖယ်ရှားလိုက်ပါပြီ'
      : '✅ ကလေးအချက်အလက် သိမ်းဆည်းပြီးပါပြီ');
    return;
  }
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  renderAll();
  checkVaccineReminders();
  showToast('✅ ကလေးအချက်အလက် သိမ်းဆည်းပြီးပါပြီ');
}

function deleteCurrentChild() {
  if (!confirm('ဤကလေး၏ မှတ်တမ်းအားလုံးကို ဖျက်ပစ်ရန် သေချာပါသလား?')) return;
  store.children = store.children.filter(c => c.id !== store.activeChildId);
  store.activeChildId = store.children[0]?.id || null;
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  if (store.children.length === 0) renderNoChildWelcomeState();
  else renderAll();
}

function switchChild() {
  store.activeChildId = document.getElementById('childSelect').value;
  saveStore();
  renderAll();
  checkVaccineReminders();
}

function switchTab(tabName, btn) {
  const _ac = typeof getActiveChild === 'function' ? getActiveChild() : null;
  if (_ac && typeof renderSmartFeedWakeAndTrends === 'function') renderSmartFeedWakeAndTrends(_ac);
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  btn.classList.add('active');
  if (tabName === 'vaccines') { renderVaccines(); if (typeof renderVaccineCountdown === 'function') renderVaccineCountdown(); }
  if (tabName === 'growth') { renderGrowth(); renderDiaperSizePredictor(); }
  if (tabName === 'daily') renderDaily();
  if (tabName === 'milestones') {
    renderMilestones();
    drawMilestoneCardCanvas();
    if (typeof renderSafetyChecklist === 'function') renderSafetyChecklist();
    if (typeof renderRecipeStoryLibrary === 'function') renderRecipeStoryLibrary();
    if (typeof renderCareGuideTopic === 'function') renderCareGuideTopic();
    if (typeof renderInteractiveTeethingChart === 'function') renderInteractiveTeethingChart();
    if (typeof renderEarlyScreening === 'function') renderEarlyScreening();
  }
  if (tabName === 'health') {
    renderHealth();
    updateDoseHint();
    if (typeof renderEPDSQuestions === 'function') renderEPDSQuestions();
    if (typeof renderParentingMyths === 'function') renderParentingMyths();
    if (typeof renderMomCare === 'function') renderMomCare();
    if (typeof renderEmergencyContacts === 'function') renderEmergencyContacts();
    if (typeof renderDoctorDirectory === 'function') renderDoctorDirectory();
    if (typeof renderMedicalVault === 'function') renderMedicalVault();
  }
}


function adjustStockQty(id, delta) {
  const child = getActiveChild();
  const item = (child.stockItems || []).find(s => s.id === id);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  saveStore();
  renderExpenses();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}

function deleteStockItem(id) {
  if (!confirm('ဤပစ္စည်းစာရင်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.stockItems = (child.stockItems || []).filter(s => s.id !== id);
  saveStore();
  renderExpenses();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}


// ===== Monthly Photo Milestone Card Generator =====
function handleMilestoneCardPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      milestoneCardImg = img;
      drawMilestoneCardCanvas();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function drawMilestoneCardCanvas() {
  const canvas = document.getElementById('milestoneCardCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const child = getActiveChild();

  // Gradient Frame Background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#e0f2fe');
  grad.addColorStop(0.5, '#fdf2f8');
  grad.addColorStop(1, '#fef3c7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Decorative Border
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, W - 28, H - 28);

  // Photo Box on Left
  const px = 38, py = 45, pSize = 230;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(px - 6, py - 6, pSize + 12, pSize + 12);

  if (milestoneCardImg) {
    const minSide = Math.min(milestoneCardImg.width, milestoneCardImg.height);
    const sx = (milestoneCardImg.width - minSide) / 2;
    const sy = (milestoneCardImg.height - minSide) / 2;
    ctx.drawImage(milestoneCardImg, sx, sy, minSide, minSide, px, py, pSize, pSize);
  } else {
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(px, py, pSize, pSize);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('👶 ဓာတ်ပုံရွေးပါ', px + pSize / 2, py + pSize / 2);
  }

  // Right Side Text Details
  ctx.textAlign = 'left';
  const tx = 295;
  const titleTxt = document.getElementById('mcTitle')?.value.trim() || 'လပြည့် အမှတ်တရ';
  const noteTxt = document.getElementById('mcNote')?.value.trim() || 'ကျန်းမာပျော်ရွှင်စွာ ကြီးပြင်းလာပါပြီ';
  const cName = child ? child.name : 'ရင်သွေးလေး';
  const latestW = (child?.growthLogs || []).filter(g => g.weight != null).slice(-1)[0];
  const latestH = (child?.growthLogs || []).filter(g => g.height != null).slice(-1)[0];

  ctx.fillStyle = '#be185d';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(titleTxt, tx, 80);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`👶 ${cName}`, tx, 120);

  ctx.fillStyle = '#334155';
  ctx.font = '16px sans-serif';
  if (child) ctx.fillText(`🎂 မွေးနေ့: ${child.dob}`, tx, 155);
  if (latestW) ctx.fillText(`⚖️ ကိုယ်အလေးချိန်: ${latestW.weight} kg`, tx, 185);
  if (latestH) ctx.fillText(`📏 အရပ်အမြင့်: ${latestH.height} cm`, tx, 215);

  // Bottom Note Box
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(38, 305, W - 76, 75);
  ctx.fillStyle = '#0369a1';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`✨ ${noteTxt}`, 54, 348);
}

function downloadMilestoneCard() {
  drawMilestoneCardCanvas();
  const canvas = document.getElementById('milestoneCardCanvas');
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `milestone-card-${getLocalDateStr()}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('📸 Milestone Card ပုံ သိမ်းဆည်းပြီးပါပြီ');
}

// ===== Mom Care & Postpartum Check-in =====
function addMomWaterGlass() {
  const today = getLocalDateStr();
  store.momWaterByDate[today] = (store.momWaterByDate[today] || 0) + 1;
  saveStore();
  renderMomCare();
  showToast(`💧 မေမေ ရေ ${store.momWaterByDate[today]} ခွက်မြောက် သောက်ပြီးပါပြီ`);
}

function saveMomCheckin() {
  const mood = document.getElementById('momMood').value;
  const note = document.getElementById('momNote').value.trim();
  store.momCareLogs.unshift({
    id: 'mom_' + Date.now(),
    time: getLocalDateTimeStr().replace('T', ' '),
    mood,
    note
  });
  saveStore();
  document.getElementById('momNote').value = '';
  renderMomCare();
  showToast('🌸 မိခင်ကျန်းမာရေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteMomCheckin(id) {
  store.momCareLogs = (store.momCareLogs || []).filter(m => m.id !== id);
  saveStore();
  renderMomCare();
}

function renderMomCare() {
  const today = getLocalDateStr();
  const count = store.momWaterByDate[today] || 0;
  const waterEl = document.getElementById('momWaterCountDisplay');
  if (waterEl) waterEl.textContent = `${count} / 8 ခွက်`;

  const listEl = document.getElementById('momCheckinList');
  if (!listEl) return;
  const logs = store.momCareLogs || [];
  listEl.innerHTML = logs.length === 0 ? '' : logs.slice(0, 10).map(m => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.86rem;">${m.mood} · <span style="color:var(--muted); font-size:0.78rem;">${m.time}</span></div>
        ${m.note ? `<div style="font-size:0.82rem; color:var(--muted);">${m.note}</div>` : ''}
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMomCheckin('${m.id}')">ဖျက်</button>
    </div>`).join('');
}

// ===== Emergency Hospital & Doctor Directory =====
function addEmergencyContact() {
  const name = document.getElementById('emgName').value.trim();
  const phone = document.getElementById('emgPhone').value.trim();
  if (!name || !phone) {
    alert('ဆရာဝန်/ဆေးရုံအမည်နှင့် ဖုန်းနံပါတ် ဖြည့်ပါ။');
    return;
  }
  store.emergencyContacts.unshift({ id: 'emg_' + Date.now(), name, phone, isDefault: false });
  saveStore();
  document.getElementById('emgName').value = '';
  document.getElementById('emgPhone').value = '';
  renderEmergencyContacts();
  showToast('🚑 အရေးပေါ် ဖုန်းနံပါတ် ထည့်ပြီးပါပြီ');
}

function deleteEmergencyContact(id) {
  store.emergencyContacts = (store.emergencyContacts || []).filter(c => c.id !== id);
  saveStore();
  renderEmergencyContacts();
}

function renderEmergencyContacts() {
  const listEl = document.getElementById('emergencyContactList');
  if (!listEl) return;
  const allContacts = [...(store.emergencyContacts || []), ...DEFAULT_EMERGENCY_HOSPITALS];
  listEl.innerHTML = allContacts.map(c => `
    <div class="list-item" style="align-items:center;">
      <div>
        <div style="font-weight:700; font-size:0.88rem;">${c.name}</div>
        <div style="font-size:0.82rem; color:var(--muted);">📞 ${c.phone}</div>
      </div>
      <div style="display:flex; gap:6px; align-items:center;">
        <a href="tel:${c.phone}" class="call-btn">📞 ဖုန်းခေါ်ရန်</a>
        ${!c.isDefault ? `<button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteEmergencyContact('${c.id}')">ဖျက်</button>` : ''}
      </div>
    </div>`).join('');
}

// ===== Global Search & Age-Based Care Guide Modals =====
function openSearchModal() {
  document.getElementById('globalSearchInput').value = '';
  document.getElementById('globalSearchResults').innerHTML = `<div class="empty-state"><p>ရှာဖွေလိုသော စကားလုံး ရိုက်ထည့်ပါ</p></div>`;
  document.getElementById('searchModal').classList.add('open');
  setTimeout(() => document.getElementById('globalSearchInput').focus(), 100);
}
function closeSearchModal() {
  document.getElementById('searchModal').classList.remove('open');
}

function runGlobalSearch() {
  const q = document.getElementById('globalSearchInput').value.trim().toLowerCase();
  const resEl = document.getElementById('globalSearchResults');
  if (!q) {
    resEl.innerHTML = `<div class="empty-state"><p>ရှာဖွေလိုသော စကားလုံး ရိုက်ထည့်ပါ</p></div>`;
    return;
  }
  const child = getActiveChild();
  if (!child) return;

  let results = [];
  (child.dailyLogs || []).forEach(d => {
    if ((d.type + ' ' + d.detail + ' ' + d.time).toLowerCase().includes(q)) {
      results.push({ tag: '🍼 နေ့စဉ်', title: `${d.type} (${d.time})`, sub: d.detail });
    }
  });
  (child.healthLogs || []).forEach(h => {
    if ((h.med + ' ' + (h.displayTemp || '') + ' ' + h.time).toLowerCase().includes(q)) {
      results.push({ tag: '💊 ဆေး/အဖျား', title: `${h.time} ${h.displayTemp || ''}`, sub: h.med });
    }
  });
  (child.foodTrials || []).forEach(f => {
    if ((f.name + ' ' + f.note + ' ' + f.date).toLowerCase().includes(q)) {
      results.push({ tag: '🥣 အစားအစာ', title: `${f.name} (${f.date})`, sub: f.note || f.reaction });
    }
  });
  (child.doctorVisits || []).forEach(v => {
    if ((v.docName + ' ' + v.diag + ' ' + v.date).toLowerCase().includes(q)) {
      results.push({ tag: '🩺 ဆေးခန်း', title: `${v.date} · ${v.docName}`, sub: v.diag });
    }
  });
  (child.memoryNotes || []).forEach(m => {
    if ((m.note + ' ' + m.date).toLowerCase().includes(q)) {
      results.push({ tag: '📝 အမှတ်တရ', title: m.date, sub: m.note });
    }
  });

  resEl.innerHTML = results.length === 0
    ? `<div class="empty-state"><p>"${q}" နှင့် ကိုက်ညီသော မှတ်တမ်း မတွေ့ပါ</p></div>`
    : results.map(r => `
      <div class="list-item">
        <div>
          <span class="badge badge-info">${r.tag}</span>
          <strong style="font-size:0.86rem; margin-left:4px;">${r.title}</strong>
          <div style="font-size:0.82rem; color:var(--muted); margin-top:2px;">${r.sub || '-'}</div>
        </div>
      </div>`).join('');
}

function openGuideModal() {
  const child = getActiveChild();
  const ageM = child ? getAgeInMonths(child.dob) : 0;
  const isEn = store.settings?.lang === 'en';
  const container = document.getElementById('ageGuideContent');
  container.innerHTML = AGE_CARE_GUIDES.map(g => {
    const isCurrent = ageM >= g.minM && ageM < g.maxM;
    const title = isEn ? g.titleEn : g.title;
    const sleep = isEn ? g.sleepEn : g.sleep;
    const feed = isEn ? g.feedEn : g.feed;
    const play = isEn ? g.playEn : g.play;
    const safety = isEn ? g.safetyEn : g.safety;
    const redFlag = isEn ? g.redFlagEn : g.redFlag;
    return `
      <div class="guide-card ${isCurrent ? 'current-age' : ''}" style="margin-bottom:10px;">
        <div style="font-weight:700; color:var(--primary); margin-bottom:6px; font-size:0.92rem;">
          ${title} ${isCurrent ? `<span class="badge badge-success">${isEn ? 'Current Age' : 'လက်ရှိအသက်အရွယ်'}</span>` : ''}
        </div>
        <div><strong>😴 ${isEn ? 'Sleep' : 'အိပ်စက်ချိန်'}:</strong> ${sleep}</div>
        <div style="margin-top:4px;"><strong>🍼 ${isEn ? 'Nutrition' : 'အာဟာရနှင့် အစားအစာ'}:</strong> ${feed}</div>
        <div style="margin-top:4px;"><strong>🧸 ${isEn ? 'Play & Stimulation' : 'ကစားနည်းနှင့် ဖွံ့ဖြိုးမှု'}:</strong> ${play}</div>
        <div style="margin-top:4px;"><strong>🛡️ ${isEn ? 'Safety & Hygiene' : 'ဘေးကင်းရေးနှင့် ကျန်းမာရေး'}:</strong> ${safety}</div>
        <div style="margin-top:5px; padding:5px 8px; border-radius:6px; background:rgba(239,68,68,0.12); color:var(--danger); font-size:0.8rem;">
          <strong>🚨 ${isEn ? 'When to See a Doctor' : 'ဆရာဝန် အမြန်ပြသင့်သည့် လက္ခဏာ'}:</strong> ${redFlag}
        </div>
      </div>`;
  }).join('');
  document.getElementById('guideModal').classList.add('open');
}
function closeGuideModal() {
  document.getElementById('guideModal').classList.remove('open');
}


function renderWeeklyCareTip(child) {
  const el = document.getElementById('weeklyCareTipCard');
  if (!el || !child) return;
  const ageW = getAgeInWeeks(child.dob);
  const tip = WEEKLY_CARE_TIPS.find(t => ageW <= t.maxW) || WEEKLY_CARE_TIPS[WEEKLY_CARE_TIPS.length - 1];
  el.innerHTML = `
    <div class="weekly-tip-card">
      <div style="font-weight:700; margin-bottom:3px;">💡 ${tip.title} (အသက် ${ageW} ပတ်)</div>
      <div><strong>🧸 ကစားနည်း:</strong> ${tip.play}</div>
      <div style="margin-top:2px;"><strong>🩺 ကျန်းမာရေး:</strong> ${tip.health}</div>
    </div>`;
}

// ===== Wonder Weeks, Doctor Follow-up & Backup Reminders =====
function renderWonderWeeksBanner(child) {
  const el = document.getElementById('wonderWeekBanner');
  if (!el || !child) return;
  const ageWeeks = getAgeInWeeks(child.dob);
  const activeLeap = WONDER_WEEKS.find(w => Math.abs(w.week - ageWeeks) <= 1);
  if (!activeLeap) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = `
    <div class="wonder-banner">
      <strong>🧠 Wonder Week အသိပေးချက် (အသက် ${ageWeeks} ပတ်):</strong> ${activeLeap.title}<br>
      <span style="font-size:0.8rem;">${activeLeap.desc}</span>
    </div>`;
}

function renderDoctorFollowupBanner(child) {
  const el = document.getElementById('doctorFollowupBanner');
  if (!el || !child) return;
  const today = getLocalDateStr();
  const upcoming = (child.doctorVisits || []).filter(v => v.followup && v.followup >= today);
  if (upcoming.length === 0) {
    el.innerHTML = '';
    return;
  }
  upcoming.sort((a, b) => new Date(a.followup) - new Date(b.followup));
  const nextV = upcoming[0];
  el.innerHTML = `
    <div class="reminder-banner" style="background:var(--primary-light); border-color:var(--primary); color:var(--text);">
      <strong>🩺 ဆေးခန်းပြန်ပြရမည့် ရက်ချိန်း:</strong> ${nextV.followup} (${nextV.docName || 'ဆေးခန်း'})
    </div>`;
}


// ===== Render All =====
function renderAll() {
  if ((store.children || []).length > 1) {
    const hasReal = store.children.some(c =>
      !c.isDemo &&
      !String(c.id || '').startsWith('demo_') &&
      !String(c.name || '').includes('မောင်မင်းခန့်') &&
      !String(c.name || '').includes('(Demo)')
    );
    if (hasReal) {
      const removed = purgeDemoChildrenIfRealAdded();
      if (removed > 0) {
        if (!store.children.some(c => c.id === store.activeChildId)) {
          store.activeChildId = store.children[0]?.id || null;
        }
        saveStore();
      }
    }
  }
  applySettingsUI();
  applyV10DisplaySettings();
  const select = document.getElementById('childSelect');
  select.innerHTML = store.children.map(c =>
    `<option value="${c.id}" ${c.id === store.activeChildId ? 'selected' : ''}>${c.gender === 'boy' ? '👦' : '👧'} ${c.name}</option>`
  ).join('');

  const child = getActiveChild();
  if (!child) return;
  if (typeof renderMicronutrientLogs === 'function') renderMicronutrientLogs();

  const nextVac = MYANMAR_VACCINES.find(v => !child.vaccinesDone[v.id]);
  const nextVacText = nextVac
    ? `${nextVac.ageLabel} (${addMonthsToDate(child.dob, nextVac.ageMonths)})`
    : 'ကာကွယ်ဆေးအားလုံး ထိုးပြီးပါပြီ ✅';

  const avatarHtml = child.photo
    ? `<img src="${child.photo}" class="avatar-img" alt="${child.name}" />`
    : `<div class="avatar-fallback">${child.gender === 'boy' ? '👦' : '👧'}</div>`;

  document.getElementById('profileSummaryCard').innerHTML = `
    <div style="display:flex; gap:12px; align-items:center; margin-bottom:10px;">
      ${avatarHtml}
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-size:1.12rem; font-weight:700;">${child.name}</div>
          <span class="badge badge-info">သွေး: ${child.blood}</span>
        </div>
        <div style="font-size:0.83rem; color:var(--muted);">အသက် - ${calculateAgeText(child.dob)}</div>
        <div style="font-size:0.78rem; color:var(--muted);">မွေးနေ့ - ${child.dob}</div>
      </div>
    </div>
    <div style="font-size:0.82rem; background:var(--bg); padding:8px 10px; border-radius:10px; border:1px solid var(--border);">
      <div><strong>💉 နောက်ထိုးရမည့် ကာကွယ်ဆေး:</strong> <span style="color:var(--primary); font-weight:700;">${nextVacText}</span></div>
      <div style="margin-top:2px;"><strong>⚠️ ဓာတ်မတည့်မှု:</strong> ${child.allergy}</div>
    </div>
  `;

  renderWonderWeeksBanner(child);
  renderWeeklyCareTip(child);
  renderDoctorFollowupBanner(child);
  renderDaily();
  renderVaccines();
  renderGrowth();
  renderMilestones();
  renderHealth();
  updateDoseHint();
}

// ===== Last Breast Side Indicator =====

// ===== Smart Predictors: Next Feeding & SweetSpot Nap =====


// ===== One-Tap Instant Log with Toast & Vibration =====
function quickLogPreset(kind) {
  const child = getActiveChild();
  if (!child) {
    showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ');
    return;
  }
  const isEn = store.settings?.lang === 'en';
  const nowMs = Date.now();
  const nowStr = getLocalDateTimeStr().replace('T', ' ');

  if (kind === 'sleep') {
    child.activeSleepStartMs = nowMs;
    child.activeSleepStartStr = nowStr;
    saveStore();
    renderDaily();
    showToast(isEn ? `😴 Sleep started at ${nowStr.slice(11, 16)} — tap "Woke Up" when baby wakes!` : `😴 အိပ်ပျော်ချိန် (${nowStr.slice(11, 16)}) မှတ်သားပြီးပါပြီ — နိုးလာပါက "အိပ်ရာနိုးပြီ" နှိပ်ပါ`);
    return;
  }

  if (kind === 'wake') {
    if (child.activeSleepStartMs) {
      const diffMin = Math.max(1, Math.round((nowMs - child.activeSleepStartMs) / 60000));
      const startStr = child.activeSleepStartStr || nowStr;
      delete child.activeSleepStartMs;
      delete child.activeSleepStartStr;
      const hrs = Math.floor(diffMin / 60);
      const mins = diffMin % 60;
      const durLabel = hrs > 0 ? `${hrs} နာရီ ${mins} မိနစ်` : `${mins} မိနစ်`;
      child.dailyLogs = child.dailyLogs || [];
      child.dailyLogs.unshift({
        id: 'd_' + nowMs,
        type: 'အိပ်ချိန်',
        time: startStr,
        detail: `ကြာချိန် - ${durLabel} (${startStr.slice(11, 16)} → ${nowStr.slice(11, 16)})`,
        rawDetail: `ကြာချိန် - ${durLabel}`,
        sleepMin: diffMin,
        bottleMl: 0
      });
      saveStore();
      renderDaily();
      showToast(isEn ? `☀️ Woke up! Sleep logged: ${hrs}h ${mins}m` : `☀️ အိပ်ရာနိုးပြီ! အိပ်ချိန် ${durLabel} အလိုအလျောက် မှတ်တမ်းဝင်သွားပါပြီ`);
      return;
    }
    instantLog('နိုးထချိန်', 'ကလေး အိပ်ရာနိုးပြီ');
    return;
  }

  const presets = {
    feed: { type: 'မိခင်နို့တိုက်', detail: 'အမြန်မှတ်တမ်း (မိခင်နို့တိုက်ပြီး)' },
    pee:  { type: 'ဆီး/ဝမ်း', detail: 'ဆီး (Wet)' },
    poop: { type: 'ဆီး/ဝမ်း', detail: 'ဝမ်း (Dirty) (အဝါရောင် (ပုံမှန်))' }
  };
  const p = presets[kind];
  if (!p) return;
  instantLog(p.type, p.detail);
}

function cancelActiveSleepTimer() {
  const child = getActiveChild();
  if (!child) return;
  delete child.activeSleepStartMs;
  delete child.activeSleepStartStr;
  saveStore();
  renderDaily();
}

function instantLog(type, detailText) {
  const child = getActiveChild();
  if (!child) {
    showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ');
    return;
  }
  child.dailyLogs = child.dailyLogs || [];
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  const isTwinBatch = false;
  const targets = isTwinBatch ? store.children : [child];
  targets.forEach((tChild, idx) => {
    tChild.dailyLogs = tChild.dailyLogs || [];
    tChild.dailyLogs.unshift({
      id: 'd_' + (Date.now() + idx),
      type: String(type),
      time: nowStr,
      detail: String(detailText || ''),
      rawDetail: String(detailText || ''),
      sleepMin: 0,
      bottleMl: 0
    });
  });
  saveStore();
  renderDaily();
  const isEn = store.settings?.lang === 'en';
  const labelMap = {
    'မိခင်နို့တိုက်': isEn ? 'Breastfeeding' : 'နို့တိုက်ပြီး',
    'ဆီး/ဝမ်း': detailText.includes('ဝမ်း') ? (isEn ? 'Poop (Dirty)' : 'ဝမ်းသွားပြီ') : (isEn ? 'Pee (Wet)' : 'ဆီးသွားပြီ'),
    'နိုးထချိန်': isEn ? 'Woke Up' : 'အိပ်ရာနိုးပြီ'
  };
  const niceName = labelMap[type] || type;
  showToast(isEn ? `✅ ${niceName} logged (${nowStr.slice(11, 16)})` : `✅ ${niceName} မှတ်တမ်းဝင်သွားပါပြီ (${nowStr.slice(11, 16)})`);
}

function renderSmartFeedWakeAndTrends(child) {
  const isEn = store.settings?.lang === 'en';
  const sleepBadgeBox = document.getElementById('activeSleepBadgeBox');
  if (sleepBadgeBox) {
    if (child && child.activeSleepStartMs) {
      const elapsedMin = Math.max(1, Math.round((Date.now() - child.activeSleepStartMs) / 60000));
      const h = Math.floor(elapsedMin / 60);
      const m = elapsedMin % 60;
      sleepBadgeBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; background:#eef2ff; border:1px solid #c7d2fe; color:#3730a3; padding:6px 10px; border-radius:8px; font-size:0.78rem; font-weight:700;">
          <span>😴 ${isEn ? `Sleeping since ${child.activeSleepStartStr?.slice(11, 16)} (${h}h ${m}m)` : `အိပ်ပျော်နေဆဲ: ${child.activeSleepStartStr?.slice(11, 16)} မှစ၍ (${h > 0 ? h + ' နာရီ ' : ''}${m} မိနစ်)`}</span>
          <button type="button" class="btn-sm" style="background:#e0e7ff; color:#3730a3; padding:2px 7px;" onclick="cancelActiveSleepTimer()">✕</button>
        </div>`;
    } else {
      sleepBadgeBox.innerHTML = '';
    }
  }

  const predBox = document.getElementById('smartFeedWakePredictorBox');
  const trendBox = document.getElementById('weeklyTrendBadgeBox');
  if (!child) return;

  const logs = child.dailyLogs || [];
  const ageMonths = getAgeInMonths(child.dob);

  // Age-based recommended feed interval (hours) & wake window (minutes)
  const feedIntervalMin = ageMonths < 1 ? 150 : (ageMonths < 4 ? 180 : (ageMonths < 8 ? 210 : 240));
  const wakeWindowMin = ageMonths < 1 ? 60 : (ageMonths < 3 ? 90 : (ageMonths < 6 ? 135 : (ageMonths < 12 ? 195 : 270)));

  const lastFeed = logs.find(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
  const lastWake = logs.find(l => l.type === 'နိုးထချိန်' || l.type === 'အိပ်ချိန်');

  let feedText = isEn ? 'No feeding logged yet' : 'နို့တိုက်မှတ်တမ်း မရှိသေးပါ';
  if (lastFeed) {
    const fMs = new Date(lastFeed.time.replace(' ', 'T')).getTime();
    if (!isNaN(fMs)) {
      const nextFeedMs = fMs + feedIntervalMin * 60000;
      const remMin = Math.round((nextFeedMs - Date.now()) / 60000);
      if (remMin > 0) {
        const rh = Math.floor(remMin / 60), rm = remMin % 60;
        feedText = isEn
          ? `Next feed in ${rh}h ${rm}m`
          : `နောက်တစ်ကြိမ် နို့တိုက်ရန် ${rh > 0 ? rh + ' နာရီ ' : ''}${rm} မိနစ် လိုပါသေးသည်`;
      } else {
        feedText = isEn
          ? `Feed due now (${Math.abs(remMin)}m past)`
          : `နို့တိုက်ချိန် ရောက်ပါပြီ (${Math.abs(remMin)} မိနစ် ကျော်နေပါပြီ)`;
      }
    }
  }

  let wakeText = isEn ? 'Tap "Woke Up" to track wake window' : 'နိုးထချိန် မှတ်ပါက အိပ်ချိန် ခန့်မှန်းပေးပါမည်';
  if (child.activeSleepStartMs) {
    wakeText = isEn ? 'Baby is currently sleeping 💤' : 'ကလေး အိပ်ပျော်နေပါသည် 💤';
  } else if (lastWake) {
    let wMs = new Date(lastWake.time.replace(' ', 'T')).getTime();
    if (lastWake.type === 'အိပ်ချိန်' && lastWake.sleepMin) {
      wMs += lastWake.sleepMin * 60000;
    }
    if (!isNaN(wMs)) {
      const nextNapMs = wMs + wakeWindowMin * 60000;
      const remNap = Math.round((nextNapMs - Date.now()) / 60000);
      if (remNap > 0) {
        const nh = Math.floor(remNap / 60), nm = remNap % 60;
        wakeText = isEn
          ? `Next nap in ${nh}h ${nm}m`
          : `နောက်တစ်ကြိမ် အိပ်ချိန်တန်ရန် ${nh > 0 ? nh + ' နာရီ ' : ''}${nm} မိနစ်`;
      } else {
        wakeText = isEn
          ? `Ready for sleep now! 🌙`
          : `အိပ်ချိန်တန်ပါပြီ 🌙`;
      }
    }
  }

  if (predBox) {
    predBox.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:0.75rem;">
        <div style="background:#fdf2f8; border:1px solid #fbcfe8; color:#9d174d; padding:7px 9px; border-radius:9px; font-weight:700;">
          🍼 ${feedText}
        </div>
        <div style="background:#f5f3ff; border:1px solid #ddd6fe; color:#5b21b6; padding:7px 9px; border-radius:9px; font-weight:700;">
          ⏰ ${wakeText}
        </div>
      </div>`;
  }

  // 7-Day Trend Comparison Badge (This Week vs Last Week)
  if (trendBox) {
    const now = Date.now();
    const d7 = 7 * 86400000;
    const thisWk = logs.filter(l => {
      const t = new Date(l.time.replace(' ', 'T')).getTime();
      return !isNaN(t) && t >= now - d7;
    });
    const prevWk = logs.filter(l => {
      const t = new Date(l.time.replace(' ', 'T')).getTime();
      return !isNaN(t) && t >= now - 2 * d7 && t < now - d7;
    });
    const fThis = thisWk.filter(l => l.type.includes('နို့')).length;
    const fPrev = prevWk.filter(l => l.type.includes('နို့')).length;
    const sThisHrs = (thisWk.reduce((a, b) => a + (b.sleepMin || 0), 0) / 60).toFixed(1);
    const dThis = thisWk.filter(l => l.type === 'ဆီး/ဝမ်း').length;

    const fDiff = fThis - fPrev;
    const fArrow = fPrev === 0 ? '' : (fDiff >= 0 ? ` (+${fDiff})` : ` (${fDiff})`);
    trendBox.innerHTML = `
      <div style="background:var(--bg); border:1px solid var(--border); padding:6px 10px; border-radius:8px; font-size:0.74rem; color:var(--text); display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
        <span>📊 <strong>${isEn ? '7-Day Trend:' : '၇ ရက်စာ အကျဉ်းချုပ်:'}</strong></span>
        <span>🍼 ${fThis}${fArrow} ${isEn ? 'feeds' : 'ကြိမ်'} · 😴 ${sThisHrs}h · 🧷 ${dThis} ${isEn ? 'diapers' : 'ကြိမ်'}</span>
      </div>`;
  }

  // Age-Smart UI Filter:
  // 1) Hide Teething Chart if baby < 3 months old
  const teethGrid = document.getElementById('interactiveTeethingGrid');
  if (teethGrid) {
    const teethCard = teethGrid.closest('.card');
    if (teethCard) {
      teethCard.style.display = ageMonths < 3 ? 'none' : '';
    }
  }
  // 2) Auto-show Potty Training & Tantrum/Sleep Regression cards only when baby is 18+ months old
  const showToddlerCards = ageMonths >= 18;
  const pottyWrap = document.getElementById('ageGatePottyCard');
  if (pottyWrap) {
    pottyWrap.style.display = showToddlerCards ? '' : 'none';
    if (showToddlerCards && typeof renderPottyTracker === 'function') renderPottyTracker();
  }
  const tantrumWrap = document.getElementById('ageGateTantrumCard');
  if (tantrumWrap) {
    tantrumWrap.style.display = showToddlerCards ? '' : 'none';
    if (showToddlerCards && typeof renderTantrumLogs === 'function') renderTantrumLogs();
  }
}




// ===== 24-Hour Visual Timeline Grid =====
function render24hTimeline(logs, dateStr) {
  const container = document.getElementById('timeline24hGrid');
  if (!container) return;
  const dayLogs = logs.filter(l => l.time.startsWith(dateStr));

  let cellsHtml = '';
  for (let h = 0; h < 24; h++) {
    const hh = String(h).padStart(2, '0');
    const hourLogs = dayLogs.filter(l => l.time.slice(11, 13) === hh);
    const hasFeed = hourLogs.some(l => l.type.includes('နို့'));
    const hasSleep = hourLogs.some(l => l.type.includes('အိပ်') || l.type.includes('နိုး'));
    const hasDiaper = hourLogs.some(l => l.type.includes('ဆီး/ဝမ်း'));

    cellsHtml += `
      <div class="t24-cell">
        <div>${hh}</div>
        <div class="t24-dots">
          ${hasFeed ? '<span class="t24-dot dot-feed"></span>' : ''}
          ${hasSleep ? '<span class="t24-dot dot-sleep"></span>' : ''}
          ${hasDiaper ? '<span class="t24-dot dot-diaper"></span>' : ''}
        </div>
      </div>`;
  }
  container.innerHTML = cellsHtml;
}

// ===== Daily Care, Hydration Target, Day/Night Sleep & Permanent Storage =====
function quickPreset(type) {
  cancelEditDaily();
  const sel = document.getElementById('dType');
  sel.value = type;
  document.getElementById('dTime').value = getLocalDateTimeStr();
  onDailyTypeChange();
  document.getElementById('dDetail').focus();
}

function onDailyTypeChange() {
  const type = document.getElementById('dType')?.value;
  const sideGroup = document.getElementById('breastSideGroup');
  const diaperGroup = document.getElementById('diaperTypeGroup');
  const detailLabel = document.getElementById('dDetailLabel');
  if (!sideGroup) return;

  sideGroup.style.display = type === 'မိခင်နို့တိုက်' ? 'block' : 'none';
  if (diaperGroup) diaperGroup.style.display = type === 'ဆီး/ဝမ်း' ? 'block' : 'none';
  onDiaperKindChange();

  if (detailLabel) {
    if (type === 'မိခင်နို့တိုက်') detailLabel.textContent = 'ကြာချိန် (မိနစ်)';
    else if (type === 'နို့ဘူးတိုက်') detailLabel.textContent = 'ပမာဏ (ml)';
    else if (type === 'အိပ်ချိန်') detailLabel.textContent = 'ကြာချိန် (ဥပမာ - 90 မိနစ် သို့မဟုတ် 2 နာရီ)';
    else if (type === 'ဆီး/ဝမ်း') detailLabel.textContent = 'ထပ်ဆောင်း မှတ်ချက်';
    else detailLabel.textContent = 'အသေးစိတ်';
  }
}

function onDiaperKindChange() {
  const kind = document.getElementById('dDiaperKind')?.value || '';
  const colorWrap = document.getElementById('diaperColorWrap');
  if (colorWrap) {
    colorWrap.style.display = kind.includes('ဝမ်း') ? 'block' : 'none';
  }
}

function editDailyLog(id) {
  const child = getActiveChild();
  const log = child.dailyLogs.find(d => d.id === id);
  if (!log) return;

  document.getElementById('editDailyId').value = log.id;
  document.getElementById('dailyFormTitle').textContent = '✏️ မှတ်တမ်း ပြင်ဆင်ရန်';
  document.getElementById('cancelEditDailyBtn').style.display = 'inline-block';
  document.getElementById('saveDailyBtn').textContent = 'ပြင်ဆင်ချက် သိမ်းမည်';
  document.getElementById('dType').value = log.type;
  document.getElementById('dTime').value = log.time.replace(' ', 'T').slice(0, 16);
  onDailyTypeChange();
  document.getElementById('dDetail').value = log.rawDetail || log.detail || '';
  document.getElementById('dailyFormCard').scrollIntoView({ behavior: 'smooth' });
}

function cancelEditDaily() {
  document.getElementById('editDailyId').value = '';
  document.getElementById('dailyFormTitle').textContent = '🍼 အသေးစိတ် မှတ်တမ်းသွင်းရန်';
  document.getElementById('cancelEditDailyBtn').style.display = 'none';
  document.getElementById('saveDailyBtn').textContent = 'မှတ်တမ်းထည့်မည်';
  document.getElementById('dDetail').value = '';
}

function addDailyLog() {
  const child = getActiveChild();
  const editId = document.getElementById('editDailyId').value;
  const type = document.getElementById('dType').value;
  const time = document.getElementById('dTime').value.replace('T', ' ');
  const rawDetail = document.getElementById('dDetail').value.trim();
  let detail = rawDetail;
  const side = document.getElementById('dSide')?.value || '';
  const diaperKind = document.getElementById('dDiaperKind')?.value || '';
  const diaperColor = document.getElementById('dDiaperColor')?.value || '';

  if (!time) {
    alert('အချိန်ကို ရွေးချယ်ပါ။');
    return;
  }

  let sleepMin = 0;
  let bottleMl = 0;
  if (type === 'မိခင်နို့တိုက်' && side && !editId) {
    detail = `${side} — ${detail || ''}`.trim();
  } else if (type === 'ဆီး/ဝမ်း' && !editId) {
    const colorPart = diaperKind.includes('ဝမ်း') ? ` (${diaperColor})` : '';
    detail = `${diaperKind}${colorPart}${detail ? ' — ' + detail : ''}`;
  } else if (type === 'နို့ဘူးတိုက်') {
    const m = detail.match(/(\d+(\.\d+)?)/);
    if (m) bottleMl = parseFloat(m[1]);
  } else if (type === 'အိပ်ချိန်') {
    const hMatch = detail.match(/(\d+)\s*(နာရီ|h|hr)/i);
    const mMatch = detail.match(/(\d+)\s*(မိနစ်|m|min)/i);
    if (hMatch) sleepMin += parseInt(hMatch[1], 10) * 60;
    if (mMatch) sleepMin += parseInt(mMatch[1], 10);
    if (!hMatch && !mMatch) {
      const num = parseFloat(detail);
      if (!isNaN(num)) sleepMin = num <= 12 ? Math.round(num * 60) : Math.round(num);
    }
  }

  if (editId) {
    const idx = child.dailyLogs.findIndex(d => d.id === editId);
    if (idx !== -1) {
      child.dailyLogs[idx] = { ...child.dailyLogs[idx], type, time, detail, rawDetail, sleepMin, bottleMl };
    }
    cancelEditDaily();
    showToast('✅ မှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ');
  } else {
    const isTwinBatch = false;
    const targets = isTwinBatch ? store.children : [child];
    targets.forEach((tChild, idx) => {
      tChild.dailyLogs.unshift({ id: 'd_' + (Date.now() + idx), type, time, detail, rawDetail, sleepMin, bottleMl });
      tChild.dailyLogs.sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
    });
    document.getElementById('dDetail').value = '';
    showToast(isTwinBatch
      ? `👯 ကလေး ${targets.length} ဦးလုံးအတွက် ${type} မှတ်တမ်းသိမ်းပြီးပါပြီ`
      : `✅ ${type} မှတ်တမ်းသိမ်းပြီးပါပြီ`);
  }

  child.dailyLogs.sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
  saveStore();
  renderDaily();
}

function deleteDaily(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.dailyLogs = child.dailyLogs.filter(d => d.id !== id);
  saveStore();
  renderDaily();
  showToast('🗑️ မှတ်တမ်း ဖျက်ပြီးပါပြီ');
}

function clearDailyDateFilter() {
  const el = document.getElementById('dailyFilterDate');
  if (el) el.value = '';
  renderDaily();
}

function renderDaily() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.dailyLogs || [];
  const today = getLocalDateStr();
  const yestObj = new Date();
  yestObj.setDate(yestObj.getDate() - 1);
  const yesterday = getLocalDateStr(yestObj);

  const filterDate = document.getElementById('dailyFilterDate')?.value || '';
  const targetDateForGrid = filterDate || today;
  render24hTimeline(logs, targetDateForGrid);
  renderExpenses();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();

  const todayLogs = logs.filter(l => l.time.startsWith(today));
  const yestLogs = logs.filter(l => l.time.startsWith(yesterday));

  const milkLogs = todayLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
  const yestMilkCount = yestLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်').length;
  const totalMl = milkLogs.reduce((acc, l) => acc + (l.bottleMl || 0), 0);

  // Daily Hydration & Milk Target Progress
  const hydBox = document.getElementById('hydrationTargetBox');
  if (hydBox) {
    const wLogs = (child.growthLogs || []).filter(g => g.weight != null);
    const latestW = wLogs.length ? wLogs[wLogs.length - 1].weight : (child.birthWeight || 4.0);
    const targetMl = Math.min(950, Math.round(latestW * 150));
    const estTotalMl = totalMl + (todayLogs.filter(l => l.type === 'မိခင်နို့တိုက်').length * 80);
    const pct = Math.min(100, Math.round((estTotalMl / targetMl) * 100));
    hydBox.innerHTML = `
      <div class="hydration-bar-wrap">
        <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700;">
          <span>💧 တစ်နေ့တာ နို့/ရေဓာတ် ပန်းတိုင် (${latestW} kg အရ)</span>
          <span style="color:var(--primary);">~${estTotalMl} / ${targetMl} ml (${pct}%)</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </div>`;
  }

  // Sleep & Day vs Night Sleep Analytics
  const sleepLogs = todayLogs.filter(l => l.type === 'အိပ်ချိန်');
  const totalSleepMin = sleepLogs.reduce((acc, l) => acc + (l.sleepMin || 0), 0);
  const yestSleepMin = yestLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((acc, l) => acc + (l.sleepMin || 0), 0);
  const sH = Math.floor(totalSleepMin / 60);
  const sM = totalSleepMin % 60;

  let daySleepMin = 0, nightSleepMin = 0;
  sleepLogs.forEach(s => {
    const hr = parseInt(s.time.slice(11, 13), 10);
    if (hr >= 7 && hr < 19) daySleepMin += (s.sleepMin || 0);
    else nightSleepMin += (s.sleepMin || 0);
  });
  const dnBox = document.getElementById('dayNightSleepBox');
  if (dnBox) {
    dnBox.innerHTML = `
      <div class="day-night-box">
        <span>☀️ <strong>နေ့ခင်းအိပ် (Naps):</strong> ${(daySleepMin / 60).toFixed(1)} နာရီ</span>
        <span>🌙 <strong>ညဘက်အိပ် (Night):</strong> ${(nightSleepMin / 60).toFixed(1)} နာရီ</span>
      </div>`;
  }

  const diaperLogs = todayLogs.filter(l => l.type === 'ဆီး/ဝမ်း');
  const wetCount = diaperLogs.filter(l => l.detail.includes('ဆီး')).length;
  const dirtyCount = diaperLogs.filter(l => l.detail.includes('ဝမ်း')).length;
  const yestWetCount = yestLogs.filter(l => l.type === 'ဆီး/ဝမ်း' && l.detail.includes('ဆီး')).length;

  const solidLogs = todayLogs.filter(l => l.type === 'ဖြည့်စွက်စာ');

  const glanceEl = document.getElementById('todayGlanceGrid');
  if (glanceEl) {
    glanceEl.innerHTML = `
      <div class="glance-item glance-pink">
        <div class="glance-label">🍼 နို့တိုက်အကြိမ်</div>
        <div class="glance-val">${milkLogs.length} ကြိမ်</div>
        <div class="glance-sub">${totalMl > 0 ? `${totalMl} ml · ` : ''}မနေ့က ${yestMilkCount} ကြိမ်</div>
      </div>
      <div class="glance-item glance-purple">
        <div class="glance-label">😴 အိပ်ချိန်စုစုပေါင်း</div>
        <div class="glance-val">${totalSleepMin > 0 ? `${sH}နာရီ ${sM}မိနစ်` : `${sleepLogs.length} ကြိမ်`}</div>
        <div class="glance-sub">မနေ့က ${(yestSleepMin / 60).toFixed(1)} နာရီ</div>
      </div>
      <div class="glance-item glance-amber">
        <div class="glance-label">🧷 ဆီး / ဝမ်း</div>
        <div class="glance-val">${diaperLogs.length} ကြိမ်</div>
        <div class="glance-sub">ဆီး ${wetCount} (မနေ့က ${yestWetCount}) · ဝမ်း ${dirtyCount}</div>
      </div>
      <div class="glance-item glance-green">
        <div class="glance-label">🥣 ဖြည့်စွက်စာ</div>
        <div class="glance-val">${solidLogs.length} ကြိမ်</div>
        <div class="glance-sub">ဒီနေ့ ကျွေးပြီး</div>
      </div>
    `;
  }

  const insightEl = document.getElementById('dailyInsightBox');
  if (insightEl) {
    const currentHour = new Date().getHours();
    if (currentHour >= 14 && yestWetCount >= 4 && wetCount <= 1) {
      insightEl.innerHTML = `<div class="reminder-banner" style="margin-bottom:0;">💧 <strong>သတိပြုရန်:</strong> ဒီနေ့ ဆီးသွားသည့်အကြိမ်ရေ ယမန်နေ့ထက် နည်းနေပါသည်။ ကလေး ရေဓာတ်ပြည့်ဝစေရန် နို့/ရေ ပိုတိုက်ပေးပါ။</div>`;
    } else {
      insightEl.innerHTML = '';
    }
  }

  const totalCountEl = document.getElementById('totalDailyCount');
  if (totalCountEl) totalCountEl.textContent = logs.length;

  const visibleLogs = filterDate ? logs.filter(l => l.time.startsWith(filterDate)) : logs;

  document.getElementById('dailyList').innerHTML = visibleLogs.length === 0
    ? `<div class="empty-state"><div class="icon">🍼</div><p>${filterDate ? filterDate + ' ရက်စွဲတွင် မှတ်တမ်းမရှိပါ' : 'နေ့စဉ် မှတ်တမ်း မရှိသေးပါ'}</p></div>`
    : visibleLogs.map(d => `
      <div class="list-item">
        <div style="flex:1;">
          <div style="font-weight:700; font-size:0.9rem;">${d.type} · <span style="color:var(--primary);">${d.time}</span></div>
          <div style="font-size:0.85rem; color:var(--muted);">${d.detail || '-'}</div>
        </div>
        <div style="display:flex; gap:4px;">
          <button class="btn-sm" style="background:var(--primary-light); color:var(--primary);" onclick="editDailyLog('${d.id}')">ပြင်</button>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDaily('${d.id}')">ဖျက်</button>
        </div>
      </div>`).join('');

  drawSleepChart(logs);
}


function switchDailyChartMetric(metric) {
  activeDailyChartMetric = metric;
  document.getElementById('dChartTabSleep')?.classList.toggle('active', metric === 'sleep');
  document.getElementById('dChartTabFeed')?.classList.toggle('active', metric === 'feed');
  document.getElementById('dChartTabDiaper')?.classList.toggle('active', metric === 'diaper');
  renderDaily();
}

function drawSleepChart(logs) {
  const canvas = document.getElementById('sleepChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const metric = activeDailyChartMetric || 'sleep';
  const barColor = metric === 'sleep'
    ? (isDark ? '#a78bfa' : '#7c3aed')
    : metric === 'feed'
      ? (isDark ? '#f472b6' : '#ec4899')
      : (isDark ? '#fbbf24' : '#f59e0b');
  const unitSuffix = metric === 'sleep' ? 'h' : 'x';
  const rangeVal = document.getElementById('sleepChartRange')?.value || '7';

  const getMetricValue = (filteredLogs) => {
    if (metric === 'sleep') {
      const mins = filteredLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((a, l) => a + (l.sleepMin || 0), 0);
      return +(mins / 60).toFixed(1);
    } else if (metric === 'feed') {
      return filteredLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်').length;
    } else {
      return filteredLogs.filter(l => l.type === 'ဆီး/ဝမ်း').length;
    }
  };

  let buckets = [];
  if (rangeVal === 'all') {
    const monthKeys = [...new Set(logs.map(l => l.time.slice(0, 7)))].sort();
    buckets = monthKeys.length > 0
      ? monthKeys.map(m => ({ label: m.slice(2), val: getMetricValue(logs.filter(l => l.time.startsWith(m))) }))
      : [{ label: getLocalDateStr().slice(2, 7), val: 0 }];
  } else {
    const numDays = parseInt(rangeVal, 10) || 7;
    for (let i = numDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getLocalDateStr(d);
      const label = numDays <= 14 ? key.slice(5) : key.slice(8);
      buckets.push({ label, val: getMetricValue(logs.filter(l => l.time.startsWith(key))) });
    }
  }

  const avgVal = buckets.length ? (buckets.reduce((s, b) => s + b.val, 0) / buckets.length).toFixed(1) : 0;
  const sumEl = document.getElementById('dailyChartSummaryText');
  if (sumEl) {
    const labelMap = { sleep: 'ပျမ်းမျှ အိပ်ချိန်', feed: 'ပျမ်းမျှ နို့တိုက်အကြိမ်', diaper: 'ပျမ်းမျှ ဆီး/ဝမ်း အကြိမ်' };
    sumEl.textContent = `📊 ${labelMap[metric]}: ${avgVal}${unitSuffix} / ရက်`;
  }

  const maxV = Math.max(metric === 'sleep' ? 12 : 8, ...buckets.map(d => d.val));
  const padL = 28, padR = 14, padT = 22, padB = 26;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const slotW = chartW / buckets.length;
  const barW = Math.max(4, slotW * 0.55);

  ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(padL, padT + chartH);
  ctx.lineTo(padL + chartW, padT + chartH);
  ctx.stroke();

  buckets.forEach((d, i) => {
    const x = padL + i * slotW + (slotW - barW) / 2;
    const bh = (d.val / maxV) * chartH;
    const y = padT + chartH - bh;

    ctx.fillStyle = barColor;
    ctx.fillRect(x, y, barW, bh);

    ctx.fillStyle = textColor;
    ctx.font = buckets.length > 15 ? '8px sans-serif' : '10px sans-serif';
    ctx.textAlign = 'center';
    if (buckets.length <= 15 || i % 2 === 0) {
      ctx.fillText(d.label, x + barW / 2, H - 8);
    }
    if (d.val > 0 && buckets.length <= 15) {
      ctx.fillText(`${d.val}${unitSuffix}`, x + barW / 2, y - 4);
    }
  });
}

// ===== 1. Vaccines =====
function renderVaccines() {
  const child = getActiveChild();
  if (!child) return;
  let doneCount = 0;
  const html = MYANMAR_VACCINES.map(v => {
    const isDone = !!child.vaccinesDone[v.id];
    if (isDone) doneCount++;
    const dueDate = addMonthsToDate(child.dob, v.ageMonths);
    const isOverdue = !isDone && new Date(dueDate) < new Date();
    const isSoon = !isDone && !isOverdue && (new Date(dueDate) - new Date()) / (1000*60*60*24) <= 14;
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${isDone ? 'checked' : ''} onchange="toggleVaccine('${v.id}')" />
          <div>
            <div style="font-weight:700; font-size:0.9rem;">${v.ageLabel}</div>
            <div style="font-size:0.82rem; color:var(--muted);">${v.name}</div>
            <div style="font-size:0.8rem; margin-top:2px;">
              ${isDone
                ? `<span class="badge badge-success">✅ ထိုးပြီး ${child.vaccinesDone[v.id]}</span>`
                : isOverdue
                  ? `<span class="badge badge-danger">⏰ ကျော်လွန် - ${dueDate}</span>`
                  : isSoon
                    ? `<span class="badge badge-warning">📅 မကြာမီ - ${dueDate}</span>`
                    : `<span class="badge badge-info">📅 ${dueDate}</span>`}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
  document.getElementById('vaccineList').innerHTML = html;
  document.getElementById('vacProgressBadge').textContent = `${doneCount}/${MYANMAR_VACCINES.length}`;
}

function toggleVaccine(vacId) {
  const child = getActiveChild();
  if (child.vaccinesDone[vacId]) delete child.vaccinesDone[vacId];
  else child.vaccinesDone[vacId] = getLocalDateStr();
  saveStore();
  renderAll();
  checkVaccineReminders();
  showToast('💉 ကာကွယ်ဆေးမှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ');
}

function checkVaccineReminders() {
  const banner = document.getElementById('reminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  if (!child) { banner.innerHTML = ''; return; }

  const dueSoon = MYANMAR_VACCINES.filter(v => {
    if (child.vaccinesDone[v.id]) return false;
    const due = new Date(addMonthsToDate(child.dob, v.ageMonths));
    return (due - new Date()) / (1000 * 60 * 60 * 24) <= 14;
  });

  if (dueSoon.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const items = dueSoon.map(v => {
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const overdue = new Date(due) < new Date();
    return `${overdue ? '⚠️ ကျော်လွန်' : '📅'} ${v.ageLabel} (${due})`;
  }).join(' · ');
  banner.innerHTML = `<div class="reminder-banner"><strong>ကာကွယ်ဆေး သတိပေးချက်:</strong> ${items}</div>`;
}

// ===== 2. Growth (Weight, Height & Head Size Charts) =====
function switchGrowthChartMetric(metric) {
  activeGrowthMetric = metric;
  document.getElementById('gChartTabWeight').classList.toggle('active', metric === 'weight');
  document.getElementById('gChartTabHeight').classList.toggle('active', metric === 'height');
  document.getElementById('gChartTabHead').classList.toggle('active', metric === 'head');
  renderGrowth();
}

function addGrowth() {
  const child = getActiveChild();
  const date = document.getElementById('gDate').value;
  const weight = fromInputWeight(document.getElementById('gWeight').value);
  const height = fromInputLength(document.getElementById('gHeight').value);
  const head = fromInputLength(document.getElementById('gHead').value);

  if (!date || (weight == null && height == null && head == null)) {
    alert('ရက်စွဲနှင့် တိုင်းတာချက် အနည်းဆုံး တစ်ခု ထည့်သွင်းပါ။');
    return;
  }
  child.growthLogs.push({ id: 'g_' + Date.now(), date, weight, height, head });
  child.growthLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveStore();
  document.getElementById('gWeight').value = '';
  document.getElementById('gHeight').value = '';
  document.getElementById('gHead').value = '';
  renderGrowth();
  updateDoseHint();
  showToast('📏 ကြီးထွားမှု မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteGrowth(id) {
  if (!confirm('ဤတိုင်းတာမှု မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.growthLogs = child.growthLogs.filter(g => g.id !== id);
  saveStore();
  renderGrowth();
  updateDoseHint();
}

function getClosestRef(table, ageM) {
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let closest = keys[0], minDiff = Math.abs(ageM - closest);
  for (const k of keys) {
    const d = Math.abs(ageM - k);
    if (d < minDiff) { minDiff = d; closest = k; }
  }
  return { age: closest, value: table[closest] };
}

function evaluateWHO(child, logs) {
  const latestWithWeight = logs.slice().reverse().find(l => l.weight != null);
  if (!latestWithWeight) {
    return `<div class="empty-state"><div class="icon">📏</div><p>WHO စံနှုန်းစစ်ဆေးရန် ကိုယ်အလေးချိန် ထည့်သွင်းပါ</p></div>`;
  }
  const ageM = getAgeInMonths(child.dob, latestWithWeight.date);
  const isBoy = child.gender === 'boy';
  const wRef = getClosestRef(isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL, ageM);
  const expected = wRef.value;

  const lmsRes = computeWhoZScoreAndPercentile(child.gender, ageM, latestWithWeight.weight);
  let statusHtml = '';
  if (lmsRes.z < -2) {
    statusHtml = `<span class="badge badge-danger">⚠️ ကိုယ်အလေးချိန် နည်းနေသည် (Z-Score: ${lmsRes.z} | ${lmsRes.percentile}th Percentile)</span>`;
  } else if (lmsRes.z > 2) {
    statusHtml = `<span class="badge badge-warning">⚠️ ကိုယ်အလေးချိန် များနေသည် (Z-Score: +${lmsRes.z} | ${lmsRes.percentile}th Percentile)</span>`;
  } else {
    statusHtml = `<span class="badge badge-success">✅ ပုံမှန်ကြီးထွားမှု (Z-Score: ${lmsRes.z >= 0 ? '+' + lmsRes.z : lmsRes.z} | WHO ${lmsRes.percentile}th Percentile)</span>`;
  }

  const latestHeight = logs.slice().reverse().find(l => l.height != null);
  const latestHead = logs.slice().reverse().find(l => l.head != null);
  let extra = '';
  if (latestHeight) {
    const hRef = getClosestRef(isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL, getAgeInMonths(child.dob, latestHeight.date));
    extra += `<div style="margin-top:4px;">အရပ်: <strong>${formatLength(latestHeight.height)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hRef.value)} @ ${hRef.age} လ)</div>`;
  }
  if (latestHead) {
    const hdRef = getClosestRef(isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL, getAgeInMonths(child.dob, latestHead.date));
    extra += `<div style="margin-top:4px;">ဦးခေါင်းလုံးပတ်: <strong>${formatLength(latestHead.head)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hdRef.value)} @ ${hdRef.age} လ)</div>`;
  }

  return `
    <div style="background:var(--bg); padding:10px; border-radius:10px; font-size:0.85rem;">
      <div>${statusHtml}</div>
      <div style="margin-top:5px;">နောက်ဆုံးတိုင်းတာချက် (${latestWithWeight.date}) — အသက် ~${ageM.toFixed(1)} လ</div>
      <div>ကိုယ်အလေးချိန်: <strong>${formatWeight(latestWithWeight.weight)}</strong> | WHO ပျမ်းမျှ (${wRef.age} လ): <strong>${formatWeight(expected)}</strong></div>
      ${extra}
    </div>`;
}

function renderGrowth() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.growthLogs || [];
  document.getElementById('whoAssessment').innerHTML = evaluateWHO(child, logs);

  document.getElementById('growthList').innerHTML = logs.length === 0
    ? `<div class="empty-state"><div class="icon">📊</div><p>တိုင်းတာမှု မှတ်တမ်း မရှိသေးပါ</p></div>`
    : logs.slice().reverse().map(g => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">📅 ${g.date} (အသက် ${getAgeInMonths(child.dob, g.date)} လ)</div>
          <div style="font-size:0.85rem;">
            ${g.weight != null ? `⚖️ ${formatWeight(g.weight)}` : ''}
            ${g.height != null ? ` | 📏 ${formatLength(g.height)}` : ''}
            ${g.head != null ? ` | 🗣️ ${formatLength(g.head)}` : ''}
          </div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteGrowth('${g.id}')">ဖျက်</button>
      </div>`).join('');

  drawGrowthCanvas(logs, child);
}

function drawGrowthCanvas(logs, child) {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const axisColor = isDark ? '#475569' : '#cbd5e1';
  const lineColor = activeGrowthMetric === 'weight' ? '#0284c7' : (activeGrowthMetric === 'height' ? '#16a34a' : '#8b5cf6');
  const pointColor = '#ec4899';
  const refColor = isDark ? '#64748b' : '#94a3b8';

  const validLogs = logs.filter(l => l[activeGrowthMetric] != null);
  if (validLogs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '13px sans-serif';
    ctx.fillText('ဂရပ်ပြသရန် တိုင်းတာမှု မှတ်တမ်းထည့်ပါ', 55, H / 2);
    return;
  }

  const pad = 38;
  const w = W - pad * 2;
  const h = H - pad * 2;
  const vals = validLogs.map(l => l[activeGrowthMetric]);
  const margin = activeGrowthMetric === 'weight' ? 2.2 : 5.5;
  const minV = Math.max(0, Math.floor(Math.min(...vals) - margin));
  const maxV = Math.ceil(Math.max(...vals) + margin);

  ctx.strokeStyle = axisColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(pad, pad + h);
  ctx.lineTo(pad + w, pad + h);
  ctx.stroke();

  if (child) {
    const isBoy = child.gender === 'boy';
    const table = activeGrowthMetric === 'weight'
      ? (isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL)
      : activeGrowthMetric === 'height'
        ? (isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL)
        : (isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL);

    // WHO 3rd - 97th Percentile Shaded Normal Band
    const bandRatio = activeGrowthMetric === 'weight' ? 0.16 : 0.065;
    const coords97 = [];
    const coords3 = [];
    validLogs.forEach((l, i) => {
      const ageM = getAgeInMonths(child.dob, l.date);
      const ref = getClosestRef(table, ageM).value;
      const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
      const y97 = pad + h - (((ref * (1 + bandRatio)) - minV) / (maxV - minV || 1)) * h;
      const y3 = pad + h - (((ref * (1 - bandRatio)) - minV) / (maxV - minV || 1)) * h;
      coords97.push({ x, y: Math.max(pad, Math.min(pad + h, y97)) });
      coords3.push({ x, y: Math.max(pad, Math.min(pad + h, y3)) });
    });

    if (coords97.length > 1) {
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(2, 132, 199, 0.08)';
      ctx.beginPath();
      coords97.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      for (let idx = coords3.length - 1; idx >= 0; idx--) {
        ctx.lineTo(coords3[idx].x, coords3[idx].y);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.4)';
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      coords97.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();

      ctx.beginPath();
      coords3.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 50th Percentile WHO Median Curve
    ctx.strokeStyle = refColor;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    validLogs.forEach((l, i) => {
      const ageM = getAgeInMonths(child.dob, l.date);
      const ref = getClosestRef(table, ageM).value;
      const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
      const y = pad + h - ((ref - minV) / (maxV - minV || 1)) * h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = textColor;
    ctx.font = '10px sans-serif';
    ctx.fillText('WHO Band: 3rd – 50th – 97th Percentile', pad + 4, pad - 10);
  }

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  validLogs.forEach((l, i) => {
    const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
    const y = pad + h - ((l[activeGrowthMetric] - minV) / (maxV - minV || 1)) * h;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  validLogs.forEach((l, i) => {
    const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
    const y = pad + h - ((l[activeGrowthMetric] - minV) / (maxV - minV || 1)) * h;
    ctx.fillStyle = pointColor;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '11px sans-serif';
    const labelStr = activeGrowthMetric === 'weight'
      ? formatWeight(l.weight).replace(' ', '')
      : formatLength(l[activeGrowthMetric]).replace(' ', '');
    ctx.fillText(labelStr, x - 16, y - 8);
  });
}

// ===== 4. Milestones, Baby Teeth Chart & Solid Food Allergy =====
function toggleTooth(toothId) {
  const child = getActiveChild();
  if (!child) return;
  child.teethErupted = child.teethErupted || {};
  if (child.teethErupted[toothId]) {
    delete child.teethErupted[toothId];
    showToast('🦷 သွားမှတ်တမ်း ဖြုတ်လိုက်ပါပြီ');
  } else {
    child.teethErupted[toothId] = getLocalDateStr();
    showToast('🦷 သွားအသစ် စပေါက်ကြောင်း မှတ်သားပြီးပါပြီ');
  }
  saveStore();
  renderMilestones();
}

function renderBabyTeethChart(child) {
  const container = document.getElementById('babyTeethChart');
  const badge = document.getElementById('teethCountBadge');
  if (!container) return;
  const erupted = child.teethErupted || {};
  const count = Object.keys(erupted).length;
  if (badge) badge.textContent = `${count}/20 ချောင်း`;

  const renderRow = (list) => list.map(t => {
    const dateStr = erupted[t.id];
    return `
      <button type="button" class="tooth-btn ${dateStr ? 'erupted' : ''}" onclick="toggleTooth('${t.id}')" title="${dateStr || 'မပေါက်သေးပါ'}">
        <span>${dateStr ? '🦷' : '○'}</span>
        <span>${t.label}</span>
      </button>`;
  }).join('');

  container.innerHTML = `
    <div class="teeth-arch-label">▲ အပေါ်သွားတန်း (ညာ ◄ ► ဘယ်)</div>
    <div class="teeth-row">${renderRow(UPPER_TEETH)}</div>
    <div class="teeth-row">${renderRow(LOWER_TEETH)}</div>
    <div class="teeth-arch-label">▼ အောက်သွားတန်း (ညာ ◄ ► ဘယ်)</div>
  `;
}

function renderMilestones() {
  const child = getActiveChild();
  if (!child) return;

  renderBabyTeethChart(child);

  document.getElementById('milestoneList').innerHTML = MILESTONES_DATA.map(m => {
    const done = !!child.milestonesDone[m.id];
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${done ? 'checked' : ''} onchange="toggleMilestone('${m.id}')" />
          <div>
            <div style="font-weight:700;">${m.age}</div>
            <div style="font-size:0.85rem; color:var(--muted);">${m.text}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  const foods = child.foodTrials || [];
  document.getElementById('foodTrialList').innerHTML = foods.length === 0 ? '' : foods.map(f => {
    const badge = f.reaction === 'allergy'
      ? `<span class="badge badge-danger">🚨 ဓာတ်မတည့်ပါ</span>`
      : f.reaction === 'mild'
        ? `<span class="badge badge-warning">⚠️ အနည်းငယ်မတည့်</span>`
        : `<span class="badge badge-success">✅ အဆင်ပြေ</span>`;
    return `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">🥣 ${f.name} · ${badge}</div>
          <div style="font-size:0.8rem; color:var(--muted);">${f.date}${f.note ? ' — ' + f.note : ''}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteFoodTrial('${f.id}')">ဖျက်</button>
      </div>`;
  }).join('');

  document.getElementById('memoryList').innerHTML = (child.memoryNotes || []).map(n => `
    <div class="list-item">
      <div><strong>✨ ${n.date}:</strong> ${n.note}</div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMemory('${n.id}')">ဖျက်</button>
    </div>`).join('') || '';
}

function toggleMilestone(id) {
  const child = getActiveChild();
  if (child.milestonesDone[id]) delete child.milestonesDone[id];
  else child.milestonesDone[id] = true;
  saveStore();
  renderMilestones();
  showToast('🌟 ဖွံ့ဖြိုးမှု မှတ်တိုင် သိမ်းပြီးပါပြီ');
}

function addFoodTrial() {
  const child = getActiveChild();
  const date = document.getElementById('fDate').value;
  const name = document.getElementById('fName').value.trim();
  const reaction = document.getElementById('fReaction').value;
  const note = document.getElementById('fNote').value.trim();
  if (!date || !name) {
    alert('ရက်စွဲနှင့် အစားအစာအမည် ဖြည့်ပါ။');
    return;
  }
  child.foodTrials = child.foodTrials || [];
  child.foodTrials.unshift({ id: 'ft_' + Date.now(), date, name, reaction, note });
  saveStore();
  document.getElementById('fName').value = '';
  document.getElementById('fNote').value = '';
  renderMilestones();
  showToast('🥣 ဖြည့်စွက်စာ မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteFoodTrial(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.foodTrials = (child.foodTrials || []).filter(f => f.id !== id);
  saveStore();
  renderMilestones();
}

function addMemoryNote() {
  const child = getActiveChild();
  const date = document.getElementById('mDate').value;
  const note = document.getElementById('mNote').value.trim();
  if (!date || !note) {
    alert('နေ့စွဲနှင့် အကြောင်းအရာ ဖြည့်ပါ။');
    return;
  }
  child.memoryNotes = child.memoryNotes || [];
  child.memoryNotes.unshift({ id: 'mem_' + Date.now(), date, note });
  saveStore();
  document.getElementById('mNote').value = '';
  renderMilestones();
  showToast('📝 အမှတ်တရ မှတ်စု သိမ်းပြီးပါပြီ');
}

function deleteMemory(id) {
  if (!confirm('ဤအမှတ်တရ မှတ်စုကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.memoryNotes = (child.memoryNotes || []).filter(n => n.id !== id);
  saveStore();
  renderMilestones();
}

// ===== 5. Health, Doctor Visits, Medication Cooldown & Jaundice =====
function addDoctorVisit() {
  const child = getActiveChild();
  const date = document.getElementById('docDate').value;
  const docName = document.getElementById('docName').value.trim();
  const diag = document.getElementById('docDiag').value.trim();
  const followup = document.getElementById('docFollowup').value;
  if (!date || (!docName && !diag)) {
    alert('ရက်စွဲနှင့် ဆရာဝန်အမည် သို့မဟုတ် ရောဂါမှတ်ချက် ဖြည့်ပါ။');
    return;
  }
  child.doctorVisits = child.doctorVisits || [];
  child.doctorVisits.unshift({ id: 'doc_' + Date.now(), date, docName, diag, followup });
  saveStore();
  document.getElementById('docName').value = '';
  document.getElementById('docDiag').value = '';
  document.getElementById('docFollowup').value = '';
  renderHealth();
  renderDoctorFollowupBanner(child);
  showToast('🩺 ဆေးခန်းမှတ်တမ်း သိမ်းပြီးပါပြီ');
}

function deleteDoctorVisit(id) {
  if (!confirm('ဤဆေးခန်းမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.doctorVisits = (child.doctorVisits || []).filter(v => v.id !== id);
  saveStore();
  renderHealth();
  renderDoctorFollowupBanner(child);
}

function renderMedCooldown() {
  const banner = document.getElementById('medCooldownBanner');
  if (!banner) return;
  const child = getActiveChild();
  const medLogs = (child?.healthLogs || []).filter(h => h.cooldownHrs && h.cooldownHrs > 0 && h.med);
  if (medLogs.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const latest = medLogs[0];
  const givenDate = new Date(latest.time.replace(' ', 'T'));
  const nextDoseDate = new Date(givenDate.getTime() + latest.cooldownHrs * 3600000);
  const diffMin = Math.round((nextDoseDate.getTime() - Date.now()) / 60000);
  const nextTimeStr = `${String(nextDoseDate.getHours()).padStart(2, '0')}:${String(nextDoseDate.getMinutes()).padStart(2, '0')}`;

  if (diffMin > 0) {
    const h = Math.floor(diffMin / 60);
    const m = diffMin % 60;
    banner.innerHTML = `
      <div class="cooldown-card">
        <div style="font-size:0.8rem; font-weight:700; color:var(--primary);">⏳ သောက်ဆေး Cooldown စောင့်ကြည့်ချက်</div>
        <div style="font-size:0.92rem; font-weight:700; margin-top:2px;">နောက်တစ်ကြိမ် ဆေးတိုက်ရန် ${h > 0 ? `${h} နာရီ ` : ''}${m} မိနစ် လိုပါသေးသည် (${nextTimeStr} မှတိုက်ရန်)</div>
        <div style="font-size:0.78rem; color:var(--muted);">နောက်ဆုံးတိုက်ခဲ့သည့်ဆေး: ${latest.med} (${latest.time.slice(11, 16)})</div>
      </div>`;
  } else {
    banner.innerHTML = `
      <div class="cooldown-card ready">
        <div style="font-size:0.82rem; font-weight:700; color:var(--success);">✅ ဆေးတိုက်ရန် သတ်မှတ်အချိန် (${latest.cooldownHrs} နာရီ) ပြည့်ပါပြီ</div>
        <div style="font-size:0.8rem; color:var(--muted);">လိုအပ်ပါက (${latest.med}) ထပ်မံတိုက်ကျွေးနိုင်ပါပြီ</div>
      </div>`;
  }
}

function addJaundiceLog() {
  const child = getActiveChild();
  const date = document.getElementById('jDate').value;
  const level = document.getElementById('jLevel').value;
  const note = document.getElementById('jNote').value.trim();
  if (!date) {
    alert('စစ်ဆေးသည့် ရက်စွဲ ရွေးပါ။');
    return;
  }
  child.jaundiceLogs = child.jaundiceLogs || [];
  child.jaundiceLogs.unshift({ id: 'j_' + Date.now(), date, level, note });
  saveStore();
  document.getElementById('jNote').value = '';
  renderHealth();
  showToast('☀️ အသားဝါ မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteJaundice(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.jaundiceLogs = (child.jaundiceLogs || []).filter(j => j.id !== id);
  saveStore();
  renderHealth();
}

function addHealthLog() {
  const child = getActiveChild();
  const time = document.getElementById('hTime').value.replace('T', ' ');
  let tempVal = parseFloat(document.getElementById('hTemp').value);
  const unit = (document.getElementById('hTempUnit') || { value: 'C' }).value;
  const med = document.getElementById('hMed').value.trim();
  const cooldownHrs = parseInt(document.getElementById('hCooldownHrs')?.value || '0', 10);

  if ((!tempVal && tempVal !== 0) && !med) {
    alert('ကိုယ်အပူချိန် သို့မဟုတ် ဆေးမှတ်တမ်း တစ်ခုခုဖြည့်ပါ။');
    return;
  }
  let tempF = null, tempC = null, displayTemp = null;
  if (!isNaN(tempVal)) {
    if (unit === 'C') {
      tempC = tempVal;
      tempF = +(tempVal * 9 / 5 + 32).toFixed(1);
      displayTemp = `${tempVal}°C (${tempF}°F)`;
    } else {
      tempF = tempVal;
      tempC = +((tempVal - 32) * 5 / 9).toFixed(1);
      displayTemp = `${tempVal}°F (${tempC}°C)`;
    }
  }
  child.healthLogs.unshift({ id: 'h_' + Date.now(), time, temp: tempF, tempC, unit, displayTemp, med, cooldownHrs });
  saveStore();
  document.getElementById('hTemp').value = '';
  document.getElementById('hMed').value = '';
  renderHealth();
  if (cooldownHrs > 0 && med) { scheduleNativeReminder(Date.now() % 100000, '💊 ဆေးတိုက်ချိန်တန်ပါပြီ', `${child.name} အတွက် ${med} တိုက်ကျွေးရန် အချိန်ရောက်ပါပြီ`, new Date(Date.now() + cooldownHrs * 3600000)); }
  showToast('💊 ကျန်းမာရေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteHealth(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.healthLogs = child.healthLogs.filter(h => h.id !== id);
  saveStore();
  renderHealth();
}

function renderHealth() {
  const child = getActiveChild();
  if (!child) return;

  renderMedCooldown();
  renderMomCare();
  renderEmergencyContacts();

  const docs = child.doctorVisits || [];
  const docEl = document.getElementById('doctorVisitList');
  if (docEl) {
    docEl.innerHTML = docs.length === 0 ? '' : docs.map(v => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">🩺 ${v.date} · ${v.docName || 'ဆေးခန်း'}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${v.diag || '-'} ${v.followup ? `· <span class="badge badge-info">ပြန်ပြရန်: ${v.followup}</span>` : ''}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDoctorVisit('${v.id}')">ဖျက်</button>
      </div>`).join('');
  }

  const jLogs = child.jaundiceLogs || [];
  const jEl = document.getElementById('jaundiceList');
  if (jEl) {
    jEl.innerHTML = jLogs.length === 0 ? '' : jLogs.map(j => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">☀️ ${j.date} · ${j.level}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${j.note || '-'}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteJaundice('${j.id}')">ဖျက်</button>
      </div>`).join('');
  }

  document.getElementById('healthList').innerHTML = (child.healthLogs || []).length === 0
    ? `<div class="empty-state"><div class="icon">🤒</div><p>နေမကောင်းမှတ်တမ်း မရှိသေးပါ</p></div>`
    : (child.healthLogs || []).map(h => {
      const highFever = (h.temp && parseFloat(h.temp) >= 100.4) || (h.tempC && parseFloat(h.tempC) >= 38.0);
      const tempShow = h.displayTemp || (h.temp ? `${h.temp}°F` : '');
      return `
        <div class="list-item">
          <div>
            <div style="font-weight:700; font-size:0.9rem;">
              🕒 ${h.time}
              ${tempShow ? `<span class="badge ${highFever ? 'badge-danger' : 'badge-warning'}">🌡️ ${tempShow}</span>` : ''}
            </div>
            <div style="font-size:0.86rem; margin-top:2px;">${h.med || '-'} ${h.cooldownHrs ? `(${h.cooldownHrs} နာရီခြား)` : ''}</div>
          </div>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteHealth('${h.id}')">ဖျက်</button>
        </div>`;
    }).join('');
  drawFeverChart(child?.healthLogs || []);
}

function drawFeverChart(logs) {
  const canvas = document.getElementById('feverChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const tempLogs = logs.filter(l => l.temp != null || l.tempC != null).slice(0, 12).reverse();
  if (tempLogs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '12px sans-serif';
    ctx.fillText('ကိုယ်အပူချိန် မှတ်တမ်းထည့်ပါက အတက်အကျ ဂရပ်ပြသပါမည်', 32, H / 2);
    return;
  }
  const vals = tempLogs.map(l => l.tempC != null ? l.tempC : +((l.temp - 32) * 5 / 9).toFixed(1));
  const minV = Math.min(36.0, Math.floor(Math.min(...vals) - 0.5));
  const maxV = Math.max(39.5, Math.ceil(Math.max(...vals) + 0.5));
  const padL = 34, padR = 18, padT = 22, padB = 24;
  const cW = W - padL - padR, cH = H - padT - padB;

  const y38 = padT + cH - ((38.0 - minV) / (maxV - minV || 1)) * cH;
  ctx.strokeStyle = '#ef4444';
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(padL, y38); ctx.lineTo(padL + cW, y38); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ef4444'; ctx.font = '9px sans-serif'; ctx.fillText('38°C အဖျား', padL + 4, y38 - 3);

  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5; ctx.beginPath();
  tempLogs.forEach((l, i) => {
    const x = padL + (tempLogs.length === 1 ? cW / 2 : (i / (tempLogs.length - 1)) * cW);
    const y = padT + cH - ((vals[i] - minV) / (maxV - minV || 1)) * cH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  tempLogs.forEach((l, i) => {
    const x = padL + (tempLogs.length === 1 ? cW / 2 : (i / (tempLogs.length - 1)) * cW);
    const y = padT + cH - ((vals[i] - minV) / (maxV - minV || 1)) * cH;
    ctx.fillStyle = vals[i] >= 38.0 ? '#dc2626' : '#16a34a';
    ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${vals[i]}°`, x, y - 7);
    ctx.fillStyle = textColor;
    ctx.fillText(l.time.slice(11, 16), x, H - 7);
  });
}

function updateDoseHint() {
  const el = document.getElementById('doseHint');
  if (!el) return;
  const child = getActiveChild();
  const logs = (child?.growthLogs || []).filter(l => l.weight != null);
  const latest = logs[logs.length - 1];
  if (!latest || !latest.weight) {
    el.textContent = 'ကိုယ်အလေးချိန် မှတ်တမ်းထည့်ပါ';
    return;
  }
  const w = latest.weight;
  const low = (w * 10).toFixed(0);
  const high = (w * 15).toFixed(0);
  const mlLow = ((w * 10) / 120 * 5).toFixed(1);
  const mlHigh = ((w * 15) / 120 * 5).toFixed(1);
  el.innerHTML = `<strong>${formatWeight(w)}</strong> → ခန့်မှန်း ${low}–${high} mg (120mg/5ml ဆေးရည် ${mlLow}–${mlHigh} ml) တစ်ကြိမ်`;
}

// ===== 6. Doctor Report, CSV Export & Direct Share =====
function buildReportHTML(child) {
  const vacRows = MYANMAR_VACCINES.map(v => `
    <tr>
      <td>${v.ageLabel}</td>
      <td>${v.name}</td>
      <td>${child.vaccinesDone[v.id] ? '✅ ထိုးပြီး (' + child.vaccinesDone[v.id] + ')' : '⏳ မထိုးရသေး'}</td>
    </tr>`).join('');

  const growthRows = (child.growthLogs || []).map(g => `
    <tr>
      <td>${g.date}</td>
      <td>${g.weight != null ? g.weight + ' kg' : '-'}</td>
      <td>${g.height != null ? g.height + ' cm' : '-'}</td>
      <td>${g.head != null ? g.head + ' cm' : '-'}</td>
    </tr>`).join('');

  const foodRows = (child.foodTrials || []).map(f => `
    <tr>
      <td>${f.date}</td>
      <td>${f.name}</td>
      <td>${f.reaction === 'allergy' ? '🚨 ဓာတ်မတည့်' : (f.reaction === 'mild' ? '⚠️ အနည်းငယ်မတည့်' : '✅ အဆင်ပြေ')}</td>
    </tr>`).join('');

  const healthRows = (child.healthLogs || []).map(h => `
    <tr>
      <td>${h.time}</td>
      <td>${h.displayTemp || (h.temp ? h.temp + '°F' : '-')}</td>
      <td>${h.med || '-'}</td>
    </tr>`).join('');

  const teethCount = Object.keys(child.teethErupted || {}).length;

  return `
    <h2 style="color:#0284c7; margin-bottom:6px;">👶 ရင်သွေးမှတ်တမ်း - ဆရာဝန်ပြသရန် အကျဉ်းချုပ်</h2>
    <p><strong>အမည်:</strong> ${child.name} | <strong>ကျား/မ:</strong> ${child.gender === 'boy' ? 'သား' : 'သမီး'} | <strong>မွေးနေ့:</strong> ${child.dob} (${calculateAgeText(child.dob)})</p>
    <p style="margin-bottom:10px;"><strong>သွေးအုပ်စု:</strong> ${child.blood} | <strong>မွေးစ ကိုယ်အလေးချိန်:</strong> ${child.birthWeight || '-'} kg | <strong>သွားပေါက်:</strong> ${teethCount}/20 ချောင်း | <strong>ဓာတ်မတည့်မှု:</strong> ${child.allergy}</p>

    <h4>၁။ ကာကွယ်ဆေးထိုး မှတ်တမ်း (မြန်မာ EPI)</h4>
    <table><tr><th>အသက်</th><th>ကာကွယ်ဆေး</th><th>အခြေအနေ</th></tr>${vacRows}</table>

    <h4>၂။ ကြီးထွားမှု တိုင်းတာချက် မှတ်တမ်း</h4>
    <table><tr><th>ရက်စွဲ</th><th>ကိုယ်အလေးချိန်</th><th>အရပ်</th><th>ဦးခေါင်းလုံးပတ်</th></tr>${growthRows || '<tr><td colspan="4">မှတ်တမ်းမရှိပါ</td></tr>'}</table>

    <h4>💊 ပဋိဇီဝဆေး သောက်သုံးမှု မှတ်တမ်း</h4>
    <table><tr><th>ဆေးအမည်</th><th>စတင်ရက်</th><th>တိုးတက်မှု</th></tr>${
      (child.abxCourses || []).map(c => {
        const done = Object.values(c.checkedDays || {}).filter(Boolean).length;
        return `<tr><td>${c.name}</td><td>${c.startDate}</td><td>${done}/${c.days} ရက် သောက်ပြီး</td></tr>`;
      }).join('') || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'
    }</table>

    <h4>၃။ ဖြည့်စွက်စာနှင့် ဓာတ်မတည့်မှု မှတ်တမ်း</h4>
    <table><tr><th>ရက်စွဲ</th><th>အစားအစာ</th><th>အခြေအနေ</th></tr>${foodRows || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'}</table>

    <h4>၄။ အဖျားနှင့် ဆေးတိုက်မှတ်တမ်း</h4>
    <table><tr><th>အချိန်</th><th>ကိုယ်အပူချိန်</th><th>ဆေး / လက္ခဏာ</th></tr>${healthRows || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'}</table>
  `;
}

function buildPlainSummaryText(child) {
  const doneVacs = MYANMAR_VACCINES.filter(v => child.vaccinesDone[v.id]).map(v => `${v.ageLabel} (${child.vaccinesDone[v.id]})`).join(', ') || 'မရှိသေး';
  const latestG = (child.growthLogs || []).slice(-1)[0];
  const gText = latestG ? `${latestG.date}: ${latestG.weight || '-'}kg / ${latestG.height || '-'}cm` : 'မရှိသေး';
  const allergies = (child.foodTrials || []).filter(f => f.reaction !== 'ok').map(f => f.name).join(', ') || child.allergy;
  return `👶 ရင်သွေးမှတ်တမ်း - ${child.name}
မွေးနေ့: ${child.dob} (${calculateAgeText(child.dob)})
သွေးအုပ်စု: ${child.blood} | ဓာတ်မတည့်မှု: ${allergies}
💉 ထိုးပြီးကာကွယ်ဆေး: ${doneVacs}
📏 နောက်ဆုံးကြီးထွားမှု: ${gText}`;
}

let unifiedReportDays = 7;

function buildUnifiedDoctorReportHTML(child, days = 7) {
  const clinHtml = (typeof buildClinicalSummaryData === 'function')
    ? buildClinicalSummaryData(child, days).html
    : '';
  const fullHtml = buildReportHTML(child);
  return `
    <div id="unifiedReportCaptureArea" style="background:#ffffff; color:#0f172a; padding:14px; border-radius:10px;">
      ${clinHtml}
      <hr style="border:none; border-top:1.5px dashed #cbd5e1; margin:14px 0;" />
      ${fullHtml}
    </div>
  `;
}

function switchUnifiedReportDays(days) {
  unifiedReportDays = days;
  document.getElementById('repMode7Btn')?.classList.toggle('active', days === 7);
  document.getElementById('repMode30Btn')?.classList.toggle('active', days === 30);
  const child = getActiveChild();
  const box = document.getElementById('reportPreviewContent');
  if (child && box) {
    box.innerHTML = buildUnifiedDoctorReportHTML(child, days);
  }
}

function openReportModal(days = 7) {
  const child = getActiveChild();
  if (!child) {
    showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ');
    return;
  }
  unifiedReportDays = days;
  switchUnifiedReportDays(days);
  document.getElementById('reportModal').classList.add('open');
}

function openClinicalSummaryModal(days = 7) {
  openReportModal(days);
}

async function saveReportScreenshotToGallery() {
  const child = getActiveChild();
  if (!child) return;
  const captureEl = document.getElementById('unifiedReportCaptureArea') || document.getElementById('reportPreviewContent');
  if (!captureEl) return;

  showToast('📸 Screenshot ရိုက်ယူနေပါသည်...');

  try {
    const fileName = `${child.name}-doctor-report-${unifiedReportDays}d-${getLocalDateStr()}.png`;

    // Build clean high-DPI PNG image directly from the report content so it works 100% offline & in Android WebView
    const scale = 2;
    const width = 760;

    // Extract structured text & table lines from captureEl cleanly
    const blocks = [];
    const walkNodes = (node) => {
      if (!node) return;
      if (node.nodeType === Node.TEXT_NODE) {
        const t = node.textContent.replace(/\s+/g, ' ').trim();
        if (t) blocks.push({ type: 'text', text: t });
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const tag = node.tagName.toUpperCase();
      if (tag === 'H2') {
        blocks.push({ type: 'h2', text: node.innerText.trim() });
      } else if (tag === 'H4') {
        blocks.push({ type: 'h4', text: node.innerText.trim() });
      } else if (tag === 'TR') {
        const cells = Array.from(node.querySelectorAll('th, td')).map(c => c.innerText.replace(/\s+/g, ' ').trim());
        const isHeader = !!node.querySelector('th');
        if (cells.length) blocks.push({ type: isHeader ? 'th' : 'tr', cells });
      } else if (tag === 'LI' || tag === 'P') {
        const t = node.innerText.replace(/\s+/g, ' ').trim();
        if (t) blocks.push({ type: 'p', text: t });
      } else if (tag === 'DIV' && node.children.length === 0) {
        const t = node.innerText.replace(/\s+/g, ' ').trim();
        if (t) blocks.push({ type: 'p', text: t });
      } else if (tag === 'DIV' && node.style && node.style.border && node.style.padding) {
        const t = node.innerText.replace(/\s+/g, ' | ').trim();
        if (t) blocks.push({ type: 'card', text: t });
      } else {
        Array.from(node.childNodes).forEach(walkNodes);
      }
    };
    walkNodes(captureEl);

    // Measure required canvas height
    const measureCanvas = document.createElement('canvas');
    const mCtx = measureCanvas.getContext('2d');
    const padX = 28;
    const maxW = width - padX * 2;

    const wrapText = (ctx, text, font, maxWidth) => {
      ctx.font = font;
      const words = text.split(' ');
      const lines = [];
      let cur = '';
      for (const w of words) {
        const test = cur ? cur + ' ' + w : w;
        if (ctx.measureText(test).width > maxWidth && cur) {
          lines.push(cur);
          cur = w;
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
      return lines.length ? lines : [''];
    };

    const drawOps = [];
    let curY = 28;

    // Header Banner
    drawOps.push({ kind: 'banner', y: curY, h: 62 });
    curY += 76;

    for (const b of blocks) {
      if (b.type === 'h2') {
        const lines = wrapText(mCtx, b.text, 'bold 17px sans-serif', maxW);
        drawOps.push({ kind: 'h2', lines, y: curY });
        curY += lines.length * 24 + 10;
      } else if (b.type === 'h4') {
        curY += 6;
        const lines = wrapText(mCtx, b.text, 'bold 15px sans-serif', maxW);
        drawOps.push({ kind: 'h4', lines, y: curY });
        curY += lines.length * 22 + 8;
      } else if (b.type === 'card') {
        const lines = wrapText(mCtx, b.text, 'bold 13.5px sans-serif', maxW - 20);
        const h = lines.length * 20 + 14;
        drawOps.push({ kind: 'card', lines, y: curY, h });
        curY += h + 8;
      } else if (b.type === 'th' || b.type === 'tr') {
        const colW = maxW / b.cells.length;
        const cellLines = b.cells.map(c => wrapText(mCtx, c, b.type === 'th' ? 'bold 12.5px sans-serif' : '12.5px sans-serif', colW - 12));
        const maxRows = Math.max(...cellLines.map(cl => cl.length));
        const rowH = maxRows * 18 + 12;
        drawOps.push({ kind: b.type, cellLines, colW, y: curY, h: rowH });
        curY += rowH;
      } else {
        const lines = wrapText(mCtx, b.text, '13.5px sans-serif', maxW);
        drawOps.push({ kind: 'p', lines, y: curY });
        curY += lines.length * 20 + 6;
      }
    }

    curY += 24;
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = curY * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);

    // White background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, curY);

    for (const op of drawOps) {
      if (op.kind === 'banner') {
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(padX, op.y, maxW, op.h);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(`👶 ရင်သွေးမှတ်တမ်း - ဆရာဝန်ပြသရန် အစီရင်ခံစာ (${unifiedReportDays} ရက်စာ)`, padX + 16, op.y + 26);
        ctx.font = '13px sans-serif';
        ctx.fillText(`ကလေးအမည်: ${child.name} | ရက်စွဲ: ${getLocalDateStr()}`, padX + 16, op.y + 48);
      } else if (op.kind === 'h2') {
        ctx.fillStyle = '#0369a1';
        ctx.font = 'bold 17px sans-serif';
        op.lines.forEach((ln, idx) => ctx.fillText(ln, padX, op.y + 18 + idx * 24));
      } else if (op.kind === 'h4') {
        ctx.fillStyle = '#0284c7';
        ctx.font = 'bold 15px sans-serif';
        op.lines.forEach((ln, idx) => ctx.fillText(ln, padX, op.y + 16 + idx * 22));
      } else if (op.kind === 'card') {
        ctx.fillStyle = '#f0f9ff';
        ctx.fillRect(padX, op.y, maxW, op.h);
        ctx.strokeStyle = '#bae6fd';
        ctx.strokeRect(padX, op.y, maxW, op.h);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13.5px sans-serif';
        op.lines.forEach((ln, idx) => ctx.fillText(ln, padX + 10, op.y + 20 + idx * 20));
      } else if (op.kind === 'th' || op.kind === 'tr') {
        ctx.fillStyle = op.kind === 'th' ? '#e0f2fe' : '#ffffff';
        ctx.fillRect(padX, op.y, maxW, op.h);
        ctx.strokeStyle = '#cbd5e1';
        ctx.strokeRect(padX, op.y, maxW, op.h);
        ctx.fillStyle = op.kind === 'th' ? '#0c4a6e' : '#1e293b';
        ctx.font = op.kind === 'th' ? 'bold 12.5px sans-serif' : '12.5px sans-serif';
        op.cellLines.forEach((cl, cIdx) => {
          const cellX = padX + cIdx * op.colW;
          if (cIdx > 0) {
            ctx.beginPath();
            ctx.moveTo(cellX, op.y);
            ctx.lineTo(cellX, op.y + op.h);
            ctx.stroke();
          }
          cl.forEach((ln, lIdx) => {
            ctx.fillText(ln, cellX + 6, op.y + 18 + lIdx * 18);
          });
        });
      } else if (op.kind === 'p') {
        ctx.fillStyle = '#1e293b';
        ctx.font = '13.5px sans-serif';
        op.lines.forEach((ln, idx) => ctx.fillText(ln, padX, op.y + 16 + idx * 20));
      }
    }

    const dataUrl = canvas.toDataURL('image/png');

    // If Capacitor DownloadSaver plugin or native Android bridge exists, save directly to Gallery/Pictures/Downloads
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.DownloadSaver) {
      try {
        const base64Data = dataUrl.split(',')[1];
        await window.Capacitor.Plugins.DownloadSaver.saveFile({
          fileName: fileName,
          mimeType: 'image/png',
          base64Data: base64Data,
          directory: 'Pictures'
        });
        showToast('✅ Screenshot ကို ဖုန်း Gallery ထဲသို့ သိမ်းဆည်းပြီးပါပြီ');
        return;
      } catch (nativeErr) {}
    }

    // Standard browser / WebView download trigger (appears immediately in Android Gallery / Downloads)
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('✅ Screenshot ပုံကို Gallery / Downloads ထဲသို့ သိမ်းဆည်းပြီးပါပြီ');
  } catch (err) {
    console.error(err);
    showToast('⚠️ Screenshot သိမ်းရာတွင် အခက်အခဲရှိပါသည်');
  }
}

function closeReportModal() {
  document.getElementById('reportModal').classList.remove('open');
}

async function shareReport() {
  const child = getActiveChild();
  if (!child) return;
  const text = buildPlainSummaryText(child);
  if (navigator.share) {
    try {
      await navigator.share({ title: `${child.name} - ကျန်းမာရေးမှတ်တမ်း`, text });
      return;
    } catch (e) {}
  }
  copyReportText();
}

async function triggerAndroidSafeDownload(contentStr, mimeType, fileName) {
  const safeName = (fileName.replace(/[^A-Za-z0-9._-]/g, '_').replace(/^_+/, '') || `babycare-export-${getLocalDateStr()}.txt`);
  const native = (typeof getDownloadSaverPlugin === 'function') ? getDownloadSaverPlugin() : (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.DownloadSaver);
  if (native && window.Capacitor && (!window.Capacitor.isNativePlatform || window.Capacitor.isNativePlatform())) {
    try {
      const res = await native.save({
        name: safeName,
        data: contentStr,
        mime: mimeType
      });
      return res?.path || `Download/BabyCare/${safeName}`;
    } catch (nativeErr) {
      console.warn('Native DownloadSaver text fallback:', nativeErr);
    }
  }
  const blob = new Blob([contentStr], { type: `${mimeType};charset=utf-8` });
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = safeName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
  return safeName;
}

async function downloadReportFile() {
  const child = getActiveChild();
  if (!child) return;
  const fullHtml = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8"><title>${child.name} - ကျန်းမာရေးမှတ်တမ်း</title>
  <style>body{font-family:'Pyidaungsu',sans-serif;padding:20px;color:#1e293b}table{width:100%;border-collapse:collapse;margin:8px 0 16px;font-size:13px}th,td{border:1px solid #cbd5e1;padding:7px;text-align:left}th{background:#f1f5f9}</style>
  </head><body>${buildUnifiedDoctorReportHTML(child, unifiedReportDays)}</body></html>`;
  const savedPath = await triggerAndroidSafeDownload(fullHtml, 'text/html', `${child.name}-report-${getLocalDateStr()}.html`);
  showToast(`📄 အစီရင်ခံစာ HTML ဖိုင်ကို (${savedPath}) ထဲသို့ သိမ်းဆည်းပြီးပါပြီ`);
}

async function exportCSVReport() {
  const child = getActiveChild();
  if (!child) return;
  let rows = [['Category', 'Date/Time', 'Item/Type', 'Details']];
  (child.dailyLogs || []).forEach(d => rows.push(['Daily', d.time, d.type, d.detail || '']));
  (child.growthLogs || []).forEach(g => rows.push(['Growth', g.date, 'Measurement', `Weight:${g.weight || ''}kg Height:${g.height || ''}cm Head:${g.head || ''}cm`]));
  (child.healthLogs || []).forEach(h => rows.push(['Health', h.time, h.displayTemp || '', h.med || '']));
  (child.foodTrials || []).forEach(f => rows.push(['Food', f.date, f.name, `${f.reaction} ${f.note || ''}`]));
  (child.doctorVisits || []).forEach(v => rows.push(['DoctorVisit', v.date, v.docName || '', `${v.diag || ''} Followup:${v.followup || ''}`]));

  const csvContent = '\uFEFF' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const savedPath = await triggerAndroidSafeDownload(csvContent, 'text/csv', `${child.name}-records-${getLocalDateStr()}.csv`);
  showToast(`📊 Excel (.CSV) ဖိုင်ကို (${savedPath}) ထဲသို့ ထုတ်ယူပြီးပါပြီ`);
}

function copyReportText() {
  const child = getActiveChild();
  if (!child) return;
  const text = buildPlainSummaryText(child);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => alert('အစီရင်ခံစာ စာသားကို Copy ကူးပြီးပါပြီ။'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    alert('အစီရင်ခံစာ စာသားကို Copy ကူးပြီးပါပြီ။');
  }
}

// ===== Settings & Backup =====
function openSettings() {
  renderSnapshotUI();
  const _ab = document.getElementById('autoBackupToggle');
  if (_ab) _ab.checked = store.settings.autoBackup !== false;
  syncNotificationToneUI();
  applySettingsUI();
  applyV10DisplaySettings();
  document.getElementById('settingsModal').classList.add('open');
}
function closeSettings() {
  document.getElementById('settingsModal').classList.remove('open');
}

function toggleDarkMode() {
  store.settings.dark = document.getElementById('darkToggle').checked;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
  renderDaily();
}

function setWeightUnit(unit) {
  store.settings.weightUnit = unit;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
  updateDoseHint();
}
function setLengthUnit(unit) {
  store.settings.lengthUnit = unit;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
}


// ===== Baby Expense & Budget Tracker =====
function addExpenseLog() {
  const child = getActiveChild();
  if (!child) return;
  const category = document.getElementById('expCat').value;
  const amount = parseFloat(document.getElementById('expAmount').value);
  const date = document.getElementById('expDate').value || getLocalDateStr();
  const note = document.getElementById('expNote').value.trim();

  if (isNaN(amount) || amount <= 0) {
    alert('ကုန်ကျငွေ ပမာဏ မှန်ကန်စွာ ဖြည့်ပါ။');
    return;
  }
  child.expenseLogs = child.expenseLogs || [];
  child.expenseLogs.unshift({ id: 'exp_' + Date.now(), date, category, amount, note });
  saveStore();
  document.getElementById('expAmount').value = '';
  document.getElementById('expNote').value = '';
  renderExpenses();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
  showToast(`💰 အသုံးစရိတ် (${amount.toLocaleString()} ကျပ်) သိမ်းပြီးပါပြီ`);
}

function deleteExpenseLog(id) {
  if (!confirm('ဤအသုံးစရိတ် မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.expenseLogs = (child.expenseLogs || []).filter(e => e.id !== id);
  saveStore();
  renderExpenses();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}

function renderExpenses() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.expenseLogs || [];
  const thisMonth = getLocalDateStr().slice(0, 7);
  const monthLogs = logs.filter(e => e.date.startsWith(thisMonth));
  const monthTotal = monthLogs.reduce((s, e) => s + (e.amount || 0), 0);

  const badge = document.getElementById('monthlyExpenseBadge');
  if (badge) badge.textContent = `ဒီလ: ${monthTotal.toLocaleString()} ကျပ်`;

  const catTotals = {};
  monthLogs.forEach(e => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });
  const breakBox = document.getElementById('expenseBreakdownBox');
  if (breakBox) {
    const keys = Object.keys(catTotals);
    breakBox.innerHTML = keys.length === 0 ? '' : `<div class="expense-summary-pills">${keys.map(k => `<span class="exp-pill">${k}: ${catTotals[k].toLocaleString()} ကျပ်</span>`).join('')}</div>`;
  }

  const listEl = document.getElementById('expenseList');
  if (!listEl) return;
  listEl.innerHTML = logs.length === 0 ? '' : logs.slice(0, 15).map(e => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.86rem;">${e.category} · <span style="color:var(--primary);">${e.amount.toLocaleString()} ကျပ်</span></div>
        <div style="font-size:0.78rem; color:var(--muted);">${e.date}${e.note ? ' — ' + e.note : ''}</div>
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteExpenseLog('${e.id}')">ဖျက်</button>
    </div>`).join('');
}

// ===== .ICS Calendar Export for Vaccines & Doctor Follow-ups =====
function exportVaccinesToICS() {
  const child = getActiveChild();
  if (!child) return;
  let lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//YinthwayHmatTan//Myanmar BabyCare v5//MY',
    'CALSCALE:GREGORIAN'
  ];

  const formatICSDate = (dateStr) => dateStr.replace(/-/g, '');

  MYANMAR_VACCINES.forEach(v => {
    if (child.vaccinesDone[v.id]) return;
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const dt = formatICSDate(due);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${child.id}-${v.id}@yinthwayhmattan`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:💉 ${child.name} - ကာကွယ်ဆေးထိုးရန် (${v.ageLabel})`,
      `DESCRIPTION:${v.name} ထိုးရမည့်ရက်စွဲ ဖြစ်ပါသည်။`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:မနက်ဖြန် ကာကွယ်ဆေးထိုးရန် ရှိပါသည်',
      'END:VALARM',
      'END:VEVENT'
    );
  });

  (child.doctorVisits || []).forEach(doc => {
    if (!doc.followup) return;
    const dt = formatICSDate(doc.followup);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${doc.id}-followup@yinthwayhmattan`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:🩺 ${child.name} - ဆေးခန်းပြန်ပြရန် (${doc.docName || 'ဆေးခန်း'})`,
      `DESCRIPTION:${doc.diag || 'ဆရာဝန် ရက်ချိန်း'}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  triggerAndroidSafeDownload(lines.join('\r\n'), 'text/calendar', `${child.name}-vaccines-calendar.ics`);
  showToast('📅 ပြက္ခဒိန် (.ICS) ဖိုင် ထုတ်ပြီးပါပြီ! ဖွင့်ပြီး Calendar ထဲ Save ပါ');
}


// Deterministic 2D Matrix QR-style Encoder for Offline Visual Transfer

// ===== Pure-JS Standard QR Code Generator (Version 1-18, Error Correction L) =====
const QRGen = (function() {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Array(data.length + ecLen).fill(0);
    for (let i = 0; i < data.length; i++) res[i] = data[i];
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
      }
    }
    return res.slice(data.length);
  }

  const VERSIONS = [
    [1, 26, 7, 1, []], [2, 44, 10, 1, [6, 18]], [3, 70, 15, 1, [6, 22]],
    [4, 100, 20, 1, [6, 26]], [5, 134, 26, 1, [6, 30]], [6, 172, 18, 2, [6, 34]],
    [7, 196, 20, 2, [6, 22, 38]], [8, 242, 24, 2, [6, 24, 42]], [9, 292, 30, 2, [6, 26, 46]],
    [10, 346, 18, 4, [6, 28, 50]], [11, 404, 20, 4, [6, 30, 54]], [12, 466, 24, 4, [6, 32, 58]],
    [13, 532, 26, 4, [6, 34, 62]], [14, 581, 30, 4, [6, 26, 46, 66]], [15, 655, 22, 6, [6, 26, 48, 70]],
    [16, 733, 24, 6, [6, 26, 50, 74]], [17, 815, 28, 6, [6, 30, 54, 78]], [18, 901, 30, 6, [6, 30, 56, 82]]
  ];

  function encode(text) {
    const bytes = new TextEncoder().encode(text);
    let chosen = VERSIONS[VERSIONS.length - 1];
    for (const v of VERSIONS) {
      const dataCap = v[1] - v[2] * v[3];
      const headerBytes = v[0] <= 9 ? 2 : 3;
      if (bytes.length + headerBytes <= dataCap) { chosen = v; break; }
    }
    const [ver, totalCw, ecPerBlock, numBlocks, align] = chosen;
    const dataCap = totalCw - ecPerBlock * numBlocks;
    const maxBytes = dataCap - (ver <= 9 ? 2 : 3);
    const payload = bytes.slice(0, maxBytes);

    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(payload.length, ver <= 9 ? 8 : 16);
    for (const b of payload) pushBits(b, 8);
    pushBits(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCw.push(b);
    }
    const pads = [0xec, 0x11];
    let pIdx = 0;
    while (dataCw.length < dataCap) { dataCw.push(pads[pIdx % 2]); pIdx++; }

    const shortBlocks = numBlocks - (dataCap % numBlocks);
    const shortLen = Math.floor(dataCap / numBlocks);
    const blocks = [], ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < numBlocks; b++) {
      const bLen = shortLen + (b >= shortBlocks ? 1 : 0);
      const slice = dataCw.slice(offset, offset + bLen);
      offset += bLen;
      blocks.push(slice);
      ecBlocks.push(rsEncode(slice, ecPerBlock));
    }

    const finalCw = [];
    const maxBlockLen = shortLen + (shortBlocks < numBlocks ? 1 : 0);
    for (let i = 0; i < maxBlockLen; i++) {
      for (let b = 0; b < numBlocks; b++) if (i < blocks[b].length) finalCw.push(blocks[b][i]);
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < numBlocks; b++) finalCw.push(ecBlocks[b][i]);
    }

    const size = ver * 4 + 17;
    const mod = Array.from({ length: size }, () => new Int8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const setFunc = (r, c, dark) => {
      if (r >= 0 && r < size && c >= 0 && c < size) { mod[r][c] = dark ? 1 : -1; isFunc[r][c] = 1; }
    };
    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          setFunc(r0 + dr, c0 + dc, inOuter && (onBorder || inInner));
        }
      }
    };
    drawFinder(0, 0); drawFinder(0, size - 7); drawFinder(size - 7, 0);
    for (let i = 0; i < align.length; i++) {
      for (let j = 0; j < align.length; j++) {
        const r = align[i], c = align[j];
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) setFunc(r + dr, c + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
        }
      }
    }
    for (let i = 8; i < size - 8; i++) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }
    setFunc(size - 8, 8, true);
    for (let i = 0; i < 9; i++) { if (!isFunc[8][i]) setFunc(8, i, false); if (!isFunc[i][8]) setFunc(i, 8, false); }
    for (let i = 0; i < 8; i++) { if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false); if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false); }
    if (ver >= 7) {
      let rem = ver;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
      const vBits = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >> i) & 1) === 1;
        const r = Math.floor(i / 3), c = size - 11 + (i % 3);
        setFunc(r, c, bit); setFunc(c, r, bit);
      }
    }
    const allBits = [];
    for (const cw of finalCw) for (let b = 7; b >= 0; b--) allBits.push((cw >> b) & 1);
    let bitIdx = 0, upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunc[r][c]) {
            const rawBit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
            mod[r][c] = (rawBit ^ (((r + c) % 2 === 0) ? 1 : 0)) ? 1 : -1;
          }
        }
      }
      upward = !upward;
    }
    const fmt = 0x77c4;
    for (let i = 0; i <= 5; i++) setFunc(8, i, ((fmt >> i) & 1) === 1);
    setFunc(8, 7, ((fmt >> 6) & 1) === 1); setFunc(8, 8, ((fmt >> 7) & 1) === 1); setFunc(7, 8, ((fmt >> 8) & 1) === 1);
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((fmt >> i) & 1) === 1);
    for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, ((fmt >> i) & 1) === 1);
    for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, ((fmt >> i) & 1) === 1);
    return { size, mod };
  }
  return { encode };
})();


// ===== Bilingual MY / EN Dictionary & Language Switcher (v10.0) =====
const I18N_DICT = {
  my: {
    appTitle: '👶 ရင်သွေးမှတ်တမ်း',
    btnSearch: '🔍 ရှာရန်',
    btnGuide: '📚 လမ်းညွှန်',
    btnAddChild: '+ ကလေး',
    btnReport: '📄 အစီရင်ခံစာ',
    navDaily: 'နေ့စဉ်မှတ်',
    navVaccines: 'ကာကွယ်ဆေး',
    navGrowth: 'ကြီးထွားမှု',
    navMilestones: 'ဖွံ့ဖြိုးမှု',
    navHealth: 'ကျန်းမာရေး',
    parentNoteTitle: '📌 မိဘအချင်းချင်း မှာကြားချက် (Parent Shift Note)',
    btnShareStatus: '📤 အခြေအနေပို့မည်',
    btnSave: 'သိမ်းမည်',
    twinBatchLabel: '👯 အမြွှာ / ကလေးအားလုံးအတွက် တစ်ပြိုင်နက် မှတ်တမ်းသွင်းမည် (Twin Batch Mode)',
    formulaCalcTitle: '🍼 နို့မှုန့်ဖျော်စပ်မှု တွက်ချက်စက် & မိခင်နို့လက်ကျန်',
    lblTargetWater: 'တိုက်လိုသည့် ရေပမာဏ (ml)',
    lblScoopRatio: '၁ ဇွန်းလျှင် ရေအချိုး',
    bmStashTitle: '🧊 ညှစ်သိမ်းထားသော မိခင်နို့ရည် လက်ကျန် (Breastmilk Stash)',
    safetyCheckTitle: '🛡️ အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးမှု',
    symptomCheckerTitle: '🩺 လက္ခဏာ အမြန်စစ်ဆေးလမ်းညွှန် (Symptom & Poop Color Guide)',
    lblDarkMode: '🌙 အမှောင်မုဒ် (Dark Mode)',
    lblRedMode: '🔴 ညသန်းခေါင် အနီရောင်အလင်းမုဒ် (Red-Light Mode)',
    lblFontSize: '🔠 စာလုံးအရွယ်အစား (Font Size)',
    lblLanguage: '🌐 ဘာသာစကား (Language)',
    btnClose: 'ပိတ်မည်'
  },
  en: {
    appTitle: '👶 BabyCare Tracker',
    btnSearch: '🔍 Search',
    btnGuide: '📚 Care Guide',
    btnAddChild: '+ Child',
    btnReport: '📄 Report',
    navDaily: 'Daily Log',
    navVaccines: 'Vaccines',
    navGrowth: 'Growth',
    navMilestones: 'Milestones',
    navHealth: 'Health',
    parentNoteTitle: '📌 Parent Shift Handover Note',
    btnShareStatus: '📤 Share Status',
    btnSave: 'Save',
    twinBatchLabel: '👯 Log simultaneously for all children / twins (Batch Mode)',
    formulaCalcTitle: '🍼 Formula Mixing Calculator & Breastmilk Stash',
    lblTargetWater: 'Target Water Amount (ml)',
    lblScoopRatio: 'Water-to-Scoop Ratio',
    bmStashTitle: '🧊 Expressed Breastmilk Stash Inventory',
    safetyCheckTitle: '🛡️ Home Baby-Proofing Safety Checklist',
    symptomCheckerTitle: '🩺 Symptom & Baby Poop Color Guide',
    lblDarkMode: '🌙 Dark Mode',
    lblRedMode: '🔴 Midnight Red-Light Night Mode',
    lblFontSize: '🔠 Font Size',
    lblLanguage: '🌐 Language',
    btnClose: 'Close'
  }
};

function setAppLanguage(lang) {
  store.settings.lang = lang;
  saveStore();
  applyLanguageUI();
  renderAll();
  showToast(lang === 'en' ? '🌐 Switched to English' : '🌐 မြန်မာဘာသာသို့ ပြောင်းလဲပြီးပါပြီ');
}

function toggleAppLanguage() {
  const next = (store.settings?.lang === 'en') ? 'my' : 'en';
  setAppLanguage(next);
}

function applyLanguageUI() {
  const lang = store.settings?.lang || 'my';
  const dict = I18N_DICT[lang] || I18N_DICT.my;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const topBtn = document.getElementById('langSwitchBtn');
  if (topBtn) topBtn.textContent = lang === 'en' ? '🌐 မြန်မာ' : '🌐 EN';
  document.getElementById('langMyBtn')?.classList.toggle('active', lang === 'my');
  document.getElementById('langEnBtn')?.classList.toggle('active', lang === 'en');
  applyDeepBilingualDOM(lang);
}

function toggleRedNightMode() {
  store.settings.redNight = document.getElementById('redNightToggle').checked;
  if (store.settings.redNight) {
    store.settings.dark = false;
  }
  saveStore();
  applyV10DisplaySettings();
}

function setAppFontSize(sz) {
  store.settings.fontSize = sz;
  saveStore();
  applyV10DisplaySettings();
}

function applyV10DisplaySettings() {
  const isRed = !!store.settings?.redNight;
  document.body.classList.toggle('red-night', isRed);
  if (isRed) document.body.classList.remove('dark');
  const redTog = document.getElementById('redNightToggle');
  if (redTog) redTog.checked = isRed;

  const isLarge = store.settings?.fontSize === 'large';
  document.documentElement.classList.toggle('font-large', isLarge);
  document.getElementById('fontNormalBtn')?.classList.toggle('active', !isLarge);
  document.getElementById('fontLargeBtn')?.classList.toggle('active', isLarge);
  applyLanguageUI();
}




function calculateFormulaScoops() {
  const water = parseFloat(document.getElementById('calcWaterMl')?.value) || 0;
  const ratio = parseFloat(document.getElementById('calcScoopRatio')?.value) || 30;
  const scoops = +(water / ratio).toFixed(2);
  const resEl = document.getElementById('formulaCalcResult');
  if (resEl) {
    resEl.textContent = `🥄 နို့မှုန့် ${scoops} ဇွန်း တိတိ ခပ်ထည့်ပါ (ရေ ${water} ml အတွက်)`;
  }
}




const BABY_SAFETY_ITEMS = [
  { id: 'sf_outlet', text: '🔌 လျှပ်စစ်ပလပ်ပေါက်များတွင် ဘေးကင်းရေးအဖုံး (Outlet Covers) တပ်ဆင်ပြီး', textEn: '🔌 Electrical outlet covers installed on all accessible sockets' },
  { id: 'sf_corner', text: '🪑 စားပွဲနှင့် ဗီရိုထောင့်ချွန်များတွင် အကာအရံ (Corner Guards) တပ်ဆင်ပြီး', textEn: '🪑 Soft corner guards attached to sharp tables and cabinets' },
  { id: 'sf_meds', text: '💊 ဆေးဝါးများနှင့် ဓာတုသန့်ရှင်းရေးဆေးရည်များကို အမြင့်/သော့ခတ် သိမ်းဆည်းပြီး', textEn: '💊 Medicines and household cleaners locked away out of reach' },
  { id: 'sf_small', text: '🪙 ကြမ်းပြင်ပေါ်တွင် ငွေအကြွေစေ့၊ ဓာတ်ခဲအသေးနှင့် မျိုချနိုင်သောအရာများ မရှိစေရန် ရှင်းလင်းပြီး', textEn: '🪙 Floors cleared of coins, button batteries, and choking hazards' },
  { id: 'sf_crib', text: '🛏️ ကလေးအိပ်ရာထဲတွင် ခေါင်းအုံးအထူ၊ စောင်အပိုနှင့် အရုပ်အပျော့များ ဖယ်ရှားပြီး', textEn: '🛏️ Crib kept clear of thick pillows, loose blankets, and plush toys' },
  { id: 'sf_water', text: '🪣 ရေချိုးခန်းနှင့် ရေပုံးများကို အဖုံးပိတ်ထားပြီး ကလေးတစ်ဦးတည်း မဝင်နိုင်အောင် ကာကွယ်ပြီး', textEn: '🪣 Bathroom doors shut and water buckets/tubs covered or emptied' },
  { id: 'sf_stairs', text: '🚪 လှေကားထိပ်နှင့် မီးဖိုချောင်အဝင်တွင် ဘေးကင်းရေးတံခါး (Safety Gate) တပ်ဆင်ပြီး', textEn: '🚪 Safety gates secured at staircases and kitchen entrances' },
  { id: 'sf_cord', text: '🪢 လိုက်ကာကြိုးနှင့် အားသွင်းကြိုးရှည်များ ကလေးလက်လှမ်းမမီအောင် စုစည်းထားပြီး', textEn: '🪢 Blind cords and charging cables tied up out of baby’s reach' }
];

function toggleSafetyItem(id) {
  store.safetyChecklist = store.safetyChecklist || {};
  store.safetyChecklist[id] = !store.safetyChecklist[id];
  saveStore();
  renderSafetyChecklist();
}

function renderSafetyChecklist() {
  const box = document.getElementById('safetyChecklistContainer');
  if (!box) return;
  const checkedMap = store.safetyChecklist || {};
  const doneCount = BABY_SAFETY_ITEMS.filter(i => checkedMap[i.id]).length;
  const badge = document.getElementById('safetyScoreBadge');
  if (badge) badge.textContent = `${doneCount}/${BABY_SAFETY_ITEMS.length}`;

  box.innerHTML = BABY_SAFETY_ITEMS.map(item => `
    <label style="display:flex; align-items:flex-start; gap:8px; padding:7px 0; border-bottom:1px solid var(--border); font-size:0.83rem; cursor:pointer;">
      <input type="checkbox" ${checkedMap[item.id] ? 'checked' : ''} onchange="toggleSafetyItem('${item.id}')" style="margin-top:3px;" />
      <span style="${checkedMap[item.id] ? 'text-decoration:line-through; color:var(--muted);' : ''}">${(store.settings?.lang === 'en' ? item.textEn : item.text)}</span>
    </label>
  `).join('');
}

function evaluateSymptomGuide() {
  const symp = document.getElementById('sympType')?.value || 'fever';
  const sev = document.getElementById('sympSeverity')?.value || 'mild';
  const box = document.getElementById('symptomAdviceBox');
  if (!box) return;
  const isEn = store.settings?.lang === 'en';

  if (sev === 'severe') {
    box.className = 'alert-red';
    box.innerHTML = isEn
      ? '<strong>🚨 Seek Immediate Hospital/Emergency Care:</strong> Rapid breathing, extreme lethargy/hard to wake, or no wet diaper for 6+ hours are red-flag emergency signs.'
      : '<strong>🚨 အရေးပေါ် ဆေးရုံ/ဆေးခန်း အမြန်ပြသပါ:</strong> အသက်ရှူမြန်ခြင်း၊ မှိန်းလွန်းခြင်း သို့မဟုတ် ၆ နာရီအတွင်း ဆီးမသွားခြင်းသည် အန္တရာယ်လက္ခဏာ ဖြစ်ပါသည်။';
    return;
  }
  const adviceMap = {
    fever: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Monitor at Home:</strong> Dress in light clothing and offer frequent breastmilk/fluids. If temp exceeds 100.4°F (38°C), doctor-approved Paracetamol may be given. (Seek immediate care if under 3 months old.)'
        : '✅ <strong>အိမ်တွင် စောင့်ကြည့်နိုင်သည်:</strong> အဝတ်ပါးပါးဝတ်ပေးပါ၊ ရေ/နို့ များများတိုက်ပါ။ 100.4°F (38°C) ကျော်ပါက ဆရာဝန်ညွှန်ကြားသည့် ပါရာစီတမော တိုက်နိုင်ပါသည်။ (၃ လအောက် ကိုယ်ပူပါက ချက်ချင်းဆေးခန်းပြပါ)')
      : (isEn
        ? '⚠️ <strong>Consult a Pediatrician:</strong> Persistent fever lasting over 24 hours should be evaluated by a doctor.'
        : '⚠️ <strong>ဆေးခန်းပြသရန် အကြံပြုသည်:</strong> အဖျား ၂၄ နာရီကျော် ဆက်တိုက်ရှိနေပါက ဆရာဝန်နှင့် ပြသစစ်ဆေးပါ။'),
    diarrhea: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Give Oral Rehydration Salts (ORS):</strong> Offer ORS solution and frequent breastmilk after every loose stool.'
        : '✅ <strong>ဓာတ်ဆားရည် (ORS) တိုက်ပါ:</strong> ဝမ်းတစ်ကြိမ်သွားတိုင်း ORS ဓာတ်ဆားရည်နှင့် မိခင်နို့ ဖြည့်တိုက်ပါ။')
      : (isEn
        ? '⚠️ <strong>See a Doctor Promptly:</strong> Blood/mucus in stool or signs of dehydration (dry lips, crying without tears) require urgent medical care.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> ဝမ်းထဲ သွေး/အချွဲပါခြင်း သို့မဟုတ် နှုတ်ခမ်းခြောက် ရေဓာတ်ခန်းခြောက်လာပါက အမြန်ပြသပါ။'),
    cough: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Clear Nasal Passages:</strong> Use sterile saline nasal drops and gentle suction. (Never give honey to babies under 1 year old.)'
        : '✅ <strong>နှာခေါင်းသန့်ရှင်းပေးပါ:</strong> Normal Saline နှာခေါင်းအစက်ချဆေး သုံးပေးပါ။ (၁ နှစ်အောက် ပျားရည် လုံးဝမတိုက်ရပါ)')
      : (isEn
        ? '⚠️ <strong>See a Doctor:</strong> Chest retractions (ribs pulling in while breathing) or wheezing require medical evaluation.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> ချောင်းဆိုးရင်း ရင်ဘတ်ချိုင့်ဝင်အောင် ရှူပါက ဆရာဝန်ပြပါ။'),
    vomit: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Small, Frequent Feeds:</strong> Offer smaller amounts of milk/fluids more frequently rather than large feeds.'
        : '✅ <strong>နည်းနည်းချင်း မကြာခဏ တိုက်ပါ:</strong> နို့ကို တစ်ခါတည်း အများကြီးမတိုက်ဘဲ နည်းနည်းချင်းစီ အကြိမ်ရေခွဲတိုက်ပါ။')
      : (isEn
        ? '⚠️ <strong>Seek Medical Care:</strong> Green/bilious vomiting or inability to keep any fluids down requires immediate attention.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> အစိမ်းရောင်/အဝါရင့်ရောင် အန်ခြင်း သို့မဟုတ် ရေလုံးဝမဝင်ခြင်း ဖြစ်ပါက အမြန်ပြသပါ။')
  };
  box.className = sev === 'mild' ? 'alert-green' : 'alert-red';
  box.innerHTML = adviceMap[symp] || '';
}

function showPoopGuide(color) {
  const box = document.getElementById('poopColorAdviceBox');
  if (!box) return;
  const isEn = store.settings?.lang === 'en';
  const info = {
    yellow: isEn
      ? '<div class="alert-green"><strong>🟡 Mustard Yellow (Normal):</strong> Healthy, standard stool color for breastfed and formula-fed babies.</div>'
      : '<div class="alert-green"><strong>🟡 အဝါရောင် (ပုံမှန်):</strong> မိခင်နို့နှင့် ဖော်မြူလာနို့စို့ကလေးများတွင် အဖြစ်များဆုံး ကျန်းမာရေးကောင်းမွန်သည့် ဝမ်းအရောင် ဖြစ်ပါသည်။</div>',
    green: isEn
      ? '<div class="alert-green"><strong>🟢 Green (Usually Normal):</strong> Commonly caused by iron-fortified formula or high foremilk intake.</div>'
      : '<div class="alert-green"><strong>🟢 အစိမ်းရောင် (ပုံမှန်ဖြစ်တတ်သည်):</strong> သံဓာတ်ပါသော နို့မှုန့်သောက်ခြင်း သို့မဟုတ် ရှေ့နို့ (Foremilk) အသောက်များခြင်းကြောင့် ဖြစ်တတ်ပါသည်။</div>',
    black: isEn
      ? '<div class="alert-red"><strong>⚫ Black:</strong> Normal in the first 2–3 days after birth (Meconium), but if seen later, consult a doctor.</div>'
      : '<div class="alert-red"><strong>⚫ အနက်ရောင်:</strong> မွေးပြီး ပထမ ၂–၃ ရက်အတွင်း ငယ်ချေး (Meconium) ဖြစ်ပါက ပုံမှန်ဖြစ်သော်လည်း နောက်ပိုင်းရက်များတွင် အနက်ရောင်သွားပါက ဆရာဝန်ပြသပါ။</div>',
    pale: isEn
      ? '<div class="alert-red"><strong>⚪ Pale / Chalky White (Warning):</strong> May indicate a liver or bile duct issue—take a photo and see a pediatrician urgently.</div>'
      : '<div class="alert-red"><strong>⚪ အဖြူဖျော့ / မြေဖြူရောင် (အရေးကြီး):</strong> သည်းခြေလမ်းကြောင်းဆိုင်ရာ ပြဿနာ ဖြစ်နိုင်သောကြောင့် ဓာတ်ပုံရိုက်ပြီး ကလေးအထူးကုဆရာဝန်ထံ အမြန်ပြသပါ။</div>',
    red: isEn
      ? '<div class="alert-red"><strong>🔴 Red / Bloody (Warning):</strong> Could indicate intestinal irritation or cow’s milk protein allergy—seek medical evaluation promptly.</div>'
      : '<div class="alert-red"><strong>🔴 အနီရောင် / သွေးပါခြင်း (အရေးကြီး):</strong> အူလမ်းကြောင်း ထိခိုက်ခြင်း သို့မဟုတ် နို့ဓာတ်မတည့်ခြင်း ဖြစ်နိုင်သဖြင့် ဆေးရုံ/ဆေးခန်း အမြန်ပြသပါ။</div>'
  };
  box.innerHTML = info[color] || '';
}

function startAntibioticCourse() {
  const name = document.getElementById('abxName')?.value.trim();
  const days = parseInt(document.getElementById('abxDays')?.value, 10) || 5;
  if (!name) {
    alert('ပိုးသတ်ဆေး အမည် ဖြည့်ပါ။');
    return;
  }
  const child = getActiveChild();
  if (!child) return;
  child.abxCourses = child.abxCourses || [];
  child.abxCourses.unshift({
    id: 'abx_' + Date.now(),
    name,
    days,
    startDate: getLocalDateStr(),
    checkedDays: {}
  });
  saveStore();
  document.getElementById('abxName').value = '';
  renderAntibioticCourses();
  showToast('💊 ပိုးသတ်ဆေး သင်တန်းစာရင်း စတင်ပြီးပါပြီ');
}

function toggleAbxDay(courseId, dayNum) {
  const child = getActiveChild();
  if (!child) return;
  const course = (child.abxCourses || []).find(c => c.id === courseId);
  if (!course) return;
  course.checkedDays[dayNum] = !course.checkedDays[dayNum];
  saveStore();
  renderAntibioticCourses();
}

function deleteAbxCourse(courseId) {
  const child = getActiveChild();
  if (!child) return;
  child.abxCourses = (child.abxCourses || []).filter(c => c.id !== courseId);
  saveStore();
  renderAntibioticCourses();
}

function renderAntibioticCourses() {
  const child = getActiveChild();
  const box = document.getElementById('abxCourseContainer');
  if (!box || !child) return;
  const courses = child.abxCourses || [];
  box.innerHTML = courses.length === 0 ? '' : courses.map(c => {
    const doneCount = Object.values(c.checkedDays || {}).filter(Boolean).length;
    let btns = '';
    for (let d = 1; d <= c.days; d++) {
      const ok = !!(c.checkedDays && c.checkedDays[d]);
      btns += `<button type="button" class="btn-sm" style="background:${ok ? 'var(--success)' : 'var(--bg)'}; color:${ok ? 'white' : 'var(--text)'}; border:1px solid var(--border);" onclick="toggleAbxDay('${c.id}', ${d})">Day ${d} ${ok ? '✓' : ''}</button>`;
    }
    return `
      <div class="list-item" style="flex-direction:column; gap:6px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-weight:700; font-size:0.86rem;">💊 ${c.name} (${doneCount}/${c.days} ရက်)</div>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteAbxCourse('${c.id}')">ဖျက်</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:5px;">${btns}</div>
      </div>`;
  }).join('');
}

function loadSampleDemoData() {
  if (!confirm('နမူနာ ကလေးမှတ်တမ်း (Demo Data) ထည့်သွင်းစမ်းသပ်မည်လား?')) return;
  const dobDate = new Date();
  dobDate.setMonth(dobDate.getMonth() - 4);
  const dobStr = getLocalDateStr(dobDate);
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  const demoChild = {
    id: 'demo_' + Date.now(),
    isDemo: true,
    name: 'မောင်မင်းခန့် (Demo)',
    dob: dobStr,
    gender: 'boy',
    blood: 'O+',
    allergy: 'မရှိပါ',
    photo: null,
    vaccinesDone: { v_birth_bcg: true, v_birth_hepb: true, v_2m_penta: true, v_2m_opv: true },
    dailyLogs: [
      { id: 'dl_1', type: 'နို့ဘူးတိုက်', time: nowStr, detail: '120 ml', bottleMl: 120, sleepMin: 0 },
      { id: 'dl_2', type: 'အိပ်ချိန်', time: nowStr, detail: 'ကြာချိန် - 95 မိနစ်', sleepMin: 95, bottleMl: 0 },
      { id: 'dl_3', type: 'ဆီး/ဝမ်း', time: nowStr, detail: 'ဆီး (Wet)', sleepMin: 0, bottleMl: 0 }
    ],
    growthLogs: [
      { id: 'gr_1', date: dobStr, weight: 3.3, height: 50.0, head: 34.5 },
      { id: 'gr_2', date: getLocalDateStr(), weight: 6.9, height: 63.8, head: 41.5 }
    ],
    milestonesDone: { ms_1: true, ms_2: true, ms_3: true },
    teethErupted: {},
    stockItems: [{ id: 'st_1', name: 'Merries Diaper (M)', qty: 32, minQty: 10 }],
    foodTrials: [],
    doctorVisits: [],
    jaundiceLogs: [],
    memoryNotes: [{ id: 'mem_1', date: getLocalDateStr(), note: 'ပထမဆုံး အသံထွက်ရယ်မောပြီ 😊' }],
    healthLogs: [{ id: 'hl_1', time: nowStr, temp: 98.4, tempC: 36.9, symptom: 'ပုံမှန်စစ်ဆေး', med: '', dose: '', cooldownHrs: 0 }],
    expenseLogs: [{ id: 'ex_1', date: getLocalDateStr(), category: '🧷 ဒိုက်ပါ / အသုံးအဆောင်', amount: 28000, note: 'Merries M 1ထုပ်' }]
  };
  store.children.push(demoChild);
  store.activeChildId = demoChild.id;
  saveStore();
  closeSettings();
  renderAll();
  showToast('🧪 နမူနာဒေတာ ထည့်သွင်းပြီးပါပြီ');
}


// ===== Full Bilingual MY <-> EN Translation Map (v10.1) =====
const MY_TO_EN_PHRASES = {
  '👶 ရင်သွေးမှတ်တမ်း': '👶 BabyCare Tracker',
  '🔍 ရှာရန်': '🔍 Search',
  '📚 လမ်းညွှန်': '📚 Guide',
  '+ ကလေး': '+ Child',
  '📄 အစီရင်ခံစာ': '📄 Report',
  'နေ့စဉ်မှတ်': 'Daily Log',
  'ကာကွယ်ဆေး': 'Vaccines',
  'ကြီးထွားမှု': 'Growth',
  'ဖွံ့ဖြိုးမှု': 'Milestones',
  'ကျန်းမာရေး': 'Health',
  '⚡ အမြန်မှတ်တမ်း (One-Tap Quick Log)': '⚡ One-Tap Quick Log',
  'နို့တိုက်ပြီး': 'Fed Milk',
  'ဆီးသွားပြီ': 'Pee (Wet)',
  'ဝမ်းသွားပြီ': 'Poop (Dirty)',
  'အိပ်ပျော်ပြီ': 'Sleep Start',
  'အိပ်ရာနိုးပြီ': 'Woke Up',
  '✨ ဒီနေ့ အကျဉ်းချုပ် & ရေဓာတ်ပန်းတိုင်': '✨ Today Summary & Hydration Goal',
  '🍼 နို့တိုက်အကြိမ်': '🍼 Milk Feeds',
  '😴 အိပ်ချိန်စုစုပေါင်း': '😴 Total Sleep',
  '🧷 ဆီး / ဝမ်း': '🧷 Pee & Poop',
  '🥣 ဖြည့်စွက်စာ': '🥣 Solid Foods',
  'ဒီနေ့ ကျွေးပြီး': 'Fed Today',
  '📊 ၂၄ နာရီ အချိန်ဇယားကွက် (24h Timeline)': '📊 24-Hour Visual Timeline',
  '🩷နို့ · 💜အိပ် · 💛ဆီး/ဝမ်း': '🩷Feed · 💜Sleep · 💛Diaper',
  '➕ နေ့စဉ် မှတ်တမ်းသစ် ထည့်ရန်': '➕ Add New Daily Log',
  'အမျိုးအစား': 'Activity Type',
  'အချိန်': 'Date & Time',
  'မှတ်ချက် / ပမာဏ': 'Notes / Amount',
  'ထပ်ဆောင်း မှတ်ချက်': 'Additional Notes',
  'အသေးစိတ်': 'Details',
  'မှတ်တမ်းသိမ်းမည်': 'Save Log',
  '📋 နေ့စဉ် မှတ်တမ်းဟောင်းများ': '📋 Past Daily Logs',
  'နေ့စဉ် မှတ်တမ်း မရှိသေးပါ': 'No daily logs recorded yet',
  '🤱 မိခင်နို့တိုက်': '🤱 Breastfeeding',
  '🍼 နို့ဘူးတိုက်': '🍼 Bottle Feeding',
  '🧴 မိခင်နို့ညှစ်': '🧴 Breast Pumping',
  '🥣 ဖြည့်စွက်စာကျွေး': '🥣 Solid Food',
  '😴 အိပ်ချိန်မှတ်တမ်း': '😴 Sleep Log',
  '☀️ အိပ်ရာနိုးထချိန်': '☀️ Wake Up Time',
  '🧷 ဆီး / ဝမ်း အခြေအနေ': '🧷 Diaper (Pee / Poop)',
  '🤸 Tummy Time လေ့ကျင့်': '🤸 Tummy Time',
  'ဘယ်ဘက် (Left)': 'Left Side',
  'ညာဘက် (Right)': 'Right Side',
  'နှစ်ဖက်လုံး (Both)': 'Both Sides',
  'ဘယ်ဘက်ရင်သား': 'Left Breast',
  'ညာဘက်ရင်သား': 'Right Breast',
  'ရင်သားနှစ်ဖက်လုံး': 'Both Breasts',
  'ဆီး (Wet)': 'Pee (Wet)',
  'ဝမ်း (Dirty)': 'Poop (Dirty)',
  'ဆီး + ဝမ်း (Both)': 'Pee + Poop (Both)',
  '🧊 ညှစ်သိမ်းထားသော မိခင်နို့ရည် လက်ကျန် (Breastmilk Stash)': '🧊 Expressed Breastmilk Stash Inventory',
  'သိမ်းဆည်းသည့်နေရာ': 'Storage Location',
  'ပမာဏ (ml)': 'Volume (ml)',
  '+ နို့ရည်လက်ကျန် ထည့်မည်': '+ Add Milk Stash',
  '🛒 ကလေးအသုံးအဆောင် ဝယ်ယူရန်စာရင်း & ကုန်ကျစရိတ်': '🛒 Baby Shopping List & Budget Calculator',
  '📤 ပို့မည်': '📤 Share',
  'ပစ္စည်းအမည်': 'Item Name',
  'ခန့်မှန်းစျေးနှုန်း': 'Estimated Price',
  '+ ဝယ်ယူရန်စာရင်း ထည့်မည်': '+ Add to Shopping List',
  '🎒 အသုံးအဆောင် ပစ္စည်းလက်ကျန် (Diaper & Milk Stock)': '🎒 Baby Supplies & Diaper Inventory',
  'လက်ကျန်အရေအတွက်': 'Remaining Qty',
  'သတိပေးမည့် အနည်းဆုံးအရေအတွက်': 'Low-Stock Alert Threshold',
  'လက်ကျန်စာရင်း ထည့်မည်': 'Save Supply Stock',
  '💰 ကလေးအသုံးစရိတ် မှတ်တမ်း (Expense Tracker)': '💰 Baby Expense Tracker',
  'အမျိုးအစား ရွေးပါ': 'Category',
  'ကုန်ကျငွေ (ကျပ်)': 'Amount (MMK)',
  'အသုံးစရိတ် သိမ်းမည်': 'Save Expense',
  '📅 လစဉ် မှတ်တမ်းပြက္ခဒိန် (Monthly Log Calendar)': '📅 Monthly Log Calendar',
  '🔵 နေ့စဉ်မှတ်တမ်း': '🔵 Daily Logs',
  '🔴 အဖျား/ဆေးခန်း': '🔴 Fever/Clinic',
  '🟢 ကြီးထွားမှု': '🟢 Growth',
  '👶👶 အမွှာပူး / မွေးချင်း အမြန်ပြောင်းခလုတ် (Quick Child Switcher)': '👶👶 Twin / Sibling Quick Child Switcher',
  '💉 မြန်မာနိုင်ငံ ကာကွယ်ဆေးထိုး အစီအစဉ်': '💉 Myanmar Immunization Schedule',
  '🩺 ဆရာဝန်ပြ 7 / 30 ရက်စာ အစီရင်ခံစာ & PDF': '🩺 Doctor 7 / 30-Day Clinical Summary & PDF',
  '+ အပိုကာကွယ်ဆေး ထပ်တိုးမည် (JSON)': '+ Add Custom Vaccine',
  'ထိုးပြီးပါပြီ': 'Completed',
  'မထိုးရသေးပါ': 'Upcoming / Due',
  '📏 ကြီးထွားမှု အသစ်ထည့်ရန်': '📏 Add New Growth Measurement',
  'ရက်စွဲ': 'Date',
  'ကိုယ်အလေးချိန်': 'Weight',
  'အရပ်အမြင့်': 'Height / Length',
  'ဦးခေါင်းလုံးပတ်': 'Head Circumference',
  'တိုင်းတာမှု သိမ်းမည်': 'Save Measurement',
  '📊 WHO စံနှုန်း နှိုင်းယှဉ်ချက် & ကြီးထွားမှု ဂရပ်': '📊 WHO Growth Comparison & Chart',
  '👯 ကလေးများ ကြီးထွားမှု & နေ့စဉ်လုပ်ငန်းဆောင်တာ နှိုင်းယှဉ်ဇယား': '👯 Children Growth & Daily Routine Comparison',
  '🗓️ လွန်ခဲ့သော ၇ ရက်အပေါ် အခြေခံသည့် စမတ် နေ့စဉ်အချိန်ဇယား (Smart Routine)': '🗓️ Smart Daily Routine (Based on Last 7 Days)',
  '📋 တိုင်းတာမှု မှတ်တမ်းဟောင်းများ': '📋 Past Growth Measurements',
  '🧷 ဒိုက်ပါ & အဝတ်အစား ဆိုဒ် ခန့်မှန်းစက် (Smart Size Predictor)': '🧷 Smart Diaper & Clothes Size Predictor',
  '📸 လစဉ် မှတ်တမ်းဓာတ်ပုံ ကတ်ပြား (Monthly Milestone Card)': '📸 Monthly Milestone Photo Card Generator',
  '🌟 အသက်အရွယ်အလိုက် ဖွံ့ဖြိုးမှု မှတ်တိုင်များ (Milestones)': '🌟 Developmental Milestones by Age',
  '🧠 အသက်အရွယ်အလိုက် ဦးနှောက်ဖွံ့ဖြိုးမှု လေ့ကျင့်ခန်းများ': '🧠 Age-Based Brain Stimulation Activities',
  '🦷 ကလေးငယ်သွား ပေါက်ရောက်မှု ဇယား (Primary Teeth Chart)': '🦷 Baby Primary Teeth Eruption Chart',
  '🥣 ဖြည့်စွက်စာ စမ်းသပ်ကျွေးမှု မှတ်တမ်း (Solid Food & Allergy Tracker)': '🥣 Solid Food & Allergy Introduction Tracker',
  '🥣 ဖြည့်စွက်စာ မီနူး & 🎧 အိပ်ရာဝင် ပုံပြင်ရှည် စာကြည့်တိုက်': '🥣 Baby Food Recipes & 🎧 Bedtime Audio Storybook',
  '🥣 ဖြည့်စွက်စာ မီနူး': '🥣 Baby Food Recipes',
  '🎧 ပုံပြင်ရှည် (အသံစနစ်)': '🎧 Audio Stories',
  '🛡️ အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးမှု': '🛡️ Home Baby-Proofing Safety Checklist',
  '📔 အမှတ်တရ မှတ်စုစာအုပ် (Memory Journal)': '📔 Baby Memory & First Words Journal',
  'အမှတ်တရ သိမ်းမည်': 'Save Memory',
  '🚽 အိမ်သာတက် လေ့ကျင့်မှု မှတ်တမ်း (Potty Training)': '🚽 Potty Training Tracker',
  '🧩 စကားပြော & အာရုံကြောဖွံ့ဖြိုးမှု အစောပိုင်း စစ်ဆေးစက် (Early Screening)': '🧩 Early Speech & M-CHAT Developmental Screening',
  '💌 နှစ်ပတ်လည် မွေးနေ့ အမှတ်တရ စာလွှာ (Birthday Time Capsule)': '💌 Annual Birthday Time Capsule Letter',
  '📖 မိခင်နို့တိုက်ကျွေးမှု & ကလေးပြုစုနည်း လမ်းညွှန်': '📖 Breastfeeding & Newborn Care Guide',
  '🩺 ကိုယ်အပူချိန် နှင့် ဆေးတိုက်မှတ်တမ်း': '🩺 Fever & Medication Log',
  'ဆေးအမည်': 'Medication Name',
  'ကျန်းမာရေးမှတ်တမ်း သိမ်းမည်': 'Save Health Log',
  '👩‍🍼 မိခင်ကျန်းမာရေး နှင့် ရေသောက်မှတ်တမ်း (Postpartum Mom Care)': '👩‍🍼 Postpartum Mom Care & Hydration',
  '🧠 မီးဖွားပြီး မိခင် စိတ်ကျန်းမာရေး စစ်ဆေးလွှာ (EPDS 10-Item Screener)': '🧠 Postpartum Maternal Wellbeing Screener (EPDS)',
  '🏥 ဆရာဝန်ပြသမှု နှင့် ရက်ချိန်းမှတ်တမ်း (Doctor Visits)': '🏥 Pediatrician Visits & Appointments',
  '📞 အရေးပေါ် ဆက်သွယ်ရန် ဖုန်းနံပါတ်များ': '📞 Emergency & Doctor Contacts',
  '🚨 ဆေးရုံ/ဆေးခန်း အမြန်ပြသင့်သည့် အန္တရာယ်လက္ခဏာများ': '🚨 Emergency Warning Signs (Seek Immediate Care)',
  '💊 ကိုယ်အလေးချိန်အလိုက် ပါရာစီတမော ဆေးပမာဏ တွက်ချက်စက်': '💊 Weight-Based Paracetamol Safe Dose Calculator',
  '💧 WHO စံနှုန်း ဓာတ်ဆားရည် (ORS) တိုက်ကျွေးမှု တွက်ချက်စက်': '💧 WHO ORS Dehydration Rehydration Calculator',
  '🫁 အသက်ရှူနှုန်း တိုင်းတာစက် (WHO Pneumonia 60s Breath Counter)': '🫁 WHO 60s Respiratory Breath Counter',
  '💊 ဗီတာမင် A ၊ သန်ချဆေး နှင့် သံဓာတ်အားဆေး ခြေရာခံစနစ်': '💊 Vitamin A, Deworming & Iron Supplement Tracker',
  '🌡️ အခန်းအပူချိန်အလိုက် ကလေးအဝတ်အစား ရွေးချယ်စက်': '🌡️ Room Temperature Baby Dressing Guide',
  '🟡 မွေးကင်းစ အသားဝါ စောင့်ကြည့်မှတ်တမ်း (Jaundice Tracker)': '🟡 Newborn Jaundice Tracker',
  '💊 ပဋိဇီဝဆေး သောက်သုံးမှု မှတ်တမ်း': '💊 Antibiotic Course Completion Tracker',
  '+ ဆေးသောက်သုံးမှု အသစ်စတင်မည်': '+ Start Antibiotic Course',
  '🩺 လက္ခဏာ အမြန်စစ်ဆေးလမ်းညွှန် (Symptom & Poop Color Guide)': '🩺 Offline Symptom & Poop Color Guide',
  '⏰ နို့တိုက်ချိန် & ဆေးတိုက်ချိန် နှိုးစက် (Local Notifications)': '⏰ Feed & Medicine Alarm Scheduler',
  '👶 ကလေးငိုသံ အဓိပ္ပာယ် ခွဲခြမ်းစိတ်ဖြာစက် (Dunstan Cry Decoder)': '👶 Baby Cry Decoder (Dunstan Method)',
  '💡 မြန်မာမိသားစု အယူအဆ အမှား / အမှန် လမ်းညွှန်': '💡 Parenting Myths vs Medical Facts',
  '😤 ကလေး ဂျီကျငိုယိုခြင်း & အိပ်ချိန်ပြောင်းလဲမှု မှတ်တမ်း': '😤 Toddler Tantrum & Sleep Regression Tracker',
  '🧘‍♀️ မီးဖွားပြီး မိခင် တင်ပါးဆုံကြွက်သား လေ့ကျင့်ခန်း (Kegel Timer)': '🧘‍♀️ Postpartum Kegel Pelvic Floor Timer',
  '🪪 မွေးစာရင်း & ကျောင်းအပ်ရန် ကိုယ်ရေးအချက်အလက် ကတ်ပြား': '🪪 Birth Certificate & Medical ID Vault',
  '⚙️ ဆက်တင်များ နှင့် ဒေတာလုံခြုံရေး': '⚙️ Settings & App Preferences',
  '🌙 အမှောင်မုဒ် (Dark Mode)': '🌙 Dark Mode',
  '🔴 ညသန်းခေါင် အနီရောင်အလင်းမုဒ် (Red-Light Mode)': '🔴 Midnight Red-Light Night Mode',
  '🔠 စာလုံးအရွယ်အစား (Font Size)': '🔠 Font Size',
  'ပုံမှန်': 'Normal',
  'အကြီး': 'Large',
  '🌐 ဘာသာစကား (Language)': '🌐 Language',
  '🎵 သတိပေးချက် အသံရွေးချယ်ရန် (Notification Sound)': '🎵 Notification Sound',
  '🎵 သတိပေးချက် အသံ (Notification Tone)': '🎵 Notification Tone',
  '🎵 ချော့သိပ်သံစဉ် (Gentle Lullaby)': '🎵 Gentle Lullaby',
  '✨ ကြည်လင်ခေါင်းလောင်းသံ (Soft Chime)': '✨ Soft Chime',
  '🔔 နှိုးစက်ခေါင်းလောင်းသံ (Clear Bell)': '🔔 Clear Bell',
  '🎶 မာရင်ဘာ ဂီတသံ (Sweet Marimba)': '🎶 Sweet Marimba',
  '📂 ကိုယ်ပိုင် အသံဖိုင် ရွေးမည် (Custom Audio)': '📂 Custom Audio File',
  '🔇 အသံပိတ် / တုန်ခါမှုသာ (Silent / Vibrate)': '🔇 Silent / Vibrate Only',
  '▶️ နားထောင်': '▶️ Preview',
  '▶️ စမ်းနားထောင်': '▶️ Preview',
  'ပိတ်မည်': 'Close',
  '✕ ပြန်ထွက်မည်': '✕ Exit',
  '⬅️ App ထဲသို့ ပြန်ထွက်မည် (Close)': '⬅️ Return to App (Close)',
  '🩺 ဆရာဝန်ပြ ကျန်းမာရေးအကျဉ်းချုပ်': '🩺 Doctor Clinical Summary',
  '🖨️ PDF ထုတ်မည် / Print': '🖨️ Print / Save PDF',
  '📤 Viber/Messenger ပို့မည်': '📤 Share Summary',
  '📄 ဆရာဝန်ပြသရန် အစီရင်ခံစာ': '📄 Doctor Visit Summary Report',
  '📘 A4 Health Passport PDF': '📘 A4 Health Passport PDF',
  '📥 HTML သိမ်းမည်': '📥 Save HTML',
  '📊 Excel (.CSV) ထုတ်မည်': '📊 Export CSV'
};

const EN_SUBSTRING_RULES = [
  ['နို့တိုက်ပြီး', 'Fed Milk'],
  ['ဆီးသွားပြီ', 'Pee (Wet)'],
  ['ဝမ်းသွားပြီ', 'Poop (Dirty)'],
  ['အိပ်ရာနိုးပြီ', 'Woke Up'],
  ['မိခင်နို့တိုက်', 'Breastfeeding'],
  ['နို့ဘူးတိုက်', 'Bottle Feed'],
  ['မိခင်နို့ညှစ်', 'Breast Pumping'],
  ['ဖြည့်စွက်စာ', 'Solid Food'],
  ['အိပ်ချိန်မှတ်တမ်း', 'Sleep Log'],
  ['အိပ်ချိန်', 'Sleep'],
  ['နိုးထချိန်', 'Wake Up'],
  ['ဆီး / ဝမ်း', 'Pee / Poop'],
  ['ဆီး/ဝမ်း', 'Pee/Poop'],
  ['ဆီး (Wet)', 'Pee (Wet)'],
  ['ဝမ်း (Dirty)', 'Poop (Dirty)'],
  ['အဝါရောင် (ပုံမှန်)', 'Yellow (Normal)'],
  ['အစိမ်းရောင်', 'Green'],
  ['အညိုရောင်', 'Brown'],
  ['အမည်းရောင်', 'Black'],
  ['အဖြူဖျော့ရောင်', 'Pale/White'],
  ['အနီရောင်/သွေးပါ', 'Red/Blood'],
  ['အမြန်မှတ်တမ်း', 'Quick Log'],
  ['ဘယ်ဘက်', 'Left'],
  ['ညာဘက်', 'Right'],
  ['နှစ်ဖက်လုံး', 'Both Sides'],
  ['မှတ်တမ်းသိမ်းမည်', 'Save Record'],
  ['သိမ်းမည်', 'Save'],
  ['ဖျက်မည်', 'Delete'],
  ['ပြင်မည်', 'Edit'],
  ['ပိတ်မည်', 'Close'],
  ['ကြိမ်', ' times'],
  ['နာရီ', ' hrs'],
  ['မိနစ်', ' mins'],
  ['ရက်', ' days'],
  ['လ', ' mos'],
  ['နှစ်', ' yrs'],
  ['ကျပ်', ' MMK'],
  ['ခွက်', ' cups'],
  ['ချောင်း', ' teeth'],
  ['မနေ့က', 'Yesterday'],
  ['ဒီနေ့', 'Today'],
  ['ပျမ်းမျှ', 'Avg'],
  ['စုစုပေါင်း', 'Total'],
  ['ထိုးပြီး', 'Done'],
  ['မထိုးရသေး', 'Pending'],
  ['အခန်း', 'Chapter'],
  ['ပုံပြင် အသံထွက်ဖတ်ပြမည်', 'Read Story Aloud'],
  ['သိမ်းထားသော အသံဖိုင်ဖွင့်မည်', 'Play Saved Story Audio'],
  ['အသံရပ်မည်', 'Stop Audio'],
  ['ကိုယ်တိုင် အသံသွင်းမည်', 'Record My Voice'],
  ['အသံသွင်းရပ် & သိမ်းမည်', 'Stop & Save Voice'],
  ['နောက်ခံသံ: ပိတ်', 'Ambient: Off'],
  ['နောက်ခံ: ချော့သိပ်တေး', 'Ambient: Lullaby'],
  ['နောက်ခံ: မိုးစက်သံ', 'Ambient: Rain'],
  ['နောက်ခံ: ပင်လယ်လှိုင်း', 'Ambient: Ocean'],
  ['ဆက်တိုက်ဖွင့်:', 'Auto-Next:'],
  ['ရှေ့အခန်း', 'Prev Chapter'],
  ['နောက်အခန်း', 'Next Chapter']
];

const EN_PLACEHOLDER_MAP = {
  'ဥပမာ - 120 ml သို့မဟုတ် 15 မိနစ်': 'e.g. 120 ml or 15 mins',
  'ဥပမာ - Diaper NB / နို့မှုန့် / Vitamin D': 'e.g. Diaper NB / Formula / Vitamin D',
  'ဥပမာ - အပေါ်ထပ် ရေခဲသေတ္တာ': 'e.g. Top Freezer Shelf',
  'ဥပမာ - Diaper M / နို့မှုန့်': 'e.g. Diaper Size M / Formula',
  'ဥပမာ - ပထမဆုံး ပြုံးပြသည့်နေ့': 'e.g. Baby first smile day',
  'ဥပမာ - Paracetamol / ချောင်းဆိုးပျောက်ဆေး': 'e.g. Paracetamol Syrup',
  'ဥပမာ - ဆေးခန်းအမည် / ဆရာဝန်အမည်': 'e.g. Clinic / Pediatrician Name',
  'မှတ်တမ်းများ ရှာဖွေရန် စာရိုက်ထည့်ပါ...': 'Type keyword to search records...'
};

function translateToEnglishText(str) {
  if (!str) return str;
  const trimmed = str.trim();
  if (!trimmed) return str;
  if (MY_TO_EN_PHRASES[trimmed]) {
    return str.replace(trimmed, MY_TO_EN_PHRASES[trimmed]);
  }
  if (/[\u1000-\u109F]/.test(trimmed)) {
    let out = trimmed;
    for (const [myKey, enVal] of Object.entries(MY_TO_EN_PHRASES)) {
      if (out.includes(myKey)) {
        out = out.split(myKey).join(enVal);
      }
    }
    for (const [mySub, enSub] of EN_SUBSTRING_RULES) {
      if (out.includes(mySub)) {
        out = out.split(mySub).join(enSub);
      }
    }
    out = out.replace(/[\u1000-\u109F\uAA60-\uAA7F]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    if (out) return str.replace(trimmed, out);
  }
  return str;
}

function applyDeepBilingualDOM(lang) {
  const isEn = lang === 'en';
  document.documentElement.lang = isEn ? 'en' : 'my';

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent) continue;
    const parentTag = parent.tagName;
    if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'TEXTAREA') continue;
    if (parent.closest('.storybook-chapter-text')) continue;

    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (!node._origText) {
      node._origText = trimmed;
    }
    const orig = node._origText;
    if (isEn) {
      const translated = translateToEnglishText(orig);
      if (translated !== trimmed) {
        node.nodeValue = raw.replace(trimmed, translated);
      }
    } else {
      if (trimmed !== orig) {
        node.nodeValue = raw.replace(trimmed, orig);
      }
    }
  }

  document.querySelectorAll('option').forEach(opt => {
    if (!opt._origOptText) opt._origOptText = opt.textContent.trim();
    const orig = opt._origOptText;
    opt.textContent = isEn ? translateToEnglishText(orig) : orig;
  });

  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(inp => {
    if (!inp._origPlaceholder) inp._origPlaceholder = inp.getAttribute('placeholder') || '';
    const orig = inp._origPlaceholder;
    if (isEn) {
      inp.setAttribute('placeholder', EN_PLACEHOLDER_MAP[orig] || translateToEnglishText(orig));
    } else {
      inp.setAttribute('placeholder', orig);
    }
  });
}

// ===== v11.0: Twin Comparison Table & Smart 7-Day Routine Builder =====
function renderTwinComparisonAndRoutine() {
  const child = getActiveChild();
  const isEn = store.settings?.lang === 'en';
  const compBox = document.getElementById('twinComparisonTableBox');
  if (compBox) {
    if (store.children.length <= 1) {
      compBox.innerHTML = `<div style="font-size:0.8rem; color:var(--muted);">${isEn ? 'Add 2 or more children to view side-by-side growth & feeding comparison.' : 'ကလေး ၂ ဦးနှင့်အထက် ရှိပါက ကြီးထွားမှုနှင့် နို့သောက်နှုန်း နှိုင်းယှဉ်ဇယားကို ဤနေရာတွင် ပြသပေးပါမည်။'}</div>`;
    } else {
      const today = getLocalDateStr();
      const rows = store.children.map(c => {
        const lastG = (c.growthLogs || []).slice(-1)[0];
        const todayLogs = (c.dailyLogs || []).filter(l => l.time.startsWith(today));
        const feeds = todayLogs.filter(l => l.type.includes('နို့')).length;
        const sleepM = todayLogs.reduce((acc, l) => acc + (l.sleepMin || 0), 0);
        return `<tr>
          <td><strong>${c.name}</strong></td>
          <td>${lastG && lastG.weight != null ? formatWeight(lastG.weight) : '-'}</td>
          <td>${feeds} ${isEn ? 'feeds' : 'ကြိမ်'}</td>
          <td>${(sleepM / 60).toFixed(1)} hr</td>
        </tr>`;
      }).join('');
      compBox.innerHTML = `<table style="width:100%; border-collapse:collapse; font-size:0.8rem;">
        <tr style="background:var(--primary-light);">
          <th style="padding:5px; text-align:left;">${isEn ? 'Child' : 'ကလေးအမည်'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Weight' : 'ကိုယ်အလေးချိန်'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Today Feeds' : 'ယနေ့နို့'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Today Sleep' : 'ယနေ့အိပ်ချိန်'}</th>
        </tr>${rows}
      </table>`;
    }
  }

  const routBox = document.getElementById('smartRoutineBox');
  if (routBox && child) {
    const logs = child.dailyLogs || [];
    const feedLogs = logs.filter(l => l.type.includes('နို့')).slice(0, 14);
    let avgGapHrs = 3.0;
    if (feedLogs.length >= 2) {
      let totalDiff = 0, cnt = 0;
      for (let i = 0; i < feedLogs.length - 1; i++) {
        const t1 = new Date(feedLogs[i].time.replace(' ', 'T')).getTime();
        const t2 = new Date(feedLogs[i+1].time.replace(' ', 'T')).getTime();
        const diffH = (t1 - t2) / 3600000;
        if (diffH > 0.5 && diffH < 8) { totalDiff += diffH; cnt++; }
      }
      if (cnt > 0) avgGapHrs = +(totalDiff / cnt).toFixed(1);
    }
    const ageM = getAgeInMonths(child.dob);
    const wakeWin = ageM < 3 ? '1 – 1.5 hrs' : (ageM < 6 ? '1.5 – 2.5 hrs' : (ageM < 12 ? '2.5 – 3.5 hrs' : '4 – 5 hrs'));
    routBox.innerHTML = isEn
      ? `<strong>⏰ Suggested Schedule for ${child.name}:</strong> Feed every <strong>~${avgGapHrs} hrs</strong> based on recent logs. Recommended awake window between naps: <strong>${wakeWin}</strong>.`
      : `<strong>⏰ ${child.name} အတွက် အကြံပြု အချိန်ဇယား:</strong> လွန်ခဲ့သော ရက်များ၏ မှတ်တမ်းအရ ပျမ်းမျှ <strong>${avgGapHrs} နာရီခြား</strong> တစ်ကြိမ် နို့တိုက်သင့်ပြီး၊ တစ်ရေးအိပ်ချိန် တစ်ခုနှင့်တစ်ခုကြား နိုးနေချိန် (Awake Window) <strong>${wakeWin}</strong> ခန့် ထားသင့်ပါသည်။`;
  }
}

// ===== v11.0: Hand-Me-Down & Baby Gear Inventory =====
const BABY_RECIPES_DATA = [
  { age: '6–8 လ (6–8M)', title: 'ရွှေဖရုံသီးနှင့် ဆန်ပြုတ်ပျော့ (Pumpkin Rice Puree)', desc: 'ဆန်နို့ဆီဗူး ၁/၄ ခွက်ကို ရေဖြင့် နူးအိအောင်ပြုတ်ပြီး ပြုတ်ပြီးသား ရွှေဖရုံသီး ၂ တုံးနှင့် ရောကြိတ်ကျွေးပါ။ ဆား/သကြား မထည့်ရ။' },
  { age: '8–10 လ (8–10M)', title: 'ကြက်ဥအနှစ်နှင့် အာလူးထောင်း (Egg Yolk & Potato Mash)', desc: 'ကျက်အောင်ပြုတ်ထားသော ကြက်ဥအနှစ် တစ်ဝက်နှင့် ပြုတ်ပြီးသား အာလူးကို မိခင်နို့ (သို့) ရေနွေးအနည်းငယ်ဖြင့် ချေကျွေးပါ။' },
  { age: '10–12 လ (10–12M)', title: 'ငါးအသားလွှာနှင့် ဟင်းနုနွယ် ထမင်းပျော့ (Fish & Spinach Soft Rice)', desc: 'အရိုးစင်အောင်နွှင်ထားသော ငါးပြုတ်၊ ဟင်းနုနွယ်ရွက်နုပ်နုပ်စင်းနှင့် ထမင်းပျော့ကို သံလွင်ဆီ ၂ စက်ခန့်ထည့်၍ ကျွေးပါ။' },
  { age: '12–24 လ (12–24M)', title: 'ကြက်သားနှင့် မုန်လာဥနီ ခေါက်ဆွဲပြုတ် (Chicken Carrot Noodle Soup)', desc: 'ကြက်သားနုပ်နုပ်စင်း၊ မုန်လာဥနီအတုံးသေးလေးများနှင့် ဂျုံခေါက်ဆွဲပျော့ပျော့ကို အချိုမှုန့်မပါဘဲ ပြုတ်ကျွေးပါ။' }
];
function stopStoryPlayback() {}
function switchLibraryTab() {
  renderRecipeStoryLibrary();
}

function renderRecipeStoryLibrary() {
  const box = document.getElementById('recipeStoryContainer');
  if (!box) return;
  box.innerHTML = BABY_RECIPES_DATA.map(r => `
    <div class="guide-card" style="margin-bottom:8px;">
      <div style="font-weight:700; color:var(--primary);">${r.age} · ${r.title}</div>
      <div style="margin-top:3px;">${r.desc}</div>
    </div>
  `).join('');
}

// ===== v11.0: Weight-Based Paracetamol Safe Dose Calculator =====
function calculateSafeMedDose() {
  const wInput = document.getElementById('doseWeightKg');
  const child = getActiveChild();
  if (wInput && !wInput.value && child && child.growthLogs && child.growthLogs.length > 0) {
    const lastW = child.growthLogs.slice().reverse().find(g => g.weight != null);
    if (lastW) wInput.value = lastW.weight;
  }
  const box = document.getElementById('safeDoseResultBox');
  if (!box) return;
  const ageM = child ? getAgeInMonths(child.dob) : 6;
  if (child && ageM < 3) {
    box.innerHTML = '<div class="alert-red">🚨 <strong>အသက် ၃ လအောက် အရေးကြီးသတိပေးချက်:</strong> အသက် ၃ လအောက် ကလေးငယ်များကို ဆရာဝန်ညွှန်ကြားချက်မပါဘဲ အဖျားကျဆေး လုံးဝမတိုက်ရပါ။ ကိုယ်ပူပါက ဆေးရုံ/ဆရာဝန် ချက်ချင်းပြပါ။</div>';
    return;
  }
  const kg = parseFloat(wInput?.value) || 0;
  if (kg <= 0) {
    box.innerHTML = 'ကိုယ်အလေးချိန် (3 kg – 45 kg) ထည့်သွင်းပါက စံနှုန်း Paracetamol ဆေးပမာဏနှင့် ၂၄ နာရီ အများဆုံးတိုက်ခွင့်ကို တွက်ချက်ပေးပါမည်။';
    return;
  }
  if (kg < 3 || kg > 45) {
    box.innerHTML = '<div class="alert-red">⚠️ ကိုယ်အလေးချိန် တန်ဖိုး မှားယွင်းနေနိုင်ပါသည် (3 kg မှ 45 kg အတွင်းသာ ထည့်သွင်းပါ)။</div>';
    return;
  }
  const strength = parseFloat(document.getElementById('doseMedType')?.value) || 120;
  const minMg = +(kg * 10).toFixed(0);
  const maxMg = +(kg * 15).toFixed(0);
  const max24hMg = +(kg * 60).toFixed(0);
  const unitVol = strength === 100 ? 1 : 5;
  const minMl = +((minMg / strength) * unitVol).toFixed(1);
  const maxMl = +((maxMg / strength) * unitVol).toFixed(1);
  const max24hMl = +((max24hMg / strength) * unitVol).toFixed(1);
  box.innerHTML = `💊 <strong>တစ်ကြိမ်တိုက်ရန် စံနှုန်းပမာဏ (${kg} kg အတွက်):</strong> <strong>${minMl} ml မှ ${maxMl} ml</strong> (${minMg}–${maxMg} mg)<br>⏳ <strong>အကြိမ်ရေ:</strong> ၄ မှ ၆ နာရီခြား တစ်ကြိမ် (၂၄ နာရီအတွင်း အများဆုံး ၄ ကြိမ် / စုစုပေါင်း <strong>${max24hMl} ml [${max24hMg} mg]</strong> ထက် မကျော်ရပါ)။<br><em style="color:var(--danger);">⚠️ ဆေးမတိုက်မီ ဆရာဝန်နှင့် အမြဲတိုင်ပင်အတည်ပြုပါ။</em>`;
}
function changeCalendarMonth(delta) {
  calendarCursorDate = new Date(calendarCursorDate.getFullYear(), calendarCursorDate.getMonth() + delta, 1);
  renderMonthlyCalendar();
}

function selectCalendarDay(dateStr) {
  selectedCalendarDayStr = dateStr;
  const filterInput = document.getElementById('dailyFilterDate');
  if (filterInput) {
    filterInput.value = dateStr;
  }
  renderDaily();
}

function renderMonthlyCalendar() {
  const grid = document.getElementById('monthlyCalendarGrid');
  const label = document.getElementById('calendarMonthLabel');
  const detailBox = document.getElementById('calendarDayDetailBox');
  const child = getActiveChild();
  if (!grid || !child) return;

  const year = calendarCursorDate.getFullYear();
  const month = calendarCursorDate.getMonth();
  const monthNamesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (label) label.textContent = `${monthNamesEn[month]} ${year}`;

  const firstDayWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = getLocalDateStr();

  const dayFlags = {};
  const addFlag = (dStr, key) => {
    if (!dStr) return;
    const pureDate = dStr.slice(0, 10);
    dayFlags[pureDate] = dayFlags[pureDate] || { daily: 0, health: 0, vg: 0 };
    dayFlags[pureDate][key]++;
  };
  (child.dailyLogs || []).forEach(d => addFlag(d.time, 'daily'));
  (child.healthLogs || []).forEach(h => addFlag(h.time, 'health'));
  (child.doctorVisits || []).forEach(v => addFlag(v.date, 'health'));
  Object.values(child.vaccinesDone || {}).forEach(vd => addFlag(vd, 'vg'));
  (child.growthLogs || []).forEach(g => addFlag(g.date, 'vg'));

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let html = '<div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:3px; text-align:center; font-size:0.72rem;">';
  weekdays.forEach(w => { html += `<div style="font-weight:700; color:var(--muted); padding:3px 0;">${w}</div>`; });
  for (let empty = 0; empty < firstDayWeekday; empty++) html += '<div></div>';
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const fl = dayFlags[dateStr] || { daily: 0, health: 0, vg: 0 };
    const isSel = dateStr === selectedCalendarDayStr;
    const isToday = dateStr === todayStr;
    const bg = isSel ? 'var(--primary)' : (isToday ? 'var(--primary-light)' : 'var(--bg)');
    const fg = isSel ? 'white' : 'var(--text)';
    const dots = [
      fl.daily ? '<span style="color:#0284c7;">●</span>' : '',
      fl.health ? '<span style="color:#ef4444;">●</span>' : '',
      fl.vg ? '<span style="color:#10b981;">●</span>' : ''
    ].join('');
    html += `<button type="button" onclick="selectCalendarDay('${dateStr}')" style="background:${bg}; color:${fg}; border:1px solid ${isToday ? 'var(--primary)' : 'var(--border)'}; border-radius:8px; padding:4px 2px; cursor:pointer; display:flex; flex-direction:column; align-items:center; min-height:38px;">
      <span style="font-weight:700; font-size:0.76rem;">${day}</span>
      <span style="font-size:0.55rem; line-height:1;">${dots || '&nbsp;'}</span>
    </button>`;
  }
  html += '</div>';
  grid.innerHTML = html;

  if (detailBox && selectedCalendarDayStr) {
    const dLogs = (child.dailyLogs || []).filter(d => d.time.startsWith(selectedCalendarDayStr));
    const hLogs = (child.healthLogs || []).filter(h => h.time.startsWith(selectedCalendarDayStr));
    const gLogs = (child.growthLogs || []).filter(g => g.date === selectedCalendarDayStr);
    const totalItems = dLogs.length + hLogs.length + gLogs.length;
    if (totalItems === 0) {
      detailBox.innerHTML = `<div style="font-size:0.78rem; color:var(--muted); background:var(--bg); padding:7px 10px; border-radius:8px;">📅 <strong>${selectedCalendarDayStr}</strong> — မှတ်တမ်းမရှိသေးပါ</div>`;
    } else {
      const items = [
        ...dLogs.map(d => `• ${d.time.slice(11,16)} ${d.type} ${d.detail ? '(' + d.detail + ')' : ''}`),
        ...hLogs.map(h => `• 🩺 ${h.time.slice(11,16)} ကိုယ်အပူချိန် ${h.displayTemp || h.temp || ''} ${h.med ? '/ ' + h.med : ''}`),
        ...gLogs.map(g => `• 📈 ကြီးထွားမှု: ${g.weight ? g.weight + 'kg ' : ''}${g.height ? g.height + 'cm' : ''}`)
      ];
      detailBox.innerHTML = `<div class="alert-green" style="font-size:0.78rem;"><strong>📅 ${selectedCalendarDayStr} (${totalItems} ခု):</strong><br>${items.join('<br>')}</div>`;
    }
  }
}

// ===== v14.0: Native Feed & Medicine Alarm Scheduler =====
function scheduleCustomFeedMedAlarm() {
  const titleInput = document.getElementById('customAlarmTitle');
  const mins = parseInt(document.getElementById('customAlarmMinutes')?.value || '180', 10);
  const isRepeating = !!document.getElementById('alarmRepeatCheck')?.checked;
  const child = getActiveChild();
  const titleText = titleInput?.value.trim() || `${child ? child.name : 'ရင်သွေး'} - နို့တိုက်/ဆေးတိုက်ချိန်`;
  const triggerAt = new Date(Date.now() + mins * 60000);
  const alarmId = Math.floor(2000 + (Date.now() % 7000));

  scheduleRepeatingNativeReminder(alarmId, `⏰ ${titleText}`, `သတ်မှတ်ထားသော အချိန် (${mins} မိနစ်) ပြည့်ပါပြီ။`, triggerAt, mins, isRepeating);

  store.customAlarms = store.customAlarms || [];
  store.customAlarms.unshift({
    id: 'alm_' + Date.now(),
    notifId: alarmId,
    title: titleText,
    triggerAtIso: triggerAt.toISOString(),
    mins,
    repeating: isRepeating,
    doneCount: 0
  });
  saveStore();
  if (titleInput) titleInput.value = '';
  renderScheduledAlarms();
  showToast(`🔔 ${triggerAt.toTimeString().slice(0,5)} တွင် ${isRepeating ? 'Repeating ' : ''}သတိပေးရန် ချိန်ထားပြီးပါပြီ`);
}

function markAlarmDone(id) {
  const alm = (store.customAlarms || []).find(a => a.id === id);
  if (!alm) return;
  alm.doneCount = (alm.doneCount || 0) + 1;
  const child = getActiveChild();
  if (child) {
    child.dailyLogs = child.dailyLogs || [];
    child.dailyLogs.unshift({
      id: 'd_' + Date.now(),
      type: alm.title.includes('ဆေး') ? 'ဆေးတိုက်ပြီး' : 'မိခင်နို့တိုက်',
      time: getNowDateTimeStr(),
      detail: `✅ Alarm Done: ${alm.title}`
    });
  }
  if (alm.repeating) {
    const nextAt = new Date(Date.now() + alm.mins * 60000);
    alm.triggerAtIso = nextAt.toISOString();
    scheduleRepeatingNativeReminder(alm.notifId, `⏰ ${alm.title}`, `နောက်တစ်ကြိမ် (${alm.mins} မိနစ်) ပြည့်ပါပြီ။`, nextAt, alm.mins, true);
    showToast(`✅ တိုက်ပြီးမှတ်သားပြီး! နောက်တစ်ကြိမ် ${nextAt.toTimeString().slice(0,5)} သို့ ရွှေ့ထားပါသည်`);
  } else {
    store.customAlarms = store.customAlarms.filter(a => a.id !== id);
    showToast('✅ တိုက်ပြီးမှတ်တမ်း သွင်းပြီးပါပြီ');
  }
  saveStore();
  renderScheduledAlarms();
  if (child) renderDaily();
}

function snoozeScheduledAlarm(id, snoozeMins = 10) {
  const alm = (store.customAlarms || []).find(a => a.id === id);
  if (!alm) return;
  const snoozeAt = new Date(Date.now() + snoozeMins * 60000);
  alm.triggerAtIso = snoozeAt.toISOString();
  scheduleRepeatingNativeReminder(alm.notifId, `⏰ [Snooze] ${alm.title}`, `${snoozeMins} မိနစ် Snooze ပြည့်ပါပြီ။`, snoozeAt, alm.mins, alm.repeating);
  saveStore();
  renderScheduledAlarms();
  showToast(`💤 ${snoozeMins} မိနစ် Snooze လုပ်ထားပါသည် (${snoozeAt.toTimeString().slice(0,5)})`);
}

function deleteScheduledAlarm(id) {
  store.customAlarms = (store.customAlarms || []).filter(a => a.id !== id);
  saveStore();
  renderScheduledAlarms();
}

function renderScheduledAlarms() {
  const box = document.getElementById('scheduledAlarmsList');
  if (!box) return;
  const now = Date.now();
  const list = (store.customAlarms || []).filter(a => a.repeating || new Date(a.triggerAtIso).getTime() > now - 7200000);
  box.innerHTML = list.length === 0 ? '' : list.map(a => {
    const dt = new Date(a.triggerAtIso);
    const isDue = dt.getTime() <= now;
    return `<div class="list-item" style="flex-direction:column; align-items:stretch; gap:6px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-weight:700; font-size:0.84rem;">${isDue ? '🔔' : '⏰'} ${a.title} ${a.repeating ? '<span class="badge badge-info">🔁 Repeat</span>' : ''}</div>
          <div style="font-size:0.74rem; color:var(--muted);">သတိပေးချိန်: <strong>${dt.toTimeString().slice(0, 5)}</strong> (${a.mins} မိနစ်ခြား)${a.doneCount ? ` | တိုက်ပြီး: ${a.doneCount} ကြိမ်` : ''}</div>
        </div>
        <button type="button" class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteScheduledAlarm('${a.id}')">ဖျက်</button>
      </div>
      <div style="display:flex; gap:6px;">
        <button type="button" class="btn-sm" style="flex:1; background:var(--success); color:white; font-weight:700;" onclick="markAlarmDone('${a.id}')">✅ တိုက်ပြီး (Done)</button>
        <button type="button" class="btn-sm btn-outline" style="flex:1;" onclick="snoozeScheduledAlarm('${a.id}', 10)">💤 10m Snooze</button>
      </div>
    </div>`;
  }).join('');
}

// ===== v14.0: Full Pregnancy Care Suite =====
const BABY_SIZE_BY_WEEK = [
  { maxW: 6, icon: '🌱', mm: 'နှမ်းစေ့ / ပဲစေ့အရွယ် (Poppy / Sweet Pea)', en: 'Sweet Pea size' },
  { maxW: 9, icon: '🍇', mm: 'စပျစ်သီးလုံး အရွယ် (Grape)', en: 'Grape size' },
  { maxW: 12, icon: '🍋', mm: 'သံပရာသီး အရွယ် (Lime)', en: 'Lime size' },
  { maxW: 16, icon: '🥑', mm: 'ထောပတ်သီး အရွယ် (Avocado)', en: 'Avocado size' },
  { maxW: 20, icon: '🍌', mm: 'ငှက်ပျောသီး အရွယ် (Banana)', en: 'Banana size' },
  { maxW: 24, icon: '🌽', mm: 'ပြောင်းဖူးတစ်ဖူး အရွယ် (Ear of Corn)', en: 'Ear of Corn size' },
  { maxW: 28, icon: '🍆', mm: 'ခရမ်းသီးကြီး အရွယ် (Eggplant)', en: 'Eggplant size' },
  { maxW: 32, icon: '🥥', mm: 'အုန်းသီးတစ်လုံး အရွယ် (Coconut)', en: 'Coconut size' },
  { maxW: 36, icon: '🍍', mm: 'နာနတ်သီး အရွယ် (Pineapple)', en: 'Pineapple size' },
  { maxW: 42, icon: '🍉', mm: 'ဖရဲသီးကြီး အရွယ် (Watermelon)', en: 'Watermelon size' }
];

const HOSPITAL_BAG_ITEMS = [
  { id: 'hb_1', text: '📄 ဗိုက်အပ်စာအုပ်၊ Ultrasound မှတ်တမ်း၊ သွေးစစ်ချက်နှင့် မှတ်ပုံတင်', textEn: '📄 Prenatal record book, ultrasound reports, lab results & ID' },
  { id: 'hb_2', text: '👶 မွေးကင်းစ ကလေးအင်္ကျီ၊ ဦးထုပ်၊ လက်အိတ်၊ ခြေအိတ် (၃–၄ စုံ)', textEn: '👶 Newborn outfits, hats, mittens & socks (3–4 sets)' },
  { id: 'hb_3', text: '🧷 Newborn Diaper (သေးသေး) ၁ ထုပ် နှင့် ရေစိုတစ်ရှူး (Wet Wipes)', textEn: '🧷 Pack of Newborn diapers & gentle baby wipes' },
  { id: 'hb_4', text: '🧣 ကလေးပတ်စောင် (Swaddle) နှင့် နူးညံ့သော မျက်နှာသုတ်ပဝါ', textEn: '🧣 Soft swaddle blankets & baby washcloths' },
  { id: 'hb_5', text: '👚 မိခင်ဝတ်ရန် ရှေ့ကြယ်သီးပါ နို့တိုက်အင်္ကျီ နှင့် ထဘီ/ဘောင်းဘီ', textEn: '👚 Front-opening nursing gowns/shirts for mom' },
  { id: 'hb_6', text: '🩹 မီးဖွားပြီးသုံး လစဉ်သုံးပစ္စည်း (Maternity Pads) နှင့် တစ်ကိုယ်ရေသုံးပစ္စည်း', textEn: '🩹 Heavy-duty maternity pads & personal toiletries' },
  { id: 'hb_7', text: '🔌 ဖုန်းအားသွင်းကြိုး၊ Power Bank နှင့် အရေးပေါ် အသုံးစရိတ်', textEn: '🔌 Phone charger, power bank & emergency cash' }
];







// ===== v15.0: Warm Edition — Last-Breast Side Memory, Auto Night Mode, Nursing Lamp, Photo Timeline, Trimester Diet, Print PDF & Care Encyclopedia =====

function toggleNursingLamp() {
  const ov = document.getElementById('nursingLampOverlay');
  if (!ov) return;
  const isOpen = ov.style.display === 'flex';
  ov.style.display = isOpen ? 'none' : 'flex';
  ov.style.opacity = '1';
}

function adjustLampBrightness(val) {
  const ov = document.getElementById('nursingLampOverlay');
  if (ov) ov.style.opacity = Math.max(0.25, parseInt(val, 10) / 100);
}

function toggleAutoNightSetting() {
  store.settings = store.settings || {};
  store.settings.autoNightAfter10PM = !!document.getElementById('autoNightModeToggle')?.checked;
  saveStore();
  checkAutoNightMode();
  showToast(store.settings.autoNightAfter10PM ? '🌙 ည ၁၀ နာရီကျော် Auto Dark Mode ဖွင့်ပြီးပါပြီ' : '☀️ Auto Dark Mode ပိတ်လိုက်ပါပြီ');
}

function checkAutoNightMode() {
  const cb = document.getElementById('autoNightModeToggle');
  if (cb) cb.checked = !!store.settings?.autoNightAfter10PM;
  if (store.settings?.autoNightAfter10PM) {
    const hr = new Date().getHours();
    if (hr >= 22 || hr < 6) {
      document.body.classList.add('dark-mode');
    }
  }
}


const CARE_ENCYCLOPEDIA_DATA = {
  jaundice: {
    cls: 'alert-amber',
    html: '<strong>🟡 မွေးကင်းစ အသားဝါခြင်း (Newborn Jaundice):</strong><br>• မွေးပြီး ၂–၃ ရက်အတွင်း မျက်နှာနှင့် မျက်လုံးဖြူ အနည်းငယ်ဝါတတ်ပါသည်။<br>• <strong>ပြုစုနည်း:</strong> မိခင်နို့ကို ၂ နာရီခြားတစ်ခါ (တစ်နေ့ ၈–၁၂ ကြိမ်) ဝဝတိုက်ပေးပါ — ဆီးနှင့် ဝမ်းမှတစ်ဆင့် အဝါဓာတ် (Bilirubin) မြန်မြန်ထွက်သွားစေရန် ဖြစ်ပါသည်။<br>• <strong>ဆေးရုံပြရန်:</strong> မွေးပြီး ၂၄ နာရီအတွင်း ချက်ချင်းဝါလျှင် (သို့) ခြေဖဝါး/လက်ဖဝါးအထိ ဝါလာပြီး နို့မစို့တော့ဘဲ မှိန်းနေလျှင် ချက်ချင်းဆေးရုံပြပါ။'
  },
  cord: {
    cls: 'alert-green',
    html: '<strong>🩹 ချက်ကြိုး ထိန်းသိမ်းစောင့်ရှောက်မှု (Umbilical Cord Care):</strong><br>• ချက်ကြိုးသည် ပုံမှန်အားဖြင့် မွေးပြီး ၇–၁၄ ရက်အတွင်း အလိုအလျောက် ကြွေကျပါသည်။<br>• <strong>ပြုစုနည်း:</strong> အမြဲတမ်း သန့်ရှင်းခြောက်သွေ့အောင်ထားပါ (Dry Cord Care)။ ဒိုက်ပါဝတ်လျှင် ချက်တိုင်အောက်ဘက်သို့ ခေါက်ဝတ်ပေးပါ။<br>• <strong>ရှောင်ရန်:</strong> ချက်တိုင်ပေါ်သို့ နနွင်းမှုန့်၊ ဆေးရွက်ကြီး၊ ပရုတ်ဆီ သို့မဟုတ် မည်သည့်အမှုန့်မျှ မသိပ်ပါနှင့် (မေးခိုင်ပိုးနှင့် ပြင်းထန်ပိုးဝင်နိုင်သည်)။ အနံ့နံခြင်း/ပြည်ထွက်ခြင်း/အနီရောင်ရောင်ရမ်းခြင်း ရှိလျှင် ဆရာဝန်ပြပါ။'
  },
  colic: {
    cls: 'alert-green',
    html: '<strong>😢 လေနာခြင်းနှင့် ညနေပိုင်း ငိုခြင်း (Colic & Soothing):</strong><br>• အသက် ၂ ပတ်မှ ၃ လအတွင်း ညနေပိုင်းတွင် အကြောင်းရင်းမရှိ ငိုတတ်ပါသည်။<br>• <strong>ချော့မြှူနည်း (5 S Method):</strong> (၁) အနှီးနွေးနွေးလေးဖြင့် လုံခြုံစွာထုပ်ပါ (Swaddle - လှိမ့်တတ်လျှင် ရပ်ပါ)၊ (၂) ဘေးတစောင်းလေး ပွေ့ချီပါ၊ (၃) နားနားတွင် ရှူး...ရှူး ဟု ညင်သာစွာ အသံပြုပါ၊ (၄) ဖြည်းညှင်းစွာ လွှဲပေးပါ၊ (၅) နို့တိုက်ပြီးတိုင်း ကျောလေးပုတ်၍ လေထုတ်ပေးပါ (Burping)။'
  },
  postpartum: {
    cls: 'alert-green',
    html: '<strong>🌸 မီးဖွားပြီးစ မိခင်စောင့်ရှောက်မှု (Postpartum Mom Care):</strong><br>• <strong>အာဟာရ:</strong> မီးဖွားပြီးစ မိခင်သည် အသား၊ ငါး၊ ကြက်ဥ၊ ပဲအမျိုးမျိုးနှင့် ဟင်းသီးဟင်းရွက် စုံလင်စွာ စားသုံးရပါမည် (အစားအသောက် အလွန်အကျွံ ရှောင်ခြင်းကြောင့် မိခင်သွေးအားနည်းခြင်း၊ ဗီတာမင် B1 ချို့တဲ့ခြင်းနှင့် နို့ထွက်နည်းခြင်း ဖြစ်တတ်ပါသည်)။<br>• <strong>အနားယူခြင်း:</strong> ကလေးအိပ်ချိန်တွင် မိခင်ပါ လိုက်အိပ်ပါ။ ခွဲမွေး/ရိုးရိုးမွေး ချုပ်ရိုးနေရာကို နေ့စဉ် သန့်ရှင်းခြောက်သွေ့အောင် ထားပါ။<br>• <strong>စိတ်ကျန်းမာရေး:</strong> မီးဖွားပြီး ၂ ပတ်ကျော်သည်အထိ အလွန်အမင်း ဝမ်းနည်းငိုကြွေးခြင်း၊ အိပ်မပျော်ခြင်း (Postpartum Depression) ရှိပါက မိသားစုနှင့် ဆရာဝန်ထံ တိုင်ပင်ပါ။'
  },
  momdanger: {
    cls: 'alert-red',
    html: '<strong>🩸 မီးဖွားပြီးစ မိခင် အရေးပေါ် လက္ခဏာများ (Postpartum Mom Red Flags):</strong><br>• မီးဖွားပြီးနောက် ၁ နာရီအတွင်း လစဉ်သုံးဂွမ်းထုပ် (Pad) တစ်ခုလုံး ရွှဲနစ်အောင် သွေးအလွန်အကျွံ ဆင်းခြင်း (သို့) သွေးခဲအကြီးကြီးများ ဆင်းခြင်း။<br>• ကိုယ်အပူချိန် <strong>38°C (100.4°F) အထက်</strong> ဖျားခြင်း၊ ချမ်းတုန်ခြင်း သို့မဟုတ် မီးနေသွေး အနံ့အလွန်ဆိုးရွားခြင်း။<br>• ခေါင်းအလွန်အမင်း ကိုက်ခြင်း၊ မျက်စိပြာဝေခြင်း (သွေးတိုး/ကိုယ်ဝန်ဆိပ်တက် အန္တရာယ်) သို့မဟုတ် ရင်ဘတ်အောင့်ခြင်း၊ အသက်ရှူမဝခြင်း။<br>• ခြေသလုံး တစ်ဖက်တည်း နီရဲရောင်ရမ်း၍ နာကျင်ခြင်း (DVT သွေးခဲပိတ်ဆို့မှု လက္ခဏာ)။'
  },
  danger: {
    cls: 'alert-red',
    html: '<strong>🚨 မွေးကင်းစ ကလေး အရေးပေါ် အန္တရာယ်လက္ခဏာများ (ချက်ချင်း ဆေးရုံသွားပါ):</strong><br>• ကိုယ်အပူချိန် <strong>100.4°F (38°C) အထက်</strong> တက်ခြင်း သို့မဟုတ် ကိုယ်အေးစက်နေခြင်း (< 36.5°C)။<br>• အသက်ရှူမြန်ခြင်း (တစ်မိနစ် အကြိမ် ၆၀ အထက်)၊ ရင်ဘတ်ချိုင့်ဝင်၍ အသက်ရှူရခက်ခြင်း သို့မဟုတ် နှုတ်ခမ်းပြာနှမ်းခြင်း။<br>• နို့လုံးဝမစို့နိုင်ခြင်း၊ တိုက်သမျှ အန်ထုတ်ခြင်း (အထူးသဖြင့် အစိမ်းရောင်အန်ခြင်း)၊ မှိန်းလွန်း၍ နှိုးရခက်ခြင်း သို့မဟုတ် တက်ခြင်း။<br>• ချက်တိုင်နီရဲပြည်ထွက်ခြင်း သို့မဟုတ် ၆ နာရီအတွင်း ဆီးလုံးဝမသွားခြင်း။'
  },
  poop: {
    cls: 'alert-amber',
    html: '<strong>💩 မွေးကင်းစ ကလေး ဝမ်းအရောင် ဇယား (Baby Stool Color Guide):</strong><br>• <strong>အမည်းရောင် စေးကပ်ကပ် (Meconium):</strong> မွေးပြီး ပထမ ၁–၂ ရက်အတွင်း ပုံမှန်ဖြစ်ပါသည်။ ၃ ရက်ကျော်သည်အထိ အမည်းရောင်သာ သွားနေလျှင် နို့ဝင်နည်းနေခြင်း ဖြစ်နိုင်သည်။<br>• <strong>အဝါရောင် အစေ့အဆန် (Mustard Yellow):</strong> မိခင်နို့စို့ကလေး၏ အကောင်းဆုံး ပုံမှန်ဝမ်းအရောင် ဖြစ်ပါသည်။<br>• <strong>အစိမ်းရောင် (Green):</strong> ဖော်မြူလာနို့ သို့မဟုတ် သံဓာတ်ဆေးကြောင့် ဖြစ်တတ်ပြီး ပုံမှန်ဖြစ်ပါသည်။<br>• <strong>🚨 အန္တရာယ်အရောင် ၃ မျိုး (ချက်ချင်း ဆေးရုံပြပါ):</strong> <strong>အဖြူဖျော့ဖျော့/မြေဖြူရောင်</strong> (သည်းခြေလမ်းကြောင်းပိတ်ခြင်း Biliary Atresia)၊ <strong>အနီရောင် သွေးပါခြင်း</strong>၊ <strong>ကတ္တရာစေးကဲ့သို့ အမည်းရောင်</strong> (မွေးပြီး ၃ ရက်နောက်ပိုင်း)။'
  },
  fontanelle: {
    cls: 'alert-green',
    html: '<strong>👶 ငယ်ထိပ် နှင့် ဦးခေါင်းပုံစံ ထိန်းသိမ်းမှု (Fontanelle Care):</strong><br>• <strong>ပုံမှန်အခြေအနေ:</strong> မွေးကင်းစ ငယ်ထိပ် (Anterior Fontanelle) သည် အသက် ၉ လမှ ၁၈ လအတွင်း ပိတ်သွားပါသည်။ ငိုနေချိန်တွင် အနည်းငယ် ဖောင်းလာတတ်ပြီး ငြိမ်နေချိန်တွင် ပြားနေပါသည်။<br>• <strong>ဦးခေါင်းပြားခြင်း ကာကွယ်ရန်:</strong> နိုးနေချိန်တွင် မှောက်လျက် (Tummy Time) ကစားပေးပါ၊ အိပ်စက်ချိန်တွင် ခေါင်းဘယ်/ညာ တစ်လှည့်စီ လှည့်ပေးပါ။<br>• <strong>🚨 အရေးပေါ် လက္ခဏာ:</strong> ကလေး ငြိမ်နေချိန်မှာပင် ငယ်ထိပ် အလွန်အမင်း <strong>ချိုင့်ဝင်နေလျှင်</strong> (ရေဓာတ်ခန်းခြောက်ခြင်း) သို့မဟုတ် <strong>တင်းမာဖောင်းကြွနေလျှင်</strong> (ဦးနှောက်အမြှေးရောင်/ဖိအားများခြင်း) ချက်ချင်း ဆေးရုံပြပါ။'
  },
  recipes: {
    cls: 'alert-green',
    html: '<strong>🥣 ၆ လ – ၁ နှစ် ဖြည့်စွက်စာ အာဟာရ ချက်ပြုတ်နည်းများ:</strong><br>• <strong>၁။ ကြက်ဥအနှစ် ရွှေဖရုံသီး ဆန်ပြုတ် (၆ လ+):</strong> ဆန်နူးနူးပြုတ်ထဲသို့ ပြုတ်ပြီးကြိတ်ချေထားသော ရွှေဖရုံသီး ၂ ဇွန်း၊ ကြက်ဥအနှစ် တစ်ဝက်နှင့် သံလွင်ဆီ/ဟင်းရွက်ဆီ တစ်စက်ခန့် ရောမွှေကျွေးပါ။<br>• <strong>၂။ ငါးအသားလွှာနှင့် ဟင်းနုနွယ် စွပ်ပြုတ် (၇ လ+):</strong> အရိုးသေချာနွှင်ထားသော ငါးပြုတ်အသား ကြိတ်ချေ၊ အာလူးပြုတ်နှင့် ဟင်းနုနွယ်ရွက်နု ကြိတ်ချေရော၍ ကျွေးပါ (သံဓာတ်နှင့် Omega-3 ကြွယ်ဝသည်)။<br>• <strong>၃။ ငှက်ပျောသီး ထောပတ်သီး ကြိတ်ချေ (၆ လ+):</strong> ငှက်ပျောသီးမှည့် တစ်ဝက်နှင့် ထောပတ်သီးမှည့် ၂ ဇွန်းကို မိခင်နို့ အနည်းငယ်ရော၍ ချေကျွေးပါ (ချက်ပြုတ်ရန် မလိုပါ)။'
  },
  choking: {
    cls: 'alert-red',
    html: '<strong>🚑 ၁ နှစ်အောက် ကလေး နို့သီး/အစာနင် ရှေးဦးသူနာပြု (Infant Choking First Aid):</strong><br>• ကလေး အသံမထွက်နိုင်ဘဲ မျက်နှာပြာနှမ်းလာပါက ချက်ချင်း အောက်ပါအတိုင်း လုပ်ဆောင်ပါ (ပါးစပ်ထဲ လက်နှိုက်မရှာပါနှင့် — ပိုနက်သွားနိုင်သည်) —<br>• <strong>အဆင့် (၁) ကျောပုတ်ခြင်း (5 Back Blows):</strong> ကလေးကို မိမိလက်ဖျံပေါ်တွင် မှောက်လျက်တင်ပြီး ခေါင်းကို ကိုယ်ထည်ထက် နိမ့်ထားပါ။ လက်ဖနောင့်ဖြင့် ပခုံးရိုးနှစ်ခုကြားကို <strong>၅ ကြိမ်</strong> ခပ်ပြင်းပြင်း ပုတ်ထုတ်ပါ။<br>• <strong>အဆင့် (၂) ရင်ဘတ်ဖိခြင်း (5 Chest Thrusts):</strong> မထွက်သေးပါက ပက်လက်ပြန်လှန်ပြီး ရင်ညွန့်ရိုးအလယ် (နို့သီးခေါင်းနှစ်ခုကြား အောက်နား) ကို လက်ညှိုးနှင့် လက်ခလယ် ၂ ချောင်းဖြင့် <strong>၅ ကြိမ်</strong> ဖိတွန်းပါ။ ပစ္စည်းထွက်လာသည်အထိ ၅ ကြိမ်စီ တစ်လှည့်စီ လုပ်ဆောင်ပြီး အရေးပေါ် (192) ခေါ်ပါ။'
  },
  weather: {
    cls: 'alert-green',
    html: '<strong>🌤️ မြန်မာရာသီဥတုအလိုက် ကလေး အဝတ်ဝတ်ဆင်နည်း:</strong><br>• <strong>နွေရာသီ (အပူချိန်မြင့်ချိန်):</strong> ချည်သားပါးပါး ပွပွချောင်ချောင် (Cotton) တစ်ထပ်သာ ဝတ်ပေးပါ။ ဦးထုပ်/ခြေအိတ် ချွတ်ထားပြီး ရေဓာတ်မခန်းခြောက်စေရန် နို့မကြာခဏ တိုက်ပါ။<br>• <strong>မိုးရာသီနှင့် ဆောင်းရာသီ:</strong> လူကြီးဝတ်ထားသည့် အလွှာထက် <strong>တစ်ထပ်သာ ပိုဝတ်ပေးပါ</strong> (ဥပမာ - အတွင်းခံ ချည်သားအင်္ကျီ + အပေါ်ထပ် လက်ရှည်ပါး)။<br>• <strong>စစ်ဆေးနည်း:</strong> ကလေး၏ ခြေဖျားလက်ဖျား အေးနေတတ်သော်လည်း <strong>လည်ကုပ်နှင့် ရင်ဘတ်</strong> ကို စမ်းကြည့်ပါ — နွေးနေလျှင် အနေတော်ဖြစ်ပြီး ချွေးစေးထွက်နေလျှင် အဝတ်အပို ချွတ်ပေးပါ။'
  },
  skin: {
    cls: 'alert-green',
    html: '<strong>🧴 မွေးကင်းစ အရေပြား၊ မိတ်ဖုနှင့် ဒိုက်ပါလောင် ကာကွယ်ကုသနည်း:</strong><br>• <strong>ဒိုက်ပါလောင်ခြင်း (Diaper Rash):</strong> ဒိုက်ပါကို ၂–၃ နာရီခြား တစ်ခါ လဲပေးပါ။ သန့်ရှင်းပြီးတိုင်း ခြောက်သွေ့အောင်သုတ်ကာ Zinc Oxide ပါသော Barrier Cream လိမ်းပေးပါ (ပေါင်ဒါမှုန့် မသုံးပါနှင့်)။<br>• <strong>မိတ်ဖုထွက်ခြင်း (Heat Rash):</strong> အဝတ်ပါးပါး ဝတ်ပေးပြီး အေးမြသော အခန်းတွင် ထားပါ၊ ရိုးရိုးရေဖြင့် ရေချိုးပေးပါ။<br>• <strong>ဦးရေပြား အဖတ်လန်ခြင်း (Cradle Cap):</strong> ရေမချိုးမီ အုန်းဆီစစ်စစ် သို့မဟုတ် Baby Oil အနည်းငယ် လိမ်းထားပြီး ဘီးနုနုလေးဖြင့် ညင်သာစွာ ဖီးချပေးပါ။'
  },
  ors: {
    cls: 'alert-amber',
    html: '<strong>💧 WHO စံနှုန်း ဓာတ်ဆားရည် ဖျော်စပ်နည်းနှင့် တိုက်ကျွေးနည်း (ORS):</strong><br>• <strong>ဖျော်စပ်နည်း:</strong> ကျိုချက်ပြီး အအေးခံထားသော ရေသန့် <strong>၁ လီတာ (1000 ml / ရေသန့်ဗူးကြီး ၁ ဗူး)</strong> ထဲသို့ ဓာတ်ဆားထုပ် (ORS) ၁ ထုပ်လုံးကို အပြည့်ထည့်ဖျော်ပါ (ရေနည်းလွန်း/များလွန်း မဖြစ်စေရ)။<br>• <strong>သိမ်းဆည်းချိန်:</strong> ဖျော်ပြီးသား ဓာတ်ဆားရည်ကို <strong>၂၄ နာရီအတွင်းသာ</strong> တိုက်ရမည် — ၂၄ နာရီကျော်လျှင် သွန်ပစ်ပြီး အသစ်ဖျော်ပါ။<br>• <strong>တိုက်ကျွေးပုံ:</strong> ဝမ်းတစ်ကြိမ်သွားပြီးတိုင်း ၂ နှစ်အောက် ကလေးကို <strong>50–100 ml</strong> (လက်ဖက်ရည်ပန်းကန်လုံး တစ်ဝက်ခန့်) ဇွန်းလေးဖြင့် ဖြည်းဖြည်းချင်း တိုက်ပါ။'
  },
  safety: {
    cls: 'alert-green',
    html: '<strong>🏠 ကလေးအတွက် အိမ်တွင်း လုံခြုံရေး အဓိက ၅ ချက်:</strong><br>• <strong>၁။ အိပ်စက်မှု လုံခြုံရေး:</strong> ပက်လက်သာ သိပ်ပါ (Back to Sleep)။ အိပ်ရာထဲတွင် ခေါင်းအုံး၊ စောင်ထူ၊ ခြင်ထောင်ကြိုးရှည်များ မရှိစေရပါ။<br>• <strong>၂။ ရေနစ်ခြင်း ကာကွယ်ရေး:</strong> ရေချိုးဇလုံနှင့် ရေပုံးများကို သုံးပြီးတိုင်း ချက်ချင်းသွန်မှောက်ထားပါ (ရေ ၂ လက်မခန့်ပင် ကလေးငယ်အတွက် အန္တရာယ်ရှိသည်)။<br>• <strong>၃။ မျိုချမိခြင်း ကာကွယ်ရေး:</strong> ဓာတ်ခဲအသေး (Button Battery)၊ အကြွေစေ့၊ ပဲစေ့နှင့် ဆေးလုံးများကို ကလေးလက်လှမ်းမမီရာ သော့ခတ်သိမ်းပါ။<br>• <strong>၄။ အပူလောင်ခြင်း ကာကွယ်ရေး:</strong> ရေနွေးဓာတ်ဘူး၊ ဟင်းအိုးပူနှင့် မီးပူတို့ကို စားပွဲအစွန်းတွင် မထားပါနှင့်။'
  },
  latch: {
    cls: 'alert-green',
    html: '<strong>🤱 နို့ထွက်ကောင်းစေရန်နှင့် နို့သီးခေါင်း မနာစေရန် နို့တိုက်နည်း (Good Latch):</strong><br>• <strong>မှန်ကန်သော ငုံမိပုံ (Latch):</strong> ကလေးပါးစပ် ကျယ်ကျယ်ဟချိန်တွင် နို့သီးခေါင်းသာမက <strong>နို့သီးခေါင်းပတ်လည် အမည်းဝိုင်း (Areola) အောက်ခြေအများစုကိုပါ</strong> ငုံမိစေပါ။ ကလေးမေးစေ့သည် မိခင်ရင်သားနှင့် ထိကပ်နေပြီး အောက်နှုတ်ခမ်း အပြင်သို့ လန်ထွက်နေရပါမည်။<br>• <strong>နို့ထွက်ကောင်းစေရန်:</strong> နို့ကို ၂–၃ နာရီခြား တစ်ကြိမ် (ညဘက်အပါအဝင်) မှန်မှန်တိုက်ပါ (နို့စို့လေ နို့ထွက်များလေ ဖြစ်သည်)။ ရေနှင့် ဟင်းရည်များများ သောက်ပါ။'
  },
  tantrum: {
    cls: 'alert-green',
    html: '<strong>😤 ကလေး စိတ်ဆိုးဂျီကျငိုယိုခြင်း ကိုင်တွယ်နည်း (Toddler Tantrums):</strong><br>• အသက် ၁–၃ နှစ်အရွယ်တွင် မိမိလိုချင်တာကို စကားဖြင့် အပြည့်အဝ မပြောနိုင်သေး၍ ငိုယိုဂျီကျတတ်ပါသည်။<br>• <strong>ကိုင်တွယ်နည်း:</strong> မိဘက အော်ဟစ်ရိုက်နှက်ခြင်း မပြုဘဲ စိတ်အေးအေးထားပါ။ ကလေးအန္တရာယ်မဖြစ်အောင် ဘေးနားတွင် ရှိနေပေးပြီး ငိုသံအနည်းငယ် လျော့သွားမှ ဖက်ထား၍ "သား/သမီး စိတ်ဆိုးနေတာ မေမေသိတယ်နော်" ဟု ခံစားချက်ကို နားလည်ပေးကြောင်း ပြောပြပါ။'
  },
  dental: {
    cls: 'alert-green',
    html: '<strong>🪥 ကလေး သွားတိုက်နည်းနှင့် သွားပိုးစားခြင်း ကာကွယ်ရေး:</strong><br>• <strong>သွားမပေါက်မီ (0–6 လ):</strong> နို့တိုက်ပြီးတိုင်း ရေကျက်အေးစွတ်ထားသော ပိတ်စသန့်သန့်ဖြင့် သွားဖုံးလေးများကို ညင်သာစွာ ပွတ်တိုက်သန့်စင်ပေးပါ။<br>• <strong>သွားစပေါက်ချိန် – ၃ နှစ်:</strong> ပထမဆုံး သွားစပေါက်သည်နှင့် မနက်/ည <strong>ဖလိုရိုက်သွားတိုက်ဆေး ဆန်စေ့တစ်စေ့ခန့် (Smear)</strong> ဖြင့် သွားတိုက်ပေးပါ။<br>• <strong>၃ နှစ် – ၆ နှစ်:</strong> သွားတိုက်ဆေး <strong>ပဲစေ့တစ်စေ့ခန့် (Pea-sized)</strong> အသုံးပြုပြီး သွားတိုက်ပြီးတိုင်း ထွေးထုတ်ခိုင်းပါ။ ညအိပ်ခါနီး နို့ဘူးစို့လျက် အိပ်ပျော်ခြင်းကို ရှောင်ကြဉ်ပါ။'
  },
  burns: {
    cls: 'alert-red',
    html: '<strong>🩹 ထိခိုက်ဒဏ်ရာနှင့် အပူလောင်ခြင်း ရှေးဦးသူနာပြု (Burns First Aid):</strong><br>• <strong>ချက်ချင်းလုပ်ရန်:</strong> အပူလောင်သည့် နေရာကို <strong>ရိုးရိုးရေအေး (Cool Running Water) ဖြင့် မိနစ် ၂၀ ကြာ</strong> လောင်းဆေးပေးပါ။ အဝတ်အစားနှင့် လက်ဝတ်ရတနာများကို ညင်သာစွာ ဖယ်ရှားပါ (အရေပြားတွင် ကပ်နေပါက အတင်းမခွာပါနှင့်)။<br>• <strong>🚫 လုံးဝမလုပ်ရန်:</strong> သွားတိုက်ဆေး၊ ထောပတ်၊ ဆီ၊ ငံပြာရည်၊ ရေခဲတုံး လုံးဝမလိမ်း/မတင်ပါနှင့် (အသားပိုလောင်စေပြီး ပိုးဝင်စေသည်)။ အရည်ကြည်ဖုများကို မဖောက်ပါနှင့်။ မျက်နှာ/လက်/ခြေထောက် သို့မဟုတ် လက်ဖဝါးအရွယ်ထက် ကြီးလျှင် ဆေးရုံအမြန်သွားပါ။'
  },
  avoid1y: {
    cls: 'alert-red',
    html: '<strong>🍯 အသက် ၁ နှစ်အောက် ကလေး လုံးဝမကျွေးရမည့် အစားအစာ ၇ မျိုး:</strong><br>• <strong>၁။ ပျားရည် (Honey):</strong> Infant Botulism အဆိပ်သင့်ပြီး အသက်အန္တရာယ် ရှိနိုင်ပါသည်။<br>• <strong>၂။ ဆား နှင့် ငံပြာရည်/အချိုမှုန့်:</strong> မွေးကင်းစ ကျောက်ကပ်က ဆားဓာတ်များကို မစွန့်ထုတ်နိုင်သေးပါ။<br>• <strong>၃။ သကြား နှင့် အချိုရည်များ:</strong> အဝလွန်ခြင်းနှင့် သွားပိုးစားခြင်း ဖြစ်စေသည်။<br>• <strong>၄။ နွားနို့စစ်စစ် (Cow’s Milk):</strong> ၁ နှစ်အောက်တွင် သံဓာတ်ချို့တဲ့ သွေးအားနည်းရောဂါ ဖြစ်စေနိုင်၍ အဓိကနို့အဖြစ် မတိုက်ရပါ။<br>• <strong>၅။ မြေပဲ/အစေ့အဆန် အလုံးလိုက်၊ စပျစ်သီးအလုံးလိုက်၊ သကြားလုံး:</strong> လေပြွန်ထဲ နင်နိုင်ပါသည်။<br>• <strong>၆။ ကြက်ဥအစိမ်း/မကျက်တကျက် နှင့် ငါးကြီးများ (ငါးမန်း၊ ဓားရှည်ငါး — မာကျူရီဓာတ်ပါဝင်မှုမြင့်သည်)။</strong>'
  },
  fp: {
    cls: 'alert-green',
    html: '<strong>🌸 မီးဖွားပြီးစ မိခင် သားဆက်ခြားနည်းလမ်းများ (Postpartum Family Planning):</strong><br>• <strong>WHO အကြံပြုချက်:</strong> မိခင်နှင့် ကလေး ကျန်းမာရေးအတွက် ကိုယ်ဝန်တစ်ခုနှင့် တစ်ခုကြား <strong>အနည်းဆုံး ၂ နှစ် (၂၄ လ)</strong> ခြားသင့်ပါသည်။<br>• <strong>နို့တိုက်မိခင် သုံးနိုင်သော နည်းလမ်းများ:</strong> (၁) <strong>LAM နည်းလမ်း</strong> (မွေးပြီး ၆ လအတွင်း မိခင်နို့တစ်မျိုးတည်းသာ နေ့ညမပြတ်တိုက်ပြီး ရာသီပြန်မလာသေးပါက ၉၈% ကာကွယ်နိုင်သည်)၊ (၂) <strong>Progestin-only သားဆက်ခြားဆေးပြား (Mini-pill)</strong>၊ (၃) <strong>လက်မောင်းအရေပြားအောက်ထည့် ဆေးတောင့် (Implant)</strong>၊ (၄) <strong>သားအိမ်တွင်းထည့် ပစ္စည်း (IUD)</strong> — ယင်းတို့သည် မိခင်နို့ထွက်နှုန်းကို မထိခိုက်စေပါ။ ဟော်မုန်း ၂ မျိုးပါ ဆေးကတ် (Estrogen ပါသောဆေး) ကို မွေးပြီး ၆ လအတွင်း ရှောင်ကြဉ်ပါ။'
  },
  aircon: {
    cls: 'alert-green',
    html: '<strong>❄️ ကလေးအခန်း Aircon နှင့် ပန်ကာ ဘေးကင်းစွာ အသုံးပြုနည်း:</strong><br>• <strong>သင့်တော်သော အပူချိန်:</strong> Aircon ကို <strong>25°C – 26°C</strong> ကြားတွင် ထားပါ (အေးလွန်းခြင်း မရှိစေရ)။ လေထုအလွန်အမင်း မခြောက်စေရန် ရေခွက်တစ်ခွက် အခန်းထဲ ချထားနိုင်ပါသည်။<br>• <strong>လေတိုက်ရိုက် မထိုးစေရန်:</strong> Aircon လေတိုက်ရိုက်ကျသည့် နေရာနှင့် ပန်ကာတိုက်ရိုက်ထိုးသည့် နေရာတွင် ကလေးအိပ်ရာ မထားပါနှင့် (ပန်ကာကို နံရံဘက်လှည့်၍ လေလှည့်ပတ်စေပါ)။<br>• <strong>သန့်ရှင်းရေး:</strong> ဖုန်မှုန့်နှင့် ဓာတ်မတည့်မှု ကာကွယ်ရန် Aircon Filter ကို ၂ ပတ်တစ်ခါ ဆေးကြောပါ။'
  },
  medsafe: {
    cls: 'alert-amber',
    html: '<strong>💊 ကလေး ဆေးတိုက်နည်း အမှန် နှင့် ဘေးကင်းရေး:</strong><br>• <strong>တိုင်းတာမှု အမှန်:</strong> အိမ်သုံး လက်ဖက်ရည်ဇွန်း (Teaspoon) များသည် အရွယ်အစား မတူညီသဖြင့် <strong>ဆေးတိုက် Syringe သို့မဟုတ် Dropper ဖြင့်သာ ml အတိအကျ</strong> တိုင်းတိုက်ပါ။<br>• <strong>တိုက်ကျွေးပုံ:</strong> ကလေးကို မတ်မတ်လေး ပွေ့ချီပြီး လည်ချောင်းတည့်တည့် မဟုတ်ဘဲ <strong>ပါးစောင်အတွင်းဘက် (Inner Cheek)</strong> သို့ ဖြည်းဖြည်းချင်း ညှစ်တိုက်ပါ (ဆေးသီးခြင်း ကာကွယ်ရန်)။<br>• <strong>🚫 ရှောင်ရန်:</strong> နှာခေါင်းပိတ်၍ အတင်းတိုက်ခြင်း၊ ဆေးကို နို့ဘူးထဲ ရောထည့်ခြင်း နှင့် အသက် ၁၆ နှစ်အောက် ကလေးများကို Aspirin တိုက်ခြင်း လုံးဝရှောင်ကြဉ်ပါ။'
  },
  weaning: {
    cls: 'alert-green',
    html: '<strong>🍼 မိခင်နို့ ဖြည်းဖြည်းချင်း စနစ်တကျ ဖြတ်နည်း (Gentle Weaning):</strong><br>• <strong>WHO အကြံပြုချက်:</strong> မိခင်နို့ကို အသက် ၂ နှစ်နှင့်အထက်အထိ ဖြည့်စွက်စာနှင့် တွဲဖက်တိုက်ကျွေးနိုင်ပါသည်။ နို့ဖြတ်လိုပါက ရုတ်တရက် မဖြတ်ဘဲ <strong>၂–၄ ပတ်ခန့် အချိန်ယူ၍</strong> ဖြည်းဖြည်းချင်း လျှော့ချပါ။<br>• <strong>အဆင့်ဆင့် လျှော့ချပုံ:</strong> (၁) နေ့ခင်းပိုင်း နို့စို့ချိန် တစ်ကြိမ်ချင်းစီကို အရင်လျှော့ပြီး အစာ/သရေစာ သို့မဟုတ် ရေခွက်ဖြင့် အစားထိုးပါ၊ (၂) ညအိပ်ရာဝင်ချိန် နို့စို့ခြင်းကို နောက်ဆုံးမှ ဖြတ်ပြီး ပုံပြင်ဖတ်ပြခြင်း/ဖက်အိပ်ခြင်းဖြင့် အစားထိုးပါ။<br>• <strong>မိခင် ရင်သားတင်းခြင်း သက်သာစေရန်:</strong> ရုတ်တရက် နို့ပြတ်သွား၍ ရင်သားနာကျင်တင်းမာလာပါက နို့အနည်းငယ် ညှစ်ထုတ်ပေးခြင်းနှင့် ရေအေးဝတ်ကပ်ခြင်း ပြုလုပ်ပါ (ရင်သားရောင်ရမ်းပိုးဝင်ခြင်း Mastitis မဖြစ်စေရန်)။'
  }
};

function renderCareGuideTopic(key = 'jaundice') {
  const box = document.getElementById('careGuideTopicBox');
  if (!box) return;
  Object.keys(CARE_ENCYCLOPEDIA_DATA).forEach(k => {
    const b = document.getElementById('cgBtn_' + k);
    if (b) {
      b.style.background = k === key ? 'var(--secondary)' : 'var(--bg)';
      b.style.color = k === key ? 'white' : 'var(--text)';
    }
  });
  const item = CARE_ENCYCLOPEDIA_DATA[key] || CARE_ENCYCLOPEDIA_DATA.jaundice;
  box.innerHTML = `<div class="${item.cls}">${item.html}</div>`;
}

function handlePhotoJournalUpload(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  const caption = document.getElementById('pjCaption')?.value.trim() || 'အမှတ်တရ ဓာတ်ပုံ';
  const dateStr = document.getElementById('pjDate')?.value || getLocalDateStr();
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const maxW = 480;
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.72);

      store.photoJournal = store.photoJournal || [];
      store.photoJournal.unshift({ id: 'pj_' + Date.now(), caption, date: dateStr, img: dataUrl });
      store.photoJournal = store.photoJournal.slice(0, 24);
      saveStore();
      if (document.getElementById('pjCaption')) document.getElementById('pjCaption').value = '';
      renderPhotoJournal();
  initV16Suite();
      showToast('🖼️ အမှတ်တရ ဓာတ်ပုံ သိမ်းဆည်းပြီးပါပြီ');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  ev.target.value = '';
}

function deletePhotoJournalItem(id) {
  store.photoJournal = (store.photoJournal || []).filter(p => p.id !== id);
  saveStore();
  renderPhotoJournal();
  initV16Suite();
}

function renderPhotoJournal() {
  const box = document.getElementById('photoJournalGallery');
  const dateInput = document.getElementById('pjDate');
  if (dateInput && !dateInput.value) dateInput.value = getLocalDateStr();
  if (!box) return;
  const arr = store.photoJournal || [];
  box.innerHTML = arr.length === 0 ? '' : arr.map(p => `
    <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; overflow:hidden; position:relative;">
      <img src="${p.img}" alt="${p.caption}" style="width:100%; height:130px; object-fit:cover; display:block;" />
      <div style="padding:6px 8px;">
        <div style="font-weight:700; font-size:0.78rem;">${p.caption}</div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:2px;">
          <span style="font-size:0.7rem; color:var(--muted);">📅 ${p.date}</span>
          <button type="button" onclick="deletePhotoJournalItem('${p.id}')" style="background:none; border:none; color:var(--danger); font-size:0.72rem; cursor:pointer;">ဖျက်</button>
        </div>
      </div>
    </div>
  `).join('');
}


// ===== v16.0 COMPLETE SUITE: Voice Log, Wake-Window, Milk Stash, Caregiver Card, Post-Vaccine Watcher, Diaper Size, Expanded Encyclopedia, Medical Vault, Clinic Directory, Contraction Timer & Family Sync =====
Object.assign(CARE_ENCYCLOPEDIA_DATA, {
  poop: {
    cls: 'alert-amber',
    html: '<strong>💩 ကလေး ဝမ်းအရောင် ခွဲခြမ်းစိတ်ဖြာ ဇယား (Poop Color Decoder):</strong><br>• <strong>မီးခိုးစိမ်း/အမည်းပျစ်ပျစ် (Meconium):</strong> မွေးပြီး ပထမ ၂–၃ ရက်အတွင်း ပုံမှန်ဖြစ်သည်။<br>• <strong>အဝါရောင် အစေ့လေးများပါဝမ်း:</strong> မိခင်နို့စို့ကလေးများ၏ အကောင်းဆုံး ပုံမှန်ဝမ်းဖြစ်သည်။<br>• <strong>အစိမ်းရောင်ဝမ်း:</strong> နို့ဦးရည် (Foremilk) အသောက်များခြင်း သို့မဟုတ် သံဓာတ်ဆေးကြောင့် ဖြစ်တတ်သည် (ပုံမှန်)။<br>• <strong>🚨 ဆရာဝန်ချက်ချင်းပြရန်:</strong> မြေဖြူရောင်/အဖြူရောင်ဖျော့ဖျော့ဝမ်း၊ အနီရောင်သွေးစပါဝမ်း သို့မဟုတ် ကတ္တရာစေးလို မည်းနက်ဝမ်း (မွေးပြီး ၄ ရက်နောက်ပိုင်း)။'
  },
  fontanelle: {
    cls: 'alert-green',
    html: '<strong>👶 မွေးကင်းစ ငယ်ထိပ် & ဦးခေါင်းပုံစံ ထိန်းသိမ်းနည်း:</strong><br>• <strong>ငယ်ထိပ်ပျော့ (Anterior Fontanelle):</strong> ပုံမှန်အားဖြင့် အသက် ၉ လမှ ၁၈ လအတွင်း တဖြည်းဖြည်း ပိတ်သွားပါသည်။<br>• <strong>ခေါင်းပြားမသွားစေရန်:</strong> ကလေးနိုးနေချိန်တွင် နေ့စဉ် မှောက်လျက် (Tummy Time) ကစားပေးခြင်းနှင့် အိပ်စက်ချိန်တွင် ဦးခေါင်းဘယ်/ညာ တစ်လှည့်စီ စောင်းပေးခြင်း ပြုလုပ်ပါ။<br>• <strong>🚨 သတိပြုရန်:</strong> ငယ်ထိပ် အလွန်ချိုင့်ဝင်နေလျှင် ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာဖြစ်ပြီး၊ ကလေးမငိုဘဲ ငယ်ထိပ်ဖောင်းကြွတင်းမာနေလျှင် ဆရာဝန်ချက်ချင်းပြပါ။'
  },
  recipes: {
    cls: 'alert-green',
    html: '<strong>🥣 အသက် ၆ လမှ ၂ နှစ် မြန်မာ့ဖြည့်စွက်စာ ချက်နည်းများ:</strong><br>• <strong>၆–၇ လ (အနှစ်ပျော့):</strong> ဆန်ပြုတ်ကျဲကျဲထဲသို့ ပြုတ်ပြီးကြိတ်ချေထားသော ရွှေဖရုံသီး (သို့) ကန်စွန်းဥနှင့် မိခင်နို့/ဆီစစ်စစ် ၂ စက် ရောကျွေးပါ (ဆား/အချိုမှုန့် လုံးဝမထည့်ပါနှင့်)။<br>• <strong>၈–၁၀ လ (အသား/ငါး စတင်ခြင်း):</strong> အရိုးနွှင်ပြီး ကြေညက်အောင်ချေထားသော ငါးမြစ်ချင်း/ငါးကြင်းအသားလွှာ၊ ကြက်ဥအနှစ်ကျက်ကျက် နှင့် ဟင်းနုနွယ်ရွက်နုပ်နုပ်စဉ်း ဆန်ပြုတ်။<br>• <strong>၁ နှစ်အထက် (မိသားစုထမင်းပျော့):</strong> ထမင်းပျော့ပျော့၊ ပဲနီလေးပြုတ်၊ ကြက်သားနုပ်နုပ်စဉ်းနှင့် အသီးအနှံ အတုံးသေးလေးများ ကိုယ်တိုင်ကိုင်စားစေပါ (Finger Foods)။'
  },
  choking: {
    cls: 'alert-red',
    html: '<strong>🚑 ကလေး နို့သီး/အစာနင် ရှေးဦးသူနာပြုစုနည်း (Infant Choking First Aid):</strong><br>• ကလေး အသံမထွက်နိုင်ဘဲ မျက်နှာပြာနှမ်းလာပါက ချက်ချင်းလုပ်ဆောင်ပါ—<br>• <strong>အဆင့် (၁) ကျောပုတ်ခြင်း (5 Back Blows):</strong> ကလေးကို မိမိလက်ဖျံပေါ်တွင် မှောက်လျက် (ဦးခေါင်းကို ကိုယ်ထည်ထက် အနည်းငယ်နှိမ့်၍) တင်ပြီး လက်ဖနောင့်ဖြင့် ပခုံးရိုးနှစ်ခုကြားကို ၅ ချက် ခပ်ဆတ်ဆတ် ပုတ်ပေးပါ။<br>• <strong>အဆင့် (၂) ရင်ဘတ်ဖိခြင်း (5 Chest Thrusts):</strong> မထွက်သေးပါက ပက်လက်လှန်ပြီး ရင်ညွန့်ရိုးအလယ်တည့်တည့်ကို လက်ညှိုးနှင့်လက်ခလယ် ၂ ချောင်းဖြင့် ၅ ချက် ဖိပေးပါ။ ပစ္စည်းထွက်လာသည်အထိ တစ်လှည့်စီ လုပ်ဆောင်ပါ။'
  },
  weather: {
    cls: 'alert-amber',
    html: '<strong>🌤️ ရာသီဥတုအလိုက် ကလေးအဝတ်အစား ဝတ်ဆင်ပေးနည်း:</strong><br>• <strong>နွေရာသီ (အပူချိန် 30°C အထက်):</strong> ချည်သားပါးပါး လက်တို ၁ ထပ်သာ ဝတ်ပေးပါ။ လည်ပင်းနှင့် ကျောကုန်းကို စမ်းကြည့်၍ ချွေးစေးထွက်နေပါက အဝတ်လျှော့ဝတ်ပေးပါ (မိတ်ဖုနှင့် အပူရှပ်ခြင်း ကာကွယ်ရန်)။<br>• <strong>မိုးရာသီ & ဆောင်းရာသီ:</strong> လူကြီးဝတ်ထားသည့် အလွှာအရေအတွက်ထက် <strong>၁ ထပ် ပိုဝတ်ပေးပါ (Adult + 1 Layer Rule)</strong>။ ခြေအိတ်ပါးပါး စွပ်ပေးထားပါ။'
  },
  skin: {
    cls: 'alert-green',
    html: '<strong>🧴 မွေးကင်းစ အရေပြား & ဒိုက်ပါလောင်ခြင်း ဂရုစိုက်နည်း:</strong><br>• <strong>ဒိုက်ပါလောင်ခြင်း (Diaper Rash):</strong> ဒိုက်ပါလဲတိုင်း ရေနွေးနွေးနှင့် ဂွမ်းစဖြင့် သန့်စင်ပြီး ခြောက်အောင်သုတ်ကာ Zinc Oxide ပါသော Barrier Cream လိမ်းပေးပါ။ တစ်နေ့ ၁၅ မိနစ်ခန့် ဒိုက်ပါချွတ်၍ လေသလပ်ခံပါ။<br>• <strong>နို့ပွေး/ဦးရေပြားအဖတ်လန်ခြင်း (Cradle Cap):</strong> ရေမချိုးမီ အုန်းဆီစစ်စစ် အနည်းငယ် လိမ်းထားပြီး ၁၅ မိနစ်အကြာတွင် ဘီးနုနုလေးဖြင့် ညင်သာစွာ ဖြီးချပေးပါ။'
  },
  ors: {
    cls: 'alert-amber',
    html: '<strong>💧 ဝမ်းလျှောချိန် ဓာတ်ဆားဖျော်နည်း & ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာ:</strong><br>• <strong>ORS ဖျော်စပ်နည်း အမှန်:</strong> ဓာတ်ဆားထုပ် အညွှန်းပါအတိုင်း ရေကျက်အေး (ဥပမာ 1 Liter သို့မဟုတ် 200ml) အတိအကျဖြင့်သာ ဖျော်ပါ။ ဖျော်ပြီး ၂၄ နာရီကျော်လျှင် သွန်ပစ်ပါ။<br>• <strong>🚨 ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာ:</strong> ငိုသော်လည်း မျက်ရည်မထွက်ခြင်း၊ နှုတ်ခမ်းနှင့် လျှာခြောက်သွေ့ခြင်း၊ ငယ်ထိပ်ချိုင့်ဝင်ခြင်း၊ ၆ နာရီအတွင်း ဆီးလုံးဝမသွားခြင်း ဖြစ်ပါက ဆေးရုံချက်ချင်းပြပါ။'
  },
  safety: {
    cls: 'alert-green',
    html: '<strong>🏠 အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးချက် (Baby-Proofing):</strong><br>• ကလေးအိပ်ရာထဲတွင် ခေါင်းအုံးအပျော့ကြီးများ၊ စောင်ထူကြီးများနှင့် အရုပ်များ မထားပါနှင့် (အသက်ရှူကျပ်ခြင်း ကာကွယ်ရန်)။<br>• လေးဖက်ထောက်သွားချိန်မှစ၍ လျှပ်စစ်ပလပ်ပေါက်များကို အဖုံးပိတ်ထားပါ၊ ရေပုံးများထဲ ရေအပြည့်မထည့်ထားပါနှင့်၊ ဆေးဝါးနှင့် ခြင်ဆေးဘူးများကို ကလေးလက်လှမ်းမမီရာ အမြင့်တွင် သိမ်းပါ။'
  },
  latch: {
    cls: 'alert-green',
    html: '<strong>🤱 မိခင်နို့စို့ပုံ မှန်ကန်ရေး & နို့ထွက်ကောင်းစေရန် (Latch & Supply):</strong><br>• <strong>မှန်ကန်သော နို့စို့ပုံ (Good Latch):</strong> ကလေးပါးစပ် ကျယ်ကျယ်ဟပြီး နို့သီးခေါင်းသာမက နို့သီးခေါင်းပတ်လည် အမည်းဝိုင်း (Areola) အောက်ပိုင်းကိုပါ ငုံမိရပါမည်။ မေမေ့နို့သီးခေါင်း နာကျင်ခြင်း မရှိရပါ။<br>• <strong>နို့ထွက်ကောင်းစေရန်:</strong> နို့များများညှစ်/တိုက်ပေးခြင်း (Supply & Demand)၊ ရေတစ်နေ့ ၈–၁၀ ခွက်သောက်ခြင်း၊ ဟင်းချိုရည်ပူပူ၊ ပဲဟင်းရည်နှင့် စိတ်ဖိစီးမှု လျှော့ချခြင်းတို့ ပြုလုပ်ပါ။'
  }
});

// 1. Smart Wake-Window & Next Feeding Predictor

// (Unified into primary startVoiceQuickLog handler)


// 3. Breastmilk Pumping & Freezer Stash Expiry Tracker




// 5. Post-Vaccine Symptom & Fever Watcher
function addPostVaccineLog() {
  const child = getActiveChild();
  if (!child) return;
  const vacName = document.getElementById('pvVacName')?.value.trim() || 'ကာကွယ်ဆေး';
  const tempF = parseFloat(document.getElementById('pvTempF')?.value || '0');
  const symptom = document.getElementById('pvSymptom')?.value || '';
  child.postVaccineLogs = child.postVaccineLogs || [];
  child.postVaccineLogs.unshift({ id: 'pv_' + Date.now(), vacName, tempF, symptom, time: getNowDateTimeStr() });
  saveStore();
  renderPostVaccineLogs();
  if (tempF >= 101 || symptom.includes('101°F')) {
    showToast('🚨 အဖျား 101°F အထက်ရှိပါက ဆရာဝန်နှင့် ချက်ချင်းတိုင်ပင်ပါ!');
  } else {
    showToast('🌡️ ဆေးထိုးပြီး လက္ခဏာ မှတ်တမ်းတင်ပြီးပါပြီ');
  }
}

function renderPostVaccineLogs() {
  const box = document.getElementById('postVaccineLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  box.innerHTML = (child.postVaccineLogs || []).slice(0, 8).map(l => `
    <div style="padding:6px 8px; margin-bottom:4px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <strong>💉 ${l.vacName}</strong> (${l.time}) — ${l.tempF ? `<strong>${l.tempF}°F</strong> • ` : ''}${l.symptom}
    </div>
  `).join('');
}

// 6. Smart Diaper & Clothes Size Predictor
function renderDiaperSizePredictor() {
  const box = document.getElementById('diaperSizePredictorBox');
  if (!box) return;
  const child = getActiveChild();
  if (!child) {
    box.innerHTML = '👶 အပေါ်ညာဘက်ထောင့်ရှိ <strong>+ ကလေး</strong> ခလုတ်မှ ကလေးအချက်အလက်နှင့် ကိုယ်အလေးချိန် (kg) ထည့်သွင်းလိုက်ပါက ဒိုက်ပါဆိုဒ် (NB/S/M/L/XL)၊ တစ်နေ့ကုန်ကျနိုင်ခြေနှင့် အဝတ်အစားဆိုဒ်ကို အလိုအလျောက် တွက်ချက်ပြသပေးပါမည်။';
    return;
  }
  const recs = child.growthRecords || [];
  const latestW = recs.length ? parseFloat(recs[recs.length - 1].weightKg) : 0;
  if (!latestW) {
    box.innerHTML = '📏 အပေါ်တွင် ကိုယ်အလေးချိန် (kg) တစ်ကြိမ် ထည့်သွင်းလိုက်ပါက ဒိုက်ပါဆိုဒ် (NB/S/M/L/XL) နှင့် တစ်နေ့ကုန်ကျနိုင်ခြေကို အလိုအလျောက် တွက်ချက်ပေးပါမည်။';
    return;
  }
  let size = 'NB (Newborn)', perDay = '8–10 ခု', clothes = '0–3 Months (56–62 cm)';
  if (latestW >= 12) { size = 'XL (12–17 kg)'; perDay = '4–5 ခု'; clothes = '18–24 Months (86–92 cm)'; }
  else if (latestW >= 9) { size = 'L (9–14 kg)'; perDay = '5–6 ခု'; clothes = '12–18 Months (80–86 cm)'; }
  else if (latestW >= 6) { size = 'M (6–11 kg)'; perDay = '6–7 ခု'; clothes = '6–12 Months (68–80 cm)'; }
  else if (latestW >= 4) { size = 'S (4–8 kg)'; perDay = '7–8 ခု'; clothes = '3–6 Months (62–68 cm)'; }

  box.innerHTML = `<div class="alert-green">
    • လက်ရှိ ကိုယ်အလေးချိန်: <strong>${latestW} kg</strong><br>
    • သင့်တော်သော ဒိုက်ပါဆိုဒ်: <strong>${size}</strong> (တစ်နေ့ ပျမ်းမျှ <strong>${perDay}</strong> ကုန်နိုင်သည်)<br>
    • ခန့်မှန်း အဝတ်အစားဆိုဒ်: <strong>${clothes}</strong>
  </div>`;
}

// 7. Medical Vault (Prescription & Ultrasound Photo Storage)
function handleMedicalVaultUpload(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  const title = document.getElementById('mvTitle')?.value.trim() || 'ဆေးစာရွက်မှတ်တမ်း';
  const dateStr = document.getElementById('mvDate')?.value || getLocalDateStr();
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const scale = Math.min(1, 560 / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      store.medicalVault = store.medicalVault || [];
      store.medicalVault.unshift({ id: 'mv_' + Date.now(), title, date: dateStr, img: canvas.toDataURL('image/jpeg', 0.75) });
      store.medicalVault = store.medicalVault.slice(0, 20);
      saveStore();
      if (document.getElementById('mvTitle')) document.getElementById('mvTitle').value = '';
      renderMedicalVault();
      showToast('🗂️ ဆေးစာရွက်ဓာတ်ပုံ သိမ်းဆည်းပြီးပါပြီ');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  ev.target.value = '';
}

function deleteMedicalVaultItem(id) {
  store.medicalVault = (store.medicalVault || []).filter(m => m.id !== id);
  saveStore();
  renderMedicalVault();
}

function renderMedicalVault() {
  const box = document.getElementById('medicalVaultList');
  const dIn = document.getElementById('mvDate');
  if (dIn && !dIn.value) dIn.value = getLocalDateStr();
  if (!box) return;
  box.innerHTML = (store.medicalVault || []).map(m => `
    <div style="background:var(--bg); border:1px solid var(--border); border-radius:8px; overflow:hidden;">
      <img src="${m.img}" alt="${m.title}" style="width:100%; height:110px; object-fit:cover; display:block;" />
      <div style="padding:5px 7px;">
        <div style="font-weight:700; font-size:0.75rem;">${m.title}</div>
        <div style="display:flex; justify-content:space-between; font-size:0.68rem; color:var(--muted);">
          <span>${m.date}</span>
          <button type="button" onclick="deleteMedicalVaultItem('${m.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">ဖျက်</button>
        </div>
      </div>
    </div>
  `).join('');
}

// 8. Pediatrician & OG Clinic Directory
function addDoctorDirectoryEntry() {
  const name = document.getElementById('docDirName')?.value.trim();
  const phone = document.getElementById('docDirPhone')?.value.trim();
  const note = document.getElementById('docDirNote')?.value.trim();
  if (!name) { showToast('⚠️ ဆရာဝန်/ဆေးခန်းအမည် ထည့်ပါ'); return; }
  store.doctorDirectory = store.doctorDirectory || [];
  store.doctorDirectory.unshift({ id: 'doc_' + Date.now(), name, phone, note });
  saveStore();
  if (document.getElementById('docDirName')) document.getElementById('docDirName').value = '';
  if (document.getElementById('docDirPhone')) document.getElementById('docDirPhone').value = '';
  if (document.getElementById('docDirNote')) document.getElementById('docDirNote').value = '';
  renderDoctorDirectory();
  showToast('🩺 ဆေးခန်းလိပ်စာ သိမ်းဆည်းပြီးပါပြီ');
}

function deleteDoctorDirectoryEntry(id) {
  store.doctorDirectory = (store.doctorDirectory || []).filter(d => d.id !== id);
  saveStore();
  renderDoctorDirectory();
}

function renderDoctorDirectory() {
  const box = document.getElementById('doctorDirectoryList');
  if (!box) return;
  box.innerHTML = (store.doctorDirectory || []).map(d => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; margin-bottom:5px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <div>
        <strong>🩺 ${d.name}</strong> ${d.note ? `<span style="color:var(--muted);">(${d.note})</span>` : ''}<br>
        ${d.phone ? `<a href="tel:${d.phone}" style="color:var(--primary); font-weight:700; text-decoration:none;">📞 ${d.phone}</a>` : ''}
      </div>
      <button type="button" onclick="deleteDoctorDirectoryEntry('${d.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>
  `).join('');
}




// Breastmilk Pumping & Freezer Stash Expiry Tracker
function addMilkStashItem() {
  const amt = document.getElementById('bmStashAmount')?.value.trim();
  const storage = document.getElementById('bmStashStorage')?.value || 'fridge';
  const timeVal = document.getElementById('bmStashTime')?.value || getNowDateTimeStr();
  if (!amt) { showToast('⚠️ ပမာဏ ရိုက်ထည့်ပါ'); return; }

  const startDt = new Date(timeVal.replace(' ', 'T'));
  const hoursMap = { room: 4, fridge: 96, freezer: 4320 };
  const labelMap = { room: 'အခန်းအပူချိန် (၄ နာရီ)', fridge: 'ရေခဲသေတ္တာအောက်ထပ် (၄ ရက်)', freezer: 'ခဲခန်း (၆ လ)' };
  const expDt = new Date((isNaN(startDt) ? Date.now() : startDt.getTime()) + (hoursMap[storage] || 96) * 3600000);
  const expStr = `${expDt.getFullYear()}-${String(expDt.getMonth()+1).padStart(2,'0')}-${String(expDt.getDate()).padStart(2,'0')} ${String(expDt.getHours()).padStart(2,'0')}:${String(expDt.getMinutes()).padStart(2,'0')}`;

  store.milkStash = store.milkStash || [];
  store.milkStash.unshift({ id: 'ms_' + Date.now(), amt, storageLabel: labelMap[storage], expStr, expMs: expDt.getTime() });
  saveStore();
  if (document.getElementById('bmStashAmount')) document.getElementById('bmStashAmount').value = '';
  renderMilkStashList();
  showToast('🧊 နို့ရည်သိမ်းဆည်းမှု မှတ်တမ်းတင်ပြီးပါပြီ');
}

function deleteMilkStashItem(id) {
  store.milkStash = (store.milkStash || []).filter(m => m.id !== id);
  saveStore();
  renderMilkStashList();
}

function renderMilkStashList() {
  const box = document.getElementById('milkStashList');
  const timeIn = document.getElementById('bmStashTime');
  if (timeIn && !timeIn.value) timeIn.value = getNowDateTimeStr();
  if (!box) return;
  const now = Date.now();
  box.innerHTML = (store.milkStash || []).map(m => {
    const expired = m.expMs && m.expMs < now;
    return `<div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; margin-bottom:5px; border-radius:8px; background:${expired ? '#fee2e2' : 'var(--bg)'}; border:1px solid var(--border); font-size:0.78rem;">
      <div>
        <strong>🍼 ${m.amt}</strong> • ${m.storageLabel}<br>
        <span style="color:${expired ? 'var(--danger)' : 'var(--success)'}; font-weight:600;">${expired ? '⚠️ သက်တမ်းကုန်ဆုံးပြီ' : '⏳ သက်တမ်းကုန်မည့်အချိန်'}: ${m.expStr}</span>
      </div>
      <button type="button" onclick="deleteMilkStashItem('${m.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>`;
  }).join('');
}

function initV16Suite() {
  renderMilkStashList();
  renderPostVaccineLogs();
  renderDiaperSizePredictor();
  renderMedicalVault();
  renderDoctorDirectory();
}


// ===== v17.0 ULTIMATE LIFETIME EDITION: User-Choice Welcome Onboarding, Twins Switcher, Night-Shift Duty, Shopping List, Vaccine Countdown, Health Passport PDF, Sibling Compare, Interactive Teething, Potty Stars, Early Screening, Time Capsule, Safety Lookup, Tantrum Tracker, Kegel Timer, Official ID Vault & Go-Bag =====

function renderNoChildWelcomeState() {
  const select = document.getElementById('childSelect');
  if (select) {
    select.innerHTML = '<option value="">-- ကိုယ်ဝန်ဆောင် / ကလေး ရွေးချယ်ရန် --</option>';
  }
  const card = document.getElementById('profileSummaryCard');
  if (!card) return;
  card.innerHTML = `
    <div style="text-align:center; padding:8px 4px;">
      <div style="font-size:2.2rem; margin-bottom:4px;">🤱👶</div>
      <h3 style="color:var(--primary); margin-bottom:4px; font-size:1.05rem;">ရင်သွေးမှတ်တမ်း မှ ကြိုဆိုပါသည်</h3>
      <p style="font-size:0.8rem; color:var(--muted); margin-bottom:12px;">
        မိမိအသုံးပြုလိုသည့် ပုံစံကို စိတ်ကြိုက်ရွေးချယ်နိုင်ပါသည် (နောက်မှလည်း အချိန်မရွေး ပြောင်းလဲထည့်သွင်းနိုင်ပါသည်)။
      </p>
      <div style="margin-bottom:8px;">
        <button type="button" class="btn" style="width:100%; padding:10px 8px; font-size:0.84rem; background:var(--primary);" onclick="openChildModal(false)">
          👶 ကလေးအချက်အလက် ထည့်မည်
        </button>
      </div>
      <button type="button" class="btn btn-outline" style="width:100%; padding:8px; font-size:0.8rem;" onclick="startGuestDemoMode()">
        👀 အချက်အလက် မထည့်သေးဘဲ လမ်းညွှန်များ အရင်ကြည့်မည်
      </button>
    </div>
  `;
}

function startPregnancyOnlyMode() {
  const pregBtn = document.querySelector('.nav-item[onclick*="pregnancy"]');
  if (pregBtn) switchTab('pregnancy', pregBtn);
  showToast('🤰 ကိုယ်ဝန်ဆောင် စောင့်ရှောက်မှု မုဒ်သို့ ပြောင်းလဲပြီးပါပြီ');
}

function startGuestDemoMode() {
  showToast('📚 လမ်းညွှန်များနှင့် မှတ်တမ်းစနစ်များကို လွတ်လပ်စွာ ကြည့်ရှုနိုင်ပါပြီ (လိုအပ်မှ + ကလေး နှိပ်၍ ထည့်ပါ)');
}

Object.assign(CARE_ENCYCLOPEDIA_DATA, {
  tantrum: {
    cls: 'alert-amber',
    html: '<strong>😤 ဂျီကျငိုယိုခြင်း (Tantrums) ကို ငြိမ်းချမ်းစွာ ကိုင်တွယ်နည်း:</strong><br>• အသက် ၁ နှစ်ခွဲ–၃ နှစ်အတွင်း ကလေးများသည် စကားဖြင့် အပြည့်အဝ မပြောနိုင်သေး၍ ငိုယိုဆန္ဒပြတတ်ပါသည်။<br>• <strong>ပြုစုနည်း:</strong> (၁) မိဘက အရင် စိတ်တည်ငြိမ်အောင်ထားပါ၊ (၂) <em>"သားလေး ကစားချင်သေးလို့ စိတ်ဆိုးနေတာ မေမေသိတယ်"</em> ဟု စိတ်ခံစားမှုကို အသိအမှတ်ပြုပေးပါ၊ (၃) အန္တရာယ်ရှိသော အရာမှလွဲ၍ အာရုံလွှဲပေးပါ (ရိုက်နှက်ခြင်း မပြုပါနှင့်)။'
  },
  dental: {
    cls: 'alert-green',
    html: '<strong>🪥 ကလေး သွားတိုက်လေ့ကျင့်ခြင်း & သွားပိုးစားခြင်း ကာကွယ်နည်း:</strong><br>• ပထမဆုံး သွားစပေါက်သည်နှင့် နူးညံ့သော သွားပွတ်တံဖြင့် တစ်နေ့ ၂ ကြိမ် တိုက်ပေးပါ။<br>• <strong>သွားတိုက်ဆေး ပမာဏ:</strong> အသက် ၃ နှစ်အောက်တွင် <strong>ဆန်စေ့တစ်စေ့ခန့် (Smear)</strong> သာသုံးပြီး၊ ၃ နှစ်အထက်တွင် <strong>ပဲစေ့တစ်စေ့ခန့် (Pea-sized)</strong> သုံးပါ။<br>• <strong>ရှောင်ရန်:</strong> ညဘက် နို့ဗူးစို့ရင်း အိပ်ပျော်ခြင်း (Bottle Tooth Decay) ကို ရှောင်ကြဉ်ပြီး နို့သောက်ပြီးတိုင်း ရေအနည်းငယ် တိုက်ပေးပါ။'
  },
  burns: {
    cls: 'alert-red',
    html: '<strong>🩹 မတော်တဆ ထိခိုက်ဒဏ်ရာ & အပူလောင် ရှေးဦးသူနာပြု:</strong><br>• <strong>အပူလောင်ခြင်း:</strong> အပူလောင်သည့်နေရာကို <strong>ရေအေး (ပုံမှန်ရေဘုံဘိုင်ရေ) ဖြင့် မိနစ် ၁၅–၂၀ ကြာ</strong> လောင်းချပါ။ <strong>သွားတိုက်ဆေး၊ ငံပြာရည်၊ ဆီ၊ ရေခဲတုံး လုံးဝမလိမ်းပါနှင့်။</strong><br>• <strong>ဦးခေါင်းထိခိုက်မိခြင်း:</strong> ချော်လဲပြီးနောက် အန်ခြင်း၊ မှိန်းလွန်းခြင်း၊ မျက်စိသူငယ်အိမ် မညီခြင်း ရှိပါက ဆေးရုံချက်ချင်းပြပါ။'
  },
  avoid1y: {
    cls: 'alert-red',
    html: '<strong>🍯 အသက် ၁ နှစ်အောက် ကလေးငယ်များ လုံးဝမကျွေးရမည့် အစားအစာများ:</strong><br>• <strong>ပျားရည် (Honey):</strong> <em>Infant Botulism</em> ခေါ် ပြင်းထန်အဆိပ်သင့်ရောဂါ ဖြစ်စေနိုင်၍ ၁ နှစ်အောက် လုံးဝမတိုက်ရပါ။<br>• <strong>နွားနို့စစ်စစ် (Cow Milk):</strong> ကလေးကျောက်ကပ်နှင့် အစာအိမ်အတွက် ဝန်ပိစေ၍ ၁ နှစ်ပြည့်မှသာ တိုက်ပါ။<br>• <strong>ဆား၊ သကြား နှင့် အစေ့အဆန် အလုံးလိုက်:</strong> မြေပဲစေ့၊ စပျစ်သီးအလုံးလိုက်၊ သကြားလုံးများသည် လေပြွန်ထဲ နင်စေနိုင်ပါသည်။'
  },
  fp: {
    cls: 'alert-green',
    html: '<strong>🌸 မီးဖွားပြီးစ မိခင် သားဆက်ခြားနည်းလမ်းများ (Postpartum Family Planning):</strong><br>• <strong>WHO အကြံပြုချက်:</strong> မိခင်နှင့် ရင်သွေး ကျန်းမာရေးအတွက် နောက်ထပ်ကိုယ်ဝန်ကို အနည်းဆုံး <strong>၁၈ လမှ ၂၄ လ</strong> ခြားသင့်ပါသည်။<br>• <strong>နို့တိုက်မိခင်နှင့် သင့်တော်သော နည်းလမ်းများ:</strong> လက်မောင်းအရေပြားအောက်ထည့် သားဆက်ခြားပစ္စည်း (Implant)၊ သားအိမ်တွင်းထည့်ပစ္စည်း (IUD)၊ ၃ လခံထိုးဆေး (DMPA - မွေးပြီး ၆ ပတ်နောက်ပိုင်း) နှင့် Progestin သီးသန့် သောက်ဆေးများ (အီစထရိုဂျင်ပါသော ဆေးများသည် နို့ထွက်နည်းစေနိုင်၍ ရှောင်ပါ)။'
  },
  aircon: {
    cls: 'alert-amber',
    html: '<strong>❄️ ကလေးအခန်း Aircon & ပန်ကာ ဘေးကင်းစွာ အသုံးပြုနည်း:</strong><br>• အခန်းအပူချိန်ကို <strong>25°C – 26°C</strong> ဝန်းကျင်တွင် ထားပါ (အလွန်အေးလွန်းခြင်း မဖြစ်ပါစေနှင့်)။<br>• Aircon လေတိုက်ရိုက် ကလေးမျက်နှာနှင့် ကိုယ်ပေါ် မကျအောင် လေလမ်းကြောင်း (Swing) ကို အပေါ်သို့ ချိန်ထားပါ။ ၂ ပတ်တစ်ကြိမ် Aircon Filter ဆေးကြောပါ။'
  },
  medsafe: {
    cls: 'alert-red',
    html: '<strong>💊 ကလေးဆေးတိုက်နည်း အမှန် & ရှောင်ရန်အမှားများ:</strong><br>• မီးဖိုချောင်သုံး လက်ဖက်ရည်ဇွန်းအစား ဆေးဘူးပါ စကေးတိုင်း Dropper / Syringe ဖြင့်သာ တိုက်ပါ။<br>• ငိုနေချိန် လည်ချောင်းထဲ တည့်တည့်မညှစ်ဘဲ ပါးစောင်အတွင်းဘက်မှ ဖြည်းညှင်းစွာ တိုက်ပါ။<br>• အသက် ၁၆ နှစ်အောက် ကလေးများကို <strong>Aspirin</strong> လုံးဝမတိုက်ရပါ (Reye Syndrome အန္တရာယ်ရှိသည်)။'
  },
  weaning: {
    cls: 'alert-green',
    html: '<strong>🍼 မိခင်နို့ဖြတ်ခြင်း (Gentle Weaning) အဆင့်ဆင့်:</strong><br>• ရုတ်တရက် နို့ဖြတ်ခြင်းအစား ၂–၃ ပတ်အတွင်း တစ်နေ့လျှင် နို့တိုက်သည့် အကြိမ်ရေ ၁ ကြိမ်စီ လျှော့ချ၍ ဖြည်းဖြည်းချင်း ဖြတ်ပါ။<br>• မေမေ့ရင်သား တင်းမာနာကျင်ပါက ရေနွေးအိတ်ကပ်ပြီး နို့အနည်းငယ် ညှစ်ထုတ်ပေးပါ (နို့ခဲရောင်ရမ်းခြင်း Mastitis မဖြစ်စေရန်)။'
  }
});


function addBabyShoppingItem() {
  const name = document.getElementById('shopItemName')?.value.trim();
  const qty = document.getElementById('shopItemQty')?.value.trim() || '၁ ခု';
  const cost = parseInt(document.getElementById('shopItemCost')?.value || '0', 10) || 0;
  if (!name) { showToast('⚠️ ပစ္စည်းအမည် ထည့်ပါ'); return; }
  store.shoppingList = store.shoppingList || [];
  store.shoppingList.unshift({ id: 'sh_' + Date.now(), name, qty, cost, bought: false });
  saveStore();
  if (document.getElementById('shopItemName')) document.getElementById('shopItemName').value = '';
  if (document.getElementById('shopItemQty')) document.getElementById('shopItemQty').value = '';
  if (document.getElementById('shopItemCost')) document.getElementById('shopItemCost').value = '';
  renderBabyShoppingList();
}

function toggleShoppingBought(id) {
  const item = (store.shoppingList || []).find(i => i.id === id);
  if (item) { item.bought = !item.bought; saveStore(); renderBabyShoppingList(); }
}

function deleteShoppingItem(id) {
  store.shoppingList = (store.shoppingList || []).filter(i => i.id !== id);
  saveStore();
  renderBabyShoppingList();
}

function renderBabyShoppingList() {
  const box = document.getElementById('babyShoppingList');
  const totEl = document.getElementById('babyShoppingTotal');
  if (!box) return;
  const list = store.shoppingList || [];
  let total = 0;
  box.innerHTML = list.map(i => {
    total += i.cost || 0;
    return `<div style="display:flex; justify-content:space-between; align-items:center; padding:5px 8px; margin-bottom:4px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <label style="display:flex; align-items:center; gap:6px; text-decoration:${i.bought ? 'line-through' : 'none'}; opacity:${i.bought ? '0.6' : '1'}; cursor:pointer;">
        <input type="checkbox" ${i.bought ? 'checked' : ''} onchange="toggleShoppingBought('${i.id}')" />
        <span><strong>${i.name}</strong> (${i.qty}) ${i.cost ? `- ${i.cost.toLocaleString()} Ks` : ''}</span>
      </label>
      <button type="button" onclick="deleteShoppingItem('${i.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>`;
  }).join('');
  if (totEl) totEl.textContent = list.length ? `💰 စုစုပေါင်း ခန့်မှန်းကုန်ကျစရိတ်: ${total.toLocaleString()} ကျပ်` : '';
}

async function shareShoppingList() {
  const list = (store.shoppingList || []).filter(i => !i.bought);
  if (!list.length) { showToast('🛒 ဝယ်ယူရန်စာရင်း မရှိသေးပါ'); return; }
  const txt = '🛒 ကလေးအသုံးအဆောင် ဝယ်ယူရန်စာရင်း:\n' + list.map((i, idx) => `${idx+1}. ${i.name} (${i.qty})${i.cost ? ' - ' + i.cost.toLocaleString() + ' Ks' : ''}`).join('\n');
  if (navigator.share) {
    try { await navigator.share({ title: 'Baby Shopping List', text: txt }); return; } catch(e) {}
  }
  navigator.clipboard?.writeText(txt);
  showToast('📋 ဝယ်ရန်စာရင်း Copy ကူးပြီးပါပြီ');
}

function renderVaccineCountdown() {
  const box = document.getElementById('vaccineCountdownBox');
  if (!box) return;
  const child = getActiveChild();
  if (!child) {
    box.innerHTML = '💉 <strong>+ ကလေး</strong> ခလုတ်မှ မွေးသက္ကရာဇ် ထည့်သွင်းလိုက်သည်နှင့် မြန်မာနိုင်ငံ EPI ကာကွယ်ဆေးထိုးရမည့် ရက်စွဲနှင့် ကျန်ရှိရက်များကို အလိုအလျောက် တွက်ချက်ပြသပေးပါမည်။';
    return;
  }
  const nextVac = MYANMAR_VACCINES.find(v => !child.vaccinesDone?.[v.id]);
  if (!nextVac) {
    box.innerHTML = '🎉 ကလေးအသက်အလိုက် ထိုးရမည့် ကာကွယ်ဆေးအားလုံး ထိုးပြီးပါပြီ!';
    return;
  }
  const dueStr = addMonthsToDate(child.dob, nextVac.ageMonths);
  const diffDays = Math.ceil((new Date(dueStr) - new Date()) / 86400000);
  const dayText = diffDays > 0 ? `နောက်ထပ် <strong>${diffDays} ရက်</strong> အကြာ` : diffDays === 0 ? '<strong>ယနေ့</strong>' : `<strong>${Math.abs(diffDays)} ရက် ကျော်လွန်နေပါသည်</strong>`;
  box.innerHTML = `⏳ <strong>နောက်ထိုးရမည့် ကာကွယ်ဆေး:</strong> ${nextVac.ageLabel} — ${nextVac.name}<br>📅 ရက်စွဲ: <strong>${dueStr}</strong> (${dayText}) • <em>ကြိုတင်ပြင်ဆင်ရန်: ကာကွယ်ဆေးမှတ်တမ်းစာအုပ်နှင့် ချောင်ချိသောအဝတ်အစား ယူသွားပါ။</em>`;
}


const PRIMARY_TEETH_20 = [
  'အပေါ် ညာ အံဆုံး၂', 'အပေါ် ညာ အံဆုံး၁', 'အပေါ် ညာ အစွယ်', 'အပေါ် ညာ ရှေ့ဘေး', 'အပေါ် ညာ ရှေ့သွား',
  'အပေါ် ဘယ် ရှေ့သွား', 'အပေါ် ဘယ် ရှေ့ဘေး', 'အပေါ် ဘယ် အစွယ်', 'အပေါ် ဘယ် အံဆုံး၁', 'အပေါ် ဘယ် အံဆုံး၂',
  'အောက် ညာ အံဆုံး၂', 'အောက် ညာ အံဆုံး၁', 'အောက် ညာ အစွယ်', 'အောက် ညာ ရှေ့ဘေး', 'အောက် ညာ ရှေ့သွား',
  'အောက် ဘယ် ရှေ့သွား', 'အောက် ဘယ် ရှေ့ဘေး', 'အောက် ဘယ် အစွယ်', 'အောက် ဘယ် အံဆုံး၁', 'အောက် ဘယ် အံဆုံး၂'
];

function togglePrimaryTooth(idx) {
  const child = getActiveChild();
  if (!child) return;
  child.primaryTeethMap = child.primaryTeethMap || {};
  if (child.primaryTeethMap[idx]) {
    delete child.primaryTeethMap[idx];
  } else {
    child.primaryTeethMap[idx] = getLocalDateStr();
  }
  saveStore();
  renderInteractiveTeethingChart();
}

function renderInteractiveTeethingChart() {
  const grid = document.getElementById('interactiveTeethingGrid');
  if (!grid) return;
  const child = getActiveChild();
  if (!child) {
    grid.innerHTML = '<div style="grid-column:1/-1; font-size:0.8rem; color:var(--muted); padding:6px 0;">👶 <strong>+ ကလေး</strong> ထည့်သွင်းပြီးပါက ငယ်သွား အချောင်း ၂၀ စလုံး၏ သွားပေါက်ရက်စွဲများကို နှိပ်၍ မှတ်သားနိုင်ပါမည်။</div>';
    return;
  }
  const map = child.primaryTeethMap || {};
  grid.innerHTML = PRIMARY_TEETH_20.map((label, i) => {
    const dt = map[i];
    return `<button type="button" onclick="togglePrimaryTooth(${i})" style="padding:6px 4px; border-radius:8px; border:1px solid ${dt ? 'var(--primary)' : 'var(--border)'}; background:${dt ? 'var(--primary-light)' : 'var(--bg)'}; font-size:0.66rem; line-height:1.25; cursor:pointer; color:var(--text);">
      <div style="font-size:0.95rem;">${dt ? '🦷' : '▫️'}</div>
      <div style="font-weight:700;">${label}</div>
      ${dt ? `<div style="color:var(--primary); font-size:0.6rem;">${dt.slice(5)}</div>` : ''}
    </button>`;
  }).join('');
}

function logPottyEvent(status) {
  const child = getActiveChild();
  if (!child) return;
  child.pottyLogs = child.pottyLogs || [];
  child.pottyLogs.unshift({ id: 'pt_' + Date.now(), status, time: getNowDateTimeStr() });
  saveStore();
  
  showToast(status === 'success' ? '⭐ အိမ်သာတက် အောင်မြင်! ကြယ် ၁ ပွင့် ရရှိပါပြီ' : '💧 မှတ်တမ်းတင်ပြီးပါပြီ (အားမလျှော့ပါနှင့်)');
}

function renderPottyTracker() {
  const badge = document.getElementById('pottyStarsBadge');
  const box = document.getElementById('pottyLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  const logs = child.pottyLogs || [];
  const stars = logs.filter(l => l.status === 'success').length;
  if (badge) badge.textContent = `⭐ ${stars} ကြယ်`;
  box.innerHTML = logs.slice(0, 10).map(l => `
    <div style="padding:4px 8px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between;">
      <span>${l.status === 'success' ? '⭐ အောင်မြင်သည်' : '💧 မတော်တဆ စိုသွား'}</span>
      <span style="color:var(--muted);">${l.time}</span>
    </div>
  `).join('');
}

const EARLY_SCREENING_ITEMS = [
  { id: 'es_9m', label: '၉ လ: နာမည်ခေါ်လျှင် လှည့်ကြည့်ခြင်း၊ မျက်လုံးချင်းဆုံ၍ ပြုံးပြခြင်း' },
  { id: 'es_12m', label: '၁၂ လ: တာ့တာပြခြင်း၊ လက်ညှိုးထိုးပြခြင်း၊ မေမေ/ဖေဖေ ခေါ်စပြုခြင်း' },
  { id: 'es_18m', label: '၁၈ လ: စကားလုံး အနည်းဆုံး ၆–၁၀ လုံး ပြောနိုင်ခြင်း၊ လူကြီးခိုင်းတာ နားလည်ခြင်း' },
  { id: 'es_24m', label: '၂၄ လ: စကားလုံး ၂ လုံးတွဲ (ဥပမာ- ရေပေး) ပြောနိုင်ခြင်း၊ ကလေးချင်း စိတ်ဝင်စားခြင်း' }
];

function toggleEarlyScreening(id) {
  const child = getActiveChild();
  if (!child) return;
  child.earlyScreening = child.earlyScreening || {};
  child.earlyScreening[id] = !child.earlyScreening[id];
  saveStore();
  renderEarlyScreening();
}

function renderEarlyScreening() {
  const box = document.getElementById('earlyScreeningList');
  if (!box) return;
  const child = getActiveChild();
  if (!child) {
    box.innerHTML = '<div style="font-size:0.8rem; color:var(--muted); padding:6px 0;">👶 <strong>+ ကလေး</strong> ခလုတ်မှ ကလေးအချက်အလက် ထည့်သွင်းပြီးပါက မျက်လုံးချင်းဆုံမှု၊ နာမည်ခေါ်လှည့်ကြည့်မှုနှင့် စကားပြောဖွံ့ဖြိုးမှု စောင့်ကြည့်စစ်ဆေးချက်များကို အမှန်ခြစ်မှတ်သားနိုင်ပါမည်။</div>';
    return;
  }
  const done = child.earlyScreening || {};
  box.innerHTML = EARLY_SCREENING_ITEMS.map(item => `
    <label style="display:flex; align-items:flex-start; gap:8px; padding:6px 0; border-bottom:1px solid var(--border); cursor:pointer;">
      <input type="checkbox" ${done[item.id] ? 'checked' : ''} onchange="toggleEarlyScreening('${item.id}')" style="margin-top:3px;" />
      <span>${item.label}</span>
    </label>
  `).join('');
}


function runSafetyLookup() {
  const q = (document.getElementById('safetyLookupInput')?.value || '').trim().toLowerCase();
  const box = document.getElementById('safetyLookupResults');
  if (!box) return;
  if (!q) { box.innerHTML = ''; return; }
  const matches = Object.entries(CARE_ENCYCLOPEDIA_DATA).filter(([k, v]) => v.html.toLowerCase().includes(q));
  box.innerHTML = matches.length
    ? matches.slice(0, 3).map(([k, v]) => `<div class="${v.cls}" style="margin-bottom:6px;">${v.html}</div>`).join('')
    : '<div class="alert-amber">🔎 ရှာဖွေမှုနှင့် ကိုက်ညီသော အချက်အလက် မတွေ့ပါ (ဥပမာ - ပျားရည်၊ အဖျား၊ ဝမ်း၊ ချက်ကြိုး၊ သွား၊ Aircon ဟု ရိုက်ရှာပါ)။</div>';
}

function addTantrumLog() {
  const child = getActiveChild();
  if (!child) return;
  const trigger = document.getElementById('tantrumTrigger')?.value || '';
  const note = document.getElementById('tantrumNote')?.value.trim() || '';
  child.tantrumLogs = child.tantrumLogs || [];
  child.tantrumLogs.unshift({ id: 'tn_' + Date.now(), trigger, note, time: getNowDateTimeStr() });
  saveStore();
  if (document.getElementById('tantrumNote')) document.getElementById('tantrumNote').value = '';
  
  showToast('📝 မှတ်တမ်းသွင်းပြီးပါပြီ');
}

function renderTantrumLogs() {
  const box = document.getElementById('tantrumLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  box.innerHTML = (child.tantrumLogs || []).slice(0, 8).map(t => `
    <div style="padding:5px 8px; border-bottom:1px solid var(--border);">
      <strong>${t.trigger}</strong> <span style="color:var(--muted);">(${t.time})</span>${t.note ? ` — ${t.note}` : ''}
    </div>
  `).join('');
}


// ===== v18.0 CORE ENGINE: Missing Helpers, IndexedDB Unlimited Storage, SHA-256 PIN, WHO LMS Z-Score/Percentile, Dynamic Vaccines, 7/30-Day Clinical PDF & Weekly Auto-Backup =====

function getNowDateTimeStr() {
  return getLocalDateTimeStr().replace('T', ' ');
}

function getChildAgeMonths(dobStr, refDateStr = null) {
  return getAgeInMonths(dobStr, refDateStr);
}



async function hashPinSHA256(pin) {
  if (!window.crypto || !crypto.subtle) return 'fallback_' + pin;
  const bytes = new TextEncoder().encode('yinthway_v18_salt_' + pin);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

const WHO_WEIGHT_LMS = {
  boy: {
    0:[0.3487,3.3464,0.14602], 1:[0.2297,4.4709,0.13395], 2:[0.1970,5.5675,0.12385],
    3:[0.1738,6.3762,0.11727], 4:[0.1553,7.0023,0.11316], 5:[0.1395,7.5105,0.11080],
    6:[0.1257,7.9340,0.10958], 9:[0.0918,8.9014,0.10981], 12:[0.0647,9.6479,0.11177],
    18:[0.0235,10.9422,0.11590], 24:[-0.0087,12.1515,0.11942]
  },
  girl: {
    0:[0.3809,3.2322,0.14171], 1:[0.1714,4.1873,0.13724], 2:[0.0962,5.1282,0.13000],
    3:[0.0402,5.8458,0.12619], 4:[-0.0050,6.4237,0.12402], 5:[-0.0430,6.8985,0.12274],
    6:[-0.0756,7.2970,0.12204], 9:[-0.1525,8.2254,0.12174], 12:[-0.2098,8.9481,0.12268],
    18:[-0.2913,10.2266,0.12554], 24:[-0.3481,11.4775,0.12867]
  }
};

function computeWhoZScoreAndPercentile(gender, ageMonths, weightKg) {
  const table = gender === 'girl' ? WHO_WEIGHT_LMS.girl : WHO_WEIGHT_LMS.boy;
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let nearest = keys[0];
  for (const k of keys) if (Math.abs(k - ageMonths) < Math.abs(nearest - ageMonths)) nearest = k;
  const [L, M, S] = table[nearest];
  const z = (Math.pow(weightKg / M, L) - 1) / (L * S);
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  const percentile = Math.round((z > 0 ? 1 - p : p) * 100);
  return { z: +z.toFixed(2), percentile: Math.max(1, Math.min(99, percentile)), median: M };
}

async function loadDynamicVaccines() {
  try {
    const res = await fetch('vaccines.json');
    if (res.ok) {
      const extList = await res.json();
      if (Array.isArray(extList)) {
        extList.forEach(item => {
          if (!MYANMAR_VACCINES.some(v => v.id === item.id)) MYANMAR_VACCINES.push(item);
        });
      }
    }
  } catch (e) {}
  (store.customVaccines || []).forEach(cv => {
    if (!MYANMAR_VACCINES.some(v => v.id === cv.id)) MYANMAR_VACCINES.push(cv);
  });
}

function addCustomVaccineEntry() {
  const name = prompt('ထပ်တိုးလိုသော ကာကွယ်ဆေးအမည် ရိုက်ထည့်ပါ (ဥပမာ - Influenza / Chickenpox):');
  if (!name || !name.trim()) return;
  const months = parseInt(prompt('ထိုးရမည့် အသက် (လ အရေအတွက် ဥပမာ - 12):', '12') || '12', 10);
  const entry = {
    id: 'vc_' + Date.now(),
    ageMonths: isNaN(months) ? 12 : months,
    ageLabel: `အသက် ${isNaN(months) ? 12 : months} လ (အပိုဆောင်း)`,
    name: name.trim()
  };
  store.customVaccines = store.customVaccines || [];
  store.customVaccines.push(entry);
  MYANMAR_VACCINES.push(entry);
  saveStore();
  renderVaccines();
  renderVaccineCountdown();
  showToast('💉 အပိုကာကွယ်ဆေး စာရင်းထည့်သွင်းပြီးပါပြီ');
}
function buildClinicalSummaryData(child, days) {
  const isEn = store.settings?.lang === 'en';
  const cutoff = Date.now() - days * 86400000;
  const dLogs = (child.dailyLogs || []).filter(l => {
    const t = new Date((l.time || '').replace(' ', 'T')).getTime();
    return !isNaN(t) && t >= cutoff;
  });
  const hLogs = (child.healthLogs || []).filter(h => {
    const t = new Date((h.time || '').replace(' ', 'T')).getTime();
    return !isNaN(t) && t >= cutoff;
  });
  const feeds = dLogs.filter(l => l.type.includes('နို့')).length;
  const wetCount = dLogs.filter(l => l.type.includes('ဆီး/ဝမ်း') && (l.detail || '').includes('ဆီး')).length;
  const dirtyCount = dLogs.filter(l => l.type.includes('ဆီး/ဝမ်း') && (l.detail || '').includes('ဝမ်း')).length;
  const diapers = dLogs.filter(l => l.type.includes('ဆီး') || l.type.includes('ဝမ်း') || l.type.includes('ဒိုက်ပါ')).length;
  const sleepMin = dLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((a, b) => a + (b.sleepMin || 0), 0);
  const maxTemp = hLogs.filter(h => h.tempF).sort((a, b) => b.tempF - a.tempF)[0];
  const lastG = (child.growthLogs || []).slice(-1)[0];
  const medItems = hLogs.filter(h => h.med).slice(0, 12);

  const html = `
    <div style="border-bottom:2px solid #0284c7; padding-bottom:8px; margin-bottom:10px;">
      <div style="font-size:1.02rem; font-weight:800; color:#0284c7;">
        ${isEn ? `🩺 Doctor Clinical Summary (${days}-Day Report)` : `🩺 ဆရာဝန်ပြသရန် ${days} ရက်စာ ကျန်းမာရေးအကျဉ်းချုပ် (${days}-Day Summary)`}
      </div>
      <div style="font-size:0.8rem; color:var(--muted); margin-top:3px;">
        <strong>${isEn ? 'Name' : 'အမည်'}:</strong> ${child.name} |
        <strong>${isEn ? 'Age' : 'အသက်'}:</strong> ${calculateAgeText(child.dob)} |
        <strong>${isEn ? 'Blood' : 'သွေးအုပ်စု'}:</strong> ${child.blood || '-'} |
        <strong>${isEn ? 'Allergies' : 'ဓာတ်မတည့်မှု'}:</strong> ${child.allergy || (isEn ? 'None' : 'မရှိပါ')}
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
      <div style="border:1px solid var(--border); padding:9px; border-radius:8px; background:var(--bg);">
        <div style="font-weight:700; color:var(--primary);">🍼 ${isEn ? `Feeds (${days}d)` : `နို့သောက်နှုန်း (${days} ရက်)`}</div>
        <div style="font-size:0.95rem; font-weight:800; margin-top:2px;">${feeds} ${isEn ? 'times' : 'ကြိမ်'}</div>
        <div style="font-size:0.74rem; color:var(--muted);">${isEn ? 'Avg' : 'ပျမ်းမျှ'} ${(feeds / days).toFixed(1)} / ${isEn ? 'day' : 'ရက်'}</div>
      </div>
      <div style="border:1px solid var(--border); padding:9px; border-radius:8px; background:var(--bg);">
        <div style="font-weight:700; color:var(--primary);">🧷 ${isEn ? `Pee & Poop (${days}d)` : `ဆီး / ဝမ်း (${days} ရက်)`}</div>
        <div style="font-size:0.95rem; font-weight:800; margin-top:2px;">${diapers} ${isEn ? 'times' : 'ကြိမ်'}</div>
        <div style="font-size:0.74rem; color:var(--muted);">${isEn ? `Pee ${wetCount} · Poop ${dirtyCount}` : `ဆီး ${wetCount} · ဝမ်း ${dirtyCount}`}</div>
      </div>
      <div style="border:1px solid var(--border); padding:9px; border-radius:8px; background:var(--bg);">
        <div style="font-weight:700; color:var(--danger);">🌡️ ${isEn ? 'Peak Temperature' : 'အမြင့်ဆုံး ကိုယ်အပူချိန်'}</div>
        <div style="font-size:0.92rem; font-weight:800; margin-top:2px;">${maxTemp ? maxTemp.displayTemp : (isEn ? 'No fever recorded' : 'အဖျားမှတ်တမ်း မရှိပါ')}</div>
        <div style="font-size:0.74rem; color:var(--muted);">${maxTemp ? maxTemp.time : '-'}</div>
      </div>
      <div style="border:1px solid var(--border); padding:9px; border-radius:8px; background:var(--bg);">
        <div style="font-weight:700; color:var(--success);">⚖️ ${isEn ? 'Latest Weight & Sleep' : 'ကိုယ်အလေးချိန် & အိပ်ချိန်'}</div>
        <div style="font-size:0.92rem; font-weight:800; margin-top:2px;">${lastG?.weight ? `${lastG.weight} kg` : (child.birthWeight ? `${child.birthWeight} kg` : '-')}</div>
        <div style="font-size:0.74rem; color:var(--muted);">${isEn ? `Sleep: ${(sleepMin / 60).toFixed(1)} hrs` : `အိပ်ချိန်စုစုပေါင်း: ${(sleepMin / 60).toFixed(1)} နာရီ`}</div>
      </div>
    </div>

    <div style="font-weight:700; margin-bottom:5px; color:var(--primary);">💊 ${isEn ? 'Recent Medications & Fever Logs' : 'လတ်တလော တိုက်ထားသော ဆေးဝါးနှင့် ကျန်းမာရေးမှတ်တမ်း'}</div>
    <ul style="padding-left:18px; margin:0 0 8px; font-size:0.82rem;">
      ${medItems.map(h => `<li style="margin-bottom:4px;"><strong>${h.time}</strong> — ${h.med} ${h.displayTemp ? `(${h.displayTemp})` : ''} ${h.note ? `· ${h.note}` : ''}</li>`).join('')
        || `<li>${isEn ? 'No medication records in this period.' : 'ဤကာလအတွင်း ဆေးမှတ်တမ်း မရှိပါ။'}</li>`}
    </ul>
  `;

  const plainText = [
    `🩺 ${child.name} - ${days}-Day Clinical Summary`,
    `Age: ${calculateAgeText(child.dob)} | Blood: ${child.blood || '-'} | Allergies: ${child.allergy || 'None'}`,
    `• Feeds (${days}d): ${feeds} times (avg ${(feeds / days).toFixed(1)}/day)`,
    `• Diapers (${days}d): ${diapers} times (Pee: ${wetCount}, Poop: ${dirtyCount})`,
    `• Peak Temp: ${maxTemp ? `${maxTemp.displayTemp} (${maxTemp.time})` : 'None'}`,
    `• Weight: ${lastG?.weight ? `${lastG.weight} kg (${lastG.date})` : '-'}`,
    `• Recent Meds: ${medItems.map(h => `${h.time} ${h.med}`).join('; ') || 'None'}`
  ].join('\n');

  return { html, plainText };
}

function openClinicalSummaryModal(days = 7) {
  const child = getActiveChild();
  if (!child) {
    showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ');
    return;
  }
  activeClinicalSummaryDays = days;
  switchClinicalSummaryDays(days);
  document.getElementById('clinicalSummaryModal')?.classList.add('open');
}





// ===== v19.0.0: A4 Pediatric Health Passport, 3-Day Advance Vaccine Notifications & Widget Deep-Link =====
function printPediatricHealthPassport() {
  const child = getActiveChild();
  if (!child) return;
  const ageText = calculateAgeText(child.dob);
  const doneCount = MYANMAR_VACCINES.filter(v => child.vaccinesDone && child.vaccinesDone[v.id]).length;
  const teethCount = Object.keys(child.teethErupted || {}).length;
  const logs = child.growthLogs || [];
  const latestG = logs[logs.length - 1] || {};
  const whoSummary = evaluateWHO(child, logs);

  const vacRows = MYANMAR_VACCINES.map(v => {
    const d = child.vaccinesDone ? child.vaccinesDone[v.id] : null;
    return `<tr>
      <td>${v.ageLabel}</td>
      <td><strong>${v.name}</strong></td>
      <td>${d ? `<span style="color:#15803d;font-weight:700;">✅ ထိုးပြီး (${d})</span>` : '<span style="color:#b45309;">⏳ မထိုးရသေး</span>'}</td>
    </tr>`;
  }).join('');

  const growthRows = logs.slice(-8).map(g => `<tr>
    <td>${g.date}</td>
    <td>${getAgeInMonths(child.dob, g.date)} လ</td>
    <td>${g.weight != null ? g.weight + ' kg' : '-'}</td>
    <td>${g.height != null ? g.height + ' cm' : '-'}</td>
    <td>${g.head != null ? g.head + ' cm' : '-'}</td>
  </tr>`).join('') || '<tr><td colspan="5">ကြီးထွားမှု မှတ်တမ်း မရှိသေးပါ</td></tr>';

  const medRows = (child.healthLogs || []).filter(h => h.med || h.temp).slice(0, 8).map(h => `<tr>
    <td>${h.time}</td>
    <td>${h.displayTemp || (h.temp ? h.temp + '°F' : '-')}</td>
    <td>${h.med || '-'}</td>
    <td>${h.note || '-'}</td>
  </tr>`).join('') || '<tr><td colspan="4">ဆေးဝါးနှင့် အဖျားမှတ်တမ်း မရှိသေးပါ</td></tr>';

  const html = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8">
  <title>Pediatric Health Passport - ${child.name}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: 'Pyidaungsu', 'Myanmar Text', sans-serif; color: #0f172a; line-height: 1.5; font-size: 12.5px; }
    .passport-banner { background: linear-gradient(135deg, #0369a1, #2563eb); color: #fff; padding: 16px 20px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; }
    .passport-banner h1 { margin: 0; font-size: 19px; }
    .meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }
    .meta-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; background: #f8fafc; }
    h2 { font-size: 14px; color: #0369a1; border-bottom: 1.5px solid #bae6fd; padding-bottom: 4px; margin: 14px 0 8px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 10px; font-size: 11.8px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
    th { background: #e0f2fe; color: #0c4a6e; }
    .footer-sign { margin-top: 18px; display: flex; justify-content: space-between; font-size: 11px; color: #475569; border-top: 1px dashed #94a3b8; padding-top: 8px; }
  </style></head><body>
    <div class="passport-banner">
      <div>
        <h1>📘 ကလေးကျန်းမာရေး မှတ်တမ်းစာအုပ် (Pediatric Health Passport)</h1>
        <div>ရင်သွေးမှတ်တမ်း · Official Clinical Summary</div>
      </div>
      <div style="text-align:right;">
        <div><strong>ထုတ်ယူသည့်ရက်:</strong> ${getLocalDateStr()}</div>
        <div><strong>ကာကွယ်ဆေးပြီးစီးမှု:</strong> ${doneCount} / ${MYANMAR_VACCINES.length}</div>
      </div>
    </div>

    <div class="meta-grid">
      <div class="meta-box"><strong>အမည်:</strong> ${child.name} (${child.gender === 'boy' ? 'သား' : 'သမီး'})</div>
      <div class="meta-box"><strong>မွေးနေ့ / အသက်:</strong> ${child.dob} (${ageText})</div>
      <div class="meta-box"><strong>သွေးအုပ်စု:</strong> ${child.blood || 'မသိရသေး'}</div>
      <div class="meta-box"><strong>မွေးစ ကိုယ်အလေးချိန်:</strong> ${child.birthWeight ? child.birthWeight + ' kg' : '-'}</div>
      <div class="meta-box"><strong>နောက်ဆုံး တိုင်းတာမှု:</strong> ${latestG.weight ? latestG.weight + ' kg' : '-'} / ${latestG.height ? latestG.height + ' cm' : '-'}</div>
      <div class="meta-box"><strong>ငယ်သွားပေါက်မှု & ဓာတ်မတည့်:</strong> ${teethCount}/20 ချောင်း · ${child.allergy || 'မရှိပါ'}</div>
    </div>

    <div style="padding:8px 12px; background:#f0f9ff; border:1px solid #bae6fd; border-radius:8px; margin-bottom:10px;">
      <strong>WHO ကြီးထွားမှု သုံးသပ်ချက်:</strong> ${whoSummary}
    </div>

    <h2>💉 ၁။ ကာကွယ်ဆေးထိုးနှံမှု မှတ်တမ်း (Immunization Record)</h2>
    <table><thead><tr><th>အသက်အရွယ်</th><th>ကာကွယ်ဆေးအမည်</th><th>အခြေအနေ</th></tr></thead><tbody>${vacRows}</tbody></table>

    <h2>📈 ၂။ ကြီးထွားမှု မှတ်တမ်း (Growth & Anthropometry)</h2>
    <table><thead><tr><th>ရက်စွဲ</th><th>အသက်</th><th>ကိုယ်အလေးချိန်</th><th>အရပ်</th><th>ဦးခေါင်းလုံးပတ်</th></tr></thead><tbody>${growthRows}</tbody></table>

    <h2>🏥 ၃။ ဆေးဝါးနှင့် ကျန်းမာရေး မှတ်တမ်း (Clinical & Medication Log)</h2>
    <table><thead><tr><th>အချိန်</th><th>ကိုယ်အပူချိန်</th><th>တိုက်ကျွေးသောဆေး</th><th>မှတ်ချက်</th></tr></thead><tbody>${medRows}</tbody></table>

    <div class="footer-sign">
      <span>Generated by ရင်သွေးမှတ်တမ်း (BabyCare Super-App v19.0.0)</span>
      <span>ဆရာဝန် လက်မှတ် / မှတ်ချက်: ___________________________</span>
    </div>
    <script>window.onload = function(){ window.print(); };</script>
  </body></html>`;

  const w = window.open('', '_blank');
  if (w) {
    w.document.write(html);
    w.document.close();
  } else {
    triggerAndroidSafeDownload(html, 'text/html', `${child.name}-Health-Passport-${getLocalDateStr()}.html`);
    showToast('📘 Pediatric Health Passport ဖိုင် သိမ်းဆည်းပြီးပါပြီ');
  }
}

async function scheduleAdvanceVaccineNotifications() {
  const child = getActiveChild();
  if (!child || !child.dob) return;
  const dob = new Date(child.dob);
  if (isNaN(dob.getTime())) return;

  const Cap = window.Capacitor;
  const hasCapNotif = Cap && Cap.Plugins && Cap.Plugins.LocalNotifications;
  const now = new Date();
  const notifs = [];
  let nid = 8500;

  MYANMAR_VACCINES.forEach(v => {
    if (child.vaccinesDone && child.vaccinesDone[v.id]) return;
    const dueDate = new Date(dob);
    dueDate.setDate(dueDate.getDate() + Math.round((v.months || 0) * 30.4375));
    dueDate.setHours(9, 0, 0, 0);

    const preDate = new Date(dueDate);
    preDate.setDate(preDate.getDate() - 3);
    if (preDate > now && (preDate - now) < 60 * 86400000) {
      notifs.push({
        id: nid++,
        title: `💉 ကာကွယ်ဆေးထိုးရန် ၃ ရက်အလို (${child.name})`,
        body: `${v.name} (${v.ageLabel}) ထိုးနှံရန် ၃ ရက်သာ လိုပါတော့သည်။`,
        schedule: { at: preDate }
      });
    }
    if (dueDate > now && (dueDate - now) < 60 * 86400000) {
      notifs.push({
        id: nid++,
        title: `💉 ယနေ့ ကာကွယ်ဆေးထိုးရမည့်ရက် (${child.name})`,
        body: `${v.name} (${v.ageLabel}) ထိုးနှံရမည့် နေ့ရက် ဖြစ်ပါသည်။`,
        schedule: { at: dueDate }
      });
    }
  });

  if (hasCapNotif && notifs.length > 0) {
    try {
      const perm = await Cap.Plugins.LocalNotifications.checkPermissions();
      if (perm.display === 'granted') {
        await Cap.Plugins.LocalNotifications.schedule({ notifications: notifs });
      }
    } catch (e) {}
  }
}

function initV18Suite() {
  loadDynamicVaccines().then(() => {
    if (getActiveChild()) {
      renderVaccines();
      renderVaccineCountdown();
      scheduleAdvanceVaccineNotifications();
    }
    handleWidgetQuickLogDeepLink();
  });
}


// ===== v19.1: Backup to phone Downloads (offline) + restore from file =====
function getDownloadSaverPlugin() {
  const Cap = window.Capacitor;
  if (!Cap) return null;
  if (Cap.Plugins && Cap.Plugins.DownloadSaver) return Cap.Plugins.DownloadSaver;
  try { if (typeof Cap.registerPlugin === 'function') return Cap.registerPlugin('DownloadSaver'); } catch (e) {}
  return null;
}

function storeHasUserData() {
  return !!(store && Array.isArray(store.children) && store.children.length > 0);
}

function markBackupDone() {
  store.lastBackupAt = getLocalDateStr();
  saveStore();
  applySettingsUI();
  checkBackupReminder();
}

// Returns true when the file was saved. `silent` = automatic backup (no alert on failure).
async function saveBackupToDownloads(silent) {
  if (silent !== true) silent = false;
  if (!storeHasUserData()) {
    if (!silent) alert('Backup သိမ်းရန် မှတ်တမ်း မရှိသေးပါ။');
    return false;
  }
  const name = `BabyCare-Backup-${getLocalDateStr()}.json`;
  const prevBackupAt = store.lastBackupAt;
  store.lastBackupAt = getLocalDateStr(); // so the saved file itself carries the date
  const data = JSON.stringify(store);
  store.lastBackupAt = prevBackupAt;
  const native = getDownloadSaverPlugin();
  try {
    if (native && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      const res = await native.save({ name, data, mime: 'application/json' });
      markBackupDone();
      showToast('✅ Backup သိမ်းပြီး: ' + (res && res.path ? res.path : 'Download/BabyCare'));
      if (!silent) alert('Backup ဖိုင်ကို ' + (res && res.path ? res.path : 'Download/BabyCare') + ' ထဲတွင် သိမ်းပြီးပါပြီ။');
      return true;
    }
    // Browser / PWA fallback: normal file download
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    markBackupDone();
    showToast('✅ Backup ဖိုင် Download လုပ်ပြီးပါပြီ');
    return true;
  } catch (e) {
    if (!silent) alert('Backup မသိမ်းနိုင်ပါ: ' + (e && e.message ? e.message : e));
    return false;
  }
}

function validateBackupData(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.children)) return false;
  return data.children.every(c => c && typeof c === 'object' && c.id && c.name !== undefined);
}

function restoreBackupFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    let data;
    try { data = JSON.parse(e.target.result); } catch (err) { alert('ဖိုင်ဖတ်မရပါ။ BabyCare Backup (.json) ဖိုင် ဟုတ်/မဟုတ် စစ်ပါ။'); return; }
    if (!validateBackupData(data)) { alert('ဤဖိုင်သည် BabyCare Backup ပုံစံ မမှန်ပါ။'); return; }
    const info = `${data.children.length} ဦး (${data.children.map(c => c.name).join(', ')})`;
    if (!confirm(`လက်ရှိ မှတ်တမ်းအားလုံးကို Backup ဖိုင်ဖြင့် အစားထိုးမည် — ကလေး ${info}\nသေချာပါသလား?`)) return;
    // keep the current data once, in case the user picked the wrong file
    try { localStorage.setItem('babycare_pre_restore', JSON.stringify(store)); } catch (err) {}
    store = data;
    if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null };
    if (!store.emergencyContacts) store.emergencyContacts = [];
    if (!store.momCareLogs) store.momCareLogs = [];
    if (!store.momWaterByDate) store.momWaterByDate = {};
    if (!store.activeChildId || !store.children.some(c => c.id === store.activeChildId)) store.activeChildId = store.children[0] ? store.children[0].id : null;
    saveStore();
    applySettingsUI();
    closeSettings();
    if (store.children.length === 0) renderNoChildWelcomeState(); else renderAll();
    showToast('✅ ဒေတာ ပြန်သွင်းပြီးပါပြီ');
  };
  reader.readAsText(file);
  event.target.value = '';
}

function toggleAutoBackup() {
  const el = document.getElementById('autoBackupToggle');
  store.settings.autoBackup = !!(el && el.checked);
  saveStore();
}

function checkBackupReminder() {
  const banner = document.getElementById('backupReminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  const total = (child?.dailyLogs?.length || 0) + (child?.growthLogs?.length || 0) + (child?.healthLogs?.length || 0);
  const last = store.lastBackupAt ? new Date(store.lastBackupAt) : null;
  const days = last ? (Date.now() - last.getTime()) / 86400000 : 999;
  if (total >= 5 && days >= 7) {
    banner.innerHTML = `
      <div class="reminder-banner" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span>💾 Backup သိမ်းတာ ${last ? Math.floor(days) + ' ရက်ရှိပါပြီ' : 'မသိမ်းရသေးပါ'}။</span>
        <button class="btn-sm" style="background:var(--warning); color:white;" onclick="saveBackupToDownloads()">အခုသိမ်းမည်</button>
      </div>`;
  } else {
    banner.innerHTML = '';
  }
}

// Called once on startup: weekly automatic backup into Download/BabyCare (Android app only).
async function runAutoBackupIfDue() {
  const t = document.getElementById('autoBackupToggle');
  if (t) t.checked = store.settings.autoBackup !== false;
  checkBackupReminder();
  const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (!isNative || store.settings.autoBackup === false || !storeHasUserData()) return;
  const last = store.lastBackupAt ? new Date(store.lastBackupAt) : null;
  const days = last ? (Date.now() - last.getTime()) / 86400000 : 999;
  if (days >= 7) await saveBackupToDownloads(true);
}


// ===== v19.2: daily snapshots (kept in IndexedDB, 7 days) =====
const SNAP_PREFIX = 'snap_';
const SNAP_KEEP = 7;

async function createDailySnapshot(force) {
  if (!idbOk || !storeHasUserData()) return false; // never overwrite good snapshots with an empty store
  const key = SNAP_PREFIX + getLocalDateStr();
  try {
    if (!force && await idbGet(key)) return false;
    await idbSet(key, JSON.stringify(store));
    const keys = (await idbKeys()).filter(k => typeof k === 'string' && k.startsWith(SNAP_PREFIX)).sort();
    for (const old of keys.slice(0, Math.max(0, keys.length - SNAP_KEEP))) await idbDel(old);
    return true;
  } catch (e) { return false; }
}

async function renderSnapshotUI() {
  const box = document.getElementById('snapshotBox');
  if (!box) return;
  let keys = [];
  try { keys = idbOk ? (await idbKeys()).filter(k => typeof k === 'string' && k.startsWith(SNAP_PREFIX)).sort().reverse() : []; } catch (e) {}
  const rows = keys.map(k => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;padding:4px 0;border-bottom:1px dashed var(--border);">
      <span>🗂️ ${k.slice(SNAP_PREFIX.length)}</span>
      <button type="button" class="btn-sm" style="background:var(--primary);" onclick="restoreSnapshot('${k}')">ပြန်ထားမည်</button></div>`).join('');
  box.innerHTML = `<div style="font-weight:700;font-size:0.82rem;margin:4px 0;">🛟 နေ့စဉ် အလိုအလျောက် Snapshot (${SNAP_KEEP} ရက်စာ)</div>` +
    (rows || '<div style="font-size:0.76rem;color:var(--muted);">Snapshot မရှိသေးပါ</div>');
}

async function restoreSnapshot(key) {
  try {
    const raw = await idbGet(key);
    const data = raw ? JSON.parse(raw) : null;
    if (!validateBackupData(data)) { alert('Snapshot မတွေ့ပါ/ပျက်စီးနေပါသည်။'); return; }
    if (!confirm(`${key.slice(SNAP_PREFIX.length)} ရက်နေ့ Snapshot ဖြင့် လက်ရှိမှတ်တမ်းကို အစားထိုးမည်။ သေချာပါသလား?`)) return;
    await createDailySnapshot(true); // keep the current data as today's snapshot first
    store = data;
    normalizeStore();
    if (!store.activeChildId || !store.children.some(c => c.id === store.activeChildId)) store.activeChildId = store.children[0] ? store.children[0].id : null;
    await flushStore();
    closeSettings();
    if (store.children.length === 0) renderNoChildWelcomeState(); else renderAll();
    showToast('✅ Snapshot မှ ပြန်ထားပြီးပါပြီ');
  } catch (e) { alert('ပြန်ထားမရပါ။'); }
}

// ===== Boot: load data from IndexedDB first, then start the app =====
window.onload = async () => {
  try { await loadStore(); } catch (e) { normalizeStore(); }
  init();
  createDailySnapshot(false).then(renderSnapshotUI).catch(() => {});
};

function initBilingualObserver() {
  if (typeof MutationObserver === 'undefined' || !document.body) return;
  let queued = false;
  const obs = new MutationObserver(() => {
    if (store.settings?.lang !== 'en' || queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (store.settings?.lang === 'en') applyDeepBilingualDOM('en');
    });
  });
  obs.observe(document.body, { childList: true, subtree: true });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBilingualObserver);
} else {
  initBilingualObserver();
}
