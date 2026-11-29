#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),http=require('node:http'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const c={window:{}};vm.runInNewContext(fs.readFileSync('materials/r08-3-review.js','utf8'),c);
const bank=c.window.R08_3_REVIEW;
assert.equal(bank.length,25);assert.equal(new Set(bank.map(q=>q.id)).size,25);
for(const q of bank){assert.ok(q.id>=8301&&q.id<=8325&&q.category==='R08_3_REVIEW');assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.correct>=0&&q.correct<4&&q.explanation.length>=50)}
const counts=Array.from({length:4},(_,i)=>bank.filter(q=>q.correct===i).length);assert.ok(counts.every(n=>n>=6));
const fixture={schema:'web3-private-exam-v1',examDate:'2026-11-29',sourceSHA256:'a'.repeat(64),questions:Array.from({length:25},(_,i)=>({id:83001+i,number:i+1,type:i<10?'tf':'choice',sourcePage:i<9?1:i<13?2:i<16?3:i<20?4:i<24?5:6,question:'Synthetic test '+(i+1)+' <img src=x onerror=alert(1)>',options:i<10?['○','×']:['a','b','c','d'],correct:0,explanation:'Synthetic explanation only; no official exam content.'}))};
const root=path.resolve('.');
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname.slice(1))||'index.html');
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.statusCode=404;return res.end()}
 res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream');fs.createReadStream(file).pipe(res);
});
(async()=>{let browser;try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));browser=await chromium.launch({headless:true});
 for(const offline of [false,true]){
  const context=await browser.newContext({viewport:{width:390,height:844},offline,serviceWorkers:'block'}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const url=offline?pathToFileURL(path.resolve('dist/webdesign3-offline/index.html')).href:'http://127.0.0.1:'+server.address().port+'/index.html';
  if(!offline){await context.route('https://**/*',r=>r.request().url()==='https://cdn.tailwindcss.com/'||r.request().url()==='https://cdn.tailwindcss.com'?r.fulfill({contentType:'application/javascript',body:'window.tailwind={};'}):r.abort());}
  await page.goto(url);await page.waitForFunction(()=>typeof QUESTIONS!=='undefined'&&QUESTIONS.length===325);
  // On a local HTTP server the external Tailwind CDN may be unavailable; use programmatic
  // clicks to test data/UI state independently of that external resource.
  const click=id=>page.locator(id).evaluate(e=>e.click());
  await click('#r08-review-start');
  assert.equal(await page.evaluate(()=>state.practice.questions.length),25);
  const correct=await page.evaluate(()=>state.practice.questions[0].correct);
  await page.locator('#practice-options button').nth(correct).evaluate(e=>e.click());
  assert.match(await page.locator('#practice-explanation').innerText(),/正解/);
  await page.evaluate(()=>switchTab('dashboard'));
  const file=page.locator('#private-exam-file');
  await file.setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')});
  await page.waitForFunction(()=>document.querySelector('#private-exam-status').textContent.includes('読み込み不可'));
  assert.equal(await page.evaluate(()=>localStorage.getItem('web3_private_r08_3_v1')),null);
  await file.setInputFiles({name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture))});
  await page.waitForFunction(()=>document.querySelector('#private-exam-status').textContent.includes('読み込み済み'));
  await click('#private-exam-start');
  assert.equal(await page.evaluate(()=>state.practice.questions.length),25);
  assert.equal(await page.evaluate(()=>state.practice.questions[0].id),83001);
  assert.match(await page.locator('#practice-question-text').innerText(),/暫定解答/);
  assert.equal(await page.locator('#practice-question-text img').count(),0);
  await page.locator('#practice-options button').first().evaluate(e=>e.click());
  assert.match(await page.locator('#practice-explanation').innerText(),/公式未照合/);
  await page.reload();await page.waitForFunction(()=>typeof QUESTIONS!=='undefined'&&QUESTIONS.length===350);
  await page.evaluate(()=>{document.getElementById('practice-category-select').value='ALL';startPracticeSession()});
  assert.equal(await page.evaluate(()=>state.practice.questions.length),325);
  assert.equal(await page.evaluate(()=>state.practice.questions.some(q=>q.category==='PRIVATE_R08_3')),false);
  await page.evaluate(()=>startExam());assert.equal(await page.evaluate(()=>state.exam.questions.some(q=>q.category==='PRIVATE_R08_3')),false);
  assert.deepEqual(errors,[]);await context.close();
  console.log('PASS:',offline?'standalone offline':'HTTP','original review, local import, invalid rejection, reload, private isolation');
 }
}finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
