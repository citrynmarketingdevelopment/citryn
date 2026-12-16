precision highp float;
/** @resolution */
uniform vec2 u_resolution;
/** @time */
uniform float u_time;
/**
 * @label Light theme
 * @default 0
 * @range 0, 1
 */
uniform float u_light;
/**
 * @label Composition
 * @default 0
 * @range 0, 2
 */
uniform float u_concept;
/**
 * @label Still frame
 * @default 0
 * @range 0, 1
 */
uniform float u_still;
/**
 * @label Story phase
 * @default 0
 * @range 0, 1
 */
uniform float u_phase;

float hash(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
mat2 turn(float a) { return mat2(cos(a),-sin(a),sin(a),cos(a)); }

vec3 material(vec3 base, vec2 p, vec2 center, vec2 radii, float a, float ring, float t) {
  vec2 q=turn(a)*(p-center)/radii;
  float theta=atan(q.y,q.x);
  float d=length(q)+.022*sin(theta*3.+t*.13);
  float inner=.64+.025*sin(theta*2.+t*.1);
  float outerMask=1.-smoothstep(.995,1.006,d);
  float ringMask=smoothstep(inner-.008,inner+.008,d);
  float mask=outerMask*mix(1.,ringMask,ring);
  float curve=clamp((d-inner)/(1.-inner),0.,1.);
  float depth=mix(pow(clamp(d,0.,1.),3.2),pow(sin(curve*3.14159),.75),ring);
  float light=.55+.45*cos(theta-1.1+t*.1);
  vec3 warm=mix(vec3(.19,.13,.025),vec3(1.,.76,.16),light);
  vec3 gold=mix(vec3(.023,.024,.013),warm*1.25,pow(depth,.64)*.96);
  float rim=exp(-abs(d-.995)*160.);
  float innerRim=ring*exp(-abs(d-inner)*110.);
  gold+=vec3(1.,.87,.38)*(rim*.72+innerRim*.58);
  gold+=vec3(.45,.30,.055)*exp(-abs(d-.88)*10.)*light;
  gold+=vec3(.8,.6,.13)*pow(max(0.,cos(theta-1.3+t*.09)),9.)*depth*.35;
  float hue=.5+.5*sin(theta+1.5+t*.06);
  vec3 pearl=mix(vec3(.90,.82,.98),vec3(1.,.85,.35),hue);
  pearl=mix(vec3(.99,.987,.98),pearl,depth*.83);
  pearl=mix(pearl,vec3(.99,.85,.89),(.5+.5*cos(theta*2.-t*.08))*.12);
  pearl+=vec3(.02)*rim;
  base=mix(base,mix(gold,pearl,u_light),mask);
  float halo=exp(-abs(d-1.)*27.)*(1.-outerMask);
  base+=mix(vec3(.8,.55,.06)*.22,vec3(.06,.035,.01),u_light)*halo;
  return base;
}

void main() {
  vec2 uv=gl_FragCoord.xy/u_resolution;
  uv.y=1.-uv.y;
  float aspect=u_resolution.x/u_resolution.y;
  vec2 p=vec2(uv.x*aspect,uv.y);
  p+=u_light*vec2(.045*sin(uv.y*3.14159),.035*cos(uv.x*3.14159));
  float t=mix(u_time,7.,u_still);
  vec3 bg=mix(vec3(.018,.020,.018),vec3(.988,.988,.982),u_light);
  vec3 color=bg;
  if(u_concept<.5) {
    vec2 c=vec2(aspect*1.03,-.18)+vec2(sin(t*.15)*.035,cos(t*.11)*.025);
    color=material(color,p,vec2(aspect*.65,1.38),vec2(aspect*.67,.54),-.22,1.,t);
    color=material(color,p,vec2(aspect*1.04,.94),vec2(aspect*.38,.49),.12,0.,t+6.);
    color=material(color,p,c,vec2(aspect*.40,.66),-.16,0.,t+2.);
  } else if(u_concept<1.5) {
    color=material(color,p,vec2(aspect*.80,1.14),vec2(aspect*.67,.61),-.30+sin(t*.09)*.04,1.,t);
    color=material(color,p,vec2(aspect*1.05,-.22),vec2(aspect*.42,.63),.15,0.,t+6.);
    color=material(color,p,vec2(-aspect*.05,1.30),vec2(aspect*.40,.48),-.28,1.,t+3.);
  } else {
    vec2 c=vec2(aspect*.50,1.20-u_phase*.24);
    vec2 q=(p-c)/vec2(aspect*.46,.74);
    float d=length(q);
    float glow=exp(-abs(d-1.)*18.);
    color+=mix(vec3(.95,.62,.09),vec3(.055,.03,.00),u_light)*glow*.60;
    color=material(color,p,c,vec2(aspect*.46,.74),0.,0.,t);
    color=material(color,p,vec2(aspect*.91,-.34),vec2(aspect*.27,.46),0.,0.,t+4.);
  }
  float quiet=1.-smoothstep(.06,.61,abs(uv.x-.5));
  float top=1.-smoothstep(.35,.78,uv.y);
  color=mix(color,bg,quiet*top*.64);
  float grain=(hash(gl_FragCoord.xy)-.5)*mix(.046,.016,u_light);
  color+=grain;
  gl_FragColor=vec4(color,1.);
}
