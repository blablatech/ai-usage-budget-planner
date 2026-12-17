'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({});vm.runInContext(script.slice(0,script.indexOf('// UI START')),ctx);
const run=expr=>JSON.parse(JSON.stringify(vm.runInContext(expr,ctx)));

const u='{requests:1000,days:10,input:1000,output:500,cached:50,budget:100}',r='{input:2,cached:1,output:4}';
const v=run('estimateCost('+u+','+r+')');
assert.equal(v.inputCost,10);assert.equal(v.cachedCost,5);assert.equal(v.outputCost,20);assert.equal(v.total,35);assert.equal(v.headroom,65);
assert.equal(run('estimateCost({requests:0,days:1,input:1,output:0,cached:0,budget:1},{input:1,cached:0,output:0}).total'),0);
assert.equal(run('estimateCost('+u+',{input:0,cached:0,output:0}).capacity'),null);
assert.throws(()=>run('estimateCost({requests:-1,days:1,input:1,output:1,cached:0,budget:0},'+r+')'));

assert.equal(v.costPer1000,3.5);
assert.equal(run('estimateCost({requests:0,days:1,input:1000,output:500,cached:0,budget:1},{input:2,cached:1,output:4}).costPer1000'),4);
assert.equal(run('estimateCost({requests:2,days:1,input:1000,output:0,cached:100,budget:1},{input:2,cached:1,output:4}).costPer1000'),1);
console.log('All tests passed.');
