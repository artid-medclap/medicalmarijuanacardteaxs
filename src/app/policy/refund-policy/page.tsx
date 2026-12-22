import { PolicyLayout } from "@/components/layout/PolicyLayout";
import {
  PolicyList,
  PolicyNote,
  PolicyParagraph,
  PolicySection,
} from "@/components/home/PolicySection";
import {
  BadgeDollarSign,
  ShieldCheck,
  AlertTriangle,
  Mail,
  Clock,
  Banknote,
} from "lucide-react";

export const metadata = {
  title: "Refund Policy | Medical Marijuana Doctor Texas",
  description:
    "Read the refund policy for Medical Marijuana Doctor Texas. Learn about our 100% money-back guarantee, eligibility, and how to request a refund.",
};

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      title="Refund Policy"
      description="Medical Marijuana Doctor Texas offers a 100% money-back guarantee on medical marijuana evaluation fees, subject to the conditions outlined in this policy."
      subdescription="This policy applies to evaluation services provided through our website. Please review the terms below before scheduling your consultation."
      breadcrumbLabel="Policies"
      breadcrumbHref="/policies"
    >
      <PolicySection icon={BadgeDollarSign} title="Eligibility for a Full Refund">
        <PolicyParagraph>
          You may be eligible for a full refund of your evaluation fee under the
          following circumstances:
        </PolicyParagraph>
        <PolicyList items={[
          <span key="refund-1">
            <strong>Physician Denial</strong> - If the reviewing Texas-licensed physician determines, in their professional judgment, that you do not qualify for a medical marijuana prescription.
          </span>,
          <span key="refund-2">
            <strong>Failure to Deliver Your Certification</strong> - If we fail to provide your approved medical marijuana certification within the timeframe communicated to you following your evaluation and approval.
          </span>,
          <span key="refund-3">
            <strong>Verification Failure</strong> - If your issued
            certification can't be verified due to an error attributable to
            the evaluating physician or our platform.
          </span>,
        ]} />
        <PolicyParagraph className="mt-4">
          Refunds apply only to the evaluation fee paid to Medical Marijuana
          Doctor Texas. Any third-party charges, if applicable, aren't
          covered under this policy.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={AlertTriangle} title="Non-Refundable Situations">
        <PolicyParagraph>
          Refunds will not be issued under the following circumstances:
        </PolicyParagraph>
        <PolicyList items={[
          <span key="nonrefund-1">
            You request cancellation after completing your evaluation but before
            receiving the physicians decision.
          </span>,
          <span key="nonrefund-2">
            You receive a valid medical marijuana certification and later change
            your mind.
          </span>,
          <span key="nonrefund-3">
            You provide false, incomplete, or misleading information during the
            evaluation process.
          </span>,
          <span key="nonrefund-4">
            You fail to meet the applicable state eligibility requirements.
          </span>,
          <span key="nonrefund-5">
            If you pay for an evaluation but don't complete the
            consultation, your refund request can't be considered until the
            physician reaches a final decision.
          </span>,
        ]} />
      </PolicySection>

      <PolicySection icon={Clock} title="Missed Appointment Policy">
        <PolicyParagraph>
          If you cannot attend your scheduled consultation, please contact
          our support team in advance to reschedule.
        </PolicyParagraph>
        <PolicyParagraph>
          Appointments missed without prior notice may incur a $25 physician
          consultation fee. This fee may be deducted from an eligible refund,
          where applicable.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Mail} title="How to Request a Refund">
        <PolicyParagraph>
          To request a refund, please contact our support team at:
        </PolicyParagraph>
        <a
          href="mailto:contact@medicalmarijuanadoctortexas.com"
          className="mt-2 inline-block font-medium text-primary hover:text-primary-hover"
        >
          contact@medicalmarijuanadoctortexas.com
        </a>
        <PolicyParagraph className="mt-4">
          Include the following information in your request:
        </PolicyParagraph>
        <PolicyList items={[
          <span key="request-1">Your full name</span>,
          <span key="request-2">
            The email address used during registration
          </span>,
          <span key="request-3">Your order information</span>,
          <span key="request-4">
            A brief explanation of your refund request
          </span>,
        ]} />
        <PolicyParagraph className="mt-4">
          Our support team will review your request and notify you of the
          outcome.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Banknote} title="Refund Processing">
        <PolicyParagraph>
          Approved refunds are typically processed within 7-10 business
          days, depending on your payment method.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={ShieldCheck} title="Final Determination">
        <PolicyParagraph>
          Medical Marijuana Doctor Texas reserves the right to review and
          determine refund eligibility in accordance with this policy and
          applicable law.
        </PolicyParagraph>
      </PolicySection>

      {/* <PolicyNote>
        Effective date: December 2026 &nbsp;|&nbsp; Medical Marijuana Doctor
        Texas
      </PolicyNote> */}
    </PolicyLayout>
  );
}
