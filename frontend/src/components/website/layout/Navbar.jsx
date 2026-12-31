import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { menu } from "../../../data/content";

function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setOpen(false), [pathname]);

    // Close the mobile menu with the Escape key
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <header className={`nav ${scrolled || open ? "solid" : ""}`}>
            <div className="wrap nav-row">
                <Link to="/" className="brand">
                    <img src="/logo/logo.png" alt="Sigma Core India" />
                </Link>
                <nav className={open ? "open" : ""} aria-label="Main">
                    {menu.map(([label, path]) => (
                        <NavLink key={path} to={path} end={path === "/"}>{label}</NavLink>
                    ))}
                    <Link to="/contact" className="menu-quote">Get a quote</Link>
                </nav>
                <Link to="/contact" className="button primary nav-cta">Get a quote <ArrowRight size={16} /></Link>
                <button type="button" className="nav-toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
                    {open ? <X /> : <Menu />}
                </button>
            </div>
        </header>
    );
}

export default Navbar;
