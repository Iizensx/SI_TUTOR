import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/app/legal/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy | SI Tutor",
  description: "See how SI Tutor handles refund requests and Australian Consumer Law rights.",
};

const sections: LegalSection[] = [
  {
    title: "Paid orders",
    paragraphs: ["Refund requests relate to a completed payment for an SI Tutor course or plan. Please include your order reference and the email address associated with your account so we can locate the transaction."],
  },
  {
    title: "Your rights under Australian Consumer Law",
    paragraphs: ["This policy does not limit your rights under the Australian Consumer Law. If a paid service has a major failure, you may be entitled to cancel the service and receive a refund for the unused portion or compensation for its reduced value, as well as compensation for other reasonably foreseeable loss. For a minor failure, we may first have an opportunity to fix the problem within a reasonable time. If it is not fixed, you may have further remedies."],
  },
  {
    title: "Change of mind",
    paragraphs: ["Where a real paid course purchase is offered, refunds are not provided simply because you change your mind, choose the wrong course or decide not to use the course, except where required by law or where SI Tutor has expressly offered a change-of-mind refund for that purchase. This does not affect consumer guarantee rights."],
  },
  {
    title: "How to request help or a refund",
    paragraphs: ["If you paid for a course and believe it is faulty, unavailable or not as described, contact us as soon as you can at info@situtor.com.au or 0433 798 689. Include your name, account email, order reference, course name and a description of the problem. We may ask for reasonable information to assess the request." , "We will review the issue and explain the available remedy. If a refund is approved, we will arrange it to the original payment method where possible and confirm the next steps. Processing times may depend on your bank or payment provider."],
  },
  {
    title: "Course access period",
    paragraphs: ["Course and plan pages state the access included with a purchase. Unless the offer says otherwise, access lasts three months from the date it is granted. An access expiry does not reduce any remedy available under the Australian Consumer Law."],
  },
  {
    title: "Policy updates",
    paragraphs: ["We may update this policy when our service or legal obligations change. The latest update date appears at the top of this page."],
  },
];

export default function RefundPolicyPage() {
  return <LegalPage title="Refund Policy" updated="4 December 2026" introduction="This policy describes how refund requests are handled by SI Tutor. Your rights under Australian Consumer Law are not excluded or reduced." sections={sections} />;
}
