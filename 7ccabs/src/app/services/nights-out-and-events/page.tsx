import ServiceDetail, { serviceMetadata } from "../ServiceDetail";

export const metadata = serviceMetadata("nights-out-and-events");

export default function Page() {
  return <ServiceDetail slug="nights-out-and-events" />;
}
