"use client";

import { SearchIcon } from "lucide-react";
import { parseAsString, useQueryStates } from "nuqs";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export function SearchInput() {
  const [{ search }, setSearch] = useQueryStates({
    search: parseAsString,
    page: parseAsString,
  });

  return (
    <InputGroup className="h-11 bg-card">
      <InputGroupInput
        aria-label="Search questions"
        maxLength={200}
        onChange={(event) =>
          setSearch({ search: event.target.value || null, page: null })
        }
        placeholder="Search questions…"
        type="search"
        value={search || ""}
      />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  );
}
