import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/about.html", destination: "/about", permanent: false },
      { source: "/all-product.html", destination: "/all-product", permanent: false },
      {
        source: "/all-product-list.html",
        destination: "/all-product-list",
        permanent: false,
      },
      { source: "/blog.html", destination: "/blog", permanent: false },
      { source: "/blog-details.html", destination: "/blog-details", permanent: false },
      { source: "/cart.html", destination: "/cart", permanent: false },
      { source: "/checkout.html", destination: "/checkout", permanent: false },
      { source: "/contact.html", destination: "/contact", permanent: false },
      { source: "/faq.html", destination: "/faq", permanent: false },
      {
        source: "/product-details.html",
        destination: "/product-details",
        permanent: false,
      },
      { source: "/wishlist.html", destination: "/wishlist", permanent: false },
    ];
  },
};

export default nextConfig;
