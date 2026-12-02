'use client'

// Serve images as-is: Payload media URLs (/api/media/file/...) and static assets
// are already sized by the uploader, so no external image optimizer is needed.
export default function imageLoader({ src }: { src: string }) {
  return src
}
