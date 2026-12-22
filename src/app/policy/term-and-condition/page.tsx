import { PolicyLayout } from "@/components/layout/PolicyLayout";
import {
  PolicyList,
  PolicyNote,
  PolicyParagraph,
  PolicySection,
} from "@/components/home/PolicySection";
import {
  FileText,
  ShieldCheck,
  Users,
  Link as LinkIcon,
  Shield,
  HandCoins,
  RefreshCw,
  FileCheck,
  AlertTriangle,
  Stethoscope,
  Banknote,
  Mail,
} from "lucide-react";

export const metadata = {
  title: "Terms and Conditions | Medical Marijuana Doctor Texas",
  description:
    "Read the Terms and Conditions governing your use of Medical Marijuana Doctor Texas website and evaluation services.",
};

export default function TermsAndConditionsPage() {
  return (
    <PolicyLayout
      title="Terms and Conditions"
      description="Welcome to Medical Marijuana Doctor Texas. These Terms and Conditions explain the rules for accessing and using our website and services. Please review them before using our services."
      subdescription="Please review these terms carefully before using our platform."
      breadcrumbLabel="Policies"
      breadcrumbHref="/policies"
    >
      <PolicySection
        icon={FileText}
        title="About Our Services"
      >
        <PolicyParagraph>
          Medical Marijuana Doctor Texas connects patients with qualified
          Texas-registered physicians for medical marijuana evaluations under the
          Texas Compassionate Use Program (TCUP).
        </PolicyParagraph>
        <PolicyParagraph>
          We are not a dispensary, and we don't sell or distribute cannabis
          products.
        </PolicyParagraph>
        <PolicyParagraph>
          Each physician independently reviews your medical history and decides
          whether a prescription is right for you under Texas law. Please keep in
          mind that booking an evaluation doesn't guarantee approval.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Users} title="Eligibility Requirements">
        <PolicyParagraph>
          To use our services, you must meet the following criteria:
        </PolicyParagraph>
        <PolicyList items={[
          <span key="eligibility-1">You must be at least 18 years old.</span>,
          <span key="eligibility-2">
            Individuals under 18 may only participate with parental or legal
            guardian consent, in accordance with applicable regulations.
          </span>,
          <span key="eligibility-3">
            You must be a resident of Texas and may be required to provide valid
            identification or documentation verifying residency.
          </span>,
        ]} />
      </PolicySection>

      <PolicySection icon={ShieldCheck} title="Acceptable Use of the Website">
        <PolicyParagraph>
          By accessing our website or scheduling an evaluation, you agree to:
        </PolicyParagraph>
        <PolicyList items={[
          <span key="use-1">Provide accurate and complete personal and medical information.</span>,
          <span key="use-2">
            Use our website and services only for lawful purposes.
          </span>,
          <span key="use-3">
            Keep your account login information secure and prevent unauthorized
            access.
          </span>,
          <span key="use-4">
            Follow applicable Texas laws and medical cannabis regulations.
          </span>,
          <span key="use-5">
            Use our booking and payment systems responsibly.
          </span>,
        ]} />
        <PolicyParagraph className="mt-4">
          You agree not to:
        </PolicyParagraph>
        <PolicyList items={[
          <span key="prohibited-1">Submit false, misleading, or incomplete information.</span>,
          <span key="prohibited-2">
            Attempt fraudulent payments or unauthorized transactions.
          </span>,
          <span key="prohibited-3">
            Interfere with website security or attempt unauthorized access.
          </span>,
          <span key="prohibited-4">
            Copy, reproduce, distribute, or commercially use website content
            without written permission.
          </span>,
          <span key="prohibited-5">
            Use our platform for activities that violate applicable laws.
          </span>,
        ]} />
        <PolicyParagraph className="mt-4">
          We reserve the right to restrict access if we identify misuse or
          violations of these terms.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Stethoscope} title="Medical Disclaimer">
        <PolicyParagraph>
          The information on this website is for general educational purposes.
          It isn&rsquo;t a substitute for professional medical advice, diagnosis,
          or treatment.
        </PolicyParagraph>
        <PolicyList items={[
          <span key="disclaimer-1">
            Only a qualified physician can decide whether you meet the medical
            requirements for a medical marijuana prescription.
          </span>,
          <span key="disclaimer-2">
            Medical evaluations follow Texas laws and program requirements.
            Having a consultation or appointment doesn't guarantee a
            prescription.
          </span>,
          <span key="disclaimer-3">
            Everyone responds to medical cannabis differently, and we can't
            promise any particular treatment outcome.
          </span>
        ]} />
        <PolicyParagraph className="mt-4">
          Please consult a qualified healthcare professional before making decisions about your care, and don't ignore professional medical advice because of something you read on this website.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={HandCoins} title="Payments, Refunds, and Appointment Policies">
        <div className="space-y-4">
          <div>
            <h3 className="mb-1.5 text-sm! font-semibold leading-snug! text-foreground sm:text-base!">
              Payments
            </h3>
            <PolicyParagraph>
              Consultation fees must be paid according to the payment terms
              provided during booking. We accept the payment methods displayed on
              our website. By completing a transaction, you authorize the
              applicable charge for the selected service.
            </PolicyParagraph>
          </div>
          <div>
            <h3 className="mb-1.5 text-sm! font-semibold leading-snug! text-foreground sm:text-base!">
              Refunds
            </h3>
            <PolicyParagraph>
              Refund requests are handled according to our applicable refund
              policy and service terms. Patients who are not approved may qualify
              for a refund if they meet the conditions of our money-back
              guarantee. Refund eligibility, exclusions, and processing
              requirements apply.
            </PolicyParagraph>
            <PolicyParagraph className="mt-3"> Once a prescription has been issued, refunds
              may not be available, subject to the applicable refund policy.</PolicyParagraph>
          </div>
          <div>
            <h3 className="mb-1.5 text-sm! font-semibold leading-snug! text-foreground sm:text-base!">
              Appointment Changes
            </h3>
            <PolicyParagraph>
              Patients should follow the cancellation and rescheduling
              instructions provided during booking. Advance notice may be
              required for appointment changes. Missed appointments and late
              cancellations may be subject to applicable fees or restrictions.
            </PolicyParagraph>
          </div>
        </div>
      </PolicySection>

      <PolicySection icon={FileCheck} title="Intellectual Property">
        <PolicyParagraph>
          All website materials, including text, graphics, images, logos,
          designs, and other digital content, belong to Medical Marijuana Doctor
          Texas or their respective owners.
        </PolicyParagraph>
        <PolicyParagraph>
          You may not copy, reproduce, modify, distribute, or use these materials
          for commercial purposes without prior written permission. Unauthorized
          use may result in legal action.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={LinkIcon} title="Third-Party Links and Services">
        <PolicyParagraph>
          Our website may contain links to third-party websites, payment
          processors, or external services for your convenience. These services
          are not controlled by Medical Marijuana Doctor Texas.
        </PolicyParagraph>
        <PolicyParagraph>
          We are not responsible for the content, privacy practices,
          availability, or policies of external websites. Your use of third-party
          services is subject to their own terms and conditions.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Shield} title="Physician-Patient Relationship">
        <PolicyParagraph>
          Our platform helps patients connect with physicians for medical
          marijuana evaluations. Medical decisions, including whether to issue a
          prescription, are made independently by the evaluating physician.
        </PolicyParagraph>
        <PolicyParagraph>
          Submitting an inquiry, creating an account, or booking an appointment
          doesn't automatically establish a physician-patient relationship.
          That relationship is established according to applicable medical and
          legal requirements.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={AlertTriangle} title="Liability Limitations">
        <PolicyParagraph>
          To the extent permitted by applicable law, Medical Marijuana Doctor
          Texas is not liable for:
        </PolicyParagraph>
        <PolicyList items={[
          <span key="liability-1">Indirect, incidental, or consequential damages arising from website use.</span>,
          <span key="liability-2">
            Service interruptions caused by technical issues or circumstances
            beyond our reasonable control.
          </span>,
          <span key="liability-3">
            Content or services provided through external third-party websites.
          </span>,
          <span key="liability-4">
            Medical decisions or treatment outcomes determined by independent
            healthcare professionals.
          </span>,
        ]} />
        <PolicyParagraph className="mt-4">
          Nothing in these terms excludes liability that cannot legally be
          excluded. Any applicable limitations of liability are subject to
          governing law.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={ShieldCheck} title="Indemnification">
        <PolicyParagraph>
          By using our website and services, you agree to indemnify and hold
          harmless Medical Marijuana Doctor Texas, its employees,
          representatives, and service providers from claims, losses, or
          expenses resulting from your misuse of the website, violation of these
          terms, or unlawful activities.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Mail} title="Privacy Policy">
        <PolicyParagraph>
          Your use of our website is also governed by our Privacy Policy, which
          explains how we collect, use, store, and protect personal information.
        </PolicyParagraph>
        <PolicyParagraph>
          Please review the Privacy Policy to understand how your information is
          handled when you use our website and services.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Banknote} title="Governing Law">
        <PolicyParagraph>
          These Terms and Conditions are governed by the laws of the State of
          Texas, without regard to conflict-of-law principles.
        </PolicyParagraph>
        <PolicyParagraph>
          Any disputes arising from these terms or your use of our services will
          be handled in the appropriate courts, subject to applicable laws and
          legal requirements.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={FileText} title="Termination of Services">
        <PolicyParagraph>
          We reserve the right to suspend or terminate access to our website or
          services if a user violates these terms, provides false information,
          engages in fraudulent activity, or misuses the platform.
        </PolicyParagraph>
        <PolicyParagraph>
          Termination of website access doesn't affect any legal rights or
          obligations that arose before termination.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={RefreshCw} title="Updates to These Terms">
        <PolicyParagraph>
          We may update these Terms and Conditions to reflect changes in our
          services, business practices, or applicable laws. Updated terms will be
          published on this page with a revised effective date.
        </PolicyParagraph>
        <PolicyParagraph>
          Your continued use of our website after the updated terms are
          published indicates your acceptance of the revised terms.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Users} title="Contact Us">
        <PolicyParagraph>
          If you have questions about these Terms and Conditions, please contact
          Medical Marijuana Doctor Texas through the contact information
          provided on our website.
        </PolicyParagraph>
      </PolicySection>
    </PolicyLayout>
  );
}
