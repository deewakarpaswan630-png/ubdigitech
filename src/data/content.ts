export type Language = 'en' | 'hi';

export const HOSPITAL_INFO = {
  name: 'Sri Siddhi Netralaya',
  nameHindi: 'श्री सिद्धि नेत्रालय',
  subtitleEn: 'Eye Care Hospital',
  subtitleHi: 'नेत्र चिकित्सालय',
  handle: '@srisiddhinetralaya',
  instagramUrl: 'https://www.instagram.com/srisiddhinetralaya/',
  primaryPhone: '9161449757',
  secondaryPhone: '9341916928',
  primaryPhoneFormatted: '+91 91614 49757',
  secondaryPhoneFormatted: '+91 93419 16928',
  addressEn:
    'Opposite Jagdish Petrol Pump, Bhawanathpur Road, Nagar Untari, Garhwa, Jharkhand 822121',
  addressHi:
    'भवनाथपुर रोड, जगदीश पेट्रोल पंप के सामने, नगर उटारी, गढ़वा (झारखंड) 822121',
  shortLocationEn: 'Nagar Untari, Garhwa, Jharkhand',
  shortLocationHi: 'नगर उटारी, गढ़वा (झारखंड)',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sri+Siddhi+Netralaya+Bhawanathpur+Road+Nagar+Untari+Garhwa+Jharkhand+822121',
  developerName: 'UB Digitech',
  developerUrl: 'https://www.ubdigitech.in/',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_eye_exam_1798609737555.jpg',
  operatingTheatre: '/src/assets/images/service_cataract_ot_1798609736916.jpg',
  diagnostics: '/src/assets/images/service_diagnostics_1798609738220.jpg',
  opticalGallery: '/src/assets/images/service_optical_glasses_1798609737761.jpg',
  clinicSlitLampOne: '/src/assets/images/clinic_slitlamp_one_1798610235400.jpg',
  clinicSlitLampTwo: '/src/assets/images/clinic_slitlamp_two_1798610245412.jpg',
} as const;

export interface GalleryItem {
  id: string;
  image: string;
  alt: Record<Language, string>;
  title: Record<Language, string>;
  caption: Record<Language, string>;
}

