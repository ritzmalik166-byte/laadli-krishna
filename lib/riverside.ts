// Joint centres and masks are in the original 1440 × 920 artwork coordinates.
// The mesh is shared across the scene, so moving silhouettes leave no seams.
const vertex = `
attribute vec2 point;
uniform float t;
varying vec2 source;
float region(vec2 centre, vec2 radius) {
  return 1.0 - smoothstep(.66, 1., length((point-centre)/radius));
}
vec2 turn(vec2 pivot, float angle) {
  vec2 r = point - pivot;
  return mat2(cos(angle)-1., sin(angle), -sin(angle), cos(angle)-1.) * r;
}
void main() {
  source = point;
  vec2 pos = point;
  float breath = sin(1.34*t);
  float sway = sin(.93*t) + .25*sin(1.86*t);
  float wind = sin(1.6*t) + .45*sin(2.55*t);

  // The hips and feet stay planted. Hands, lips and flute move together.
  float torso = region(vec2(942.,265.),vec2(177.,234.));
  pos += torso * (turn(vec2(933.,425.),.012*sway) + vec2(0.,-1.7*breath));
  pos += region(vec2(935.,183.),vec2(91.,109.)) * turn(vec2(909.,243.),.011*sin(1.35*t+.3));
  pos += region(vec2(944.,132.),vec2(85.,57.)) * turn(vec2(947.,172.),.056*wind);
  float flute = region(vec2(990.,281.),vec2(114.,91.));
  pos += flute * turn(vec2(904.,244.),.018*sin(1.34*t+.65));
  pos += region(vec2(1044.,346.),vec2(16.,34.)) * turn(vec2(1044.,312.),.09*sin(2.35*t));
  float silk = region(vec2(880.,466.),vec2(33.,139.)) + region(vec2(1029.,465.),vec2(34.,140.));
  pos.x += silk * smoothstep(338.,540.,point.y) * 4.2 * sin(1.72*t-point.y*.024);

  // Separate branches, peacock necks and the grazing calf.
  pos.x += region(vec2(510.,168.),vec2(89.,129.))*5.*wind;
  pos.x += region(vec2(380.,79.),vec2(151.,94.))*3.7*sin(1.52*t+point.x*.017);
  pos.x += region(vec2(765.,80.),vec2(94.,62.))*3.*sin(1.4*t+.1);
  pos += region(vec2(1064.,596.),vec2(48.,68.))*turn(vec2(1072.,640.),.084*sin(t*1.3));
  pos += region(vec2(741.,568.),vec2(39.,65.))*turn(vec2(747.,610.),.09*sin(t*1.48+.7));
  pos += region(vec2(599.,536.),vec2(41.,63.))*turn(vec2(598.,586.),.068*sin(t*1.84));
  pos += region(vec2(1343.,559.),vec2(65.,88.))*turn(vec2(1376.,499.),.045*sin(t*1.12));
  gl_Position = vec4(pos/vec2(720.,-460.) + vec2(-1.,1.),0.,1.);
}`;

