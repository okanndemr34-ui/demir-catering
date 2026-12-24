import { site } from "../lib/site";
import { ChatIcon, PhoneIcon } from "./Icons";

export default function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={site.phone.href}>
        <PhoneIcon /> Ara
      </a>
      <a href={site.whatsapp} target="_blank" rel="noopener">
        <ChatIcon /> WhatsApp
      </a>
      <a href="#teklif">Teklif alın</a>
    </div>
  );
}
