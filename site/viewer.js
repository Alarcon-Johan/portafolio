// Lightweight renderer for the portfolio's indexed, uncompressed CAD meshes.
function readMesh(buffer) {
  const header = new DataView(buffer);
  if (header.getUint32(0,true) !== 0x46546c67 || header.getUint32(4,true) !== 2 ||
      header.getUint32(8,true) !== buffer.byteLength) throw new Error('Invalid GLB');
  const jsonLength = header.getUint32(12,true);
  const data = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,jsonLength)));
  const binaryStart = 28 + jsonLength;
  const primitive = data.meshes?.[0]?.primitives?.[0];
  if (!primitive || data.meshes.length !== 1 || data.meshes[0].primitives.length !== 1 ||
      (primitive.mode ?? 4) !== 4 || data.extensionsRequired?.length) throw new Error('Unsupported CAD mesh');
  function read(index, type, width) {
    const accessor = data.accessors[index];
    const view = data.bufferViews[accessor.bufferView];
    if (view.buffer !== 0 || accessor.sparse || (view.byteStride && view.byteStride !== type.BYTES_PER_ELEMENT * width)) {
      throw new Error('Unsupported accessor layout');
    }
    return new type(buffer,binaryStart + (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0),accessor.count * width);
  }
  const bounds = data.accessors[primitive.attributes.POSITION];
  const positions = read(primitive.attributes.POSITION,Float32Array,3);
  const normals = read(primitive.attributes.NORMAL,Float32Array,3);
  const indexType = data.accessors[primitive.indices].componentType;
  const IndexArray = {5125:Uint32Array,5123:Uint16Array,5121:Uint8Array}[indexType];
  const indices = read(primitive.indices,IndexArray,1);
  const material = data.materials?.[primitive.material];
  const baseColor = material?.pbrMetallicRoughness?.baseColorFactor?.slice(0, 3) ?? [1, 1, 1];
  return {positions,normals,indices,indexType,baseColor,min:bounds.min,max:bounds.max};
}

const vertexSource = `#version 300 es
in vec3 position;
in vec3 normal;
uniform mat3 orbit;
uniform vec3 center;
uniform vec3 scale;
uniform vec2 offset;
out vec3 surfaceNormal;
void main() {
  surfaceNormal = orbit * normal;
  gl_Position = vec4((orbit * (position - center)) * scale, 1.0);
  gl_Position.xy += offset;
}`;

const fragmentSource = `#version 300 es
precision mediump float;
in vec3 surfaceNormal;
uniform vec3 baseColor;
out vec4 pixel;
void main() {
  vec3 n = normalize(surfaceNormal);
  if (!gl_FrontFacing) n = -n;
  float key = max(dot(n, normalize(vec3(-0.4,0.7,1.0))), 0.0);
  float fill = max(dot(n, normalize(vec3(0.9,-0.3,0.4))), 0.0);
  vec3 linearColor = baseColor * (0.46 + 0.67 * key + 0.26 * fill);
  vec3 displayColor = mix(12.92 * linearColor,
      1.055 * pow(linearColor, vec3(1.0 / 2.4)) - 0.055,
      step(vec3(0.0031308), linearColor));
  pixel = vec4(displayColor, 1.0);
}`;

function makeProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  return program;
}

