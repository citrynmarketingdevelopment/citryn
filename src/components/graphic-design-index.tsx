import { PreviewIndex } from "./ui/preview-index";
import { deliverables, studyImage, studyNote } from "@/content/graphic-design";

export function GraphicDesignIndex() {
  return <PreviewIndex id="design" initialIndex={3} note={studyNote}
    items={deliverables.map(({ image, ...item }) => ({ ...item, src: studyImage(image) }))}/>;
}
