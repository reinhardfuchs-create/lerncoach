/* Französisch-Coach Elsa · Inhalte (2. Lernjahr, A1+/A2)
   Aufgabentypen: mc (Antwort tippen), gap (Lücke schreiben), order (Satz bauen)
   gap: a = Liste richtiger Antworten. Akzentfehler zählen als richtig mit Hinweis. */
window.FR = {
topics: [
 {id:"present", n:"Présent: regelmäßige Verben", icon:"🧩",
  rappel:`<p><b>-er-Verben</b> (die meisten!): Stamm + <b>-e, -es, -e, -ons, -ez, -ent</b></p>
  <p class="cj">je parl<b>e</b> · tu parl<b>es</b> · il/elle parl<b>e</b><br>nous parl<b>ons</b> · vous parl<b>ez</b> · ils/elles parl<b>ent</b></p>
  <p>Trick: je, tu, il und ils klingen <b>gleich</b>. Das <b>-ent</b> spricht man nie aus!</p>
  <p>Besonderheiten: nous <b>mangeons</b> (e bleibt), nous <b>commençons</b> (ç), j'<b>achète</b> (è).</p>
  <p><b>-ir-Verben</b> wie finir: fin<b>is</b>, fin<b>is</b>, fin<b>it</b>, fin<b>issons</b>, fin<b>issez</b>, fin<b>issent</b></p>`},
 {id:"irreg", n:"Présent: die wichtigsten unregelmäßigen Verben", icon:"⭐",
  rappel:`<p>Diese Verben brauchst du <b>ständig</b>, sie lohnen sich!</p>
  <table class="mini"><tr><th></th><th>être</th><th>avoir</th><th>aller</th><th>faire</th></tr>
  <tr><td>je</td><td>suis</td><td>ai</td><td>vais</td><td>fais</td></tr><tr><td>tu</td><td>es</td><td>as</td><td>vas</td><td>fais</td></tr>
  <tr><td>il</td><td>est</td><td>a</td><td>va</td><td>fait</td></tr><tr><td>nous</td><td>sommes</td><td>avons</td><td>allons</td><td>faisons</td></tr>
  <tr><td>vous</td><td>êtes</td><td>avez</td><td>allez</td><td>faites</td></tr><tr><td>ils</td><td>sont</td><td>ont</td><td>vont</td><td>font</td></tr></table>
  <p>Merktrick: Nur 3 Verben enden bei vous auf <b>-tes</b>: vous ê<b>tes</b>, vous fai<b>tes</b>, vous di<b>tes</b>.</p>
  <p>Auch wichtig: prendre (je prends, nous prenons, ils <b>prennent</b>), vouloir (je veux), pouvoir (je peux), venir (je viens, ils viennent).</p>`},
 {id:"articles", n:"Artikel: le, un, du", icon:"🥐",
  rappel:`<p><b>bestimmt</b>: le (m), la (f), l' (vor Vokal), les (Plural) → <i>le chat, la maison, l'école, les amis</i></p>
  <p><b>unbestimmt</b>: un (m), une (f), des (Plural) → <i>un livre, une pomme, des bonbons</i></p>
  <p><b>Teilungsartikel</b> für „etwas von“ (Essen, Trinken): <b>du</b> pain, <b>de la</b> confiture, <b>de l'</b>eau, <b>des</b> frites</p>
  <p>⚠️ Nach Verneinung und Mengen nur <b>de</b>: <i>Je ne mange <b>pas de</b> viande. Un kilo <b>de</b> pommes. <b>Beaucoup de</b> devoirs.</i></p>
  <p>Zusammenziehen: à + le = <b>au</b>, à + les = <b>aux</b>, de + le = <b>du</b>, de + les = <b>des</b></p>`},
 {id:"adj", n:"Adjektive, mon/ma/mes, ce/cette", icon:"🎨",
  rappel:`<p><b>Adjektive passen sich an</b>: weiblich <b>+e</b>, Plural <b>+s</b>: <i>un petit chat, une petit<b>e</b> maison, des petit<b>s</b> chats</i></p>
  <p>Besondere Formen: beau → <b>belle</b>, nouveau → <b>nouvelle</b>, vieux → <b>vieille</b>, blanc → <b>blanche</b>, sportif → <b>sportive</b>, heureux → <b>heureuse</b></p>
  <p>Die meisten stehen <b>hinter</b> dem Nomen (<i>un pull rouge</i>). Kurze, häufige <b>davor</b>: petit, grand, beau, bon, nouveau, vieux, jeune, joli.</p>
  <p><b>mein</b>: mon (m) · ma (f) · mes (Pl). <b>dein</b>: ton · ta · tes. <b>sein/ihr</b>: son · sa · ses. Vor Vokal immer mon: <i>mon amie</i>.</p>
  <p><b>dieser</b>: ce (m) · <b>cet</b> (m vor Vokal: cet ami) · cette (f) · ces (Pl)</p>`},
 {id:"negation", n:"Verneinung", icon:"🚫",
  rappel:`<p>Die Verneinung ist ein <b>Sandwich</b> um das Verb: <b>ne</b> + Verb + <b>pas</b> → <i>Je <b>ne</b> parle <b>pas</b> anglais.</i></p>
  <p>Vor Vokal: <b>n'</b> → <i>Je <b>n'</b>aime <b>pas</b> les maths.</i></p>
  <p>Andere Verneinungen: ne … <b>plus</b> (nicht mehr) · ne … <b>jamais</b> (nie) · ne … <b>rien</b> (nichts) · ne … <b>personne</b> (niemand)</p>
  <p>Im Passé composé umschließt das Sandwich das <b>Hilfsverb</b>: <i>Je <b>n'</b>ai <b>pas</b> mangé.</i></p>
  <p>⚠️ un/une/des/du → <b>de</b>: <i>J'ai un chien. → Je n'ai <b>pas de</b> chien.</i></p>`},
 {id:"questions", n:"Fragen stellen", icon:"❓",
  rappel:`<p>Drei Arten, dieselbe Frage zu stellen:</p>
  <p>1. Stimme heben: <i>Tu viens ?</i><br>2. <b>Est-ce que</b>: <i>Est-ce que tu viens ?</i><br>3. Umstellen: <i>Viens-tu ?</i></p>
  <p><b>Fragewörter</b>: où (wo/wohin) · quand (wann) · comment (wie) · pourquoi (warum, Antwort: parce que) · qui (wer) · combien (wie viel) · <b>qu'est-ce que</b> (was) · quel/quelle (welche/r)</p>
  <p><i>Où est-ce que tu habites ? Qu'est-ce que tu fais ? Quelle heure est-il ?</i></p>`},
 {id:"pc_avoir", n:"Passé composé mit avoir", icon:"⏪",
  rappel:`<p>Das Passé composé erzählt, was <b>passiert ist</b>: <b>avoir</b> (Präsens) + <b>Partizip</b></p>
  <p class="cj">j'<b>ai</b> mangé · tu <b>as</b> mangé · il <b>a</b> mangé · nous <b>avons</b> mangé · vous <b>avez</b> mangé · ils <b>ont</b> mangé</p>
  <p>Partizip: -er → <b>-é</b> (parlé) · -ir → <b>-i</b> (fini) · -re → <b>-u</b> (vendu)</p>
  <p>Unregelmäßig (auswendig!): faire → <b>fait</b> · prendre → <b>pris</b> · voir → <b>vu</b> · lire → <b>lu</b> · boire → <b>bu</b> · avoir → <b>eu</b> · être → <b>été</b> · écrire → <b>écrit</b> · dire → <b>dit</b> · mettre → <b>mis</b></p>
  <p>⚠️ Nach avoir nie der Infinitiv: ~~j'ai manger~~ → j'ai <b>mangé</b></p>`},
 {id:"pc_etre", n:"Passé composé mit être", icon:"🏠",
  rappel:`<p>Etwa 15 Verben der <b>Bewegung</b> nehmen <b>être</b>. Merkbild: das <b>Haus</b>: <b>aller/venir, arriver/partir, entrer/sortir, monter/descendre, naître/mourir, rester, tomber, rentrer, retourner, devenir</b></p>
  <p>Dazu <b>alle reflexiven Verben</b>: je me <b>suis</b> levé(e)</p>
  <p>Mit être passt sich das Partizip an wie ein Adjektiv: <i>il est allé · elle est allé<b>e</b> · ils sont allé<b>s</b> · elles sont allé<b>es</b></i></p>
  <p class="cj">je suis allé(e) · tu es allé(e) · il est allé · elle est allée · nous sommes allé(e)s · vous êtes allé(e)(s) · ils sont allés</p>`},
 {id:"futur", n:"Futur proche und Impératif", icon:"🚀",
  rappel:`<p><b>Futur proche</b> = was gleich/bald passiert: <b>aller</b> + Infinitiv</p>
  <p class="cj">je <b>vais</b> manger · tu <b>vas</b> partir · il <b>va</b> pleuvoir · nous <b>allons</b> jouer · vous <b>allez</b> voir · ils <b>vont</b> venir</p>
  <p>Verneint: <i>Je <b>ne</b> vais <b>pas</b> venir.</i></p>
  <p><b>Impératif</b> (Befehl) = Präsens ohne Subjekt: <i>Regarde ! Regardons ! Regardez !</i> Bei -er-Verben fällt das <b>-s</b> bei tu weg: tu regardes → <b>Regarde !</b></p>
  <p>Unregelmäßig: être → <b>Sois</b> sage ! · avoir → <b>Aie</b> confiance ! · aller → <b>Va</b> !</p>`},
 {id:"prep", n:"Präpositionen: à, en, au, chez", icon:"🗺️",
  rappel:`<p><b>Städte</b>: <b>à</b> → <i>J'habite <b>à</b> Vienne. Je vais <b>à</b> Paris.</i></p>
  <p><b>Länder</b>: weiblich (enden meist auf -e) → <b>en</b>: <i>en France, en Autriche, en Italie</i> · männlich → <b>au</b>: <i>au Portugal, au Canada, au Japon</i> · Plural → <b>aux</b>: <i>aux États-Unis</i></p>
  <p><b>chez</b> = bei/zu jemandem: <i>Je vais <b>chez</b> Marie. Je suis <b>chez</b> moi. Je vais <b>chez</b> le médecin.</i></p>
  <p>Orte: <i>à l'école, au cinéma, à la piscine, aux toilettes</i></p>
  <p>Zeit: <i><b>à</b> 8 heures, <b>en</b> décembre, <b>le</b> lundi (jeden Montag), <b>lundi</b> (diesen Montag)</i></p>`},
 {id:"pronom", n:"Reflexive Verben (se lever)", icon:"🪞",
  rappel:`<p>Reflexive Verben haben ein <b>Pronomen</b>, das zur Person passt:</p>
  <p class="cj">je <b>me</b> lève · tu <b>te</b> lèves · il/elle <b>se</b> lève · nous <b>nous</b> levons · vous <b>vous</b> levez · ils <b>se</b> lèvent</p>
  <p>Vor Vokal: m', t', s' → <i>je <b>m'</b>appelle, il <b>s'</b>habille</i></p>
  <p>Wichtige: se lever, se réveiller, se laver, s'habiller, se coucher, s'appeler, se dépêcher, s'amuser, se brosser les dents</p>
  <p>Verneinung: <i>Je <b>ne</b> me lève <b>pas</b>.</i> · Passé composé mit <b>être</b>: <i>Elle s'est levée.</i></p>`},
 {id:"cod", n:"Profi: le, la, les statt Nomen", icon:"🎯",
  rappel:`<p>Um ein Nomen nicht zu wiederholen: <b>le</b> (m), <b>la</b> (f), <b>l'</b> (vor Vokal), <b>les</b> (Pl). Sie stehen <b>vor</b> dem Verb!</p>
  <p><i>Tu regardes <b>le film</b> ? Oui, je <b>le</b> regarde.</i><br><i>Tu aimes <b>la pizza</b> ? Oui, je <b>l'</b>aime.</i><br><i>Tu invites <b>tes amis</b> ? Oui, je <b>les</b> invite.</i></p>
  <p>Verneint: <i>Je <b>ne le</b> regarde <b>pas</b>.</i> · Futur proche: vor dem Infinitiv: <i>Je vais <b>le</b> regarder.</i></p>`}
],
items: [
/* present */
{t:"present",k:"gap",s:"Nous ___ au foot le samedi. (jouer)",a:["jouons"],e:"nous → -ons: nous jouons."},
{t:"present",k:"gap",s:"Tu ___ très bien ! (chanter)",a:["chantes"],e:"tu → -es: tu chantes."},
{t:"present",k:"gap",s:"Mes parents ___ dans un bureau. (travailler)",a:["travaillent"],e:"ils/elles → -ent (wird nicht gesprochen)."},
{t:"present",k:"gap",s:"Vous ___ français ? (parler)",a:["parlez"],e:"vous → -ez."},
{t:"present",k:"gap",s:"Nous ___ à 12 heures. (manger)",a:["mangeons"],e:"Bei manger bleibt das e: nous mangeons (sonst würde man „mangons“ mit hartem g sprechen)."},
{t:"present",k:"gap",s:"Le film ___ à 20 heures. (commencer)",a:["commence"],e:"il/elle → -e: le film commence."},
{t:"present",k:"gap",s:"J'___ un cadeau pour ma mère. (acheter)",a:["achète"],e:"acheter bekommt bei je, tu, il, ils ein è: j'achète."},
{t:"present",k:"gap",s:"Les cours ___ à 16 heures. (finir)",a:["finissent"],e:"-ir-Verben wie finir: ils finissent."},
{t:"present",k:"mc",q:"Welche Form klingt NICHT gleich wie die anderen?",o:["je parle","tu parles","nous parlons","ils parlent"],a:2,e:"je parle, tu parles, il parle und ils parlent klingen alle gleich. Nur nous und vous klingen anders."},
{t:"present",k:"mc",q:"Elle ___ ses devoirs. (finir)",o:["finit","finis","fini","finissent"],a:0,e:"il/elle finit (mit -t)."},
{t:"present",k:"order",w:["Nous","regardons","un","film","ce","soir"],de:"Wir schauen heute Abend einen Film.",e:"Subjekt + Verb + Rest: Nous regardons un film ce soir."},
{t:"present",k:"gap",s:"Elle ___ la télé. (regarder)",a:["regarde"],e:"elle → -e."},
/* irreg */
{t:"irreg",k:"gap",s:"Je ___ quatorze ans. (avoir)",a:["ai"],e:"Alter mit avoir! J'ai 14 ans (nicht „je suis“)."},
{t:"irreg",k:"gap",s:"Nous ___ en vacances. (être)",a:["sommes"],e:"être: nous sommes."},
{t:"irreg",k:"gap",s:"Vous ___ quoi ce week-end ? (faire)",a:["faites"],e:"vous faites, einer der 3 Ausnahmen mit -tes."},
{t:"irreg",k:"gap",s:"Ils ___ au cinéma. (aller)",a:["vont"],e:"aller: ils vont."},
{t:"irreg",k:"gap",s:"Tu ___ venir avec nous ? (vouloir)",a:["veux"],e:"vouloir: je veux, tu veux, il veut."},
{t:"irreg",k:"gap",s:"Je ___ le bus pour aller à l'école. (prendre)",a:["prends"],e:"prendre: je prends, tu prends, il prend."},
{t:"irreg",k:"gap",s:"Elles ___ le train. (prendre)",a:["prennent"],e:"Doppel-n bei ils/elles: elles prennent."},
{t:"irreg",k:"gap",s:"On ___ jouer dehors ? (pouvoir)",a:["peut"],e:"pouvoir: on peut (wie il)."},
{t:"irreg",k:"gap",s:"Mes cousins ___ de Paris. (venir)",a:["viennent"],e:"venir: ils viennent."},
{t:"irreg",k:"mc",q:"Wie sagt man „Ich habe Hunger“?",o:["J'ai faim","Je suis faim","Je fais faim","Je vais faim"],a:0,e:"Hunger, Durst, Angst, Alter: avoir! J'ai faim, j'ai soif, j'ai peur, j'ai 14 ans."},
{t:"irreg",k:"mc",q:"Il ___ beau aujourd'hui. (Wetter)",o:["fait","est","a","va"],a:0,e:"Wetter mit faire: Il fait beau / froid / chaud."},
{t:"irreg",k:"mc",q:"Comment ça ___ ?",o:["va","est","fait","a"],a:0,e:"Comment ça va ? = Wie geht's?"},
{t:"irreg",k:"order",w:["Elle","a","un","chat","noir"],de:"Sie hat eine schwarze Katze.",e:"Elle a un chat noir. (Farbe hinter dem Nomen!)"},
/* articles */
{t:"articles",k:"mc",q:"Je mange ___ pain.",o:["du","de la","le","des"],a:0,e:"pain ist männlich → du pain (etwas Brot)."},
{t:"articles",k:"mc",q:"Tu veux ___ eau ?",o:["de l'","du","de la","des"],a:0,e:"Vor Vokal: de l'eau."},
{t:"articles",k:"mc",q:"Je ne bois pas ___ lait.",o:["de","du","le","un"],a:0,e:"Nach der Verneinung nur de: pas de lait."},
{t:"articles",k:"mc",q:"J'adore ___ chocolat !",o:["le","du","un","de"],a:0,e:"Nach aimer/adorer/détester steht der bestimmte Artikel: j'adore le chocolat (Schokolade allgemein)."},
{t:"articles",k:"mc",q:"Elle achète un kilo ___ pommes.",o:["de","des","les","du"],a:0,e:"Nach Mengen nur de: un kilo de, beaucoup de, un peu de."},
{t:"articles",k:"gap",s:"Je vais ___ cinéma. (à + le)",a:["au"],e:"à + le = au."},
{t:"articles",k:"gap",s:"Elle parle ___ professeurs. (à + les)",a:["aux"],e:"à + les = aux."},
{t:"articles",k:"gap",s:"Je rentre ___ collège à 16 h. (de + le)",a:["du"],e:"de + le = du."},
{t:"articles",k:"mc",q:"Il y a ___ fromage sur la table ?",o:["du","de la","des","le"],a:0,e:"le fromage (m) → du fromage."},
{t:"articles",k:"mc",q:"Je voudrais ___ confiture, s'il vous plaît.",o:["de la","du","des","de l'"],a:0,e:"la confiture (f) → de la confiture."},
{t:"articles",k:"mc",q:"Nous avons ___ devoirs. (viele)",o:["beaucoup de","beaucoup des","beaucoup les","beaucoup du"],a:0,e:"beaucoup de + Nomen, ohne Artikel."},
/* adj */
{t:"adj",k:"mc",q:"une maison ___",o:["blanche","blanc","blancs","blanches"],a:0,e:"blanc wird weiblich zu blanche."},
{t:"adj",k:"mc",q:"une ___ fille",o:["belle","beau","bel","beaux"],a:0,e:"beau → belle (f). Und es steht vor dem Nomen."},
{t:"adj",k:"mc",q:"des chaussures ___",o:["noires","noir","noirs","noire"],a:0,e:"chaussure ist weiblich + Plural → noires."},
{t:"adj",k:"mc",q:"C'est ___ amie Léa.",o:["mon","ma","mes","ta"],a:0,e:"Vor Vokal steht mon, auch wenn amie weiblich ist (sonst „ma amie“, schwer zu sprechen)."},
{t:"adj",k:"mc",q:"Ce sont ___ parents. (meine)",o:["mes","mon","ma","ses"],a:0,e:"Plural → mes."},
{t:"adj",k:"mc",q:"___ ordinateur est nouveau. (dieser)",o:["Cet","Ce","Cette","Ces"],a:0,e:"Männlich vor Vokal: cet ordinateur."},
{t:"adj",k:"mc",q:"___ chanson est super ! (dieses Lied)",o:["Cette","Ce","Cet","Ces"],a:0,e:"la chanson (f) → cette chanson."},
{t:"adj",k:"gap",s:"Ma sœur est très ___. (sportif)",a:["sportive"],e:"-if → -ive: sportive."},
{t:"adj",k:"gap",s:"Elles sont ___ ! (heureux)",a:["heureuses"],e:"-eux → -euse, Plural: heureuses."},
{t:"adj",k:"order",w:["J'ai","un","petit","chien","noir"],de:"Ich habe einen kleinen schwarzen Hund.",e:"petit steht vor, noir hinter dem Nomen."},
{t:"adj",k:"mc",q:"Marc cherche ___ sac. (sein)",o:["son","sa","ses","leur"],a:0,e:"le sac (m) → son sac. Es kommt auf das Nomen an, nicht auf die Person!"},
{t:"adj",k:"mc",q:"Léa parle avec ___ mère. (ihre)",o:["sa","son","ses","ma"],a:0,e:"la mère (f) → sa mère. Im Französischen gibt es keinen Unterschied zwischen „sein“ und „ihr“."},
/* negation */
{t:"negation",k:"order",w:["Je","ne","parle","pas","espagnol"],de:"Ich spreche kein Spanisch.",e:"ne + Verb + pas."},
{t:"negation",k:"mc",q:"Verneine: J'aime les épinards.",o:["Je n'aime pas les épinards.","Je ne aime pas les épinards.","Je n'aime les épinards pas.","Je pas aime les épinards."],a:0,e:"Vor Vokal: n'. Und pas direkt nach dem Verb."},
{t:"negation",k:"mc",q:"J'ai un frère. → Verneint:",o:["Je n'ai pas de frère.","Je n'ai pas un frère.","Je n'ai pas du frère.","Je n'ai un frère pas."],a:0,e:"un/une/des → de nach der Verneinung."},
{t:"negation",k:"mc",q:"„Ich gehe nie ins Kino.“",o:["Je ne vais jamais au cinéma.","Je ne vais pas jamais au cinéma.","Je vais jamais ne au cinéma.","Je ne jamais vais au cinéma."],a:0,e:"ne … jamais, ohne pas."},
{t:"negation",k:"mc",q:"„Sie wohnt nicht mehr in Paris.“",o:["Elle n'habite plus à Paris.","Elle n'habite pas plus à Paris.","Elle ne plus habite à Paris.","Elle habite ne plus à Paris."],a:0,e:"ne … plus = nicht mehr."},
{t:"negation",k:"mc",q:"„Ich sehe nichts.“",o:["Je ne vois rien.","Je ne vois pas rien.","Je vois ne rien.","Je ne rien vois."],a:0,e:"ne … rien = nichts."},
{t:"negation",k:"mc",q:"Verneine: J'ai fini mes devoirs.",o:["Je n'ai pas fini mes devoirs.","Je n'ai fini pas mes devoirs.","Je ne fini pas mes devoirs.","Je ai pas fini mes devoirs."],a:0,e:"Im Passé composé umschließt ne … pas das Hilfsverb."},
{t:"negation",k:"order",w:["Il","ne","mange","pas","de","viande"],de:"Er isst kein Fleisch.",e:"ne … pas de + Nomen."},
{t:"negation",k:"mc",q:"„Niemand ist da.“ → Il n'y a ___ .",o:["personne","rien","jamais","plus"],a:0,e:"ne … personne = niemand."},
/* questions */
{t:"questions",k:"mc",q:"___ tu habites ? – À Vienne.",o:["Où est-ce que","Quand est-ce que","Pourquoi est-ce que","Qui est-ce que"],a:0,e:"Wo? = où."},
{t:"questions",k:"mc",q:"___ tu fais ce soir ?",o:["Qu'est-ce que","Est-ce que","Où","Quel"],a:0,e:"Was? = qu'est-ce que."},
{t:"questions",k:"mc",q:"___ tu es triste ? – Parce que mon chat est malade.",o:["Pourquoi","Comment","Quand","Combien"],a:0,e:"Warum? = pourquoi. Antwort: parce que."},
{t:"questions",k:"mc",q:"___ coûte ce t-shirt ? – 15 euros.",o:["Combien","Comment","Quel","Où"],a:0,e:"Wie viel? = combien."},
{t:"questions",k:"mc",q:"___ heure est-il ?",o:["Quelle","Quel","Quels","Quelles"],a:0,e:"l'heure ist weiblich → quelle."},
{t:"questions",k:"mc",q:"___ est ton chanteur préféré ?",o:["Qui","Que","Quoi","Où"],a:0,e:"Wer? = qui."},
{t:"questions",k:"order",w:["Est-ce","que","tu","aimes","le","sport","?"],de:"Magst du Sport?",e:"Est-ce que + normaler Satz."},
{t:"questions",k:"mc",q:"Welche Frage ist falsch?",o:["Où tu est ?","Tu viens ?","Est-ce que tu viens ?","Viens-tu ?"],a:0,e:"tu es (nicht est): Où es-tu ? / Tu es où ?"},
{t:"questions",k:"mc",q:"___ ça va ? – Très bien, merci !",o:["Comment","Pourquoi","Quand","Qui"],a:0,e:"Wie? = comment."},
{t:"questions",k:"mc",q:"Tu as ___ âge ?",o:["quel","quelle","quels","combien"],a:0,e:"l'âge ist männlich → quel âge."},
/* pc_avoir */
{t:"pc_avoir",k:"gap",s:"Hier, j'ai ___ une pizza. (manger)",a:["mangé"],e:"-er → -é: mangé."},
{t:"pc_avoir",k:"gap",s:"Nous avons ___ un film. (regarder)",a:["regardé"],e:"regarder → regardé."},
{t:"pc_avoir",k:"gap",s:"Tu as ___ tes devoirs ? (finir)",a:["fini"],e:"-ir → -i: fini."},
{t:"pc_avoir",k:"gap",s:"Elle a ___ un gâteau. (faire)",a:["fait"],e:"faire → fait (unregelmäßig)."},
{t:"pc_avoir",k:"gap",s:"J'ai ___ le bus. (prendre)",a:["pris"],e:"prendre → pris."},
{t:"pc_avoir",k:"gap",s:"Vous avez ___ ce livre ? (lire)",a:["lu"],e:"lire → lu."},
{t:"pc_avoir",k:"gap",s:"Ils ont ___ la tour Eiffel. (voir)",a:["vu"],e:"voir → vu."},
{t:"pc_avoir",k:"gap",s:"J'___ eu de la chance ! (avoir)",a:["ai"],e:"j'ai eu = ich hatte (avoir + eu)."},
{t:"pc_avoir",k:"mc",q:"„Ich habe ein Buch gelesen.“",o:["J'ai lu un livre.","J'ai lire un livre.","Je suis lu un livre.","J'ai lisé un livre."],a:0,e:"avoir + Partizip lu."},
{t:"pc_avoir",k:"mc",q:"Hier, nous ___ au tennis.",o:["avons joué","sommes joué","jouons","avons jouer"],a:0,e:"jouer mit avoir, Partizip joué."},
{t:"pc_avoir",k:"order",w:["Samedi","j'ai","acheté","un","pull"],de:"Am Samstag habe ich einen Pullover gekauft.",e:"Zeitangabe + j'ai + Partizip + Rest."},
{t:"pc_avoir",k:"gap",s:"Elle a ___ un message à Paul. (écrire)",a:["écrit"],e:"écrire → écrit."},
/* pc_etre */
{t:"pc_etre",k:"mc",q:"Hier, je ___ allée au cinéma. (Elsa erzählt)",o:["suis","ai","es","est"],a:0,e:"aller nimmt être: je suis allée (mit -e, weil Elsa ein Mädchen ist)."},
{t:"pc_etre",k:"gap",s:"Marie est ___ à 8 heures. (partir)",a:["partie"],e:"être + Angleichung: elle est partie."},
{t:"pc_etre",k:"gap",s:"Mes copains sont ___ en retard. (arriver)",a:["arrivés"],e:"ils → -s: arrivés."},
{t:"pc_etre",k:"gap",s:"Mes sœurs sont ___ à Paris. (aller)",a:["allées"],e:"elles → -es: allées."},
{t:"pc_etre",k:"mc",q:"Welches Verb bildet das Passé composé mit être?",o:["tomber","manger","finir","regarder"],a:0,e:"tomber (fallen) ist ein Bewegungsverb aus dem „Haus“."},
{t:"pc_etre",k:"mc",q:"Welches Verb bildet das Passé composé mit avoir?",o:["jouer","venir","rester","sortir"],a:0,e:"jouer → j'ai joué. Die anderen sind Haus-Verben."},
{t:"pc_etre",k:"mc",q:"Paul ___ resté à la maison.",o:["est","a","es","sont"],a:0,e:"rester → être: il est resté."},
{t:"pc_etre",k:"mc",q:"Nous ___ rentrés tard.",o:["sommes","avons","sont","êtes"],a:0,e:"rentrer → être: nous sommes rentrés."},
{t:"pc_etre",k:"gap",s:"Elle est ___ dans l'escalier. (tomber)",a:["tombée"],e:"elle → +e: tombée."},
{t:"pc_etre",k:"order",w:["Ils","sont","venus","chez","moi"],de:"Sie sind zu mir gekommen.",e:"ils sont venus (venir → venu, +s)."},
/* futur */
{t:"futur",k:"gap",s:"Demain, je ___ jouer au foot. (aller)",a:["vais"],e:"Futur proche: je vais + Infinitiv."},
{t:"futur",k:"gap",s:"Ce soir, nous ___ regarder un film. (aller)",a:["allons"],e:"nous allons + Infinitiv."},
{t:"futur",k:"gap",s:"Il ___ pleuvoir. (aller)",a:["va"],e:"il va (ohne s!)."},
{t:"futur",k:"mc",q:"„Wir werden ins Kino gehen.“",o:["Nous allons aller au cinéma.","Nous allons au cinéma aller.","Nous aller allons au cinéma.","Nous allons allé au cinéma."],a:0,e:"allons + Infinitiv aller, ja, das doppelte aller ist richtig!"},
{t:"futur",k:"mc",q:"Verneine: Je vais venir.",o:["Je ne vais pas venir.","Je vais ne pas venir.","Je ne vais venir pas.","Je vais pas ne venir."],a:0,e:"ne … pas umschließt aller."},
{t:"futur",k:"mc",q:"Impératif (zu einer Freundin): „Schau!“",o:["Regarde !","Regardes !","Tu regardes !","Regarder !"],a:0,e:"Bei -er-Verben fällt das -s weg: Regarde !"},
{t:"futur",k:"mc",q:"Impératif (zu mehreren): „Kommt!“",o:["Venez !","Viens !","Venir !","Vous venez !"],a:0,e:"vous-Form ohne vous: Venez !"},
{t:"futur",k:"mc",q:"„Lass uns gehen!“",o:["Allons-y !","Allez-y !","Va !","Aller !"],a:0,e:"nous-Form: Allons-y ! (Gehen wir!)"},
{t:"futur",k:"order",w:["Ils","vont","partir","en","vacances"],de:"Sie werden in den Urlaub fahren.",e:"vont + Infinitiv."},
{t:"futur",k:"mc",q:"„Sei brav!“ (zu einem Kind)",o:["Sois sage !","Es sage !","Être sage !","Soit sage !"],a:0,e:"être → Sois ! (unregelmäßig)."},
/* prep */
{t:"prep",k:"mc",q:"J'habite ___ Vienne.",o:["à","en","au","dans"],a:0,e:"Städte → à."},
{t:"prep",k:"mc",q:"Nous allons ___ France cet été.",o:["en","à","au","aux"],a:0,e:"la France (f) → en France."},
{t:"prep",k:"mc",q:"Il habite ___ Canada.",o:["au","en","à","aux"],a:0,e:"le Canada (m) → au Canada."},
{t:"prep",k:"mc",q:"Ma tante vit ___ États-Unis.",o:["aux","au","en","à"],a:0,e:"les États-Unis (Plural) → aux."},
{t:"prep",k:"mc",q:"Je vais ___ ma copine.",o:["chez","à","en","au"],a:0,e:"Zu einer Person → chez."},
{t:"prep",k:"mc",q:"On se voit ___ 15 heures ?",o:["à","en","au","le"],a:0,e:"Uhrzeit → à."},
{t:"prep",k:"mc",q:"Mon anniversaire est ___ mai.",o:["en","à","au","le"],a:0,e:"Monate → en mai."},
{t:"prep",k:"mc",q:"Je vais ___ piscine.",o:["à la","au","en","à"],a:0,e:"la piscine → à la piscine."},
{t:"prep",k:"mc",q:"Nous sommes ___ Autriche.",o:["en","au","à","aux"],a:0,e:"l'Autriche (f) → en Autriche."},
{t:"prep",k:"mc",q:"Je rentre ___ moi.",o:["chez","à","en","dans"],a:0,e:"chez moi = nach Hause / bei mir."},
/* pronom */
{t:"pronom",k:"gap",s:"Je ___ lève à 7 heures.",a:["me"],e:"je → me."},
{t:"pronom",k:"gap",s:"Tu ___ couches tard !",a:["te"],e:"tu → te."},
{t:"pronom",k:"gap",s:"Nous ___ amusons bien.",a:["nous"],e:"nous → nous: nous nous amusons."},
{t:"pronom",k:"gap",s:"Elle ___'habille vite.",a:["s"],e:"Vor Vokal: s' → elle s'habille."},
{t:"pronom",k:"mc",q:"Comment tu t'___ ?",o:["appelles","appelle","appeles","appeler"],a:0,e:"appeler: tu t'appelles (doppel-l)."},
{t:"pronom",k:"mc",q:"Vous ___ dépêchez !",o:["vous","nous","se","te"],a:0,e:"vous → vous dépêchez."},
{t:"pronom",k:"mc",q:"Verneine: Je me réveille tôt.",o:["Je ne me réveille pas tôt.","Je me ne réveille pas tôt.","Je ne réveille me pas tôt.","Ne je me réveille pas tôt."],a:0,e:"ne steht vor dem Pronomen: je ne me réveille pas."},
{t:"pronom",k:"order",w:["Ils","se","brossent","les","dents"],de:"Sie putzen sich die Zähne.",e:"ils se brossent les dents."},
{t:"pronom",k:"mc",q:"Hier, elle ___ levée à 6 heures.",o:["s'est","s'a","se est","est se"],a:0,e:"Reflexive Verben im Passé composé mit être: elle s'est levée."},
/* cod */
{t:"cod",k:"mc",q:"Tu regardes le match ? – Oui, je ___ regarde.",o:["le","la","les","lui"],a:0,e:"le match (m) → le."},
{t:"cod",k:"mc",q:"Tu aimes cette chanson ? – Oui, je ___ adore.",o:["l'","la","le","les"],a:0,e:"Vor Vokal: l'adore."},
{t:"cod",k:"mc",q:"Tu invites Léa et Tom ? – Oui, je ___ invite.",o:["les","le","la","leur"],a:0,e:"Plural → les."},
{t:"cod",k:"mc",q:"Tu prends la veste ? – Non, je ne ___ prends pas.",o:["la","le","les","l'"],a:0,e:"la veste (f) → la. Verneint: ne la … pas."},
{t:"cod",k:"order",w:["Je","vais","le","faire","demain"],de:"Ich werde es morgen machen.",e:"Beim Futur proche steht le vor dem Infinitiv."},
{t:"cod",k:"mc",q:"Tu as tes clés ? – Oui, je ___ ai.",o:["les","le","la","leur"],a:0,e:"les clés (Pl) → je les ai."}
],
/* Verben für den Konjugations-Generator: Präsens (6 Formen), Partizip, Hilfsverb */
verbs: [
 ["parler","sprechen",["parle","parles","parle","parlons","parlez","parlent"],"parlé","a"],
 ["aimer","mögen",["aime","aimes","aime","aimons","aimez","aiment"],"aimé","a"],
 ["habiter","wohnen",["habite","habites","habite","habitons","habitez","habitent"],"habité","a"],
 ["écouter","hören",["écoute","écoutes","écoute","écoutons","écoutez","écoutent"],"écouté","a"],
 ["finir","beenden",["finis","finis","finit","finissons","finissez","finissent"],"fini","a"],
 ["choisir","wählen",["choisis","choisis","choisit","choisissons","choisissez","choisissent"],"choisi","a"],
 ["être","sein",["suis","es","est","sommes","êtes","sont"],"été","a"],
 ["avoir","haben",["ai","as","a","avons","avez","ont"],"eu","a"],
 ["aller","gehen",["vais","vas","va","allons","allez","vont"],"allé","e"],
 ["faire","machen",["fais","fais","fait","faisons","faites","font"],"fait","a"],
 ["prendre","nehmen",["prends","prends","prend","prenons","prenez","prennent"],"pris","a"],
 ["venir","kommen",["viens","viens","vient","venons","venez","viennent"],"venu","e"],
 ["vouloir","wollen",["veux","veux","veut","voulons","voulez","veulent"],"voulu","a"],
 ["pouvoir","können",["peux","peux","peut","pouvons","pouvez","peuvent"],"pu","a"],
 ["devoir","müssen",["dois","dois","doit","devons","devez","doivent"],"dû","a"],
 ["savoir","wissen",["sais","sais","sait","savons","savez","savent"],"su","a"],
 ["dire","sagen",["dis","dis","dit","disons","dites","disent"],"dit","a"],
 ["lire","lesen",["lis","lis","lit","lisons","lisez","lisent"],"lu","a"],
 ["écrire","schreiben",["écris","écris","écrit","écrivons","écrivez","écrivent"],"écrit","a"],
 ["voir","sehen",["vois","vois","voit","voyons","voyez","voient"],"vu","a"],
 ["boire","trinken",["bois","bois","boit","buvons","buvez","boivent"],"bu","a"],
 ["sortir","ausgehen",["sors","sors","sort","sortons","sortez","sortent"],"sorti","e"],
 ["partir","abfahren",["pars","pars","part","partons","partez","partent"],"parti","e"],
 ["mettre","legen",["mets","mets","met","mettons","mettez","mettent"],"mis","a"],
 ["dormir","schlafen",["dors","dors","dort","dormons","dormez","dorment"],"dormi","a"],
 ["arriver","ankommen",["arrive","arrives","arrive","arrivons","arrivez","arrivent"],"arrivé","e"]
],
/* Hören: t = Text (Sprecher A/B mit „|“ getrennt = Dialog), q = Fragen */
listen: [
 {id:"l1",title:"À la boulangerie",t:["Bonjour madame ! Je voudrais deux croissants et une baguette, s'il vous plaît.","Voilà. Ça fait trois euros vingt.","Merci, au revoir !"],q:[["Was kauft die Person?",["2 Croissants und 1 Baguette","1 Croissant und 2 Baguettes","3 Croissants","2 Baguettes"],0],["Wie viel kostet es?",["3,20 €","2,30 €","3,12 €","13,20 €"],0]]},
 {id:"l2",title:"Le message de Léa",t:["Salut Elsa, c'est Léa ! On va au cinéma samedi à quinze heures. Tu viens avec nous ? Appelle-moi ce soir. Bisous !"],q:[["Wann geht Léa ins Kino?",["Samstag um 15 Uhr","Sonntag um 15 Uhr","Samstag um 5 Uhr","Freitag um 15 Uhr"],0],["Was soll Elsa tun?",["Léa heute Abend anrufen","Eine SMS schreiben","Kinokarten kaufen","Um 15 Uhr kommen"],0]]},
 {id:"l3",title:"La météo",t:["Bonjour ! Aujourd'hui à Paris, il fait froid : cinq degrés. Il va pleuvoir l'après-midi. Demain, il va faire beau, avec du soleil."],q:[["Wie ist das Wetter heute?",["kalt, Regen am Nachmittag","heiß und sonnig","Schnee","warm, Regen am Morgen"],0],["Und morgen?",["schön, sonnig","Regen","Gewitter","Schnee"],0]]},
 {id:"l4",title:"Au café",t:["Bonjour, qu'est-ce que vous prenez ?","Un chocolat chaud et un jus d'orange, s'il vous plaît.","Et avec ça ?","Une crêpe au sucre, merci."],q:[["Was wird bestellt?",["heiße Schokolade, Orangensaft, Crêpe","Kaffee und Croissant","Tee und Kuchen","Cola und Pizza"],0]]},
 {id:"l5",title:"Ma famille",t:["Je m'appelle Hugo. J'ai treize ans. J'ai une sœur, elle s'appelle Chloé, elle a seize ans. Nous avons un chien, Filou. Il est petit et très drôle."],q:[["Wie alt ist Chloé?",["16","13","6","15"],0],["Wie ist der Hund?",["klein und lustig","groß und lieb","alt und müde","schwarz und laut"],0]]},
 {id:"l6",title:"À la gare",t:["Attention, s'il vous plaît. Le train pour Lyon part à dix heures trente, voie quatre. Le train pour Lyon part à dix heures trente, voie quatre."],q:[["Wohin fährt der Zug?",["Lyon","Lille","Nice","Lyon und Paris"],0],["Wann und wo?",["10:30, Gleis 4","10:40, Gleis 3","11:30, Gleis 4","10:30, Gleis 14"],0]]},
 {id:"l7",title:"Le week-end",t:["Qu'est-ce que tu as fait ce week-end ?","Samedi, je suis allée à la piscine avec ma copine. Dimanche, j'ai fait mes devoirs et j'ai regardé une série."],q:[["Was hat sie am Samstag gemacht?",["Sie war schwimmen","Sie hat Hausübungen gemacht","Sie hat eine Serie geschaut","Sie war im Kino"],0],["Und am Sonntag?",["Hausübung und Serie","Schwimmen","Einkaufen","Fußball"],0]]},
 {id:"l8",title:"Dans un magasin",t:["Bonjour, je cherche un pull.","Quelle taille ?","M, s'il vous plaît. En bleu, si possible.","Voilà, il coûte trente-cinq euros."],q:[["Welche Farbe möchte sie?",["blau","rot","schwarz","grün"],0],["Wie viel kostet der Pullover?",["35 €","25 €","53 €","45 €"],0]]},
 {id:"l9",title:"Le programme de demain",t:["Demain, on va visiter le musée du Louvre le matin. À midi, on va manger au restaurant. L'après-midi, on va monter à la tour Eiffel."],q:[["Was machen sie am Nachmittag?",["Eiffelturm","Louvre","Restaurant","Schifffahrt"],0]]},
 {id:"l10",title:"Chez le médecin",t:["Bonjour, qu'est-ce qui ne va pas ?","J'ai mal à la tête et j'ai de la fièvre depuis hier."],q:[["Was fehlt der Person?",["Kopfweh und Fieber seit gestern","Bauchweh","Halsweh seit einer Woche","Zahnweh"],0]]},
 {id:"l11",title:"Mon emploi du temps",t:["Le lundi, j'ai cours de huit heures à seize heures. Ma matière préférée, c'est l'anglais. Je n'aime pas les maths, c'est difficile."],q:[["Welches Fach mag sie am liebsten?",["Englisch","Mathe","Französisch","Sport"],0],["Bis wann hat sie montags Unterricht?",["16 Uhr","18 Uhr","14 Uhr","12 Uhr"],0]]},
 {id:"l12",title:"Joyeux anniversaire",t:["Samedi, c'est l'anniversaire de Tom. Il va avoir quatorze ans. On va faire une fête chez lui à dix-neuf heures. N'oublie pas le cadeau !"],q:[["Wie alt wird Tom?",["14","13","40","19"],0],["Wann ist die Party?",["Samstag, 19 Uhr","Sonntag, 19 Uhr","Samstag, 9 Uhr","Freitag, 19 Uhr"],0]]}
],
/* Lesen: [Wort|Übersetzung] wird antippbar */
read: [
 {id:"r1",title:"Un post d'Inès",t:"Salut tout le monde ! Je suis à [Marseille|Marseille] avec ma famille. Il fait [chaud|heiß] et le [ciel|Himmel] est bleu. Ce matin, nous avons [nagé|geschwommen] dans la mer. Ce soir, nous allons manger une [bouillabaisse|Fischsuppe], c'est la [spécialité|Spezialität] de la ville. J'adore les vacances ! 😎",q:[["Wo ist Inès?",["in Marseille","in Paris","am Meer in Italien","in den Bergen"],0],["Was hat sie heute Morgen gemacht?",["Sie ist im Meer geschwommen","Sie hat Fischsuppe gegessen","Sie ist gewandert","Sie hat geschlafen"],0],["Was ist eine bouillabaisse?",["eine Fischsuppe","ein Boot","ein Dessert","ein Strand"],0]]},
 {id:"r2",title:"Le mail de Camille",t:"Chère Elsa, merci pour ta lettre ! Moi, j'habite à Lyon avec mes parents et mon [petit frère|kleiner Bruder]. Mon [collège|Schule (10–15 J.)] est près de la maison, j'y vais [à pied|zu Fuß]. Le mercredi après-midi, je n'ai pas cours : je fais du [théâtre|Theater]. Et toi, qu'est-ce que tu fais [pendant ton temps libre|in deiner Freizeit] ? [Bises|Küsschen], Camille",q:[["Wie kommt Camille zur Schule?",["zu Fuß","mit dem Bus","mit dem Rad","mit dem Auto"],0],["Was macht sie am Mittwochnachmittag?",["Theater","Hausübung","Sport","Unterricht"],0],["Was will Camille wissen?",["Was Elsa in der Freizeit macht","Wo Elsa wohnt","Wie alt Elsa ist","Ob Elsa einen Bruder hat"],0]]},
 {id:"r3",title:"Au menu",t:"MENU DU JOUR – 14 €. [Entrée|Vorspeise] : [salade|Salat] de tomates OU [soupe|Suppe] de légumes. [Plat|Hauptgericht] : poulet [rôti|gebraten] avec des frites OU [poisson|Fisch] avec du riz. [Dessert|Nachspeise] : [mousse|Mousse] au chocolat OU [glace|Eis] à la vanille. [Boisson|Getränk] non [comprise|inbegriffen].",q:[["Was ist im Menü NICHT dabei?",["das Getränk","die Nachspeise","die Vorspeise","das Hauptgericht"],0],["Was gibt es zum Fisch?",["Reis","Pommes","Salat","Nudeln"],0]]},
 {id:"r4",title:"Noël en France",t:"En France, Noël est une grande fête de famille. Le 24 décembre au soir, on fait le [réveillon|Festessen am Weihnachtsabend] : un grand [repas|Essen] avec la famille. Le [dessert|Nachspeise] typique, c'est la [bûche de Noël|Weihnachtsbaumstamm-Kuchen], un gâteau qui ressemble à un [morceau de bois|Holzstück]. Les enfants mettent leurs [chaussures|Schuhe] devant la [cheminée|Kamin] et le matin du 25, le père Noël a apporté les [cadeaux|Geschenke].",q:[["Was ist der réveillon?",["ein großes Familienessen am 24. Abend","ein Weihnachtslied","ein Geschenk","der Christbaum"],0],["Wie sieht die bûche de Noël aus?",["wie ein Holzstück","wie ein Stern","wie ein Baum","wie ein Schneemann"],0],["Wann bringt der père Noël die Geschenke?",["in der Nacht, am Morgen des 25.","am 24. Nachmittag","am 6. Dezember","am 1. Jänner"],0]]},
 {id:"r5",title:"La journée de Lucas",t:"Lucas se lève à six heures et demie. Il prend une douche, il s'habille et il prend son [petit-déjeuner|Frühstück] : un [bol|Schüssel] de chocolat chaud et des [tartines|Butterbrote]. À sept heures et quart, il prend le bus. Les cours commencent à huit heures. Le soir, il fait ses devoirs, puis il joue à la console. Il se couche à dix heures.",q:[["Wann steht Lucas auf?",["6:30","7:15","6:00","8:00"],0],["Was isst er zum Frühstück?",["Butterbrote und heiße Schokolade","Müsli","Croissants und Kaffee","nichts"],0],["Was macht er am Abend zuerst?",["Hausübung","Konsole spielen","schlafen gehen","duschen"],0]]},
 {id:"r6",title:"Petite annonce",t:"Je m'appelle Zoé, j'ai 14 ans et j'habite à Bruxelles. Je cherche une [correspondante|Brieffreundin] en Autriche ! J'aime la musique, le [dessin|Zeichnen] et les animaux. Je parle français et anglais, et j'apprends l'allemand depuis deux ans. Écris-moi !",q:[["Wo wohnt Zoé?",["in Brüssel","in Paris","in Österreich","in Genf"],0],["Was sucht sie?",["eine Brieffreundin in Österreich","einen Deutschlehrer","eine Wohnung","eine Band"],0],["Seit wann lernt sie Deutsch?",["seit 2 Jahren","seit 14 Jahren","seit 4 Jahren","gar nicht"],0]]},
 {id:"r7",title:"Le Tour de France",t:"Le Tour de France est la course de [vélo|Fahrrad] la plus célèbre du monde. Il existe depuis 1903. Chaque année, en juillet, les [coureurs|Fahrer] font environ 3 500 kilomètres en trois semaines. Le [meilleur|Beste] porte le [maillot jaune|gelbes Trikot]. L'[arrivée|Ziel] est à Paris, sur les Champs-Élysées.",q:[["Wann findet die Tour statt?",["im Juli","im Mai","im September","im Winter"],0],["Was trägt der Beste?",["ein gelbes Trikot","ein grünes Trikot","eine Krone","eine Medaille"],0],["Wo ist das Ziel?",["in Paris","in Nizza","in Lyon","in Brüssel"],0]]},
 {id:"r8",title:"SMS",t:"Léa : T'es où ? 😅 Le film commence dans dix minutes ! — Elsa : Désolée, le bus est en [retard|Verspätung] 🙈 J'arrive dans un quart d'heure. Tu peux acheter mon [billet|Karte/Ticket] ? — Léa : OK, je t'[attends|warte auf dich] devant l'entrée. — Elsa : Merci, t'es la meilleure ! ❤️",q:[["Warum ist Elsa spät?",["Der Bus hat Verspätung","Sie hat verschlafen","Sie hat das Ticket vergessen","Sie hat sich verlaufen"],0],["Worum bittet Elsa?",["Léa soll ihr Ticket kaufen","Léa soll warten","Léa soll anrufen","Léa soll Popcorn kaufen"],0],["Wann kommt Elsa?",["in einer Viertelstunde","in 10 Minuten","in einer Stunde","gar nicht"],0]]}
],
/* Postkarten (Belohnungen) */
cards: [
 ["Paris","🗼","Der Eiffelturm sollte nach der Weltausstellung 1889 nur 20 Jahre stehen bleiben. Er wurde gerettet, weil man ihn als Funkturm brauchte.","Paris, je t'aime !"],
 ["Lyon","💡","Jedes Jahr um den 8. Dezember stellen die Menschen in Lyon Kerzen in die Fenster: die „Fête des Lumières“, das Lichterfest.","C'est magnifique !"],
 ["Strasbourg","🎄","Der Weihnachtsmarkt in Straßburg gibt es seit 1570. Er gehört zu den ältesten in Europa.","Joyeux Noël !"],
 ["Marseille","⚓","Marseille ist die älteste Stadt Frankreichs: Griechen gründeten sie vor etwa 2.600 Jahren.","Il fait beau !"],
 ["Mont-Saint-Michel","🏰","Bei Flut wird der Klosterberg fast zur Insel, das Meer kommt dort sehr schnell zurück.","Quelle vue !"],
 ["Bretagne","🥞","Aus der Bretagne kommen die Crêpes. Die herzhafte Variante aus Buchweizenmehl heißt „galette“.","Bon appétit !"],
 ["Provence","💜","Im Juli blühen in der Provence riesige Lavendelfelder, die ganze Gegend duftet.","Ça sent bon !"],
 ["Chamonix","🏔️","Bei Chamonix steht der Mont Blanc, mit etwa 4.800 m der höchste Berg der Alpen. 1924 fanden hier die ersten Olympischen Winterspiele statt.","On fait du ski ?"],
 ["Bordeaux","🍇","Rund um Bordeaux wachsen so viele Weinreben, dass die Gegend weltberühmt ist. Die Altstadt ist UNESCO-Welterbe.","C'est joli !"],
 ["Nice","🏖️","Die „Promenade des Anglais“ in Nizza ist eine Strandpromenade, die vor allem Engländer im Winter besuchten.","Allons à la plage !"],
 ["Versailles","👑","Das Schloss von Versailles hat einen Spiegelsaal mit 357 Spiegeln. Hier lebte der „Sonnenkönig“ Ludwig XIV.","Comme une reine !"],
 ["Normandie","🧀","Aus der Normandie kommt der Camembert. Napoleon soll ihn sehr gemocht haben.","J'adore le fromage !"],
 ["Nantes","🐘","In Nantes kann man auf einem 12 Meter hohen, mechanischen Elefanten reiten.","Incroyable !"],
 ["Carcassonne","🛡️","Carcassonne hat eine riesige mittelalterliche Stadtmauer mit 52 Türmen. Es gibt sogar ein Brettspiel mit ihrem Namen.","On joue ?"],
 ["Toulouse","✈️","In Toulouse werden Airbus-Flugzeuge gebaut. Man nennt sie auch „la ville rose“, wegen der rosa Ziegel.","Bon voyage !"],
 ["Corse","🌊","Korsika ist eine Insel im Mittelmeer. Napoleon wurde hier geboren, in Ajaccio.","C'est trop beau !"],
 ["Bruxelles","🍟","In Belgien spricht man auch Französisch. Und viele Belgier sagen: Die Pommes frites haben sie erfunden, nicht die Franzosen!","Une frite ?"],
 ["Genève","⌚","In der Schweiz spricht man in Genf Französisch. Die Stadt ist berühmt für Uhren und ihren Springbrunnen, der 140 m hoch spritzt.","Il est quelle heure ?"],
 ["Québec","🍁","In Kanada spricht man in Québec Französisch. Dort sagt man „bonjour“ auch zum Abschied und „char“ statt „voiture“.","Bienvenue !"],
 ["Martinique","🌺","Martinique liegt in der Karibik und gehört zu Frankreich. Man bezahlt dort mit Euro!","Il fait chaud !"],
 ["La Réunion","🌋","Auf La Réunion im Indischen Ozean gibt es einen der aktivsten Vulkane der Welt, den Piton de la Fournaise.","Attention, volcan !"],
 ["Dakar","🥁","Im Senegal (Hauptstadt Dakar) ist Französisch Amtssprache. Weltweit sprechen rund 320 Millionen Menschen Französisch.","Ça va bien ?"],
 ["Monaco","🏎️","Monaco ist das zweitkleinste Land der Welt. Jedes Jahr fährt die Formel 1 mitten durch die Straßen.","Vite, vite !"],
 ["Avignon","🌉","Die berühmte Brücke von Avignon endet mitten im Fluss: Die Rhône hat sie vor langer Zeit zum Teil weggerissen.","Sur le pont !"],
 ["Annecy","🦢","Der See von Annecy gilt als einer der saubersten Seen Europas. Jedes Jahr gibt es dort ein großes Trickfilm-Festival.","C'est super !"],
 ["Lascaux","🐎","In der Höhle von Lascaux haben Menschen vor etwa 17.000 Jahren Tiere an die Wände gemalt: Pferde, Stiere, Hirsche.","C'est très vieux !"],
 ["Lille","🧇","In Lille isst man „gaufres“ (Waffeln) und es gibt jedes Jahr im September einen riesigen Flohmarkt, die „Braderie“.","Miam !"],
 ["Le Louvre","🖼️","Der Louvre ist das meistbesuchte Museum der Welt. Die Mona Lisa ist dort, viel kleiner, als viele denken: 77 × 53 cm.","Elle sourit !"],
 ["Les Alpes","🧀","Fondue und Raclette sind typisch für die französischen Alpen, perfekt nach dem Skifahren.","On mange bien !"],
 ["Paris · Métro","🚇","Die Pariser Métro hat über 300 Stationen. Keine Wohnung in Paris ist mehr als 500 m von einer Station entfernt.","On prend le métro ?"]
],
/* Mot du jour: nützliche Wörter/Ausdrücke für Gespräche */
mots: [
 ["Ça me plaît.","Das gefällt mir."],["J'ai la flemme.","Ich hab keinen Bock. (umgangssprachlich)"],["C'est génial !","Das ist genial!"],["Tant pis !","Pech gehabt! / Egal!"],["Bon courage !","Viel Kraft! / Viel Erfolg!"],["Je suis d'accord.","Ich bin einverstanden."],["Pas de souci !","Kein Problem!"],["À tout à l'heure !","Bis später!"],["J'ai hâte !","Ich kann es kaum erwarten!"],["Ça dépend.","Das kommt darauf an."],["Quelle chance !","Was für ein Glück!"],["Je n'en sais rien.","Keine Ahnung."],["C'est trop bien !","Das ist voll gut!"],["Il fait un froid de canard.","Es ist eiskalt. (wörtl. Entenkälte)"],["Bonne idée !","Gute Idee!"],["Attends !","Warte!"],["Ça marche !","Geht klar!"],["Je m'en fiche.","Das ist mir egal."],["Félicitations !","Gratuliere!"],["Bof…","Naja… / Geht so."],["C'est la vie !","So ist das Leben!"],["Ça ne fait rien.","Macht nichts."],["Tu rigoles ?","Machst du Witze?"],["Je suis crevée.","Ich bin todmüde."],["On y va ?","Gehen wir?"],["Coucou !","Hallöchen!"],["Ça te dit ?","Hast du Lust?"],["Bien sûr !","Natürlich!"],["N'importe quoi !","So ein Blödsinn!"],["Courage, tu y es presque !","Durchhalten, du hast es fast geschafft!"]
]
};
