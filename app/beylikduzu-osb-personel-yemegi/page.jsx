import PersonnelPanel from "../../components/PersonnelPanel";
import ServicePage from "../../components/ServicePage";
import { areaPages } from "../../lib/area-pages";
import { buildServiceMetadata } from "../../lib/services";

const service = areaPages.beylikduzu;
export const metadata = buildServiceMetadata(service);

export default function BeylikduzuPersonnelPage() {
  return <ServicePage service={service} panel={<PersonnelPanel compact />} />;
}
