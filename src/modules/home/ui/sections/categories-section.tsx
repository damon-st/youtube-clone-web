"use client";

import { FilterCarousel } from "@/components/global/filter-carousel";
import { trpc } from "@/trpc/client";
import { useRouter } from "next/navigation";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

interface CategoriesSectionProps {
  categoryId?: string;
}

export default function CategoriesSection({
  categoryId,
}: CategoriesSectionProps) {
  return (
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
      <Suspense
        fallback={<FilterCarousel onSelect={() => {}} data={[]} isLoading />}
      >
        <CategoriesSectionSuspense categoryId={categoryId} />
      </Suspense>
    </ErrorBoundary>
  );
}

function CategoriesSectionSuspense({ categoryId }: CategoriesSectionProps) {
  const router = useRouter();
  const [categories] = trpc.categories.getMany.useSuspenseQuery();
  const data = categories.map(({ name, id }) => ({
    value: id,
    label: name,
  }));
  const handleSelect = (value: string | null) => {
    const url = new URL(window.location.href);
    if (value) {
      url.searchParams.set("categoryId", value);
    } else {
      url.searchParams.delete("categoryId");
    }
    router.push(url.toString());
  };
  return (
    <FilterCarousel onSelect={handleSelect} value={categoryId} data={data} />
  );
}
