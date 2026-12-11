// Reference implementation: deterministic claims scan + suitability ratios.
// Zero dependencies. Same logic the VERAN Advisor agents call as site actions.
import lexicon from "./claims-lexicon.json" with {type:"json"};
export function scanClaims(text=""){
 if(typeof text!=="string"||!text.trim()) return {ok:false,reason:"text required"};
 const hits=[];
 for(const p of lexicon.patterns){
  const re=new RegExp(p.pattern,(p.flags||"")+"g");
  const m=text.match(re);
  if(m) hits.push({claim:p.label,count:m.length,rewrite_suggestion:p.rewrite});
 }
 return {ok:true,verdict:hits.length?"block":"pass",hits};
}
export function calculateRatios(a={}){
 const r={ok:true};
 if(a.annual_income&&a.annual_premium!==undefined){
  r.premium_to_income=+(a.annual_premium/a.annual_income).toFixed(4);
  r.premium_burden=r.premium_to_income<=0.1?"fits":r.premium_to_income<=0.2?"caution":"does-not-fit";
 }
 if(a.monthly_expense&&a.liquid_assets!==undefined) r.runway_months=+(a.liquid_assets/a.monthly_expense).toFixed(1);
 if(a.target_coverage!==undefined&&a.existing_coverage!==undefined) r.coverage_gap=Math.max(0,a.target_coverage-a.existing_coverage);
 return r;
}
