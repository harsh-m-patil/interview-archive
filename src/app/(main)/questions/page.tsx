import { Plus } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Loading } from "@/components/custom/loading";
import { Library } from "@/components/custom/questions/library";
import { Button } from "@/components/ui/button";

export default async function Page() {
  const preview = process.env.DATABASE_URL
    ? undefined
    : (await import("@/lib/community-preview")).previewQuestions;
  return (
    <main className="shell py-8 md:py-11">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Interview questions</h1>
          <p className="mt-2 text-muted-foreground">
            Search real interview questions shared by the community.
          </p>
        </div>
        <Button asChild className="h-11 rounded-lg font-semibold" size="lg">
          <Link href="/questions/new">
            <Plus />
            Share a question
          </Link>
        </Button>
      </div>
      <Suspense fallback={<Loading />}>
        <Library preview={preview} />
      </Suspense>
    </main>
  );
}
