import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Typeset concept mark, to be replaced when official brand assets are supplied.
export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "#ffdf00", color: "#151613", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, fontWeight: 700 }}>c</div>,
    size,
  );
}
