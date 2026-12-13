import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ArchiveHighlights } from "@/components/custom/landing/archive-highlights";
import { Hero } from "@/components/custom/landing/hero";

const HIGHLIGHTS = 3;

export default async function Home() {
  const preview = process.env.DATABASE_URL
    ? undefined
    : (await import("@/lib/community-preview")).previewQuestions.slice(
        0,
        HIGHLIGHTS
      );
  return (
    <main className="shell pb-16">
      <Hero />
      <section className="border-t pt-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-2xl tracking-tight sm:text-[28px]">
            From the archive
          </h2>
          <Link
            className="flex items-center gap-2 font-medium text-sm hover:underline sm:text-base"
            href="/questions"
          >
            View all questions <ArrowRight size={18} />
          </Link>
        </div>
        <ArchiveHighlights limit={HIGHLIGHTS} preview={preview} />
      </section>
    </main>
  );
}
