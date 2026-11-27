// ============================================================
// ✅ 1. Supabase Keys
// ============================================================
window.SUPABASE_CONFIG = window.SUPABASE_CONFIG || {
    url: "https://clgerrlyvzalyuygyuwq.supabase.co", 
    publishableKey: "sb_publishable_Vx77nw80H-fVcn4IlKfZAg_LU6lglix" 
};

/* ============================================================
   SMART KISAN SAATHI — script.js (v11 Final - Plant.id Integrated)
   ============================================================ */

/* ---------- 1. SAFE HELPERS ---------- */
function safeGetJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw);
    } catch (e) {
        console.warn("parse error:", key, e);
        return fallback;
    }
}

function safeSetJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn("save error:", key, e);
        showToast("Storage full or blocked", "error");
    }
}

function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

function formatINR(n) {
    return "₹" + Number(n || 0).toLocaleString("en-IN");
}

function formatDate(date) {
    if (!date) return "--";
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
        day: "numeric", month: "short", year: "numeric"
    });
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

/* ---------- 2. TOAST ---------- */
function showToast(message, type = "success") {
    const box = document.getElementById("toastContainer");
    if (!box) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = message;
    box.appendChild(el);
    setTimeout(() => {
        el.classList.add("hide");
        setTimeout(() => el.remove(), 300);
    }, 2800);
}

/* ---------- 3. i18n DICTIONARY ---------- */
const I18N = {
    en: {
        navDashboard: "🏠 Dashboard", navCrops: "🌱 My Crops", navExpenses: "💰 Expenses",
        navProfit: "📊 Profit Calculator", navWeather: "🌦️ Weather", navMandi: "📈 Mandi Rates",
        navAI: "🤖 AI Assistant", navReminders: "🔔 Reminders",
        navSettings: "⚙️ Settings", navProfile: "👨‍🌾 Profile",
        authTitle: "Farmer account",
        authSubtitle: "Sign in or create an account to save your profile, or continue as a guest.",
        authLoginTab: "Login", authSignupTab: "Create account",
        authContinueAsGuest: "Continue without an account",
        authLoginOrRegister: "Login / Register",
        authPhone: "Phone number", authPhoneOptional: "Phone number (optional)", authPassword: "Password",
        authName: "Full name", authDistrict: "District",
        authState: "State", authCountry: "Country",
        authLoginButton: "Login", authSignupButton: "Create account",
        authNoOtpNote: "Phone numbers are not verified by SMS. Use a strong password.",
        authPhoneFormat: "Enter a valid phone number for the selected country code.",
        authRequiredFields: "Please fill in your name, district, state, and country.",
        authConsent: "I agree to store my phone and profile details in the cloud.",
        authSignupNeedsSession: "Account created, but no session was returned. Disable phone confirmations in Supabase Auth settings.",
        authLoading: "Please wait...",
        authLogout: "Log out",
        authSetupError: "Cloud login is unavailable. Check the Supabase URL, publishable key, and connection.",
        authNetworkError: "Cannot reach Supabase. Check that the project URL is correct, the project is active, and your internet works.",
        authProfileSaved: "Cloud profile saved.",
        authLoginIdentifier: "Email",
        authEmail: "Email",
        authEmailHint: "Required for password reset",
        authForgotPassword: "Forgot password?",
        authForgotTitle: "Reset Password",
        authForgotSubtitle: "Enter your registered email — we'll send a reset link.",
        authSendResetLink: "Send Reset Link",
        authBackToLogin: "← Back to Login",
        authResetTitle: "Set New Password",
        authResetSubtitle: "Enter your new password below.",
        authNewPassword: "New Password",
        authConfirmPassword: "Confirm New Password",
        authUpdatePassword: "Update Password",
        authResetSent: "Reset link sent to your email. Check inbox & spam.",
        authPasswordUpdated: "Password updated! Please login.",
        authPasswordsDontMatch: "Passwords do not match.",
        authInvalidIdentifier: "Enter a valid email address.",
        authEmailRequired: "Email is required for password reset.",
        authAttemptsLeft: "❌ Wrong password! {n} attempt(s) left.",
        authTooManyAttempts: "❌ 3 wrong attempts! Please reset your password.",
        authEnterEmailToReset: "Enter your registered email and click Send Reset Link.",
        authPasswordChanged: "Password changed successfully ✅",
        welcome: "Welcome back to Smart Kisan Saathi",
        farmOverview: "🌾 Farm Overview",
        farmOverviewText: "Track your farming business at a glance.",
        addCrop: "+ Add Crop",
        totalCrops: "Total Crops", totalExpenses: "Total Expenses",
        expectedIncome: "Total Income", expectedProfit: "Net Profit",
        myCrops: "My Crops", myCropsText: "Your current crops", viewAll: "View All",
        todaysWeather: "Today's Weather", farmingConditions: "Farming conditions",
        humidity: "Humidity", wind: "Wind", rain: "Rain",
        quickActions: "Quick Actions", quickActionsText: "Manage your farm quickly",
        qaAddCrop: "Add Crop", qaAddExpense: "Add Expense",
        qaCalcProfit: "Calculate Profit", qaAskAI: "Ask AI Assistant",
        expensesTitle: "💰 Expenses & Income",
        expensesText: "Track your farm's money and calculate profit.",
        addTransaction: "+ Add Transaction", addTransactionTitle: "Add Transaction",
        transactionType: "Transaction Type", amountLabel: "Amount (₹)",
        categoryLabel: "Category", dateLabel: "Date",
        expense: "Expense", income: "Income",
        seeds: "Seeds", fertilizer: "Fertilizer", pesticides: "Pesticides",
        labour: "Labour", irrigation: "Irrigation", equipment: "Equipment",
        cropSale: "Crop Sale", other: "Other",
        saveTransaction: "Save Transaction", cancel: "Cancel",
        totalExpensesLabel: "Total Expenses", totalIncomeLabel: "Total Income",
        netProfitLabel: "Net Profit",
        recentTransactions: "Recent Transactions",
        recentTransactionsText: "Your farming financial activity",
        noTransactions: "No transactions yet.",
        expenseBreakdown: "Expense Breakdown",
        expenseBreakdownText: "Where your money goes.",
        cropsTitle: "🌾 My Crops",
        cropsText: "Manage your crops and farming activities.",
        addNewCrop: "+ Add New Crop", addNewCropTitle: "Add New Crop",
        cropNameLabel: "Crop Name", landAreaLabel: "Land Area (Acres)",
        sowingDateLabel: "Sowing Date", harvestDateLabel: "Expected Harvest Date",
        saveCropBtn: "Save Crop", cancelBtn: "Cancel",
        deleteBtn: "Delete", editBtn: "Edit",
        updateCropBtn: "Update Crop",
        weatherTitle: "🌦️ Weather & Farming Advice",
        weatherText: "Check weather conditions for better farming decisions.",
        refreshWeather: "🔄 Refresh", yourLocation: "📍 Your Location",
        liveWeather: "● Live Weather", feelsLike: "Feels like",
        humidityLbl: "Humidity", windSpeedLbl: "Wind Speed",
        rainChanceLbl: "Rain Chance", uvIndexLbl: "UV Index",
        todaysFarmingAdvice: "Today's Farming Advice",
        fiveDayForecast: "5-Day Forecast", forecastText: "Plan your farming activities.",
        mandiTitle: "📈 Mandi Rates",
        mandiText: "Live prices from Agmarknet — select state & district.",
        refreshRates: "🔄 Refresh Rates",
        searchCropPlaceholder: "Search crop or mandi, e.g. Wheat",
        todaysMandiPrices: "Today's Mandi Prices",
        comparePrices: "Live government data — verify with your local mandi.",
        sampleRates: "Loading...",
        thCrop: "Crop", thMandi: "Mandi", thState: "State",
        thMinPrice: "Min Price", thMaxPrice: "Max Price", thAverage: "Average",
        bestMarketTitle: "Best Market Recommendation",
        aiTitle: "🤖 AI Farming Assistant",
        aiText: "Get simple farming guidance for your crops.",
        aiReady: "● Assistant Ready", aiName: "Kisan AI Assistant",
        aiSubtitle: "Ask your farming question in simple language.",
        aiWelcome1: "Namaste! 👨‍🌾🌾",
        aiWelcome2: "Main Kisan AI Assistant hoon. Aap crop, fertilizer, irrigation, pests ya farming practices ke baare me mujhse pooch sakte hain.",
        sqFertilizer: "🌾 Wheat fertilizer", sqYellow: "🍃 Yellow leaves",
        sqIrrigation: "💧 Irrigation", sqPest: "🐛 Pest control",
        askPlaceholder: "Ask your farming question...", sendBtn: "Send",
        profileTitle: "👨‍🌾 Farmer Profile",
        profileText: "Manage your personal and farming information.",
        personalInfo: "Personal Information",
        personalInfoText: "Update your farming profile.",
        fullNameLbl: "Full Name", villageLbl: "Village",
        districtLbl: "District", stateLbl: "State",
        saveProfileBtn: "Save Profile", profileBadge: "👨‍🌾 Farmer",
        remindersTitle: "🔔 Farming Reminders",
        remindersText: "Never miss an important farming activity.",
        addReminder: "+ Add Reminder", addReminderTitle: "Add Farming Reminder",
        taskLbl: "Task", cropLbl: "Crop", dateLbl: "Date", timeLbl: "Time",
        saveReminderBtn: "Save Reminder", cancelReminderBtn: "Cancel",
        totalRemindersLbl: "Total Reminders",
        pendingLbl: "Pending", completedLbl: "Completed",
        yourReminders: "Your Farming Reminders",
        yourRemindersText: "Keep track of important farming tasks.",
        noReminders: "No reminders yet.",
        completeBtn: "Complete", deleteReminderBtn: "Delete",
        profitTitle: "📊 Profit Calculator",
        profitText: "Calculate your expected farming profit.",
        farmProfitCalc: "Farm Profit Calculator",
        farmProfitCalcText: "Enter your crop details and calculate profit.",
        cropNameProfitLbl: "Crop Name",
        landAreaProfitLbl: "Land Area (Acres)",
        expProductionLbl: "Expected Production (Quintal)",
        sellPriceLbl: "Selling Price (₹/Quintal)",
        totalExpenseLbl: "Total Expense (₹)",
        calculateProfitBtn: "📊 Calculate Profit", clearBtn: "Clear",
        expProductionResult: "Expected Production",
        expIncomeLbl: "Expected Income",
        totalExpenseResultLbl: "Total Expense",
        expProfitLbl: "Expected Profit",
        settingsTitle: "⚙️ Settings",
        settingsText: "Manage your Smart Kisan Saathi preferences.",
        appPreferences: "App Preferences",
        appPreferencesText: "Customize how your app works.",
        languageLbl: "Language", languageText: "Choose your preferred language.",
        notificationsLbl: "Notifications",
        notificationsText: "Receive farming reminders and alerts.",
        darkModeLbl: "Dark Mode", darkModeText: "Use dark appearance for the app.",
        aboutTitle: "About Smart Kisan Saathi",
        aboutText: "Your digital farming companion.",
        aboutDesc: "🌾 Smart Kisan Saathi helps farmers manage crops, expenses, profit and farming activities in one place.",
        versionText: "Version 3.0 (Live Data Edition)",
        noCropsMsg: "No crops yet. Add your first crop 🌱",
        noDashCrops: "No crops added yet.",
        geminiKeyTitle: "Google Gemini AI Key",
        geminiKeyDesc: "Add your free Google Gemini API key for real & unlimited AI farming advice.",
        saveKeyBtn: "Save Key",
        getFreeKeyLink: "Get Free Key ↗",
        apiKeySaved: "API Key saved successfully ✨",
        apiKeyRemoved: "API Key removed",
        keyActive: "● Gemini AI Active",
        keyNotConfigured: "● Key not added",
        backupTitle: "Data Backup & Safety",
        backupDesc: "Download backup so your data is never lost when changing devices or clearing cache.",
        exportBtn: "📥 Download Backup",
        importBtn: "📤 Restore Backup",
        backupSuccess: "Backup downloaded successfully 💾",
        restoreSuccess: "Data restored successfully! 🌾",
        restoreFailed: "Invalid backup file",
        installAppTitle: "Install App on Phone",
        installAppDesc: "Add to home screen and access offline anytime.",
        installBtn: "Install App 📲",
        voiceListening: "Listening... speak now 🎙️",
        voiceNotSupported: "Voice input not supported in this browser",
        voiceError: "Voice input error. Please try again.",
        voiceListen: "Listen", voiceStop: "Stop",
        mobDashboard: "Home", mobCrops: "Crops", mobDoctor: "Doctor",
        mobMandi: "Mandi", mobExpenses: "Expenses", mobAI: "AI Saathi",
        mobWeather: "Weather", mobSettings: "Settings",
        navDoctor: "🩺 Crop Doctor", navSchemes: "🏛️ Sarkari Schemes",
        qaDoctor: "Crop Doctor", qaMandi: "Mandi Rates", qaSchemes: "Schemes",
        printLedgerBtn: "🖨️ Print Ledger",
        doctorTitle: "🩺 Crop Doctor - Disease Diagnosis",
        doctorText: "Add a crop photo for an AI-assisted visual check, or use the symptom guide.",
        doctorReady: "📷 Plant.id photo diagnosis",
        doctorSelectTitle: "Diagnose Crop Disease",
        doctorSelectSub: "Select the symptoms you observe in your field.",
        doctorCropLabel: "🌾 Select Crop",
        doctorSymptomLabel: "🔍 Select Symptom",
        checkDiseaseBtn: "🩺 Check Disease & Treatment",
        doctorTakePhoto: "📷 Take a photo",
        doctorChoosePhoto: "🖼️ Choose from gallery",
        doctorRemovePhoto: "Remove photo",
        doctorPhotoNote: "The photo will be sent to Plant.id AI for analysis. A clear, close-up photo works best.",
        doctorSafetyNote: "AI identification is only an estimate. Confirm with an agricultural expert before applying treatment; always follow product labels and local regulations.",
        doctorOrganicHeading: "🌿 Lower-risk steps",
        doctorChemicalHeading: "💊 Treatment guidance",
        doctorApiKeyRequired: "Add your Gemini API key in Settings to analyze a crop photo.",
        doctorImageInvalid: "Choose a JPEG, PNG, or WebP image smaller than 8 MB.",
        doctorAnalyzing: "Analyzing the crop photo…",
        doctorApiError: "Crop analysis failed. Please try again or consult a local agricultural expert.",
        doctorConfidence: "Confidence",
        doctorNoChemical: "Do not apply pesticide based only on this image. Ask a local agricultural expert to confirm the diagnosis and locally approved treatment; follow the product label and local regulations.",
        schemesTitle: "🏛️ Government Farming Schemes",
        schemesText: "Subsidies, financial benefits, and direct portal links."
    },
    hi: {
        navDashboard: "🏠 डैशबोर्ड", navCrops: "🌱 मेरी फसलें", navExpenses: "💰 खर्चे",
        navProfit: "📊 लाभ कैलकुलेटर", navWeather: "🌦️ मौसम", navMandi: "📈 मंडी भाव",
        navAI: "🤖 AI सहायक", navReminders: "🔔 रिमाइंडर",
        navSettings: "⚙️ सेटिंग्स", navProfile: "👨‍🌾 प्रोफ़ाइल",
        authTitle: "किसान खाता",
        authSubtitle: "प्रोफ़ाइल सेव करने के लिए लॉगिन करें या खाता बनाएं, या बिना अकाउंट जारी रखें।",
        authLoginTab: "लॉगिन", authSignupTab: "खाता बनाएं",
        authContinueAsGuest: "बिना अकाउंट जारी रखें",
        authLoginOrRegister: "लॉगिन / रजिस्टर",
        authPhone: "फ़ोन नंबर", authPhoneOptional: "फ़ोन नंबर (वैकल्पिक)", authPassword: "पासवर्ड",
        authName: "पूरा नाम", authDistrict: "जिला",
        authState: "राज्य", authCountry: "देश",
        authLoginButton: "लॉगिन", authSignupButton: "खाता बनाएं",
        authNoOtpNote: "SMS से फ़ोन नंबर सत्यापित नहीं होगा। मज़बूत पासवर्ड रखें।",
        authPhoneFormat: "चुने हुए देश के कोड के अनुसार सही फ़ोन नंबर डालें।",
        authRequiredFields: "कृपया नाम, जिला, राज्य और देश भरें।",
        authConsent: "मैं अपना फ़ोन और प्रोफ़ाइल विवरण क्लाउड में सेव करने के लिए सहमत हूँ।",
        authSignupNeedsSession: "खाता बना, लेकिन सेशन नहीं मिला। Supabase Auth में phone confirmations बंद करें।",
        authLoading: "कृपया प्रतीक्षा करें...",
        authLogout: "लॉगआउट",
        authSetupError: "क्लाउड लॉगिन उपलब्ध नहीं है। Supabase URL, publishable key और इंटरनेट जांचें।",
        authNetworkError: "Supabase से कनेक्ट नहीं हो पा रहा। Project URL सही है, project active है और इंटरनेट चल रहा है—यह जाँचें।",
        authProfileSaved: "क्लाउड प्रोफ़ाइल सेव हुई।",
        authLoginIdentifier: "ईमेल",
        authEmail: "ईमेल",
        authEmailHint: "पासवर्ड रीसेट के लिए ज़रूरी है",
        authForgotPassword: "पासवर्ड भूल गए?",
        authForgotTitle: "पासवर्ड रीसेट करें",
        authForgotSubtitle: "अपना registered email डालें — reset link भेजा जाएगा।",
        authSendResetLink: "Reset Link भेजें",
        authBackToLogin: "← लॉगिन पर वापस",
        authResetTitle: "नया Password सेट करें",
        authResetSubtitle: "अपना नया password डालें।",
        authNewPassword: "नया Password",
        authConfirmPassword: "नया Password दोबारा",
        authUpdatePassword: "Password अपडेट करें",
        authResetSent: "Reset link आपके email पर भेज दिया गया। Inbox और spam check करें।",
        authPasswordUpdated: "Password अपडेट हो गया! अब लॉगिन करें।",
        authPasswordsDontMatch: "दोनों password मेल नहीं खाते।",
        authInvalidIdentifier: "सही ईमेल पता डालें।",
        authEmailRequired: "पासवर्ड रीसेट के लिए email ज़रूरी है।",
        authAttemptsLeft: "❌ गलत पासवर्ड! बाकी {n} कोशिशें।",
        authTooManyAttempts: "❌ 3 बार गलत पासवर्ड! कृपया पासवर्ड रीसेट करें।",
        authEnterEmailToReset: "अपना registered email डालें और Reset Link भेजें।",
        authPasswordChanged: "पासवर्ड सफलतापूर्वक बदल गया ✅",
        welcome: "स्मार्ट किसान साथी में आपका स्वागत है",
        farmOverview: "🌾 खेती का अवलोकन",
        farmOverviewText: "अपनी खेती की जानकारी एक नज़र में देखें।",
        addCrop: "+ फसल जोड़ें",
        totalCrops: "कुल फसलें", totalExpenses: "कुल खर्च",
        expectedIncome: "कुल आय", expectedProfit: "शुद्ध लाभ",
        myCrops: "मेरी फसलें", myCropsText: "आपकी वर्तमान फसलें", viewAll: "सभी देखें",
        todaysWeather: "आज का मौसम", farmingConditions: "खेती की स्थिति",
        humidity: "नमी", wind: "हवा", rain: "बारिश",
        quickActions: "त्वरित कार्य", quickActionsText: "अपनी खेती जल्दी मैनेज करें",
        qaAddCrop: "फसल जोड़ें", qaAddExpense: "खर्च जोड़ें",
        qaCalcProfit: "लाभ निकालें", qaAskAI: "AI से पूछें",
        expensesTitle: "💰 खर्च और आय",
        expensesText: "अपनी खेती का पैसा ट्रैक करें और लाभ निकालें।",
        addTransaction: "+ लेन-देन जोड़ें", addTransactionTitle: "नया लेन-देन",
        transactionType: "लेन-देन का प्रकार", amountLabel: "राशि (₹)",
        categoryLabel: "श्रेणी", dateLabel: "तारीख",
        expense: "खर्च", income: "आय",
        seeds: "बीज", fertilizer: "खाद", pesticides: "कीटनाशक",
        labour: "मज़दूरी", irrigation: "सिंचाई", equipment: "उपकरण",
        cropSale: "फसल बिक्री", other: "अन्य",
        saveTransaction: "लेन-देन सेव करें", cancel: "रद्द करें",
        totalExpensesLabel: "कुल खर्च", totalIncomeLabel: "कुल आय",
        netProfitLabel: "शुद्ध लाभ",
        recentTransactions: "हाल के लेन-देन",
        recentTransactionsText: "आपकी खेती की वित्तीय गतिविधि",
        noTransactions: "अभी तक कोई लेन-देन नहीं।",
        expenseBreakdown: "खर्च का विभाजन",
        expenseBreakdownText: "आपका पैसा कहाँ जाता है।",
        cropsTitle: "🌾 मेरी फसलें",
        cropsText: "अपनी फसलों और खेती की गतिविधियों को मैनेज करें।",
        addNewCrop: "+ नई फसल जोड़ें", addNewCropTitle: "नई फसल जोड़ें",
        cropNameLabel: "फसल का नाम", landAreaLabel: "भूमि क्षेत्र (एकड़)",
        sowingDateLabel: "बुवाई की तारीख", harvestDateLabel: "अनुमानित कटाई तारीख",
        saveCropBtn: "फसल सेव करें", cancelBtn: "रद्द करें",
        deleteBtn: "हटाएं", editBtn: "संपादित करें",
        updateCropBtn: "फसल अपडेट करें",
        weatherTitle: "🌦️ मौसम और खेती सलाह",
        weatherText: "बेहतर खेती के फैसलों के लिए मौसम देखें।",
        refreshWeather: "🔄 मौसम अपडेट करें", yourLocation: "📍 आपकी लोकेशन",
        liveWeather: "● लाइव मौसम", feelsLike: "महसूस होता है",
        humidityLbl: "नमी", windSpeedLbl: "हवा की गति",
        rainChanceLbl: "बारिश की संभावना", uvIndexLbl: "UV इंडेक्स",
        todaysFarmingAdvice: "आज की खेती सलाह",
        fiveDayForecast: "5-दिन का पूर्वानुमान",
        forecastText: "अपनी खेती की योजना बनाएं।",
        mandiTitle: "📈 मंडी भाव",
        mandiText: "Agmarknet से लाइव भाव — राज्य और जिला चुनें।",
        refreshRates: "🔄 भाव अपडेट करें",
        searchCropPlaceholder: "फसल या मंडी खोजें, जैसे गेहूं",
        todaysMandiPrices: "आज के मंडी भाव",
        comparePrices: "सरकारी लाइव डेटा — अपनी स्थानीय मंडी से जांचें।",
        sampleRates: "लोड हो रहा है...",
        thCrop: "फसल", thMandi: "मंडी", thState: "राज्य",
        thMinPrice: "न्यूनतम भाव", thMaxPrice: "अधिकतम भाव", thAverage: "औसत",
        bestMarketTitle: "सबसे अच्छा बाज़ार सुझाव",
        aiTitle: "🤖 AI खेती सहायक",
        aiText: "अपनी फसलों के लिए आसान खेती सलाह पाएं।",
        aiReady: "● सहायक तैयार", aiName: "किसान AI सहायक",
        aiSubtitle: "अपना खेती का सवाल आसान भाषा में पूछें।",
        aiWelcome1: "नमस्ते! 👨‍🌾🌾",
        aiWelcome2: "मैं किसान AI सहायक हूँ। आप फसल, खाद, सिंचाई, कीट या खेती के तरीकों के बारे में मुझसे पूछ सकते हैं।",
        sqFertilizer: "🌾 गेहूं खाद", sqYellow: "🍃 पीली पत्तियां",
        sqIrrigation: "💧 सिंचाई", sqPest: "🐛 कीट नियंत्रण",
        askPlaceholder: "अपना खेती का सवाल लिखें...", sendBtn: "भेजें",
        profileTitle: "👨‍🌾 किसान प्रोफ़ाइल",
        profileText: "अपनी व्यक्तिगत और खेती की जानकारी मैनेज करें।",
        personalInfo: "व्यक्तिगत जानकारी",
        personalInfoText: "अपनी किसान प्रोफ़ाइल अपडेट करें।",
        fullNameLbl: "पूरा नाम", villageLbl: "गाँव",
        districtLbl: "जिला", stateLbl: "राज्य",
        saveProfileBtn: "प्रोफ़ाइल सेव करें", profileBadge: "👨‍🌾 किसान",
        remindersTitle: "🔔 खेती के रिमाइंडर",
        remindersText: "खेती का ज़रूरी काम कभी न भूलें।",
        addReminder: "+ रिमाइंडर जोड़ें", addReminderTitle: "खेती रिमाइंडर जोड़ें",
        taskLbl: "काम", cropLbl: "फसल", dateLbl: "तारीख", timeLbl: "समय",
        saveReminderBtn: "रिमाइंडर सेव करें", cancelReminderBtn: "रद्द करें",
        totalRemindersLbl: "कुल रिमाइंडर",
        pendingLbl: "बाकी", completedLbl: "पूरे हुए",
        yourReminders: "आपके खेती रिमाइंडर",
        yourRemindersText: "खेती के ज़रूरी कामों पर नज़र रखें।",
        noReminders: "अभी तक कोई रिमाइंडर नहीं।",
        completeBtn: "पूरा करें", deleteReminderBtn: "हटाएं",
        profitTitle: "📊 लाभ कैलकुलेटर",
        profitText: "अपनी खेती का अनुमानित लाभ निकालें।",
        farmProfitCalc: "खेती लाभ कैलकुलेटर",
        farmProfitCalcText: "अपनी फसल की जानकारी डालें और लाभ निकालें।",
        cropNameProfitLbl: "फसल का नाम",
        landAreaProfitLbl: "भूमि क्षेत्र (एकड़)",
        expProductionLbl: "अनुमानित उत्पादन (क्विंटल)",
        sellPriceLbl: "बिक्री मूल्य (₹/क्विंटल)",
        totalExpenseLbl: "कुल खर्च (₹)",
        calculateProfitBtn: "📊 लाभ निकालें", clearBtn: "साफ करें",
        expProductionResult: "अनुमानित उत्पादन",
        expIncomeLbl: "अनुमानित आय",
        totalExpenseResultLbl: "कुल खर्च",
        expProfitLbl: "अनुमानित लाभ",
        settingsTitle: "⚙️ सेटिंग्स",
        settingsText: "अपनी स्मार्ट किसान साथी प्राथमिकताएं मैनेज करें।",
        appPreferences: "ऐप प्राथमिकताएं",
        appPreferencesText: "अपने ऐप को कस्टमाइज़ करें।",
        languageLbl: "भाषा", languageText: "अपनी पसंदीदा भाषा चुनें।",
        notificationsLbl: "सूचनाएं",
        notificationsText: "खेती रिमाइंडर और अलर्ट प्राप्त करें।",
        darkModeLbl: "डार्क मोड", darkModeText: "ऐप के लिए डार्क रूप इस्तेमाल करें।",
        aboutTitle: "स्मार्ट किसान साथी के बारे में",
        aboutText: "आपका डिजिटल खेती साथी।",
        aboutDesc: "🌾 स्मार्ट किसान साथी किसानों को फसल, खर्च, लाभ और खेती की गतिविधियां एक जगह मैनेज करने में मदद करता है।",
        versionText: "संस्करण 3.0 (लाइव डेटा संस्करण)",
        noCropsMsg: "अभी तक कोई फसल नहीं। पहली फसल जोड़ें 🌱",
        noDashCrops: "अभी तक कोई फसल नहीं जोड़ी।",
        geminiKeyTitle: "Google Gemini AI Key",
        geminiKeyDesc: "असली और असीमित AI सलाह के लिए अपनी मुफ्त API Key जोड़ें।",
        saveKeyBtn: "सेव करें",
        getFreeKeyLink: "मुफ्त Key प्राप्त करें ↗",
        apiKeySaved: "API Key सफलतापूर्वक सेव हुई ✨",
        apiKeyRemoved: "API Key हटा दी गई",
        keyActive: "● जेमिनी AI एक्टिव",
        keyNotConfigured: "● Key नहीं जोड़ी गई",
        backupTitle: "डेटा बैकअप और सुरक्षा",
        backupDesc: "फोन बदलने या कैश हटने से डेटा सुरक्षित रखने के लिए बैकअप लें।",
        exportBtn: "📥 बैकअप डाउनलोड करें",
        importBtn: "📤 बैकअप रीस्टोर करें",
        backupSuccess: "बैकअप डाउनलोड हो गया 💾",
        restoreSuccess: "डेटा सफलतापूर्वक रीस्टोर हो गया! 🌾",
        restoreFailed: "अमान्य बैकअप फाइल",
        installAppTitle: "फोन में ऐप इंस्टॉल करें",
        installAppDesc: "होम स्क्रीन पर जोड़ें और बिना इंटरनेट भी इस्तेमाल करें।",
        installBtn: "इंस्टॉल करें 📲",
        voiceListening: "सुन रहे हैं... बोलिए 🎙️",
        voiceNotSupported: "इस ब्राउज़र में वॉइस इनपुट सपोर्ट नहीं है",
        voiceError: "वॉइस इनपुट में समस्या आई, कृपया दोबारा बोलें",
        voiceListen: "सुनें", voiceStop: "रोकें",
        mobDashboard: "होम", mobCrops: "फसलें", mobDoctor: "डॉक्टर",
        mobMandi: "मंडी भाव", mobExpenses: "खर्च", mobAI: "AI साथी",
        mobWeather: "मौसम", mobSettings: "सेटिंग्स",
        navDoctor: "🩺 फसल डॉक्टर", navSchemes: "🏛️ सरकारी योजनाएं",
        qaDoctor: "फसल डॉक्टर", qaMandi: "मंडी भाव", qaSchemes: "सरकारी योजनाएं",
        printLedgerBtn: "🖨️ बहीखाता प्रिंट करें",
        doctorTitle: "🩺 Crop Doctor - फसल रोग विशेषज्ञ",
        doctorText: "AI से फोटो जांचने के लिए फसल की फोटो जोड़ें, या लक्षण गाइड इस्तेमाल करें।",
        doctorReady: "📷 Plant.id फोटो जांच",
        doctorSelectTitle: "फसल और लक्षण की जांच करें",
        doctorSelectSub: "खेत में जो समस्या दिख रही है उसे नीचे से चुनें।",
        doctorCropLabel: "🌾 अपनी फसल चुनें",
        doctorSymptomLabel: "🔍 समस्या या लक्षण चुनें",
        checkDiseaseBtn: "🩺 रोग की जांच व इलाज देखें",
        doctorTakePhoto: "📷 फोटो लें",
        doctorChoosePhoto: "🖼️ गैलरी से फोटो चुनें",
        doctorRemovePhoto: "फोटो हटाएं",
        doctorPhotoNote: "फोटो Plant.id AI को जांच के लिए भेजी जाएगी। साफ़, पास से ली गई फोटो बेहतर रहती है।",
        doctorSafetyNote: "AI की पहचान अनुमान है। दवा छिड़कने से पहले कृषि विशेषज्ञ से पुष्टि करें और हमेशा उत्पाद के लेबल व स्थानीय नियम मानें।",
        doctorOrganicHeading: "🌿 कम-जोखिम वाले कदम",
        doctorChemicalHeading: "💊 दवा संबंधी सलाह",
        doctorImageInvalid: "8 MB से छोटी JPEG, PNG या WebP फोटो चुनें।",
        doctorAnalyzing: "फसल की फोटो जांची जा रही है…",
        doctorApiError: "फसल की जांच नहीं हो सकी। फिर कोशिश करें या स्थानीय कृषि विशेषज्ञ से सलाह लें।",
        doctorConfidence: "विश्वास स्तर",
        doctorNoChemical: "सिर्फ इस फोटो के आधार पर कीटनाशक न डालें। निदान और स्थानीय रूप से स्वीकृत उपचार की पुष्टि कृषि विशेषज्ञ से करें; उत्पाद का लेबल और स्थानीय नियम मानें।",
        schemesTitle: "🏛️ प्रमुख सरकारी योजनाएं (Kisan Schemes)",
        schemesText: "सरकारी सब्सिडी, वित्तीय सहायता और योजनाओं की पूरी जानकारी व सीधे लिंक।"
    }
};

