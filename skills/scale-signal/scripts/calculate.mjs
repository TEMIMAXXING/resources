import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
function number(row,key){const v=row[key];if(v===undefined||v===null)return null;if(typeof v!=='number'||!Number.isFinite(v)||v<0)throw new Error(key+' must be a finite nonnegative number or omitted');return v;}
function divide(a,b,factor=1){return a===null||b===null||b===0?null:a/b*factor;}
function change(a,b){return a===null||b===null?null:{absolute:b-a,percent:a===0?null:(b-a)/a*100};}
export function calculate(input){
 if(!Array.isArray(input.periods)||input.periods.length===0)throw new Error('Supply periods');
 let margin=input.marginRate??null;if(margin!==null&&(typeof margin!=='number'||!Number.isFinite(margin)||margin>1))throw new Error('marginRate must be finite and no greater than 1');
 const periods=input.periods.map((p,i)=>{const spend=number(p,'spend'),revenue=number(p,'revenue'),outcomes=number(p,'outcomes'),leads=number(p,'leads'),qualifiedLeads=number(p,'qualifiedLeads');
 if(leads!==null&&qualifiedLeads!==null&&qualifiedLeads>leads)throw new Error('Qualified leads exceed total leads');
 let contribution=p.preAdContribution??null;if(contribution!==null&&(typeof contribution!=='number'||!Number.isFinite(contribution)))throw new Error('preAdContribution must be finite or omitted');
 return {label:p.label??'Period '+(i+1),spend,revenue,outcomes,leads,qualifiedLeads,roas:divide(revenue,spend),cpa:divide(spend,outcomes),cpl:divide(spend,leads),costPerQualifiedLead:divide(spend,qualifiedLeads),preAdContribution:contribution,contributionAfterAds:contribution===null||spend===null?null:contribution-spend};});
 let observedAdditionalAttributedRevenuePerAdditionalSpend=null;
 if(input.comparable===true&&periods.length===2){const[a,b]=periods;if(a.spend!==null&&b.spend!==null&&b.spend>a.spend&&a.revenue!==null&&b.revenue!==null)observedAdditionalAttributedRevenuePerAdditionalSpend=(b.revenue-a.revenue)/(b.spend-a.spend);}
 return {periods,conditionalBreakEvenRevenueRoas:margin===null||margin<=0?null:1/margin,observedAdditionalAttributedRevenuePerAdditionalSpend,note:'Arithmetic only; no scaling recommendation. Margin scope, cohorts and comparability need review. The observed ratio is not causal incremental ROAS. Null is missing or undefined, not zero.'};
}
if(typeof process!=='undefined'&&process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{if(!process.argv[2])throw new Error('Usage: node scripts/calculate.mjs input.json');console.log(JSON.stringify(calculate(JSON.parse(await readFile(process.argv[2],'utf8'))),null,2));}catch(e){console.error(e.message);process.exitCode=1;}}
