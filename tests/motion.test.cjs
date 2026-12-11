const test=require("node:test");
const assert=require("node:assert/strict");
const m=require("../motion.js");
const base={device:"blooper",parameter:"layers",min:30,max:127,period:87,shape:"wander",seed:24};
test("all shapes bounded and deterministic across long elapsed time",()=>{for(const shape of m.shapes){const t={...base,shape};m.validate([t]);for(let i=0;i<10000;i++){const x=i*17.13,v=m.value(t,x);assert.ok(Number.isInteger(v)&&v>=30&&v<=127);assert.equal(v,m.value(t,x))}}});
test("sine and triangle endpoints",()=>{for(const shape of ["sine","triangle"]){const t={...base,shape,period:100};assert.equal(m.value(t,0),30);assert.equal(m.value(t,50),127);assert.equal(m.value(t,100),30)}});
test("rejects unsupported, duplicate or dangerous tracks",()=>{for(const tracks of [[{...base,parameter:"repeats"}],[{...base,period:0}],[{...base,min:128}],[base,base],[{...base,device:"__proto__"}],[{...base,shape:"invalid"}],[{...base,seed:Infinity}]])assert.throws(()=>m.validate(tracks));assert.deepEqual(m.validate(undefined),[])});
test("wander continuous at period boundary",()=>{assert.equal(m.value(base,87-0.000001),m.value(base,87+0.000001))});
