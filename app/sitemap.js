import { site } from "../lib/site";
import { serviceList } from "../lib/services";
import { areaPageList } from "../lib/area-pages";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    ...[...serviceList, ...areaPageList].map((service) => ({
      url: `${site.url}${service.path}`,
      changeFrequency: "weekly",
      priority: 0.9,
    })),
  ];
}
