import { DEFAULT_LIMIT } from "@/constants";
import { trpc } from "@/trpc/client";
import { Loader2Icon } from "lucide-react";
import CommentItem from "./comment-item";
import { Button } from "@/components/ui/button";

type Props = {
  parentId: string;
  videoId: string;
};

export default function CommentReplies({ parentId, videoId }: Props) {
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    trpc.comments.getMany.useInfiniteQuery(
      {
        limit: DEFAULT_LIMIT,
        videoId,
        parentId,
      },
      {
        getNextPageParam: (lastPAGE) => lastPAGE.nextCursor,
      }
    );
  return (
    <div className="pl-14">
      <div className="flex flex-col gap-4 mt-2">
        {isLoading && (
          <div className="flex items-center justify-center">
            <Loader2Icon className="text-muted-foreground animate-spin size-6" />
          </div>
        )}
        {!isLoading &&
          data?.pages
            .flatMap((item) => item.items)
            .map((comment) => (
              <CommentItem key={comment.id} comment={comment} variant="reply" />
            ))}
      </div>
      {hasNextPage && (
        <Button
          variant={"tertiary"}
          size={"sm"}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? (
            <Loader2Icon className="animate-spin size-6" />
          ) : (
            "Show more replies"
          )}
        </Button>
      )}
    </div>
  );
}
