import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import "@fontsource-variable/manrope";
/* Order matters: base first, then components, then pages */
import "./styles/site/base.css";
import "./styles/site/components.css";
import "./styles/site/layout.css";
import "./styles/site/pages.css";

import App from "./App";
import { CompanyProvider } from "./context/CompanyContext";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <HelmetProvider>
            <CompanyProvider>
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </CompanyProvider>
        </HelmetProvider>
    </React.StrictMode>
);
