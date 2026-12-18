// Bhavlaya Authentic Devotional Dataset
// Culturally verified Sanatan Dharma content

export interface BhajanItem {
  id: string;
  slug: string;
  title: string;
  deity: string;
  deityId: string;
  singer: string;
  category: string;
  lyrics: string;
  meaning: string;
  audioUrl?: string;
  featured: boolean;
}

export interface MantraItem {
  id: string;
  slug: string;
  title: string;
  deity: string;
  deityId: string;
  sanskritText: string;
  transliteration: string;
  meaning: string;
  wordMeaning: string;
  japaMethod: string;
  count: number;
  bestTime: string;
  scriptureSource: string;
  audioUrl?: string;
}

export interface ChalisaItem {
  id: string;
  slug: string;
  title: string;
  deity: string;
  verses: { type: "doha" | "chaupai"; text: string; meaning: string }[];
  significance: string;
}

export interface AartiItem {
  id: string;
  slug: string;
  title: string;
  deity: string;
  lyrics: string;
  significance: string;
}

export interface TempleItem {
  id: string;
  slug: string;
  name: string;
  deity: string;
  location: string;
  state: string;
  type: "jyotirlinga" | "shaktipeeth" | "char-dham" | "major";
  significance: string;
  history: string;
  darshanTimings: string;
  aartiTimings: string;
  howToReach: string;
  image: string;
}

export interface FestivalItem {
  id: string;
  slug: string;
  name: string;
  date2026: string;
  tithi: string;
  significance: string;
  pujaVidhi: string;
  pujaSamagri: string[];
  mantra: string;
}

export interface KathaItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  moralLesson: string;
  source: string;
}

export interface ScriptureItem {
  id: string;
  slug: string;
  title: string;
  titleSanskrit: string;
  author: string;
  category: string;
  chaptersCount: number;
  versesCount: number;
  description: string;
  famousVerses: { verse: string; sanskrit: string; hindi: string; meaning: string }[];
}

export interface ToolItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  isInteractive: boolean;
}

// BHAJANS
export const BHAJANS: BhajanItem[] = [
  {
    id: "b1",
    slug: "achutam-keshavam-krishna-damodaram",
    title: "अच्युतम केशवं कृष्ण दामोदरम्",
    deity: "श्री कृष्ण",
    deityId: "krishna",
    singer: "पारंपरिक / आदि शंकराचार्य",
    category: "कृष्ण भजन",
    featured: true,
    lyrics: `अच्युतं केशवं कृष्ण दामोदरं,
राम नारायणं जानकी वल्लभम्।
कौन कहते हैं भगवान आते नहीं,
तुम मीरा के जैसे बुलाते नहीं॥

अच्युतं केशवं कृष्ण दामोदरं,
राम नारायणं जानकी वल्लभम्।
कौन कहते हैं भगवान खाते नहीं,
बेर शबरी के जैसे खिलाते नहीं॥

कौन कहते हैं भगवान सोते नहीं,
गोपियों की तरह तुम सुलाते नहीं।
कौन कहते हैं भगवान नाचते नहीं,
गोपियों की तरह तुम नचाते नहीं॥`,
    meaning: "यह भजन भगवान कृष्ण के दिव्य नामों और उनकी लीलाओं का स्मरण कराता है। यह बताता है कि भगवान सदैव अपने सच्चे भक्तों की पुकार सुनकर उनके समक्ष प्रकट होते हैं।",
  },
  {
    id: "b2",
    slug: "meri-lagi-shyam-sang-preet",
    title: "मेरी लगी श्याम संग प्रीत",
    deity: "खाटू श्याम / श्री कृष्ण",
    deityId: "khatu-shyam",
    singer: "पारंपरिक",
    category: "श्याम भजन",
    featured: true,
    lyrics: `मेरी लगी श्याम संग प्रीत, ये दुनिया क्या जाने।
मुझे मिल गया मन का मीत, ये दुनिया क्या जाने॥

छूट गई सब जग की माया,
जब से श्याम का दर्शन पाया।
मेरी बदली है तकदीर, ये दुनिया क्या जाने॥`,
    meaning: "भक्त का अपने प्रिय प्रभु श्याम के प्रति अनन्य प्रेम और संसार की नश्वर माया से मुक्ति की भावपूर्ण अभिव्यक्ति।",
  },
  {
    id: "b3",
    slug: "nagri-ho-ayodhya-si-raghukul-sa-gharana-ho",
    title: "नगरी हो अयोध्या सी, रघुकुल सा घराना हो",
    deity: "श्री राम",
    deityId: "ram",
    singer: "पारंपरिक",
    category: "राम भजन",
    featured: true,
    lyrics: `नगरी हो अयोध्या सी, रघुकुल सा घराना हो।
चरण हो राघव के, जहाँ मेरा ठिकाना हो॥

लक्ष्मण सा भाई हो, कौशल्या सी मैया हो।
स्वामी तुम जैसा हो, सीता सी भईया हो॥`,
    meaning: "मर्यादा पुरुषोत्तम भगवान श्री राम के आदर्श राज्य अयोध्या और उनके दिव्य परिवार की महिमा का सुंदर गान।",
  },
  {
    id: "b4",
    slug: "shankar-teri-jata-me-bahti-hai-gang-dhara",
    title: "शंकर तेरी जटा में बहती है गंग धारा",
    deity: "भगवान शिव",
    deityId: "shiva",
    singer: "पारंपरिक",
    category: "शिव भजन",
    featured: true,
    lyrics: `शंकर तेरी जटा में बहती है गंग धारा।
काली घटा के अंदर चमके ज्यों रूप प्यारा॥

माथे पे चन्द्रमा है, कंठों में सर्प माला।
पीते हैं जो खुशी से विष का भरा प्याला॥`,
    meaning: "देवाधिदेव महादेव शिव के दिव्य स्वरूप, गंगाधर रूप और नीलकंठ स्वरूप का वंदन।",
  },
];

// MANTRAS
export const MANTRAS: MantraItem[] = [
  {
    id: "m1",
    slug: "gayatri-mantra",
    title: "गायत्री महामंत्र (Gayatri Mantra)",
    deity: "माँ गायत्री / सूर्य देव",
    deityId: "saraswati",
    sanskritText: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥",
    transliteration: "Om Bhur Bhuvaḥ Svaḥ Tat-Savitur Vareṇyaṃ Bhargo Devasya Dhīmahi Dhiyo Yo Naḥ Pracodayāt॥",
    meaning: "उस प्राणस्वरूप, दुःखनाशक, सुखस्वरूप, श्रेष्ठ, तेजस्वी, पापनाशक, देवस्वरूप परमात्मा को हम अपनी अंतरात्मा में धारण करें। वह परमात्मा हमारी बुद्धि को सन्मार्ग की ओर प्रेरित करे।",
    wordMeaning: "ॐ = परब्रह्म; भूः = भूलोक (प्राणस्वरूप); भुवः = अन्तरिक्ष (दुःखनाशक); स्वः = स्वर्गलोक (सुखस्वरूप); तत् = उस; सवितुः = सूर्य/सृष्टिकर्ता के; वरेण्यम् = वरण करने योग्य श्रेष्ठ; भर्गः = तेजोमय पापनाशक; देवस्य = देव के; धीमहि = हम ध्यान करते हैं; धियः = बुद्धि; यः = जो; नः = हमारी; प्रचोदयात् = सन्मार्ग में प्रेरित करे।",
    japaMethod: "प्रतिदिन प्रातःकाल सूर्योदय के समय पूर्व दिशा की ओर मुख करके रुद्राक्ष अथवा तुलसी माला से कम से कम 108 बार जाप करें।",
    count: 108,
    bestTime: "ब्रह्म मुहूर्त अथवा प्रातः सूर्योदय",
    scriptureSource: "ऋग्वेद (मण्डल 3, सूक्त 62, मन्त्र 10)",
  },
  {
    id: "m2",
    slug: "mahamrityunjaya-mantra",
    title: "महामृत्युंजय मंत्र (Maha Mrityunjaya Mantra)",
    deity: "भगवान शिव",
    deityId: "shiva",
    sanskritText: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात्॥",
    transliteration: "Om Tryambakaṃ Yajāmahe Sugandhiṃ Puṣṭi-Vardhanam। Urvārukam-Iva Bandhanān Mṛtyor-Mukṣīya Māmṛtāt॥",
    meaning: "हम त्रिनेत्रधारी भगवान शिव की आराधना करते हैं, जो सुगंधित हैं और सभी प्राणियों का पोषण करते हैं। जिस प्रकार पका हुआ ककड़ी रूपी फल अपनी बेल के बंधन से मुक्त हो जाता है, उसी प्रकार हम मृत्यु के भय और संसार के बंधनों से मुक्त होकर मोक्ष (अमृतत्व) को प्राप्त हों।",
    wordMeaning: "त्र्यम्बकम् = तीन नेत्रों वाले महादेव; यजामहे = हम पूजते हैं; सुगन्धिम् = दिव्य गंध वाले; पुष्टिवर्धनम् = पोषण करने वाले; उर्वारुकमिव = ककड़ी के समान; बन्धनात् = बेल के बंधन से; मृत्योः = मृत्यु से; मुक्षीय = मुक्त करें; मा अमृतात् = न कि अमरता/मोक्ष से।",
    japaMethod: "रुद्राक्ष माला से कुश अथवा ऊनी आसन पर उत्तर या पूर्व दिशा में बैठकर 108 बार जाप अत्यंत कल्याणकारी माना गया है।",
    count: 108,
    bestTime: "प्रातःकाल अथवा प्रदोष काल",
    scriptureSource: "ऋग्वेद (मण्डल 7, सूक्त 59, मन्त्र 12)",
  },
  {
    id: "m3",
    slug: "om-namah-shivaya",
    title: "शिव पंचाक्षरी मंत्र (Om Namah Shivaya)",
    deity: "भगवान शिव",
    deityId: "shiva",
    sanskritText: "ॐ नमः शिवाय॥",
    transliteration: "Om Namaḥ Śivāya॥",
    meaning: "परम पावन कल्याणकारी भगवान शिव को मेरा बारम्बार प्रणाम है। यह पंचाक्षरी मंत्र पंचभूतों (पृथ्वी, जल, अग्नि, वायु, आकाश) को संतुलित करता है।",
    wordMeaning: "ॐ = ओंकार (ब्रह्म); न = पृथ्वी तत्त्व; म = जल तत्त्व; शि = अग्नि तत्त्व; वा = वायु तत्त्व; य = आकाश तत्त्व।",
    japaMethod: "मानसिक अथवा वाचिक रूप से किसी भी समय शांत मन से जाप किया जा सकता है।",
    count: 108,
    bestTime: "सर्वकालिक, विशेष रूप से सोमवार व प्रदोष",
    scriptureSource: "यजुर्वेद श्रीरुद्रम्",
  },
  {
    id: "m4",
    slug: "hare-krishna-mahamantra",
    title: "हरे कृष्ण महामंत्र (Maha Mantra)",
    deity: "श्री कृष्ण एवं श्री राम",
    deityId: "krishna",
    sanskritText: "हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे। हरे राम हरे राम राम राम हरे हरे॥",
    transliteration: "Hare Kṛṣṇa Hare Kṛṣṇa Kṛṣṇa Kṛṣṇa Hare Hare। Hare Rāma Hare Rāma Rāma Rāma Hare Hare॥",
    meaning: "हे प्रभु की दिव्य शक्ति (हरा/राधा)! हे सर्व-आकर्षक भगवान कृष्ण! हे परमानंद स्वरूप भगवान राम! मुझे अपनी प्रेममयी दिव्य सेवा में लगाइए।",
    wordMeaning: "हरे = भगवान की दिव्य आह्लादिनी शक्ति; कृष्ण = सर्व-आकर्षक परब्रह्म; राम = परम आनंदमय प्रभु।",
    japaMethod: "तुलसी माला पर प्रतिदिन 16 माला (या कम से कम 1 माला) कीर्तन या जप करने से कलिकल्मष का नाश होता है।",
    count: 108,
    bestTime: "प्रातः ब्रह्म मुहूर्त से संध्या तक",
    scriptureSource: "कलिसंतरणोपनिषद्",
  },
  {
    id: "m5",
    slug: "ganesh-beej-mantra",
    title: "श्री गणेश बीज मंत्र (Ganesh Beej Mantra)",
    deity: "गणेश जी",
    deityId: "ganesh",
    sanskritText: "ॐ गं गणपतये नमः॥",
    transliteration: "Om Gaṁ Gaṇapataye Namaḥ॥",
    meaning: "समस्त विघ्नों के विनाशक, ज्ञान-बुद्धि के अधिष्ठाता और रिद्धि-सिद्धि के प्रदाता भगवान श्री गणेश को मेरा सादर प्रणाम है।",
    wordMeaning: "ॐ = परब्रह्म; गं = गणेश बीज ध्वनि; गणपतये = गणों के अधिपति को; नमः = नमन।",
    japaMethod: "लाल चंदन अथवा रुद्राक्ष माला पर पूर्व दिशा की ओर मुख कर 108 बार जप करें।",
    count: 108,
    bestTime: "प्रातः पूजा, बुधवार अथवा संकष्टी चतुर्थी",
    scriptureSource: "गणपति अथर्वशीर्ष",
  },
];

