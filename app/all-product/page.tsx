import CartSidebar from "@/components/layout/CartSidebar";
import Catalog from "@/components/catalog/Catalog";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function AllProductPage() {
  return (
    <>
      <Header />
      <Catalog />
      <Footer />
      <CartSidebar />
    </>
  );
}
