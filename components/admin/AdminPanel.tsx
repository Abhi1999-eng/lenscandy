"use client";

import {
  Boxes,
  ChartNoAxesColumnIncreasing,
  FolderKanban,
  LogOut,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Settings,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  api,
  Category,
  Collection,
  formatCurrency,
  Order,
  Product,
} from "@/lib/api";

type Section = "dashboard" | "products" | "categories" | "collections" | "orders" | "settings";
type Dashboard = {
  products: number;
  categories: number;
  collections: number;
  orders: number;
  revenue: number;
  recentOrders: Order[];
};
type StoreSettings = {
  storeName: string;
  email: string;
  phone: string;
  address: string;
  currency: string;
  shippingThreshold: number;
  shippingCharge: number;
  announcement: string;
};

const emptyProduct = {
  name: "",
  slug: "",
  sku: "",
  shortDescription: "",
  description: "",
  price: 0,
  compareAtPrice: 0,
  stock: 0,
  image: "/assets/images/product/l2-1.png",
  category: "",
  collections: [] as string[],
  frameShape: "",
  frameMaterial: "",
  colors: "Black",
  featured: false,
  active: true,
};

const nav = [
  ["dashboard", "Overview", ChartNoAxesColumnIncreasing],
  ["products", "Products", Package],
  ["categories", "Categories", Boxes],
  ["collections", "Collections", FolderKanban],
  ["orders", "Orders", ShoppingBag],
  ["settings", "Store settings", Settings],
] as const;

