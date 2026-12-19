import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./pages/Products";
import Bag from "./pages/Bag";
import Coupons from "./pages/Coupons";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Account from "./pages/Account";
import BagToast from "./components/BagToast";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/bag" element={<Bag />} />
        <Route path="/coupons" element={<Coupons />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/account" element={<Account />} />
      </Routes>
      <BagToast />
    </BrowserRouter>
  );
}

export default App;
