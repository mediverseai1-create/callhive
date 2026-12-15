import { Crud } from "@/components/Crud";
export default function Leads() {
  return <Crud table="leads" title="Leads" noun="lead" exportName="callhive-leads" cols={[
    { key: "name", label: "Name", required: true }, { key: "title", label: "Title" }, { key: "company", label: "Company" },
    { key: "email", label: "Email", type: "email" }, { key: "phone", label: "Phone" },
    { key: "status", label: "Status", type: "select", options: ["new", "contacted", "meeting", "qualified", "lost"] },
    { key: "notes", label: "Notes (used by AI for personalisation)", type: "textarea", table: false }]} />;
}
