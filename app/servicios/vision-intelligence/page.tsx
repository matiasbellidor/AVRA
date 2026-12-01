import ServiceView, { serviceMetadata } from "@/components/ServiceView";

export const metadata = serviceMetadata("vision-intelligence");

export default function Page() {
  return <ServiceView slug="vision-intelligence" />;
}
