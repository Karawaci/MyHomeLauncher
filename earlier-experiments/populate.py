import sqlite3
for mode in ['eager','lazy','targeted','targeted+delta','eager+delta']:
 db=sqlite3.connect(':memory:')
 db.execute('create table facts(id integer primary key, v int, rev int)')
 src={k:(k%10,1) for k in range(100000)}
 def sync(keys):
  db.executemany('insert into facts values(?,?,?) on conflict(id) do update set v=excluded.v,rev=excluded.rev where excluded.rev>facts.rev',[(k,*src[k]) for k in keys]);db.commit()
 home=set(range(20));trip=set(range(20,40));prepared=set(range(20,25))
 sync(src if mode.startswith('eager') else home|prepared if mode.startswith('targeted') else home)
 n=db.total_changes
 def avail(keys):return sum(db.execute('select v,rev from facts where id=?',(k,)).fetchone()==src[k] for k in keys)
 a,b=avail(home),avail(prepared)
 sync(trip-set(x[0] for x in db.execute('select id from facts')))
 affected=list(range(0,100000,1000))+[21,22]
 for k in affected:src[k]=(99,2)
 before=db.total_changes
 keys={x[0] for x in db.execute('select id from facts')}
 batch=keys.intersection(affected) if '+' in mode else keys
 sync(batch);sync(batch)
 assert avail(home|trip)==40
 print(mode,n,a,b,len(batch),db.total_changes-before)
