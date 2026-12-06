"use client";

import React, { useEffect, useRef } from 'react';

const vertexShaderSource = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;

  const vec3 c0 = vec3(35.0, 36.0, 35.0) / 255.0; // #232423 Charcoal
  const vec3 c1 = vec3(49.0, 81.0, 144.0) / 255.0; // #315190 Lapis
  const vec3 c2 = vec3(77.0, 119.0, 234.0) / 255.0; // #4D77EA Hanada
  const vec3 c3 = vec3(254.0, 62.0, 145.0) / 255.0; // #FE3E91 Crimson
  const vec3 c4 = vec3(253.0, 58.0, 74.0) / 255.0; // #FD3A4A Crimson
  const vec3 c5 = vec3(249.0, 128.0, 225.0) / 255.0; // #F980E1 Orchid

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    uv -= 0.5;
    uv.x *= u_resolution.x / u_resolution.y;

    float scale = 0.8;
    uv /= scale;

    float angle = 7.0 * 3.14159 / 180.0;
    float s = sin(angle);
    float c = cos(angle);
    mat2 rot = mat2(c, -s, s, c);
    
    vec2 rotatedUv = rot * uv;
    float crossAxis = rotatedUv.x;
    float gradAxis = rotatedUv.y;
    
    float clock = 20.75 + u_time * 1.2;
    float wave_offset = (14.0 / 100.0) * 0.35 * sin(crossAxis * 2.4 * 6.28318 + clock);
    
    float pos = gradAxis + 0.5 + wave_offset;
    float softness = 38.0 / 100.0;
    
    vec3 color = c0;
    color = mix(color, c1, smoothstep(0.18 - softness, 0.18 + softness, pos));
    color = mix(color, c2, smoothstep(0.35 - softness, 0.35 + softness, pos));
    color = mix(color, c3, smoothstep(0.43 - softness, 0.43 + softness, pos));
    color = mix(color, c4, smoothstep(0.74 - softness, 0.74 + softness, pos));
    color = mix(color, c5, smoothstep(0.92 - softness, 0.92 + softness, pos));
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function LovableGradient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const timeLocation = gl.getUniformLocation(program, 'u_time');
    const resolutionLocation = gl.getUniformLocation(program, 'u_resolution');

    let animationFrameId: number;
    let startTime = performance.now();

    const render = (time: number) => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }

      const t = (time - startTime) / 1000;
      
      gl.uniform1f(timeLocation, t);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10"
      style={{ display: 'block' }}
    />
  );
}
