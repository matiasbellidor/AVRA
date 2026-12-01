import ServiceView, { serviceMetadata } from "@/components/ServiceView";

export const metadata = serviceMetadata("growth-marketing");

export default function Page() {
  return <ServiceView slug="growth-marketing" />;
}
