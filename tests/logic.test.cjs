/* Run from repository root: node --test tests/logic.test.cjs
 * Isolates the applications' data and business rules without adding runtime dependencies.
 * Deployment verification is recorded in docs/VALIDATION.md.
 */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const projects=['apex-motors'];

function load(project,{stored=null,blocked=false}={}){
  const elements=new Map();
  const element=selector=>{if(!elements.has(selector))elements.set(selector,{value:selector.includes('sort')?'featured':'',textContent:'',innerHTML:'',hidden:false,open:false,disabled:false,style:{},classList:{add(){},remove(){},toggle(){}},setAttribute(){},focus(){},showModal(){this.open=true;},close(){this.open=false;}});return elements.get(selector);};
  const context=vm.createContext({document:{querySelector:element,querySelectorAll:()=>[],activeElement:null},window:{addEventListener(){}},localStorage:{getItem(){if(blocked)throw Error('Storage blocked');return stored;},setItem(){if(blocked)throw Error('Storage blocked');}},setTimeout:()=>0,clearTimeout(){},Intl,Date,console});
  const source=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const marker=project==='frost-pc'?"document.addEventListener('change'":"document.addEventListener('click'";
  assert.ok(source.includes(marker),'Application initialization boundary exists');
  vm.runInContext(source.slice(0,source.indexOf(marker)),context,{filename:project+'/app.js'});
  return{run:expression=>vm.runInContext(expression,context),element};
}
const plain=value=>JSON.parse(JSON.stringify(value));

for(const project of projects){
  test(`${project}: complete JavaScript parses and files are independent`,()=>{
    new vm.Script(fs.readFileSync(path.join(root,'app.js'),'utf8'));
    for(const file of ['index.html','styles.css','app.js','README.md'])assert.ok(fs.statSync(path.join(root,file)).size>0);
    const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);assert.equal(new Set(ids).size,ids.length,'No duplicate static IDs');
    for(const [,ref] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)){
      if(/^(?:https?:|data:|#)/.test(ref))continue;
      assert.ok(!ref.startsWith('../'),'No dependency on sibling project');
      assert.ok(fs.existsSync(path.resolve(root,ref.split('#')[0])),`Local reference exists: ${ref}`);
    }
  });
  test(`${project}: corrupted, primitive and unavailable storage recover safely`,()=>{
    for(const stored of ['{bad json','null','42','"text"','[]'])assert.doesNotThrow(()=>load(project,{stored}));
    assert.doesNotThrow(()=>load(project,{blocked:true}));
  });
}

test('APEX: accent-insensitive and plain colour searches find the right cars',()=>{
  const app=load('apex-motors');app.element('#sort').value='featured';app.element('#search').value='huracan';app.run('renderCatalog()');assert.equal(app.element('#result-count').textContent,'2 exceptional vehicles');
  app.element('#search').value='yellow';app.run("brand='Lamborghini';renderCatalog()");assert.equal(app.element('#result-count').textContent,'1 exceptional vehicle');
  app.element('#search').value='no-such-car';app.run('renderCatalog()');assert.equal(app.element('#empty-state').hidden,false);
});
test('APEX: saved comparison IDs are validated, unique and capped',()=>{
  const app=load('apex-motors',{stored:JSON.stringify({compare:['panamera','invalid','panamera','ferrari','chiron','camaro']})});assert.deepEqual(plain(app.run('compare')),['panamera','ferrari','chiron']);
});
test('APEX: comparison enforces maximum and toggles removals',()=>{
  const app=load('apex-motors');app.run("['panamera','ferrari','chiron','camaro'].forEach(toggleCompare)");assert.equal(app.run('compare.length'),3);app.run("toggleCompare('ferrari');toggleCompare('camaro')");assert.deepEqual(plain(app.run('compare')),['panamera','chiron','camaro']);
});


test('APEX: bundled artwork is present',()=>{const app=load('apex-motors');for(const file of app.run('vehicles.map(car=>car.image)'))assert.ok(fs.existsSync(path.join(root,'assets',file)));});
