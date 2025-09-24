"use client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/trpc/client";
import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { toast } from "sonner";

interface PlaylistHeaderSectionProps {
  playlistId: string;
}

export const PlaylistHeaderSection = ({
  playlistId,
}: PlaylistHeaderSectionProps) => {
  return (
    <ErrorBoundary fallback={<>ERROR</>}>
      <Suspense fallback={<PlaylistHeaderSectionSkeleton />}>
        <PlaylistHeaderSectionSuspense playlistId={playlistId} />
      </Suspense>
    </ErrorBoundary>
  );
};

const PlaylistHeaderSectionSkeleton = () => {
  return (
    <div className="flex flex-col gap-y-2">
      <Skeleton className="h-6 w-24" />
      <Skeleton className="h-4 w-32" />
    </div>
  );
};

export const PlaylistHeaderSectionSuspense = ({
  playlistId,
}: PlaylistHeaderSectionProps) => {
  const utils = trpc.useUtils();
  const router = useRouter();
  const [playlist] = trpc.playlist.getOne.useSuspenseQuery({ id: playlistId });
  const remove = trpc.playlist.remove.useMutation({
    onSuccess: () => {
      toast.success("Playlist removed");
      utils.playlist.getMany.invalidate();
      router.push(`/playlists`);
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  const handleRemove = () => {
    remove.mutate({ id: playlistId });
  };
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold">{playlist.name}</h1>
        <p className="text-xs text-muted-foreground">Custom playlist</p>
      </div>
      <Button
        disabled={remove.isPending}
        onClick={handleRemove}
        variant={"outline"}
        size={"icon"}
        className="rounded-full"
      >
        <Trash />
      </Button>
    </div>
  );
};
