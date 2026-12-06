// Visor WebGL de geometría STL original. Sin servicios externos.
(() => {
 document.querySelectorAll('.model-viewer').forEach(async box => {
  const canvas=box.querySelector('canvas'), status=box.querySelector('[role="status"]');
  const gl=canvas.getContext('webgl',{antialias:true,alpha:false});
  if(!gl){status.textContent='Tu navegador no dispone de WebGL. Puedes descargar el STL.';return;}
  try {
   const response=await fetch(box.dataset.model); if(!response.ok)throw Error('archivo');
   const raw=await response.arrayBuffer(), dv=new DataView(raw);if(raw.byteLength<84)throw Error('STL');
   const count=dv.getUint32(80,true);if(84+count*50!==raw.byteLength)throw Error('STL');
   const vertices=new Float32Array(count*18), min=[Infinity,Infinity,Infinity], max=[-Infinity,-Infinity,-Infinity];
   for(let t=0;t<count;t++){
    const off=84+t*50; const normal=[dv.getFloat32(off,true),dv.getFloat32(off+8,true),-dv.getFloat32(off+4,true)];
    for(let j=0;j<3;j++){
     const v=off+12+j*12;const p=[dv.getFloat32(v,true),dv.getFloat32(v+8,true),-dv.getFloat32(v+4,true)];
     const k=t*18+j*6;for(let a=0;a<3;a++){vertices[k+a]=p[a];vertices[k+3+a]=normal[a];min[a]=Math.min(min[a],p[a]);max[a]=Math.max(max[a],p[a]);}
    }
   }
   const size=Math.max(...max.map((v,i)=>v-min[i]));if(!Number.isFinite(size)||size<=0)throw Error('geometría');
   for(let i=0;i<vertices.length;i+=6)for(let a=0;a<3;a++)vertices[i+a]=(vertices[i+a]-(max[a]+min[a])/2)*1.5/size;
   function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('shader');return s;}
   const program=gl.createProgram();
   gl.attachShader(program,shader(gl.VERTEX_SHADER,`attribute vec3 position;attribute vec3 normal;uniform vec2 angle;uniform float zoom;uniform float aspect;varying vec3 n;
   void main(){float x=angle.x,y=angle.y;mat3 rx=mat3(1.,0.,0.,0.,cos(x),sin(x),0.,-sin(x),cos(x));mat3 ry=mat3(cos(y),0.,-sin(y),0.,1.,0.,sin(y),0.,cos(y));mat3 r=rx*ry;vec3 p=r*position;n=r*normal;gl_Position=vec4(p.x*zoom/aspect,p.y*zoom,-p.z*0.25,1.);}`));
   gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 n;void main(){vec3 nn=normalize(n);if(!gl_FrontFacing)nn=-nn;float light=.35+.65*max(dot(nn,normalize(vec3(-.4,.7,1.))),0.);gl_FragColor=vec4(vec3(.48,.70,.91)*light,1.);}`));
   gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('program');gl.useProgram(program);
   const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
   ['position','normal'].forEach((name,i)=>{const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,i*12);});
   const angle=gl.getUniformLocation(program,'angle'),zloc=gl.getUniformLocation(program,'zoom'),aspect=gl.getUniformLocation(program,'aspect');
   let x=.25,y=.6,zoom=1;gl.enable(gl.DEPTH_TEST);gl.clearColor(.04,.075,.13,1);
   function draw(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.uniform2f(angle,x,y);gl.uniform1f(zloc,zoom);gl.uniform1f(aspect,w/h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,count*3);}
   function scale(f){zoom=Math.max(.4,Math.min(3,zoom*f));draw();}
   let pointer=null,lastX=0,lastY=0;
   canvas.addEventListener('pointerdown',e=>{if(pointer!==null)return;pointer=e.pointerId;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(pointer);});
   canvas.addEventListener('pointermove',e=>{if(e.pointerId!==pointer)return;y+=(e.clientX-lastX)*.012;x+=(e.clientY-lastY)*.012;lastX=e.clientX;lastY=e.clientY;draw();});
   ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,()=>{pointer=null;}));
   canvas.addEventListener('wheel',e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001));},{passive:false});
   canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','0'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')y-=.15;if(e.key==='ArrowRight')y+=.15;if(e.key==='ArrowUp')x-=.15;if(e.key==='ArrowDown')x+=.15;if(e.key==='+'||e.key==='=')scale(1.15);if(e.key==='-')scale(1/1.15);if(e.key==='0'){x=.25;y=.6;zoom=1;}draw();});
   box.querySelector('[data-action="in"]').onclick=()=>scale(1.2);box.querySelector('[data-action="out"]').onclick=()=>scale(1/1.2);box.querySelector('[data-action="reset"]').onclick=()=>{x=.25;y=.6;zoom=1;draw();};
   new ResizeObserver(draw).observe(canvas);draw();status.textContent='Arrastra para girar. Usa + y − para acercar o alejar. Con teclado: flechas para girar y 0 para restablecer.';
  }catch(e){status.textContent='No fue posible cargar el modelo. Revisa que el STL esté en assets/evidencias o descárgalo con el enlace inferior.';}
 });
})();
