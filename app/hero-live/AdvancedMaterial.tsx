"use client";

import { useEffect, useRef } from "react";
import type * as Three from "three";

const fieldVertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fieldFragment=`
precision highp float;
varying vec2 vUv;
uniform float uTime,uMode,uAspect,uDark,uPressure;
uniform vec2 uMouse;
uniform sampler2D uLogo;
float stamp(vec2 uv){if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return 0.;return texture2D(uLogo,uv).a;}
float heightAt(vec2 uv){
 vec2 p=(uv-.5)*vec2(uAspect,1.);float t=uTime;
 float d=length(p-uMouse*vec2(uAspect,1.));
 float touch=exp(-d*d*9.)*cos(d*23.-t*1.8)*.024*uPressure;
 if(uMode<.5){return sin(p.x*4.3+sin(p.y*4.+t*.24))*.11+cos(p.y*5.7-p.x*2.3+t*.2)*.075+sin(p.x*9.-p.y*7.-t*.19)*.016+touch;}
 if(uMode<1.5){vec2 lu=vec2((uv.x-.5)*1.2+.5,(uv.y-.40)*3.5+.5);return stamp(lu)*.075+sin(p.x*3.+p.y*2.+t*.16)*.024+touch;}
 float wave=p.x*16.+p.y*5.+sin(p.y*4.+t*.22)*2.;
 return sin(wave)*.028+sin(wave*.5+.6)*.04+cos(p.y*3.1-p.x+t*.2)*.055+touch;
}
void main(){
 vec2 uv=vUv;vec2 p=(uv-.5)*vec2(uAspect,1.);float t=uTime;
 float h=heightAt(uv);float e=.002;
 vec3 n=normalize(vec3(-(heightAt(uv+vec2(e,0.))-h)/e*1.3,-(heightAt(uv+vec2(0.,e))-h)/e*1.3,1.));
 vec3 light=normalize(vec3(-.55,.75,1.3));float diffuse=max(0.,dot(n,light));
 float spec=pow(max(0.,dot(reflect(-light,n),vec3(0.,0.,1.))),uMode<.5?27.:65.);
 float fres=pow(1.-max(0.,n.z),2.);
 vec3 paper=mix(vec3(.961,.953,.937),vec3(.09,.078,.114),uDark);
 vec3 lilac=mix(vec3(.72,.64,.82),vec3(.39,.30,.49),uDark);
 vec3 cyan=mix(vec3(.68,.84,.90),vec3(.28,.47,.53),uDark);
 vec3 pink=mix(vec3(.91,.72,.77),vec3(.49,.32,.43),uDark);
 vec3 base;
 if(uMode<.5){float colorWave=sin(p.x*2.6-p.y*2.+t*.13);base=mix(lilac,cyan,smoothstep(-.8,.7,colorWave));base=mix(base,pink,smoothstep(.3,.95,sin(p.y*3.+p.x*.7)));}
 else if(uMode<1.5){base=mix(paper,lilac,.13);base=mix(base,cyan,smoothstep(.4,.9,uv.x)*.15);}
 else{float stripe=sin((p.x+p.y*.8)*7.+sin(p.y*3.+t*.13));base=mix(lilac,cyan,smoothstep(-.55,.15,stripe));base=mix(base,pink,smoothstep(.45,.8,stripe));}
 vec3 col=base*(.56+diffuse*.54)+vec3(spec*.51)+mix(cyan,pink,.5)*fres*.2;
 if(uMode>1.5){float ink=stamp(vec2(fract(uv.x*2.2+uTime*.008),(uv.y-.47)*4.+.5));col=mix(col,col*.72,ink*.18);}
 col=mix(col,paper,(1.-smoothstep(.04,.60,uv.x))*.33);
 col=mix(col,paper,smoothstep(.87,1.,uv.y)*.20);
 gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;

const meshVertex=`varying vec3 vWorld;varying vec3 vSmoothNormal;varying vec2 vUv;uniform float uTime,uRibbon;vec3 ribbon(vec2 uv){float a=uv.x*6.2831853;float w=(uv.y-.5)*1.8;float twist=a*.5+uTime*.12;float r=2.55+w*cos(twist);return vec3(r*cos(a),r*sin(a)*.92,w*sin(twist)+sin(a*2.+uTime*.2)*.24);}void main(){vUv=uv;vec3 p=uRibbon>.5?ribbon(uv):position;vec3 objectNormal=normal;if(uRibbon>.5){vec3 du=ribbon(uv+vec2(.0005,0.))-p;vec3 dv=ribbon(uv+vec2(0.,.0005))-p;objectNormal=normalize(cross(du,dv));}vSmoothNormal=normalize(mat3(modelMatrix)*objectNormal);vec4 world=modelMatrix*vec4(p,1.);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`;
const meshFragment=`precision highp float;varying vec3 vWorld;varying vec3 vSmoothNormal;varying vec2 vUv;uniform float uTime,uRibbon,uDark;uniform vec3 uTint;void main(){vec3 n=normalize(vSmoothNormal);if(!gl_FrontFacing)n=-n;vec3 viewDir=normalize(cameraPosition-vWorld);vec3 l=normalize(vec3(-3.,5.,5.));float d=max(0.,dot(n,l));float s=pow(max(0.,dot(reflect(-l,n),viewDir)),58.);float f=pow(1.-abs(dot(n,viewDir)),2.);vec3 base=uTint;if(uRibbon>.5){base=mix(vec3(.66,.54,.79),vec3(.62,.82,.89),smoothstep(.1,.9,vUv.x));base=mix(base,vec3(.92,.71,.77),smoothstep(.3,.75,sin(vUv.x*6.28+uTime*.13)));}vec3 col=base*(.40+d*.64)+vec3(s*.78)+vec3(.18,.13,.22)*f;float strip=pow(max(0.,1.-abs(dot(n,normalize(vec3(.3,1.,.5))))),18.);col+=vec3(strip*.24);vec3 reflected=reflect(-viewDir,n);float softbox=exp(-pow((reflected.x+.25)*5.5,2.))*smoothstep(-.4,.65,reflected.z);col=mix(col,vec3(.97,.94,.99),softbox*.58);gl_FragColor=vec4(clamp(col,0.,1.),1.);}`;

/** Independent, capped background render. No references to the foreground scene or camera. */
export function AdvancedMaterial({option}:{option:number}){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const element=host.current;const stage=element?.closest<HTMLElement>(".perfect-apply");
  if(!element||!stage)return;
  const portal=stage.closest<HTMLElement>(".hero-portal");
  const surface=stage.closest<HTMLElement>(".hero-portal-surface");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let disposed=false,visible=true,raf=0,last=0,age=0,frames=0;
  let renderer:Three.WebGLRenderer|undefined;
  let scene:Three.Scene|undefined,camera:Three.Camera|undefined;
  let common:Record<string,Three.IUniform>|undefined;
  let logo:Three.Texture|undefined;
  const geometries:Three.BufferGeometry[]=[];const materials:Three.ShaderMaterial[]=[];
  const objects:Array<{mesh:Three.Mesh;home:Three.Vector3;index:number}>=[];
  let resizeObserver:ResizeObserver|undefined;
  let pointerX=0,pointerY=0,pointerStrength=0;
  const canRender=()=>!disposed&&visible&&!document.hidden&&stage.classList.contains("settled")&&!stage.classList.contains("offscreen")&&(!stage.classList.contains("paused")||reduced.matches)&&portal?.dataset.travelling!=="true"&&surface?.style.visibility!=="hidden"&&element.dataset.motionPaused!=="true";
  const schedule=()=>{if(renderer&&canRender()&&!raf)raf=requestAnimationFrame(render);};
  function render(now:number){
   raf=0;if(!renderer||!scene||!camera||!common||!canRender())return;
   const interval=innerWidth<760?1000/24:1000/30;
   if(now-last>=interval||reduced.matches){
    const dt=Math.min(.06,(now-last)/1000||.033);last=now;if(!reduced.matches)age+=dt;
    common.uTime.value=age;common.uDark.value=stage!.dataset.theme==="dark"?1:0;
    const mouse=common.uMouse.value as Three.Vector2;mouse.x+=(pointerX-mouse.x)*.075;mouse.y+=(pointerY-mouse.y)*.075;
    common.uPressure.value+=((reduced.matches?0:pointerStrength)-common.uPressure.value)*.08;
    for(const {mesh,home,index} of objects){
     if(option===13){mesh.rotation.x=.30+Math.sin(age*.13)*.10+mouse.y*.12;mesh.rotation.y=-.45+Math.cos(age*.17)*.14+mouse.x*.18;mesh.rotation.z=-.25+Math.sin(age*.1)*.10;}
     else{const dx=home.x-pointerX*7,dy=home.y-pointerY*5;const distance=Math.max(.5,Math.hypot(dx,dy));const repel=Math.max(0,1-distance/2.5)*pointerStrength*.45;mesh.position.x+=(home.x+dx/distance*repel-mesh.position.x)*.065;mesh.position.y=home.y+Math.sin(age*.32+index)*.13+dy/distance*repel;mesh.rotation.x=.25+Math.sin(age*.19+index)*.16;mesh.rotation.y=-.25+Math.cos(age*.22+index)*.26;mesh.rotation.z=Math.sin(age*.15+index)*.12;}
    }
    renderer.render(scene,camera);frames++;element!.dataset.fxReady="true";if(frames%15===0)element!.dataset.fxFrame=String(frames);
   }
   if(!reduced.matches)raf=requestAnimationFrame(render);
  }
  const pointer=(event:PointerEvent)=>{if(event.pointerType==="touch")return;const rect=stage.getBoundingClientRect();pointerX=(event.clientX-rect.left)/rect.width-.5;pointerY=.5-(event.clientY-rect.top)/rect.height;pointerStrength=1;schedule();};
  const leave=()=>{pointerStrength=0;};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible){cancelAnimationFrame(raf);raf=0;}else schedule();});observer.observe(stage);
  const mutations=new MutationObserver(()=>{if(!canRender()){cancelAnimationFrame(raf);raf=0;}else schedule();});
  mutations.observe(stage,{attributes:true,attributeFilter:["class","data-theme"]});
  mutations.observe(element,{attributes:true,attributeFilter:["data-motion-paused"]});
  if(portal)mutations.observe(portal,{attributes:true,attributeFilter:["data-travelling"]});
  stage.addEventListener("pointermove",pointer,{passive:true});stage.addEventListener("pointerleave",leave,{passive:true});document.addEventListener("visibilitychange",schedule);reduced.addEventListener("change",schedule);
  async function initialize(){
   const THREE=await import("three");if(disposed)return;
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:option===13||option===15,powerPreference:"low-power"});
   renderer.setClearColor(0,0);renderer.debug.onShaderError=(gl,program,vertex,fragment)=>{element!.dataset.fxError="shader";console.error("Material shader:",gl.getProgramInfoLog(program),gl.getShaderInfoLog(vertex),gl.getShaderInfoLog(fragment));};
   renderer.domElement.setAttribute("aria-hidden","true");element!.appendChild(renderer.domElement);
   scene=new THREE.Scene();
   logo=await new THREE.TextureLoader().loadAsync("/brand/zan-wordmark-v3.png");
   if(disposed){logo.dispose();return;}
   if(option===12){const mask=document.createElement("canvas");mask.width=1024;mask.height=512;const context=mask.getContext("2d");if(context){context.filter="blur(5px)";context.drawImage(logo.image as HTMLImageElement,32,96,960,320);logo.dispose();logo=new THREE.CanvasTexture(mask);}}
   common={uTime:{value:0},uMode:{value:option===11?0:option===12?1:2},uAspect:{value:1},uDark:{value:stage!.dataset.theme==="dark"?1:0},uPressure:{value:0},uMouse:{value:new THREE.Vector2()},uLogo:{value:logo},uRibbon:{value:option===13?1:0},uTint:{value:new THREE.Vector3(.68,.57,.81)}};
   if(option===13||option===15){
    const perspective=new THREE.PerspectiveCamera(40,1,.1,50);perspective.position.set(0,0,8.6);perspective.lookAt(0,0,0);camera=perspective;
    if(option===13){const geo=new THREE.PlaneGeometry(1,1,190,16);geometries.push(geo);const mat=new THREE.ShaderMaterial({vertexShader:meshVertex,fragmentShader:meshFragment,uniforms:common,side:THREE.DoubleSide});materials.push(mat);const mesh=new THREE.Mesh(geo,mat);mesh.frustumCulled=false;mesh.position.set(.7,-.15,-.3);mesh.rotation.set(.3,-.45,-.25);scene.add(mesh);objects.push({mesh,home:mesh.position.clone(),index:0});}
    else{
     const shape=new THREE.Shape();const points=[[-.66,.56],[.69,.56],[.58,.27],[-.22,-.28],[.51,-.28],[.4,-.56],[-.7,-.56],[-.58,-.26],[.22,.28],[-.77,.28]];
     shape.moveTo(points[0][0],points[0][1]);points.slice(1).forEach(([x,y])=>shape.lineTo(x,y));shape.closePath();
     const geo=new THREE.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.028,bevelThickness:.025});geometries.push(geo);
     const poses=[[-2.8,-1.65,-.4,1.35],[-.7,1.95,-1.1,1.12],[2.8,1.8,-.8,.95],[3,-1.65,-1.2,1.3],[-3.2,.85,-1.4,.7]];
     const colors=[[.70,.59,.83],[.68,.83,.90],[.91,.73,.78],[.80,.72,.88],[.74,.85,.89]];
     poses.forEach(([x,y,z,size],index)=>{const mat=new THREE.ShaderMaterial({vertexShader:meshVertex,fragmentShader:meshFragment,uniforms:{...common,uTint:{value:new THREE.Vector3(...colors[index] as [number,number,number])}},side:THREE.DoubleSide});materials.push(mat);const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.scale.setScalar(size);scene!.add(mesh);objects.push({mesh,home:mesh.position.clone(),index});});
    }
   }else{
    camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);camera.position.z=2;
    const geo=new THREE.PlaneGeometry(2,2);geometries.push(geo);const mat=new THREE.ShaderMaterial({vertexShader:fieldVertex,fragmentShader:fieldFragment,uniforms:common});materials.push(mat);scene.add(new THREE.Mesh(geo,mat));
   }
   const resize=()=>{if(!renderer||!common)return;const width=element!.clientWidth,height=element!.clientHeight;const spatial=option===13||option===15;const budget=innerWidth<760?(spatial?225000:145000):(spatial?1150000:470000);renderer.setPixelRatio(Math.min(1,Math.sqrt(budget/Math.max(1,width*height))));renderer.setSize(width,height,false);common.uAspect.value=width/Math.max(1,height);if(camera instanceof THREE.PerspectiveCamera){camera.aspect=width/Math.max(1,height);camera.updateProjectionMatrix();}schedule();};
   resizeObserver=new ResizeObserver(resize);resizeObserver.observe(element!);resize();schedule();
  }
  void initialize().catch(error=>{if(!disposed){element.dataset.fxError="initialization";console.error("Material study:",error);}});
  return()=>{disposed=true;cancelAnimationFrame(raf);observer.disconnect();mutations.disconnect();resizeObserver?.disconnect();stage.removeEventListener("pointermove",pointer);stage.removeEventListener("pointerleave",leave);document.removeEventListener("visibilitychange",schedule);reduced.removeEventListener("change",schedule);geometries.forEach(item=>item.dispose());materials.forEach(item=>item.dispose());logo?.dispose();renderer?.dispose();renderer?.forceContextLoss();renderer?.domElement.remove();};
 },[option]);
 return <div className={`advanced-material-stage advanced-mode-${option}`} ref={host} aria-hidden="true"/>;
}
