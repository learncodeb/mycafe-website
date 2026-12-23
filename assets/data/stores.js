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
   • mapsUrl     – OPTIONAL: your outlet's Google Maps link
   • photo       – OPTIONAL: outlet photo in assets/images/stores/
   • photoAlt    – description of the photo for screen readers
   • googleRating / googleReviews – OPTIONAL: the rating and review
                   count shown on Google Maps. These change over time,
                   so update them now and then (last checked: Dec 2026).
   • swiggy      – the outlet's real Swiggy page URL ("" if none yet)
   • zomato      – the outlet's real Zomato page URL ("" if none yet)
   • placeholder – true = sample entry, shown with a "Sample" badge.

   Empty Swiggy/Zomato links are shown as "coming soon" (never as a
   broken or fake link). An empty phone is shown as "to be added".
   ===================================================================== */

window.HAPPYTEA_STORES = [
  {
    id: "egmore",
    name: "Happy Tea – Egmore",
    area: "Egmore",
    city: "Chennai",
    address: "102, Ethiraj Salai, Egmore, Chennai, Tamil Nadu 600008",
    phone: "",
    phoneDisplay: "",
    hours: "7:00 AM – 10:00 PM, all days",
    mapsQuery: "Happy Tea, 102 Ethiraj Salai, Egmore, Chennai 600008",
    mapsUrl: "https://www.google.com/maps?cid=11583266776778729781",
    photo: "assets/images/stores/egmore.jpg",
    photoAlt: "The Happy Tea signboard at the Egmore outlet on Ethiraj Salai",
    googleRating: 5.0,
    googleReviews: 12,
    swiggy: "https://www.swiggy.com/city/chennai/happy-tea-egmore-rest1453129",
    zomato: "",
    placeholder: false
  },
  {
    id: "washermanpet",
    name: "Happy Tea – Washermanpet",
    area: "Washermanpet",
    city: "Chennai",
    address: "25, Gollavar Agraharam Rd (opp. ICICI Bank), Kanniyappan Colony, Sanjeevarayanpet, Washermanpet, Chennai, Tamil Nadu 600021",
    phone: "+919884254446",
    phoneDisplay: "098842 54446",
    hours: "6:00 AM – 10:00 PM, all days",
    mapsQuery: "Happy Tea, 25 Gollavar Agraharam Rd, Washermanpet, Chennai 600021",
    mapsUrl: "https://www.google.com/maps?cid=10105434818189944937",
    photo: "assets/images/stores/washermanpet.jpg",
    photoAlt: "The Happy Tea signboard and seating area at the Washermanpet outlet",
    googleRating: 4.4,
    googleReviews: 134,
    swiggy: "",
    zomato: "",
    placeholder: false
  }
];
