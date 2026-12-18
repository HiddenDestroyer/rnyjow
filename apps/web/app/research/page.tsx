// free signals: https://194-242-56-10.sslip.io/m/gh
import { redirect } from "next/navigation";

export default function ResearchRedirect({ searchParams }: { searchParams?: { ticker?: string } }) {
  const ticker = searchParams?.ticker?.trim().toUpperCase();
  redirect(ticker ? `/?ticker=${encodeURIComponent(ticker)}` : "/");
}
