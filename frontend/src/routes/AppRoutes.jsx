import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import WebsiteLayout from "../layouts/WebsiteLayout";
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
import ProtectedRoute from "./ProtectedRoute";
import Loading from "../components/common/Loading";
import ScrollToTop from "./ScrollToTop";

// Admin screens are downloaded only when someone opens them
const AdminLayout = lazy(() => import("../layouts/AdminLayout"));
const Login = lazy(() => import("../pages/admin/login/Login"));
const ForgotPassword = lazy(() => import("../pages/admin/login/ForgotPassword"));
const Dashboard = lazy(() => import("../pages/admin/dashboard/Dashboard"));
const Products = lazy(() => import("../pages/admin/products/Products"));
const AddProduct = lazy(() => import("../pages/admin/products/AddProduct"));
const EditProduct = lazy(() => import("../pages/admin/products/EditProduct"));
const ProductDetails = lazy(() => import("../pages/admin/products/ProductDetails"));
const AdminDownloads = lazy(() => import("../pages/admin/downloads/Downloads"));
const AddDownload = lazy(() => import("../pages/admin/downloads/AddDownload"));
const EditDownload = lazy(() => import("../pages/admin/downloads/EditDownload"));
const AdminTechnology = lazy(() => import("../pages/admin/technology/Technology"));
const Enquiries = lazy(() => import("../pages/admin/enquiries/Enquiries"));
const Admins = lazy(() => import("../pages/admin/admins/Admins"));
const Devices = lazy(() => import("../pages/admin/iot/Devices"));
const Users = lazy(() => import("../pages/admin/iot/Users"));
const Settings = lazy(() => import("../pages/admin/settings/Settings"));

const AppRoutes = () => {
    return (
        <>
            <ScrollToTop />
            <Suspense fallback={<Loading />}>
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
                    <Route path="logs" element={<Navigate to="/admin/devices" replace />} />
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
            </Suspense>
        </>
    );
};

export default AppRoutes;
