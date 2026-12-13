import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>
          Real questions.
          <br />
          Better{" "}
          <span className="relative">
            prep.
            <svg
              aria-hidden="true"
              className="-left-[3%] absolute top-[94%] w-[108%] fill-brand"
              viewBox="0 0 220 23"
            >
              <path d="M3 14Q88 -6 212 5Q222 7 217 11Q141 6 76 14Q131 10 179 16Q185 18 182 21Q127 15 36 22Q30 21 31 18L4 20Q-2 17 3 14Z" />
            </svg>
          </span>
        </h1>
        <p className="mt-8 max-w-[29rem] text-lg text-muted-foreground leading-relaxed sm:text-xl">
          Explore real interview questions, practice your answers, and share
          what you’ve been asked.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild className="press" size="lg">
            <Link href="/questions">
              Browse questions <ArrowRight className="size-5" />
            </Link>
          </Button>
          <Button asChild className="press bg-card" size="lg" variant="outline">
            <Link href="/questions/new">
              <Plus className="size-5" />
              Share a question
            </Link>
          </Button>
        </div>
      </div>
      <Image
        alt=""
        className="hero-art"
        height={450}
        priority
        src="/archive.svg"
        width={560}
      />
    </section>
  );
}
