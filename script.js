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
        authTitle: "Welcome back, farmer",
        authSubtitle: "Sign in or create an account to unlock online services, or continue as a guest.",
        authSignupTitle: "Create your account",
        authSignupSubtitle: "Verify your email address to unlock online services.",
        authEyebrow: "YOUR FARM, IN GOOD HANDS",
        authVisualBadge: "🌱 SMART FARMING, SIMPLIFIED",
        authLoginTab: "Login", authSignupTab: "Create account",
        authGoogleSignIn: "Continue with Google",
        authContinueAsGuest: "Continue without an account",
        authLoginOrRegister: "Login / Register",
        authDivider: "or",
        authGuestNote: "Farm data stays on this device for now. Sign in for AI, crop diagnosis, and live mandi prices.",
        authVisualTitle: "Grow with confidence",
        authVisualSubtitle: "A smarter companion for every season.",
        authPhone: "Phone number", authPhoneOptional: "Phone number (optional)", authPassword: "Password",
        authCurrentPassword: "Current password",
        authName: "Full name", authDistrict: "District",
        authState: "State", authCountry: "Country",
        authLoginButton: "Login", authSignupButton: "Create account",
        authNoOtpNote: "Verify your email using the link sent to your inbox.",
        authPhoneFormat: "Enter a valid phone number for the selected country code.",
        authRequiredFields: "Please fill in your name, district, state, and country.",
        authConsent: "I understand my farm data stays on this device for now.",
        authSignupNeedsSession: "Account created. Verify your email before signing in.",
        authLoading: "Please wait...",
        authLogout: "Log out",
        authSetupError: "Neon login is unavailable. Check the Neon Auth URL and internet connection.",
        authOnlineRequired: "Sign in to use online services.",
        aiAuthRequired: "Sign in with your Neon account to use the AI assistant.",
        aiOpenFromFile: "Open http://localhost:4173 and sign in to use AI. Opening index.html directly cannot reach the AI server.",
        guestTrialOpenFromFile: "Open http://localhost:4173 to use online services; do not open index.html directly.",
        guestTrialStorageError: "Could not save the guest preview. Enable browser storage or sign in.",
        aiGuestTrialStarted: "Your 10-minute AI guest preview has started.",
        aiGuestTrialExpired: "Your 10-minute AI preview has ended. Sign in to continue.",
        mandiGuestTrialStarted: "Your 10-minute live mandi guest preview has started.",
        mandiGuestTrialExpired: "Your 10-minute live mandi preview has ended. Sign in to continue.",
        aiOfflineFallback: "⚠️ AI is unavailable; the following is local guidance, not an AI response.",
        aiSignInStatus: "● Sign in for AI",
        aiOfflineStatus: "● AI offline — local tips only",
        aiStatusUnknown: "● AI connection not checked",
        authAccount: "Account",
        authSignedOut: "Not signed in",
        authGuestActive: "Using the app as a guest",
        authLoggedIn: "Signed in",
        authSignupConfirm: "Account created. Enter the verification code sent to your email.",
        authVerifyFirst: "Verify your email using the code sent to your inbox before signing in.",
        authVerificationCodeLabel: "Email verification code",
        authVerificationCodePlaceholder: "Enter the code from your email",
        authVerifyCode: "Verify email",
        authVerificationSent: "Verification code sent. Check your inbox and spam folder.",
        authResendVerification: "Resend verification code",
        authNotVerifiedYet: "Enter the verification code sent to your email.",
        authNetworkError: "Cannot reach Neon Auth. Check that the project is active and your internet works.",
        authProfileSaved: "Profile saved on this device.",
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
        authNewPasswordPlaceholder: "Enter new password",
        authConfirmPasswordPlaceholder: "Confirm new password",
        authUpdatePassword: "Update Password",
        authResetSent: "Reset link sent to your email. Check inbox & spam.",
        authPasswordUpdated: "Password updated! Please login.",
        authInvalidResetLink: "This password reset link is invalid or expired. Request a new one.",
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
        thCrop: "Crop", thMandi: "Mandi", thMarketDate: "Market Date", thState: "State",
        thMinPrice: "Min Price", thMaxPrice: "Max Price", thAverage: "Average",
        bestMarketTitle: "Best Market Recommendation",
        aiTitle: "🤖 AI Farming Assistant",
        aiText: "Get simple farming guidance for your crops.",
        aiReady: "● AI connection not checked", aiName: "Kisan AI Assistant",
        aiSubtitle: "Ask your farming question in simple language.",
        aiWelcome1: "Namaste! 👨‍🌾🌾",
        aiWelcome2: "Main Kisan AI Assistant hoon. Aap crop, fertilizer, irrigation, pests ya farming practices ke baare me mujhse pooch sakte hain.",
        sqFertilizer: "🌾 Wheat fertilizer", sqYellow: "🍃 Yellow leaves",
        sqIrrigation: "💧 Irrigation", sqPest: "🐛 Pest control",
        askPlaceholder: "Ask your farming question...", sendBtn: "Send",
        aiPhotoUpload: "📷 Photo", aiPhotoRemove: "Remove",
        aiPhotoNote: "Upload a crop photo for AI analysis. The photo is sent to Groq Vision.",
        aiPhotoInvalid: "Choose a JPEG, PNG, or WebP crop photo smaller than 8 MB.",
        aiPhotoAnalyzing: "Checking the crop photo…",
        aiPhotoError: "Photo analysis failed. Check the Groq API key and vision model configuration.",
        aiPhotoOnlyPrompt: "Please check this crop photo.",
        profileTitle: "👨‍🌾 Farmer Profile",
        profileText: "Manage your personal and farming information.",
        personalInfo: "Personal Information",
        personalInfoText: "Update your farming profile.",
        profileAccountEmail: "Account email",
        profileAccountEmailHint: "The email linked to your account. It cannot be edited here.",
        profileFormHint: "Complete your farm details once. You can edit them later.",
        profileEdit: "✏️ Edit profile",
        profileNamePlaceholder: "Enter your name",
        profilePhonePlaceholder: "+91 98765 43210",
        profileVillagePlaceholder: "Enter village",
        profileDistrictPlaceholder: "Enter district",
        profileStatePlaceholder: "Enter state",
        profileCountryPlaceholder: "India",
        changePasswordTitle: "🔒 Change Password",
        changePasswordText: "Change your account password.",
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
        groqKeyTitle: "Groq AI API Key",
        groqKeyDesc: "Configure your Groq API key on the server for AI farming advice.",
        saveKeyBtn: "Save Key",
        getFreeKeyLink: "Get Free Key ↗",
        apiKeySaved: "API Key saved successfully ✨",
        apiKeyRemoved: "API Key removed",
        keyActive: "● Groq AI Active",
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
        doctorReady: "📷 AI photo diagnosis",
        doctorSelectTitle: "Diagnose Crop Disease",
        doctorSelectSub: "Select the symptoms you observe in your field.",
        doctorAnalysisModeLabel: "🔬 Analysis type",
        doctorCropMode: "🌱 Crop disease check",
        doctorInsectMode: "🐛 Identify an insect",
        doctorCropLabel: "🌾 Select Crop",
        doctorSymptomLabel: "🔍 Select Symptom",
        checkDiseaseBtn: "🩺 Check Disease & Treatment",
        doctorTakePhoto: "📷 Take a photo",
        doctorChoosePhoto: "🖼️ Choose from gallery",
        doctorRemovePhoto: "Remove photo",
        doctorPhotoNote: "The photo will be sent to an AI crop-disease service for analysis. A clear, close-up photo works best.",
        doctorSafetyNote: "AI identification is only an estimate. Confirm with an agricultural expert before applying treatment; always follow product labels and local regulations.",
        doctorOrganicHeading: "🌿 Lower-risk steps",
        doctorChemicalHeading: "💊 Treatment guidance",
        doctorApiKeyRequired: "The crop analysis service is not configured on the server.",
        doctorImageInvalid: "Choose a JPEG, PNG, or WebP image smaller than 8 MB.",
        doctorAnalyzing: "Analyzing the crop photo…",
        doctorApiError: "Crop analysis failed. Please try again or consult a local agricultural expert.",
        doctorConfidence: "Confidence",
        doctorNoChemical: "Do not apply pesticide based only on this image. Ask a local agricultural expert to confirm the diagnosis and locally approved treatment; follow the product label and local regulations.",
        doctorNotInsect: "No insect was detected in the photo. Try a clear close-up of the insect.",
        doctorNoInsectResult: "Could not identify an insect in this photo. Try another clear close-up.",
        doctorInsectSafety: "Identification is an estimate. Confirm whether the insect is harmful or beneficial with a local agricultural expert before taking action.",
        schemesTitle: "🏛️ Government Farming Schemes",
        schemesText: "Subsidies, financial benefits, and direct portal links.",
        navTools: "🧮 Kisan Tools",
        qaTools: "Fertilizer & Soil",
        exportCsvBtn: "📥 Export CSV",
        cropTagLabel: "Crop (Optional)",
        cropKhataTitle: "🌾 Crop-wise Khata",
        cropKhataText: "Expense & profit per crop.",
        autoRemindersChk: "Auto-add irrigation & harvest reminders",
        weatherSearchPlaceholder: "Search city / district...",
        searchBtn: "🔍 Search",
        clearChatBtn: "🗑️ Clear Chat",
        toolsTitle: "🧮 Kisan Tools & Soil Health",
        toolsText: "Fertilizer & seed calculator, Soil Health Card, and Kisan Helplines.",
        fertCalcTitle: "🧪 Fertilizer & Seed Calculator",
        fertCalcText: "Get recommended Urea, DAP, MOP, Zinc and seed quantity for your land.",
        fertCropLbl: "Select Crop",
        fertAreaLbl: "Land Area",
        fertUnitLbl: "Unit",
        calcFertBtn: "🧮 Calculate Dose",
        soilCardTitle: "🌱 Soil Health Card",
        soilCardText: "Save your soil test values so AI Assistant gives tailored advice.",
        soilPhLbl: "Soil pH (e.g. 7.2)",
        soilNLbl: "Nitrogen / N (kg/ha)",
        soilPLbl: "Phosphorus / P (kg/ha)",
        soilKLbl: "Potassium / K (kg/ha)",
        soilOcLbl: "Organic Carbon (%)",
        saveSoilBtn: "💾 Save Soil Card",
        helplineTitle: "📞 Kisan Helpline & KVK Directory",
        helplineText: "One-tap free agricultural helplines and official portals.",
        hlKccDesc: "24×7 Free Agri Expert Advice (Toll-Free)",
        hlPmKisanDesc: "Installment & e-KYC Support",
        hlPmfbyDesc: "Crop Insurance & Loss Claim Helpline",
        hlPortalDesc: "Find nearest Krishi Vigyan Kendra",
        pinnedMandiTitle: "📌 Pinned Mandi Rates",
        pinnedMandiText: "Your favorite crops & mandis at a glance"
    },
    hi: {
        navDashboard: "🏠 डैशबोर्ड", navCrops: "🌱 मेरी फसलें", navExpenses: "💰 खर्चे",
        navProfit: "📊 लाभ कैलकुलेटर", navWeather: "🌦️ मौसम", navMandi: "📈 मंडी भाव",
        navAI: "🤖 AI सहायक", navReminders: "🔔 रिमाइंडर",
        navSettings: "⚙️ सेटिंग्स", navProfile: "👨‍🌾 प्रोफ़ाइल",
        authTitle: "स्वागत है, किसान मित्र",
        authSubtitle: "ऑनलाइन सेवाओं के लिए लॉगिन करें या खाता बनाएं, या बिना अकाउंट जारी रखें।",
        authSignupTitle: "अपना खाता बनाएँ",
        authSignupSubtitle: "ऑनलाइन सेवाएँ शुरू करने के लिए अपने ईमेल को सत्यापित करें।",
        authEyebrow: "आपकी खेती, हमारी जिम्मेदारी",
        authVisualBadge: "🌱 स्मार्ट खेती, अब आसान",
        authLoginTab: "लॉगिन", authSignupTab: "खाता बनाएं",
        authGoogleSignIn: "Google से जारी रखें",
        authContinueAsGuest: "बिना अकाउंट जारी रखें",
        authLoginOrRegister: "लॉगिन / रजिस्टर",
        authDivider: "या",
        authGuestNote: "खेती का डेटा अभी इसी डिवाइस पर रहेगा। AI, फसल जाँच और लाइव मंडी भाव के लिए लॉगिन करें।",
        authVisualTitle: "आत्मविश्वास से बढ़ें",
        authVisualSubtitle: "हर मौसम के लिए आपका स्मार्ट खेती साथी।",
        authPhone: "फ़ोन नंबर", authPhoneOptional: "फ़ोन नंबर (वैकल्पिक)", authPassword: "पासवर्ड",
        authCurrentPassword: "मौजूदा पासवर्ड",
        authName: "पूरा नाम", authDistrict: "जिला",
        authState: "राज्य", authCountry: "देश",
        authLoginButton: "लॉगिन", authSignupButton: "खाता बनाएं",
        authNoOtpNote: "अपने इनबॉक्स में आए लिंक से ईमेल सत्यापित करें।",
        authPhoneFormat: "चुने हुए देश के कोड के अनुसार सही फ़ोन नंबर डालें।",
        authRequiredFields: "कृपया नाम, जिला, राज्य और देश भरें।",
        authConsent: "मैं समझता हूँ कि खेती का डेटा अभी इसी डिवाइस पर रहेगा।",
        authSignupNeedsSession: "खाता बन गया। लॉगिन से पहले अपना ईमेल सत्यापित करें।",
        authLoading: "कृपया प्रतीक्षा करें...",
        authLogout: "लॉगआउट",
        authSetupError: "Neon लॉगिन उपलब्ध नहीं है। Neon Auth URL और इंटरनेट जांचें।",
        authOnlineRequired: "ऑनलाइन सेवाओं के लिए लॉगिन करें।",
        aiAuthRequired: "AI सहायक इस्तेमाल करने के लिए अपने Neon खाते में लॉगिन करें।",
        aiOpenFromFile: "AI के लिए http://localhost:4173 खोलें और लॉगिन करें। index.html फ़ाइल सीधे खोलने पर AI सर्वर से संपर्क नहीं हो सकता।",
        guestTrialOpenFromFile: "ऑनलाइन सेवाओं के लिए http://localhost:4173 खोलें; index.html फ़ाइल सीधे न खोलें।",
        guestTrialStorageError: "गेस्ट प्रीव्यू सेव नहीं हो सका। ब्राउज़र स्टोरेज चालू करें या लॉगिन करें।",
        aiGuestTrialStarted: "AI का 10-मिनट गेस्ट प्रीव्यू शुरू हो गया है।",
        aiGuestTrialExpired: "AI का 10-मिनट प्रीव्यू खत्म हो गया। जारी रखने के लिए लॉगिन करें।",
        mandiGuestTrialStarted: "लाइव मंडी का 10-मिनट गेस्ट प्रीव्यू शुरू हो गया है।",
        mandiGuestTrialExpired: "लाइव मंडी का 10-मिनट प्रीव्यू खत्म हो गया। जारी रखने के लिए लॉगिन करें।",
        aiOfflineFallback: "⚠️ AI अभी उपलब्ध नहीं है; नीचे दी गई सलाह स्थानीय जानकारी है, AI का जवाब नहीं।",
        aiSignInStatus: "● AI के लिए लॉगिन करें",
        aiOfflineStatus: "● AI ऑफलाइन — सिर्फ स्थानीय सलाह",
        aiStatusUnknown: "● AI कनेक्शन अभी जांचा नहीं गया",
        authAccount: "खाता",
        authSignedOut: "लॉगिन नहीं है",
        authGuestActive: "गेस्ट के रूप में ऐप उपयोग कर रहे हैं",
        authLoggedIn: "लॉगिन है",
        authSignupConfirm: "खाता बन गया। ईमेल पर आया सत्यापन कोड यहाँ डालें।",
        authVerifyFirst: "लॉगिन से पहले इनबॉक्स में आया सत्यापन कोड डालकर ईमेल सत्यापित करें।",
        authVerificationCodeLabel: "ईमेल सत्यापन कोड",
        authVerificationCodePlaceholder: "ईमेल में आया कोड डालें",
        authVerifyCode: "ईमेल सत्यापित करें",
        authVerificationSent: "सत्यापन कोड भेज दिया है। इनबॉक्स और स्पैम फ़ोल्डर देखें।",
        authResendVerification: "सत्यापन कोड फिर भेजें",
        authNotVerifiedYet: "ईमेल पर आया सत्यापन कोड डालें।",
        authNetworkError: "Neon Auth से कनेक्ट नहीं हो पा रहा। Project active है और इंटरनेट चल रहा है—यह जाँचें।",
        authProfileSaved: "प्रोफ़ाइल इसी डिवाइस पर सेव हुई।",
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
        authNewPasswordPlaceholder: "नया Password डालें",
        authConfirmPasswordPlaceholder: "नया Password दोबारा डालें",
        authUpdatePassword: "Password अपडेट करें",
        authResetSent: "Reset link आपके email पर भेज दिया गया। Inbox और spam check करें।",
        authPasswordUpdated: "Password अपडेट हो गया! अब लॉगिन करें।",
        authInvalidResetLink: "यह reset link गलत या expire हो गया है। नया link मांगें।",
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
        thCrop: "फसल", thMandi: "मंडी", thMarketDate: "मंडी तारीख", thState: "राज्य",
        thMinPrice: "न्यूनतम भाव", thMaxPrice: "अधिकतम भाव", thAverage: "औसत",
        bestMarketTitle: "सबसे अच्छा बाज़ार सुझाव",
        aiTitle: "🤖 AI खेती सहायक",
        aiText: "अपनी फसलों के लिए आसान खेती सलाह पाएं।",
        aiReady: "● AI कनेक्शन अभी जांचा नहीं गया", aiName: "किसान AI सहायक",
        aiSubtitle: "अपना खेती का सवाल आसान भाषा में पूछें।",
        aiWelcome1: "नमस्ते! 👨‍🌾🌾",
        aiWelcome2: "मैं किसान AI सहायक हूँ। आप फसल, खाद, सिंचाई, कीट या खेती के तरीकों के बारे में मुझसे पूछ सकते हैं।",
        sqFertilizer: "🌾 गेहूं खाद", sqYellow: "🍃 पीली पत्तियां",
        sqIrrigation: "💧 सिंचाई", sqPest: "🐛 कीट नियंत्रण",
        askPlaceholder: "अपना खेती का सवाल लिखें...", sendBtn: "भेजें",
        aiPhotoUpload: "📷 फोटो", aiPhotoRemove: "हटाएं",
        aiPhotoNote: "फसल की फोटो AI से जांचें। फोटो Groq Vision को भेजी जाएगी।",
        aiPhotoInvalid: "8 MB से छोटी JPEG, PNG या WebP फसल की फोटो चुनें।",
        aiPhotoAnalyzing: "फसल की फोटो जांची जा रही है…",
        aiPhotoError: "फोटो की जांच नहीं हो सकी। Groq API key और vision model की सेटिंग जांचें।",
        aiPhotoOnlyPrompt: "कृपया इस फसल की फोटो जांचें।",
        profileTitle: "👨‍🌾 किसान प्रोफ़ाइल",
        profileText: "अपनी व्यक्तिगत और खेती की जानकारी मैनेज करें।",
        personalInfo: "व्यक्तिगत जानकारी",
        personalInfoText: "अपनी किसान प्रोफ़ाइल अपडेट करें।",
        profileAccountEmail: "खाते का ईमेल",
        profileAccountEmailHint: "यह आपके खाते से जुड़ा ईमेल है। इसे यहाँ बदला नहीं जा सकता।",
        profileFormHint: "खेती की जानकारी एक बार भरें। बाद में इसे बदल सकते हैं।",
        profileEdit: "✏️ प्रोफ़ाइल बदलें",
        profileNamePlaceholder: "अपना नाम लिखें",
        profilePhonePlaceholder: "+91 98765 43210",
        profileVillagePlaceholder: "गाँव का नाम लिखें",
        profileDistrictPlaceholder: "जिले का नाम लिखें",
        profileStatePlaceholder: "राज्य का नाम लिखें",
        profileCountryPlaceholder: "भारत",
        changePasswordTitle: "🔒 पासवर्ड बदलें",
        changePasswordText: "अपने खाते का पासवर्ड बदलें।",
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
        groqKeyTitle: "Groq AI API Key",
        groqKeyDesc: "AI खेती सलाह के लिए सर्वर पर अपनी Groq API key सेट करें।",
        saveKeyBtn: "सेव करें",
        getFreeKeyLink: "मुफ्त Key प्राप्त करें ↗",
        apiKeySaved: "API Key सफलतापूर्वक सेव हुई ✨",
        apiKeyRemoved: "API Key हटा दी गई",
        keyActive: "● Groq AI सक्रिय",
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
        doctorReady: "📷 AI फोटो जांच",
        doctorSelectTitle: "फसल और लक्षण की जांच करें",
        doctorSelectSub: "खेत में जो समस्या दिख रही है उसे नीचे से चुनें।",
        doctorAnalysisModeLabel: "🔬 जांच का प्रकार",
        doctorCropMode: "🌱 फसल की बीमारी जांचें",
        doctorInsectMode: "🐛 कीट की पहचान करें",
        doctorCropLabel: "🌾 अपनी फसल चुनें",
        doctorSymptomLabel: "🔍 समस्या या लक्षण चुनें",
        checkDiseaseBtn: "🩺 रोग की जांच व इलाज देखें",
        doctorTakePhoto: "📷 फोटो लें",
        doctorChoosePhoto: "🖼️ गैलरी से फोटो चुनें",
        doctorRemovePhoto: "फोटो हटाएं",
        doctorPhotoNote: "फोटो जांच के लिए AI फसल-रोग सेवा को भेजी जाएगी। साफ़, पास से ली गई फोटो बेहतर रहती है।",
        doctorSafetyNote: "AI की पहचान अनुमान है। दवा छिड़कने से पहले कृषि विशेषज्ञ से पुष्टि करें और हमेशा उत्पाद के लेबल व स्थानीय नियम मानें।",
        doctorOrganicHeading: "🌿 कम-जोखिम वाले कदम",
        doctorChemicalHeading: "💊 दवा संबंधी सलाह",
        doctorImageInvalid: "8 MB से छोटी JPEG, PNG या WebP फोटो चुनें।",
        doctorAnalyzing: "फसल की फोटो जांची जा रही है…",
        doctorApiError: "फसल की जांच नहीं हो सकी। फिर कोशिश करें या स्थानीय कृषि विशेषज्ञ से सलाह लें।",
        doctorConfidence: "विश्वास स्तर",
        doctorNoChemical: "सिर्फ इस फोटो के आधार पर कीटनाशक न डालें। निदान और स्थानीय रूप से स्वीकृत उपचार की पुष्टि कृषि विशेषज्ञ से करें; उत्पाद का लेबल और स्थानीय नियम मानें।",
        doctorNotInsect: "फोटो में कीट नहीं दिखा। कीट की साफ़ और पास से ली गई फोटो आज़माएं।",
        doctorNoInsectResult: "इस फोटो में कीट की पहचान नहीं हो सकी। दूसरी साफ़ फोटो आज़माएं।",
        doctorInsectSafety: "पहचान सिर्फ अनुमान है। कार्रवाई से पहले स्थानीय कृषि विशेषज्ञ से पुष्टि करें कि कीट हानिकारक है या लाभकारी।",
        schemesTitle: "🏛️ प्रमुख सरकारी योजनाएं (Kisan Schemes)",
        schemesText: "सरकारी सब्सिडी, वित्तीय सहायता और योजनाओं की पूरी जानकारी व सीधे लिंक।",
        navTools: "🧮 किसान टूल्स",
        qaTools: "खाद व मिट्टी",
        exportCsvBtn: "📥 CSV डाउनलोड",
        cropTagLabel: "फसल (वैकल्पिक)",
        cropKhataTitle: "🌾 फसल-वार खाता",
        cropKhataText: "हर फसल का अलग खर्च और मुनाफ़ा।",
        autoRemindersChk: "सिंचाई व कटाई रिमाइंडर अपने-आप जोड़ें",
        weatherSearchPlaceholder: "शहर / ज़िला खोजें...",
        searchBtn: "🔍 खोजें",
        clearChatBtn: "🗑️ चैट साफ़ करें",
        toolsTitle: "🧮 किसान टूल्स व मिट्टी स्वास्थ्य",
        toolsText: "खाद व बीज कैलकुलेटर, मिट्टी स्वास्थ्य कार्ड और किसान हेल्पलाइन।",
        fertCalcTitle: "🧪 खाद व बीज कैलकुलेटर",
        fertCalcText: "अपनी ज़मीन के अनुसार यूरिया, DAP, पोटाश, जिंक और बीज की मात्रा जानें।",
        fertCropLbl: "फसल चुनें",
        fertAreaLbl: "ज़मीन का क्षेत्रफल",
        fertUnitLbl: "इकाई (Unit)",
        calcFertBtn: "🧮 मात्रा निकालें",
        soilCardTitle: "🌱 मिट्टी स्वास्थ्य कार्ड",
        soilCardText: "मिट्टी जांच के आंकड़े सेव करें ताकि AI सटीक सलाह दे सके।",
        soilPhLbl: "मिट्टी का pH (उदा. 7.2)",
        soilNLbl: "नाइट्रोजन / N (kg/ha)",
        soilPLbl: "फॉस्फोरस / P (kg/ha)",
        soilKLbl: "पोटाश / K (kg/ha)",
        soilOcLbl: "जैविक कार्बन / OC (%)",
        saveSoilBtn: "💾 मिट्टी कार्ड सेव करें",
        helplineTitle: "📞 किसान हेल्पलाइन व KVK डायरेक्टरी",
        helplineText: "टोल-फ्री कृषि सहायता नंबर और सरकारी पोर्टल।",
        hlKccDesc: "24×7 मुफ़्त कृषि विशेषज्ञ सलाह (टोल-फ्री)",
        hlPmKisanDesc: "किस्त और e-KYC सहायता",
        hlPmfbyDesc: "फसल बीमा व नुकसान क्लेम हेल्पलाइन",
        hlPortalDesc: "नज़दीकी कृषि विज्ञान केंद्र (KVK) खोजें",
        pinnedMandiTitle: "📌 पसंदीदा मंडी भाव",
        pinnedMandiText: "आपकी चुनी हुई फसलों के ताज़ा भाव"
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

function applyAuthGateLanguage() {
    const dict = I18N[currentLang] || I18N.en;
    document.querySelectorAll("#authGate [data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("#authGate [data-i18n-placeholder]").forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (dict[key] !== undefined) el.placeholder = dict[key];
    });
    updateAuthAccountUI();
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
    if (document.getElementById("mandi-section")?.style.display === "block") renderMandi();
    renderDashboardCropList();
    renderExpenseChart();
    updateAuthAccountUI();
    updateAIStatusBadge();

    const chatArea = document.getElementById("chatArea");
    if (chatArea && chatArea.children.length === 0) {
        renderChatWelcome();
    }
}

