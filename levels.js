// Mirror angles are in degrees; every level is solvable with 15-degree steps (checked by test.mjs).
const m=(x,y,a)=>({x,y,a});
export const LEVELS=[
{name:'Calibration Bench',charge:100,moves:10,drain:6,heatRate:35,emit:[60,270],dir:0,
 mirrors:[m(420,270,-45)],bumpers:[[700,120,820,200],[700,420,820,340]],
 anodes:[{x:420,y:190,r:20}],shoals:[{x:250,y:270,r:26,ay:120,sp:.8}],cells:[],
 buoys:[[420,110],[420,430],[520,443]],
 hint:'Rotate the mirror (A/D) so the beam rebounds onto buoys 1, 2, 3 in order. Keep beams off the hot anode. Press R to preview.'},
{name:'Shoal Channel',charge:90,moves:14,drain:6.5,heatRate:38,emit:[60,270],dir:0,
 mirrors:[m(300,270,-30),m(640,270,90)],bumpers:[[780,140,900,260],[780,400,900,300]],
 anodes:[{x:337,y:335,r:18},{x:640,y:190,r:18}],
 shoals:[{x:480,y:270,r:28,ay:150,sp:.9},{x:200,y:270,r:24,ay:110,sp:1.3,ph:2}],
 cells:[[480,270],[640,360]],buoys:[[375,140],[375,400],[640,110],[640,440]],
 hint:'Shoals absorb the beam. Time your shot. Yellow cells restore charge. Tab switches mirror.'},
{name:'Anode Array',charge:80,moves:20,drain:7,heatRate:40,emit:[60,270],dir:0,
 mirrors:[m(240,270,-30),m(240,440,45),m(620,440,-45)],bumpers:[[420,200,560,200],[430,330,560,360]],
 anodes:[{x:277,y:205,r:16,pulse:1},{x:240,y:350,r:16,pulse:1},{x:500,y:440,r:16,pulse:1},{x:620,y:370,r:16,pulse:1}],
 shoals:[],cells:[[150,270],[240,400]],buoys:[[315,140],[315,400],[420,440],[620,300],[620,500]],
 hint:'Anodes pulse hotter on a cycle. Chain mirrors to reach the far buoys.'},
{name:'Grand Sextant Hall',charge:70,moves:22,drain:7,heatRate:45,emit:[60,270],dir:0,
 mirrors:[m(240,270,-30),m(240,440,45),m(620,440,-45),m(620,100,-45)],
 bumpers:[[430,330,560,360],[700,60,700,140,.9]],
 anodes:[{x:277,y:205,r:16,pulse:1},{x:500,y:440,r:16,pulse:1},{x:620,y:370,r:16,pulse:1},{x:760,y:100,r:16,pulse:1}],
 shoals:[{x:240,y:355,r:22,ax:70,sp:1.1},{x:480,y:440,r:22,ay:60,sp:.7},{x:620,y:160,r:22,ax:60,sp:1.6}],
 cells:[[150,270],[240,400],[620,260]],buoys:[[315,140],[315,400],[420,440],[620,300],[620,220],[800,100]],
 hint:'Final hall: a spinning wall guards buoy 6. Light all 6 in order.'}
];
