import type { ComponentProps } from "react";
import forge from "../home.module.css";
import styles from "./interactions.module.css";

type Variant = "primary" | "secondary" | "glass" | "gold";
function classes(variant: Variant, className: string) {
  return `${forge.button} ${variant === "glass" ? `${forge.glassButton} ${forge.glass}` : variant === "gold" ? styles.gold : `${forge[variant]} ${forge.chrome}`} ${styles.press} ${className}`;
}
/** Native anchors preserve immediate navigation, open-in-new-tab, and SSR. */
export function ActionLink({ variant = "primary", className = "", ...props }: ComponentProps<"a"> & { variant?: Variant }) {
  return <a {...props} className={classes(variant, className)}/>;
}
export function ActionButton({ variant = "secondary", className = "", type = "button", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button {...props} type={type} className={classes(variant, className)}/>;
}
export function TextLink({ className = "", ...props }: ComponentProps<"a">) {
  return <a {...props} className={`${styles.textLink} ${className}`}/>;
}
