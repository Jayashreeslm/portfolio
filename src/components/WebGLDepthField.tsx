import React, { useEffect, useRef } from 'react';
import { useLenisScroll } from './LenisScrollWrapper';

/**
 * WebGL-accelerated 2.5D depth field canvas.
 * Renders layered depth planes & atmospheric particles responding to mouse tilt and scroll velocity.
 */
export const WebGLDepthField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { telemetryRef } = useLenisScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return;

    const vertexShaderSource = `
      attribute vec2 a_position;
      attribute float a_size;
      attribute float a_depth;
      attribute float a_seed;

      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform float u_scroll;
      uniform float u_velocity;
      uniform float u_time;

      varying float v_depth;
      varying float v_alpha;

      void main() {
        float parallaxX = (u_mouse.x - 0.5) * 48.0 * a_depth;
        float parallaxY = (u_mouse.y - 0.5) * 48.0 * a_depth;

        float scrollOffset = mod(a_position.y * u_resolution.y - u_scroll * (0.18 + a_depth * 0.42), u_resolution.y + 80.0) - 40.0;
        float driftX = sin(u_time * 0.35 + a_seed * 6.2831) * 14.0 * a_depth;

        vec2 pxPos = vec2(
          a_position.x * u_resolution.x + parallaxX + driftX,
          scrollOffset + parallaxY
        );

        vec2 clipSpace = (pxPos / u_resolution) * 2.0 - 1.0;
        gl_Position = vec4(clipSpace * vec2(1.0, -1.0), 0.0, 1.0);

        float speedBoost = clamp(abs(u_velocity) * 0.12, 0.0, 2.5);
        gl_PointSize = a_size * (0.65 + a_depth * 0.9) + speedBoost;

        v_depth = a_depth;
        v_alpha = 0.14 + a_depth * 0.34;
      }
    `;

    const fragmentShaderSource = `
      precision mediump float;
      varying float v_depth;
      varying float v_alpha;

      void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);
        float dist = length(coord);
        if (dist > 0.5) discard;

        // Depth-of-field bokeh softness: far points softer, near points crisp
        float edge = mix(0.08, 0.45, 1.0 - v_depth);
        float circle = smoothstep(0.5, edge, dist);

        vec3 iceBlue = vec3(0.490, 0.827, 0.988);
        vec3 brushedSilver = vec3(0.82, 0.88, 0.96);
        vec3 color = mix(brushedSilver, iceBlue, step(0.68, v_depth));

        gl_FragColor = vec4(color, circle * v_alpha);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const COUNT = window.innerWidth < 768 ? 55 : 115;
    const positions = new Float32Array(COUNT * 2);
    const sizes = new Float32Array(COUNT);
    const depths = new Float32Array(COUNT);
    const seeds = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      positions[i * 2] = Math.random();
      positions[i * 2 + 1] = Math.random();
      depths[i] = 0.15 + Math.random() * 0.85;
      sizes[i] = 2.0 + Math.random() * 3.8;
      seeds[i] = Math.random();
    }

    const bindAttr = (name: string, data: Float32Array, size: number) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return buffer;
    };

    const b1 = bindAttr('a_position', positions, 2);
    const b2 = bindAttr('a_size', sizes, 1);
    const b3 = bindAttr('a_depth', depths, 1);
    const b4 = bindAttr('a_seed', seeds, 1);

    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uScroll = gl.getUniformLocation(program, 'u_scroll');
    const uVel = gl.getUniformLocation(program, 'u_velocity');
    const uTime = gl.getUniformLocation(program, 'u_time');

    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const handlePointerMove = (e: PointerEvent) => {
      mouse.targetX = e.clientX / window.innerWidth;
      mouse.targetY = e.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform2f(uRes, window.innerWidth, window.innerHeight);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uScroll, telemetryRef.current.scrollY);
      gl.uniform1f(uVel, telemetryRef.current.velocity);
      gl.uniform1f(uTime, elapsed);

      gl.drawArrays(gl.POINTS, 0, COUNT);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(b1);
      gl.deleteBuffer(b2);
      gl.deleteBuffer(b3);
      gl.deleteBuffer(b4);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [telemetryRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-80"
    />
  );
};
