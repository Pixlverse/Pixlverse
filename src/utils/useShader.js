import { useEffect, useRef } from "react";
import { IS_PRERENDER } from "./prerender";

/**
 * Runs a WebGL program on a canvas, only while it is on screen.
 * `setup(gl, program)` uploads the geometry and returns a function that draws
 * one frame, given { seconds, still, lean, width, height }. `lean` follows the
 * pointer, -0.5 to 0.5 each way. With reduced motion it draws one still frame,
 * and without WebGL the canvas simply stays empty.
 */
export default function useShader(vertex, fragment, setup, sharpness = 1) {
  const ref = useRef(null);
  const first = useRef({ vertex, fragment, setup, sharpness });

  useEffect(() => {
    const canvas = ref.current;
    const use = first.current;
    const gl = !IS_PRERENDER && canvas.getContext("webgl", { antialias: use.sharpness > 1 });
    if (!gl) return;
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, use.vertex], [gl.FRAGMENT_SHADER, use.fragment]].forEach(([kind, source]) => {
      const shader = gl.createShader(kind);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const paint = use.setup(gl, program);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const aim = [0, 0];
    const lean = [0, 0];
    let frame = 0;
    const draw = (ms) => {
      lean.forEach((v, k) => { lean[k] += (aim[k] - v) * 0.04; });
      paint({ seconds: ms / 1000, still, lean, width: canvas.width, height: canvas.height });
    };
    const loop = (ms) => {
      draw(ms);
      frame = requestAnimationFrame(loop);
    };
    const size = new ResizeObserver(([{ contentRect: r }]) => {
      const scale = Math.min(window.devicePixelRatio || 1, use.sharpness);
      canvas.width = Math.round(r.width * scale);
      canvas.height = Math.round(r.height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(performance.now());
    });
    size.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    seen.observe(canvas);
    const follow = (e) => {
      aim[0] = e.clientX / window.innerWidth - 0.5;
      aim[1] = 0.5 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", follow);
    };
  }, []);

  return ref;
}
