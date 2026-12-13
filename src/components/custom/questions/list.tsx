"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";
import { Loading } from "@/components/custom/loading";
import { Button } from "@/components/ui/button";
import { useDebouncedValue } from "@/hooks/useDebounce";
import type { PreviewQuestion } from "@/lib/community-preview";
import { trpc } from "@/trpc/client";
import { QuestionCard, type QuestionSummary } from "./card";

const PAGE_SIZE = 9;
const MAX_LIMIT = 30;
const DEBOUNCE_TIME = 300;

export function QuestionsList({ preview }: { preview?: PreviewQuestion[] }) {
  const [search] = useQueryState("search");
  const [company] = useQueryState("company");
  const [role] = useQueryState("role");
  const [pageParam, setPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1)
  );
  const [size] = useQueryState("limit", parseAsInteger.withDefault(PAGE_SIZE));
  const [layout] = useQueryState("layout");
  const page = Math.max(1, pageParam);
  const limit = Math.min(MAX_LIMIT, Math.max(1, size));
  const debouncedSearch = useDebouncedValue(search, DEBOUNCE_TIME);
  const {
    data: api,
    isLoading,
    isError,
    refetch,
  } = trpc.questions.get.useQuery(
    { search: debouncedSearch, company, role, page, limit },
    { enabled: !preview }
  );

  let results: { data: QuestionSummary[]; total: number } | undefined = api;
  if (preview) {
    const query = search?.trim().toLowerCase() ?? "";
    const filtered = preview.filter(
      (q) =>
        (!company || company === q.companyName) &&
        (!role || role === q.focus) &&
        q.title.toLowerCase().includes(query)
    );
    results = {
      total: filtered.length,
      data: filtered.slice((page - 1) * limit, page * limit),
    };
  }
  if (!preview && isLoading) {
    return <Loading />;
  }
  if (!results || (!preview && isError)) {
    return (
      <div className="py-16 text-center text-muted-foreground">
        Could not load questions.{" "}
        <Button onClick={() => refetch()} variant="link">
          Try again
        </Button>
      </div>
    );
  }
  if (!results.data.length) {
    return (
      <div className="py-16 text-center text-muted-foreground">
        No questions found.{" "}
        <Button asChild variant="link">
          <Link href="/questions">Clear filters</Link>
        </Button>
      </div>
    );
  }

  const pages = Math.ceil(results.total / limit);
  const list = layout === "flex";
  return (
    <>
      <div
        className={`grid gap-4 ${list ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}
      >
        {results.data.map((question) => (
          <QuestionCard key={question.id} list={list} question={question} />
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {(page - 1) * limit + 1}–{(page - 1) * limit + results.data.length} of{" "}
          {results.total} questions
        </p>
        {pages > 1 && (
          <nav
            aria-label="Pagination"
            className="flex flex-wrap items-center gap-1"
          >
            <Button
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => setPage(page - 1, { scroll: true })}
              variant="ghost"
            >
              <ChevronLeft />
              <span className="hidden sm:inline">Previous</span>
            </Button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Button
                aria-current={page === n ? "page" : undefined}
                key={n}
                onClick={() => setPage(n, { scroll: true })}
                size="icon"
                variant={page === n ? "default" : "ghost"}
              >
                {n}
              </Button>
            ))}
            <Button
              aria-label="Next page"
              disabled={page === pages}
              onClick={() => setPage(page + 1, { scroll: true })}
              variant="ghost"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight />
            </Button>
          </nav>
        )}
      </div>
    </>
  );
}
