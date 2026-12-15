import { Crud } from "@/components/Crud";
export default function Signals() {
  return <Crud table="signals" title="Signals" noun="signal" exportName="callhive-signals" cols={[
    { key: "account", label: "Account", required: true }, { key: "kind", label: "Kind (funding, hiring…)", required: true }, { key: "detail", label: "Detail" },
    { key: "strength", label: "Strength", type: "select", options: ["1", "2", "3", "4", "5"] }]} />;
}