// CHALISA
export const CHALISAS: ChalisaItem[] = [
  {
    id: "c1",
    slug: "hanuman-chalisa",
    title: "श्री हनुमान चालीसा (Shri Hanuman Chalisa)",
    deity: "हनुमान जी",
    significance: "गोस्वामी तुलसीदास जी द्वारा रचित यह 40 चौपाइयों का स्तोत्र शक्ति, साहस, भयमुक्ति और संकट निवारण का सर्वोत्तम साधन माना जाता है।",
    verses: [
      {
        type: "doha",
        text: "श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि।\nबरनउँ रघुबर बिमल जसु जो दायकु फल चारि॥",
        meaning: "श्री गुरुदेव के चरण कमलों की धूलि से अपने मन रूपी दर्पण को पवित्र करके, मैं श्री रघुवीर के उस निर्मल यश का वर्णन करता हूँ, जो चारों फल (धर्म, अर्थ, काम, मोक्ष) प्रदान करने वाला है।",
      },
      {
        type: "doha",
        text: "बुद्धिहीन तनु जानिके सुमिरौं पवन-कुमार।\nबल बुधि बिद्या देहु मोहिं हरहु कलेस बिकार॥",
        meaning: "स्वयं को बुद्धिहीन जानकर मैं पवनसुत श्री हनुमान जी का स्मरण करता हूँ। हे प्रभु! मुझे बल, बुद्धि और विद्या प्रदान करें और मेरे समस्त क्लेशों व विकारों को हर लें।",
      },
      {
        type: "chaupai",
        text: "जय हनुमान ज्ञान गुन सागर। जय कपीस तिहुँ लोक उजागर॥",
        meaning: "ज्ञान और गुणों के अगाध सागर श्री हनुमान जी की जय हो! तीनों लोकों में अपने पराक्रम को प्रकाशित करने वाले कपीश्वर की जय हो!",
      },
      {
        type: "chaupai",
        text: "राम दूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा॥",
        meaning: "आप श्री राम के अनन्य दूत और अतुलनीय बल के धाम हैं। माता अंजना के पुत्र और पवनसुत के पावन नाम से विख्यात हैं।",
      },
      {
        type: "chaupai",
        text: "महाबीर बिक्रम बजरंगी। कुमति निवार सुमति के संगी॥",
        meaning: "आप महा पराक्रमी और वज्र के समान अंगों वाले हैं। आप कुबुद्धि को दूर करने वाले और सुबुद्धि के सदा सहायक हैं।",
      },
      {
        type: "chaupai",
        text: "कंचन बरन बिराज सुबेसा। कानन कुंडल कुंचित केसा॥",
        meaning: "आपका वर्ण सुवर्ण जैसा कांतिमान है, आप सुंदर वेश धारण किए हैं। कानों में कुंडल और घुंघराले बाल सुशोभित हैं।",
      },
      {
        type: "chaupai",
        text: "हाथ बज्र औ ध्वजा बिराजै। काँधे मूँज जनेऊ साजै॥",
        meaning: "आपके हाथों में वज्र और विजय ध्वजा विराजमान है। आपके कंधे पर मूंज का जनेऊ सुशोभित हो रहा है।",
      },
      {
        type: "chaupai",
        text: "संकट कटै मिटै सब पीरा। जो सुमिरै हनुमत बलबीरा॥",
        meaning: "जो भी महाबली वीर हनुमान जी का नित्य स्मरण करता है, उसके समस्त संकट कट जाते हैं और सारी पीड़ाएं मिट जाती हैं।",
      },
      {
        type: "doha",
        text: "पवनतनय संकट हरन मंगल मूरति रूप।\nराम लखन सीता सहित हृदय बसहु सुर भूप॥",
        meaning: "हे संकटमोचन पवनसुत! हे मंगलमूर्ति स्वरूप! आप श्री राम, लक्ष्मण और माता सीता सहित मेरे हृदय मंदिर में सदा निवास कीजिए।",
      },
    ],
  },
  {
    id: "c2",
    slug: "shiv-chalisa",
    title: "श्री शिव चालीसा (Shri Shiv Chalisa)",
    deity: "भगवान शिव",
    significance: "भगवान शिव की कृपा प्राप्ति, मानसिक शांति और आध्यात्मिक उन्नति हेतु 40 पदों का पावन पाठ।",
    verses: [
      {
        type: "doha",
        text: "जय गणेश गिरिजा सुवन, मंगल मूल सुजान।\nकहत अयोध्यादास तुम, देहु अभय वरदान॥",
        meaning: "माता पार्वती के पुत्र भगवान श्री गणेश की जय हो, जो समस्त मंगलों के मूल और परम ज्ञानी हैं। हे प्रभु, मुझे अभय का वरदान प्रदान करें।",
      },
      {
        type: "chaupai",
        text: "जय गिरिजापति दीन दयाला। सदा करत संतन प्रतिपाला॥",
        meaning: "हे माता पार्वती के पति, दीनों पर दया करने वाले महादेव! आप सदा संतों और भक्तों का पालन-पोषण करते हैं।",
      },
      {
        type: "chaupai",
        text: "भाल चन्द्रमा सोहत नीके। कानन कुण्डल नागफनी के॥",
        meaning: "आपके मस्तक पर सुंदर चन्द्रमा सुशोभित है और कानों में नागफनी के कुंडल शोभायमान हैं।",
      },
    ],
  },
];

