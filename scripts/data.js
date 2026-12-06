/**
 * ADVANCE DERMATOLOGY & LASER MEDICAL CENTER, INC.
 * VERIFIED CLINICAL DATA STORE — DR. NITA PATEL, MD
 * Sources: https://www.drpatellaser.com/ & https://www.providence.org/providers/profile/1295786663
 */

window.CLINIC_DATA = {
  brand: {
    name: "Advance Dermatology & Laser Medical Center, Inc.",
    shortName: "Advance Dermatology",
    tagline: "Board-Certified Medical, Cosmetic & Laser Dermatology",
    doctor: "Dr. Nita Patel, MD",
    doctorRole: "Board-Certified Dermatologist & Founder",
    addressLine1: "4560 Admiralty Way, Suite 101",
    addressLine2: "Marina Del Rey, CA 90292",
    location: "4560 Admiralty Way, Suite 101, Marina Del Rey, CA 90292",
    mapsUrl: "https://goo.gl/maps/UdKcybqcaKucVk7j6",
    phone: "(310) 577-7544",
    phoneInternational: "+1 (310) 577-7544",
    phoneHref: "tel:+13105777544",
    email: "info@drpatellaser.com",
    hoursShort: "Mon 8:30 AM – 12:00 PM · Tue–Fri 8:30 AM – 5:00 PM",
    hoursDetailed: [
      { day: "Monday", time: "8:30 AM – 12:00 PM" },
      { day: "Tuesday – Friday", time: "8:30 AM – 5:00 PM" },
      { day: "Saturday & Sunday", time: "Closed" }
    ],
    officialWebsite: "https://www.drpatellaser.com/"
  },

  doctorProfile: {
    name: "Nita Patel, MD",
    title: "Founder & Board-Certified Dermatologist",
    portrait: "assets/authentic/dr-nita-patel-portrait.webp",
    portraitAlt: "Dr. Nita Patel, MD, Board-Certified Dermatologist at Advance Dermatology & Laser Medical Center",
    biography: [
      "Dr. Nita Patel is a board-certified dermatologist and founder of Advance Dermatology & Laser Medical Center, Inc. in Marina Del Rey, California.",
      "She received her Bachelor of Science in Biological Sciences and Bachelor of Arts in Psychology from the University of California, Irvine, graduating Magna Cum Laude in 1987. Dr. Patel earned her medical degree from the David Geffen School of Medicine at UCLA in 1991 and completed her dermatology residency at the UCLA and VA West Los Angeles Medical Centers in 1995.",
      "Dr. Patel is a Diplomate of the American Board of Dermatology with extensive clinical experience across general dermatology, skin cancer surgery, cosmetic procedures, and dermatologic lasers. She is a Fellow of the American Academy of Dermatology and the American Society for Dermatologic Surgery, holds a Board Certificate in Laser Surgery and Medicine, and is a Member of the American Society for Laser Medicine & Surgery."
    ],
    education: [
      { period: "1987", title: "University of California, Irvine", detail: "B.S. Biological Sciences & B.A. Psychology, Magna Cum Laude" },
      { period: "1991", title: "David Geffen School of Medicine at UCLA", detail: "Doctor of Medicine (MD)" },
      { period: "1995", title: "UCLA & VA West Los Angeles Medical Centers", detail: "Dermatology Residency" }
    ],
    certifications: [
      "Diplomate, American Board of Dermatology",
      "Board Certificate in Laser Surgery and Medicine",
      "Fellow, American Academy of Dermatology (AAD)",
      "Fellow, American Society for Dermatologic Surgery (ASDS)",
      "Member, American Society for Laser Medicine & Surgery (ASLMS)"
    ],
    practiceAreas: [
      "General Medical Dermatology",
      "Skin Cancer Detection & Surgery",
      "Cosmetic Dermatology Procedures",
      "Medical & Aesthetic Laser Therapies"
    ],
    associateProvider: {
      name: "Sarah Storniolo, NP",
      role: "Board-Certified Family Nurse Practitioner",
      portrait: "assets/authentic/sarah-storniolo-np.webp",
      portraitAlt: "Sarah Storniolo, NP at Advance Dermatology & Laser Medical Center",
      bio: "Board-certified Family Nurse Practitioner practicing dermatology since 2023. Earned her BSN at Gonzaga University and MSN at Vanderbilt University, followed by residency at the Portland VA Medical Center. Experienced in acne, rosacea, eczema, psoriasis, skin cancer screenings, biopsies, microneedling, and intense pulsed light (IPL).",
      schedulingNote: "Appointments with Sarah Storniolo, NP can be arranged directly by calling (310) 577-7544."
    }
  },

  departments: [
    {
      id: "medical",
      num: "01",
      name: "Medical Dermatology",
      badge: "Diagnosis & Clinical Care",
      route: "medical-dermatology",
      image: "assets/authentic/clinic-medical-care.jpg",
      imageAlt: "Dr. Nita Patel performing a dermatological examination in her Marina del Rey treatment room",
      desc: "Comprehensive diagnosis and evidence-based management for acute and chronic skin conditions, rashes, moles, and cutaneous oncology.",
      highlights: ["Skin Cancer Screening & DermTech", "Acne, Eczema & Psoriasis", "Rosacea & Actinic Keratosis", "Moles, Rashes & Spider Veins"]
    },
    {
      id: "cosmetic",
      num: "02",
      name: "Cosmetic Dermatology",
      badge: "Restorative Aesthetics",
      route: "cosmetic-dermatology",
      image: "assets/authentic/clinic-cosmetic-care.jpg",
      imageAlt: "Dr. Nita Patel preparing a cosmetic injectable treatment in the clinic",
      desc: "Thoughtful, physician-administered aesthetic procedures designed to refine expression lines, facial volume, tone, and clarity while honoring natural anatomy.",
      highlights: ["BOTOX® Cosmetic", "JUVÉDERM® XC Injectable Gel", "Kybella® & Chemical Peels", "Age Spots, Melasma & Wrinkles"]
    },
    {
      id: "lasers",
      num: "03",
      name: "Laser Dermatology",
      badge: "Targeted Energy Platforms",
      route: "laser-treatments",
      image: "assets/authentic/clinic-picosure.jpg",
      imageAlt: "Dr. Nita Patel using the PicoSure laser handpiece in a Marina del Rey suite",
      desc: "Targeted medical and aesthetic laser systems calibrated to address vascular redness, pigmentation, acne scarring, unwanted hair, and non-invasive contouring.",
      highlights: ["Cynosure PicoSure® Focus™", "REGENLITE® Non-Ablative Laser", "Aurora KTP Vascular Laser", "SculpSure® & Laser Hair Removal"]
    },
    {
      id: "skin-health",
      num: "04",
      name: "Skin Health & Cancer Care",
      badge: "Prevention & Guidance",
      route: "skin-health",
      image: "assets/authentic/clinic-skin-cancer.webp",
      imageAlt: "Dr. Nita Patel consulting with a seated patient during a skin health evaluation",
      desc: "Preventative skin examinations, ABCDE melanoma awareness, non-invasive DermTech genomic screening, Image-Guided SRT, and clear procedure preparation.",
      highlights: ["ABCDEs of Skin Cancer", "Annual Full-Body Skin Checks", "Image-Guided SRT (Non-Surgical)", "Pre & Post-Care Preparation"]
    }
  ],

  treatments: [
    /* MEDICAL DERMATOLOGY */
    {
      id: "skin-cancer",
      dept: "medical",
      title: "Skin Cancer Screening, DermTech & Surgical Care",
      headline: "Early detection and comprehensive management for basal cell carcinoma, squamous cell carcinoma, and melanoma",
      desc: "Annual skin examinations evaluate atypical moles and sun-damaged lesions. When indicated, the clinic offers diagnostic skin biopsy, non-invasive DermTech genomic patch testing for early melanoma markers, cryotherapy, surgical excision, Mohs surgery coordination, and non-surgical Image-Guided Superficial Radiotherapy (SRT).",
      benefits: [
        "Thorough full-body visual and clinical skin examination",
        "Non-invasive DermTech genomic assessment for suspicious pigmented lesions",
        "Diagnostic biopsy, cryotherapy, excision, and Mohs surgical pathways",
        "Non-surgical Image-Guided SRT option for appropriate basal & squamous cell skin cancers"
      ],
      downtime: "None for screening or DermTech; varies by biopsy or surgical procedure",
      duration: "30 – 45 Minutes (Screening)",
      candidacy: "Recommended annually for adults, or sooner for changing moles, non-healing sores, or personal/family skin cancer history.",
      sessions: "Annual preventative screening or targeted treatment schedule",
      anesthesia: "None for examination; local anesthesia for biopsy or excision",
      preparation: "Arrive with clean skin free of heavy makeup or nail polish so nails and facial lesions can be clearly examined.",
      costEstimate: "Medical evaluation typically billed to accepted medical insurance plans"
    },
    {
      id: "acne-rosacea",
      dept: "medical",
      title: "Acne & Rosacea Medical Protocols",
      headline: "Individualized prescription and laser-assisted management for inflammatory breakouts and chronic flushing",
      desc: "Acne and rosacea require tailored medical diagnosis to differentiate comedonal, cystic, hormonal, or vascular triggers. Care plans combine medical topical/oral therapies with gentle non-ablative laser options such as REGENLITE® when appropriate.",
      benefits: [
        "Targeted medical therapy to control active breakouts and reduce scarring risk",
        "Management for facial flushing, papules, and sensitive rosacea-prone skin",
        "Compatible non-ablative laser support (REGENLITE® or vascular KTP) when indicated",
        "Structured daily skincare guidance tailored to skin sensitivity"
      ],
      downtime: "None for medical visits; 0 – 24 hours mild redness with adjunctive light/laser care",
      duration: "20 – 30 Minutes",
      candidacy: "Adolescents and adults experiencing persistent acne, cystic blemishes, or chronic facial redness.",
      sessions: "Initial clinical evaluation with scheduled medical follow-ups",
      anesthesia: "None required",
      preparation: "Bring a list or photos of your current cleansers, prescriptions, and topical products.",
      costEstimate: "Medical dermatology consultation; elective laser add-ons discussed separately"
    },
    {
      id: "eczema-psoriasis",
      dept: "medical",
      title: "Eczema, Contact Dermatitis & Psoriasis",
      headline: "Relief-focused medical care for chronic inflammatory skin barrier conditions",
      desc: "Comprehensive evaluation and medical management for eczema (atopic dermatitis), allergic or irritant contact dermatitis, dry skin, rashes, and psoriasis plaques—focusing on calming inflammation and restoring epidermal barrier comfort.",
      benefits: [
        "Accurate differentiation between eczema, contact dermatitis, psoriasis, and rashes",
        "Targeted prescription topicals and systemic medical management when appropriate",
        "Identification of potential environmental or product contact triggers",
        "Long-term flare prevention and gentle barrier maintenance strategies"
      ],
      downtime: "None",
      duration: "20 – 30 Minutes",
      candidacy: "Patients with itchy, inflamed, scaly, or recurring rashes and dry patches.",
      sessions: "Diagnostic visit and periodic monitoring based on flare control",
      anesthesia: "None",
      preparation: "Avoid applying heavy tinted creams over the affected area right before your visit so Dr. Patel can inspect the skin clearly.",
      costEstimate: "Medical dermatology visit"
    },
    {
      id: "actinic-lesions",
      dept: "medical",
      title: "Actinic Keratosis, Moles & Benign Skin Lesions",
      headline: "Evaluation and precise removal or monitoring of sun spots, birthmarks, and benign growths",
      desc: "Careful clinical examination of rough precancerous actinic keratoses, moles, birthmarks, shingles, and benign skin lesions, with targeted cryotherapy, topical therapy, or minor in-office removal as medically indicated.",
      benefits: [
        "Early treatment of precancerous sun-induced actinic keratoses",
        "Accurate clinical differentiation of benign growths from atypical lesions",
        "In-office management for moles, birthmarks, warts, and benign lesions",
        "Also addresses hair loss and nail fungus evaluations"
      ],
      downtime: "Minimal; localized healing for 5 – 10 days if cryotherapy or removal is performed",
      duration: "20 – 30 Minutes",
      candidacy: "Patients noticing rough scaly sun spots, new growths, or changing moles.",
      sessions: "Single evaluation; follow-up as recommended",
      anesthesia: "None or local numbing for removal",
      preparation: "Note when the spot first appeared or whether it has changed in size, shape, or color.",
      costEstimate: "Medical dermatology visit"
    },
    {
      id: "medical-specialties",
      dept: "medical",
      title: "Hyperhidrosis, Keloids, Scar Revision & Spider Veins",
      headline: "Specialized medical interventions for excessive sweating, raised scars, and visible vessels",
      desc: "Clinical treatments addressing medical hyperhidrosis (excessive sweating), keloids, hypertrophic scars, acne or surgical scar revision, sun damage, and superficial spider veins.",
      benefits: [
        "Targeted options for raised keloids and hypertrophic scars",
        "Medical and laser-based scar texture improvement",
        "Evaluation and treatment of visible spider veins and broken capillaries",
        "Medical management for localized hyperhidrosis"
      ],
      downtime: "Minimal; depends on selected modality",
      duration: "20 – 45 Minutes",
      candidacy: "Patients seeking functional relief or visible refinement of scars, vessels, or sweating.",
      sessions: "Varies by clinical indication",
      anesthesia: "None or topical/local as needed",
      preparation: "Discuss prior scar history or previous vein procedures during consultation.",
      costEstimate: "Determined during in-clinic physician evaluation"
    },

    /* COSMETIC DERMATOLOGY */
    {
      id: "botox-cosmetic",
      dept: "cosmetic",
      title: "BOTOX® Cosmetic",
      headline: "Physician-administered neuromodulator softening dynamic frown lines, crow's feet, and forehead creases",
      desc: "BOTOX® Cosmetic temporarily relaxes targeted facial expression muscles responsible for glabellar frown lines, forehead lines, and crow's feet—performed directly with anatomical precision to maintain natural facial expression.",
      benefits: [
        "Softens moderate to severe frown lines, forehead creases, and crow's feet",
        "Preserves natural, expressive facial movement without an artificial look",
        "Brief in-office appointment with minimal interruption to daily routines",
        "Preventative softening of repetitive dynamic creasing"
      ],
      downtime: "Minimal (Avoid rubbing treated areas and strenuous exercise for several hours)",
      duration: "15 – 20 Minutes",
      candidacy: "Adults seeking smooth softening of dynamic upper-face expression lines.",
      sessions: "Typically repeated every 3 to 4 months as desired",
      anesthesia: "Not typically needed; ice or topical comfort available",
      preparation: "Inform your clinician of blood thinners, supplements, or recent cosmetic treatments.",
      costEstimate: "Elective cosmetic consultation & personalized dosing plan"
    },
    {
      id: "juvederm-xc",
      dept: "cosmetic",
      title: "JUVÉDERM® XC Injectable Gel",
      headline: "Smooth hyaluronic acid gel restoring facial volume and softening parentheses lines",
      desc: "JUVÉDERM® XC is an FDA-approved hyaluronic acid dermal filler formulated with lidocaine for comfort, designed to smooth moderate to severe facial folds and restore subtle age-related volume.",
      benefits: [
        "Restores soft, natural-feeling facial volume and structural support",
        "Contains lidocaine (XC) to improve procedural comfort",
        "Immediate visible softening of nasolabial folds and facial contours",
        "Administered with careful respect for balanced facial proportions"
      ],
      downtime: "1 – 3 days of mild localized swelling or minor bruising",
      duration: "30 – 45 Minutes",
      candidacy: "Adults looking to restore midface volume or smooth facial folds without surgery.",
      sessions: "Single session; longevity varies by product and individual metabolism",
      anesthesia: "Formulated with lidocaine; optional topical numbing",
      preparation: "Discuss aspirin, NSAIDs, or fish oil supplements prior to treatment to minimize bruising risk.",
      costEstimate: "Elective cosmetic assessment"
    },
    {
      id: "kybella",
      dept: "cosmetic",
      title: "Kybella® Submental Contouring",
      headline: "Non-surgical injectable treatment targeting fullness beneath the chin",
      desc: "Kybella® utilizes synthetic deoxycholic acid to target and break down localized submental fat cells beneath the chin, creating a more defined jawline profile without surgical liposuction.",
      benefits: [
        "Non-surgical, office-based reduction of submental fullness (double chin)",
        "Gradual, natural-looking jawline contour refinement",
        "Treated fat cells are permanently cleared by the body",
        "No surgical incisions or general anesthesia"
      ],
      downtime: "3 – 7 days of expected localized swelling under the chin",
      duration: "20 – 30 Minutes",
      candidacy: "Adults bothered by moderate submental fullness with adequate skin elasticity.",
      sessions: "Typically a series of 2 to 4 sessions spaced at least 1 month apart",
      anesthesia: "Ice / topical or local comfort measures",
      preparation: "Plan around major social or photographed events due to temporary post-treatment swelling.",
      costEstimate: "Elective cosmetic consultation"
    },
    {
      id: "chemical-peels",
      dept: "cosmetic",
      title: "Chemical Peels & Wrinkle Rejuvenation",
      headline: "Controlled medical exfoliation for surface clarity, fine lines, and tone evenness",
      desc: "Clinical chemical peels remove dull, sun-damaged outer skin layers in a controlled manner to brighten tone, smooth fine lines, and support clearer pores—tailored in strength to your skin type and recovery schedule.",
      benefits: [
        "Improves dullness, uneven tone, fine lines, and mild textural roughness",
        "Customizable superficial to medium formulations selected by Dr. Patel",
        "Supports complementary acne and pigment care regimens",
        "Restores smoother, brighter epidermal surface quality"
      ],
      downtime: "2 – 5 days of light flaking or peeling depending on peel depth",
      duration: "30 Minutes",
      candidacy: "Patients seeking refreshed surface radiance, mild pigment evening, and fine-line smoothing.",
      sessions: "Single seasonal refresh or series of 3 peels",
      anesthesia: "None required",
      preparation: "Pause prescription retinoids and exfoliating acids 5 to 7 days prior as instructed.",
      costEstimate: "Elective cosmetic procedure"
    },
    {
      id: "pigment-cosmetic",
      dept: "cosmetic",
      title: "Age Spots, Melasma & Spider Vein Aesthetics",
      headline: "Targeted multi-modality protocols for sun spots, melasma patches, and visible capillaries",
      desc: "Combines physician-dispensed pigment protocols, gentle chemical peels, vascular laser therapy, and broad-spectrum photoprotection to safely manage age spots, stubborn melasma, and facial spider veins.",
      benefits: [
        "Careful distinction between sun lentigines and heat-sensitive melasma",
        "Avoids overly aggressive thermal settings that can worsen melasma",
        "Combines medical brightening topicals with targeted laser or light options",
        "Long-term UV prevention planning for Southern California sun exposure"
      ],
      downtime: "Minimal; 0 – 5 days depending on selected modality",
      duration: "30 Minutes",
      candidacy: "Patients experiencing sun spots, blotchy facial pigment, or small facial veins.",
      sessions: "Customized series based on pigment depth",
      anesthesia: "None or topical cooling",
      preparation: "Strict daily mineral SPF and sun avoidance prior to pigment treatments.",
      costEstimate: "Elective aesthetic evaluation"
    },

    /* LASER DERMATOLOGY */
    {
      id: "picosure",
      dept: "lasers",
      title: "Cynosure PicoSure® with Focus™ Lens Array",
      headline: "Picosecond laser energy for sun spots, acne scars, wrinkles, and skin revitalization",
      desc: "PicoSure® delivers ultra-short picosecond pulses (755nm, with optional 532nm and 1064nm wavelengths) using PressureWave™ technology and the Focus™ Lens Array to stimulate new collagen and elastin and shatter unwanted pigment with minimal thermal injury and minimal downtime.",
      benefits: [
        "Addresses hyperpigmentation, sun spots, acne scars, fine lines, and unwanted ink",
        "Picosecond PressureWave™ minimizes surrounding tissue heat",
        "Focus™ Lens Array revitalizes skin tone and texture with minimal recovery",
        "Adjustable spot sizes (2–6mm, 8mm, 10mm) and boost mode for precision"
      ],
      downtime: "Minimal (Several hours to 24 hours of mild redness; pigment spots temporarily darken)",
      duration: "20 – 40 Minutes",
      candidacy: "Patients seeking clearer tone, acne scar softening, or pigment clearance without extended ablative recovery.",
      sessions: "Typically 3 – 4 treatments spaced 3 to 4 weeks apart",
      anesthesia: "Topical numbing or chilled air cooling as needed",
      preparation: "Avoid direct tanning and self-tanners for 2 weeks before treatment; stop retinoids 5 days prior.",
      costEstimate: "Laser consultation & customized treatment plan"
    },
    {
      id: "regenlite",
      dept: "lasers",
      title: "REGENLITE® Non-Ablative Laser",
      headline: "Gentle medical laser safe across skin types for wrinkles, acne, rosacea, and scars",
      desc: "REGENLITE® is a gentle, non-ablative laser designed for all skin types that stimulates natural collagen production and reduces vascular redness and acne inflammation gradually—without bruising, burning, or social downtime.",
      benefits: [
        "Gentle collagen biostimulation for fine lines and early aging",
        "Targets acne-causing bacteria and inflammation while calming rosacea",
        "Helps soften scars and stretch marks safely",
        "Zero peeling or harsh recovery; suitable for diverse skin types"
      ],
      downtime: "None to minimal temporary warmth",
      duration: "20 – 30 Minutes",
      candidacy: "Patients seeking gentle, zero-downtime care for acne, rosacea, scars, or early wrinkles.",
      sessions: "Series of treatments spaced 2 to 4 weeks apart",
      anesthesia: "None required; comfortable gentle warmth",
      preparation: "Arrive with clean skin free of makeup and lotions.",
      costEstimate: "Laser consultation"
    },
    {
      id: "aurora-ktp",
      dept: "lasers",
      title: "Aurora KTP Vascular Laser Treatment",
      headline: "Targeted vascular wavelength clearing broken capillaries, facial redness, and spider veins",
      desc: "Using the Aurora KTP laser, targeted light energy is selectively absorbed by oxyhemoglobin inside superficial dilated vessels, causing broken capillaries and spider veins to gently fade while sparing surrounding healthy skin.",
      benefits: [
        "Precise closure of fine facial spider veins (telangiectasias) and cherry angiomas",
        "Reduces localized nasal and cheek redness",
        "Quick office-based sessions with targeted spot precision",
        "Minimal disruption to surrounding skin barrier"
      ],
      downtime: "Minimal; 1 – 2 days of mild localized redness",
      duration: "15 – 30 Minutes",
      candidacy: "Individuals with visible facial broken capillaries, rosacea vessels, or small vascular spots.",
      sessions: "1 – 3 sessions depending on vessel density",
      anesthesia: "Cooling gel / chilled contact; minimal discomfort",
      preparation: "Avoid sun exposure and self-tanners prior to treatment.",
      costEstimate: "Vascular laser evaluation"
    },
    {
      id: "sculpsure",
      dept: "lasers",
      title: "SculpSure® Non-Invasive Body Contouring",
      headline: "1060nm hyperthermic laser lipolysis with Advanced Contact Cooling™",
      desc: "SculpSure® is an FDA-cleared non-invasive body contouring treatment using a 1060nm diode laser to target stubborn fat cells in areas such as the abdomen, flanks, back, and thighs in 25-minute sessions, paired with Advanced Contact Cooling™ for surface comfort.",
      benefits: [
        "Non-invasive 25-minute treatment sessions with zero surgical incisions",
        "Targets stubborn subcutaneous fat resistant to diet and exercise",
        "Integrated Advanced Contact Cooling™ keeps skin surface comfortable",
        "Immediate return to daily activities and exercise"
      ],
      downtime: "None; resume normal routines immediately",
      duration: "25 Minutes per treatment area",
      candidacy: "Healthy adults near their goal weight with localized stubborn fat pockets.",
      sessions: "1 – 2 treatments per area; results appear gradually over 6 to 12 weeks",
      anesthesia: "None required (Advanced Contact Cooling™)",
      preparation: "Wear comfortable clothing; maintain normal hydration.",
      costEstimate: "Body contouring consultation"
    },
    {
      id: "laser-hair-removal",
      dept: "lasers",
      title: "Medical Laser Hair Removal",
      headline: "Physician-supervised pulsed laser reduction for long-term hair-free smoothness",
      desc: "Medical laser hair removal directs concentrated light energy into hair follicle pigment to disrupt future growth across facial and body zones, reducing shaving irritation and ingrown hairs under physician supervision.",
      benefits: [
        "Long-term reduction in unwanted facial and body hair",
        "Significantly reduces painful razor bumps and ingrown hairs",
        "Customizable settings supervised by a dermatology clinic",
        "Faster, cleaner alternative to ongoing waxing or electrolysis"
      ],
      downtime: "None; mild perifollicular pinkness resolves within hours",
      duration: "15 – 45 Minutes depending on area",
      candidacy: "Adults seeking long-term hair reduction on face, underarms, legs, bikini, or back.",
      sessions: "Series of 6+ sessions aligned with active hair growth cycles",
      anesthesia: "Integrated cooling; optional topical numbing for sensitive zones",
      preparation: "Shave the treatment area 24 hours before your visit; do not wax or pluck for 4 weeks prior.",
      costEstimate: "Consultation & area-based package"
    },
    {
      id: "superficial-radiation-therapy",
      dept: "lasers",
      title: "Image-Guided Superficial Radiotherapy (SRT)",
      headline: "Non-surgical, ultrasound-guided therapy for basal cell and squamous cell skin cancers",
      desc: "Image-Guided Superficial Radiotherapy (SRT) uses high-frequency ultrasound imaging to visualize skin cancer depth in real time and deliver precise low-level X-ray energy only to the superficial tumor—offering a non-surgical alternative for select basal and squamous cell carcinomas without cutting, stitches, or surgical scarring.",
      benefits: [
        "Non-surgical option with no incisions, sutures, or surgical grafting",
        "High-frequency ultrasound guidance visualizes lesion depth before and during care",
        "Ideal for cosmetically sensitive areas such as the nose, ears, eyelids, and shins",
        "Brief painless in-office sessions with no surgical downtime"
      ],
      downtime: "Minimal; localized mild redness at the treated site similar to sunburn",
      duration: "15 Minutes per session",
      candidacy: "Patients diagnosed with biopsy-confirmed basal cell or squamous cell carcinoma who are candidates for non-surgical treatment.",
      sessions: "Short series of scheduled brief office visits over several weeks",
      anesthesia: "None required; completely painless",
      preparation: "Follow biopsy review and treatment mapping with Dr. Patel.",
      costEstimate: "Typically covered by Medicare and major medical insurance plans"
    },

    /* SKIN HEALTH & EDUCATION */
    {
      id: "abcde-skin-health",
      dept: "skin-health",
      title: "ABCDEs of Skin Cancer & Annual Screening Guide",
      headline: "Evidence-based self-monitoring framework paired with annual dermatologist exams",
      desc: "Recognizing early melanoma warning signs empowers timely dermatologic evaluation. The ABCDE framework checks Asymmetry, Border irregularity, Color variation, Diameter > 6mm, and Evolving size, shape, or symptoms.",
      benefits: [
        "A — Asymmetry: One half of a mole does not match the other",
        "B — Border: Edges are irregular, scalloped, or poorly defined",
        "C — Color: Multiple shades of tan, brown, black, red, white, or blue",
        "D & E — Diameter (>6mm) and Evolving changes in size, shape, or bleeding"
      ],
      downtime: "Educational resource",
      duration: "30-minute annual clinic exam",
      candidacy: "All adults, especially individuals with coastal UV exposure or family history.",
      sessions: "Monthly self-checks + annual professional exam",
      anesthesia: "None",
      preparation: "Note any new, changing, or symptomatic spots before your appointment.",
      costEstimate: "Preventative dermatology visit"
    },
    {
      id: "sun-protection-health",
      dept: "skin-health",
      title: "Photoprotection & Coastal Skin Health",
      headline: "Daily UV defense strategies tailored for Southern California sun exposure",
      desc: "Cumulative UVA and UVB exposure accelerates photoaging, solar lentigines, actinic keratosis, and skin cancer risk. Consistent broad-spectrum SPF 30+ mineral sunscreens, protective clothing, and peak-hour shade remain the foundation of lifelong skin health.",
      benefits: [
        "Broad-spectrum protection against both UVA aging rays and UVB burning rays",
        "Mineral zinc oxide and titanium dioxide guidance for sensitive or melasma-prone skin",
        "Post-laser UV discipline to protect healing skin and prevent rebound pigment",
        "Supportive barrier moisturization after coastal wind and sun exposure"
      ],
      downtime: "Daily preventative care",
      duration: "Ongoing daily habit",
      candidacy: "Essential for every patient, particularly post-laser and skin cancer patients.",
      sessions: "Reapply every 2 hours outdoors",
      anesthesia: "None",
      preparation: "Bring your daily sunscreen to your visit for ingredient review.",
      costEstimate: "Included in dermatology consultation guidance"
    },
    {
      id: "procedure-preparation",
      dept: "skin-health",
      title: "Pre-Visit & Post-Procedure Patient Preparation",
      headline: "Clear clinical instructions before and after medical exams, lasers, or injectables",
      desc: "Proper preparation improves treatment comfort and lowers avoidable side effects such as bruising or post-inflammatory hyperpigmentation. Review standard pre-visit guidelines prior to arriving at our Marina del Rey suite.",
      benefits: [
        "Pause active retinoids and harsh exfoliants 5–7 days before chemical peels or lasers",
        "Avoid direct tanning or self-tanners for 14 days prior to laser care",
        "Arrive cleanly washed without heavy makeup for skin checks and laser sessions",
        "Bring photo ID, insurance card (medical visits), and medication list"
      ],
      downtime: "Patient preparation protocol",
      duration: "5-minute checklist",
      candidacy: "All new and returning patients preparing for office procedures.",
      sessions: "Reviewed prior to each appointment",
      anesthesia: "Not applicable",
      preparation: "Call (310) 577-7544 if you are unsure whether to pause a prescribed topical.",
      costEstimate: "Complimentary patient care guide"
    }
  ],

  technologies: [
    {
      id: "picosure",
      name: "Cynosure PicoSure® with Focus™ Lens Array",
      maker: "Cynosure",
      category: "Picosecond Laser Platform",
      specs: "755nm primary (optional 532nm & 1064nm) · Spot sizes 2–6mm, 8mm, 10mm · Boost mode",
      depthLayer: "epidermis",
      wavelengthNm: "755 nm",
      description: "Delivers ultra-short picosecond pulses using PressureWave™ technology rather than prolonged heat, targeting unwanted pigment, sun damage, acne scars, and fine lines with minimal downtime.",
      indications: ["Sun Spots & Pigment", "Acne Scars", "Wrinkles & Fine Lines", "Skin Revitalization"]
    },
    {
      id: "regenlite",
      name: "REGENLITE® Non-Ablative Laser",
      maker: "Regenlite Medical",
      category: "Gentle Biostimulation & Acne Laser",
      specs: "Non-ablative pulsed laser · Safe for all skin types · Zero social downtime",
      depthLayer: "dermis",
      wavelengthNm: "585 nm",
      description: "A gentle, non-ablative laser calibrated to stimulate dermal collagen gradually while reducing vascular redness and acne inflammation across diverse skin types without bruising or peeling.",
      indications: ["Fine Lines & Anti-Aging", "Active Acne & Scars", "Rosacea Redness", "Stretch Marks & Scars"]
    },
    {
      id: "aurora-ktp",
      name: "Aurora KTP Vascular Laser",
      maker: "Aurora Laser",
      category: "Targeted Vascular Laser",
      specs: "532nm KTP vascular absorption · Selective hemoglobin targeting",
      depthLayer: "dermis",
      wavelengthNm: "532 nm",
      description: "Targets superficial dilated blood vessels and broken capillaries by selectively heating oxyhemoglobin inside the vessel while protecting surrounding skin.",
      indications: ["Spider Veins", "Broken Capillaries", "Localized Facial Redness"]
    },
    {
      id: "sculpsure",
      name: "SculpSure® Laser Body Contouring",
      maker: "Cynosure",
      category: "1060nm Non-Invasive Lipolysis",
      specs: "1060nm wavelength · 25-minute sessions · Advanced Contact Cooling™",
      depthLayer: "hypodermis",
      wavelengthNm: "1060 nm",
      description: "Non-invasive hyperthermic laser system targeting subcutaneous fat cells in 25-minute sessions while continuous contact cooling protects the overlying skin.",
      indications: ["Abdomen", "Flanks", "Back", "Inner & Outer Thighs"]
    },
    {
      id: "srt-dermtech",
      name: "Image-Guided SRT & DermTech Genomic Screening",
      maker: "Clinical Oncology Diagnostics",
      category: "Skin Cancer Detection & Non-Surgical Therapy",
      specs: "High-frequency ultrasound imaging + non-invasive genomic patch testing",
      depthLayer: "all",
      wavelengthNm: "Ultrasound + Low-Energy X-Ray",
      description: "Combines non-invasive DermTech genomic evaluation for early melanoma markers with Image-Guided Superficial Radiotherapy (SRT) for select non-melanoma skin cancers without surgical cutting.",
      indications: ["Early Melanoma Screening", "Basal Cell Carcinoma", "Squamous Cell Carcinoma"]
    }
  ],

  skinConcerns: [
    {
      id: "skin-check",
      title: "Moles, Sun Spots & Skin Cancer Screening",
      desc: "Annual full-body skin exams, changing moles, rough actinic sun spots, or non-invasive DermTech testing.",
      treatments: ["skin-cancer", "actinic-lesions", "abcde-skin-health"],
      recoveryProfile: "Zero downtime for examination",
      clinicalAdvice: "An annual in-person dermatological skin examination with Dr. Nita Patel is recommended to evaluate pigmented lesions and sun-exposed skin."
    },
    {
      id: "acne-scarring",
      title: "Acne Breakouts & Acne Scarring",
      desc: "Persistent blemishes, adult acne, post-inflammatory marks, or indented acne scars.",
      treatments: ["acne-rosacea", "regenlite", "picosure"],
      recoveryProfile: "Minimal to zero downtime",
      clinicalAdvice: "Medical stabilization of active breakouts is prioritized first, followed by REGENLITE® or PicoSure® Focus™ lens sessions for residual marks and scarring."
    },
    {
      id: "pigment-sun",
      title: "Age Spots, Melasma & Sun Damage",
      desc: "Brown sun freckles, blotchy melasma patches, or uneven facial and chest tone.",
      treatments: ["picosure", "pigment-cosmetic", "chemical-peels"],
      recoveryProfile: "0 – 4 days mild darkening or light flaking",
      clinicalAdvice: "Sun lentigines respond well to picosecond laser targeting, whereas melasma requires gentle non-thermal protocols and strict mineral SPF."
    },
    {
      id: "lines-volume",
      title: "Expression Lines & Facial Volume",
      desc: "Frown lines, forehead creases, crow's feet, smile lines, or fullness beneath the chin.",
      treatments: ["botox-cosmetic", "juvederm-xc", "kybella"],
      recoveryProfile: "Minimal; 0 – 3 days",
      clinicalAdvice: "BOTOX® Cosmetic addresses dynamic upper-face movement while JUVÉDERM® XC restores structural softness where needed."
    },
    {
      id: "redness-veins",
      title: "Facial Redness, Rosacea & Spider Veins",
      desc: "Flushing, sensitive rosacea-prone skin, or visible broken capillaries on nose and cheeks.",
      treatments: ["acne-rosacea", "aurora-ktp", "regenlite"],
      recoveryProfile: "0 – 2 days mild redness",
      clinicalAdvice: "Calibrated vascular laser care (Aurora KTP or REGENLITE®) targets dilated capillaries while calming barrier reactivity."
    },
    {
      id: "eczema-rashes",
      title: "Eczema, Psoriasis & Persistent Rashes",
      desc: "Itchy, dry, flaking, or inflamed patches requiring medical diagnosis and relief.",
      treatments: ["eczema-psoriasis", "sun-protection-health"],
      recoveryProfile: "Medical visit — no downtime",
      clinicalAdvice: "A medical dermatology evaluation identifies specific inflammatory or allergic triggers to establish a soothing prescription plan."
    }
  ],

  faqs: [
    {
      category: "Appointments & Logistics",
      q: "How do I schedule an appointment with Dr. Nita Patel or Sarah Storniolo, NP?",
      a: "You can request a visit using our online Appointment Request Portal, or call our Marina Del Rey office directly at (310) 577-7544. Established and new patients for both dermatology and cosmetic care are welcome; appointments with Sarah Storniolo, NP are scheduled by calling (310) 577-7544."
    },
    {
      category: "Appointments & Logistics",
      q: "Where is Advance Dermatology & Laser Medical Center located and what are your hours?",
      a: "Our office is located at 4560 Admiralty Way, Suite 101, Marina Del Rey, CA 90292. Office hours are Monday 8:30 AM – 12:00 PM, and Tuesday through Friday 8:30 AM – 5:00 PM (closed Saturday and Sunday)."
    },
    {
      category: "Appointments & Logistics",
      q: "What should I bring to my first dermatology appointment?",
      a: "Please bring a valid government photo ID, your medical insurance card (for medical dermatology visits), a current medication and allergy list, and the names of any prescription or over-the-counter skincare products you use."
    },
    {
      category: "Medical & Skin Cancer",
      q: "What skin cancer screening and treatment options are offered?",
      a: "Dr. Patel performs thorough skin examinations and diagnostic biopsies, utilizes non-invasive DermTech genomic testing when indicated for suspicious pigmented spots, and offers treatments including cryotherapy, surgical excision, Mohs surgery coordination, and non-surgical Image-Guided Superficial Radiotherapy (SRT) for appropriate basal and squamous cell skin cancers."
    },
    {
      category: "Lasers & Cosmetics",
      q: "Which laser platforms does the clinic use?",
      a: "Our verified laser and energy suite includes Cynosure PicoSure® (with Focus™ Lens Array), REGENLITE® non-ablative laser, Aurora KTP vascular laser, SculpSure® non-invasive body contouring (1060nm), and medical laser hair removal."
    },
    {
      category: "Lasers & Cosmetics",
      q: "How should I prepare for a laser or chemical peel visit?",
      a: "Avoid direct sun exposure, tanning beds, and self-tanners for at least two weeks before laser treatment. Pause active retinoids and exfoliating acids 5 to 7 days prior unless otherwise directed, and arrive with clean skin free of makeup."
    },
    {
      category: "Digital Assistant",
      q: "What can NITA AI help me with?",
      a: "NITA AI provides general clinic information regarding verified services, office hours, Marina Del Rey directions, preparation checklists, and consultation request steps. It never diagnoses skin conditions, prescribes medication, or replaces an examination with Dr. Patel."
    }
  ],

  /* CLEARLY LABELED SAMPLE DATA FOR FRONTEND CONCEPT INTERFACES */
  patientPortalDemo: {
    samplePatientName: "Claire Mercer (Sample Patient View)",
    sampleMemberId: "PT-DEMO-2026-041",
    upcomingSampleVisit: {
      reference: "REQ-SAMPLE-1042",
      type: "Annual Full-Body Skin Examination",
      clinician: "Dr. Nita Patel, MD",
      preferredDate: "Pending Clinic Confirmation",
      status: "Demo Concept Preview"
    },
    prepChecklists: [
      {
        id: "skin-exam",
        title: "Skin Cancer Screening & Mole Check",
        items: [
          "Arrive with clean skin free of heavy foundation, powder, or concealer.",
          "Remove nail polish if fingernails or toenails need inspection.",
          "Note any spots that have changed in size, shape, color, or sensation (ABCDEs).",
          "Bring your photo ID, medical insurance card, and medication list."
        ]
      },
      {
        id: "laser-visit",
        title: "Laser Procedure Preparation (PicoSure® / REGENLITE® / KTP)",
        items: [
          "Avoid direct sun exposure and self-tanners for 14 days prior to your appointment.",
          "Discontinue prescription retinoids and glycolic/salicylic exfoliants 5–7 days prior.",
          "Notify our clinical team if you have a history of cold sores near the treatment site.",
          "Bring a broad-spectrum mineral sunscreen (SPF 30+) for your drive home."
        ]
      },
      {
        id: "cosmetic-visit",
        title: "Injectable Appointment Guidance (BOTOX® / JUVÉDERM® XC)",
        items: [
          "Inform Dr. Patel of any blood thinners, aspirin, NSAIDs, or supplements.",
          "Avoid vigorous exercise and lying completely flat for several hours after neuromodulators.",
          "Expect minor localized swelling or pinpoint bruising for 1–3 days with dermal fillers.",
          "Call (310) 577-7544 with any post-procedure questions."
        ]
      }
    ]
  },

  commandCenterDemo: {
    sampleAppointments: [
      {
        ref: "REQ-2026-4108",
        patient: "Claire Mercer (Sample)",
        email: "claire.m@sample-demo.invalid",
        phone: "(310) 555-0142",
        category: "Medical Dermatology",
        treatment: "Skin Cancer Screening, DermTech & Surgical Care",
        provider: "Dr. Nita Patel, MD",
        date: "2026-12-17",
        window: "10:15 AM (Sample Slot)",
        status: "PENDING_CLINIC_CONFIRMATION"
      },
      {
        ref: "REQ-2026-4109",
        patient: "Daniel Cho (Sample)",
        email: "d.cho@sample-demo.invalid",
        phone: "(310) 555-0188",
        category: "Laser Dermatology",
        treatment: "Cynosure PicoSure® with Focus™ Lens Array",
        provider: "Dr. Nita Patel, MD",
        date: "2026-12-17",
        window: "02:15 PM (Sample Slot)",
        status: "CLINIC_CONFIRMED"
      },
      {
        ref: "REQ-2026-4110",
        patient: "Maya Lin (Sample)",
        email: "maya.lin@sample-demo.invalid",
        phone: "(310) 555-0164",
        category: "Cosmetic Dermatology",
        treatment: "BOTOX® Cosmetic",
        provider: "Dr. Nita Patel, MD",
        date: "2026-12-18",
        window: "11:00 AM (Sample Slot)",
        status: "PENDING_CLINIC_CONFIRMATION"
      }
    ],
    sampleInquiries: [
      {
        ref: "INQ-2026-881",
        name: "Rachel Alvarez (Sample)",
        email: "r.alvarez@sample-demo.invalid",
        interest: "Image-Guided Superficial Radiotherapy (SRT)",
        message: "Sample inquiry: Asking about non-surgical SRT consultation steps and referral records.",
        date: "2026-12-15 09:40",
        status: "NEW_SAMPLE"
      },
      {
        ref: "INQ-2026-882",
        name: "Owen Brooks (Sample)",
        email: "owen.b@sample-demo.invalid",
        interest: "Aurora KTP Vascular Laser Treatment",
        message: "Sample inquiry: Requesting afternoon availability next Tuesday or Wednesday.",
        date: "2026-12-15 11:15",
        status: "REVIEWED_SAMPLE"
      }
    ],
    sampleTimeline: [
      { time: "09:12 AM", event: "Sample Booking Request REQ-2026-4108 queued for front-desk review" },
      { time: "10:05 AM", event: "Sample Inquiry INQ-2026-881 tagged for SRT coordinator follow-up" },
      { time: "11:20 AM", event: "NITA AI informational session completed (non-diagnostic guardrail active)" },
      { time: "01:45 PM", event: "Sample Appointment REQ-2026-4109 marked Confirmed in demo view" }
    ]
  }
};
