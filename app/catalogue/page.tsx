import Header from "../../component/layout/head";
import Footer from "../../component/layout/footer";
import CatalogueView from "../../component/catalogue/CatalogueView";

export default function CataloguePage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans text-neutral-900">
      <Header />
      <main className="flex-1 w-full">
        <CatalogueView />
      </main>
      <Footer />
    </div>
  );
}
