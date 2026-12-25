import { useEffect, useRef, useState } from "react";

// Gently fades content in as it is scrolled into view.
function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
    const ref = useRef(null);
    const [shown, setShown] = useState(() => !("IntersectionObserver" in window));

    useEffect(() => {
        if (shown) return undefined;
        const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setShown(true), {
            rootMargin: "0px 0px -40px 0px",
        });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [shown]);

    return (
        <Tag ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </Tag>
    );
}

export default Reveal;
