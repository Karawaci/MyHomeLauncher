import sqlite3,sqlcipher3,tempfile,time,statistics
with tempfile.TemporaryDirectory() as d:
 for mode in ['plain','passphrase','raw-key']:
  def connect():
   c=(sqlite3 if mode=='plain' else sqlcipher3).connect(d+'/'+mode)
   if mode=='passphrase':c.execute("pragma key='synthetic-demo'")
   if mode=='raw-key':c.execute('pragma key="x\''+'bb'*32+'\'"')
   return c
  db=connect();db.execute('create table prefs(id integer primary key,v text)');db.execute("insert into prefs values(1,'home')");db.commit();db.close()
  sample=[]
  for _ in range(7):
   s=time.perf_counter();db=connect();assert db.execute('select v from prefs where id=1').fetchone()==('home',)
   sample.append((time.perf_counter()-s)*1000);db.close()
  print(mode,round(statistics.median(sample),3))
