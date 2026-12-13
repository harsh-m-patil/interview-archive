"use client";

import { SearchInput } from "@/components/custom/search-input";
import type { PreviewQuestion } from "@/lib/community-preview";

import { LayoutSelector } from "./layout-selector";
import { QuestionsList } from "./list";
import { QuestionsSelect } from "./select";
import { CompanySelect } from "./select/company";
import { RoleSelect } from "./select/role";

function options(names: (string | null)[]) {
  return [...new Set(names)]
    .filter((name): name is string => !!name)
    .sort()
    .map((name) => ({ id: name, name }));
}

export function Library({ preview }: { preview?: PreviewQuestion[] }) {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1 md:min-w-56">
          <SearchInput />
        </div>

        <div className="order-last grid w-full min-w-0 grid-cols-2 gap-2 md:order-none md:w-auto">
          {preview ? (
            <>
              <QuestionsSelect
                options={options(preview.map((q) => q.companyName))}
                title="Company"
              />
              <QuestionsSelect
                label="Role focus"
                options={options(preview.map((q) => q.focus))}
                title="Role"
              />
            </>
          ) : (
            <>
              <CompanySelect />
              <RoleSelect />
            </>
          )}
        </div>
        <LayoutSelector />
      </div>
      <QuestionsList preview={preview} />
      {preview && (
        <p className="mt-6 text-muted-foreground text-sm">
          Read-only sample from the{" "}
          <a
            className="underline"
            href="https://interview-archive.vercel.app/questions"
          >
            public archive
          </a>
          . Role focus is based on each question’s subject.
        </p>
      )}
    </>
  );
}
