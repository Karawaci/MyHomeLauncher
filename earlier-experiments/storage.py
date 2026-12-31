import sqlite3,duckdb,sqlcipher3,msgpack,gzip,json,os,statistics,time,random,tempfile
from pathlib import Path
from time import perf_counter as clock
def ms(fn,n):
 a=[]
 for i in range(n+1):
  t=clock(); x=fn(i);a.append((clock()-t)*1000)
 return round(statistics.median(a[1:]),4)
r=random.Random(44)
rows=[(i%500,1700000000+60*i,r.randrange(50000,150001),r.randrange(5)) for i in range(100000)]
def doc(x):return json.dumps(dict(zip(('rid','ts','price','src'),x)),separators=(',',':'))
docs=list(map(doc,rows))
print('versions',sqlite3.sqlite_version,duckdb.__version__,msgpack.__version__)
def report(name,n,get,scan,reps=10):
 for k in (0,25,499):assert get(k)==rows[k::500][-5:][::-1],name
 assert scan()==sum(x[2] for x in rows)
 print(name,round(n/1e6,3),ms(lambda i:get((i*71)%500),reps),ms(lambda i:scan(),5),flush=True)
with tempfile.TemporaryDirectory() as d:
 os.chdir(d)
 for name in ['rows','doc','hybrid','cipher','duck','parquet']:
  if name=='cipher':
   db=sqlcipher3.connect(name);db.execute("pragma key='synthetic-demo'");print(db.execute('pragma cipher_version').fetchone())
  elif name in ['duck','parquet']:db=duckdb.connect(name+'.db' if name=='duck' else ':memory:',config={'threads':1})
  else: db=sqlite3.connect(name)
  sel='*';total='price';key='rid';ts='ts';tbl='p'
  if name in ['rows','cipher']:
   db.execute('create table p(rid int,ts int,price int,src int)');db.executemany('insert into p values(?,?,?,?)',rows)
  elif name in ['doc','hybrid']:
   if name=='doc':
    db.execute('create table p(j text)');db.executemany('insert into p values(?)',zip(docs))
    key="json_extract(j,'$.rid')";ts="json_extract(j,'$.ts')"
   else:
    db.execute('create table p(rid int,ts int,j text)');db.executemany('insert into p values(?,?,?)',((a,b,doc((a,b,c,e))) for a,b,c,e in rows))
   total="json_extract(j,'$.price')";sel=f"{key},{ts},{total},json_extract(j,'$.src')"
  else:
   Path('f.csv').write_text('rid,ts,price,src\n'+'\n'.join(','.join(map(str,x)) for x in rows))
   db.execute("create table p as select * from read_csv_auto('f.csv')")
   if name=='parquet':
    db.execute("copy p to 'parquet' (format parquet,compression zstd)");tbl="read_parquet('parquet')"
   else:db.execute('checkpoint');name='duck.db'
  if tbl=='p' and name!='duck.db':db.execute(f'create index idx on p({key},{ts})');db.commit()
  report(name,os.stat(name).st_size,lambda i:db.execute(f'select {sel} from {tbl} where {key}=? order by {ts} desc limit 5',(i,)).fetchall(),lambda:db.execute(f'select sum({total}) from {tbl}').fetchone()[0],100)
  db.close()
 for mode in ['json','gzip','pack','shard']:
  count=50 if mode=='shard' else 1
  files=[Path('file'+str(i)) for i in range(count)]
  for i,f in enumerate(files):
   data=('['+','.join(docs[i::count])+']').encode()
   f.write_bytes(msgpack.packb([json.loads(s) for s in docs]) if mode=='pack' else data if mode=='json' else gzip.compress(data,6))
  def read(f):
   b=f.read_bytes()
   return msgpack.unpackb(b) if mode=='pack' else json.loads(b if mode=='json' else gzip.decompress(b))
  report(mode,sum(f.stat().st_size for f in files),lambda i:[tuple(x.values()) for x in read(files[i%count]) if x['rid']==i][-5:][::-1],lambda:sum(x['price'] for f in files for x in read(f)))
