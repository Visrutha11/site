import Product from './models/Product.js';
import Class from './models/Class.js';
import User from './models/User.js';
import { connectDB, disconnectDB } from './config/database.js';

// Sample Products Data
const sampleProducts = [
  // Aari Materials
  {
    name: 'Premium Aari Embroidery Kit - Beginner',
    category: 'aari_materials',
    price: 2999,
    discountPrice: 2499,
    stock: 50,
    description: 'Complete starter kit for aari embroidery with all essential tools and materials',
    images: [],
    sku: 'AARI-KIT-001',
    weight: 0.5,
    dimensions: { length: 30, width: 20, height: 10 },
  },
  {
    name: 'Aari Needle Set - Professional Grade',
    category: 'aari_materials',
    price: 799,
    discountPrice: 599,
    stock: 100,
    description: 'Set of 12 premium aari needles in various sizes for professional embroidery work',
    images: [],
    sku: 'AARI-NEEDLE-001',
    weight: 0.1,
  },
  {
    name: 'Aari Fabric Bundle - Mixed Designs',
    category: 'aari_materials',
    price: 1999,
    discountPrice: 1699,
    stock: 35,
    description: '5 meters of premium fabric pre-designed for aari embroidery patterns',
    images: [],
    sku: 'AARI-FAB-001',
    weight: 0.8,
  },

  // Brooch Making Materials
  {
    name: 'Brooch Making Starter Kit',
    category: 'brooch_materials',
    price: 1499,
    discountPrice: 1199,
    stock: 45,
    description: 'Everything needed to create beautiful brooches - pins, backs, adhesives, and decorative elements',
    images: [],
    sku: 'BROOCH-KIT-001',
    weight: 0.3,
  },
  {
    name: 'Premium Brooch Pin Backs - Pack of 50',
    category: 'brooch_materials',
    price: 599,
    discountPrice: 499,
    stock: 80,
    description: 'High-quality brooch pin backs, perfect for securing your handmade brooch designs',
    images: [],
    sku: 'BROOCH-PIN-001',
    weight: 0.15,
  },

  // Paper Flower Materials
  {
    name: 'Paper Flower Creation Set - Deluxe',
    category: 'paper_flowers',
    price: 1899,
    discountPrice: 1599,
    stock: 60,
    description: 'Complete set with colored papers, tools, and guides to create lifelike paper flowers',
    images: [],
    sku: 'PAPFLW-KIT-001',
    weight: 0.6,
  },
  {
    name: 'Premium Colored Paper Bundle - 100 Sheets',
    category: 'paper_flowers',
    price: 899,
    discountPrice: 749,
    stock: 40,
    description: 'Assorted high-quality colored papers in 50 different shades for paper flower making',
    images: [],
    sku: 'PAPFLW-PAPER-001',
    weight: 0.5,
  },

  // Mehendi Materials
  {
    name: 'Pure Natural Mehendi Powder - 100g',
    category: 'mehendi_materials',
    price: 499,
    discountPrice: 399,
    stock: 150,
    description: 'Premium quality natural mehendi powder, long-lasting color, skin-friendly formula',
    images: [],
    sku: 'MEHNDI-PWD-001',
    weight: 0.1,
  },
  {
    name: 'Mehendi Application Kit - Professional',
    category: 'mehendi_materials',
    price: 1299,
    discountPrice: 999,
    stock: 55,
    description: 'Complete mehendi application kit with cones, applicators, and design stencils',
    images: [],
    sku: 'MEHNDI-KIT-001',
    weight: 0.4,
  },
  {
    name: 'Mehendi Design Stencils - Set of 20',
    category: 'mehendi_materials',
    price: 699,
    discountPrice: 549,
    stock: 70,
    description: 'Reusable stencil set for creating intricate mehendi patterns quickly',
    images: [],
    sku: 'MEHNDI-STENCIL-001',
    weight: 0.2,
  },

  // Baking Tools
  {
    name: '30-Piece Professional Baking Set',
    category: 'baking_tools',
    price: 4999,
    discountPrice: 3999,
    stock: 25,
    description: 'Complete professional baking tool collection including mixers, molds, spatulas, and more',
    images: [],
    sku: 'BAKE-SET-PRO-001',
    weight: 2.5,
  },
  {
    name: 'Silicone Baking Mats - Pack of 4',
    category: 'baking_tools',
    price: 899,
    discountPrice: 699,
    stock: 90,
    description: 'Reusable food-grade silicone mats for baking, pastry work, and candy making',
    images: [],
    sku: 'BAKE-MAT-001',
    weight: 0.4,
  },
  {
    name: 'Cake Decorating Piping Set - 48 Nozzles',
    category: 'baking_tools',
    price: 1599,
    discountPrice: 1299,
    stock: 65,
    description: 'Professional cake decorating set with 48 piping nozzles and pastry bags',
    images: [],
    sku: 'BAKE-PIPE-001',
    weight: 0.8,
  },

  // Masala Products
  {
    name: 'Homemade Spice Mix - Garam Masala Premium',
    category: 'masala_products',
    price: 599,
    discountPrice: 499,
    stock: 200,
    description: 'Freshly ground premium garam masala with aromatic spices, no preservatives',
    images: [],
    sku: 'MASALA-GM-001',
    weight: 0.25,
  },
  {
    name: 'Organic Turmeric Powder - 500g',
    category: 'masala_products',
    price: 399,
    discountPrice: 299,
    stock: 150,
    description: 'Pure organic turmeric powder, farm-fresh and pesticide-free',
    images: [],
    sku: 'MASALA-TRM-001',
    weight: 0.5,
  },
  {
    name: 'Chai Spice Blend - Handmade Mix',
    category: 'masala_products',
    price: 699,
    discountPrice: 599,
    stock: 100,
    description: 'Traditional chai masala blend with cardamom, cinnamon, and cloves',
    images: [],
    sku: 'MASALA-CHAI-001',
    weight: 0.3,
  },

  // Home Care Products
  {
    name: 'Natural Cleaning Solution - Multi-Purpose',
    category: 'home_care',
    price: 399,
    discountPrice: 299,
    stock: 180,
    description: 'Eco-friendly, non-toxic multi-purpose cleaner made from natural ingredients',
    images: [],
    sku: 'HOME-CLEAN-001',
    weight: 0.5,
  },
  {
    name: 'Organic Herbal Room Freshener - Pack of 3',
    category: 'home_care',
    price: 599,
    discountPrice: 499,
    stock: 120,
    description: 'Natural room freshener with essential oils and dried herbs',
    images: [],
    sku: 'HOME-FRESH-001',
    weight: 0.2,
  },
];

