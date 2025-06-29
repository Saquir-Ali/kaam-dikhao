import { Suspense } from "react";
import MiniLoader from "../Common/MiniLoader";

export default function PreviewSection({ Component, data }) {
  // If Component is not yet loaded, show a loader instead of "Template not found"
  if (!Component) {
    return (
      <div className="flex justify-center items-center py-20">
        <MiniLoader /> {/* or fallback text */}
      </div>
    );
  }

  return (
    <Suspense fallback={<MiniLoader />}>
      <Component {...(data ? { data } : {})} />
    </Suspense>
  );
}