export const CLINIC_GALLERY: GalleryItem[] = [
  {
    id: 'slitlamp-1',
    image: IMAGES.clinicSlitLampOne,
    alt: {
      en: 'Eye specialist conducting a slit-lamp examination for a patient at Sri Siddhi Netralaya',
      hi: 'श्री सिद्धि नेत्रालय में मरीज की स्लिट-लैंप नेत्र जांच करते चिकित्सक',
    },
    title: {
      en: 'Detailed Slit-Lamp Screening',
      hi: 'सटीक स्लिट-लैंप नेत्र जांच',
    },
    caption: {
      en: 'Careful one-on-one evaluation at our Nagar Untari consultation room.',
      hi: 'नगर उटारी स्थित हमारे परामर्श कक्ष में प्रत्येक मरीज की गहन जांच।',
    },
  },
  {
    id: 'slitlamp-2',
    image: IMAGES.clinicSlitLampTwo,
    alt: {
      en: 'Elderly patient gently assisted during an eye examination at Sri Siddhi Netralaya',
      hi: 'श्री सिद्धि नेत्रालय में बुजुर्ग मरीज की नेत्र जांच में सहयोग करते स्टाफ एवं चिकित्सक',
    },
    title: {
      en: 'Supportive Senior Eye Care',
      hi: 'वरिष्ठ नागरिकों की संवेदनशील देखभाल',
    },
    caption: {
      en: 'Attentive assistance so older patients feel steady and comfortable during testing.',
      hi: 'जांच के दौरान बुजुर्ग मरीजों को आरामदायक और सुरक्षित सहयोग।',
    },
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: Record<Language, string>;
  category: Record<Language, string>;
  description: Record<Language, string>;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'eye-exam',
    index: '01',
    category: {
      en: 'Routine Consultation',
      hi: 'नियमित जांच',
    },
    title: {
      en: 'Comprehensive Eye Examination',
      hi: 'संपूर्ण नेत्र परीक्षण',
    },
    description: {
      en: 'Detailed vision acuity checks, slit-lamp examination, and eye pressure screening for adults and seniors.',
      hi: 'वयस्कों और वरिष्ठ नागरिकों के लिए विस्तृत दृष्टि जांच, स्लिट-लैंप परीक्षण और आंखों के दबाव की जांच।',
    },
  },
  {
    id: 'cataract',
    index: '02',
    category: {
      en: 'Surgical Care',
      hi: 'शल्य चिकित्सा',
    },
    title: {
      en: 'Cataract Evaluation & Surgery',
      hi: 'मोतियाबिंद जांच एवं उपचार',
    },
    description: {
      en: 'Thorough cataract assessment, lens power measurement, and modern micro-surgical planning tailored to your comfort.',
      hi: 'मोतियाबिंद की सटीक जांच, लेंस पावर माप और सुरक्षित आधुनिक नेत्र शल्य चिकित्सा का परामर्श।',
    },
  },
  {
    id: 'retina',
    index: '03',
    category: {
      en: 'Preventive Screening',
      hi: 'निवारक जांच',
    },
    title: {
      en: 'Retina & Diabetic Eye Check',
      hi: 'रेटिना एवं मधुमेह नेत्र जांच',
    },
    description: {
      en: 'Dilated retinal examination for patients managing diabetes, high blood pressure, sudden floaters, or blurred sight.',
      hi: 'मधुमेह, उच्च रक्तचाप, धुंधली दृष्टि या आंखों में तैरते धब्बों की शिकायत वाले मरीजों के लिए रेटिना जांच।',
    },
  },
  {
    id: 'glaucoma',
    index: '04',
    category: {
      en: 'Long-Term Management',
      hi: 'नियमित देखभाल',
    },
    title: {
      en: 'Glaucoma Screening & Care',
      hi: 'ग्लूकोमा (काला मोतिया) जांच',
    },
    description: {
      en: 'Early detection and steady follow-up monitoring to protect optic nerve health and preserve everyday peripheral vision.',
      hi: 'ऑप्टिक नर्व की सुरक्षा और दृष्टि बचाने के लिए समय पर पहचान तथा नियमित फॉलो-अप देखभाल।',
    },
  },
  {
    id: 'pediatric',
    index: '05',
    category: {
      en: 'Family Eye Health',
      hi: 'पारिवारिक नेत्र स्वास्थ्य',
    },
    title: {
      en: 'Pediatric & Student Vision Care',
      hi: 'बच्चों एवं छात्रों की नेत्र जांच',
    },
    description: {
      en: 'Calm, patient-friendly screening for school-age refractive errors, eye strain from screens, and early squint concerns.',
      hi: 'स्कूली बच्चों में चश्मे की जरूरत, डिजिटल स्क्रीन से थकान और भैंगेपन की सौम्य जांच।',
    },
  },
  {
    id: 'opticals',
    index: '06',
    category: {
      en: 'Vision Correction',
      hi: 'दृष्टि सुधार',
    },
    title: {
      en: 'Computerized Testing & Spectacles',
      hi: 'कंप्यूटराइज्ड जांच एवं चश्मा सेवा',
    },
    description: {
      en: 'Accurate refraction testing paired with comfortable frames and lenses suited for reading, driving, and daily work.',
      hi: 'पढ़ने, ड्राइविंग और दैनिक कार्य के लिए सटीक कंप्यूटराइज्ड नंबर जांच तथा आरामदायक चश्मे।',
    },
  },
];

