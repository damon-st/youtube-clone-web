import { formatDuration } from "@/lib/utils";
import Image from "next/image";
import { THUMBNAIL_FALLBACK } from "@/modules/videos/constants";
import { Skeleton } from "@/components/ui/skeleton";

interface VideoThuumnailProps {
  imageUrl?: string | null;
  previewUrl?: string | null;
  title: string;
  duration: number;
}

export const VideoThuumnailSkelton = () => {
  return (
    <div className="relative w-full overflow-hidden transition-all group-hover:rounded-none rounded-xl aspect-video">
      <Skeleton className="size-full" />
    </div>
  );
};

export default function VideoThuumnail({
  imageUrl,
  title,
  previewUrl,
  duration,
}: VideoThuumnailProps) {
  return (
    <div className="relative group">
      {/* Thumbnail wraper */}
      <div className="relative w-full overflow-hidden rounded-xl aspect-video">
        <Image
          loading="lazy"
          src={imageUrl ?? THUMBNAIL_FALLBACK}
          alt={title}
          fill
          className="size-full object-cover group-hover:opacity-0"
        />
        <Image
          loading="lazy"
          src={previewUrl ?? THUMBNAIL_FALLBACK}
          alt={title}
          fill
          unoptimized={!!previewUrl}
          className="size-full object-cover opacity-0 group-hover:opacity-100"
        />
      </div>
      {/* Video duration box */}
      <div className="absolute bottom-2 right-2 px-1 py-0.5 rounded bg-black/80 text-white text-xs font-medium">
        {formatDuration(duration)}
      </div>
      {/* TODO: Add video duration vox */}
    </div>
  );
}
