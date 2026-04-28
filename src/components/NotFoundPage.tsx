import { Link } from "react-router-dom";
import SEO from "./SEO";

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" path="/404" />
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-lg">
          <div className="text-8xl font-black text-gray-800 mb-4">404</div>
          <h1 className="text-3xl font-black mb-4 uppercase">PAGE NOT FOUND</h1>
          <p className="text-gray-500 mb-8">
            The page you're looking for doesn't exist or has been moved. 
            Let's get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/" 
              className="bg-neon-cyan text-black px-8 py-4 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all"
            >
              RETURN HOME
            </Link>
            <a 
              href="/#contact"
              className="glass-card px-8 py-4 rounded-xl font-bold hover:border-white/30 transition-all"
            >
              CONTACT US
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
