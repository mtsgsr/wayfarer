import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowIosBackOutline,
  ArrowIosForwardOutline,
  CloseOutline,
  ExpandOutline,
} from "@styled-icons/evaicons-outline";

import * as S from "./styles";

export type GalleryImage = {
  url: string;
  height?: number | null;
  width?: number | null;
};

type GalleryProps = {
  images: GalleryImage[];
  alt: string;
  onLightboxChange?: (isOpen: boolean) => void;
};

export default function Gallery({
  images,
  alt,
  onLightboxChange,
}: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    onLightboxChange?.(activeIndex !== null);
  }, [activeIndex, onLightboxChange]);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        close();
      }
      if (event.key === "ArrowLeft" && images.length > 1) showPrev();
      if (event.key === "ArrowRight" && images.length > 1) showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, close, images.length, showNext, showPrev]);

  if (!images.length) return null;

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <S.Grid $single={images.length === 1}>
        {images.map((image, index) => (
          <S.CardButton
            key={`photo-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open ${alt} photo ${index + 1} of ${images.length}`}
          >
            <Image
              src={image.url}
              alt={`${alt} photo ${index + 1}`}
              width={image.width || 1000}
              height={image.height || 625}
              sizes={
                images.length === 1
                  ? "(max-width: 1040px) 100vw, 1040px"
                  : "(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
              quality={80}
              draggable={false}
            />
            <S.ExpandBadge aria-hidden="true">
              <ExpandOutline size={18} />
            </S.ExpandBadge>
          </S.CardButton>
        ))}
      </S.Grid>

      {activeImage && activeIndex !== null && (
        <S.LightboxOverlay
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} photo viewer`}
          onClick={close}
        >
          <S.CloseButton
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
          >
            <CloseOutline size={22} />
          </S.CloseButton>

          <S.LightboxDialog onClick={(event) => event.stopPropagation()}>
            <S.LightboxImageWrap>
              <Image
                src={activeImage.url}
                alt={`${alt} photo ${activeIndex + 1}`}
                width={activeImage.width || 1400}
                height={activeImage.height || 900}
                sizes="90vw"
                quality={90}
                draggable={false}
              />
            </S.LightboxImageWrap>

            <S.LightboxFooter>
              {images.length > 1 && (
                <S.IconButton
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                >
                  <ArrowIosBackOutline size={20} />
                </S.IconButton>
              )}
              <S.Counter>
                {activeIndex + 1} / {images.length}
              </S.Counter>
              {images.length > 1 && (
                <S.IconButton
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                >
                  <ArrowIosForwardOutline size={20} />
                </S.IconButton>
              )}
            </S.LightboxFooter>
          </S.LightboxDialog>
        </S.LightboxOverlay>
      )}
    </>
  );
}
