import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import {
  VideoAssetCreatedWebhookEvent,
  VideoAssetErroredWebhookEvent,
  VideoAssetReadyWebhookEvent,
  VideoAssetTrackReadyWebhookEvent,
  VideoAssetDeletedWebhookEvent,
} from "@mux/mux-node/resources/webhooks";
import { headers } from "next/headers";
import { mux } from "@/lib/mux";
import { db } from "@/db";
import { videos } from "@/db/schema";
import { UTApi } from "uploadthing/server";

const SIGNING_SECRET = process.env.MUX_WEBHOOK_SECRET!;

type WebhookEvent =
  | VideoAssetCreatedWebhookEvent
  | VideoAssetErroredWebhookEvent
  | VideoAssetReadyWebhookEvent
  | VideoAssetTrackReadyWebhookEvent
  | VideoAssetDeletedWebhookEvent;

export const POST = async (req: NextRequest) => {
  try {
    if (!SIGNING_SECRET) {
      throw new Error("MUX_WEBHOOK_SECRET is not set");
    }
    const headersPayload = await headers();
    const muxSignature = headersPayload.get("mux-signature");
    if (!muxSignature) {
      return new Response("No signature found", { status: 401 });
    }
    const payload = await req.json();
    const body = JSON.stringify(payload);
    mux.webhooks.verifySignature(
      body,
      {
        "mux-signature": muxSignature,
      },
      SIGNING_SECRET
    );
    switch (payload.type as WebhookEvent["type"]) {
      case "video.asset.created":
        const data = payload.data as VideoAssetCreatedWebhookEvent["data"];
        if (!data.upload_id) {
          return new Response("No upload ID found", { status: 400 });
        }
        await db
          .update(videos)
          .set({
            muxAssetId: data.id,
            muxStatus: data.status,
          })
          .where(eq(videos.muxUploadId, data.upload_id));
        break;
      case "video.asset.ready":
        const videoReady = payload.data as VideoAssetReadyWebhookEvent["data"];
        const playbackId = videoReady.playback_ids?.[0]?.id;
        if (!playbackId) {
          return new Response("MISSING PLAYBACK ID", { status: 400 });
        }
        if (!videoReady.upload_id) {
          return new Response("MISSING UPLOAD ID", { status: 400 });
        }

        const tempThumbnailUrl = `https://image.mux.com/${playbackId}/thumbnail.jpg`;
        const tempPreviewUrl = `https://image.mux.com/${playbackId}/animated.gif`;

        const duration = videoReady.duration
          ? Math.round(videoReady.duration * 1000)
          : 0;

        const utapi = new UTApi();

        const [uploadThumbnail, uploadPreviewUrl] =
          await utapi.uploadFilesFromUrl([tempThumbnailUrl, tempPreviewUrl]);

        if (!uploadPreviewUrl || !uploadThumbnail) {
          return new Response("Failed to upload thumbnail or preview", {
            status: 500,
          });
        }

        const { key: thumbnailKey, ufsUrl: thumbnailUrl } =
          uploadThumbnail.data!;
        const { key: previewKey, ufsUrl: previewUrl } = uploadPreviewUrl.data!;

        await db
          .update(videos)
          .set({
            muxStatus: videoReady.status,
            muxPlaybackId: playbackId,
            muxAssetId: videoReady.id,
            thumbnailUrl,
            thumbnailKey,
            previewUrl,
            previewKey,
            duration,
          })
          .where(eq(videos.muxUploadId, videoReady.upload_id));
        break;

      case "video.asset.errored":
        const videoError =
          payload.data as VideoAssetErroredWebhookEvent["data"];
        if (!videoError.upload_id) {
          return new Response("MISSING UPLOAD ID", { status: 400 });
        }
        await db
          .update(videos)
          .set({
            muxStatus: videoError.status,
          })
          .where(eq(videos.muxUploadId, videoError.upload_id));
        break;
      case "video.asset.deleted":
        const videoDeleted =
          payload.data as VideoAssetDeletedWebhookEvent["data"];
        if (!videoDeleted.upload_id) {
          return new Response("MISSING UPLOAD ID", { status: 400 });
        }
        await db
          .delete(videos)
          .where(eq(videos.muxUploadId, videoDeleted.upload_id));
        break;
      case "video.asset.track.ready":
        const videoTrackReady =
          payload.data as VideoAssetTrackReadyWebhookEvent["data"] & {
            asset_id: string;
          };
        console.log("TRACK READY", videoTrackReady);

        const trackId = videoTrackReady.id;
        const assetdId = videoTrackReady.asset_id;
        const status = videoTrackReady.status;
        if (!assetdId) {
          return new Response("MISSING ASSET ID", { status: 400 });
        }
        await db
          .update(videos)
          .set({
            muxTrackId: trackId,
            muxTrackStatus: status,
          })
          .where(eq(videos.muxAssetId, assetdId));
        break;
      default:
        break;
    }
    return new NextResponse("Success recived", { status: 200 });
  } catch (e) {
    console.log("[ERROR_API_VIDEOS_WEBHOOK_POST]", e);
    return new NextResponse("Server Internal error", { status: 500 });
  }
};
