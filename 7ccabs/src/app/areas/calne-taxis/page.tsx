import AreaDetail, { areaMetadata } from "../AreaDetail";

export const metadata = areaMetadata("calne-taxis");

export default function Page() {
  return <AreaDetail slug="calne-taxis" />;
}
