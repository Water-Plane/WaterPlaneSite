const HEAD = `#version 300 es
precision highp float;
uniform vec4 uView;uniform vec3 uPos;uniform mat3 uRot;uniform vec4 uFx;uniform vec2 uEl;uniform sampler2D uTex;
float noise(vec2 p){return texture(uTex,p/64.).r;}
`;
// uView: half width, half height, camera distance, stretch. uFx: load, burner, time, -. uEl: elevons, right and left
const CLIP = `vec4 clip(vec3 p){float w=uView.z-p.z,n=uView.z*.3,f=uView.z*6.;
return vec4(p.xy/uView.xy*uView.z,((f+n)*w-2.*f*n)/(f-n),w);}
`;

export const JET_VS = HEAD + CLIP + `
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in float aM;
out vec3 P,N,L,W;flat out int M;flat out vec3 K;
void main(){P=aP;L=aN;M=int(aM+.5);vec3 p=aP,n=aN;
float x=abs(p.x),h=p.y+3.79-.07*x;
if(M==1&&h<0.&&x>.85&&x<3.95){float a=p.x>0.?uEl.x:uEl.y,c=cos(a),s=sin(a);p.y+=h*(c-1.);p.z-=h*s;n.yz=vec2(n.y*c+n.z*s,n.z*c-n.y*s);}
N=uRot*n;W=uPos+uRot*(p*vec3(1.,uView.w,1.));K=normalize(vec3(-.5,.52,.72))*uRot;gl_Position=clip(W);}`;

