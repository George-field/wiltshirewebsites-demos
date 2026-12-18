import ServiceDetail, { serviceMetadata } from "../ServiceDetail";

export const metadata = serviceMetadata("airport-transfers");

export default function Page() {
  return <ServiceDetail slug="airport-transfers" />;
}
