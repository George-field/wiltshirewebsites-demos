import AreaDetail, { areaMetadata } from "../AreaDetail";

export const metadata = areaMetadata("cherhill-taxis");

export default function Page() {
  return <AreaDetail slug="cherhill-taxis" />;
}