const CATEGORY_KEYS = {
    "Seeds": "seeds", "Fertilizer": "fertilizer", "Pesticides": "pesticides",
    "Labour": "labour", "Irrigation": "irrigation", "Equipment": "equipment",
    "Crop Sale": "cropSale", "Other": "other"
};
function categoryLabel(cat) {
    return t(CATEGORY_KEYS[cat] || cat);
}

let currentLang = localStorage.getItem("kisanLanguage") || "en";

function t(key) {
    return (I18N[currentLang] || I18N.en)[key] || key;
}

function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    localStorage.setItem("kisanLanguage", lang);
    updateGreeting(lang);

    const settingsLang = document.getElementById("settingsLanguage");
    if (settingsLang && settingsLang.value !== lang) settingsLang.value = lang;

    renderCrops();
    renderTransactions();
    renderReminders();
    renderMandi();
    renderDashboardCropList();
    renderExpenseChart();

    const chatArea = document.getElementById("chatArea");
    if (chatArea && chatArea.children.length === 0) {
        renderChatWelcome();
    }
}

function updateGreeting(lang) {
    const name = typeof farmerProfile?.name === "string" ? farmerProfile.name.trim() : "";
    const greeting = lang === "hi" ? `नमस्ते, ${name || "किसान"} 👨‍🌾` : `Hello, ${name || "Farmer"} 👨‍🌾`;
    setText("greetingText", greeting);
}

/* ---------- 4. NAVIGATION ---------- */
const sidebarLinks = document.querySelectorAll(".sidebar a[data-section]");
const mobNavButtons = document.querySelectorAll(".mob-nav-item[data-section]");
const allSections = document.querySelectorAll(".page-section, .dashboard");

function showSection(id) {
    allSections.forEach(s => (s.style.display = "none"));
    const target = document.getElementById(id);
    if (target) target.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });

    sidebarLinks.forEach(l => l.classList.toggle("active", l.dataset.section === id));
    mobNavButtons.forEach(b => b.classList.toggle("active", b.dataset.section === id));
}

sidebarLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        showSection(link.dataset.section);
    });
});

mobNavButtons.forEach(btn => {
    btn.addEventListener("click", e => {
        e.preventDefault();
        showSection(btn.dataset.section);
    });
});

document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => {
        showSection(btn.dataset.goto);
    });
});

const mobileProfileMenuToggle = document.getElementById("mobileProfileMenuToggle");
const mobileProfileMenu = document.getElementById("mobileProfileMenu");

function closeMobileProfileMenu() {
    if (!mobileProfileMenu || !mobileProfileMenuToggle) return;
    mobileProfileMenu.hidden = true;
    mobileProfileMenuToggle.setAttribute("aria-expanded", "false");
}

mobileProfileMenuToggle?.addEventListener("click", () => {
    if (!mobileProfileMenu) return;
    const isOpen = !mobileProfileMenu.hidden;
    mobileProfileMenu.hidden = isOpen;
    mobileProfileMenuToggle.setAttribute("aria-expanded", String(!isOpen));
});

document.querySelector(".mobile-profile-link[data-section]")?.addEventListener("click", () => {
    showSection("profile-section");
    closeMobileProfileMenu();
});

