/* =====================================================================
   JOY BREW – MENU
   ---------------------------------------------------------------------
   HOW TO EDIT
   • To add a product: copy one { ... } block inside "items", paste it,
     and change the values. Keep the comma between blocks.
   • category  – must match an "id" from the categories list below.
   • price     – a number in rupees, e.g. 180  (shown as ₹180).
                 Use null to hide the price.
   • image     – path to a photo in assets/images/products/
                 (square photos, about 600×600 px, .webp or .jpg).
   • alt       – a short description of the photo (for accessibility/SEO).
   • featured  – true shows the item in "Popular picks" on the homepage.

   IMPORTANT: The items below are SAMPLE items with stock photographs.
   Replace names, descriptions, photos and prices with your real menu.
   Prices are intentionally left as null until you add real prices.
   ===================================================================== */

window.JOYBREW_MENU = {

  categories: [
    { id: "coffee",     name: "Coffee" },
    { id: "tea",        name: "Tea" },
    { id: "cold",       name: "Cold Beverages" },
    { id: "speciality", name: "Speciality" },
    { id: "snacks",     name: "Snacks" },
    { id: "sandwiches", name: "Sandwiches" },
    { id: "desserts",   name: "Desserts" }
  ],

  items: [
    /* ---------- COFFEE ---------- */
    { name: "Chennai Filter Coffee", category: "coffee", price: null, featured: false,
      description: "Decoction coffee with hot frothy milk, the South Indian way.",
      image: "assets/images/products/filter-coffee.webp", alt: "Cup of hot coffee on a saucer with coffee beans" },
    { name: "Espresso", category: "coffee", price: null, featured: false,
      description: "A short, intense shot pulled from freshly ground beans.",
      image: "assets/images/products/espresso.webp", alt: "Espresso tools and a cup of coffee on a wooden board" },
    { name: "Cappuccino", category: "coffee", price: null, featured: true,
      description: "Espresso topped with velvety steamed milk and a thick layer of foam.",
      image: "assets/images/products/cappuccino.webp", alt: "Cappuccino with latte art in a white cup" },
    { name: "Café Latte", category: "coffee", price: null, featured: true,
      description: "Smooth espresso with plenty of silky steamed milk.",
      image: "assets/images/products/cafe-latte.webp", alt: "Two lattes with leaf latte art beside green plants" },
    { name: "Americano", category: "coffee", price: null, featured: false,
      description: "Espresso lengthened with hot water for a clean, bold cup.",
      image: "assets/images/products/americano.webp", alt: "Black coffee in a white cup seen from above" },

    /* ---------- TEA ---------- */
    { name: "Masala Chai", category: "tea", price: null, featured: true,
      description: "Black tea simmered with milk and warming spices.",
      image: "assets/images/products/masala-chai.webp", alt: "Cup of milky tea with cookies on a white table" },
    { name: "Herbal Tea", category: "tea", price: null, featured: false,
      description: "A light, caffeine-conscious infusion served hot.",
      image: "assets/images/products/herbal-tea.webp", alt: "Glass cup of herbal tea with tea bags" },
    { name: "Lemon Iced Tea", category: "tea", price: null, featured: false,
      description: "Chilled brewed tea with a squeeze of fresh lemon.",
      image: "assets/images/products/lemon-iced-tea.webp", alt: "Glass of iced tea with lime slices" },

    /* ---------- COLD BEVERAGES ---------- */
    { name: "Iced Latte", category: "cold", price: null, featured: false,
      description: "Espresso poured over ice and cold milk.",
      image: "assets/images/products/iced-latte.webp", alt: "Iced latte in a glass on a wooden table" },
    { name: "Cold Brew", category: "cold", price: null, featured: true,
      description: "Coffee steeped slowly in cold water for a smooth, mellow taste.",
      image: "assets/images/products/cold-brew.webp", alt: "Small glass of cold coffee in sunlight" },
    { name: "Iced Mocha", category: "cold", price: null, featured: false,
      description: "Espresso, chocolate and chilled milk over ice.",
      image: "assets/images/products/iced-mocha.webp", alt: "Tall glass of iced coffee with milk swirling through it" },

    /* ---------- SPECIALITY ---------- */
    { name: "Pour Over", category: "speciality", price: null, featured: false,
      description: "Hand-brewed coffee, poured slowly for a clear, aromatic cup.",
      image: "assets/images/products/pour-over.webp", alt: "Barista pouring water over a coffee filter" },
    { name: "Flat White", category: "speciality", price: null, featured: false,
      description: "A stronger milk coffee with a thin, glossy microfoam.",
      image: "assets/images/products/flat-white.webp", alt: "Two flat whites with latte art among green leaves" },
    { name: "Cookies & Cream Shake", category: "speciality", price: null, featured: false,
      description: "A thick, indulgent shake layered with chocolate cookie crumble.",
      image: "assets/images/products/cookies-cream-shake.webp", alt: "Chocolate cookie dessert shake in a tall glass" },

    /* ---------- SNACKS ---------- */
    { name: "Chocolate Chip Cookies", category: "snacks", price: null, featured: false,
      description: "Soft-centred cookies packed with chocolate chips.",
      image: "assets/images/products/cookies.webp", alt: "Chocolate chip cookies in a basket" },
    { name: "Grilled Wraps", category: "snacks", price: null, featured: false,
      description: "Toasted wraps with a hearty filling and dips on the side.",
      image: "assets/images/products/wraps.webp", alt: "Grilled wraps with dips on a wooden table" },

    /* ---------- SANDWICHES ---------- */
    { name: "Club Sandwich", category: "sandwiches", price: null, featured: true,
      description: "Layered, toasted and generously filled.",
      image: "assets/images/products/club-sandwich.webp", alt: "Toasted sandwich with layered fillings" },
    { name: "Egg Toast", category: "sandwiches", price: null, featured: false,
      description: "A fried egg on crisp toast with a fresh spread.",
      image: "assets/images/products/egg-toast.webp", alt: "Fried egg on toast on a white plate" },

    /* ---------- DESSERTS ---------- */
    { name: "Chocolate Brownie", category: "desserts", price: null, featured: true,
      description: "Rich, fudgy and best enjoyed with a hot coffee.",
      image: "assets/images/products/brownie.webp", alt: "Stacked chocolate brownies with chocolate sauce" },
    { name: "Chocolate Cake", category: "desserts", price: null, featured: false,
      description: "Moist chocolate sponge finished with chocolate frosting.",
      image: "assets/images/products/chocolate-cake.webp", alt: "Chocolate cake with piped frosting on a stand" },
    { name: "Donuts", category: "desserts", price: null, featured: false,
      description: "Glazed donuts with colourful toppings.",
      image: "assets/images/products/donuts.webp", alt: "Stack of chocolate glazed donuts with sprinkles" },
    { name: "Pancakes", category: "desserts", price: null, featured: false,
      description: "Fluffy pancakes with fruit and syrup.",
      image: "assets/images/products/pancakes.webp", alt: "Stack of pancakes with blueberries and banana" }
  ]
};