export default function AdminPanel() {
  const [token, setToken] = useState(() =>
    typeof window === "undefined"
      ? ""
      : localStorage.getItem("lenscandy_admin_token") || "",
  );
  const [section, setSection] = useState<Section>("dashboard");
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [modal, setModal] = useState<null | "product" | "category" | "collection">(null);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadAll = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [dash, productList, categoryList, collectionList, orderList, store] =
        await Promise.all([
          api<Dashboard>("/admin/dashboard", {}, token),
          api<Product[]>("/admin/products", {}, token),
          api<Category[]>("/admin/categories", {}, token),
          api<Collection[]>("/admin/collections", {}, token),
          api<Order[]>("/admin/orders", {}, token),
          api<StoreSettings>("/admin/settings", {}, token),
        ]);
      setDashboard(dash);
      setProducts(productList);
      setCategories(categoryList);
      setCollections(collectionList);
      setOrders(orderList);
      setSettings(store);
      setMessage("");
    } catch (error) {
      const text = error instanceof Error ? error.message : "Unable to load admin data";
      setMessage(text);
      if (text.includes("authentication")) {
        localStorage.removeItem("lenscandy_admin_token");
        setToken("");
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const timer = window.setTimeout(loadAll, 0);
    return () => window.clearTimeout(timer);
  }, [loadAll]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const result = await api<{ token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      localStorage.setItem("lenscandy_admin_token", result.token);
      setToken(result.token);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function remove(resource: string, id: string) {
    if (!window.confirm("Delete this record? This action cannot be undone.")) return;
    try {
      await api(`/admin/${resource}/${id}`, { method: "DELETE" }, token);
      setMessage("Record deleted");
      await loadAll();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Delete failed");
    }
  }

  async function updateOrder(order: Order, status: string) {
    try {
      await api(
        `/admin/orders/${order._id}`,
        { method: "PUT", body: JSON.stringify({ ...order, status }) },
        token,
      );
      await loadAll();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Order update failed");
    }
  }

  if (!token) {
    return (
      <main className="admin-login-page">
        <form className="admin-login" onSubmit={login}>
          <div className="admin-brand">LC</div>
          <div>
            <h1>Lenscandy admin</h1>
            <p>Manage the storefront catalog and operations.</p>
          </div>
          <label>Email<input name="email" type="email" defaultValue="admin@lenscandy.com" required /></label>
          <label>Password<input name="password" type="password" defaultValue="Admin@123" required /></label>
          {message && <p className="admin-alert">{message}</p>}
          <button disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
          <small>Run <code>npm run seed</code> once before the first login.</small>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-app">
      <aside className="admin-sidebar">
        <div className="admin-logo"><span>LC</span><div><strong>Lenscandy</strong><small>Commerce admin</small></div></div>
        <nav>
          {nav.map(([key, label, Icon]) => (
            <button key={key} className={section === key ? "active" : ""} onClick={() => setSection(key)}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <button className="admin-signout" onClick={() => {
          localStorage.removeItem("lenscandy_admin_token");
          setToken("");
        }}><LogOut size={18} /> Sign out</button>
      </aside>

      <section className="admin-content">
        <header className="admin-topbar">
          <div><p>Lenscandy commerce</p><h1>{nav.find(([key]) => key === section)?.[1]}</h1></div>
          <button className="admin-icon-button" title="Refresh data" onClick={loadAll}><RefreshCw size={18} /></button>
        </header>
        {message && <div className="admin-message">{message}<button onClick={() => setMessage("")}><X size={16} /></button></div>}
        {loading && <div className="admin-progress" />}

        {section === "dashboard" && dashboard && (
          <DashboardView data={dashboard} />
        )}
        {section === "products" && (
          <ProductsView
            products={products}
            onAdd={() => { setEditing(null); setModal("product"); }}
            onEdit={(item) => { setEditing(item); setModal("product"); }}
            onDelete={(id) => remove("products", id)}
          />
        )}
        {section === "categories" && (
          <TaxonomyView title="Categories" items={categories} onAdd={() => { setEditing(null); setModal("category"); }} onEdit={(item) => { setEditing(item); setModal("category"); }} onDelete={(id) => remove("categories", id)} />
        )}
        {section === "collections" && (
          <TaxonomyView title="Collections" items={collections} onAdd={() => { setEditing(null); setModal("collection"); }} onEdit={(item) => { setEditing(item); setModal("collection"); }} onDelete={(id) => remove("collections", id)} />
        )}
        {section === "orders" && <OrdersView orders={orders} onStatus={updateOrder} />}
        {section === "settings" && settings && (
          <SettingsView settings={settings} token={token} onSaved={(updated) => { setSettings(updated); setMessage("Store settings saved"); }} />
        )}
      </section>

      {modal && (
        <EditorModal
          kind={modal}
          item={editing}
          categories={categories}
          collections={collections}
          token={token}
          onClose={() => setModal(null)}
          onSaved={async () => { setModal(null); setMessage("Record saved"); await loadAll(); }}
        />
      )}
    </main>
  );
}

function DashboardView({ data }: { data: Dashboard }) {
  const stats = [
    ["Products", data.products, Package],
    ["Categories", data.categories, Boxes],
    ["Collections", data.collections, FolderKanban],
    ["Orders", data.orders, ShoppingBag],
  ] as const;
  return (
    <>
      <div className="admin-stats">
        {stats.map(([label, value, Icon]) => <article key={label}><Icon size={20} /><span>{label}</span><strong>{value}</strong></article>)}
        <article><ChartNoAxesColumnIncreasing size={20} /><span>Revenue</span><strong>{formatCurrency(data.revenue)}</strong></article>
      </div>
      <section className="admin-panel">
        <div className="admin-panel-heading"><div><h2>Recent orders</h2><p>Latest customer activity</p></div></div>
        <OrderTable orders={data.recentOrders} />
      </section>
    </>
  );
}

function ProductsView({ products, onAdd, onEdit, onDelete }: { products: Product[]; onAdd: () => void; onEdit: (item: Product) => void; onDelete: (id: string) => void }) {
  return (
    <section className="admin-panel">
      <div className="admin-panel-heading"><div><h2>Product catalog</h2><p>{products.length} products across all categories</p></div><button className="admin-primary" onClick={onAdd}><Plus size={17} /> Add product</button></div>
      <div className="admin-table-wrap"><table><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th /></tr></thead><tbody>
        {products.map((product) => <tr key={product._id}>
          <td><div className="admin-product-cell">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.images?.[0]} alt="" />
            <div><strong>{product.name}</strong><small>{product.frameShape}</small></div>
          </div></td>
          <td>{product.sku}</td><td>{product.category?.name || "Unassigned"}</td><td>{formatCurrency(product.price)}</td><td>{product.stock}</td><td><span className={`admin-badge ${product.active ? "active" : ""}`}>{product.active ? "Active" : "Draft"}</span></td>
          <td><div className="admin-actions"><button title="Edit" onClick={() => onEdit(product)}><Pencil size={16} /></button><button title="Delete" onClick={() => onDelete(product._id)}><Trash2 size={16} /></button></div></td>
        </tr>)}
      </tbody></table></div>
    </section>
  );
}

function TaxonomyView({ title, items, onAdd, onEdit, onDelete }: { title: string; items: (Category | Collection)[]; onAdd: () => void; onEdit: (item: Category | Collection) => void; onDelete: (id: string) => void }) {
  return <section className="admin-panel"><div className="admin-panel-heading"><div><h2>{title}</h2><p>Organise products for navigation and merchandising</p></div><button className="admin-primary" onClick={onAdd}><Plus size={17} /> Add {title.slice(0, -1).toLowerCase()}</button></div>
    <div className="admin-table-wrap"><table><thead><tr><th>Name</th><th>Slug</th><th>Description</th><th>Status</th><th /></tr></thead><tbody>{items.map((item) => <tr key={item._id}><td><strong>{item.name}</strong></td><td>{item.slug}</td><td className="admin-description">{item.description || "—"}</td><td><span className={`admin-badge ${item.active ? "active" : ""}`}>{item.active ? "Active" : "Hidden"}</span></td><td><div className="admin-actions"><button title="Edit" onClick={() => onEdit(item)}><Pencil size={16} /></button><button title="Delete" onClick={() => onDelete(item._id)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div>
  </section>;
}

function OrderTable({ orders, onStatus }: { orders: Order[]; onStatus?: (order: Order, status: string) => void }) {
  return <div className="admin-table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((order) => <tr key={order._id}><td><strong>{order.orderNumber}</strong></td><td><div><strong>{order.customer.name}</strong><small>{order.customer.email}</small></div></td><td>{new Date(order.createdAt).toLocaleDateString("en-IN")}</td><td>{formatCurrency(order.total)}</td><td>{onStatus ? <select className="admin-status-select" value={order.status} onChange={(event) => onStatus(order, event.target.value)}>{["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].map((status) => <option key={status}>{status}</option>)}</select> : <span className="admin-badge active">{order.status}</span>}</td></tr>)}</tbody></table>{!orders.length && <p className="admin-empty">No orders yet.</p>}</div>;
}

function OrdersView({ orders, onStatus }: { orders: Order[]; onStatus: (order: Order, status: string) => void }) {
  return <section className="admin-panel"><div className="admin-panel-heading"><div><h2>Orders</h2><p>Track and update fulfilment</p></div></div><OrderTable orders={orders} onStatus={onStatus} /></section>;
}

function SettingsView({ settings, token, onSaved }: { settings: StoreSettings; token: string; onSaved: (settings: StoreSettings) => void }) {
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = await api<StoreSettings>("/admin/settings", { method: "PUT", body: JSON.stringify({ ...data, shippingThreshold: Number(data.shippingThreshold), shippingCharge: Number(data.shippingCharge) }) }, token);
    onSaved(result);
  }
  return <section className="admin-panel admin-settings"><div className="admin-panel-heading"><div><h2>Store settings</h2><p>Contact, shipping and announcement configuration</p></div></div><form className="admin-form" onSubmit={submit}>
    <label>Store name<input name="storeName" defaultValue={settings.storeName} required /></label><label>Email<input name="email" type="email" defaultValue={settings.email} required /></label><label>Phone<input name="phone" defaultValue={settings.phone} /></label><label>Currency<input name="currency" defaultValue={settings.currency} /></label><label className="wide">Address<textarea name="address" defaultValue={settings.address} /></label><label>Free shipping above<input name="shippingThreshold" type="number" min="0" defaultValue={settings.shippingThreshold} /></label><label>Standard shipping charge<input name="shippingCharge" type="number" min="0" defaultValue={settings.shippingCharge} /></label><label className="wide">Announcement<input name="announcement" defaultValue={settings.announcement} /></label><div className="wide"><button className="admin-primary"><Save size={17} /> Save settings</button></div>
  </form></section>;
}

function EditorModal({ kind, item, categories, collections, token, onClose, onSaved }: { kind: "product" | "category" | "collection"; item: Record<string, unknown> | null; categories: Category[]; collections: Collection[]; token: string; onClose: () => void; onSaved: () => void }) {
  const [error, setError] = useState("");
  const isProduct = kind === "product";
  const product = item as unknown as Product | null;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    let payload: Record<string, unknown> = { ...data, active: data.active === "on" };
    if (isProduct) payload = { ...payload, price: Number(data.price), compareAtPrice: Number(data.compareAtPrice) || null, stock: Number(data.stock), featured: data.featured === "on", images: [data.image], colors: String(data.colors || "").split(",").map((color) => color.trim()).filter(Boolean), collections: new FormData(event.currentTarget).getAll("collections") };
    if (kind === "collection") payload.featured = data.featured === "on";
    try {
      await api(`/admin/${kind === "category" ? "categories" : `${kind}s`}${item ? `/${item._id}` : ""}`, { method: item ? "PUT" : "POST", body: JSON.stringify(payload) }, token);
      onSaved();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Save failed"); }
  }
  return <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="admin-modal"><header><div><h2>{item ? "Edit" : "Add"} {kind}</h2><p>Changes appear in the storefront API immediately.</p></div><button title="Close" onClick={onClose}><X size={20} /></button></header><form className="admin-form" onSubmit={submit}>
    <label>Name<input name="name" defaultValue={String(item?.name || "")} required /></label><label>Slug<input name="slug" defaultValue={String(item?.slug || "")} placeholder="Generated from name" /></label>
    {isProduct ? <><label>SKU<input name="sku" defaultValue={product?.sku || ""} required /></label><label>Category<select name="category" defaultValue={product?.category?._id || ""} required><option value="">Select category</option>{categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}</select></label><label>Price<input name="price" type="number" min="0" defaultValue={product?.price || 0} required /></label><label>Compare at price<input name="compareAtPrice" type="number" min="0" defaultValue={product?.compareAtPrice || 0} /></label><label>Stock<input name="stock" type="number" min="0" defaultValue={product?.stock || 0} required /></label><label>Frame shape<input name="frameShape" defaultValue={product?.frameShape || ""} /></label><label>Material<input name="frameMaterial" defaultValue={product?.frameMaterial || ""} /></label><label>Colours, comma separated<input name="colors" defaultValue={product?.colors?.join(", ") || "Black"} /></label><label className="wide">Image URL or public path<input name="image" defaultValue={product?.images?.[0] || emptyProduct.image} /></label><label className="wide">Short description<input name="shortDescription" defaultValue={product?.shortDescription || ""} /></label><label className="wide">Description<textarea name="description" defaultValue={product?.description || ""} /></label><fieldset className="wide"><legend>Collections</legend>{collections.map((collection) => <label className="admin-check" key={collection._id}><input type="checkbox" name="collections" value={collection._id} defaultChecked={product?.collections?.some((selected) => selected._id === collection._id)} />{collection.name}</label>)}</fieldset><label className="admin-check"><input name="featured" type="checkbox" defaultChecked={product?.featured} /> Featured</label></> : <><label className="wide">Description<textarea name="description" defaultValue={String(item?.description || "")} /></label><label className="wide">Image URL or public path<input name="image" defaultValue={String(item?.image || "")} /></label>{kind === "collection" && <label className="admin-check"><input name="featured" type="checkbox" defaultChecked={Boolean(item?.featured)} /> Featured</label>}</>}
    <label className="admin-check"><input name="active" type="checkbox" defaultChecked={item ? Boolean(item.active) : true} /> Active</label>{error && <p className="admin-alert wide">{error}</p>}<footer className="wide"><button type="button" className="admin-secondary" onClick={onClose}>Cancel</button><button className="admin-primary"><Save size={17} /> Save</button></footer>
  </form></section></div>;
}
