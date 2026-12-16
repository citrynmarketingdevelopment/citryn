// Original Citryn "Forge" field: slow domain-warped graphite with gold light (dark)
// or luminous gold, blush and lilac pearl (light), tuned to the approved references.
// Written for this site; no third-party shader source is used.
export const vertexShader = `attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}`;
export const fragmentShader = `
precision highp float;
uniform vec2 resolution;
uniform float time;
uniform float dark;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0., a=.5;
  mat2 r=mat2(.8,.6,-.6,.8);
  for(int i=0;i<5;i++){ v+=a*noise(p); p=r*p*2.03+vec2(1.7,9.2); a*=.5; }
  return v;
}
vec3 ramp(float x, vec3 a, vec3 b, vec3 c, vec3 d){
  x=clamp(x,0.,1.);
  return x<.45 ? mix(a,b,x/.45) : x<.78 ? mix(b,c,(x-.45)/.33) : mix(c,d,(x-.78)/.22);
}
void main(){
  vec2 uv=gl_FragCoord.xy/resolution;
  vec2 p=vec2(uv.x*resolution.x/resolution.y,uv.y);
  // Drift along a 135° diagonal, like a slow sheet of light moving across metal.
  vec2 flow=normalize(vec2(1.,-1.));
  // Light needs a more visible drift because its tonal range is gentler.
  float t=time*mix(.065,.035,dark);
  // Low frequencies and gentle warping keep the field silky rather than smoky.
  p=mat2(.71,-.71,.71,.71)*p*.68;
  vec2 q=vec2(fbm(p+flow*t),fbm(p+vec2(5.2,1.3)-flow*t*.8));
  vec2 r=vec2(fbm(p*1.1+1.8*q+vec2(1.7,9.2)+t*.6),fbm(p*1.1+1.8*q+vec2(8.3,2.8)-t*.5));
  float f=fbm(p+2.2*r);
  // Pull the field into silky ridges with a few bright highlights.
  float ridge=smoothstep(.3,.9,f+.32*r.x);
  float sheen=pow(smoothstep(.55,.95,f*1.15+.2*r.y),3.);
  vec3 graphite=ramp(ridge,vec3(.051,.051,.059),vec3(.17,.17,.19),vec3(.5,.5,.53),vec3(.88,.88,.9));
  // Broad pools of gold follow the existing folds rather than tinting all the graphite.
  float light=smoothstep(.34,.94,ridge);
  float warmth=smoothstep(.2,.8,.5+.5*sin(uv.x*6.+uv.y*4.+r.x*2.-t*.4));
  vec3 gold=ramp(light,vec3(.075,.061,.025),vec3(.38,.25,.045),vec3(.92,.68,.13),vec3(1.,.94,.62));
  vec3 gilded=mix(graphite,gold,.3+.7*warmth);
  gilded+=pow(light,3.)*vec3(.18,.12,.025);
  // Saturated folds remain luminous, with clear lilac/blush and gold pools.
  float pearlRidge=smoothstep(.08,.92,ridge);
  vec3 pearl=ramp(pearlRidge,vec3(.985,.97,.955),vec3(.94,.72,.84),vec3(.66,.57,.87),vec3(.91,.93,1.));
  vec3 cream=ramp(pearlRidge,vec3(1.,.98,.91),vec3(1.,.88,.59),vec3(.97,.74,.26),vec3(1.,.96,.76));
  pearl=mix(pearl,cream,warmth*.85);
  vec3 color=mix(pearl,gilded,dark);
  color+=sheen*mix(vec3(.035,.03,.025),vec3(.16,.12,.045),dark);
  // Spatial grain stays still while the light moves, avoiding frame-to-frame sparkle.
  float g=hash(gl_FragCoord.xy)-.5;
  color+=g*mix(.009,.024,dark);
  gl_FragColor=vec4(color,1.);
}`;
