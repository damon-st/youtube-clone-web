import { PlaylistHeaderSection } from "../sections/playlist-header-section";
import VideosViewSection from "../sections/videos-view-section";

type Props = {
  playlistId: string;
};

export default function VideosView({ playlistId }: Props) {
  return (
    <div className="max-w-md mx-auto mb-10 px-4 pt-2.5 flex flex-col gap-y-6 ">
      <PlaylistHeaderSection playlistId={playlistId} />
      <VideosViewSection playlistId={playlistId} />
    </div>
  );
}
