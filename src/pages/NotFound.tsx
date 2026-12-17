import { Link } from "react-router-dom";
import SEOHead from "@/components/SEOHead";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <SEOHead
        title="Page Not Found | Dr. Erick Kaufman, MD"
        description="This page could not be found."
        noIndex
      />
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-foreground">404</h1>
        <p className="text-xl text-muted-foreground mb-4">Oops! Page not found</p>
        <Link to="/" className="text-primary underline hover:no-underline">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
