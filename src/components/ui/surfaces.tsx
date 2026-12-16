import type { ComponentProps, ReactNode } from "react";
import styles from "./interactions.module.css";

export function HighlightSurface({ className = "", ...props }: ComponentProps<"div">) {
  return <div {...props} className={`${styles.highlight} ${className}`}/>;
}
/** Key this component by selection for a short entrance; content is visible in SSR. */
export function PreviewTransition({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.preview} ${className}`}>{children}</div>;
}
