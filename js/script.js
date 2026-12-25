"use strict";

const BUSINESS = Object.freeze({
  phone: "7091083243",
  whatsapp: "917091083243",
  rates: [
    { key: "iron", name: "Iron", hindi: "लोहा", price: 25, icon: "▦" },
    { key: "copper", name: "Copper", hindi: "तांबा", price: 650, icon: "◉" },
    { key: "aluminium", name: "Aluminium", hindi: "एल्युमिनियम", price: 120, icon: "⬡" },
    { key: "brass", name: "Brass", hindi: "पीतल", price: 400, icon: "◈" },
    { key: "plastic", name: "Plastic", hindi: "प्लास्टिक", price: 10, icon: "♧" },
    { key: "newspaper", name: "Newspaper", hindi: "अखबार", price: 12, icon: "▤" },
    { key: "cardboard", name: "Cardboard", hindi: "गत्ता", price: 8, icon: "▧" }
  ]
});

const translations = {
  en: {
    skipLink: "Skip to content", menuOpen: "Open navigation menu", menuClose: "Close navigation menu",
    mainNavigation: "Main navigation", navHome: "Home", navRates: "Scrap Rates", navHow: "How It Works",
    navAbout: "About Us", navContact: "Contact Us", callNow: "Call Now",
    heroEyebrow: "YOUR LOCAL SCRAP COLLECTION TEAM", heroTitle: "Sell Your Scrap<br><span>at the Best Price</span>",
    heroDescription: "Sell your old newspapers, iron, copper, aluminium, plastic, and other scrap materials. Our team visits your doorstep, weighs your scrap, and pays you according to its weight.",
    requestPickup: "Request Pickup", doorstepPoint: "Doorstep collection", weighingPoint: "Transparent weighing",
    localPoint: "Serving Buxar", reuseTitle: "Give scrap a new life",
    reuseDescription: "Responsible collection, close to home", heroImageAlt: "Illustration of a neighborhood scrap collection with a worker, recyclable materials, and a collection vehicle",
    ratesEyebrow: "CLEAR, UPFRONT ESTIMATES", ratesTitle: "Our Scrap Buying Rates",
    ratesIntro: "A simple guide to sample prices for common household scrap.", sampleRates: "Sample Rates",
    sampleNotice: "— illustrative only, not verified business prices. Please confirm current rates when booking.",
    sampleTag: "Sample", perKg: "/ kg", rateDisclaimer: "Final prices may vary depending on material quality, actual weight, and current buying rates.",
    processEyebrow: "SIMPLE FROM START TO FINISH", processTitle: "How It Works",
    processIntro: "A straightforward way to clear out scrap at home.", step1Title: "Check Scrap Rates",
    step1Text: "Browse the sample rates and call us to confirm the applicable price for your materials.",
    step2Title: "Request Pickup", step2Text: "Call us or send your name, mobile number, and pickup location through WhatsApp.",
    step3Title: "Doorstep Collection", step3Text: "Our team visits your home and weighs the scrap materials with you present.",
    step4Title: "Receive Payment", step4Text: "Payment is based on the actual weight and the applicable rate agreed for the material.",
    pickupEyebrow: "LET'S GET YOUR PICKUP STARTED", pickupTitle: "Scrap ready to go?",
    pickupDescription: "Share your contact details and location. We'll open a WhatsApp message addressed to our team so you can review it and send your request.",
    pickupBenefit1: "No account or app form to sign up for", pickupBenefit2: "Review the message before you send it",
    pickupBenefit3: "Our team will contact you to arrange pickup", preferCall: "Prefer to call?",
    formTitle: "Request a Pickup", formSubtitle: "Fill in your details to continue on WhatsApp.",
    nameLabel: "Customer Name", namePlaceholder: "Enter your name", mobileLabel: "Mobile Number",
    mobilePlaceholder: "10-digit mobile number", mobileHint: "Enter a 10-digit Indian mobile number.",
    addressLabel: "Complete Pickup Address / Location", addressPlaceholder: "House / street, area, landmark, Buxar",
    sendRequest: "Send Pickup Request on WhatsApp",
    whatsappInstruction: "WhatsApp will open with your message. Please review it and press Send there to submit your request.",
    privacyNote: "Your details are used only to prepare this WhatsApp request and are not saved on this website.",
    nameError: "Please enter your name.", mobileRequired: "Please enter your mobile number.",
    mobileError: "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
    addressError: "Please enter your complete pickup address.", whatsappFallback: "If WhatsApp did not open, use the WhatsApp button below or call us.",
    aboutEyebrow: "A LOCAL BUSINESS, HERE TO HELP", aboutTitle: "About Om Sai Kabadi Bazar",
    aboutText: "Om Sai Kabadi Bazar is a local scrap-buying business serving customers in Buxar, Bihar. We help make selling household scrap convenient with doorstep collection and clear, in-person weighing.",
    aboutText2: "From newspapers and cardboard to metal and plastic, our team collects materials for responsible scrap handling. Payment is based on actual weight and applicable rates.",
    localBusiness: "Your local<br>scrap partner", aboutFeature1: "Doorstep scrap collection",
    aboutFeature2: "Transparent weighing", aboutFeature3: "Payment based on weight",
    aboutFeature4: "Convenient pickup requests", bookPickup: "Book a pickup",
    contactEyebrow: "WE'RE RIGHT HERE IN BUXAR", contactTitle: "Get in touch",
    contactIntro: "Questions about pickup or current rates? Contact our team.", ownerLabel: "Owner",
    phoneLabel: "Phone", addressContactLabel: "Address",
    businessAddress: "NH 922, Near Saraswati Vidya Mandir School, Ahirauli, Buxar, Bihar",
    chatWhatsApp: "Chat on WhatsApp", footerDescription: "Doorstep scrap collection in Buxar, Bihar. Convenient pickup, transparent weighing, and payment based on applicable rates.",
    quickLinks: "Quick Links", contactUs: "Contact Us", copyright: "All rights reserved.",
    backToTop: "Back to top ↑", floatingWhatsAppLabel: "Chat with Om Sai Kabadi Bazar on WhatsApp"
  },
  hi: {
    skipLink: "मुख्य सामग्री पर जाएं", menuOpen: "नेविगेशन मेनू खोलें", menuClose: "नेविगेशन मेनू बंद करें",
    mainNavigation: "मुख्य नेविगेशन", navHome: "होम", navRates: "कबाड़ का भाव", navHow: "कैसे काम करता है",
    navAbout: "हमारे बारे में", navContact: "संपर्क करें", callNow: "अभी कॉल करें",
    heroEyebrow: "आपकी स्थानीय कबाड़ संग्रह टीम", heroTitle: "अपना कबाड़ बेचें<br><span>बेहतर दाम पर</span>",
    heroDescription: "पुराने अखबार, लोहा, तांबा, एल्युमिनियम, प्लास्टिक और अन्य कबाड़ बेचें। हमारी टीम आपके घर आकर कबाड़ तौलेगी और वजन के अनुसार भुगतान करेगी।",
    requestPickup: "पिकअप बुक करें", doorstepPoint: "घर से कबाड़ संग्रह", weighingPoint: "पारदर्शी तौल",
    localPoint: "बक्सर में सेवा", reuseTitle: "कबाड़ को नया जीवन दें",
    reuseDescription: "आपके घर के पास जिम्मेदार संग्रह", heroImageAlt: "स्थानीय कबाड़ संग्रह का चित्र, जिसमें कर्मचारी, पुनर्चक्रण योग्य सामग्री और संग्रह वाहन हैं",
    ratesEyebrow: "स्पष्ट और शुरुआती अनुमान", ratesTitle: "हमारे कबाड़ खरीदने के भाव",
    ratesIntro: "घर के सामान्य कबाड़ के नमूना भाव की सरल सूची।", sampleRates: "नमूना भाव",
    sampleNotice: "— केवल उदाहरण, व्यवसाय के सत्यापित भाव नहीं। बुकिंग के समय वर्तमान भाव की पुष्टि करें।",
    sampleTag: "नमूना", perKg: "/ किलो", rateDisclaimer: "अंतिम भाव सामग्री की गुणवत्ता, वास्तविक वजन और वर्तमान खरीद दरों के अनुसार बदल सकते हैं।",
    processEyebrow: "शुरू से अंत तक आसान", processTitle: "कैसे काम करता है",
    processIntro: "घर का कबाड़ बेचने का आसान तरीका।", step1Title: "कबाड़ का भाव देखें",
    step1Text: "नमूना भाव देखें और अपनी सामग्री की लागू दर पूछने के लिए हमें कॉल करें।",
    step2Title: "पिकअप बुक करें", step2Text: "हमें कॉल करें या अपना नाम, मोबाइल नंबर और पिकअप का पता WhatsApp पर भेजें।",
    step3Title: "घर से संग्रह", step3Text: "हमारी टीम आपके घर आकर आपकी मौजूदगी में कबाड़ तौलेगी।",
    step4Title: "भुगतान पाएं", step4Text: "भुगतान वास्तविक वजन और सामग्री के लिए तय लागू दर के अनुसार होगा।",
    pickupEyebrow: "अपना पिकअप अनुरोध शुरू करें", pickupTitle: "कबाड़ बेचने के लिए तैयार?",
    pickupDescription: "अपना संपर्क विवरण और पता दें। हमारी टीम के लिए WhatsApp संदेश खुलेगा, जिसे देखकर आप अपना अनुरोध भेज सकते हैं।",
    pickupBenefit1: "खाता बनाने या ऐप फॉर्म भरने की जरूरत नहीं", pickupBenefit2: "भेजने से पहले संदेश की जांच करें",
    pickupBenefit3: "पिकअप तय करने के लिए हमारी टीम आपसे संपर्क करेगी", preferCall: "कॉल करना चाहेंगे?",
    formTitle: "पिकअप का अनुरोध", formSubtitle: "WhatsApp पर आगे बढ़ने के लिए अपना विवरण भरें।",
    nameLabel: "ग्राहक का नाम", namePlaceholder: "अपना नाम लिखें", mobileLabel: "मोबाइल नंबर",
    mobilePlaceholder: "10 अंकों का मोबाइल नंबर", mobileHint: "10 अंकों का भारतीय मोबाइल नंबर लिखें।",
    addressLabel: "पूरा पिकअप पता / स्थान", addressPlaceholder: "मकान / सड़क, इलाका, पहचान की जगह, बक्सर",
    sendRequest: "WhatsApp पर पिकअप अनुरोध भेजें",
    whatsappInstruction: "आपके संदेश के साथ WhatsApp खुलेगा। अनुरोध भेजने के लिए वहां संदेश देखकर Send दबाएं।",
    privacyNote: "आपकी जानकारी केवल यह WhatsApp अनुरोध तैयार करने के लिए उपयोग होती है और इस वेबसाइट पर सेव नहीं होती।",
    nameError: "कृपया अपना नाम लिखें।", mobileRequired: "कृपया अपना मोबाइल नंबर लिखें।",
    mobileError: "6, 7, 8 या 9 से शुरू होने वाला सही 10 अंकों का भारतीय मोबाइल नंबर लिखें।",
    addressError: "कृपया अपना पूरा पिकअप पता लिखें।", whatsappFallback: "यदि WhatsApp नहीं खुला, तो नीचे दिए WhatsApp बटन का उपयोग करें या हमें कॉल करें।",
    aboutEyebrow: "आपकी मदद के लिए स्थानीय व्यवसाय", aboutTitle: "ॐ साईं कबाड़ बाजार के बारे में",
    aboutText: "ॐ साईं कबाड़ बाजार बिहार के बक्सर में ग्राहकों को सेवा देने वाला स्थानीय कबाड़ खरीदने का व्यवसाय है। हम घर से कबाड़ संग्रह और सामने तौल की सुविधा देकर घरेलू कबाड़ बेचना आसान बनाते हैं।",
    aboutText2: "अखबार और गत्ते से लेकर धातु और प्लास्टिक तक, हमारी टीम सामग्री को जिम्मेदारी से संभालने के लिए एकत्र करती है। भुगतान वास्तविक वजन और लागू दरों के अनुसार होता है।",
    localBusiness: "आपका स्थानीय<br>कबाड़ साथी", aboutFeature1: "घर से कबाड़ संग्रह",
    aboutFeature2: "पारदर्शी तौल", aboutFeature3: "वजन के अनुसार भुगतान",
    aboutFeature4: "आसान पिकअप अनुरोध", bookPickup: "पिकअप बुक करें",
    contactEyebrow: "हम बक्सर में ही हैं", contactTitle: "संपर्क करें",
    contactIntro: "पिकअप या वर्तमान भाव के बारे में पूछना है? हमारी टीम से संपर्क करें।", ownerLabel: "मालिक",
    phoneLabel: "फोन", addressContactLabel: "पता",
    businessAddress: "NH 922, सरस्वती विद्या मंदिर स्कूल के पास, अहिरौली, बक्सर, बिहार",
    chatWhatsApp: "WhatsApp पर बात करें", footerDescription: "बक्सर, बिहार में घर से कबाड़ संग्रह। आसान पिकअप, पारदर्शी तौल और लागू दरों के अनुसार भुगतान।",
    quickLinks: "जरूरी लिंक", contactUs: "संपर्क करें", copyright: "सर्वाधिकार सुरक्षित।",
    backToTop: "ऊपर जाएं ↑", floatingWhatsAppLabel: "ॐ साईं कबाड़ बाजार से WhatsApp पर बात करें"
  }
};

