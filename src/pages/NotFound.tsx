import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/Button";

export function NotFound() {
  useEffect(() => {
    document.title = "404 Page Not Found | DEVFOLIO";
  }, []);

  return (
    <main className="section-padding">
      <div className="container-shell max-w-xl text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#141D2E] text-[#63D6A5] border border-[#273449]">
          Error 404
        </span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-bold text-[#F1F5F9]">
          Page not found
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#A5B4C8]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Button to="/" variant="primary" size="lg">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}
