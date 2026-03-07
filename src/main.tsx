import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { router } from "./App.tsx";
import { RouterProvider } from "react-router-dom";

import { CartProvider } from "./contexts/cartcontext";
import { Toaster } from "react-hot-toast";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* quando eu coloco o cartprovider ele vai renderizar oque ta dentro dele que e oque ta em volta dele que sao as rotas */}
    <CartProvider>
      <Toaster position="top-center" reverseOrder={false} />
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>,
);
