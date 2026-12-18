import ServiceDetail, { serviceMetadata } from "../ServiceDetail";

export const metadata = serviceMetadata("safe-reliable-and-trusted");

export default function Page() {
  return <ServiceDetail slug="safe-reliable-and-trusted" />;
}
