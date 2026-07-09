const bcrypt = require("bcryptjs");
const connectDatabase = require("./db");
const { adminEmail, adminPassword } = require("./config");
const { Admin, Category, Collection, Order, Product, Setting } = require("./models");

const categories = [
  {
    name: "Eyeglasses",
    slug: "eyeglasses",
    description: "Everyday prescription-ready optical frames.",
    image: "/assets/images/product/l2-1.png",
  },
  {
    name: "Sunglasses",
    slug: "sunglasses",
    description: "UV-protected frames made for bright days.",
    image: "/assets/images/product/l2-4.png",
  },
  {
    name: "Computer Glasses",
    slug: "computer-glasses",
    description: "Blue-light filtering frames for long screen sessions.",
    image: "/assets/images/product/l2-7.png",
  },
];

const collections = [
  {
    name: "Workday Edit",
    slug: "workday-edit",
    description: "Lightweight frames built for nine-to-five comfort.",
    image: "/assets/images/product/l2-1.png",
    featured: true,
  },
  {
    name: "Weekend Sun",
    slug: "weekend-sun",
    description: "Easy sunglasses with full UV protection.",
    image: "/assets/images/product/l2-4.png",
    featured: true,
  },
  {
    name: "Statement Frames",
    slug: "statement-frames",
    description: "Confident silhouettes and expressive color.",
    image: "/assets/images/product/l2-8.png",
    featured: true,
  },
];

const productSeed = [
  ["Aster Rectangle", "aster-rectangle", "LC-OPT-101", 2499, 3299, 18, 0, 0, "Rectangle", "/assets/images/product/l2-1.png"],
  ["Milo Round", "milo-round", "LC-OPT-102", 2199, 2799, 12, 0, 0, "Round", "/assets/images/product/l2-2.png"],
  ["Nova Cat Eye", "nova-cat-eye", "LC-OPT-103", 2899, 3599, 9, 0, 2, "Cat Eye", "/assets/images/product/l2-3.png"],
  ["Sol Aviator", "sol-aviator", "LC-SUN-201", 3199, 3999, 15, 1, 1, "Aviator", "/assets/images/product/l2-4.png"],
  ["Coast Wayfarer", "coast-wayfarer", "LC-SUN-202", 2699, 3299, 21, 1, 1, "Wayfarer", "/assets/images/product/l2-5.png"],
  ["Pixel Rimless", "pixel-rimless", "LC-BLU-301", 2999, 3699, 8, 2, 0, "Rimless", "/assets/images/product/l2-7.png"],
];

async function seed() {
  await connectDatabase();
  await Promise.all([
    Product.deleteMany({}),
    Category.deleteMany({}),
    Collection.deleteMany({}),
    Order.deleteMany({}),
  ]);

  const createdCategories = await Category.insertMany(categories);
  const createdCollections = await Collection.insertMany(collections);
  await Product.insertMany(
    productSeed.map(
      ([name, slug, sku, price, compareAtPrice, stock, category, collection, frameShape, image], index) => ({
        name,
        slug,
        sku,
        price,
        compareAtPrice,
        stock,
        category: createdCategories[category]._id,
        collections: [createdCollections[collection]._id],
        frameShape,
        frameMaterial: index === 3 ? "Metal" : "Acetate",
        colors: index % 2 ? ["Black", "Tortoise"] : ["Black", "Crystal"],
        images: [image],
        shortDescription: `${frameShape} eyewear designed for an easy, all-day fit.`,
        description:
          "A lightweight, prescription-ready frame with comfortable temples and a balanced bridge.",
        featured: index < 4,
      }),
    ),
  );
  await Setting.findOneAndUpdate(
    { key: "store" },
    {
      key: "store",
      storeName: "Lenskandy",
      email: "hello@lenskandy.com",
      phone: "+91 99999 99999",
      address: "New Delhi, India",
      currency: "INR",
      shippingThreshold: 1000,
      shippingCharge: 99,
      announcement: "Free shipping on orders above ₹1,000",
    },
    { upsert: true },
  );
  await Admin.findOneAndUpdate(
    { email: adminEmail.toLowerCase() },
    {
      name: "Lenskandy Admin",
      email: adminEmail.toLowerCase(),
      passwordHash: await bcrypt.hash(adminPassword, 12),
      role: "admin",
    },
    { upsert: true },
  );
  console.log(`Seed complete. Admin: ${adminEmail} / ${adminPassword}`);
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
