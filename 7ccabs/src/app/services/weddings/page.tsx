import ServiceDetail, { serviceMetadata } from "../ServiceDetail";

export const metadata = serviceMetadata("weddings");

export default function Page() {
  return <ServiceDetail slug="weddings" />;
}
