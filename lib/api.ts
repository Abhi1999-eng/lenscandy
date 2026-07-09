export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export type Category = {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  active: boolean;
};

export type Collection = Category & { featured: boolean };

export type Product = {
  _id: string;
  name: string;
  slug: string;
  sku: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  images: string[];
  category: Category;
  collections: Collection[];
  frameShape: string;
  frameMaterial: string;
  colors: string[];
  featured: boolean;
  active: boolean;
};

export type Order = {
  _id: string;
  orderNumber: string;
  customer: { name: string; email: string; phone?: string };
  total: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

export async function api<T>(
  path: string,
  options: RequestInit = {},
  token?: string,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.message || "Request failed");
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
