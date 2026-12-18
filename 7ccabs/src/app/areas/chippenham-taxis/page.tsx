import AreaDetail, { areaMetadata } from "../AreaDetail";

export const metadata = areaMetadata("chippenham-taxis");

export default function Page() {
  return <AreaDetail slug="chippenham-taxis" />;
}
