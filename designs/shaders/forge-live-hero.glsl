
precision highp float;
/** @resolution */ uniform vec2 u_resolution;
/** @time */ uniform float u_time;
/** @label u_dark theme @default 1 @range 0, 1 */ uniform float u_dark;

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
  vec2 uv=gl_FragCoord.xy/u_resolution;
  vec2 p=vec2(uv.x*u_resolution.x/u_resolution.y,uv.y);
  // Drift along a 135° diagonal, like a slow sheet of light moving across metal.
  vec2 flow=normalize(vec2(1.,-1.));
  float t=u_time*.035;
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
  // The light reference uses clean whites with independently shaded pastel transitions.
  vec3 pearl=ramp(ridge,vec3(.992,.99,.985),vec3(.97,.91,.96),vec3(.85,.82,.95),vec3(1.,.99,.96));
  vec3 cream=ramp(ridge,vec3(.995,.99,.97),vec3(1.,.96,.84),vec3(.99,.91,.69),vec3(1.,.98,.9));
  pearl=mix(pearl,cream,warmth);
  vec3 color=mix(pearl,gilded,u_dark);
  color+=sheen*mix(vec3(.035,.03,.025),vec3(.16,.12,.045),u_dark);
  // Spatial grain stays still while the light moves, avoiding frame-to-frame sparkle.
  float g=hash(gl_FragCoord.xy)-.5;
  color+=g*mix(.009,.024,u_dark);
  float shadeMid=mix(.5,.72,u_dark);
float shadeEnd=mix(.02,.06,u_dark);
float midPoint=mix(.50,.55,u_dark);
float shade=uv.x<midPoint ? mix(.94,shadeMid,clamp((uv.x-.12)/(midPoint-.12),0.,1.)) : mix(shadeMid,shadeEnd,(uv.x-midPoint)/(1.-midPoint));
vec3 shadeColor=mix(vec3(.992157,.988235,.980392),vec3(.035294,.035294,.039216),u_dark);
color=mix(color,shadeColor,shade);
vec3 pageColor=mix(vec3(.952941,.952941,.945098),vec3(.035294,.035294,.039216),u_dark);
color=mix(color,pageColor,clamp((.28-uv.y)/.28,0.,1.));
gl_FragColor=vec4(color,1.);
}
