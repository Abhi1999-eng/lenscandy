const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const {
  Admin,
  Category,
  Collection,
  Order,
  Product,
  Setting,
} = require("./models");
const { jwtSecret } = require("./config");
const { asyncHandler, requireAdmin } = require("./middleware");

const router = express.Router();

const slugify = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function parsePagination(req) {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 24, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

function crudRoutes(path, Model, { populate = "", beforeSave, beforeDelete } = {}) {
  router.get(
    `/admin/${path}`,
    requireAdmin,
    asyncHandler(async (req, res) => {
      let query = Model.find().sort({ createdAt: -1 });
      if (populate) query = query.populate(populate);
      const items = await query;
      res.json(items);
    }),
  );
  router.post(
    `/admin/${path}`,
    requireAdmin,
    asyncHandler(async (req, res) => {
      const payload = { ...req.body };
      if ("slug" in Model.schema.paths) payload.slug = payload.slug || slugify(payload.name);
      if (beforeSave) await beforeSave(payload, req);
      const item = await Model.create(payload);
      res.status(201).json(populate ? await item.populate(populate) : item);
    }),
  );
  router.put(
    `/admin/${path}/:id`,
    requireAdmin,
    asyncHandler(async (req, res) => {
      const payload = { ...req.body };
      if ("slug" in Model.schema.paths) payload.slug = payload.slug || slugify(payload.name);
      if (beforeSave) await beforeSave(payload, req);
      let query = Model.findByIdAndUpdate(req.params.id, payload, {
        new: true,
        runValidators: true,
      });
      if (populate) query = query.populate(populate);
      const item = await query;
      if (!item) return res.status(404).json({ message: "Record not found" });
      return res.json(item);
    }),
  );
  router.delete(
    `/admin/${path}/:id`,
    requireAdmin,
    asyncHandler(async (req, res) => {
      if (beforeDelete) await beforeDelete(req.params.id);
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: "Record not found" });
      return res.status(204).end();
    }),
  );
}

router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "lenscandy-api",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

router.post(
  "/auth/login",
  asyncHandler(async (req, res) => {
    const admin = await Admin.findOne({ email: String(req.body.email).toLowerCase() });
    if (!admin || !(await bcrypt.compare(req.body.password || "", admin.passwordHash))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign(
      { id: admin.id, email: admin.email, role: admin.role },
      jwtSecret,
      { expiresIn: "12h" },
    );
    return res.json({
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email },
    });
  }),
);

router.get(
  "/products",
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req);
    const filter = { active: true };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.collection) filter.collections = req.query.collection;
    if (req.query.featured === "true") filter.featured = true;
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: "i" } },
        { sku: { $regex: req.query.search, $options: "i" } },
      ];
    }
    const [items, total] = await Promise.all([
      Product.find(filter)
        .populate("category collections")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter),
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  }),
);

router.get(
  "/products/:slug",
  asyncHandler(async (req, res) => {
    const item = await Product.findOne({ slug: req.params.slug, active: true }).populate(
      "category collections",
    );
    if (!item) return res.status(404).json({ message: "Product not found" });
    return res.json(item);
  }),
);

router.get(
  "/categories",
  asyncHandler(async (req, res) => {
    res.json(await Category.find({ active: true }).sort({ name: 1 }));
  }),
);

router.get(
  "/collections",
  asyncHandler(async (req, res) => {
    res.json(await Collection.find({ active: true }).sort({ featured: -1, name: 1 }));
  }),
);

router.get(
  "/settings",
  asyncHandler(async (req, res) => {
    res.json((await Setting.findOne({ key: "store" })) || {});
  }),
);

router.post(
  "/orders",
  asyncHandler(async (req, res) => {
    const requestedItems = Array.isArray(req.body.items) ? req.body.items : [];
    if (!requestedItems.length) return res.status(400).json({ message: "Order has no items" });
    const products = await Product.find({
      _id: { $in: requestedItems.map((item) => item.product) },
      active: true,
    });
    const productMap = new Map(products.map((product) => [product.id, product]));
    const items = requestedItems.map((requested) => {
      const product = productMap.get(String(requested.product));
      const quantity = Math.max(Number(requested.quantity) || 1, 1);
      if (!product || product.stock < quantity) {
        const error = new Error("A product is unavailable or has insufficient stock");
        error.status = 400;
        throw error;
      }
      return {
        product: product.id,
        name: product.name,
        sku: product.sku,
        image: product.images[0] || "",
        price: product.price,
        quantity,
      };
    });
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const settings = await Setting.findOne({ key: "store" });
    const shipping =
      subtotal >= (settings?.shippingThreshold || 1000)
        ? 0
        : settings?.shippingCharge || 99;
    const order = await Order.create({
      orderNumber: `LC-${Date.now().toString().slice(-8)}`,
      customer: req.body.customer,
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      notes: req.body.notes || "",
    });
    await Promise.all(
      items.map((item) =>
        Product.updateOne({ _id: item.product }, { $inc: { stock: -item.quantity } }),
      ),
    );
    res.status(201).json(order);
  }),
);

router.get(
  "/admin/dashboard",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const [products, categories, collections, orders, revenue, recentOrders] =
      await Promise.all([
        Product.countDocuments(),
        Category.countDocuments(),
        Collection.countDocuments(),
        Order.countDocuments(),
        Order.aggregate([
          { $match: { status: { $ne: "cancelled" } } },
          { $group: { _id: null, total: { $sum: "$total" } } },
        ]),
        Order.find().sort({ createdAt: -1 }).limit(5),
      ]);
    res.json({
      products,
      categories,
      collections,
      orders,
      revenue: revenue[0]?.total || 0,
      recentOrders,
    });
  }),
);

crudRoutes("products", Product, { populate: "category collections" });
crudRoutes("categories", Category, {
  beforeDelete: async (id) => {
    if (await Product.exists({ category: id })) {
      const error = new Error("Move or delete products in this category first");
      error.status = 409;
      throw error;
    }
  },
});
crudRoutes("collections", Collection, {
  beforeDelete: async (id) => {
    await Product.updateMany({ collections: id }, { $pull: { collections: id } });
  },
});
crudRoutes("orders", Order, { populate: "items.product" });

router.get(
  "/admin/settings",
  requireAdmin,
  asyncHandler(async (req, res) => {
    res.json((await Setting.findOne({ key: "store" })) || {});
  }),
);
router.put(
  "/admin/settings",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const settings = await Setting.findOneAndUpdate(
      { key: "store" },
      { ...req.body, key: "store" },
      { new: true, upsert: true, runValidators: true },
    );
    res.json(settings);
  }),
);

module.exports = router;
