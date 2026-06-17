/**

 * MODERN URBAN CAFE — Menu Configuration

 * ───────────────────────────────────────────

 * Sirf menu edit karne ke liye ye file use karo.

 * Baaki website (hero, about, gallery, contact, etc.) → config.js

 *

 * HOW TO EDIT:

 * 1. Nayi category → kisi category block ko copy karo, id & name badlo.

 * 2. Naya food → items[] mein koi item copy karo, name, description, price, image badlo.

 * 3. Homepage par kitne items dikhen → homePreview.previewCount badlo.

 * 4. Save karo aur browser refresh karo.

 */

const MENU_CONFIG = {



  currency: "₹",



  // Homepage par menu preview section

  homePreview: {

    eyebrow: "Our Menu",

    title: "Made For Every Mood",

    subtitle: "From sunrise espresso to evening indulgence discover flavours crafted for every moment of your day.",

    previewCount: 6,

    viewMoreLabel: "View Menu",

    viewMoreHref: "menu.html",

  },



  // menu.html page settings

  page: {

    title: "Our Menu",

    subtitle: "Select a category to explore our complete selection.",

    backLabel: "Back to Home",

    backHref: "index.html",

    seoTitle: "Menu | Modern Urban Cafe",

    seoDescription: "Browse the full Modern Urban Cafe menu specialty coffee, brunch, small plates, and more.",

  },



  // ── CATEGORIES & FOOD ITEMS ─────────────────────────────

  categories: [

    {

      id: "coffee",

      name: "Coffee",

      items: [

        { name: "Cappuccino", description: "Rich espresso with steamed milk foam", price: 199, image: { url: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300&h=300&fit=crop", alt: "Cappuccino" } },

        { name: "Latte", description: "Smooth espresso with silky steamed milk", price: 219, image: { url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop", alt: "Latte" } },

        { name: "Americano", description: "Bold espresso diluted with hot water", price: 179, image: { url: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=300&h=300&fit=crop", alt: "Americano" } },

        { name: "Espresso", description: "Intense single shot of pure coffee", price: 149, image: { url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300&h=300&fit=crop", alt: "Espresso" } },

        { name: "Mocha", description: "Espresso blended with rich chocolate", price: 249, image: { url: "https://images.unsplash.com/photo-1619286310410-a95de97b0aec?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Mocha" } },

        { name: "Cold Coffee", description: "Chilled creamy coffee with ice", price: 179, image: { url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=300&fit=crop", alt: "Cold Coffee" } },

      ],

    },

    {

      id: "tea",

      name: "Tea",

      items: [

        { name: "Masala Chai", description: "Spiced Indian tea brewed with milk", price: 89, image: { url: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=300&fit=crop", alt: "Masala Chai" } },

        { name: "Green Tea", description: "Light and refreshing antioxidant-rich tea", price: 99, image: { url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop", alt: "Green Tea" } },

        { name: "Lemon Tea", description: "Zesty lemon infused hot tea", price: 89, image: { url: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=300&fit=crop", alt: "Lemon Tea" } },

        { name: "Iced Tea", description: "Chilled lemon tea served over ice", price: 119, image: { url: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=300&fit=crop", alt: "Iced Tea" } },

        { name: "Kashmiri Kahwa", description: "Aromatic saffron and almond tea", price: 129, image: { url: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=300&fit=crop", alt: "Kashmiri Kahwa" } },

      ],

    },

    {

      id: "beverages",

      name: "Beverages",

      items: [

        { name: "Fresh Lime Soda", description: "Refreshing lime with soda or water", price: 99, image: { url: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=300&h=300&fit=crop", alt: "Fresh Lime Soda" } },

        { name: "Mango Shake", description: "Thick creamy mango milkshake", price: 149, image: { url: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=300&h=300&fit=crop", alt: "Mango Shake" } },

        { name: "Chocolate Shake", description: "Rich chocolate blended with ice cream", price: 159, image: { url: "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop", alt: "Chocolate Shake" } },

        { name: "Virgin Mojito", description: "Mint, lime and soda — cool & crisp", price: 139, image: { url: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=300&h=300&fit=crop", alt: "Virgin Mojito" } },

        { name: "Cold Coffee Frappe", description: "Blended iced coffee with cream", price: 189, image: { url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=300&fit=crop", alt: "Cold Coffee Frappe" } },

      ],

    },

    {

      id: "snacks",

      name: "Snacks",

      items: [

        { name: "Garlic Bread", description: "Buttery toasted bread with herb garlic butter", price: 129, image: { url: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=300&h=300&fit=crop", alt: "Garlic Bread" } },

        { name: "French Fries", description: "Crispy golden fries with seasoning", price: 119, image: { url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&h=300&fit=crop", alt: "French Fries" } },

        { name: "Nachos & Salsa", description: "Crunchy nachos with cheesy dip", price: 169, image: { url: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&h=300&fit=crop", alt: "Nachos" } },

        { name: "Cheese Balls", description: "Crispy fried cheese bites", price: 149, image: { url: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=300&fit=crop", alt: "Cheese Balls" } },

        { name: "Spring Rolls", description: "Crispy veg rolls with sweet chilli dip", price: 139, image: { url: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=300&h=300&fit=crop", alt: "Spring Rolls" } },

      ],

    },

    {

      id: "sandwiches",

      name: "Sandwiches",

      items: [

        { name: "Veg Sandwich", description: "Garden-fresh vegetables on artisan bread", price: 149, image: { url: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop", alt: "Veg Sandwich" } },

        { name: "Paneer Wrap", description: "Spiced paneer wrapped in soft flatbread", price: 199, image: { url: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=300&fit=crop", alt: "Paneer Wrap" } },

        { name: "Grilled Cheese", description: "Melted cheese on toasted sourdough", price: 169, image: { url: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop", alt: "Grilled Cheese" } },

        { name: "Club Sandwich", description: "Triple-layered veg club with fries", price: 219, image: { url: "https://images.pexels.com/photos/1095550/pexels-photo-1095550.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop", alt: "Club Sandwich" } },

      ],

    },

    {

      id: "pizza",

      name: "Pizza",

      items: [

        { name: "Margherita Pizza", description: "Fresh mozzarella, basil & tomato sauce", price: 299, image: { url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=300&fit=crop", alt: "Margherita Pizza" } },

        { name: "Farm Fresh Pizza", description: "Seasonal vegetables on a crisp base", price: 349, image: { url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop", alt: "Farm Fresh Pizza" } },

        { name: "Paneer Tikka Pizza", description: "Spiced paneer with bell peppers", price: 379, image: { url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=300&fit=crop", alt: "Paneer Tikka Pizza" } },

        { name: "Cheese Burst Pizza", description: "Extra cheese loaded classic pizza", price: 399, image: { url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop", alt: "Cheese Burst Pizza" } },

      ],

    },

    {

      id: "burgers",

      name: "Burgers",

      items: [

        { name: "Classic Veg Burger", description: "Crispy patty with fresh veggies & sauce", price: 179, image: { url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop", alt: "Classic Veg Burger" } },

        { name: "Paneer Burger", description: "Grilled paneer patty with mint mayo", price: 199, image: { url: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&h=300&fit=crop", alt: "Paneer Burger" } },

        { name: "Cheese Burger", description: "Double cheese with caramelized onions", price: 219, image: { url: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=300&h=300&fit=crop", alt: "Cheese Burger" } },

        { name: "Mushroom Burger", description: "Sautéed mushrooms with herb aioli", price: 209, image: { url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop", alt: "Mushroom Burger" } },

      ],

    },

    {

      id: "desserts",

      name: "Desserts",

      items: [

        { name: "Brownie", description: "Dense, fudgy chocolate brownie", price: 99, image: { url: "https://images.pexels.com/photos/452897/pexels-photo-452897.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop", alt: "Brownie" } },

        { name: "Cheesecake", description: "Creamy classic with a buttery crust", price: 179, image: { url: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=300&h=300&fit=crop", alt: "Cheesecake" } },

        { name: "Chocolate Muffin", description: "Warm baked muffin with chocolate chips", price: 89, image: { url: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=300&h=300&fit=crop", alt: "Chocolate Muffin" } },

        { name: "Tiramisu", description: "Italian coffee-soaked layered dessert", price: 199, image: { url: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop", alt: "Tiramisu" } },

        { name: "Ice Cream Sundae", description: "Vanilla scoop with chocolate sauce", price: 149, image: { url: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&h=300&fit=crop", alt: "Ice Cream Sundae" } },

      ],

    },

  ],



};


