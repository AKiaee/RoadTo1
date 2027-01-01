const fs=require('node:fs');const os=require('node:os');const path=require('node:path');const cp=require('node:child_process');const assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const catalog=JSON.parse(html.match(/const ROAD_TRANSFER=(\[[\s\S]*?\]);\nconst ROAD_TRANSFER_PY=/)[1]);
const py=JSON.parse(html.match(/const ROAD_TRANSFER_PY=("(?:\\.|[^"\\])*");/)[1]);
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'rtg-transfer-'));
const run=(file,...args)=>cp.execFileSync('python',[file,...args],{cwd:temp,encoding:'utf8',timeout:120000});
try{
 for(let i=0;i<catalog.length;i++){
  const file=path.join(temp,'transfer'+i+'.py');
  fs.writeFileSync(file,'CONFIG = '+JSON.stringify({id:i+1,kind:catalog[i].kind})+'\n'+py);
  console.log(run(file,'prepare'));console.log(run(file,'check'));
  const dir=path.join(temp,'transfer_data_'+(i+1));
  assert.ok(fs.existsSync(path.join(dir,'source_mlp.pt')));
  assert.match(run(file,'score',path.join(dir,'sample_submission.csv')),/Final score \(%\) 0\.0/);
  if(catalog[i].kind!=='none'){console.log(run(file,'baseline'));console.log(run(file,'score',path.join(temp,'submission.csv')))}
  const verify='import runpy, numpy as np\nm=runpy.run_path('+JSON.stringify(file)+')\nx,y,vx,vy,tx=m["load_data"]()\nassert x.shape==(300,20) and y.shape==(300,8) and tx.shape==(1000,20)\np=m["predict"](m["load_model"](),tx)\nassert m["validate"](p,len(tx)).shape==(1000,8)\nassert np.allclose(m["scores"](vy,vy),100)\nassert m["auc"](np.array([0,1]),np.array([.5,.5]))==.5\n';
  cp.execFileSync('python',['-c',verify],{cwd:temp,stdio:'pipe',timeout:120000});
 }
 console.log('All three multi-task transfer challenges, checkpoints and evaluators passed.');
}finally{fs.rmSync(temp,{recursive:true,force:true})}