// AARTIS
export const AARTIS: AartiItem[] = [
  {
    id: "a1",
    slug: "om-jai-jagdish-hare",
    title: "ॐ जय जगदीश हरे (Om Jai Jagdish Hare)",
    deity: "भगवान विष्णु",
    significance: "पंडित श्रद्धाराम फिल्लौरी द्वारा रचित संपूर्ण भारत की सर्वाधिक लोकप्रिय दैनिक संध्या आरती।",
    lyrics: `ॐ जय जगदीश हरे, स्वामी जय जगदीश हरे।
भक्त जनों के संकट, दास जनों के संकट,
क्षण में दूर करे, ॐ जय जगदीश हरे॥

जो ध्यावे फल पावे, दुःख बिनसे मन का,
स्वामी दुःख बिनसे मन का।
सुख सम्पति घर आवे, सुख सम्पति घर आवे,
कष्ट मिटे तन का, ॐ जय जगदीश हरे॥

मात पिता तुम मेरे, शरण गहूं किसकी,
स्वामी शरण गहूं किसकी।
तुम बिन और न दूजा, तुम बिन और न दूजा,
आस करूं मैं जिसकी, ॐ जय जगदीश हरे॥

तुम पूरण परमात्मा, तुम अन्तर्यामी,
स्वामी तुम अन्तर्यामी।
पारब्रह्म परमेश्वर, पारब्रह्म परमेश्वर,
तुम सब के स्वामी, ॐ जय जगदीश हरे॥`,
  },
  {
    id: "a2",
    slug: "jai-ganesh-jai-ganesh-deva",
    title: "जय गणेश जय गणेश देवा",
    deity: "गणेश जी",
    significance: "किसी भी पूजा व अनुष्ठान के आरम्भ में गाई जाने वाली विघ्नहर्ता श्री गणेश की आरती।",
    lyrics: `जय गणेश जय गणेश जय गणेश देवा।
माता जाकी पार्वती पिता महादेवा॥

एक दंत दयावंत चार भुजाधारी।
माथे पर तिलक सोहे मूसे की सवारी॥
पान चढ़े फूल चढ़े और चढ़े मेवा।
लड्डुअन का भोग लगे संत करें सेवा॥

अंधे को आंख देत कोढ़िन को काया।
बांझन को पुत्र देत निर्धन को माया॥
'सूर' श्याम शरण आए सफल कीजे सेवा।
माता जाकी पार्वती पिता महादेवा॥`,
  },
  {
    id: "a3",
    slug: "om-jai-shiv-omkara",
    title: "ॐ जय शिव ओंकारा (Om Jai Shiv Omkara)",
    deity: "भगवान शिव",
    significance: "देवाधिदेव महादेव शिव की प्रसिद्ध महाआरती।",
    lyrics: `ॐ जय शिव ओंकारा, स्वामी जय शिव ओंकारा।
ब्रह्मा, विष्णु, सदाशिव, अर्द्धांगी धारा॥
ॐ जय शिव ओंकारा...

एकानन चतुरानन पंचानन राजे।
हंसासन गरुड़ासन वृषवाहन साजे॥
ॐ जय शिव ओंकारा...

दो भुज चार चतुर्भुज दसभुज अति सोहे।
त्रिगुण रूप निरखते त्रिभुवन जन मोहे॥
ॐ जय शिव ओंकारा...`,
  },
  {
    id: "a4",
    slug: "aarti-kije-hanuman-lala-ki",
    title: "आरती कीजै हनुमान लला की (Aarti Kije Hanuman Lala Ki)",
    deity: "हनुमान जी",
    significance: "संकट मोचन पवनपुत्र हनुमान जी की विश्व प्रसिद्ध परम पावन आरती।",
    lyrics: `आरती कीजै हनुमान लला की।
दुष्ट दलन रघुनाथ कला की॥

जाके बल से गिरिवर कांपे।
रोग दोष जाके निकट न झांपे॥
अंजनि पुत्र महाबलदाई।
संतन के प्रभु सदा सहाई॥

दे बीरा रघुनाथ पठाए।
लंका जारि सिया सुधि लाए॥
लंका सो कोट समुद्र सी खाई।
जात पवनसुत बार न लाई॥

लंक प्रजारि असुर संहारे।
सियारामजी के काज संवारे॥
लक्ष्मण मूर्छित पड़े सकारे।
आनि संजीवन प्रान उबारे॥

पैठि पाताल तोरि जम-कारे।
अहिरावण की भुजा उखारे॥
बाएं भुजा असुर दल मारे।
दाहिने भुजा संत जन तारे॥

सुर नर मुनि जन आरती उतारें।
जय जय जय हनुमान उचारें॥
कंचन थार कपूर लौ छाई।
आरती करत अंजना माई॥

जो हनुमानजी की आरती गावै।
बसि बैकुंठ परम पद पावै॥
आरती कीजै हनुमान लला की।
दुष्ट दलन रघुनाथ कला की॥`,
  },
  {
    id: "a5",
    slug: "jai-ambe-gauri",
    title: "जय अम्बे गौरी (Jai Ambe Gauri - Durga Aarti)",
    deity: "माँ दुर्गा",
    significance: "आद्यशक्ति भगवती माँ दुर्गा की प्रसिद्ध संध्या आरती।",
    lyrics: `जय अम्बे गौरी, मैया जय श्यामा गौरी।
तुमको निसदिन ध्यावत, हरि ब्रह्मा शिवरी॥
जय अम्बे गौरी...

मांग सिन्दूर विराजत, टीको मृगमद को।
उज्ज्वल से दोउ नैना, चन्द्रवदन नीको॥
जय अम्बे गौरी...

कनक समान कलेवर, रक्ताम्बर राजै।
रक्तपुष्प गल माला, कण्ठन पर साजै॥
जय अम्बे गौरी...

केहरि वाहन राजत, खड्ग खप्पर धारी।
सुर-नर-मुनिजन सेवत, तिनके दुःखहारी॥
जय अम्बे गौरी...

कानन कुण्डल शोभित, नासाग्रे मोती।
कोटिक चन्द्र दिवाकर, राजत सम ज्योति॥
जय अम्बे गौरी...

शुम्भ-निशुम्भ बिदारे, महिषासुर घाती।
धूम्र विलोचन नैना, निशदिन मदमाती॥
जय अम्बे गौरी...

चौंसठ योगिनि गावत, नृत्य करत भैरों।
बाजत ताल मृदंगा, अरु बाजत डमरू॥
जय अम्बे गौरी...

तुम ही जग की माता, तुम ही हो भर्ता।
भक्तन की दुःख हरता, सुख सम्पति कर्ता॥
जय अम्बे गौरी...

भुजा चार अति शोभित, वरमुद्रा धारी।
मनवांछित फल पावत, सेवत नर नारी॥
जय अम्बे गौरी...

कंचन थाल विराजत, अगर कपूर बाती।
श्री मालकेतु में राजत, कोटि रतन ज्योति॥
जय अम्बे गौरी...

श्री अम्बेजी की आरती, जो कोई नर गावै।
कहत शिवानंद स्वामी, सुख-सम्पति पावै॥
जय अम्बे गौरी, मैया जय श्यामा गौरी॥`,
  },
];

// TEMPLES
export const TEMPLES: TempleItem[] = [
  {
    id: "t1",
    slug: "shri-kashi-vishwanath-varanasi",
    name: "श्री काशी विश्वनाथ मंदिर",
    deity: "भगवान शिव (विश्वेश्वर)",
    location: "वाराणसी",
    state: "उत्तर प्रदेश",
    type: "jyotirlinga",
    significance: "द्वादश ज्योतिर्लिंगों में से एक प्रमुख पावन ज्योतिर्लिंग। मोक्षदायिनी काशी नगरी में माँ गंगा के तट पर स्थित।",
    history: "अनादि काल से पूजित यह धाम सनातन धर्म का हृदय स्थल है। अहिल्याबाई होल्कर ने इसका जीर्णोद्धार कराया था तथा हाल ही में काशी विश्वनाथ धाम कॉरिडोर का भव्य निर्माण हुआ।",
    darshanTimings: "प्रातः 03:00 बजे से रात्रि 11:00 बजे तक",
    aartiTimings: "मंगला आरती: 03:00 AM, भोग आरती: 11:15 AM, सप्तर्षि आरती: 07:00 PM, शयन आरती: 10:30 PM",
    howToReach: "वाराणसी कैंट रेलवे स्टेशन से 5 किमी, लाल बहादुर शास्त्री हवाई अड्डे (बाबतपुर) से 25 किमी।",
    image: "/images/temples/kashi-vishwanath.jpg",
  },
  {
    id: "t2",
    slug: "shri-somnath-jyotirlinga-gujarat",
    name: "श्री सोमनाथ ज्योतिर्लिंग मंदिर",
    deity: "भगवान शिव (सोमनाथ)",
    location: "प्रभास पाटन, वेरावल",
    state: "गुजरात",
    type: "jyotirlinga",
    significance: "पृथ्वी का प्रथम ज्योतिर्लिंग। चन्द्रदेव (सोम) ने यहाँ शिवजी की तपस्या कर अपने शाप से मुक्ति प्राप्त की थी।",
    history: "अनेक बार आक्रांताओं द्वारा तोड़े जाने के बाद भी यह मंदिर सनातन आस्था के अमर प्रतीक के रूप में आज भव्य रूप में सागर तट पर खड़ा है।",
    darshanTimings: "प्रातः 06:00 बजे से रात्रि 09:30 बजे तक",
    aartiTimings: "प्रातः आरती: 07:00 AM, दोपहर आरती: 12:00 PM, संध्या आरती: 07:00 PM",
    howToReach: "वेरावल रेलवे स्टेशन से 7 किमी, राजकोट हवाई अड्डे से लगभग 200 किमी।",
    image: "/images/temples/somnath.jpg",
  },
  {
    id: "t3",
    slug: "shri-kedarnath-dham-uttarakhand",
    name: "श्री केदारनाथ धाम मंदिर",
    deity: "भगवान शिव (सदाशिव)",
    location: "रुद्रप्रयाग, गढ़वाल हिमालय",
    state: "उत्तराखंड",
    type: "jyotirlinga",
    significance: "चार धाम और 12 ज्योतिर्लिंगों में सर्वोच्च ऊंचाई (3,584 मीटर) पर स्थित जागृत महातीर्थ।",
    history: "पांडवों द्वारा स्थापित और आदि शंकराचार्य द्वारा पुनरुद्धार किया गया। यहाँ भगवान शिव बैल के कूबड़ के रूप में विराजमान हैं।",
    darshanTimings: "प्रातः 05:00 AM से दोपहर 01:00 PM एवं 05:00 PM से 09:00 PM (कपाट खुलने पर)",
    aartiTimings: "महाभिषेक: 05:00 AM, संध्या आरती: 07:00 PM",
    howToReach: "ऋषिकेश से 215 किमी सड़क मार्ग गौरीकुंड तक, इसके बाद 16 किमी की पैदल/घोड़ा/हेलीकॉप्टर यात्रा।",
    image: "/images/temples/kedarnath.jpg",
  },
  {
    id: "t4",
    slug: "shri-bade-hanuman-ji-prayagraj",
    name: "श्री बड़े हनुमान जी (लेटे हुए हनुमान)",
    deity: "श्री हनुमान जी",
    location: "त्रिवेणी संगम, प्रयागराज",
    state: "उत्तर प्रदेश",
    type: "major",
    significance: "विश्व की एकमात्र ऐसी प्रतिमा जहाँ हनुमान जी विश्राम मुद्रा (भू-शयन) में विराजमान हैं। गंगा जी प्रतिवर्ष इनका जलाभिषेक करती हैं।",
    history: "अत्यंत प्राचीन सिद्ध स्थल जहाँ लंका विजय के उपरांत हनुमान जी ने विश्राम किया था।",
    darshanTimings: "प्रातः 05:00 AM से रात्रि 10:00 PM",
    aartiTimings: "प्रातः आरती: 05:30 AM, संध्या आरती: 07:30 PM",
    howToReach: "प्रयागराज जंक्शन से 6 किमी, संगम तट के समीप।",
    image: "/images/temples/bade-hanuman.jpg",
  },
  {
    id: "t5",
    slug: "tirupati-balaji-andhra-pradesh",
    name: "श्री तिरुपति वेंकटेश्वर मंदिर (बालाजी)",
    deity: "भगवान विष्णु (वेंकटेश्वर स्वामी)",
    location: "तिरुमाला, तिरुपति",
    state: "आंध्र प्रदेश",
    type: "major",
    significance: "कलियुग के साक्षात प्रत्यक्ष देव भगवान वेंकटेश्वर का विश्व प्रसिद्ध महातीर्थ।",
    history: "सप्तगिरि पर्वतों पर स्थित यह दिव्य मंदिर विश्व के सबसे पवित्र और सर्वाधिक दर्शनार्थियों वाले तीर्थों में अग्रगण्य है।",
    darshanTimings: "प्रातः 03:00 AM से रात्रि 11:30 PM",
    aartiTimings: "सुप्रभात सेवा: 03:00 AM, तोमाल सेवा: 03:30 AM, एकांत सेवा: 11:30 PM",
    howToReach: "तिरुपति रेलवे स्टेशन से 22 किमी, रेनिगुंटा हवाई अड्डे से 38 किमी।",
    image: "/images/temples/tirupati-balaji.jpg",
  },
  {
    id: "t6",
    slug: "mata-vaishno-devi-jammu",
    name: "श्री माता वैष्णो देवी धाम",
    deity: "माँ वैष्णो देवी (महाकाली, महालक्ष्मी, महासरस्वती पिंडी)",
    location: "त्रिकुटा पर्वत, कटरा",
    state: "जम्मू और कश्मीर",
    type: "major",
    significance: "त्रिकुटा पर्वत पर स्थित 5200 फीट ऊंचाई पर स्थित मनोकामना पूर्ण करने वाली जागृत महाशक्ति पीठ।",
    history: "माता वैष्णो देवी ने भैरवनाथ का उद्धार कर पवित्र गुफा में तीन दिव्य पिंडियों के रूप में वास किया।",
    darshanTimings: "24 घंटे खुला (आरती समय को छोड़कर)",
    aartiTimings: "प्रातः आरती: 06:00 AM, संध्या आरती: 07:00 PM",
    howToReach: "श्री माता वैष्णो देवी कटरा रेलवे स्टेशन से 13 किमी की पवित्र पैदल/पालकी/हेलीकॉप्टर यात्रा।",
    image: "/images/temples/vaishno-devi.jpg",
  },
];

