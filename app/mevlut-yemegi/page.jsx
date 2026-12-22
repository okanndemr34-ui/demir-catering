import MemorialPanel from "../../components/MemorialPanel";
import ServicePage from "../../components/ServicePage";
import { buildServiceMetadata, services } from "../../lib/services";

const service = services["mevlut-yemegi"];
export const metadata = buildServiceMetadata(service);

export default function MemorialServicePage() {
  return <ServicePage service={service} panel={<MemorialPanel />} />;
}
