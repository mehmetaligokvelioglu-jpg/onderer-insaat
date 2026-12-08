const {chromium}=require('/tmp/og/node_modules/playwright');
(async()=>{
  const root=process.env.GITHUB_WORKSPACE;
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1200,height:700},deviceScaleFactor:1});
  await p.goto('file://'+root+'/index.html',{waitUntil:'networkidle'});
  await p.addStyleTag({content:'.top,.fab,.ask,.prog{display:none!important}*,*::before,*::after{animation:none!important;transition:none!important}.hero{min-height:630px!important;height:630px}'});
  await p.waitForTimeout(800);
  await (await p.$('.hero')).screenshot({path:root+'/og.png'});
  await b.close();
})();