// FESTIVALS
export const FESTIVALS: FestivalItem[] = [
  {
    id: "f1",
    slug: "maha-shivratri",
    name: "महाशिवरात्रि (Maha Shivratri)",
    date2026: "15 फरवरी 2026",
    tithi: "फाल्गुन कृष्ण पक्ष चतुर्दशी",
    significance: "भगवान शिव और माता पार्वती के दिव्य विवाह तथा शिवजी द्वारा ज्योतिर्लिंग रूप में प्राकट्य का महान महापर्व।",
    pujaVidhi: "चार प्रहर की पूजा में शिवलिंग पर जल, दूध, दही, शहद, बेलपत्र, धतूरा, भस्म अर्पित करें। रुद्राभिषेक व रात्रि जागरण करें।",
    pujaSamagri: ["गंगाजल", "दूध", "बेलपत्र (अखंड)", "धतूरा", "भांग", "सफेद चंदन", "भस्म", "अक्षत"],
    mantra: "ॐ नमः शिवाय / ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्",
  },
  {
    id: "f2",
    slug: "diwali-deepavali",
    name: "दीपावली / दिवाली (Deepavali)",
    date2026: "8 नवंबर 2026",
    tithi: "कार्तिक कृष्ण पक्ष अमावस्या",
    significance: "भगवान श्री राम के 14 वर्ष वनवास उपरांत अयोध्या आगमन एवं समुद्र मंथन से माँ लक्ष्मी के प्राकट्य का प्रकाश पर्व।",
    pujaVidhi: "सायंकाल प्रदोष काल एवं स्थिर लग्न में गणेश-लक्ष्मी पूजन, कुबेर पूजन, दीप प्रज्वलन व आरती करें।",
    pujaSamagri: ["मिट्टी के दीये", "शुद्ध घी / तिल का तेल", "रोली", "कमल पुष्प", "खील-बताशे", "कलश", "गंगाजल"],
    mantra: "ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद प्रसीद ॐ श्रीं ह्रीं श्रीं महालक्ष्म्यै नमः",
  },
  {
    id: "f-ekadashi",
    slug: "nirjala-ekadashi-vrat",
    name: "निर्जला एकादशी व्रत (Nirjala Ekadashi Vrat)",
    date2026: "25 जून 2026",
    tithi: "ज्येष्ठ शुक्ल पक्ष एकादशी",
    significance: "वर्ष की 24 एकादशियों में सर्वाधिक फलदायी। जल की एक बूँद भी ग्रहण किए बिना रखा जाने वाला भीमसेनी एकादशी महाव्रत।",
    pujaVidhi: "प्रातः स्नान कर भगवान विष्णु का पंचामृत से अभिषेक करें, ॐ नमो भगवते वासुदेवाय का जप करें और जल कलश व फल का दान करें।",
    pujaSamagri: ["जल भरा मिट्टी का घड़ा", "खरबूजा", "पंखा", "तुलसीदल", "पीला चंदन", "पंचामृत", "यज्ञोपवीत"],
    mantra: "ॐ नमो भगवते वासुदेवाय",
  },
  {
    id: "f3",
    slug: "chaitra-navratri",
    name: "चैत्र नवरात्रि (Chaitra Navratri)",
    date2026: "19 मार्च 2026",
    tithi: "चैत्र शुक्ल पक्ष प्रतिपदा से नवमी",
    significance: "माँ दुर्गा के नौ रूपों (नवदुर्गा) की आराधना एवं हिंदू नववर्ष (विक्रम संवत) का पावन शुभारंभ।",
    pujaVidhi: "घटस्थापना (कलश स्थापना), अखंड ज्योति, दुर्गा सप्तशती पाठ एवं नवमी को कन्या पूजन।",
    pujaSamagri: ["मिट्टी का कलश", "जौ बोने का पात्र", "नारियल", "चुनरी", "धूप-दीप", "पंचमेवा", "दुर्गा सप्तशती पुस्तक"],
    mantra: "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥",
  },
  {
    id: "f4",
    slug: "krishna-janmashtami",
    name: "श्री कृष्ण जन्माष्टमी (Krishna Janmashtami)",
    date2026: "4 सितंबर 2026",
    tithi: "भाद्रपद कृष्ण पक्ष अष्टमी (रोहिणी नक्षत्र)",
    significance: "भगवान श्री कृष्ण के मथुरा कारागार में रोहिणी नक्षत्र एवं मध्यरात्रि को दिव्य अवतार का परम पावन जन्मोत्सव।",
    pujaVidhi: "दिनभर उपवास, रात्रि 12 बजे बाल गोपाल का पंचामृत अभिषेक, माखन-मिश्री भोग, झूला झुलाना एवं आरती के बाद पारण।",
    pujaSamagri: ["माखन-मिश्री", "तुलसीदल", "पंचामृत सामग्री", "पीले वस्त्र", "मोरपंख", "धनिया पंजीरी", "झूला"],
    mantra: "ॐ नमो भगवते वासुदेवाय / हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे। हरे राम हरे राम राम राम हरे हरे॥",
  },
];

// SPIRITUAL TOOLS
export const TOOLS: ToolItem[] = [
  {
    id: "tool-mala",
    slug: "108-jap-mala-counter",
    name: "108 जप माला काउंटर (Digital Jap Mala)",
    description: "पारंपरिक 108 मनकों वाली डिजिटल माला। स्पर्श, मंत्र स्मरण और माला पूर्ण होने पर सौम्य घंटी ध्वनि सहित।",
    category: "मंत्र व साधना",
    icon: "CircleDot",
    isInteractive: true,
  },
  {
    id: "tool-bell",
    slug: "digital-temple-bell",
    name: "डिजिटल मंदिर घंटी (Temple Bell & Shankh)",
    description: "पीतल की मंदिर घंटी और पावन शंख की प्रामाणिक ध्वनि। दैनिक पूजा और आरती के समय वातावरण को पवित्र बनाने हेतु।",
    category: "पूजा व आरती",
    icon: "Bell",
    isInteractive: true,
  },
  {
    id: "tool-puja-checklist",
    slug: "daily-puja-checklist",
    name: "दैनिक पूजा चेकलिस्ट (Daily Puja Planner)",
    description: "स्नान, आचमन, तिलक, दीप प्रज्वलन, मंत्र जप व आरती की चरणबद्ध मार्गदर्शिका।",
    category: "पूजा व व्रत",
    icon: "CheckSquare",
    isInteractive: true,
  },
  {
    id: "tool-brahma-muhurat",
    slug: "brahma-muhurat-calculator",
    name: "ब्रह्म मुहूर्त व सूर्योदय गणक",
    description: "आपके शहर के अक्षांश-देशांतर के आधार पर सटीक ब्रह्म मुहूर्त, सूर्योदय और अभिजित मुहूर्त का समय।",
    category: "पंचांग व मुहूर्त",
    icon: "Sunrise",
    isInteractive: true,
  },
  {
    id: "tool-choghadiya",
    slug: "choghadiya-calculator",
    name: "आज का चौघड़िया (Choghadiya)",
    description: "दिन और रात के सभी 8 चौघड़ियों (शुभ, अमृत, लाभ, चर, रोग, काल, उद्वेग) की सटीक समय सारिणी।",
    category: "पंचांग व मुहूर्त",
    icon: "Clock",
    isInteractive: true,
  },
  {
    id: "tool-baby-names",
    slug: "hindu-baby-names",
    name: "वैदिक एवं सनातन नाम खोजक",
    description: "नक्षत्र, राशि और अर्थ के आधार पर बालक एवं बालिकाओं के लिए 1000+ सुंदर संस्कृत व वैदिक नाम।",
    category: "ज्ञान व परंपरा",
    icon: "BookOpen",
    isInteractive: true,
  },
  {
    id: "tool-sankalp-generator",
    slug: "puja-sankalp-generator",
    name: "वैदिक पूजा संकल्प जनरेटर",
    description: "पूजा, व्रत अथवा जप से पूर्व नाम, गोत्र, स्थान एवं उद्देश्य अनुसार व्यक्तिगत शास्त्रीय संकल्प तैयार करें।",
    category: "पूजा व अनुष्ठान",
    icon: "Sparkles",
    isInteractive: true,
  },
  {
    id: "tool-punya-ledger",
    slug: "daily-punya-ledger",
    name: "दैनिक पुण्य व साधना बहीखाता",
    description: "प्रतिदिन 6 पावन कर्मों (स्मरण, सूर्य अर्घ्य, जप, स्वाध्याय, संध्या दीप, दान) का डिजिटल संकल्प व स्ट्रीक ट्रैकर।",
    category: "दैनिक साधना",
    icon: "CheckSquare",
    isInteractive: true,
  },
  {
    id: "tool-rahukaal",
    slug: "rahukaal-calculator",
    name: "दैनिक राहुकाल व मुहूर्त गणक",
    description: "अशुभ राहुकाल, यमगंड एवं शुभ अभिजित मुहूर्त की सटीक कालगणना।",
    category: "पंचांग व मुहूर्त",
    icon: "Clock",
    isInteractive: true,
  },
];

