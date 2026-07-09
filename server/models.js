const mongoose = require("mongoose");

const options = { timestamps: true, versionKey: false };

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    active: { type: Boolean, default: true },
  },
  options,
);

const collectionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  options,
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sku: { type: String, required: true, unique: true, uppercase: true, trim: true },
    shortDescription: { type: String, default: "" },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0, default: null },
    stock: { type: Number, min: 0, default: 0 },
    images: [{ type: String, trim: true }],
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    collections: [{ type: mongoose.Schema.Types.ObjectId, ref: "Collection" }],
    frameShape: { type: String, default: "" },
    frameMaterial: { type: String, default: "" },
    colors: [{ type: String, trim: true }],
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  options,
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true, lowercase: true },
      phone: { type: String, default: "" },
      address: { type: String, default: "" },
      city: { type: String, default: "" },
      postalCode: { type: String, default: "" },
    },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        name: { type: String, required: true },
        sku: { type: String, required: true },
        image: { type: String, default: "" },
        price: { type: Number, required: true, min: 0 },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    subtotal: { type: Number, required: true, min: 0 },
    shipping: { type: Number, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    notes: { type: String, default: "" },
  },
  options,
);

const adminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin"], default: "admin" },
  },
  options,
);

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: "store" },
    storeName: { type: String, default: "Lenskandy" },
    email: { type: String, default: "hello@lenskandy.com" },
    phone: { type: String, default: "+91 99999 99999" },
    address: { type: String, default: "New Delhi, India" },
    currency: { type: String, default: "INR" },
    shippingThreshold: { type: Number, default: 1000 },
    shippingCharge: { type: Number, default: 99 },
    announcement: { type: String, default: "Free shipping on orders above ₹1,000" },
  },
  options,
);

module.exports = {
  Category: mongoose.models.Category || mongoose.model("Category", categorySchema),
  Collection:
    mongoose.models.Collection || mongoose.model("Collection", collectionSchema),
  Product: mongoose.models.Product || mongoose.model("Product", productSchema),
  Order: mongoose.models.Order || mongoose.model("Order", orderSchema),
  Admin: mongoose.models.Admin || mongoose.model("Admin", adminSchema),
  Setting: mongoose.models.Setting || mongoose.model("Setting", settingSchema),
};
