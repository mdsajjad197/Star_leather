import {useEffect,useRef} from 'react';

function mulberry32(seed){
 let a=seed>>>0;
 return()=>{
  a|=0;
  a=(a+0x6d2b79f5)|0;
  let t=Math.imul(a^(a>>>15),1|a);
  t=(t+Math.imul(t^(t>>>7),61|t))^t;
  return((t^(t>>>14))>>>0)/4294967296;
 };
}

export default function FooterVisual(){
 const canvasRef=useRef();

 useEffect(()=>{
  const canvas=canvasRef.current;
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  if(!ctx)return;

  const draw=()=>{
   const rect=canvas.getBoundingClientRect();
   if(!rect.width||!rect.height)return;
   const dpr=Math.min(window.devicePixelRatio||1,2);
   const w=Math.floor(rect.width);
   const h=Math.floor(rect.height);
   canvas.width=Math.floor(w*dpr);
   canvas.height=Math.floor(h*dpr);
   ctx.setTransform(dpr,0,0,dpr,0,0);
   ctx.clearRect(0,0,w,h);

   const rand=mulberry32(41729);
   const peaks=[
    {cx:.475,height:.9,spread:.095},
    {cx:.53,height:.78,spread:.075},
    {cx:.595,height:.56,spread:.085},
    {cx:.395,height:.46,spread:.11}
   ];

   const ridgeY=nx=>{
    let maxH=.05;
    for(const p of peaks){
     const d=Math.abs(nx-p.cx)/p.spread;
     const lobe=p.height*Math.exp(-Math.pow(d,1.45));
     if(lobe>maxH)maxH=lobe;
    }
    const base=.14*Math.exp(-Math.pow((nx-.5)/.36,2));
    return Math.min(.96,Math.max(maxH,base));
   };

   // Subtle warm radial glow behind the central peaks
   const glow=ctx.createRadialGradient(w*.49,h*.92,10,w*.49,h*.75,w*.34);
   glow.addColorStop(0,'rgba(247, 232, 208, 0.22)');
   glow.addColorStop(.55,'rgba(229, 201, 165, 0.08)');
   glow.addColorStop(1,'rgba(23, 19, 16, 0)');
   ctx.fillStyle=glow;
   ctx.fillRect(0,0,w,h);

   const totalDots=Math.min(6800,Math.max(2600,Math.floor(w*4.2)));
   for(let i=0;i<totalDots;i++){
    const nx=.12+rand()*.76;
    const maxLift=ridgeY(nx);
    const t=Math.pow(rand(),1.55);
    const lift=t*maxLift*(.88+rand()*.36);
    const jitterX=(rand()-.5)*.025*(1+t*1.8);
    const x=(nx+jitterX)*w;
    const y=h*(1-Math.min(.98,lift));

    const inCore=lift<maxLift*.72;
    const alpha=inCore?.45+rand()*.5:Math.max(.08,.75-t*.55)*rand();
    const radius=inCore?.55+rand()*1.15:.45+rand()*.95;

    ctx.fillStyle=rand()>.22?`rgba(247, 235, 214, ${alpha.toFixed(3)})`:`rgba(225, 194, 152, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x,y,radius,0,Math.PI*2);
    ctx.fill();
   }

   // Ambient scattered starlight speckles in the dark upper sky
   const stars=Math.floor(totalDots*.14);
   for(let i=0;i<stars;i++){
    const x=rand()*w;
    const y=rand()*h*.82;
    const distCenter=Math.abs(x/w-.5);
    const alpha=(.12+rand()*.38)*Math.max(.2,1-distCenter*1.4);
    ctx.fillStyle=`rgba(247, 235, 214, ${alpha.toFixed(3)})`;
    ctx.fillRect(x,y,1.1,1.1);
   }
  };

  draw();
  const observer=new ResizeObserver(draw);
  observer.observe(canvas);
  return()=>observer.disconnect();
 },[]);

 return <canvas ref={canvasRef} className="footer-canvas" aria-hidden="true"/>;
}
