import { ArrowRight, Building2 } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Question } from "@/db/schema/questions";

export type QuestionSummary = Pick<
  Question,
  "id" | "title" | "description" | "postedBy"
> & {
  companyName: string | null;
  postedByImage: string | null;
};

export function QuestionCard({
  question,
  list,
}: {
  question: QuestionSummary;
  list: boolean;
}) {
  const { postedBy, postedByImage, companyName, title, description, id } =
    question;
  return (
    <Link className="group min-w-0 rounded-xl" href={`/questions/${id}`}>
      <Card
        className={`h-full gap-4 py-5 shadow-xs transition-[box-shadow,border-color] group-hover:border-foreground/30 group-hover:shadow-md ${list ? "md:flex-row md:items-center" : ""}`}
      >
        <CardContent className="min-w-0 flex-1 px-5">
          <Badge
            className="mb-3 max-w-full gap-1.5 rounded-md bg-muted font-medium text-muted-foreground"
            variant="secondary"
          >
            <Building2 />
            <span className="truncate">
              {companyName || "Company unspecified"}
            </span>
          </Badge>
          <h2 className="mb-2 line-clamp-2 font-semibold text-[19px] leading-snug tracking-tight">
            {title}
          </h2>
          <p className="line-clamp-2 text-[15px] text-muted-foreground leading-relaxed">
            {description}
          </p>
        </CardContent>
        <CardFooter
          className={`min-w-0 justify-between gap-4 border-t px-5 pt-4 text-sm ${list ? "md:w-76 md:border-0 md:pt-0" : ""}`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <Avatar className="size-7">
              <AvatarImage
                alt=""
                referrerPolicy="no-referrer"
                src={postedByImage ?? undefined}
              />
              <AvatarFallback className="bg-secondary font-semibold text-xs">
                {postedBy?.charAt(0) || "?"}
              </AvatarFallback>
            </Avatar>
            <span className="truncate text-muted-foreground">
              {postedBy || "Deleted user"}
            </span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-brand-ink">
            Details <ArrowRight size={15} />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
