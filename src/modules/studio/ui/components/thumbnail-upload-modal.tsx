"use client";

import { ResponsiveModal } from "@/components/global/responsive-modal";
import { UploadDropzone } from "@/lib/uploadthing";
import { trpc } from "@/trpc/client";

interface ThumbnailUploadModalProps {
  videoId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ThumbnailUploadModal = ({
  onOpenChange,
  open,
  videoId,
}: ThumbnailUploadModalProps) => {
  const utils = trpc.useUtils();

  const onUploadComplete = () => {
    utils.studio.getOne.invalidate({ id: videoId });
    utils.studio.getMany.invalidate();
    onOpenChange(false);
  };

  return (
    <ResponsiveModal
      title="Upload d thumbnail"
      open={open}
      onOpenChange={onOpenChange}
    >
      <UploadDropzone
        onClientUploadComplete={onUploadComplete}
        endpoint="thumbnailUploader"
        input={{ videoId }}
      />
    </ResponsiveModal>
  );
};
