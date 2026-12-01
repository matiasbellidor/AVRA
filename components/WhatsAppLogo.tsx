import Image from "next/image";
import wa from "@/public/logos/whatsapp.png";

// Current WhatsApp glyph as a transparent PNG (Matías's rule: real app logo,
// no white circle behind it). alt="" because the label is always next to it
// or on the parent control.
export default function WhatsAppLogo({ size = 28 }: { size?: number }) {
  return <Image src={wa} alt="" width={size} height={size} className="shrink-0" style={{ width: size, height: size }} />;
}
