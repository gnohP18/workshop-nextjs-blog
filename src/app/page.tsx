import { Suspense } from "react";
import HomeContent from "../components/HomeContent";

export default function Home() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div></div>}>
      <HomeContent />
    </Suspense>
  );
}
