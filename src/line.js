import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,BufferAttribute,DynamicDrawUsage,MeshPhysicalMaterial,Mesh,Color,Group,PMREMGenerator,DirectionalLight,CircleGeometry,MeshBasicMaterial,TextureLoader,SRGBColorSpace,ACESFilmicToneMapping} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>(x=clamp(x),x*x*x*(x*(x*6-15)+10));
const {sin,cos,PI,abs,sign,hypot}=Math,N=420,M=18,TAU=PI*2;
const se=(v,p)=>sign(v)*abs(v)**p;
const tangle=(a,t,o)=>{o[0]=1.35*sin(3*a+.4+t*.13)+.75*sin(7*a+1.1-t*.1)+.34*sin(13*a+t*.17);o[1]=1.3*cos(4*a+.9-t*.11)+.7*sin(9*a+.3+t*.09)+.3*cos(14*a-t*.12);o[2]=1.05*sin(5*a+2.1+t*.1)+.62*cos(8*a+.6)+.2*sin(11*a)};
/* speech bubble, resampled to even spacing */
const bubble=(()=>{const p=[],W=2.15,H=1.45,R=.75;const arc=(cx,cy,s)=>{for(let k=0;k<=14;k++){const q=s+k/14*PI/2;p.push([cx+R*cos(q),cy+R*sin(q)])}};
  arc(W-R,H-R,0);arc(-W+R,H-R,PI/2);arc(-W+R,-H+R,PI);p.push([-.95,-H],[-1.25,-H-.95],[-.05,-H]);arc(W-R,-H+R,PI*1.5);p.push(p[0]);
  const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  let out=[],k=0;for(let i=0;i<N;i++){const d=i/N*L.at(-1);while(L[k+1]<d)k++;const f=(d-L[k])/(L[k+1]-L[k]);out.push([p[k][0]+(p[k+1][0]-p[k][0])*f,p[k][1]+(p[k+1][1]-p[k][1])*f+.3])}
  for(let s=0;s<7;s++)out=out.map((q,i)=>{const a=out[(i+N-1)%N],b=out[(i+1)%N];return[(a[0]+2*q[0]+b[0])/4,(a[1]+2*q[1]+b[1])/4]});return out})();
const FORMS={
  knot:{c:'#3049f0',r:.27,f:(a,i,o)=>{o[0]=.72*(sin(a)+2*sin(2*a));o[1]=.72*(cos(a)-2*cos(2*a));o[2]=-.95*sin(3*a)}},
  frames:{c:'#ff4a26',r:.12,f:(a,i,o)=>{const q=4*a;o[0]=1.75*se(cos(q),.42);o[1]=1.2*se(sin(q),.42);o[2]=1.5*cos(a)}},
  petals:{c:'#f5a300',r:.2,f:(a,i,o)=>{const r=1.3+.95*cos(4*a);o[0]=r*cos(a);o[1]=r*sin(a);o[2]=.5*sin(4*a)}},
  infinity:{c:'#008f80',r:.25,f:(a,i,o)=>{const d=1+sin(a)**2;o[0]=2.5*cos(a)/d;o[1]=2.7*sin(a)*cos(a)/d;o[2]=.45*sin(a)}},
  orbit:{c:'#008f80',r:.13,f:(a,i,o,t)=>{const R=2.3,x=R*cos(a),y=R*sin(a),tl=1.18+.2*sin(t*.5),rz=.5+.35*sin(t*.27),yy=y*cos(tl),z=y*sin(tl);o[0]=x*cos(rz)-yy*sin(rz);o[1]=x*sin(rz)+yy*cos(rz);o[2]=z}},
  bubble:{c:'#ffb52e',r:.17,f:(a,i,o)=>{o[0]=bubble[i][0];o[1]=bubble[i][1];o[2]=0}}};
