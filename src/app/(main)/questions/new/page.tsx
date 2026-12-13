import { PostQuestionForm } from "@/components/custom/questions/new-form";

export default function Page() {
  return <PostQuestionForm available={Boolean(process.env.DATABASE_URL)} />;
}