document.addEventListener("click", event => {
    if (event.target instanceof Element && !event.target.closest(".mobile-profile-menu")) {
        closeMobileProfileMenu();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMobileProfileMenu();
});

/* ---------- 5. MY CROPS ---------- */
let savedCrops = safeGetJSON("kisanCrops", null);
if (savedCrops === null) {
    savedCrops = [];
    safeSetJSON("kisanCrops", savedCrops);
}

const cropGrid = document.getElementById("cropGrid");
const cropForm = document.getElementById("cropForm");
let editCropIndex = -1;

document.getElementById("openCropForm")?.addEventListener("click", () => {
    cropForm.classList.add("show");
    document.getElementById("cropName").focus();
});

document.getElementById("cancelCrop")?.addEventListener("click", closeCropForm);

document.getElementById("saveCrop")?.addEventListener("click", () => {
    const name = document.getElementById("cropName").value.trim();
    const area = document.getElementById("cropArea").value;
    const sowing = document.getElementById("sowingDate").value;
    const harvest = document.getElementById("harvestDate").value;

    if (!name || !area || !sowing || !harvest) {
        return showToast(currentLang === "hi" ? "सभी फ़ील्ड भरें" : "Fill all fields", "error");
    }
    if (!(parseFloat(area) > 0)) {
        return showToast(currentLang === "hi" ? "भूमि क्षेत्र 0 से बड़ा होना चाहिए" : "Land area must be greater than 0", "error");
    }
    if (new Date(harvest) < new Date(sowing)) {
        return showToast(currentLang === "hi" ? "कटाई बुवाई से पहले नहीं हो सकती" : "Harvest can't be before sowing", "error");
    }

    const crop = { name, area, sowing, harvest };

    if (editCropIndex !== -1) {
        savedCrops[editCropIndex] = crop;
        editCropIndex = -1;
        showToast(currentLang === "hi" ? "फसल अपडेट हुई ✅" : "Crop updated ✅");
    } else {
        savedCrops.push(crop);
        showToast(`${name} ${currentLang === "hi" ? "जोड़ी गई 🌾" : "added 🌾"}`);
    }

    safeSetJSON("kisanCrops", savedCrops);
    syncCropsToCloud(savedCrops).catch(error => reportCloudSyncFailure(error, "crops"));
    renderCrops();
    updateDashboardStats();
    closeCropForm();
});

function closeCropForm() {
    cropForm.classList.remove("show");
    ["cropName", "cropArea", "sowingDate", "harvestDate"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    editCropIndex = -1;
    setText("saveCrop", t("saveCropBtn"));
}

function getCropStatus(crop) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const harvest = new Date(crop.harvest + "T00:00:00");
    const days = Math.round((harvest - today) / 86400000);

    if (days < 0) return { text: currentLang === "hi" ? "कटाई हो चुकी" : "Harvested", cls: "ready" };
    if (days === 0) return { text: currentLang === "hi" ? "आज कटाई" : "Harvest Today", cls: "ready" };
    if (days <= 15) return { text: currentLang === "hi" ? `${days} दिन में तैयार` : `Ready in ${days}d`, cls: "ready" };
    if (days <= 45) return { text: currentLang === "hi" ? `बढ़ रही • ${days} दिन` : `Growing • ${days}d`, cls: "growing" };
    return { text: currentLang === "hi" ? "बोई गई" : "Sown", cls: "growing" };
}

function renderCrops() {
    if (!cropGrid) return;
    cropGrid.innerHTML = "";

    if (savedCrops.length === 0) {
        cropGrid.innerHTML = `<p class="empty-message">${t("noCropsMsg")}</p>`;
        renderDashboardCropList();
        return;
    }

    savedCrops.forEach((crop, index) => {
        const st = getCropStatus(crop);
        const card = document.createElement("div");
        card.className = "crop-detail-card";
        card.innerHTML = `
            <div class="big-crop-icon">🌾</div>
            <h3>${escapeHTML(crop.name)}</h3>
            <p>${currentLang === "hi" ? "भूमि" : "Land Area"}: <strong>${escapeHTML(crop.area)} ${currentLang === "hi" ? "एकड़" : "Acres"}</strong></p>
            <p>${currentLang === "hi" ? "बुवाई" : "Sowing"}: <strong>${formatDate(crop.sowing)}</strong></p>
            <p>${currentLang === "hi" ? "कटाई" : "Harvest"}: <strong>${formatDate(crop.harvest)}</strong></p>
            <span class="crop-status ${st.cls}">${st.text}</span>
            <div class="crop-actions">
                <button data-edit="${index}">${t("editBtn")}</button>
                <button class="delete-btn" data-del="${index}">${t("deleteBtn")}</button>
            </div>`;
        cropGrid.appendChild(card);
    });

    cropGrid.querySelectorAll("[data-edit]").forEach(b =>
        b.addEventListener("click", () => editCrop(+b.dataset.edit)));
    cropGrid.querySelectorAll("[data-del]").forEach(b =>
        b.addEventListener("click", () => deleteCrop(+b.dataset.del)));

    renderDashboardCropList();
}

function editCrop(index) {
    const c = savedCrops[index];
    if (!c) return;
    document.getElementById("cropName").value = c.name;
    document.getElementById("cropArea").value = c.area;
    document.getElementById("sowingDate").value = c.sowing;
    document.getElementById("harvestDate").value = c.harvest;
    editCropIndex = index;
    setText("saveCrop", t("updateCropBtn"));
    cropForm.classList.add("show");
    cropForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteCrop(index) {
    if (!confirm(`${currentLang === "hi" ? "हटाएं" : "Delete"} ${savedCrops[index].name}?`)) return;
    savedCrops.splice(index, 1);
    safeSetJSON("kisanCrops", savedCrops);
    syncCropsToCloud(savedCrops).catch(error => reportCloudSyncFailure(error, "crops"));
    renderCrops();
    updateDashboardStats();
    showToast(currentLang === "hi" ? "फसल हटाई 🗑️" : "Crop deleted 🗑️", "info");
}

function renderDashboardCropList() {
    const box = document.getElementById("dashCropList");
    if (!box) return;
    if (savedCrops.length === 0) {
        box.innerHTML = `<p class="empty-message">${t("noDashCrops")}</p>`;
        return;
    }
    box.innerHTML = "";
    savedCrops.slice(0, 3).forEach(crop => {
        const st = getCropStatus(crop);
        const item = document.createElement("div");
        item.className = "crop-item";
        item.innerHTML = `
            <div class="crop-icon">🌾</div>
            <div class="crop-info">
                <h4>${escapeHTML(crop.name)}</h4>
                <p>${escapeHTML(crop.area)} ${currentLang === "hi" ? "एकड़" : "Acres"} • ${st.text}</p>
            </div>
            <span class="status ${st.cls}">${st.text}</span>`;
        box.appendChild(item);
    });
}

/* ---------- 6. EXPENSES ---------- */
let transactions = safeGetJSON("kisanTransactions", []);

const financeForm = document.getElementById("financeForm");
document.getElementById("openFinanceForm")?.addEventListener("click", () => financeForm.classList.add("show"));
document.getElementById("cancelFinance")?.addEventListener("click", () => {
    financeForm.classList.remove("show");
    clearFinanceForm();
});

document.getElementById("saveTransaction")?.addEventListener("click", () => {
    const type = document.getElementById("transactionType").value;
    const amount = Number(document.getElementById("transactionAmount").value);
    const category = document.getElementById("transactionCategory").value;
    const date = document.getElementById("transactionDate").value;

    if (!amount || amount <= 0 || !date) {
        return showToast(currentLang === "hi" ? "सही राशि और तारीख भरें" : "Enter valid amount & date", "error");
    }

    transactions.push({ id: Date.now(), type, amount, category, date });
    safeSetJSON("kisanTransactions", transactions);
    syncTransactionsToCloud(transactions).catch(error => reportCloudSyncFailure(error, "transactions"));
    renderTransactions();
    updateFinancialSummary();
    updateDashboardStats();
    renderExpenseChart();
    clearFinanceForm();
    financeForm.classList.remove("show");
    showToast(currentLang === "hi" ? "लेन-देन जोड़ा ✅" : "Transaction added ✅");
});

function clearFinanceForm() {
    const a = document.getElementById("transactionAmount");
    const d = document.getElementById("transactionDate");
    if (a) a.value = "";
    if (d) d.value = "";
}

function updateFinancialSummary() {
    let expense = 0, income = 0;
    transactions.forEach(tx => tx.type === "expense" ? expense += tx.amount : income += tx.amount);
    const profit = income - expense;

    setText("totalExpense", formatINR(expense));
    setText("totalIncome", formatINR(income));
    setText("netProfit", formatINR(profit));
}

function renderTransactions() {
    const list = document.getElementById("transactionList");
    if (!list) return;

    if (transactions.length === 0) {
        list.innerHTML = `<p class="empty-message">${t("noTransactions")}</p>`;
        return;
    }
    list.innerHTML = "";

    transactions.slice().reverse().forEach(tx => {
        const isExp = tx.type === "expense";
        const item = document.createElement("div");
        item.className = "transaction-item";
        item.innerHTML = `
            <div class="transaction-icon ${isExp ? "expense-icon" : "income-icon"}">${isExp ? "💸" : "💰"}</div>
            <div class="transaction-info">
                <h4>${escapeHTML(categoryLabel(tx.category))}</h4>
                <p>${formatDate(tx.date)}</p>
            </div>
            <div class="transaction-amount ${isExp ? "expense-amount" : "income-amount"}">
                ${isExp ? "-" : "+"}${formatINR(tx.amount)}
            </div>
            <div class="transaction-actions">
                <button data-del-tx="${tx.id}" aria-label="Delete">🗑️</button>
            </div>`;
        list.appendChild(item);
    });

    list.querySelectorAll("[data-del-tx]").forEach(b =>
        b.addEventListener("click", () => deleteTransaction(+b.dataset.delTx)));
}

function deleteTransaction(id) {
    if (!confirm(currentLang === "hi" ? "यह लेन-देन हटाएं?" : "Delete this transaction?")) return;
    transactions = transactions.filter(tx => tx.id !== id);
    safeSetJSON("kisanTransactions", transactions);
    syncTransactionsToCloud(transactions).catch(error => reportCloudSyncFailure(error, "transactions"));
    renderTransactions();
    updateFinancialSummary();
    updateDashboardStats();
    renderExpenseChart();
    showToast(currentLang === "hi" ? "हटाया 🗑️" : "Deleted 🗑️", "info");
}

function renderExpenseChart() {
    const card = document.getElementById("expenseChartCard");
    const chart = document.getElementById("expenseChart");
    if (!card || !chart) return;

    const byCat = {};
    transactions.filter(tx => tx.type === "expense").forEach(tx => {
        byCat[tx.category] = (byCat[tx.category] || 0) + tx.amount;
    });

    const entries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
    if (entries.length === 0) {
        card.style.display = "none";
        return;
    }
    card.style.display = "block";

    const max = entries[0][1];
    chart.innerHTML = "";
    entries.forEach(([cat, val]) => {
        const row = document.createElement("div");
        row.className = "bar-row";
        row.innerHTML = `
            <span class="bar-label">${escapeHTML(categoryLabel(cat))}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${(val / max) * 100}%"></div></div>
            <span class="bar-value">${formatINR(val)}</span>`;
        chart.appendChild(row);
    });
}

/* ---------- 7. DASHBOARD STATS ---------- */
function updateDashboardStats() {
    setText("dashTotalCrops", savedCrops.length);

    let exp = 0, inc = 0;
    transactions.forEach(tx => tx.type === "expense" ? exp += tx.amount : inc += tx.amount);

    setText("dashTotalExpense", formatINR(exp));
    setText("dashTotalIncome", formatINR(inc));
    setText("dashTotalProfit", formatINR(inc - exp));
}

/* ---------- 8. WEATHER ---------- */
const WEATHER_CODES = {
    0: ["☀️", "Clear sky"], 1: ["🌤️", "Mainly clear"], 2: ["⛅", "Partly cloudy"],
    3: ["☁️", "Overcast"], 45: ["🌫️", "Fog"], 48: ["🌫️", "Rime fog"],
    51: ["🌦️", "Light drizzle"], 53: ["🌦️", "Drizzle"], 55: ["🌧️", "Dense drizzle"],
    61: ["🌧️", "Slight rain"], 63: ["🌧️", "Rain"], 65: ["🌧️", "Heavy rain"],
    71: ["🌨️", "Snow"], 73: ["🌨️", "Snow"], 75: ["❄️", "Heavy snow"],
    80: ["🌧️", "Rain showers"], 81: ["🌧️", "Rain showers"], 82: ["⛈️", "Violent showers"],
    95: ["⛈️", "Thunderstorm"], 96: ["⛈️", "Thunderstorm"], 99: ["⛈️", "Thunderstorm"]
};

const WEATHER_CODES_HI = {
    0: "साफ़ आसमान", 1: "मुख्यतः साफ़", 2: "आंशिक बादल", 3: "बादल छाए",
    45: "कोहरा", 48: "कोहरा", 51: "हल्की बूंदाबांदी", 53: "बूंदाबांदी",
    55: "तेज़ बूंदाबांदी", 61: "हल्की बारिश", 63: "बारिश", 65: "तेज़ बारिश",
    71: "बर्फ़", 73: "बर्फ़", 75: "भारी बर्फ़", 80: "बारिश", 81: "बारिश",
    82: "तेज़ बारिश", 95: "आंधी-तूफ़ान", 96: "आंधी-तूफ़ान", 99: "आंधी-तूफ़ान"
};

let userCoords = { lat: 28.6139, lon: 77.2090, name: "Delhi, India" };

function applyWeatherData(cur, daily, locName) {
    const code = cur.weather_code;
    const icon = (WEATHER_CODES[code] || ["☀️"])[0];
    const desc = currentLang === "hi"
        ? (WEATHER_CODES_HI[code] || "साफ़")
        : (WEATHER_CODES[code] || ["☀️", "Clear"])[1];

    setText("weatherLocation", locName);
    const dashLoc = document.getElementById("dashWeatherLocation");
    if (dashLoc) dashLoc.textContent = "📍 " + locName;

    setText("weatherIcon", icon);
    setText("temperature", Math.round(cur.temperature_2m) + "°C");
    setText("weatherCondition", desc);
    setText("feelsLike", Math.round(cur.apparent_temperature) + "°C");
    setText("humidity", cur.relative_humidity_2m + "%");
    setText("windSpeed", Math.round(cur.wind_speed_10m) + " km/h");
    setText("rainChance", (daily.precipitation_probability_max?.[0] ?? 0) + "%");
    setText("uvIndex", (daily.uv_index_max?.[0] ?? 0).toFixed(1));

    setText("dashWeatherIcon", icon);
    setText("dashTemperature", Math.round(cur.temperature_2m) + "°C");
    setText("dashCondition", desc);
    setText("dashHumidity", cur.relative_humidity_2m + "%");
    setText("dashWind", Math.round(cur.wind_speed_10m) + " km/h");
    setText("dashRain", (daily.precipitation_probability_max?.[0] ?? 0) + "%");

    const adviceEl = document.getElementById("farmingAdvice");
    const rain = daily.precipitation_probability_max?.[0] ?? 0;
    const temp = cur.temperature_2m;

    if (adviceEl) {
        if (rain >= 60) {
            adviceEl.textContent = currentLang === "hi"
                ? "बारिश की संभावना ज़्यादा है। सिंचाई टालें और कीटनाशक छिड़काव न करें।"
                : "High chance of rain. Skip irrigation and postpone pesticide spraying.";
        } else if (temp >= 35) {
            adviceEl.textContent = currentLang === "hi"
                ? "तेज़ गर्मी है। फसलों को पानी दें और हीट स्ट्रेस पर नज़र रखें।"
                : "High temperature. Increase irrigation carefully and watch for heat stress.";
        } else {
            adviceEl.textContent = currentLang === "hi"
                ? "मौसम सामान्य खेती के लिए अच्छा है। मिट्टी की नमी देखते रहें।"
                : "Weather looks suitable for normal farming. Monitor soil moisture.";
        }
    }

    const fg = document.getElementById("forecastGrid");
    if (fg && daily.time) {
        fg.innerHTML = "";
        daily.time.forEach((d, i) => {
            const fc = daily.weather_code[i];
            const fic = (WEATHER_CODES[fc] || ["☀️"])[0];
            const day = i === 0
                ? (currentLang === "hi" ? "आज" : "Today")
                : new Date(d).toLocaleDateString(currentLang === "hi" ? "hi-IN" : "en-IN", { weekday: "short" });

            const item = document.createElement("div");
            item.className = "forecast-item";
            item.innerHTML = `
                <strong>${day}</strong>
                <span>${fic}</span>
                <h4>${Math.round(daily.temperature_2m_max[i])}°C</h4>
                <small>${Math.round(daily.temperature_2m_min[i])}°C</small>`;
            fg.appendChild(item);
        });
    }
}

async function loadWeather() {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${userCoords.lat}&longitude=${userCoords.lon}` +
            `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m` +
            `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max` +
            `&timezone=auto&forecast_days=5`;

        const res = await fetch(url);
        if (!res.ok) throw new Error("Weather fetch failed");
        const data = await res.json();

        applyWeatherData(data.current, data.daily, userCoords.name);
        safeSetJSON("kisanLastWeather", { cur: data.current, daily: data.daily, name: userCoords.name });
        return true;
    } catch (err) {
        console.warn("Weather live fetch failed:", err);
        const cached = safeGetJSON("kisanLastWeather", null);
        if (cached && cached.cur && cached.daily) {
            applyWeatherData(cached.cur, cached.daily, cached.name + (currentLang === "hi" ? " (ऑफ़लाइन)" : " (Offline)"));
            showToast(currentLang === "hi" ? "ऑफ़लाइन मौसम डेटा दिखाया जा रहा है" : "Showing offline cached weather", "info");
        } else {
            showToast(currentLang === "hi" ? "मौसम लोड नहीं हुआ (इंटरनेट चेक करें)" : "Weather load failed", "error");
        }
        return false;
    }
}

function refreshWeatherWithLocation() {
    const finish = async () => {
        const ok = await loadWeather();
        if (ok) showToast(currentLang === "hi" ? "मौसम अपडेट हुआ 🌦️" : "Weather refreshed 🌦️");
    };

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            pos => {
                userCoords.lat = pos.coords.latitude;
                userCoords.lon = pos.coords.longitude;
                userCoords.name = currentLang === "hi" ? "आपकी लोकेशन" : "Your Location";
                finish();
            },
            () => finish(),
            { timeout: 8000 }
        );
    } else {
        finish();
    }
}

document.getElementById("refreshWeather")?.addEventListener("click", refreshWeatherWithLocation);

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        pos => {
            userCoords.lat = pos.coords.latitude;
            userCoords.lon = pos.coords.longitude;
            userCoords.name = currentLang === "hi" ? "आपकी लोकेशन" : "Your Location";
            loadWeather();
        },
        () => loadWeather(),
        { timeout: 8000 }
    );
} else {
    loadWeather();
}

/* ============================================================
   MANDI — LIVE AGMARKNET API
   ============================================================ */

const MANDI_API = {
    endpoint: "/api/mandi-rates",
    allLimit: 5000
};

let liveMandiCache = {};
const MANDI_CACHE_MS = 15 * 60 * 1000;
let lastApiStatus = "idle";

const SAMPLE_MANDI_DATA = [
    // Uttar Pradesh
    { crop: "Wheat", cropHi: "गेहूं", mandi: "Meerut", district: "Meerut", state: "Uttar Pradesh", cat: "grain", min: 2275, max: 2450, msp: 2275 },
    { crop: "Potato", cropHi: "आलू", mandi: "Agra", district: "Agra", state: "Uttar Pradesh", cat: "vegetable", min: 1400, max: 1750, msp: 0 },
    { crop: "Rice", cropHi: "धान", mandi: "Bareilly", district: "Bareilly", state: "Uttar Pradesh", cat: "grain", min: 2183, max: 2320, msp: 2183 },
    { crop: "Sugarcane", cropHi: "गन्ना", mandi: "Muzaffarnagar", district: "Muzaffarnagar", state: "Uttar Pradesh", cat: "cash", min: 360, max: 380, msp: 340 },
    // Punjab
    { crop: "Wheat", cropHi: "गेहूं", mandi: "Khanna", district: "Ludhiana", state: "Punjab", cat: "grain", min: 2300, max: 2480, msp: 2275 },
    { crop: "Rice", cropHi: "धान", mandi: "Amritsar", district: "Amritsar", state: "Punjab", cat: "grain", min: 2220, max: 2400, msp: 2183 },
    { crop: "Cotton", cropHi: "कपास", mandi: "Bathinda", district: "Bathinda", state: "Punjab", cat: "cash", min: 6800, max: 7450, msp: 7121 },
    { crop: "Potato", cropHi: "आलू", mandi: "Jalandhar", district: "Jalandhar", state: "Punjab", cat: "vegetable", min: 1350, max: 1650, msp: 0 },
    // Haryana
    { crop: "Wheat", cropHi: "गेहूं", mandi: "Karnal", district: "Karnal", state: "Haryana", cat: "grain", min: 2310, max: 2510, msp: 2275 },
    { crop: "Mustard", cropHi: "सरसों", mandi: "Rohtak", district: "Rohtak", state: "Haryana", cat: "oilseed", min: 5680, max: 6150, msp: 5650 },
    { crop: "Cotton", cropHi: "कपास", mandi: "Sirsa", district: "Sirsa", state: "Haryana", cat: "cash", min: 6950, max: 7520, msp: 7121 },
    // Rajasthan
    { crop: "Mustard", cropHi: "सरसों", mandi: "Alwar", district: "Alwar", state: "Rajasthan", cat: "oilseed", min: 5650, max: 6100, msp: 5650 },
    { crop: "Soybean", cropHi: "सोयाबीन", mandi: "Kota", district: "Kota", state: "Rajasthan", cat: "oilseed", min: 4600, max: 4950, msp: 4600 },
    { crop: "Bajra", cropHi: "बाजरा", mandi: "Jodhpur", district: "Jodhpur", state: "Rajasthan", cat: "grain", min: 2400, max: 2650, msp: 2500 },
    // Madhya Pradesh
    { crop: "Soybean", cropHi: "सोयाबीन", mandi: "Indore", district: "Indore", state: "Madhya Pradesh", cat: "oilseed", min: 4650, max: 5050, msp: 4600 },
    { crop: "Wheat", cropHi: "गेहूं", mandi: "Ujjain", district: "Ujjain", state: "Madhya Pradesh", cat: "grain", min: 2320, max: 2540, msp: 2275 },
    { crop: "Chana", cropHi: "चना", mandi: "Jabalpur", district: "Jabalpur", state: "Madhya Pradesh", cat: "pulse", min: 5400, max: 5850, msp: 5440 },
    { crop: "Garlic", cropHi: "लहसुन", mandi: "Neemuch", district: "Neemuch", state: "Madhya Pradesh", cat: "vegetable", min: 9500, max: 14000, msp: 0 },
    // Maharashtra
    { crop: "Onion", cropHi: "प्याज़", mandi: "Nashik", district: "Nashik", state: "Maharashtra", cat: "vegetable", min: 1800, max: 2400, msp: 0 },
    { crop: "Rice", cropHi: "धान", mandi: "Gondia", district: "Gondia", state: "Maharashtra", cat: "grain", min: 2183, max: 2350, msp: 2183 },
    { crop: "Cotton", cropHi: "कपास", mandi: "Akola", district: "Akola", state: "Maharashtra", cat: "cash", min: 7000, max: 7600, msp: 7121 },
    { crop: "Soybean", cropHi: "सोयाबीन", mandi: "Latur", district: "Latur", state: "Maharashtra", cat: "oilseed", min: 4620, max: 4980, msp: 4600 },
    // Gujarat
    { crop: "Groundnut", cropHi: "मूंगफली", mandi: "Rajkot", district: "Rajkot", state: "Gujarat", cat: "oilseed", min: 6200, max: 6850, msp: 6377 },
    { crop: "Cotton", cropHi: "कपास", mandi: "Amreli", district: "Amreli", state: "Gujarat", cat: "cash", min: 6900, max: 7550, msp: 7121 },
    { crop: "Sugarcane", cropHi: "गन्ना", mandi: "Surat", district: "Surat", state: "Gujarat", cat: "cash", min: 350, max: 375, msp: 340 },
    // Bihar
    { crop: "Rice", cropHi: "धान", mandi: "Patna", district: "Patna", state: "Bihar", cat: "grain", min: 2183, max: 2340, msp: 2183 },
    { crop: "Maize", cropHi: "मक्का", mandi: "Muzaffarpur", district: "Muzaffarpur", state: "Bihar", cat: "grain", min: 2050, max: 2280, msp: 2090 },
    { crop: "Potato", cropHi: "आलू", mandi: "Nalanda", district: "Nalanda", state: "Bihar", cat: "vegetable", min: 1300, max: 1600, msp: 0 },
    // West Bengal
    { crop: "Rice", cropHi: "धान", mandi: "Burdwan", district: "Purba Bardhaman", state: "West Bengal", cat: "grain", min: 2200, max: 2380, msp: 2183 },
    { crop: "Potato", cropHi: "आलू", mandi: "Hooghly", district: "Hooghly", state: "West Bengal", cat: "vegetable", min: 1250, max: 1550, msp: 0 },
    // Karnataka
    { crop: "Rice", cropHi: "धान", mandi: "Shimoga", district: "Shimoga", state: "Karnataka", cat: "grain", min: 2220, max: 2410, msp: 2183 },
    { crop: "Cotton", cropHi: "कपास", mandi: "Bellary", district: "Bellary", state: "Karnataka", cat: "cash", min: 6950, max: 7480, msp: 7121 },
    // Andhra Pradesh & Telangana
    { crop: "Chana", cropHi: "चना", mandi: "Kurnool", district: "Kurnool", state: "Andhra Pradesh", cat: "pulse", min: 5450, max: 5900, msp: 5440 },
    { crop: "Cotton", cropHi: "कपास", mandi: "Warangal", district: "Warangal", state: "Telangana", cat: "cash", min: 7050, max: 7650, msp: 7121 },
    // Tamil Nadu
    { crop: "Rice", cropHi: "धान", mandi: "Thanjavur", district: "Thanjavur", state: "Tamil Nadu", cat: "grain", min: 2250, max: 2450, msp: 2183 },
    // Odisha & Chhattisgarh
    { crop: "Rice", cropHi: "धान", mandi: "Sambalpur", district: "Sambalpur", state: "Odisha", cat: "grain", min: 2183, max: 2310, msp: 2183 },
    { crop: "Rice", cropHi: "धान", mandi: "Raipur", district: "Raipur", state: "Chhattisgarh", cat: "grain", min: 2200, max: 2360, msp: 2183 },
    // Himachal Pradesh & Uttarakhand
    { crop: "Tomato", cropHi: "टमाटर", mandi: "Solan", district: "Solan", state: "Himachal Pradesh", cat: "vegetable", min: 1800, max: 2600, msp: 0 },
    { crop: "Wheat", cropHi: "गेहूं", mandi: "Haridwar", district: "Haridwar", state: "Uttarakhand", cat: "grain", min: 2280, max: 2470, msp: 2275 }
];

function guessMandiCategory(commodity) {
    const c = String(commodity).toLowerCase();
    if (/wheat|rice|paddy|maize|bajra|jowar|ragi|barley|गेहूं|धान|मक्का/.test(c)) return "grain";
    if (/gram|chana|moong|arhar|tur|masoor|urad|chickpea|चना|मूंग|दाल/.test(c)) return "pulse";
    if (/mustard|soybean|groundnut|sunflower|sesame|सरसों|सोयाबीन/.test(c)) return "oilseed";
    if (/potato|onion|tomato|garlic|ginger|brinjal|cabbage|cauliflower|आलू|प्याज|टमाटर/.test(c)) return "vegetable";
    if (/cotton|sugarcane|jute|कपास|गन्ना/.test(c)) return "cash";
    return "other";
}

const CROP_HI_MAP = {
    "Wheat": "गेहूं", "Rice": "धान", "Paddy": "धान", "Maize": "मक्का",
    "Mustard": "सरसों", "Potato": "आलू", "Onion": "प्याज़", "Tomato": "टमाटर",
    "Gram": "चना", "Chana": "चना", "Moong": "मूंग", "Arhar": "अरहर",
    "Soybean": "सोयाबीन", "Groundnut": "मूंगफली", "Cotton": "कपास",
    "Sugarcane": "गन्ना", "Bajra": "बाजरा", "Garlic": "लहसुन"
};

async function fetchLiveMandiRates(state = "all") {
    const now = Date.now();

    if (liveMandiCache["all"] && (now - liveMandiCache["all"].time) < MANDI_CACHE_MS) {
        const allData = liveMandiCache["all"].data;
        if (state === "all" || !state) return allData;
        return allData.filter(r => r.state === state);
    }

    try {
        const url = `${MANDI_API.endpoint}?format=json&limit=${MANDI_API.allLimit}`;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 20000);

        const res = await fetch(url, {
            headers: { "Accept": "application/json" },
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!res.ok) {
            lastApiStatus = `HTTP ${res.status}`;
            throw new Error(`API HTTP ${res.status}`);
        }

        const json = await res.json();
        const records = json.records || json.data || [];

        if (!Array.isArray(records) || records.length === 0) {
            lastApiStatus = "Empty response";
            throw new Error("Empty API response");
        }

        const mapped = records.map(r => {
            const crop = (r.commodity || "").trim();
            const mandi = (r.market || "").trim();
            const district = (r.district || "").trim();
            const st = (r.state || "").trim();
            const min = Number(r.min_price || 0);
            const max = Number(r.max_price || 0);
            const modal = Number(r.modal_price || 0);

            if (!crop || !mandi || !st) return null;
            if (!min && !max && !modal) return null;

            return {
                crop,
                cropHi: CROP_HI_MAP[crop] || crop,
                mandi,
                district: district || mandi,
                state: st,
                cat: guessMandiCategory(crop),
                min: min || modal || max,
                max: max || modal || min,
                msp: 0
            };
        }).filter(Boolean);

        if (mapped.length === 0) {
            lastApiStatus = "No valid records";
            throw new Error("No valid records");
        }

        lastApiStatus = "OK";
        liveMandiCache["all"] = { data: mapped, time: now };

        if (state === "all" || !state) return mapped;
        return mapped.filter(r => r.state === state);

    } catch (err) {
        console.error(`[Mandi] API error:`, err);
        if (err.name === "AbortError") lastApiStatus = "Timeout";
        else if (lastApiStatus === "idle" || lastApiStatus === "OK") lastApiStatus = err.message;
        return null;
    }
}

let activeMandiCat = "all";
let activeMandiState = "";
let activeMandiDistrict = "";
let lastPopulatedState = "";

function populateDistrictDropdown(data) {
    const select = document.getElementById("mandiDistrictFilter");
    if (!select) return;

    if (!activeMandiState) {
        select.innerHTML = `<option value="">— पहले राज्य चुनें —</option>`;
        select.disabled = true;
        activeMandiDistrict = "";
        lastPopulatedState = "";
        return;
    }

    if (lastPopulatedState === activeMandiState && select.options.length > 1) {
        if (activeMandiDistrict) {
            const exists = Array.from(select.options).some(o => o.value === activeMandiDistrict);
            if (exists) {
                select.value = activeMandiDistrict;
            }
        } else {
            select.value = "";
        }
        return;
    }

    const stateData = data.filter(r => r.state === activeMandiState);
    const districts = [...new Set(stateData.map(r => r.district).filter(Boolean))].sort();

    select.innerHTML = `<option value="">— जिला चुनें (${districts.length}) —</option>`;
    districts.forEach(d => {
        const opt = document.createElement("option");
        opt.value = d;
        opt.textContent = d;
        select.appendChild(opt);
    });
    select.disabled = districts.length === 0;

    if (districts.length > 0) {
        select.value = districts[0];
        activeMandiDistrict = districts[0];
    } else {
        activeMandiDistrict = "";
    }

    lastPopulatedState = activeMandiState;
}

async function renderMandi() {
    const tbody = document.getElementById("mandiTableBody");
    if (!tbody) return;

    if (!activeMandiState) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:30px;color:#888;font-size:14px;">
            👆 ${currentLang === "hi" ? "कृपया ऊपर से अपना <strong>राज्य</strong> चुनें" : "Please select your <strong>state</strong> above"}
        </td></tr>`;
        setText("bestMarketText", currentLang === "hi" ? "राज्य चुनने के बाद सुझाव दिखेगा।" : "Select a state to see recommendation.");
        const infoLine = document.getElementById("mandiInfoLine");
        if (infoLine) infoLine.style.display = "none";
        const updatedEl = document.getElementById("mandiUpdated");
        if (updatedEl) {
            updatedEl.textContent = currentLang === "hi" ? "राज्य चुनें" : "Select state";
            updatedEl.style.color = "#888";
        }
        return;
    }

    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:25px;color:#888;">
        ${currentLang === "hi" ? "लाइव मंडी भाव लोड हो रहे हैं..." : "Loading live mandi rates..."}
    </td></tr>`;

    const infoLine = document.getElementById("mandiInfoLine");
    if (infoLine) infoLine.style.display = "none";

    const liveData = await fetchLiveMandiRates(activeMandiState);

    let source;
    let isLive = false;

    if (liveData && liveData.length > 0) {
        source = liveData;
        isLive = true;
    } else {
        const sampleFiltered = SAMPLE_MANDI_DATA.filter(r => r.state === activeMandiState);
        source = sampleFiltered.length > 0 ? sampleFiltered : SAMPLE_MANDI_DATA;
    }

    populateDistrictDropdown(source);

    const updatedEl = document.getElementById("mandiUpdated");
    if (updatedEl) {
        if (isLive) {
            updatedEl.textContent = currentLang === "hi"
                ? `● लाइव डेटा — ${new Date().toLocaleTimeString("hi-IN")}`
                : `● Live data — ${new Date().toLocaleTimeString("en-IN")}`;
            updatedEl.style.color = "#2e7d32";
        } else {
            updatedEl.textContent = currentLang === "hi"
                ? "⚠️ नमूना भाव"
                : "⚠️ Sample rates";
            updatedEl.style.color = "#e65100";
        }
    }

    const query = (document.getElementById("mandiSearch")?.value || "").toLowerCase().trim();

    const filtered = source.filter(row => {
        if (row.state !== activeMandiState) return false;
        if (activeMandiDistrict && row.district !== activeMandiDistrict) return false;
        if (activeMandiCat !== "all" && row.cat !== activeMandiCat) return false;
        if (query) {
            const match =
                (row.crop + " " + (row.cropHi || "")).toLowerCase().includes(query) ||
                row.mandi.toLowerCase().includes(query) ||
                (row.district || "").toLowerCase().includes(query);
            if (!match) return false;
        }
        return true;
    });

    tbody.innerHTML = "";

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:25px;color:#888;">
            ${currentLang === "hi"
                ? `इस जिले (${activeMandiDistrict || activeMandiState}) में कोई भाव नहीं मिला।`
                : `No records for ${activeMandiDistrict || activeMandiState}.`}
        </td></tr>`;
        setText("bestMarketText", currentLang === "hi" ? "कोई डेटा नहीं।" : "No data.");
        return;
    }

    if (infoLine) {
        const uniqueMandis = new Set(filtered.map(r => r.mandi)).size;
        const locLabel = activeMandiDistrict
            ? `${activeMandiDistrict}, ${activeMandiState}`
            : activeMandiState;

        infoLine.innerHTML = currentLang === "hi"
            ? `📍 <strong>${locLabel}</strong> — <strong>${filtered.length}</strong> रिकॉर्ड, ${uniqueMandis} मंडियों से`
            : `📍 <strong>${locLabel}</strong> — <strong>${filtered.length}</strong> records from ${uniqueMandis} mandis`;
        infoLine.style.display = "flex";
    }

    const displayLimit = 200;
    const display = filtered.slice(0, displayLimit);

    display.forEach(row => {
        const avg = Math.round((row.min + row.max) / 2);
        const cropName = currentLang === "hi" ? (row.cropHi || row.crop) : row.crop;

        let mspBadge = `<small style="color:#888;">Market Price</small>`;
        if (row.msp > 0) {
            mspBadge = avg >= row.msp
                ? `<span class="msp-tag">${formatINR(row.msp)} (MSP ✓)</span>`
                : `<span class="msp-tag" style="background:#fee2e2;color:#b91c1c;">MSP: ${formatINR(row.msp)}</span>`;
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${escapeHTML(cropName)}</strong></td>
            <td class="mandi-mandi-cell">
                ${escapeHTML(row.mandi)}
                <small>📍 ${escapeHTML(row.district || row.state)}</small>
            </td>
            <td>${escapeHTML(row.state)}</td>
            <td>${formatINR(row.min)}</td>
            <td>${formatINR(row.max)}</td>
            <td><strong>${formatINR(avg)}</strong></td>
            <td>${mspBadge}</td>`;
        tbody.appendChild(tr);
    });

    if (filtered.length > displayLimit) {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td colspan="7" style="text-align:center;padding:15px;color:#888;font-size:12px;">
            ${currentLang === "hi"
                ? `कुल ${filtered.length} में से ${displayLimit} दिखा रहे हैं`
                : `Showing ${displayLimit} of ${filtered.length}`}
        </td>`;
        tbody.appendChild(tr);
    }

    let best = null, bestAvg = 0;
    filtered.forEach(row => {
        const avg = (row.min + row.max) / 2;
        if (avg > bestAvg) { bestAvg = avg; best = row; }
    });

    if (best) {
        const cleanName = currentLang === "hi" ? (best.cropHi || best.crop) : best.crop;
        const text = currentLang === "hi"
            ? `${best.mandi} (${best.district}) में ${cleanName} का भाव सबसे अधिक: ${formatINR(Math.round(bestAvg))}/क्विंटल।`
            : `Best in ${best.mandi} (${best.district}) for ${cleanName}: ${formatINR(Math.round(bestAvg))}/quintal.`;
        setText("bestMarketText", text);
    }
}

document.querySelectorAll("#mandiCategoryTabs .mandi-pill").forEach(pill => {
    pill.addEventListener("click", () => {
        document.querySelectorAll("#mandiCategoryTabs .mandi-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        activeMandiCat = pill.dataset.cat;
        renderMandi();
    });
});

document.getElementById("mandiStateFilter")?.addEventListener("change", async e => {
    activeMandiState = e.target.value;
    activeMandiDistrict = "";
    lastPopulatedState = "";

    const distSelect = document.getElementById("mandiDistrictFilter");
    if (distSelect) {
        if (!activeMandiState) {
            distSelect.innerHTML = `<option value="">— पहले राज्य चुनें —</option>`;
            distSelect.disabled = true;
        } else {
            distSelect.innerHTML = `<option value="">${currentLang === "hi" ? "लोड हो रहे हैं..." : "Loading..."}</option>`;
            distSelect.disabled = true;
        }
    }

    await renderMandi();
});

document.getElementById("mandiDistrictFilter")?.addEventListener("change", e => {
    activeMandiDistrict = e.target.value;
    renderMandi();
});

document.getElementById("mandiSearch")?.addEventListener("input", () => {
    renderMandi();
});

document.getElementById("voiceMandiSearch")?.addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
        showToast(currentLang === "hi" ? "माइक सपोर्ट उपलब्ध नहीं है" : "Voice not supported", "info");
        return;
    }
    const btn = document.getElementById("voiceMandiSearch");
    const rec = new SpeechRec();
    rec.lang = currentLang === "hi" ? "hi-IN" : "en-IN";
    btn?.classList.add("listening");
    showToast(currentLang === "hi" ? "🎙️ फसल का नाम बोलिए..." : "🎙️ Speak crop name...", "info");
    rec.onresult = e => {
        const text = e.results[0]?.[0]?.transcript?.trim();
        if (text) {
            const input = document.getElementById("mandiSearch");
            if (input) {
                input.value = text;
                renderMandi();
                showToast(`खोजा: ${text}`, "success");
            }
        }
    };
    rec.onerror = () => btn?.classList.remove("listening");
    rec.onend = () => btn?.classList.remove("listening");
    try { rec.start(); } catch (err) { btn?.classList.remove("listening"); }
});

