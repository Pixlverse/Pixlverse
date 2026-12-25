import React from "react";
import useShader from "../../utils/useShader";

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

/* A sheet of cloth: `sheet` is its height, and light is worked out from its slope. */
const FRAGMENT = `
precision highp float;
uniform vec2 size; uniform float time; uniform vec2 lean;
float sheet(vec2 p){
  for(float i=1.;i<3.;i++){
    p.x+=.62/i*sin(i*1.7*p.y+time+i*.7);
    p.y+=.55/i*cos(i*1.3*p.x+time*.8);
  }
  return sin(p.x*1.5+p.y*1.9);
}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec2 p=(gl_FragCoord.xy-.5*size)/900.*vec2(1.05,1.6);
  p=mat2(.88,-.47,.47,.88)*p;
  vec2 e=vec2(.012,0.);
  float h=sheet(p);
  vec3 n=normalize(vec3(h-sheet(p+e.xy),h-sheet(p+e.yx),.034));
  vec3 l=normalize(vec3(.5+lean.x*.8,.62+lean.y*.8,.55));
  float lit=max(dot(n,l),0.);
  float shine=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),26.);
  vec3 cloth=mix(vec3(0.075,0.071,0.067),vec3(0.235,0.216,0.200),lit*lit);
  vec3 c=cloth+vec3(1.,.47,.14)*shine*.2;
  // a hint at the top and sides: faint behind the headline, gone before the wall of ideas
  float a=mix(.16,.72,smoothstep(.2,.5,abs(uv.x-.5)))*smoothstep(.42,.86,uv.y);
  gl_FragColor=vec4(c*a,a);
}`;

/** Slow folds of lit cloth behind the opening. The light leans towards the pointer. */
export default function Silk() {
  const ref = useShader(VERTEX, FRAGMENT, (gl, program) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const at = Object.fromEntries(["size", "time", "lean"].map((n) => [n, gl.getUniformLocation(program, n)]));
    return ({ seconds, still, lean, width, height }) => {
      gl.uniform2f(at.size, width, height);
      gl.uniform1f(at.time, 2 + (still ? 0 : seconds * 0.08));
      gl.uniform2f(at.lean, lean[0], lean[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  });
  return <canvas ref={ref} className="hm-silk" aria-hidden="true" />;
}
