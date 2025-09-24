import { VideoGetManyOutput } from "@/modules/videos/types";
import Link from "next/link";
import VideoThuumnail from "./video-thumbnail";
import { VideoInfo } from "./video-info";

type Props = {
  data: VideoGetManyOutput["items"][number];
  onRemove?: () => void;
};

export default function VideoGridCard({ data, onRemove }: Props) {
  return (
    <div className="flex flex-col gap-2 w-full group">
      <Link href={`/videos/${data.id}`}>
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
