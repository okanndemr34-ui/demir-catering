import Picture from "./Picture";
import { eventPhotos, images } from "../lib/images";

/** Davet türleri: biri geniş, ikisi yan yana üç görsel. */
export default function EventPhotos({ priority = false }) {
  return (
    <div className="event-photos">
      {eventPhotos.map(([key, label], i) => (
        <figure key={key}>
          <Picture
            image={images[key]}
            sizes={
              i === 0
                ? "(max-width: 900px) 92vw, 600px"
                : "(max-width: 900px) 46vw, 300px"
            }
            priority={priority && i === 0}
          />
          <figcaption>{label}</figcaption>
        </figure>
      ))}
      <small>Temsili görsellerdir.</small>
    </div>
  );
}
