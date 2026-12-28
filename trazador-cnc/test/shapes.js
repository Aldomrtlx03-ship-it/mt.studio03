// SDF (negativo = dentro) en un lienzo W×H
const len=Math.hypot;
const box=(x,y,cx,cy,hw,hh,r=0)=>{const dx=Math.abs(x-cx)-hw+r,dy=Math.abs(y-cy)-hh+r;return len(Math.max(dx,0),Math.max(dy,0))+Math.min(Math.max(dx,dy),0)-r};
const seg=(x,y,a,b,c,d)=>{const t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)));return len(x-a-t*(c-a),y-b-t*(d-b))};
const poly=(pts)=>(x,y)=>{let d=1e9,s=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){d=Math.min(d,seg(x,y,...pts[j],...pts[i]));const[a,b]=pts[i],[c,e]=pts[j];if(b>y!=e>y&&x<(c-a)*(y-b)/(e-b)+a)s=!s}return s?-d:d};
const star=[];for(let i=0;i<10;i++){const r=i%2?150:380,a=-Math.PI/2+i*Math.PI/5+.1;star.push([500+r*Math.cos(a),500+r*Math.sin(a)])}
exports.outline={
 circulo:(x,y)=>len(x-500.3,y-499.6)-300,
 circulo_chico:(x,y)=>len(x-500.3,y-499.6)-14,
 estrella:poly(star),
 placa:(x,y)=>Math.max(box(x,y,500,500,400,250,40),-(len(x-250,y-500)-60),-(len(x-500,y-500)-9),-box(x,y,750,500,30,150,30)),
 rect:(x,y)=>box(x,y,480.5,510.2,300,200),
};
exports.center={ // distancia a la línea central, grosor
 cruz:{d:(x,y)=>Math.min(seg(x,y,200,250,800,750),seg(x,y,200,700,820,300)),w:14},
 anillo:{d:(x,y)=>Math.abs(len(x-500,y-500)-300),w:12},
 ele:{d:(x,y)=>Math.min(seg(x,y,250,200,250,800),seg(x,y,250,800,800,800)),w:16},
 te:{d:(x,y)=>Math.min(seg(x,y,200,300,800,300),seg(x,y,500,300,500,800)),w:20},
};
exports.raster=(f,W=1000,H=1000,ink=0,bg=255,noise=0)=>{const g=new Uint8Array(W*H);let s=7;const rnd=()=>((s=(s*16807)%2147483647)/2147483647-.5)*2;for(let y=0;y<H;y++)for(let x=0;x<W;x++){let c=0;if(Math.abs(f(x+.5,y+.5))>1.5)c=f(x+.5,y+.5)<0?16:0;else for(let i=0;i<4;i++)for(let j=0;j<4;j++)c+=f(x+(i+.5)/4,y+(j+.5)/4)<0;g[y*W+x]=Math.max(0,Math.min(255,Math.round(bg+(ink-bg)*c/16+noise*rnd())))}return{width:W,height:H,data:g}};
