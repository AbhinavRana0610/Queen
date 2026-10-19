import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center pt-28 pb-16">
      <div className="container-wide text-center max-w-xl">
        <SectionLabel>Page Not Found</SectionLabel>
        <h1 className="heading-xl mt-4 mb-6">404</h1>
        <p className="text-charcoal/70 text-base sm:text-lg mb-8 leading-relaxed">
          The page or project you are searching for has been relocated or no longer exists in our archive.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-charcoal text-ivory text-xs uppercase tracking-widest px-8 py-4 hover:bg-bronze transition-colors rounded-full"
          >
            Return to Homepage
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 border border-charcoal/30 text-charcoal text-xs uppercase tracking-widest px-8 py-4 hover:border-charcoal transition-colors rounded-full"
          >
            Explore Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
