import { VideoGetManyOutput } from "@/modules/videos/types";
import Link from "next/link";
import VideoThuumnail, { VideoThuumnailSkelton } from "./video-thumbnail";
import { VideoInfo, VideoInfoSkeleton } from "./video-info";

type Props = {
  data: VideoGetManyOutput["items"][number];
  onRemove?: () => void;
};
export const VideoGridCardSkeleton = () => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <VideoThuumnailSkelton />
      <VideoInfoSkeleton />
    </div>
  );
};

export default function VideoGridCard({ data, onRemove }: Props) {
  return (
    <div className="flex flex-col gap-2 w-full group">
      <Link prefetch href={`/videos/${data.id}`}>
        <VideoThuumnail
          imageUrl={data.thumbnailUrl}
          previewUrl={data.previewUrl}
          title={data.title}
          duration={data.duration}
        />
      </Link>
      <VideoInfo data={data} onRemove={onRemove} />
    </div>
  );
}
