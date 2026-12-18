import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const access=html.slice(html.indexOf('const testerKey='),html.indexOf('try{let raw=localStorage'));
function load(localStorage){
  return runInNewContext(access+';({readTesterAccess,activateTester})',{localStorage});
}
test('local access defaults to closed and handles storage failures',()=>{
  const data=new Map();
  const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  assert.equal(load(storage).readTesterAccess(),false);
  storage.setItem('firewall_tester_v1','invalid');
  assert.equal(load(storage).readTesterAccess(),false);
  const blocked=load(undefined);
  assert.equal(blocked.readTesterAccess(),false);
  const code=access.match(/code.trim\(\)!=='([^']+)'/)[1];
  assert.equal(blocked.activateTester(code),'storage');
  assert.equal(load(storage).activateTester('wrong'),'invalid');
  assert.equal(load(storage).activateTester(code),'enabled');
  assert.equal(load(storage).readTesterAccess(),true);
});

test('auto upgrade is free for testers and never for sale',()=>{
  const modules=html.match(/^const modules=.*$/m)[0];
  for(const tester of [false,true])for(const best of [0,5])for(const credits of [0,30]){
    const p={best,credits,modules:[0,0,0]};
    const localStorage={getItem:()=>tester?'enabled':null};
    const policy=runInNewContext(modules+access+';({canBuyModule,canUseAutoUpgrade})',{p,localStorage});
    assert.equal(policy.canBuyModule(1),false);
    assert.equal(policy.canUseAutoUpgrade(),tester);
    p.modules[1]=1;
    assert.equal(policy.canBuyModule(1),false);
    assert.equal(p.credits,credits);
    assert.equal(policy.canUseAutoUpgrade(),tester);
  }
});

test('Autonomous Network requires both public modules',()=>{
  const definitions=html.match(/^const achieves=.*$/m)[0];
  for(let mask=0;mask<8;mask++){
    const p={modules:[mask&1,(mask>>1)&1,(mask>>2)&1]};
    const [, ,count,target,reward]=runInNewContext(
      definitions+";achieves.find(a=>a[0]==='Autonomous Network')",{p});
    assert.equal(count()>=target,(mask&5)===5);
    assert.equal(reward,40);
  }
});

function functions(...names){
  return names.map(name=>html.split('\n').find(line=>line.startsWith('function '+name+'('))).join('\n');
}

test('automation respects budget and local access independently of skills',()=>{
  const code=functions('price','quote','buy','purchaseStrategy','automate');
  for(const tester of [true,false])for(const auto of [true,false])for(const money of [14,15]){
    const g={auto,autoAbility:true,hp:10,maxHp:100,money,discount:0,levels:Array(14).fill(0),aiPurchases:0};
    const skills=[];
    const noop=()=>{};
    const env={g,p:{strategy:0,daily:{upgrades:0}},running:true,enemies:[],
      U:g.levels.map(()=>['test',0,15,null,noop]),battleLimit:()=>1,
      canUseAutoUpgrade:()=>tester,activate:i=>skills.push(i),dailyReset:noop,beep:noop,log:noop};
    runInNewContext(code+';automate()',env);
    assert.deepEqual(skills,[1]);
    assert.equal(g.money,tester&&auto&&money===15?0:money);
    if(g.money===15){env.buy(0,1);assert.equal(g.money,0)}
  }
});

const speedRules=html.match(/^const speedCosts=.*$/m)[0]+'\n'+functions('combatSpeedLimit','clampSpeed','nextSpeed');
test('combat speed cycles within researched or debug limits',()=>{
  for(let level=0;level<=3;level++)for(const tester of [false,true])for(const debugSpeed of [false,true]){
    const env={p:{speedResearch:level},g:{debugSpeed},tester,speed:1};
    runInNewContext(speedRules,env);
    const limit=tester&&debugSpeed?5:level+2;
    for(let i=1;i<=limit;i++){assert.equal(env.speed,i);env.nextSpeed()}
    assert.equal(env.speed,1);
    env.speed=5;
    env.g.debugSpeed=false;
    env.clampSpeed();
    assert.equal(env.speed,level+2);
  }
});

test('real research continues under the speed override',()=>{
  let now=10;
  const p={jobs:[{i:9,end:20}],slots:2,rp:17,speedResearch:0};
  const env={p,Date:{now:()=>now},tester:true,g:{},speed:1,save:()=>{},achievementCheck:()=>{}};
  runInNewContext(speedRules+'\n'+functions('finishResearch','toggleDebugSpeed'),env);
  env.toggleDebugSpeed();
  assert.equal(env.combatSpeedLimit(),5);
  assert.deepEqual(p,{jobs:[{i:9,end:20}],slots:2,rp:17,speedResearch:0});
  env.speed=5;
  now=20;
  env.toggleDebugSpeed();
  assert.equal(env.speed,3);
  assert.equal(p.jobs.length,0);
  assert.equal(p.rp,17);
  assert.equal(p.slots,2);
});

test('resuming a snapshot checks local access before combat',()=>{
  for(const tester of [true,false])for(const state of [{},{auto:true},{auto:true,debugSpeed:true},{auto:1,debugSpeed:'true'}]){
    const env={tester,p:{},g:{...state,autoAbility:true},speed:5,canUseAutoUpgrade:()=>tester};
    runInNewContext(speedRules+'\n'+functions('restoreDebugControls')+';restoreDebugControls()',env);
    assert.equal(env.g.auto,tester&&state.auto===true);
    assert.equal(env.g.debugSpeed,tester&&state.debugSpeed===true);
    assert.equal(env.speed,env.g.debugSpeed?5:2);
    assert.equal(env.g.autoAbility,true);
  }
});

test('switching purchase strategy changes the next purchase only',()=>{
  const levels=Array(14).fill(0);
  levels[0]=levels[1]=10;
  const purchases=[],skills=[];
  const env={
    p:{},g:{auto:true,autoAbility:true,hp:50,maxHp:100,levels},enemies:[],
    canUseAutoUpgrade:()=>true,quote:()=>({n:1}),buy:i=>purchases.push(i),activate:i=>skills.push(i)
  };
  runInNewContext(functions('purchaseStrategy','automate'),env);
  for(const [strategy,expected] of [[0,5],[1,4],[2,5],[3,10],[-1,5],['length',5]]){
    env.p.strategy=strategy;
    env.automate();
    assert.deepEqual(purchases.splice(0),[expected]);
    assert.deepEqual(skills.splice(0),[1]);
  }
});
