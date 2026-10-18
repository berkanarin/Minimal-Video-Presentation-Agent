import {smooth,mix,firstArrival,frameAt} from '../../lib/story.mjs';
export const FPS=60,DURATION=32;
export const ACTS=[
 {id:'hook',from:0,to:4,read:[1,2.5],energy:'tension',job:'One broken contour and a prematurely final word.'},
 {id:'population',from:4,to:9,read:[5,7.25],energy:'building',job:'The object becomes one of 137 actual units; physical accumulation.'},
 {id:'evidence',from:9,to:15,read:[10.4,13.2],energy:'clear',job:'One truthful 61 / 43 / 33 comparison, followed by a selected detail.'},
 {id:'component',from:15,to:19,read:[16.3,18.4],energy:'anticipation',job:'Select one parts-source unit; shift explicitly into an illustrative component.'},
 {id:'repair',from:19,to:25,read:[22.7,24.65],energy:'peak',job:'A matching arc closes the gap; scale reversal reveals the consequence.'},
 {id:'answer',from:25,to:32,read:[27.25,31.9],energy:'release',job:'The opening word is answered; the complete contour and actual totals stay readable.'}
];
export const PICTURE_ONLY=[[2.6,4.3],[7.4,9.35],[13.55,15.4],[18.5,21.85],[24.8,25.45]];
export function patchAt(t){
 const unpack=smooth(t,15.2,16.5),travel=smooth(t,15.9,18.4),land=smooth(t,19,20.65);
 return{x:mix(mix(1376,1512,travel),1240,land),y:mix(mix(584,880,travel),548,land),scale:mix(mix(.1,.8,unpack),1,land),angle:mix(mix(-.5,.25,unpack),0,land)};
}
export const CONTACT=firstArrival(t=>{const p=patchAt(t);return Math.hypot(p.x-1240,p.y-548)+256*Math.abs(p.scale-1)+256*Math.abs(p.angle);},{from:19,to:21,tolerance:.5,rate:240});
export const EVENTS=[
 {id:'opening-break',time:.45,kind:'contact',role:'accent',gain:.12},
 {id:'population-handoff',time:4,kind:'sweep',role:'transition',gain:.08},
 {id:'group-arrival',time:9,kind:'settle',role:'accent',gain:.09},
 {id:'detail',time:13.5,kind:'sweep',role:'transition',gain:.06},
 {id:'part-visible',time:16.2,kind:'settle',role:'accent',gain:.07},
 {id:'gap-contact',time:CONTACT,frame:frameAt(CONTACT),kind:'contact',role:'contact',gain:.23},
 {id:'world-opens',time:21.15,kind:'sweep',role:'transition',gain:.09},
 {id:'answer',time:25.5,kind:'settle',role:'accent',gain:.13}
];
export const ENDPOINTS={populationIn:{x:1240,y:388},macroIn:{x:1376,y:584}};
