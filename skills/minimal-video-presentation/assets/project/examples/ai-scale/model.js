/** @param {{models: Array<{name:string, year:number, parametersBillion:number}>, unit:string, thresholdPercent:number}} d */
export function validateData(d){
 if(d.models?.length!==2)throw Error('Two comparable models required');
 if(d.unit!=='billion parameters')throw Error('Unit must be billion parameters');
 if(!Number.isFinite(d.thresholdPercent)||d.thresholdPercent<=0||d.thresholdPercent>=100)throw Error('Invalid benchmark threshold');
 for(const m of d.models)if(!m.name||!Number.isInteger(m.year)||!Number.isFinite(m.parametersBillion)||m.parametersBillion<=0)throw Error('Invalid model measurement');
 if(d.models[0].year>=d.models[1].year)throw Error('Dates must be chronological');
 if(d.models[1].parametersBillion>=d.models[0].parametersBillion)throw Error('Compression film requires a reduction');
 const [before,after]=d.models.map(m=>m.parametersBillion);
 return {...d,ratio:before/after,areaScale:Math.sqrt(after/before),barAfter:1600*after/before};
}
