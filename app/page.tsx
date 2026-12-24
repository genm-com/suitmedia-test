import { Suspense } from "react";
import IdeasPage from "@/components/IdeasPage";

export default function Home() {
  return (
    <Suspense fallback={null}>
      <IdeasPage />
    </Suspense>
  );
}
