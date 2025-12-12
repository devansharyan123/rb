"use client";

import React, { useMemo } from 'react';


export type BlurTextProps = {
text: string | React.ReactNode;
className?: string;
/** pixels of blur applied when blurred */
blurPx?: number;
/** whether text should be forced sharp (ignores hover) */
forceSharp?: boolean;
/** if true, disable hover behavior (useful for accessibility) */
disableHover?: boolean;
/** allow pointer events to pass through */
pointerEventsNone?: boolean;
};


export default function BlurText({
text,
className = '',
blurPx = 6,
forceSharp = false,
disableHover = false,
pointerEventsNone = false,
}: BlurTextProps) {
// We render the text twice: one blurred and one sharp, and crossfade via opacity.
// This avoids layout shift and keeps screen readers seeing the sharp text (via aria-hidden on blurred element).


const blurStyle = useMemo(() => ({ filter: `blur(${blurPx}px)` }), [blurPx]);


return (
<span
className={`inline-block relative group ${className}`}
aria-live="polite"
// When pointerEventsNone is true, make sure pointer events are disabled for the wrapper
style={{ pointerEvents: pointerEventsNone ? 'none' : undefined }}
>
{/* blurred layer */}
<span
aria-hidden={true}
className={`absolute inset-0 transition-opacity duration-300 ease-[cubic-bezier(.2,.9,.2,1)] group-hover:opacity-0 ${
forceSharp ? 'opacity-0' : 'opacity-100'
} ${disableHover ? '' : ''}`}
style={blurStyle}
>
<span className="block w-full h-full">
{typeof text === 'string' ? <span>{text}</span> : text}
</span>
</span>


{/* sharp layer (visible) */}
<span
className={`relative transition-opacity duration-300 ease-[cubic-bezier(.2,.9,.2,1)] ${
forceSharp ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
}`}
>
{/* we keep the DOM content identical so readouts stay consistent */}
{typeof text === 'string' ? <span>{text}</span> : text}
</span>


{/* Fallback accessible text for users with reduced motion preferences */}
<style jsx>{`
@media (prefers-reduced-motion: reduce) {
.group:hover .group-hover\\:opacity-100 {
opacity: 1 !important;
}
.group:hover .group-hover\\:opacity-0 {
opacity: 0 !important;
}
}
`}</style>
</span>
);
}