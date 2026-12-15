const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('sw.js', 'utf8');

test('two installations on one origin update and load independently', async () => {
  const names = new Set(['sketchbook-v22', 'another-application']);
  function install(path) {
    const handlers = {};
    const context = vm.createContext({
      URL, Response, self: {
        registration: {scope: 'https://example.org'+path},
        location: {origin: 'https://example.org'}, clients: {claim: async()=>{}},
        addEventListener: (event, fn) => { handlers[event] = fn; },
      },
      caches: {
        keys: async () => [...names],
        delete: async key => names.delete(key),
        open: async key => ({match: async () => new Response(names.has(key) ? key : 'missing')}),
      },
    });
    vm.runInContext(source, context);
    const key = vm.runInContext('CACHE', context);
    const prefix = vm.runInContext('PREFIX', context);
    names.add(key);
    names.add(prefix+'old');
    return {handlers, key, prefix};
  }
  const a = install('/notes/');
  const b = install('/finals/');
  assert.notEqual(a.key, b.key);
  await new Promise(resolve => a.handlers.activate({waitUntil: resolve}));
  assert.deepEqual([...names].sort(),
    ['sketchbook-v22', 'another-application', a.key, b.key, b.prefix+'old'].sort());
  const response = await new Promise(resolve => b.handlers.fetch({
    request: {method: 'GET', url: 'https://example.org/finals/index.html'},
    respondWith: resolve,
  }));
  assert.equal(await response.text(), b.key);
});
