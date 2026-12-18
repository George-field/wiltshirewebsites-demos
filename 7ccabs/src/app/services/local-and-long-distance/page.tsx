import ServiceDetail, { serviceMetadata } from "../ServiceDetail";

export const metadata = serviceMetadata("local-and-long-distance");

export default function Page() {
  return <ServiceDetail slug="local-and-long-distance" />;
}
