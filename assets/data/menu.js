/* =====================================================================
   HAPPY TEA – MENU
   ---------------------------------------------------------------------
   HOW TO EDIT
   • To add a product: copy one { ... } block inside "items", paste it,
     and change the values. Keep the comma between blocks.
   • category  – must match an "id" from the categories list below.
   • price     – a number in rupees, e.g. 30  (shown as ₹30).
                 Use null to hide the price.
   • image     – path to a photo in assets/images/products/
                 (square photos, about 900×900 px, .webp or .jpg).
   • alt       – a short description of the photo (for accessibility/SEO).
   • featured  – true shows the item in "Featured favourites" on the
                 homepage (the first 6 featured items are shown).

   Happy Tea's signatures are DUM TEA and FILTER COFFEE – they are listed
   first. Photos are stock photographs for illustration – replace them
   with photos of your own products when available.
   Prices are intentionally left as null until you add real prices.
   ===================================================================== */

window.HAPPYTEA_MENU = {

  categories: [
    { id: "dumtea",    name: "Dum Tea" },
    { id: "filter",    name: "Filter Coffee" },
    { id: "beverages", name: "Beverages" },
    { id: "snacks",    name: "Snacks" },
    { id: "desserts",  name: "Desserts" }
  ],

  items: [
    /* ---------- DUM TEA (signature) ---------- */
    { name: "Classic Dum Tea", category: "dumtea", price: null, featured: true,
      description: "Our signature tea – slow-brewed on dum with milk for a rich, full-bodied cup.",
      image: "assets/images/products/dum-tea.jpg", alt: "Glass of Happy Tea dum tea on a blue table, with the green Happy Tea wall behind" },
    { name: "Masala Dum Tea", category: "dumtea", price: null, featured: true,
      description: "Dum tea brewed with warming spices for a bold, aromatic kick.",
      image: "assets/images/products/masala-dum-tea.jpg", alt: "Glass cup of masala tea with cinnamon sticks and cardamom pods" },
    { name: "Ginger Dum Tea", category: "dumtea", price: null, featured: false,
      description: "Fresh ginger brewed into our dum tea – warming and refreshing.",
      image: "assets/images/products/ginger-dum-tea.webp", alt: "Tea being poured into a glass" },
    { name: "Elaichi Dum Tea", category: "dumtea", price: null, featured: false,
      description: "Fragrant cardamom and slow-brewed tea, a timeless favourite.",
      image: "assets/images/products/elaichi-dum-tea.webp", alt: "Glass mug of milky tea on a table with warm lights behind" },

    /* ---------- FILTER COFFEE (signature) ---------- */
    { name: "Classic Filter Coffee", category: "filter", price: null, featured: true,
      description: "Traditional decoction with hot frothy milk, served in a davara and tumbler.",
      image: "assets/images/products/filter-coffee.jpg", alt: "Steel filter coffee tumbler and davara with frothy coffee and coffee beans" },
    { name: "Strong Filter Coffee", category: "filter", price: null, featured: true,
      description: "Extra decoction, less milk – for those who like it bold.",
      image: "assets/images/products/strong-filter-coffee.webp", alt: "Steel tumbler of frothy filter coffee" },

    /* ---------- BEVERAGES ---------- */
    { name: "Hot Chocolate", category: "beverages", price: null, featured: false,
      description: "Rich, creamy hot chocolate – a cosy treat for any time of day.",
      image: "assets/images/products/hot-chocolate.webp", alt: "Mug of hot chocolate topped with marshmallows" },
    { name: "Hazelnut Coffee", category: "beverages", price: null, featured: false,
      description: "Smooth coffee and milk with a sweet, nutty hazelnut flavour.",
      image: "assets/images/products/hazelnut-coffee.webp", alt: "Glass cup of milky coffee with latte art on a saucer" },
    { name: "Rose Milk", category: "beverages", price: null, featured: false,
      description: "Chilled milk with fragrant rose syrup – sweet, floral and refreshing.",
      image: "assets/images/products/rose-milk.webp", alt: "Pink rose milk topped with rose petals and chopped pistachios" },
    { name: "Lemon Iced Tea", category: "beverages", price: null, featured: false,
      description: "Chilled brewed tea with a squeeze of fresh lemon.",
      image: "assets/images/products/lemon-iced-tea.webp", alt: "Glass of iced tea with lime slices" },

    /* ---------- SNACKS ---------- */
    { name: "Bun Butter Jam", category: "snacks", price: null, featured: true,
      description: "Soft bun with butter and sweet jam – the classic partner for a hot cup of tea.",
      image: "assets/images/products/bun-butter-jam.jpg", alt: "Buttered bun on a plate with a glass of tea, at Happy Tea" },
    { name: "Korean Bun", category: "snacks", price: null, featured: true,
      description: "Soft bun filled with sweet cream cheese and brushed with garlic butter.",
      image: "assets/images/products/korean-bun.webp", alt: "Korean cream cheese garlic bun on a plate" },
    { name: "Maggi", category: "snacks", price: null, featured: false,
      description: "Hot, comforting masala noodles, cooked fresh to order.",
      image: "assets/images/products/maggi.jpg", alt: "Bowl of Maggi noodles topped with chilli flakes and oregano" },
    { name: "Sandwich", category: "snacks", price: null, featured: false,
      description: "Toasted sandwich with a generous filling.",
      image: "assets/images/products/sandwich.jpg", alt: "Grilled vegetable sandwich with toasted grill marks" },
    { name: "Chocolate Chip Cookies", category: "snacks", price: null, featured: false,
      description: "Soft-centred cookies – a perfect partner for tea or coffee.",
      image: "assets/images/products/cookies.webp", alt: "Chocolate chip cookies in a basket" },

    /* ---------- DESSERTS ---------- */
    { name: "Chocolate Brownie", category: "desserts", price: null, featured: false,
      description: "Rich, fudgy and best enjoyed with a hot filter coffee.",
      image: "assets/images/products/brownie.webp", alt: "Stacked chocolate brownies with chocolate sauce" },
    { name: "Donuts", category: "desserts", price: null, featured: false,
      description: "Glazed donuts with colourful toppings.",
      image: "assets/images/products/donuts.webp", alt: "Stack of chocolate glazed donuts with sprinkles" }
  ]
};
