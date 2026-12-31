import type { MobileAppProject } from '../types/portfolio';

export const MOBILE_APPS: MobileAppProject[] = [
  {
    kind: 'mobile',
    slug: 'friends-cafe',
    name: 'Friends Cafe',
    categoryLabel: 'Android Application',
    filterCategory: 'Mobile Apps',
    tagline:
      'A modern coffee shop mobile app for beverage discovery and ordering.',
    shortDescription:
      'A modern cafe and coffee shop mobile application enabling customers to discover beverages, customize drinks, manage carts, and place orders seamlessly.',
    logo: '/projects/friends-cafe/logo.png',
    apkUrl: 'https://github.com/Skadekar2703/Freelance-Portfolio/releases/latest/download/Friends-Cafe.apk',
    apkDownloadFilename: 'Friends-Cafe.apk',
    techStack: ['Flutter', 'Dart', 'Node.js', 'MongoDB'],
    techArchitecture: [
      {
        category: 'Mobile Development',
        items: [
          { name: 'Flutter', iconKey: 'flutter' },
          { name: 'Dart', iconKey: 'dart' },
        ],
      },
      {
        category: 'Backend Development',
        items: [
          { name: 'Node.js', iconKey: 'nodejs' },
          { name: 'Express.js', iconKey: 'express' },
        ],
      },
      {
        category: 'Database',
        items: [{ name: 'MongoDB', iconKey: 'mongodb' }],
      },
      {
        category: 'Additional Technologies',
        items: [{ name: 'REST APIs', iconKey: 'api' }],
      },
    ],
    screenshots: Array.from(
      { length: 12 },
      (_, i) => `/projects/friends-cafe/screenshots/image_${i + 1}.jpg`
    ),
    overview:
      'A modern mobile application for a cafe and coffee shop, designed to provide customers with a convenient way to discover beverages, explore cafe offerings, customize drinks, and experience a streamlined digital ordering journey.',
    coreFeatures: [
      {
        title: '1. Cafe Homepage',
        points: [
          'Attractive mobile application homepage.',
          'Showcase popular beverages and featured products.',
          'Highlight special offers and cafe recommendations.',
        ],
      },
      {
        title: '2. Beverage Discovery',
        points: [
          'Browse different coffee and beverage categories.',
          'Display beverage images, descriptions, and pricing.',
          'Explore popular and recommended cafe products.',
        ],
      },
      {
        title: '3. Product Customization',
        points: [
          'Provide available drink customization options.',
          'Allow customers to personalize beverage selections.',
          'Display relevant product options and variations.',
        ],
      },
      {
        title: '4. Cart Management',
        points: [
          'Add selected products to the shopping cart.',
          'Review selected beverages and quantities.',
          'Update or remove items before checkout.',
          'Display order totals.',
        ],
      },
      {
        title: '5. Order Management',
        points: [
          'Provide a structured order placement interface.',
          'Display order details and relevant information.',
          'Support an organized ordering experience.',
        ],
      },
    ],
    uiHighlights: [
      'Simple mobile navigation designed for effortless one-handed browsing.',
      'Visually attractive product presentation tailored to cafe branding.',
      'Convenient browsing and ordering workflows from menu to checkout.',
    ],
  },
  {
    kind: 'mobile',
    slug: 'nursery',
    name: 'NatureNest Nursery',
    categoryLabel: 'Android Application',
    filterCategory: 'Mobile Apps',
    tagline:
      'A dedicated plant nursery and gardening mobile shopping application.',
    shortDescription:
      'A native Android nursery and gardening app helping customers explore indoor and outdoor plants, browse essentials, manage carts, and place orders.',
    logo: '/projects/nursery/logo.png',
    apkUrl: 'https://github.com/Skadekar2703/Freelance-Portfolio/releases/latest/download/Nursery.apk',
    apkDownloadFilename: 'Nursery.apk',
    techStack: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Cloud Firestore'],
    techArchitecture: [
      {
        category: 'Mobile Development',
        items: [
          { name: 'Kotlin', iconKey: 'kotlin' },
          { name: 'Jetpack Compose', iconKey: 'compose' },
        ],
      },
      {
        category: 'Backend Development',
        items: [{ name: 'Firebase', iconKey: 'firebase' }],
      },
      {
        category: 'Database',
        items: [{ name: 'Cloud Firestore', iconKey: 'firestore' }],
      },
      {
        category: 'Additional Technologies',
        items: [
          { name: 'Firebase Authentication', iconKey: 'firebaseauth' },
          { name: 'Firebase Storage', iconKey: 'firebasestorage' },
        ],
      },
    ],
    screenshots: Array.from(
      { length: 10 },
      (_, i) => `/projects/nursery/screenshots/image_${i + 1}.jpg`
    ),
    overview:
      'A dedicated nursery and gardening mobile application designed to help customers explore plants, discover gardening essentials, browse nursery products, and conveniently purchase items through an organized mobile shopping experience.',
    coreFeatures: [
      {
        title: '1. Plant & Product Discovery',
        points: [
          'Browse different plant categories.',
          'Explore indoor and outdoor plant collections.',
          'Display plant images, descriptions, and pricing.',
          'Discover gardening essentials and nursery products.',
        ],
      },
      {
        title: '2. Product Categories',
        points: [
          'Organize products into relevant categories.',
          'Provide structured product browsing.',
          'Make it easier for customers to discover products.',
        ],
      },
      {
        title: '3. Product Details',
        points: [
          'Display product descriptions and photographs.',
          'Present relevant plant and product information.',
          'Show pricing and product availability where configured.',
        ],
      },
      {
        title: '4. Shopping Cart',
        points: [
          'Add nursery products to the cart.',
          'Update selected product quantities.',
          'Remove unwanted items.',
          'Review selected products before checkout.',
        ],
      },
      {
        title: '5. Order Management',
        points: [
          'Provide an organized ordering workflow.',
          'Capture customer order information.',
          'Support order-related information management.',
        ],
      },
      {
        title: '6. Firebase Integration',
        points: [
          'Firebase-backed application architecture.',
          'Support connected application data workflows.',
          'Provide the foundation for managing application information.',
        ],
      },
    ],
    uiHighlights: [
      'Native Android application experience built with Jetpack Compose.',
      'Smooth navigation and user-friendly layouts.',
      'Responsive and organized product browsing across plant collections.',
    ],
  },
  {
    kind: 'mobile',
    slug: 'veggie-grocery',
    name: 'Vegie Fresh',
    categoryLabel: 'Android Application',
    filterCategory: 'Mobile Apps',
    tagline:
      'A modern grocery delivery app for fresh fruits, vegetables, and essentials.',
    shortDescription:
      'A grocery delivery mobile app simplifying everyday shopping for fresh fruits, vegetables, and essentials with category browsing, offers, and cart management.',
    logo: '/projects/veggie-grocery/logo.png',
    apkUrl: 'https://github.com/Skadekar2703/Freelance-Portfolio/releases/latest/download/veggie-Grocery.apk',
    apkDownloadFilename: 'veggie-Grocery.apk',
    techStack: ['Flutter', 'Dart', 'Node.js', 'MongoDB'],
    techArchitecture: [
      {
        category: 'Mobile Development',
        items: [
          { name: 'Flutter', iconKey: 'flutter' },
          { name: 'Dart', iconKey: 'dart' },
        ],
      },
      {
        category: 'Backend Development',
        items: [
          { name: 'Node.js', iconKey: 'nodejs' },
          { name: 'Express.js', iconKey: 'express' },
        ],
      },
      {
        category: 'Database',
        items: [{ name: 'MongoDB', iconKey: 'mongodb' }],
      },
      {
        category: 'Additional Technologies',
        items: [
          { name: 'REST APIs', iconKey: 'api' },
          { name: 'JWT Authentication', iconKey: 'jwt' },
        ],
      },
    ],
    screenshots: [
      '/projects/veggie-grocery/screenshots/image_1.jpg',
      '/projects/veggie-grocery/screenshots/image_2.jpg',
      '/projects/veggie-grocery/screenshots/image_3.jpg',
      '/projects/veggie-grocery/screenshots/image_4.jpg',
      '/projects/veggie-grocery/screenshots/image_5.jpg',
      '/projects/veggie-grocery/screenshots/image_6.jpg',
      '/projects/veggie-grocery/screenshots/image_7.jpg',
      '/projects/veggie-grocery/screenshots/image_8.jpg',
      '/projects/veggie-grocery/screenshots/image_9.jpg',
      '/projects/veggie-grocery/screenshots/image10.jpg',
      '/projects/veggie-grocery/screenshots/image_11.jpg',
    ],
    overview:
      'A modern grocery delivery mobile application designed to simplify everyday grocery shopping by allowing customers to explore fresh fruits, vegetables, and grocery essentials, manage their shopping carts, and place orders through a convenient mobile interface.',
    coreFeatures: [
      {
        title: '1. Grocery Homepage',
        points: [
          'Display fresh grocery products and featured categories.',
          'Showcase promotional offers and popular products.',
          'Provide quick access to different grocery sections.',
        ],
      },
      {
        title: '2. Product Categories',
        points: [
          'Organize fruits, vegetables, and grocery essentials.',
          'Provide category-based product browsing.',
          'Help customers discover products quickly.',
        ],
      },
      {
        title: '3. Product Details',
        points: [
          'Display product photographs and descriptions.',
          'Show product pricing and relevant information.',
          'Present available product options.',
        ],
      },
      {
        title: '4. Search & Product Discovery',
        points: [
          'Provide convenient product discovery.',
          'Help customers locate grocery items.',
          'Support category-based browsing and filtering where implemented.',
        ],
      },
      {
        title: '5. Shopping Cart',
        points: [
          'Add products to the cart.',
          'Increase or decrease product quantities.',
          'Remove products from the cart.',
          'Review order items and total pricing.',
        ],
      },
      {
        title: '6. Offers & Promotions',
        points: [
          'Showcase promotional deals.',
          'Highlight discounted grocery products.',
          'Present special shopping offers where configured.',
        ],
      },
      {
        title: '7. Order Placement',
        points: [
          'Provide a structured checkout experience.',
          'Collect relevant customer and delivery information.',
          'Support a convenient grocery ordering workflow.',
        ],
      },
    ],
    uiHighlights: [
      'User-friendly Android application built for everyday produce shopping.',
      'Easy navigation between grocery categories and cart.',
      'Convenient mobile shopping interface with clear pricing and offers.',
    ],
  },
  {
    kind: 'mobile',
    slug: 'winter-cloth',
    name: 'THREADS — Winter Wear',
    categoryLabel: 'Android Application',
    filterCategory: 'Mobile Apps',
    tagline:
      'A fashion e-commerce mobile app for sweaters, hoodies, and winter wear.',
    shortDescription:
      'A winter-wear fashion e-commerce app for browsing sweaters, hoodies, and sweatshirts with wishlists, seasonal promotions, and structured checkout.',
    logo: '/projects/winter-cloth/logo.jpg',
    apkUrl: 'https://github.com/Skadekar2703/Freelance-Portfolio/releases/latest/download/winter-cloth.apk',
    apkDownloadFilename: 'winter-cloth.apk',
    techStack: ['Flutter', 'Dart', 'Laravel', 'MySQL'],
    techArchitecture: [
      {
        category: 'Mobile Development',
        items: [
          { name: 'Flutter', iconKey: 'flutter' },
          { name: 'Dart', iconKey: 'dart' },
        ],
      },
      {
        category: 'Backend Development',
        items: [
          { name: 'Laravel', iconKey: 'laravel' },
          { name: 'PHP', iconKey: 'php' },
        ],
      },
      {
        category: 'Database',
        items: [{ name: 'MySQL', iconKey: 'mysql' }],
      },
      {
        category: 'Additional Technologies',
        items: [
          { name: 'REST APIs', iconKey: 'api' },
          { name: 'JWT Authentication', iconKey: 'jwt' },
        ],
      },
    ],
    screenshots: Array.from(
      { length: 11 },
      (_, i) => `/projects/winter-cloth/screenshots/img_${i + 1}.jpg`
    ),
    overview:
      'A modern fashion and winter-wear e-commerce mobile application designed to provide customers with a convenient shopping experience for seasonal clothing, including sweaters, hoodies, sweatshirts, and other winter apparel.',
    coreFeatures: [
      {
        title: '1. Fashion Shopping Homepage',
        points: [
          'Showcase winter collections and featured apparel.',
          'Highlight new arrivals and seasonal collections.',
          'Display promotional campaigns and special offers.',
        ],
      },
      {
        title: '2. Product Catalogue',
        points: [
          'Browse different winter clothing categories.',
          'Display product images, names, and pricing.',
          'Showcase sweaters, hoodies, sweatshirts, and other apparel.',
          'Provide organized product browsing.',
        ],
      },
      {
        title: '3. Product Details',
        points: [
          'Display detailed product information.',
          'Showcase product photographs.',
          'Present available sizes, colours, and product variations where supported.',
          'Display pricing and product descriptions.',
        ],
      },
      {
        title: '4. Wishlist Management',
        points: [
          'Save favourite clothing products.',
          'Access saved products through a wishlist.',
          'Manage preferred shopping selections.',
        ],
      },
      {
        title: '5. Shopping Cart',
        points: [
          'Add selected apparel to the cart.',
          'Update product quantities.',
          'Review selected products.',
          'Calculate the order total.',
        ],
      },
      {
        title: '6. Promotions & Offers',
        points: [
          'Highlight seasonal discounts and promotional campaigns.',
          'Showcase special deals.',
          'Present promotional product collections.',
        ],
      },
      {
        title: '7. Checkout & Ordering',
        points: [
          'Provide a structured checkout interface.',
          'Collect customer and delivery details.',
          'Support an organized purchase workflow.',
        ],
      },
    ],
    uiHighlights: [
      'Intuitive Android application interface tailored for fashion discovery.',
      'Easy navigation between clothing categories, wishlist, and bag.',
      'Smooth and convenient product browsing across seasonal collections.',
    ],
  },
];
