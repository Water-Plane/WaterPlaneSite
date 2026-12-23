const HEAD = `#version 300 es
precision highp float;
uniform vec4 uView;uniform vec3 uPos;uniform mat3 uRot;uniform vec4 uFx;
`;
// uView: half width, half height, camera distance, stretch. uFx: load, throttle, time, -
const CLIP = `vec4 clip(vec3 p){float w=uView.z-p.z,n=uView.z-26.,f=uView.z+60.;
return vec4(p.xy/uView.xy*uView.z,((f+n)*w-2.*f*n)/(f-n),w);}
`;

export const JET_VS = HEAD + CLIP + `
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in float aM;
out vec3 P,N,L,W;flat out int M;
void main(){P=aP;L=aN;N=uRot*aN;W=uPos+uRot*(aP*vec3(1.,uView.w,1.));M=int(aM+.5);gl_Position=clip(W);}`;

export const JET_FS = HEAD + `
in vec3 P,N,L,W;flat in int M;out vec4 C;
const vec3 SAF=vec3(.86,.2,.008),GRN=vec3(.004,.15,.018);
float ln(float d,float w){float a=fwidth(d);return(1.-smoothstep(w*.7,w*.7+a,abs(d)))*min(1.,w*2./(a+1e-5)+.12);}
float rng(float v,float a,float b){return step(a,v)*step(v,b);}
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 roundel(vec3 c,vec2 q,float r){float d=length(q)/r,a=fwidth(d)*.7;
c=mix(c,SAF,1.-smoothstep(1.-a,1.+a,d));c=mix(c,vec3(.72),1.-smoothstep(.68-a,.68+a,d));return mix(c,GRN,1.-smoothstep(.35-a,.35+a,d));}
vec3 env(vec3 r){float h=r.y*.55+r.z*.75;return mix(vec3(.20,.21,.23),vec3(.95,.97,1.),smoothstep(-.45,.6,h))*(1.-.45*smoothstep(.12,.0,abs(h-.05)));}
void main(){
vec3 n=normalize(N),v=normalize(vec3(0,0,uView.z)-W);
if(M==6&&dot(n,v)<0.)n=-n;
float x=abs(P.x),y=P.y,z=P.z,lines=0.,ao=1.,gloss=.22,sh=26.;
float le=x<1.75?2.35-1.19*(x-.6):.98-1.92*(x-1.75),te=-4.45+.07*x;
// two-tone air superiority grey: darker above, paler below, soft boundary
float up=smoothstep(-.25,.35,L.z+(noise(P.xy*.9+7.)-.5)*.35);
vec3 c=mix(vec3(.47,.50,.53),vec3(.255,.285,.315),up);
c*=.95+.1*noise(P.xy*vec2(3.,1.1)+P.z);
if(M==0){
 if(x<.85&&y>5.3)c=mix(c,vec3(.20,.215,.23),smoothstep(5.3,5.32,y));
 lines=max(ln(y-5.3,.012),max(ln(y-4.55,.006),max(ln(y-1.25,.008),max(ln(y+.6,.006),max(ln(y+2.3,.008),max(ln(y+3.7,.006),ln(y+5.,.01)))))));
 lines=max(lines,.8*ln(z+.12,.005)*step(y,4.5));
 float bay=max(ln(x-.36,.006)*rng(y,-1.6,.9),ln(x-.12,.006)*rng(y,2.7,4.2));
 if(L.z<-.4)lines=max(lines,bay);
 if(L.z>.5)lines=max(lines,ln(x-.24,.006)*rng(y,-3.7,1.2));
 ao=1.-.42*smoothstep(.5,.0,abs(z-.2))*rng(y,-4.3,2.3)*step(.45,x);
 ao*=1.-.35*smoothstep(.35,.0,abs(x-.62))*rng(y,-2.5,2.7)*step(z,.05)*step(-.55,z)*step(abs(L.x),.8);
 if(x>.95&&L.z<.75&&L.z>-.75)c=roundel(c,vec2(y-1.35,z+.2),.24);
}else if(M==1){
 float hinge=y-te-.66;
 lines=max(ln(hinge,.016)*rng(x,.85,3.95),ln(x-2.35,.012)*step(hinge,0.));
 lines=max(lines,ln((y-le+.34)*.55,.009)*step(1.0,x));
 lines=max(lines,.8*max(ln(x-2.8,.005),max(ln(x-1.75,.006),max(ln(y+1.1,.006),ln(y+2.45,.005)))));
 c=mix(c,c*1.12,step(hinge,0.));
 c=mix(c,vec3(.5),smoothstep(.09,.05,le-y)*.7);
 ao=mix(.62,1.,smoothstep(.55,1.45,x));
 if(L.z<0.)ao*=1.-.3*smoothstep(.28,.0,min(abs(x-2.3),abs(x-3.3)))*rng(y,-3.6,-.6);
 c=roundel(c,vec2(x-2.72,y+2.28),.5);
}else if(M==2){
 float h=(z-.5)/2.4,b=-5.6-.35*h;
 lines=max(ln(y-b-.62,.012)*step(h,.86),max(ln(h-.86,.004),ln(y-b-1.6,.005)*step(h,.6)));
 if(h>.86)c=vec3(.15,.16,.17);
 float q=(y-b-.75)/.2;
 if(h>.38&&h<.6&&q>0.&&q<3.)c=q<1.?GRN:q<2.?vec3(.72):SAF;
 ao=mix(.6,1.,smoothstep(0.,.25,h));
}else if(M==4){
 float a=atan(P.x,P.z+.01);c=mix(vec3(.11,.105,.10),vec3(.05),smoothstep(-6.1,-6.7,y));
 c*=.75+.5*abs(sin(a*8.));lines=ln(y+6.02,.012);gloss=.5;sh=18.;
}else if(M==5){
 float d=smoothstep(-6.75,-5.95,y);C=vec4(mix(vec3(.05,.04,.04),vec3(1.,.55,.2)*(.55+.45*uFx.y),d*uFx.y),1.);return;
}else if(M==6){c=vec3(.56);c=mix(c,vec3(.10),ln(fract(y*1.3)-.5,.03)*.6);ao=.86;}
else if(M==7){C=vec4(vec3(.05)*(1.-smoothstep(2.6,1.7,y)*.8),1.);return;}
else if(M==8){c=vec3(.2);ao=.75;}
vec3 key=normalize(vec3(-.45,.62,.72)),h=normalize(key+v);
float nl=dot(n,key),nv=max(dot(n,v),0.),fr=pow(1.-nv,5.);
if(M==3){
 float fz=max(ln(y-4.05,.028),max(ln(y-2.35,.03),ln(z-.52-.02*(y-3.),.02)));
 vec3 r=reflect(-v,n);
 vec3 g=mix(vec3(.004,.006,.009),vec3(.03,.034,.03),smoothstep(.5,.75,z))+env(r)*(.012+.13*smoothstep(.45,.95,r.y*.5+r.z*.6-r.x*.3)+.8*fr)+vec3(1.)*pow(max(dot(n,h),0.),220.)*1.6;
 g=mix(g,vec3(.17,.18,.19)*(.45+.7*max(nl,0.)),max(fz,step(y,2.2)));
 C=vec4(pow(min(g,1.),vec3(.4545)),1.);return;
}
c*=1.-.5*lines;
vec3 amb=mix(vec3(.17,.18,.20),vec3(.56,.61,.68),n.z*.35+n.y*.35+.5);
vec3 o=c*(amb*ao+vec3(1.25,1.21,1.13)*max(nl,0.)*mix(ao,1.,.4));
o+=gloss*pow(max(dot(n,h),0.),sh)*vec3(.55)*ao+env(reflect(-v,n))*(.025+.35*fr)*ao;
o=o/(1.+.28*o);
C=vec4(pow(o,vec3(.4545)),1.);}`;

