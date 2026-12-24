import { site } from "../lib/site";
import { serviceList } from "../lib/services";
import { areaPageList } from "../lib/area-pages";
import { images } from "../lib/images";

// Sayfa içeriği değiştiğinde bu tarihi güncelleyin.
const lastModified = "2026-12-24";
const imageUrls = (key) => [`${site.url}${images[key].src}`];

export const dynamic = "force-static";
export default function sitemap() {
  return [
    { url: `${site.url}/`, lastModified, images: imageUrls("personel") },
    ...[...serviceList, ...areaPageList].map((service) => ({
      url: `${site.url}${service.path}`,
      lastModified,
      images: imageUrls(service.photo),
    })),
  ];
}
