import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
function number(row,key){const v=row[key];if(v===undefined||v===null)return null;if(typeof v!=='number'||!Number.isFinite(v)||v<0)throw new Error(key+' must be a finite nonnegative number or omitted');return v;}
function divide(a,b,factor=1){return a===null||b===null||b===0?null:a/b*factor;}
function change(a,b){return a===null||b===null?null:{absolute:b-a,percent:a===0?null:(b-a)/a*100};}
export function calculate(input){
 if(!Array.isArray(input.periods)||input.periods.length===0)throw new Error('Supply periods');
 const periods=input.periods.map((p,i)=>{const spend=number(p,'spend'),impressions=number(p,'impressions'),reach=number(p,'reach');
 const scopeWarning=reach!==null&&impressions!==null&&reach>impressions?'Reach exceeds supplied impressions: verify model, rounding, scope and counting basis before deriving frequency':null;
 if(reach===0&&impressions>0)throw new Error('Positive impressions with zero reach requires data reconciliation');
 return {label:p.label??'Period '+(i+1),spend,impressions,reach,cpm:divide(spend,impressions,1000),frequency:scopeWarning?null:divide(impressions,reach),warnings:scopeWarning?[scopeWarning]:[],costPerThousandReached:divide(spend,reach,1000)};});
 let comparison=null;
 if(input.comparable===true&&periods.length===2){comparison={};for(const k of ['spend','impressions','reach','cpm','frequency','costPerThousandReached'])comparison[k]=change(periods[0][k],periods[1][k]);}
 return {periods,comparison,note:'Arithmetic only. Comparability is user-declared and is not verified here. Reach differences are not newly reached people. Null is missing or undefined, not zero.'};
}
if(typeof process!=='undefined'&&process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{if(!process.argv[2])throw new Error('Usage: node scripts/calculate.mjs input.json');console.log(JSON.stringify(calculate(JSON.parse(await readFile(process.argv[2],'utf8'))),null,2));}catch(e){console.error(e.message);process.exitCode=1;}}
