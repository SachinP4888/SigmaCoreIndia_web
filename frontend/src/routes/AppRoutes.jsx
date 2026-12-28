import { Routes, Route } from "react-router-dom";
import WebsiteLayout from "../layouts/WebsiteLayout";
import AdminLayout from "../layouts/AdminLayout";
import Home from "../pages/website/Home";
import Legal from "../pages/website/Legal";
import About from "../pages/website/About";
import ProductsPage from "../pages/website/Products";
import WebsiteProductDetails from "../pages/website/ProductDetails";
import Technology from "../pages/website/Technology";
import MobileApp from "../pages/website/MobileApp";
import Downloads from "../pages/website/Downloads";
import Support from "../pages/website/Support";
import Contact from "../pages/website/Contact";
import NotFound from "../pages/website/NotFound";
import Login from "../pages/admin/login/Login";
import ForgotPassword from "../pages/admin/login/ForgotPassword";
import Dashboard from "../pages/admin/dashboard/Dashboard";
import Products from "../pages/admin/products/Products";
import AddProduct from "../pages/admin/products/AddProduct";
import EditProduct from "../pages/admin/products/EditProduct";
import ProductDetails from "../pages/admin/products/ProductDetails";
import AdminDownloads from "../pages/admin/downloads/Downloads";
import AddDownload from "../pages/admin/downloads/AddDownload";
import EditDownload from "../pages/admin/downloads/EditDownload";
import AdminTechnology from "../pages/admin/technology/Technology";
import ProtectedRoute from "./ProtectedRoute";
import Enquiries from "../pages/admin/enquiries/Enquiries";
import Admins from "../pages/admin/admins/Admins";
import Devices from "../pages/admin/iot/Devices";
import Logs from "../pages/admin/iot/Logs";
import Users from "../pages/admin/iot/Users";
import Settings from "../pages/admin/settings/Settings";
import ScrollToTop from "./ScrollToTop";

const AppRoutes = () => {
    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<WebsiteLayout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="products" element={<ProductsPage />} />
                    <Route path="products/:slug" element={<WebsiteProductDetails />} />
                    <Route path="technology" element={<Technology />} />
                    <Route path="mobile-app" element={<MobileApp />} />
                    <Route path="downloads" element={<Downloads />} />
                    <Route path="support" element={<Support />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="privacy" element={<Legal page="privacy" />} />
                    <Route path="terms" element={<Legal page="terms" />} />
                    <Route path="*" element={<NotFound />} />
                </Route>

                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin/forgot-password" element={<ForgotPassword />} />

                <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
                    <Route index element={<Dashboard />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="devices" element={<Devices />} />
                    <Route path="logs" element={<Logs />} />
                    <Route path="users" element={<Users />} />
                    <Route path="products" element={<Products />} />
                    <Route path="products/add" element={<AddProduct />} />
                    <Route path="products/edit/:id" element={<EditProduct />} />
                    <Route path="products/:id" element={<ProductDetails />} />
                    <Route path="downloads" element={<AdminDownloads />} />
                    <Route path="downloads/add" element={<AddDownload />} />
                    <Route path="downloads/edit/:id" element={<EditDownload />} />
                    <Route path="technology" element={<AdminTechnology />} />
                    <Route path="enquiries" element={<Enquiries />} />
                    <Route path="admins" element={<Admins />} />
                    <Route path="settings" element={<Settings />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
