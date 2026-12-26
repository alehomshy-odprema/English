// Learning content. Every line: English | slovensko | bosanski
// Grammar questions: sentence with ___ | correct | wrong | wrong | slovensko | bosanski
// Progress is stored by unit id + English word, so keep existing ids and words when adding new ones.
const UNITS = [
{ id: 1, t: 'Hello!|Pozdravi|Pozdravi',
  w: `hello|zdravo|zdravo
good morning|dobro jutro|dobro jutro
good evening|dober večer|dobro veče
goodbye|nasvidenje|doviđenja
please|prosim|molim
thank you|hvala|hvala
yes|da|da
no|ne|ne
sorry|oprostite|izvinite
name|ime|ime
friend|prijatelj|prijatelj
country|država|država`,
  p: `Hello, how are you?|Zdravo, kako si?|Zdravo, kako si?
I am fine, thank you.|Dobro sem, hvala.|Dobro sam, hvala.
What is your name?|Kako ti je ime?|Kako se zoveš?
My name is Ana.|Ime mi je Ana.|Zovem se Ana.
Nice to meet you.|Me veseli.|Drago mi je.
I am from Slovenia.|Sem iz Slovenije.|Ja sam iz Slovenije.`,
  g: { t: 'I am, you are|Jaz sem, ti si|Ja sam, ti si',
    x: ['V angleščini mora stavek vedno imeti osebo: ne »sem Ana«, ampak »I am Ana«. Z »I« uporabimo am, z »you«, »we« in »they« uporabimo are. V govoru pogosto skrajšamo: I’m, you’re, we’re.',
        'U engleskom rečenica uvijek mora imati lice: ne „sam Ana“, nego „I am Ana“. Uz „I“ ide am, a uz „you“, „we“ i „they“ ide are. U govoru se često skraćuje: I’m, you’re, we’re.'],
    e: `I am happy.|Vesel sem.|Sretan sam.
You are my friend.|Ti si moj prijatelj.|Ti si moj prijatelj.
We are from Bosnia.|Smo iz Bosne.|Mi smo iz Bosne.
They are at home.|Oni so doma.|Oni su kod kuće.`,
    q: `I ___ Ana.|am|are|is|Jaz sem Ana.|Ja sam Ana.
You ___ my friend.|are|am|is|Ti si moj prijatelj.|Ti si moj prijatelj.
We ___ from Slovenia.|are|am|is|Smo iz Slovenije.|Mi smo iz Slovenije.
I ___ fine, thank you.|am|is|are|Dobro sem, hvala.|Dobro sam, hvala.
They ___ my friends.|are|is|am|Oni so moji prijatelji.|Oni su moji prijatelji.
How ___ you?|are|am|is|Kako si?|Kako si?` } },

{ id: 2, t: 'My family|Moja družina|Moja porodica',
  w: `mother|mama|mama
father|oče|otac
brother|brat|brat
sister|sestra|sestra
son|sin|sin
daughter|hči|kćerka
wife|žena|supruga
husband|mož|suprug
child|otrok|dijete
grandmother|babica|nena
grandfather|dedek|dedo
family|družina|porodica`,
  p: `This is my family.|To je moja družina.|Ovo je moja porodica.
This is my brother.|To je moj brat.|Ovo je moj brat.
Do you have children?|Ali imaš otroke?|Imaš li djece?
I have a son and a daughter.|Imam sina in hčer.|Imam sina i kćerku.
My sister is twenty years old.|Moja sestra je stara dvajset let.|Moja sestra ima dvadeset godina.
Where is your mother?|Kje je tvoja mama?|Gdje je tvoja mama?`,
  g: { t: 'He is, she is, it is|On je, ona je, ono je|On je, ona je, ono je',
    x: ['Za eno osebo ali stvar uporabimo is. He je moški, she je ženska, it pa so stvari in večinoma živali. Ker stvari v angleščini nimajo spola, sta miza in avto oba »it«.',
        'Za jednu osobu ili stvar koristimo is. He je muškarac, she je žena, a it su stvari i uglavnom životinje. Pošto stvari u engleskom nemaju rod, i sto i kuća su „it“.'],
    e: `He is my father.|On je moj oče.|On je moj otac.
She is my sister.|Ona je moja sestra.|Ona je moja sestra.
It is a big house.|To je velika hiša.|To je velika kuća.
My brother is at home.|Moj brat je doma.|Moj brat je kod kuće.`,
    q: `She ___ my mother.|is|are|am|Ona je moja mama.|Ona je moja mama.
He ___ my son.|is|am|are|On je moj sin.|On je moj sin.
My sister is here. ___ is happy.|She|He|It|Moja sestra je tukaj. Vesela je.|Moja sestra je ovdje. Sretna je.
This is my grandfather. ___ is old.|He|She|It|To je moj dedek. Star je.|Ovo je moj dedo. Star je.
My parents ___ at home.|are|is|am|Moji starši so doma.|Moji roditelji su kod kuće.
This is my car. ___ is new.|It|He|She|To je moj avto. Nov je.|Ovo je moje auto. Novo je.` } },

{ id: 3, t: 'Numbers|Številke|Brojevi',
  w: `one|ena|jedan
two|dva|dva
three|tri|tri
four|štiri|četiri
five|pet|pet
six|šest|šest
seven|sedem|sedam
eight|osem|osam
nine|devet|devet
ten|deset|deset
twenty|dvajset|dvadeset
a hundred|sto|sto`,
  p: `How old are you?|Koliko si star?|Koliko imaš godina?
I am thirty years old.|Star sem trideset let.|Imam trideset godina.
I have two brothers.|Imam dva brata.|Imam dva brata.
What is your phone number?|Kakšna je tvoja telefonska številka?|Koji je tvoj broj telefona?
There are five people.|Tam je pet ljudi.|Tamo je pet ljudi.
It costs ten euros.|Stane deset evrov.|Košta deset eura.`,
  g: { t: 'One book, two books|Ena knjiga, dve knjigi|Jedna knjiga, dvije knjige',
    x: ['Množino večinoma naredimo s končnico -s. Po s, x, ch in sh dodamo -es (box, boxes). Nekaj besed je posebnih: child – children, man – men, woman – women, person – people. Dvojine v angleščini ni.',
        'Množinu uglavnom pravimo nastavkom -s. Iza s, x, ch i sh dodajemo -es (box, boxes). Nekoliko riječi je posebno: child – children, man – men, woman – women, person – people.'],
    e: `one book, three books|ena knjiga, tri knjige|jedna knjiga, tri knjige
one box, two boxes|ena škatla, dve škatli|jedna kutija, dvije kutije
one child, four children|en otrok, štirje otroci|jedno dijete, četvero djece
one person, ten people|ena oseba, deset ljudi|jedna osoba, deset ljudi`,
    q: `I have two ___.|sisters|sister|sisteres|Imam dve sestri.|Imam dvije sestre.
We have three ___.|children|childs|child|Imamo tri otroke.|Imamo troje djece.
There are five ___.|boxes|boxs|box|Tam je pet škatel.|Tamo je pet kutija.
I have one ___.|brother|brothers|brotheres|Imam enega brata.|Imam jednog brata.
Ten ___ are here.|people|person|peoples|Deset ljudi je tukaj.|Deset ljudi je ovdje.
Two ___ are at home.|women|woman|womans|Dve ženski sta doma.|Dvije žene su kod kuće.` } },

{ id: 4, t: 'Food and drink|Hrana in pijača|Hrana i piće',
  w: `water|voda|voda
bread|kruh|hljeb
milk|mleko|mlijeko
coffee|kava|kafa
tea|čaj|čaj
apple|jabolko|jabuka
meat|meso|meso
fish|riba|riba
egg|jajce|jaje
cheese|sir|sir
breakfast|zajtrk|doručak
dinner|večerja|večera`,
  p: `I am hungry.|Lačen sem.|Gladan sam.
I would like a coffee, please.|Kavo, prosim.|Želim kafu, molim.
Can I have the menu, please?|Lahko dobim jedilni list, prosim?|Mogu li dobiti jelovnik, molim?
I do not eat meat.|Ne jem mesa.|Ne jedem meso.
The bill, please.|Račun, prosim.|Račun, molim.
This is very good.|To je zelo dobro.|Ovo je vrlo dobro.`,
  g: { t: 'A, an, the|Člen: a, an, the|Član: a, an, the',
    x: ['Pred eno stvarjo stoji člen. A ali an pomeni »neki, en«: a coffee, a pred samoglasniškim glasom an: an apple. The uporabimo, ko oba veva, za katero stvar gre. Pred stvarmi, ki jih ne štejemo (water, bread), ne stoji a.',
        'Ispred jedne stvari stoji član. A ili an znači „neki, jedan“: a coffee, a ispred samoglasnika an: an apple. The koristimo kad oboje znamo o kojoj stvari govorimo. Ispred stvari koje ne brojimo (water, bread) ne stoji a.'],
    e: `I have an apple.|Imam jabolko.|Imam jabuku.
She wants a tea.|Ona želi čaj.|Ona želi čaj.
The coffee is cold.|Kava je hladna.|Kafa je hladna.
I drink water.|Pijem vodo.|Pijem vodu.`,
    q: `I want ___ apple.|an|a|two|Želim jabolko.|Želim jabuku.
She has ___ sister.|a|an|two|Ona ima sestro.|Ona ima sestru.
This is ___ egg.|an|a|two|To je jajce.|Ovo je jaje.
Where is ___ bill, please?|the|an|two|Kje je račun, prosim?|Gdje je račun, molim?
We have ___ big table.|a|an|two|Imamo veliko mizo.|Imamo veliki sto.
He is eating ___ orange.|an|a|two|On je pomarančo.|On jede narandžu.` } },

{ id: 5, t: 'At home|Doma|Kod kuće',
  w: `house|hiša|kuća
room|soba|soba
kitchen|kuhinja|kuhinja
bathroom|kopalnica|kupatilo
bed|postelja|krevet
table|miza|sto
chair|stol|stolica
door|vrata|vrata
window|okno|prozor
key|ključ|ključ
garden|vrt|bašta
light|luč|svjetlo`,
  p: `Where is the bathroom?|Kje je kopalnica?|Gdje je kupatilo?
The keys are on the table.|Ključi so na mizi.|Ključevi su na stolu.
Please close the door.|Prosim, zapri vrata.|Molim te, zatvori vrata.
Our house has a garden.|Naša hiša ima vrt.|Naša kuća ima baštu.
There is a chair in the kitchen.|V kuhinji je stol.|U kuhinji je stolica.
Turn off the light, please.|Ugasni luč, prosim.|Ugasi svjetlo, molim te.`,
  g: { t: 'There is, there are|Tam je, tam so|Ima, nalazi se',
    x: ['Ko povemo, da nekje nekaj je, začnemo z there is (ena stvar) ali there are (več stvari). Šele nato povemo, kje. Vprašanje: Is there ...? Are there ...?',
        'Kad kažemo da se negdje nešto nalazi, počinjemo sa there is (jedna stvar) ili there are (više stvari). Tek onda kažemo gdje. Pitanje: Is there ...? Are there ...?'],
    e: `There is a bed in the room.|V sobi je postelja.|U sobi je krevet.
There are two windows.|Tam sta dve okni.|Ima dva prozora.
Is there a garden?|Ali je tam vrt?|Ima li bašta?
There is no milk.|Mleka ni.|Nema mlijeka.`,
    q: `There ___ a table in the kitchen.|is|are|am|V kuhinji je miza.|U kuhinji je sto.
There ___ four chairs.|are|is|am|Tam so štirje stoli.|Ima četiri stolice.
___ there a bathroom here?|Is|Are|Am|Ali je tukaj kopalnica?|Ima li ovdje kupatilo?
There ___ three rooms in the house.|are|is|am|V hiši so tri sobe.|U kući su tri sobe.
___ there any eggs?|Are|Is|Am|Ali je kaj jajc?|Ima li jaja?
There ___ a key on the table.|is|are|am|Na mizi je ključ.|Na stolu je ključ.` } },

{ id: 6, t: 'Time and days|Čas in dnevi|Vrijeme i dani',
  w: `today|danes|danas
tomorrow|jutri|sutra
yesterday|včeraj|jučer
Monday|ponedeljek|ponedjeljak
Wednesday|sreda|srijeda
Friday|petek|petak
Sunday|nedelja|nedjelja
week|teden|sedmica
month|mesec|mjesec
year|leto|godina
hour|ura|sat
morning|jutro|jutro`,
  p: `What time is it?|Koliko je ura?|Koliko je sati?
It is eight o’clock.|Ura je osem.|Osam je sati.
See you tomorrow.|Se vidimo jutri.|Vidimo se sutra.
Today is Monday.|Danes je ponedeljek.|Danas je ponedjeljak.
I am free on Friday.|V petek imam čas.|U petak imam vremena.
The meeting is at ten.|Sestanek je ob desetih.|Sastanak je u deset.`,
  g: { t: 'At, on, in|Predlogi: at, on, in|Prijedlozi: at, on, in',
    x: ['Za čas imamo tri kratke besede. At je za uro: at eight. On je za dan: on Monday. In je za daljše obdobje: in May, in 2027 in tudi in the morning. Izjema: ponoči je at night.',
        'Za vrijeme imamo tri kratke riječi. At je za sat: at eight. On je za dan: on Monday. In je za duži period: in May, in 2027, a i in the morning. Izuzetak: noću je at night.'],
    e: `The bus is at seven.|Avtobus je ob sedmih.|Autobus je u sedam.
We work on Monday.|V ponedeljek delamo.|U ponedjeljak radimo.
It is cold in January.|Januarja je mraz.|U januaru je hladno.
I drink coffee in the morning.|Zjutraj pijem kavo.|Ujutro pijem kafu.`,
    q: `I am free ___ Friday.|on|at|in|V petek imam čas.|U petak imam vremena.
The lesson is ___ nine o’clock.|at|on|in|Ura je ob devetih.|Čas je u devet sati.
My birthday is ___ May.|in|on|at|Rojstni dan imam maja.|Rođendan mi je u maju.
I drink tea ___ the morning.|in|at|on|Zjutraj pijem čaj.|Ujutro pijem čaj.
See you ___ Sunday.|on|in|at|Se vidimo v nedeljo.|Vidimo se u nedjelju.
He works ___ night.|at|on|in|On dela ponoči.|On radi noću.` } },

{ id: 7, t: 'My day|Moj dan|Moj dan',
  w: `wake up|zbuditi se|probuditi se
eat|jesti|jesti
drink|piti|piti
go|iti|ići
work|delati|raditi
read|brati|čitati
write|pisati|pisati
sleep|spati|spavati
cook|kuhati|kuhati
learn|učiti se|učiti
always|vedno|uvijek
never|nikoli|nikad`,
  p: `I wake up at six.|Zbudim se ob šestih.|Budim se u šest.
I go to work by car.|V službo grem z avtom.|Na posao idem autom.
She works every day.|Ona dela vsak dan.|Ona radi svaki dan.
Do you speak English?|Ali govoriš angleško?|Govoriš li engleski?
I am learning English.|Učim se angleško.|Učim engleski.
I never drink coffee at night.|Ponoči nikoli ne pijem kave.|Noću nikad ne pijem kafu.`,
  g: { t: 'I work, he works|Jaz delam, on dela|Ja radim, on radi',
    x: ['Glagol je pri vseh osebah enak: I work, you work, we work, they work. Samo pri he, she in it dodamo -s: he works. Zanikamo z don’t, pri he, she in it pa z doesn’t, in takrat -s izgine: she doesn’t work.',
        'Glagol je isti za sva lica: I work, you work, we work, they work. Samo uz he, she i it dodajemo -s: he works. Negiramo sa don’t, a uz he, she i it sa doesn’t, i tada -s nestaje: she doesn’t work.'],
    e: `I read every day.|Berem vsak dan.|Čitam svaki dan.
He reads every day.|On bere vsak dan.|On čita svaki dan.
I don’t eat fish.|Ne jem rib.|Ne jedem ribu.
She doesn’t eat fish.|Ona ne je rib.|Ona ne jede ribu.`,
    q: `She ___ in a shop.|works|work|working|Ona dela v trgovini.|Ona radi u prodavnici.
I ___ coffee every day.|drink|drinks|drinking|Vsak dan pijem kavo.|Svaki dan pijem kafu.
They ___ speak English.|don’t|doesn’t|isn’t|Oni ne govorijo angleško.|Oni ne govore engleski.
He ___ like tea.|doesn’t|don’t|aren’t|On ne mara čaja.|On ne voli čaj.
My father ___ dinner.|cooks|cook|cooking|Moj oče kuha večerjo.|Moj otac kuha večeru.
___ you read books?|Do|Does|Is|Ali bereš knjige?|Čitaš li knjige?` } },

{ id: 8, t: 'Shopping|Nakupovanje|Kupovina',
  w: `shop|trgovina|prodavnica
price|cena|cijena
money|denar|novac
cheap|poceni|jeftino
expensive|drago|skupo
buy|kupiti|kupiti
pay|plačati|platiti
card|kartica|kartica
bag|vrečka|kesa
shirt|srajca|košulja
shoes|čevlji|cipele
size|velikost|veličina`,
  p: `How much is this?|Koliko stane to?|Koliko ovo košta?
Can I pay by card?|Lahko plačam s kartico?|Mogu li platiti karticom?
I am just looking, thank you.|Samo gledam, hvala.|Samo gledam, hvala.
Do you have a bigger size?|Imate večjo velikost?|Imate li veći broj?
It is too expensive.|Predrago je.|Preskupo je.
I will take it.|Vzel bom to.|Uzet ću ovo.`,
  g: { t: 'This, that, these, those|Ta, tisti, ti, tisti|Ovaj, onaj, ovi, oni',
    x: ['Blizu: this za eno stvar in these za več stvari. Daleč: that za eno stvar in those za več stvari. This shirt, these shoes; that shop, those shops.',
        'Blizu: this za jednu stvar i these za više stvari. Daleko: that za jednu stvar i those za više stvari. This shirt, these shoes; that shop, those shops.'],
    e: `This bag is cheap.|Ta vrečka je poceni.|Ova kesa je jeftina.
These shoes are new.|Ti čevlji so novi.|Ove cipele su nove.
That shop is closed.|Tista trgovina je zaprta.|Ona prodavnica je zatvorena.
Those shirts are nice.|Tiste srajce so lepe.|One košulje su lijepe.`,
    q: `How much are ___ shoes here?|these|this|that|Koliko stanejo ti čevlji?|Koliko koštaju ove cipele?
___ shirt here is too big.|This|These|Those|Ta srajca je prevelika.|Ova košulja je prevelika.
Look at ___ houses over there.|those|that|this|Poglej tiste hiše tam.|Pogledaj one kuće tamo.
___ shop over there is new.|That|Those|These|Tista trgovina tam je nova.|Ona prodavnica tamo je nova.
How much ___ this bag?|is|are|do|Koliko stane ta vrečka?|Koliko košta ova kesa?
How much ___ those shirts?|are|is|does|Koliko stanejo tiste srajce?|Koliko koštaju one košulje?` } },

{ id: 9, t: 'Travel|Potovanje|Putovanje',
  w: `airport|letališče|aerodrom
train|vlak|voz
bus|avtobus|autobus
ticket|vozovnica|karta
passport|potni list|pasoš
street|ulica|ulica
left|levo|lijevo
right|desno|desno
near|blizu|blizu
far|daleč|daleko
beach|plaža|plaža
suitcase|kovček|kofer`,
  p: `Where is the train station?|Kje je železniška postaja?|Gdje je željeznička stanica?
One ticket to London, please.|Eno vozovnico do Londona, prosim.|Jednu kartu za London, molim.
Go straight and turn left.|Pojdite naravnost in zavijte levo.|Idite pravo i skrenite lijevo.
I have a reservation.|Imam rezervacijo.|Imam rezervaciju.
What time does the bus leave?|Ob kateri uri odpelje avtobus?|U koliko sati polazi autobus?
Can you help me, please?|Mi lahko pomagate, prosim?|Možete li mi pomoći, molim?`,
  g: { t: 'Can, can’t|Znam, morem, smem|Znam, mogu, smijem',
    x: ['Can pomeni znam, morem ali smem. Enak je za vse osebe, tudi pri he in she brez -s. Za can stoji glagol brez to: I can swim. Vprašanje obrne vrstni red: Can you ...? Zanikanje je can’t.',
        'Can znači znam, mogu ili smijem. Isti je za sva lica, i uz he i she bez -s. Iza can stoji glagol bez to: I can swim. Pitanje obrće red riječi: Can you ...? Negacija je can’t.'],
    e: `I can speak English.|Znam govoriti angleško.|Znam govoriti engleski.
She can drive.|Ona zna voziti.|Ona zna voziti.
Can I sit here?|Lahko sedem sem?|Mogu li sjesti ovdje?
We can’t find the hotel.|Ne najdemo hotela.|Ne možemo naći hotel.`,
    q: `She can ___ English.|speak|speaks|to speak|Ona zna govoriti angleško.|Ona zna govoriti engleski.
___ I pay by card?|Can|Am|Does|Lahko plačam s kartico?|Mogu li platiti karticom?
He ___ swim very well.|can|cans|is|On zna zelo dobro plavati.|On zna vrlo dobro plivati.
I ___ find my passport. Help me!|can’t|don’t can|not can|Ne najdem potnega lista. Pomagaj mi!|Ne mogu naći pasoš. Pomozi mi!
Can you ___ me, please?|help|helps|helping|Mi lahko pomagaš, prosim?|Možeš li mi pomoći, molim?
Where can we ___ tickets?|buy|buying|to buy|Kje lahko kupimo vozovnice?|Gdje možemo kupiti karte?` } },

{ id: 10, t: 'At work|V službi|Na poslu',
  w: `job|služba|posao
office|pisarna|kancelarija
boss|šef|šef
colleague|sodelavec|kolega
meeting|sestanek|sastanak
break|odmor|pauza
warehouse|skladišče|skladište
truck|tovornjak|kamion
order|naročilo|narudžba
start|začeti|početi
finish|končati|završiti
help|pomagati|pomoći`,
  p: `What do you do?|Kaj delaš po poklicu?|Čime se baviš?
I work in a warehouse.|Delam v skladišču.|Radim u skladištu.
I start work at seven.|Delati začnem ob sedmih.|Počinjem raditi u sedam.
Can you repeat that, please?|Lahko to ponovite, prosim?|Možete li to ponoviti, molim?
I am busy right now.|Trenutno sem zaseden.|Trenutno sam zauzet.
The truck is here.|Tovornjak je tukaj.|Kamion je ovdje.`,
  g: { t: 'I am working|Zdaj delam|Sada radim',
    x: ['Za to, kar se dogaja prav zdaj, uporabimo am, is ali are in glagol s končnico -ing: I am working. Primerjaj: I work every day (navadno), I am working now (zdaj).',
        'Za ono što se dešava baš sada koristimo am, is ili are i glagol s nastavkom -ing: I am working. Uporedi: I work every day (inače), I am working now (sada).'],
    e: `I am working now.|Zdaj delam.|Sada radim.
She is writing an email.|Ona piše e-pošto.|Ona piše e-mail.
They are having a break.|Imajo odmor.|Oni su na pauzi.
Are you listening?|Ali poslušaš?|Slušaš li?`,
    q: `I am ___ now.|working|work|works|Zdaj delam.|Sada radim.
He ___ reading an order.|is|are|am|On bere naročilo.|On čita narudžbu.
They are ___ a truck.|driving|drive|drives|Oni vozijo tovornjak.|Oni voze kamion.
What are you ___?|doing|do|does|Kaj delaš?|Šta radiš?
We ___ waiting for the boss.|are|is|am|Čakamo šefa.|Čekamo šefa.
She ___ in an office every day.|works|is working|working|Ona vsak dan dela v pisarni.|Ona svaki dan radi u kancelariji.` } },

{ id: 11, t: 'At the doctor|Pri zdravniku|Kod doktora',
  w: `head|glava|glava
hand|roka|ruka
leg|noga|noga
back|hrbet|leđa
stomach|trebuh|stomak
tooth|zob|zub
pain|bolečina|bol
sick|bolan|bolestan
tired|utrujen|umoran
medicine|zdravilo|lijek
pharmacy|lekarna|apoteka
hospital|bolnišnica|bolnica`,
  p: `I need a doctor.|Potrebujem zdravnika.|Treba mi doktor.
I have a headache.|Boli me glava.|Boli me glava.
My back hurts.|Boli me hrbet.|Bole me leđa.
I am allergic to nuts.|Alergičen sem na oreščke.|Alergičan sam na orašaste plodove.
Where is the nearest pharmacy?|Kje je najbližja lekarna?|Gdje je najbliža apoteka?
Please call an ambulance.|Prosim, pokličite rešilca.|Molim vas, pozovite hitnu pomoć.`,
  g: { t: 'I have, she has|Imam, ona ima|Imam, ona ima',
    x: ['Have pomeni imeti. Pri he, she in it postane has: she has a cold. Vprašamo in zanikamo z do ali does, potem pa je spet have: Does she have ...? He doesn’t have ...',
        'Have znači imati. Uz he, she i it postaje has: she has a cold. Pitamo i negiramo sa do ili does, a onda je opet have: Does she have ...? He doesn’t have ...'],
    e: `I have a cold.|Prehlajen sem.|Prehlađen sam.
She has a fever.|Ona ima vročino.|Ona ima temperaturu.
Do you have any pain?|Ali vas kaj boli?|Boli li vas nešto?
He doesn’t have time.|On nima časa.|On nema vremena.`,
    q: `She ___ a headache.|has|have|having|Boli jo glava.|Boli je glava.
I ___ an appointment at ten.|have|has|am|Naročen sem ob desetih.|Imam termin u deset.
___ you have any medicine?|Do|Does|Are|Ali imate kakšno zdravilo?|Imate li neki lijek?
He doesn’t ___ a fever.|have|has|having|On nima vročine.|On nema temperaturu.
My son ___ a toothache.|has|have|is|Mojega sina boli zob.|Mog sina boli zub.
___ she have an allergy?|Does|Do|Is|Ali ima ona alergijo?|Ima li ona alergiju?` } },

{ id: 12, t: 'Yesterday|Včeraj|Jučer',
  w: `was|je bil|bio je
went|je šel|išao je
had|je imel|imao je
saw|je videl|vidio je
bought|je kupil|kupio je
ate|je jedel|jeo je
last week|prejšnji teden|prošle sedmice
weekend|vikend|vikend
rain|dež|kiša
sun|sonce|sunce
sea|morje|more
holiday|dopust|odmor`,
  p: `What did you do yesterday?|Kaj si delal včeraj?|Šta si radio jučer?
I was at home.|Bil sem doma.|Bio sam kod kuće.
We went to the sea.|Šli smo na morje.|Išli smo na more.
The weather was nice.|Vreme je bilo lepo.|Vrijeme je bilo lijepo.
I bought new shoes.|Kupil sem nove čevlje.|Kupio sam nove cipele.
Did you like the film?|Ti je bil film všeč?|Je li ti se film svidio?`,
  g: { t: 'I worked, I went|Delal sem, šel sem|Radio sam, išao sam',
    x: ['Pretekli čas večinoma naredimo z -ed: worked, cooked. Pogosti glagoli pa so nepravilni in se jih naučimo: go – went, have – had, see – saw, buy – bought. Am in is postaneta was, are postane were. Vprašamo z did, zanikamo z didn’t, in za njima je glagol v osnovni obliki.',
        'Prošlo vrijeme uglavnom pravimo sa -ed: worked, cooked. Česti glagoli su nepravilni i njih učimo napamet: go – went, have – had, see – saw, buy – bought. Am i is postaju was, are postaje were. Pitamo sa did, negiramo sa didn’t, a iza njih stoji osnovni oblik glagola.'],
    e: `I worked yesterday.|Včeraj sem delal.|Jučer sam radio.
She went home.|Šla je domov.|Otišla je kući.
We were tired.|Bili smo utrujeni.|Bili smo umorni.
I didn’t see him.|Nisem ga videl.|Nisam ga vidio.`,
    q: `Yesterday I ___ to the beach.|went|go|goes|Včeraj sem šel na plažo.|Jučer sam išao na plažu.
She ___ at home last week.|was|were|is|Prejšnji teden je bila doma.|Prošle sedmice je bila kod kuće.
They ___ very tired yesterday.|were|was|are|Včeraj so bili zelo utrujeni.|Jučer su bili vrlo umorni.
We ___ dinner last night.|cooked|cook|cooking|Sinoči smo kuhali večerjo.|Sinoć smo kuhali večeru.
Did you ___ the sea?|see|saw|seeing|Si videl morje?|Jesi li vidio more?
I ___ buy the ticket yesterday.|didn’t|don’t|wasn’t|Včeraj nisem kupil vozovnice.|Jučer nisam kupio kartu.` } }
];