// SCRIPTURES
export const SCRIPTURES: ScriptureItem[] = [
  {
    id: "sc1",
    slug: "bhagavad-gita",
    title: "श्रीमद्भगवद्गीता",
    titleSanskrit: "श्रीमद्भगवद्गीता",
    author: "महर्षि वेदव्यास / श्री कृष्ण उपदेश",
    category: "इतिहास / उपनिषद् सार",
    chaptersCount: 18,
    versesCount: 700,
    description: "महाभारत के भीष्म पर्व का वह पावन अंश जहाँ कुरुक्षेत्र के मैदान में भगवान श्री कृष्ण ने अर्जुन को कर्मयोग, भक्तियोग और ज्ञानयोग का अमर संदेश दिया।",
    famousVerses: [
      {
        verse: "अध्याय 2, श्लोक 47",
        sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
        hindi: "तुम्हारा अधिकार केवल कर्म करने में है, उसके फलों में कभी नहीं। इसलिए कर्म के फल के कारण मत बनो और न ही अकर्मण्यता में तुम्हारी आसक्ति हो।",
        meaning: "निष्काम कर्मयोग का सारभूत श्लोक। निष्ठापूर्वक कर्म करें, परिणाम परमात्मा को समर्पित करें।",
      },
      {
        verse: "अध्याय 4, श्लोक 7-8",
        sanskrit: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत। अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥\nपरित्राणाय साधूनां विनाशाय च दुष्कृताम्। धर्मसंस्थापनार्थाय सम्भवामि युगे युगे॥",
        hindi: "हे भारत! जब-जब धर्म की हानि होती है और अधर्म की वृद्धि होती है, तब-तब मैं स्वयं को प्रकट करता हूँ। साधुओं की रक्षा, दुष्टों के विनाश और धर्म की पुनर्स्थापना के लिए मैं युग-युग में अवतार लेता हूँ।",
        meaning: "भगवान के दिव्य अवतार का परम प्रयोजन और सनातन धर्म की सुरक्षा का ईश्वरीय वचन।",
      },
    ],
  },
  {
    id: "sc2",
    slug: "valmiki-ramayana",
    title: "श्रीमद्वाल्मीकीय रामायण",
    titleSanskrit: "श्रीमद्वाल्मीकीय रामायणम्",
    author: "आदिकवि महर्षि वाल्मीकि",
    category: "आदिकाव्य / इतिहास",
    chaptersCount: 7,
    versesCount: 24000,
    description: "सनातन संस्कृति का सर्वप्राचीन आदिकाव्य जहाँ मर्यादा पुरुषोत्तम भगवान श्री राम का आदर्श जीवन, धर्मनिष्ठा और सत्य-पराक्रम 24,000 श्लोकों एवं 7 काण्डों में निबद्ध है।",
    famousVerses: [
      {
        verse: "युद्ध काण्ड 124.17",
        sanskrit: "अपि स्वर्णमयी लङ्का न मे लक्ष्मण रोचते। जननी जन्मभूमिश्च स्वर्गादपि गरीयसी॥",
        hindi: "हे लक्ष्मण! यद्यपि यह लंका स्वर्णमयी है, फिर भी मुझे इसमें कोई रुचि नहीं है। माता और जन्मभूमि स्वर्ग से भी श्रेष्ठ हैं।",
        meaning: "मातृभूमि और माता के प्रति अगाध निष्ठा एवं त्याग का सनातन महावाक्य।",
      },
      {
        verse: "बाल काण्ड 1.1",
        sanskrit: "तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम्। नारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम्॥",
        hindi: "तप और स्वाध्याय में निरंतर रत रहने वाले, वाणीविदों में श्रेष्ठ मुनिवर नारद से तपस्वी वाल्मीकि ने आदर्श पुरुष के विषय में पूछा।",
        meaning: "रामायण के प्रारंभ में महर्षि वाल्मीकि द्वारा आदर्श मानव के 16 दिव्य सद्गुणों की जिज्ञासा।",
      },
    ],
  },
];

