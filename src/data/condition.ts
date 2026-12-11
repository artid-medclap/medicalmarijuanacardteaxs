import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Brain,
  Flame,
  Heart,
  Microscope,
  Pill,
  ShieldPlus,
  Wind,
  Zap,
  HeartHandshake,
  Accessibility,
  Shield,
  Scan,
  BrainCircuitIcon,
  Dumbbell,
  HeartPulse,
  ScanFace
} from "lucide-react";

export type QualifyingCondition = {
  name: string;
  icon: LucideIcon;
};

export const qualifyingConditions: QualifyingCondition[] = [
  { name: "Epilepsy", icon: Zap },
  { name: "Seizure Disorders", icon: Activity },
  { name: "Multiple Sclerosis", icon: ShieldPlus },
  { name: "Spasticity", icon: Dumbbell },
  { name: "Autism", icon: Brain },
  { name: "Cancer", icon: Microscope },
  { name: "ALS", icon: Heart },
  { name: "PTSD", icon: HeartPulse },
  { name: "Chronic Pain", icon: Flame },
  { name: "Traumatic Brain Injury", icon: BrainCircuitIcon },
  { name: "Neurodegenerative Diseases", icon: Wind },
  { name: "Inflammatory Bowel Disease", icon: Pill },
  {
    name: "Terminal illnesses, including hospice or palliative care patients",
    icon: HeartHandshake,
  },
];

export const conditionsDisclaimer =
  "Texas physicians evaluate patients under the Compassionate Use Program according to applicable state requirements. Eligibility is determined on an individual basis.";