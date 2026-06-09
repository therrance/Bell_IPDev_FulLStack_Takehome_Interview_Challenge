import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { fetchStoreName } from "./api/store";
import { Layout } from "./components/Layout";
import { CatalogPage } from "./pages/CatalogPage";
import { WishlistPage } from "./pages/WishlistPage";
import { WishlistProvider } from "./hooks/WishlistProvider";
import { FeedbackProvider } from "./hooks/FeedbackProvider";

function App() {
  const [storeName, setStoreName] = useState("");

  useEffect(() => {
    fetchStoreName()
      .then((data) => setStoreName(data.name))
      .catch((err) => console.error("Failed to fetch store name:", err));
  }, []);

  return (
    <FeedbackProvider>
      <WishlistProvider>
        <BrowserRouter>
          <Layout storeName={storeName}>
            <Routes>
              <Route path="/" element={<CatalogPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </WishlistProvider>
    </FeedbackProvider>
  );
}

export default App;