function updateGreeting(lang) {
    const name = typeof farmerProfile?.name === "string" && farmerProfile.name.trim()
        ? farmerProfile.name.trim()
        : currentAuthUser?.name || currentAuthUser?.email?.split("@")[0] || "";
    const greeting = lang === "hi" ? `नमस्ते, ${name || "मनीष कुमार"} 👨‍🌾` : `Hello, ${name || "Manish Kumar"} 👨‍🌾`;
    setText("greetingText", greeting);
}

/* ---------- 4. NAVIGATION ---------- */
function redirectToLogin() {
    const loginUrl = new URL("login.html", window.location.href);
    const currentUrl = new URL(window.location.href);
    ["token", "error"].forEach(key => {
        const value = currentUrl.searchParams.get(key);
        if (value) loginUrl.searchParams.set(key, value);
    });
    loginUrl.searchParams.set("next", "index.html");
    loginUrl.searchParams.set("forceLogin", "1");
    window.location.assign(loginUrl.href);
}

function navigateToSection(id) {
    showSection(id);
}

const sidebarLinks = document.querySelectorAll(".sidebar a[data-section]");
const mobNavButtons = document.querySelectorAll(".mob-nav-item[data-section]");
const allSections = document.querySelectorAll(".page-section, .dashboard");
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const sidebarMobileQuery = window.matchMedia("(max-width: 768px)");

