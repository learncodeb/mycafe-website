/* =====================================================================
   HAPPY TEA – SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONE place to enter your business details.
   Every page reads these values automatically (header, footer,
   contact page, WhatsApp button, forms).

   Leave a value as "" (empty) until you have the real information.
   Empty values are shown on the site as a clearly marked
   "[ ... to be added ]" placeholder – nothing fake is displayed.
   ===================================================================== */

window.HAPPYTEA_CONFIG = {

  brand: {
    name: "Happy Tea",
    tagline: "Sip Smile Repeat",
    city: "Chennai, Tamil Nadu, India"
  },

  /* Your live website address (no trailing slash).
     Also update the same address in sitemap.xml, robots.txt and the
     <link rel="canonical"> / og:url tags (see README → "Your domain"). */
  siteUrl: "https://www.happytea.co.in",

  contact: {
    /* Phone exactly as it should be dialled, with country code, e.g. "+919876543210" */
    /* Currently the Washermanpet outlet's number (the one listed on Google).
       Change it if you have a separate main/office number. */
    phone: "+919884254446",
    /* Phone as it should be displayed, e.g. "+91 98765 43210" */
    phoneDisplay: "098842 54446",
    email: "madhankumar@happytea.co.in",
    /* WhatsApp number: digits only, with country code, no "+" – e.g. "919876543210" */
    whatsapp: "",
    whatsappMessage: "Hello Happy Tea! I have a question.",
    /* Head-office / main business address (one line) */
    address: "No 25, GA Road (Opp ICICI Bank), Old Washermenpet, Chennai 600021",
    /* Opening hours text for the contact page, e.g. "Mon–Sun: 7:00 AM – 11:00 PM" */
    hours: "7:00 AM – 9:30 PM, all days (both outlets)",
    /* What Google Maps should search for (used for the contact-page map) */
    mapsQuery: "Happy Tea, 25 Gollavar Agraharam Rd, Washermanpet, Chennai 600021"
  },

  /* Full profile URLs. Leave empty to hide that icon. */
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
    linkedin: "",
    x: ""
  },

  /* FRANCHISE EARNINGS EXAMPLE (franchise page calculator and table).
     revenueShareMin / revenueShareMax: the partner's share of revenue (sales),
       in %. Currently 10% (set both to the same value for a single rate, or different values to show a range).
     exampleDailySales: the daily sales levels used in the example table (₹).
     sliderMin / sliderMax / sliderStep / sliderStart: the calculator slider (₹ per day).
     daysPerMonth: days the outlet is open in a month. */
  franchise: {
    revenueShareMin: 10,
    revenueShareMax: 10,
    exampleDailySales: [15000, 20000, 25000, 30000],
    sliderMin: 15000,
    sliderMax: 30000,
    sliderStep: 500,
    sliderStart: 15000,
    daysPerMonth: 30,
    /* Example investment used for the ROI and payback figures (₹). */
    exampleInvestment: 1500000,
    exampleInvestmentLabel: "₹15 lakh"
  },

  /* FORMS – see README → "Activating the forms".
     Every enquiry is sent to EACH inbox listed below (one free
     Web3Forms access key per email address).
     1. Get a free access key at https://web3forms.com (enter the email
        address that should receive enquiries).
     2. Paste it below in place of the placeholder text for that address.
     To add another inbox, add another line with its key.
     Until at least one real key is added, forms will NOT pretend to
     submit – they show visitors a message pointing them to phone/email. */
  forms: {
    endpoint: "https://api.web3forms.com/submit",
    accessKeys: [
      "b2709670-029e-4e6c-9fd8-5b051f275c98",   // madhankumar@happytea.co.in
      "6fa5a087-9f75-4209-8d56-69143b6384bd"    // boobalana85@gmail.com
    ]
  }
};
