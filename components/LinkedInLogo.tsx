import Image from "next/image";
import linkedin from "@/public/logos/linkedin.png";

// LinkedIn logo PNG as it is: no circle, no white box, corners untouched (Matías's rule for LinkedIn links).
export default function LinkedInLogo({ size = 24 }: { size?: number }) {
  return <Image src={linkedin} alt="" width={size} height={size} className="shrink-0" style={{ width: size, height: size }} />;
}
