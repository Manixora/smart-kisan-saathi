/* ---------- KISAN TOOLS: FERTILIZER & SEED CALCULATOR + SOIL HEALTH CARD ---------- */
const FERT_DOSES_PER_ACRE = {
    wheat:     { seed: 45,   dap: 50, urea: 90,  mop: 20, zinc: 5,  tipHi: "यूरिया की आधी मात्रा बुवाई पर और बाकी 21 व 45 दिन की सिंचाई पर दें।", tipEn: "Split Urea: half at sowing, rest at 21-day CRI and 45-day irrigation." },
    paddy:     { seed: 12,   dap: 45, urea: 85,  mop: 25, zinc: 10, tipHi: "रोपाई पर DAP + पोटाश + जिंक डालें; यूरिया 3 बार में दें।", tipEn: "Apply DAP, Potash & Zinc at transplanting; split Urea into 3 doses." },
    mustard:   { seed: 2,    dap: 40, urea: 55,  mop: 15, zinc: 5,  tipHi: "सरसों में सल्फर (20 kg/एकड़) तेल की मात्रा बढ़ाता है।", tipEn: "Adding Sulphur (20 kg/acre) boosts oil content in mustard." },
    maize:     { seed: 8,    dap: 50, urea: 90,  mop: 20, zinc: 8,  tipHi: "बुवाई पर DAP व पोटाश; घुटने तक ऊंचाई पर यूरिया दें।", tipEn: "Basal DAP & Potash; top-dress Urea at knee-high & tasseling stages." },
    potato:    { seed: 800,  dap: 80, urea: 100, mop: 55, zinc: 5,  tipHi: "आलू में पोटाश कंद का आकार और गुणवत्ता बढ़ाता है।", tipEn: "Potash improves tuber size and quality in potato." },
    chana:     { seed: 30,   dap: 45, urea: 10,  mop: 15, zinc: 4,  tipHi: "दलहन फसल होने से नाइट्रोजन कम लगता है; राइज़ोबियम से बीज उपचार करें।", tipEn: "Pulses need minimal Urea; treat seeds with Rhizobium culture." },
    cotton:    { seed: 2,    dap: 50, urea: 80,  mop: 25, zinc: 5,  tipHi: "फूल व टिंडे बनते समय पोटाश और यूरिया लाभकारी है।", tipEn: "Apply split Urea and Potash during flowering and boll formation." },
    sugarcane: { seed: 2500, dap: 75, urea: 130, mop: 45, zinc: 10, tipHi: "गन्ने में मिट्टी चढ़ाते समय यूरिया व पोटाश की दूसरी खुराक दें।", tipEn: "Apply second dose of Urea & Potash during earthing-up." }
};

document.getElementById("calcFertilizerBtn")?.addEventListener("click", () => {
    const crop = document.getElementById("fertCropSelect")?.value || "wheat";
    const area = parseFloat(document.getElementById("fertAreaInput")?.value || "0");
    const unit = document.getElementById("fertUnitSelect")?.value || "acre";
    if (!area || area <= 0) {
        return showToast(currentLang === "hi" ? "सही क्षेत्रफल लिखें" : "Enter valid land area", "error");
    }
    const factor = unit === "bigha" ? 0.62 : (unit === "hectare" ? 2.471 : 1);
    const acres = area * factor;
    const d = FERT_DOSES_PER_ACRE[crop] || FERT_DOSES_PER_ACRE.wheat;
    const fmt = v => `${Math.round(v * acres * 10) / 10} kg`;
    const box = document.getElementById("fertResultBox");
    if (!box) return;
    box.style.display = "grid";
    box.innerHTML = `
        <div class="fert-item"><span>🌱 ${currentLang === "hi" ? "बीज (Seed)" : "Seed"}</span><strong>${fmt(d.seed)}</strong></div>
        <div class="fert-item"><span>🧪 DAP</span><strong>${fmt(d.dap)}</strong></div>
        <div class="fert-item"><span>🧪 ${currentLang === "hi" ? "यूरिया (Urea)" : "Urea"}</span><strong>${fmt(d.urea)}</strong></div>
        <div class="fert-item"><span>🧪 ${currentLang === "hi" ? "पोटाश (MOP)" : "Potash (MOP)"}</span><strong>${fmt(d.mop)}</strong></div>
        <div class="fert-item"><span>🧪 ${currentLang === "hi" ? "जिंक (ZnSO4)" : "Zinc"}</span><strong>${fmt(d.zinc)}</strong></div>
        <div class="fert-tip-note">💡 ${currentLang === "hi" ? d.tipHi : d.tipEn}</div>`;
});