const materialHindi = {
  iron: "लोहा", copper: "तांबा", aluminium: "एल्युमिनियम", brass: "पीतल",
  plastic: "प्लास्टिक", newspaper: "अखबार", cardboard: "गत्ता"
};
let currentLanguage = "en";

function renderRates() {
  const grid = document.getElementById("rates-grid");
  grid.innerHTML = BUSINESS.rates.map((material) => `
    <article class="rate-card">
      <div class="rate-card-top">
        <span class="material-icon" aria-hidden="true">${material.icon}</span>
        <span class="sample-tag">${translations[currentLanguage].sampleTag}</span>
      </div>
      <h3>${material.name}</h3>
      <p class="material-hindi" lang="hi">${materialHindi[material.key]}</p>
      <div class="material-price">₹${material.price}<small>${translations[currentLanguage].perKg}</small></div>
    </article>
  `).join("");
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = translations[language][element.dataset.i18n];
    if (translation !== undefined) element.innerHTML = translation;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const translation = translations[language][element.dataset.i18nPlaceholder];
    if (translation !== undefined) element.placeholder = translation;
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const translation = translations[language][element.dataset.i18nAriaLabel];
    if (translation !== undefined) element.setAttribute("aria-label", translation);
  });
  const toggle = document.getElementById("language-toggle");
  toggle.textContent = language === "en" ? "हिंदी" : "English";
  toggle.setAttribute("aria-label", language === "en" ? "हिंदी में बदलें" : "Switch to English");
  renderRates();
}

