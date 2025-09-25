"use client";
import { trpc } from "@/trpc/client";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import UserPageBanner, {
  UserPageBannerSkeleton,
} from "../components/user-page-banner";
import UserPageInfo, {
  UserPageInfoSkeleton,
} from "../components/user-page-info";
import { Separator } from "@/components/ui/separator";

type Props = {
  userId: string;
};

export default function UserSection({ userId }: Props) {
  return (
    <ErrorBoundary fallback={<p>ERROR</p>}>
      <Suspense fallback={<UserSectionSkeleton />}>
        <UserSectionSuspense userId={userId} />
      </Suspense>
    </ErrorBoundary>
  );
}

const UserSectionSkeleton = () => {
  return (
    <div className="flex flex-col ">
      <UserPageBannerSkeleton />
      <UserPageInfoSkeleton />
      <Separator />
    </div>
  );
};

const UserSectionSuspense = ({ userId }: Props) => {
  const [user] = trpc.users.getOne.useSuspenseQuery({ id: userId });
  return (
    <div className="flex flex-col ">
      <UserPageBanner user={user} />
      <UserPageInfo user={user} />
      <Separator />
    </div>
  );
};
