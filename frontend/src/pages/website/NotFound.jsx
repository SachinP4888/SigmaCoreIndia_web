import { Link } from "react-router-dom";
import { Seo, PageHero } from "../../components/website/ui/Blocks";

function NotFound() {
    return (
        <>
            <Seo title="Page not found" description="This page does not exist." />
            <PageHero eyebrow="404" title="This page is switched off" text="The address may be wrong or the page has moved.">
                <Link to="/" className="button amber">Go home</Link>
                <Link to="/products" className="button glass">View products</Link>
            </PageHero>
        </>
    );
}

export default NotFound;