function syncSidebarToggle() {
    const isMobile = sidebarMobileQuery.matches;
    if (isMobile) document.body.classList.remove("sidebar-collapsed");
    else document.body.classList.remove("sidebar-open");

    const isOpen = isMobile
        ? document.body.classList.contains("sidebar-open")
        : !document.body.classList.contains("sidebar-collapsed");
    sidebarToggle?.setAttribute("aria-expanded", String(isOpen));
    sidebarToggle?.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    if (sidebarBackdrop) sidebarBackdrop.hidden = !isMobile || !isOpen;
}

function closeMobileSidebar() {
    if (!sidebarMobileQuery.matches) return;
    document.body.classList.remove("sidebar-open");
    syncSidebarToggle();
}

sidebarToggle?.addEventListener("click", () => {
    if (sidebarMobileQuery.matches) {
        document.body.classList.toggle("sidebar-open");
    } else {
        document.body.classList.toggle("sidebar-collapsed");
    }
    syncSidebarToggle();
});
sidebarBackdrop?.addEventListener("click", closeMobileSidebar);
if (sidebarMobileQuery.addEventListener) {
    sidebarMobileQuery.addEventListener("change", () => {
        document.body.classList.remove("sidebar-open", "sidebar-collapsed");
        syncSidebarToggle();
    });
} else {
    sidebarMobileQuery.addListener(() => {
        document.body.classList.remove("sidebar-open", "sidebar-collapsed");
        syncSidebarToggle();
    });
}
syncSidebarToggle();

function showSection(id) {
    allSections.forEach(s => (s.style.display = "none"));
    const target = document.getElementById(id);
    if (target) target.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });

    sidebarLinks.forEach(l => l.classList.toggle("active", l.dataset.section === id));
    mobNavButtons.forEach(b => b.classList.toggle("active", b.dataset.section === id));
    if (id === "mandi-section") {
        void neonAuthReady.then(initialized => {
            if (initialized && currentAuthUser) renderMandi();
            else if (!document.body.classList.contains("auth-guest")) showAuthGate(t("authOnlineRequired"));
            else renderMandi();
        });
    }
}

sidebarLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        closeMobileSidebar();
        navigateToSection(link.dataset.section);
    });
});

