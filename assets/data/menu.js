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

   Happy Tea's signatures are TEA and FILTER COFFEE – they are listed
   first. Photos are stock photographs for illustration – replace them
   with photos of your own products when available.
   Prices are intentionally left as null until you add real prices.
   ===================================================================== */

window.HAPPYTEA_MENU = {

  categories: [
    { id: "dumtea",    name: "Tea" },
    { id: "filter",    name: "Coffee" },
    { id: "herbal",    name: "Herbal Tea" },
    { id: "fruittea",  name: "Natural Fruit Tea" },
    /* Hidden for now. To show the juices again, delete  hidden: true  below,
       and remove the word  hidden  from the juice box in menu.html. */
    { id: "juices",    name: "Cold-Pressed Juices", hidden: true },
    { id: "beverages", name: "Beverages" },
    { id: "snacks",    name: "Snacks" },
    { id: "desserts",  name: "Desserts" }
  ],

  items: [
    /* ---------- TEA (signature) ---------- */
    { name: "Happy Tea", category: "dumtea", price: null, featured: true,
      description: "Our signature tea – slow-brewed with milk for a rich, full-bodied cup.",
      image: "assets/images/products/happy-tea-cup.jpg", alt: "Blue Happy Tea cup with tea splashing out of the top" },
    { name: "Masala Tea", category: "dumtea", price: null, featured: true,
      description: "Our tea brewed with warming spices for a bold, aromatic kick.",
      image: "assets/images/products/masala-dum-tea.jpg", alt: "Glass cup of masala tea with cinnamon sticks and cardamom pods" },
    { name: "Ginger Tea", category: "dumtea", price: null, featured: false,
      description: "Fresh ginger brewed into our tea – warming and refreshing.",
      image: "assets/images/products/ginger-dum-tea-chai.webp", alt: "Glasses of milky ginger tea with sliced ginger, star anise and cardamom" },
    { name: "Elaichi Tea", category: "dumtea", price: null, featured: false,
      description: "Fragrant cardamom and slow-brewed tea, a timeless favourite.",
      image: "assets/images/products/elaichi-dum-tea-chai.webp", alt: "Mug of milky cardamom tea with green cardamom pods beside it" },

    /* ---------- COFFEE (filter coffee is a signature) ---------- */
    { name: "Pure Filter Coffee", category: "filter", price: null, featured: true,
      description: "Traditional decoction with hot frothy milk, served in a davara and tumbler.",
      image: "assets/images/products/filter-coffee.jpg", alt: "Steel filter coffee tumbler and davara with frothy coffee and coffee beans" },
    { name: "Irish Filter Coffee", category: "filter", price: null, featured: false,
      description: "Piping-hot filter coffee with a rich, creamy Irish-style twist, topped with cream.",
      image: "assets/images/products/irish-filter-coffee.webp", alt: "Tall glass of hot dark coffee topped with whipped cream and star anise" },
    { name: "Hazelnut Filter Coffee", category: "filter", price: null, featured: false,
      description: "Frothy filter coffee brewed with a warm, nutty hazelnut flavour – served hot in a traditional davara.",
      image: "assets/images/products/hazelnut-filter-coffee-brass.jpg", alt: "Frothy filter coffee in an engraved brass tumbler and davara set, with a round inset of hazelnuts" },

    /* ---------- HERBAL TEA ---------- */
    { name: "Green Tea", category: "herbal", price: null, featured: false,
      description: "Light, clean and refreshing – gently brewed green tea leaves.",
      image: "assets/images/products/green-tea.jpg", alt: "Glass cup of golden green tea with fresh tea leaves" },
    { name: "Avaaram Poo Tea", category: "herbal", price: null, featured: false,
      description: "A traditional Tamil herbal tea brewed from golden avaaram flowers (Senna auriculata) – mild, floral and comforting.",
      image: "assets/images/products/avaaram-poo-tea-glass.jpg", alt: "Glass cup and teapot of golden herbal flower tea, with an inset of yellow avaaram (Senna auriculata) flowers" },
    { name: "Hibiscus Tea", category: "herbal", price: null, featured: false,
      description: "Ruby-red tea brewed from hibiscus petals – tangy, floral and refreshing.",
      image: "assets/images/products/hibiscus-tea.webp", alt: "Cup of ruby-red hibiscus tea surrounded by dried hibiscus petals" },
    { name: "Sulaimani Tea", category: "herbal", price: null, featured: false,
      description: "Light, golden black tea with a hint of spice and a squeeze of lime – served without milk, bright and warming.",
      image: "assets/images/products/sulaimani-tea.webp", alt: "Cup of black tea with star anise, surrounded by cinnamon, ginger, dried orange, lime and cardamom" },
    { name: "Pineapple Tea", category: "fruittea", price: null, featured: false,
      description: "A warm, soothing cup of hot tea with the bright, tropical taste of pineapple.",
      image: "assets/images/products/pineapple-tea-hot.webp", alt: "Glass of hot golden tea with fruit pieces and fresh mint" },
    { name: "Grape Tea", category: "fruittea", price: null, featured: false,
      description: "A warm cup of tea with the rich, sweet taste of grapes.",
      image: "assets/images/products/grape-tea.webp", alt: "Cup of dark tea on a vine leaf with a bunch of black grapes" },

    /* ---------- COLD-PRESSED JUICES ----------
       Only fruit: no added sugar, no essence. */
    { name: "Grape Juice", category: "juices", price: null, featured: false,
      description: "Grapes, cold-pressed and nothing else. No added sugar, no essence – just pure fruit.",
      image: "assets/images/products/grape-juice.webp", alt: "Tall glass of deep purple grape juice" },
    { name: "Pineapple Juice", category: "juices", price: null, featured: false,
      description: "Bright, tangy pineapple, cold-pressed into the glass. No added sugar, no essence – just pure fruit.",
      image: "assets/images/products/pineapple-juice.webp", alt: "Glass of golden pineapple juice beside a whole pineapple" },
    { name: "Watermelon Juice", category: "juices", price: null, featured: false,
      description: "Juicy watermelon, cold-pressed for a cool, naturally sweet glass. No added sugar, no essence – just pure fruit.",
      image: "assets/images/products/watermelon-juice.webp", alt: "Glass of fresh red watermelon juice" },

    /* ---------- BEVERAGES ---------- */
    { name: "Hot Chocolate", category: "beverages", price: null, featured: false,
      description: "Rich, creamy hot chocolate – a cosy treat for any time of day.",
      image: "assets/images/products/hot-chocolate-pour.webp", alt: "Hot chocolate being poured into a cup, dusted with cocoa, with chocolate pieces beside it" },
    { name: "Rose Milk", category: "beverages", price: null, featured: false,
      description: "Chilled milk with fragrant rose syrup – sweet, floral and refreshing.",
      image: "assets/images/products/rose-milk.webp", alt: "Pink rose milk topped with rose petals and chopped pistachios" },

    /* ---------- SNACKS ---------- */
    { name: "Bun Butter Jam", category: "snacks", price: null, featured: true,
      description: "Soft bun with butter and sweet jam – the classic partner for a hot cup of tea.",
      image: "assets/images/products/bun-butter-jam-plate.jpg", alt: "Glossy golden bun cut in half, with a thick layer of red jam inside" },
    { name: "Korean Cheese Bun", category: "snacks", price: null, featured: true,
      description: "Soft bun filled with sweet cream cheese and brushed with garlic butter.",
      image: "assets/images/products/korean-bun.webp", alt: "Korean cheese bun filled with cream cheese, on a plate" },
    { name: "Maggi", category: "snacks", price: null, featured: false,
      description: "Hot, comforting masala noodles, cooked fresh to order.",
      image: "assets/images/products/maggi-noodles-fork.webp", alt: "Forkful of hot, golden-yellow masala noodles lifted from a bowl" },
    { name: "Sandwich", category: "snacks", price: null, featured: false,
      description: "Toasted sandwich with a generous filling.",
      image: "assets/images/products/grilled-sandwich.webp", alt: "Golden grilled sandwich with a corn and cheese filling" },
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
