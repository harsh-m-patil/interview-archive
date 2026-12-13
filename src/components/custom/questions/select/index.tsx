"use client";

import { useQueryState } from "nuqs";
import { FieldError } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Value = { id: string; name: string };
type QuestionSelectProps = {
  title: string;
  options?: Value[];
  label?: string;
  data?:
    | {
        status: "success";
        message: string;
        data: Value[];
      }
    | { status: "failed"; message: string }
    | undefined;
  status?: "pending" | "success" | "error";
};

export function QuestionsSelect({
  title,
  label = title,
  data,
  options,
  status = "success",
}: QuestionSelectProps) {
  const [, setPage] = useQueryState("page");
  const [value, setValue] = useQueryState(title.toLowerCase());

  let values: Value[] = options ?? [];

  if (data && data.status === "success") {
    values = data.data;
  }

  return (
    <>
      <Select
        disabled={status !== "success"}
        name={title.toLowerCase()}
        onValueChange={(val) => {
          setValue(val === "all" ? null : val);
          setPage(null);
        }}
        value={value || "all"}
      >
        <SelectTrigger
          aria-label={label}
          className="w-full min-w-0 bg-card shadow-xs data-[size=default]:h-11 md:w-40"
        >
          <SelectValue placeholder={`Select a ${title}`} />
        </SelectTrigger>
        <SelectContent className="w-full sm:max-w-xl">
          <SelectGroup>
            <SelectLabel>{title}</SelectLabel>
            <SelectItem value="all">{label}</SelectItem>
            {values.map((v) => (
              <SelectItem key={v.id} value={v.id}>
                {v.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {status === "error" ? (
        <FieldError
          errors={[
            { message: `Could not load ${title.toLowerCase()} options.` },
          ]}
        />
      ) : (
        data?.status === "failed" && (
          <FieldError errors={[{ message: data.message }]} />
        )
      )}
    </>
  );
}
