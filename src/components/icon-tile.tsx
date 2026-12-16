import type { Icon } from "@phosphor-icons/react";
import styles from "./home.module.css";
import interaction from "./ui/interactions.module.css";

export function IconTile({ icon: Glyph, gesture = "lift" }: {
  icon: Icon;
  gesture?: "lift" | "draw" | "plane";
}) {
  return <span className={`${styles.iconTile} ${interaction.iconTile}`} data-gesture={gesture} aria-hidden="true">
    <Glyph size={28} weight="duotone" focusable="false"/>
  </span>;
}