function renderSoilSummary() {
    const box = document.getElementById("soilSummary");
    if (!box) return;
    if (!savedSoilCard) {
        box.style.display = "none";
        return;
    }
    const ph = Number(savedSoilCard.ph);
    const phLabel = !ph ? "" : (ph < 6.5 ? (currentLang === "hi" ? "अम्लीय (Acidic)" : "Acidic") : (ph > 7.5 ? (currentLang === "hi" ? "क्षारीय (Alkaline)" : "Alkaline") : (currentLang === "hi" ? "संतुलित (Neutral)" : "Neutral")));
    const badges = [];
    if (savedSoilCard.ph) badges.push(`<span class="soil-badge ${ph < 6.5 || ph > 7.5 ? "warn" : ""}">pH: ${escapeHTML(savedSoilCard.ph)} (${phLabel})</span>`);
    if (savedSoilCard.n) badges.push(`<span class="soil-badge">N: ${escapeHTML(savedSoilCard.n)} kg/ha</span>`);
    if (savedSoilCard.p) badges.push(`<span class="soil-badge">P: ${escapeHTML(savedSoilCard.p)} kg/ha</span>`);
    if (savedSoilCard.k) badges.push(`<span class="soil-badge">K: ${escapeHTML(savedSoilCard.k)} kg/ha</span>`);
    if (savedSoilCard.oc) badges.push(`<span class="soil-badge">OC: ${escapeHTML(savedSoilCard.oc)}%</span>`);
    if (badges.length === 0) {
        box.style.display = "none";
        return;
    }
    box.style.display = "flex";
    box.innerHTML = badges.join("");
}

function loadSoilCardInputs() {
    if (!savedSoilCard) return;
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ""; };
    setVal("soilPh", savedSoilCard.ph);
    setVal("soilN", savedSoilCard.n);
    setVal("soilP", savedSoilCard.p);
    setVal("soilK", savedSoilCard.k);
    setVal("soilOc", savedSoilCard.oc);
    renderSoilSummary();
}

document.getElementById("saveSoilBtn")?.addEventListener("click", () => {
    const soil = {
        ph: document.getElementById("soilPh")?.value.trim() || "",
        n: document.getElementById("soilN")?.value.trim() || "",
        p: document.getElementById("soilP")?.value.trim() || "",
        k: document.getElementById("soilK")?.value.trim() || "",
        oc: document.getElementById("soilOc")?.value.trim() || ""
    };
    if (!soil.ph && !soil.n && !soil.p && !soil.k && !soil.oc) {
        return showToast(currentLang === "hi" ? "कम से कम एक मान भरें" : "Enter at least one soil value", "error");
    }
    savedSoilCard = soil;
    safeSetJSON("kisanSoilCard", savedSoilCard);
    renderSoilSummary();
    showToast(currentLang === "hi" ? "मिट्टी कार्ड सेव हुआ 🌱" : "Soil Health Card saved 🌱", "success");
});

document.getElementById("clearSoilBtn")?.addEventListener("click", () => {
    savedSoilCard = null;
    localStorage.removeItem("kisanSoilCard");
    ["soilPh", "soilN", "soilP", "soilK", "soilOc"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    renderSoilSummary();
    showToast(currentLang === "hi" ? "मिट्टी कार्ड साफ़ हुआ" : "Soil Card cleared", "info");
});
