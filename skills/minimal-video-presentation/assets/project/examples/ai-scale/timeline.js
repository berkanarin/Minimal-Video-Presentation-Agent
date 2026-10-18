import {PRESS} from './motion.js';
export const DURATION=33,FPS=60;
export const ACTS=[
 {id:'question',from:0,to:4},
 {id:'mass',from:4,to:9},
 {id:'threshold',from:9,to:14},
 {id:'compression',from:14,to:20},
 {id:'measure',from:20,to:26},
 {id:'conclusion',from:26,to:33}
];
export const EVENTS=[
 {time:.15,kind:'tap',gain:.07,pan:-.5},
 {time:1.0,kind:'tap',gain:.06,pan:.3},
 {time:3.55,kind:'sweep',gain:.13,pan:0},
 {time:4.25,kind:'tap',gain:.025,pan:-.4},
 {time:4.48,kind:'tap',gain:.03,pan:-.4},
 {time:4.72,kind:'tap',gain:.035,pan:-.4},
 {time:5.05,kind:'tap',gain:.035,pan:-.4},
 {time:5.6,kind:'thud',gain:.12,pan:.1},
 {time:8.15,kind:'sweep',gain:.11,pan:-.3},
 {time:10.2,kind:'tap',gain:.05,pan:-.4},
 {time:10.7,kind:'tap',gain:.055,pan:.4},
 {time:PRESS.horizontal,kind:'sweep',gain:.17,pan:-.3},
 {time:PRESS.vertical,kind:'thud',gain:.09,pan:.2},
 {time:PRESS.contact+.13,kind:'thud',gain:.15,pan:0},
 {time:PRESS.settled,kind:'tap',gain:.055,pan:0},
 {time:19.7,kind:'sweep',gain:.13,pan:.5},
 {time:20.4,kind:'tap',gain:.025,pan:-.4},
 {time:20.7,kind:'tap',gain:.03,pan:-.4},
 {time:21.05,kind:'tap',gain:.035,pan:-.4},
 {time:21.4,kind:'tap',gain:.04,pan:-.4},
 {time:22,kind:'tap',gain:.07,pan:.4},
 {time:25.8,kind:'sweep',gain:.11,pan:.2},
 {time:26.75,kind:'tap',gain:.08,pan:-.4},
 {time:28.1,kind:'tap',gain:.05,pan:.4}
];
