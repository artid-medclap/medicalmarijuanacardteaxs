export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "Do I need a medical marijuana card in Texas?",
    answer:
      "No. Texas does not issue a separate card. Your physician registers your prescription in the state's Compassionate Use Registry of Texas (CURT), and you can pick up your medicine from a licensed dispensing organization.",
  },
  {
    question: "Can a minor get a prescription in Texas?",
    answer:
      "Texas sets no minimum age, but patients under 18 must have a legal guardian, who is recorded in the state registry and picks up the prescription.",
  },
  {
    question:
      "Do I need medical records for my Texas medical marijuana evaluation?",
    answer:
      "Medical records can help your physician understand your diagnosis, symptoms and treatment history. Bring any relevant documents you have. Your physician can explain whether additional records are needed.",
  },
  {
    question:
      "How long does it take to get a medical marijuana prescription in Texas?",
    answer:
      "The timing can depend on appointment availability, the physician's evaluation and whether additional medical information is needed. If approved, your physician can enter the prescription into CURT. Ask your physician about the expected timeline during your consultation.",
  },
  {
    question: "Can I get a Texas medical marijuana prescription online?",
    answer:
      "Yes. Eligible patients can complete a telehealth evaluation with a Texas-registered physician. The physician must assess your medical history and determine whether you qualify under the Texas Compassionate Use Program.",
  },
  {
    question:
      "Can I visit any dispensary in Texas after receiving my prescription?",
    answer:
      "No. You must use a dispensing organization licensed under the Texas Compassionate Use Program. These organizations can verify your prescription through CURT and provide the products permitted under the program.",
  },
  {
    question:
      "Does Texas charge a state fee for a medical marijuana card?",
    answer:
      "No. Texas does not issue a separate medical marijuana card or charge a patient registration fee for one. However, physician evaluation fees and medical cannabis product costs may apply.",
  },
  {
    question: "How much does a medical weed card cost in Texas?",
    answer:
      "Texas does not charge a separate state fee for a medical marijuana card. However, physician evaluation fees and the cost of medical cannabis products may apply. Contact your physician or service provider for current evaluation pricing.",
  },
];


export type FAQPageItem = {
  question: string;
  answer: string;
  linkText?: string;
  linkUrl?: string;
};

export const faqPageItems: FAQPageItem[] = [
  {
    question: "Is Medical Marijuana Legal in Texas in 2026, And Who Is Allowed to Use It?",
    answer: "Yes, medical marijuana is legal in Texas for eligible patients. The Texas Compassionate Use Program (TCUP) allows registered physicians to prescribe low-THC cannabis. Recreational marijuana remains illegal in Texas.",
  },
  {
    question: "Can I Get A Medical Marijuana Card In Texas For Chronic Pain?",
    answer: "Yes, chronic pain qualifies in Texas. The law covers severe pain lasting more than 90 days that is linked to a chronic condition and not relieved by acute or post-surgical treatment. A physician decides whether you meet this definition.",
  },
  {
    question: "What Are the Requirements to Get a Medical Marijuana Card in Texas?",
    answer: "You must be a permanent Texas resident with a qualifying condition, and the physician must find that the benefit reasonably outweighs the risk. Having a qualifying diagnosis does not guarantee approval.",
  },
  {
    question: "Can A Child Or Minor Get A Medical Marijuana Prescription In Texas?",
    answer: "Yes, a minor can get a prescription in Texas if they have a qualifying condition and a registered physician prescribes it. A parent or legal guardian listed in the state registry can pick up the prescription.",
  },
  {
    question: "What Is The Texas Compassionate Use Program (TCUP)?",
    answer: "TCUP is Texas's medical cannabis program that allows qualified physicians to prescribe low-THC cannabis to eligible patients. Prescriptions are recorded in the state's CURT (Compassionate Use Registry of Texas) registry for dispensary verification.",
  },
  {
    question: "Will I Receive A Physical Medical Marijuana Card After Approval In Texas?",
    answer: "No, Texas does not issue physical medical marijuana cards. Your prescription is recorded in the Compassionate Use Registry of Texas (CURT), which dispensaries check.",
  },
  {
    question: "What Documents Do I Need For A Medical Marijuana Evaluation In Texas?",
    answer: "Have your Texas ID, medical records showing your diagnosis, and a list of current medicines and past treatments ready.",
  },
  {
    question: "How Much Does It Cost To Get A Medical Marijuana Card In Texas?",
    answer: "Our Texas medical marijuana evaluation is $149 for new patients and $129 for renewals. Texas charges no state registration fee. Dispensary products are paid for separately.",
  },
  {
    question: "Do I Get A Refund If The Doctor Does Not Approve Me For Medical Marijuana?",
    answer: "Yes. Your evaluation fee is refunded if the physician determines medical cannabis is not appropriate for you.",
    linkText: "See our Refund Policy",
    linkUrl: "policy/refund-policy",
  },
  {
    question: "How Long Does A Texas Medical Marijuana Prescription Last Before Renewal?",
    answer: "A Texas medical marijuana prescription generally lasts up to one year before requiring a renewal. A prescription can cover a 90-day supply with up to four refills. Your physician sets the details. Book a renewal evaluation before your refills run out.",
  },
  {
    question: "Where Can I Buy Medical Marijuana In Texas After Getting A Prescription?",
    answer: "Only at a state-licensed dispensing organization. As of October 2026, the active ones were Texas Original, Goodblend, and Fluent, with more conditionally licensed.",
    linkText: "Check the DPS dispensary list for current locations",
    linkUrl: "https://www.dps.texas.gov/section/compassionate-use-program/licensed-dispensaries",
  },
  {
    question: "What Do I Need To Bring To A Texas Dispensary To Pick Up My Prescription?",
    answer: "Bring your ID. You will also be asked for your last name, date of birth, and the last five digits of your Social Security number.",
  },
  {
    question: "What Types Of Medical Marijuana Products And THC Limits Are Allowed In Texas?",
    answer: "Texas medical marijuana products include tinctures, gummies, lozenges, lotions, and patches. Vapor inhalation is allowed when a physician documents a medical need. The limit is 10 mg of THC per dose and 1 g of THC per package or inhalation device.",
  },
  {
    question: "Can I Smoke Medical Marijuana Or Grow My Own Plants At Home In Texas?",
    answer: "No, Texas does not allow smoking or home growing under the program.",
  },
  {
    question: "Can I Travel To Another State With My Texas Medical Marijuana?",
    answer: "Do not assume so. A Texas prescription does not give you legal protection in other states. Check federal rules and your destination’s laws before you travel.",
  },
  {
    question: "Can I Drive Or Be Drug Tested At Work If I Use Medical Marijuana In Texas?",
    answer: "Yes. Driving while intoxicated is illegal, even with a prescription. A prescription also does not, by itself, protect you from workplace drug testing or employer policies.",
  },
  {
    question: "Can I Own A Gun Or Keep A License To Carry With A Texas Medical Marijuana Prescription?",
    answer: "Texas DPS says program participation does not by itself disqualify you from a License to Carry. Federal firearm law is a separate matter, so speak with an attorney.",
  },
];

