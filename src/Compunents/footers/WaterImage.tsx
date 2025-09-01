import React, { useRef, useEffect } from "react";

const WaterCanvas: React.FC<{ url: string }> = ({ url }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl")!;
    if (!gl) return;

    // ---- SHADERS ----
    const vs = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = (aPos + 1.0) * 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const fs = `
      precision mediump float;
      uniform sampler2D uTexture;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uRipple;
      uniform vec2 uRes;
      uniform vec2 uImg;
      varying vec2 vUv;

      void main() {
        vec2 uv = vUv;

        // --- object-cover mapping ---
        float canvasAspect = uRes.x / uRes.y;
        float imageAspect  = uImg.x / uImg.y;
        if (canvasAspect > imageAspect) {
          float scale = canvasAspect / imageAspect;
          uv.x = (uv.x - 0.5) * scale + 0.5;
        } else {
          float scale = imageAspect / canvasAspect;
          uv.y = (uv.y - 0.5) * scale + 0.5;
        }

        // --- ripple effect ---
        float dist = distance(vUv, uMouse);
        float mask = smoothstep(0.25, 0.0, dist) * uRipple;
        if(mask > 0.0){
          float wave = sin(20.0*dist - uTime*6.0) * 0.03 * mask;
          uv += normalize(vUv - uMouse) * wave;
        }

        gl_FragColor = texture2D(uTexture, uv);
      }
    `;

    function compile(src: string, type: number) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s) || "Shader error");
      }
      return s;
    }

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(vs, gl.VERTEX_SHADER));
    gl.attachShader(program, compile(fs, gl.FRAGMENT_SHADER));
    gl.linkProgram(program);
    gl.useProgram(program);

    // fullscreen quad
    const quad = new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    // uniforms
    const uTime = gl.getUniformLocation(program, "uTime");
    const uMouse = gl.getUniformLocation(program, "uMouse");
    const uRipple = gl.getUniformLocation(program, "uRipple");
    const uRes = gl.getUniformLocation(program, "uRes");
    const uImg = gl.getUniformLocation(program, "uImg");

    // texture
    const tex = gl.createTexture();
    const img = new Image();
    img.src = url;
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      const uTexture = gl.getUniformLocation(program, "uTexture");
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(uTexture, 0);

      gl.uniform2f(uImg, img.width, img.height);
      resize(); // resize after image loaded
    };

    // interaction
    let mouse: [number, number] = [0.5, 0.5];
    let ripple = 0;
    canvas.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse = [
        (e.clientX - r.left) / r.width,
        1 - (e.clientY - r.top) / r.height,
      ];
      ripple = 1.0;
    });

    // resize
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    }
    window.addEventListener("resize", resize);
    resize();

    // render loop
    const start = Date.now();
    (function draw() {
      const t = (Date.now() - start) * 0.001;
      gl.uniform1f(uTime, t);
      gl.uniform2fv(uMouse, mouse);
      gl.uniform1f(uRipple, ripple);
      ripple *= 0.95;

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      requestAnimationFrame(draw);
    })();

    return () => window.removeEventListener("resize", resize);
  }, [url]);

  return <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />;
};

export default WaterCanvas;
