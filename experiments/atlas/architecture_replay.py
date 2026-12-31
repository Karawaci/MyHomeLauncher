"""Synthetic SQLite projection replay. Counts logical work, not physical I/O."""
from collections import Counter, deque
import sqlite3

DIRECT = """select r.id, r.rev, r.body from revisions r
            where rev=(select max(rev) from revisions where id=r.id)
            order by r.id"""


def replay(policy):
    db = sqlite3.connect(':memory:')
    sql = db.execute
    sql('create table revisions(id, rev, body, primary key(id,rev))')
    sql('create table latest(id primary key, rev, body)')
    stats = Counter()
    recent = deque(maxlen=3)
    current = {i: (1, f'original {i}') for i in range(100)}
    db.executemany('insert into revisions values (?,?,?)',
                   [(i, *v) for i, v in current.items()])
    active = False
    for step, writes in enumerate([0]*20 + [10]*20 + [0]*20):
        for k in range(writes):
            i = (step*10 + k) % 100
            current[i] = (current[i][0]+1, f'edit {step}')
            sql('insert into revisions values (?,?,?)', (i, *current[i]))
            if active:
                sql('insert or replace into latest values (?,?,?)', (i, *current[i]))
                stats['updates'] += 1
        recent.append(writes)
        if policy == 'adaptive' and len(recent) == 3:
            if active and min(recent) > 1:
                stats['removed'] += sql('delete from latest').rowcount
                active = False
            elif not active and max(recent) == 0:
                active = True
        elif policy == 'always':
            active = True
        if active and not sql('select exists(select 1 from latest)').fetchone()[0]:
            stats['built'] += sql('insert into latest '+DIRECT).rowcount
        query = 'select * from latest order by id' if active else DIRECT
        assert sql(query).fetchall() == [(i, *v) for i, v in current.items()]
        stats['cached' if active else 'direct'] += 1
    assert sql('select id,body from revisions where rev=1 order by id').fetchall() == [
        (i, f'original {i}') for i in range(100)]
    assert sql('select count(*) from latest where rev=1').fetchone()[0] == 0
    db.close()
    return stats


if __name__ == '__main__':
    for mode in ('direct', 'always', 'adaptive'):
        print(mode, replay(mode))
