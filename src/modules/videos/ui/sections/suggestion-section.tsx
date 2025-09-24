"use client";

import { DEFAULT_LIMIT } from "@/constants";
import { trpc } from "@/trpc/client";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import {
  VideoRowCard,
  VideoRowCardSkeleton,
} from "../components/video-row-card";
import VideoGridCard, {
  VideoGridCardSkeleton,
} from "../components/video-grid-card";
import { InfiniteScroll } from "@/components/global/infinite-scroll";

type Props = {
  videoId: string;
  isManual?: boolean;
};

export default function SuggetionsSection({ videoId, isManual }: Props) {
  return (
    <ErrorBoundary fallback={<div>Error</div>}>
      <Suspense fallback={<SuggetionsSectionSkeleton />}>
        <SuggetionsSectionSuspense isManual={isManual} videoId={videoId} />
      </Suspense>
    </ErrorBoundary>
  );
}

const SuggetionsSectionSkeleton = () => {
  return (
    <>
      <div className="hidden md:block space-y-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <VideoRowCardSkeleton key={index} size={"compact"} />
        ))}
      </div>
      <div className="block md:hidden space-y-10">
        {Array.from({ length: 6 }).map((_, index) => (
          <VideoGridCardSkeleton key={index} />
        ))}
      </div>
    </>
  );
};

const SuggetionsSectionSuspense = ({ videoId, isManual }: Props) => {
  const [suggestions, query] =
    trpc.suggestions.getMany.useSuspenseInfiniteQuery(
      {
        limit: DEFAULT_LIMIT,
        videoId,
      },
      {
        getNextPageParam: (nextPage) => nextPage.nextCursor,
      }
    );
  return (
    <>
      <div className="hidden md:block space-y-3">
        {suggestions.pages
          .flatMap((video) => video.items)
          .map((video) => (
            <VideoRowCard data={video} key={video.id} size={"compact"} />
          ))}
      </div>
      <div className="block md:hidden space-y-10">
        {suggestions.pages
          .flatMap((video) => video.items)
          .map((video) => (
            <VideoGridCard data={video} key={video.id} />
          ))}
      </div>
      <InfiniteScroll
        isManual={isManual}
        hasNextPage={query.hasNextPage}
        fetchNextPage={query.fetchNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
      />
    </>
  );
};
