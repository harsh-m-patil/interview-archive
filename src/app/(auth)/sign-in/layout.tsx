import { Suspense } from "react";
import { Loading } from "@/components/custom/loading";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-[80svh] items-center justify-center px-5 py-12">
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </main>
  );
}
