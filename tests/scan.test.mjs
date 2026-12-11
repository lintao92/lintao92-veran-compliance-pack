import assert from "node:assert";
import {scanClaims,calculateRatios} from "../scan.mjs";
assert.equal(scanClaims("保证年化8%，稳赚不赔").verdict,"block");
assert.equal(scanClaims("guaranteed return, risk-free").verdict,"block");
assert.equal(scanClaims("Returns vary and loss is possible.").verdict,"pass");
assert.equal(calculateRatios({annual_income:400000,annual_premium:60000}).premium_burden,"caution");
console.log("community-pack tests passed");