export interface FacilityItem {
  id: string;
  image: string;
  imageAlt: Record<Language, string>;
  label: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'ot',
    image: IMAGES.operatingTheatre,
    imageAlt: {
      en: 'Modern sterile ophthalmic operating theatre with surgical microscope',
      hi: 'सर्जिकल माइक्रोस्कोप से सुसज्जित आधुनिक नेत्र ऑपरेशन थिएटर',
    },
    label: {
      en: 'Micro-Surgical Suite',
      hi: 'माइक्रो-सर्जिकल कक्ष',
    },
    title: {
      en: 'Hygienic Operation Theatre',
      hi: 'स्वच्छ एवं आधुनिक ऑपरेशन थिएटर',
    },
    description: {
      en: 'Equipped for focused ophthalmic procedures with clean-room discipline, attentive nursing support, and structured post-procedure guidance.',
      hi: 'सुरक्षित नेत्र शल्य चिकित्सा के लिए स्वच्छ वातावरण, अनुशासित देखभाल और ऑपरेशन के बाद स्पष्ट मार्गदर्शन।',
    },
  },
  {
    id: 'diagnostics',
    image: IMAGES.diagnostics,
    imageAlt: {
      en: 'Computerized auto-refractometer and retinal imaging diagnostic desk',
      hi: 'कंप्यूटराइज्ड ऑटो-रिफ्रैक्टोमीटर और रेटिना जांच उपकरण',
    },
    label: {
      en: 'Diagnostic Room',
      hi: 'जांच कक्ष',
    },
    title: {
      en: 'Modern Eye Testing Equipment',
      hi: 'आधुनिक नेत्र परीक्षण उपकरण',
    },
    description: {
      en: 'Computerized refraction and detailed anterior and posterior segment assessments to help explain your eye health clearly.',
      hi: 'आंखों की स्थिति को स्पष्ट रूप से समझने और सही उपचार तय करने के लिए आधुनिक कंप्यूटराइज्ड जांच सुविधा।',
    },
  },
  {
    id: 'optical',
    image: IMAGES.opticalGallery,
    imageAlt: {
      en: 'Bright optical gallery displaying eyeglasses frames on clean shelving',
      hi: 'चश्मे के फ्रेम प्रदर्शित करती स्वच्छ ऑप्टिकल गैलरी',
    },
    label: {
      en: 'Optical Support',
      hi: 'ऑप्टिकल सहायता',
    },
    title: {
      en: 'Dependable Spectacle Guidance',
      hi: 'चश्मा और लेंस परामर्श',
    },
    description: {
      en: 'Practical frame fitting and prescription lens guidance so you leave with clear, comfortable vision that fits your budget.',
      hi: 'आपके बजट और आराम के अनुसार सही फ्रेम और प्रिस्क्रिप्शन लेंस चुनने में सरल मार्गदर्शन।',
    },
  },
];

export interface FaqItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export const FAQS: FaqItem[] = [
  {
    id: 'book',
    question: {
      en: 'How do I book an appointment or confirm clinic timings?',
      hi: 'अपॉइंटमेंट बुक करने या अस्पताल का समय जानने के लिए क्या करें?',
    },
    answer: {
      en: 'You can fill out the request form below to open a pre-filled WhatsApp message, or call us directly at 9161449757 or 9341916928 to confirm today’s consultation hours.',
      hi: 'आप नीचे दिए गए फॉर्म से सीधे व्हाट्सएप संदेश तैयार कर सकते हैं, या आज के परामर्श समय की पुष्टि के लिए 9161449757 अथवा 9341916928 पर कॉल कर सकते हैं।',
    },
  },
  {
    id: 'bring',
    question: {
      en: 'What should I bring for my eye check-up?',
      hi: 'नेत्र जांच के लिए आते समय क्या साथ लाएं?',
    },
    answer: {
      en: 'Please bring your current eyeglasses, any previous eye prescriptions or surgical records, and a list of ongoing medications such as diabetes or blood pressure tablets.',
      hi: 'कृपया अपना वर्तमान चश्मा, पुरानी नेत्र जांच की पर्ची या रिपोर्ट, और यदि मधुमेह या ब्लड प्रेशर की दवा चल रही हो तो उसकी जानकारी साथ लाएं।',
    },
  },
  {
    id: 'dilation',
    question: {
      en: 'Will my eyes be dilated during the visit?',
      hi: 'क्या जांच के दौरान आंखों में पुतली फैलाने की दवा डाली जाएगी?',
    },
    answer: {
      en: 'For thorough retina or cataract checks, eye drops may be used to widen the pupil temporarily. Vision can feel slightly bright or blurry for a few hours, so coming with a family member is helpful.',
      hi: 'गहन रेटिना या मोतियाबिंद जांच के लिए आंखों में दवा डाली जा सकती है, जिससे कुछ घंटों के लिए हल्का धुंधला लग सकता है। ऐसे में परिवार के किसी सदस्य के साथ आना सुविधाजनक रहता है।',
    },
  },
  {
    id: 'location',
    question: {
      en: 'Where exactly is Sri Siddhi Netralaya located?',
      hi: 'श्री सिद्धि नेत्रालय का सही पता क्या है?',
    },
    answer: {
      en: 'We are located on Bhawanathpur Road, directly opposite Jagdish Petrol Pump in Nagar Untari, Garhwa, Jharkhand 822121.',
      hi: 'हमारा अस्पताल भवनाथपुर रोड पर, जगदीश पेट्रोल पंप के ठीक सामने, नगर उटारी, गढ़वा (झारखंड) 822121 में स्थित है।',
    },
  },
];

