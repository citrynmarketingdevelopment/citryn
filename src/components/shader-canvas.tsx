"use client";

import { useEffect, useRef } from "react";
import { fragmentShader, vertexShader } from "./shader-source";
import styles from "./home.module.css";

export default function ShaderCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;
    let frame = 0, elapsed = 0, last = 0, visible = true, lost = false;
    let program: WebGLProgram | null = null, buffer: WebGLBuffer | null = null;
    const shaders: WebGLShader[] = [];
    let uTime: WebGLUniformLocation | null, uResolution: WebGLUniformLocation | null, uDark: WebGLUniformLocation | null;
    const paused = () => document.documentElement.dataset.paused === "true";
    function draw() {
      if (!program || lost) return;
      gl!.useProgram(program);
      gl!.uniform1f(uTime, elapsed);
      gl!.uniform2f(uResolution, canvas.width, canvas.height);
      gl!.uniform1f(uDark, document.documentElement.dataset.theme === "dark" ? 1 : 0);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      canvas.dataset.ready = "true";
    }
    function loop(now: number) {
      frame = 0;
      if (paused() || !visible || document.hidden || lost) { last = 0; return; }
      // The slow field needs only 30fps; avoid unnecessary GPU draws.
      if (last && now-last < 1000/30) { frame = requestAnimationFrame(loop); return; }
      if (last) elapsed += Math.min((now-last)/1000,.1);
      last = now; draw(); frame = requestAnimationFrame(loop);
    }
    function sync() {
      cancelAnimationFrame(frame); frame = 0; last = 0; draw();
      if (!paused() && visible && !document.hidden && !lost) frame = requestAnimationFrame(loop);
      canvas.dataset.running = String(!paused() && visible && !document.hidden && !lost);
    }
    function resize() {
      const rect = canvas.getBoundingClientRect();
      // The field is soft, so a reduced backing resolution is visually identical and far cheaper.
      const scale = rect.width < 768 ? .5 : .6;
      canvas.width = Math.max(1,Math.round(rect.width*scale)); canvas.height = Math.max(1,Math.round(rect.height*scale));
      gl!.viewport(0,0,canvas.width,canvas.height); draw();
    }
    function init() {
      try {
        const compile = (type: number, source: string) => {
          const shader = gl!.createShader(type)!; shaders.push(shader);
          gl!.shaderSource(shader,source); gl!.compileShader(shader);
          if (!gl!.getShaderParameter(shader,gl!.COMPILE_STATUS)) throw new Error("Shader unavailable");
          return shader;
        };
        program = gl!.createProgram()!;
        gl!.attachShader(program,compile(gl!.VERTEX_SHADER,vertexShader));
        gl!.attachShader(program,compile(gl!.FRAGMENT_SHADER,fragmentShader)); gl!.linkProgram(program);
        if (!gl!.getProgramParameter(program,gl!.LINK_STATUS)) throw new Error("Shader unavailable");
        gl!.useProgram(program); buffer = gl!.createBuffer(); gl!.bindBuffer(gl!.ARRAY_BUFFER,buffer);
        gl!.bufferData(gl!.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl!.STATIC_DRAW);
        const position = gl!.getAttribLocation(program,"position"); gl!.enableVertexAttribArray(position); gl!.vertexAttribPointer(position,2,gl!.FLOAT,false,0,0);
        uTime=gl!.getUniformLocation(program,"time");uResolution=gl!.getUniformLocation(program,"resolution");uDark=gl!.getUniformLocation(program,"dark");
        resize(); sync();
      } catch { lost=true; cancelAnimationFrame(frame); canvas.dataset.ready="false"; canvas.dataset.running="false"; }
    }
    const onLost = (e: Event) => { e.preventDefault(); lost=true; cancelAnimationFrame(frame); canvas.dataset.ready="false"; canvas.dataset.running="false"; };
    const onRestored = () => { lost=false; shaders.length=0; init(); };
    const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; sync(); }); visibilityObserver.observe(canvas);
    window.addEventListener("citryn-render-settings",sync); document.addEventListener("visibilitychange",sync);
    canvas.addEventListener("webglcontextlost",onLost); canvas.addEventListener("webglcontextrestored",onRestored);
    init();
    return () => {
      cancelAnimationFrame(frame); resizeObserver.disconnect(); visibilityObserver.disconnect();
      window.removeEventListener("citryn-render-settings",sync); document.removeEventListener("visibilitychange",sync);
      canvas.removeEventListener("webglcontextlost",onLost); canvas.removeEventListener("webglcontextrestored",onRestored);
      gl.deleteBuffer(buffer); gl.deleteProgram(program); shaders.forEach(shader=>gl.deleteShader(shader));
    };
  }, []);
  return <canvas ref={ref} className={styles.field} aria-hidden="true"/>;
}
