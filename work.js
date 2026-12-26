// Warehouse line: talking to truck drivers, loading and unloading.
// Same format as content.js, plus d (conversation): driver says | slovensko | bosanski | you answer | slovensko | bosanski
UNITS.push(
{ id: 101, line: 'work', t: 'Driver check-in|Prihod voznika|Dolazak vozača',
  w: `driver|voznik|vozač
truck|tovornjak|kamion
trailer|prikolica|prikolica
licence plate|registrska tablica|registarska tablica
gate|vhod|kapija
reception|prijavnica|prijavnica
documents|dokumenti|papiri
order number|številka naročila|broj narudžbe
customer|kupec|kupac
company|podjetje|firma
loading|naklad|utovar
unloading|razklad|istovar`,
  p: `Are you here for loading or unloading?|Ste prišli na naklad ali na razklad?|Jeste li došli na utovar ili na istovar?
Please go to reception first.|Najprej pojdite v prijavnico, prosim.|Prvo idite na prijavnicu, molim.
What is your order number?|Kakšna je številka vašega naročila?|Koji je broj vaše narudžbe?
Which customer are you loading for?|Za katerega kupca nakladate?|Za kojeg kupca tovarite?
What is your licence plate number?|Kakšna je vaša registrska številka?|Koji je broj vaše tablice?
Where are you going?|Kam peljete?|Kuda vozite?
Can I see your documents, please?|Lahko vidim vaše dokumente, prosim?|Mogu li vidjeti vaše papire, molim?
Which company do you drive for?|Za katero podjetje vozite?|Za koju firmu vozite?
Do you speak English or German?|Govorite angleško ali nemško?|Govorite li engleski ili njemački?
You are at the right place.|Na pravem mestu ste.|Na pravom ste mjestu.
Your order is not ready yet.|Vaše naročilo še ni pripravljeno.|Vaša narudžba još nije spremna.
Come back when you have the papers.|Vrnite se, ko boste imeli papirje.|Vratite se kad budete imali papire.`,
  g: { t: 'Questions: where, what, which|Vprašanja: kje, kaj, kateri|Pitanja: gdje, šta, koji',
    x: ['Vprašalnica stoji na začetku. Za njo pride are ali is, če sprašujemo z »biti«: Where are you from? Pri vseh drugih glagolih dodamo do ali does: Where do you load? Who vpraša po osebi, which pa izbira med znanimi možnostmi.',
        'Upitna riječ stoji na početku. Iza nje ide are ili is ako pitamo s „biti“: Where are you from? Kod svih drugih glagola dodajemo do ili does: Where do you load? Who pita za osobu, a which bira između poznatih mogućnosti.'],
    e: `Where are you from?|Od kod ste?|Odakle ste?
What do you need?|Kaj potrebujete?|Šta vam treba?
Which truck is yours?|Kateri tovornjak je vaš?|Koji kamion je vaš?
Who is the driver?|Kdo je voznik?|Ko je vozač?`,
    q: `Where ___ you from?|are|do|is|Od kod ste?|Odakle ste?
What ___ you need?|do|are|is|Kaj potrebujete?|Šta vam treba?
___ truck is yours, the red or the white one?|Which|Who|When|Kateri tovornjak je vaš, rdeči ali beli?|Koji kamion je vaš, crveni ili bijeli?
___ is the driver of this truck?|Who|Where|When|Kdo je voznik tega tovornjaka?|Ko je vozač ovog kamiona?
Which customer ___ you loading for?|are|do|does|Za katerega kupca nakladate?|Za kojeg kupca tovarite?
Where ___ he have the documents?|does|is|do|Kje ima dokumente?|Gdje su mu papiri?` },
  d: `Hello, I am here for loading.|Zdravo, prišel sem na naklad.|Zdravo, došao sam na utovar.|Hello. What is your order number?|Zdravo. Kakšna je številka vašega naročila?|Zdravo. Koji je broj vaše narudžbe?
I do not know. I only have the customer name.|Ne vem. Imam samo ime kupca.|Ne znam. Imam samo ime kupca.|No problem. Which customer is it?|Ni problema. Kateri kupec je?|Nema problema. Koji je kupac?
Where do I get the papers?|Kje dobim papirje?|Gdje dobijem papire?|At reception, next to the gate.|V prijavnici, zraven vhoda.|Na prijavnici, pored kapije.
Is my order ready?|Je moje naročilo pripravljeno?|Je li moja narudžba spremna?|Yes, your goods are ready.|Da, vaše blago je pripravljeno.|Da, vaša roba je spremna.
Thank you. I have the papers now.|Hvala. Zdaj imam papirje.|Hvala. Sada imam papire.|Good. We can start loading.|Dobro. Lahko začnemo z nakladom.|Dobro. Možemo početi utovar.` },

{ id: 102, line: 'work', t: 'Waiting and parking|Čakanje in parkiranje|Čekanje i parkiranje',
  w: `wait|čakati|čekati
park|parkirati|parkirati
parking area|parkirišče|parking
queue|vrsta|red
minute|minuta|minuta
half an hour|pol ure|pola sata
late|pozen|kasno
early|zgodaj|rano
busy|zaseden|zauzet
free|prost|slobodan
move|premakniti|pomjeriti
engine|motor|motor`,
  p: `Please wait in the parking area.|Prosim, počakajte na parkirišču.|Molim vas, sačekajte na parkingu.
You have to wait about half an hour.|Počakati morate približno pol ure.|Morate čekati oko pola sata.
There are two trucks before you.|Pred vami sta dva tovornjaka.|Ispred vas su dva kamiona.
All ramps are busy right now.|Trenutno so vse rampe zasedene.|Trenutno su sve rampe zauzete.
I will call you when the ramp is free.|Poklical vas bom, ko bo rampa prosta.|Pozvat ću vas kad rampa bude slobodna.
You cannot park here.|Tukaj ne smete parkirati.|Ovdje ne smijete parkirati.
Please move your truck.|Prosim, premaknite tovornjak.|Molim vas, pomjerite kamion.
Park over there, next to the fence.|Parkirajte tam, zraven ograje.|Parkirajte tamo, pored ograde.
Please turn off the engine.|Prosim, ugasnite motor.|Molim vas, ugasite motor.
You are next.|Vi ste naslednji.|Vi ste sljedeći.
We load until six o’clock.|Nakladamo do šestih.|Tovarimo do šest sati.
You are too late, come back tomorrow morning.|Prepozni ste, vrnite se jutri zjutraj.|Zakasnili ste, vratite se sutra ujutro.`,
  g: { t: 'Have to, can|Morati, smeti|Morati, smjeti',
    x: ['Have to pomeni morati: You have to wait. Pri he in she je has to. Can pomeni lahko, can’t pa ne smeš ali ne moreš. Pozor: don’t have to ne pomeni prepovedi, ampak »ni treba«.',
        'Have to znači morati: You have to wait. Uz he i she je has to. Can znači možeš, smiješ, a can’t ne smiješ ili ne možeš. Pazi: don’t have to nije zabrana, nego „ne moraš“.'],
    e: `You have to wait here.|Tukaj morate počakati.|Morate čekati ovdje.
He has to move the truck.|On mora premakniti tovornjak.|On mora pomjeriti kamion.
You can’t park here.|Tukaj ne smete parkirati.|Ovdje ne smijete parkirati.
You don’t have to wait.|Ni vam treba čakati.|Ne morate čekati.`,
    q: `You ___ wait, all ramps are busy.|have to|has to|don’t have to|Morate počakati, vse rampe so zasedene.|Morate čekati, sve rampe su zauzete.
He ___ move his truck.|has to|have to|having to|On mora premakniti tovornjak.|On mora pomjeriti kamion.
You ___ park at the gate, it is not allowed.|can’t|can|have to|Pri vhodu ne smete parkirati, ni dovoljeno.|Na kapiji ne smijete parkirati, nije dozvoljeno.
The ramp is free, you ___ wait.|don’t have to|have to|has to|Rampa je prosta, ni vam treba čakati.|Rampa je slobodna, ne morate čekati.
You ___ go now, ramp two is free.|can|can’t|cans|Zdaj lahko greste, rampa dva je prosta.|Sada možete ići, rampa dva je slobodna.
How long do I ___ wait?|have to|has to|can|Kako dolgo moram čakati?|Koliko dugo moram čekati?` },
  d: `How long do I have to wait?|Kako dolgo moram čakati?|Koliko dugo moram čekati?|About half an hour.|Približno pol ure.|Oko pola sata.
Can I park here?|Lahko parkiram tukaj?|Mogu li parkirati ovdje?|No, please park next to the fence.|Ne, prosim, parkirajte zraven ograje.|Ne, molim vas, parkirajte pored ograde.
How will I know when it is my turn?|Kako bom vedel, kdaj sem na vrsti?|Kako ću znati kad sam na redu?|I will call you on the phone.|Poklical vas bom po telefonu.|Pozvat ću vas na telefon.
Is there a toilet here?|Je tukaj stranišče?|Ima li ovdje toalet?|Yes, inside, on the left.|Da, notri, na levi.|Da, unutra, lijevo.
It is almost six. Can you still load me?|Skoraj šest je. Me lahko še naložite?|Skoro je šest. Možete li me još natovariti?|Sorry, we are closing. Come at six in the morning.|Žal zapiramo. Pridite ob šestih zjutraj.|Žao mi je, zatvaramo. Dođite u šest ujutro.` },

{ id: 103, line: 'work', t: 'At the ramp|Na rampi|Na rampi',
  w: `ramp|rampa|rampa
reverse|zapeljati vzvratno|voziti unazad
forward|naprej|naprijed
slowly|počasi|polako
stop|ustaviti|stati
straight|naravnost|pravo
handbrake|ročna zavora|ručna kočnica
wheel chocks|zagozde za kolesa|podmetači za točkove
trailer doors|vrata prikolice|vrata prikolice
curtain|cerada|cerada
open|odpreti|otvoriti
close|zapreti|zatvoriti`,
  p: `Go to ramp number three.|Pojdite na rampo številka tri.|Idite na rampu broj tri.
Open the doors before you reverse.|Odprite vrata, preden zapeljete vzvratno.|Otvorite vrata prije nego krenete unazad.
Reverse slowly to the ramp.|Počasi zapeljite vzvratno do rampe.|Polako vozite unazad do rampe.
A little more to the left.|Še malo bolj levo.|Još malo ulijevo.
One more metre.|Še en meter.|Još jedan metar.
Stop! That is good.|Stoj! Tako je dobro.|Stop! Tako je dobro.
Go forward and try again.|Zapeljite naprej in poskusite znova.|Idite naprijed i pokušajte ponovo.
Put the handbrake on.|Zategnite ročno zavoro.|Povucite ručnu kočnicu.
Please put the wheel chocks in place.|Prosim, namestite zagozde pod kolesa.|Molim vas, stavite podmetače pod točkove.
Please open the curtain on the right side.|Prosim, odprite cerado na desni strani.|Molim vas, otvorite ceradu s desne strane.
The trailer is too low for this ramp.|Prikolica je prenizka za to rampo.|Prikolica je preniska za ovu rampu.
You have to go to another ramp.|Morate na drugo rampo.|Morate na drugu rampu.`,
  g: { t: 'Giving instructions|Dajanje navodil|Davanje uputa',
    x: ['Navodilo je kar glagol brez osebe: Stop. Open the doors. Prepoved naredimo z don’t: Don’t move. Z besedo please je navodilo vljudno, zato jo vozniku vedno dodaj, kadar ni nujno.',
        'Uputa je samo glagol, bez lica: Stop. Open the doors. Zabranu pravimo sa don’t: Don’t move. Uz riječ please uputa je ljubazna, pa je vozaču uvijek dodaj kad nije hitno.'],
    e: `Open the doors, please.|Odprite vrata, prosim.|Otvorite vrata, molim.
Don’t move the truck.|Ne premikajte tovornjaka.|Ne pomjerajte kamion.
Turn right after the gate.|Za vhodom zavijte desno.|Iza kapije skrenite desno.
Don’t open the doors yet.|Ne odpirajte še vrat.|Ne otvarajte još vrata.`,
    q: `___ the doors, please.|Open|Opens|Opening|Odprite vrata, prosim.|Otvorite vrata, molim.
___ move! There is a man behind the truck.|Don’t|Doesn’t|Not|Ne premikajte! Za tovornjakom je človek.|Ne pomjerajte! Iza kamiona je čovjek.
Please ___ slowly.|reverse|reversing|reverses|Prosim, zapeljite počasi vzvratno.|Molim vas, vozite polako unazad.
___ to ramp number five.|Go|Goes|Going|Pojdite na rampo številka pet.|Idite na rampu broj pet.
Don’t ___ the engine.|start|starts|starting|Ne zaganjajte motorja.|Ne palite motor.
___ the handbrake on, please.|Put|Puts|Putting|Zategnite ročno zavoro, prosim.|Povucite ručnu kočnicu, molim.` },
  d: `Which ramp do I go to?|Na katero rampo grem?|Na koju rampu idem?|Ramp number three, on the right.|Rampa številka tri, na desni.|Rampa broj tri, desno.
Is it good like this?|Je tako dobro?|Je li ovako dobro?|One more metre, slowly. Stop!|Še en meter, počasi. Stoj!|Još jedan metar, polako. Stop!
Do I open the doors now?|Zdaj odprem vrata?|Otvaram li sada vrata?|Yes, open them before you reverse.|Da, odprite jih, preden zapeljete vzvratno.|Da, otvorite ih prije nego krenete unazad.
Can I stay in the cab?|Lahko ostanem v kabini?|Mogu li ostati u kabini?|No, please get out and turn off the engine.|Ne, prosim, izstopite in ugasnite motor.|Ne, molim vas, izađite i ugasite motor.
My trailer is very low. Is this ramp okay?|Moja prikolica je zelo nizka. Je ta rampa v redu?|Moja prikolica je vrlo niska. Je li ova rampa u redu?|No, you need another ramp.|Ne, potrebujete drugo rampo.|Ne, treba vam druga rampa.` },

{ id: 104, line: 'work', t: 'Unloading|Razkladanje|Istovar',
  w: `pallet|paleta|paleta
box|škatla|kutija
goods|blago|roba
forklift|viličar|viljuškar
pallet jack|ročni paletni viličar|paletar
unload|razložiti|istovariti
count|prešteti|prebrojati
check|preveriti|provjeriti
empty|prazen|prazan
full|poln|pun
heavy|težek|težak
weight|teža|težina`,
  p: `How many pallets do you have?|Koliko palet imate?|Koliko paleta imate?
What are you delivering?|Kaj ste pripeljali?|Šta ste dovezli?
We unload from the back.|Razkladamo od zadaj.|Istovaramo sa zadnje strane.
We unload from the side.|Razkladamo s strani.|Istovaramo sa strane.
Please remove the straps.|Prosim, odstranite povezovalne trakove.|Molim vas, skinite gurtne.
I have to count the pallets.|Prešteti moram palete.|Moram prebrojati palete.
The papers say twenty pallets.|Na papirjih piše dvajset palet.|Na papirima piše dvadeset paleta.
There are only nineteen here.|Tukaj jih je samo devetnajst.|Ovdje ih je samo devetnaest.
These two pallets are not for us.|Ti dve paleti nista za nas.|Ove dvije palete nisu za nas.
Is this everything?|Je to vse?|Je li to sve?
We are finished, the trailer is empty.|Končali smo, prikolica je prazna.|Završili smo, prikolica je prazna.
Do you want empty pallets back?|Želite prazne palete nazaj?|Želite li prazne palete nazad?`,
  g: { t: 'How many, how much|Koliko: how many, how much|Koliko: how many, how much',
    x: ['Za stvari, ki jih štejemo, vprašamo how many: How many pallets? Za tisto, česar ne štejemo na kose, pa how much: How much space? How much time? Beseda goods (blago) je v angleščini vedno množina: the goods are here.',
        'Za stvari koje brojimo pitamo how many: How many pallets? Za ono što ne brojimo na komade pitamo how much: How much space? How much time? Riječ goods (roba) u engleskom je uvijek množina: the goods are here.'],
    e: `How many boxes are there?|Koliko škatel je?|Koliko ima kutija?
How much space do you have?|Koliko prostora imate?|Koliko imate mjesta?
How much does it weigh?|Koliko tehta?|Koliko je teško?
The goods are on the truck.|Blago je na tovornjaku.|Roba je na kamionu.`,
    q: `How ___ pallets do you have?|many|much|long|Koliko palet imate?|Koliko paleta imate?
How ___ time do we have?|much|many|old|Koliko časa imamo?|Koliko imamo vremena?
The goods ___ ready.|are|is|am|Blago je pripravljeno.|Roba je spremna.
How ___ does this pallet weigh?|much|many|far|Koliko tehta ta paleta?|Koliko je teška ova paleta?
How many ___ are on the truck?|boxes|box|boxs|Koliko škatel je na tovornjaku?|Koliko je kutija na kamionu?
There ___ twenty pallets on the papers.|are|is|be|Na papirjih je dvajset palet.|Na papirima je dvadeset paleta.` },
  d: `Good morning. I have a delivery for you.|Dobro jutro. Za vas imam dostavo.|Dobro jutro. Imam dostavu za vas.|Good morning. How many pallets do you have?|Dobro jutro. Koliko palet imate?|Dobro jutro. Koliko paleta imate?
Twelve pallets for you. The others are for another customer.|Dvanajst palet za vas. Druge so za drugega kupca.|Dvanaest paleta za vas. Ostale su za drugog kupca.|Okay. Which pallets are ours?|V redu. Katere palete so naše?|U redu. Koje palete su naše?
The first twelve, at the back.|Prvih dvanajst, zadaj.|Prvih dvanaest, pozadi.|Good, we will unload from the back.|Dobro, razkladali bomo od zadaj.|Dobro, istovarit ćemo sa zadnje strane.
Do I have to help?|Moram pomagati?|Moram li pomagati?|No, just remove the straps, please.|Ne, samo trakove odstranite, prosim.|Ne, samo skinite gurtne, molim.
Is everything okay?|Je vse v redu?|Je li sve u redu?|No, one pallet is missing.|Ne, ena paleta manjka.|Ne, jedna paleta nedostaje.` },

{ id: 105, line: 'work', t: 'Loading|Nakladanje|Utovar',
  w: `load|naložiti|natovariti
space|prostor|mjesto
straps|povezovalni trakovi|gurtne
secure|zavarovati|osigurati
first|prvi|prvi
last|zadnji|zadnji
side|stran|strana
middle|sredina|sredina
double pallet|dvojna paleta|dupla paleta
stack|zložiti eno na drugo|složiti jedno na drugo
metre|meter|metar
ready|pripravljen|spreman`,
  p: `We have thirty-three pallets for you.|Za vas imamo triintrideset palet.|Imamo trideset tri palete za vas.
What do you want to load first?|Kaj želite naložiti najprej?|Šta želite prvo natovariti?
Which customer is your last stop?|Kateri kupec je vaša zadnja postaja?|Koji kupac vam je zadnja stanica?
How much space do you have?|Koliko prostora imate?|Koliko imate mjesta?
Can we stack these pallets?|Lahko te palete zložimo eno na drugo?|Možemo li ove palete složiti jednu na drugu?
Do not put anything on this pallet.|Na to paleto ne dajajte ničesar.|Na ovu paletu ne stavljajte ništa.
Heavy pallets go to the front.|Težke palete gredo naprej.|Teške palete idu naprijed.
We load two pallets side by side.|Nakladamo dve paleti drugo ob drugi.|Tovarimo dvije palete jednu pored druge.
You have to secure the load.|Tovor morate zavarovati.|Morate osigurati teret.
Do you have enough straps?|Imate dovolj povezovalnih trakov?|Imate li dovoljno gurtni?
There is no more space.|Ni več prostora.|Nema više mjesta.
You can close the doors now.|Zdaj lahko zaprete vrata.|Sada možete zatvoriti vrata.`,
  g: { t: 'We will load|Naložili bomo|Tovarit ćemo',
    x: ['Za prihodnost dodamo will pred glagol, enako za vse osebe: We will load, he will wait. V govoru skrajšamo: I’ll, we’ll. Zanikanje je won’t, vprašanje pa Will you ...?',
        'Za budućnost dodajemo will ispred glagola, isto za sva lica: We will load, he will wait. U govoru skraćujemo: I’ll, we’ll. Negacija je won’t, a pitanje Will you ...?'],
    e: `We will start in ten minutes.|Začnemo čez deset minut.|Počinjemo za deset minuta.
I’ll help you.|Pomagal vam bom.|Pomoći ću vam.
It won’t fit.|Ne bo šlo noter.|Neće stati.
Will you load from the side?|Boste nakladali s strani?|Hoćete li tovariti sa strane?`,
    q: `We ___ start in ten minutes.|will|are|do|Začeli bomo čez deset minut.|Počet ćemo za deset minuta.
He will ___ at the ramp.|wait|waits|waiting|Čakal bo na rampi.|Čekat će na rampi.
This pallet ___ fit, it is too high.|won’t|will|isn’t|Ta paleta ne bo šla noter, previsoka je.|Ova paleta neće stati, previsoka je.
___ you load from the side?|Will|Are|Is|Boste nakladali s strani?|Hoćete li tovariti sa strane?
I ___ call you when we finish.|will|am|did|Poklical vas bom, ko končamo.|Pozvat ću vas kad završimo.
We will ___ the heavy pallets first.|load|loads|loading|Najprej bomo naložili težke palete.|Prvo ćemo natovariti teške palete.` },
  d: `How many pallets do I get?|Koliko palet dobim?|Koliko paleta dobijam?|Thirty-three. Do you have enough space?|Triintrideset. Imate dovolj prostora?|Trideset tri. Imate li dovoljno mjesta?
Yes, the trailer is empty.|Da, prikolica je prazna.|Da, prikolica je prazna.|Good. What do you want to load first?|Dobro. Kaj želite naložiti najprej?|Dobro. Šta želite prvo natovariti?
First Germany, then Austria. Austria is my first stop.|Najprej Nemčijo, potem Avstrijo. Avstrija je moja prva postaja.|Prvo Njemačku, pa Austriju. Austrija mi je prva stanica.|Okay, Germany goes to the front, Austria to the back.|V redu, Nemčija gre naprej, Avstrija zadaj.|U redu, Njemačka ide naprijed, Austrija pozadi.
Can you put this one on top?|Lahko to daste na vrh?|Možete li ovu staviti na vrh?|No, we cannot stack these pallets.|Ne, teh palet ne smemo zlagati.|Ne, ove palete ne smijemo slagati.
Are we finished?|Smo končali?|Jesmo li gotovi?|Yes. Please secure the load.|Da. Prosim, zavarujte tovor.|Da. Molim vas, osigurajte teret.` },

{ id: 106, line: 'work', t: 'Positions in the warehouse|Lokacije v skladišču|Pozicije u skladištu',
  w: `rack|regal|regal
shelf|polica|polica
location|lokacija|lokacija
aisle|prehod|prolaz
floor|tla|pod
tent|šotor|šator
outside|zunaj|vani
inside|notri|unutra
top|vrh|vrh
bottom|dno|dno
behind|za|iza
next to|zraven|pored`,
  p: `Where are the goods for this customer?|Kje je blago za tega kupca?|Gdje je roba za ovog kupca?
They are in rack five, second level.|V regalu pet, drugi nivo.|U regalu pet, drugi nivo.
Take the pallet to ramp two.|Peljite paleto na rampo dva.|Odvezite paletu na rampu dva.
Put it on the floor, not on the shelf.|Dajte jo na tla, ne na polico.|Stavite je na pod, ne na policu.
This location is full.|Ta lokacija je polna.|Ova lokacija je puna.
Move these pallets to another location.|Prestavite te palete na drugo lokacijo.|Premjestite ove palete na drugu lokaciju.
Some pallets are outside, in the tent.|Nekaj palet je zunaj, v šotoru.|Neke palete su vani, u šatoru.
The pallet is behind the rack.|Paleta je za regalom.|Paleta je iza regala.
Please scan the label.|Prosim, skenirajte nalepko.|Molim vas, skenirajte naljepnicu.
The label is on the other side.|Nalepka je na drugi strani.|Naljepnica je na drugoj strani.
Keep the aisle clear.|Prehod naj bo prost.|Prolaz mora biti slobodan.
I cannot find this pallet.|Te palete ne najdem.|Ne mogu naći ovu paletu.`,
  g: { t: 'In, on, next to, behind|Kje: in, on, next to, behind|Gdje: in, on, next to, behind',
    x: ['In je v nečem: in the tent. On je na površini: on the floor. Next to je zraven, behind za, in front of pred, between med dvema stvarema. Za premik uporabimo from (od) in to (do): from the rack to the ramp.',
        'In je u nečemu: in the tent. On je na površini: on the floor. Next to je pored, behind iza, in front of ispred, between između dvije stvari. Za pomjeranje koristimo from (od) i to (do): from the rack to the ramp.'],
    e: `The pallet is on the floor.|Paleta je na tleh.|Paleta je na podu.
The forklift is between two trucks.|Viličar je med dvema tovornjakoma.|Viljuškar je između dva kamiona.
Don’t stand behind the truck.|Ne stojte za tovornjakom.|Ne stojte iza kamiona.
Take it from the rack to the ramp.|Peljite jo od regala do rampe.|Odvezite je od regala do rampe.`,
    q: `The goods are ___ the tent.|in|on|to|Blago je v šotoru.|Roba je u šatoru.
Put the pallet ___ the floor.|on|between|from|Dajte paleto na tla.|Stavite paletu na pod.
The forklift is ___ two trucks.|between|on|to|Viličar je med dvema tovornjakoma.|Viljuškar je između dva kamiona.
Take the pallet from the rack ___ the ramp.|to|on|behind|Peljite paleto od regala do rampe.|Odvezite paletu od regala do rampe.
I can’t see it, it is ___ the truck.|behind|to|from|Ne vidim je, za tovornjakom je.|Ne vidim je, iza kamiona je.
Ramp four is ___ to ramp three.|next|between|behind|Rampa štiri je zraven rampe tri.|Rampa četiri je pored rampe tri.` },
  d: `Where are my goods?|Kje je moje blago?|Gdje je moja roba?|In rack five, we are bringing them now.|V regalu pet, zdaj ga vozimo.|U regalu pet, sada je dovozimo.
Are these pallets for me too?|So tudi te palete zame?|Jesu li i ove palete za mene?|No, those are for another customer.|Ne, tiste so za drugega kupca.|Ne, one su za drugog kupca.
Can I go into the warehouse?|Lahko grem v skladišče?|Mogu li ući u skladište?|No, please wait at the ramp.|Ne, prosim, počakajte na rampi.|Ne, molim vas, sačekajte na rampi.
You said twenty pallets. I see eighteen.|Rekli ste dvajset palet. Vidim jih osemnajst.|Rekli ste dvadeset paleta. Ja vidim osamnaest.|Two more are outside, in the tent.|Še dve sta zunaj, v šotoru.|Još dvije su vani, u šatoru.
Where is the label?|Kje je nalepka?|Gdje je naljepnica?|On the other side of the pallet.|Na drugi strani palete.|Na drugoj strani palete.` },

{ id: 107, line: 'work', t: 'Papers and damage|Papirji in poškodbe|Papiri i oštećenja',
  w: `delivery note|dobavnica|otpremnica
waybill|tovorni list|tovarni list
signature|podpis|potpis
sign|podpisati|potpisati
stamp|žig|pečat
copy|kopija|kopija
damaged|poškodovan|oštećen
broken|zlomljen|slomljen
wet|moker|mokar
missing|manjka|nedostaje
photo|slika|slika
seal|plomba|plomba`,
  p: `Please sign here.|Podpišite tukaj, prosim.|Potpišite ovdje, molim.
Write your name and licence plate here.|Tukaj napišite ime in registrsko številko.|Ovdje napišite ime i broj tablice.
This copy is for you.|Ta kopija je za vas.|Ova kopija je za vas.
I need a stamp on the waybill.|Na tovornem listu potrebujem žig.|Treba mi pečat na tovarnom listu.
This pallet is damaged.|Ta paleta je poškodovana.|Ova paleta je oštećena.
The box is wet and broken.|Škatla je mokra in zlomljena.|Kutija je mokra i slomljena.
I have to take a photo.|Moram narediti sliko.|Moram napraviti sliku.
We always take photos of the load.|Tovor vedno fotografiramo.|Teret uvijek slikamo.
I will write it on the waybill.|To bom napisal na tovorni list.|To ću napisati na tovarni list.
We cannot accept this pallet.|Te palete ne moremo prevzeti.|Ovu paletu ne možemo primiti.
One pallet is missing.|Ena paleta manjka.|Jedna paleta nedostaje.
Who is responsible for the damage?|Kdo je odgovoren za škodo?|Ko je odgovoran za štetu?`,
  g: { t: 'What happened?|Kaj se je zgodilo?|Šta se desilo?',
    x: ['Stanje povemo z is ali are: The box is damaged. Če je bilo že prej, uporabimo was ali were: It was damaged before. Vprašanje o preteklosti naredimo z did in osnovnim glagolom: Did you see it?',
        'Stanje kažemo sa is ili are: The box is damaged. Ako je bilo ranije, koristimo was ili were: It was damaged before. Pitanje o prošlosti pravimo sa did i osnovnim glagolom: Did you see it?'],
    e: `The pallet is damaged.|Paleta je poškodovana.|Paleta je oštećena.
It was damaged before unloading.|Poškodovana je bila pred razkladom.|Bila je oštećena prije istovara.
Two boxes were wet.|Dve škatli sta bili mokri.|Dvije kutije su bile mokre.
Did you take a photo?|Ste naredili sliko?|Jeste li napravili sliku?`,
    q: `Look, this box ___ damaged.|is|are|were|Poglejte, ta škatla je poškodovana.|Pogledajte, ova kutija je oštećena.
It ___ damaged before unloading.|was|were|are|Poškodovana je bila že pred razkladom.|Bila je oštećena još prije istovara.
Two pallets ___ missing yesterday.|were|was|is|Včeraj sta manjkali dve paleti.|Jučer su nedostajale dvije palete.
Did you ___ the waybill?|sign|signed|signing|Ste podpisali tovorni list?|Jeste li potpisali tovarni list?
___ you take a photo of the damage?|Did|Was|Were|Ste fotografirali škodo?|Jeste li slikali štetu?
I ___ see the damage before.|didn’t|wasn’t|not|Škode prej nisem videl.|Štetu ranije nisam vidio.` },
  d: `Where do I sign?|Kje podpišem?|Gdje potpisujem?|Here, and write your licence plate, please.|Tukaj, in napišite registrsko številko, prosim.|Ovdje, i napišite broj tablice, molim.
Is there a problem with this pallet?|Je s to paleto kaj narobe?|Ima li problem s ovom paletom?|Yes, it is damaged. I have to take a photo.|Da, poškodovana je. Moram narediti sliko.|Da, oštećena je. Moram napraviti sliku.
It was not me. It was like this before.|Nisem bil jaz. Takšna je bila že prej.|Nisam ja. Ovakva je bila i prije.|I understand. I will write it on the waybill.|Razumem. To bom napisal na tovorni list.|Razumijem. To ću napisati na tovarni list.
Which copy is mine?|Katera kopija je moja?|Koja kopija je moja?|This one. The other copy is for us.|Ta. Druga kopija je za nas.|Ova. Druga kopija je za nas.
Do I need a stamp too?|Potrebujem tudi žig?|Treba li mi i pečat?|Yes, you get it at reception.|Da, dobite ga v prijavnici.|Da, dobit ćete ga na prijavnici.` },

{ id: 108, line: 'work', t: 'Safety and problems|Varnost in težave|Sigurnost i problemi',
  w: `safety vest|varnostni brezrokavnik|sigurnosni prsluk
safety shoes|varnostni čevlji|zaštitne cipele
helmet|čelada|kaciga
danger|nevarnost|opasnost
careful|previden|oprezan
accident|nesreča|nesreća
delay|zamuda|kašnjenje
problem|težava|problem
wrong|napačen|pogrešan
call|poklicati|nazvati
phone number|telefonska številka|broj telefona
understand|razumeti|razumjeti`,
  p: `You must wear a safety vest.|Nositi morate varnostni brezrokavnik.|Morate nositi sigurnosni prsluk.
Watch out for the forklift!|Pazite na viličarja!|Pazite na viljuškar!
Do not stand behind the truck.|Ne stojte za tovornjakom.|Ne stojte iza kamiona.
Please stay behind the yellow line.|Prosim, ostanite za rumeno črto.|Molim vas, ostanite iza žute linije.
Smoking is not allowed here.|Tukaj ni dovoljeno kaditi.|Ovdje nije dozvoljeno pušiti.
We have a small problem.|Imamo majhno težavo.|Imamo mali problem.
This is the wrong truck.|To je napačen tovornjak.|Ovo je pogrešan kamion.
I have to call the office.|Poklicati moram pisarno.|Moram nazvati kancelariju.
Please call your boss.|Prosim, pokličite svojega šefa.|Molim vas, nazovite svog šefa.
I do not understand. Please speak slowly.|Ne razumem. Prosim, govorite počasi.|Ne razumijem. Molim vas, govorite polako.
Can you write it down, please?|Lahko to napišete, prosim?|Možete li to napisati, molim?
Have a safe trip!|Srečno pot!|Sretan put!`,
  g: { t: 'Must, must not|Morati, ne smeti|Morati, ne smjeti',
    x: ['Must je močnejši od have to in ga uporabimo za pravila: You must wear a vest. Must not (mustn’t) je stroga prepoved. Should je nasvet: You should wait inside. Za vsemi tremi stoji glagol brez to in brez -s.',
        'Must je jači od have to i koristimo ga za pravila: You must wear a vest. Must not (mustn’t) je stroga zabrana. Should je savjet: You should wait inside. Iza sva tri stoji glagol bez to i bez -s.'],
    e: `You must stop here.|Tukaj morate ustaviti.|Ovdje morate stati.
You mustn’t smoke here.|Tukaj ne smete kaditi.|Ovdje ne smijete pušiti.
You should call your boss.|Morali bi poklicati svojega šefa.|Trebali biste nazvati svog šefa.
He must wear safety shoes.|Nositi mora varnostne čevlje.|Mora nositi zaštitne cipele.`,
    q: `You ___ wear a safety vest, it is the rule.|must|mustn’t|musts|Nositi morate varnostni brezrokavnik, tako je pravilo.|Morate nositi sigurnosni prsluk, takvo je pravilo.
You ___ smoke here, it is dangerous.|mustn’t|must|should|Tukaj ne smete kaditi, nevarno je.|Ovdje ne smijete pušiti, opasno je.
He must ___ safety shoes.|wear|wears|to wear|Nositi mora varnostne čevlje.|Mora nositi zaštitne cipele.
It is cold. You ___ wait inside.|should|shouldn’t|mustn’t|Mraz je. Bolje, da počakate notri.|Hladno je. Bolje da sačekate unutra.
You ___ stand behind the truck when it reverses.|mustn’t|must|should|Ne smete stati za tovornjakom, ko vozi vzvratno.|Ne smijete stajati iza kamiona kad vozi unazad.
You should ___ the office.|call|calls|to call|Morali bi poklicati pisarno.|Trebali biste nazvati kancelariju.` },
  d: `Can I come to the ramp?|Lahko pridem na rampo?|Mogu li doći na rampu?|Yes, but you must wear a safety vest.|Da, ampak nositi morate varnostni brezrokavnik.|Da, ali morate nositi sigurnosni prsluk.
Can I smoke here?|Lahko tukaj kadim?|Mogu li ovdje pušiti?|No, only outside, near the gate.|Ne, samo zunaj, pri vhodu.|Ne, samo vani, kod kapije.
Why are we not loading?|Zakaj ne nakladamo?|Zašto ne tovarimo?|There is a small delay. One pallet is not ready.|Majhna zamuda je. Ena paleta ni pripravljena.|Malo kasnimo. Jedna paleta nije spremna.
My papers have a different address.|Na mojih papirjih je drug naslov.|Na mojim papirima je druga adresa.|One moment, I have to call the office.|Trenutek, poklicati moram pisarno.|Trenutak, moram nazvati kancelariju.
Okay, everything is done. Goodbye!|V redu, vse je urejeno. Nasvidenje!|U redu, sve je gotovo. Doviđenja!|Goodbye, and have a safe trip!|Nasvidenje in srečno pot!|Doviđenja i sretan put!` }
);

// Wrong answers for each conversation line, hand-picked so that only one answer makes sense.
// Written as unit.line of the answer to borrow (lines count from 0), two per question.
const WRONG = {
  101: ['106.4 107.3', '102.3 103.1', '102.0 105.4', '103.0 107.0', '102.3 106.4'],
  102: ['107.3 106.4', '102.0 105.0', '103.4 107.3', '102.0 105.3', '106.4 107.3'],
  103: ['102.0 105.3', '107.3 102.3', '102.0 108.4', '106.4 102.0', '107.3 102.3'],
  104: ['108.4 107.3', '102.3 108.1', '107.4 108.1', '102.0 103.0', '103.0 107.3'],
  105: ['102.3 106.4', '106.4 107.3', '102.0 108.1', '102.0 107.3', '103.0 106.4'],
  106: ['102.0 107.3', '102.0 103.0', '102.0 107.3', '102.3 103.0', '102.0 108.4'],
  107: ['102.0 105.3', '103.0 102.3', '103.0 102.3', '102.0 103.0', '102.0 105.3'],
  108: ['106.4 107.3', '102.0 107.3', '107.3 102.3', '102.0 108.1', '103.0 106.4']
};
