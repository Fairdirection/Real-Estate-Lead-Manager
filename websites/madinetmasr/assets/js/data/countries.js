
export const countryCodes = [
    { code: "+20", flag: "🇪🇬", name: "مصر" },
    { code: "+966", flag: "🇸🇦", name: "السعودية" },
    { code: "+971", flag: "🇦🇪", name: "الإمارات" },
    { code: "+965", flag: "🇰🇼", name: "الكويت" },
    { code: "+974", flag: "🇶🇦", name: "قطر" },
    { code: "+968", flag: "🇴🇲", name: "عمان" },
    { code: "+973", flag: "🇧🇭", name: "البحرين" },
    { code: "+962", flag: "🇯🇴", name: "الأردن" },
    { code: "+961", flag: "🇱🇧", name: "لبنان" },
    { code: "+964", flag: "🇮🇶", name: "العراق" },
    { code: "+212", flag: "🇲🇦", name: "المغرب" },
    { code: "+213", flag: "🇩🇿", name: "الجزائر" },
    { code: "+216", flag: "🇹🇳", name: "تونس" },
    { code: "+218", flag: "🇱🇾", name: "ليبيا" },
    { code: "+249", flag: "🇸🇩", name: "السودان" },
    { code: "+90", flag: "🇹🇷", name: "تركيا" },
    { code: "+44", flag: "🇬🇧", name: "بريطانيا" },
    { code: "+1", flag: "🇺🇸", name: "أمريكا" },
    { code: "+49", flag: "🇩🇪", name: "ألمانيا" },
    { code: "+33", flag: "🇫🇷", name: "فرنسا" }
];

export function getCountryOptionsHTML() {
    return countryCodes.map(c => `<option value="${c.code}">${c.flag} ${c.code}</option>`).join('');
}
