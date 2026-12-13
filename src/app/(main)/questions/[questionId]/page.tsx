import { notFound } from "next/navigation";
import { Streamdown } from "streamdown";
import { AiAnswer } from "@/components/custom/questions/answer/ai-answer";
import Answers from "@/components/custom/questions/answer/answers";
import { UserProfile } from "@/components/custom/user/profile";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type QuestionPageProps = {
  params: Promise<{
    questionId: string;
  }>;
};

export default async function QuestionPage({ params }: QuestionPageProps) {
  const { questionId } = await params;

  if (!process.env.DATABASE_URL) {
    const { previewQuestions } = await import("@/lib/community-preview");
    const sample = previewQuestions.find((item) => item.id === questionId);
    if (!sample) {
      return notFound();
    }
    return (
      <article className="rounded-xl border bg-card p-6 shadow-xs sm:p-9">
        <Badge variant="secondary">
          {sample.companyName ?? "Company unspecified"}
        </Badge>
        <h1 className="my-5 font-semibold text-3xl tracking-tight">
          {sample.title}
        </h1>
        <UserProfile
          className="border-0 px-0 text-muted-foreground text-sm"
          userImage={sample.postedByImage}
          userName={sample.postedBy}
        />
        <p className="my-6 whitespace-pre-line leading-relaxed">
          {sample.description}
        </p>
        <a
          className="font-semibold text-brand-ink underline"
          href={`https://interview-archive.vercel.app/questions/${sample.id}`}
        >
          View discussion in the public archive
        </a>
      </article>
    );
  }

  const { getQuestion } = await import("@/actions/questions");
  const { data: question, reason } = await getQuestion(questionId);

  if (reason === "NOT_FOUND") {
    return (
      <div className="flex h-96 items-center justify-center text-xl tracking-tighter md:text-3xl lg:text-4xl xl:text-5xl">
        404 Not Found
      </div>
    );
  }

  if (reason === "INTERNAL_SERVER_ERROR") {
    return (
      <div className="flex h-96 items-center justify-center text-xl tracking-tighter md:text-3xl lg:text-4xl xl:text-5xl">
        Something went wrong
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card px-2 py-6 shadow-sm sm:px-5">
      <div className="border-b pb-4">
        <div className="flex flex-col justify-between gap-4 px-4 py-2 md:flex-row md:items-center">
          <h1 className="font-semibold text-3xl tracking-tight md:text-4xl">
            {question.title}
          </h1>
          <UserProfile
            userImage={question.userImage || "/placeholder.png"}
            userName={question.userName}
          />
        </div>
        <Badge className="mb-2 ml-4 rounded-full px-4 py-1" variant="secondary">
          {question.company || "Company unspecified"}
        </Badge>
      </div>
      <div className="mb-2 px-4 py-3">
        <Streamdown className="max-w-5xl text-foreground/80">
          {question.description}
        </Streamdown>
      </div>
      <Tabs className="ml-2" defaultValue="answers">
        <TabsList>
          <TabsTrigger value="answers">Community answers</TabsTrigger>
          <TabsTrigger value="ai-answer">AI answer</TabsTrigger>
        </TabsList>
        <TabsContent value="answers">
          <Answers question={question} />
        </TabsContent>
        <TabsContent value="ai-answer">
          <AiAnswer
            aiAnswer={question.aiAnswer}
            description={question.description}
            questionId={questionId}
            title={question.title}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
