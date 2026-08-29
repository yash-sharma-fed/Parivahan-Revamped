"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils/cn";

/**
 * The page-level scrim behind every modal.
 *
 * Solid black at 60% opacity, the range mainstream accessible design systems settle on
 * (Material, GOV.UK, Carbon) to suppress background content without hiding page context.
 * Below roughly 40% a scrim stops separating a light modal panel from a light page, which
 * fails WCAG 2.1 SC 1.4.11 for the panel's own edges.
 *
 * Covers the viewport rather than the panel, so no partially dimmed content is left visible.
 * Kept in one place so a modal cannot quietly drift to a lighter backdrop.
 */
export function DialogScrim({ className }: { className?: string }) {
  return <Dialog.Overlay className={cn("fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm", className)} />;
}
