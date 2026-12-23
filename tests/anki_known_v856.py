# v856: uygulamanın ürettiği 1/2/3.apkg dosyalarını Anki'nin kendi motoruyla sırayla içe aktarır (pip install anki). kullanım: python3 anki_known_v856.py <klasör>
import sys,os,tempfile
from anki.collection import Collection,ImportAnkiPackageOptions,ImportAnkiPackageRequest
from anki.import_export_pb2 import ImportAnkiPackageUpdateCondition as U
d=os.path.abspath(sys.argv[1])
for sched in(True,False):
    c=Collection(os.path.join(tempfile.mkdtemp(),'c.anki2'))
    imp=lambda n:c.import_anki_package(ImportAnkiPackageRequest(package_path=f'{d}/{n}.apkg',options=ImportAnkiPackageOptions(merge_notetypes=False,update_notes=U.Value('IMPORT_ANKI_PACKAGE_UPDATE_CONDITION_IF_NEWER'),update_notetypes=U.Value('IMPORT_ANKI_PACKAGE_UPDATE_CONDITION_IF_NEWER'),with_scheduling=sched,with_deck_configs=False)))
    fr=lambda q:sorted(c.get_note(c.get_card(i).nid).fields[0] for i in c.find_cards(q))
    imp(1);assert c.card_count()==3 and fr('is:suspended')==[]
    imp(2);K='tag:Lexora::Bildim -is:suspended';assert c.card_count()==3,'yinelenmez';assert fr(K)==['bilinen','iki'],fr(K)
    c.sched.suspend_cards(c.find_cards(K));assert fr('-is:suspended')==['ogrenen']
    imp(3);G='tag:Lexora::Geri is:suspended';assert fr(K)==[] and fr(G)==['iki'],(fr(K),fr(G))
    c.sched.unsuspend_cards(c.find_cards(G));assert fr('-is:suspended')==['iki','ogrenen'];c.close()
print('PASS anki_known_v856')