document.getElementById("refreshMandi")?.addEventListener("click", async () => {
    liveMandiCache = {};
    lastPopulatedState = "";
    await renderMandi();
    showToast(currentLang === "hi" ? "मंडी भाव अपडेट हो गए 📈" : "Mandi rates refreshed 📈");
});

/* ---------- 9B. CROP DOCTOR (Plant.id API Integrated) ---------- */
const CROP_DISEASES_DB = {
    "wheat_yellow_leaves": { name: "गेहूं में पीलापन", crop: "गेहूं (Wheat)", icon: "🌾",
        cause: "नाइट्रोजन की कमी या जलभराव, अथवा पीला रतुआ।",
        organic: "1. अतिरिक्त पानी निकालें। 2. 5% नीम अर्क छिड़कें। 3. 200L पानी में 5L गोमूत्र + 2 किग्रा गुड़।",
        chemical: "",
        prevention: "संतुलित DAP + पोटाश डालें।" },
    "wheat_white_rust": { name: "पीला या भूरा रतुआ", crop: "गेहूं (Wheat)", icon: "🍂",
        cause: "फफूंद (Puccinia striiformis)।",
        organic: "खट्टी छाछ 1L + 15L पानी में मिलाकर स्प्रे।",
        chemical: "",
        prevention: "रतुआ-रोधी किस्में बोएं।" },
    "wheat_stem_borer": { name: "दीमक व जड़ माहू", crop: "गेहूं (Wheat)", icon: "🐛",
        cause: "दीमक का प्रकोप।",
        organic: "नीम खली 100 किग्रा/एकड़। बवेरिया बासियाना 1 किग्रा/एकड़।",
        chemical: "",
        prevention: "सड़ी हुई कंपोस्ट खाद ही प्रयोग करें।" },
    "paddy_spots_blight": { name: "धान का झुलसा", crop: "धान (Paddy)", icon: "🌾",
        cause: "बैक्टीरिया से धब्बे।",
        organic: "गोमूत्र 2L + हींग 200g + 100L पानी।",
        chemical: "",
        prevention: "अधिक यूरिया न डालें।" },
    "paddy_stem_borer": { name: "धान का तना छेदक", crop: "धान (Paddy)", icon: "🐛",
        cause: "तने के अंदर इल्ली।",
        organic: "फेरोमोन ट्रैप + ट्राइकोग्रामा कार्ड।",
        chemical: "",
        prevention: "रोपाई से पहले सिरे काटें।" },
    "mustard_aphid_sucking": { name: "सरसों का माहू", crop: "सरसों (Mustard)", icon: "🌼",
        cause: "रसचूसक कीड़े।",
        organic: "नीम तेल 3-5 मिली/L। पीले स्टिकी कार्ड।",
        chemical: "",
        prevention: "15-31 अक्टूबर में बुवाई।" },
    "potato_spots_blight": { name: "आलू का झुलसा", crop: "आलू (Potato)", icon: "🥔",
        cause: "फाइटोफ्थोरा फफूंद।",
        organic: "ट्राइकोडर्मा 5g/L।",
        chemical: "",
        prevention: "कोहरे में सिंचाई न करें।" },
    "tomato_leaf_curl": { name: "टमाटर का पर्ण कुंचन", crop: "टमाटर (Tomato)", icon: "🍅",
        cause: "सफेद मक्खी से वायरस।",
        organic: "पीले स्टिकी कार्ड, नीम तेल 3 मिली/L।",
        chemical: "",
        prevention: "एग्रोनेट में नर्सरी।" },
    "chana_wilt_root": { name: "चने का उकठा", crop: "चना (Chickpea)", icon: "🌱",
        cause: "Fusarium फफूंद।",
        organic: "ट्राइकोडर्मा 2 किग्रा + 100 किग्रा गोबर खाद।",
        chemical: "",
        prevention: "फसल चक्र अपनाएं।" },
    "cotton_stem_borer": { name: "कपास की गुलाबी सुंडी", crop: "कपास (Cotton)", icon: "☁️",
        cause: "सुंडी टिंडे में छेद।",
        organic: "फेरोमोन ट्रैप 8-10/एकड़।",
        chemical: "",
        prevention: "डंठल हटाएं।" }
};

