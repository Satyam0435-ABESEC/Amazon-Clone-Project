import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import ProductGrid from "./components/ProductGrid";
import DealProducts from "./components/DealProducts";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#eaeded] min-h-screen">

      <Navbar />
      <HeroCarousel />

      <ProductGrid />

      <DealProducts />

      <Footer />

    </div>
  );
}

export default App;