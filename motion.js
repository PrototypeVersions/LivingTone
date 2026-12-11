/* Pure modulation engine; shared by browser and Node tests. */
(function(root){
"use strict";
const shapes=["sine","triangle","wander","step"];
const ranges={blooper:{layers:[0,127],stability:[0,60],modA:[0,127],modB:[0,127]},mood:{mix:[0,80],time:[0,127],length:[0,127],modifyWet:[0,80],modifyLoop:[0,127]}};
function validate(tracks){if(tracks===undefined)return [];if(!Array.isArray(tracks)||tracks.length>12)throw Error("Expected up to 12 modulation tracks");const seen=new Set();for(const t of tracks){if(!t||!Object.hasOwn(ranges,t.device)||!Object.hasOwn(ranges[t.device],t.parameter))throw Error("Unsupported modulation parameter");const [lo,hi]=ranges[t.device][t.parameter];if(!Number.isInteger(t.min)||!Number.isInteger(t.max)||t.min<lo||t.max>hi||t.min>t.max)throw Error("Invalid modulation range");if(!shapes.includes(t.shape)||!Number.isFinite(t.period)||t.period<5||t.period>1800||!Number.isFinite(t.offset??0)||Math.abs(t.offset??0)>1||!Number.isInteger(t.seed??0)||Math.abs(t.seed??0)>2147483647)throw Error("Invalid modulation shape, period, offset or seed");const key=t.device+"."+t.parameter;if(seen.has(key))throw Error("Duplicate modulation track");seen.add(key)}return tracks}
function noise(i,seed){let x=(i^seed)|0;x=Math.imul(x^(x>>>16),0x45d9f3b);x=Math.imul(x^(x>>>16),0x45d9f3b);return ((x^(x>>>16))>>>0)/4294967295}
function value(t,elapsed){const x=Math.max(0,elapsed)/t.period+(t.offset??0),i=Math.floor(x),f=x-i;let y;if(t.shape==="sine")y=(1-Math.cos(2*Math.PI*f))/2;else if(t.shape==="triangle")y=1-Math.abs(2*f-1);else if(t.shape==="step")y=noise(i,t.seed??0);else{const u=f*f*(3-2*f);y=noise(i,t.seed??0)*(1-u)+noise(i+1,t.seed??0)*u}return Math.round(t.min+(t.max-t.min)*y)}
const api={validate,value,ranges,shapes};if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.LivingMotion=api;
})(globalThis);