export const JET_FS = HEAD + `
in vec3 P,N,L,W;flat in int M;flat in vec3 K;out vec4 C;
const vec3 SAF=vec3(.86,.2,.008),GRN=vec3(.004,.15,.018),WHT=vec3(.72);
vec3 fw;
float ln(float d,float w,float a){return(1.-smoothstep(w*.7,w*.7+a,abs(d)))*min(1.,w*2./(a+1e-5)+.12);}
float rng(float v,float a,float b){return step(a,v)*step(v,b);}
float lead(float x){return x<1.75?2.35-1.19*(x-.6):.98-1.92*(x-1.75);}
vec3 roundel(vec3 c,vec2 q,float r,float a){float d=length(q)/r;a*=.7/r;
c=mix(c,SAF,1.-smoothstep(1.-a,1.+a,d));c=mix(c,WHT,1.-smoothstep(.68-a,.68+a,d));return mix(c,GRN,1.-smoothstep(.35-a,.35+a,d));}
vec3 env(vec3 r){float h=r.y*.5+r.z*.78;return mix(vec3(.17,.18,.20),vec3(.96,.98,1.),smoothstep(-.4,.65,h))*(1.-.4*smoothstep(.14,.0,abs(h-.04)));}
void main(){
vec3 n=normalize(N),v=normalize(vec3(0,0,uView.z)-W);
if(M==6&&dot(n,v)<0.)n=-n;
fw=fwidth(P);
float x=abs(P.x),y=P.y,z=P.z,lines=0.,ao=1.,gloss=.2,sh=22.,shade=1.;
float ay=fw.y,ax=fw.x,az=fw.z;
float le=lead(x),te=-4.45+.07*x;
float g1=noise(P.xy*1.1+7.),g2=noise(vec2(x*7.+z*5.,y*.7));
// air superiority grey: darker above, paler below, soft boundary
vec3 c=mix(vec3(.47,.50,.53),vec3(.25,.28,.31),smoothstep(-.25,.35,L.z+(g1-.5)*.3));
c*=.9+.12*g1+.1*g2;
if(M==0){
 c=mix(c,vec3(.19,.205,.22),smoothstep(5.3-ay,5.3+ay,y)*step(x,.85));
 lines=max(max(ln(y-5.3,.012,ay),ln(y-4.55,.006,ay)),max(max(ln(y-1.25,.008,ay),ln(y+.6,.006,ay)),max(max(ln(y+2.3,.008,ay),ln(y+3.7,.006,ay)),ln(y+5.,.01,ay))));
 lines=max(lines,.8*ln(z+.12,.005,az)*step(y,4.5));
 if(L.z<-.4)lines=max(lines,max(ln(x-.36,.006,ax)*rng(y,-1.6,.9),ln(x-.12,.006,ax)*rng(y,2.7,4.2)));
 if(L.z>.5)lines=max(lines,ln(x-.24,.006,ax)*rng(y,-3.7,1.2));
 ao=1.-.45*smoothstep(.55,.0,abs(z-.2))*rng(y,-4.3,2.3)*step(.45,x);
 ao*=1.-.4*smoothstep(.35,.0,abs(x-.62))*rng(y,-2.5,2.7)*step(z,.05)*step(-.55,z)*step(abs(L.x),.8);
 // heat-stained metal by the nozzle, exhaust soot trailing down the belly
 c=mix(c,vec3(.25,.235,.22)*(.8+.4*g2),smoothstep(-4.9,-5.7,y)*.75);
 c*=1.-.22*smoothstep(.45,.75,g2)*smoothstep(1.,-4.,y)*step(L.z,-.2);
 if(x>.95&&abs(L.z)<.75)c=roundel(c,vec2(y-1.35,z+.2),.24,max(ay,az));
}else if(M==1){
 float hinge=y-te-.66,near=max(ax,ay),e=ax*1.9+ay;
 lines=max(ln(hinge,.018,near)*rng(x,.85,3.95),max(ln(x-2.35,.014,ax),max(ln(x-.85,.012,ax),ln(x-3.95,.012,ax)))*step(hinge,0.));
 lines=max(lines,ln((y-le+.34)*.55,.009,e*.55)*step(1.0,x));
 lines=max(lines,.8*max(max(ln(x-2.8,.005,ax),ln(x-1.75,.006,ax))*step(0.,hinge),max(ln(y+1.1,.006,ay),ln(y+2.45,.005,ay))));
 c*=1.+.1*step(hinge,0.)-.12*smoothstep(.5,.8,g2)*smoothstep(1.4,.2,hinge);
 c=mix(c,vec3(.5),smoothstep(.09,.05,le-y)*.6);
 ao=mix(.6,1.,smoothstep(.55,1.5,x));
 if(L.z<0.)ao*=1.-.4*smoothstep(.3,.0,min(abs(x-2.3),abs(x-3.3)))*rng(y,-3.6,-.6);
 else ao*=1.-.35*smoothstep(.07,.0,abs(hinge))*rng(x,.85,3.95);
 c=roundel(c,vec2(x-2.72,y+2.28),.5,near);
}else if(M==2){
 float h=(z-.5)/2.4,b=-5.6-.35*h,near=max(ay,az);
 lines=max(ln(y-b-.62,.014,near)*step(h,.86),max(ln(h-.86,.004,az*.42),ln(y-b-1.6,.005,near)*step(h,.6)));
 c=mix(c,vec3(.15,.16,.17),smoothstep(.86-az*.4,.86+az*.4,h));
 float q=(y-b-.75)/.2;
 if(h>.38&&h<.6&&q>0.&&q<3.)c=q<1.?GRN:q<2.?WHT:SAF;
 ao=mix(.55,1.,smoothstep(0.,.28,h));
}else if(M==4){
 float a=atan(P.x,P.z+.01),r=abs(sin(a*8.));
 c=mix(vec3(.16,.145,.13),vec3(.045),smoothstep(-6.,-6.7,y));
 c*=.55+.6*smoothstep(.0,.35,r);lines=ln(y+6.02,.012,ay);gloss=.55;sh=16.;
}else if(M==5){
 float d=smoothstep(-6.75,-5.95,y);C=vec4(mix(vec3(.05,.04,.04),mix(vec3(.9,.3,.08),vec3(1.,.82,.52),uFx.y),d*(.35+.65*uFx.y)),1.);return;
}else if(M==6){c=mix(vec3(.56),vec3(.12),ln(fract(y*1.3)-.5,.03,ay*1.3)*.6);ao=.86;}
else if(M==7){C=vec4(vec3(.06)*(1.-smoothstep(2.7,1.7,y)*.85),1.);return;}
else if(M==8){c=vec3(.2);ao=.8;}
// Cast shadows, solved in the jet's own frame: body and fin onto the wing, wing onto what hangs below
if(K.z>.02&&z<.14){float t=(.14-z)/K.z;vec2 q=vec2(abs(P.x+K.x*t),y+K.y*t);
 if(M==6||M==0)shade=1.-smoothstep(.0,.2,min(lead(q.x)-q.y,q.y+4.45))*smoothstep(4.15,3.95,q.x)*step(.62,max(q.x,x));}
if(M==1){vec2 k=K.xz,o=vec2(P.x,z-.05);float t=-dot(o,k)/dot(k,k);
 shade=1.-step(0.,t)*smoothstep(.86,.62,length(o+k*t))*smoothstep(5.,2.5,y+K.y*t);
 float f=-P.x/K.x;vec2 q=vec2(y,z)+K.yz*f;float h=(q.y-.5)/2.4;
 if(f>0.&&h>-.2)shade*=1.-smoothstep(1.06,.96,h)*smoothstep(-1.7-3.*h,-1.95-3.*h,q.x)*smoothstep(-5.75-.35*h,-5.55-.35*h,q.x);}
vec3 key=normalize(vec3(-.5,.52,.72)),h=normalize(key+v);
float nl=max(dot(n,key),0.)*shade,nv=max(dot(n,v),0.),fr=pow(1.-nv,5.);
vec3 r=env(reflect(-v,n));
if(M==3){
 float fz=max(ln(y-4.05,.03,ay),max(ln(y-2.35,.03,ay),ln(z-.52-.02*(y-3.),.022,az)));
 vec3 rr=reflect(-v,n);
 // smoked glass over a seat and helmet, sky streak on top
 vec3 g=mix(vec3(.005,.007,.01),vec3(.04,.045,.04),smoothstep(.5,.75,z));
 g+=vec3(.16,.16,.15)*smoothstep(.17,.1,length(vec2(P.x,y-3.12)))*step(.6,z);
 g+=r*(.015+.17*smoothstep(.45,.95,rr.y*.5+rr.z*.6-rr.x*.3)+.85*fr)+vec3(1.6)*pow(max(dot(n,h),0.),200.);
 g=mix(g,vec3(.17,.18,.19)*(.45+.7*nl),max(fz,step(y,2.2)));
 C=vec4(sqrt(min(g,1.)),1.);return;
}
c*=1.-.5*lines;
vec3 amb=mix(vec3(.15,.16,.18),vec3(.54,.60,.68),n.z*.35+n.y*.35+.5);
vec3 o=c*(amb*ao+vec3(1.42,1.36,1.25)*nl*mix(ao,1.,.4));
o+=gloss*(.7+.6*g1)*pow(max(dot(n,h),0.),sh)*vec3(.6)*ao*shade+r*(.03+.36*fr)*ao;
o+=c*vec3(1.,.4,.1)*uFx.y*1.2*smoothstep(-5.4,-6.75,y)*max(-n.z,.35);
o=o/(1.+.28*o);
C=vec4(pow(o,vec3(.4545)),1.);}`;

