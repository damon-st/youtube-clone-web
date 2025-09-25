"use client";

import { ResponsiveModal } from "@/components/global/responsive-modal";
import { UploadDropzone } from "@/lib/uploadthing";
import { trpc } from "@/trpc/client";

interface BannerUploadModalProps {
  userId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const BannerUploadModal = ({
  onOpenChange,
  open,
  userId,
}: BannerUploadModalProps) => {
  const utils = trpc.useUtils();

  const onUploadComplete = () => {
    utils.users.getOne.invalidate({ id: userId });
    onOpenChange(false);
  };

  return (
    <ResponsiveModal
      title="Upload banner"
      open={open}
      onOpenChange={onOpenChange}
    >
      <UploadDropzone
        onClientUploadComplete={onUploadComplete}
        endpoint="bannerUpload"
      />
    </ResponsiveModal>
  );
};
