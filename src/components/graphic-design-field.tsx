"use client";
import dynamic from "next/dynamic";
const ShaderCanvas = dynamic(() => import("./shader-canvas"), { ssr: false });
export function GraphicDesignField() { return <ShaderCanvas/>; }
