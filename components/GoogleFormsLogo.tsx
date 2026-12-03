import Image from "next/image";
import forms from "@/public/logos/google-forms.png";

// Google Forms logo as a transparent PNG (Matías's rule: the real app logo on links that open the app).
export default function GoogleFormsLogo({ size = 28 }: { size?: number }) {
  return <Image src={forms} alt="" width={size} height={size} className="shrink-0" style={{ width: size, height: size }} />;
}
