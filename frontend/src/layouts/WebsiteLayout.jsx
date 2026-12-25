import { Outlet } from "react-router-dom";

import Navbar from "../components/website/layout/Navbar";
import Footer from "../components/website/layout/Footer";

const WebsiteLayout = () => (
    <>
        <Navbar />
        <main>
            <Outlet />
        </main>
        <Footer />
    </>
);

export default WebsiteLayout;
