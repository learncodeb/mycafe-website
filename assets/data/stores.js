/* =====================================================================
   HAPPY TEA – OUTLETS / STORE LOCATIONS
   ---------------------------------------------------------------------
   Used by the Store Locations page, the Order Online page and the
   homepage. Add one { ... } block per outlet.

   FIELDS
   • id          – short unique name, lowercase, no spaces (e.g. "anna-nagar")
   • name        – outlet name shown on the site
   • area        – neighbourhood (e.g. "Anna Nagar")
   • city        – city (e.g. "Chennai")
   • address     – full postal address with PIN code
   • phone       – dialable number with country code, e.g. "+919876543210"
   • phoneDisplay– how the number is shown, e.g. "+91 98765 43210"
   • hours       – opening hours text, e.g. "7:00 AM – 11:00 PM, all days"
   • mapsQuery   – what Google Maps should search for (usually the
                   outlet's business name + area, or the full address)
   • mapsUrl     – OPTIONAL: your outlet's Google Maps share link
                   (Google Maps → your outlet → Share → Copy link)
   • swiggy      – the outlet's real Swiggy page URL ("" if none yet)
   • zomato      – the outlet's real Zomato page URL ("" if none yet)
   • placeholder – true = sample entry, shown with a "Sample" badge.
                   Set to false (or delete the line) for real outlets.

   Empty Swiggy/Zomato links are shown as "coming soon" (never as a
   broken or fake link).

   The two outlets below are SAMPLE PLACEHOLDERS ONLY. Replace them
   with your real outlet details, or delete them.
   ===================================================================== */

window.HAPPYTEA_STORES = [
  {
    id: "outlet-1",
    name: "Happy Tea – [Outlet name]",
    area: "[Area]",
    city: "Chennai",
    address: "[Full address with PIN code – to be added]",
    phone: "",
    phoneDisplay: "",
    hours: "[Opening hours – to be added]",
    mapsQuery: "Chennai, Tamil Nadu",
    mapsUrl: "",
    swiggy: "",
    zomato: "",
    placeholder: true
  },
  {
    id: "outlet-2",
    name: "Happy Tea – [Outlet name]",
    area: "[Area]",
    city: "Chennai",
    address: "[Full address with PIN code – to be added]",
    phone: "",
    phoneDisplay: "",
    hours: "[Opening hours – to be added]",
    mapsQuery: "Chennai, Tamil Nadu",
    mapsUrl: "",
    swiggy: "",
    zomato: "",
    placeholder: true
  }
];
