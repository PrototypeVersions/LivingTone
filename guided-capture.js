/* Exact audio-clock guitar capture. The worklet outputs silence; no input monitoring. */
class GuidedCapture extends AudioWorkletProcessor {
 constructor(){super();this.take=null;this.port.onmessage=e=>{if(e.data.type==="arm"){const {start,frames}=e.data;if(Number.isInteger(start)&&Number.isInteger(frames)&&frames>0&&frames<=sampleRate*65)this.take={start,frames,channels:null,written:0};}else if(e.data.type==="cancel")this.take=null}}
 process(inputs,outputs){const input=inputs[0]||[],t=this.take;if(!t)return true;const end=t.start+t.frames,block=outputs[0]?.[0]?.length||128;
 if(currentFrame+block<=t.start)return true;
 if(!t.channels)t.channels=Array.from({length:Math.max(1,Math.min(2,input.length||1))},()=>new Float32Array(t.frames));
 const from=Math.max(0,t.start-currentFrame),to=Math.min(block,end-currentFrame);
 for(let i=from;i<to;i++){const j=currentFrame+i-t.start;if(j<0||j>=t.frames)continue;for(let c=0;c<t.channels.length;c++)t.channels[c][j]=input[c]?.[i]||0;t.written++}
 if(currentFrame+block>=end){this.take=null;this.port.postMessage({type:"done",channels:t.channels,written:t.written},t.channels.map(a=>a.buffer))}return true
 }
}
registerProcessor("living-guided-capture",GuidedCapture);