let currentDoctorDiagnosisText = "";
let doctorImageFile = null;
let doctorImageUrl = null;

function setDoctorStatus(message, isError = false) {
    const status = document.getElementById("doctorStatus");
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("error", isError);
}

function clearDoctorPhoto() {
    if (doctorImageUrl) URL.revokeObjectURL(doctorImageUrl);
    doctorImageUrl = null;
    doctorImageFile = null;
    document.getElementById("doctorPhotoImage")?.removeAttribute("src");
    const preview = document.getElementById("doctorPhotoPreview");
    if (preview) preview.hidden = true;
    
    const camInput = document.getElementById("doctorCameraInput");
    const galInput = document.getElementById("doctorGalleryInput");
    if (camInput) camInput.value = "";
    if (galInput) galInput.value = "";
}

function readDoctorPhoto(file) {
    if (!file) return;
    const supportedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!supportedTypes.includes(file.type) || file.size > 8 * 1024 * 1024) {
        clearDoctorPhoto();
        setDoctorStatus(t("doctorImageInvalid"), true);
        return;
    }
    if (doctorImageUrl) URL.revokeObjectURL(doctorImageUrl);
    doctorImageFile = file;
    doctorImageUrl = URL.createObjectURL(file);
    const img = document.getElementById("doctorPhotoImage");
    const preview = document.getElementById("doctorPhotoPreview");
    if (img) img.src = doctorImageUrl;
    if (preview) preview.hidden = false;
    setDoctorStatus("");
}

function doctorFileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = String(reader.result || "");
            const comma = result.indexOf(",");
            if (comma < 0) reject(new Error("Could not read selected photo."));
            else resolve(result.slice(comma + 1));
        };
        reader.onerror = () => reject(reader.error || new Error("Could not read selected photo."));
        reader.readAsDataURL(file);
    });
}

async function diagnoseCropWithPlantId(crop, symptom, notes, imageFile) {
    const imageData = await doctorFileToBase64(imageFile);

    const payload = {
        images: [imageData],
        similar_images: true
    };

    const res = await fetch("/api/plant-health?details=treatment,common_names,description", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || `Plant.id API error: ${res.status}`);
    }

    const data = await res.json();
    const result = data.result;
    
    if (!result || !result.is_healthy && (!result.disease?.suggestions || result.disease.suggestions.length === 0)) {
        throw new Error("No disease detected in the photo.");
    }

    if (result.is_healthy) {
        return {
            name: currentLang === "hi" ? "पौधा स्वस्थ लग रहा है! 🌿" : "Plant looks healthy! 🌿",
            confidence: "high",
            cause: currentLang === "hi" ? "AI को फोटो में कोई बीमारी नहीं मिली।" : "AI didn't find any disease in the photo.",
            organic: currentLang === "hi" ? "नियमित देखभाल और सिंचाई जारी रखें।" : "Continue regular care and irrigation.",
            chemical: currentLang === "hi" ? "किसी दवा की जरूरत नहीं है।" : "No medicine is needed.",
            prevention: currentLang === "hi" ? "फसल की नियमित निगरानी करें।" : "Monitor the crop regularly."
        };
    }

    const topDisease = result.disease.suggestions[0];
    const treatment = topDisease.details?.treatment || {};
    const organic = treatment.biological?.join(", ") || treatment.prevention?.join(", ") || "No organic treatment found.";
    const chemical = treatment.chemical?.join(", ") || "No chemical treatment found.";

    return {
        name: topDisease.name || "Unknown Disease",
        confidence: `${Math.round(topDisease.probability * 100)}%`,
        cause: topDisease.details?.description || (currentLang === "hi" ? "AI द्वारा पहचाना गया।" : "Detected by AI."),
        organic: organic,
        chemical: chemical,
        prevention: treatment.prevention?.join(", ") || "Monitor regularly."
    };
}