// Translucent pass. aQ.z: 0 trail (world space), 1 condensation, 2 plume, 3 glow (these ride with the jet)
export const AIR_VS = HEAD + CLIP + `
layout(location=0)in vec3 aP;layout(location=1)in vec3 aQ;
out vec3 Q;out vec3 P;
void main(){Q=aQ;P=aP;vec3 p=aP;
if(aQ.z>1.5){vec3 b=uPos+uRot*vec3(0.,-6.6*uView.w,0.),d=-uRot[1],e=normalize(vec3(0,0,uView.z)-b);
 if(aQ.z<2.5){float l=p.y*(1.2+4.8*uFx.y);p=b+d*l+normalize(cross(d,e))*p.x*(.40-.17*p.y);}
 else p=b+vec3(p.xy,0.)*1.5+e*.3;
}else if(aQ.z>.5)p=uPos+uRot*(p*vec3(1.,uView.w,1.));
gl_Position=clip(p);}`;

export const AIR_FS = HEAD + `
in vec3 Q,P;out vec4 C;
void main(){vec3 c;float a,e=max(0.,1.-Q.x*Q.x);
if(Q.z<.5){a=e*e*Q.y*(.75+.5*noise(P.xy*3.));c=vec3(.52,.54,.57);}
else if(Q.z<1.5){float s=noise(vec2(P.x*3.,P.y*1.2+uFx.z*11.))*.6+noise(vec2(P.x*8.,P.y*2.6+uFx.z*19.))*.4;
 a=pow(max(0.,1.-Q.x),1.3)*smoothstep(0.,.12,Q.x)*Q.y*smoothstep(.1,.75,s)*uFx.x;c=vec3(.97,.98,1.);}
else if(Q.z<2.5){
 // burner plume: orange sheath, pale core, shock diamonds fading downstream
 float y=1.-Q.y,k=abs(fract(y*6.5-.1)-.5)*2.,w=.15+.65*k,f=1.-y;
 float core=smoothstep(w,w*.3,abs(Q.x))*f*f;
 a=pow(e,1.6)*f*smoothstep(0.,.03,y+.02)*uFx.y*(.6+.12*sin(uFx.z*90.+y*9.));
 a=min(1.,a+core*uFx.y*.7);
 c=mix(mix(vec3(.92,.27,.04),vec3(1.,.50,.12),f),vec3(1.,.93,.76),core*(.35+.65*k));}
else{float d=max(0.,1.-length(Q.xy));a=d*d*.5*uFx.y;c=vec3(1.,.6,.25);}
C=vec4(c*a,a);}`;
