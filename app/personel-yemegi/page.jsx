import PersonnelPanel from "../../components/PersonnelPanel";
import ServicePage from "../../components/ServicePage";
import { buildServiceMetadata, services } from "../../lib/services";

const service = services["personel-yemegi"];
export const metadata = buildServiceMetadata(service);

export default function PersonnelServicePage() {
  return <ServicePage service={service} panel={<PersonnelPanel />} />;
}