function showDoctorDiagnosis(diagnosis, cropLabel) {
    setText("doctorCropName", cropLabel);
    setText("doctorDiseaseName", diagnosis.name);
    setText("doctorCause", `${diagnosis.cause} (${t("doctorConfidence")}: ${diagnosis.confidence})`);
    setText("doctorOrganicRemedy", diagnosis.organic);
    setText("doctorChemicalRemedy", diagnosis.chemical);
    setText("doctorPreventionTip", diagnosis.prevention);
    setText("doctorDiseaseIcon", "🩺");

    const resultBox = document.getElementById("doctorResultBox");
    if (resultBox) {
        resultBox.style.display = "block";
        resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    currentDoctorDiagnosisText = `${diagnosis.name}. ${diagnosis.cause}. ${diagnosis.organic}. ${diagnosis.chemical}. ${diagnosis.prevention}`;
}

document.getElementById("doctorCameraInput")?.addEventListener("change", event => readDoctorPhoto(event.target.files[0]));
document.getElementById("doctorGalleryInput")?.addEventListener("change", event => readDoctorPhoto(event.target.files[0]));
document.getElementById("removeDoctorPhoto")?.addEventListener("click", clearDoctorPhoto);

document.getElementById("checkDoctorBtn")?.addEventListener("click", async event => {
    const button = event.currentTarget;
    const crop = document.getElementById("doctorCropSelect").value;
    const symptom = document.getElementById("doctorSymptomSelect").value;
    const notes = document.getElementById("doctorExtraNotes")?.value.trim() || "";
    const cropLabel = document.getElementById("doctorCropSelect").selectedOptions[0].text;

    if (doctorImageFile) {
        button.disabled = true;
        setDoctorStatus(t("doctorAnalyzing"));
        try {
            const diagnosis = await diagnoseCropWithPlantId(crop, symptom, notes, doctorImageFile);
            showDoctorDiagnosis(diagnosis, cropLabel);
            setDoctorStatus("");
        } catch (error) {
            console.error("Crop photo diagnosis failed:", error);
            setDoctorStatus(`${t("doctorApiError")} ${error.message}`, true);
        } finally {
            button.disabled = false;
        }
        return;
    }

    // Fallback to Local Database if no photo
    const record = CROP_DISEASES_DB[`${crop}_${symptom}`] || {
        name: `${cropLabel} — ${currentLang === "hi" ? "संभावित पोषण या कीट समस्या" : "possible nutrient or pest issue"}`,
        crop: cropLabel,
        icon: "🩺",
        cause: currentLang === "hi" ? "यह केवल लक्षण-आधारित सामान्य जानकारी है।" : "This is general symptom-based information only.",
        organic: currentLang === "hi" ? "प्रभावित पौधों की साफ़ तस्वीर लें, पानी निकासी देखें और पत्तियों के दोनों तरफ कीटों की जांच करें।" : "Take a clear photo of affected plants, check drainage, and inspect both sides of leaves for pests.",
        chemical: t("doctorNoChemical"),
        prevention: currentLang === "hi" ? "खेत की नियमित निगरानी करें और फसल अवशेष हटाएं।" : "Monitor the field regularly and remove crop residues."
    };

    showDoctorDiagnosis({
        name: record.name,
        cause: record.cause,
        organic: record.organic,
        chemical: record.chemical,
        prevention: record.prevention,
        confidence: currentLang === "hi" ? "केवल लक्षण-आधारित" : "symptom-based only"
    }, record.crop);
    showToast(currentLang === "hi" ? "सामान्य लक्षण जानकारी तैयार 🩺" : "General symptom information ready 🩺", "success");
});

document.getElementById("doctorAudioBtn")?.addEventListener("click", function() {
    if (!currentDoctorDiagnosisText) return;
    toggleTTS(currentDoctorDiagnosisText, this);
});

/* ---------- 9C. SARKARI SCHEMES ---------- */
const SCHEMES_DATA = [
    { id: "pmkisan", cat: "financial", title: "प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)", badge: "₹6,000/वर्ष",
      desc: "भू-धारक किसानों को ₹6,000/वर्ष सीधे बैंक खाते में।",
      benefits: "₹6,000/वर्ष DBT।", eligibility: "सभी किसान जिनके नाम जमीन दर्ज है।",
      docs: "आधार, बैंक खाता, खतौनी, मोबाइल।",
      link: "https://pmkisan.gov.in/", portalName: "PM-Kisan Portal ↗" },
    { id: "pmfby", cat: "insurance", title: "प्रधानमंत्री फसल बीमा योजना (PMFBY)", badge: "फसल नुकसान भरपाई",
      desc: "सूखा, बाढ़, ओलावृष्टि से फसल बर्बाद होने पर बीमा क्लेम।",
      benefits: "खरीफ 2%, रबी 1.5% प्रीमियम।", eligibility: "अधिसूचित फसलों के किसान।",
      docs: "आधार, बैंक पासबुक, खसरा-खतौनी।",
      link: "https://pmfby.gov.in/", portalName: "PMFBY Portal ↗" },
    { id: "kcc", cat: "financial", title: "किसान क्रेडिट कार्ड (KCC)", badge: "4% ब्याज पर ₹3 लाख",
      desc: "खाद, बीज के लिए 4% ब्याज पर ₹3 लाख तक का ऋण।",
      benefits: "₹3 लाख तक 4% पर।", eligibility: "किसान, पशुपालक।",
      docs: "खतौनी, आधार, PAN, फोटो।",
      link: "https://www.myscheme.gov.in/schemes/kcc", portalName: "KCC Details ↗" },
    { id: "pmkusum", cat: "equipment", title: "PM कुसुम योजना (Solar Pump)", badge: "90% सोलर पंप सब्सिडी",
      desc: "सोलर पंप पर 60% सब्सिडी + 30% बैंक ऋण।",
      benefits: "डीजल/बिजली से मुक्ति।", eligibility: "जमीन + जल स्रोत।",
      docs: "खतौनी, आधार, बैंक पासबुक।",
      link: "https://pmkusum.mnre.gov.in/", portalName: "PM Kusum Portal ↗" },
    { id: "pmksy", cat: "equipment", title: "PM कृषि सिंचाई (Per Drop More Crop)", badge: "55%-80% ड्रिप सब्सिडी",
      desc: "ड्रिप/स्प्रिंकलर पर 55-80% अनुदान।",
      benefits: "40-50% पानी बचत।", eligibility: "सभी किसान (जल स्रोत हो)।",
      docs: "जमीन के कागज, आधार, बैंक पासबुक।",
      link: "https://pmksy.gov.in/", portalName: "PMKSY Portal ↗" },
    { id: "agrimachinery", cat: "equipment", title: "कृषि यंत्रीकरण (SMAM)", badge: "40-50% यंत्र सब्सिडी",
      desc: "ट्रैक्टर, रोटावेटर पर 40-50% सब्सिडी।",
      benefits: "भारी सब्सिडी।", eligibility: "किसान, FPO, CHC।",
      docs: "आधार, खतौनी, बैंक खाता।",
      link: "https://agrimachinery.nic.in/", portalName: "Agri Machinery ↗" },
    { id: "soilhealth", cat: "financial", title: "मृदा स्वास्थ्य कार्ड", badge: "मुफ्त मिट्टी परीक्षण",
      desc: "मिट्टी की जांच कर 12 पोषक तत्वों का कार्ड।",
      benefits: "20% खाद खर्च बचत।", eligibility: "सभी किसान।",
      docs: "मिट्टी नमूना, आधार।",
      link: "https://soilhealth.dac.gov.in/", portalName: "Soil Health ↗" },
    { id: "enam", cat: "financial", title: "राष्ट्रीय कृषि बाजार (e-NAM)", badge: "ऑनलाइन मंडी",
      desc: "1,400+ मंडियों से ऑनलाइन फसल बिक्री।",
      benefits: "पारदर्शी नीलामी।", eligibility: "सभी किसान।",
      docs: "आधार, बैंक पासबुक, मोबाइल।",
      link: "https://www.enam.gov.in/", portalName: "e-NAM Portal ↗" }
];

function renderSchemes(catFilter = "all") {
    const grid = document.getElementById("schemesGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const list = catFilter === "all" ? SCHEMES_DATA : SCHEMES_DATA.filter(s => s.cat === catFilter);

    list.forEach(item => {
        const card = document.createElement("div");
        card.className = "scheme-card";
        card.innerHTML = `
            <div>
                <div class="scheme-header">
                    <h3>${escapeHTML(item.title)}</h3>
                    <span class="scheme-badge ${item.cat}">${escapeHTML(item.badge)}</span>
                </div>
                <p class="scheme-desc">${escapeHTML(item.desc)}</p>
                <div class="scheme-info-rows">
                    <div><strong>🎁 लाभ:</strong> ${escapeHTML(item.benefits)}</div>
                    <div><strong>👤 पात्रता:</strong> ${escapeHTML(item.eligibility)}</div>
                    <div><strong>📄 दस्तावेज:</strong> ${escapeHTML(item.docs)}</div>
                </div>
            </div>
            <a href="${item.link}" target="_blank" rel="noopener" class="scheme-portal-btn">
                🏛️ ${escapeHTML(item.portalName)}
            </a>`;
        grid.appendChild(card);
    });
}

document.querySelectorAll("#schemeFilterPills .scheme-pill").forEach(pill => {
    pill.addEventListener("click", () => {
        document.querySelectorAll("#schemeFilterPills .scheme-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        renderSchemes(pill.dataset.schemeCat);
    });
});

/* ---------- 9D. PRINT ---------- */
document.getElementById("printLedgerBtn")?.addEventListener("click", () => {
    window.print();
});

/* ---------- 10. AI ASSISTANT (Gemini API) ---------- */
const chatArea = document.getElementById("chatArea");
let geminiApiKey = localStorage.getItem("kisanGeminiApiKey") || "";

function updateAIStatusBadge() {
    const aiStatus = document.querySelector(".ai-status");
    if (aiStatus) {
        if (geminiApiKey) {
            aiStatus.textContent = currentLang === "hi" ? "● जेमिनी AI एक्टिव" : "● Gemini AI Active";
            aiStatus.style.color = "#2e7d32";
        } else {
            aiStatus.textContent = currentLang === "hi" ? "● AI सहायक तैयार" : "● Assistant Ready";
            aiStatus.style.color = "";
        }
    }
}

function addChatMessage(text, type) {
    if (!chatArea) return;
    const msg = document.createElement("div");
    msg.className = `message ${type}-message`;

    if (type === "ai") {
        const escapedText = escapeHTML(text);
        const formatted = escapedText
            .replace(/\n\n/g, "</p><p>")
            .replace(/\n/g, "<br>")
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

        msg.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <p>${formatted}</p>
                <div class="message-actions">
                    <button type="button" class="tts-btn" data-tts-msg="${escapeHTML(text)}">
                        🔊 <span class="tts-label">${t("voiceListen")}</span>
                    </button>
                </div>
            </div>`;
    } else {
        msg.innerHTML = `
            <div class="message-avatar">👨‍🌾</div>
            <div class="message-content"><p>${escapeHTML(text)}</p></div>`;
    }

    chatArea.appendChild(msg);
    chatArea.scrollTop = chatArea.scrollHeight;
}

chatArea?.addEventListener("click", e => {
    const btn = e.target.closest(".tts-btn");
    if (!btn) return;
    toggleTTS(btn.dataset.ttsMsg, btn);
});

function toggleTTS(text, btn) {
    if (!("speechSynthesis" in window)) {
        showToast("Audio speech not supported in this browser", "info");
        return;
    }

    const wasSpeaking = btn && btn.classList.contains("speaking");

    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        document.querySelectorAll(".tts-btn").forEach(b => {
            b.classList.remove("speaking");
            b.innerHTML = `🔊 <span class="tts-label">${t("voiceListen")}</span>`;
        });
    }

    if (wasSpeaking) return;

    const cleanSpeechText = text.replace(/[*#_~`]/g, "").replace(/[\u{1F300}-\u{1FAFF}]/gu, "").trim();
    const utter = new SpeechSynthesisUtterance(cleanSpeechText);
    utter.lang = currentLang === "hi" ? "hi-IN" : "en-IN";
    utter.rate = 0.95;

    btn.classList.add("speaking");
    btn.innerHTML = `⏹️ <span class="tts-label">${t("voiceStop")}</span>`;

    utter.onend = () => {
        btn.classList.remove("speaking");
        btn.innerHTML = `🔊 <span class="tts-label">${t("voiceListen")}</span>`;
    };
    utter.onerror = () => {
        btn.classList.remove("speaking");
        btn.innerHTML = `🔊 <span class="tts-label">${t("voiceListen")}</span>`;
    };

    window.speechSynthesis.speak(utter);
}

function renderChatWelcome() {
    if (!chatArea) return;
    chatArea.innerHTML = "";
    addChatMessage(I18N[currentLang].aiWelcome1, "ai");
    addChatMessage(I18N[currentLang].aiWelcome2, "ai");
}

async function callGeminiAPI(query) {
    if (!geminiApiKey) return null;

    const farmContext = savedCrops.length > 0
        ? `Farmer's crops: ${savedCrops.map(c => `${c.name} (${c.area} acres)`).join(", ")}.`
        : "";
    const userProfileStr = farmerProfile ? `Farmer located in ${farmerProfile.district || ""}, ${farmerProfile.state || "India"}.` : "";

    const promptText = `You are "Smart Kisan Saathi AI", a friendly digital agronomist for Indian farmers.
${userProfileStr}
${farmContext}
Language: Respond in ${currentLang === "hi" ? "Hindi" : "Hinglish/English"}.
1. Practical, scientifically accurate advice.
2. For diseases/pests — cause, organic treatment, safe chemical dosage.
3. Concise, warm, bullet points.
4. Address farmer warmly (नमस्ते किसान भाई).

Question: ${query}`;

    const models = ["gemini-1.5-flash", "gemini-2.0-flash", "gemini-2.5-flash"];
    let lastError = null;

    for (const model of models) {
        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiApiKey}`;
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: promptText }] }],
                    generationConfig: { temperature: 0.7, maxOutputTokens: 600 }
                })
            });

            if (res.ok) {
                const data = await res.json();
                return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
            }

            const errJson = await res.json().catch(() => ({}));
            lastError = new Error(errJson.error?.message || `API Error: ${res.status}`);
            if (res.status !== 404) throw lastError;
        } catch (e) {
            lastError = e;
            if (!String(e.message).includes("404") && !String(e.message).includes("not found")) {
                throw e;
            }
        }
    }

    throw lastError || new Error("Gemini AI request failed");
}

function getFarmingAdvice(q) {
    const s = q.toLowerCase();
    const hi = currentLang === "hi";

    if (s.includes("wheat") || s.includes("गेहूं")) {
        if (s.includes("fertilizer") || s.includes("खाद") || s.includes("dap") || s.includes("यूरिया")) {
            return hi
                ? "🌾 गेहूं खाद:\n• बुवाई: 1 बैग DAP (50 किग्रा) + 20 किग्रा MOP/एकड़।\n• पहली सिंचाई (CRI 21 दिन): 45 किग्रा यूरिया + 5 किग्रा जिंक सल्फेट।\n• दूसरी सिंचाई: 35-40 किग्रा यूरिया।"
                : "🌾 Wheat fertilizer:\n• Sowing: 50kg DAP + 20kg Potash/acre.\n• CRI (21 days): 45kg Urea + 5kg Zinc.\n• Tillering: 40kg Urea.";
        }
        if (s.includes("rust") || s.includes("रतुआ")) {
            return hi
                ? "🌾 पीला रतुआ:\n• टिल्ट (प्रोपिकोनाजोल 25% EC) 200 मिली/200L पानी/एकड़ स्प्रे करें।"
                : "🌾 Yellow Rust:\n• Spray Tilt (Propiconazole 25% EC) 200ml/200L water/acre.";
        }
    }

    if (s.includes("paddy") || s.includes("rice") || s.includes("धान")) {
        return hi
            ? "🌾 धान:\n• झुलसा: वैलिडामाइसिन 2 मिली/L।\n• तना छेदक: कोराजन 60 मिली/एकड़।\n• खाद: DAP + पोटाश बेसल।"
            : "🌾 Paddy:\n• Blight: Validamycin 2ml/L.\n• Stem borer: Coragen 60ml/acre.\n• Fertilizer: DAP+Potash basal.";
    }

    if (s.includes("mustard") || s.includes("सरसों")) {
        return hi
            ? "🌼 सरसों:\n• माहू: डाइमेथोएट 1.5 मिली/L या इमिडाक्लोप्रिड 0.5 मिली/L।\n• जैविक: 5% नीम तेल 3 मिली/L।"
            : "🌼 Mustard:\n• Aphids: Dimethoate 1.5ml/L or Imidacloprid 0.5ml/L.\n• Organic: Neem oil 3ml/L.";
    }

    if (s.includes("potato") || s.includes("आलू") || s.includes("blight")) {
        return hi
            ? "🥔 आलू झुलसा:\n• रिडोमिल गोल्ड 2.5g/L या कजेट 2g/L।"
            : "🥔 Potato blight:\n• Ridomil Gold 2.5g/L or Curzate 2g/L.";
    }

    if (s.includes("tomato") || s.includes("टमाटर")) {
        return hi
            ? "🍅 टमाटर:\n• पत्ता मरोड़: पेगासस 1.25g/L या एसिटामिप्रिड 0.5g/L।"
            : "🍅 Tomato:\n• Leaf curl: Pegasus 1.25g/L or Acetamiprid 0.5g/L.";
    }

    if (s.includes("chana") || s.includes("चना") || s.includes("wilt")) {
        return hi
            ? "🌱 चना:\n• उकठा: कॉपर ऑक्सीक्लोराइड 3g/L जड़ ड्रेंचिंग।\n• फली छेदक: प्रोक्लेम 0.5g/L।"
            : "🌱 Chana:\n• Wilt: Copper Oxychloride 3g/L root drench.\n• Pod borer: Proclaim 0.5g/L.";
    }

    if (s.includes("nano urea") || s.includes("नैनो")) {
        return hi
            ? "🧪 नैनो यूरिया:\n• 2-4 मिली/L (500ml/एकड़)।\n• पहला स्प्रे 30-35 दिन, दूसरा फूल से 1 हफ्ता पहले।"
            : "🧪 Nano Urea:\n• 2-4ml/L (500ml/acre).\n• First spray at 30-35 days.";
    }

    if (s.includes("organic") || s.includes("जैविक") || s.includes("जीवामृत")) {
        return hi
            ? "🌿 जीवामृत (1 एकड़):\n• 200L पानी + 10 किग्रा गोबर + 5-10L गोमूत्र + 1-2 किग्रा गुड़ + 1-2 किग्रा बेसन।\n• छांव में 3-5 दिन।"
            : "🌿 Jeevamrut (1 acre):\n• 200L water + 10kg dung + 5-10L urine + 1-2kg jaggery + 1-2kg gram flour.\n• Shade 3-5 days.";
    }

    if (s.includes("scheme") || s.includes("योजना") || s.includes("pm kisan") || s.includes("kcc")) {
        return hi
            ? "🏛️ योजनाएं:\n• PM-KISAN: ₹6,000/वर्ष।\n• PMFBY: फसल बीमा।\n• KCC: 4% ब्याज पर ₹3 लाख।\n• PM कुसुम: सोलर पंप 90% सब्सिडी।"
            : "🏛️ Schemes:\n• PM-KISAN: ₹6,000/yr.\n• PMFBY: Crop insurance.\n• KCC: ₹3L loan @ 4%.\n• PM-KUSUM: 90% solar pump subsidy.";
    }

    if (s.includes("yellow") || s.includes("पीली") || s.includes("पीला")) {
        return hi
            ? "🍃 पीली पत्तियां:\n1. नाइट्रोजन कमी — यूरिया स्प्रे।\n2. जलभराव — पानी निकालें।\n3. जिंक/लोहा कमी — चिलेटेड जिंक।"
            : "🍃 Yellow leaves:\n1. Nitrogen — Urea spray.\n2. Waterlogging — drain.\n3. Zinc/Iron — chelated zinc spray.";
    }

    if (s.includes("irrigation") || s.includes("सिंचाई") || s.includes("पानी")) {
        return hi
            ? "💧 सिंचाई:\n• नाजुक अवस्थाओं में पानी की कमी न हो।\n• सुबह/शाम सिंचाई।\n• ड्रिप से 40% बचत।"
            : "💧 Irrigation:\n• No moisture drop at critical stages.\n• Morning/evening irrigation.\n• Drip saves 40%.";
    }

    if (s.includes("pest") || s.includes("कीट") || s.includes("कीड़ा")) {
        return hi
            ? "🐛 कीट (IPM):\n1. नीम तेल 2-3 मिली/L।\n2. पीले स्टिकी ट्रैप।\n3. ETL पार होने पर रसायन।"
            : "🐛 Pest (IPM):\n1. Neem oil 2-3ml/L.\n2. Yellow sticky traps.\n3. Chemical only after ETL.";
    }

    return hi
        ? "नमस्ते किसान भाई 🌱! सटीक सलाह के लिए फसल का नाम, अवस्था और लक्षण बताएं।\n\n💡 फसल डॉक्टर सेक्शन में भी जाएं।"
        : "Hello Farmer 🌱! For accurate advice, mention crop name, growth stage, and symptoms.\n\n💡 Try the Crop Doctor section.";
}

async function sendAIMessage() {
    const input = document.getElementById("aiInput");
    if (!input) return;
    const q = input.value.trim();
    if (!q) return;

    addChatMessage(q, "user");
    input.value = "";

    const typingId = "aiTyping_" + Date.now();
    const typingMsg = document.createElement("div");
    typingMsg.id = typingId;
    typingMsg.className = "message ai-message";
    typingMsg.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <div class="typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        </div>`;
    chatArea.appendChild(typingMsg);
    chatArea.scrollTop = chatArea.scrollHeight;

    let responseText = null;

    if (geminiApiKey) {
        try {
            responseText = await callGeminiAPI(q);
        } catch (err) {
            console.warn("Gemini Error:", err);
            showToast("Gemini Error: " + err.message, "error");
        }
    }

    if (!responseText) responseText = getFarmingAdvice(q);

    document.getElementById(typingId)?.remove();
    addChatMessage(responseText, "ai");
}

document.getElementById("sendAI")?.addEventListener("click", sendAIMessage);
document.getElementById("aiInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") sendAIMessage();
});

document.querySelectorAll(".suggested-questions button").forEach(btn => {
    btn.addEventListener("click", () => {
        const input = document.getElementById("aiInput");
        if (input) input.value = btn.dataset.question;
        sendAIMessage();
    });
});

/* Speech Recognition */
const voiceBtn = document.getElementById("voiceAI");
const voiceStatus = document.getElementById("voiceStatus");
let speechRecognition = null;

if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    speechRecognition = new SpeechRec();
    speechRecognition.continuous = false;
    speechRecognition.interimResults = false;

    speechRecognition.onstart = () => {
        voiceBtn?.classList.add("listening");
        if (voiceStatus) voiceStatus.style.display = "flex";
    };

    speechRecognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript;
        if (transcript) {
            const input = document.getElementById("aiInput");
            if (input) {
                input.value = transcript;
                sendAIMessage();
            }
        }
    };

    speechRecognition.onerror = (e) => {
        console.warn("Speech error:", e);
        showToast(t("voiceError"), "error");
        stopVoiceRecognition();
    };

    speechRecognition.onend = () => stopVoiceRecognition();
}

function stopVoiceRecognition() {
    voiceBtn?.classList.remove("listening");
    if (voiceStatus) voiceStatus.style.display = "none";
    try { speechRecognition?.stop(); } catch (e) {}
}

voiceBtn?.addEventListener("click", () => {
    if (!speechRecognition) {
        showToast(t("voiceNotSupported"), "error");
        return;
    }
    if (voiceBtn.classList.contains("listening")) {
        stopVoiceRecognition();
    } else {
        speechRecognition.lang = currentLang === "hi" ? "hi-IN" : "en-IN";
        try { speechRecognition.start(); } catch (e) { stopVoiceRecognition(); }
    }
});

document.getElementById("cancelVoiceBtn")?.addEventListener("click", stopVoiceRecognition);

/* ---------- 11. REMINDERS ---------- */
let reminders = safeGetJSON("kisanReminders", []);
const reminderForm = document.getElementById("reminderForm");

document.getElementById("openReminderForm")?.addEventListener("click", () => reminderForm.classList.add("show"));
document.getElementById("cancelReminder")?.addEventListener("click", () => {
    reminderForm.classList.remove("show");
    clearReminderForm();
});

