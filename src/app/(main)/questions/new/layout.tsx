import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Loading } from "@/components/custom/loading";

export default function CreateQuestionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <Link
        className="mb-7 inline-flex items-center gap-2 font-bold text-sm hover:underline"
        href="/questions"
      >
        <ArrowLeft size={17} />
        Question archive
      </Link>
      <h1 className="page-title">Share a question</h1>
      <p className="mt-3 mb-7 text-lg text-muted-foreground">
        What were you asked in your interview?
      </p>
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </main>
  );
}
