import Footer from "../components/layout/Footer";
import ShoppingList from "../components/ShoppingList";
import "../styles/Layout.css";
import type { CartItem } from "../types/index.tsx";

function HomePage({ addToCart }: { addToCart: (item: CartItem) => void }) {
  return (
    <div>
      <div className="lmj-layout-inner">
        <ShoppingList addToCart={addToCart} />
      </div>
      <Footer />
    </div>
  );
}

export default HomePage;
