import { Outlet } from "react-router-dom";

import Navbar from "../components/website/layout/Navbar";
import Footer from "../components/website/layout/Footer";

const WebsiteLayout = () => (
    <>
        <a className="skip-link" href="#content">Skip to content</a>
        <Navbar />
        <main id="content">
            <Outlet />
        </main>
        <Footer />
    </>
);

export default WebsiteLayout;
