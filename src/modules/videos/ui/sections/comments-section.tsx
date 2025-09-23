"use client";

import CommentForm from "@/modules/comments/ui/components/comment-form";
import CommentItem from "@/modules/comments/ui/components/comment-item";
import { trpc } from "@/trpc/client";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
type Props = {
  videoId: string;
};

export default function CommentsSection({ videoId }: Props) {
  return (
    <ErrorBoundary fallback={<p>ERROR</p>}>
      <Suspense fallback={<p>LOADING...</p>}>
        <CommentsSectionSuspense videoId={videoId} />
      </Suspense>
    </ErrorBoundary>
  );
}
function CommentsSectionSuspense({ videoId }: Props) {
  const [comments] = trpc.comments.getMany.useSuspenseQuery({
    videoId: videoId,
  });

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-6">
        <h2>{comments.length} Comments</h2>
        <CommentForm videoId={videoId} />
        <div className="flex flex-col gap-4 mt-2">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>
      </div>
    </div>
  );
}