// Sample Classes Data
const sampleClasses = [
  // Aari Work Classes
  {
    title: 'Aari Work for Beginners - Fundamentals',
    category: 'aari_work',
    price: 1999,
    discountPrice: 1599,
    maxStudents: 20,
    skillLevel: 'beginner',
    startDate: new Date('2024-06-01'),
    endDate: new Date('2024-07-01'),
    duration: { value: 4, unit: 'weeks' },
    schedule: { daysOfWeek: ['Monday', 'Wednesday'], startTime: '10:00', endTime: '12:00' },
    classMode: 'online',
    description: 'Learn the basics of aari embroidery including needle handling, thread management, and basic stitches',
    materials: ['Aari needle', 'Thread set', 'Fabric', 'Hoop'],
    syllabus: [
      {
        week: 1,
        topic: 'Introduction to Aari Embroidery',
        description: 'Overview of aari embroidery history, tools, and techniques',
        learningOutcomes: [
          'Understand aari embroidery history and significance',
          'Learn to identify and use all required tools',
          'Set up workspace properly',
        ],
        subtopics: [
          { title: 'History and Cultural Significance', description: 'Brief history of aari work', duration: 30 },
          { title: 'Tools and Equipment Overview', description: 'Understanding each tool', duration: 45 },
          { title: 'Workspace Setup', description: 'Ergonomic setup for embroidery', duration: 30 },
        ],
      },
      {
        week: 2,
        topic: 'Basic Stitches and Techniques',
        description: 'Master fundamental stitches used in aari embroidery',
        learningOutcomes: [
          'Learn and practice basic running stitch',
          'Master backstitch technique',
          'Understand tension and rhythm',
        ],
        subtopics: [
          { title: 'Running Stitch', description: 'Basic stitch foundation', duration: 40 },
          { title: 'Backstitch Technique', description: 'Advanced basic stitch', duration: 50 },
          { title: 'Tension Control', description: 'Maintaining consistent tension', duration: 30 },
        ],
      },
      {
        week: 3,
        topic: 'Decorative Stitches',
        description: 'Learn decorative stitches for embellishment',
        learningOutcomes: [
          'Create French knots and beads',
          'Master chain stitch variations',
          'Apply decorative elements',
        ],
        subtopics: [
          { title: 'French Knots', description: 'Creating dimensional effects', duration: 40 },
          { title: 'Chain Stitch Variations', description: 'Different chain stitch types', duration: 50 },
          { title: 'Combining Stitches', description: 'Creating patterns with multiple stitches', duration: 30 },
        ],
      },
      {
        week: 4,
        topic: 'First Project - Simple Design',
        description: 'Create your first complete aari embroidery piece',
        learningOutcomes: [
          'Complete a simple design independently',
          'Apply all learned techniques',
          'Finish and present your work',
        ],
        subtopics: [
          { title: 'Design Selection', description: 'Choosing your first project', duration: 30 },
          { title: 'Project Execution', description: 'Step-by-step project work', duration: 80 },
          { title: 'Finishing Techniques', description: 'Completing and presenting work', duration: 30 },
        ],
      },
    ],
  },
  {
    title: 'Advanced Aari Work - Professional Level',
    category: 'aari_work',
    price: 3999,
    discountPrice: 3299,
    maxStudents: 15,
    skillLevel: 'advanced',
    startDate: new Date('2024-07-05'),
    endDate: new Date('2024-08-30'),
    duration: { value: 8, unit: 'weeks' },
    schedule: { daysOfWeek: ['Tuesday', 'Thursday', 'Saturday'], startTime: '14:00', endTime: '16:30' },
    classMode: 'hybrid',
    location: { street: 'Arts District', city: 'Mumbai', state: 'MH' },
    description: 'Advanced techniques for creating commercial-quality aari embroidery pieces',
    materials: ['Professional aari set', 'Premium fabrics', 'Silk threads', 'Gold zari'],
    syllabus: [
      {
        week: 1,
        topic: 'Advanced Design Analysis',
        description: 'Analyzing complex designs and planning execution',
        learningOutcomes: ['Read complex designs', 'Plan color schemes', 'Calculate materials needed'],
        subtopics: [
          { title: 'Design Complexity Analysis', description: 'Understanding intricate patterns', duration: 60 },
          { title: 'Color Theory Application', description: 'Choosing complementary colors', duration: 45 },
        ],
      },
      {
        week: 2,
        topic: 'Premium Material Handling',
        description: 'Working with silk, gold zari, and precious threads',
        learningOutcomes: ['Handle delicate materials', 'Work with metallic threads', 'Prevent material damage'],
        subtopics: [
          { title: 'Silk Thread Techniques', description: 'Working with delicate silk', duration: 50 },
          { title: 'Gold Zari Application', description: 'Using metallic threads safely', duration: 60 },
        ],
      },
      {
        week: 3,
        topic: 'Speed and Efficiency Techniques',
        description: 'Professional speed without compromising quality',
        learningOutcomes: ['Increase stitching speed', 'Maintain quality standards', 'Manage time effectively'],
        subtopics: [
          { title: 'Speed Development Drills', description: 'Practicing efficient movements', duration: 70 },
          { title: 'Quality Control Methods', description: 'Ensuring consistent quality', duration: 50 },
        ],
      },
      {
        week: 4,
        topic: 'Commercial Project 1',
        description: 'Create a wedding-appropriate aari design',
        learningOutcomes: ['Complete commercial-quality piece', 'Apply all techniques', 'Price your work'],
        subtopics: [
          { title: 'Wedding Design Creation', description: 'Creating festive pieces', duration: 90 },
          { title: 'Quality Inspection', description: 'Professional quality standards', duration: 40 },
          { title: 'Pricing and Packaging', description: 'Professional presentation', duration: 30 },
        ],
      },
      {
        week: 5,
        topic: 'Customization and Client Work',
        description: 'Taking custom orders and client communication',
        learningOutcomes: ['Handle client requests', 'Customize designs', 'Manage expectations'],
        subtopics: [
          { title: 'Client Communication', description: 'Professional client interaction', duration: 45 },
          { title: 'Custom Design Adaptation', description: 'Modifying designs for clients', duration: 60 },
        ],
      },
      {
        week: 6,
        topic: 'Business Development',
        description: 'Turning your craft into a business',
        learningOutcomes: ['Plan business model', 'Calculate pricing', 'Market your work'],
        subtopics: [
          { title: 'Business Planning', description: 'Creating business structure', duration: 60 },
          { title: 'Pricing Strategy', description: 'Cost calculation and profit margins', duration: 45 },
        ],
      },
      {
        week: 7,
        topic: 'Commercial Project 2',
        description: 'Create a high-value bridal piece',
        learningOutcomes: ['Create premium bridal wear', 'Apply luxury techniques', 'Complete certification project'],
        subtopics: [
          { title: 'Bridal Design Creation', description: 'Creating premium bridal pieces', duration: 100 },
          { title: 'Final Quality Assessment', description: 'Professional evaluation', duration: 30 },
        ],
      },
      {
        week: 8,
        topic: 'Certification and Portfolio',
        description: 'Complete certification and build professional portfolio',
        learningOutcomes: ['Earn course certification', 'Build portfolio', 'Launch professional career'],
        subtopics: [
          { title: 'Portfolio Development', description: 'Creating professional portfolio', duration: 60 },
          { title: 'Certification Assessment', description: 'Final evaluation and certification', duration: 45 },
        ],
      },
    ],
  },

  // Baking Classes
  {
    title: 'Baking Basics - From Scratch',
    category: 'baking',
    price: 1499,
    discountPrice: 1199,
    maxStudents: 25,
    skillLevel: 'beginner',
    startDate: new Date('2024-06-10'),
    endDate: new Date('2024-07-10'),
    duration: { value: 4, unit: 'weeks' },
    schedule: { daysOfWeek: ['Wednesday', 'Sunday'], startTime: '09:00', endTime: '11:00' },
    classMode: 'online',
    description: 'Learn fundamental baking techniques and create delicious baked goods',
    materials: ['Measuring cups', 'Mixing bowls', 'Baking pans', 'Oven'],
    syllabus: [
      {
        week: 1,
        topic: 'Baking Fundamentals',
        description: 'Understanding baking science and basic ingredients',
        learningOutcomes: [
          'Understand ingredient roles',
          'Master precise measurement',
          'Learn baking terminology',
        ],
        subtopics: [
          { title: 'Ingredient Functions', description: 'Role of each ingredient in baking', duration: 45 },
          { title: 'Measurement Techniques', description: 'Accurate measuring for consistency', duration: 40 },
          { title: 'Baking Terminology', description: 'Understanding baking terms', duration: 30 },
        ],
      },
      {
        week: 2,
        topic: 'Simple Breads and Rolls',
        description: 'Baking basic bread recipes',
        learningOutcomes: [
          'Make simple bread dough',
          'Understand yeast and fermentation',
          'Bake perfect rolls',
        ],
        subtopics: [
          { title: 'Basic Dough Making', description: 'Creating and kneading dough', duration: 60 },
          { title: 'Fermentation Process', description: 'Understanding yeast and rising', duration: 45 },
          { title: 'Baking and Cooling', description: 'Proper baking techniques', duration: 30 },
        ],
      },
      {
        week: 3,
        topic: 'Cakes and Cupcakes',
        description: 'Baking delicious cakes and decorating basics',
        learningOutcomes: [
          'Make tender cakes',
          'Create fluffy cupcakes',
          'Learn basic frosting',
        ],
        subtopics: [
          { title: 'Cake Mixing Methods', description: 'Different cake mixing techniques', duration: 50 },
          { title: 'Cupcake Perfection', description: 'Baking consistent cupcakes', duration: 40 },
          { title: 'Basic Frosting and Decoration', description: 'Simple decoration techniques', duration: 40 },
        ],
      },
      {
        week: 4,
        topic: 'Cookies and Pastries',
        description: 'Bake cookies, pastries, and simple desserts',
        learningOutcomes: [
          'Make various cookie types',
          'Create simple pastries',
          'Understand gluten development',
        ],
        subtopics: [
          { title: 'Cookie Chemistry', description: 'Creating different cookie textures', duration: 45 },
          { title: 'Simple Pastry Making', description: 'Basic pastry dough techniques', duration: 50 },
          { title: 'Your First Complete Bake', description: 'Putting it all together', duration: 35 },
        ],
      },
    ],
  },
  {
    title: 'Advanced Cake Decorating - Professional',
    category: 'baking',
    price: 2999,
    discountPrice: 2499,
    maxStudents: 18,
    skillLevel: 'advanced',
    startDate: new Date('2024-07-15'),
    endDate: new Date('2024-09-15'),
    duration: { value: 9, unit: 'weeks' },
    schedule: { daysOfWeek: ['Tuesday', 'Friday'], startTime: '15:00', endTime: '17:30' },
    classMode: 'offline',
    location: { street: 'Baking District', city: 'Bangalore', state: 'KA' },
    description: 'Professional cake decorating techniques for weddings and special events',
    materials: ['Piping sets', 'Fondant', 'Cake boards', 'Decorating tools'],
    syllabus: [
      {
        week: 1,
        topic: 'Professional Frosting Techniques',
        description: 'Mastering different frosting types and application',
        learningOutcomes: ['Make perfect frosting', 'Apply buttercream smoothly', 'Create texture effects'],
        subtopics: [
          { title: 'Buttercream Perfection', description: 'Different buttercream types', duration: 50 },
          { title: 'Crumb Coating', description: 'Professional frosting application', duration: 45 },
          { title: 'Smoothing and Finishing', description: 'Creating professional finishes', duration: 40 },
        ],
      },
      {
        week: 2,
        topic: 'Piping and Flowers',
        description: 'Creating decorative piped designs and sugar flowers',
        learningOutcomes: ['Master piping techniques', 'Create sugar flowers', 'Design with piping'],
        subtopics: [
          { title: 'Piping Techniques Master', description: 'All piping nozzle types', duration: 60 },
          { title: 'Sugar Flower Creation', description: 'Making realistic sugar flowers', duration: 70 },
          { title: 'Floral Cake Design', description: 'Using flowers in cake design', duration: 50 },
        ],
      },
      {
        week: 3,
        topic: 'Fondant and Sculpting',
        description: 'Working with fondant for smooth finishes and sculpture',
        learningOutcomes: ['Work with fondant', 'Create fondant decorations', 'Sculpt with fondant'],
        subtopics: [
          { title: 'Fondant Preparation', description: 'Making and coloring fondant', duration: 45 },
          { title: 'Fondant Application', description: 'Covering cakes smoothly', duration: 60 },
          { title: 'Fondant Sculpting', description: 'Creating decorative elements', duration: 55 },
        ],
      },
      {
        week: 4,
        topic: 'Wedding Cake Basics',
        description: 'Designing and executing wedding cakes',
        learningOutcomes: ['Design wedding cakes', 'Handle tiered cakes', 'Ensure stability'],
        subtopics: [
          { title: 'Wedding Cake Design Principles', description: 'Design considerations', duration: 50 },
          { title: 'Tiered Cake Construction', description: 'Building stable multi-tier cakes', duration: 70 },
          { title: 'Transportation and Setup', description: 'Professional cake delivery', duration: 40 },
        ],
      },
      {
        week: 5,
        topic: 'Theme and Character Cakes',
        description: 'Creating themed and character-based cakes',
        learningOutcomes: ['Create themed cakes', 'Design character cakes', 'Apply creative problem solving'],
        subtopics: [
          { title: 'Theme Cake Design', description: 'Designing around themes', duration: 60 },
          { title: 'Character Cake Creation', description: 'Creating recognizable characters', duration: 70 },
          { title: 'Problem Solving in Design', description: 'Handling design challenges', duration: 40 },
        ],
      },
      {
        week: 6,
        topic: 'Pressure Piping and Details',
        description: 'Advanced piping techniques for fine details',
        learningOutcomes: ['Master pressure control', 'Create fine details', 'Achieve professional finishes'],
        subtopics: [
          { title: 'Pressure Control Mastery', description: 'Fine control techniques', duration: 50 },
          { title: 'Fine Detail Work', description: 'Creating intricate details', duration: 65 },
          { title: 'Lace and Filigree Piping', description: 'Delicate piped patterns', duration: 50 },
        ],
      },
      {
        week: 7,
        topic: 'Advanced Wedding Projects',
        description: 'Complete multi-tier wedding cake projects',
        learningOutcomes: ['Design custom wedding cakes', 'Execute flawlessly', 'Manage complex projects'],
        subtopics: [
          { title: 'Custom Design Creation', description: 'Designing for clients', duration: 60 },
          { title: 'Advanced Decoration', description: 'Complex decoration techniques', duration: 80 },
          { title: 'Quality and Professionalism', description: 'Professional standards', duration: 40 },
        ],
      },
      {
        week: 8,
        topic: 'Business and Entrepreneurship',
        description: 'Turning decorating skills into a business',
        learningOutcomes: ['Plan cake business', 'Price services', 'Market your work'],
        subtopics: [
          { title: 'Business Model Development', description: 'Starting a cake business', duration: 60 },
          { title: 'Pricing and Profitability', description: 'Cost analysis and pricing', duration: 45 },
          { title: 'Portfolio and Marketing', description: 'Building professional presence', duration: 45 },
        ],
      },
      {
        week: 9,
        topic: 'Certification Project',
        description: 'Complete certification project and final evaluation',
        learningOutcomes: ['Complete certification project', 'Demonstrate mastery', 'Earn certification'],
        subtopics: [
          { title: 'Showcase Project Execution', description: 'Your best work', duration: 120 },
          { title: 'Final Assessment and Certification', description: 'Course completion', duration: 60 },
        ],
      },
    ],
  },

  // Mixology Classes
  {
    title: 'Mixology 101 - Introduction to Cocktails',
    category: 'mixology',
    price: 1299,
    discountPrice: 999,
    maxStudents: 20,
    skillLevel: 'beginner',
    startDate: new Date('2024-06-08'),
    endDate: new Date('2024-07-08'),
    duration: { value: 4, unit: 'weeks' },
    schedule: { daysOfWeek: ['Friday', 'Saturday'], startTime: '18:00', endTime: '20:00' },
    classMode: 'offline',
    location: { street: 'Bar District', city: 'Delhi', state: 'DL' },
    description: 'Learn to make classic cocktails and understand mixology basics',
    materials: ['Cocktail shaker', 'Jigger', 'Bar spoon', 'Strainer'],
    syllabus: [
      {
        week: 1,
        topic: 'Mixology Fundamentals',
        description: 'Understanding spirits, liqueurs, and bar terminology',
        learningOutcomes: [
          'Know major spirit types',
          'Understand flavor profiles',
          'Learn bar terminology',
        ],
        subtopics: [
          { title: 'Spirit Education', description: 'Types and characteristics of spirits', duration: 50 },
          { title: 'Liqueur Knowledge', description: 'Understanding liqueurs and modifiers', duration: 45 },
          { title: 'Bar Tools and Terminology', description: 'Essential bar knowledge', duration: 35 },
        ],
      },
      {
        week: 2,
        topic: 'Basic Mixing Techniques',
        description: 'Learning to shake, stir, and build drinks',
        learningOutcomes: [
          'Master shaking technique',
          'Perfect stirring method',
          'Build drinks correctly',
        ],
        subtopics: [
          { title: 'Shaking vs Stirring', description: 'When and how to shake or stir', duration: 50 },
          { title: 'Building Drinks', description: 'Building drinks in glass', duration: 40 },
          { title: 'Technique Practice', description: 'Hands-on practice session', duration: 40 },
        ],
      },
      {
        week: 3,
        topic: 'Classic Cocktails',
        description: 'Making classic cocktails like Margarita, Mojito, and Cosmopolitan',
        learningOutcomes: [
          'Make classic cocktails',
          'Understand drink categories',
          'Taste and evaluate',
        ],
        subtopics: [
          { title: 'Citrus Cocktails', description: 'Drinks featuring citrus', duration: 50 },
          { title: 'Spirit-Forward Cocktails', description: 'Strong cocktail recipes', duration: 45 },
          { title: 'Modern Classics', description: 'Contemporary classic drinks', duration: 40 },
        ],
      },
      {
        week: 4,
        topic: 'Presentation and Practice',
        description: 'Garnishing, presentation, and serving cocktails',
        learningOutcomes: [
          'Create professional garnishes',
          'Present drinks beautifully',
          'Complete cocktail service',
        ],
        subtopics: [
          { title: 'Garnishing Techniques', description: 'Professional garnish creation', duration: 45 },
          { title: 'Glassware and Presentation', description: 'Appropriate glassware selection', duration: 40 },
          { title: 'Service and Etiquette', description: 'Professional bar service', duration: 35 },
        ],
      },
    ],
  },

  // Craft Workshops
  {
    title: 'DIY Craft Basics - Starter Workshop',
    category: 'craft_workshops',
    price: 999,
    discountPrice: 799,
    maxStudents: 30,
    skillLevel: 'beginner',
    startDate: new Date('2024-06-15'),
    endDate: new Date('2024-06-29'),
    duration: { value: 2, unit: 'weeks' },
    schedule: { daysOfWeek: ['Saturday', 'Sunday'], startTime: '11:00', endTime: '13:00' },
    classMode: 'offline',
    location: { street: 'Creative Hub', city: 'Pune', state: 'MH' },
    description: 'Learn multiple craft techniques including painting, collage, and basic sculpture',
    materials: ['Canvas', 'Paints', 'Brushes', 'Craft supplies'],
    syllabus: [
      {
        week: 1,
        topic: 'Craft Basics and Materials',
        description: 'Introduction to various craft materials and basic techniques',
        learningOutcomes: [
          'Know craft materials',
          'Understand basic techniques',
          'Set up workspace',
        ],
        subtopics: [
          { title: 'Materials Overview', description: 'Types of craft materials available', duration: 45 },
          { title: 'Basic Techniques', description: 'Fundamental craft techniques', duration: 60 },
          { title: 'Workspace Setup', description: 'Organizing your craft area', duration: 30 },
        ],
      },
      {
        week: 2,
        topic: 'First Craft Projects',
        description: 'Complete simple craft projects using various techniques',
        learningOutcomes: [
          'Complete painting project',
          'Create collage art',
          'Build simple sculpture',
        ],
        subtopics: [
          { title: 'Painting Basics', description: 'Creating your first painting', duration: 60 },
          { title: 'Collage Creation', description: 'Making collage art', duration: 50 },
          { title: 'Simple Sculpture', description: 'Basic 3D craft creation', duration: 50 },
        ],
      },
    ],
  },
];

