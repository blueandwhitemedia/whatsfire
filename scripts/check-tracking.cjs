// Tests lib/analytics.ts without a browser or network: production gating, hostnames, Consent Mode defaults, Global
// Privacy Control and the opt-out cookie, the internal-traffic mark and the deferred start. Run: npm run test:tracking
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
const source=fs.readFileSync('lib/analytics.ts','utf8');
const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const exported={};vm.runInNewContext(code,{exports:exported,process:{env:{}}});
const enabled={ANALYTICS_ENABLED:'true',SITE_INDEXABLE:'true',VERCEL_ENV:'production'};
assert.equal(exported.isGtmEnabled(enabled),true);
for(const env of [{},{...enabled,ANALYTICS_ENABLED:'false'},{...enabled,SITE_INDEXABLE:'false'},{...enabled,VERCEL_ENV:'preview'},{...enabled,VERCEL_ENV:'development'}])assert.equal(exported.isGtmEnabled(env),false);
function run(hostname,{gpc=false,cookie='',search=''}={}){
 const appended=[];const existingEvent={event:'existing-event'};const dataLayer=[existingEvent];
 const document={cookie,getElementById:id=>appended.find(s=>s.id===id),createElement:()=>({}),head:{appendChild:script=>appended.push(script)}};
 const listeners=[];const timers=[];
 const window={location:{hostname,search},dataLayer,addEventListener:(type,fn,opts)=>listeners.push({type,fn,opts})};
 const context={window,document,navigator:{globalPrivacyControl:gpc},URLSearchParams,Date,setTimeout:(fn,ms)=>timers.push({fn,ms})};
 vm.runInNewContext(exported.gtmBootstrap(),context);
 return {appended,dataLayer,existingEvent,listeners,timers,document};
}
const commands=result=>result.dataLayer.slice(1).filter(e=>!('event' in e)&&!('traffic_type' in e)).map(e=>Array.from(e));
for(const hostname of ['whatsfire.com','www.whatsfire.com']){
 const result=run(hostname);
 // Nothing loads during the first render; it waits for the timer or the first interaction.
 assert.equal(result.appended.length,0);
 assert.ok(result.timers.length>0&&result.timers.every(t=>t.ms===exported.GTM_DELAY_MS));
 assert.deepEqual([...new Set(result.listeners.map(l=>l.type))].sort(),['keydown','pointerdown','touchstart','wheel']);
 assert.ok(result.listeners.every(l=>l.opts.once&&l.opts.passive));
 // Consent defaults are in place before Tag Manager starts: denied where it needs asking first, allowed everywhere else.
 const [denied,granted]=commands(result);
 assert.equal(denied[0],'consent');assert.equal(denied[1],'default');
 for(const signal of ['ad_storage','ad_user_data','ad_personalization','analytics_storage']){assert.equal(denied[2][signal],'denied');assert.equal(granted[2][signal],'granted');}
 for(const region of ['DE','FR','GB','CH','NO'])assert.ok(denied[2].region.includes(region));
 assert.equal(granted[2].region,undefined);
 result.listeners.find(l=>l.type==='touchstart').fn();for(const t of result.timers)t.fn();for(const l of result.listeners)l.fn();
 assert.equal(result.appended.length,1);assert.equal(result.appended[0].async,true);
 assert.equal(result.appended[0].src,'https://www.googletagmanager.com/gtm.js?id=GTM-PBGLQRV3');
 assert.equal(result.dataLayer[0],result.existingEvent);assert.equal(result.dataLayer.at(-1).event,'gtm.js');
 assert.equal(result.dataLayer.filter(e=>e.event==='gtm.js').length,1);
 assert.ok(!result.dataLayer.some(e=>e.traffic_type));
}
// Global Privacy Control or an opt-out on /privacy-choices/: nothing at all loads.
for(const options of [{gpc:true},{cookie:'other=1; wf_no_tracking=1'}]){
 const result=run('whatsfire.com',options);assert.equal(result.dataLayer.length,1);assert.equal(result.listeners.length,0);assert.equal(result.timers.length,0);assert.equal(result.appended.length,0);
}
// Jonathan's own devices are marked once and stay marked; ?wf_internal=0 clears it.
const marked=run('whatsfire.com',{search:'?wf_internal=1'});
assert.ok(marked.document.cookie.startsWith('wf_internal=1'));assert.ok(marked.dataLayer.some(e=>e.traffic_type==='internal'));
assert.ok(run('whatsfire.com',{cookie:'wf_internal=1'}).dataLayer.some(e=>e.traffic_type==='internal'));
assert.ok(!run('whatsfire.com',{cookie:'wf_internal=1',search:'?wf_internal=0'}).dataLayer.some(e=>e.traffic_type==='internal'));
for(const hostname of ['localhost','127.0.0.1','whatsfire.vercel.app','whatsfire.com.example.org']){
 const result=run(hostname);assert.equal(result.appended.length,0);assert.equal(result.dataLayer.length,1);assert.equal(result.listeners.length,0);assert.equal(result.timers.length,0);
}
console.log('Tracking checks passed: production gating, host restrictions, consent defaults, Global Privacy Control and opt-out, internal traffic mark, deferred start (first interaction or timer), preserved data layer and duplicate prevention. No external requests made.');
