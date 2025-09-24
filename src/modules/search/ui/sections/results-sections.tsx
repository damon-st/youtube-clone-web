"use client";

import { InfiniteScroll } from "@/components/global/infinite-scroll";
import { DEFAULT_LIMIT } from "@/constants";
import { useIsMobile } from "@/hooks/use-mobile";
import VideoGridCard from "@/modules/videos/ui/components/video-grid-card";
import { VideoRowCard } from "@/modules/videos/ui/components/video-row-card";
import { trpc } from "@/trpc/client";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

interface ResultsSectionsProps {
  query?: string;
  categoryId?: string;
}

export const ResultsSections = (params: ResultsSectionsProps) => {
  return (
    <ErrorBoundary fallback={<p>ERROR</p>}>
      <Suspense fallback={<p>LOADING....</p>}>
        <ResultsSectionsSuspense {...params} />
      </Suspense>
    </ErrorBoundary>
  );
};

const ResultsSectionsSuspense = ({
  categoryId,
  query,
}: ResultsSectionsProps) => {
  const isMobile = useIsMobile();
  const [results, resultQuery] = trpc.search.getMany.useSuspenseInfiniteQuery(
    {
      limit: DEFAULT_LIMIT,
      query,
      categoryId,
    },
    {
      getNextPageParam: (lastPAge) => lastPAge.nextCursor,
    }
  );
  return (
    <>
      {isMobile ? (
        <div className="flex flex-col gap-4 gap-y-10">
          {results.pages
            .flatMap((e) => e.items)
            .map((video) => (
              <VideoGridCard data={video} key={video.id} />
            ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4 gap-y-10">
          {results.pages
            .flatMap((e) => e.items)
            .map((video) => (
              <VideoRowCard data={video} key={video.id} />
            ))}
        </div>
      )}
      <InfiniteScroll
        isFetchingNextPage={resultQuery.isFetchingNextPage}
        hasNextPage={resultQuery.hasNextPage}
        fetchNextPage={resultQuery.fetchNextPage}
      />
    </>
  );
};
