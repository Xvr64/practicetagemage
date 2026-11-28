import type { Question } from "../src/types/domain";

// Independent expressions use the quantities in the prompts. Keep this code out of the client bundle.
const calculations: Array<[id: string, expected: number, unit: string]> = [
  ["TR-CALC-11", 5*4-1.5**2, "m²"],
  ["TR-CALC-12", Array.from({length:84},(_,i)=>i+1).filter(x=>84%x===0&&126%x===0).pop()!, ""],
  ["TR-CALC-13", 54/75*100-42/60*100, "points"],
  ["TR-CALC-14", 40*0.5/(60-40)*60, "min"],
  ["TR-CALC-15", 7.2*2500/100, "m"],
  ["TR-CALC-16", 5*13.2-4*12.5, ""],
  ["TR-CALC-17", 96/8+1, ""],
  ["TR-CALC-18", (1-1.08/1.2)*100, "%"],
  ["TR-CALC-19", 24000/(80*50), "cm"],
  ["TR-CALC-20", Array.from({length:144},(_,i)=>i+1).find(x=>x%18===0&&x%24===0)!, "min"],
  ["TR-CALC-21", 46/(1-3/5), ""],
  ["TR-CALC-22", 12*(.35-.2)/(.5-.2), "L"],
  ["TR-CALC-23", Math.sqrt(6.5**2-2.5**2), "m"],
  ["TR-CALC-24", 8*7/2, ""],
  ["TR-CALC-25", (180-36)/(15-3), "min"],
  ["TR-CALC-26", 2.7/.75, "€/kg"],
  ["TR-CALC-27", (8+2)*(5+2)-8*5, "m²"],
  ["TR-CALC-28", Array.from({length:100},(_,i)=>101+i).find(x=>x%7===2&&x%5===0)!, ""],
  ["TR-CALC-29", 18/(.18-.12), ""],
  ["TR-CALC-30", (180-44)/2, "°"],
  ["TR-CALC-31", 20*(1-5/20)**2, "L"],
  ["TR-CALC-32", (12*2+8*3.5)/20, "kg"],
  ["TR-CALC-33", Math.ceil(278/24), ""],
  ["TR-CALC-34", 2*.72/1.2, "m"],
  ["TR-CALC-35", 250*1.2-(250-15), ""],
  ["TR-CALC-36",  (120-4*6)/8, ""],
  ["TR-CALC-37", 36/(7-3)*3, ""],
  ["TR-CALC-38", Array.from({length:120},(_,i)=>String(i+1)).join("").split("1").length-1, ""],
  ["TR-CALC-39", 24*1.5**2, "cm²"],
  ["TR-CALC-40", 22*60+35+108+12-24*60, "min"],
  ["TR-CALC-41", 500*.18/600*100, "%"],
  ["TR-CALC-42", 9+4+1, ""],
  ["TR-CALC-43", 2*(32/4)**2, "m²"],
  ["TR-CALC-44", Array.from({length:60},(_,i)=>i).find(x=>3*x+12===2*(x+12))!, "ans"],
  ["TR-CALC-45", 684/(.95*.9), ""],
  ["TR-CALC-46", (2*4+1*2)*2, ""],
  ["TR-CALC-47", (30/5)*(20/5)*(10/5), ""],
  ["TR-CALC-48", 24+(31-13)/16, "cm"],
  ["TR-CALC-49", 450/18*14, "g"],
  ["TR-CALC-50", Array.from({length:9},(_,i)=>14+i*2).reduce((a,b)=>a+b,0), ""],
  ["TR-CALC-51", 219.8/(.7*3.14), "tours"],
  ["TR-CALC-52", (1190-37*20)/(50-20), ""],
  ["TR-CALC-53", Math.round(300/1050*100), "%"],
  ["TR-CALC-54", Array.from({length:9},(_,i)=>i+1).find(x=>(4302+10*x)%9===0)!, ""],
  ["TR-CALC-55", 2+(240-2*240/12)/(240/12+240/8), "min"],
  ["TR-CALC-56", 84*(1-2/7), "km"],
  ["TR-CALC-57", 42-(25+19-8), ""],
  ["TR-CALC-58", (16+10)/2*7, "m²"],
  ["TR-CALC-59", 286.7+2*4.5, "km"],
  ["TR-CALC-60", (1/.8-1)*100, "%"],
  ["TR-CALC-61", Math.min(17-6,17-4), ""],
  ["TR-CALC-62", 30*20+2*(30+20)*10, "cm²"],
  ["TR-CALC-63", 75/7.5, "min/km"],
  ["TR-CALC-64", 3/5*2/3*100, "%"],
  ["TR-CALC-65", Array.from({length:6},(_,i)=>i+1).filter(n=>48%n===0).length, ""],
  ["TR-CALC-66", 1.6/2*7.5, "m"],
  ["TR-CALC-67", (330+72-60*5)/(8-5), ""],
  ["TR-CALC-68", (132-120)/120*100, "%"],
  ["TR-CALC-69", Math.floor(73/5)*2+2, ""],
  ["TR-CALC-70", 2*(4*40+40), "cm"],
  ["TR-CALC-71", (180+320)/(72/3.6), "s"],
  ["TR-CALC-72", 4500*(1-1/3-1/5), "€"],
  ["TR-CALC-73", 3*2*1*2, ""],
  ["TR-CALC-74", 50*2.4, "cm³"],
  ["TR-CALC-75", (12+15)/(17-14), ""],
  ["TR-CALC-76", 24/.15, "€"],
  ["TR-CALC-77", [9,15,8,25,11,12,8].sort((a,b)=>a-b)[3], "min"],
  ["TR-CALC-78", (4+3)*80, "m"],
  ["TR-CALC-79", [1,2,3,4,5].reduce((s,k)=>s+2**k,0), ""],
  ["TR-CALC-80", 6+Math.ceil(5.2-2)*1.8, "€"],
  ["TR-CALC-81", 1800*15/(12+15+18), "€"],
  ["TR-CALC-82", 30*4+20*3-4*3, "cm²"],
  ["TR-CALC-83", Array.from({length:56},(_,i)=>i+35).filter(n=>n%6===0).length, ""],
  ["TR-CALC-84", 3*600/(4+6), "s"],
  ["TR-CALC-85", ((100*1.3+200*.85)/300-1)*100, "%"],
  ["TR-CALC-86", 3.14*10**2*50/1000, "L"],
  ["TR-CALC-87", 4/6*3/5*100, "%"],
  ["TR-CALC-88", (7.8-1.2)/6, "kg"],
  ["TR-CALC-89", 96*2/3+8, "L"],
  ["TR-CALC-90", 12*(3-2), ""],
  ["TR-CALC-91", Math.ceil(31/6), ""],
  ["TR-CALC-92", 3*2*6, ""],
  ["TR-CALC-93", (1-1/1.25)*100, "%"],
  ["TR-CALC-94", -3+.75*(9+3), "km"],
  ["TR-CALC-95", 3*Math.floor(4.5/1.2), ""],
  ["TR-CALC-96", (80-2*15)/25*60, "min"],
  ["TR-CALC-97", (60-48)/60*100, "%"],
  ["TR-CALC-98", Math.max(...Array.from({length:14},(_,i)=>(i+1)*(14-i))), "m²"],
  ["TR-CALC-99", [0,1].reduce((s,k)=>s+Math.floor((6-5*k)/2)+1,0), ""],
  ["TR-CALC-100", 4/(1/2-1/3), "km"],
];

export function verifyAdditionalCalcul(questions: Record<string, Question>): string[] {
  const errors: string[] = [];
  for (const [id, expected, unit] of calculations) {
    const q = questions[id];
    if (!q) {
      errors.push(`${id} : exercice manquant`);
      continue;
    }
    const correct = q.choices[q.correctIndex].replace(/[\u00a0\u202f]/g, " ").trim();
    const parts = correct.match(/^(-?[\d ]+(?:,\d+)?)\s*([^\d ]*)$/u);
    if (!parts || parts[2] !== unit || Math.abs(Number(parts[1].replace(/ /g, "").replace(",", ".")) - expected) > 1e-6) {
      errors.push(`${id} : le calcul donne ${expected} ${unit}, le choix désigné est « ${correct} »`);
    }
  }
  return errors;
}

