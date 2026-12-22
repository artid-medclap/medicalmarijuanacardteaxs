import { PolicyLayout } from "@/components/layout/PolicyLayout";
import {
  PolicyList,
  PolicyNote,
  PolicyParagraph,
  PolicySection,
} from "@/components/home/PolicySection";
import {
  AlertTriangle,
  Stethoscope,
  FileCheck,
  ShieldCheck,
  Banknote,
  Shield,
  Mail,
  Users,
  Link as LinkIcon,
} from "lucide-react";

export const metadata = {
  title: "Disclaimer | Medical Marijuana Doctor Texas",
  description:
    "Read the medical disclaimer for Medical Marijuana Doctor Texas. Information is for general educational purposes only and not a substitute for professional medical advice.",
};

export default function DisclaimerPage() {
  return (
    <PolicyLayout
      title="Disclaimer"
      description="The information provided on Medical Marijuana Doctor Texas is intended for general educational and informational purposes. While we aim to keep our content accurate and up to date, it should not replace professional medical advice, diagnosis, or treatment."
      breadcrumbLabel="Policies"
      breadcrumbHref="/policies"
    >
      <PolicySection icon={AlertTriangle} title="General Disclaimer">
        <PolicyParagraph>
          Our website provides information about medical marijuana evaluations,
          state requirements, eligibility, and related topics. The information is
          not a substitute for advice from a qualified healthcare professional.
          Always seek professional guidance when making decisions about your
          health.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Stethoscope} title="Medical Disclaimer">
        <PolicyParagraph>
          Reading our website or using its educational resources doesn&rsquo;t
          establish a physician-patient relationship. Medical evaluations are
          conducted by qualified physicians who independently assess each
          patient&rsquo;s medical needs and eligibility under applicable state
          laws.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Users} title="Physician-Patient Relationship">
        <PolicyParagraph>
          A physician-patient relationship is established only when the
          applicable requirements for a professional medical consultation are met.
          Submitting an online form, creating an account, or browsing our website
          doesn&rsquo;t establish this relationship. Physicians are responsible
          for their independent medical decisions and recommendations.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={FileCheck} title="No Guarantee of Approval">
        <PolicyParagraph>
          Completing an evaluation doesn&rsquo;t guarantee approval for a medical
          marijuana card or recommendation. Each application is subject to an
          individual physician&rsquo;s assessment and the requirements of the
          applicable state program. Approval decisions cannot be guaranteed by
          our platform.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={ShieldCheck} title="Cannabis Safety Information">
        <PolicyParagraph>
          Medical cannabis may cause side effects and may not be suitable for
          everyone. Its effects can vary depending on the individual, product,
          and method of use.
              Keep cannabis products away from children and pets
            Avoid driving or operating machinery while impaired.
            Pregnant or breastfeeding individuals should consult a healthcare
            professional about potential risks.
        </PolicyParagraph>
     
      
        
      </PolicySection>

      <PolicySection icon={AlertTriangle} title="FDA Disclaimer">
        <PolicyParagraph>
          The FDA has not approved cannabis itself as a treatment for most
          medical conditions. Certain cannabis-derived and cannabis-related
          products have received FDA approval for specific medical uses.
          Information on this website shouldn't be interpreted as a claim
          that cannabis products are FDA-approved treatments for any particular
          condition.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Banknote} title="State and Federal Laws">
        <PolicyParagraph>
          Medical marijuana laws and eligibility requirements vary by state and
          may change over time. A state-issued medical marijuana recommendation
          or card doesn't provide permission to use or possess cannabis in
          violation of applicable laws. Users are responsible for understanding
          and following the laws that apply to them.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Stethoscope} title="Prescription and Medication Interactions">
        <PolicyParagraph>
          Cannabis may interact with prescription medications, over-the-counter
          drugs, or other substances. If you take medication or have an existing
          health condition, discuss potential interactions and risks with your
          healthcare provider before using cannabis. Don't stop or change
          prescribed medication without medical guidance.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={FileCheck} title="Research and Information Accuracy">
        <PolicyParagraph>
          Research on medical cannabis is ongoing, and scientific understanding
          continues to develop. Although we make reasonable efforts to provide
          reliable information, we cannot guarantee that every article or
          resource reflects the latest medical findings or regulatory updates.
          We encourage users to verify important information with qualified
          professionals and official sources.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={LinkIcon} title="Third-Party Links">
        <PolicyParagraph>
          Our website may include links to external websites for additional
          information or resources. We don't control these websites and are
          not responsible for their content, accuracy, privacy practices, or
          services. Visiting third-party websites is your responsibility.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Shield} title="Limitation of Liability">
        <PolicyParagraph>
          We aren't responsible for decisions made solely based on
          information published on this website. To the extent permitted by
          applicable law, we disclaim liability for losses or damages arising
          from the use of our website or reliance on its general informational
          content. This doesn't limit any rights or responsibilities that
          cannot legally be excluded.
        </PolicyParagraph>
      </PolicySection>

      <PolicySection icon={Mail} title="Contact Us">
        <PolicyParagraph>
          If you have questions about this disclaimer or the information
          published on our website, please contact our support team through the
          contact information provided on our website.
        </PolicyParagraph>
      </PolicySection>
    </PolicyLayout>
  );
}
