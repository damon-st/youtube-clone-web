"use client";

import { InfiniteScroll } from "@/components/global/infinite-scroll";
import { DEFAULT_LIMIT } from "@/constants";
import { useIsMobile } from "@/hooks/use-mobile";
import VideoGridCard, {
  VideoGridCardSkeleton,
} from "@/modules/videos/ui/components/video-grid-card";
import {
  VideoRowCard,
  VideoRowCardSkeleton,
} from "@/modules/videos/ui/components/video-row-card";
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
      <Suspense
        key={`${params.query}-${params.categoryId}`}
        fallback={<ResultsSectionsSkeleton />}
      >
        <ResultsSectionsSuspense {...params} />
      </Suspense>
    </ErrorBoundary>
  );
};

const ResultsSectionsSkeleton = () => {
  return (
    <div>
      <div className="hidden flex-col gap-4 md:flex">
        {Array.from({ length: 5 }).map((_, index) => (
          <VideoRowCardSkeleton key={index} />
        ))}
      </div>
      <div className="flex flex-col gap-4 p-4 gap-y-10 pt-6 md:hidden">
        {Array.from({ length: 5 }).map((_, index) => (
          <VideoGridCardSkeleton key={index} />
        ))}
      </div>
    </div>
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
