precision highp float;
/** @resolution */
uniform vec2 u_resolution;
/** @content */
uniform sampler2D u_content;
/** @sdf */
uniform sampler2D u_sdf;
void main(){
 vec2 uv=gl_FragCoord.xy/u_resolution;
 vec4 src=texture2D(u_content,uv);
 vec3 sdf=texture2D(u_sdf,uv).rgb;
 float edge=exp(-max(sdf.r,0.0)/1.6);
 float light=dot(sdf.gb,normalize(vec2(0.5,-0.85)));
 float silver=0.73+0.22*uv.y+edge*light*0.23;
 gl_FragColor=vec4(vec3(silver)*src.a,src.a);
}
