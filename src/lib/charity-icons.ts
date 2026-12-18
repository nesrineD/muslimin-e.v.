import {
  HandHeart,
  HeartPulse,
  School,
  Soup,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import type { CharityProjectId } from "@/lib/constants";

export const CHARITY_ICONS: Record<CharityProjectId, LucideIcon> = {
  krankenhaeuser: HeartPulse,
  brotfabrik: Wheat,
  schule: School,
  patenschaften: HandHeart,
  "essensspenden-berlin": Soup,
};
