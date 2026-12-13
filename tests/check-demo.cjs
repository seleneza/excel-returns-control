const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '..', 'demo.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0].replace(/render\(\);\s*$/, '');
const context = { assert, document: {getElementById: () => ({innerHTML: ''}), querySelectorAll: () => []} };
vm.createContext(context);
vm.runInContext(script + `
assert.equal(rows.length, 504);
assert.equal(daily().length, 84);
for (const r of rows) {
  assert.ok(Math.abs(r.ca-r.loss-r.net) < 1e-8);
  assert.equal(r.sold, r.delivered-r.returned);
}
for (const d of daily()) {
  assert.equal(d.total, rows.filter(r=>r.date===d.date && r.shop===d.shop).reduce((n,r)=>n+r.sold,0));
}
state.day='1'; state.shop='POINT C';
assert.equal(selected(2026).length,6);
state.weekday='lundi'; assert.equal(selected(2026).length,0);
assert.equal(pct(null),'—');
assert.equal(products.filter(p=>p[2]===null).length,1);
for (const tab of tabs) {state.tab=tab; render();}
`, context);
console.log('PASS: synthetic data, amounts, grouping, filters, empty selection, missing weight and all views.');
