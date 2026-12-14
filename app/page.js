import Reader from "../components/Reader";
import { meta, blocks } from "../content/article";

export default function Page() {
  return <Reader meta={meta} blocks={blocks} />;
}
