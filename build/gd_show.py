import json,sys
n=sys.argv[1]
for i,e in enumerate(json.load(open(f'/home/claude/build/gd_src/g{int(n):02d}.json'))):
    print(f"{i}|{e['k'].split('|')[0][:2]}|{e['term']}|{e['simple']}|{e['everyday']}|{e['example']}")
