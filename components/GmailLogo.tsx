import Image from "next/image";
import gmail from "@/public/logos/gmail.png";

// Current Gmail logo as a transparent PNG (Matías's rule: the real app logo on links that open the app).
export default function GmailLogo({ size = 28 }: { size?: number }) {
  return <Image src={gmail} alt="" width={size} height={size} className="shrink-0" style={{ width: size, height: size }} />;
}
