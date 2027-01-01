const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const html = fs.readFileSync('index.html');
const server = http.createServer((req,res)=>{
 if(req.url==='/sw.js'){res.writeHead(200,{'Content-Type':'application/javascript'});return res.end(fs.readFileSync('sw.js'))}
 if(req.url==='/manifest.webmanifest'){res.writeHead(200,{'Content-Type':'application/manifest+json'});return res.end(fs.readFileSync('manifest.webmanifest'))}
 if(['/icon-192.png','/icon-512.png'].includes(req.url)){res.writeHead(200,{'Content-Type':'image/png'});return res.end(fs.readFileSync(req.url.slice(1)))}
 if(req.url==='/favicon.svg'){res.writeHead(200,{'Content-Type':'image/svg+xml'});return res.end(fs.readFileSync('favicon.svg'))}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html)
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({headless:true});
 try {
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const context=await browser.newContext({viewport});
   await context.route('**/*',route=>route.request().url().startsWith(url)?route.continue():route.abort());
   const page=await context.newPage(),errors=[];
   page.on('pageerror',error=>errors.push(String(error)));
   page.on('dialog',dialog=>{errors.push('Unexpected native dialog: '+dialog.type());dialog.dismiss()});
   await page.goto(url);
   const authEmail=page.locator('#authEmail');
   assert.equal(await authEmail.getAttribute('readonly'),null,'Account email must be editable');
   assert.equal(await authEmail.getAttribute('autocomplete'),'off','Browser should not autofill the previous email by default');
   assert.equal(await authEmail.getAttribute('name'),'brainos-account-email');
   await authEmail.fill('old@example.com');
   await page.locator('#authNewEmail').click();
   assert.equal(await authEmail.inputValue(),'','Use another email clears the saved value');
   await authEmail.fill('new@example.com');
   assert.equal(await authEmail.inputValue(),'new@example.com','A different email can be entered');
   await page.evaluate(()=>showAuthOtp('new@example.com'));
   assert.equal(await page.locator('#authOtpPanel').isVisible(),true,'Signup must reveal the email verification code field');
   assert.equal(await page.locator('#authActions').isVisible(),false,'Signup actions stay hidden while verifying the code');
   assert.equal(await authEmail.evaluate(el=>el.readOnly),true,'The verified email stays fixed while its code is pending');
   assert.equal(await page.locator('#authOtpCode').getAttribute('autocomplete'),'one-time-code');
   await page.locator('#authOtpCode').fill('12a345');
   assert.equal(await page.locator('#authOtpCode').inputValue(),'12345','OTP field strips non-numeric characters');
   await page.locator('#authOtpCode').fill('123456');
   assert.equal(await page.locator('#authOtpCode').inputValue(),'123456','OTP field accepts six digits');
   await page.locator('#authNewEmail').click();
   assert.equal(await page.locator('#authOtpPanel').isVisible(),false,'Choosing another email closes the verification panel');
   assert.equal(await page.locator('#authActions').isVisible(),true,'Choosing another email restores signup actions');
   assert.equal(await authEmail.evaluate(el=>el.readOnly),false,'A different email can be entered after clearing');
   if(await page.locator('#authGate').isVisible())await page.locator('#authGate button[onclick="continueLocalMode()"]').click();
   await page.evaluate(()=>go('today'));
   await page.evaluate(()=>{brainFeedback('نام الگو را وارد کن.')});
   const feedback=page.locator('#brainFeedbackDialog');
   await feedback.waitFor({state:'visible'});
   assert.equal(await feedback.locator('#feedbackBody').textContent(),'نام الگو را وارد کن.');
   await feedback.locator('#feedbackOK').click();
   await feedback.waitFor({state:'hidden'});
   await page.evaluate(()=>{window.feedbackDecision=null;brainConfirm('فعالیت حذف شود؟').then(v=>window.feedbackDecision=v)});
   await feedback.waitFor({state:'visible'});
   await feedback.locator('#feedbackCancel').click();
   await page.waitForFunction(()=>window.feedbackDecision===false);
   await page.evaluate(()=>{window.feedbackDecision=null;brainConfirm('فعالیت حذف شود؟').then(v=>window.feedbackDecision=v)});
   await feedback.waitFor({state:'visible'});
   await feedback.locator('#feedbackOK').click();
   await page.waitForFunction(()=>window.feedbackDecision===true);
   await feedback.waitFor({state:'hidden'});
   await page.locator('#todayTaskList [data-task-id]').first().waitFor();
   const check=page.locator('#todayTaskList [data-task-id]').first().locator('input[type=checkbox]');
   const oldNode=await check.elementHandle(),initial=await check.isChecked();
   await check.setChecked(!initial);
   assert.equal(await check.isChecked(),!initial);
   assert.equal(await oldNode.evaluate(node=>node.isConnected),true,'Task checkbox must survive completion update');
   await check.setChecked(initial);
   await page.evaluate(()=>quickLogDialog());
   await page.locator('#quickLogTitle').fill('Browser regression');
   await page.locator('#quickLogMinutes').fill('37');
   if(viewport.width>800){
    const box=await page.locator('#quickLogTitle').boundingBox();
    await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
    await page.mouse.down();await page.mouse.move(5,5,{steps:10});await page.mouse.up();
    assert.equal(await page.locator('#modal').isVisible(),true,'Dragging out of a field must preserve dialog');
   }
   await page.locator('#quickLogStartBtn').click();
   await page.locator('#timeOverlay').waitFor();
   await page.evaluate(()=>{timeH=18;timeM=15;paintTime()});
   await page.locator('#timeOverlay button.primary').click();
   assert.equal(await page.locator('#quickLogStart').inputValue(),'18:15');
   assert.equal(await page.locator('#modal').isVisible(),true);
   await page.locator('#dialog button').filter({hasText:'ثبت با جزئیات کامل'}).click();
   assert.equal(await page.locator('#ltitle').inputValue(),'Browser regression');
   assert.equal(await page.locator('#lminutes').inputValue(),'37');
   assert.equal(await page.locator('#lstart').inputValue(),'18:15');
   await page.locator('#dialog button.primary').click();
   assert.equal(await page.evaluate(()=>day().logs.some(l=>l.title==='Browser regression'&&l.minutes===37)),true);
   for(const name of ['plan','auto','focus','protocol','review','settings','road','today']){
    await page.evaluate(p=>go(p),name);
    assert.ok((await page.locator('#main').innerText()).trim().length>20,'Page '+name+' renders');
   }
   await page.evaluate(()=>roadOpen('2027-01-02','exam'));
   await page.locator('#main button').filter({hasText:'شروع آزمون'}).click();
   await page.locator('#main textarea').first().fill('offline exam test');
   await page.evaluate(()=>roadOpen('2027-01-02','lesson'));
   assert.ok((await page.locator('#main').innerText()).includes('Linear Regression'));
   await page.evaluate(()=>navigator.serviceWorker.ready);
   await context.setOffline(true);
   await page.reload({waitUntil:'domcontentloaded'});
   if(await page.locator('#authGate').isVisible())await page.locator('#authGate button[onclick="continueLocalMode()"]').click();
   await page.evaluate(()=>roadOpen('2027-01-02','exam'));
   assert.equal(await page.locator('#main textarea').first().inputValue(),'offline exam test');
   await context.setOffline(false);
   await page.reload();
   if(await page.locator('#authGate').isVisible())await page.locator('#authGate button[onclick="continueLocalMode()"]').click();
   assert.equal(await page.evaluate(()=>day().logs.some(l=>l.title==='Browser regression'&&l.minutes===37)),true,'Log persists across reload');
   assert.deepEqual(errors,[],'No uncaught JavaScript errors at '+viewport.width+'px');
   await context.close();
   console.log('Browser smoke tests passed at '+viewport.width+'x'+viewport.height);
  }
 }finally{await browser.close();server.close()}
})().catch(err=>{console.error(err);server.close();process.exitCode=1});
