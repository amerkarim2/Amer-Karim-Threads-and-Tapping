(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ThreadLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const COARSE=[[3,0.5],[4,0.7],[5,0.8],[6,1],[8,1.25],[10,1.5],[12,1.75],[16,2],[20,2.5],[24,3]];
const DEPTH=0.6134, MINOR=1.2269, EFFECTIVE=0.6495;
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function geometry(d,p){
  const D=num(d,'القطر الاسمي'),P=num(p,'الخطوة');
  if(D<=0)throw Error('القطر الاسمي يجب أن يكون أكبر من صفر.');
  if(P<=0)throw Error('الخطوة يجب أن تكون أكبر من صفر.');
  if(P>=D)throw Error('الخطوة يجب أن تكون أصغر من القطر الاسمي.');
  const drill=D-P,depth=DEPTH*P,minor=D-MINOR*P,effective=D-EFFECTIVE*P;
  const helix=Math.atan(P/(Math.PI*effective))*180/Math.PI;
  return {drill,depth,minor,effective,helix,tpi:25.4/P};
}
function identify(d,p){
  const D=num(d,'القطر المقاس'),P=num(p,'الخطوة المقاسة');
  if(D<=0)throw Error('القطر المقاس يجب أن يكون أكبر من صفر.');
  if(P<=0)throw Error('الخطوة المقاسة يجب أن تكون أكبر من صفر.');
  if(D<COARSE[0][0]||D>COARSE[COARSE.length-1][0])throw Error('القطر خارج جدول المقاسات القياسية في الصفحة.');
  if(P>=D)throw Error('الخطوة يجب أن تكون أصغر من القطر المقاس.');
  let best=COARSE[0];
  for(const row of COARSE){if(Math.abs(row[0]-D)<Math.abs(best[0]-D))best=row;}
  const pitchMatch=COARSE.filter(r=>Math.abs(r[1]-P)<1e-9);
  if(pitchMatch.length===1&&Math.abs(pitchMatch[0][0]-D)<=1.5)best=pitchMatch[0];
  return {size:best[0],coarse:best[1],fine:Math.abs(best[1]-P)>1e-9,drill:best[0]-P,tpi:25.4/P};
}
function table(){return COARSE.map(r=>({size:r[0],coarse:r[1],drill:r[0]-r[1],minor:r[0]-MINOR*r[1]}));}
return {geometry,identify,table,fmt};
}));