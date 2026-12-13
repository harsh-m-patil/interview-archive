import { LoaderCircle } from "lucide-react";
export function Loading() {
  return (
    <output className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
      <LoaderCircle className="animate-spin" size={18} />
      Loading…
    </output>
  );
}
