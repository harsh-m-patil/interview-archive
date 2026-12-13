"use client";

import { Loading } from "@/components/custom/loading";
import {
  QuestionCard,
  type QuestionSummary,
} from "@/components/custom/questions/card";
import { trpc } from "@/trpc/client";

export function ArchiveHighlights({
  preview,
  limit,
}: {
  preview?: QuestionSummary[];
  limit: number;
}) {
  const { data, isLoading, isError } = trpc.questions.get.useQuery(
    { page: 1, limit },
    { enabled: !preview }
  );
  const questions = preview ?? data?.data;
  if (isLoading) {
    return <Loading />;
  }
  if (!questions?.length) {
    return (
      <p className="text-muted-foreground">
        {isError
          ? "Could not load community questions."
          : "No questions have been shared yet."}
      </p>
    );
  }
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {questions.map((question) => (
        <QuestionCard key={question.id} list={false} question={question} />
      ))}
    </div>
  );
}