export function makeLine(faceSrc,pointer){
  const r=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=ACESFilmicToneMapping;r.domElement.setAttribute('aria-hidden','true');
  const scene=new Scene(),cam=new PerspectiveCamera(32,1,.1,60);
  scene.environment=new PMREMGenerator(r).fromScene(new RoomEnvironment(),.03).texture;scene.environmentIntensity=.55;
  const k=new DirectionalLight(0xffffff,1.9);k.position.set(-3,5,6);scene.add(k);
  const pos=new Float32Array((N+1)*(M+1)*3),nor=new Float32Array(pos.length),idx=[];
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;idx.push(a,a+1,b,b,a+1,b+1)}
  const g=new BufferGeometry(),pa=new BufferAttribute(pos,3).setUsage(DynamicDrawUsage),na=new BufferAttribute(nor,3).setUsage(DynamicDrawUsage);
  g.setAttribute('position',pa);g.setAttribute('normal',na);g.setIndex(idx);
  const mat=new MeshPhysicalMaterial({roughness:.24,clearcoat:1,clearcoatRoughness:.08,metalness:.05}),mesh=new Mesh(g,mat);mesh.frustumCulled=false;
  const grp=new Group();grp.add(mesh);scene.add(grp);
  const tex=new TextureLoader().load(faceSrc);tex.colorSpace=SRGBColorSpace;tex.anisotropy=8;
  const face=new Mesh(new CircleGeometry(1.62,96),new MeshBasicMaterial({map:tex,toneMapped:false,transparent:true}));face.position.z=-.12;grp.add(face);
  const hot=new Color('#ff4a26'),mid=new Color('#f5a300'),cool=new Color('#008f80'),fromC=new Color('#ff4a26'),want=new Color();
  const C=new Float32Array((N+1)*3),A=new Float32Array((N+1)*3),o=[0,0,0],cs=[],sn=[];let rad=.105,fromR=.105,m=1,host=null,W=0,H=0,first=true,rx=0,ry=0;
  for(let j=0;j<=M;j++){cs.push(cos(j/M*TAU));sn.push(sin(j/M*TAU))}
  return{
    draw(h,p,t,dt,calm){
      if(h!==host){host=h;h.appendChild(r.domElement);W=0;if(!first){A.set(C);fromR=rad;fromC.copy(mat.color);m=calm?1:0}first=false}
      const w=h.clientWidth,hh=h.clientHeight;if(!w||!hh)return;
      if(w!==W||hh!==H){W=w;H=hh;r.setSize(w,hh);cam.aspect=w/hh;cam.position.z=10/Math.min(1,Math.max(w/hh,.62));cam.updateProjectionMatrix()}
      m=Math.min(1,m+dt/1.5);
      const form=FORMS[h.dataset.form],withFace=h.dataset.form==='ring'||h.dataset.form==='orbit',orb=h.dataset.form==='orbit';
      const R=form?form.r:.105+.125*ss(p*1.3-.3);rad=fromR+(R-fromR)*ss(m);if(m>=1)rad=R;
      for(let i=0;i<=N;i++){const n=i%N,a=n/N*TAU,wv=.5-.5*cos(a);
        if(form)form.f(a,n,o,t);else{tangle(a,t,o);const e=ss(p*1.7-.7*wv);o[0]+=(2.02*cos(a)-o[0])*e;o[1]+=(2.02*sin(a)-o[1])*e;o[2]*=1-e}
        const e=m>=1?1:ss(m*1.6-.6*wv);for(let q=0;q<3;q++)C[i*3+q]=e===1?o[q]:A[i*3+q]+(o[q]-A[i*3+q])*e}
      let nx=0,ny=0,nz=1;
      for(let i=0;i<=N;i++){const n=(i+1)%N,b=(i-1+N)%N;
        let tx=C[n*3]-C[b*3],ty=C[n*3+1]-C[b*3+1],tz=C[n*3+2]-C[b*3+2],l=hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
        const d=nx*tx+ny*ty+nz*tz;nx-=d*tx;ny-=d*ty;nz-=d*tz;l=hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
        const bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;
        for(let j=0;j<=M;j++){const v=(i*(M+1)+j)*3,x=cs[j]*nx+sn[j]*bx,y=cs[j]*ny+sn[j]*by,z=cs[j]*nz+sn[j]*bz;nor[v]=x;nor[v+1]=y;nor[v+2]=z;pos[v]=C[i*3]+x*rad;pos[v+1]=C[i*3+1]+y*rad;pos[v+2]=C[i*3+2]+z*rad}}
      pa.needsUpdate=na.needsUpdate=true;
      if(form)want.set(form.c);else{const q=clamp(p*1.25-.12);q<.5?want.copy(hot).lerp(mid,ss(q*2)):want.copy(mid).lerp(cool,ss(q*2-1))}
      mat.color.copy(fromC).lerp(want,m>=1?1:ss(m));
      const f=withFace?(orb?1:ss((p-.62)/.38))*ss(m*1.6-.6):0;face.visible=f>.002;face.scale.setScalar(Math.max(f,.001));face.material.opacity=f;
      const free=form?0:1-ss(p),spin=(1-ss(m))*PI;
      let gx=pointer.sy*.28,gy=pointer.sx*.42;
      if(form){const fr=h.dataset.form;gx+=fr==='frames'?.35:fr==='bubble'||orb?0:sin(t*.4)*.12;gy+=fr==='frames'?-.7+sin(t*.3)*.25:orb?0:sin(t*.45)*.38}
      else{gx+=free*.25*sin(t*.2);gy+=free*t*.12+(withFace?0:sin(t*.35)*.5*ss(p))}
      grp.rotation.set(gx,gy+spin,0);r.render(scene,cam)}}}
