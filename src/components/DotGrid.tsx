import {type CSSProperties, useEffect, useRef} from 'react';

import './DotGrid.css';

const VERTEX = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aMotion;
layout(location = 2) in vec2 aState;

uniform vec2 uResolution;
uniform float uSize;
uniform float uSwell;
uniform float uStretch;
uniform float uGlow;

out vec2 vLocal;
out vec2 vPoint;
out float vLength;
out float vRadius;
out float vEnergy;

void main() {
  float energy = aState.x;
  float radius = 0.5 * uSize * aState.y * (1.0 + uSwell * energy);
  float speed = length(aMotion.zw);
  float angle = speed > 0.001 ? atan(aMotion.w, aMotion.z) : 0.0;
  float axis = floor(angle / 1.5707963 + 0.5) * 1.5707963;
  angle = axis + (angle - axis) * smoothstep(8.0, 70.0, speed);
  vec2 dir = vec2(cos(angle), sin(angle));
  float halfLength = min(uSize * 2.0, speed * uStretch * 0.02);
  float pad = radius * (1.0 + uGlow * energy * 2.5) + 2.0;
  vec2 local = aCorner * vec2(halfLength + pad, pad);
  vec2 point = aMotion.xy + dir * local.x + vec2(-dir.y, dir.x) * local.y;
  vLocal = local;
  vPoint = point;
  vLength = halfLength;
  vRadius = radius;
  vEnergy = energy;
  vec2 clip = point / uResolution * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;

in vec2 vLocal;
in vec2 vPoint;
in float vLength;
in float vRadius;
in float vEnergy;

uniform vec2 uResolution;
uniform vec3 uBase;
uniform vec3 uActive;
uniform float uGlow;
uniform float uOpacity;
uniform float uFade;
uniform int uShape;

out vec4 outColor;

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  float d;
  if (uShape == 1) {
    float corner = vRadius * 0.3;
    vec2 q = abs(vLocal) - vec2(vLength + vRadius, vRadius) + corner;
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  } else {
    d = length(vec2(max(abs(vLocal.x) - vLength, 0.0), vLocal.y)) - vRadius;
  }
  float aa = max(fwidth(d), 0.0001);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);
  float halo = uGlow * vEnergy * 0.45 * exp(-max(d, 0.0) / max(vRadius * 1.3, 0.6));
  float alpha = body + (1.0 - body) * halo;
  vec3 color = mix(uBase, uActive, clamp(vEnergy * 1.1, 0.0, 1.0));
  float fade = 1.0;
  if (uFade > 0.0) {
    vec2 edge = min(vPoint, uResolution - vPoint) / (uFade * 0.4 * min(uResolution.x, uResolution.y));
    fade = smootherstep01(edge.x) * smootherstep01(edge.y);
  }
  alpha *= uOpacity * fade;
  outColor = vec4(color * alpha, alpha);
}
`;

type RgbTuple = [number, number, number];

function toRgb(color: string): RgbTuple {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(color).trim());
  if (!match) return [1, 1, 1];
  const hex =
    match[1].length === 3
      ? match[1].replace(/./g, (digit) => digit + digit)
      : match[1];
  return [
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255,
  ];
}

function smootherstep(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function backOut(t: number): number {
  const s = 1.9;
  const x = t - 1;
  return 1 + x * x * ((s + 1) * x + s);
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface ShockWave {
  x: number;
  y: number;
  start: number;
}

interface ActiveShock extends ShockWave {
  front: number;
  amplitude: number;
}

interface DotGridEngine {
  rebuild: () => void;
  refresh: () => void;
}

export interface DotGridProps {
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  proximity?: number;
  strength?: number;
  bounce?: number;
  tension?: number;
  returnDuration?: number;
  shockRadius?: number;
  shockStrength?: number;
  swell?: number;
  stretch?: number;
  glow?: number;
  shape?: 'circle' | 'square';
  fade?: number;
  opacity?: number;
  intro?: boolean;
  mouseInteraction?: boolean;
  clickShock?: boolean;
  paused?: boolean;
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

export function DotGrid({
  dotSize = 2.4,
  gap = 26,
  baseColor = '#262c25',
  activeColor = '#53783d',
  proximity = 120,
  strength = 0.55,
  bounce = 0.42,
  tension = 0.22,
  returnDuration = 0.9,
  shockRadius = 240,
  shockStrength = 2.2,
  swell = 0.35,
  stretch = 0.2,
  glow = 0.14,
  shape = 'circle',
  fade = 0.18,
  opacity = 0.48,
  intro = false,
  mouseInteraction = true,
  clickShock = true,
  paused = false,
  dpr = 1.5,
  className = '',
  style,
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<DotGridEngine | null>(null);

  const settings = {
    dotSize,
    gap,
    baseColor,
    activeColor,
    proximity,
    strength,
    bounce,
    tension,
    returnDuration,
    shockRadius,
    shockStrength,
    swell,
    stretch,
    glow,
    shape,
    fade,
    opacity,
    intro,
    mouseInteraction,
    clickShock,
    paused,
    dpr,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  const colorsRef = useRef<{
    baseKey: string;
    activeKey: string;
    base: RgbTuple;
    active: RgbTuple;
  }>({
    baseKey: baseColor,
    activeKey: activeColor,
    base: toRgb(baseColor),
    active: toRgb(activeColor),
  });
  if (colorsRef.current.baseKey !== baseColor) {
    colorsRef.current.baseKey = baseColor;
    colorsRef.current.base = toRgb(baseColor);
  }
  if (colorsRef.current.activeKey !== activeColor) {
    colorsRef.current.activeKey = activeColor;
    colorsRef.current.active = toRgb(activeColor);
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    if (!gl) return undefined;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vert || !frag || !program) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      if (program) gl.deleteProgram(program);
      return undefined;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return undefined;
    }

    const uniforms = {
      uResolution: gl.getUniformLocation(program, 'uResolution'),
      uSize: gl.getUniformLocation(program, 'uSize'),
      uSwell: gl.getUniformLocation(program, 'uSwell'),
      uStretch: gl.getUniformLocation(program, 'uStretch'),
      uGlow: gl.getUniformLocation(program, 'uGlow'),
      uBase: gl.getUniformLocation(program, 'uBase'),
      uActive: gl.getUniformLocation(program, 'uActive'),
      uOpacity: gl.getUniformLocation(program, 'uOpacity'),
      uFade: gl.getUniformLocation(program, 'uFade'),
      uShape: gl.getUniformLocation(program, 'uShape'),
    };

    const vao = gl.createVertexArray();
    const cornerBuffer = gl.createBuffer();
    const instanceBuffer = gl.createBuffer();
    if (!vao || !cornerBuffer || !instanceBuffer) {
      if (vao) gl.deleteVertexArray(vao);
      if (cornerBuffer) gl.deleteBuffer(cornerBuffer);
      if (instanceBuffer) gl.deleteBuffer(instanceBuffer);
      gl.deleteProgram(program);
      return undefined;
    }

    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 24, 16);
    gl.vertexAttribDivisor(2, 1);
    gl.bindVertexArray(null);

    const reduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const view = {width: 0, height: 0, left: 0, top: 0, ratio: 1};
    const grid = {
      count: 0,
      cols: 1,
      rows: 1,
      cell: 1,
      centerX: 0,
      centerY: 0,
      reach: 1,
    };

    let rest = new Float32Array(0);
    let offset = new Float32Array(0);
    let velocity = new Float32Array(0);
    let force = new Float32Array(0);
    let next = new Float32Array(0);
    let wave = new Float32Array(0);
    let energy = new Float32Array(0);
    let instances = new Float32Array(0);

    const pointer = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      time: 0,
      inside: false,
      presence: 0,
    };
    const shocks: ShockWave[] = [];
    const activeShocks: ActiveShock[] = [];

    let introStart: number | null =
      settingsRef.current.intro && !reduced ? -1 : null;
    let visible = true;
    let contextLost = false;
    let raf = 0;
    let last = 0;

    const rebuild = () => {
      if (contextLost) return;
      const {dotSize: size, gap: spacing} = settingsRef.current;
      const cell = Math.max(2, size + spacing);
      const cols = Math.max(1, Math.floor((view.width + spacing) / cell));
      const rows = Math.max(1, Math.floor((view.height + spacing) / cell));
      const startX = (view.width - (cols * cell - spacing)) / 2 + size / 2;
      const startY = (view.height - (rows * cell - spacing)) / 2 + size / 2;
      const count = cols * rows;

      rest = new Float32Array(count * 2);
      offset = new Float32Array(count * 2);
      velocity = new Float32Array(count * 2);
      force = new Float32Array(count * 2);
      next = new Float32Array(count * 2);
      wave = new Float32Array(count * 4);
      energy = new Float32Array(count);
      instances = new Float32Array(count * 6);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const index = (row * cols + col) * 2;
          rest[index] = startX + col * cell;
          rest[index + 1] = startY + row * cell;
        }
      }

      grid.count = count;
      grid.cols = cols;
      grid.rows = rows;
      grid.cell = cell;
      grid.centerX = view.width / 2;
      grid.centerY = view.height / 2;
      grid.reach = Math.hypot(view.width, view.height) / 2;

      gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, instances.byteLength, gl.DYNAMIC_DRAW);
    };

    const render = (now: number) => {
      if (contextLost || grid.count === 0) return;
      const s = settingsRef.current;
      const radius = Math.max(1, s.proximity);
      const introAge =
        introStart === null
          ? Infinity
          : introStart < 0
            ? 0
            : (now - introStart) / 1000;
      const introFront = introAge * grid.reach * 1.25;
      const introBand = grid.cell * 4;
      const checkPointer = pointer.presence > 0.001;
      const radiusSq = radius * radius;

      for (let i = 0; i < grid.count; i++) {
        const index = i * 2;
        const source = i * 4;
        const x = rest[index] + offset[index] + wave[source];
        const y = rest[index + 1] + offset[index + 1] + wave[source + 1];
        let glowing = energy[i];

        if (checkPointer) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const lit =
              smootherstep(1 - dist / radius) * 0.36 * pointer.presence;
            if (lit > glowing) glowing = lit;
          }
        }

        let scale = 1;
        if (introStart !== null) {
          const distance = Math.hypot(
            rest[index] - grid.centerX,
            rest[index + 1] - grid.centerY,
          );
          const appear = Math.min(
            1,
            Math.max(0, (introFront - distance) / introBand),
          );
          scale = appear >= 1 ? 1 : Math.max(0, backOut(appear));
          const popGlow = Math.sin(appear * Math.PI) * 0.5;
          if (popGlow > glowing) glowing = popGlow;
        }

        const target = i * 6;
        instances[target] = x;
        instances[target + 1] = y;
        instances[target + 2] = velocity[index] + wave[source + 2];
        instances[target + 3] = velocity[index + 1] + wave[source + 3];
        instances[target + 4] = glowing;
        instances[target + 5] = scale;
      }

      const {base, active} = colorsRef.current;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(program);
      gl.uniform2f(uniforms.uResolution, view.width, view.height);
      gl.uniform1f(uniforms.uSize, Math.max(0.5, s.dotSize));
      gl.uniform1f(uniforms.uSwell, reduced ? 0 : Math.max(0, s.swell));
      gl.uniform1f(uniforms.uStretch, reduced ? 0 : Math.max(0, s.stretch));
      gl.uniform1f(uniforms.uGlow, Math.max(0, s.glow));
      gl.uniform3f(uniforms.uBase, base[0], base[1], base[2]);
      gl.uniform3f(uniforms.uActive, active[0], active[1], active[2]);
      gl.uniform1f(uniforms.uOpacity, Math.min(1, Math.max(0, s.opacity)));
      gl.uniform1f(uniforms.uFade, Math.min(1, Math.max(0, s.fade)));
      gl.uniform1i(uniforms.uShape, s.shape === 'square' ? 1 : 0);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, instances);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, grid.count);
      gl.bindVertexArray(null);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const maxDpr = settingsRef.current.dpr ?? window.devicePixelRatio ?? 1;
      const ratio = Math.min(window.devicePixelRatio || 1, maxDpr, 2);
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));

      view.left = rect.left;
      view.top = rect.top;

      if (width === view.width && height === view.height && ratio === view.ratio) {
        return;
      }

      view.width = width;
      view.height = height;
      view.ratio = ratio;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      rebuild();
      render(performance.now());
    };

    const step = (dt: number, now: number) => {
      const s = settingsRef.current;
      const motion = reduced ? 0 : 1;
      const zeta = 1 - 0.85 * Math.min(1, Math.max(0, s.bounce));
      const omega = 4 / (zeta * Math.max(0.2, s.returnDuration));
      const stiffness = omega * omega;
      const damping = 2 * zeta * omega;
      const radius = Math.max(1, s.proximity);
      const radiusSq = radius * radius;
      const speed = Math.hypot(pointer.vx, pointer.vy);
      const drive =
        s.mouseInteraction && pointer.inside && speed > 1
          ? 6200 * Math.tanh(speed / 900) * s.strength * motion
          : 0;
      const dirX = speed > 0.001 ? pointer.vx / speed : 0;
      const dirY = speed > 0.001 ? pointer.vy / speed : 0;
      const width = grid.cell * 1.4;
      const travel = 650;
      const hasShocks = shocks.length > 0;

      activeShocks.length = 0;
      if (hasShocks) {
        const invRadius = 1 / Math.max(1, s.shockRadius);
        const ampScale = s.shockStrength * grid.cell * 0.24 * motion;
        for (let i = 0; i < shocks.length; i++) {
          const shock = shocks[i];
          const front = ((now - shock.start) / 1000) * travel;
          const power = smootherstep(1 - front * invRadius);
          activeShocks.push({
            x: shock.x,
            y: shock.y,
            start: shock.start,
            front,
            amplitude: power * ampScale,
          });
        }
      }

      const coupling =
        s.tension > 0
          ? (Math.max(0, s.tension) * 900) ** 2 / (grid.cell * grid.cell)
          : 0;
      const viscosity = Math.sqrt(coupling) * 0.06;
      const limit = Math.sqrt(stiffness + 8 * coupling) + damping + 8 * viscosity;
      // Cap sub-steps tightly so spring wave stays smooth without spiking CPU
      const steps = Math.min(
        8,
        Math.max(1, Math.ceil(dt / Math.min(1 / 90, 1.2 / limit))),
      );
      const h = dt / steps;

      for (let i = 0; i < grid.count; i++) {
        const index = i * 2;
        const rx = rest[index];
        const ry = rest[index + 1];
        let ax = 0;
        let ay = 0;

        if (drive > 0) {
          const ex = rx + offset[index] - pointer.x;
          const ey = ry + offset[index + 1] - pointer.y;
          const distSq = ex * ex + ey * ey;
          if (distSq < radiusSq) {
            const distance = Math.sqrt(distSq);
            const weight = smootherstep(1 - distance / radius) * drive;
            const nx = distance > 0.001 ? ex / distance : 0;
            const ny = distance > 0.001 ? ey / distance : 0;
            ax += weight * (dirX + nx * 0.6);
            ay += weight * (dirY + ny * 0.6);
          }
        }

        let wx = 0;
        let wy = 0;
        let wvx = 0;
        let wvy = 0;

        if (hasShocks) {
          for (let j = 0; j < activeShocks.length; j++) {
            const shock = activeShocks[j];
            if (shock.amplitude <= 0) continue;
            const ex = rx - shock.x;
            const ey = ry - shock.y;
            const distance = Math.hypot(ex, ey);
            const u = (distance - shock.front) / width;
            if (Math.abs(u) < 3 && distance > 0.001) {
              const nx = ex / distance;
              const ny = ey / distance;
              const profile = Math.exp(-u * u);
              const push = shock.amplitude * profile;
              const rate = ((shock.amplitude * 2 * u * profile) / width) * travel;
              wx += nx * push;
              wy += ny * push;
              wvx += nx * rate;
              wvy += ny * rate;
              ax += nx * push * stiffness * 0.35;
              ay += ny * push * stiffness * 0.35;
            }
          }
        }

        force[index] = ax;
        force[index + 1] = ay;
        const target = i * 4;
        wave[target] = wx;
        wave[target + 1] = wy;
        wave[target + 2] = wvx;
        wave[target + 3] = wvy;
      }

      const {cols, rows} = grid;
      const stride = cols * 2;
      for (let n = 0; n < steps; n++) {
        for (let row = 0; row < rows; row++) {
          const rowStart = row * stride;
          for (let col = 0; col < cols; col++) {
            const index = rowStart + col * 2;
            const ox = offset[index];
            const oy = offset[index + 1];
            const vx = velocity[index];
            const vy = velocity[index + 1];

            let ax = force[index] - stiffness * ox - damping * vx;
            let ay = force[index + 1] - stiffness * oy - damping * vy;

            if (coupling > 0) {
              let lx = -4 * ox;
              let ly = -4 * oy;
              let mx = -4 * vx;
              let my = -4 * vy;
              if (col > 0) {
                lx += offset[index - 2];
                ly += offset[index - 1];
                mx += velocity[index - 2];
                my += velocity[index - 1];
              }
              if (col < cols - 1) {
                lx += offset[index + 2];
                ly += offset[index + 3];
                mx += velocity[index + 2];
                my += velocity[index + 3];
              }
              if (row > 0) {
                lx += offset[index - stride];
                ly += offset[index - stride + 1];
                mx += velocity[index - stride];
                my += velocity[index - stride + 1];
              }
              if (row < rows - 1) {
                lx += offset[index + stride];
                ly += offset[index + stride + 1];
                mx += velocity[index + stride];
                my += velocity[index + stride + 1];
              }
              ax += coupling * lx + viscosity * mx;
              ay += coupling * ly + viscosity * my;
            }

            next[index] = vx + ax * h;
            next[index + 1] = vy + ay * h;
          }
        }
        for (let i = 0; i < offset.length; i++) {
          velocity[i] = next[i];
          offset[i] += velocity[i] * h;
        }
      }

      const invCellDisp = 1 / (grid.cell * 2.2);
      for (let i = 0; i < grid.count; i++) {
        const index = i * 2;
        const target = i * 4;
        const e =
          (Math.hypot(
            velocity[index] + wave[target + 2],
            velocity[index + 1] + wave[target + 3],
          ) /
            380) *
            0.85 +
          Math.hypot(offset[index] + wave[target], offset[index + 1] + wave[target + 1]) *
            invCellDisp *
            0.35;
        energy[i] = e > 1 ? 1 : e;
      }

      if (hasShocks) {
        for (let i = shocks.length - 1; i >= 0; i--) {
          if (activeShocks[i].front > s.shockRadius + width * 3) {
            shocks.splice(i, 1);
          }
        }
      }

      const decay = 1 - Math.exp(-dt / 0.08);
      pointer.vx -= pointer.vx * decay;
      pointer.vy -= pointer.vy * decay;
      const presenceTarget = s.mouseInteraction && pointer.inside ? 1 : 0;
      pointer.presence +=
        (presenceTarget - pointer.presence) * (1 - Math.exp(-dt / 0.2));
    };

    const settled = (now: number) => {
      if (shocks.length > 0) return false;
      if (introStart !== null) {
        if (introStart < 0 || (now - introStart) / 1000 < 1.6) return false;
        introStart = null;
      }
      if (Math.abs(pointer.vx) + Math.abs(pointer.vy) > 1) return false;
      const presenceTarget =
        settingsRef.current.mouseInteraction && pointer.inside ? 1 : 0;
      if (Math.abs(presenceTarget - pointer.presence) > 0.002) return false;
      for (let i = 0; i < offset.length; i++) {
        if (Math.abs(offset[i]) > 0.02 || Math.abs(velocity[i]) > 0.5) {
          return false;
        }
      }
      return true;
    };

    const frame = (now: number) => {
      raf = 0;
      if (settingsRef.current.paused || !visible || contextLost) return;
      if (introStart !== null && introStart < 0) introStart = now;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      step(dt, now);
      render(now);
      if (!settled(now)) {
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (raf || settingsRef.current.paused || !visible || contextLost) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      if (!settingsRef.current.mouseInteraction) return;
      const x = event.clientX - view.left;
      const y = event.clientY - view.top;
      const inside = x >= 0 && y >= 0 && x <= view.width && y <= view.height;
      const time = event.timeStamp || performance.now();
      if (inside && pointer.inside && pointer.time) {
        const elapsed = Math.max(4, time - pointer.time) / 1000;
        const vx = (x - pointer.x) / elapsed;
        const vy = (y - pointer.y) / elapsed;
        pointer.vx += (vx - pointer.vx) * 0.6;
        pointer.vy += (vy - pointer.vy) * 0.6;
      } else {
        pointer.vx = 0;
        pointer.vy = 0;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.time = time;
      if (inside !== pointer.inside || inside) {
        pointer.inside = inside;
        wake();
      }
    };

    const onLeave = () => {
      pointer.inside = false;
      pointer.time = 0;
      wake();
    };

    const onOut = (event: PointerEvent) => {
      if (!event.relatedTarget) onLeave();
    };

    const onDown = (event: PointerEvent) => {
      if (!settingsRef.current.clickShock || reduced) return;
      const x = event.clientX - view.left;
      const y = event.clientY - view.top;
      if (x < 0 || y < 0 || x > view.width || y > view.height) return;
      shocks.push({x, y, start: performance.now()});
      if (shocks.length > 4) shocks.shift();
      wake();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onContextRestored = () => {
      contextLost = false;
      rebuild();
      render(performance.now());
    };

    window.addEventListener('pointermove', onMove, {passive: true});
    window.addEventListener('pointerdown', onDown, {passive: true});
    window.addEventListener('pointerout', onOut);
    window.addEventListener('blur', onLeave);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      wake();
    });
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    visibilityObserver.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      } else {
        wake();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    if (!reduced) wake();

    engineRef.current = {
      rebuild: () => {
        rebuild();
        render(performance.now());
        wake();
      },
      refresh: () => {
        render(performance.now());
        wake();
      },
    };

    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerout', onOut);
      window.removeEventListener('blur', onLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      document.removeEventListener('visibilitychange', onVisibility);
      if (!contextLost) {
        gl.deleteBuffer(cornerBuffer);
        gl.deleteBuffer(instanceBuffer);
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
      }
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.rebuild();
  }, [dotSize, gap]);

  useEffect(() => {
    engineRef.current?.refresh();
  }, [
    baseColor,
    activeColor,
    swell,
    stretch,
    glow,
    shape,
    fade,
    opacity,
    paused,
    proximity,
    mouseInteraction,
  ]);

  return (
    <div className={`dot-grid ${className}`.trim()} style={style}>
      <canvas ref={canvasRef} className="dot-grid__canvas" />
    </div>
  );
}

export default DotGrid;
