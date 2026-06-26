import { redirect } from "next/navigation";

export default function AgendaPage() {
  redirect("/planning?view=agenda");
}