// RASHIFAL (12 ZODIACS)
export const RASHIS = [
  { id: "mesh", name: "मेष (Aries)", symbol: "♈", lord: "मंगल", element: "अग्नि", luckyNum: 9, luckyColor: "लाल", mantra: "ॐ भौमाय नमः" },
  { id: "vrishabh", name: "वृषभ (Taurus)", symbol: "♉", lord: "शुक्र", element: "पृथ्वी", luckyNum: 6, luckyColor: "सफेद / चमकीला", mantra: "ॐ शुक्राय नमः" },
  { id: "mithun", name: "मिथुन (Gemini)", symbol: "♊", lord: "बुध", element: "वायु", luckyNum: 5, luckyColor: "हरा", mantra: "ॐ बुधाय नमः" },
  { id: "kark", name: "कर्क (Cancer)", symbol: "♋", lord: "चन्द्रमा", element: "जल", luckyNum: 2, luckyColor: "दूधिया / मोती", mantra: "ॐ सोमाय नमः" },
  { id: "singh", name: "सिंह (Leo)", symbol: "♌", lord: "सूर्य", element: "अग्नि", luckyNum: 1, luckyColor: "सुनहरा / नारंगी", mantra: "ॐ सूर्याय नमः" },
  { id: "kanya", name: "कन्या (Virgo)", symbol: "♍", lord: "बुध", element: "पृथ्वी", luckyNum: 5, luckyColor: "धानी / गहरा हरा", mantra: "ॐ बुं बुधाय नमः" },
  { id: "tula", name: "तुला (Libra)", symbol: "♎", lord: "शुक्र", element: "वायु", luckyNum: 6, luckyColor: "हल्का नीला / श्वेत", mantra: "ॐ शुं शुक्राय नमः" },
  { id: "vrishchik", name: "वृश्चिक (Scorpio)", symbol: "♏", lord: "मंगल", element: "जल", luckyNum: 9, luckyColor: "मैरून / लाल", mantra: "ॐ अं अंगारकाय नमः" },
  { id: "dhanu", name: "धनु (Sagittarius)", symbol: "♐", lord: "बृहस्पति", element: "अग्नि", luckyNum: 3, luckyColor: "पीला", mantra: "ॐ बृहस्पतये नमः" },
  { id: "makar", name: "मकर (Capricorn)", symbol: "♑", lord: "शनि", element: "पृथ्वी", luckyNum: 8, luckyColor: "नीला / काला", mantra: "ॐ शं शनैश्चराय नमः" },
  { id: "kumbh", name: "कुंभ (Aquarius)", symbol: "♒", lord: "शनि", element: "वायु", luckyNum: 8, luckyColor: "आसमानी / जामुनी", mantra: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः" },
  { id: "meen", name: "मीन (Pisces)", symbol: "♓", lord: "बृहस्पति", element: "जल", luckyNum: 3, luckyColor: "केसरिया / पीला", mantra: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः" },
];

// STOTRA DATA
export interface StotraItem {
  id: string;
  slug: string;
  title: string;
  deity: string;
  composer: string;
  scriptureSource: string;
  verses: { verseNum: number; sanskrit: string; transliteration: string; meaning: string }[];
  significance: string;
  phalaShruti: string;
}

export const STOTRAS: StotraItem[] = [
  {
    id: "st1",
    slug: "shiva-tandava-stotram",
    title: "शिव ताण्डव स्तोत्रम् (Shiva Tandava Stotram)",
    deity: "भगवान शिव",
    composer: "दशानन रावण",
    scriptureSource: "शिव रहस्य / पारंपरिक स्तोत्र संग्रह",
    significance: "यह स्तोत्र भगवान शिव के दिव्य, ओजस्वी एवं आनंद तांडव नृत्य का परम स्तुति गान है। इसके पाठ से वाणी में ओज, भय मुक्ति और महादेव की असीम कृपा प्राप्त होती है।",
    phalaShruti: "जो मनुष्य प्रदोष काल में शिव पूजा के उपरांत इस स्तोत्र का पाठ करता है, उसे स्थायी लक्ष्मी, सुमति और अंत में शिवलोक की प्राप्ति होती है।",
    verses: [
      {
        verseNum: 1,
        sanskrit: "जटाटवीगलज्जलप्रवाहपावितस्थले गलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गकालिकाम्।\nडमड्डमड्डमड्डमन्निनादवड्डमर्वयं चकार चण्डताण्डवं तनोतु नः शिवः शिवम्॥",
        transliteration: "Jaṭāṭavīgalajjalapravāhapāvitasthale gale'valambya lambitāṁ bhujaṅgatuṅgamālikām। Damaddamad-damaddaman-ninādavaddamarvayaṁ cakāra caṇḍatāṇḍavaṁ tanotu naḥ śivaḥ śivam॥",
        meaning: "जिनके जटा रूपी सघन वन से निकलती गंगा जी की तरंगें उनके पावन कंठ को प्रक्षालित कर रही हैं, जिनके गले में विशाल सर्पों की माला लटक रही है, और जो 'डम-डम' करते डमरू की ध्वनि पर प्रचंड तांडव नृत्य कर रहे हैं—वे देवाधिदेव शिव हमारा कल्याण करें।",
      },
      {
        verseNum: 2,
        sanskrit: "जटाकटाहसम्भ्रमभ्रमन्निलिम्पनिर्झरी-विलोलवीचिवल्लरीविराजमानमूर्धनि।\nधधद्धधद्धधज्ज्वलल्ललाटपट्टपावके किशोरचन्द्रशेखरे रतिः प्रतिक्षणं मम॥",
        transliteration: "Jaṭākaṭāhasambhramabhramannilimpanirjharī-vilolavīcivallarīvirājamānamūrdhani। Dhadaddhadaddhadajjvalallalāṭapaṭṭapāvake kiśoracandraśekhare ratiḥ pratikṣaṇaṁ mama॥",
        meaning: "जिनके जटा-जूट के कड़ाह में वेग से घूमती देवनदी गंगा की चंचल लहरें मस्तक पर सुशोभित हैं, जिनके ललाट की धधकती अग्नि प्रज्वलित हो रही है और जिनके मस्तक पर बाल चंद्रमा शोभायमान हैं, उन भगवान चंद्रशेखर में मेरा मन प्रतिक्षण अनुरक्त रहे।",
      },
      {
        verseNum: 3,
        sanskrit: "धराधरेन्द्रनन्दिनीविलासबन्धुबन्धुरस्फुरद्दिगन्तसन्ततिप्रमोदमानमानसे।\nकृपाकटाक्षधोरणीनिरुद्धदुर्धरापदि क्वचिद्दिगम्बरे मनो विनोदमेतु वस्तुनि॥",
        transliteration: "Dharādharendranandinīvilāsabandhubandhura-sphuraddigantasantatipramodamānamānase। Kṛpākaṭākṣadhoraṇīniruddhadurdharāpadi kvaciddigambare mano vinodametu vastuni॥",
        meaning: "पर्वतराज हिमालय की कन्या माता पार्वती के विलास-सहचर, जिनकी दिव्य दृष्टि से संपूर्ण दिशाओं के प्राणी प्रमुदित होते हैं, और जिनकी अहैतुकी करुणा दृष्टि भक्तों की घोर विपत्तियों का नाश करती है—उन दिगंबर शिव में मेरा चित्त सदा आनंदमग्न रहे।",
      },
    ],
  },
  {
    id: "st2",
    slug: "mahalakshmi-ashtakam",
    title: "श्री महालक्ष्मी अष्टकम् (Mahalakshmi Ashtakam)",
    deity: "माँ महालक्ष्मी",
    composer: "देवराज इन्द्र",
    scriptureSource: "पद्म पुराण",
    significance: "इंद्रकृत यह पावन स्तोत्र माता लक्ष्मी की अष्टस्वरूप स्तुति है। इसके नियमित पाठ से दरिद्रता, भय और मानसिक संताप का नाश होता है तथा सुख-समृद्धि का वास होता है।",
    phalaShruti: "एक बार पाठ करने से पाप नाश, दो बार से धन-धान्य वृद्धि और तीन बार से मोक्ष की प्राप्ति होती है।",
    verses: [
      {
        verseNum: 1,
        sanskrit: "नमस्तेऽस्तु महामाये श्रीपीठे सुरपूजिते।\nशङ्खचक्रगदाहस्ते महालक्ष्मि नमोऽस्तु ते॥",
        transliteration: "Namaste'stu mahāmāye śrīpīṭhe surapūjite। Śaṅkhacakragadāhaste mahālakṣmi namo'stu te॥",
        meaning: "हे महामाये! हे श्रीपीठ पर विराजमान और समस्त देवताओं द्वारा पूजित देवी! शंख, चक्र और गदा धारण करने वाली भगवती महालक्ष्मी! आपको कोटि-कोटि नमस्कार है।",
      },
      {
        verseNum: 2,
        sanskrit: "नमस्ते गरुडारूढे कोलासुरभयङ्करि।\nसर्वपापहरे देवि महालक्ष्मि नमोऽस्तु ते॥",
        transliteration: "Namaste garuḍārūḍhe kolāsurabhayaṅkari। Sarvapāpahare devi mahālakṣmi namo'stu te॥",
        meaning: "गरुड़ पर आरूढ़ होकर कोलासुर नामक असुर का संहार करने वाली और भक्तों के समस्त पापों को हरने वाली हे देवी महालक्ष्मी! आपको मेरा सादर प्रणाम है।",
      },
    ],
  },
  {
    id: "st3",
    slug: "aditya-hridaya-stotra",
    title: "आदित्य हृदय स्तोत्रम् (Aditya Hridaya Stotra)",
    deity: "भगवान सूर्य देव",
    composer: "महर्षि अगस्त्य",
    scriptureSource: "वाल्मीकि रामायण (युद्ध काण्ड, सर्ग 105)",
    significance: "युद्धभूमि में रावण वध से पूर्व महर्षि अगस्त्य ने भगवान श्री राम को यह परम गोपनीय एवं सूर्य स्तुति स्तोत्र प्रदान किया था। यह विजय, आरोग्य एवं तेजस्विता प्रदान करता है।",
    phalaShruti: "जो व्यक्ति संकट, विपत्ति अथवा संग्राम के समय इसका पाठ करता है, वह कभी पराजित नहीं होता और सब प्रकार के संकटों से पार पा जाता है।",
    verses: [
      {
        verseNum: 1,
        sanskrit: "ततो युद्धपरिश्रान्तं समरे चिन्तया स्थितम्।\nरावणं चाग्रतो दृष्ट्वा युद्धाय समुपस्थितम्॥\nदैवतैश्च समागम्य द्रष्टुमभ्यागतो रणम्।\nउपागम्याब्रवीद्राममगस्त्यो भगवान् ऋषिः॥",
        transliteration: "Tato yuddhaparikrāntaṁ samare cintayā sthitam। Rāvaṇaṁ cāgrato dṛṣṭvā yuddhāya samupasthitam॥ Daivataiśca samāgamya draṣṭumabhyāgato raṇam। Upāgamyābravīdrāmamagastyo bhagavān ṛṣiḥ॥",
        meaning: "युद्ध से थके हुए और चिंता में खड़े भगवान श्री राम को देखकर, तथा रावण को पुनः युद्ध के लिए उपस्थित देखकर, देवताओं के साथ युद्ध देखने आए परम तेजस्वी भगवान अगस्त्य ऋषि ने श्री राम के पास आकर कहा।",
      },
      {
        verseNum: 2,
        sanskrit: "राम राम महाबाहो शृणु गुह्यं सनातनम्।\nयेन सर्वानरीन् वत्स समरे विजयिष्यसि॥",
        transliteration: "Rāma rāma mahābāho śṛṇu guhyaṁ sanātanam। Yena sarvān'arīn vatsa samare vijayiṣyasi॥",
        meaning: "हे महाबाहु राम! वह सनातन परम गोपनीय स्तोत्र सुनो, जिसके प्रभाव से तुम युद्ध में समस्त शत्रुओं पर विजय प्राप्त करोगे।",
      },
    ],
  },
];

// EDITORIAL AUTHORS
export interface AuthorItem {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  credentials: string;
  articlesCount: number;
}

// Authors. Only real, identifiable contributors may be listed here, with their consent.
// Earlier entries described invented scholars with invented degrees; they were removed on
// 18 Dec 2026 (see docs/website/CONTENT-SOURCE-AND-RIGHTS.md). Until named reviewers are
// confirmed by the owner, content is credited to the editorial team.
export const AUTHORS: AuthorItem[] = [
  {
    id: "editorial-team",
    slug: "bhaktinagari-editorial-team",
    name: "भक्तिनगरी संपादकीय टीम",
    role: "सामग्री संकलन एवं संपादन",
    bio: "भक्तिनगरी की सामग्री Code Crew Labs की संपादकीय टीम संकलित करती है। हर पाठ के साथ उसका स्रोत लिखा जाता है; जाँच की प्रक्रिया संपादकीय नीति में दी गई है।",
    credentials: "",
    articlesCount: 0,
  },
];

// EDITORIAL ARTICLES
export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  authorId: string;
  publishedDate: string;
  readingTimeMinutes: number;
  tags: string[];
  tableOfContents: { id: string; title: string }[];
  sources: string[];
}

export const ARTICLES: ArticleItem[] = [
  {
    id: "art1",
    slug: "12-jyotirlinga-itihas-parampara",
    title: "द्वादश ज्योतिर्लिंग: उत्पत्ति, पौराणिक इतिहास एवं आध्यात्मिक रहस्य",
    category: "मंदिर व तीर्थ",
    excerpt: "भारत के 12 पावन ज्योतिर्लिंगों का पौराणिक रहस्य, शिव महापुराण के प्रमाण और उनके दर्शन से प्राप्त होने वाले आत्मिक लाभों का प्रामाणिक विवेचन।",
    authorId: "editorial-team",
    publishedDate: "15 नवंबर 2026",
    readingTimeMinutes: 7,
    tags: ["ज्योतिर्लिंग", "भगवान शिव", "शिव महापुराण", "तीर्थ यात्रा"],
    tableOfContents: [
      { id: "origin", title: "ज्योतिर्लिंग की उत्पत्ति: अग्नि स्तम्भ का रहस्य" },
      { id: "names", title: "द्वादश ज्योतिर्लिंगों के पावन नाम एवं भौगोलिक स्थिति" },
      { id: "spiritual-benefits", title: "ज्योतिर्लिंग दर्शन का शास्त्रीय एवं आध्यात्मिक फल" },
    ],
    sources: [
      "शिव महापुराण (कोटिरुद्र संहिता, अध्याय 1-14)",
      "स्कन्द पुराण (काशी खण्ड एवं अवन्ती खण्ड)",
    ],
    content: `सनातन धर्म में देवाधिदेव महादेव के निराकार ज्योति स्वरूप की पूजा का सर्वोच्च स्थान है। 'ज्योतिर्लिंग' शब्द दो शब्दों से मिलकर बना है—'ज्योति' अर्थात परम प्रकाश और 'लिंग' अर्थात अनादि-अनंत का प्रतीक।

### 1. ज्योतिर्लिंग की उत्पत्ति: अग्नि स्तम्भ का रहस्य
शिव महापुराण की कोटिरुद्र संहिता के अनुसार, सृष्टि के आरंभ में जब ब्रह्मा और विष्णु जी के मध्य श्रेष्ठता को लेकर विवाद हुआ, तब उनके मध्य एक अनंत, अगाध और देदीप्यमान अग्नि स्तम्भ (ज्योतिर्लिंग) प्रकट हुआ। उस स्तम्भ के न आदि का पता चल सका और न ही अंत का। तब भगवान शिव ने अपने उस परम प्रकाशमान स्वरूप से प्रकट होकर दोनों देवों को शांत किया। उसी परब्रह्म ज्योति के 12 पावन अंश पृथ्वी पर ज्योतिर्लिंग के रूप में प्रतिष्ठित हुए।

### 2. द्वादश ज्योतिर्लिंगों के पावन नाम
शास्त्रों में द्वादश ज्योतिर्लिंगों के स्मरण का पावन श्लोक इस प्रकार है:
> सौराष्ट्रे सोमनाथं च श्रीशैले मल्लिकार्जुनम्।  
> उज्जयिन्यां महाकालमोङ्कारममलेश्वरम्॥  
> परल्यां वैद्यनाथं च डाकिन्यां भीमशङ्करम्।  
> सेतुबन्धे तु रामेशं नागेशं दारुकावने॥  
> वाराणस्यां तु विश्वेशं त्र्यम्बकं गौतमीतटे।  
> हिमालये तु केदारं घुश्मेशं च शिवालये॥

### 3. आध्यात्मिक महत्त्व
इन 12 ज्योतिर्लिंगों के दर्शन से साधक के अंतःकरण का अज्ञान दूर होता है और जीवन में सत्य, शांति एवं मोक्ष का मार्ग प्रशस्त होता है।`,
  },
  {
    id: "art2",
    slug: "gita-karma-yoga-modern-life",
    title: "श्रीमद्भगवद्गीता का निष्काम कर्मयोग: आधुनिक तनाव का शाश्वत समाधान",
    category: "सनातन दर्शन",
    excerpt: "प्रतिस्पर्धा और मानसिक तनाव के युग में भगवान श्री कृष्ण का 'कर्मण्येवाधिकारस्ते' का सिद्धांत कैसे संतुलित और आनंदमय जीवन का मार्ग दिखाता है।",
    authorId: "editorial-team",
    publishedDate: "12 नवंबर 2026",
    readingTimeMinutes: 6,
    tags: ["भगवद्गीता", "कर्मयोग", "श्री कृष्ण", "मानसिक शांति"],
    tableOfContents: [
      { id: "verse-meaning", title: "श्लोक का वास्तविक मर्म: कर्म बनाम फल" },
      { id: "modern-context", title: "आधुनिक जीवन में निष्काम कर्म का क्रियान्वयन" },
      { id: "stress-free", title: "अनासक्ति से मिलने वाली मानसिक स्वाधीनता" },
    ],
    sources: [
      "श्रीमद्भगवद्गीता (अध्याय 2, श्लोक 47-50)",
      "श्रीमद्भगवद्गीता शांकरभाष्य",
    ],
    content: `आज की भागदौड़ भरी जिंदगी में तनाव, अवसाद और अनिश्चितता सबसे बड़ी चुनौतियां हैं। 5000 वर्ष पूर्व कुरुक्षेत्र के युद्धक्षेत्र में अर्जुन भी इसी विषाद से ग्रस्त थे। भगवान श्री कृष्ण ने उन्हें कर्मयोग का वह अमृत प्रदान किया जो आज भी उतना ही प्रासंगिक है।

### 1. कर्मण्येवाधिकारस्ते का वास्तविक अर्थ
'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन'—इस श्लोक का अर्थ यह नहीं है कि हमें परिणाम की चिंता किए बिना लापरवाह हो जाना चाहिए। इसका वास्तविक अर्थ है कि मनुष्य का नियंत्रण केवल अपनी ऊर्जा, निष्ठा और वर्तमान कर्म पर है; भविष्य के परिणाम पर नहीं।

### 2. आधुनिक परिप्रेक्ष्य में महत्व
जब हम परिणाम (प्रमोशन, लाभ, परीक्षा परिणाम) से अपनी पहचान को जोड़ लेते हैं, तो भय और निराशा जन्म लेती है। जब हम अपना 100% कर्म को समर्पित करते हैं और परिणाम को ईश्वर पर छोड़ते हैं, तो कार्य उत्कृष्टता को प्राप्त होता है और चित्त सदा शांत रहता है।`,
  },
  {
    id: "art3",
    slug: "mandir-ghanti-shankh-dhwani-vigyan",
    title: "मंदिर में घंटी और शंख नाद: आध्यात्मिक महत्व एवं भौतिक ध्वनिकी विज्ञान",
    category: "वैदिक विज्ञान",
    excerpt: "पूजा और आरती के समय बजने वाली पीतल की घंटी और दक्षिणावर्ती शंख के 136.1 Hz से 2000 Hz आवृत्ति कम्पन, चक्र शोधन और सकारात्मक ऊर्जा का वैज्ञानिक अध्ययन।",
    authorId: "editorial-team",
    publishedDate: "14 नवंबर 2026",
    readingTimeMinutes: 5,
    tags: ["मंदिर घंटी", "शंख नाद", "नाद योग", "ध्वनिकी"],
    tableOfContents: [
      { id: "bell-acoustics", title: "पंचधातु घंटी के 5 प्राकृतिक ओवरटोन" },
      { id: "shankh-frequencies", title: "शंख नाद के चक्र-शोधक कम्पन" },
      { id: "scientific-benefits", title: "मस्तिष्क तरंगों और वातावरण पर प्रभाव" },
    ],
    sources: [
      "नाद बिंदु उपनिषद्",
      "संगीत रत्नाकर (सारंगदेव)",
    ],
    content: `भारतीय सनातन परंपरा में देव-आराधना केवल एक भावनात्मक कृत्य नहीं, अपितु उच्चस्तरीय ध्वनि-विज्ञान (Acoustic Science) पर आधारित एक सुदृढ़ साधना पद्धति है। जब हम मंदिर में प्रवेश करते हुए घंटा-नाद करते हैं या पूजा के अंत में शंख ध्वनि करते हैं, तो उस समय उत्पन्न होने वाली ध्वनि तरंगें केवल वातावरण को ही पवित्र नहीं करतीं, बल्कि मानव मस्तिष्क के दोनों गोलार्धों को तुरंत संतुलित कर देती हैं।`,
  },
  {
    id: "art4",
    slug: "chatur-vedas-sanatan-mool-darshan",
    title: "चतुर्वेद परिचय: सनातन ज्ञान, ऋचाएं और वैदिक जीवन दृष्टि",
    category: "धर्म ग्रंथ",
    excerpt: "ऋग्वेद, यजुर्वेद, सामवेद एवं अथर्ववेद की संरचना, शाखाएं, प्रमुख सूक्त और मानव जीवन के चतुर्विध पुरुषार्थ (धर्म, अर्थ, काम, मोक्ष) का आधारभूत विश्लेषण।",
    authorId: "editorial-team",
    publishedDate: "15 नवंबर 2026",
    readingTimeMinutes: 8,
    tags: ["वेद", "ऋग्वेद", "सामवेद", "सनातन धर्म"],
    tableOfContents: [
      { id: "vedas-origin", title: "अपौरुषेय वेद: अनादि ईश्वरीय ज्ञान" },
      { id: "four-samhitas", title: "चार वेदों की विषय वस्तु एवं वैशिष्ट्य" },
      { id: "contemporary-relevance", title: "वैदिक ऋचाओं की समकालीन प्रासंगिकता" },
    ],
    sources: [
      "निरुक्त (यास्क)",
      "तैत्तिरीय संहिता",
    ],
    content: `वेद सनातन धर्म के सर्वोपरि, अकाट्य एवं परम प्रमाण धर्मग्रंथ हैं। 'विद्' धातु से निष्पन्न 'वेद' शब्द का शाब्दिक अर्थ है—'ज्ञान'। सनातन मान्यता के अनुसार वेद किसी व्यक्ति विशेष द्वारा रचित ग्रंथ नहीं हैं, अपितु सृष्टि के आदि में परमात्मा द्वारा ऋषियों के अंतःकरण में प्रकट हुआ अपौरुषेय सत्य है।`,
  },
  {
    id: "art5",
    slug: "mahamrityunjaya-mantra-sadhana-vidhi",
    title: "महामृत्युंजय महामंत्र: जप विधि, शुद्ध उच्चारण एवं आरोग्य फल",
    category: "मंत्र साधना",
    excerpt: "ऋग्वेद के सातवें मण्डल का त्र्यम्बक मंत्र: महर्षि वशिष्ठ और मार्कण्डेय द्वारा अनुभूत अकाल मृत्यु निवारक और संजीवनी ऊर्जा प्रदाता विधान।",
    authorId: "editorial-team",
    publishedDate: "16 नवंबर 2026",
    readingTimeMinutes: 6,
    tags: ["महामृत्युंजय", "भगवान शिव", "मंत्र जप", "आरोग्य"],
    tableOfContents: [
      { id: "mantra-origin", title: "ऋषि मार्कण्डेय और संजीवनी मंत्र की उत्पत्ति" },
      { id: "pronunciation", title: "शब्द-दर-शब्द शुद्ध उच्चारण एवं बीज अर्थ" },
      { id: "daily-sadhana", title: "दैनिक रुद्राक्ष माला जप का शास्त्रोक्त नियम" },
    ],
    sources: [
      "ऋग्वेद (7.59.12)",
      "शुक्ल यजुर्वेद (3.60)",
    ],
    content: `महामृत्युंजय मंत्र को वेदों का प्राण और भगवान आशुतोष शिव का परम संजीवनी मंत्र माना जाता है। इस मंत्र का जप न केवल शारीरिक रोगों और अकाल मृत्यु के भय से मुक्ति दिलाता है, अपितु साधक की चेतना को अमृतत्व और मोक्ष की ओर अग्रसर करता है।`,
  },
  {
    id: "art6",
    slug: "nirjala-ekadashi-mahatmya-aur-niyam",
    title: "निर्जला एकादशी महाव्रत: महत्व, फलाहार नियम एवं जल घट दान विधान",
    category: "त्योहार व व्रत",
    excerpt: "वर्ष की चौबीस एकादशियों का संपूर्ण फल प्रदान करने वाली भीमसेनी एकादशी: निर्जल उपवास, तुलसी दल पूजन और ग्रीष्म ऋतु में शीतलता प्रदान करने वाले दान का विधान।",
    authorId: "editorial-team",
    publishedDate: "17 नवंबर 2026",
    readingTimeMinutes: 5,
    tags: ["एकादशी", "निर्जला एकादशी", "व्रत", "भगवान विष्णु"],
    tableOfContents: [
      { id: "significance", title: "भीमसेनी एकादशी की पौराणिक कथा" },
      { id: "vrat-rules", title: "सूर्योदय से अगले दिन पारण तक के नियम" },
      { id: "daan-vidhi", title: "जल कलश, पंखा एवं ऋतु फल दान का महत्व" },
    ],
    sources: [
      "पद्म पुराण (उत्तराखण्ड, एकादशी महात्म्य)",
      "विष्णुधर्मोत्तर पुराण",
    ],
    content: `ज्येष्ठ शुक्ल पक्ष की एकादशी को 'निर्जला एकादशी' कहा जाता है। महाभारत काल में जब पांडु पुत्र भीमसेन ने महर्षि वेदव्यास से निवेदन किया कि वे अधिक क्षुधा के कारण प्रत्येक मास की दोनों एकादशियों का उपवास नहीं रख सकते, तब व्यास जी ने उन्हें केवल ज्येष्ठ मास की निर्जला एकादशी का पूर्ण व्रत रखने का उपदेश दिया।`,
  },
];

// SANATAN ENCYCLOPEDIA DATABASE
export interface EncyclopediaEntry {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  sourceScriptures: string[];
  keyAttributes: Record<string, string>;
  relatedSlugs: string[];
}

export const ENCYCLOPEDIA_ENTRIES: EncyclopediaEntry[] = [
  {
    id: "enc-jyotirlinga",
    slug: "dwadash-jyotirlinga",
    title: "द्वादश ज्योतिर्लिंग (12 Holy Jyotirlingas)",
    category: "तीर्थ एवं मंदिर",
    summary: "भारत भूमि पर स्थित भगवान शिव के 12 स्वयंभू प्रकाशमय ज्योतिर्लिंग तीर्थ जो मोक्ष एवं भक्ति के परम केंद्र हैं।",
    content: "द्वादश ज्योतिर्लिंग भगवान शिव के साक्षात ज्योति स्वरूप हैं। इनमें सोमनाथ (गुजरात), मल्लिकार्जुन (आंध्र प्रदेश), महाकालेश्वर (उज्जैन), ओंकारेश्वर (मध्य प्रदेश), केदारनाथ (उत्तराखंड), भीमाशंकर (महाराष्ट्र), काशी विश्वनाथ (वाराणसी), त्र्यंबकेश्वर (नासिक), वैद्यनाथ (झारखंड), नागेश्वर (गुजरात), रामेश्वरम (तमिलनाडु) और घृष्णेश्वर (महाराष्ट्र) सम्मिलित हैं।",
    sourceScriptures: ["शिव महापुराण", "स्कन्द पुराण", "पद्म पुराण"],
    keyAttributes: {
      "संख्या": "12",
      "इष्टदेव": "भगवान शिव (सदाशिव)",
      "प्रथम ज्योतिर्लिंग": "श्री सोमनाथ (गुजरात)",
      "सर्वाधिक ऊंचाई पर": "श्री केदारनाथ (3,583 मीटर)",
    },
    relatedSlugs: ["shri-kashi-vishwanath-varanasi", "shri-somnath-jyotirlinga-gujarat"],
  },
  {
    id: "enc-shaktipeeth",
    slug: "51-shaktipeeth",
    title: "51 शक्तिपीठ (51 Sacred Shakti Peethas)",
    category: "तीर्थ एवं मंदिर",
    summary: "दक्ष यज्ञ के उपरांत माता सती के दिव्य अंगों और आभूषणों के गिरने से पवित्र हुए 51 परम पावन देवी धाम।",
    content: "शिव चरित्र एवं कालिका पुराण के अनुसार जब भगवान शिव सती के भस्म शरीर को लेकर तांडव कर रहे थे, तब भगवान विष्णु ने सुदर्शन चक्र से उनके शरीर के 51 अंग विभक्त किए। जहाँ-जहाँ वे अंग गिरे, वहाँ एक शक्ति और एक भैरव प्रतिष्ठित हुए। कामाख्या (असम), कालीघाट (कोलकाता), ज्वाला जी (हिमाचल), और विशालाक्षी (वाराणसी) प्रमुख शक्तिपीठ हैं।",
    sourceScriptures: ["देवी भागवत महापुराण", "कालिका पुराण", "शिव महापुराण"],
    keyAttributes: {
      "संख्या": "51 (कुछ परंपराओं में 108)",
      "अधिष्ठात्री": "आद्यशक्ति जगदम्बा / सती",
      "संरक्षक": "कालभैरव",
    },
    relatedSlugs: ["mahashivratri", "chaitra-navratri"],
  },
  {
    id: "enc-vedas",
    slug: "chatur-vedas",
    title: "चार वेद (The Four Vedas)",
    category: "धर्मग्रंथ एवं दर्शन",
    summary: "सनातन धर्म के अपौरुषेय, अनादि एवं सर्वोच्च ज्ञान स्तंभ: ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद।",
    content: "वेद सनातन धर्म के आधारभूत ग्रंथ हैं। महर्षि वेदव्यास ने अनादि ज्ञान को चार संहिताओं में संकलित किया: 1. ऋग्वेद (स्तुति और ज्ञान मंत्र), 2. यजुर्वेद (यज्ञ और कर्मकांड), 3. सामवेद (गान एवं संगीत का मूल स्रोत), 4. अथर्ववेद (दैनिक जीवन, आयुर्वेद और विज्ञान)। वेदों के चार भाग होते हैं: संहिता, ब्राह्मण, आरण्यक और उपनिषद्।",
    sourceScriptures: ["ऋग्वेद", "यजुर्वेद", "सामवेद", "अथर्ववेद"],
    keyAttributes: {
      "कुल संख्या": "4 वेद",
      "महावाक्य": "प्रज्ञानं ब्रह्म, अहं ब्रह्मास्मि, तत्त्वमसि, अयमात्मा ब्रह्म",
      "संकलनकर्ता": "महर्षि कृष्णद्वैपायन वेदव्यास",
    },
    relatedSlugs: ["bhagavad-gita", "gayatri-mantra"],
  },
  {
    id: "enc-four-yugas",
    slug: "char-yuga",
    title: "चार युग (Four Yugas: Satya, Treta, Dvapara, Kali)",
    category: "वैदिक कालगणना",
    summary: "वैदिक ब्रह्मांड विज्ञान के अनुसार सृष्टि चक्र के चार युग: सत्ययुग, त्रेतायुग, द्वापरयुग एवं कलियुग।",
    content: "सनातन कालगणना के अनुसार एक महायुग में 43,20,000 मानव वर्ष होते हैं, जो चार युगों में विभक्त हैं: 1. सत्ययुग (17,28,000 वर्ष, धर्म के 4 चरण), 2. त्रेतायुग (12,96,000 वर्ष, श्रीराम अवतार), 3. द्वापरयुग (8,64,000 वर्ष, श्रीकृष्ण अवतार), 4. कलियुग (4,32,000 वर्ष, नाम संकीर्तन प्रधान)।",
    sourceScriptures: ["सूर्य सिद्धांत", "विष्णु पुराण", "श्रीमद्भागवत"],
    keyAttributes: {
      "वर्तमान युग": "कलियुग (प्रथम चरण)",
      "कलियुग का साधन": "हरि नाम संकीर्तन एवं जप",
      "महायुग अवधि": "43 लाख 20 हजार वर्ष",
    },
    relatedSlugs: ["dwadash-jyotirlinga"],
  },
  {
    id: "enc-sapta-puri",
    slug: "sapta-mokshadayini-puri",
    title: "सप्त मोक्षदायिनी पुरी (Seven Sacred Moksha Cities)",
    category: "तीर्थ एवं मंदिर",
    summary: "सनातन परंपरा के वे सात परम पावन नगर जहाँ वास अथवा दर्शन से मोक्ष की प्राप्ति मानी जाती है।",
    content: "शास्त्रों में वर्णित सात मोक्षदायिका पुरियां हैं:\n'अयोध्या मथुरा माया काशी काञ्ची ह्यवन्तिका। पुरी द्वारावती चैव सप्तैता मोक्षदायिकाः॥'\nअर्थात अयोध्या, मथुरा, हरिद्वार (माया), काशी (वाराणसी), कांचीपुरम, उज्जैन (अवन्तिका) और द्वारका।",
    sourceScriptures: ["गरुड़ पुराण", "स्कन्द पुराण"],
    keyAttributes: {
      "पुरियां": "अयोध्या, मथुरा, हरिद्वार, काशी, कांची, उज्जैन, द्वारका",
      "धार्मिक फल": "परम मोक्ष एवं जन्म-मरण चक्र से मुक्ति",
    },
    relatedSlugs: ["shri-kashi-vishwanath-varanasi"],
  },
];

// BHAKTI STATUS STUDIO QUOTE LIBRARY
export interface StatusQuote {
  id: string;
  deity: string;
  source: string;
  sanskrit?: string;
  hindi: string;
  category: "gita" | "shiva" | "krishna" | "ram" | "hanuman" | "morning" | "blessings";
}

export const STATUS_QUOTES: StatusQuote[] = [
  {
    id: "sq-1",
    deity: "श्री कृष्ण",
    source: "श्रीमद्भगवद्गीता 2.47",
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
    hindi: "तुम्हारा अधिकार केवल कर्म पर है, फल की चिंता परमात्मा पर छोड़ दो।",
    category: "gita",
  },
  {
    id: "sq-2",
    deity: "भगवान शिव",
    source: "शिव ताण्डव स्तोत्र",
    sanskrit: "जटाटवीगलज्जलप्रवाहपावितस्थले...",
    hindi: "सत्य ही शिव है और शिव ही सुंदर है। हर हर महादेव!",
    category: "shiva",
  },
  {
    id: "sq-3",
    deity: "श्री राम",
    source: "रामचरितमानस",
    sanskrit: "राम नाम कलि कामतरु राम भगति सुरधेनु।",
    hindi: "कलियुग में केवल राम नाम ही समस्त मनोरथों को पूर्ण करने वाला कल्पवृक्ष है।",
    category: "ram",
  },
  {
    id: "sq-4",
    deity: "हनुमान जी",
    source: "हनुमान चालीसा",
    sanskrit: "संकट कटै मिटै सब पीरा। जो सुमिरै हनुमत बलबीरा॥",
    hindi: "जो वीर हनुमान जी का स्मरण करता है, उसके सब संकट और पीड़ा दूर हो जाती है।",
    category: "hanuman",
  },
  {
    id: "sq-5",
    deity: "सनातन प्रभात",
    source: "वैदिक प्रभात वंदना",
    sanskrit: "कराग्रे वसते लक्ष्मीः करमध्ये सरस्वती। करमूले तु गोविन्दः प्रभाते करदर्शनम्॥",
    hindi: "आपका आज का दिन मंगलमय, भक्तिमय और सकारात्मक ऊर्जा से परिपूर्ण हो। सुप्रभात!",
    category: "morning",
  },
  {
    id: "sq-6",
    deity: "श्री कृष्ण",
    source: "श्रीमद्भगवद्गीता 18.66",
    sanskrit: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज। अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः॥",
    hindi: "सब चिंताओं को त्यागकर मेरी शरण में आओ, मैं तुम्हारा उद्धार करूँगा। शोक मत करो।",
    category: "krishna",
  },
];