document.getElementById("saveReminder")?.addEventListener("click", async () => {
    const task = document.getElementById("reminderTask").value.trim();
    const crop = document.getElementById("reminderCrop").value.trim();
    const date = document.getElementById("reminderDate").value;
    const time = document.getElementById("reminderTime").value;

    if (!task || !crop || !date || !time) {
        return showToast(currentLang === "hi" ? "सभी फ़ील्ड भरें" : "Fill all fields", "error");
    }

    reminders.push({ id: Date.now(), task, crop, date, time, completed: false, notified: false });
    safeSetJSON("kisanReminders", reminders);
    renderReminders();
    clearReminderForm();
    reminderForm.classList.remove("show");
    showToast(currentLang === "hi" ? "रिमाइंडर जोड़ा 🔔" : "Reminder added 🔔");

    if ("Notification" in window && Notification.permission === "default") {
        try {
            await Notification.requestPermission();
        } catch (error) {
            console.warn("Notification permission request failed:", error);
        }
    }
    checkDueReminders();
});

function checkDueReminders() {
    if (localStorage.getItem("kisanNotifications") === "off") return;
    const now = Date.now();
    let changed = false;

    reminders.forEach(reminder => {
        const dueAt = new Date(`${reminder.date}T${reminder.time}`).getTime();
        if (reminder.completed || reminder.notified || !Number.isFinite(dueAt) || dueAt > now) return;

        reminder.notified = true;
        changed = true;
        const body = `${reminder.task} — ${reminder.crop}`;
        if ("Notification" in window && Notification.permission === "granted") {
            try {
                new Notification("Kisan Saathi Reminder", { body });
            } catch (error) {
                console.warn("Could not display reminder notification:", error);
                showToast(body, "info");
            }
        } else {
            showToast(body, "info");
        }
    });

    if (changed) safeSetJSON("kisanReminders", reminders);
}

setInterval(checkDueReminders, 15000);
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkDueReminders();
});

