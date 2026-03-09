import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "@/store/store.js"
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { Toaster } from '@/components/ui/sonner';
import { loadUser } from '@/store/authSlice';
import "./index.css";
import { setOnUnauthorized } from "@/lib/api";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <Toaster />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

// Basic handler: if backend tells us we're unauthorized, redirect to login and clear token
setOnUnauthorized(() => {
  try { localStorage.removeItem('token'); } catch (e) {}
  if (window?.location) window.location.href = '/login';
});

// If we have a token in localStorage, attempt to load the user profile into Redux
try {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) store.dispatch(loadUser());
} catch (e) {
  // ignore
}