// Seed function
export const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    console.log('📡 Connecting to MongoDB...');
    await connectDB();
    console.log('✅ Successfully connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    // await Product.deleteMany({});
    // await Class.deleteMany({});

    // Insert products
    console.log('📦 Adding sample products...');
    const createdProducts = await Product.insertMany(sampleProducts, { ordered: false }).catch(err => {
      if (err.code === 11000) {
        console.log('⚠️  Some products already exist, skipping duplicates...');
        return err.result?.insertedDocs || [];
      }
      throw err;
    });
    console.log(`✅ Added ${createdProducts.length} products`);

    // Insert classes (without instructor reference for now)
    console.log('📚 Adding sample classes...');
    const createdClasses = await Class.insertMany(sampleClasses, { ordered: false }).catch(err => {
      if (err.code === 11000) {
        console.log('⚠️  Some classes already exist, skipping duplicates...');
        return err.result?.insertedDocs || [];
      }
      throw err;
    });
    console.log(`✅ Added ${createdClasses.length} classes`);

    console.log('✨ Database seeding completed successfully!');
    console.log(`\n📊 Summary:
    - Products: ${createdProducts.length}
    - Classes: ${createdClasses.length}`);

    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    console.error('\nNote: Make sure MongoDB is running!');
    console.error('For Docker Compose setup, run: docker-compose up');
    console.error('For local MongoDB, ensure the MongoDB service is running.');
    process.exit(1);
  }
};

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}

export { sampleProducts, sampleClasses };
