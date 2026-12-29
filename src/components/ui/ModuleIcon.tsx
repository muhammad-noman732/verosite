import {
  BarChart3,
  ClipboardCheck,
  HardHat,
  KanbanSquare,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { ModuleItem } from "@/types/content";

interface ModuleIconProps {
  name: ModuleItem["icon"];
  className?: string;
}

export function ModuleIcon({
  name,
  className = "h-7 w-7 stroke-[1.35]",
}: ModuleIconProps) {
  switch (name) {
    case "clipboard":
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case "kanban":
      return <KanbanSquare className={className} aria-hidden="true" />;
    case "users":
      return <HardHat className={className} aria-hidden="true" />;
    case "truck":
      return <Truck className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "chart":
      return <BarChart3 className={className} aria-hidden="true" />;
  }
}
