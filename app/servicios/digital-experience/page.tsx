import ServiceView, { serviceMetadata } from "@/components/ServiceView";

export const metadata = serviceMetadata("digital-experience");

export default function Page() {
  return <ServiceView slug="digital-experience" />;
}
