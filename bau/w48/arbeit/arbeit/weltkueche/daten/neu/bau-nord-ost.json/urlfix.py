import glob,os,re
B=os.path.dirname(os.path.abspath(__file__))
E='https://en.wikipedia.org/wiki/'; D='https://de.wikipedia.org/wiki/'
# alt-URL -> (neues Label oder None, neue URL)
M={
 E+'Harisa_(dish)':(None,E+'Harees'),
 E+'Machanka':('Wikipedia (de): Belarussische Küche',D+'Belarussische_Küche'),
 E+'Peka_(cooking)':('Wikipedia (en): Sač',E+'Sač'),
 E+'Plokkfiskur':('Wikipedia (de): Isländische Küche',D+'Isländische_Küche'),
 E+'Kavarma':('Wikipedia (de): Bulgarische Küche',D+'Bulgarische_Küche'),
 E+'Tarator':('Wikipedia (en): Tzatziki (Abschnitt Tarator)',E+'Tzatziki'),
 E+'Elena_Molokhovets':('Wikipedia (en): A Gift to Young Housewives (Jelena Molochowez)',E+'A_Gift_to_Young_Housewives'),
 E+'Burek':('Wikipedia (en): Börek (Abschnitt Burek)',E+'Börek'),
 E+'Kapustnica':('Wikipedia (en): Kapustnitsa',E+'Kapustnitsa'),
 E+'Knedlík':('Wikipedia (en): Knödel',E+'Knödel'),
 E+'Lahmajoun':('Wikipedia (en): Lahmacun',E+'Lahmacun'),
 E+'Sarma_(food)':('Wikipedia (en): Stuffed leaves',E+'Stuffed_leaves'),
 E+'Żurek':('Wikipedia (en): Sour cereal soup (Żurek)',E+'Sour_cereal_soup'),
 E+'Dushbara':('Wikipedia (en): Joshpara (Düşbərə)',E+'Joshpara'),
 E+'Fritule':('Wikipedia (en): Frittella (doughnut)',E+'Frittella_(doughnut)'),
 E+'Eggplant_salad':('Wikipedia (en): Eggplant salads and appetizers',E+'Eggplant_salads_and_appetizers'),
 E+'Cold_borscht':('Wikipedia (en): Borscht (Abschnitt Cold borscht)',E+'Borscht'),
 E+'Frikadeller':('Wikipedia (en): Frikadelle',E+'Frikadelle'),
 D+'Szegediner_Gulasch':('Wikipedia (de): Gulasch (Abschnitt Szegediner Gulasch)',D+'Gulasch'),
 D+'Plundergebäck':('Wikipedia (de): Plunderteig',D+'Plunderteig'),
 'https://ru.wikipedia.org/wiki/Пельмени':(None,E+'Pelmeni'),
 'https://ru.wikipedia.org/wiki/Щи':(None,E+'Shchi'),
 'https://uk.wikipedia.org/wiki/Борщ':(None,E+'Borscht'),
 'https://be.wikipedia.org/wiki/Дранікі':(None,E+'Potato_pancake'),
 'https://bg.wikipedia.org/wiki/Шопска_салата':(None,E+'Shopska_salad'),
 'https://bg.wikipedia.org/wiki/Баница':(None,E+'Banitsa'),
 'https://mk.wikipedia.org/wiki/Тавче_гравче':(None,E+'Tavče_gravče'),
 'https://ka.wikipedia.org/wiki/ხაჭაპური':(None,E+'Khachapuri'),
 'https://ka.wikipedia.org/wiki/ხინკალი':(None,E+'Khinkali'),
 'https://hy.wikipedia.org/wiki/Հարիսա':(None,E+'Harees'),
 'https://hy.wikipedia.org/wiki/Լավաշ':(None,E+'Lavash'),
 'https://no.wikipedia.org/wiki/Kjøttkake':('Wikipedia (en): Meatball (Abschnitt Norwegen)',E+'Meatball'),
 'https://sv.wikipedia.org/wiki/Kanelbulle':('Wikipedia (en): Swedish cuisine',E+'Swedish_cuisine'),
 'https://sv.wikipedia.org/wiki/Ärtsoppa':('Wikipedia (en): Swedish cuisine',E+'Swedish_cuisine'),
 'https://fi.wikipedia.org/wiki/Korvapuusti':('Wikipedia (en): Finnish cuisine',E+'Finnish_cuisine'),
 'https://pl.wikipedia.org/wiki/Gołąbki':('Wikipedia (en): Polish cuisine',E+'Polish_cuisine'),
 'https://cs.wikipedia.org/wiki/Svatomartinská_husa':('Wikipedia (en): St. Martin\'s Day',E+'St._Martin%27s_Day'),
 'https://cs.wikipedia.org/wiki/Ovocné_knedlíky':('Wikipedia (en): Czech cuisine',E+'Czech_cuisine'),
 'https://hr.wikipedia.org/wiki/Crni_rižot':('Wikipedia (en): Cephalopod ink',E+'Cephalopod_ink'),
 'https://ka.wikipedia.org/wiki/ბადრიჯანი_ნიგვზით':('Wikipedia (en): Eggplant salads and appetizers',E+'Eggplant_salads_and_appetizers'),
 'https://mk.wikipedia.org/wiki/Селско_месо':('Wikipedia (en): Selsko meso',E+'Selsko_meso'),
 'https://bs.wikipedia.org/wiki/Begova_čorba':('Wikipedia (en): Bey\'s soup',E+'Bey%27s_soup'),
}
n=0
for f in sorted(glob.glob(os.path.join(B,'??.txt'))):
    s=open(f).read(); o=s
    for alt,(lab,neu) in M.items():
        # Quellen-Eintrag "Label|URL"
        def rep(m):
            return (lab if lab else m.group(1))+'|'+neu
        s=re.sub(r'([^"|]+)\|'+re.escape(alt)+r'(?=")',rep,s)
        s=s.replace(alt,neu)  # referenz/korrektur-quelle
    if s!=o: open(f,'w').write(s); n+=1; print('geaendert',os.path.basename(f))
print(n)