export async function openViewer(canvas, url, up) {
  const gl = canvas.getContext('webgl2',{alpha:true,antialias:true});
  if (!gl) throw new Error('WebGL 2 is unavailable');
  const response = await fetch(url, {signal:AbortSignal.timeout(90000)});
  if (!response.ok) throw new Error('Model request failed: ' + response.status);
  const mesh = readMesh(await response.arrayBuffer());
  const program = makeProgram(gl);
  gl.useProgram(program);
  gl.uniform3fv(gl.getUniformLocation(program,'baseColor'), mesh.baseColor);
  gl.enable(gl.DEPTH_TEST);
  for (const [name, values] of [['position',mesh.positions],['normal',mesh.normals]]) {
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,values,gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location,3,gl.FLOAT,false,0,0);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW);
  const center = mesh.min.map((value,index)=>(value + mesh.max[index])/2);
  const radius = Math.hypot(...mesh.max.map((value,index)=>value-center[index]));
  if (!radius) throw new Error('Empty model');
  gl.uniform3fv(gl.getUniformLocation(program,'center'),center);
  const rotation = gl.getUniformLocation(program,'orbit');
  const scale = gl.getUniformLocation(program,'scale');
  const count = mesh.indices.length;
  const indexType = mesh.indexType;
  const offset = gl.getUniformLocation(program,'offset');
  let offsetX = 0;
  let offsetY = 0;
  let yaw = .55;
  let pitch = .2;
  let distance = 1;

  function draw() {
    if (canvas.hidden) return;
    const ratio = Math.min(devicePixelRatio,2);
    const width = Math.max(1,Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1,Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x = [cy,0,-sy], y = [sy * sp,cp,cy * sp], z = [sy * cp,-sp,cy * cp];
    const row = values => up === 'z' ? [values[0],values[2],-values[1]] : values;
    const rows = [row(x),row(y),row(z)];
    gl.uniformMatrix3fv(rotation,false,[0,1,2].flatMap(column=>rows.map(values=>values[column])));
    const size = .87 / (radius * distance);
    gl.uniform3f(scale,size*Math.min(1,height/width),size*Math.min(1,width/height),-.85/radius);
    gl.uniform2f(offset,offsetX,offsetY);
    gl.viewport(0,0,width,height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES,count,indexType,0);
  }

  function orbit(horizontal,vertical) {
    yaw += horizontal;
    pitch += vertical;
    draw();
  }
  function zoom(factor) {
    distance = Math.max(.035,Math.min(6,distance*factor));
    draw();
  }
  function pan(dx,dy) {
    offsetX += 2 * dx / canvas.clientWidth;
    offsetY -= 2 * dy / canvas.clientHeight;
    draw();
  }
  function reset() {
    offsetX = offsetY = 0;
    yaw = .55;
    pitch = .2;
    distance = 1;
    draw();
  }

  const pointers = new Map();
  const pinchDistance = () => {
    const [a,b] = pointers.values();
    return Math.hypot(a[0]-b[0],a[1]-b[1]);
  };
  canvas.addEventListener('pointerdown',event=>{
    if (![0,2].includes(event.button) || pointers.size >= 2) return;
    canvas.focus({preventScroll:true});
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId,[event.clientX,event.clientY]);
  });
  canvas.addEventListener('pointermove',event=>{
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const before = pointers.size === 2 ? pinchDistance() : 0;
    pointers.set(event.pointerId,[event.clientX,event.clientY]);
    const dx = event.clientX - previous[0];
    const dy = event.clientY - previous[1];
    if (pointers.size === 2) {
      if (before) zoom(before/Math.max(1,pinchDistance()));
      pan(dx/2,dy/2);
    }
    else if (event.shiftKey || event.buttons === 2) pan(dx,dy);
    else orbit((event.clientX-previous[0])*.009,(event.clientY-previous[1])*.009);
  });
  canvas.addEventListener('contextmenu',event=>event.preventDefault());
  canvas.addEventListener('lostpointercapture',event=>pointers.delete(event.pointerId));
  canvas.addEventListener('pointercancel',event=>pointers.delete(event.pointerId));
  canvas.addEventListener('wheel',event=>{
    if (document.activeElement !== canvas) return;
    event.preventDefault();
    zoom(event.deltaY > 0 ? 1.12 : .89);
  },{passive:false});
  const keys = {
    ArrowLeft:()=>orbit(-.15,0), ArrowRight:()=>orbit(.15,0),
    ArrowUp:()=>orbit(0,-.15), ArrowDown:()=>orbit(0,.15),
    '+':()=>zoom(.82), '-':()=>zoom(1.22), Home:reset
  };
  canvas.addEventListener('keydown',event=>{
    if (!Object.hasOwn(keys,event.key)) return;
    event.preventDefault();
    if (event.shiftKey && event.key.startsWith('Arrow')) {
      const delta = {ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]};
      pan(...delta[event.key]);
    } else keys[event.key]();
  });
  new ResizeObserver(draw).observe(canvas);
  function view(horizontal, vertical) {
    yaw = horizontal;
    pitch = vertical;
    draw();
  }
  return {draw,orbit,zoom,reset,view};
}
