import { useTranslation } from "react-i18next";
import type { PhotobookPhoto as Photo } from "@/content/photobooks";

export function PhotobookPhoto({ photo, className }: { photo: Photo; className?: string }) {
  const { t } = useTranslation();
  const alt = t(`photos.${photo.part}`, { title: photo.title });

  return <img src={photo.src} alt={alt} className={className} />;
}
