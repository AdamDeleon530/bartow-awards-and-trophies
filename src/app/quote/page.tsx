import { Metadata } from "next";
import QuotePage from "./QuotePage";

export const metadata: Metadata = {
  title: "Request a Quote | Bartow Awards & Trophies",
  description: "Review your selected items and send us a quote request. We'll get back to you with details and engraving options.",
};

export default function Page() {
  return <QuotePage />;
}
