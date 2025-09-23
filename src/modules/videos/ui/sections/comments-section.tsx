"use client";

import { InfiniteScroll } from "@/components/global/infinite-scroll";
import { DEFAULT_LIMIT } from "@/constants";
import CommentForm from "@/modules/comments/ui/components/comment-form";
import CommentItem from "@/modules/comments/ui/components/comment-item";
import { trpc } from "@/trpc/client";
import { Loader2Icon } from "lucide-react";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
type Props = {
  videoId: string;
};

export default function CommentsSection({ videoId }: Props) {
  return (
    <ErrorBoundary fallback={<p>ERROR</p>}>
      <Suspense fallback={<CommentsSectionSekeleton />}>
        <CommentsSectionSuspense videoId={videoId} />
      </Suspense>
    </ErrorBoundary>
  );
}

const CommentsSectionSekeleton = () => {
  return (
    <div className="mt-6 flex justify-center items-center">
      <Loader2Icon className="animate-spin size-6" />
    </div>
  );
};

function CommentsSectionSuspense({ videoId }: Props) {
  const [comments, query] = trpc.comments.getMany.useSuspenseInfiniteQuery(
    {
      videoId: videoId,
      limit: DEFAULT_LIMIT,
    },
    {
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    }
  );

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-6">
        <h2 className="text-xl font-bold">
          {comments.pages?.[0]?.totalCount ?? 0} Comments
        </h2>
        <CommentForm videoId={videoId} />
        <div className="flex flex-col gap-4 mt-2">
          {comments.pages
            .flatMap((page) => page.items)
            .map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          <InfiniteScroll
            hasNextPage={query.hasNextPage}
            isFetchingNextPage={query.isFetchingNextPage}
            fetchNextPage={query.fetchNextPage}
          />
        </div>
      </div>
    </div>
  );
}
