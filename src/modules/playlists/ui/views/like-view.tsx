import LikedVideosSection from "../sections/liked-videos-section";

export default function LikeView() {
  return (
    <div className="max-w-md mx-auto mb-10 px-4 pt-2.5 flex flex-col gap-y-6 ">
      <div>
        <h1 className="text-2xl font-bold">Like</h1>
        <p className="text-xs text-muted-foreground">Vidos you have liked</p>
      </div>
      <LikedVideosSection />
    </div>
  );
}
