import AreaDetail, { areaMetadata } from "../AreaDetail";

export const metadata = areaMetadata("castle-combe-taxis");

export default function Page() {
  return <AreaDetail slug="castle-combe-taxis" />;
}