mobNavButtons.forEach(btn => {
    btn.addEventListener("click", e => {
        e.preventDefault();
        closeMobileSidebar();
        navigateToSection(btn.dataset.section);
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
    closeMobileSidebar();
    navigateToSection("profile-section");
    closeMobileProfileMenu();
});

document.addEventListener("click", event => {
    if (event.target instanceof Element && !event.target.closest(".mobile-profile-menu")) {
        closeMobileProfileMenu();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMobileProfileMenu();
        closeMobileSidebar();
    }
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
        if (document.getElementById("cropAutoReminders")?.checked) {
            addAutoCropReminders(crop);
        }
        showToast(`${name} ${currentLang === "hi" ? "जोड़ी गई 🌾" : "added 🌾"}`);
    }

    safeSetJSON("kisanCrops", savedCrops);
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

function addAutoCropReminders(crop) {
    const todayStr = new Date().toISOString().slice(0, 10);
    const addDays = (base, days) => {
        const d = new Date(base + "T00:00:00");
        d.setDate(d.getDate() + days);
        return d.toISOString().slice(0, 10);
    };
    const stages = [
        { date: addDays(crop.sowing, 21), task: currentLang === "hi" ? "पहली सिंचाई (CRI) व देखभाल" : "First irrigation & crop check" },
        { date: addDays(crop.sowing, 45), task: currentLang === "hi" ? "टॉप ड्रेसिंग खाद व निराई-गुड़ाई" : "Top-dressing fertilizer & weeding" },
        { date: addDays(crop.harvest, -7), task: currentLang === "hi" ? "कटाई से पहले फसल जांच" : "Pre-harvest readiness check" }
    ];
    let added = 0;
    stages.forEach((st, idx) => {
        if (st.date >= todayStr && st.date <= crop.harvest) {
            reminders.push({ id: Date.now() + idx + 1, task: st.task, crop: crop.name, date: st.date, time: "08:00", completed: false, notified: false });
            added++;
        }
    });
    if (added > 0) {
        safeSetJSON("kisanReminders", reminders);
        renderReminders();
    }
}

function populateTransactionCropDropdown() {
    const sel = document.getElementById("transactionCrop");
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = `<option value="">${currentLang === "hi" ? "सामान्य (General)" : "General"}</option>`;
    savedCrops.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c.name;
        opt.textContent = c.name;
        sel.appendChild(opt);
    });
    if (Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
}

function renderCrops() {
    populateTransactionCropDropdown();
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
    const crop = document.getElementById("transactionCrop")?.value || "";

    if (!amount || amount <= 0 || !date) {
        return showToast(currentLang === "hi" ? "सही राशि और तारीख भरें" : "Enter valid amount & date", "error");
    }

    transactions.push({ id: Date.now(), type, amount, category, date, crop });
    safeSetJSON("kisanTransactions", transactions);
    renderTransactions();
    updateFinancialSummary();
    updateDashboardStats();
    renderExpenseChart();
    renderCropKhata();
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
                <h4>${escapeHTML(categoryLabel(tx.category))}${tx.crop ? ` <span class="tx-crop-tag">🌾 ${escapeHTML(tx.crop)}</span>` : ""}</h4>
                <p>${formatDate(tx.date)}</p>
            </div>
            <div class="transaction-amount ${isExp ? "expense-amount" : "income-amount"}">
                ${isExp ? "-" : "+"}${formatINR(tx.amount)}
            </div>
            <div class="transaction-actions">
                <button data-del-tx="${escapeHTML(tx.id)}" aria-label="Delete">🗑️</button>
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
    renderTransactions();
    updateFinancialSummary();
    updateDashboardStats();
    renderExpenseChart();
    renderCropKhata();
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

function renderCropKhata() {
    const card = document.getElementById("cropKhataCard");
    const list = document.getElementById("cropKhataList");
    if (!card || !list) return;

    const byCrop = {};
    transactions.forEach(tx => {
        const key = tx.crop || (currentLang === "hi" ? "सामान्य" : "General");
        if (!byCrop[key]) byCrop[key] = { exp: 0, inc: 0 };
        if (tx.type === "expense") byCrop[key].exp += Number(tx.amount || 0);
        else byCrop[key].inc += Number(tx.amount || 0);
    });

    const entries = Object.entries(byCrop);
    if (entries.length === 0) {
        card.style.display = "none";
        return;
    }
    card.style.display = "block";
    list.innerHTML = entries.map(([cropName, v]) => {
        const net = v.inc - v.exp;
        return `<div class="crop-khata-card">
            <h4>🌾 ${escapeHTML(cropName)}</h4>
            <p>${currentLang === "hi" ? "खर्च" : "Expense"}: <strong>${formatINR(v.exp)}</strong></p>
            <p>${currentLang === "hi" ? "आय" : "Income"}: <strong>${formatINR(v.inc)}</strong></p>
            <p>${currentLang === "hi" ? "शुद्ध लाभ" : "Net"}: <strong style="color:${net >= 0 ? "#2e7d32" : "#c62828"}">${formatINR(net)}</strong></p>
        </div>`;
    }).join("");
}

document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
    if (transactions.length === 0) {
        return showToast(currentLang === "hi" ? "डाउनलोड के लिए कोई लेन-देन नहीं है" : "No transactions to export", "info");
    }
    const csvCell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["Date", "Type", "Category", "Crop", "Amount (INR)"].join(",");
    const rows = transactions.map(tx => [tx.date, tx.type, tx.category, tx.crop || "General", tx.amount].map(csvCell).join(","));
    const csv = "\uFEFF" + [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kisan_expenses_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(currentLang === "hi" ? "CSV डाउनलोड हो गई 📥" : "CSV exported 📥", "success");
});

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

let userCoords = safeGetJSON("kisanWeatherLoc", null) || { lat: 28.6139, lon: 77.2090, name: "Delhi, India" };
let lastWeatherRainChance = 0;

function updateWeatherSmartAlert() {
    const box = document.getElementById("weatherSmartAlert");
    if (!box) return;
    const pending = (typeof reminders !== "undefined" ? reminders : []).filter(r => !r.completed);
    if (lastWeatherRainChance >= 60 && pending.length > 0) {
        box.style.display = "flex";
        box.textContent = currentLang === "hi"
            ? `⛈️ मौसम चेतावनी: बारिश की ${lastWeatherRainChance}% संभावना है और आपके ${pending.length} काम बाकी हैं — छिड़काव/सिंचाई टालें।`
            : `⛈️ Weather Alert: ${lastWeatherRainChance}% rain chance and ${pending.length} pending tasks — postpone spraying/irrigation.`;
    } else if (lastWeatherRainChance >= 70) {
        box.style.display = "flex";
        box.textContent = currentLang === "hi"
            ? `🌧️ तेज़ बारिश की संभावना (${lastWeatherRainChance}%) — खेत में जल निकासी की जांच करें।`
            : `🌧️ High rain chance (${lastWeatherRainChance}%) — check field drainage.`;
    } else {
        box.style.display = "none";
    }
}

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
    lastWeatherRainChance = rain;
    updateWeatherSmartAlert();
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
                : new Date(d + "T00:00:00").toLocaleDateString(currentLang === "hi" ? "hi-IN" : "en-IN", { weekday: "short" });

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

async function searchWeatherByCity() {
    const input = document.getElementById("weatherCityInput");
    const query = input?.value.trim() || "";
    if (!query) return showToast(currentLang === "hi" ? "शहर या ज़िले का नाम लिखें" : "Enter city or district name", "error");
    try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`);
        if (!res.ok) throw new Error("Geo failed");
        const data = await res.json();
        const place = data.results?.[0];
        if (!place) return showToast(currentLang === "hi" ? "स्थान नहीं मिला" : "Location not found", "error");
        userCoords = {
            lat: place.latitude,
            lon: place.longitude,
            name: [place.name, place.admin1].filter(Boolean).join(", ")
        };
        safeSetJSON("kisanWeatherLoc", userCoords);
        await loadWeather();
        showToast(currentLang === "hi" ? `मौसम अपडेट: ${userCoords.name}` : `Weather updated: ${userCoords.name}`);
    } catch {
        showToast(currentLang === "hi" ? "स्थान खोजने में समस्या हुई" : "Could not search location", "error");
    }
}

document.getElementById("searchWeatherBtn")?.addEventListener("click", searchWeatherByCity);
document.getElementById("weatherCityInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") searchWeatherByCity();
});
document.getElementById("refreshWeather")?.addEventListener("click", refreshWeatherWithLocation);

if (safeGetJSON("kisanWeatherLoc", null)) {
    loadWeather();
} else if (navigator.geolocation) {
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

// Local dev servers use server.js (4173) for API routes.
const LOCAL_API_FRONTEND_PORTS = new Set(["3000", "5173", "5500"]);
const API_BASE = LOCAL_API_FRONTEND_PORTS.has(location.port) && ["localhost", "127.0.0.1"].includes(location.hostname)
    ? "http://127.0.0.1:4173"
    : "";
const MANDI_API = { endpoint: `${API_BASE}/api/mandi-rates` };

const GUEST_TRIAL_STORAGE_PREFIX = "kisanGuestTrial:";
let guestMandiExpiryTimeout = null;

function readGuestTrialSession(feature) {
    try {
        const saved = localStorage.getItem(`${GUEST_TRIAL_STORAGE_PREFIX}${feature}`);
        const session = saved ? JSON.parse(saved) : null;
        if (session && typeof session.token === "string" && Number.isSafeInteger(session.expiresAt)) {
            return session;
        }
    } catch (error) {
        console.warn("Could not read guest preview:", error.message);
    }
    return null;
}

function scheduleGuestMandiExpiry(expiresAt) {
    clearTimeout(guestMandiExpiryTimeout);
    if (!document.body.classList.contains("auth-guest")) return;

    guestMandiExpiryTimeout = setTimeout(() => {
        const session = readGuestTrialSession("mandi");
        if (!document.body.classList.contains("auth-guest") ||
            !session || session.expiresAt > Date.now()) return;

        liveMandiCache = {};
        lastApiStatus = t("mandiGuestTrialExpired");
        void renderMandi();
    }, Math.max(0, expiresAt - Date.now()) + 50);
}

async function getGuestTrialToken(feature) {
    if (location.protocol === "file:") {
        throw new Error(t("guestTrialOpenFromFile"));
    }

    const cacheKey = `${GUEST_TRIAL_STORAGE_PREFIX}${feature}`;
    const cached = readGuestTrialSession(feature);
    if (cached) {
        if (cached.expiresAt <= Date.now()) {
            const error = new Error(t(`${feature}GuestTrialExpired`));
            error.authRequired = true;
            error.guestTrialExpired = true;
            if (feature === "mandi") scheduleGuestMandiExpiry(cached.expiresAt);
            throw error;
        }
        if (feature === "mandi") scheduleGuestMandiExpiry(cached.expiresAt);
        return cached.token;
    }

    const response = await fetch(`${API_BASE}/api/guest-trial`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feature })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const error = new Error(data.code === "GUEST_TRIAL_EXPIRED"
            ? t(`${feature}GuestTrialExpired`)
            : data.message || `Guest preview error ${response.status}`);
        if (data.code === "GUEST_TRIAL_EXPIRED") {
            error.authRequired = true;
            error.guestTrialExpired = true;
        }
        throw error;
    }
    if (data.feature !== feature || typeof data.token !== "string" ||
        !Number.isSafeInteger(data.expiresAt)) {
        throw new Error("Guest preview returned an invalid session.");
    }

    try {
        localStorage.setItem(cacheKey, JSON.stringify({
            token: data.token,
            expiresAt: data.expiresAt
        }));
    } catch (error) {
        console.error("Could not save guest preview:", error.message);
        throw new Error(t("guestTrialStorageError"));
    }

    if (feature === "mandi") {
        scheduleGuestMandiExpiry(data.expiresAt);
        showToast(t("mandiGuestTrialStarted"), "info");
    } else {
        showToast(t("aiGuestTrialStarted"), "info");
    }
    return data.token;
}

async function authenticatedApiFetch(url, options = {}, guestTrialFeature = null) {
    const initialized = await neonAuthReady;
    const isGuest = document.body.classList.contains("auth-guest");
    const useGuestTrial = async (retryInvalidToken = true) => {
        const token = await getGuestTrialToken(guestTrialFeature);
        const headers = new Headers(options.headers || {});
        headers.set("Authorization", `Bearer ${token}`);
        const response = await fetch(url, { ...options, headers });
        if (response.status === 401 && retryInvalidToken) {
            const data = await response.clone().json().catch(() => ({}));
            if (data.code === "GUEST_TRIAL_INVALID") {
                try {
                    localStorage.removeItem(`${GUEST_TRIAL_STORAGE_PREFIX}${guestTrialFeature}`);
                } catch (error) {
                    console.error("Could not clear invalid guest preview:", error.message);
                    return response;
                }
                return useGuestTrial(false);
            }
        }
        return response;
    };

    if (!initialized || !neonAuthClient) {
        if (isGuest && guestTrialFeature) return useGuestTrial();
        if (!isGuest) showAuthGate();
        const authError = new Error(t("authSetupError"));
        authError.authRequired = true;
        throw authError;
    }

    try {
        await refreshNeonSession();
    } catch (error) {
        console.error("Could not refresh Neon session:", error.message);
    }
    const accessToken = currentAuthUser?.emailVerified === true &&
        typeof currentAuthSession?.token === "string"
        ? currentAuthSession.token
        : null;
    if (currentAuthUser?.emailVerified === true && !accessToken) {
        console.error("Neon session did not contain an access token.");
    }
    if (!currentAuthUser || currentAuthUser.emailVerified !== true || !accessToken) {
        if (isGuest && guestTrialFeature) return useGuestTrial();
        if (!isGuest) showAuthGate(t("authOnlineRequired"));
        const authError = new Error(t("authOnlineRequired"));
        authError.authRequired = true;
        throw authError;
    }

    const headers = new Headers(options.headers || {});
    headers.set("Authorization", `Bearer ${accessToken}`);
    const response = await fetch(url, { ...options, headers });
    if (response.status === 401 && currentAuthUser) {
        showAuthGate(t("authOnlineRequired"));
        try {
            await neonAuthClient.signOut();
        } catch (error) {
            console.error("Could not clear invalid Neon session:", error.message);
        }
    }
    return response;
}

let liveMandiCache = {};
const MANDI_CACHE_MS = 15 * 60 * 1000;
let lastApiStatus = "idle";
const MANDI_STATE_ALIASES = new Map([
    ["chattisgarh", "Chhattisgarh"],
    ["keralam", "Kerala"]
]);

function normalizeMandiState(state) {
    const name = String(state || "").trim();
    const alias = MANDI_STATE_ALIASES.get(name.toLowerCase());
    if (alias) return alias;
    return MANDI_STATE_NAMES.get(name.toLowerCase()) || name;
}

// Government of India's state/UT district directory.
const MANDI_DISTRICTS = {
    "Andaman And Nicobar Islands": [
        "Nicobars", "North And Middle Andaman", "South Andamans",
    ],
    "Andhra Pradesh": [
        "Alluri Sitharama Raju", "Anakapalli", "Ananthapuramu", "Annamayya", "Bapatla", "Chittoor",
        "Dr. B.R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur", "Kakinada", "Krishna", "Kurnool",
        "Markapuram", "Nandyal", "Ntr", "Palnadu", "Parvathipuram Manyam", "Polavaram", "Prakasam",
        "Sri Potti Sriramulu Nellore", "Sri Sathya Sai", "Srikakulam", "Tirupati", "Visakhapatnam",
        "Vizianagaram", "West Godavari", "Y.S.R. Kadapa",
    ],
    "Arunachal Pradesh": [
        "Anjaw", "Bichom", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Kamle", "Keyi Panyor",
        "Kra Daadi", "Kurung Kumey", "Leparada", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang",
        "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang", "Tawang", "Tirap",
        "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang",
    ],
    "Assam": [
        "Bajali", "Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang",
        "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Hojai",
        "Jorhat", "Kamrup", "Kamrup Metro", "Karbi Anglong", "Kokrajhar", "Lakhimpur", "Majuli", "Marigaon",
        "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara Mancachar", "Sribhumi", "Tamulpur",
        "Tinsukia", "Udalguri", "West Karbi Anglong",
    ],
    "Bihar": [
        "Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga",
        "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur (Bhabua)", "Katihar", "Khagaria", "Kishanganj",
        "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada",
        "Pashchim Champaran", "Patna", "Purbi Champaran", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran",
        "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali",
    ],
    "Chandigarh": [
        "Chandigarh",
    ],
    "Chhattisgarh": [
        "Balod", "Balodabazar-Bhatapara", "Balrampur-Ramanujganj", "Bastar", "Bemetara", "Bijapur", "Bilaspur",
        "Dakshin Bastar Dantewada", "Dhamtari", "Durg", "Gariyaband", "Gaurela-Pendra-Marwahi",
        "Janjgir-Champa", "Jashpur", "Kabeerdham", "Khairagarh-Chhuikhadan-Gandai", "Kondagaon", "Korba",
        "Korea", "Mahasamund", "Manendragarh-Chirmiri-Bharatpur(M C B)", "Mohla-Manpur-Ambagarh Chouki",
        "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sakti", "Sarangarh-Bilaigarh", "Sukma",
        "Surajpur", "Surguja", "Uttar Bastar Kanker",
    ],
    "Dadra and Nagar Haveli and Daman and Diu": [
        "Dadra And Nagar Haveli", "Daman", "Diu",
    ],
    "Delhi": [
        "Central", "Central North", "East", "New Delhi", "North", "North East", "North West", "Old Delhi",
        "Outer North", "South", "South East", "South West", "West",
    ],
    "Goa": [
        "Kushavati", "North Goa", "South Goa",
    ],
    "Gujarat": [
        "Ahmedabad", "Amreli", "Anand", "Arvalli", "Banas Kantha", "Bharuch", "Bhavnagar", "Botad",
        "Chhotaudepur", "Dahod", "Dangs", "Devbhumi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar",
        "Junagadh", "Kachchh", "Kheda", "Mahesana", "Mahisagar", "Morbi", "Narmada", "Navsari", "Panch Mahals",
        "Patan", "Porbandar", "Rajkot", "Sabar Kantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad",
        "Vav-Tharad",
    ],
    "Haryana": [
        "Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hansi", "Hisar",
        "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula",
        "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar",
    ],
    "Himachal Pradesh": [
        "Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul And Spiti", "Mandi", "Shimla",
        "Sirmaur", "Solan", "Una",
    ],
    "Jammu And Kashmir": [
        "Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar",
        "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar",
        "Udhampur",
    ],
    "Jharkhand": [
        "Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbum", "Garhwa", "Giridih", "Godda",
        "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu",
        "Ramgarh", "Ranchi", "Sahebganj", "Saraikela Kharsawan", "Simdega", "West Singhbhum",
    ],
    "Karnataka": [
        "Bagalkote", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru South", "Bengaluru Urban", "Bidar",
        "Chamarajanagar", "Chikkaballapura", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere",
        "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru",
        "Raichur", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayanagara", "Vijayapura", "Yadgir",
    ],
    "Kerala": [
        "Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode",
        "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad",
    ],
    "Ladakh": [
        "Changthang", "Drass", "Kargil", "Leh Ladakh", "Nubra", "Sankoo", "Sham", "Zanskar",
    ],
    "Lakshadweep": [
        "Lakshadweep District",
    ],
    "Madhya Pradesh": [
        "Agar-Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal",
        "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna",
        "Gwalior", "Harda", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa (East Nimar)",
        "Khargone (West Nimar)", "Maihar", "Mandla", "Mandsaur", "Mauganj", "Morena", "Narmadapuram",
        "Narsimhapur", "Neemuch", "Niwari", "Pandhurna", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa",
        "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi",
        "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha",
    ],
    "Maharashtra": [
        "Ahilyanagar", "Akola", "Amravati", "Beed", "Bhandara", "Buldhana", "Chandrapur",
        "Chhatrapati Sambhajinagar", "Dharashiv", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon",
        "Jalna", "Kolhapur", "Latur", "Mumbai", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik",
        "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur",
        "Thane", "Wardha", "Washim", "Yavatmal",
    ],
    "Manipur": [
        "Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching",
        "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal",
        "Ukhrul",
    ],
    "Meghalaya": [
        "East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "Eastern West Khasi Hills",
        "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills",
        "West Garo Hills", "West Jaintia Hills", "West Khasi Hills",
    ],
    "Mizoram": [
        "Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saitual",
        "Serchhip", "Siaha",
    ],
    "Nagaland": [
        "Chumoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Meluri", "Mokokchung", "Mon", "Niuland",
        "Noklak", "Peren", "Phek", "Shamator", "Tseminyu", "Tuensang", "Wokha", "Zunheboto",
    ],
    "Odisha": [
        "Anugola", "Balangir", "Baleshwar", "Baragada", "Bhadrak", "Boudh", "Debagada", "Dhenkanal",
        "Gajapati", "Ganjam", "Jagatsinghapur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamala", "Kataka",
        "Kendrapada", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagada",
        "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundaragada",
    ],
    "Puducherry": [
        "Karaikal", "Puducherry",
    ],
    "Punjab": [
        "Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur",
        "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Pathankot",
        "Patiala", "Rupnagar", "S.A.S Nagar", "Sangrur", "Shahid Bhagat Singh Nagar", "Sri Muktsar Sahib",
        "Tarn Taran",
    ],
    "Rajasthan": [
        "Ajmer", "Alwar", "Balotra", "Banswara", "Baran", "Barmer", "Beawar", "Bharatpur", "Bhilwara",
        "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Deeg", "Dholpur", "Didwana-Kuchaman",
        "Dungarpur", "Ganganagar", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu",
        "Jodhpur", "Karauli", "Khairthal-Tijara", "Kota", "Kotputli-Behror", "Nagaur", "Pali", "Phalodi",
        "Pratapgarh", "Rajsamand", "Salumbar", "Sawai Madhopur", "Sikar", "Sirohi", "Tonk", "Udaipur",
    ],
    "Sikkim": [
        "Gangtok", "Gyalshing", "Mangan", "Namchi", "Pakyong", "Soreng",
    ],
    "Tamil Nadu": [
        "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode",
        "Kallakurichi", "Kancheepuram", "Kanniyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai",
        "Nagapattinam", "Namakkal", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem",
        "Sivaganga", "Tenkasi", "Thanjavur", "The Nilgiris", "Theni", "Thiruvallur", "Thiruvarur",
        "Thoothukkudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvannamalai",
        "Vellore", "Viluppuram", "Virudhunagar",
    ],
    "Telangana": [
        "Adilabad", "Bhadradri Kothagudem", "Hanumakonda", "Hyderabad", "Jagitial", "Jangoan",
        "Jayashankar Bhupalapally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam",
        "Kumuram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal Malkajgiri",
        "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli",
        "Rajanna Sircilla", "Ranga Reddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy",
        "Warangal", "Yadadri Bhuvanagiri",
    ],
    "Tripura": [
        "Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti",
        "West Tripura",
    ],
    "Uttar Pradesh": [
        "Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat",
        "Bahraich", "Ballia", "Balrampur", "Banda", "Bara Banki", "Bareilly", "Basti", "Bhadohi", "Bijnor",
        "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad",
        "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur",
        "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat",
        "Kanpur Nagar", "Kasganj", "Kaushambi", "Kheri", "Kushinagar", "Lalitpur", "Lucknow", "Mahoba",
        "Mahrajganj", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar",
        "Pilibhit", "Pratapgarh", "Prayagraj", "Rae Bareli", "Rampur", "Saharanpur", "Sambhal",
        "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shrawasti", "Siddharthnagar", "Sitapur", "Sonbhadra",
        "Sultanpur", "Unnao", "Varanasi",
    ],
    "Uttarakhand": [
        "Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal",
        "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi",
    ],
    "West Bengal": [
        "Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly",
        "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia",
        "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur",
        "Purulia", "South 24 Parganas", "Uttar Dinajpur",
    ],
};
const MANDI_STATE_NAMES = new Map(
    Object.keys(MANDI_DISTRICTS).map(stateName => [stateName.toLowerCase(), stateName])
);
const normalizeMandiDistrictName = value => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const MANDI_DISTRICT_ALIASES = new Map([
    ["assam|kamrupmetropolitan", "Kamrup Metro"],
    ["assam|karimganj", "Sribhumi"],
    ["assam|morigaon", "Marigaon"],
    ["assam|southsalmaramankachar", "South Salmara Mancachar"],
    ["bihar|eastchamparan", "Purbi Champaran"],
    ["bihar|kaimur", "Kaimur (Bhabua)"],
    ["bihar|westchamparan", "Pashchim Champaran"],
    ["chhattisgarh|balodabazar", "Balodabazar-Bhatapara"],
    ["chhattisgarh|balrampur", "Balrampur-Ramanujganj"],
    ["chhattisgarh|dantewada", "Dakshin Bastar Dantewada"],
    ["chhattisgarh|gariaband", "Gariyaband"],
    ["chhattisgarh|kabirdham", "Kabeerdham"],
    ["chhattisgarh|kanker", "Uttar Bastar Kanker"],
    ["chhattisgarh|manendragarhchirmiribharatpur", "Manendragarh-Chirmiri-Bharatpur(M C B)"],
    ["chhattisgarh|mohlamanpurambagarhchowki", "Mohla-Manpur-Ambagarh Chouki"],
    ["gujarat|aravalli", "Arvalli"],
    ["gujarat|chhotaudaipur", "Chhotaudepur"],
    ["gujarat|dang", "Dangs"],
    ["gujarat|devbhoomidwarka", "Devbhumi Dwarka"],
    ["gujarat|kutch", "Kachchh"],
    ["gujarat|mehsana", "Mahesana"],
    ["gujarat|panchmahal", "Panch Mahals"],
    ["jharkhand|eastsinghbhum", "East Singhbum"],
    ["jharkhand|sahibganj", "Sahebganj"],
    ["jharkhand|seraikelakharsawan", "Saraikela Kharsawan"],
    ["karnataka|bagalkot", "Bagalkote"],
    ["karnataka|chikkaballapur", "Chikkaballapura"],
    ["karnataka|ramanagara", "Bengaluru South"],
    ["madhyapradesh|khandwa", "Khandwa (East Nimar)"],
    ["madhyapradesh|khargone", "Khargone (West Nimar)"],
    ["madhyapradesh|narsinghpur", "Narsimhapur"],
    ["maharashtra|mumbaicity", "Mumbai"],
    ["odisha|angul", "Anugola"],
    ["odisha|balasore", "Baleshwar"],
    ["odisha|bargarh", "Baragada"],
    ["odisha|cuttack", "Kataka"],
    ["odisha|deogarh", "Debagada"],
    ["odisha|jagatsinghpur", "Jagatsinghapur"],
    ["odisha|kandhamal", "Kandhamala"],
    ["odisha|kendrapara", "Kendrapada"],
    ["odisha|nayagarh", "Nayagada"],
    ["odisha|sundargarh", "Sundaragada"],
    ["punjab|sahibzadaajitsinghnagar", "S.A.S Nagar"],
    ["punjab|shaheedbhagatsinghnagar", "Shahid Bhagat Singh Nagar"],
    ["rajasthan|sriganganagar", "Ganganagar"],
    ["tamilnadu|kanchipuram", "Kancheepuram"],
    ["tamilnadu|kanyakumari", "Kanniyakumari"],
    ["tamilnadu|nilgiris", "The Nilgiris"],
    ["tamilnadu|thoothukudi", "Thoothukkudi"],
    ["tamilnadu|tirupattur", "Tirupathur"],
    ["tamilnadu|tiruvallur", "Thiruvallur"],
    ["tamilnadu|tiruvarur", "Thiruvarur"],
    ["telangana|hanamkonda", "Hanumakonda"],
    ["telangana|jagtial", "Jagitial"],
    ["telangana|jangaon", "Jangoan"],
    ["telangana|jayashankarbhupalpally", "Jayashankar Bhupalapally"],
    ["uttarpradesh|lakhimpurkheri", "Kheri"],
    ["uttarpradesh|maharajganj", "Mahrajganj"],
]);

function normalizeMandiDistrict(state, district) {
    const stateName = normalizeMandiState(state);
    const districtName = String(district || "").trim();
    const normalized = normalizeMandiDistrictName(districtName);
    const canonical = (MANDI_DISTRICTS[stateName] || []).find(name => normalizeMandiDistrictName(name) === normalized);
    return canonical || MANDI_DISTRICT_ALIASES.get(`${normalizeMandiDistrictName(stateName)}|${normalized}`) || districtName;
}

function guessMandiCategory(commodity) {
    const c = String(commodity).toLowerCase();
    if (/wheat|rice|paddy|maize|bajra|jowar|ragi|barley|गेहूं|धान|मक्का/.test(c)) return "grain";
    if (/gram|chana|moong|arhar|tur|masoor|urad|chickpea|चना|मूंग|दाल/.test(c)) return "pulse";
    if (/mustard|soybean|groundnut|sunflower|sesame|सरसों|सोयाबीन/.test(c)) return "oilseed";
    if (/potato|onion|tomato|garlic|ginger|brinjal|cabbage|cauliflower|आलू|प्याज|टमाटर/.test(c)) return "vegetable";
    if (/cotton|sugarcane|jute|कपास|गन्ना/.test(c)) return "cash";
    return "other";
}

const MSP_RATES = {
    wheat: 2425, paddy: 2300, rice: 2300, maize: 2225, bajra: 2625, jowar: 3371,
    ragi: 4290, barley: 1980, gram: 5650, chana: 5650, arhar: 7550, tur: 7550,
    moong: 8682, urad: 7400, masoor: 6700, mustard: 5950, soybean: 4892,
    groundnut: 6783, sunflower: 7280, cotton: 7121, sugarcane: 340
};

function guessMandiMsp(commodity) {
    const c = String(commodity || "").toLowerCase();
    for (const [k, rate] of Object.entries(MSP_RATES)) {
        if (c.includes(k)) return rate;
    }
    return 0;
}

const CROP_HI_MAP = {
    "Wheat": "गेहूं", "Rice": "धान", "Paddy": "धान", "Maize": "मक्का",
    "Mustard": "सरसों", "Potato": "आलू", "Onion": "प्याज़", "Tomato": "टमाटर",
    "Gram": "चना", "Chana": "चना", "Moong": "मूंग", "Arhar": "अरहर",
    "Soybean": "सोयाबीन", "Groundnut": "मूंगफली", "Cotton": "कपास",
    "Sugarcane": "गन्ना", "Bajra": "बाजरा", "Garlic": "लहसुन"
};

let mandiInflightPromise = null;

async function fetchLiveMandiRates(state = "all") {
    const initialized = await neonAuthReady;
    const isGuest = document.body.classList.contains("auth-guest");
    if (!isGuest && (!initialized || !currentAuthUser)) return null;

    const now = Date.now();
    const guestTrial = isGuest ? readGuestTrialSession("mandi") : null;
    if (isGuest && guestTrial && guestTrial.expiresAt <= now) {
        liveMandiCache = {};
        lastApiStatus = t("mandiGuestTrialExpired");
        return null;
    }
    if (isGuest && !guestTrial) liveMandiCache = {};
    if (isGuest && guestTrial) scheduleGuestMandiExpiry(guestTrial.expiresAt);

    if (liveMandiCache["all"] && (now - liveMandiCache["all"].time) < MANDI_CACHE_MS) {
        const allData = liveMandiCache["all"].data;
        if (state === "all" || !state) return allData;
        return allData.filter(r => r.state === state);
    }

    if (mandiInflightPromise && (!isGuest || guestTrial)) {
        const allData = await mandiInflightPromise;
        if (!allData) return null;
        if (state === "all" || !state) return allData;
        return allData.filter(r => r.state === state);
    }

    mandiInflightPromise = (async () => {
        try {
            const url = MANDI_API.endpoint;

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 65000);

            let res;
            try {
                res = await authenticatedApiFetch(url, {
                    headers: { "Accept": "application/json" },
                    signal: controller.signal
                }, "mandi");
            } finally {
                clearTimeout(timeoutId);
            }

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                lastApiStatus = errorData.code === "GUEST_TRIAL_EXPIRED"
                    ? t("mandiGuestTrialExpired")
                    : errorData.message || `HTTP ${res.status}`;
                throw new Error(lastApiStatus);
            }

            if (isGuest) {
                const currentTrial = readGuestTrialSession("mandi");
                if (!currentTrial || currentTrial.expiresAt <= Date.now()) {
                    liveMandiCache = {};
                    lastApiStatus = t("mandiGuestTrialExpired");
                    return null;
                }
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
                const st = normalizeMandiState(r.state);
                const arrivalDate = (r.arrival_date || "").trim();
                const min = Number(r.min_price || 0);
                const max = Number(r.max_price || 0);
                const modal = Number(r.modal_price || 0);

                if (!crop || !mandi || !st) return null;
                if (!min && !max && !modal) return null;

                return {
                    crop,
                    cropHi: CROP_HI_MAP[crop] || crop,
                    mandi,
                    arrivalDate,
                    district: normalizeMandiDistrict(st, district || mandi),
                    state: st,
                    cat: guessMandiCategory(crop),
                    min: min || modal || max,
                    max: max || modal || min,
                    msp: guessMandiMsp(crop)
                };
            }).filter(Boolean);

            if (mapped.length === 0) {
                lastApiStatus = "No valid records";
                throw new Error("No valid records");
            }

            lastApiStatus = "OK";
            liveMandiCache["all"] = { data: mapped, time: Date.now() };
            return mapped;
        } catch (err) {
            console.error(`[Mandi] API error:`, err);
            if (err.name === "AbortError") lastApiStatus = "Timeout";
            else if (lastApiStatus === "idle" || lastApiStatus === "OK") lastApiStatus = err.message;
            return null;
        } finally {
            mandiInflightPromise = null;
        }
    })();

    const allData = await mandiInflightPromise;
    if (!allData) return null;
    if (state === "all" || !state) return allData;
    return allData.filter(r => r.state === state);
}

let activeMandiCat = "all";
let mandiStateTouched = false; // user ne khud rajya chuna?
let activeMandiState = "Bihar";
let activeMandiDistrict = "Begusarai";
let lastPopulatedState = "";
let pinnedMandiRates = safeGetJSON("kisanPinnedMandi", []);

function mandiPinKey(row) {
    return `${row.crop}|${row.mandi}|${row.state}`;
}

function togglePinMandi(row) {
    const key = mandiPinKey(row);
    const idx = pinnedMandiRates.findIndex(p => mandiPinKey(p) === key);
    if (idx >= 0) {
        pinnedMandiRates.splice(idx, 1);
        showToast(currentLang === "hi" ? "मंडी अनपिन की गई" : "Unpinned mandi", "info");
    } else {
        if (pinnedMandiRates.length >= 4) pinnedMandiRates.shift();
        pinnedMandiRates.push({
            crop: row.crop, cropHi: row.cropHi || row.crop, mandi: row.mandi,
            district: row.district || "", state: row.state,
            min: row.min, max: row.max, arrivalDate: row.arrivalDate || ""
        });
        showToast(currentLang === "hi" ? "डैशबोर्ड पर पिन किया गया 📌" : "Pinned to Dashboard 📌", "success");
    }
    safeSetJSON("kisanPinnedMandi", pinnedMandiRates);
    renderPinnedMandi();
    if (document.getElementById("mandi-section")?.style.display === "block") renderMandi();
}

function renderPinnedMandi() {
    const card = document.getElementById("dashPinnedMandiCard");
    const list = document.getElementById("dashPinnedMandiList");
    if (!card || !list) return;
    if (!Array.isArray(pinnedMandiRates) || pinnedMandiRates.length === 0) {
        card.style.display = "none";
        return;
    }
    const liveAll = liveMandiCache["all"]?.data || [];
    pinnedMandiRates = pinnedMandiRates.map(pin => {
        const fresh = liveAll.find(r => mandiPinKey(r) === mandiPinKey(pin));
        return fresh ? { ...pin, min: fresh.min, max: fresh.max, arrivalDate: fresh.arrivalDate || pin.arrivalDate } : pin;
    });
    card.style.display = "block";
    list.innerHTML = pinnedMandiRates.map((pin, idx) => {
        const avg = Math.round((pin.min + pin.max) / 2);
        const name = currentLang === "hi" ? (pin.cropHi || pin.crop) : pin.crop;
        return `<div class="crop-khata-card">
            <button type="button" class="unpin-btn" data-unpin="${idx}" aria-label="Unpin">✕</button>
            <h4>🌾 ${escapeHTML(name)}</h4>
            <p>📍 ${escapeHTML(pin.mandi)} (${escapeHTML(pin.district || pin.state)})</p>
            <p>${currentLang === "hi" ? "औसत भाव" : "Avg"}: <strong>${formatINR(avg)}/q</strong></p>
            <p><small>${formatINR(pin.min)} – ${formatINR(pin.max)} • ${escapeHTML(pin.arrivalDate || "--")}</small></p>
        </div>`;
    }).join("");
    list.querySelectorAll("[data-unpin]").forEach(btn => {
        btn.addEventListener("click", () => {
            pinnedMandiRates.splice(+btn.dataset.unpin, 1);
            safeSetJSON("kisanPinnedMandi", pinnedMandiRates);
            renderPinnedMandi();
        });
    });
}

function populateDistrictDropdown() {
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

    const districts = MANDI_DISTRICTS[activeMandiState] || [];

    select.innerHTML = `<option value="">— सभी जिले (${districts.length}) —</option>`;
    districts.forEach(d => {
        const opt = document.createElement("option");
        opt.value = d;
        opt.textContent = d;
        select.appendChild(opt);
    });
    select.disabled = districts.length === 0;

    const selectedDistrictExists = districts.includes(activeMandiDistrict);
    if (!selectedDistrictExists) activeMandiDistrict = "";
    select.value = activeMandiDistrict;

    lastPopulatedState = activeMandiState;
}

async function renderMandi() {
    const tbody = document.getElementById("mandiTableBody");
    if (!tbody) return;

    if (!activeMandiState) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:30px;color:#888;font-size:14px;">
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

    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:25px;color:#888;">
        ${currentLang === "hi" ? "लाइव मंडी भाव लोड हो रहे हैं..." : "Loading live mandi rates..."}
    </td></tr>`;

    const infoLine = document.getElementById("mandiInfoLine");
    if (infoLine) infoLine.style.display = "none";

    const liveData = await fetchLiveMandiRates(activeMandiState);

    const source = Array.isArray(liveData) ? liveData : [];
    const isLive = source.length > 0;

    populateDistrictDropdown();

    const updatedEl = document.getElementById("mandiUpdated");
    if (updatedEl) {
        if (isLive) {
            updatedEl.textContent = currentLang === "hi"
                ? "● लाइव डेटा"
                : "● Live data";
            updatedEl.style.color = "#2e7d32";
        } else if (lastApiStatus === "OK") {
            updatedEl.textContent = currentLang === "hi"
                ? "⚠️ इस राज्य में लाइव भाव उपलब्ध नहीं"
                : "⚠️ No live rates for this state";
            updatedEl.style.color = "#e65100";
        } else {
            const apiError = lastApiStatus === "idle" ? "" : ` (${lastApiStatus})`;
            updatedEl.textContent = currentLang === "hi"
                ? `⚠️ लाइव API उपलब्ध नहीं${apiError}`
                : `⚠️ Live API unavailable${apiError}`;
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
        const emptyLoc = escapeHTML(activeMandiDistrict || activeMandiState);
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:25px;color:#888;">
            ${currentLang === "hi"
                ? `इस ${activeMandiDistrict ? "जिले" : "राज्य"} (${emptyLoc}) के लिए अभी कोई लाइव भाव उपलब्ध नहीं है।`
                : `No live rates are currently available for ${emptyLoc}.`}
        </td></tr>`;
        setText("bestMarketText", currentLang === "hi" ? "कोई डेटा नहीं।" : "No data.");
        return;
    }

    if (infoLine) {
        const uniqueMandis = new Set(filtered.map(r => r.mandi)).size;
        const locLabel = escapeHTML(activeMandiDistrict
            ? `${activeMandiDistrict}, ${activeMandiState}`
            : activeMandiState);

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
            <td>${escapeHTML(row.arrivalDate || "—")}</td>
            <td>${escapeHTML(row.state)}</td>
            <td>${formatINR(row.min)}</td>
            <td>${formatINR(row.max)}</td>
            <td><strong>${formatINR(avg)}</strong></td>
            <td>${mspBadge} <button type="button" class="pin-mandi-btn ${pinnedMandiRates.some(p => mandiPinKey(p) === mandiPinKey(row)) ? "pinned" : ""}" data-pin-row="${escapeHTML(mandiPinKey(row))}" title="Pin to Dashboard">📌</button></td>`;
        tr.querySelector("[data-pin-row]")?.addEventListener("click", () => togglePinMandi(row));
        tbody.appendChild(tr);
    });

    if (filtered.length > displayLimit) {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td colspan="8" style="text-align:center;padding:15px;color:#888;font-size:12px;">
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
    renderPinnedMandi();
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
    mandiStateTouched = true;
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
    const readRaw = () => new Promise((resolve, reject) => {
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

    return new Promise((resolve, reject) => {
        const img = new Image();
        const objUrl = URL.createObjectURL(file);
        img.onload = () => {
            try {
                const maxSide = 1280;
                let { width, height } = img;
                if (width > maxSide || height > maxSide) {
                    const scale = maxSide / Math.max(width, height);
                    width = Math.round(width * scale);
                    height = Math.round(height * scale);
                }
                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);
                const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
                URL.revokeObjectURL(objUrl);
                const comma = dataUrl.indexOf(",");
                resolve(comma >= 0 ? dataUrl.slice(comma + 1) : "");
            } catch {
                URL.revokeObjectURL(objUrl);
                readRaw().then(resolve, reject);
            }
        };
        img.onerror = () => {
            URL.revokeObjectURL(objUrl);
            readRaw().then(resolve, reject);
        };
        img.src = objUrl;
    });
}

// crop.health ke (server se aaye) jawab ko Crop Doctor ke box ke hisaab se badlo.
function mapCropDoctorResult(data) {
    const hi = currentLang === "hi";
    if (data.notPlant) {
        throw new Error(hi ? "फोटो में फसल/पौधा नहीं दिखा। पत्ती की पास से साफ़ फोटो लें।"
                           : "No plant detected in the photo. Take a clear close-up of the leaf.");
    }
    if (data.empty || !data.disease) {
        throw new Error(hi ? "फोटो से कोई निष्कर्ष नहीं निकला। दूसरी फोटो लें।"
                           : "Could not reach a conclusion from the photo. Try another photo.");
    }
    if (data.healthy) {
        return {
            name: hi ? "पौधा स्वस्थ लग रहा है! 🌿" : "Plant looks healthy! 🌿",
            confidence: `${Math.round((data.disease.probability || 0) * 100)}%`,
            cause: hi ? "AI को फोटो में कोई बीमारी नहीं मिली।" : "AI didn't find any disease in the photo.",
            organic: hi ? "नियमित देखभाल और सिंचाई जारी रखें।" : "Continue regular care and irrigation.",
            chemical: hi ? "किसी दवा की जरूरत नहीं है।" : "No medicine is needed.",
            prevention: hi ? "फसल की नियमित निगरानी करें।" : "Monitor the crop regularly."
        };
    }

    const d = data.disease;
    const ai = data.aiExplanation;
    const bullets = arr => (arr && arr.length) ? arr.map(x => "• " + x).join("\n") : "";
    const prob = d.probability || 0;

    let cause = ai?.cause || [d.description, (d.symptoms || []).slice(0, 3).join("; ")].filter(Boolean).join("\n")
        || (hi ? "AI द्वारा पहचाना गया।" : "Detected by AI.");
    if (prob < 0.5) {
        cause += "\n" + (hi ? "⚠️ पहचान कम पक्की है — कृषि विशेषज्ञ से पुष्टि करें।"
                            : "⚠️ Low confidence — please confirm with an agriculture expert.");
    }
    if (data.alternatives?.length) {
        cause += "\n" + (hi ? "अन्य संभावनाएँ: " : "Other possibilities: ") + data.alternatives.map(a => a.name).join(", ");
    }

    const safety = hi
        ? "दवा डालने से पहले उत्पाद का लेबल पढ़ें, सुरक्षा किट पहनें और KVK/कृषि अधिकारी से पुष्टि करें।"
        : "Read the product label, wear protective gear and confirm with your local KVK / agriculture officer before spraying.";
    const chemList = bullets(d.chemical);

    return {
        name: ai?.name || d.name || "Unknown Disease",
        confidence: `${Math.round(prob * 100)}%`,
        cause,
        organic: ai?.organic || bullets(d.organic) || (hi ? "कोई जैविक उपाय उपलब्ध नहीं मिला।" : "No biological treatment found."),
        chemical: ai?.chemical || (chemList ? chemList + "\n" + safety : t("doctorNoChemical")),
        prevention: ai?.prevention || bullets(d.prevention) || (hi ? "फसल की नियमित निगरानी करें।" : "Monitor regularly.")
    };
}

async function diagnoseCropWithPlantId(crop, symptom, notes, imageFile, cropLabel = "", symptomLabel = "", mode = "crop") {
    const imageData = await doctorFileToBase64(imageFile);

    if (mode === "insect") {
        const response = await authenticatedApiFetch(`${API_BASE}/api/insect-identification`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ image: imageData, lang: currentLang })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.message || `Insect.id API error: ${response.status}`);

        const result = data.result || {};
        if (result.is_insect?.binary === false) throw new Error(t("doctorNotInsect"));
        const suggestions = result.classification?.suggestions || [];
        const insect = suggestions[0];
        if (!insect) throw new Error(t("doctorNoInsectResult"));

        const details = insect.details || {};
        const role = Array.isArray(details.role) ? details.role.join(", ") : "";
        const danger = Array.isArray(details.danger) ? details.danger.join(", ") : "";
        return {
            name: details.common_names?.[0] || insect.name || "Unknown insect",
            confidence: `${Math.round((insect.probability || 0) * 100)}%`,
            cause: [insect.name, details.description].filter(Boolean).join("\n"),
            organic: role || (currentLang === "hi" ? "भूमिका की जानकारी उपलब्ध नहीं है।" : "Role information is not available."),
            chemical: t("doctorInsectSafety"),
            prevention: [details.danger_description, danger].filter(Boolean).join("\n")
                || (currentLang === "hi" ? "खेत की नियमित निगरानी करें।" : "Monitor the crop regularly.")
        };
    }

    // 1) Pehle server ke /api/crop-doctor se (crop.health + Hindi samjhaana)
    let cropDoctorRes = null;
    try {
        cropDoctorRes = await authenticatedApiFetch(`${API_BASE}/api/crop-doctor`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ image: imageData, lang: currentLang, crop: cropLabel, symptom: symptomLabel })
        });
    } catch (netErr) {
        if (netErr.authRequired) throw netErr;
        console.warn("Crop Doctor server unreachable, trying Plant.id:", netErr);
    }
    if (cropDoctorRes?.ok) {
        return mapCropDoctorResult(await cropDoctorRes.json());
    }
    if (cropDoctorRes && (cropDoctorRes.status === 400 || cropDoctorRes.status === 429)) {
        const err = await cropDoctorRes.json().catch(() => ({}));
        throw new Error(err.message || `Crop Doctor error ${cropDoctorRes.status}`);
    }
    // 2) crop.health uplabdh nahi (503/404/502/network) -> purana Plant.id raasta

    const payload = {
        images: [imageData],
        similar_images: true
    };

    const res = await authenticatedApiFetch(`${API_BASE}/api/plant-health?details=treatment,common_names,description`, {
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
    setText("doctorChemicalRemedy", diagnosis.chemical || t("doctorNoChemical"));
    setText("doctorPreventionTip", diagnosis.prevention);
    setText("doctorDiseaseIcon", "🩺");
    ["doctorCause", "doctorOrganicRemedy", "doctorChemicalRemedy", "doctorPreventionTip"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.whiteSpace = "pre-line";
    });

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
    const mode = document.getElementById("doctorAnalysisMode")?.value || "crop";
    const notes = document.getElementById("doctorExtraNotes")?.value.trim() || "";
    const cropLabel = document.getElementById("doctorCropSelect").selectedOptions[0].text;
    const symptomLabel = document.getElementById("doctorSymptomSelect").selectedOptions[0]?.text || "";

    if (doctorImageFile) {
        button.disabled = true;
        setDoctorStatus(t("doctorAnalyzing"));
        try {
            const diagnosis = await diagnoseCropWithPlantId(crop, symptom, notes, doctorImageFile, cropLabel, symptomLabel, mode);
            showDoctorDiagnosis(diagnosis, mode === "insect" ? t("doctorInsectMode") : cropLabel);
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
    { id: "kcc", cat: "financial", title: "किसान क्रेडिट कार्ड (KCC)", badge: "कम ब्याज पर फसल ऋण",
      desc: "खाद, बीज के लिए ब्याज सब्सिडी के साथ कम दर पर फसल ऋण (सीमा और दर पोर्टल/बैंक से जांचें)।",
      benefits: "ब्याज सब्सिडी के साथ कम ब्याज दर।", eligibility: "किसान, पशुपालक।",
      docs: "खतौनी, आधार, PAN, फोटो।",
      link: "https://www.myscheme.gov.in/schemes/kcc", portalName: "KCC Details ↗" },
    { id: "pmkusum", cat: "equipment", title: "PM कुसुम योजना (Solar Pump)", badge: "सोलर पंप पर भारी सब्सिडी",
      desc: "सोलर पंप पर केंद्र/राज्य सब्सिडी और बैंक ऋण की सुविधा (राज्य व घटक के अनुसार अलग)।",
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
            <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="scheme-portal-btn">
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

/* ---------- 10. AI ASSISTANT (Groq API) ---------- */
const chatArea = document.getElementById("chatArea");
let aiServerStatus = "unknown"; // "on" | "off" | "auth" | "unknown"
let chatHistory = safeGetJSON("kisanChatHistory", []);
let savedSoilCard = safeGetJSON("kisanSoilCard", null);
let aiPhotoFile = null;
let aiPhotoUrl = null;

function clearAIPhoto() {
    if (aiPhotoUrl) URL.revokeObjectURL(aiPhotoUrl);
    aiPhotoUrl = null;
    aiPhotoFile = null;
    const image = document.getElementById("aiPhotoImage");
    if (image) image.removeAttribute("src");
    const preview = document.getElementById("aiPhotoPreview");
    if (preview) preview.hidden = true;
    const input = document.getElementById("aiPhotoInput");
    if (input) input.value = "";
}

function readAIPhoto(file) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024) {
        clearAIPhoto();
        showToast(t("aiPhotoInvalid"), "error");
        return;
    }

    if (aiPhotoUrl) URL.revokeObjectURL(aiPhotoUrl);
    aiPhotoFile = file;
    aiPhotoUrl = URL.createObjectURL(file);
    const image = document.getElementById("aiPhotoImage");
    if (image) image.src = aiPhotoUrl;
    const name = document.getElementById("aiPhotoName");
    if (name) name.textContent = file.name;
    const preview = document.getElementById("aiPhotoPreview");
    if (preview) preview.hidden = false;
}

document.getElementById("aiPhotoButton")?.addEventListener("click", () => {
    document.getElementById("aiPhotoInput")?.click();
});
document.getElementById("aiPhotoInput")?.addEventListener("change", event => {
    readAIPhoto(event.target.files?.[0]);
});
document.getElementById("removeAIPhoto")?.addEventListener("click", clearAIPhoto);

function updateAIStatusBadge() {
    const aiStatus = document.querySelector(".ai-status");
    if (!aiStatus) return;
    if (aiServerStatus === "on") {
        aiStatus.textContent = currentLang === "hi" ? "● Groq AI सक्रिय" : "● Groq AI Active";
        aiStatus.style.color = "#2e7d32";
    } else if (aiServerStatus === "auth" || (aiServerStatus === "unknown" && !currentAuthUser)) {
        aiStatus.textContent = t("aiSignInStatus");
        aiStatus.style.color = "#b26a00";
    } else if (aiServerStatus === "off") {
        aiStatus.textContent = t("aiOfflineStatus");
        aiStatus.style.color = "#b26a00";
    } else {
        aiStatus.textContent = t("aiStatusUnknown");
        aiStatus.style.color = "";
    }
}

function saveChatMessage(text, type) {
    chatHistory.push({ role: type === "ai" ? "ai" : "user", text: String(text).slice(0, 1500) });
    if (chatHistory.length > 30) chatHistory = chatHistory.slice(-30);
    safeSetJSON("kisanChatHistory", chatHistory);
}

function addChatMessage(text, type, persist = true, imageFile = null) {
    if (persist) saveChatMessage(text, type);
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
        if (imageFile) {
            const image = document.createElement("img");
            const imageUrl = URL.createObjectURL(imageFile);
            image.className = "chat-photo";
            image.alt = currentLang === "hi" ? "जुड़ी हुई फसल की फोटो" : "Attached crop photo";
            image.addEventListener("load", () => URL.revokeObjectURL(imageUrl), { once: true });
            image.addEventListener("error", () => URL.revokeObjectURL(imageUrl), { once: true });
            image.src = imageUrl;
            msg.querySelector(".message-content")?.appendChild(image);
        }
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
    if (Array.isArray(chatHistory) && chatHistory.length > 0) {
        chatHistory.forEach(m => addChatMessage(m.text, m.role === "user" ? "user" : "ai", false));
        return;
    }
    addChatMessage(I18N[currentLang].aiWelcome1, "ai", false);
    addChatMessage(I18N[currentLang].aiWelcome2, "ai", false);
}

document.getElementById("clearAIChat")?.addEventListener("click", () => {
    chatHistory = [];
    safeSetJSON("kisanChatHistory", chatHistory);
    clearAIPhoto();
    renderChatWelcome();
    showToast(currentLang === "hi" ? "चैट साफ़ हुई 🗑️" : "Chat cleared 🗑️", "info");
});

// AI ab server ke /api/ai-chat se chalta hai (key server par rehti hai, browser mein nahi).
// null return = AI uplabdh nahi (server par key set nahi / offline) -> local salah chalegi.
async function callGroqAPI(query, image = null) {
    if (location.protocol === "file:") {
        aiServerStatus = "auth";
        updateAIStatusBadge();
        const error = new Error(t("aiOpenFromFile"));
        error.authRequired = true;
        throw error;
    }
    if (!navigator.onLine) {
        aiServerStatus = "off";
        updateAIStatusBadge();
        return null;
    }

    let res;
    try {
        res = await authenticatedApiFetch(`${API_BASE}/api/ai-chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                query,
                ...(image ? { image } : {}),
                lang: currentLang,
                crops: savedCrops.slice(0, 20).map(c => ({ name: c.name, area: c.area })),
                district: farmerProfile?.district || "",
                state: farmerProfile?.state || "",
                soil: savedSoilCard || null,
                history: chatHistory.slice(-7, -1)
            })
        }, "ai");
    } catch (netErr) {
        if (netErr?.authRequired) {
            aiServerStatus = "auth";
            updateAIStatusBadge();
            const error = new Error(netErr.guestTrialExpired
                ? t("aiGuestTrialExpired")
                : netErr.message || t("aiAuthRequired"));
            error.authRequired = true;
            error.guestTrialExpired = Boolean(netErr.guestTrialExpired);
            throw error;
        }
        console.warn("AI server unreachable:", netErr);
        aiServerStatus = "off";
        updateAIStatusBadge();
        return null;
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        aiServerStatus = res.status === 401 ? "auth" : "off";
        updateAIStatusBadge();
        const error = new Error(data.code === "GUEST_TRIAL_EXPIRED"
            ? t("aiGuestTrialExpired")
            : res.status === 401
                ? t("aiAuthRequired")
            : data.message || `AI error ${res.status}`);
        if (res.status === 401) error.authRequired = true;
        if (data.code === "GUEST_TRIAL_EXPIRED") error.guestTrialExpired = true;
        throw error;
    }

    aiServerStatus = "on";
    updateAIStatusBadge();
    const text = typeof data.text === "string" ? data.text.trim() : "";
    if (!text) {
        aiServerStatus = "off";
        updateAIStatusBadge();
        throw new Error(data.message || "AI returned an empty answer.");
    }
    return text;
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

    if (/\b(paddy|rice)\b/.test(s) || s.includes("धान")) {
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
            ? "🏛️ योजनाएं:\n• PM-KISAN: ₹6,000/वर्ष।\n• PMFBY: फसल बीमा।\n• KCC: ब्याज सब्सिडी के साथ कम दर पर ऋण।\n• PM कुसुम: सोलर पंप पर सब्सिडी।"
            : "🏛️ Schemes:\n• PM-KISAN: ₹6,000/yr.\n• PMFBY: Crop insurance.\n• KCC: low-interest crop loan with interest subvention.\n• PM-KUSUM: solar pump subsidy.";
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
    const imageFile = aiPhotoFile;
    if (!q && !imageFile) return;

    const userMessage = imageFile
        ? `${currentLang === "hi" ? "📷 फसल की फोटो" : "📷 Crop photo"}${q ? `\n${q}` : ""}`
        : q;
    addChatMessage(userMessage, "user", true, imageFile);
    input.value = "";
    clearAIPhoto();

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

    try {
        const image = imageFile ? await doctorFileToBase64(imageFile) : null;
        responseText = await callGroqAPI(q || (image ? t("aiPhotoOnlyPrompt") : ""), image);
    } catch (err) {
        console.warn("AI Error:", err);
        if (err?.authRequired) {
            responseText = err.message || t("aiAuthRequired");
            showToast(responseText, "info");
        } else if (imageFile) responseText = `${t("aiPhotoError")}\n${err.message || ""}`.trim();
        else showToast(err.message || "AI error", "error");
    }

    if (!responseText && imageFile) {
        responseText = aiServerStatus === "off"
            ? `${t("aiOfflineFallback")}\n\n${t("aiPhotoError")}`
            : t("aiPhotoError");
    }
    if (!responseText && !imageFile) {
        responseText = aiServerStatus === "off"
            ? `${t("aiOfflineFallback")}\n\n${getFarmingAdvice(q)}`
            : getFarmingAdvice(q);
        // Dawai/khad ki matra wali salah par suraksha chetavani
        if (/\bml\b|g\/L|kg|मिली|किग्रा|\bEC\b/i.test(responseText)) {
            responseText += currentLang === "hi"
                ? "\n\n⚠️ दवा डालने से पहले उत्पाद का लेबल पढ़ें, सुरक्षा किट पहनें और अपने KVK/कृषि अधिकारी से पुष्टि करें।"
                : "\n\n⚠️ Read the product label, wear protective gear and confirm with your local KVK / agriculture officer before spraying.";
        }
    }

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
            const reminderId = escapeHTML(r.id);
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
                    ${!r.completed ? `<button class="complete-btn" data-done="${reminderId}">${t("completeBtn")}</button>` : ""}
                    <button class="delete-reminder" data-del-r="${reminderId}">${t("deleteReminderBtn")}</button>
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
        name, phone: currentAuthUser?.phoneNumber || phone,
        email: currentAuthUser?.email || farmerProfile?.email || "",
        village, district, state, country
    };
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
    const currentPassword = document.getElementById("profileCurrentPassword").value;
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

    if (!neonAuthClient || !currentAuthUser) {
        return showToast(t("authOnlineRequired"), "error");
    }

    const btn = document.getElementById("savePasswordBtn");
    const originalText = btn.textContent;
    btn.textContent = "Updating...";
    btn.disabled = true;

    try {
        const result = await neonAuthClient.changePassword({
            currentPassword,
            newPassword: newPass
        });
        if (result?.error) throw new Error(result.error.message || "Password update failed.");

        showToast(t("authPasswordChanged"), "success");
        document.getElementById("profileCurrentPassword").value = "";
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
    const profile = farmerProfile || {};
    const authName = currentAuthUser?.name || currentAuthUser?.email?.split("@")[0] || "";
    const displayName = profile.name || authName || "Farmer";
    const f = id => document.getElementById(id);
    if (f("farmerEmail")) {
        f("farmerEmail").value = currentAuthUser?.email || "";
        f("farmerEmail").placeholder = currentAuthUser?.email ? "" : t("authSignedOut");
    }
    if (f("farmerName")) f("farmerName").value = profile.name || authName;
    if (f("farmerPhone")) {
        f("farmerPhone").value = currentAuthUser?.phoneNumber || profile.phone || "";
        f("farmerPhone").readOnly = Boolean(currentAuthUser?.phoneNumber);
    }
    if (f("farmerVillage")) f("farmerVillage").value = profile.village || "";
    if (f("farmerDistrict")) f("farmerDistrict").value = profile.district || "";
    if (f("farmerState")) f("farmerState").value = profile.state || "";
    if (f("farmerCountry")) f("farmerCountry").value = profile.country || "India";

    const fullLoc = [profile.village, profile.district, profile.state, profile.country]
        .filter(Boolean).join(", ");

    updateGreeting(currentLang);

    setText("profileDisplayName", displayName);
    setText("profileLocation", fullLoc || "India");
    setText("topName", displayName);
    setText("topLocation", [profile.state, profile.country].filter(Boolean).join(", ") || "India");
    setText("mobileMenuProfileName", displayName);
    setText("mobileMenuProfileLocation", [profile.state, profile.country].filter(Boolean).join(", ") || "India");

    const initials = displayName
        .split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase();
    setText("profileAvatar", initials);
    setText("topAvatar", initials);

    const formArea = document.getElementById("profileFormArea");
    const editBtn = document.getElementById("editProfileBtn");
    const shouldCollapse = Boolean(profile.name || currentAuthUser);
    if (formArea) formArea.style.display = shouldCollapse ? "none" : "block";
    if (editBtn) editBtn.style.display = shouldCollapse ? "inline-flex" : "none";

    const profileState = normalizeMandiState(profile.state);
    if (profileState && !mandiStateTouched && activeMandiState !== profileState) {
        const stateSelect = document.getElementById("mandiStateFilter");
        if (stateSelect) {
            const hasOption = Array.from(stateSelect.options).some(o => o.value === profileState);
            if (hasOption) {
                stateSelect.value = profileState;
                activeMandiState = profileState;
                activeMandiDistrict = profile.district || "";
                lastPopulatedState = "";
                if (document.getElementById("mandi-section")?.style.display === "block") renderMandi();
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

/* ---------- 16B. AI STATUS, BACKUP, PWA ---------- */
function updateApiKeyUI() {
    updateAIStatusBadge();
}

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
    let refreshingForServiceWorkerUpdate = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (refreshingForServiceWorkerUpdate) return;
        refreshingForServiceWorkerUpdate = true;
        window.location.reload();
    });
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
            .catch(e => console.warn("SW reg failed", e));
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
        } else if (action === "kisan-tools") {
            showSection("tools-section");
        }
    });
});

/* ---------- 18. INIT & AUTH HELPERS ---------- */
let neonAuthClient = null;
let neonAuthAvailable = false;
let currentAuthSession = null;
let appInitialized = false;
let authFlowStarted = false;
const passwordResetRedirect = (() => {
    const url = new URL(window.location.href);
    const token = url.searchParams.get("token") || "";
    const invalidLink = url.searchParams.get("error") === "INVALID_TOKEN";
    if (token || invalidLink) {
        url.searchParams.delete("token");
        url.searchParams.delete("error");
        window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    }
    return { token, invalidLink };
})();
let passwordResetToken = passwordResetRedirect.token;
let passwordResetError = passwordResetRedirect.invalidLink;
let authMode = passwordResetToken ? "reset" : "login";
let pendingVerificationEmail = (() => {
    try {
        return sessionStorage.getItem("neonPendingVerificationEmail") || "";
    } catch (error) {
        console.warn("Could not restore pending email verification:", error.message);
        return "";
    }
})();

async function waitForNeonAuthSdk() {
    if (window.createNeonAuthClient || window.neonAuthSdkError) return;
    await new Promise(resolve => {
        window.addEventListener("neon-auth-sdk-ready", resolve, { once: true });
        if (window.createNeonAuthClient || window.neonAuthSdkError) resolve();
    });
    if (window.neonAuthSdkError) throw window.neonAuthSdkError;
}

async function refreshNeonSession() {
    const result = await neonAuthClient.getSession();
    currentAuthSession = result?.data?.session || null;
    currentAuthUser = currentAuthSession?.user || result?.data?.user || null;
    if (currentAuthUser?.emailVerified !== true) {
        currentAuthUser = null;
        currentAuthSession = null;
    }
    updateAuthAccountUI();
    return currentAuthUser;
}

const neonAuthReady = (async () => {
    const config = window.NEON_AUTH_CONFIG;
    if (typeof config?.authUrl !== "string" || !config.authUrl.trim()) {
        throw new Error(t("authSetupError"));
    }
    const authUrl = new URL(config.authUrl, window.location.origin);
    const isSameOriginProxy = authUrl.origin === window.location.origin && authUrl.pathname.startsWith("/api/auth");
    const isNeonEndpoint = authUrl.protocol === "https:" && authUrl.hostname.endsWith(".neon.tech");
    if (!isSameOriginProxy && !isNeonEndpoint) {
        throw new Error("Neon Auth URL must be the same-origin /api/auth proxy or an HTTPS Neon endpoint.");
    }
    await waitForNeonAuthSdk();
    if (typeof window.createNeonAuthClient !== "function") {
        throw new Error("Neon Auth SDK did not load.");
    }
    neonAuthClient = window.createNeonAuthClient(authUrl.href.replace(/\/+$/, ""));
    neonAuthAvailable = true;
    await refreshNeonSession();
    return true;
})().catch(error => {
    console.error("Neon authentication setup failed:", error.message);
    neonAuthAvailable = false;
    updateAuthAccountUI();
    return false;
});

function setAuthVerificationMode(enabled, email = "") {
    if (email) pendingVerificationEmail = email;
    try {
        if (enabled && pendingVerificationEmail) {
            sessionStorage.setItem("neonPendingVerificationEmail", pendingVerificationEmail);
        } else {
            sessionStorage.removeItem("neonPendingVerificationEmail");
        }
    } catch (error) {
        console.warn("Could not save pending email verification:", error.message);
    }
    const emailInput = document.getElementById("authEmailInput");
    const passwordGroup = document.getElementById("authPasswordInput")?.closest(".form-group");
    const tabs = document.querySelector(".auth-tabs");
    const submit = document.getElementById("authSubmit");
    if (emailInput) {
        emailInput.value = pendingVerificationEmail || emailInput.value;
        emailInput.readOnly = enabled;
    }
    if (passwordGroup) passwordGroup.hidden = enabled;
    if (tabs) tabs.hidden = enabled;
    if (submit) submit.hidden = enabled;
    const actions = document.getElementById("authVerificationActions");
    if (actions) actions.hidden = !enabled;
    const googleButton = document.getElementById("authGoogleSignIn");
    if (googleButton) googleButton.hidden = enabled;
    const divider = document.querySelector(".auth-divider");
    if (divider) divider.hidden = enabled;
    if (!enabled) pendingVerificationEmail = "";
}

function updateAuthAccountUI() {
    const accountStatus = document.getElementById("authAccountStatus");
    const accountButton = document.getElementById("authAccountButton");
    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const submit = document.getElementById("authSubmit");
    const loginTab = document.getElementById("authLoginTab");
    const signupTab = document.getElementById("authSignupTab");

    if (accountStatus) {
        accountStatus.textContent = currentAuthUser
            ? `${t("authLoggedIn")}: ${currentAuthUser.email || currentAuthUser.phoneNumber || ""}`
            : document.body.classList.contains("auth-guest")
                ? t("authGuestActive")
                    : neonAuthAvailable ? t("authSignedOut") : t("authSetupError");
    }
    if (accountButton) {
        accountButton.textContent = currentAuthUser
            ? t("authLogout")
            : t("authLoginOrRegister");
    }
    const recoveryMode = authMode === "forgot" || authMode === "reset";
    const verificationMode = !document.getElementById("authVerificationActions")?.hidden;
    const emailGroup = document.getElementById("authEmailGroup");
    const passwordGroup = document.getElementById("authPasswordGroup");
    const resetFields = document.getElementById("authResetPasswordFields");
    const authTabs = document.querySelector(".auth-tabs");
    const divider = document.querySelector(".auth-divider");
    const googleButton = document.getElementById("authGoogleSignIn");
    const guestButton = document.getElementById("guestContinue");
    const securityNote = document.getElementById("authSecurityNote");
    const forgotLink = document.getElementById("authForgotLink");
    const backButton = document.getElementById("authBackToLogin");
    const emailInput = document.getElementById("authEmailInput");
    const passwordInput = document.getElementById("authPasswordInput");
    const newPasswordInput = document.getElementById("authNewPasswordInput");
    const confirmPasswordInput = document.getElementById("authConfirmPasswordInput");

    const copy = authMode === "signup"
        ? [t("authSignupTitle"), t("authSignupSubtitle"), t("authSignupButton")]
        : authMode === "forgot"
            ? [t("authForgotTitle"), t("authForgotSubtitle"), t("authSendResetLink")]
            : authMode === "reset"
                ? [t("authResetTitle"), t("authResetSubtitle"), t("authUpdatePassword")]
                : [t("authTitle"), t("authSubtitle"), t("authLoginButton")];
    if (title) title.textContent = copy[0];
    if (subtitle) subtitle.textContent = copy[1];
    if (submit) {
        submit.textContent = copy[2];
        submit.hidden = verificationMode;
    }
    if (emailGroup) emailGroup.hidden = authMode === "reset";
    if (emailInput) emailInput.required = authMode !== "reset";
    if (passwordGroup) passwordGroup.hidden = recoveryMode || verificationMode;
    if (passwordInput) passwordInput.required = !recoveryMode && !verificationMode;
    if (resetFields) resetFields.hidden = authMode !== "reset";
    if (newPasswordInput) newPasswordInput.required = authMode === "reset";
    if (confirmPasswordInput) confirmPasswordInput.required = authMode === "reset";
    if (authTabs) authTabs.hidden = recoveryMode || verificationMode;
    if (divider) divider.hidden = recoveryMode || verificationMode;
    if (googleButton) googleButton.hidden = recoveryMode || verificationMode;
    if (guestButton) guestButton.hidden = recoveryMode || verificationMode;
    if (securityNote) securityNote.hidden = recoveryMode || verificationMode;
    if (forgotLink) forgotLink.hidden = authMode !== "login" || verificationMode;
    if (backButton) backButton.hidden = !recoveryMode;
    if (loginTab) {
        loginTab.classList.toggle("active", authMode === "login");
        loginTab.setAttribute("aria-selected", String(authMode === "login"));
    }
    if (signupTab) {
        signupTab.classList.toggle("active", authMode === "signup");
        signupTab.setAttribute("aria-selected", String(authMode === "signup"));
    }
    document.getElementById("authForm")?.setAttribute(
        "aria-labelledby",
        recoveryMode ? "authTitle" : authMode === "login" ? "authLoginTab" : "authSignupTab"
    );
    if (passwordInput) passwordInput.autocomplete = authMode === "signup" ? "new-password" : "current-password";
}

function showAuthGate(messageText = "") {
    if (messageText) {
        try {
            sessionStorage.setItem("kisanLoginNotice", messageText);
        } catch (error) {
            console.warn("Could not save the sign-in notice:", error.message);
        }
    }
    redirectToLogin();
}

function enterApp(asGuest) {
    try {
        if (asGuest) sessionStorage.setItem("kisanGuestMode", "true");
        else sessionStorage.removeItem("kisanGuestMode");
    } catch (error) {
        console.warn("Could not save guest mode for this tab:", error.message);
    }
    document.body.classList.add("auth-authenticated");
    document.body.classList.toggle("auth-guest", Boolean(asGuest));
    document.body.classList.remove("auth-pending");
    if (!appInitialized) {
        initAppData();
    } else updateProfile();
    if (!asGuest) aiServerStatus = "unknown";
    updateAIStatusBadge();
    updateAuthAccountUI();
}

function setupAuthControls() {
    document.getElementById("authAccountButton")?.addEventListener("click", async () => {
        if (!currentAuthUser) {
            redirectToLogin();
            return;
        }
        try {
            await neonAuthClient.signOut();
            currentAuthSession = null;
        } catch (error) {
            console.error("Neon sign-out failed:", error.message);
            showToast(error.message || t("authSetupError"), "error");
            return;
        }
        currentAuthUser = null;
        redirectToLogin();
    });
    document.getElementById("authLoginTab")?.addEventListener("click", () => {
        authMode = "login";
        setAuthVerificationMode(false);
        const message = document.getElementById("authStatus");
        if (message) message.textContent = "";
        updateAuthAccountUI();
    });
    document.getElementById("authSignupTab")?.addEventListener("click", () => {
        authMode = "signup";
        setAuthVerificationMode(false);
        const message = document.getElementById("authStatus");
        if (message) message.textContent = "";
        updateAuthAccountUI();
    });
    document.getElementById("authForgotPassword")?.addEventListener("click", () => {
        authMode = "forgot";
        document.getElementById("authPasswordInput").value = "";
        const message = document.getElementById("authStatus");
        if (message) message.textContent = "";
        updateAuthAccountUI();
    });
    document.getElementById("authBackToLogin")?.addEventListener("click", () => {
        authMode = "login";
        passwordResetToken = "";
        passwordResetError = false;
        document.getElementById("authNewPasswordInput").value = "";
        document.getElementById("authConfirmPasswordInput").value = "";
        setAuthVerificationMode(false);
        const message = document.getElementById("authStatus");
        if (message) message.textContent = "";
        updateAuthAccountUI();
    });
    document.getElementById("guestContinue")?.addEventListener("click", () => enterApp(true));
    document.getElementById("authGoogleSignIn")?.addEventListener("click", async event => {
        const button = event.currentTarget;
        const message = document.getElementById("authStatus");
        if (!neonAuthClient || !neonAuthAvailable) {
            if (message) message.textContent = t("authSetupError");
            return;
        }

        button.disabled = true;
        if (message) message.textContent = t("authLoading");
        try {
            const result = await neonAuthClient.signIn.social({
                provider: "google",
                callbackURL: window.location.origin
            });
            if (result?.error) throw new Error(result.error.message || t("authSetupError"));
        } catch (error) {
            console.error("Neon Google sign-in failed:", error.message);
            if (message) message.textContent = error.message || t("authNetworkError");
            button.disabled = false;
        }
    });
    document.getElementById("authResendVerification")?.addEventListener("click", async () => {
        const message = document.getElementById("authStatus");
        if (!neonAuthClient || !pendingVerificationEmail) {
            if (message) message.textContent = t("authVerifyFirst");
            return;
        }
        try {
            await neonAuthClient.sendVerificationEmail({
                email: pendingVerificationEmail,
                callbackURL: window.location.origin
            });
            if (message) message.textContent = t("authVerificationSent");
        } catch (error) {
            console.error("Could not resend Neon verification code:", error.message);
            if (message) message.textContent = error.message || t("authNetworkError");
        }
    });
    document.getElementById("authVerifyCode")?.addEventListener("click", async () => {
        const message = document.getElementById("authStatus");
        const code = document.getElementById("authVerificationCode")?.value.trim();
        if (!neonAuthClient || !pendingVerificationEmail || !code) {
            if (message) message.textContent = t("authVerificationCodePlaceholder");
            return;
        }
        const button = document.getElementById("authVerifyCode");
        if (button) button.disabled = true;
        try {
            await neonAuthClient.emailOtp.verifyEmail({
                email: pendingVerificationEmail,
                otp: code
            });
            document.getElementById("authVerificationCode").value = "";
            const user = await refreshNeonSession();
            if (user) {
                enterApp(false);
            } else {
                authMode = "login";
                setAuthVerificationMode(false);
                if (message) message.textContent = currentLang === "hi"
                    ? "ईमेल सत्यापित हो गया। अब अपने पासवर्ड से लॉगिन करें।"
                    : "Email verified. Sign in with your password.";
            }
        } catch (error) {
            console.error("Neon email verification failed:", error.message);
            if (message) message.textContent = error.message || t("authNetworkError");
        } finally {
            if (button) button.disabled = false;
            updateAuthAccountUI();
        }
    });
    document.getElementById("authForm")?.addEventListener("submit", async event => {
        event.preventDefault();
        const message = document.getElementById("authStatus");
        const submit = document.getElementById("authSubmit");
        const email = document.getElementById("authEmailInput").value.trim();
        const password = document.getElementById("authPasswordInput").value;
        if (!neonAuthClient || !neonAuthAvailable) {
            if (message) message.textContent = t("authSetupError");
            return;
        }

        submit.disabled = true;
        if (message) message.textContent = t("authLoading");
        try {
            if (authMode === "forgot") {
                const result = await neonAuthClient.requestPasswordReset({
                    email,
                    redirectTo: `${window.location.origin}${window.location.pathname}`
                });
                if (result?.error) throw new Error(result.error.message || t("authNetworkError"));
                authMode = "login";
                updateAuthAccountUI();
                if (message) message.textContent = t("authResetSent");
                return;
            }

            if (authMode === "reset") {
                if (!passwordResetToken) throw new Error(t("authInvalidResetLink"));
                const newPassword = document.getElementById("authNewPasswordInput").value;
                const confirmPassword = document.getElementById("authConfirmPasswordInput").value;
                if (newPassword !== confirmPassword) throw new Error(t("authPasswordsDontMatch"));
                if (newPassword.length < 8) {
                    throw new Error(currentLang === "hi"
                        ? "पासवर्ड कम से कम 8 अक्षर का होना चाहिए।"
                        : "Password must be at least 8 characters.");
                }
                const result = await neonAuthClient.resetPassword({
                    newPassword,
                    token: passwordResetToken
                });
                if (result?.error) throw new Error(result.error.message || t("authNetworkError"));
                passwordResetToken = "";
                authMode = "login";
                document.getElementById("authPasswordInput").value = "";
                document.getElementById("authNewPasswordInput").value = "";
                document.getElementById("authConfirmPasswordInput").value = "";
                updateAuthAccountUI();
                if (message) message.textContent = t("authPasswordUpdated");
                return;
            }

            if (authMode === "signup") {
                const result = await neonAuthClient.signUp.email({
                    name: email.split("@")[0] || "Farmer",
                    email,
                    password
                });
                if (result?.error) throw new Error(result.error.message || t("authNetworkError"));
                if (result?.data?.user?.emailVerified === true && result?.data?.session) {
                    if (await refreshNeonSession()) {
                        enterApp(false);
                        return;
                    }
                }
                setAuthVerificationMode(true, email);
                document.getElementById("authPasswordInput").value = "";
                if (message) message.textContent = t("authSignupConfirm");
                updateAuthAccountUI();
            } else {
                const result = await neonAuthClient.signIn.email({ email, password });
                if (result?.error) throw new Error(result.error.message || t("authNetworkError"));
                if (await refreshNeonSession()) {
                    enterApp(false);
                } else {
                    setAuthVerificationMode(true, email);
                    if (message) message.textContent = t("authVerifyFirst");
                }
                document.getElementById("authPasswordInput").value = "";
            }
        } catch (error) {
            console.error("Authentication form request failed:", error.message);
            if (message) message.textContent = error.message || t("authNetworkError");
        } finally {
            submit.disabled = false;
        }
    });
}

function initAppData() {
    appInitialized = true;
    const stateSelect = document.getElementById("mandiStateFilter");
    if (stateSelect && activeMandiState && !stateSelect.value) {
        const hasOption = Array.from(stateSelect.options).some(o => o.value === activeMandiState);
        if (hasOption) stateSelect.value = activeMandiState;
    }
    applyLanguage(currentLang);
    updateFinancialSummary();
    updateDashboardStats();
    renderCropKhata();
    renderSchemes("all");
    renderChatWelcome();
    if (typeof loadSoilCardInputs === "function") loadSoilCardInputs();
    renderPinnedMandi();
    updateWeatherSmartAlert();
    updateProfile();
    updateApiKeyUI();
    updateOnlineStatus();
    showSection("dashboard-section");
}

function startSplash() {
    const splash = document.getElementById("pwaSplash");
    if (!splash) {
        return { ready: Promise.resolve(), hide() {} };
    }

    splash.classList.remove("hide", "show-content");
    const revealSplashContent = () => {
        splash.classList.add("show-content");
    };
    const splashVideo = splash.querySelector("video");
    if (splashVideo) {
        splashVideo.addEventListener("ended", revealSplashContent, { once: true });
        splashVideo.addEventListener("error", () => {
            console.warn("Splash video could not be played.");
            revealSplashContent();
        }, { once: true });
        splashVideo.playbackRate = 1.35;
        splashVideo.play().catch(error => {
            console.warn("Splash video playback failed:", error.message);
            revealSplashContent();
        });
    } else {
        revealSplashContent();
    }
    const revealTimeout = setTimeout(revealSplashContent, 350);
    const ready = new Promise(resolve => setTimeout(resolve, 3000));

    return {
        ready,
        hide() {
            clearTimeout(revealTimeout);
            revealSplashContent();
            splash.classList.add("hide");
        }
    };
}

function init() {
    setupAuthControls();
    applyAuthGateLanguage();
    document.documentElement.classList.add("neon-auth-enabled");
    document.body.classList.add("auth-pending");
    const splash = startSplash();

    void neonAuthReady.then(async initialized => {
        await splash.ready;
        splash.hide();
        authFlowStarted = true;
        if (passwordResetToken) {
            redirectToLogin();
            return;
        }
        if (passwordResetError) {
            showAuthGate(t("authInvalidResetLink"));
            return;
        }
        if (initialized && currentAuthUser) {
            enterApp(false);
            return;
        }

        let isGuest = false;
        try {
            isGuest = sessionStorage.getItem("kisanGuestMode") === "true";
        } catch (error) {
            console.warn("Could not read guest mode for this tab:", error.message);
        }
        if (isGuest) enterApp(true);
        else {
            if (pendingVerificationEmail) {
                setAuthVerificationMode(true, pendingVerificationEmail);
                showAuthGate(t("authNotVerifiedYet"));
            } else {
                showAuthGate();
            }
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}