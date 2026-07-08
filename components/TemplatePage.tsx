import fs from "node:fs";
import path from "node:path";

import CartSidebar from "./layout/CartSidebar";
import Footer from "./layout/Footer";
import Header from "./layout/Header";

type TemplatePageProps = {
  name: string;
};

export default function TemplatePage({ name }: TemplatePageProps) {
  const filePath = path.join(process.cwd(), "template-pages", `${name}.html`);
  const markup = fs.readFileSync(filePath, "utf8");

  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="pt-0">
            <Header />
            <div dangerouslySetInnerHTML={{ __html: markup }} />
            <Footer />
          </main>
        </div>
      </div>
      <CartSidebar />
    </>
  );
}
