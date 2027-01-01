import LegalPage from "@/components/LegalPage";
import { returnsSections } from "@/data/policies";

export const metadata = {
  title: "Refund & Returns Policy",
  description:
    "Review Evexia's policies regarding returns, refunds, damaged shipments, missing items, and product replacements.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Returns Policy"
      sections={returnsSections}
      lastUpdated="December 7, 2026"
    />
  );
}
