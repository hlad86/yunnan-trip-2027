/* ==========================================================================
   Kembara Yunnan & Shangri-La 2027 — Verified Source Data Module
   Cross-checked against:
   1. Google Sheet "Kumming shangrila china 19-26 May 2026" (Tabs: 4 place, Day trip, Sheet1)
   2. Embedded tour brochures (Dali Explorer, JDSM One Day, TLG & Shangri-La, Kunming 1.5D, China Arrival Card)
   3. MANA Travel & Tours Quotation PDF (7D6N 4/6 Pax)
   4. Trip.com Private Muslim-Friendly Tour PDF (Product ID 73886799)
   5. Official Malaysia-China visa-free, Thailand TDAC & Consulate General of Malaysia in Kunming
   ========================================================================== */

window.YUNNAN_DATA = {
  meta: {
    tripTitle: { bm: "Kembara Yunnan & Shangri-La 2027", en: "Yunnan & Shangri-La Journey 2027" },
    routeShort: "KLIA → Bangkok → Kunming → Dali → Lijiang → JDSM → Shangri-La → Kunming → KLIA",
    startDateISO: "2027-05-19T14:10:00+08:00",
    endDateISO: "2027-05-26T22:10:00+08:00",
    dateRange: { bm: "Rabu 19 Mei – Rabu 26 Mei 2027 (8 Hari 7 Malam)", en: "Wed 19 May – Wed 26 May 2027 (8 Days 7 Nights)" },
    travelers: ["Hafizul", "Sani"],
    pax: 2,
    defaultRates: { rmbToMyr: 0.65, thbToMyr: 0.13 },
    sheetGrandTotal: 7485.0,
    sheetPerPax: 3742.5,
    sheetLandPerPax: 2287.0,
    lastSynced: "29 Dec 2026 · 13:19 MYT"
  },

  i18n: {
    bm: {
      skipToMain: "Langkau ke kandungan utama",
      brandTitle: "Kembara Yunnan 2027",
      offlineBadge: "Luar Talian",
      brandSub: "Kunming · Dali · Lijiang · JDSM · Shangri-La · 19–26 Mei 2027 · Hafizul & Sani",
      daysToGo: "hari lagi",
      printBtn: "Cetak PDF",
      navOverview: "Ringkasan & Peta",
      navItinerary: "Itinerari",
      navBudget: "Bajet & Kongsi",
      navHalal: "Halal & Kad Cina",
      navPrep: "Persediaan",
      navAdvisor: "Nasihat & SOS",
      mobOverview: "Peta",
      mobItinerary: "Hari",
      mobBudget: "Bajet",
      mobHalal: "Halal",
      mobPrep: "Semak",
      mobAdvisor: "SOS",
      footerTitle: "Kembara Yunnan & Shangri-La 2027",
      footerMeta: " · Sumber disahkan dari Google Sheet, MANA PDF & Trip.com PDF · 100% luar talian & tiada CDN luaran",
      exportJson: "Eksport Data JSON",
      importJson: "Import JSON",
      resetData: "Set Semula Asal",
      prev: "Sebelum",
      next: "Seterusnya",
      copyZh: "Salin Teks Cina",
      speakZh: "Sebut",
      addExpenseTitle: "Tambah Perbelanjaan / Bayaran",
      expLabel: "Penerangan",
      expDay: "Hari",
      expCat: "Kategori",
      expAmount: "Jumlah (MYR, 2 pax)",
      expPayer: "Dibayar oleh",
      cancel: "Batal",
      save: "Simpan"
    },
    en: {
      skipToMain: "Skip to main content",
      brandTitle: "Yunnan Journey 2027",
      offlineBadge: "Offline Ready",
      brandSub: "Kunming · Dali · Lijiang · JDSM · Shangri-La · 19–26 May 2027 · Hafizul & Sani",
      daysToGo: "days left",
      printBtn: "Print PDF",
      navOverview: "Overview & Map",
      navItinerary: "Itinerary",
      navBudget: "Budget & Split",
      navHalal: "Halal & Flashcards",
      navPrep: "Prep & Pack",
      navAdvisor: "Advisor & SOS",
      mobOverview: "Map",
      mobItinerary: "Days",
      mobBudget: "Budget",
      mobHalal: "Halal",
      mobPrep: "Prep",
      mobAdvisor: "SOS",
      footerTitle: "Yunnan & Shangri-La Journey 2027",
      footerMeta: " · Verified from Google Sheet, MANA PDF & Trip.com PDF · 100% offline & zero external CDNs",
      exportJson: "Export JSON",
      importJson: "Import JSON",
      resetData: "Reset Defaults",
      prev: "Prev",
      next: "Next",
      copyZh: "Copy Chinese",
      speakZh: "Speak",
      addExpenseTitle: "Add Expense / Payment",
      expLabel: "Description",
      expDay: "Day",
      expCat: "Category",
      expAmount: "Amount (MYR, 2 pax)",
      expPayer: "Paid by",
      cancel: "Cancel",
      save: "Save"
    }
  },

  mapCities: [
    {
      id: "kul",
      name: "Kuala Lumpur (KLIA)",
      zh: "吉隆坡",
      addrZh: "吉隆坡国际机场 第一航站楼 (KLIA T1)",
      x: 105, y: 382,
      alt: "60 m",
      nights: "—",
      days: [0, 7],
      temp: "28–33°C",
      role: { bm: "Berlepas & Pulang", en: "Departure & Return" },
      highlight: { bm: "KLIA Terminal 1 · Thai Airways TG416 / TG419", en: "KLIA Terminal 1 · Thai Airways TG416 / TG419" }
    },
    {
      id: "bkk",
      name: "Bangkok (BKK)",
      zh: "曼谷",
      addrZh: "Al Meroz Hotel Bangkok, 4 Ramkhamhaeng Soi 5, Suan Luang",
      x: 215, y: 342,
      alt: "2 m",
      nights: "1",
      days: [0, 7],
      temp: "28–35°C",
      role: { bm: "Transit 19j 40m & Makan Malam Cruise", en: "19h 40m Layover & Dinner Cruise" },
      highlight: { bm: "Al Meroz Halal Hotel (DIBAYAR) · Riverside Faraya Cruise · Wajib TDAC", en: "Al Meroz Halal Hotel (PAID) · Riverside Faraya Cruise · TDAC Required" }
    },
    {
      id: "kmg",
      name: "Kunming (KMG)",
      zh: "昆明",
      addrZh: "昆明火车站旁 / 顺城清真寺 (Kunming Station / Shuncheng Mosque)",
      x: 525, y: 268,
      alt: "1,900 m",
      nights: "2",
      days: [1, 6, 7],
      temp: "15–26°C",
      role: { bm: "Gerbang Utama Yunnan", en: "Yunnan Gateway City" },
      highlight: { bm: "Masjid Shuncheng · Nanping St · Mixue 1,800m² · Dounan Flower Market · Green Lake", en: "Shuncheng Mosque · Nanping St · Mixue 1,800m² · Dounan Flower Market · Green Lake" }
    },
    {
      id: "dali",
      name: "Dali",
      zh: "大理",
      addrZh: "大理花间恋居民宿 (磻溪S湾店) · 大理市银桥镇磻溪村",
      x: 365, y: 222,
      alt: "2,000 m",
      nights: "1",
      days: [2, 3],
      temp: "14–25°C",
      role: { bm: "Tasik Erhai & Kampung Bai", en: "Erhai Lake & Bai Heritage" },
      highlight: { bm: "Santorini · Shuanglang · Xizhou · Dali Old Town · Panxi S-Bend Sunrise", en: "Santorini · Shuanglang · Xizhou · Dali Old Town · Panxi S-Bend Sunrise" }
    },
    {
      id: "lijiang",
      name: "Lijiang",
      zh: "丽江",
      addrZh: "丽江古城南门 (Lijiang Old Town South Gate — 下车不拖行李)",
      x: 335, y: 142,
      alt: "2,400 m",
      nights: "2",
      days: [3, 4],
      temp: "12–23°C",
      role: { bm: "Pekan Purba Naxi", en: "Naxi Ancient Town" },
      highlight: { bm: "Dayan Old Town · South Gate Halal · Black Dragon Pool · Lijiang Great Mosque", en: "Dayan Old Town · South Gate Halal · Black Dragon Pool · Lijiang Great Mosque" }
    },
    {
      id: "jdsm",
      name: "Jade Dragon Snow Mtn",
      zh: "玉龙雪山",
      addrZh: "玉龙雪山景区游客中心 (Jade Dragon Snow Mountain Visitor Center)",
      x: 392, y: 98,
      alt: "4,680 m",
      nights: "0",
      days: [4],
      temp: "0–10°C",
      role: { bm: "Puncak Tertinggi Lawatan", en: "Highest Trip Peak" },
      highlight: { bm: "Glacier Cableway 4,506m · Boardwalk 4,680m · Blue Moon Valley · Impression Show", en: "Glacier Cableway 4,506m · Boardwalk 4,680m · Blue Moon Valley · Impression Show" }
    },
    {
      id: "tlg",
      name: "Tiger Leaping Gorge",
      zh: "虎跳峡",
      addrZh: "香格里拉虎跳峡景区 (上虎跳峡入口)",
      x: 270, y: 105,
      alt: "1,800 m",
      nights: "0",
      days: [5],
      temp: "10–21°C",
      role: { bm: "Gaung Sungai Jinsha", en: "Jinsha River Gorge" },
      highlight: { bm: "Platform Jeram Yangtze · Eskalator (¥80 opsional) · Cliffside Cafe", en: "Yangtze Rapids Deck · Escalator (¥80 optional) · Cliffside Cafe" }
    },
    {
      id: "shangrila",
      name: "Shangri-La",
      zh: "香格里拉",
      addrZh: "香格里拉独克宗古城 (Dukezong Old Town · 月光广场)",
      x: 215, y: 54,
      alt: "3,200 m",
      nights: "1",
      days: [5, 6],
      temp: "6–18°C",
      role: { bm: "Altitud Tinggi Tibet", en: "High-Altitude Tibet Culture" },
      highlight: { bm: "Napa Lake · Dukezong Old Town · Roda Doa 16-tan · Hotpot Yak Halal", en: "Napa Lake · Dukezong Old Town · 16-ton Prayer Wheel · Halal Yak Hotpot" }
    }
  ],

  routeSegments: [
    { from: "kul", to: "bkk", mode: "flight", label: "TG416 · 14:10–15:15", day: 0 },
    { from: "bkk", to: "kmg", mode: "flight", label: "TG612 · 10:55–14:05", day: 1 },
    { from: "kmg", to: "dali", mode: "train", label: "D8652 · 1j 55m · ¥145", day: 2 },
    { from: "dali", to: "lijiang", mode: "train", label: "C319 · 2j 02m · ¥80", day: 3 },
    { from: "lijiang", to: "jdsm", mode: "car", label: "Private MPV · 40 min", day: 4 },
    { from: "lijiang", to: "tlg", mode: "car", label: "Private Tour · ~1.5j", day: 5 },
    { from: "tlg", to: "shangrila", mode: "car", label: "Napa Lake · Dukezong", day: 5 },
    { from: "shangrila", to: "kmg", mode: "train", label: "C644 · 5j 28m · 1st Class", day: 6 },
    { from: "kmg", to: "bkk", mode: "flight", label: "TG613 · 15:20–16:35", day: 7 },
    { from: "bkk", to: "kul", mode: "flight", label: "TG419 · 19:00–22:10", day: 7 }
  ],

  deadlines: [
    {
      date: "6 Mei 2027",
      title: { bm: "Buka Tiket Tren D8652 (KMG → Dali)", en: "D8652 Train Opens (KMG → Dali)" },
      sub: { bm: "15 hari sebelum · 07:13 → 09:08 (¥145)", en: "15 days prior · 07:13 → 09:08 (¥145)" },
      tone: "train"
    },
    {
      date: "7 Mei 2027",
      title: { bm: "Buka Tiket Tren C319 (Dali → Lijiang)", en: "C319 Train Opens (Dali → Lijiang)" },
      sub: { bm: "15 hari sebelum · 11:24 → 13:26 (¥80)", en: "15 days prior · 11:24 → 13:26 (¥80)" },
      tone: "train"
    },
    {
      date: "10 Mei 2027",
      title: { bm: "KRITIKAL: Tren C644 (Shangri-La → KMG)", en: "CRITICAL: C644 Train (Shangri-La → KMG)" },
      sub: { bm: "Laluan paling laris! 07:22 → 12:50 (1st Class)", en: "High sell-out risk! 07:22 → 12:50 (1st Class)" },
      tone: "urgent"
    },
    {
      date: "16–19 Mei 2027",
      title: { bm: "Hantar TDAC Thailand & MOML + Kad China", en: "Submit Thailand TDAC, MOML & China Card" },
      sub: { bm: "TDAC 3 hari sebelum · MOML 48j sebelum (17 Mei)", en: "TDAC 3 days prior · MOML 48h prior (17 May)" },
      tone: "warn"
    }
  ],

  days: [
    {
      dayNum: 0,
      code: "H0",
      dateLabel: "19 Mei",
      weekday: { bm: "Rabu", en: "Wednesday" },
      fullDate: { bm: "Rabu, 19 Mei 2027", en: "Wednesday, 19 May 2027" },
      cityId: "bkk",
      cityShort: "Bangkok",
      title: { bm: "KLIA → Bangkok (Transit 19j 40m)", en: "KLIA → Bangkok (19h 40m Transit)" },
      altSleepM: 2,
      altPeakM: 60,
      altZone: "safe",
      tempMin: 28,
      tempMax: 35,
      weather: { bm: "Panas & lembap (28°C–35°C) · Kasual & ringan", en: "Hot & humid (28°C–35°C) · Light casual wear" },
      tickets: [
        {
          type: "flight",
          carrier: "Thai Airways",
          code: "TG416",
          cls: "Economy · MOML",
          depTime: "14:10",
          depStation: "KUL (KLIA T1)",
          arrTime: "15:15",
          arrStation: "BKK (Suvarnabhumi)",
          duration: "2j 05m (KUL GMT+8→BKK GMT+7)",
          fare: "RM1,455.50 (pergi, bajet)",
          bookingNote: { bm: "KUL–BKK halal automatik; mohon MOML untuk semua 4 sektor 48j sebelum!", en: "KUL–BKK halal default; request MOML on all 4 sectors 48h+ prior!" },
          bookDate: "Deadline MOML: 17 Mei 2027"
        }
      ],
      timeline: [
        { time: "11:00", title: { bm: "Daftar masuk KLIA Terminal 1", en: "Check-in at KLIA Terminal 1" }, detail: { bm: "Pastikan baju tukar 1 malam & barang penting dalam bagasi kabin (hand-carry).", en: "Keep 1 night's change of clothes & essentials in hand-carry bag." } },
        { time: "14:10", title: { bm: "Berlepas KUL ➔ BKK (TG416)", en: "Depart KUL ➔ BKK (TG416)" }, detail: { bm: "Mendarat 15:15 waktu Bangkok (GMT+7, 1 jam lambat dari Malaysia).", en: "Land 15:15 Bangkok time (GMT+7, 1 hour behind Malaysia)." } },
        { time: "16:00", title: { bm: "Imigresen Thailand (Wajib TDAC!)", en: "Thai Immigration (TDAC Mandatory!)" }, detail: { bm: "Kerana keluar lapangan terbang untuk transit 19j 40m (15:15–10:55), wajib isi Thailand Digital Arrival Card 16–19 Mei.", en: "Exiting airport for 19h 40m layover (15:15–10:55) requires free TDAC submitted 16–19 May." } },
        { time: "19:00", title: { bm: "Riverside Faraya Halal Dinner Cruise", en: "Riverside Faraya Halal Dinner Cruise" }, detail: { bm: "Makan malam halal Thai di Asiatique riverfront (~RM114.50/pax melalui Klook).", en: "Halal Thai dinner cruise at Asiatique riverfront (~RM114.50/pax via Klook)." } },
        { time: "22:00", title: { bm: "Daftar masuk Al Meroz Hotel Bangkok", en: "Check-in Al Meroz Hotel Bangkok" }, detail: { bm: "Hotel mesra Muslim terkemuka di Bangkok bersama sarapan halal.", en: "Leading halal hotel in Bangkok with halal breakfast." } }
      ],
      meals: [
        { slot: { bm: "Dalam Penerbangan", en: "In-Flight" }, text: { bm: "Hidangan Halal Thai Airways (TG416 KUL–BKK).", en: "Thai Airways Halal Meal (TG416 KUL–BKK)." } },
        { slot: { bm: "Makan Malam", en: "Dinner" }, text: { bm: "Riverside Faraya Halal Dinner Cruise di Asiatique (RM114.50/pax Klook).", en: "Riverside Faraya Halal Dinner Cruise at Asiatique (RM114.50/pax Klook)." } }
      ],
      hotel: {
        name: "Al Meroz Hotel Bangkok",
        status: "booked",
        paidBy: "Hafizul",
        totalPaid: 300,
        perNightNote: { bm: "~RM149/mlm kongsi 2 · Sarapan halal · DIBAYAR RM300 (RM150/pax)", en: "~RM149/night shared · Halal breakfast · PAID RM300 (RM150/pax)" },
        url: "https://www.agoda.com/al-meroz-hotel-bangkok-the-leading-halal-hotel/hotel/bangkok-th.html?countryId=106&currencyCode=MYR&adults=2&rooms=1"
      },
      colGNote: "Makan: RM40 (1 pax)",
      links: [
        { label: "Klook · Riverside Faraya Cruise", url: "https://www.klook.com/activity/145605-riverside-faraya-cruise-in-bangkok-halal/" },
        { label: "Portal Rasmi TDAC Thailand", url: "https://tdac.immigration.go.th" },
        { label: "Tips Muslim Yunnan", url: "https://www.yunnanexploration.com/muslim-travel-tips-when-travel-to-yunnan-china-for-muslim-travelers.html" }
      ],
      proTip: {
        bm: "JANGAN beli cecair atau minyak wangi >100ml di Duty Free KLIA kerana anda perlu melepasi pemeriksaan sekuriti Bangkok esok pagi! Bawa baju tukar dalam hand-carry.",
        en: "DO NOT buy liquids or perfumes >100ml at KLIA Duty Free — you must clear Bangkok security again tomorrow morning! Pack a spare outfit in hand-carry."
      }
    },
    {
      dayNum: 1,
      code: "H1",
      dateLabel: "20 Mei",
      weekday: { bm: "Khamis", en: "Thursday" },
      fullDate: { bm: "Khamis, 20 Mei 2027", en: "Thursday, 20 May 2027" },
      cityId: "kmg",
      cityShort: "Kunming",
      title: { bm: "Bangkok ✈️ Kunming (Tiba & Shuncheng)", en: "Bangkok ✈️ Kunming (Arrival & Shuncheng)" },
      altSleepM: 1900,
      altPeakM: 1900,
      altZone: "safe",
      tempMin: 15,
      tempMax: 26,
      weather: { bm: "15°C–26°C · T-shirt & lapisan luar nipis; mungkin hujan petang", en: "15°C–26°C · T-shirt + light layer; possible afternoon shower" },
      tickets: [
        {
          type: "flight",
          carrier: "Thai Airways",
          code: "TG612",
          cls: "Economy · Request MOML",
          depTime: "10:55",
          depStation: "BKK (Suvarnabhumi)",
          arrTime: "14:05",
          arrStation: "KMG (Changshui)",
          duration: "2j 10m (BKK GMT+7→KMG GMT+8)",
          fare: "Termasuk tiket pergi",
          bookingNote: { bm: "Isi China Online Arrival Card (s.nia.gov.cn) sebelum berlepas!", en: "Fill China Online Arrival Card (s.nia.gov.cn) before flying!" },
          bookDate: "Visa-Free Malaysia 30 Hari"
        }
      ],
      timeline: [
        { time: "10:55", title: { bm: "Berlepas BKK ➔ KMG (TG612)", en: "Depart BKK ➔ KMG (TG612)" }, detail: { bm: "Mendarat di Lapangan Terbang Antarabangsa Kunming Changshui 14:05 waktu China (GMT+8).", en: "Land Kunming Changshui Intl Airport 14:05 China time (GMT+8)." } },
        { time: "14:45", title: { bm: "Aktifkan e-SIM & Didi ke bandar", en: "Activate e-SIM & Didi to city" }, detail: { bm: "Tebus Didi melalui aplikasi Alipay (~35 minit / ¥70) atau Metro Line 6. Roaming Malaysia pintas firewall secara automatik.", en: "Book Didi via Alipay mini-program (~35 min / ¥70) or Metro Line 6. Roaming auto-bypasses China firewall." } },
        { time: "16:00", title: { bm: "Solat & Teroka Masjid Shuncheng (顺城清真寺)", en: "Pray & Visit Shuncheng Mosque (顺城清真寺)" }, detail: { bm: "Masjid bersejarah 600 tahun di tengah Kunming, dikelilingi jalan makanan halal paling meriah.", en: "Historic 600-year-old mosque in central Kunming beside the bustling Muslim quarter." } },
        { time: "17:30", title: { bm: "Jalan Santai Nanping Street & Kunming Old St", en: "Stroll Nanping Street & Kunming Old St" }, detail: { bm: "Opsional: Bergambar di Golden Horse & Jade Rooster Archways (金马碧鸡坊) ketika lampu senja menyala!", en: "Optional: Photograph Golden Horse & Jade Rooster Archways (金马碧鸡坊) illuminated at dusk!" } },
        { time: "19:30", title: { bm: "Makan Malam Itik Panggang Halal Yisongting", en: "Dinner: Halal Roast Duck at Yisongting" }, detail: { bm: "Itik panggang berkulit rangup halal di 清真伊松亭烤鸭.", en: "Famous crispy-skin halal roast duck at 清真伊松亭烤鸭." } }
      ],
      meals: [
        { slot: { bm: "Tengah Hari / Petang", en: "Lunch / Snack" }, text: { bm: "Sate kambing bakar jintan (Kao Yangrou Chuan) & pau daging di Shuncheng Halal Street.", en: "Cumin lamb skewers (Kao Yangrou Chuan) & beef buns at Shuncheng Halal Street." } },
        { slot: { bm: "Makan Malam", en: "Dinner" }, text: { bm: "Itik panggang halal di Restoran Yisongting (清真伊松亭烤鸭).", en: "Halal roast duck at Yisongting Restaurant (清真伊松亭烤鸭)." } }
      ],
      hotel: {
        name: "Jiangye Chain Hotel (Kunming Station)",
        status: "booked",
        paidBy: "Hafizul",
        totalPaid: 200,
        perNightNote: { bm: "Jarak jalan kaki ke Kunming Station (penting untuk tren 07:13 esok!) · DIBAYAR RM200 (RM100/pax)", en: "Walking distance to Kunming Station (ideal for 07:13 train!) · PAID RM200 (RM100/pax)" },
        url: "https://www.trip.com/w/H9bENSQhCX2"
      },
      colGNote: "Didi/Metro: RM25 · Hotel: RM100 · Makan: RM60 · e-SIM: RM70",
      links: [
        { label: "China Online Arrival Card (NIA)", url: "https://s.nia.gov.cn/ArrivalCardFillingPC/" },
        { label: "Video Halal Kunming (TikTok)", url: "https://www.tiktok.com/@bellapark1310/video/7491118505165638930" },
        { label: "Trip.com · Jiangye Chain Hotel (KMG Stn)", url: "https://www.trip.com/w/H9bENSQhCX2" }
      ],
      specialAction: { id: "kunming-citywalk", label: { bm: "Lihat Pelan Kunming 1.5 Hari (Citywalk)", en: "View 1.5-Day Kunming Citywalk Plan" } },
      proTip: {
        bm: "Sediakan payung lipat UV kerana hujung Mei kerap hujan petang. Simpan alamat hotel dalam tulisan Cina untuk ditunjukkan kepada pemandu Didi. Power bank wajib <= 100Wh & label jelas!",
        en: "Pack a compact UV umbrella for late-May afternoon showers. Save hotel address in Chinese for Didi drivers. Power banks must be <= 100Wh with clearly printed capacity labels!"
      }
    },
    {
      dayNum: 2,
      code: "H2",
      dateLabel: "21 Mei",
      weekday: { bm: "Jumaat", en: "Friday" },
      fullDate: { bm: "Jumaat, 21 Mei 2027", en: "Friday, 21 May 2027" },
      cityId: "dali",
      cityShort: "Dali",
      title: { bm: "Kunming 🚆 Dali (Private Tour Tasik Erhai)", en: "Kunming 🚆 Dali (Erhai Lake Private Tour)" },
      altSleepM: 2000,
      altPeakM: 2000,
      altZone: "safe",
      tempMin: 14,
      tempMax: 25,
      weather: { bm: "14°C–25°C · Amat selesa; jaket ringan / cardigan malam", en: "14°C–25°C · Very comfortable; light jacket/cardigan at night" },
      tickets: [
        {
          type: "train",
          carrier: "CRH Bullet Train",
          code: "D8652",
          cls: "2nd Class",
          depTime: "07:13",
          depStation: "Kunming (昆明站)",
          arrTime: "09:08",
          arrStation: "Dali (大理站)",
          duration: "1j 55m",
          fare: "¥145 (~RM75/pax)",
          bookingNote: { bm: "Guna Manual Lane (人工通道) untuk imbas pasport! Tiba stesen 45 min awal.", en: "Use Manual Lane (人工通道) for passport scan! Arrive 45 min early." },
          bookDate: "Buka tempahan: 6 Mei 2027"
        }
      ],
      timeline: [
        { time: "06:20", title: { bm: "Berjalan ke Kunming Station (45 min sebelum)", en: "Arrive Kunming Station (45 min early)" }, detail: { bm: "Imbasan keselamatan X-ray beg. Tiada tiket kertas — guna pasport asal.", en: "X-ray luggage security. No paper ticket — scan original passport." } },
        { time: "07:13", title: { bm: "Bullet Train D8652 ➔ Dali (Tiba 09:08)", en: "Bullet Train D8652 ➔ Dali (Arr 09:08)" }, detail: { bm: "Simpan beg besar dalam bonet MPV charter sepanjang lawatan Dali.", en: "Store main luggage in charter MPV boot throughout the Dali tour." } },
        { time: "09:20", title: { bm: "Private Tour Dali · Hentian 1: Santorini (理想邦)", en: "Dali Private Tour · Stop 1: Santorini (理想邦)" }, detail: { bm: "Pakej CNY 150/pax atau charter 5-seat ¥500 / 7-seat ¥600–800 (9j / 150km, lebih masa ¥50/jam). Tiba 10:00.", en: "CNY 150/pax or charter 5-seat ¥500 / 7-seat ¥600–800 (9h / 150km, overtime ¥50/hr). Reach 10:00." } },
        { time: "12:30", title: { bm: "Shuanglang Ancient Town (双廊古镇)", en: "Shuanglang Ancient Town (双廊古镇)" }, detail: { bm: "Pekan tepi tasik timur laut menghadap Gunung Cangshan. Rehat & makan tengah hari.", en: "Lakeside town facing Cangshan Mountain. Relaxing waterfront lunch stop." } },
        { time: "15:00", title: { bm: "Xizhou Bai Ethnic Traditional Village (喜洲古镇)", en: "Xizhou Bai Ethnic Village (喜洲古镇)" }, detail: { bm: "Seni bina halaman rumah etnik Bai klasik & roti leper segar Xizhou Baba.", en: "Traditional Bai courtyard architecture & freshly baked Xizhou Baba flatbread." } },
        { time: "17:00", title: { bm: "Dali Ancient City & Three Pagodas (Photo Stop)", en: "Dali Ancient City & Three Pagodas (Photo Stop)" }, detail: { bm: "Teroka South Gate, Foreigner Street waktu senja, kemudian pemandu hantar ke homestay.", en: "Explore South Gate & Foreigner Street at dusk, then transfer to lakeside homestay." } }
      ],
      meals: [
        { slot: { bm: "Tengah Hari", en: "Lunch" }, text: { bm: "Sup mi daging lembu Bai berhampiran Dali Railway / Shuanglang.", en: "Bai beef noodle soup near Dali Railway / Shuanglang." } },
        { slot: { bm: "Makan Malam", en: "Dinner" }, text: { bm: "Halal Dali Stewed Carp / Beef Hotpot di luar Erhai Gate (大理洱海门).", en: "Halal Dali Stewed Carp / Beef Hotpot outside Erhai Gate." } }
      ],
      hotel: {
        name: "Dali Huajian Lianju Homestay (大理花间恋居 · 磻溪S湾)",
        status: "pending",
        paidBy: null,
        totalPaid: 0,
        perNightNote: { bm: "Homestay milik Muslim · Sarapan halal · 9.9/10 (127 ulasan) · 5 minit jalan kaki ke S-Bend! BELUM DITEMPAH.", en: "Muslim-owned homestay · Halal breakfast · 9.9/10 (127 reviews) · 5-min walk to S-Bend! NOT YET BOOKED." },
        url: "https://www.trip.com/w/Cr4s2ONwBX2"
      },
      colGNote: "Tren: RM75 · Charter 7-seat ¥600–800 · Hotel: RM70 · Makan: RM65",
      links: [
        { label: "Trip.com · Huajian Lianju Homestay", url: "https://www.trip.com/w/Cr4s2ONwBX2" },
        { label: "Panduan Makanan Halal Dali", url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-dali.html" },
        { label: "Rujukan Threads Dali", url: "https://www.threads.com/share/K5vBFIXxk" }
      ],
      specialAction: { id: "dali-alt", label: { bm: "Banding Laluan Alternatif (Tab 2 · Longkan Pier)", en: "Compare Alt Route (Tab 2 · Longkan Pier)" } },
      proTip: {
        bm: "PERHATIAN: Hotel Dali belum lagi ada dalam rekod bayaran Hafizul! Tempah awal kerana rating 9.9/10 cepat penuh. Jika mendung/hujan, sewa e-bike berbumbung kanopi & bawa poncho.",
        en: "HEADS UP: Dali hotel is NOT yet in Hafizul's paid list! Book early as this 9.9/10 Muslim homestay fills fast. If rainy, rent a canopied e-bike and bring a disposable poncho."
      }
    },
    {
      dayNum: 3,
      code: "H3",
      dateLabel: "22 Mei",
      weekday: { bm: "Sabtu", en: "Saturday" },
      fullDate: { bm: "Sabtu, 22 Mei 2027", en: "Saturday, 22 May 2027" },
      cityId: "lijiang",
      cityShort: "Lijiang",
      title: { bm: "Dali (S-Bend) 🚆 Lijiang Old Town", en: "Dali (S-Bend) 🚆 Lijiang Old Town" },
      altSleepM: 2400,
      altPeakM: 2400,
      altZone: "safe",
      tempMin: 12,
      tempMax: 23,
      weather: { bm: "12°C–23°C · Siang cerah UV tinggi; malam sweater biasa", en: "12°C–23°C · Sunny high UV day; regular sweater at night" },
      tickets: [
        {
          type: "train",
          carrier: "CRH Bullet Train",
          code: "C319",
          cls: "2nd Class",
          depTime: "11:24",
          depStation: "Dali (大理站)",
          arrTime: "13:26",
          arrStation: "Lijiang (丽江站)",
          duration: "2j 02m",
          fare: "¥80 (~RM52/pax)",
          bookingNote: { bm: "Minta pickup hotel di stesen (nota: 'yundian cafe lijiang') atau Didi terus ke South Gate!", en: "Request hotel pickup at station ('yundian cafe lijiang' note) or Didi straight to South Gate!" },
          bookDate: "Buka tempahan: 7 Mei 2027"
        }
      ],
      timeline: [
        { time: "06:40", title: { bm: "Matahari Terbit di Erhai Lake Panxi S-Curve (S弯)", en: "Sunrise at Erhai Lake Panxi S-Curve (S弯)" }, detail: { bm: "Hanya 5 minit jalan kaki dari Huajian Lianju! Laluan rata ~40 minit untuk fotografi.", en: "Just 5 min walk from Huajian Lianju! Flat lakeside corridor ideal for morning shots." } },
        { time: "09:30", title: { bm: "Daftar keluar & ke Stesen Dali (10:30)", en: "Checkout & head to Dali Station (10:30)" }, detail: { bm: "Pastikan cukup masa untuk pemeriksaan beg & pasport sebelum tren 11:24.", en: "Allow buffer for security & passport check before the 11:24 departure." } },
        { time: "11:24", title: { bm: "Bullet Train C319 ➔ Lijiang (Tiba 13:26)", en: "Bullet Train C319 ➔ Lijiang (Arr 13:26)" }, detail: { bm: "Pesan Didi melalui Alipay ke South Gate (南门) untuk elak seret beg atas jalan batu.", en: "Book Didi via Alipay to South Gate (南门) to avoid dragging luggage over cobblestones." } },
        { time: "15:30", title: { bm: "Teroka Lijiang Old Town / Dayan (丽江古城)", en: "Explore Lijiang Old Town / Dayan (丽江古城)" }, detail: { bm: "Cadangan tambahan dari PDF Trip.com: Black Dragon Pool Park (黑龙潭) & Masjid Besar Lijiang (丽江清真寺).", en: "Optional bonus from Trip.com PDF: Black Dragon Pool Park (黑龙潭) & Lijiang Great Mosque (丽江清真寺)." } },
        { time: "19:00", title: { bm: "Makan Malam Hotpot Naxi Halal (Luar South Gate)", en: "Dinner: Halal Naxi Hotpot (South Gate)" }, detail: { bm: "Makan di luar South Gate / Qixing Street (majoriti kedai dalam lorong Old Town non-halal).", en: "Eat outside South Gate / Qixing Street (most inner Old Town stalls are non-halal)." } }
      ],
      meals: [
        { slot: { bm: "Tengah Hari", en: "Lunch" }, text: { bm: "Makanan Muslim Bai di Xizhou / Dali atau Lanzhou Lamian di stesen / South Gate.", en: "Bai Muslim lunch in Dali or Lanzhou Lamian at station / South Gate." } },
        { slot: { bm: "Makan Malam", en: "Dinner" }, text: { bm: "Qingzhen Naxi Beef & Lamb Hotpot (清真腊牛肉火锅) di luar South Gate Lijiang.", en: "Qingzhen Naxi Beef & Lamb Hotpot (清真腊牛肉火锅) outside Lijiang South Gate." } }
      ],
      hotel: {
        name: "Lanshan View Ancient Courtyard Hotel (2 malam)",
        altName: "LiJiang Old Town Noiseless Zen Courtyard (~RM156/mlm)",
        status: "booked",
        paidBy: "Hafizul",
        totalPaid: 400,
        perNightNote: { bm: "Malam 1 daripada 2 (22–24 Mei) · DIBAYAR RM400 jumlah (RM200/pax)", en: "Night 1 of 2 (22–24 May) · PAID RM400 total (RM200/pax)" },
        url: "https://www.trip.com/w/7bOkCuZwBX2"
      },
      colGNote: "Tren: RM52 · Didi: RM25 · Hotel: RM100 · Makan: RM65",
      links: [
        { label: "Trip.com · Noiseless Zen Courtyard", url: "https://www.trip.com/w/7bOkCuZwBX2" },
        { label: "Panduan Makanan Halal Lijiang", url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-lijiang.html" }
      ],
      proTip: {
        bm: "Beli 1 tin oksigen ganti di farmasi pekan Lijiang (~¥15–20) & bekalan RTE halal (roti/biskut/pek kembara) malam ini sebelum mendaki JDSM 4,680m esok!",
        en: "Buy a spare oxygen can in Lijiang town (~¥15–20) & pack halal RTE meals (bread/biscuits/travel packs) tonight before climbing JDSM 4,680m tomorrow!"
      }
    },
    {
      dayNum: 4,
      code: "H4",
      dateLabel: "23 Mei",
      weekday: { bm: "Ahad", en: "Sunday" },
      fullDate: { bm: "Ahad, 23 Mei 2027", en: "Sunday, 23 May 2027" },
      cityId: "jdsm",
      cityShort: "JDSM 4,680m",
      title: { bm: "Jade Dragon Snow Mountain (Puncak 4,680m)", en: "Jade Dragon Snow Mountain (4,680m Peak)" },
      altSleepM: 2400,
      altPeakM: 4680,
      altZone: "high",
      tempMin: 0,
      tempMax: 10,
      weather: { bm: "0°C–10°C (Puncak) · Jaket tebal, cermin mata UV wajib & poncho", en: "0°C–10°C (Peak) · Heavy jacket, UV sunglasses mandatory & poncho" },
      tickets: [
        {
          type: "car",
          carrier: "Private Tour Brochure",
          code: "JDSM-VIP",
          cls: "2 Pax CNY 600/pax",
          depTime: "07:00",
          depStation: "Lijiang Hotel",
          arrTime: "16:30",
          arrStation: "Kembali Lijiang",
          duration: "~9.5 jam (pakej penuh)",
          fare: "¥600/pax (~RM390) · Buggy ¥40 opt",
          bookingNote: { bm: "TERMASUK: MPV, tiket taman, shuttle, Cableway, Impression Show, 1000ml Oksigen & Jaket Tebal!", en: "INCLUDES: MPV, park entry, shuttle, Cableway, Impression Show, 1000ml Oxygen & Thermal Jacket!" },
          bookDate: "Kadar: 3pax ¥560 · 4pax ¥540 · Open ¥500"
        }
      ],
      timeline: [
        { time: "07:00", title: { bm: "Bertolak dari hotel Lijiang", en: "Depart Lijiang hotel" }, detail: { bm: "Minum air suam & pakai sarung tangan + cermin mata gelap UV. Jangan minum kopi!", en: "Drink warm water, wear gloves & UV sunglasses. Avoid coffee!" } },
        { time: "08:00", title: { bm: "Glacier Park Cableway (4,506m → 4,680m)", en: "Glacier Park Cableway (4,506m → 4,680m)" }, detail: { bm: "Kereta kabel besar ke 4,506m + tangga kayu ke 4,680m. Pelan alternatif angin kencang: Spruce Meadow (3,240m) atau Yak Meadow (3,700m).", en: "Grand cableway to 4,506m + boardwalk to 4,680m. High-wind backup: Spruce Meadow (3,240m) or Yak Meadow (3,700m)." } },
        { time: "11:00", title: { bm: "Blue Moon Valley (蓝月谷)", en: "Blue Moon Valley (蓝月谷)" }, detail: { bm: "Tasik biru firus menakjubkan. Buggy elektrik ¥40/pax (~RM26) adalah pilihan (tidak wajib — boleh jalan santai).", en: "Turquoise glacial lakes. Electric buggy ¥40/pax (~RM26) is optional (scenic walk available)." } },
        { time: "13:00", title: { bm: "Makan Bekal Halal RTE (WAJIB)", en: "Eat Packed Halal RTE Lunch (MANDATORY)" }, detail: { bm: "Tiada restoran halal disahkan di puncak gunung — guna bekalan RTE yang dibawa dari Lijiang.", en: "No certified halal dining at summit stations — consume packed RTE meals." } },
        { time: "13:20", title: { bm: "Persembahan Impression Lijiang (印象丽江)", en: "Impression Lijiang Show (印象丽江)" }, detail: { bm: "Pentas terbuka arahan Zhang Yimou berlatarbelakangkan puncak salji Jade Dragon.", en: "Open-air spectacle directed by Zhang Yimou beneath the snow-capped peak." } },
        { time: "16:30", title: { bm: "Kembali Lijiang · Dobi & Makan Malam", en: "Return Lijiang · Laundry & Dinner" }, detail: { bm: "Buat dobi baju (laundry) sebelum bergerak ke Shangri-La esok pagi.", en: "Do laundry tonight before heading to Shangri-La tomorrow morning." } }
      ],
      meals: [
        { slot: { bm: "Sarapan", en: "Breakfast" }, text: { bm: "Roti leper tradisional Lijiang Baba Halal (丽江粑粑).", en: "Halal Lijiang Baba flatbread (丽江粑粑)." } },
        { slot: { bm: "Tengah Hari", en: "Lunch" }, text: { bm: "WAJIB: Pek makanan sedia dimakan (RTE) halal di atas gunung.", en: "MANDATORY: Packed halal Ready-to-Eat (RTE) meals on the mountain." } },
        { slot: { bm: "Makan Malam", en: "Dinner" }, text: { bm: "Daging tumis daun bawang (Scallion Beef) di Shuhe / Masi Halal Beef / Yixiangyuan Halal.", en: "Stir-fried Scallion Beef at Shuhe / Masi Halal Beef / Yixiangyuan Halal." } }
      ],
      hotel: {
        name: "Lanshan View Ancient Courtyard Hotel (Malam 2/2)",
        status: "booked",
        paidBy: "Hafizul",
        totalPaid: 0,
        perNightNote: { bm: "Termasuk dalam bayaran RM400 di Hari 3 · Kembali tidur di 2,400m (selamat untuk AMS).", en: "Included in Day 3 RM400 payment · Sleep back at 2,400m (safer for AMS)." },
        url: "https://www.trip.com/w/7bOkCuZwBX2"
      },
      colGNote: "Private Tour: RM390 · Buggy: RM26 · Hotel: RM100 · Makan: RM50",
      links: [
        { label: "Makanan Halal Lijiang (Rujukan)", url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-lijiang.html" }
      ],
      proTip: {
        bm: "AMARAN ALTITUD (4,680m): Bergerak perlahan, jangan berlari naik tangga! Gunakan oksigen 1000ml yang sudah termasuk dalam pakej (jangan bazir ¥60–100 di puncak). Minum air suam sahaja, elakkan kopi.",
        en: "ALTITUDE ALERT (4,680m): Move slowly — do not sprint up stairs! Use the included 1000ml oxygen tank (avoid ¥60–100 summit markups). Drink warm water only; skip coffee."
      }
    },
    {
      dayNum: 5,
      code: "H5",
      dateLabel: "24 Mei",
      weekday: { bm: "Isnin", en: "Monday" },
      fullDate: { bm: "Isnin, 24 Mei 2027", en: "Monday, 24 May 2027" },
      cityId: "shangrila",
      cityShort: "Shangri-La",
      title: { bm: "Lijiang 🚗 Tiger Leaping Gorge ➔ Shangri-La", en: "Lijiang 🚗 Tiger Leaping Gorge ➔ Shangri-La" },
      altSleepM: 3200,
      altPeakM: 3300,
      altZone: "mid",
      tempMin: 6,
      tempMax: 18,
      weather: { bm: "6°C–18°C · Tiada fros pagi; malam jaket tebal kalis angin", en: "6°C–18°C · No morning frost; windproof heavy jacket at night" },
      tickets: [
        {
          type: "car",
          carrier: "Private One-Way Tour",
          code: "TLG → SHG",
          cls: "2 Pax CNY 420/pax",
          depTime: "08:00",
          depStation: "Lijiang Hotel",
          arrTime: "18:00",
          arrStation: "Shangri-La Hotel",
          duration: "~10 jam sehala",
          fare: "¥420/pax (~RM275) · Eskalator ¥80 opt",
          bookingNote: { bm: "TERMASUK: Tiket TLG, tol lebuhraya sehala, pemandu & kereta 5/7/9-seat. Beritahu saiz bagasi awal!", en: "INCLUDES: TLG ticket, one-way toll, driver & 5/7/9-seat car. Declare large luggage early!" },
          bookDate: "Nota: Harga eskalator naik ¥80 (01/08/2026)"
        }
      ],
      timeline: [
        { time: "08:00", title: { bm: "Daftar keluar Lijiang & Bertolak", en: "Checkout Lijiang & Depart" }, detail: { bm: "Hari pindah hotel — sahkan bonet MPV muat semua bagasi besar.", en: "Hotel-transfer day — confirm MPV boot fits all large suitcases." } },
        { time: "09:00", title: { bm: "Tiger Leaping Gorge (虎跳峡)", en: "Tiger Leaping Gorge (虎跳峡)" }, detail: { bm: "Gaung paling dalam di dunia bersama jeram Sungai Jinsha. Eskalator rasmi kini ¥80/pax (~RM52, naik sejak 1 Ogos 2026).", en: "Dramatic Yangtze rapids gorge. Official escalator is now ¥80/pax (~RM52, raised Aug 2026)." } },
        { time: "12:00", title: { bm: "Cliffside Cafe (悬崖咖啡) & Makan Tengah Hari", en: "Cliffside Cafe (悬崖咖啡) & Lunch" }, detail: { bm: "Masuk percuma untuk bergambar pemandangan gaung (minuman caj tambahan).", en: "Free entry for cliffside canyon photos (drinks payable separately)." } },
        { time: "15:00", title: { bm: "Napa Lake & Grasslands (纳帕海草原)", en: "Napa Lake & Grasslands (纳帕海草原)" }, detail: { bm: "Padang rumput alpine & kawanan yak (menunggang kuda ¥100–150 opsional).", en: "Alpine wetland meadow & yaks (optional horse riding ¥100–150)." } },
        { time: "17:30", title: { bm: "Dukezong Old Town (独克宗古城) & Roda Doa 16-tan", en: "Dukezong Old Town & 16-ton Prayer Wheel" }, detail: { bm: "Daftar masuk hotel di 3,200m. Jalan perlahan-lahan untuk aklimatisasi.", en: "Check-in hotel at 3,200m. Walk gently to acclimatize smoothly." } }
      ],
      meals: [
        { slot: { bm: "Tengah Hari", en: "Lunch" }, text: { bm: "Mi sup daging yak halal (清真牦牛肉面) di Jinlong Street.", en: "Halal yak beef noodle soup (清真牦牛肉面) on Jinlong Street." } },
        { slot: { bm: "Minum Petang", en: "Afternoon Tea" }, text: { bm: "Teh mentega yak panas (酥油茶) & roti barli Tibet (Qingke).", en: "Hot yak butter tea (酥油茶) & Tibetan Qingke barley bread." } },
        { slot: { bm: "Makan Malam", en: "Dinner" }, text: { bm: "Halal Yak Meat Hotpot (清真牦牛肉火锅) periuk tembaga.", en: "Traditional copper-pot Halal Yak Meat Hotpot (清真牦牛肉火锅)." } }
      ],
      hotel: {
        name: "Green Jade · Happy Return Home",
        altName: "Alt Sheet1: Dujinimi Tibetan Culture Hotel (RM180–280, oksigen dalam bilik)",
        status: "pending",
        paidBy: null,
        totalPaid: 0,
        perNightNote: { bm: "~RM100/mlm (RM70/pax) · BELUM DITEMPAH! Sahkan mesin oksigen bilik & pemanas lantai.", en: "~RM100/night (RM70/pax) · NOT YET BOOKED! Confirm in-room oxygen concentrator & floor heating." },
        url: "https://www.trip.com/w/NVgF1x8gMX2"
      },
      colGNote: "Private Tour: RM275 · Eskalator TLG: RM52 · Hotel: RM70 · Makan: RM70",
      links: [
        { label: "Trip.com · Green Jade Shangri-La", url: "https://www.trip.com/w/NVgF1x8gMX2" },
        { label: "Makanan Halal Shangri-La", url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-shangri-la.html" }
      ],
      proTip: {
        bm: "Malam pertama tidur di 3,200m! ELAKKAN mandi air terlalu panas atau aktiviti lasak malam ini. Bawa Diamox / Hongjingtian dan simpan 1 tin oksigen di sebelah katil.",
        en: "First night sleeping at 3,200m! AVOID overly hot showers or vigorous walking tonight. Keep Diamox / Hongjingtian handy and place an oxygen can beside your bed."
      }
    },
    {
      dayNum: 6,
      code: "H6",
      dateLabel: "25 Mei",
      weekday: { bm: "Selasa", en: "Tuesday" },
      fullDate: { bm: "Selasa, 25 Mei 2027", en: "Tuesday, 25 May 2027" },
      cityId: "kmg",
      cityShort: "KMG (Tren)",
      title: { bm: "Shangri-La 🚆 Kunming (C644 & Membeli-belah)", en: "Shangri-La 🚆 Kunming (C644 & Shopping)" },
      altSleepM: 1900,
      altPeakM: 3200,
      altZone: "mid",
      tempMin: 15,
      tempMax: 26,
      weather: { bm: "15°C–26°C di Kunming · Tanggalkan jaket tebal bila tiba!", en: "15°C–26°C in Kunming · Shed heavy jackets upon arrival!" },
      tickets: [
        {
          type: "train",
          carrier: "CRH Bullet Train",
          code: "C644",
          cls: "1st Class",
          depTime: "07:22",
          depStation: "Xianggelila (香格里拉)",
          arrTime: "12:50",
          arrStation: "Kunming (昆明站)",
          duration: "5j 28m",
          fare: "¥283 (2nd) / ~RM300/pax (1st)",
          bookingNote: { bm: "Minta hantar hotel ke stesen! Laluan jambatan gaung sangat laris — tempah tepat 00:00 pada 10 Mei!", en: "Request hotel station drop-off! Gorge-bridge route sells out fast — book sharp on 10 May!" },
          bookDate: "KRITIKAL: Buka 10 Mei 2027"
        }
      ],
      timeline: [
        { time: "06:30", title: { bm: "Hotel drop-off ke Stesen Xianggelila", en: "Hotel drop-off to Xianggelila Station" }, detail: { bm: "Imbas pasport di lorong manual (人工通道) & bawa bekal halal untuk tren 5.5 jam.", en: "Scan passport at Manual Lane (人工通道) & carry halal snacks for 5.5h ride." } },
        { time: "07:22", title: { bm: "Bullet Train C644 (1st Class) ➔ Kunming", en: "Bullet Train C644 (1st Class) ➔ Kunming" }, detail: { bm: "Merentasi jambatan gaung Jinsha yang menakjubkan. Tiba Kunming Station 12:50.", en: "Crosses dramatic Jinsha gorge bridges. Arrives Kunming Station at 12:50." } },
        { time: "14:00", title: { bm: "Daftar masuk hotel & Nanping Street", en: "Hotel check-in & Nanping Street" }, detail: { bm: "Didi ke pusat bandar (~¥15–25). Cuaca jauh lebih hangat di 1,900m.", en: "Didi to downtown (~¥15–25). Much warmer weather back at 1,900m." } },
        { time: "15:30", title: { bm: "Flagship Store Mixue Terbesar Asia (1,800m²)", en: "Asia's Largest Mixue Flagship (1,800m²)" }, detail: { bm: "Lawat kedai ikonik Mixue Bingcheng di pusat Kunming! Pilihan tambahan: Pasar Bunga Dounan (Metro Line 4).", en: "Check out the iconic 1,800 sqm Mixue flagship! Optional: Dounan Flower Market (Metro Line 4)." } },
        { time: "19:00", title: { bm: "Makan Malam Guoqiao Mixian Halal", en: "Dinner: Halal Cross-Bridge Rice Noodles" }, detail: { bm: "Hidangan wajib Yunnan: sup panas mendidih 清真过桥米线 di kawasan Shuncheng.", en: "Signature Yunnan bubbling broth 清真过桥米线 in Shuncheng." } }
      ],
      meals: [
        { slot: { bm: "Tengah Hari", en: "Lunch" }, text: { bm: "Sup tulang lembu di kawasan Masjid Shangri-La (sebelum tren) / bekal halal dalam tren.", en: "Beef bone soup near Shangri-La Mosque / halal snacks onboard train." } },
        { slot: { bm: "Makan Malam", en: "Dinner" }, text: { bm: "Guoqiao Mixian Halal (清真过桥米线 — Cross-Bridge Rice Noodles) di Shuncheng, Kunming.", en: "Halal Guoqiao Mixian (清真过桥米线) in Shuncheng, Kunming." } }
      ],
      hotel: {
        name: "HanTing Hotel (Kunming Nanping Pedestrian Street Laojie)",
        status: "booked",
        paidBy: "Hafizul",
        totalPaid: 400,
        perNightNote: { bm: "RM196/mlm · DIBAYAR Hafizul RM400 jumlah (RM200/pax)", en: "RM196/night · PAID by Hafizul RM400 total (RM200/pax)" },
        url: "https://www.trip.com/w/ggg0RG3gMX2"
      },
      colGNote: "Tren: RM185 · Didi/Metro: RM15 · Hotel: RM100 · Makan: RM65",
      links: [
        { label: "Trip.com · HanTing Nanping Laojie", url: "https://www.trip.com/w/ggg0RG3gMX2" },
        { label: "Panduan Halal Shangri-La", url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-shangri-la.html" }
      ],
      proTip: {
        bm: "Tren C644 paling cepat habis dijual! Pastikan profil pasport sudah disahkan (verified) di Trip.com / Railway 12306 sebelum 10 Mei 2027. Pecahkan bayaran Alipay <= ¥200 untuk elak caj 3%.",
        en: "Train C644 sells out fastest! Pre-verify both passports in Trip.com / Railway 12306 before 10 May 2027. Split Alipay payments <= ¥200 to avoid 3% foreign card fees."
      }
    },
    {
      dayNum: 7,
      code: "H7",
      dateLabel: "26 Mei",
      weekday: { bm: "Rabu", en: "Wednesday" },
      fullDate: { bm: "Rabu, 26 Mei 2027", en: "Wednesday, 26 May 2027" },
      cityId: "kul",
      cityShort: "Pulang KUL",
      title: { bm: "Green Lake Park ✈️ Bangkok ✈️ KLIA", en: "Green Lake Park ✈️ Bangkok ✈️ KLIA" },
      altSleepM: 60,
      altPeakM: 1900,
      altZone: "safe",
      tempMin: 20,
      tempMax: 26,
      weather: { bm: "Hangat & selesa (26°C) · Kasual untuk penerbangan & transit", en: "Warm & pleasant (26°C) · Casual travel wear" },
      tickets: [
        {
          type: "flight",
          carrier: "Thai Airways",
          code: "TG613",
          cls: "Economy · Request MOML",
          depTime: "15:20",
          depStation: "KMG (Changshui)",
          arrTime: "16:35",
          arrStation: "BKK (Transit)",
          duration: "2j 15m (KMG GMT+8→BKK GMT+7)",
          fare: "Bagasi terus ke KLIA",
          bookingNote: { bm: "Transit airside 2j 25m — TIDAK perlu TDAC Thailand untuk perjalanan pulang!", en: "Airside transit 2h 25m — NO Thailand TDAC needed on return leg!" },
          bookDate: "Check-through: KMG → KUL"
        },
        {
          type: "flight",
          carrier: "Thai Airways",
          code: "TG419",
          cls: "Economy · MOML",
          depTime: "19:00",
          depStation: "BKK (Suvarnabhumi)",
          arrTime: "22:10",
          arrStation: "KUL (KLIA T1)",
          duration: "2j 10m (BKK GMT+7→KUL GMT+8)",
          fare: "RM1,455.50 (balik, bajet)",
          bookingNote: { bm: "Tiba rumah 22:10 malam Rabu, 26 Mei 2027!", en: "Home sweet home 22:10 Wed, 26 May 2027!" },
          bookDate: "Tiba KLIA T1"
        }
      ],
      timeline: [
        { time: "08:30", title: { bm: "Green Lake Park / Cuihu (翠湖公园)", en: "Green Lake Park / Cuihu (翠湖公园)" }, detail: { bm: "Jalan pagi bersama penduduk tempatan. Opsional: Yunnan Military Academy (bawa pasport!) & Wenhua Lane.", en: "Morning stroll with locals. Optional: Yunnan Military Academy (bring passport!) & Wenhua Lane." } },
        { time: "10:30", title: { bm: "Beli Pastri Bunga Mawar Halal (鲜花饼)", en: "Buy Halal Rose Flower Pastries (鲜花饼)" }, detail: { bm: "Ole-ole wajib Yunnan! Cari tanda 清真 sebelum beli kotak hadiah.", en: "Must-buy Yunnan souvenir! Confirm 清真 mark before buying gift boxes." } },
        { time: "12:00", title: { bm: "Bertolak ke Lapangan Terbang KMG", en: "Depart for Kunming Airport (KMG)" }, detail: { bm: "3j+ buffer sebelum 15:20. Pastikan power bank <= 100Wh dalam kabin & tiada pemetik api.", en: "3h+ buffer before 15:20. Ensure power banks <= 100Wh in carry-on & no lighters." } },
        { time: "15:20", title: { bm: "TG613 KMG ➔ BKK (Tiba 16:35)", en: "TG613 KMG ➔ BKK (Arr 16:35)" }, detail: { bm: "Bagasi daftar terus (check-through) dari KMG ke KLIA. Kekal di kawasan transit airside 2j 25m.", en: "Luggage checked through KMG to KLIA. Stay airside during 2h 25m layover." } },
        { time: "19:00", title: { bm: "TG419 BKK ➔ KUL (Tiba 22:10)", en: "TG419 BKK ➔ KUL (Arr 22:10)" }, detail: { bm: "Alhamdulillah tiba di KLIA Terminal 1 pada 22:10 malam!", en: "Arrive KLIA Terminal 1 at 22:10!" } }
      ],
      meals: [
        { slot: { bm: "Sarapan / Tengah Hari", en: "Breakfast / Lunch" }, text: { bm: "Pau daging lembu halal (Qingzhen Baozi / 清真牛肉包) & susu kacang soya segar sebelum ke KMG.", en: "Halal beef buns (Qingzhen Baozi / 清真牛肉包) & fresh soy milk before airport." } },
        { slot: { bm: "Dalam Penerbangan", en: "In-Flight" }, text: { bm: "Hidangan MOML Thai Airways (TG613 & TG419).", en: "Thai Airways MOML meals (TG613 & TG419)." } }
      ],
      hotel: {
        name: "— (Penerbangan Pulang ke Malaysia)",
        status: "booked",
        paidBy: null,
        totalPaid: 0,
        perNightNote: { bm: "Tiada hotel malam ini · Tiba KLIA 22:10.", en: "No hotel tonight · Arrive KLIA 22:10." },
        url: null
      },
      colGNote: "Didi/Metro: RM25 · Makan Airport: RM60 · Insurans Travel: RM70",
      links: [
        { label: "Konsulat Malaysia Kunming", url: "https://www.kln.gov.my/web/chn_kunming/home" }
      ],
      proTip: {
        bm: "Sinaran UV Kunming tinggi sebelum tengah hari — sapu sunscreen SPF50+. Sekuriti KMG amat ketat: mana-mana power bank tanpa label Wh/mAh jelas akan dirampas serta-merta!",
        en: "Kunming morning UV is intense — apply SPF50+. KMG security is strict: any power bank with faded or missing Wh/mAh labels is confiscated immediately!"
      }
    }
  ],

  /* Exact Budget Rows 30–37 from Google Sheet Tab 1 ("4 place") — synced 29 Dec 2026 13:19 MYT */
  sheetBudgetRows: [
    { day: 0, dateNote: "19/5/2027*", rawDate: "19/11/2027", place: "KL – Bangkok", flight: 1455.5, hotel: 150, transport: 120, food: 0, shopping: 0, activities: 250, remarks: "Cruise" },
    { day: 1, dateNote: "20/5/2027*", rawDate: "20/11/2027", place: "Bangkok – Kunming", flight: 0, hotel: 100, transport: 80, food: 100, shopping: 0, activities: 0, remarks: "" },
    { day: 2, dateNote: "21/5/2027*", rawDate: "21/04/2027", place: "Kunming – Dali (Train)", flight: 0, hotel: 150, transport: 312, food: 100, shopping: 0, activities: 250, remarks: "Dali tour" },
    { day: 3, dateNote: "22/5/2027*", rawDate: "22/04/2027", place: "Dali – Lijiang (Train)", flight: 0, hotel: 100, transport: 130, food: 100, shopping: 0, activities: 0, remarks: "" },
    { day: 4, dateNote: "23/5/2027*", rawDate: "23/04/2027", place: "Lijiang (JDSM)", flight: 0, hotel: 100, transport: 50, food: 100, shopping: 0, activities: 660, remarks: "JDSM" },
    { day: 5, dateNote: "24/5/2027*", rawDate: "24/4/2027", place: "Lijiang – Shangri-La", flight: 0, hotel: 100, transport: 0, food: 100, shopping: 0, activities: 342, remarks: "TLG" },
    { day: 6, dateNote: "25/5/2027*", rawDate: "25/4/2027", place: "Shangri-La – Kunming (Train)", flight: 0, hotel: 200, transport: 600, food: 100, shopping: 0, activities: 100, remarks: "C644 1st" },
    { day: 7, dateNote: "26/5/2027*", rawDate: "26/4/2027", place: "Kunming – KL", flight: 1455.5, hotel: 0, transport: 80, food: 100, shopping: 0, activities: 0, remarks: "" }
  ],

  /* Realistic Adjusted Additions (from Sheet1 + Brochure quotes, delta +RM1,060 => RM8,545) */
  realisticAdjustments: [
    { day: 0, cat: "food", delta: 80, note: { bm: "Makan siang BKK & snek (2 pax — kosong dalam sheet)", en: "BKK lunch & snacks (2 pax — blank in sheet)" } },
    { day: 1, cat: "food", delta: 30, note: { bm: "Tambah anggaran makan halal Shuncheng + Yisongting (RM130/2pax)", en: "Top up Shuncheng + Yisongting halal meals (RM130/2pax)" } },
    { day: 2, cat: "food", delta: 30, note: { bm: "Tambah anggaran makan Dali (realistik RM130/2pax)", en: "Top up Dali halal food (realistic RM130/2pax)" } },
    { day: 3, cat: "food", delta: 30, note: { bm: "Tambah anggaran makan Lijiang (realistik RM130/2pax)", en: "Top up Lijiang halal food (realistic RM130/2pax)" } },
    { day: 4, cat: "activities", delta: 172, note: { bm: "Brochure JDSM ¥600×2=RM780 + Buggy ¥80=RM52 vs sheet RM660", en: "JDSM brochure ¥600×2=RM780 + Buggy RM52 vs sheet RM660" } },
    { day: 4, cat: "food", delta: 40, note: { bm: "RTE halal + makan malam (realistik RM140/2pax)", en: "Halal RTE + dinner (realistic RM140/2pax)" } },
    { day: 5, cat: "activities", delta: 308, note: { bm: "Brochure TLG ¥420×2=RM546 + Eskalator ¥160=RM104 vs sheet RM342", en: "TLG brochure ¥420×2=RM546 + Escalator RM104 vs sheet RM342" } },
    { day: 5, cat: "food", delta: 30, note: { bm: "Hotpot yak halal & teh mentega (realistik RM130/2pax)", en: "Halal yak hotpot & butter tea (realistic RM130/2pax)" } },
    { day: 6, cat: "food", delta: 30, note: { bm: "Guoqiao Mixian & bekal tren (realistik RM130/2pax)", en: "Guoqiao Mixian & train snacks (realistic RM130/2pax)" } },
    { day: 7, cat: "food", delta: 30, note: { bm: "Makan pagi & airport (realistik RM130/2pax)", en: "Breakfast & airport meal (realistic RM130/2pax)" } },
    { day: 7, cat: "shopping", delta: 280, note: { bm: "e-SIM Roaming (RM140) + Insurans Travel (RM140) untuk 2 pax", en: "e-SIM Roaming (RM140) + Travel Insurance (RM140) for 2 pax" } }
  ],

  /* Exact Hafizul Paid Rows 45–48 from Google Sheet — synced 29 Dec 2026 13:19 MYT */
  defaultSplitItems: [
    { id: "spl-1", label: "Hotel Al Meroz (Bangkok, 19 Mei · 1M)", amount: 300, payer: "hafizul", day: 0, category: "hotel", lockedSheet: true },
    { id: "spl-2", label: "Lanshan View Ancient Courtyard Hotel (22–24 Mei · 2M)", amount: 400, payer: "hafizul", day: 3, category: "hotel", lockedSheet: true },
    { id: "spl-3", label: "Jiangye Chain Hotel (Kunming Station · 20 Mei · 1M)", amount: 200, payer: "hafizul", day: 1, category: "hotel", lockedSheet: true },
    { id: "spl-4", label: "HanTing Hotel (Kunming Nanping Pedestrian Street Laojie · 25 Mei · 1M)", amount: 400, payer: "hafizul", day: 6, category: "hotel", lockedSheet: true }
  ],

  pendingHotels: [
    { city: "Dali (21 Mei · 1M)", name: "Dali Huajian Lianju Homestay (磻溪S湾店)", est: "RM140–150", note: { bm: "Homestay Muslim + sarapan halal · 9.9/10", en: "Muslim homestay + halal breakfast · 9.9/10" }, url: "https://www.trip.com/w/Cr4s2ONwBX2" },
    { city: "Shangri-La (24 Mei · 1M)", name: "Green Jade · Happy Return Home (alt: Dujinimi)", est: "RM100–280", note: { bm: "Pastikan mesin oksigen dalam bilik & heater!", en: "Confirm in-room oxygen concentrator & heater!" }, url: "https://www.trip.com/w/NVgF1x8gMX2" }
  ],

  /* Halal Directory & Mosques */
  halalDirectory: [
    { city: "Bangkok", type: "hotel", name: "Al Meroz Hotel Bangkok", zh: "曼谷阿尔梅罗兹清真酒店", area: "Ramkhamhaeng Soi 5", dish: { bm: "Hotel halal 100% · Sarapan bufet halal", en: "100% Halal hotel · Halal breakfast buffet" }, url: "https://www.agoda.com/al-meroz-hotel-bangkok-the-leading-halal-hotel/hotel/bangkok-th.html" },
    { city: "Bangkok", type: "food", name: "Riverside Faraya Dinner Cruise", zh: "湄南河法拉雅清真游船", area: "Asiatique The Riverfront", dish: { bm: "Bufet Thai halal atas sungai (~RM114.50/pax)", en: "Halal Thai river buffet (~RM114.50/pax)" }, url: "https://www.klook.com/activity/145605-riverside-faraya-cruise-in-bangkok-halal/" },
    { city: "Kunming", type: "mosque", name: "Masjid Shuncheng (Shuncheng Mosque)", zh: "顺城清真寺", area: "Shuncheng St, Wuhua District", dish: { bm: "Masjid bersejarah 600 tahun · Sesuai Solat Zohor/Asar/Maghrib", en: "600-year-old historic mosque · Great for daily prayers" }, url: null },
    { city: "Kunming", type: "food", name: "Restoran Itik Panggang Yisongting", zh: "清真伊松亭烤鸭", area: "Pusat Bandar Kunming", dish: { bm: "Itik panggang halal berkulit rangup (signature!)", en: "Crispy-skin halal roast duck (signature!)" }, url: "https://www.tiktok.com/@bellapark1310/video/7491118505165638930" },
    { city: "Kunming", type: "food", name: "Shuncheng Halal Food Street", zh: "顺城清真美食街", area: "Bersebelahan Masjid Shuncheng", dish: { bm: "Sate kambing jintan, pau daging (Qingzhen Baozi) & Guoqiao Mixian", en: "Cumin lamb skewers, beef buns & Cross-Bridge rice noodles" }, url: "https://www.yunnanexploration.com/muslim-travel-tips-when-travel-to-yunnan-china-for-muslim-travelers.html" },
    { city: "Dali", type: "hotel", name: "Dali Huajian Lianju Homestay", zh: "大理花间恋居民宿 (磻溪S湾店)", area: "Panxi Village · S-Bend", dish: { bm: "Homestay milik Muslim · Sarapan halal disediakan", en: "Muslim-owned homestay · Halal breakfast served" }, url: "https://www.trip.com/w/Cr4s2ONwBX2" },
    { city: "Dali", type: "food", name: "Cangfeng Halal Wild Mushroom Hotpot", zh: "苍风清真野生菌火锅 (绿玉路店)", area: "Lvyu Road, Dali (dari PDF Trip.com)", dish: { bm: "Hotpot cendawan liar Yunnan halal", en: "Halal Yunnan wild mushroom hotpot" }, url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-dali.html" },
    { city: "Dali", type: "food", name: "Dali Erhai Gate Halal Carp / Beef", zh: "大理洱海门清真牛肉火锅", area: "Luar Erhai Gate / Stesen Dali", dish: { bm: "Sup mi daging Bai & hotpot ikan/lembu halal", en: "Bai beef noodle soup & halal carp/beef hotpot" }, url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-dali.html" },
    { city: "Lijiang", type: "mosque", name: "Masjid Besar Lijiang", zh: "丽江清真寺", area: "Lijiang Old Town", dish: { bm: "Masjid utama untuk komuniti Muslim tempatan & pelawat", en: "Main mosque serving locals & Muslim travelers" }, url: null },
    { city: "Lijiang", type: "food", name: "Masi Halal Beef Restaurant", zh: "马四清真牛肉馆", area: "Lijiang Old Town / South Gate", dish: { bm: "Hidangan daging lembu halal klasik (disyorkan PDF Trip.com)", en: "Classic halal beef restaurant (Trip.com PDF pick)" }, url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-lijiang.html" },
    { city: "Lijiang", type: "food", name: "Yixiangyuan Halal Restaurant (20 thn)", zh: "伊香园清真餐厅", area: "Luar South Gate / Qixing St", dish: { bm: "Restoran halal 20 tahun · Lijiang Baba & daging daun bawang", en: "20-year halal institution · Stir-fried beef & dishes" }, url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-lijiang.html" },
    { city: "Lijiang", type: "food", name: "Huoyipiao Qingzhen Beef Hotpot", zh: "火一飘清真牛肉火锅 (古城店)", area: "Luar South Gate Lijiang", dish: { bm: "Periuk panas daging lembu Naxi halal", en: "Authentic halal Naxi beef hotpot" }, url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-lijiang.html" },
    { city: "Shangri-La", type: "mosque", name: "Masjid Shangri-La", zh: "香格里拉清真寺", area: "Pusat Pekan Shangri-La", dish: { bm: "Tengah kawasan kedai sup tulang lembu & roti naan halal", en: "Center of halal beef bone soup & naan shops" }, url: null },
    { city: "Shangri-La", type: "food", name: "Jinlong St Yak Noodle & Hotpot", zh: "金龙街清真牦牛肉火锅", area: "Jinlong Street, Shangri-La", dish: { bm: "Mi sup daging yak, hotpot tembaga yak & teh mentega yak", en: "Halal yak noodles, copper-pot yak hotpot & yak butter tea" }, url: "https://www.yunnanexploration.com/top-muslim-halal-food-restaurants-in-shangri-la.html" }
  ],

  /* Approximate Late-May Prayer Times (GMT+8 for Yunnan, GMT+7 for Bangkok) */
  prayerTimes: [
    { city: "Bangkok (GMT+7)", fajr: "04:33", dhuhr: "12:15", asr: "15:35", maghrib: "18:40", isha: "19:53" },
    { city: "Kunming (GMT+8)", fajr: "05:00", dhuhr: "13:08", asr: "16:40", maghrib: "19:52", isha: "21:10" },
    { city: "Dali (GMT+8)", fajr: "05:10", dhuhr: "13:18", asr: "16:50", maghrib: "20:03", isha: "21:21" },
    { city: "Lijiang (GMT+8)", fajr: "05:08", dhuhr: "13:19", asr: "16:52", maghrib: "20:06", isha: "21:25" },
    { city: "Shangri-La (GMT+8)", fajr: "05:09", dhuhr: "13:21", asr: "16:55", maghrib: "20:10", isha: "21:30" }
  ],

  /* 14 High-Contrast Chinese Survival Flashcards */
  flashcards: [
    { cat: "Halal", zh: "我是穆斯林，\n只吃清真食物。", py: "Wǒ shì mùsīlín, zhǐ chī qīngzhēn shíwù.", bm: "Saya seorang Muslim, saya hanya makan makanan halal.", en: "I am Muslim, I only eat halal food.", note: { bm: "Tunjukkan sebelum memesan di restoran.", en: "Show before ordering at any restaurant." } },
    { cat: "Halal", zh: "请问这里有猪肉、\n猪油或酒精吗？", py: "Qǐngwèn zhèlǐ yǒu zhūròu, zhūyóu huò jiǔjīng ma?", bm: "Ada daging babi, lemak babi (lard) atau alkohol dalam makanan ini?", en: "Does this contain pork, lard, or alcohol?", note: { bm: "Sangat penting semasa membeli snek atau kuih bunga mawar!", en: "Crucial when buying street snacks or flower pastries!" } },
    { cat: "Halal", zh: "请带我去附近的\n清真餐厅。", py: "Qǐng dài wǒ qù fùjìn de qīngzhēn cāntīng.", bm: "Tolong bawa saya ke restoran halal terdekat.", en: "Please take me to the nearest halal restaurant.", note: { bm: "Tunjukkan kepada pemandu Didi / teksi.", en: "Show to Didi or taxi drivers." } },
    { cat: "Solat", zh: "请问顺城清真寺怎么走？", py: "Qǐngwèn Shùnchéng qīngzhēnsì zěnme zǒu?", bm: "Macam mana nak ke Masjid Shuncheng (Kunming)?", en: "How do I get to Shuncheng Mosque (Kunming)?", note: { bm: "Guna untuk H1 / H6 di Kunming.", en: "Useful on D1 / D6 in Kunming." } },
    { cat: "Solat", zh: "我可以借用干净的地方做礼拜吗？", py: "Wǒ kěyǐ jièyòng gānjìng de dìfang zuò lǐbài ma?", bm: "Boleh saya pinjam ruang bersih sebentar untuk solat?", en: "May I use a clean spot briefly to pray?", note: { bm: "Berguna di hotel, muzium atau bilik rehat.", en: "Helpful at hotels, lounges, or rest stops." } },
    { cat: "Teksi", zh: "请带我去昆明火车站。", py: "Qǐng dài wǒ qù Kūnmíng huǒchēzhàn.", bm: "Tolong bawa saya ke Stesen Kereta Api Kunming.", en: "Please take me to Kunming Railway Station.", note: { bm: "Untuk tren awal 07:13 (D8652) pada H2.", en: "For the 07:13 early train (D8652) on D2." } },
    { cat: "Teksi", zh: "请送我到丽江古城南门。", py: "Qǐng sòng wǒ dào Lìjiāng gǔchéng Nánmén.", bm: "Tolong hantar saya ke Pintu Selatan (South Gate) Lijiang.", en: "Please drop me at Lijiang Old Town South Gate.", note: { bm: "Elak seret beg besar atas jalan batu Old Town!", en: "Avoids dragging suitcases over cobblestones!" } },
    { cat: "Teksi", zh: "请带我去\n昆明长水国际机场。", py: "Qǐng dài wǒ qù Kūnmíng Chángshuǐ Guójì Jīchǎng.", bm: "Tolong bawa saya ke Lapangan Terbang Kunming Changshui (KMG).", en: "Please take me to Kunming Changshui Airport (KMG).", note: { bm: "Bertolak 12:00 tengah hari pada H7 (26 Mei).", en: "Depart 12:00 noon on D7 (26 May)." } },
    { cat: "Tren", zh: "我是外国护照，\n请走人工通道。", py: "Wǒ shì wàiguó hùzhào, qǐng zǒu réngōng tōngdào.", bm: "Saya guna pasport asing — di mana lorong manual?", en: "Foreign passport — where is the manual staffed lane?", note: { bm: "Semua tiket tren China diimbas melalui pasport di 人工通道.", en: "China train tickets link to passports at 人工通道." } },
    { cat: "Bayar", zh: "可以分开两笔刷吗？\n(不超过200元)", py: "Kěyǐ fēnkāi liǎng bǐ shuā ma? (Bù chāoguò 200 yuán)", bm: "Boleh pecahkan bayaran kepada 2 transaksi (bawah ¥200 satu)?", en: "Can we split this into two charges under ¥200 each?", note: { bm: "Trik Alipay / WeChat Pay: 0% caj kad asing untuk <= ¥200!", en: "Alipay / WeChat Pay hack: 0% foreign card fee under ¥200!" } },
    { cat: "Altitud", zh: "我头晕、呼吸困难，\n请帮我拿氧气瓶。", py: "Wǒ tóuyūn, hūxī kùnnan, qǐng bāng wǒ ná yǎngqì píng.", bm: "Saya pening dan sesak nafas, tolong berikan oksigen.", en: "I feel dizzy and short of breath — please get oxygen.", note: { bm: "Penting untuk H4 (JDSM 4,680m) & H5 (Shangri-La 3,200m).", en: "Essential for D4 (JDSM 4,680m) & D5 (Shangri-La 3,200m)." } },
    { cat: "Altitud", zh: "请问酒店有制氧机\n和地暖吗？", py: "Qǐngwèn jiǔdiàn yǒu zhìyǎngjī hé dìnuǎn ma?", bm: "Ada mesin oksigen dan pemanas lantai di bilik ini?", en: "Does this room have an oxygen concentrator & floor heating?", note: { bm: "Tanya di hotel Shangri-La pada malam H5.", en: "Ask at your Shangri-La hotel on Night D5." } },
    { cat: "Hotel", zh: "请问可以免费寄存行李吗？", py: "Qǐngwèn kěyǐ miǎnfèi jìcún xínglǐ ma?", bm: "Boleh simpan bagasi secara percuma selepas daftar keluar?", en: "Can we store our luggage for free after checkout?", note: { bm: "Berguna di Kunming pagi H7 sebelum ke airport.", en: "Helpful on D7 morning in Kunming before airport." } },
    { cat: "Kecemasan", zh: "请帮我联系马来西亚\n驻昆明总领事馆。", py: "Qǐng bāng wǒ liánxì Mǎláixīyà zhù Kūnmíng zǒnglǐngshìguǎn.", bm: "Tolong hubungi Konsulat Jeneral Malaysia di Kunming (+86 198 6979 7653).", en: "Please contact the Malaysian Consulate in Kunming (+86 198 6979 7653).", note: { bm: "Kecemasan selepas waktu pejabat: +86 198 6979 7653.", en: "After-hours emergency: +86 198 6979 7653." } }
  ],

  /* Pre-trip Checklist */
  checklistGroups: [
    {
      id: "docs",
      title: { bm: "1. Dokumen, Visa & Penerbangan", en: "1. Documents, Visa & Flights" },
      items: [
        { id: "ck-pass", title: { bm: "Pasport sah >= 6 bulan (tamat selepas Nov 2027)", en: "Passport valid >= 6 months (past Nov 2027)" }, detail: { bm: "Malaysia–China bebas visa 30 hari (perjanjian kekal 17 Julai 2025). Tiada permit Tibet diperlukan untuk Shangri-La!", en: "Malaysia–China 30-day visa-free (permanent since 17 July 2025). No Tibet permit needed for Shangri-La!" } },
        { id: "ck-moml", title: { bm: "Mohon hidangan MOML Thai Airways (4 sektor)", en: "Request Thai Airways MOML (all 4 sectors)" }, detail: { bm: "Wajib 48j sebelum terbang (sebelum 17 Mei 2027) untuk TG416, TG612, TG613 & TG419.", en: "Must request 48h prior (by 17 May 2027) for TG416, TG612, TG613 & TG419." } },
        { id: "ck-tdac", title: { bm: "Isi Thailand Digital Arrival Card (TDAC) — 16–19 Mei", en: "Submit Thailand Digital Arrival Card (TDAC) — 16–19 May" }, detail: { bm: "WAJIB untuk keluar lapangan terbang BKK pada H0 (percuma di tdac.immigration.go.th). Tidak perlu untuk H7.", en: "MANDATORY for exiting BKK airport on D0 (free at tdac.immigration.go.th). Not needed on D7." } },
        { id: "ck-niacard", title: { bm: "Isi China Online Arrival Card sebelum berlepas", en: "Fill China Online Arrival Card before flying" }, detail: { bm: "Portal rasmi s.nia.gov.cn/ArrivalCardFillingPC/ atau aplikasi NIA 12367.", en: "Official portal s.nia.gov.cn/ArrivalCardFillingPC/ or NIA 12367 app." } },
        { id: "ck-ins", title: { bm: "Beli Insurans Perjalanan (liputan altitud >4,500m!)", en: "Buy Travel Insurance (covering >4,500m altitude!)" }, detail: { bm: "Banyak polisi standard hadkan 3,000m — sahkan perlindungan JDSM 4,680m & Shangri-La 3,200m!", en: "Many basic plans cap at 3,000m — verify JDSM 4,680m & Shangri-La 3,200m coverage!" } }
      ]
    },
    {
      id: "bookings",
      title: { bm: "2. Tempahan Hotel, Tren & Private Tour", en: "2. Hotels, Trains & Private Tours" },
      items: [
        { id: "ck-dali-htl", title: { bm: "Tempah Hotel Dali (Huajian Lianju Homestay · 21 Mei)", en: "Book Dali Hotel (Huajian Lianju Homestay · 21 May)" }, detail: { bm: "BELUM ADA dalam senarai bayaran Hafizul! Rating 9.9/10, sarapan halal.", en: "NOT YET in Hafizul's paid list! 9.9/10 rating, halal breakfast." } },
        { id: "ck-shg-htl", title: { bm: "Tempah Hotel Shangri-La (Green Jade / Dujinimi · 24 Mei)", en: "Book Shangri-La Hotel (Green Jade / Dujinimi · 24 May)" }, detail: { bm: "BELUM ADA dalam senarai bayaran! Pilih bilik ada mesin oksigen & pemanas lantai.", en: "NOT YET in paid list! Pick a room with oxygen concentrator & floor heating." } },
        { id: "ck-t1", title: { bm: "Tempah Tren D8652 (KMG → Dali) — Buka 6 Mei 2027", en: "Book D8652 Train (KMG → Dali) — Opens 6 May 2027" }, detail: { bm: "07:13 → 09:08 (¥145). Sahkan pasport di Trip.com / Railway 12306 lebih awal.", en: "07:13 → 09:08 (¥145). Pre-verify passports in Trip.com / 12306." } },
        { id: "ck-t2", title: { bm: "Tempah Tren C319 (Dali → Lijiang) — Buka 7 Mei 2027", en: "Book C319 Train (Dali → Lijiang) — Opens 7 May 2027" }, detail: { bm: "11:24 → 13:26 (¥80, 2nd Class).", en: "11:24 → 13:26 (¥80, 2nd Class)." } },
        { id: "ck-t3", title: { bm: "Tempah Tren C644 (Shangri-La → KMG) — Buka 10 Mei 2027", en: "Book C644 Train (Shangri-La → KMG) — Opens 10 May 2027" }, detail: { bm: "KRITIKAL! 07:22 → 12:50 (1st Class). Laluan jambatan gaung cepat habis!", en: "CRITICAL! 07:22 → 12:50 (1st Class). Scenic gorge route sells out fast!" } },
        { id: "ck-tours", title: { bm: "Sahkan Private Tour Dali (H2), JDSM (H4) & TLG (H5)", en: "Confirm Private Tours: Dali (D2), JDSM (D4) & TLG (D5)" }, detail: { bm: "Maklumkan ejen saiz bagasi besar untuk H2 & H5 (hari pindah hotel).", en: "Inform tour agents of large suitcases for D2 & D5 (transfer days)." } }
      ]
    },
    {
      id: "apps",
      title: { bm: "3. Aplikasi China & Pembayaran Tanpa Tunai", en: "3. China Apps & Cashless Setup" },
      items: [
        { id: "ck-alipay", title: { bm: "Sahkan Alipay (Real-Name Verification + pasport)", en: "Verify Alipay (Real-Name passport KYC)" }, detail: { bm: "Pautkan 2 kad (Wise / BigPay / GXBank + bank). Ingat: <= ¥200 = 0% caj!", en: "Link 2 cards (Wise / BigPay / GXBank + bank). Remember: <= ¥200 = 0% fee!" } },
        { id: "ck-wechat", title: { bm: "Aktifkan WeChat Pay (sandaran utama)", en: "Activate WeChat Pay (backup wallet)" }, detail: { bm: "Gunakan untuk komunikasi pemandu & tempahan restoran / mini-program.", en: "Essential for messaging tour drivers & backup payments." } },
        { id: "ck-amap", title: { bm: "Muat turun Amap (高德地图) & pek offline Google Translate", en: "Install Amap (高德地图) & offline Google Translate pack" }, detail: { bm: "Google Maps kurang tepat di China; guna kata kunci 清真 di Amap.", en: "Google Maps is outdated in China; search 清真 inside Amap." } },
        { id: "ck-esim", title: { bm: "Aktifkan e-SIM Roaming Malaysia (tanpa VPN)", en: "Activate Malaysia Roaming e-SIM (no VPN needed)" }, detail: { bm: "Airalo / Nomad / Joytelecom / roaming telco memintas firewall secara automatik.", en: "Airalo / Nomad / Joytelecom / MY roaming bypasses firewall automatically." } }
      ]
    },
    {
      id: "packing",
      title: { bm: "4. Beg, Pakaian, Ubat & Peraturan CAAC", en: "4. Packing, Meds & CAAC Rules" },
      items: [
        { id: "ck-pb", title: { bm: "Power bank <= 100Wh (<= 27,000mAh) BERLABEL JELAS", en: "Power bank <= 100Wh (<= 27,000mAh) WITH CLEAR LABEL" }, detail: { bm: "Bawa dalam hand-carry sahaja! Tiada pemetik api/mancis dibenarkan dalam tren & flight China.", en: "Carry-on only! Unlabeled power banks are confiscated at KMG. No lighters on trains/flights." } },
        { id: "ck-ams", title: { bm: "Ubat AMS (Diamox / Hongjingtian), Panadol & ubat perut", en: "AMS meds (Diamox / Hongjingtian), Panadol & stomach meds" }, detail: { bm: "Ambil nasihat doktor sebelum menggunakan Acetazolamide (Diamox).", en: "Consult a doctor before using Acetazolamide (Diamox)." } },
        { id: "ck-rte", title: { bm: "Bekal makanan halal RTE (untuk puncak JDSM & tren C644)", en: "Halal RTE meals (for JDSM summit & C644 train)" }, detail: { bm: "Brahim's, roti, biskut tenaga & pek kopi/teh segera.", en: "Brahim's pouches, bread, energy biscuits & instant sachets." } },
        { id: "ck-uv", title: { bm: "Sunscreen SPF50+, cermin mata gelap UV, lip balm & poncho", en: "SPF50+ sunscreen, UV sunglasses, lip balm & poncho" }, detail: { bm: "UV altitud tinggi Mei amat kuat; payung lipat UV untuk hujan petang Kunming.", en: "High-altitude May UV is intense; UV folding umbrella for Kunming showers." } },
        { id: "ck-layers", title: { bm: "Jaket kalis angin, sweater, kasut cengkaman getah & baju tukar BKK", en: "Windproof jacket, sweater, grip shoes & BKK hand-carry outfit" }, detail: { bm: "Suhu berbeza 0°C (JDSM) hingga 35°C (Bangkok) — teknik layering terbaik!", en: "Temps span 0°C (JDSM) to 35°C (Bangkok) — layering works best!" } }
      ]
    }
  ],

  /* 5 Active Discrepancies (Updated after Google Sheet Sync — 29 Dec 2026) */
  discrepancies: [
    {
      sev: "medium",
      title: { bm: "1. Bulan Tarikh Jadual Bajet Masih '11' & '04' (Tahun Sudah 2027)", en: "1. Budget Table Months Still Show '11' & '04' (Year Fixed to 2027)" },
      detail: { bm: "Bagus — tajuk & tahun baris 30–37 sudah dikemas kini ke 2027! Namun bulan masih tertulis 19–20/11/2027 & 21–26/04/2027, sedangkan tarikh sebenar ialah 19–26 Mei 2027 (Rabu–Rabu).", en: "Great — Sheet title & rows 30–37 years are now 2027! Only the months still say 11/2027 & 04/2027 instead of 05/2027 (Wed–Wed)." },
      fix: { bm: "App ini menyeragamkan semua tarikh kepada 19–26 Mei 2027. Tukar bulan ke /05/2027 dalam Google Sheet bila sempat.", en: "This app normalizes all dates to 19–26 May 2027. Update months to /05/2027 in Google Sheet when convenient." }
    },
    {
      sev: "high",
      title: { bm: "2. 2 Hotel Belum Ada Dalam Rekod Bayaran (Dali & Shangri-La)", en: "2. 2 Hotels Missing From Paid Tracker (Dali & Shangri-La)" },
      detail: { bm: "Hafizul sudah bayar 4 hotel: Al Meroz (RM300), Lanshan View Lijiang (RM400), Jiangye KMG1 (RM200) & HanTing KMG2 (RM400) = RM1,300. Dali (21 Mei · Huajian Lianju) & Shangri-La (24 Mei · Green Jade/Dujinimi) belum direkodkan!", en: "Hafizul paid 4 hotels: Al Meroz (RM300), Lanshan View Lijiang (RM400), Jiangye KMG1 (RM200) & HanTing KMG2 (RM400) = RM1,300. Dali (21 May) & Shangri-La (24 May) are NOT yet logged!" },
      fix: { bm: "Tempah segera sebelum kehabisan bilik (terutama Huajian Lianju rating 9.9/10 & bilik oksigen Shangri-La), kemudian tambah di tab Bajet.", en: "Book soon (especially 9.9/10 Huajian Lianju & oxygen-equipped Shangri-La room), then log via Budget tab." }
    },
    {
      sev: "medium",
      title: { bm: "3. Bajet Makanan Naik Ke RM700 (H0 Kosong · Realistik ~RM1,000)", en: "3. Food Budget Raised to RM700 (D0 Blank · Realistic ~RM1,000)" },
      detail: { bm: "Kemas kini terbaru menaikkan makan dari RM330 → RM700 (RM100/hari untuk H1–H7)! Cuma makan tengah hari/snek H0 masih kosong, dan Sheet1 menganggarkan RM900–RM1,100 untuk 2 pax.", en: "Latest Sheet update raised food from RM330 → RM700 (RM100/day for D1–D7)! Only D0 lunch/snacks remain blank; Sheet1 estimates RM900–RM1,100 for 2 pax." },
      fix: { bm: "Guna togol 'Bajet Realistik' di tab Bajet untuk melihat anggaran lengkap (RM8,545 untuk 2 pax / RM4,272.50 seorang).", en: "Use the 'Realistic Budget' toggle in Budget tab to view the full adjusted estimate (RM8,545 for 2 pax / RM4,272.50 per person)." }
    },
    {
      sev: "medium",
      title: { bm: "4. Brosur JDSM/TLG vs Bajet + Amaran Tab 2 (18:20 vs C319 11:24)", en: "4. JDSM/TLG Brochure Totals vs Budget + Tab 2 Train Mismatch" },
      detail: { bm: "Bagus — Dali tour RM250 sudah dialihkan ke H2! Namun brosur 2-pax menunjukkan JDSM ¥600×2 (~RM780) + buggy RM52 vs sheet RM660, TLG ¥420×2 (~RM546) + eskalator RM104 vs sheet RM342, dan Tab 2 masih guna tren 18:20.", en: "Great — Dali tour RM250 is now on D2! However 2-pax brochures quote JDSM RM780 + buggy RM52 vs RM660, TLG RM546 + escalator RM104 vs RM342, and Tab 2 still assumes an 18:20 train." },
      fix: { bm: "Perbezaan +RM172 (JDSM) & +RM308 (TLG) telah dimasukkan dalam mod 'Bajet Realistik'. Kekal ikut masa C319 (11:24) untuk H3.", en: "Differences of +RM172 (JDSM) & +RM308 (TLG) are included in 'Realistic Budget'. Stick to C319 (11:24) for D3." }
    },
    {
      sev: "info",
      title: { bm: "5. Angka Hotel Jadual (RM650) = Separuh Resit (RM1,300) & Nota C644", en: "5. Sheet Hotel Sum (RM650) Half of Receipts (RM1,300) & C644 Note" },
      detail: { bm: "Baris bajet bagi 4 hotel yang sudah dibayar (H0:150, H1:100, H3:100, H4:100, H6:200) berjumlah RM650 (bahagian 1 pax), bukan RM1,300 (jumlah 2 pax). Juga H6 menyenaraikan C644 '1st Class' bersama harga 2nd Class ¥283 (bajet RM600/2pax sudah tepat untuk 1st Class).", en: "Budget rows for the 4 paid hotels (D0:150, D1:100, D3:100, D4:100, D6:200) sum to RM650 (1-pax share) vs RM1,300 (2-pax paid). Also D6 lists C644 '1st Class' alongside 2nd Class ¥283 (RM600/2pax budget already fits 1st Class)." },
      fix: { bm: "App mengekalkan RM7,485 tepat seperti Sheet asal. Jika diselaraskan penuh 2 pax (+RM650 hotel), jumlah realistik menjadi RM9,195 (RM4,597.50/pax).", en: "App preserves exact RM7,485 Sheet baseline. Normalized to full 2-pax hotel receipts (+RM650), realistic total is RM9,195 (RM4,597.50/pax)." }
    }
  ],

  /* Surprise-Me Expert Advisories */
  surpriseAdvisories: [
    { icon: "🛂", title: { bm: "Malaysia–China Bebas Visa Kekal (30 Hari)", en: "Permanent 30-Day Visa-Free for Malaysians" }, tag: { bm: "DISAHKAN", en: "VERIFIED" }, tone: "emerald", body: { bm: "Sejak 17 Julai 2025, pasport Malaysia menikmati pengecualian visa 30 hari bagi setiap kemasukan (90/180 hari). Shangri-La terletak di Yunnan — TIADA permit Tibet diperlukan!", en: "Since 17 July 2025, Malaysian passports enjoy permanent 30-day visa-free entry (90/180 days). Shangri-La is in Yunnan — NO Tibet Travel Permit required!" } },
    { icon: "🇹🇭", title: { bm: "Wajib TDAC Thailand Untuk Transit Keluar H0", en: "Mandatory Thailand TDAC for D0 Layover" }, tag: { bm: "WAJIB 16–19 MEI", en: "DUE 16–19 MAY" }, tone: "crimson", body: { bm: "Kerana anda melepasi imigresen Bangkok pada H0 (Al Meroz + cruise), wajib isi Thailand Digital Arrival Card secara percuma di tdac.immigration.go.th dalam 3 hari sebelum tiba. H7 transit airside TIDAK perlu!", en: "Exiting BKK airport on D0 requires free TDAC at tdac.immigration.go.th within 3 days before arrival. D7 airside transit does NOT require it!" } },
    { icon: "💳", title: { bm: "Trik Alipay / WeChat Pay: 0% Caj <= ¥200", en: "Alipay / WeChat Pay Hack: 0% Fee <= ¥200" }, tag: { bm: "JIMAT 3%", en: "SAVE 3%" }, tone: "jade", body: { bm: "Transaksi tunggal sehingga ¥200 (~RM130) dikenakan 0% caj kad antarabangsa. Lebih ¥200 kena 3% — minta peniaga pecahkan bil besar & guna Wise/BigPay/GXBank!", en: "Single payments <= ¥200 (~RM130) incur 0% foreign card fee; > ¥200 incur 3%. Ask merchants to split larger bills & link Wise/BigPay/GXBank!" } },
    { icon: "🔋", title: { bm: "Peraturan Ketat CAAC: Label Power Bank", en: "Strict CAAC Rule: Power Bank Labels" }, tag: { bm: "KMG KETAT", en: "STRICT AT KMG" }, tone: "gold", body: { bm: "Sekuriti lapangan terbang China merampas power bank tanpa cetakan kapasiti (Wh/mAh) yang jelas atau melebihi 100Wh (~27,000mAh). Bawa dalam hand-carry sahaja & tiada pemetik api!", en: "Chinese airport security confiscates unlabeled/faded power banks or units >100Wh (~27,000mAh). Carry-on only; zero lighters allowed!" } },
    { icon: "🫁", title: { bm: "Strategi Aklimatisasi & Liputan Insurans", en: "Altitude Strategy & Insurance Cap" }, tag: { bm: "4,680m PUNCAK", en: "4,680m PEAK" }, tone: "cobalt", body: { bm: "Laluan bertahap anda sangat ideal (1,900m → 2,000m → 2,400m → 4,680m lawat siang → 3,200m tidur). Semak polisi insurans agar melindungi kecemasan altitud >4,500m!", en: "Your step-up route is textbook (1,900m → 2,000m → 2,400m → 4,680m day-visit → 3,200m sleep). Verify travel insurance covers >4,500m medical evacuation!" } },
    { icon: "📱", title: { bm: "Simpan Semua Alamat Dalam Tulisan Cina", en: "Keep Offline Chinese Addresses & Cards" }, tag: { bm: "100% OFFLINE", en: "100% OFFLINE" }, tone: "purple", body: { bm: "Tab 'Halal & Kad Cina' mengandungi 14 kad skrin penuh berkejelasan tinggi untuk pemandu Didi, restoran halal, solat, altitud & kecemasan — berfungsi sepenuhnya tanpa internet!", en: "The 'Halal & Flashcards' tab packs 14 high-contrast full-screen cards for Didi, halal dining, prayers, altitude & SOS — works 100% offline!" } }
  ],

  /* DIY vs Workspace Quotation PDF Comparison */
  packageComparison: [
    { feature: { bm: "Pakej / Pelan", en: "Plan / Package" }, diy: "DIY Hafizul & Sani (2 Pax)", mana: "MANA Travel 7D6N PDF", tripcom: "Trip.com Halal PDF (73886799)" },
    { feature: { bm: "Kos / Orang", en: "Cost / Person" }, diy: "RM3,742.50 (Sheet) · RM4,272.50 (Realistik)", mana: "4 pax: ¥5,420/¥4,570 · 6 pax: ¥4,260/¥3,740 (+RM720 single)", tripcom: "Ikut tarikh & hotel (darat sahaja)" },
    { feature: { bm: "Tiket Penerbangan?", en: "Flights Included?" }, diy: "✅ Ya (KUL–BKK–KMG Pergi-Balik)", mana: "❌ Tidak (+~RM1,500+)", tripcom: "❌ Tidak" },
    { feature: { bm: "Shangri-La (3,200m)?", en: "Shangri-La Included?" }, diy: "✅ Ya (Napa Lake + Dukezong + Tren C644)", mana: "❌ Tidak (KMG–Dali–Lijiang–TLG)", tripcom: "❌ Tidak (ada Stone Forest & Blueberry)" },
    { feature: { bm: "Makanan Halal", en: "Halal Meals" }, diy: "✅ Pilihan penuh + BKK Halal Cruise", mana: "10 hidangan utama (¥50/hidangan)", tripcom: "Sarapan hotel sahaja (makan sendiri)" },
    { feature: { bm: "Kelebihan Utama", en: "Best Advantage" }, diy: "Paling lengkap & fleksibel untuk 2 pax!", mana: "Bagus jika 4–6 pax & mahu panduan berasingan", tripcom: "Stone Forest, Blueberry Manor, Masjid & Dianchi Dam" }
  ],

  /* Outfit & Layering Matrix across 35°C -> 0°C */
  outfitZones: [
    { zone: "Bangkok (H0)", temp: "28°C – 35°C", gear: { bm: "Kasual nipis, seluar pendek/selesa, tuala kecil & baju tukar dalam hand-carry.", en: "Light breathable wear, comfortable shoes & spare outfit in hand-carry." } },
    { zone: "Kunming & Dali (H1–H3, H6–H7)", temp: "14°C – 26°C", gear: { bm: "T-shirt siang + cardigan/jaket nipis malam, payung UV lipat & poncho hujan.", en: "Day T-shirt + light cardigan at night, compact UV umbrella & rain poncho." } },
    { zone: "Lijiang & Shangri-La (H3–H5)", temp: "6°C – 23°C", gear: { bm: "Sweater/fleece siang + jaket kalis angin tebal malam di 3,200m.", en: "Day sweater/fleece + thick windproof jacket at night (3,200m)." } },
    { zone: "Puncak JDSM (H4)", temp: "0°C – 10°C", gear: { bm: "Jaket tebal (termasuk dalam pakej!), sarung tangan, beanie, cermin mata UV wajib.", en: "Heavy thermal jacket (included in tour!), gloves, beanie, mandatory UV sunglasses." } }
  ],

  /* Verified Emergency & Consular Contacts */
  emergencyContacts: [
    { title: { bm: "Konsulat Jeneral Malaysia — Kunming (Kecemasan)", en: "Malaysian Consulate — Kunming (After-Hours SOS)" }, num: "+86 198 6979 7653", note: "Unit 1503, 15/F, Tower B, South Asia Top City Building, Dianchi Rd, Kunming" },
    { title: { bm: "Konsulat Malaysia Kunming (Talian Am)", en: "Malaysian Consulate Kunming (General)" }, num: "+86 871 6316 5088", note: "Imigresen: +86 871 6318 4860 · Emel: mwkunming@kln.gov.my" },
    { title: { bm: "Kecemasan China (Polis / Ambulans)", en: "China Emergency (Police / Ambulance)" }, num: "110 / 120", note: "Bomba: 119 · Hotline Pelancong Kebangsaan: 12301" },
    { title: { bm: "Polis Pelancong Thailand (Transit BKK)", en: "Thailand Tourist Police (BKK Layover)" }, num: "1155", note: "Talian Bahasa Inggeris 24 jam · Ambulans Thai: 1669" }
  ],

  /* Arrival Card Copy Reference (from spreadsheet embedded image1.jpg) */
  arrivalCardFields: [
    { k: "Purpose of Entry", v: "Tourism (Visa-Free MY 30 Days)" },
    { k: "Arrival Date", v: "20-05-2027" },
    { k: "Flight No.", v: "TG612 (BKK → KMG)" },
    { k: "Destination Cities", v: "Kunming, Dali, Lijiang, Shangri-La" },
    { k: "First Hotel (KMG)", v: "Jiangye Chain Hotel (Kunming Station)" },
    { k: "Official Online Portal", v: "https://s.nia.gov.cn/ArrivalCardFillingPC/" },
    { k: "Thailand TDAC Portal", v: "https://tdac.immigration.go.th" }
  ],

  /* Modal Content: Alternative Tab 2 Dali Route & Kunming 1.5D Citywalk */
  daliAltRoute: {
    title: { bm: "Laluan Alternatif Dali (Dari Tab 2 'Day trip ')", en: "Alternative Dali Route (From Tab 2 'Day trip ')" },
    warning: { bm: "AMARAN: Tab 2 direka untuk tren 18:20 petang (~115km / 7.5 jam). Jika anda kekal dengan tren C319 jam 11:24 pagi pada H3, jangan guna jadual ini!", en: "WARNING: Tab 2 assumes an 18:20 evening train (~115km / 7.5 hrs). Do NOT use this schedule if keeping the 11:24 AM C319 train on D3!" },
    stops: [
      { t: "09:00–10:30", name: "Xizhou Bai Ethnic Village (喜洲古镇)", note: "Seni bina halaman Bai & Xizhou Baba segar (percuma)." },
      { t: "11:00–12:00", name: "Longkan Pier / Wharf (龙龛码头)", note: "Pokok sipres ikonik dalam air Tasik Erhai & jambatan kayu (alternatif tenang S-Bend)." },
      { t: "12:30–14:00", name: "Shuanglang Ancient Town (双廊古镇)", note: "Makan tengah hari tepi tasik & kafe pemandangan Gunung Cangshan." },
      { t: "14:30–16:00", name: "Dali Santorini (理想邦)", note: "Sesi fotografi cahaya keemasan petang bersama pemandu-jurugambar." },
      { t: "16:00–17:00", name: "Terus ke Stesen Dali (Untuk tren 18:20)", note: "Simpan bagasi dalam bonet sepanjang lawatan." }
    ]
  },

  kunmingCitywalk: {
    title: { bm: "Panduan Kunming Old Town 1.5 Hari (Dari Brosur Sheet)", en: "1.5-Day Kunming Old Town Citywalk (From Sheet Graphic)" },
    stops: [
      { t: "H1 · 13:00–14:30", name: "Kunming Old Street (昆明老街 · Qianwang St)", note: "Lorong era Ming & Qing, kuih bunga mawar & teh Pu'er." },
      { t: "H1 · 14:30–15:00", name: "Cultural Art Center", note: "Kraf tempatan & seni bina warisan." },
      { t: "H1 · 15:00–16:30", name: "Shuncheng Mosque & Muslim Quarter (顺城清真寺)", note: "Masjid 600 tahun (sesuai Solat Asar) & kedai roti halal." },
      { t: "H1 · 16:30–18:30", name: "Golden Horse & Jade Rooster Archways (金马碧鸡坊)", note: "Foto waktu senja + makan malam halal." },
      { t: "H1 · 18:30–21:00", name: "Nanping Pedestrian Street (南屏步行街)", note: "Promenade pejalan kaki, snek tauhu bakar & susu panggang." },
      { t: "H7 · 08:00–09:30", name: "Zhuanxin Morning Market (篆新农贸市场)", note: "Pasar pagi tempatan — cuba susu soya panas." },
      { t: "H7 · 09:30–11:00", name: "Green Lake Park & Yunnan Military Academy", note: "Lihat penduduk bersenam Tai Chi · Bawa pasport untuk Akademi Tentera!" },
      { t: "H7 · 11:00–12:00", name: "Wenhua Lane (文化巷)", note: "Lorong seni & kopi khas Yunnan sebelum ke lapangan terbang." }
    ]
  },

  /* 28 Verified WGS-84 POIs for the Interactive 3D Map Studio */
  map3dPois: [
    { id: "klia", name: "KLIA Terminal 1", zh: "吉隆坡国际机场", lat: 2.7456, lon: 101.7099, altM: 21, day: [0, 7], cat: "hub", status: null, summary: { bm: "Berlepas TG416 (14:10) · Pulang TG419 (22:10). Pastikan power bank ≤100Wh dalam kabin.", en: "Depart TG416 (14:10) · Return TG419 (22:10). Keep power banks ≤100Wh in carry-on." }, diditip: "KLIA Terminal 1" },
    { id: "bkk_apt", name: "Bangkok Suvarnabhumi (BKK)", zh: "曼谷素万那普机场", lat: 13.6900, lon: 100.7501, altM: 2, day: [0, 1, 7], cat: "hub", status: null, summary: { bm: "Transit 19j 40m (H0→H1, WAJIB TDAC!) · Pulang H7 airside 2j 25m (tak perlu TDAC).", en: "19h 40m layover (D0→D1, TDAC required!) · Return D7 airside 2h 25m (no TDAC)." }, diditip: "Suvarnabhumi Airport Bangkok" },
    { id: "al_meroz", name: "Al Meroz Hotel Bangkok", zh: "曼谷阿尔梅罗兹清真酒店", lat: 13.7436, lon: 100.6025, altM: 5, day: [0], cat: "hotel", status: "booked", summary: { bm: "Hotel 100% halal · Sarapan halal · DIBAYAR Hafizul RM300 (RM150/pax).", en: "100% halal hotel · Halal breakfast · PAID by Hafizul RM300 (RM150/pax)." }, diditip: "Al Meroz Hotel, 4 Ramkhamhaeng Soi 5" },
    { id: "faraya", name: "Asiatique · Faraya Halal Cruise", zh: "湄南河法拉雅清真游船", lat: 13.7044, lon: 100.5035, altM: 3, day: [0], cat: "halal", status: null, summary: { bm: "Makan malam bufet Thai halal atas Sungai Chao Phraya (~RM114.50/pax Klook).", en: "Halal Thai river dinner cruise on Chao Phraya (~RM114.50/pax Klook)." }, diditip: "Asiatique The Riverfront Bangkok" },
    { id: "kmg_apt", name: "Kunming Changshui Airport (KMG)", zh: "昆明长水国际机场", lat: 25.1019, lon: 102.9292, altM: 2103, day: [1, 7], cat: "hub", status: null, summary: { bm: "Tiba TG612 (14:05 H1) · Pulang TG613 (15:20 H7). Sekuriti power bank amat ketat!", en: "Arrive TG612 (14:05 D1) · Depart TG613 (15:20 D7). Strict power bank check!" }, diditip: "昆明长水国际机场 T1" },
    { id: "kmg_stn", name: "Kunming Station & Jiangye Hotel", zh: "昆明火车站 · 江野连锁酒店", lat: 25.0156, lon: 102.7243, altM: 1891, day: [1, 2], cat: "hotel", status: "booked", summary: { bm: "Hotel malam H1 (DIBAYAR RM200) · Jarak jalan kaki ke tren 07:13 D8652 esok pagi!", en: "D1 hotel (PAID RM200) · Walkable to 07:13 D8652 bullet train next morning!" }, diditip: "昆明火车站南广场/北广场" },
    { id: "shuncheng", name: "Masjid Shuncheng & Halal Street", zh: "顺城清真寺 · 清真美食街", lat: 25.0398, lon: 102.7072, altM: 1895, day: [1, 6], cat: "halal", status: null, summary: { bm: "Masjid 600 tahun · Sate kambing jintan, pau daging & itik panggang Yisongting.", en: "600-year-old mosque · Cumin lamb skewers, beef buns & Yisongting roast duck." }, diditip: "昆明顺城清真寺" },
    { id: "nanping", name: "Nanping St · Mixue 1,800m² · HanTing", zh: "南屏步行街 · 蜜雪冰城 · 汉庭酒店", lat: 25.0369, lon: 102.7115, altM: 1894, day: [1, 6], cat: "hotel", status: "booked", summary: { bm: "Hotel H6 (HanTing · DIBAYAR RM400) · Flagship Mixue terbesar Asia & pusat beli-belah.", en: "D6 hotel (HanTing · PAID RM400) · Asia's largest Mixue flagship & shopping promenade." }, diditip: "汉庭酒店(昆明南屏步行街老街店)" },
    { id: "archways", name: "Golden Horse & Jade Rooster Archways", zh: "金马碧鸡坊", lat: 25.0338, lon: 102.7107, altM: 1893, day: [1, 6], cat: "scenic", status: null, summary: { bm: "Gerbang warisan ikonik Kunming — paling cantik waktu lampu senja menyala!", en: "Iconic heritage archways — best photographed illuminated at dusk!" }, diditip: "昆明金马碧鸡坊" },
    { id: "greenlake", name: "Green Lake Park (Cuihu)", zh: "翠湖公园 · 云南陆军讲武堂", lat: 25.0487, lon: 102.7037, altM: 1898, day: [7], cat: "scenic", status: null, summary: { bm: "Jalan pagi H7 sebelum ke airport · Akademi Tentera (bawa pasport) & Wenhua Lane.", en: "D7 morning stroll · Yunnan Military Academy (bring passport) & Wenhua Lane." }, diditip: "昆明翠湖公园南门" },
    { id: "dounan", name: "Dounan Flower Market", zh: "斗南花市", lat: 24.8961, lon: 102.7995, altM: 1890, day: [6], cat: "scenic", status: null, summary: { bm: "Pasar lelong bunga segar terbesar di Asia! Akses mudah via Metro Line 4.", en: "Asia's largest cut-flower market! Easy access via Metro Line 4." }, diditip: "昆明斗南花市" },
    { id: "consulate", name: "Malaysian Consulate Kunming (SOS)", zh: "马来西亚驻昆明总领事馆", lat: 25.0046, lon: 102.6902, altM: 1892, day: [1, 6, 7], cat: "sos", status: null, summary: { bm: "Kecemasan: +86 198 6979 7653 · Am: +86 871 6316 5088 · South Asia Top City Tower B.", en: "SOS: +86 198 6979 7653 · General: +86 871 6316 5088 · South Asia Top City Tower B." }, diditip: "南亚风情第壹城B座15楼" },
    { id: "dali_stn", name: "Dali Railway Station", zh: "大理火车站", lat: 25.5880, lon: 100.2512, altM: 1990, day: [2, 3], cat: "hub", status: null, summary: { bm: "Tiba D8652 (09:08 H2) · Berlepas C319 ke Lijiang (11:24 H3). Lorong manual pasport.", en: "Arr D8652 (09:08 D2) · Dep C319 to Lijiang (11:24 D3). Passport manual lane." }, diditip: "大理火车站" },
    { id: "santorini", name: "Dali Santorini (Ideal Land)", zh: "大理理想邦 (圣托里尼)", lat: 25.6267, lon: 100.2683, altM: 2060, day: [2], cat: "scenic", status: null, summary: { bm: "Hentian 1 Private Tour H2 (10:00) · Seni bina putih-biru atas tebing Tasik Erhai.", en: "D2 Private Tour Stop 1 (10:00) · White-and-blue cliffside views over Erhai Lake." }, diditip: "大理理想邦旅游度假小镇" },
    { id: "shuanglang", name: "Shuanglang Ancient Town", zh: "双廊古镇", lat: 25.9102, lon: 100.1947, altM: 1976, day: [2], cat: "scenic", status: null, summary: { bm: "Hentian 2 H2 (12:30) · Pekan tepi tasik timur laut menghadap Banjaran Cangshan.", en: "D2 Stop 2 (12:30) · Northeastern lakeside town facing Cangshan Mountains." }, diditip: "大理双廊古镇南入口" },
    { id: "xizhou", name: "Xizhou Bai Ethnic Village", zh: "喜洲古镇", lat: 25.8535, lon: 100.1322, altM: 1982, day: [2], cat: "scenic", status: null, summary: { bm: "Hentian 3 H2 (15:00) · Rumah halaman etnik Bai & roti leper segar Xizhou Baba.", en: "D2 Stop 3 (15:00) · Bai courtyard heritage houses & fresh Xizhou Baba bread." }, diditip: "大理喜洲古镇" },
    { id: "dali_old", name: "Dali Ancient City & Three Pagodas", zh: "大理古城 · 崇圣寺三塔", lat: 25.6989, lon: 100.1611, altM: 2035, day: [2], cat: "scenic", status: null, summary: { bm: "Hentian 4 H2 (17:00) · South Gate, Foreigner Street & foto Three Pagodas waktu senja.", en: "D2 Stop 4 (17:00) · South Gate, Foreigner Street & Three Pagodas dusk photo." }, diditip: "大理古城南门" },
    { id: "panxi", name: "Panxi S-Bend & Huajian Lianju", zh: "磻溪S湾 · 花间恋居民宿", lat: 25.7745, lon: 100.1563, altM: 1972, day: [2, 3], cat: "hotel", status: "pending", summary: { bm: "BELUM DITEMPAH! Homestay Muslim 9.9/10 + sarapan halal · 5 min ke matahari terbit S-Bend!", en: "NOT BOOKED! 9.9/10 Muslim homestay + halal breakfast · 5 min to S-Bend sunrise!" }, diditip: "大理市银桥镇磻溪村S湾花间恋居" },
    { id: "longkan", name: "Longkan Pier (Tab 2 Alt Route)", zh: "龙龛码头", lat: 25.7165, lon: 100.1818, altM: 1972, day: [2], cat: "scenic", status: null, summary: { bm: "Pokok sipres ikonik dalam air Tasik Erhai — hentian alternatif tenang dari Tab 2.", en: "Iconic cypress trees in Erhai Lake — peaceful alternate stop from Tab 2." }, diditip: "大理龙龛码头" },
    { id: "lijiang_stn", name: "Lijiang Railway Station", zh: "丽江火车站", lat: 26.8153, lon: 100.2330, altM: 2390, day: [3], cat: "hub", status: null, summary: { bm: "Tiba tren C319 (13:26 H3) · Minta pickup hotel ('yundian cafe lijiang') / Didi ke South Gate.", en: "Arr C319 (13:26 D3) · Hotel pickup ('yundian cafe lijiang') / Didi to South Gate." }, diditip: "丽江火车站" },
    { id: "lijiang_old", name: "Lijiang South Gate & Lanshan View", zh: "丽江古城南门 · 览山院酒店", lat: 26.8686, lon: 100.2356, altM: 2415, day: [3, 4], cat: "hotel", status: "booked", summary: { bm: "Hotel 2M H3–H4 (DIBAYAR RM400) · Turun Didi di South Gate elak seret beg atas batu!", en: "D3–D4 hotel (PAID RM400) · Drop off at South Gate to skip dragging bags on cobbles!" }, diditip: "丽江古城南门" },
    { id: "lijiang_mosque", name: "Lijiang Great Mosque & Heilongtan", zh: "丽江清真寺 · 黑龙潭公园", lat: 26.8780, lon: 100.2355, altM: 2420, day: [3, 4], cat: "halal", status: null, summary: { bm: "Masjid utama Lijiang & pantulan puncak salji di Taman Black Dragon Pool.", en: "Main Lijiang Mosque & snow-mountain reflection at Black Dragon Pool." }, diditip: "丽江清真寺" },
    { id: "jdsm_peak", name: "Jade Dragon Glacier (4,680m)", zh: "玉龙雪山冰川公园 (4680米)", lat: 27.1008, lon: 100.1996, altM: 4680, day: [4], cat: "scenic", status: null, summary: { bm: "PUNCAK TERTINGGI! Cableway ke 4,506m → tangga kayu 4,680m. Bawa oksigen & RTE halal!", en: "HIGHEST PEAK! Cableway to 4,506m → boardwalk 4,680m. Bring oxygen & halal RTE!" }, diditip: "玉龙雪山冰川公园大索道" },
    { id: "bluemoon", name: "Blue Moon Valley & Impression Show", zh: "蓝月谷 · 印象丽江", lat: 27.1292, lon: 100.2465, altM: 2950, day: [4], cat: "scenic", status: null, summary: { bm: "Tasik glasier biru firus (11:00) & pentas terbuka Impression Lijiang (13:20).", en: "Turquoise glacial lakes (11:00) & open-air Impression Lijiang show (13:20)." }, diditip: "玉龙雪山蓝月谷" },
    { id: "tlg", name: "Tiger Leaping Gorge (Upper)", zh: "上虎跳峡", lat: 27.1856, lon: 100.1142, altM: 1800, day: [5], cat: "scenic", status: null, summary: { bm: "Gaung Sungai Jinsha (H5 09:00) · Eskalator ¥80 opsional (naik 01/08/2026) & Cliffside Cafe.", en: "Jinsha River canyon (D5 09:00) · Escalator ¥80 optional (raised Aug 2026) & Cliffside Cafe." }, diditip: "香格里拉虎跳峡景区" },
    { id: "napahai", name: "Napa Lake & Grasslands", zh: "纳帕海伊拉草原", lat: 27.8688, lon: 99.6445, altM: 3270, day: [5], cat: "scenic", status: null, summary: { bm: "Padang rumput alpine & yak (H5 15:00) · Menunggang kuda ¥100–150 opsional.", en: "Alpine wetland meadow & yaks (D5 15:00) · Optional horse riding ¥100–150." }, diditip: "香格里拉纳帕海" },
    { id: "dukezong", name: "Dukezong Old Town & Shangri-La Stay", zh: "独克宗古城 · 大佛寺转经筒", lat: 27.8124, lon: 99.7056, altM: 3280, day: [5, 6], cat: "hotel", status: "pending", summary: { bm: "BELUM DITEMPAH (Green Jade / Dujinimi)! Tidur 3,200m + Roda Doa 16-tan.", en: "NOT BOOKED (Green Jade / Dujinimi)! Sleep 3,200m + 16-ton Giant Prayer Wheel." }, diditip: "香格里拉独克宗古城月光广场" },
    { id: "shg_stn", name: "Shangri-La Mosque & Train Station", zh: "香格里拉清真寺 · 香格里拉站", lat: 27.8080, lon: 99.6750, altM: 3278, day: [5, 6], cat: "halal", status: null, summary: { bm: "Sup tulang lembu & hotpot yak halal · Tren C644 (07:22 H6, KRITIKAL buka 10 Mei!).", en: "Halal beef soup & yak hotpot · C644 train (07:22 D6, CRITICAL opens 10 May!)." }, diditip: "香格里拉火车站" }
  ],

  /* 7 Cinematic 3D Camera Presets */
  map3dPresets: [
    { id: "yunnan", label: { bm: "Yunnan 3D", en: "Yunnan 3D" }, center: [100.85, 26.25], zoom: 6.7, pitch: 58, bearing: -18, focusPoi: "jdsm_peak", reliefCam: { yaw: -0.58, pitch: 0.72, zoom: 1.08, tx: 0, ty: 0 } },
    { id: "jdsm", label: { bm: "JDSM 4,680m", en: "JDSM 4,680m" }, center: [100.21, 27.11], zoom: 11.6, pitch: 72, bearing: 26, focusPoi: "jdsm_peak", reliefCam: { yaw: 0.35, pitch: 0.56, zoom: 2.35, tx: -0.34, ty: -0.32 } },
    { id: "dali", label: { bm: "Dali & Erhai", en: "Dali & Erhai" }, center: [100.19, 25.74], zoom: 10.6, pitch: 64, bearing: -25, focusPoi: "panxi", reliefCam: { yaw: -0.45, pitch: 0.70, zoom: 2.05, tx: -0.22, ty: 0.16 } },
    { id: "tlg", label: { bm: "Tiger Gorge", en: "Tiger Gorge" }, center: [100.12, 27.19], zoom: 11.4, pitch: 70, bearing: -42, focusPoi: "tlg", reliefCam: { yaw: -0.92, pitch: 0.62, zoom: 2.2, tx: -0.40, ty: -0.30 } },
    { id: "shangrila", label: { bm: "Shangri-La", en: "Shangri-La" }, center: [99.69, 27.82], zoom: 11.2, pitch: 62, bearing: 18, focusPoi: "dukezong", reliefCam: { yaw: 0.42, pitch: 0.68, zoom: 2.1, tx: -0.58, ty: -0.56 } },
    { id: "kunming", label: { bm: "Kunming", en: "Kunming" }, center: [102.72, 25.03], zoom: 11.8, pitch: 58, bearing: -12, focusPoi: "shuncheng", reliefCam: { yaw: -0.28, pitch: 0.76, zoom: 2.0, tx: 0.52, ty: 0.36 } },
    { id: "all", label: { bm: "KL → Yunnan", en: "KL → Yunnan" }, center: [101.2, 16.5], zoom: 4.1, pitch: 44, bearing: 0, focusPoi: "bkk_apt", reliefCam: { yaw: -0.38, pitch: 0.86, zoom: 0.82, tx: 0, ty: 0.08 } }
  ]
};