function validateField(field) {
  const value = field.value.trim();
  const error = document.getElementById(`${field.id.replace("customer-", "").replace("pickup-", "")}-error`);
  let message = "";
  if (field.name === "name" && value.length === 0) message = translations[currentLanguage].nameError;
  if (field.name === "mobile") {
    if (value.length === 0) message = translations[currentLanguage].mobileRequired;
    else if (!/^[6-9]\d{9}$/.test(value)) message = translations[currentLanguage].mobileError;
  }
  if (field.name === "address" && value.length === 0) message = translations[currentLanguage].addressError;
  field.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
  return !message;
}

function initPickupForm() {
  const form = document.getElementById("pickup-form");
  const fields = [...form.querySelectorAll("input, textarea")];
  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      fields.find((field) => field.getAttribute("aria-invalid") === "true").focus();
      return;
    }
    const [name, mobile, address] = fields.map((field) => field.value.trim());
    const message = [
      "New Scrap Pickup Request",
      "",
      `Customer Name: ${name}`,
      "",
      `Mobile Number: ${mobile}`,
      "",
      `Pickup Address: ${address}`,
      "",
      "Please contact me to arrange doorstep scrap collection."
    ].join("\n");
    const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
    const opened = window.open(whatsappUrl, "_blank");
    if (opened) opened.opener = null;
    else window.location.assign(whatsappUrl);
  });
}

function initNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-navigation");
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", translations[currentLanguage].menuOpen);
    navigation.classList.remove("is-open");
  };
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", translations[currentLanguage][isOpen ? "menuOpen" : "menuClose"]);
    navigation.classList.toggle("is-open", !isOpen);
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      closeMenu();
      menuButton.focus();
    }
  });
}

document.getElementById("language-toggle").addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "hi" : "en");
});
document.getElementById("current-year").textContent = String(new Date().getFullYear());
setLanguage("hi");
initPickupForm();
initNavigation();
