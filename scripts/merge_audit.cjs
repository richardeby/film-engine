/* Offline merge audit. No browser, network, dependencies or raster rendering.
   Run: node --expose-internals scripts/merge_audit.cjs <unique-receipt-tag>
   Acorn is the parser bundled with the installed Node; nothing is installed. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const acorn = require('internal/deps/acorn/acorn/dist/acorn');
const ROOT = path.resolve(__dirname, '..');
const read = (file, root = ROOT) => fs.readFileSync(path.join(root, file), 'utf8');
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
function manifest(root = ROOT) {
  const files = [];
  vm.runInNewContext(read('explain/_manifest.js', root), {
    document: { write: tag => files.push(tag.match(/src="([^"]+)"/)[1]) }
  });
  return files;
}
const files = manifest();
// [action-potential-lab copy, Claude, 2026-12-05] packs live under explain/pieces/ only (FIGURE's lists are not packs)
const packs = [...new Set(files.filter(f => f.startsWith('explain/pieces/') && f.split('/').length === 4).map(f => f.split('/')[2]))];
function walk(node, visit) {
  if (!node || typeof node !== 'object') return;
  if (node.type) visit(node);
  for (const [key, value] of Object.entries(node)) {
    if (key === 'loc') continue;
    if (Array.isArray(value)) value.forEach(v => walk(v, visit));
    else if (value && typeof value === 'object') walk(value, visit);
  }
}
function parse(file, root = ROOT) {
  const source = read(file, root), comments = [];
  const tree = acorn.parse(source, { ecmaVersion: 'latest', sourceType: 'script', locations: true,
    onComment: comments });
  return { source, tree, comments };
}
function staticAudit() {
  const bindings = [], writes = [], exceptionalCalls = [], headers = {};
  for (const file of [...files, ...packs.map(p => `scenes/_assets-${p}.js`)]) {
    const { source, tree, comments } = parse(file);
    headers[file] = comments.filter(c => c.end <= tree.body[0]?.start).map(c => c.value.trim()).join('\n');
    for (const stmt of tree.body) {
      if (['VariableDeclaration', 'FunctionDeclaration', 'ClassDeclaration'].includes(stmt.type)) {
        bindings.push({ file, line: stmt.loc.start.line, code: source.slice(stmt.start, stmt.end).slice(0, 250) });
      }
    }
    walk(tree, node => {
      if (['AssignmentExpression', 'UpdateExpression'].includes(node.type) || (node.type === 'UnaryExpression' && node.operator === 'delete')) {
        const lhs = node.left || node.argument;
        if (lhs?.type !== 'MemberExpression') return;
        const target = source.slice(lhs.start, lhs.end);
        if (/^(?:window|global|globalThis|FLAT|EXPLAIN|EX|F|C)\b/.test(target))
          writes.push({file, line:node.loc.start.line, target, op:node.operator,
            value:node.right ? source.slice(node.right.start, node.right.end).slice(0, 150) : ''});
      }
      if (node.type === 'CallExpression') {
        const callee = source.slice(node.callee.start, node.callee.end);
        if (/^(?:Object\.(?:assign|definePropert\w*|setPrototypeOf)|Reflect\.|eval$|Function$)/.test(callee))
          exceptionalCalls.push({file, line:node.loc.start.line, code:source.slice(node.start,node.end).slice(0,220)});
      }
    });
  }
  return { bindings, writes, exceptionalCalls, headers };
}
function snapshot(value, prefix, out = new Map(), seen = new Set()) {
  if (!value || !['object','function'].includes(typeof value) || seen.has(value)) return out;
  seen.add(value);
  for (const key of Object.keys(value)) {
    const v = value[key], label = `${prefix}.${key}`;
    out.set(label, v);
    if (!Array.isArray(v)) snapshot(v, label, out, seen);
  }
  return out;
}
function load(root = ROOT, selected = manifest(root)) {
  const sandbox = { console };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);
  /* [action-potential-lab copy, Claude, 2026-12-05] the movers pack's _load.js writes FIGURE's move and pair
     scripts with document.write, as the browser manifest does; run each one in place, in order */
  sandbox.document = { write: tag => { const m = /src="([^"]+)"/.exec(tag);
    if (m) new vm.Script(read(m[1], root), {filename: m[1]}).runInContext(context); } };
  const owners = new Map(), registrations = [], overwrites = [], mutations = [], errors = [], globals = [];
  for (const file of selected) {
    const prior = snapshot(sandbox.FLAT, 'FLAT');
    snapshot(sandbox.EXPLAIN, 'EXPLAIN', prior);
    const oldKeys = new Set(Object.keys(sandbox));
    try { new vm.Script(read(file, root), {filename:file}).runInContext(context); }
    catch (e) { errors.push({file, error:e.stack}); }
    const next = snapshot(sandbox.FLAT, 'FLAT');
    snapshot(sandbox.EXPLAIN, 'EXPLAIN', next);
    for (const [name, value] of next) {
      if (!prior.has(name) || prior.get(name) !== value) {
        const owner = owners.get(name);
        if (name.startsWith('EXPLAIN.') && name.split('.').length === 2)
          registrations.push({name:name.slice(8), file});
        if (prior.has(name)) overwrites.push({name, previous:owner, file});
        if (file.split('/').length === 4 && (name.startsWith('FLAT.') || (owner && owner !== file)))
          mutations.push({name, previous:owner, file});
        owners.set(name, file);
      }
    }
    for (const key of Object.keys(sandbox)) if (!oldKeys.has(key)) globals.push({file, name:key});
  }
  return {sandbox, context, owners, registrations, overwrites, mutations, errors, globals};
}
function main() {
  const phase = process.argv[2] || 'after';
  if (!/^[a-z0-9-]+$/.test(phase)) throw Error('Expected a lowercase receipt tag');
  const audit = staticAudit(), loaded = load();
  const result = {phase, parser:acorn.version, files:files.length, packs:packs.length,
    hashes:Object.fromEntries(files.map(f => [f, sha(fs.readFileSync(path.join(ROOT,f)))])),
    ...audit, registrations:loaded.registrations, overwrites:loaded.overwrites,
    mutations:loaded.mutations, errors:loaded.errors, globals:loaded.globals};
  const output = `review/merge-audit-${phase}.json`;
  if (fs.existsSync(path.join(ROOT,output))) throw Error(`Preserve existing receipt: ${output}`);
  fs.writeFileSync(path.join(ROOT,output), JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({output, files:files.length,packs:packs.length,
    exports:loaded.registrations.length,bindings:audit.bindings,overwrites:loaded.overwrites,
    errors:loaded.errors,globals:loaded.globals},null,2));
}
if (require.main === module) main();
module.exports = { ROOT, read, sha, manifest, files, packs, walk, parse, staticAudit, snapshot, load };
