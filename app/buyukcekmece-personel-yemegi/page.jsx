import PersonnelPanel from "../../components/PersonnelPanel";
import ServicePage from "../../components/ServicePage";
import { areaPages } from "../../lib/area-pages";
import { buildServiceMetadata } from "../../lib/services";

const service = areaPages.buyukcekmece;
export const metadata = buildServiceMetadata(service);

export default function BuyukcekmecePersonnelPage() {
  return <ServicePage service={service} panel={<PersonnelPanel compact />} />;
}
