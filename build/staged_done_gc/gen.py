import sys,json
sys.path.insert(0,'/tmp/w/gcnew')
import importlib,content;importlib.reload(content)
B='/home/claude/build'
S='Graphic Communication'
ex=[];pl={};tr=[];gd=[]
for (term,lvl,topic,src,cm,ev,simple,exa,tt) in content.T:
    ex.append({"subject":S,"level":lvl,"term":term,"course_meaning":cm,"everyday_meaning_contrast":ev,"topic":topic,"source":src,"review_status":"unreviewed","meaning_relationship":"specialist_meaning","source_note":"Added 19 Nov 2026 from course specifications and textbook check","zh_term":tt['zh-CN'][0],"zh_meaning":"","zh_contrast":""})
    k=S+'|'+term
    pl[k]={"simple":simple,"everyday":ev,"example":exa}
    e={"k":k}
    for c in ['zh-CN','pl','ur','ar','uk']:
        t,s,x=tt[c];e[c]={"t":t,"s":s,"e":"","x":x}
    tr.append(e)
    t,s,x=tt['gd'];gd.append({"k":k,"gd":{"t":t,"s":s,"e":"","x":x}})
json.dump(ex,open(B+'/staged/extra_terms_gc2.json','w'),ensure_ascii=False,indent=1)
json.dump(pl,open(B+'/staged/gc_new.json','w'),ensure_ascii=False,indent=1)
json.dump(tr,open(B+'/staged/b61.json','w'),ensure_ascii=False,indent=1)
json.dump(gd,open(B+'/staged/g61.json','w'),ensure_ascii=False,indent=1)
print(len(ex))
