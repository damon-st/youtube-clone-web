import UserAvatar from "@/components/global/user-avatar";
import { CommentsGetManyOutput } from "@/modules/comments/types";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";

type Props = {
  comment: CommentsGetManyOutput[number];
};

export default function CommentItem({ comment }: Props) {
  return (
    <div>
      <div className="flex gap-4">
        <Link href={`/users/${comment.userId}`}>
          <UserAvatar
            size={"lg"}
            imageUrl={comment.user.imageUrl}
            name={comment.user.name}
          />
        </Link>
        <div className="flex flex-col min-w-0">
          <Link href={`/users/${comment.userId}`}>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="font-medium text-sm pb-0.5 hover:underline">
                {comment.user.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatDistanceToNow(comment.updatedAt, { addSuffix: true })}
              </span>
            </div>
          </Link>
          <p className="text-sm">{comment.value}</p>
        </div>
      </div>
    </div>
  );
}
