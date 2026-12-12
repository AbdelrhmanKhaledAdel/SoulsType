import { Suspense } from "react";
import PracticeClient from "./PracticeClient";
import Loader from "@/Components/Loader/Loader";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader />
        </div>
      }
    >
      <PracticeClient />
    </Suspense>
  );
}