import * as THREE from "three";

/**
 * Photorealistic 3D Mountain & Volumetric Mist WebGL World for Sunoraa.
 * Places textured curved mountain & deodar forest depth planes at receding Z
 * coordinates inside a true PerspectiveCamera stage, interwoven with custom
 * GLSL FBM mist layers, 3D mist motes, and subtle shader depth-parallax.
 */
export class MountainWorld {
  constructor(container, options = {}) {
    this.container = container;
    this.reducedMotion = Boolean(options.reducedMotion);
    this.isTouch = Boolean(options.isTouch);
    this.farPhotoSrc = options.farPhotoSrc || "";
    this.nearPhotoSrc = options.nearPhotoSrc || "";
    this.scrollProgress = 0;
    this.targetPointer = { x: 0, y: 0 };
    this.currentPointer = { x: 0, y: 0 };
    this.disposables = [];

    if (!this.container || !this.canUseWebGL()) {
      this.available = false;
      return;
    }

    this.available = true;
    this.initScene();
    this.bindEvents();

    if (this.reducedMotion) {
      this.renderFrame(0);
    } else {
      this.renderer.setAnimationLoop(() => this.tick());
    }
  }

  canUseWebGL() {
    try {
      const test = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
          (test.getContext("webgl2") || test.getContext("webgl"))
      );
    } catch {
      return false;
    }
  }

  track(resource) {
    if (resource) this.disposables.push(resource);
    return resource;
  }

  initScene() {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    const isNarrow = width <= 768;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;

    this.canvas = this.renderer.domElement;
    this.canvas.className = "hero-webgl-canvas";
    this.canvas.setAttribute("aria-hidden", "true");
    this.container.prepend(this.canvas);

    this.scene = new THREE.Scene();

    this.baseFov = isNarrow ? 48 : 38;
    this.camera = new THREE.PerspectiveCamera(this.baseFov, width / height, 0.2, 260);
    this.baseCamPos = new THREE.Vector3(0, 0.2, 26);
    this.baseLookTarget = new THREE.Vector3(0, -0.3, -45);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseLookTarget);

    this.timer = new THREE.Timer();
    this.timer.connect(document);

    this.buildSkyBackdrop();
    this.buildPhotorealDepthPlates();
    this.buildMistVeils();
    this.buildMistMotes(isNarrow);
  }

  buildSkyBackdrop() {
    const skyGeo = this.track(new THREE.PlaneGeometry(360, 190, 1, 1));
    const skyMat = this.track(
      new THREE.ShaderMaterial({
        depthWrite: false,
        uniforms: {
          uScroll: { value: 0 },
          uTopColor: { value: new THREE.Color("#18242e") },
          uMidColor: { value: new THREE.Color("#3c5263") },
          uHorizonColor: { value: new THREE.Color("#b4c1c8") },
          uGlowColor: { value: new THREE.Color("#cbb597") },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uScroll;
          uniform vec3 uTopColor;
          uniform vec3 uMidColor;
          uniform vec3 uHorizonColor;
          uniform vec3 uGlowColor;
          varying vec2 vUv;

          void main() {
            float y = clamp(vUv.y, 0.0, 1.0);
            vec3 sky = mix(uHorizonColor, uMidColor, smoothstep(0.18, 0.62, y));
            sky = mix(sky, uTopColor, smoothstep(0.55, 0.98, y));

            float dawnGlow = exp(-pow((vUv.x - 0.68) * 3.0, 2.0)) * exp(-pow((y - 0.36) * 5.0, 2.0));
            sky = mix(sky, uGlowColor, dawnGlow * (0.28 + uScroll * 0.14));

            gl_FragColor = vec4(sky, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      })
    );

    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    skyMesh.position.set(0, 6, -135);
    this.skyMat = skyMat;
    this.scene.add(skyMesh);
  }

  buildPhotorealDepthPlates() {
    const loader = new THREE.TextureLoader();
    this.plateUniforms = [];

    // 1. Distant & Mid Himalayan Ridges (moodMist.jpg on subtly curved wide 3D plane at z = -64)
    if (this.farPhotoSrc) {
      loader.load(
        this.farPhotoSrc,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          this.track(tex);
          const geo = this.track(new THREE.PlaneGeometry(148, 84, 32, 16));
          // Subtle concave 3D valley curvature so camera pan produces perspective wrap
          const pos = geo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const curveZ = (x * x) * 0.0022;
            pos.setZ(i, curveZ);
          }

          const uniforms = {
            uMap: { value: tex },
            uPointer: { value: new THREE.Vector2(0, 0) },
            uScroll: { value: this.scrollProgress },
            uParallaxAmp: { value: 0.012 },
            uTintColor: { value: new THREE.Color("#9fb4c7") },
            uTintMix: { value: 0.18 },
            uTopFade: { value: 0.96 },
            uBottomCut: { value: 0.0 },
          };

          const mat = this.createDepthPhotoMaterial(uniforms, false);
          this.plateUniforms.push(uniforms);

          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(0, -1.0, -64);
          this.scene.add(mesh);
        },
        undefined,
        () => {}
      );
    }

    // 2. Foreground Deodar Pine Canopy Shelf (moodForest.jpg curved 3D lower ridge at z = -18)
    if (this.nearPhotoSrc) {
      loader.load(
        this.nearPhotoSrc,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          this.track(tex);
          const geo = this.track(new THREE.PlaneGeometry(78, 32, 24, 12));
          const pos = geo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            pos.setZ(i, (x * x) * 0.003);
          }

          const uniforms = {
            uMap: { value: tex },
            uPointer: { value: new THREE.Vector2(0, 0) },
            uScroll: { value: this.scrollProgress },
            uParallaxAmp: { value: 0.024 },
            uTintColor: { value: new THREE.Color("#13231d") },
            uTintMix: { value: 0.56 },
            uTopFade: { value: 0.72 },
            uBottomCut: { value: 0.0 },
          };

          const mat = this.createDepthPhotoMaterial(uniforms, true);
          this.plateUniforms.push(uniforms);

          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(0, -11.8, -18);
          this.scene.add(mesh);
        },
        undefined,
        () => {}
      );
    }
  }

  createDepthPhotoMaterial(uniforms, featherBottomOrTop) {
    return this.track(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D uMap;
          uniform vec2 uPointer;
          uniform float uScroll;
          uniform float uParallaxAmp;
          uniform vec3 uTintColor;
          uniform float uTintMix;
          uniform float uTopFade;
          varying vec2 vUv;

          void main() {
            // Sample luminance first as pseudo-depth so lighter misty valleys shift differently from dark pines
            vec4 roughSample = texture2D(uMap, vUv);
            float lum = dot(roughSample.rgb, vec3(0.299, 0.587, 0.114));
            vec2 displacedUv = vUv + uPointer * (1.0 - lum) * uParallaxAmp;
            displacedUv = clamp(displacedUv, vec2(0.004), vec2(0.996));

            vec4 tex = texture2D(uMap, displacedUv);
            vec3 color = mix(tex.rgb, uTintColor, clamp(uTintMix - uScroll * 0.08, 0.0, 0.85));

            float alpha = 1.0;
            ${
              featherBottomOrTop
                ? `
            // Soft silhouette crest feathering for foreground pine canopy shelf
            float crestWave = sin(vUv.x * 16.0) * 0.045 + cos(vUv.x * 37.0) * 0.025;
            alpha = smoothstep(0.94, 0.36 + crestWave, vUv.y);
            alpha *= mix(0.84, 0.62, uScroll);
            `
                : `
            // Gentle sky-edge blend for distant Himalayan ridges
            alpha = smoothstep(1.0, 0.72, vUv.y) * 0.94;
            `
            }

            gl_FragColor = vec4(color, alpha);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      })
    );
  }

  buildMistVeils() {
    const veilConfigs = [
      { z: -42, y: -1.5, w: 135, h: 24, speed: 0.020, alpha: 0.36, tint: "#cad4d8" },
      { z: -24, y: -3.2, w: 96, h: 19, speed: -0.029, alpha: 0.44, tint: "#e3e6e4" },
      { z: -7, y: -4.4, w: 68, h: 14, speed: 0.036, alpha: 0.28, tint: "#efece6" },
    ];

    this.mistUniforms = [];

    veilConfigs.forEach((cfg, index) => {
      const geo = this.track(new THREE.PlaneGeometry(cfg.w, cfg.h, 1, 1));
      const uniforms = {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uSpeed: { value: cfg.speed },
        uBaseAlpha: { value: cfg.alpha },
        uSeed: { value: index * 3.7 + 1.1 },
        uColor: { value: new THREE.Color(cfg.tint) },
      };

      const mat = this.track(
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms,
          vertexShader: /* glsl */ `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uTime;
            uniform float uScroll;
            uniform float uSpeed;
            uniform float uBaseAlpha;
            uniform float uSeed;
            uniform vec3 uColor;
            varying vec2 vUv;

            float hash(vec2 p) {
              return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
            }

            float noise(vec2 p) {
              vec2 i = floor(p);
              vec2 f = fract(p);
              f = f * f * (3.0 - 2.0 * f);
              float a = hash(i);
              float b = hash(i + vec2(1.0, 0.0));
              float c = hash(i + vec2(0.0, 1.0));
              float d = hash(i + vec2(1.0, 1.0));
              return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
            }

            float fbm(vec2 p) {
              float v = 0.0;
              float amp = 0.5;
              for (int i = 0; i < 4; i++) {
                v += amp * noise(p);
                p *= 2.02;
                amp *= 0.5;
              }
              return v;
            }

            void main() {
              vec2 uv = vUv;
              float verticalMask = smoothstep(0.0, 0.35, uv.y) * smoothstep(1.0, 0.25, uv.y);
              float edgeMask = smoothstep(0.0, 0.14, uv.x) * smoothstep(1.0, 0.86, uv.x);

              vec2 driftUv = vec2(uv.x * 3.6 + uTime * uSpeed + uSeed, uv.y * 2.1 - uScroll * 0.25);
              float mist = fbm(driftUv);
              float alpha = smoothstep(0.32, 0.78, mist) * verticalMask * edgeMask * uBaseAlpha;
              alpha *= mix(1.0, 0.42, uScroll);

              gl_FragColor = vec4(uColor, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        })
      );

      this.mistUniforms.push(uniforms);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, cfg.y, cfg.z);
      this.scene.add(mesh);
    });
  }

  buildMistMotes(isNarrow) {
    const count = isNarrow ? 65 : 135;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r1 = Math.abs(Math.sin(i * 19.31));
      const r2 = Math.abs(Math.cos(i * 43.17));
      const r3 = Math.abs(Math.sin(i * 91.7));
      positions[i * 3] = (r1 - 0.5) * 44;
      positions[i * 3 + 1] = (r2 - 0.4) * 14;
      positions[i * 3 + 2] = 12 - r3 * 42;
      scales[i] = 0.55 + (i % 4) * 0.4;
    }

    const geo = this.track(new THREE.BufferGeometry());
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    this.moteUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uColor: { value: new THREE.Color("#f7f5f0") },
    };

    const mat = this.track(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: this.moteUniforms,
        vertexShader: /* glsl */ `
          attribute float aScale;
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vAlpha;

          void main() {
            vec3 pos = position;
            pos.x += sin(uTime * 0.24 + position.y * 0.6) * 0.65;
            pos.y += cos(uTime * 0.18 + position.x * 0.4) * 0.45;

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = aScale * 18.0 * uPixelRatio * (1.0 / max(1.0, -mvPosition.z));
            vAlpha = smoothstep(38.0, 6.0, -mvPosition.z) * 0.30;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          varying float vAlpha;

          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            float circle = smoothstep(0.5, 0.08, d);
            gl_FragColor = vec4(uColor, circle * vAlpha);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      })
    );

    const points = new THREE.Points(geo, mat);
    this.scene.add(points);
  }

  bindEvents() {
    this.onResize = () => {
      if (!this.container || !this.renderer || !this.camera) return;
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      const narrow = w <= 768;
      this.baseFov = narrow ? 48 : 38;
      this.camera.aspect = w / h;
      this.camera.fov = this.baseFov;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 2));
      this.renderer.setSize(w, h);
    };

    window.addEventListener("resize", this.onResize, { passive: true });

    if (!this.isTouch && !this.reducedMotion) {
      this.onPointerMove = (e) => {
        this.targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
        this.targetPointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", this.onPointerMove, { passive: true });
    }
  }

  setScrollProgress(progress) {
    this.scrollProgress = THREE.MathUtils.clamp(progress, 0, 1);
    if (this.reducedMotion) {
      this.renderFrame(0);
    }
  }

  tick() {
    this.timer.update();
    this.renderFrame(this.timer.getElapsed());
  }

  renderFrame(elapsed) {
    if (!this.renderer || !this.scene || !this.camera) return;

    this.currentPointer.x += (this.targetPointer.x - this.currentPointer.x) * 0.045;
    this.currentPointer.y += (this.targetPointer.y - this.currentPointer.y) * 0.045;

    const p = this.scrollProgress;
    const ptrX = this.reducedMotion || this.isTouch ? 0 : this.currentPointer.x;
    const ptrY = this.reducedMotion || this.isTouch ? 0 : this.currentPointer.y;

    const camZ = THREE.MathUtils.lerp(this.baseCamPos.z, 13.5, p);
    const camY = THREE.MathUtils.lerp(this.baseCamPos.y, 1.4, p) + -ptrY * 0.35;
    const camX = ptrX * 0.85;

    this.camera.position.set(camX, camY, camZ);
    this.camera.fov = THREE.MathUtils.lerp(this.baseFov, this.baseFov - 4.2, p);
    this.camera.updateProjectionMatrix();

    const lookY = THREE.MathUtils.lerp(this.baseLookTarget.y, -1.2, p) + -ptrY * 0.2;
    const lookX = -ptrX * 0.45;
    this.camera.lookAt(lookX, lookY, this.baseLookTarget.z);

    if (this.skyMat) this.skyMat.uniforms.uScroll.value = p;
    this.plateUniforms?.forEach((u) => {
      u.uPointer.value.set(ptrX, -ptrY);
      u.uScroll.value = p;
    });
    this.mistUniforms?.forEach((u) => {
      u.uTime.value = elapsed;
      u.uScroll.value = p;
    });
    if (this.moteUniforms) {
      this.moteUniforms.uTime.value = elapsed;
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer?.setAnimationLoop(null);
    this.timer?.dispose();
    window.removeEventListener("resize", this.onResize);
    if (this.onPointerMove) window.removeEventListener("pointermove", this.onPointerMove);
    this.disposables.forEach((d) => {
      if (typeof d.dispose === "function") d.dispose();
    });
    this.renderer?.dispose();
    this.canvas?.remove();
  }
}
