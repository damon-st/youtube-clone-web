import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { UserGetOneOutput } from "@/modules/users/types";
import { useAuth } from "@clerk/nextjs";
import { Edit2Icon } from "lucide-react";
import { BannerUploadModal } from "./banner-upload-modal";
import { useState } from "react";

type Props = {
  user: UserGetOneOutput;
};

export const UserPageBannerSkeleton = () => {
  return <Skeleton className="w-full max-h-[200px] h-[15vh] md:h-[25vh]" />;
};

export default function UserPageBanner({ user }: Props) {
  const { userId } = useAuth();

  const [isBannerUploadModalOpen, setIsBannerUploadModalOpen] = useState(false);

  const handleClick = () => {
    setIsBannerUploadModalOpen(true);
  };
  return (
    <>
      <BannerUploadModal
        userId={user.id}
        open={isBannerUploadModalOpen}
        onOpenChange={setIsBannerUploadModalOpen}
      />
      <div className="relative group">
        <div
          className={cn(
            "w-full max-h-[200px] h-[15vh] md:h-[25vh] bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl",
            user.bannerUrl ? "bg-cover bg-center" : "bg-gray-100"
          )}
          style={{
            backgroundImage: user.bannerUrl
              ? `url(${user.bannerUrl})`
              : undefined,
          }}
        >
          {user.clerkId === userId && (
            <Button
              onClick={handleClick}
              type="button"
              size={"icon"}
              className="absolute top-4 right-4 rounded-full bg-black/50 hover:bg-black/50 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <Edit2Icon className="text-white size-4" />
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
