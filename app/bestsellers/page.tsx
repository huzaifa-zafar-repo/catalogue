import Header from "../../component/layout/head";
import Footer from "../../component/layout/footer";
import BestSellersView from "../../component/bestsellers/BestSellersView";

export default function BestSellersPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans text-neutral-900">
      <Header />
      <main className="flex-1 w-full">
        <BestSellersView />
      </main>
      <Footer />
    </div>
  );
}
