import React from "react";
import AppRoutes from "./routes/AppRoutes";
import ProductProvider from "./context/ProductProvider";
import Header from "./components/Header";

export default function App() {
  return (
    <ProductProvider>
      <div className="p-4 bg-blue-500 text-white text-center">TAILWIND TEST</div>
      <Header />
      <AppRoutes />
    </ProductProvider>
  );
}
