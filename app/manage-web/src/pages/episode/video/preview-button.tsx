import { useVideoPreview } from "@app/manage-web/hooks/episode/use-video-preview";
import { Button, Modal } from "@heroui/react";
import type { VideoPreviewReq } from "@lib/common/dto/video.schema";
import { useState } from "react";

export function PreviewButton({ id }: { id: number }) {
  const { fetchPreview } = useVideoPreview();
  const [src, setSrc] = useState<string | null>(null);

  const handlePreviewVideo = async (req: VideoPreviewReq) => {
    const result = await fetchPreview(req);
    setSrc(result?.url || null);
  };


  return (
    <Modal>
      <Button variant="ghost" size="sm" className="h-auto min-h-0 px-0 mr-2 text-sm font-normal text-accent hover:bg-transparent hover:underline" onClick={() => handlePreviewVideo({ id })}>
        预览
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Body>
              {src !== null && (
                <video src={src} controls></video>
              )}
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  )
}
