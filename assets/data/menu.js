/* =====================================================================
   JOY BREW – MENU
   ---------------------------------------------------------------------
   HOW TO EDIT
   • To add a product: copy one { ... } block inside "items", paste it,
     and change the values. Keep the comma between blocks.
   • category  – must match an "id" from the categories list below.
   • price     – a number in rupees, e.g. 30  (shown as ₹30).
                 Use null to hide the price.
   • image     – path to a photo in assets/images/products/
                 (square photos, about 600×600 px, .webp or .jpg).
   • alt       – a short description of the photo (for accessibility/SEO).
   • featured  – true shows the item in "Featured favourites" on the
                 homepage (the first 6 featured items are shown).

   Joy Brew's signatures are DUM TEA and FILTER COFFEE – they are listed
   first. The items below are SAMPLE items with stock photographs.
   Replace names, descriptions, photos and prices with your real menu.
   Prices are intentionally left as null until you add real prices.
   ===================================================================== */

window.JOYBREW_MENU = {

  categories: [
    { id: "dumtea",     name: "Dum Tea" },
    { id: "filter",     name: "Filter Coffee" },
    { id: "coffee",     name: "Café Coffee" },
    { id: "cold",       name: "Cold Beverages" },
    { id: "speciality", name: "Speciality" },
    { id: "snacks",     name: "Snacks" },
    { id: "sandwiches", name: "Sandwiches" },
    { id: "desserts",   name: "Desserts" }
  ],

  items: [
    /* ---------- DUM TEA (signature) ---------- */
    { name: "Classic Dum Tea", category: "dumtea", price: null, featured: true,
      description: "Our signature tea – slow-brewed on dum with milk for a rich, full-bodied cup.",
      image: "assets/images/products/dum-tea.webp", alt: "Glass of milky dum tea on a wooden table" },
    { name: "Masala Dum Tea", category: "dumtea", price: null, featured: true,
      description: "Dum tea brewed with warming spices for a bold, aromatic kick.",
      image: "assets/images/products/masala-dum-tea.webp", alt: "Tall glass of strong spiced tea" },
    { name: "Ginger Dum Tea", category: "dumtea", price: null, featured: false,
      description: "Fresh ginger brewed into our dum tea – warming and refreshing.",
      image: "assets/images/products/ginger-dum-tea.webp", alt: "Tea being poured into a glass" },
    { name: "Elaichi Dum Tea", category: "dumtea", price: null, featured: false,
      description: "Fragrant cardamom and slow-brewed tea, a timeless favourite.",
      image: "assets/images/products/elaichi-dum-tea.webp", alt: "Glass mug of milky tea on a table with warm lights behind" },
    { name: "Kulhad Dum Tea", category: "dumtea", price: null, featured: true,
      description: "Dum tea served in a traditional clay kulhad for an earthy aroma.",
      image: "assets/images/products/kulhad-dum-tea.webp", alt: "Tea served in clay kulhad cups with biscuits" },

    /* ---------- FILTER COFFEE (signature) ---------- */
    { name: "Classic Filter Coffee", category: "filter", price: null, featured: true,
      description: "Traditional decoction with hot frothy milk, served in a davara and tumbler.",
      image: "assets/images/products/filter-coffee.webp", alt: "South Indian filter coffee in a brass davara and tumbler" },
    { name: "Strong Filter Coffee", category: "filter", price: null, featured: true,
      description: "Extra decoction, less milk – for those who like it bold.",
      image: "assets/images/products/strong-filter-coffee.webp", alt: "Steel tumbler of frothy filter coffee" },
    { name: "Jaggery Filter Coffee", category: "filter", price: null, featured: false,
      description: "Filter coffee sweetened with jaggery for a deep, caramel note.",
      image: "assets/images/products/jaggery-filter-coffee.webp", alt: "Cup of frothy coffee seen from above" },

    /* ---------- CAFÉ COFFEE ---------- */
    { name: "Espresso", category: "coffee", price: null, featured: false,
      description: "A short, intense shot pulled from freshly ground beans.",
      image: "assets/images/products/espresso.webp", alt: "Espresso tools and a cup of coffee on a wooden board" },
    { name: "Cappuccino", category: "coffee", price: null, featured: false,
      description: "Espresso topped with velvety steamed milk and a thick layer of foam.",
      image: "assets/images/products/cappuccino.webp", alt: "Cappuccino with latte art in a white cup" },
    { name: "Café Latte", category: "coffee", price: null, featured: false,
      description: "Smooth espresso with plenty of silky steamed milk.",
      image: "assets/images/products/cafe-latte.webp", alt: "Two lattes with leaf latte art beside green plants" },
    { name: "Americano", category: "coffee", price: null, featured: false,
      description: "Espresso lengthened with hot water for a clean, bold cup.",
      image: "assets/images/products/americano.webp", alt: "Black coffee in a white cup seen from above" },

    /* ---------- COLD BEVERAGES ---------- */
    { name: "Iced Filter Coffee", category: "cold", price: null, featured: true,
      description: "Our filter coffee decoction poured over ice and chilled milk.",
      image: "assets/images/products/iced-filter-coffee.webp", alt: "Glass of iced coffee topped with thick foam" },
    { name: "Iced Latte", category: "cold", price: null, featured: false,
      description: "Espresso poured over ice and cold milk.",
      image: "assets/images/products/iced-latte.webp", alt: "Iced latte in a glass on a wooden table" },
    { name: "Cold Brew", category: "cold", price: null, featured: false,
      description: "Coffee steeped slowly in cold water for a smooth, mellow taste.",
      image: "assets/images/products/cold-brew.webp", alt: "Small glass of cold coffee in sunlight" },
    { name: "Lemon Iced Tea", category: "cold", price: null, featured: false,
      description: "Chilled brewed tea with a squeeze of fresh lemon.",
      image: "assets/images/products/lemon-iced-tea.webp", alt: "Glass of iced tea with lime slices" },

    /* ---------- SPECIALITY ---------- */
    { name: "Iced Mocha", category: "speciality", price: null, featured: false,
      description: "Espresso, chocolate and chilled milk over ice.",
      image: "assets/images/products/iced-mocha.webp", alt: "Tall glass of iced coffee with milk swirling through it" },
    { name: "Cookies & Cream Shake", category: "speciality", price: null, featured: false,
      description: "A thick, indulgent shake layered with chocolate cookie crumble.",
      image: "assets/images/products/cookies-cream-shake.webp", alt: "Chocolate cookie dessert shake in a tall glass" },

    /* ---------- SNACKS ---------- */
    { name: "Chocolate Chip Cookies", category: "snacks", price: null, featured: false,
      description: "Soft-centred cookies – a perfect partner for tea or coffee.",
      image: "assets/images/products/cookies.webp", alt: "Chocolate chip cookies in a basket" },
    { name: "Grilled Wraps", category: "snacks", price: null, featured: false,
      description: "Toasted wraps with a hearty filling and dips on the side.",
      image: "assets/images/products/wraps.webp", alt: "Grilled wraps with dips on a wooden table" },

    /* ---------- SANDWICHES ---------- */
    { name: "Club Sandwich", category: "sandwiches", price: null, featured: false,
      description: "Layered, toasted and generously filled.",
      image: "assets/images/products/club-sandwich.webp", alt: "Toasted sandwich with layered fillings" },
    { name: "Egg Toast", category: "sandwiches", price: null, featured: false,
      description: "A fried egg on crisp toast with a fresh spread.",
      image: "assets/images/products/egg-toast.webp", alt: "Fried egg on toast on a white plate" },

    /* ---------- DESSERTS ---------- */
    { name: "Chocolate Brownie", category: "desserts", price: null, featured: false,
      description: "Rich, fudgy and best enjoyed with a hot filter coffee.",
      image: "assets/images/products/brownie.webp", alt: "Stacked chocolate brownies with chocolate sauce" },
    { name: "Chocolate Cake", category: "desserts", price: null, featured: false,
      description: "Moist chocolate sponge finished with chocolate frosting.",
      image: "assets/images/products/chocolate-cake.webp", alt: "Chocolate cake with piped frosting on a stand" },
    { name: "Donuts", category: "desserts", price: null, featured: false,
      description: "Glazed donuts with colourful toppings.",
      image: "assets/images/products/donuts.webp", alt: "Stack of chocolate glazed donuts with sprinkles" }
  ]
};
