// Run with Node 24. Synthetic, in-memory, no external dependencies.
const { DatabaseSync } = require('node:sqlite');
const assert = require('node:assert/strict');

function replay(plan, rounds) {
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE notes(id INTEGER, rev INTEGER, body TEXT)');
  const put = db.prepare('INSERT INTO notes VALUES(?,?,?)');
  const truth = new Map();
  function write(id, rev, body) {
    put.run(id, rev, body);
    if (!truth.has(id)) truth.set(id, new Map());
    truth.get(id).set(rev, body);
  }
  for (let id=0; id<100; id++) write(id, 1, id ? 'note '+id : 'Aquarium 150');
  // Unique revision numbers and a retained first revision are fixture assumptions.
  if (plan === 'indexed') db.exec('CREATE UNIQUE INDEX versions ON notes(id,rev)');
  const first = db.prepare('SELECT body FROM notes WHERE id=? ORDER BY rev ASC LIMIT 1');
  const last = db.prepare('SELECT body FROM notes WHERE id=? ORDER BY rev DESC LIMIT 1');
  const scan = db.prepare('SELECT id,rev,body FROM notes');
  const remove = db.prepare('DELETE FROM notes WHERE id=?');
  let queries=0, returned=0, checks=0;
  for (let t=0; t<rounds; t++) {
    if (t===1) write(0,3,'Aquarium 150 litres');
    if (t===2) write(0,2,'Earlier clarification');
    if (t===3) { remove.run(0); truth.delete(0); }
    // One snapshot, two allowed requests per ID. No writes during the batch.
    const ids = t%2 ? Array.from({length:100},(_,i)=>i) : [0];
    const share = plan==='shared' || (plan==='mixed' && ids.length===100);
    const batch = new Map();
    if (share) {
      queries++;
      for (const row of scan.iterate()) {
        returned++;
        const pair = batch.get(row.id) ?? [row,row];
        if (row.rev < pair[0].rev) pair[0]=row;
        if (row.rev > pair[1].rev) pair[1]=row;
        batch.set(row.id,pair);
      }
    }
    for (const id of ids) {
      const versions = truth.get(id);
      const expected = versions ? [versions.get(1),versions.get(Math.max(...versions.keys()))] : [undefined,undefined];
      const actual = [first,last].map((query,i)=>{
        if (share) return batch.get(id)?.[i].body;
        queries++;
        const row=query.get(id);
        if (row) returned++;
        return row?.body;
      });
      assert.deepEqual(actual,expected);
      checks+=2;
    }
  }
  db.close();
  return {plan, rounds, queries, returned, checks};
}
for (const rounds of [1,4]) for (const plan of ['direct','indexed','shared','mixed'])
  console.log(replay(plan,rounds));
