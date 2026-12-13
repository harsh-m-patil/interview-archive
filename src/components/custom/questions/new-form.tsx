"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { createQuestion } from "@/actions/questions";
import { CompanySelect } from "@/components/custom/questions/select/company";
import { RoleSelect } from "@/components/custom/questions/select/role";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function PostQuestionForm({ available }: { available: boolean }) {
  const [state, action, isPending] = useActionState(createQuestion, null);
  const router = useRouter();
  useEffect(() => {
    if (state?.status === "success") {
      router.push(`/questions/${state.data.id}`);
    }
  }, [router, state]);

  return (
    <form
      action={action}
      className="rounded-xl border bg-card p-5 shadow-sm sm:p-8"
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="title">Question</FieldLabel>
          <Input
            className="h-12"
            defaultValue={state?.prevState?.title ?? ""}
            id="title"
            name="title"
            placeholder="How would you design a URL shortener?"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="description">Details</FieldLabel>
          <Textarea
            className="min-h-36"
            defaultValue={state?.prevState?.description ?? ""}
            id="description"
            name="description"
            placeholder="Include any constraints, examples or follow-up questions."
            required
          />
        </Field>
        {available && (
          <div className="flex flex-wrap gap-4">
            <CompanySelect />
            <RoleSelect />
          </div>
        )}
        {!available && (
          <p className="text-muted-foreground text-sm">
            Posting is unavailable until the community database is connected.
          </p>
        )}
        {state?.status === "failed" && (
          <p className="text-destructive" role="alert">
            {state.message}{" "}
            <Link className="underline" href="/sign-in?from=share">
              Sign in
            </Link>
          </p>
        )}
        <Button
          className="press h-12 self-start"
          disabled={!available || isPending}
          size="lg"
          type="submit"
        >
          {isPending ? "Posting…" : "Post question"}
          <ArrowRight />
        </Button>
      </FieldGroup>
    </form>
  );
}
