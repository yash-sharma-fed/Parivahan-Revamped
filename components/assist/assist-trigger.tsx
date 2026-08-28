"use client";

import { Sparkles } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";

export function AssistTrigger({ query, children = "Assisted Mode", ...props }: ButtonProps & { query?: string }) {
  return <Button variant="assisted" {...props} onClick={(event) => { props.onClick?.(event); window.dispatchEvent(new CustomEvent("parivahan:assist", { detail: { query } })); }}><Sparkles className="size-5" strokeWidth={1.75} aria-hidden="true" />{children}</Button>;
}
