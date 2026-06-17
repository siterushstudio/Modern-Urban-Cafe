/**
 * MODERN URBAN CAFE — Central Configuration
 * ────────────────────────────────────────────────────
 * Website settings edit karne ke liye ye file use karo.
 * Menu (categories, food, prices, photos) → menu.js mein edit karo.
 *
 * HOW TO USE:
 * 1. Find the section you want to edit (use the headings below).
 * 2. Change the text, images, or links.
 * 3. Menu changes → edit menu.js (not this file).
 * 4. Save and refresh your browser.
 *
 * When updating seo.canonicalUrl, also update robots.txt and sitemap.xml.
 */
const SITE_CONFIG = {

  // ====================================
  // SITE SETTINGS
  // ====================================
  site: {
    name: "Modern Urban Cafe",
    location: "Bandra West, Mumbai",
    tagline: "Where architecture meets the art of coffee.",
    logo: {
      type: "text",
      text: "Modern Urban Cafe",
      image: "",
      imageAlt: "Modern Urban Cafe Logo",
    },
  },

  // ====================================
  // NAVIGATION SETTINGS
  // ====================================
  navbar: {
    cta: {
      label: "Reserve a Table",
      href: "#contact",
    },
    links: [
      { label: "About", href: "#about" },
      { label: "Menu", href: "menu.html" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },

  // ====================================
  // SEO SETTINGS
  // ====================================
  seo: {
    title: "Modern Urban Cafe | Premium City Cafe in Mumbai",
    description:
      "Experience architectural elegance, specialty coffee, and curated cuisine at Modern Urban Cafe. A luxury urban cafe designed for slow mornings and bold flavours.",
    keywords:
      "modern urban cafe, premium cafe mumbai, specialty coffee, luxury cafe india, urban cafe bandra, instagram cafe",
    canonicalUrl: "https://example.com/",
    ogImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=630&fit=crop",
    twitterHandle: "@modernurbancafe",
    locale: "en_IN",
    sitemapUrl: "https://example.com/sitemap.xml",
    robots: {
      allowAll: true,
      disallow: [],
    },
  },

  // ====================================
  // THEME SETTINGS
  // ====================================
  theme: {
    mode: "light",
    colors: {
      background: "#F5F5F5",
      backgroundSecondary: "#F5F5F5",
      backgroundElevated: "#FFFFFF",
      surface: "#FFFFFF",
      surfaceHover: "#EBEBEB",
      border: "rgba(0, 0, 0, 0.1)",
      borderStrong: "rgba(0, 0, 0, 0.22)",
      textPrimary: "#0A0A0A",
      textSecondary: "rgba(10, 10, 10, 0.65)",
      textMuted: "rgba(10, 10, 10, 0.42)",
      accent: "#000000",
      accentLight: "#1A1A1A",
      accentDark: "#000000",
      accentGlow: "rgba(0, 0, 0, 0.12)",
      onAccent: "#FFFFFF",
      success: "#1a1a1a",
      overlay: "rgba(0, 0, 0, 0.78)",
      heroOverlay: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.7) 100%)",
    },
    fonts: {
      display: "'Playfair Display', Georgia, 'Times New Roman', serif",
      body: "'Montserrat', system-ui, sans-serif",
      googleFontsUrl:
        "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap",
    },
    borderRadius: {
      sm: "2px",
      md: "4px",
      lg: "6px",
      xl: "8px",
      full: "9999px",
    },
    animation: {
      duration: "0.7s",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
  },

  // ====================================
  // HERO SECTION
  // ====================================
  hero: {
    eyebrow: "Modern Urban Cafe",
    title: "Coffee. Conversations.",
    titleAccent: "Memories.",
    subtitle:
      "A premium city cafe where moody light, monochrome elegance, and exceptional craft come together — for slow mornings and unforgettable evenings.",
    buttons: [
      { label: "Explore Our Menu", href: "menu.html", style: "ghost" },
      { label: "Reserve a Table", href: "#contact", style: "ghost" },
    ],
    images: {
      desktop: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781116299/182dcb36-7a27-4963-b5ed-5b85eb6f5d73_cx8brf.png",
        alt: "Modern urban cafe interior with clean architectural lines",
      },
      mobile: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781116311/c67d222a-e331-41d2-967a-5745a36093f7_pq2xeh.png",
        alt: "Barista pouring specialty coffee in a modern cafe",
      },
    },
    scrollIndicator: true,
  },

  // ====================================
  // ABOUT SECTION
  // ====================================
  about: {
    eyebrow: "Our Story",
    title: "More Than Just Coffee",
    paragraphs: [
      "Modern Urban Cafe was born from a simple belief — that great coffee deserves a space as thoughtful as the cup itself. Every corner is designed with intention, every detail refined.",
      "From sunrise espresso to late-evening conversations, we welcome you into a world where monochrome elegance meets warm hospitality.",
    ],
    features: [
      {
        icon: "beans",
        title: "Single Origin Beans",
        description: "Ethically sourced, expertly roasted beans from the world's finest growing regions.",
      },
      {
        icon: "craft",
        title: "Masterful Craft",
        description: "Every pour, plate, and pastry crafted by passionate baristas and chefs who care deeply.",
      },
      {
        icon: "heart",
        title: "Warm Hospitality",
        description: "A space designed to feel like home where every guest is welcomed like family.",
      },
    ],
    image: {
      url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=1200&fit=crop",
      alt: "Coffee being poured in a monochrome cafe setting",
    },
  },

  // ====================================
  // HOME MENU PREVIEW (optional overrides)
  // Items come from menu.js — first food of each category.
  // ====================================
  featuredDrinks: {
    viewMenuLabel: "View Menu",
    viewMenuHref: "menu.html",
  },

  // ====================================
  // GALLERY SECTION
  // ====================================
  gallery: {
    eyebrow: "Our Ambiance",
    title: "A Space That Feels Like Home",
    subtitle:
      "Step inside our thoughtfully designed sanctuary where every corner invites you to linger a little longer.",
    initialVisibleCount: 6,
    initialVisibleCountDesktop: 5,
    viewMoreLabel: "View More",
    viewLessLabel: "View Less",
    items: [
      {
        url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop",
        alt: "Modern cafe interior",
        caption: "The Interior",
      },
      {
        url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=1000&fit=crop",
        alt: "Coffee being poured",
        caption: "The Pour",
      },
      {
        url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop",
        alt: "Barista at work",
        caption: "The Craft",
      },
      {
        url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=800&fit=crop",
        alt: "Latte art close-up",
        caption: "Latte Art",
      },
      {
        url: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&h=600&fit=crop",
        alt: "Cafe table setting",
        caption: "Tablescape",
      },
      {
        url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=1200&fit=crop",
        alt: "Steaming coffee cup",
        caption: "Morning Ritual",
      },
      {
        url: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&h=600&fit=crop",
        alt: "Pastries on display",
        caption: "Pastry Case",
      },
      {
        url: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&h=1200&fit=crop",
        alt: "Coffee beans",
        caption: "Origin",
      },
      {
        url: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&h=1000&fit=crop",
        alt: "Coffee and dessert pairing",
        caption: "Pairings",
      },
      {
        url: "https://images.unsplash.com/photo-1595928642581-f50f4f3453a5?q=80&w=1155&auto=format&fit=crop",
        alt: "Espresso machine",
        caption: "Espresso Bar",
      },
      {
        url: "https://images.unsplash.com/photo-1463797221720-6b07e6426c24?w=800&h=800&fit=crop",
        alt: "Outdoor seating",
        caption: "Terrace",
      },
      {
        url: "https://images.unsplash.com/photo-1759220928266-7aa45a5aeca0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fEJydW5jaCUyMEhvdXJ8ZW58MHx8MHx8fDA%3D",
        alt: "Brunch plate",
        caption: "Brunch Hour",
      },
    ],
  },

  // ====================================
  // TESTIMONIALS SECTION
  // ====================================
  testimonials: {
    eyebrow: "Testimonials",
    title: "What Our Guests Say",
    items: [
      {
        quote:
          "The most beautiful cafe in the city. Every corner is Instagram-ready, but the coffee is what keeps me coming back. The flat white is perfection.",
        author: "Meera Desai",
        role: "Creative Director",
        avatar: {
          url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
          alt: "Meera Desai",
        },
        rating: 5,
      },
      {
        quote:
          "Clean design, impeccable service, and food that matches the aesthetic. This is what a modern luxury cafe should feel like calm, curated, exceptional.",
        author: "Arjun Patel",
        role: "Architect",
        avatar: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
          alt: "Arjun Patel",
        },
        rating: 5,
      },
      {
        quote:
          "I host client meetings here every week. The ambience is professional yet warm, Wi-Fi is fast, and the cold brew is the best in Bandra.",
        author: "Sana Khan",
        role: "Startup Founder",
        avatar: {
          url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
          alt: "Sana Khan",
        },
        rating: 5,
      },
    ],
  },

  // ====================================
  // FAQ SECTION
  // ====================================
  faq: {
    eyebrow: "Information",
    title: "Frequently Asked Questions",
    subtitle: "Everything you need to know before your visit.",
    items: [
      {
        question: "What are your operating hours?",
        answer:
          "We are open Monday through Sunday from 7:00 AM to 11:00 PM. Weekend brunch is served until 1:00 PM with a dedicated brunch menu.",
      },
      {
        question: "Do you offer vegetarian and vegan options?",
        answer:
          "Yes. Our menu includes a wide range of vegetarian dishes, and several items can be prepared vegan on request. Ask your server for recommendations.",
      },
      {
        question: "Can I reserve a table?",
        answer:
          "Absolutely. Use our contact form or WhatsApp to reserve. We recommend booking ahead for weekends and evenings.",
      },
      {
        question: "Is the cafe suitable for remote work?",
        answer:
          "Modern Urban Cafe is designed for both focus and leisure. We offer complimentary high-speed Wi-Fi, ample power outlets, and quiet corners.",
      },
      {
        question: "Is takeaway available?",
        answer:
          "All menu items are available for takeaway. Order at the counter or message us on WhatsApp for quick pickup.",
      },
    ],
  },

  // ====================================
  // CONTACT SECTION
  // ====================================
  contact: {
    eyebrow: "Visit",
    title: "Find Us in the City",
    subtitle:
      "Reserve a table, ask about our menu, or simply drop by we look forward to welcoming you.",
    info: {
      address: "12th Road, Bandra West, Mumbai, Maharashtra 400050, India",
      phone: "+91 98765 43210",
      email: "hello@modernurbancafe.com",
      hours: "Mon – Sun: 7:00 AM – 11:00 PM",
    },
    whatsapp: {
      enabled: true,
      phone: "919876543210",
      defaultMessage: "Hello! I'd like to visit Modern Urban Cafe.",
      label: "Chat on WhatsApp",
      subtitle: "Fast replies · Table reservations",
      buttonText: "Message on WhatsApp",
    },
    map: {
      type: "embed",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0!2d72.8267!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBandra%20West%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1717948800000!5m2!1sen!2sin",
      title: "Modern Urban Cafe, Bandra West, Mumbai",
      openInMapsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Bandra+West+Mumbai",
      directionsLabel: "Get Directions",
    },
  },

  // ====================================
  // CONTACT FORM SECTION
  // ====================================
  contactFormSection: {
    title: "Send Us a Message",
    description:
      "Reserve a table, ask about our menu, or share feedback — we'll get back to you shortly.",
    buttonText: "Send Message",
    sendingText: "Sending...",
    successMessage: "Thank you! Your message has been sent. We'll be in touch shortly.",
    errorMessage: "Something went wrong. Please try again or contact us by phone.",
    missingKeyMessage:
      "Form is not configured yet. Please add your Web3Forms Access Key in FORM SETTINGS below.",
    fields: {
      name: {
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true,
      },
      email: {
        label: "Email Address",
        placeholder: "Enter your email address",
        required: true,
      },
      phone: {
        label: "Phone Number",
        placeholder: "Enter your phone number",
        required: false,
      },
      message: {
        label: "Your Message",
        placeholder: "Table reservation, menu inquiry, or feedback...",
        required: true,
      },
    },
  },

  // ====================================
  // FORM SETTINGS
  // ====================================
  contactForm: {
    enabled: false,
    provider: "web3forms",
    accessKey: "",
    emailSubject: "New Contact Form Submission — Modern Urban Cafe",
    replyToField: "email",
  },

  // ====================================
  // SOCIAL LINKS
  // ====================================
  social: [
    { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
    { platform: "facebook", url: "https://facebook.com", label: "Facebook" },
    { platform: "twitter", url: "https://twitter.com", label: "Twitter" },
    { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
  ],

  // ====================================
  // FOOTER SECTION
  // ====================================
  footer: {
    description:
      "A luxury urban cafe where architectural design, specialty coffee, and curated cuisine converge.",
    copyright: "© 2026 Modern Urban Cafe. All rights reserved.",
    links: [
      { label: "Privacy Policy", popup: "privacy" },
      { label: "Terms of Service", popup: "terms" },
    ],
  },

  // ====================================
  // PRIVACY POLICY POPUP
  // ====================================
  privacyPolicy: {
    enabled: true,
    title: "Privacy Policy",
    lastUpdated: "Last updated: June 2026",
    closeLabel: "Close",
    intro:
      "Modern Urban Cafe respects your privacy. This policy explains how we collect, use, and safeguard your personal information when you visit our website.",
    sections: [
      {
        heading: "Information We Collect",
        text: "We may collect information you provide through our contact form, such as your name, email address, phone number, and message content.",
      },
      {
        heading: "How We Use Your Information",
        text: "Your information is used to respond to inquiries, process table reservations, and communicate regarding your requests.",
      },
      {
        heading: "Cookies & Analytics",
        text: "This website may use cookies to improve user experience and analyze traffic. You can disable cookies through your browser settings.",
      },
      {
        heading: "Third-Party Services",
        text: "We use trusted third-party services such as contact form providers, map embeds, and social media links with their own privacy policies.",
      },
      {
        heading: "Data Security",
        text: "We take reasonable steps to protect your information. However, no internet transmission method is 100% secure.",
      },
      {
        heading: "Contact Us",
        text: "For privacy-related questions, please reach out through the contact section on this website.",
      },
    ],
  },

  // ====================================
  // TERMS OF SERVICE POPUP
  // ====================================
  termsOfService: {
    enabled: true,
    title: "Terms of Service",
    lastUpdated: "Last updated: June 2026",
    closeLabel: "Close",
    intro:
      "By accessing and using the Modern Urban Cafe website, you agree to the following terms and conditions.",
    sections: [
      {
        heading: "Acceptance of Terms",
        text: "By visiting this website or submitting a contact form, you agree to be bound by these Terms of Service.",
      },
      {
        heading: "Use of Website",
        text: "You may use this website for lawful purposes only. Misuse or unauthorized access attempts are prohibited.",
      },
      {
        heading: "Menu & Pricing",
        text: "Menu items and prices are subject to change without prior notice. Images are for representation purposes.",
      },
      {
        heading: "Intellectual Property",
        text: "All text, images, logos, and design elements are the property of Modern Urban Cafe unless otherwise stated.",
      },
      {
        heading: "Limitation of Liability",
        text: "We are not liable for damages arising from your use of this website. Use of the site is at your own risk.",
      },
      {
        heading: "Changes to Terms",
        text: "We may update these Terms of Service at any time. Continued use constitutes acceptance of updated terms.",
      },
      {
        heading: "Contact Us",
        text: "For questions about these terms, please contact us through the contact section on this website.",
      },
    ],
  },

};
