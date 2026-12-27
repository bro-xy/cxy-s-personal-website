import Image from "next/image";
import { Maximize2 } from "lucide-react";

export function ActivityPhotos({ name, photos }: { name: string; photos: string[] }) {
  if (!photos.length) return null;
  return (
    <div className="field-roll" role="group" aria-label={`${name}现场照片`}>
      <div className="field-negatives">
        {photos.map((src, index) => (
          <button type="button" key={src} aria-label={`放大第 ${index + 1} 张照片`} data-original={src}>
            <Image src={src} alt={`${name}现场照片 ${index + 1}`} width={800} height={540}
              draggable={false} sizes="(max-width:760px) 90vw, 690px" />
            <Maximize2 aria-hidden size={17} />
          </button>
        ))}
      </div>
      {photos.length > 1 && (
        <div className="field-exposures" hidden>
          {photos.map((src, index) => (
            <button type="button" key={src} aria-label={`第 ${index + 1} 张照片`}>
              <Image src={src} alt="" width={70} height={50} draggable={false} />
            </button>
          ))}
          <button type="button" data-toggle="" aria-label="暂停自动轮播" />
        </div>
      )}
    </div>
  );
}
