import CartSidebar from "@/components/layout/CartSidebar";
import ProductView from "@/components/catalog/ProductView";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <Header />
      <ProductView slug={slug} />
      <Footer />
      <CartSidebar />
    </>
  );
}