function clearReminderForm() {
    ["reminderTask", "reminderCrop", "reminderDate", "reminderTime"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
}

function renderReminders() {
    const list = document.getElementById("reminderList");
    if (!list) return;

    if (reminders.length === 0) {
        list.innerHTML = `<p class="empty-message">${t("noReminders")}</p>`;
        updateReminderStats();
        return;
    }
    list.innerHTML = "";

    reminders.slice()
        .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`))
        .forEach(r => {
            const item = document.createElement("div");
            item.className = `reminder-item ${r.completed ? "reminder-completed" : ""}`;
            item.innerHTML = `
                <div class="reminder-icon">${r.completed ? "✅" : "🔔"}</div>
                <div class="reminder-info">
                    <h4>${escapeHTML(r.task)}</h4>
                    <p>🌾 ${escapeHTML(r.crop)}</p>
                </div>
                <div class="reminder-time">
                    📅 ${formatDate(r.date)}<br>🕐 ${escapeHTML(r.time)}
                </div>
                <div class="reminder-actions">
                    ${!r.completed ? `<button class="complete-btn" data-done="${r.id}">${t("completeBtn")}</button>` : ""}
                    <button class="delete-reminder" data-del-r="${r.id}">${t("deleteReminderBtn")}</button>
                </div>`;
            list.appendChild(item);
        });

    list.querySelectorAll("[data-done]").forEach(b =>
        b.addEventListener("click", () => completeReminder(+b.dataset.done)));
    list.querySelectorAll("[data-del-r]").forEach(b =>
        b.addEventListener("click", () => deleteReminder(+b.dataset.delR)));

    updateReminderStats();
}

function completeReminder(id) {
    const r = reminders.find(x => x.id === id);
    if (!r) return;
    r.completed = true;
    safeSetJSON("kisanReminders", reminders);
    renderReminders();
    showToast(currentLang === "hi" ? "पूरा हुआ ✅" : "Completed ✅");
}

function deleteReminder(id) {
    if (!confirm(currentLang === "hi" ? "यह रिमाइंडर हटाएं?" : "Delete this reminder?")) return;
    reminders = reminders.filter(x => x.id !== id);
    safeSetJSON("kisanReminders", reminders);
    renderReminders();
}

function updateReminderStats() {
    const total = reminders.length;
    const done = reminders.filter(r => r.completed).length;
    setText("totalReminders", total);
    setText("pendingReminders", total - done);
    setText("completedReminders", done);
}

/* ---------- 12. PROFILE ---------- */
let farmerProfile = safeGetJSON("kisanProfile", null);
let currentAuthUser = null;

document.getElementById("saveProfile")?.addEventListener("click", async () => {
    const name = document.getElementById("farmerName").value.trim();
    const phone = document.getElementById("farmerPhone").value.trim();
    const village = document.getElementById("farmerVillage").value.trim();
    const district = document.getElementById("farmerDistrict").value.trim();
    const state = document.getElementById("farmerState").value.trim();
    const country = document.getElementById("farmerCountry").value.trim();

    if (!name || !district || !state || !country) {
        return showToast(currentLang === "hi" ? "नाम, जिला, राज्य और देश भरें" : "Fill in name, district, state, and country", "error");
    }

    const updatedProfile = {
        name, phone: currentAuthUser?.phone || phone,
        email: currentAuthUser?.email || farmerProfile?.email || "",
        village, district, state, country
    };
    if (currentAuthUser) {
        try {
            await saveRemoteProfile(currentAuthUser, updatedProfile);
        } catch (error) {
            console.error("Cloud profile save failed:", error);
            return showToast(error.message || t("authSetupError"), "error");
        }
    }
    farmerProfile = updatedProfile;
    safeSetJSON("kisanProfile", farmerProfile);
    updateProfile();
    
    document.getElementById("profileFormArea").style.display = "none";
    document.getElementById("editProfileBtn").style.display = "block";

    showToast(currentLang === "hi" ? "प्रोफ़ाइल सेव हुई 👨‍🌾" : "Profile saved 👨‍🌾");
});

document.getElementById("editProfileBtn")?.addEventListener("click", () => {
    document.getElementById("profileFormArea").style.display = "block";
    document.getElementById("editProfileBtn").style.display = "none";
});

document.getElementById("savePasswordBtn")?.addEventListener("click", async () => {
    const newPass = document.getElementById("profileNewPassword").value;
    const confirmPass = document.getElementById("profileConfirmPassword").value;

    if (!newPass || !confirmPass) {
        return showToast(currentLang === "hi" ? "दोनों पासवर्ड भरें" : "Fill both passwords", "error");
    }
    if (newPass !== confirmPass) {
        return showToast(t("authPasswordsDontMatch"), "error");
    }
    if (newPass.length < 8) {
        return showToast(currentLang === "hi" ? "पासवर्ड 8 अक्षर से बड़ा हो" : "Password must be 8+ characters", "error");
    }

    if (!supabaseClient || !currentAuthUser) {
        return showToast(currentLang === "hi" ? "क्लाउड से connect नहीं है" : "Not connected to cloud", "error");
    }

    const btn = document.getElementById("savePasswordBtn");
    const originalText = btn.textContent;
    btn.textContent = "Updating...";
    btn.disabled = true;

    try {
        const { error } = await supabaseClient.auth.updateUser({ password: newPass });
        if (error) throw error;

        showToast(t("authPasswordChanged"), "success");
        document.getElementById("profileNewPassword").value = "";
        document.getElementById("profileConfirmPassword").value = "";
    } catch (err) {
        showToast(err.message || "Password update failed", "error");
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
    }
});

function updateProfile() {
    if (!farmerProfile) {
        updateGreeting(currentLang);
        return;
    }

    const f = id => document.getElementById(id);
    if (f("farmerName")) f("farmerName").value = farmerProfile.name || "";
    if (f("farmerPhone")) {
        f("farmerPhone").value = currentAuthUser?.phone || farmerProfile.phone || "";
        f("farmerPhone").readOnly = Boolean(currentAuthUser);
    }
    if (f("farmerVillage")) f("farmerVillage").value = farmerProfile.village || "";
    if (f("farmerDistrict")) f("farmerDistrict").value = farmerProfile.district || "";
    if (f("farmerState")) f("farmerState").value = farmerProfile.state || "";
    if (f("farmerCountry")) f("farmerCountry").value = farmerProfile.country || "India";

    const fullLoc = [farmerProfile.village, farmerProfile.district, farmerProfile.state, farmerProfile.country]
        .filter(Boolean).join(", ");

    updateGreeting(currentLang);

    setText("profileDisplayName", farmerProfile.name || "Farmer");
    setText("profileLocation", fullLoc || "India");
    setText("topName", farmerProfile.name || "Farmer");
    setText("topLocation", [farmerProfile.state, farmerProfile.country].filter(Boolean).join(", ") || "India");
    setText("mobileMenuProfileName", farmerProfile.name || "Farmer");
    setText("mobileMenuProfileLocation", [farmerProfile.state, farmerProfile.country].filter(Boolean).join(", ") || "India");

    const initials = (farmerProfile.name || "F")
        .split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase();
    setText("profileAvatar", initials);
    setText("topAvatar", initials);

    if (farmerProfile.name) {
        const formArea = document.getElementById("profileFormArea");
        const editBtn = document.getElementById("editProfileBtn");
        if (formArea) formArea.style.display = "none";
        if (editBtn) editBtn.style.display = "block";
    }

    if (farmerProfile.state && !activeMandiState) {
        const stateSelect = document.getElementById("mandiStateFilter");
        if (stateSelect) {
            const hasOption = Array.from(stateSelect.options).some(o => o.value === farmerProfile.state);
            if (hasOption) {
                stateSelect.value = farmerProfile.state;
                activeMandiState = farmerProfile.state;
                renderMandi();
            }
        }
    }
}

/* ---------- 13. PROFIT CALCULATOR ---------- */
document.getElementById("calculateProfit")?.addEventListener("click", () => {
    const name = document.getElementById("profitCropName").value.trim();
    const area = parseFloat(document.getElementById("profitArea").value);
    const production = parseFloat(document.getElementById("production").value);
    const price = parseFloat(document.getElementById("sellingPrice").value);
    const cost = parseFloat(document.getElementById("totalCost").value);

    if (!name || isNaN(area) || area <= 0 || isNaN(production) || production <= 0 ||
        isNaN(price) || price <= 0 || isNaN(cost) || cost < 0) {
        return showToast(currentLang === "hi" ? "सही जानकारी भरें" : "Enter valid details", "error");
    }

    const income = production * price;
    const profit = income - cost;

    setText("resultProduction", `${name} — ${production} ${currentLang === "hi" ? "क्विंटल" : "Quintal"}`);
    setText("resultIncome", formatINR(income));
    setText("resultExpense", formatINR(cost));
    setText("resultProfit", formatINR(profit));

    showToast(`${currentLang === "hi" ? "लाभ" : "Profit"}: ${formatINR(profit)}`,
        profit >= 0 ? "success" : "error");
});

document.getElementById("clearProfit")?.addEventListener("click", () => {
    ["profitCropName", "profitArea", "production", "sellingPrice", "totalCost"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    setText("resultProduction", currentLang === "hi" ? "0 क्विंटल" : "0 Quintal");
    setText("resultIncome", "₹0");
    setText("resultExpense", "₹0");
    setText("resultProfit", "₹0");
});

/* ---------- 14. DARK MODE ---------- */
const darkToggle = document.getElementById("darkModeToggle");

if (localStorage.getItem("kisanDarkMode") === "on") {
    document.body.classList.add("dark-mode");
    if (darkToggle) darkToggle.checked = true;
}

darkToggle?.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode", this.checked);
    localStorage.setItem("kisanDarkMode", this.checked ? "on" : "off");
});

/* ---------- 15. NOTIFICATIONS ---------- */
const notifToggle = document.getElementById("notificationToggle");

if (localStorage.getItem("kisanNotifications") === "off" && notifToggle) {
    notifToggle.checked = false;
}

notifToggle?.addEventListener("change", function () {
    localStorage.setItem("kisanNotifications", this.checked ? "on" : "off");
    showToast(
        this.checked
            ? (currentLang === "hi" ? "सूचनाएं चालू 🔔" : "Notifications enabled 🔔")
            : (currentLang === "hi" ? "सूचनाएं बंद 🔕" : "Notifications disabled 🔕"),
        "info"
    );

    if (this.checked && "Notification" in window && Notification.permission !== "granted") {
        Notification.requestPermission();
    }
});

/* ---------- 16. LANGUAGE ---------- */
document.getElementById("settingsLanguage")?.addEventListener("change", e => {
    applyLanguage(e.target.value);
    updateApiKeyUI();
});

/* ---------- 16B. GEMINI API KEY, BACKUP, PWA ---------- */
const geminiKeyInput = document.getElementById("geminiApiKey");
const apiKeyBadge = document.getElementById("apiKeyBadge");

function updateApiKeyUI() {
    geminiApiKey = localStorage.getItem("kisanGeminiApiKey") || "";
    if (geminiKeyInput) geminiKeyInput.value = geminiApiKey;
    if (apiKeyBadge) {
        if (geminiApiKey) {
            apiKeyBadge.className = "key-badge configured";
            apiKeyBadge.textContent = t("keyActive");
        } else {
            apiKeyBadge.className = "key-badge not-configured";
            apiKeyBadge.textContent = t("keyNotConfigured");
        }
    }
    updateAIStatusBadge();
}

document.getElementById("toggleApiKeyVis")?.addEventListener("click", () => {
    if (!geminiKeyInput) return;
    geminiKeyInput.type = geminiKeyInput.type === "password" ? "text" : "password";
});

document.getElementById("saveApiKeyBtn")?.addEventListener("click", () => {
    if (!geminiKeyInput) return;
    const val = geminiKeyInput.value.trim();
    if (val) {
        localStorage.setItem("kisanGeminiApiKey", val);
        showToast(t("apiKeySaved"), "success");
    } else {
        localStorage.removeItem("kisanGeminiApiKey");
        showToast(t("apiKeyRemoved"), "info");
    }
    updateApiKeyUI();
});

document.getElementById("exportDataBtn")?.addEventListener("click", () => {
    const backupData = {
        app: "Smart Kisan Saathi", version: "4.0",
        exportDate: new Date().toISOString(),
        crops: safeGetJSON("kisanCrops", []),
        transactions: safeGetJSON("kisanTransactions", []),
        reminders: safeGetJSON("kisanReminders", []),
        profile: safeGetJSON("kisanProfile", null),
        settings: {
            lang: localStorage.getItem("kisanLanguage") || "en",
            darkMode: localStorage.getItem("kisanDarkMode") || "off"
        }
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kisan_saathi_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(t("backupSuccess"), "success");
});

document.getElementById("importFileInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            if (!data || typeof data !== "object" || Array.isArray(data) ||
                !Array.isArray(data.crops) || !Array.isArray(data.transactions) ||
                !Array.isArray(data.reminders) ||
                !data.settings || typeof data.settings !== "object" || Array.isArray(data.settings) ||
                !["en", "hi"].includes(data.settings.lang) ||
                !["on", "off"].includes(data.settings.darkMode) ||
                (data.profile !== null && (typeof data.profile !== "object" || Array.isArray(data.profile)))) {
                throw new Error("Invalid backup");
            }

            savedCrops = data.crops;
            safeSetJSON("kisanCrops", savedCrops);
            transactions = data.transactions;
            safeSetJSON("kisanTransactions", transactions);
            reminders = data.reminders;
            safeSetJSON("kisanReminders", reminders);
            farmerProfile = data.profile;
            if (farmerProfile) safeSetJSON("kisanProfile", farmerProfile);
            else localStorage.removeItem("kisanProfile");

            applyLanguage(data.settings.lang);
            document.body.classList.toggle("dark-mode", data.settings.darkMode === "on");
            if (darkToggle) darkToggle.checked = data.settings.darkMode === "on";
            localStorage.setItem("kisanDarkMode", data.settings.darkMode);

            renderCrops();
            renderTransactions();
            updateFinancialSummary();
            updateDashboardStats();
            renderExpenseChart();
            renderReminders();
            updateProfile();
            showToast(t("restoreSuccess"), "success");
        } catch (err) {
            console.error("Restore failed:", err);
            showToast(t("restoreFailed"), "error");
        }
        e.target.value = "";
    };
    reader.readAsText(file);
});

/* PWA */
if ("serviceWorker" in navigator && ["http:", "https:"].includes(window.location.protocol)) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(e => console.warn("SW reg failed", e));
    });
}

let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const c = document.getElementById("pwaInstallContainer");
    if (c) c.style.display = "flex";
});

document.getElementById("pwaInstallBtn")?.addEventListener("click", async () => {
    if (!deferredPrompt) {
        showToast("App already installed or not supported", "info");
        return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
        const c = document.getElementById("pwaInstallContainer");
        if (c) c.style.display = "none";
        showToast("App installed! 🌾", "success");
    }
    deferredPrompt = null;
});

/* ---------- 16C. ONLINE STATUS ---------- */
function updateOnlineStatus() {
    const badge = document.getElementById("offlineBadge");
    if (!badge) return;
    badge.hidden = navigator.onLine;
}
window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);

/* ---------- 17. QUICK ACTIONS ---------- */
document.querySelectorAll("[data-action]").forEach(btn => {
    btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        if (action === "add-crop") {
            showSection("crops-section");
            setTimeout(() => document.getElementById("openCropForm")?.click(), 100);
        } else if (action === "add-expense") {
            showSection("finance-section");
            setTimeout(() => document.getElementById("openFinanceForm")?.click(), 100);
        } else if (action === "calc-profit") {
            showSection("profit-section");
        } else if (action === "ask-ai") {
            showSection("ai-section");
            setTimeout(() => document.getElementById("aiInput")?.focus(), 200);
        } else if (action === "crop-doctor") {
            showSection("doctor-section");
        } else if (action === "mandi-rates") {
            showSection("mandi-section");
        } else if (action === "sarkari-schemes") {
            showSection("schemes-section");
        }
    });
});

/* ---------- 18. INIT & AUTH ---------- */
let supabaseClient = null;
let appInitialized = false;
let activationPromise = null;
let activeAuthUserId = null;
let isRecoveryFlow = false;
let failedLoginAttempts = 0;

function setAuthStatus(message, isError = false) {
    const status = document.getElementById("authStatus");
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("error", isError);
}

function setAuthBusy(isBusy) {
    document.querySelectorAll(".auth-submit, .auth-tab").forEach(b => b.disabled = isBusy);
}

function getAuthErrorMessage(error) {
    const message = String(error?.message || error || "");
    if (/failed to fetch|networkerror|network request failed|load failed/i.test(message)) {
        return t("authNetworkError");
    }
    return message || t("authSetupError");
}

function normalizePhoneNumber(value, countryCode = "91") {
    const entered = value.trim();
    const phone = entered.startsWith("+")
        ? `+${entered.slice(1).replace(/\D/g, "")}`
        : `+${countryCode}${entered.replace(/\D/g, "").replace(/^0+/, "")}`;
    return /^\+[1-9]\d{7,14}$/.test(phone) ? phone : null;
}

function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function switchAuthView(view) {
    const forms = {
        login: document.getElementById("phoneLoginForm"),
        signup: document.getElementById("phoneSignupForm"),
        forgot: document.getElementById("forgotPasswordForm"),
        reset: document.getElementById("resetPasswordForm")
    };

    Object.entries(forms).forEach(([key, form]) => {
        if (form) form.hidden = key !== view;
    });

    document.querySelectorAll(".auth-tab[data-auth-view]").forEach(button => {
        const active = button.dataset.authView === view;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
    });

    setAuthStatus("");
}

function detectRecoveryFlow() {
    const hash = window.location.hash || "";
    if (!hash) return false;
    const params = new URLSearchParams(hash.substring(1));
    return params.get("type") === "recovery" && Boolean(params.get("access_token"));
}

async function saveRemoteProfile(user, profile) {
    if (!supabaseClient) throw new Error("Not connected to cloud");
    const { error } = await supabaseClient
        .from("farmer_profiles")
        .upsert({
            user_id: user.id,
            phone: user.phone || profile.phone,
            email: user.email || profile.email || "",
            full_name: profile.name,
            village: profile.village || "",
            district: profile.district,
            state: profile.state,
            country: profile.country
        }, { onConflict: "user_id" });
    if (error) throw error;
}

async function loadRemoteProfile(user) {
    if (!supabaseClient) throw new Error("Not connected to cloud");
    const { data, error } = await supabaseClient
        .from("farmer_profiles")
        .select("full_name, phone, email, village, district, state, country")
        .eq("user_id", user.id)
        .maybeSingle();
    if (error) throw error;

    const metadata = user.user_metadata || {};
    const profile = {
        name: data?.full_name || metadata.full_name || "",
        phone: user.phone || metadata.phone || data?.phone || "",
        email: user.email || data?.email || "",
        village: data?.village || "",
        district: data?.district || metadata.district || "",
        state: data?.state || metadata.state || "",
        country: data?.country || metadata.country || "India"
    };
    if (!data) {
        try { await saveRemoteProfile(user, profile); }
        catch (e) { console.warn("Could not save initial profile:", e); }
    }
    return profile;
}

function reportCloudSyncFailure(error, entity) {
    console.error(`Cloud ${entity} sync failed:`, error);
    showToast(
        currentLang === "hi"
            ? `क्लाउड में ${entity === "crops" ? "फसलें" : "लेन-देन"} सेव नहीं हुए। इंटरनेट/क्लाउड जाँचें।`
            : `Could not sync ${entity} to the cloud. Check your connection.`,
        "error"
    );
}

async function syncCropsToCloud(cropsToSync) {
    if (!supabaseClient || !currentAuthUser) return;
    const { error } = await supabaseClient.rpc("sync_farmer_crops", {
        p_items: (cropsToSync || []).map(c => ({
            name: c.name,
            area: String(c.area || "0"),
            sowing: c.sowing || "",
            harvest: c.harvest || ""
        }))
    });
    if (error) throw error;
}

async function loadRemoteCrops(user) {
    if (!supabaseClient) return [];
    const { data, error } = await supabaseClient
        .from("farmer_crops")
        .select("name, area, sowing, harvest")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });
    if (error) throw error;
    return (data || []).map(r => ({
        name: r.name,
        area: r.area,
        sowing: r.sowing,
        harvest: r.harvest
    }));
}

async function syncTransactionsToCloud(transactionsToSync) {
    if (!supabaseClient || !currentAuthUser) return;
    const { error } = await supabaseClient.rpc("sync_farmer_transactions", {
        p_items: (transactionsToSync || []).map(t => ({
            type: t.type || "expense",
            category: t.category || "General",
            amount: Number(t.amount || 0),
            description: t.desc || t.description || "",
            date: t.date || ""
        }))
    });
    if (error) throw error;
}

async function loadRemoteTransactions(user) {
    if (!supabaseClient) return [];
    const { data, error } = await supabaseClient
        .from("farmer_transactions")
        .select("type, category, amount, description, date")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });
    if (error) throw error;
    return (data || []).map((r, i) => ({
        id: Date.now() + i,
        type: r.type,
        category: r.category,
        amount: Number(r.amount),
        desc: r.description || "",
        date: r.date
    }));
}

async function activateCloudSession(session) {
    if (!session?.user) return;
    if (activeAuthUserId === session.user.id && appInitialized) return;
    if (activationPromise) return activationPromise;

    activationPromise = (async () => {
        currentAuthUser = session.user;
        document.body.classList.add("auth-pending");

        let profile = null;
        try {
            profile = await loadRemoteProfile(session.user);
        } catch (err) {
            console.warn("Remote profile load failed, using local fallback:", err);
            profile = farmerProfile || safeGetJSON("kisanProfile", null);
        }

        if (!profile || !profile.name) {
            const meta = session.user.user_metadata || {};
            profile = {
                name: (profile && profile.name) || meta.full_name || "",
                phone: session.user.phone || meta.phone || (profile && profile.phone) || "",
                email: session.user.email || (profile && profile.email) || "",
                village: (profile && profile.village) || "",
                district: (profile && profile.district) || meta.district || "",
                state: (profile && profile.state) || meta.state || "",
                country: (profile && profile.country) || meta.country || "India"
            };
        }

        farmerProfile = profile;
        safeSetJSON("kisanProfile", profile);
        localStorage.removeItem("kisanGuestMode");
        activeAuthUserId = session.user.id;
        document.body.classList.remove("auth-pending");
        document.body.classList.remove("auth-guest");
        document.body.classList.add("auth-authenticated");

        try {
            const remoteCrops = await loadRemoteCrops(session.user);
            if (remoteCrops && remoteCrops.length > 0) {
                savedCrops = remoteCrops;
                safeSetJSON("kisanCrops", savedCrops);
            } else if (savedCrops && savedCrops.length > 0) {
                await syncCropsToCloud(savedCrops);
            }
        } catch (e) { reportCloudSyncFailure(e, "crops"); }

        try {
            const remoteTx = await loadRemoteTransactions(session.user);
            if (remoteTx && remoteTx.length > 0) {
                transactions = remoteTx;
                safeSetJSON("kisanTransactions", transactions);
            } else if (transactions && transactions.length > 0) {
                await syncTransactionsToCloud(transactions);
            }
        } catch (e) { reportCloudSyncFailure(e, "transactions"); }

        if (!appInitialized) {
            appInitialized = true;
            initAppData();
        } else {
            updateProfile();
            renderCrops();
            renderTransactions();
            updateFinancialSummary();
            updateDashboardStats();
            renderExpenseChart();
        }

        updateGreeting(currentLang);
    })();

    try {
        await activationPromise;
    } finally {
        activationPromise = null;
    }
}

async function signOutCloudUser() {
    if (!supabaseClient) return;
    const { error } = await supabaseClient.auth.signOut();
    if (error) { showToast(error.message, "error"); return; }

    ["kisanCrops", "kisanTransactions", "kisanReminders", "kisanProfile", "kisanLastWeather", "kisanGuestMode"]
        .forEach(k => localStorage.removeItem(k));

    savedCrops = [];
    transactions = [];
    reminders = [];
    farmerProfile = null;
    currentAuthUser = null;
    activeAuthUserId = null;
    appInitialized = false;
    liveMandiCache = {};
    activeMandiState = "";
    activeMandiDistrict = "";
    lastPopulatedState = "";
    failedLoginAttempts = 0;

    document.body.classList.remove("auth-authenticated", "auth-pending", "auth-guest");
    closeMobileProfileMenu();
    switchAuthView("login");
    updateGreeting(currentLang);
    showToast(currentLang === "hi" ? "लॉगआउट हो गया — डेटा साफ़" : "Logged out — data cleared", "info");
}

document.querySelectorAll("[data-auth-view]").forEach(button => {
    button.addEventListener("click", () => switchAuthView(button.dataset.authView));
});

document.getElementById("continueAsGuest")?.addEventListener("click", () => {
    safeSetJSON("kisanGuestMode", true);
    document.body.classList.remove("auth-pending");
    document.body.classList.add("auth-authenticated", "auth-guest");
    switchAuthView("login");
});

document.getElementById("guestAccountButton")?.addEventListener("click", () => {
    localStorage.removeItem("kisanGuestMode");
    document.body.classList.remove("auth-authenticated", "auth-guest");
    switchAuthView("login");
});

/* ---------- LOGIN ---------- */
document.getElementById("phoneLoginForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const identifier = form.elements.namedItem("identifier").value.trim();
    const password = form.elements.namedItem("password").value;

    if (!identifier || !password) {
        setAuthStatus(t("authRequiredFields"), true);
        return;
    }

    if (!isValidEmail(identifier)) {
        setAuthStatus(t("authInvalidIdentifier"), true);
        return;
    }
    const credentials = { email: identifier.toLowerCase(), password };

    setAuthBusy(true);
    setAuthStatus(t("authLoading"));

    try {
        if (!supabaseClient) throw new Error(t("authSetupError"));
        
        const { data, error } = await supabaseClient.auth.signInWithPassword(credentials);
        
        if (error) throw error;
        if (!data.session) throw new Error(t("authSetupError"));
        
        failedLoginAttempts = 0;
        await activateCloudSession(data.session);
        setAuthStatus("");
        
    } catch (error) {
        const isInvalidLogin = error.message?.toLowerCase().includes("invalid") || 
                               error.message?.toLowerCase().includes("credentials");
        
        if (isInvalidLogin) {
            failedLoginAttempts++;
            const attemptsLeft = 3 - failedLoginAttempts;

            if (failedLoginAttempts >= 3) {
                setAuthStatus(t("authTooManyAttempts"), true);
                
                setTimeout(() => {
                    switchAuthView("forgot");
                    
                    if (identifier.includes("@")) {
                        document.getElementById("forgotEmail").value = identifier.toLowerCase();
                    }
                    
                    setAuthStatus(t("authEnterEmailToReset"), false);
                    failedLoginAttempts = 0;
                }, 1500);
            } else {
                const msg = t("authAttemptsLeft").replace("{n}", attemptsLeft);
                setAuthStatus(msg, true);
            }
        } else {
            setAuthStatus(getAuthErrorMessage(error), true);
        }
    } finally {
        setAuthBusy(false);
    }
});

/* ---------- SIGNUP ---------- */
document.getElementById("phoneSignupForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;

    const email = form.elements.namedItem("email").value.trim().toLowerCase();
    const countryCode = form.elements.namedItem("countryCode").value;
    const phoneInput = form.elements.namedItem("phone").value.trim();
    const phone = phoneInput ? normalizePhoneNumber(phoneInput, countryCode) : "";
    const password = form.elements.namedItem("password").value;
    const confirmPassword = form.elements.namedItem("confirmPassword").value;
    const details = {
        name: form.elements.namedItem("name").value.trim(),
        district: form.elements.namedItem("district").value.trim(),
        state: form.elements.namedItem("state").value.trim(),
        country: form.elements.namedItem("country").value.trim()
    };

    if (!email) { setAuthStatus(t("authEmailRequired"), true); return; }
    if (password !== confirmPassword) {
        setAuthStatus(t("authPasswordsDontMatch"), true);
        return;
    }
    if (!isValidEmail(email)) {
        setAuthStatus(currentLang === "hi" ? "सही email डालें" : "Enter valid email", true);
        return;
    }
    if (phoneInput && !phone) { setAuthStatus(t("authPhoneFormat"), true); return; }
    if (!details.name || !details.district || !details.state || !details.country) {
        setAuthStatus(t("authRequiredFields"), true); return;
    }

    setAuthBusy(true);
    setAuthStatus(t("authLoading"));

    try {
        if (!supabaseClient) throw new Error(t("authSetupError"));

        const { data, error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: details.name,
                    phone,
                    district: details.district,
                    state: details.state,
                    country: details.country
                }
            }
        });
        if (error) throw error;
        
        if (!data.session) {
            setAuthStatus(currentLang === "hi" ? "खाता बन गया! अपना ईमेल चेक करें और वेरिफाई करने के बाद लॉगिन करें।" : "Account created! Please check your email to verify and login.", false);
            switchAuthView("login"); 
            return;
        }

        farmerProfile = {
            name: details.name,
            phone: phone,
            email: email,
            village: "",
            district: details.district,
            state: details.state,
            country: details.country
        };
        await saveRemoteProfile(data.user, farmerProfile);
        safeSetJSON("kisanProfile", farmerProfile);
        updateProfile();

        try {
            await activateCloudSession(data.session);
        } catch (actErr) {
            console.warn("Profile activation failed, but local profile is set:", actErr);
            document.body.classList.add("auth-authenticated");
            if (!appInitialized) {
                appInitialized = true;
                initAppData();
            }
        }

        updateProfile();
        updateGreeting(currentLang);
        setAuthStatus("");
    } catch (error) {
        setAuthStatus(getAuthErrorMessage(error), true);
    } finally {
        setAuthBusy(false);
    }
});

/* ---------- FORGOT PASSWORD ---------- */
document.getElementById("forgotPasswordForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.namedItem("email").value.trim().toLowerCase();

    if (!email || !isValidEmail(email)) {
        setAuthStatus(currentLang === "hi" ? "सही email डालें" : "Enter valid email", true);
        return;
    }

    setAuthBusy(true);
    setAuthStatus(t("authLoading"));

    try {
        if (!supabaseClient) throw new Error(t("authSetupError"));

        const redirectTo = window.location.origin + window.location.pathname;

        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) throw error;

        setAuthStatus(t("authResetSent"));
        setTimeout(() => {
            switchAuthView("login");
            setAuthStatus("");
        }, 4000);
    } catch (error) {
        setAuthStatus(getAuthErrorMessage(error), true);
    } finally {
        setAuthBusy(false);
    }
});

/* ---------- RESET PASSWORD ---------- */
document.getElementById("resetPasswordForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const newPass = form.elements.namedItem("newPassword").value;
    const confirmPass = form.elements.namedItem("confirmPassword").value;

    if (newPass !== confirmPass) {
        setAuthStatus(t("authPasswordsDontMatch"), true);
        return;
    }
    if (newPass.length < 8) {
        setAuthStatus(currentLang === "hi" ? "Password कम से कम 8 अक्षर का हो" : "Password must be at least 8 characters", true);
        return;
    }

    setAuthBusy(true);
    setAuthStatus(t("authLoading"));

    try {
        if (!supabaseClient) throw new Error(t("authSetupError"));

        const { error } = await supabaseClient.auth.updateUser({ password: newPass });
        if (error) throw error;

        setAuthStatus(t("authPasswordUpdated"));

        if (window.history?.replaceState) {
            window.history.replaceState(null, "", window.location.pathname);
        }

        setTimeout(async () => {
            try { await supabaseClient.auth.signOut(); } catch (e) {}
            document.body.classList.remove("auth-authenticated");
            isRecoveryFlow = false;
            switchAuthView("login");
            setAuthStatus("");
        }, 2500);
    } catch (error) {
        setAuthStatus(getAuthErrorMessage(error), true);
    } finally {
        setAuthBusy(false);
    }
});

document.getElementById("mobileLogoutButton")?.addEventListener("click", signOutCloudUser);
document.getElementById("logoutButton")?.addEventListener("click", signOutCloudUser);

/* ---------- INITIALIZE CLOUD AUTH ---------- */
async function initializeCloudAuth() {
    document.body.classList.add("auth-pending");

    isRecoveryFlow = detectRecoveryFlow();

    try {
        if (!window.supabase?.createClient) throw new Error(t("authSetupError"));
        supabaseClient = window.supabase.createClient(
            window.SUPABASE_CONFIG.url,
            window.SUPABASE_CONFIG.publishableKey
        );

        supabaseClient.auth.onAuthStateChange((event, session) => {
            if (event === "PASSWORD_RECOVERY") {
                isRecoveryFlow = true;
                document.body.classList.remove("auth-pending");
                document.body.classList.remove("auth-authenticated");
                switchAuthView("reset");
                return;
            }

            if (session && ["SIGNED_IN", "TOKEN_REFRESHED", "USER_UPDATED"].includes(event)) {
                if (isRecoveryFlow) return;

                activateCloudSession(session).catch(error => {
                    console.error("Cloud profile load failed:", error);
                    setAuthStatus(getAuthErrorMessage(error), true);
                });
            } else if (event === "SIGNED_OUT") {
                currentAuthUser = null;
                activeAuthUserId = null;
                document.body.classList.remove("auth-authenticated", "auth-pending");
            }
        });

        const { data, error } = await supabaseClient.auth.getSession();
        if (error) throw error;

        if (isRecoveryFlow) {
            document.body.classList.remove("auth-pending");
            switchAuthView("reset");
            return;
        }

        if (data.session) await activateCloudSession(data.session);
        else document.body.classList.remove("auth-pending");
    } catch (error) {
        console.error("Supabase initialization failed:", error);
        document.body.classList.remove("auth-pending");
        setAuthStatus(getAuthErrorMessage(error), true);
    }
}

function initAppData() {
    appInitialized = true;
    applyLanguage(currentLang);
    renderCrops();
    renderTransactions();
    updateFinancialSummary();
    updateDashboardStats();
    renderExpenseChart();
    renderReminders();
    renderMandi();
    renderSchemes("all");
    renderChatWelcome();
    updateProfile();
    updateApiKeyUI();
    updateOnlineStatus();
}

/* ✅ NEW SAFE INIT LOGIC (Wait for Supabase to load) */
function init() {
    document.body.classList.add("auth-authenticated");
    document.body.classList.remove("auth-pending", "auth-guest");
    localStorage.removeItem("kisanGuestMode");
    updateOnlineStatus();
    initAppData();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
