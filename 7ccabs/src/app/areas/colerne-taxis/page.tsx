import AreaDetail, { areaMetadata } from "../AreaDetail";

export const metadata = areaMetadata("colerne-taxis");

export default function Page() {
  return <AreaDetail slug="colerne-taxis" />;
}