const fragment = `
precision highp float;
uniform sampler2D painting;
uniform float t;
varying vec2 source;
const vec2 size = vec2(1440.,920.);

// Cubic interpolation preserves fine lines during fractional joint movement.
// Combine the two positive centre weights using hardware linear filtering.
void cubic(float x, out vec3 coords, out vec3 weights) {
  float center = floor(x - .5) + .5;
  float f = x - center;
  float g = 1. - f;
  float a = -.78;
  float left = a*f*g*g;
  float right = a*g*f*f;
  float middle = 1. - left - right;
  float w = f*f*((a+2.)*f-(a+3.))+1.;
  coords = center + vec3(-1., 1.-w/middle, 2.);
  weights = vec3(left, middle, right);
}
vec3 sampleRow(vec3 x, float y, vec3 w) {
  return texture2D(painting,vec2(x.x,y)/size).rgb*w.x
       + texture2D(painting,vec2(x.y,y)/size).rgb*w.y
       + texture2D(painting,vec2(x.z,y)/size).rgb*w.z;
}
vec3 detail(vec2 p) {
  vec3 x,y,wx,wy;
  cubic(p.x,x,wx);
  cubic(p.y,y,wy);
  vec3 rgb = sampleRow(x,y.x,wx)*wy.x + sampleRow(x,y.y,wx)*wy.y + sampleRow(x,y.z,wx)*wy.z;
  // Restrict local contrast enhancement to avoid bright outlines.
  vec3 neighbors = (texture2D(painting,(p+vec2(1.,0.))/size).rgb
             + texture2D(painting,(p-vec2(1.,0.))/size).rgb
             + texture2D(painting,(p+vec2(0.,1.))/size).rgb
             + texture2D(painting,(p-vec2(0.,1.))/size).rgb)*.25;
  return rgb + clamp((rgb-neighbors)*.48,vec3(-.045),vec3(.045));
}
void main(){
  vec2 p = source;
  float shore = 453. + 336.*smoothstep(405.,636.,p.x) + 160.*smoothstep(788.,1160.,p.x);
  float water = smoothstep(shore,shore+32.,p.y);
  float wave = sin(p.y*.21+t*2.1+sin(p.x*.025+t)) + .55*sin(p.y*.39+p.x*.048-t*1.82);
  float lotus = max(1.-smoothstep(41.,62.,distance(p,vec2(406.,842.))),
                    1.-smoothstep(36.,57.,distance(p,vec2(701.,895.))));
  vec2 ripple = vec2(1.7*wave,.92*wave+.46*sin(.1*p.y+t));
  p += water * mix(ripple,vec2(.7*sin(t),1.7*sin(t*1.55)),lotus);
  vec3 color = texture2D(painting,p/size).rgb;
  float subject = 1.-smoothstep(.81,1.,length((p-vec2(943.,406.))/vec2(173.,395.)));
  if (subject > 0.) color = mix(color,detail(p),subject);
  color += vec3(.12,.145,.16)*water*(1.-lotus)*smoothstep(1.3,1.55,wave);
  gl_FragColor = vec4(color,1.);
}`;

export function animateRiver(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  // 8px grid with a single indexed draw per frame.
  const points = [],
    indices = [];
  for (let y = 0; y <= 115; y++)
    for (let x = 0; x <= 180; x++) {
      points.push(x * 8, y * 8);
      const i = y * 181 + x;
      if (x < 180 && y < 115)
        indices.push(i, i + 1, i + 181, i + 181, i + 1, i + 182);
    }
  const positions = gl.createBuffer(),
    faces = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positions);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faces);
  gl.bufferData(
    gl.ELEMENT_ARRAY_BUFFER,
    new Uint16Array(indices),
    gl.STATIC_DRAW,
  );
  const attr = gl.getAttribLocation(program, "point");
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  // Match the backing buffer to the screen, capped at twice the artwork
  // dimensions so ultrawide and high-DPI devices have a bounded GPU cost.
  const resize = () => {
    const width = Math.min(2880, Math.round(canvas.clientWidth * window.devicePixelRatio));
    if (!width || canvas.width === width) return;
    canvas.width = width;
    canvas.height = Math.round(width * 920 / 1440);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  window.addEventListener("resize", resize);
  resize();
  const time = gl.getUniformLocation(program, "t");
  let raf = 0,
    last = 0,
    elapsed = 0;
  const render = (now: number) => {
    raf = requestAnimationFrame(render);
    if (now - last < 32) return;
    elapsed += Math.min(64, now - last) / 1000;
    last = now;
    gl.uniform1f(time, elapsed);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    canvas.style.visibility = "visible";
  };
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    if (entry.isIntersecting) raf = requestAnimationFrame(render);
  });
  observer.observe(canvas);
  return () => {
    observer.disconnect();
    sizeObserver.disconnect();
    window.removeEventListener("resize", resize);
    cancelAnimationFrame(raf);
    canvas.style.visibility = "hidden";
    gl.deleteBuffer(positions);
    gl.deleteBuffer(faces);
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
  };
}
