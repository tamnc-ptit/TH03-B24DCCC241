import React from "react";
import AppRoutes from "./routes/AppRoutes";
import ProductProvider from "./context/ProductProvider";
import Header from "./components/Header";

export default function App() {
  return (
    <ProductProvider>
      <Header />
      <AppRoutes />
    </ProductProvider>
  );
}


