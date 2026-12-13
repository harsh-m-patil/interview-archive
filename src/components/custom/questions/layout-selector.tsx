"use client";
import { Grid, List } from "lucide-react";
import { useQueryState } from "nuqs";
import { Button } from "@/components/ui/button";

export function LayoutSelector() {
  const [layout, setLayout] = useQueryState("layout", { defaultValue: "grid" });
  return (
    <div className="flex rounded-lg border bg-card p-1 shadow-xs">
      <Button
        aria-label="Grid view"
        aria-pressed={layout === "grid"}
        className="size-[34px]"
        onClick={() => setLayout("grid")}
        size="icon"
        variant={layout === "grid" ? "secondary" : "ghost"}
      >
        <Grid />
      </Button>
      <Button
        aria-label="List view"
        aria-pressed={layout === "flex"}
        className="size-[34px]"
        onClick={() => setLayout("flex")}
        size="icon"
        variant={layout === "flex" ? "secondary" : "ghost"}
      >
        <List />
      </Button>
    </div>
  );
}
