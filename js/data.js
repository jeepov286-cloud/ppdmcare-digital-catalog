/* ============================================================
   PPDMCARE DIGITAL CATALOG — PRODUCT DATA & BILINGUAL COPY
   ============================================================ */

window.PPDMCARE_DATA = {
  exchangeRateKhr: 4100,

  categories: [
    {
      id: "skincare",
      icon: "✨",
      nameEn: "Skincare & Serums",
      nameKm: "ថែរក្សាស្បែកមុខ និងសេរ៉ូម",
      desc: "Concentrated brightening serums, radiance creams & barrier repair."
    },
    {
      id: "supplements",
      icon: "🌿",
      nameEn: "Wellness & Supplements",
      nameKm: "អាហារបំប៉ន និងសុខភាព",
      desc: "Collagen peptides, herbal detox & probiotic daily vitality."
    },
    {
      id: "suncare",
      icon: "☀️",
      nameEn: "Sun & Eye Protection",
      nameKm: "ការពារកម្តៅថ្ងៃ និងជុំវិញភ្នែក",
      desc: "Broad-spectrum SPF50+ UV defense & firming eye contours."
    },
    {
      id: "body-spa",
      icon: "🪷",
      nameEn: "Body & Botanical Spa",
      nameKm: "ថែរក្សាដងខ្លួន និងស្ប៉ាធម្មជាតិ",
      desc: "Khmer botanical saffron oils, jasmine cleansers & sleep masks."
    },
    {
      id: "gift-sets",
      icon: "🎁",
      nameEn: "Royal Gift Sets",
      nameKm: "ឈុតកាដូប្រណីត",
      desc: "Curated luxury boxes ready for gifting & VIP campaigns."
    }
  ],

  brands: {
    PDMCARE: {
      name: "PDMCARE",
      badge: "CLINICAL WELLNESS & DERMA",
      taglineKm: "វិទ្យាសាស្ត្រថែរក្សាសុខភាព និងសម្រស់សម័យទំនើប",
      taglineEn: "Clinical Wellness & High-Potency Derma Care",
      descriptionKm: "PDMCARE ផ្តោតលើរូបមន្តវេជ្ជសាស្ត្រ និងសារធាតុចិញ្ចឹមសុទ្ធសាធ ដើម្បីជួយស្តារស្បែកពីខាងក្នុង និងពង្រឹងសុខភាពប្រចាំថ្ងៃ។",
      descriptionEn: "Formulated with pure marine peptides, stabilized Vitamin C, and clinical botanicals for radiant skin and daily vitality.",
      image: "assets/images/pdmcare-collagen-elixir.svg"
    },
    "Samros Charnai": {
      name: "Samros Charnai",
      badge: "KHMER BOTANICAL LUXURY",
      taglineKm: "សម្រស់ច្នៃ — មរតករុក្ខជាតិឱសថ និងផ្កាធម្មជាតិខ្មែរ",
      taglineEn: "Artisanal Khmer Botanical Beauty & Rituals",
      descriptionKm: "Samros Charnai (សម្រស់ច្នៃ) រួមបញ្ចូលសម្រស់ផ្កាឈូក ម្លិះ សាហ្វ្រង់ និងផ្កាអ័រគីដេ ជាមួយបច្ចេកវិទ្យាចម្រាញ់ទំនើបសម្រាប់ស្បែកទន់ភ្លឺរលោង។",
      descriptionEn: "Inspired by Cambodian botanical heritage—blending sacred lotus, jasmine, saffron, and orchid extracts into silky modern textures.",
      image: "assets/images/samros-charnai-serum.svg"
    }
  },

  products: [
    {
      sku: "PDM-001",
      brand: "PDMCARE",
      category: "supplements",
      nameEn: "PDMCARE Marine Collagen Elixir",
      nameKm: "សេរ៉ូមផឹក ខូឡាជែន ភីឌីអឹមឃែរ",
      packSize: "50 ml / Bottle (10-Day Boost)",
      priceRetail: 38.00,
      priceMember: 32.30,
      priceVip: 27.50,
      stock: 48,
      featured: true,
      badge: "BEST SELLER",
      image: "assets/images/pdmcare-collagen-elixir.svg",
      benefitsKm: [
        "បង្កើនភាពតឹងណែន និងកាត់បន្ថយស្នាមជ្រួញស្បែក",
        "ផ្តល់សំណើមជ្រៅ និងជួយឱ្យស្បែកភ្លឺថ្លាពីខាងក្នុង",
        "ជំនួយសុខភាពសក់ ក្រចក និងសន្លាក់"
      ],
      benefitsEn: [
        "Boosts skin elasticity & visibly softens fine lines",
        "Deep hydration for luminous glow from within",
        "Supports stronger hair, nails & joint comfort"
      ],
      ingredients: "Hydrolyzed Marine Collagen 5,000mg, Hyaluronic Acid, CoQ10, Acerola Cherry Extract",
      usageKm: "ទទួលទាន ១ ដបតូច ឬ ១ ស្លាបព្រា មុនចូលគេង ឬពេលព្រឹកពោះទទេ។"
    },
    {
      sku: "PDM-002",
      brand: "PDMCARE",
      category: "supplements",
      nameEn: "PDMCARE Herbal Detox Cleanse",
      nameKm: "គ្រាប់រុក្ខជាតិបន្សាបជាតិពុល ភីឌីអឹមឃែរ",
      packSize: "60 Capsules / Box",
      priceRetail: 29.00,
      priceMember: 24.65,
      priceVip: 20.90,
      stock: 64,
      featured: true,
      badge: "TOP RATED",
      image: "assets/images/pdmcare-herbal-detox.svg",
      benefitsKm: [
        "ជួយបន្សាបជាតិពុលក្នុងថ្លើម និងប្រព័ន្ធរំលាយអាហារ",
        "សម្រួលការបន្ទោរបង់ និងកាត់បន្ថយការហើមពោះ",
        "ជួយឱ្យស្បែកស្រស់ថ្លា គ្មានមុនដោយសារជាតិពុល"
      ],
      benefitsEn: [
        "Gentle daily liver & digestive tract detoxification",
        "Relieves bloating & promotes balanced gut regularity",
        "Clears dullness caused by internal toxin buildup"
      ],
      ingredients: "Organic Green Tea Polyphenols, Milk Thistle, Dandelion Root, Spirulina",
      usageKm: "ពិសា ២ គ្រាប់មុនចូលគេង ជាមួយទឹកក្តៅឧណ្ហៗ ១ កែវ។"
    },
    {
      sku: "PDM-003",
      brand: "PDMCARE",
      category: "skincare",
      nameEn: "PDMCARE Vitamin C + Gluta Glow Drops",
      nameKm: "សេរ៉ូម វីតាមីនសេ + ក្លូតា ភីឌីអឹមឃែរ",
      packSize: "30 ml Dropper",
      priceRetail: 34.00,
      priceMember: 28.90,
      priceVip: 24.50,
      stock: 35,
      featured: true,
      badge: "BRIGHTENING",
      image: "assets/images/pdmcare-vitamin-c.svg",
      benefitsKm: [
        "កាត់បន្ថយស្នាមអុចខ្មៅ អាចម៍រុយ និងស្នាមមុន",
        "ជួយឱ្យស្បែកមុខសភ្លឺរលោងបែបធម្មជាតិ",
        "ការពារស្បែកពីរ៉ាឌីកាល់សេរី និងភាពចាស់មុនអាយុ"
      ],
      benefitsEn: [
        "Fades dark spots, melasma & post-acne marks",
        "Evens skin tone with antioxidant radiance",
        "Protects skin barrier against free-radical stress"
      ],
      ingredients: "15% Ethyl Ascorbic Acid, Glutathione, Niacinamide 5%, Ferulic Acid",
      usageKm: "លាប ៣-៤ ដំណក់លើផ្ទៃមុខស្អាត រៀងរាល់ព្រឹក និងយប់។"
    },
    {
      sku: "PDM-004",
      brand: "PDMCARE",
      category: "suncare",
      nameEn: "PDMCARE Silk UV Defense SPF50+ PA++++",
      nameKm: "ឡេការពារកម្តៅថ្ងៃ SPF50+ ភីឌីអឹមឃែរ",
      packSize: "50 ml Tube",
      priceRetail: 22.00,
      priceMember: 18.70,
      priceVip: 15.80,
      stock: 92,
      featured: false,
      badge: "DAILY ESSENTIAL",
      image: "assets/images/pdmcare-sunscreen.svg",
      benefitsKm: [
        "ការពារកាំរស្មី UVA/UVB និងពន្លឺពណ៌ខៀវបាន 98%",
        "សាច់ឡេស្រាល មិនស្អិត មិនឡើងស មិនស្ទះរន្ធញើស",
        "ផ្សំសារធាតុផ្តល់សំណើម ជួយឱ្យម្សៅជាប់បានល្អ"
      ],
      benefitsEn: [
        "Broad-spectrum UVA/UVB & blue-light shield",
        "Weightless zero-whitecast silk finish",
        "Hydrating primer base suitable for sensitive skin"
      ],
      ingredients: "Zinc Oxide, Centella Asiatica, Ceramide NP, Ectoin",
      usageKm: "លាបមុនចេញក្រៅ ១៥ នាទី និងលាបបន្ថែមរៀងរាល់ ៣-៤ ម៉ោង។"
    },
    {
      sku: "PDM-005",
      brand: "PDMCARE",
      category: "supplements",
      nameEn: "PDMCARE Bio-Probiotic+ Gut Balance",
      nameKm: "អាហារបំប៉ន ប្រូបាយអូទិក ភីឌីអឹមឃែរ",
      packSize: "30 Sachets / Canister",
      priceRetail: 31.00,
      priceMember: 26.35,
      priceVip: 22.30,
      stock: 41,
      featured: false,
      badge: "IMMUNITY",
      image: "assets/images/pdmcare-probiotic.svg",
      benefitsKm: [
        "បង្កើនបាក់តេរីល្អ 50 Billion CFU ក្នុងពោះវៀន",
        "ពង្រឹងប្រព័ន្ធភាពស៊ាំ និងការស្រូបយកសារធាតុចិញ្ចឹម",
        "កាត់បន្ថយបញ្ហារលាកស្បែកដែលបណ្តាលមកពីពោះវៀន"
      ],
      benefitsEn: [
        "50 Billion CFU multi-strain digestive support",
        "Strengthens immunity & nutrient absorption",
        "Calms gut-linked skin sensitivity & redness"
      ],
      ingredients: "12 Probiotic Strains, Prebiotic Inulin, Zinc Citrate, Vitamin D3",
      usageKm: "លាយ ១ កញ្ចប់ជាមួយទឹកត្រជាក់ ឬពិសាផ្ទាល់ពេលព្រឹក។"
    },
    {
      sku: "PDM-006",
      brand: "PDMCARE",
      category: "suncare",
      nameEn: "PDMCARE Peptide Eye Lift Serum",
      nameKm: "សេរ៉ូមបន្តឹងស្បែកជុំវិញភ្នែក ភីឌីអឹមឃែរ",
      packSize: "20 ml Airless Pump",
      priceRetail: 28.00,
      priceMember: 23.80,
      priceVip: 20.15,
      stock: 30,
      featured: false,
      badge: "ANTI-AGING",
      image: "assets/images/pdmcare-eye-peptide.svg",
      benefitsKm: [
        "កាត់បន្ថយស្នាមខ្មៅ និងថង់ក្រោមភ្នែកបានឆាប់រហ័ស",
        "បន្តឹងស្បែកជុំវិញភ្នែក និងបន្ថយជើងក្អែក",
        "ផ្តល់ភាពត្រជាក់ស្រួលភ្នែកសម្រាប់អ្នកគេងយប់ជ្រៅ"
      ],
      benefitsEn: [
        "Visibly brightens dark circles & reduces puffiness",
        "Firms crow's feet with tri-peptide complex",
        "Instant cooling relief for tired screen-strained eyes"
      ],
      ingredients: "Acetyl Hexapeptide-8, Caffeine 3%, Bakuchiol, Squalane",
      usageKm: "ចុចបន្តិចរួចទះថ្នមៗជុំវិញភ្នែក ព្រឹក និងយប់។"
    },
    {
      sku: "SMC-001",
      brand: "Samros Charnai",
      category: "skincare",
      nameEn: "Samros Charnai Sacred Lotus Glow Serum",
      nameKm: "សេរ៉ូមផ្កាឈូក សម្រស់ច្នៃ",
      packSize: "35 ml Crystal Dropper",
      priceRetail: 36.00,
      priceMember: 30.60,
      priceVip: 25.90,
      stock: 54,
      featured: true,
      badge: "SIGNATURE",
      image: "assets/images/samros-charnai-serum.svg",
      benefitsKm: [
        "ចម្រាញ់ពីផ្កាឈូកក្រហមខ្មែរ ជួយឱ្យស្បែកទន់ភ្លឺរលោង",
        "បង្រួមរន្ធញើស និងគ្រប់គ្រងជាតិខ្លាញ់លើផ្ទៃមុខ",
        "ផ្តល់សំណើមទ្វេដង និងក្លិនក្រអូបប្រណីតបែបធម្មជាតិ"
      ],
      benefitsEn: [
        "Khmer red lotus extract restores glass-skin luminosity",
        "Refines pores & balances excess sebum naturally",
        "Deep hydration with delicate botanical aroma"
      ],
      ingredients: "Nelumbo Nucifera (Sacred Lotus) Extract, Alpha-Arbutin, Rosewater, Panthenol",
      usageKm: "លាបលើមុខ និងក បន្ទាប់ពីលាងសម្អាតមុខ ព្រឹក និងយប់។"
    },
    {
      sku: "SMC-002",
      brand: "Samros Charnai",
      category: "skincare",
      nameEn: "Samros Charnai Orchid Radiance Night Cream",
      nameKm: "ក្រែមបំប៉នស្បែកពេលយប់ ផ្កាអ័រគីដេ សម្រស់ច្នៃ",
      packSize: "50 g Luxury Jar",
      priceRetail: 42.00,
      priceMember: 35.70,
      priceVip: 30.20,
      stock: 27,
      featured: true,
      badge: "LUXURY CARE",
      image: "assets/images/samros-charnai-cream.svg",
      benefitsKm: [
        "ជួសជុលស្បែកដែលខូចខាតដោយសារកម្តៅថ្ងៃ និងការតុបតែងមុខ",
        "ចិញ្ចឹមស្បែកឱ្យទន់រលោង ភ្ញាក់ពីគេងមកមុខមានសំណើម",
        "កាត់បន្ថយភាពស្ងួតរបក និងពន្យារភាពចាស់នៃកោសិកា"
      ],
      benefitsEn: [
        "Overnight barrier repair for sun-stressed skin",
        "Velvety orchid nutrition for plump morning glow",
        "Prevents dryness & revitalizes dull complexion"
      ],
      ingredients: "Royal Orchid Stem Cells, Shea Butter, Ceramide Complex, Vitamin E",
      usageKm: "លាបជាជំហានចុងក្រោយមុនចូលគេង រៀងរាល់យប់។"
    },
    {
      sku: "SMC-003",
      brand: "Samros Charnai",
      category: "body-spa",
      nameEn: "Samros Charnai Saffron & Lemongrass Body Oil",
      nameKm: "ប្រេងបំប៉នស្បែក សាហ្វ្រង់ & ស្លឹកគ្រៃ សម្រស់ច្នៃ",
      packSize: "120 ml Glass Mist",
      priceRetail: 27.00,
      priceMember: 22.95,
      priceVip: 19.40,
      stock: 46,
      featured: true,
      badge: "SPA FAVORITE",
      image: "assets/images/samros-charnai-body-oil.svg",
      benefitsKm: [
        "ជួយឱ្យស្បែកដងខ្លួនទន់រលោង ភ្លឺថ្លា មិនស្ងួត",
        "ក្លិនស្លឹកគ្រៃ និងសាហ្វ្រង់ ជួយបន្ធូរអារម្មណ៍តានតឹង",
        "ជ្រាបចូលស្បែកលឿន មិនប្រឡាក់សម្លៀកបំពាក់"
      ],
      benefitsEn: [
        "Satin-finish nourishment for glowing body skin",
        "Aromatherapeutic saffron & lemongrass calm",
        "Fast-absorbing dry oil without greasy residue"
      ],
      ingredients: "Sweet Almond Oil, Cambodian Lemongrass Oil, Saffron Thread Infusion, Jojoba",
      usageKm: "បាញ់ និងម៉ាស្សាលើដងខ្លួនបន្ទាប់ពីងូតទឹករួចភ្លាមៗ។"
    },
    {
      sku: "SMC-004",
      brand: "Samros Charnai",
      category: "body-spa",
      nameEn: "Samros Charnai Jasmine Silk Facial Foam",
      nameKm: "ហ្វូមលាងមុខ ផ្កាម្លិះ សម្រស់ច្នៃ",
      packSize: "150 ml Pump",
      priceRetail: 18.00,
      priceMember: 15.30,
      priceVip: 12.95,
      stock: 80,
      featured: false,
      badge: "GENTLE PH 5.5",
      image: "assets/images/samros-charnai-cleanser.svg",
      benefitsKm: [
        "លាងសម្អាតធូលីដី និងគ្រឿងសម្អាងបានស្អាតជ្រៅ",
        "រក្សាតុល្យភាព pH 5.5 មិនធ្វើឱ្យស្បែកតឹង ឬស្ងួត",
        "ស័ក្តិសមសម្រាប់គ្រប់ប្រភេទស្បែក រួមទាំងស្បែកងាយប្រតិកម្ម"
      ],
      benefitsEn: [
        "Whipped micro-foam lifts dirt & light makeup",
        "Skin-friendly pH 5.5 leaves zero tightness",
        "Calms sensitive skin with pure jasmine hydrosol"
      ],
      ingredients: "Jasmine Sambac Distillate, Amino Acid Surfactants, Oat Extract, Glycerin",
      usageKm: "លាងសម្អាតមុខព្រឹក និងល្ងាច រួចលាងជម្រះដោយទឹកស្អាត។"
    },
    {
      sku: "SMC-005",
      brand: "Samros Charnai",
      category: "body-spa",
      nameEn: "Samros Charnai Silk Overnight Hydra Mask",
      nameKm: "ម៉ាសបិទមុខពេលគេង សូត្រខ្មែរ សម្រស់ច្នៃ",
      packSize: "60 g Frosted Jar",
      priceRetail: 30.00,
      priceMember: 25.50,
      priceVip: 21.60,
      stock: 38,
      featured: false,
      badge: "HYDRATION",
      image: "assets/images/samros-charnai-mask.svg",
      benefitsKm: [
        "ផ្តល់សំណើមត្រជាក់ភ្លាមៗ ដូចស្បែកទារក",
        "ជួយកាត់បន្ថយស្នាមក្រហម និងភាពហត់នឿយនៃស្បែកមុខ",
        "ប្រើប្រាស់ងាយស្រួល មិនបាច់លាងចេញពេលយប់"
      ],
      benefitsEn: [
        "Instant cooling bounce & overnight moisture lock",
        "Soothes redness & fatigued complexion",
        "Breathable leave-on jelly texture"
      ],
      ingredients: "Golden Silk Amino Acids, Snow Mushroom, Cucumber Water, Niacinamide",
      usageKm: "លាបស្រទាប់ស្តើងៗ ៣ ដងក្នុងមួយសប្តាហ៍ មុនពេលគេង។"
    },
    {
      sku: "SMC-006",
      brand: "Samros Charnai",
      category: "gift-sets",
      nameEn: "Samros Charnai Royal Heritage 4-Piece Gift Set",
      nameKm: "ឈុតកាដូមរតកសម្រស់ ៤ មុខ សម្រស់ច្នៃ",
      packSize: "4-Piece Box (Serum + Cream + Foam + Oil)",
      priceRetail: 108.00,
      priceMember: 91.80,
      priceVip: 77.50,
      stock: 19,
      featured: false,
      badge: "GIFT EDITION",
      image: "assets/images/samros-charnai-giftset.svg",
      benefitsKm: [
        "ប្រអប់កាដូប្រណីតពណ៌លឿងមាស-ខ្មៅ សម្រាប់ជូនមនុស្សជាទីស្រឡាញ់",
        "ឈុតថែរក្សាស្បែកពេញលេញទាំងមុខ និងដងខ្លួន",
        "សន្សំសំចៃរហូតដល់ 15% ធៀបនឹងការទិញរាយ"
      ],
      benefitsEn: [
        "Signature yellow-gold & obsidian presentation gift box",
        "Complete face & body botanical ritual in 4 full sizes",
        "Saves 15% vs individual retail purchases"
      ],
      ingredients: "Includes Sacred Lotus Serum (35ml), Orchid Cream (50g), Jasmine Foam (150ml), Saffron Body Oil (120ml)",
      usageKm: "ឈុតពេញលេញសម្រាប់ថែរក្សាសម្រស់ប្រចាំថ្ងៃ ព្រឹក-យប់។"
    }
  ],

  defaultVideo: {
    title: "PPDMCARE Brand Story 2026",
    subtitle: "វីដេអូណែនាំផលិតផល PDMCARE & Samros Charnai",
    url: ""
  },

  i18n: {
    km: {
      brandTag: "សៀវភៅកាតាឡុកឌីជីថល",
      navHome: "Home",
      navAllSku: "All SKU",
      navCategory: "Category",
      navBook: "Catalog Book",
      navPoster: "Price Poster",
      navSales: "Sales POS",
      navAdmin: "Admin",
      videoBadge: "វីដេអូផលិតផល Catalog",
      btnEditVideo: "កែ Video",
      loginTitle: "ចូលប្រព័ន្ធគ្រប់គ្រង Admin",
      loginSubtitle: "PPDMCARE & Samros Charnai Catalog CMS",
      lblUsername: "ឈ្មោះអ្នកប្រើ (Username)",
      lblPassword: "ពាក្យសម្ងាត់ (Password)",
      btnSignIn: "ចូលប្រព័ន្ធ (Sign In)",
      demoCredTitle: "គណនី Admin សម្រាប់សាកល្បង៖",
      adminTitle: "ផ្ទាំងគ្រប់គ្រងផលិតផល រូបភាព តម្លៃ & វីដេអូ (Admin)",
      adminDesc: "បន្ថែម ឬកែប្រែរូបភាពផលិតផល ឈ្មោះ អត្ថប្រយោជន៍ តារាងតម្លៃ និងវីដេអូនៅ Home Page — ទិន្នន័យរក្សាទុកស្វ័យប្រវត្តិ។",
      btnLogout: "ចាកចេញ (Logout)",
      heroEyebrow: "កាតាឡុកផ្លូវការ PDMCARE & SAMROS CHARNAI",
      heroTitle: "សៀវភៅកាតាឡុកឌីជីថល និងប្រព័ន្ធលក់ PPDMCARE",
      heroSubtitle: "ស្វែងរកផលិតផលថែរក្សាសម្រស់ និងសុខភាពលំដាប់ខ្ពស់ពី PDMCARE និង Samros Charnai ក្នុងទម្រង់សៀវភៅ 1/3 Part Poster តារាងតម្លៃ និងប្រព័ន្ធលក់ពេញលេញ។",
      btnOpenBook: "បើកសៀវភៅ Catalog (1/3 Part)",
      btnPricePoster: "មើល Poster តារាងតម្លៃ",
      btnOpenPos: "ចូលផ្ទាំងលក់ (Sales POS)",
      statSku: "ផលិតផល SKU សរុប",
      statBrands: "ម៉ាកល្បី (PDMCARE & Samros Charnai)",
      statTiers: "តម្លៃលក់រាយ • សមាជិក • VIP",
      clickToFlip: "ចុចដើម្បីបើកអានសៀវភៅ →",
      homeBrandsTitle: "ម៉ាកផលិតផលសំខាន់ៗទាំងពីរ",
      pdmShortDesc: "ផលិតផលថែរក្សាសុខភាព និងស្បែកតាមបែបវិទ្យាសាស្ត្រទំនើប៖ Collagen, Herbal Detox, Vitamin C និង Sun Defense។",
      samrosShortDesc: "សម្រស់បែបធម្មជាតិខ្មែរច្នៃប្រឌិត៖ Serum ផ្កាឈូក ម៉ាសក្រែមបំប៉នស្បែក ប្រេងលាបខ្លួនរុក្ខជាតិ និងឈុតកាដូប្រណីត។",
      exploreBrand: "រុករកផលិតផល PDMCARE →",
      exploreSamros: "រុករកផលិតផល Samros Charnai →",
      featuredCatalogTitle: "ផលិតផលពេញនិយម (ទម្រង់ 1/3 Part Box)",
      viewFullBook: "បើកសៀវភៅពេញ →",
      bookViewTitle: "សៀវភៅកាតាឡុក PPDMCARE (បង្ហាញ 1/3 Part ក្នុងមួយទំព័រ)",
      bookViewDesc: "បង្ហាញរូបភាពផលិតផល ឈ្មោះផលិតផល និងអត្ថប្រយោជន៍ក្នុងប្រអប់ 1/3 Part នីមួយៗ ព្រមទាំងអាចចុចមើលលម្អិត ឬបន្ថែមចូលការលក់ភ្លាមៗ។",
      prevPage: "ទំព័រមុន",
      nextPage: "ទំព័របន្ទាប់",
      allSkuTitle: "បញ្ជីផលិតផលទាំងអស់ (All SKU)",
      categoryTitle: "ប្រភេទផលិតផល (Categories)",
      openInBook: "មើលក្នុងសៀវភៅ Catalog",
      openBrandPoster: "មើលតារាងតម្លៃ Poster",
      posterTitle: "ទំព័រ Poster តារាងតម្លៃសម្រាប់ផលិតផលមួយៗ",
      posterDesc: "ជ្រើសរើសមើលតារាងតម្លៃរួម (Master Price Poster) ឬបង្កើត Poster ផ្សព្វផ្សាយសម្រាប់ផលិតផលនីមួយៗ រួចទាញយកជារូបភាព PNG ឬ Print ភ្លាមៗ។",
      tabMasterPoster: "តារាងតម្លៃរួម (All Products)",
      tabSinglePoster: "Poster ផលិតផលនីមួយៗ",
      printPoster: "Print / Save PDF",
      customizeSinglePoster: "កំណត់ Poster សម្រាប់ផលិតផលមួយ",
      salesTitle: "ផ្ទាំងសម្រាប់លក់ និងចេញវិក្កយបត្រ (Sales POS)",
      todayOrders: "វិក្កយបត្រសរុប",
      todayRevenue: "ចំណូលសរុប",
      orderHistoryBtn: "ប្រវត្តិការលក់",
      currentInvoice: "កន្ត្រកលក់ & វិក្កយបត្រ",
      priceTierLabel: "ប្រភេទតម្លៃអតិថិជន (Customer Tier):",
      completeSale: "បញ្ជាក់ការលក់ & ចេញវិក្កយបត្រ"
    },
    en: {
      brandTag: "Digital Catalog Book",
      navHome: "Home",
      navAllSku: "All SKU",
      navCategory: "Category",
      navBook: "Catalog Book",
      navPoster: "Price Poster",
      navSales: "Sales POS",
      navAdmin: "Admin",
      videoBadge: "Catalog Brand Video",
      btnEditVideo: "Edit Video",
      loginTitle: "Admin Portal Login",
      loginSubtitle: "PPDMCARE & Samros Charnai Catalog CMS",
      lblUsername: "Username",
      lblPassword: "Password",
      btnSignIn: "Sign In",
      demoCredTitle: "Demo Admin Account:",
      adminTitle: "Catalog Admin Manager",
      adminDesc: "Upload product images, edit names, prices, benefits, and manage the Home Page video — changes save automatically.",
      btnLogout: "Logout",
      heroEyebrow: "PDMCARE & SAMROS CHARNAI OFFICIAL CATALOG",
      heroTitle: "PPDMCARE Digital Catalog Book & Sales Workspace",
      heroSubtitle: "Explore luxury wellness and botanical skincare from PDMCARE and Samros Charnai in an interactive 1/3-part catalog book, printable price posters, and full POS checkout.",
      btnOpenBook: "Open Catalog Book (1/3 Part)",
      btnPricePoster: "View Price List Posters",
      btnOpenPos: "Open Sales POS",
      statSku: "Total Active SKUs",
      statBrands: "Signature Houses (PDMCARE & Samros Charnai)",
      statTiers: "Retail • Member • VIP Pricing",
      clickToFlip: "Click to open catalog book →",
      homeBrandsTitle: "Two Signature Houses",
      pdmShortDesc: "Clinical wellness & derma science: Marine Collagen, Herbal Detox, Vitamin C + Gluta, and Silk UV Defense.",
      samrosShortDesc: "Khmer botanical luxury: Sacred Lotus Serum, Orchid Night Cream, Saffron Body Oil, and Royal Gift Sets.",
      exploreBrand: "Explore PDMCARE →",
      exploreSamros: "Explore Samros Charnai →",
      featuredCatalogTitle: "Featured Products (1/3 Part Box Layout)",
      viewFullBook: "Open Full Catalog Book →",
      bookViewTitle: "PPDMCARE Catalog Book (1/3 Part per Sheet)",
      bookViewDesc: "Each catalog sheet presents 3 curated 1/3-part product boxes with product photo, title, and key benefits—click View Detail or add straight to Sales POS.",
      prevPage: "Previous Page",
      nextPage: "Next Page",
      allSkuTitle: "Complete SKU Directory (All SKU)",
      categoryTitle: "Browse by Category",
      openInBook: "Open in Catalog Book",
      openBrandPoster: "View Brand Price Poster",
      posterTitle: "Product Price List Poster Studio",
      posterDesc: "View the full Master Price List Poster or design a shareable promo poster for any individual product, ready to print or download as PNG.",
      tabMasterPoster: "Master Price List (All SKUs)",
      tabSinglePoster: "Individual Product Poster",
      printPoster: "Print / Save PDF",
      customizeSinglePoster: "Customize Single-Product Poster",
      salesTitle: "Point of Sale & Invoice Register (Sales POS)",
      todayOrders: "Total Invoices",
      todayRevenue: "Total Revenue",
      orderHistoryBtn: "Sales History",
      currentInvoice: "Sales Cart & Invoice",
      priceTierLabel: "Customer Pricing Tier:",
      completeSale: "Complete Sale & Issue Invoice"
    }
  }
};
