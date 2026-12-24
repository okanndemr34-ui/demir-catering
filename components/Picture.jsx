import { preload } from "react-dom";

/** Oranı korunan, ekrana göre doğru boyutu indirilen görsel. */
export default function Picture({ image, sizes, priority = false, ...rest }) {
  if (priority)
    preload(image.src, {
      as: "image",
      fetchPriority: "high",
      imageSrcSet: image.srcSet,
      imageSizes: sizes,
    });
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      {...rest}
    />
  );
}