// Translucent pass. aK: 0 trail (world space), 1 condensation, 2 plume (both ride with the jet)
export const AIR_VS = HEAD + CLIP + `
layout(location=0)in vec3 aP;layout(location=1)in vec3 aQ;
out vec3 Q;out vec3 P;
void main(){Q=aQ;P=aP;vec3 p=aP;if(aQ.z>1.5)p.y=-6.7+(p.y+6.7)*uFx.y;
gl_Position=clip(aQ.z<.5?p:uPos+uRot*(p*vec3(1.,uView.w,1.)));}`;

export const AIR_FS = HEAD + `
in vec3 Q,P;out vec4 C;
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 c;float a;
if(Q.z<.5){float e=1.-Q.x*Q.x;a=e*e*Q.y;c=vec3(.50,.52,.55);}
else if(Q.z<1.5){float s=noise(vec2(P.x*2.6,P.y*1.1+uFx.z*9.))*.6+noise(vec2(P.x*6.,P.y*2.2+uFx.z*14.))*.4;
 a=pow(1.-Q.x,1.4)*smoothstep(0.,.12,Q.x)*Q.y*(.35+.65*s)*uFx.x*.8;c=vec3(.97,.98,1.);}
else{float e=1.-Q.x*Q.x;a=e*e*Q.y*Q.y*.55*uFx.y;c=mix(vec3(1.,.45,.12),vec3(1.,.86,.62),Q.y);}
C=vec4(c*a,a);}`;
