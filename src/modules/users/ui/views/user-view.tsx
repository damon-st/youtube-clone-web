import UserSection from "../sections/user-section";
import VideosSection from "../sections/video-section";

type Props = {
  userId: string;
};

export default function UserView({ userId }: Props) {
  return (
    <div className="flex flex-col max-w-[1300px] px-4 pt-2.5 mx-auto mb-10 gap-y-6">
      <UserSection userId={userId} />
      <VideosSection userId={userId} />
    </div>
  );
}
