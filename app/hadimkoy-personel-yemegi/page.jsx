import PersonnelPanel from "../../components/PersonnelPanel";
import ServicePage from "../../components/ServicePage";
import { areaPages } from "../../lib/area-pages";
import { buildServiceMetadata } from "../../lib/services";

const service = areaPages.hadimkoy;
export const metadata = buildServiceMetadata(service);

export default function HadimkoyPersonnelPage() {
  return <ServicePage service={service} panel={<PersonnelPanel compact />} />;
}
