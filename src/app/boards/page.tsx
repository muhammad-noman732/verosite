import { redirect } from "next/navigation";

export default function BoardsRedirectPage() {
  redirect("/process#step-02");
}
