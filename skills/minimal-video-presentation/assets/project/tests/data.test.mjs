import {test} from 'node:test';import assert from 'node:assert/strict';import {validateData} from '../lib/data.mjs';
const input={title:'Atölye',unit:'fikir',source:'Kurgusal',closing:'Birlikte',categories:[{id:'a',label:'Araştırma',value:23},{id:'b',label:'Tasarım',value:34},{id:'c',label:'Yazılım',value:27}]};
test('preserves exact total, zero categories and alternate category counts',()=>{
 assert.equal(validateData(input).total,84);
 for(const n of [2,4,5,6]){const categories=Array.from({length:n},(_,i)=>({id:'group-'+i,label:'Grup '+i,value:i}));assert.equal(validateData({...input,categories}).total,n*(n-1)/2);}
});
test('rejects false precision and unsupported inputs',()=>{
 for(const value of [-1,1.4,NaN,Infinity,601])assert.throws(()=>validateData({...input,categories:[{id:'a',label:'A',value},{id:'b',label:'B',value:1}]}));
 assert.throws(()=>validateData({...input,categories:[input.categories[0],input.categories[0]]}));
 assert.throws(()=>validateData({...input,source:''}));assert.throws(()=>validateData(null));
});
