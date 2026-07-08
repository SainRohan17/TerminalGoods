"use client";

import { ReactNode } from "react";
import { useReveal } from "@/lib/useReveal";

export function Reveal({
    children,
    className = "",
    delay = 0,
    id,
}: {
    children: ReactNode;
    className?: string;
    delay?: 0 | 1 | 2 | 3 | 4;
    id?: string;
}) {
    useReveal();
    const delayClass = delay > 0 ? ` reveal-delay-${delay}` : "";
    return (
        <div id={id} className={`reveal${delayClass} ${className}`.trim()}>{children}</div>
    );
}
