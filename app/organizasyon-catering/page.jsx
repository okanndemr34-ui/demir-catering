import SpecialPanel from "../../components/SpecialPanel";
import ServicePage from "../../components/ServicePage";
import { buildServiceMetadata, services } from "../../lib/services";

const service = services["organizasyon-catering"];
export const metadata = buildServiceMetadata(service);

export default function OrganizationServicePage() {
  return (
    <ServicePage service={service} panel={<SpecialPanel photos={false} />} />
  );
}
