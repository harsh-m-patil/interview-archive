import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Loading } from "@/components/custom/loading";

export default function QuestionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Link
        className="mb-7 inline-flex items-center gap-2 font-bold text-sm hover:underline"
        href="/questions"
      >
        <ArrowLeft size={17} />
        Question archive
      </Link>
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </main>
  );
}
