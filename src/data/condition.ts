import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Brain,
  BrainCircuit,
  Dumbbell,
  Flame,
  Heart,
  HeartHandshake,
  HeartPulse,
  Microscope,
  Pill,
  ShieldPlus,
  Wind,
  Zap,
} from "lucide-react";

export type QualifyingCondition = {
  name: string;
  icon: LucideIcon;
};

export const qualifyingConditions: QualifyingCondition[] = [
  { name: "Epilepsy and other seizure disorders", icon: Zap },
  { name: "Multiple sclerosis (MS)", icon: ShieldPlus },
  { name: "Amyotrophic lateral sclerosis (ALS)", icon: Activity },
  { name: "Spasticity", icon: Dumbbell },
  { name: "Traumatic brain injury (TBI)", icon: BrainCircuit },
  { name: "Incurable neurodegenerative diseases", icon: Wind },
  { name: "Autism", icon: Brain },
  { name: "Chronic pain", icon: Flame },
  { name: "Crohn''s disease", icon: Pill },
  { name: "Post-traumatic stress disorder (PTSD)", icon: HeartPulse },
  { name: "Cancer", icon: Microscope },
  { name: "Terminal illness", icon: HeartHandshake },
  { name: "Patients receiving hospice care or palliative care", icon: Heart },
];

export const conditionsIntro =
  "Texas law allows a registered physician to prescribe low-THC cannabis to patients diagnosed with certain medical conditions. The list consists of:";

export const conditionsDisclaimer =
  "Having a qualifying diagnosis doesn’t guarantee a prescription. Your physician decides after your evaluation whether low-THC cannabis is appropriate for your health needs.";

export const multipleConditionsTitle =
  "What if you have more than one qualifying condition?";

export const multipleConditionsCopy =
  "Having multiple diagnoses does not automatically mean you will receive a prescription. Your physician will review your medical history, symptoms, current treatments, and overall health before deciding. Be sure to discuss all your diagnosed conditions during your appointment.";