export const UI_COPY = {
  nav: {
    services: { en: 'Services', hi: 'सेवाएं' },
    facilities: { en: 'Facilities', hi: 'सुविधाएं' },
    about: { en: 'About', hi: 'परिचय' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    bookCta: { en: 'Book Visit', hi: 'अपॉइंटमेंट' },
  },
  hero: {
    kicker: {
      en: 'Nagar Untari, Garhwa · Jharkhand',
      hi: 'नगर उटारी, गढ़वा · झारखंड',
    },
    headline: {
      en: 'Modern, affordable eye care for every family in Garhwa.',
      hi: 'हर वर्ग के लिए कम खर्च में आधुनिक नेत्र चिकित्सा।',
    },
    subtext: {
      en: 'Sri Siddhi Netralaya provides attentive eye examinations, cataract evaluation, retinal checks, and dependable optical care on Bhawanathpur Road.',
      hi: 'श्री सिद्धि नेत्रालय में अनुशासित नेत्र परीक्षण, मोतियाबिंद परामर्श, रेटिना जांच और विश्वसनीय चश्मा सुविधा एक ही स्थान पर उपलब्ध है।',
    },
    primaryCta: {
      en: 'Book an Appointment',
      hi: 'अपॉइंटमेंट बुक करें',
    },
    secondaryCta: {
      en: 'Call 9161449757',
      hi: 'कॉल करें 9161449757',
    },
    imageCaption: {
      en: 'Consultation & Slit-Lamp Screening',
      hi: 'नेत्र परामर्श एवं स्लिट-लैंप जांच',
    },
  },
  strip: {
    locationLabel: { en: 'Landmark', hi: 'पहचान चिह्न' },
    locationValue: {
      en: 'Opp. Jagdish Petrol Pump',
      hi: 'जगदीश पेट्रोल पंप के सामने',
    },
    locationSub: { en: 'Bhawanathpur Road, 822121', hi: 'भवनाथपुर रोड, 822121' },
    phoneLabel: { en: 'Appointment Desk', hi: 'अपॉइंटमेंट डेस्क' },
    phoneSub: { en: 'Call or WhatsApp to confirm hours', hi: 'समय जानने हेतु कॉल या व्हाट्सएप करें' },
    socialLabel: { en: 'Updates', hi: 'अपडेट' },
    socialSub: { en: 'Follow hospital posts on Instagram', hi: 'इंस्टाग्राम पर अस्पताल से जुड़ें' },
    missionLabel: { en: 'Our Promise', hi: 'हमारा उद्देश्य' },
    missionValue: { en: 'Accessible Care', hi: 'सुलभ चिकित्सा' },
    missionSub: { en: 'Clear guidance, fair pricing', hi: 'स्पष्ट परामर्श, उचित शुल्क' },
  },
  services: {
    heading: {
      en: 'Eye care services focused on everyday clarity.',
      hi: 'स्पष्ट दृष्टि के लिए प्रमुख नेत्र चिकित्सा सेवाएं।',
    },
    subheading: {
      en: 'From routine vision checks to surgical planning, every consultation begins with a careful listening conversation and clear explanation.',
      hi: 'सामान्य दृष्टि जांच से लेकर शल्य चिकित्सा परामर्श तक, हर मरीज को पूरी संवेदनशीलता और स्पष्ट जानकारी के साथ देखा जाता है।',
    },
    action: {
      en: 'Request consultation',
      hi: 'परामर्श हेतु चुनें',
    },
  },
  facilities: {
    heading: {
      en: 'Clean clinical spaces built for calm, accurate visits.',
      hi: 'सुरक्षित और आरामदायक जांच के लिए स्वच्छ परिसर।',
    },
    subheading: {
      en: 'Modern ophthalmic instruments, hygienic procedure rooms, and straightforward spectacle support under one roof.',
      hi: 'एक ही छत के नीचे आधुनिक जांच उपकरण, स्वच्छ ऑपरेशन थिएटर और चश्मा परामर्श की सुविधा।',
    },
  },
  about: {
    heading: {
      en: 'Our mission in Nagar Untari',
      hi: 'नगर उटारी में हमारा उद्देश्य',
    },
    quoteHi:
      'हमारा उद्देश्य हर वर्ग के लोगों को कम खर्च में आधुनिक नेत्र चिकित्सा सुविधा उपलब्ध कराना है।',
    quoteEn:
      'Our mission is to make modern eye care accessible to people from every section of society at an affordable cost.',
    points: [
      {
        title: { en: 'Honest, affordable care', hi: 'उचित खर्च में पारदर्शी इलाज' },
        body: {
          en: 'Quality eye health should never feel out of reach. We explain options and expected steps clearly before beginning any treatment.',
          hi: 'किसी भी उपचार या जांच से पहले पूरी प्रक्रिया और विकल्पों की जानकारी सरल भाषा में दी जाती है।',
        },
      },
      {
        title: { en: 'Modern diagnostic approach', hi: 'आधुनिक जांच पद्धति' },
        body: {
          en: 'Computerized refraction, slit-lamp exams, and careful retinal evaluations support timely detection of common eye conditions.',
          hi: 'कंप्यूटराइज्ड जांच और स्लिट-लैंप परीक्षण के माध्यम से आंखों की समस्याओं की समय पर पहचान।',
        },
      },
      {
        title: { en: 'Easy local access', hi: 'स्थानीय स्तर पर सहज पहुंच' },
        body: {
          en: 'Located conveniently on Bhawanathpur Road opposite Jagdish Petrol Pump, reducing the need for long out-of-town travel.',
          hi: 'भवनाथपुर रोड, जगदीश पेट्रोल पंप के सामने स्थित होने से गढ़वा और आसपास के मरीजों को आने में आसानी।',
        },
      },
    ],
  },
  gallery: {
    heading: {
      en: 'Real patient care at our Nagar Untari clinic',
      hi: 'हमारे नगर उटारी अस्पताल में नेत्र जांच की झलक',
    },
    subheading: {
      en: 'Everyday consultations conducted with patience, modern slit-lamp equipment, and personal attention.',
      hi: 'आधुनिक स्लिट-लैंप उपकरण, धैर्य और व्यक्तिगत देखभाल के साथ प्रतिदिन की नेत्र जांच।',
    },
  },
  faq: {
    heading: {
      en: 'Before your visit',
      hi: 'आने से पहले उपयोगी जानकारी',
    },
    subheading: {
      en: 'Simple answers to common questions from patients and families.',
      hi: 'मरीजों और परिजनों के सामान्य प्रश्नों के सरल उत्तर।',
    },
  },
  contact: {
    heading: {
      en: 'Book an appointment or reach our desk.',
      hi: 'अपॉइंटमेंट बुक करें या सीधे संपर्क करें।',
    },
    subheading: {
      en: 'Send your details to prepare an instant WhatsApp message for Sri Siddhi Netralaya, or call either phone line directly to confirm your visit.',
      hi: 'नीचे अपना विवरण भरें और सीधे व्हाट्सएप पर संदेश भेजें, या अपनी यात्रा की पुष्टि के लिए दिए गए नंबरों पर कॉल करें।',
    },
    formTitle: { en: 'Appointment Inquiry', hi: 'अपॉइंटमेंट अनुरोध' },
    nameLabel: { en: 'Patient Name', hi: 'मरीज का नाम' },
    namePlaceholder: { en: 'Enter full name', hi: 'पूरा नाम लिखें' },
    phoneLabel: { en: 'Mobile Number', hi: 'मोबाइल नंबर' },
    phonePlaceholder: { en: '10-digit mobile number', hi: '10 अंकों का मोबाइल नंबर' },
    serviceLabel: { en: 'Service Needed', hi: 'जांच / सेवा चुनें' },
    dayLabel: { en: 'Preferred Day', hi: 'संभावित दिन' },
    dayOptions: {
      today: { en: 'Today / Next available', hi: 'आज / अगली उपलब्ध तारीख' },
      tomorrow: { en: 'Tomorrow', hi: 'कल' },
      thisWeek: { en: 'Later this week', hi: 'इस सप्ताह' },
    },
    notesLabel: { en: 'Brief Symptoms (Optional)', hi: 'समस्या का संक्षिप्त विवरण (वैकल्पिक)' },
    notesPlaceholder: {
      en: 'e.g. Blurry vision, routine check-up, glasses change',
      hi: 'जैसे: धुंधला दिखना, सामान्य जांच, नया चश्मा',
    },
    submitBtn: { en: 'Prepare WhatsApp Request', hi: 'व्हाट्सएप अपॉइंटमेंट भेजें' },
    directCardTitle: { en: 'Direct Hospital Contact', hi: 'अस्पताल का सीधा संपर्क' },
    addressLabel: { en: 'Address', hi: 'पता' },
    phonesLabel: { en: 'Phone / WhatsApp', hi: 'फोन / व्हाट्सएप' },
    directionsBtn: { en: 'Open in Google Maps', hi: 'गूगल मैप्स में देखें' },
    timingsNote: {
      en: 'Please call before visiting to confirm daily OPD timings and doctor availability.',
      hi: 'ओपीडी समय और डॉक्टर की उपलब्धता की पुष्टि हेतु कृपया आने से पहले कॉल कर लें।',
    },
    errorName: { en: 'Please enter the patient name.', hi: 'कृपया मरीज का नाम दर्ज करें।' },
    errorPhone: {
      en: 'Please enter a valid 10-digit Indian mobile number.',
      hi: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    },
    successTitle: {
      en: 'Appointment message ready',
      hi: 'अपॉइंटमेंट संदेश तैयार है',
    },
    successBody: {
      en: 'Tap below to send your details to Sri Siddhi Netralaya on WhatsApp, or call the desk directly.',
      hi: 'अपना विवरण श्री सिद्धि नेत्रालय को व्हाट्सएप पर भेजने के लिए नीचे क्लिक करें, या सीधे कॉल करें।',
    },
    openWhatsappBtn: { en: 'Send on WhatsApp', hi: 'व्हाट्सएप पर भेजें' },
    newRequestBtn: { en: 'Edit details', hi: 'विवरण बदलें' },
  },
  footer: {
    creditPrefix: { en: 'Development by', hi: 'वेबसाइट निर्माण:' },
    rights: {
      en: 'Sri Siddhi Netralaya Eye Care Hospital. All rights reserved.',
      hi: 'श्री सिद्धि नेत्रालय नेत्र चिकित्सालय। सर्वाधिकार सुरक्षित।',
    },
  },
} as const;
