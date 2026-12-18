import AreaDetail, { areaMetadata } from "../AreaDetail";

export const metadata = areaMetadata("corsham-taxis");

export default function Page() {
  return <AreaDetail slug="corsham-taxis" />;
}
