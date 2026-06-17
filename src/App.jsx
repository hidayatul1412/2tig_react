import Sidebar from "./layouts/Sidebar";
import Header from "./layouts/Header";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";
import NotFound from "./pages/NotFound";
import { Route, Routes } from "react-router-dom";
import "./assets/tailwind.css";
import Products from "./pages/Product";
import ProductDetail from "./pages/ProductDetail"
import Daisyui from "./pages/Daisyui";

function App() {
  return (
    <div id="app-container" className="bg-gray-100 min-h-screen flex">
      <div id="layout-wrapper" className="flex flex-row flex-1">
        <Sidebar />
        <div id="main-content" className="flex-1 p-4">
          <Header />
          <Routes>
            <Route path="*" element={<NotFound />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="products" element={<Products/>}/>
            <Route path="/products/:id" element={<ProductDetail />} /> 
            <Route path="/daisyui" element={<Daisyui />} />
         </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
