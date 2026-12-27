/* =====================================================
   EDIT HERE. Everything on the site comes from CONFIG.
   Folders next to index.html:
     photos/lock.jpg (picture on the passcode screen)
     photos/hero.jpg, photos/receipt.jpg (the big receipt photo)
     photos/receipt/1.jpg ... 15.jpg (the 15 small receipt photos)
     photos/film/1.jpg ... (for the rolling film strips)
     photos/jan/1.jpg ... photos/dec/10.jpg
     songs/yourfile.mp3
   ===================================================== */
const CONFIG = {
  lock: {   // the passcode screen. Digits only. Pressing * clears, # deletes one
    code: "0616",
    title: "Enter a passcode",
    hint: "You know the date ;)",
    photo: "./Photos/lock.jpg",   // Cinnamoroll. Must match the real file name exactly
    wrong: "Not quite, try again",
    right: "Yayyy, it's you!!"
  },
  hero: {
    photo: "./Photos/hero.jpg",
    title: "What a year !",
    text: "You are my greatest plot twist that I never saw coming. Thank you for understanding and loving me. Excited nakoo 2027 loveeeee. LESSSSGOOOOOOO",
    cue: "2026 recap baby",
    since: "2026-03-14",     // the day you started talking (year-month-day)
    sinceText: "days since we started talking",
    song: "hero.mp3",          // file inside songs/
    songTitle: "On My Soul",    // text shown next to the record
    filmCount: 11   // photos/film/1.jpg ... 11.jpg, they loop forever
  },
  calendarTitle: "2026, month by month",
  legend: [  // text shown under the calendar. Change the words to whatever each color means
    { color: "#4a7fb8", label: "Our Meets" },
    { color: "#c2576a", label: "Kilig moments" },
    { color: "#8a74bd", label: "K&K " }
  ],
  marks: {  // format "month-day". Add or remove dates freely.
    blue:   ["4-29","5-9","5-13","5-14","5-19","5-21","6-1","6-3","6-5","6-18","6-29","7-1","7-2","7-18","6-20","7-25","8-12","8-21","8-22","9-1","9-6","9-21","9-25","9-29","10-1","10-2","10-5","10-7",
          "10-9","10-20","10-23","10-28","11-3","11-6","11-10","11-17","11-18","11-21","11-23","11-27","12-8","12-14","12-5","12-15"
    ],
    red:    ["3-14","3-15","3-21","4-9","4-27","5-6","5-11","6-12","6-16","6-25","7-4","7-14","7-24","7-28","7-31","8-10","8-25","9-10","9-16","10-3","10-25","11-1","12-1","12-18","12-21","12-25"],
    purple: ["7-16","8-16","10-16","11-16","12-16"],
    purpleEvery: [12, 30]   // purple on these days in EVERY month. Red/blue dates above win if they overlap
  },
  photoExt: ".jpg",          // change to ".png" if your photos are png
  months: [
    // song = mp3 file name inside songs/. songTitle = text shown on the page.
    // photos = how many photos (6 to 10). Name them 1.jpg, 2.jpg, ... in photos/<jan>/
    { song: "january.mp3",   songTitle: "From the start", photos: 10, letter: [
      
      "Hellow po misaki koo Hehehe surry po ghinost kita pero pero andito nagbabalik n ang paborito mong subject leader diba diba huhuhu. also pala thank you po sa kape bebeko ay di papala hahaha. Wala e di kita mahanap ng school fair nakikita lang kita sa vikings tas sabay uwi hmp naparabang di sl no pero sayang dikita masalubong pic tayo photobooth shanaaaa pero pero pahabol pa tignan mo kase inantay ako ng misaki ko sa ministore oh oh nakarandam na hinahanap sia ni keng for pics diba ayan huhuhhahaha.Tas ayon yli sia naka pink hahahaha cute nia sa pink tingin ko bagay sakanya light colors pero yung pfp nia sa fb yung maroon red na sweater or zip bayon safe sakanya re.", 
      
      "Puwede pala ako mag padre kaso sa muka ko imposibleng mangyari hahahah ayon tas tas wala ako magawa sa pagiging Fr. Nolan nayan ikot tayoooo hanapin siaaa ayun andon sia pics ayannnnn ay eto ananamn sia observe ko nga hahaha pinapaalis ako. Oh yan ule sia sa ccfo taina neto ni ong porket sem 1 mo sia tc close mo ah daldal kalang imma listen well collect data naren. Wala diko kaya nakikiepal talaga ako nakikisawsaw papansin si keng kaso feel ko obvious e hahaha makitig panaman tenga ni khent hahaha. .", 
      
      "Birthday kooooo naantay ko sia batiin ako e wala kinalimutan nia boooo boooo tas kausap ko pa sia mismo sa birthday ko na bat nilibre nia si khent kanina tas sinend ni khent 3 things why I love misaki tas bati wala   Like January 31 duc in altum namin buti nakita ko sia non bad mood ako non e ganto ako oh uy ayon siaaaa pic eto di nako nahihiya like diko na need pasama kay carla big boi na ayon pic tas di ako binati ha ha ha"
    ] },

    
    { song: "february.mp3",  songTitle: "Valentina", photos: 10, letter: [
      
      "Hi po hehe Okay February letsgooo which teachers day I got the goods and yung iba pa ay galing kay mama im not very know women things but she looks like very women like makeups hygiene and tali isalpak ko nalang lahat sa paper bag hahaha lichi to si carla kala mo diko alam like chat pa sia na uy kenggg nag eexpect pala sia hahaha ummm ginagawan ko na sia flowers sa coding hahahahah ayon then bigay nanamin sia need ko kasama si carla oara di weird na ako lang mag isa baka issue agad sa pogi kong ito at sa reputation ko na babaero na hindi naman talaga totoo ayon bigay namin yehyyyy.",
      
      "AYon pic kami BEH BEH BEH hinawakan de de she hold my arms grabe huhu ako nato hehehe attract nako nyan kinis ng mokaa nia hahaha I hope she appreciates it at sinabi ko naren yung link hehehehe. Ayan na honors green ako Keng nato haup ay wiat ayonnn sia photographer sia today pic moko qko ako ako tas tayo yeah hahaha mukang pagod sia di nia pinapansin mga papansin ko dedma hahaha pero panalo paren ako honors green then pic sakanya oh oh also very much active nako as her sl like outcast k na si carla di nga lang umaattend sa mga online meeting nia and nakakausap ko na sia nagiging ka close ko na siaaaaa lesgoooo hehehe"



    ] },


    { song: "march.mp3",     songTitle: "I wanna be yours", photos: 10, letter: [
    
    "Hi po baby? Aso mo si keng? Whaaat may jowa pala sia taina mo carla bat ngaun lang pero what what what hmmmmm doesn’t matter that’s hust mean n aarangkada nako well di naman ako nagpapasindak nung may jowa pala sia past months pero keng keng yung ano mo standard mo beh ihh I want her patayin ko nalang yung jowa pag nakuha ko sia. What da hell what do you mean na kisses ko huh kisses ba as in kisses? “Noo choco kisses” hahaha kala ko ibang kisses willing ko nang tanggapin eh hahaha. Angas nay pa choco kisses pa sia ang funny is same kami ng thought ni carla na kisses at in kiss haaha. Then last day intrams rin nila later ayon chempo aa labas and may digi cam si clongsmay pic nanaman akoooo lesgooo. safe naba last day naren baka diko narin macontact si ms after like hanggang sl lang ako ambilis hahahah okay sigi. Then sa pic I threw my shot na hakbayan sia hahahaha di nga hakbay sa shoulders yon sa neck pa hahaha kabado siaa malala hahahaha ayoko kqse ma uncomfy sia im bery careful sa mga actions ko kase diba yes mabait sia approachable at pinapalagpas ung student and wag naman sana naten abusuhin kabaitan diba diba. Di papala kausap ko sia ah kausap ko sia ah hahahaha ayon intrams namen vball kausap ko sia about sa research congress then sia lang kausap ko for the night puyat payan sia. ",
    
     " Then nilibre nia ako mg pickup then she gifted me 2 perfumes and a shirt kilig yan sia malala. Nahulaan ko birthday nia May 12 2000 10:00 perfect being malala so ayun aso nia ako sakanya lang sumusunod hahahha. Im having fun niw my world revolves around her na makakausap ko lang sia on night time and mabilisang usap pa but now may good morning pa may goodnight pa kaso ang goodnight pang madaling araw hahahaha damn tas ayon open sia kwento sia sa experience nia like topic pa gano ka wild amp lala. Tas I mean nagseselos ako na nauunahan ako tas ginawa nia sa iba pero fck it hahahah we have same insanity kala mo innosente amp I need to brush that image of her on my mind and know her and understand the her not misaki nor aki but kate. Yeah tas nahuli ni rhian nung nagtagaytay kami na ka chat ko sia hahahaha. And yung mineet nia si joni sa san juan oara uminom then iniwan sia mag isa, tas ninibago sia na high cortisol ako nag wworry sakanya."


    ] },


    { song: "april.mp3",     songTitle: "Who Knows", photos: 3, letter: [
      
      "Baby Iwabyuuu po aso to baby? Damn this just got deeper I touch deep within her, our chemistry is giving a lebron and wade , jordan pippen or klay and steph im really getting closer to her. And our laughs inside jokes normal random conversations I enjoyed it bit by bit I get to know her more and unde her and what are my intentions are to make her feel loved and appreciated thats all and I enjoy her. Like mas marunong pa mag iloveyou ang baby no kesa saken no ayon napa ilove you tuloy ako anlandiiii tas nag iloveyoutoo rin naman sia haup pakilig yan hahahah. Then she open up na attached na sia saken she’s I think falling for me she opened up. I panic hahaha like gagu dinga totoo ba im stressing out and couldn’t believe it..", 
      
      "I did it my way kengs way ayon. On the day sa photoshoot ko april 9 secret secret si keng tas sia sige okay nvm upset sia lam ko kasi buong araw non diko sia ma chat natulog lang sia magdamag hahahaha. Then it just go way deeper and real. We fall, we missed each other, we want to see each other, we say ily to each other, we say good mornings good nights, say all sweet words to each other, lastly promises and affirmations like meet da parents agadch. April 27 we crossed paths and berlin was born. What inside of my mind is the wall of st and tc is about to break, Im about to see her not as tc or friend but lover who yearns for her, what will she look like paano ba kami mag iinteract, anyway i want to see her. ",

      "I saw her going upstairs sa berlin I can’t describe how excited am I but she appears in front of me before I knew it. My body moves before I could think, I hugged her she was Suprised she didn’t expect that scenario but I hug her so tight that we lose balance and about to fall yeah we fell and talk just like on our chats and she’s about to go I pull her press to the wall and kiss her. Damn that was smooth don romantico. And 29 we jog kase seselos ako kay ong pero same time I want spend time with her so dumb of me na takbo takbo pa sia pero yeah, Rome was born is peacefully and scenery is like heavens hahaha lalandi kikiss while yung misa naka speaker tas nilakas para saten hahaha  I fallen for her, baby."
    ] },


    { song: "may.mp3",       songTitle: "K", photos: 1, letter: [
     
     "We searching for many reasons and ways to meet. Paris happened this is the first and most intimate we have been. We are insane that we really did it to the sacred home of God itself. We hide on the chairs and devil did its thing. Thats one of the significant meets we have I remember that moment with Earth scent that describes and vibe of that day. Cafe Uno where we used clark as a outsider just for us to meet, its quite successful hahaha. You can’t handle my stare hahaha it was fun to watch it tho cuz you’re cute when panicking. Then a day before ur birthday May 11 we meet like nag walking lang tayo sa juan luna and nag landian sa loob ng 7/11 hehehe we talk and cherish the little minutes we have, I feel na happy kasi sinusulit ko ang bawat oras na kasama kita. I think this time dikapa sure talaga saken or you're testing the waters and I still havent done anthing yet na para makuha kita ng buong buo. Ayon I enjoyed out talk  then wala ka masakyan I did ano while hatid ka sa hochi sisigaw si Ingattt BABYYYY , BABYYYYY, BABYYYYY hahaha hiya sia hahaha book sia sa hochi then I go home. kasoooo wala sia mabook and papasundo sia kay momi and and she! she! SHE! asked meeee broo preee dudeee she ask mee to samahan sia mag intay sa mj hanggang masundo sia ni mommmy hhehehehe edi ako ligo then suot ako sando to flex hehehe kaso sa mj I think andon ex nia hmmm connect parin ba sila feel ko oo e, pero I have to be unbothered and focus on the right thing which is her.",

     " then ayon this is 2nd meet or we meet twice in a day, what a joyful day huhuhu then while waiting kay mommy we talked hold hands. mommy arrived ayon I introduced me then nia then hehehe kilig hahaha then I called her 'baby' sa harap ng nanay nia huhuh being keng is being keng huhh then I kiss her a ingat goodbye kiss with whisper whisper technique.  Then they go hehehe what a time, we talked our day and waited her birthday to come. This day is what I earned from the first day I talked to you March 14. Its a bery fun day and its my baby's birthday. then the next day at 13 we meet again Paris happened we kissed so hard dont we? and kissed again another day then we kissed with fresh candy at your mouth hehehe. but Paris 2 kiss sila tas umakyat si guard to check nahuli na nakayakap and kissing french hahahha lala. She already come back sa work neto and sa dunkin kami may hiwa ako sa kamay dunkin is our love story place hahhaha. Then we missed wach other and try another risk Berlin2 where I go sa hochi mismo and panggap may bibilin or babayaran but asa berlin us hugs and kisses. May is a fun month where we meet for a short time and cherish it. Ay oo loko si ynah kase pinakita mo sakanya pic kong mug shot hahaha inannounce sa buong bahay hahahaha pogi ako hehehe matik talafa talaga hehehe. Here ren na add nia ako sa main nia kate hehehe landii also mawawala na pala ang berlin namin dahil sa litching paascu nayan. Yung kate nia is pang work nia kami maguusap  hehehe landii also mawawala parin haup hahaha.",

     "Also pala nag pa removed sia implant nia dito alam mo keng yeah medj ano tayo sa implant nia lam mo nayon bro dude nigga hahaha yk what hits us there and okay lang yan haaha gusto mo sia e and handa ka ah u need sa tabi nia sa worse nia may epeks rin yang implant nayan sakanya sa body and hormones nia. Alam ko naman na di tayo ganon its just alam mo hahaha pero mababalik naman nia yon and mas better since alagang keng na sia diba diba hahaha wag mo nang isipin yon lason yon pre hahaha lets enjoy and focus sa positive krames. Sure naba tayo krames? Matthew? Lazarte? Mabag? Keng? I miss her so much hahaha badtrip, may 5 yes,badtrip ako sa bahay tas miss ko lang sia, baga want ko presence nia pumunta ako sa wagas court andon si clark. Then that is the last time na nag vape ako. Im down so bad that day miss ko sia sabi ko na what if puntahan kita she said no and I understand naman rin kase magulo nga and worried sia na madamay ako, its just my stubbornness na want ko kaya badtrip shitty day yung araw nayon feel ko ang liit ko and baba ng tingin ko sarili ko. Ayan mahirap e yung sarili mo na mismo yung kakampi sakanila na dimo malaman. Tas may demonyo pa na pilit ng pilit mag vape sa tabi ko that time. Thats the last, matigas nako dinako papasindak that just so fucking shit day. And that day onwards I completely stopped. I retired young para sa baby ko haup.also the month she gives me pestoooo her cooking hehehe. I hope next month is better and its interesting cause start na ng classes."

    ] },


    { song: "june.mp3",      songTitle: "Ria", photos: 12, letter: [
      
      "We started this month in a very flashy way, on the first day of june We already meet and 5 uwi mo non I wander around since nakatulog ka then we meet I have discovered Lisbon on the fire exit on the top floor hahahah we wild asf on there that is the first time na mahawakan ko ang boobies nia damn its big theyre big damn and I suck at them hehehe we kiss passionately then hinatid ko sia ulet in a flashly way keng who always being unique and different hahaha. then after a day we meet again june 3 aat gate 4 landi walking then hatid sia sakayan ng etrike the higlight of this meet is pagka sakay and alis for about 2 meters nakasalubong ko si sir neil hahahha every meet naten so far love is different like there are many twist and pasabog hahaha. then 2 days june 5 we meet again lesgooooo  we tried again Lisbon kaso may nag snitch but but we find our way sa parking lot then kiss don tayo nag kiss and dumaan na tiga watson na babae while we kissing hahhahahaa tas sa gym tayo nag kiss ule lala naten. Based sa paguusap naten u have experience sa public kis sa likod ng truck fuck that selos ako non I have to set standard high and fuck who is that the one you kissed huh huh sino sino sino ex mo ba huh huh baka iba pa iba no no hays, i know i know walapa pero selos ako e taina di mo bako kayang intayin lala mo naman hays. anyways ayon kissed tayo malala then we talked all night long all week Im miss her keng huuhuhu. Pupunta sia laguna pinapapu ni daddy and yeah speaking of her daddy yeah need ko rin sia ligawan HR panamn ren yon lala. and before sia pumuntang laguna she wants a date , watch a movie and I make it happen. We watched sa SM manila we decided na obsession quite a movie of be careful what u wish for and very interesting plot and shit I enjoyed it kaso unfortunately na I have to go na and di namin natapos like 10 mins nalang natitira, Im sorry babyyyy Im sure next time we can finish it. also we kiss landi sa cine as usual we take pics and had the time together walking smiling hehehe I want to replay it many times. tapos lala binigyan pako ng pera like 2h to buy something kay mama hahahaha what da hell  hahaha sino gagawa pa saken neto hahahaha i love her super.", 
      
      "and laguna  andon si dadi and tita eunice nia ayon talk and have our fun conversations. that is some of pivotal moments of this month but the best is yet to come. June 16, may pasok naren ako and pasok naren sia , but sabi ko want  ko sia makita and I asked her sa ugbo since di pa sia nakakapunta ron and crave ren sia ng enoki hehehe. ayon after class I used jacob as bait tas puntang juan luna para sunduin sia then sabay kami puntang ugbo. We arrived na doon and fortunately wala mashado tao. First we bought enoki as kua tindero grilled it we watched it tas need naten isa pa we roamed around then buy drinks fruit drinks we are, I pocked lemon and you pick mangoo yeah. We also bought a potato with butter inside it its big. We had a great time talks laughs then its quiet and peaceful we are on out own world, I decided to confess and ask if she will accept to be mine. I planned to be at the rome i ask but I figured to ask it to this day I want to let go of her no more. I ask my speech aint no perfect paulit ulit, andaming take, midway she says yes na yes na nga ou na oo na  shut up lemme finish then I finish, it might not the best nor the normal nor perfect speech and delivery but maybe the imperfections made it more better and memorable tanong mo pa si kuyang nakabantay ron im sure di nia limot yan Kalandian naten yan hahahaha. Its officially us 06-16-26 andaming 6 hahaha, I am very happy and proud of this. Hinatid ko sia panay kiss di makaalis yung tricycle driver hahaha want ko pa sumama sakanya at tabihan siyang matulog for it is a bery special day for us when I asked and doing all the speech bruno is singing softly at the background I decided that is our theme song and the meaning of this relationship of ours. A day after the special day it followed by interesting and eventful days hehehe. June 18 I rushed to dunkin to spend time with her talk laughs and importantly presence. Syempre after a tiring day want mo makasama, makita bebemo diba so I must deliver that sakanya kasi nga di naman ako yung napapayagan and madaling makalabas, I need no its my responsibility na gumawa ng paraan or a wat to get to her side when she needs me. ",

      "Ayun andon kami for an hour then hatid ko sia pauwi pero walang masakyan yeah. Ang ingay ng paligid alam mo yung kanta ng cup of joe na tingin hahaha yeah that day this is the song for me ah for me hahaha ewan ko its just ang ingay ng paligid love non diba tas ako focus oang sayo, sa ngiti mo sa mga mata mo sa kamay mo kaya dikita mabitawan. So nag angkas nalang you I booked you then while waiting may nakakitang st saten which sabi mo si leilei hahahaha well thats fun. This is I think simula na ng challenge ng every meet naten is kung may makakasalubong tayo na may risk malaman or delikado na malaman nila hahahaha.  This is also the day na nalaman ni yna about us my age na kuya lang nia pala a year older than her yung jowa ng ateh nia hahahhaha.What comes next is one of my most kilig shit. June 20 is where Saturday galing sia from art class nia from binondo and meet kamo kami sa lct lucky. Then ayon she wears white blouse and blue idont know all I can say she looks wonderful the white and blue fits her perfectly. I liked that fit, then we meet at our became spot at the food court at the left end. Andon kani usap then she bring something out of her bag its a envelope anlaki its shining blue innit rainbow inside it was a letter. That thing alone burst out my heart with loved and excitement. Curious and excited and appreciate those are the main words that could describe what Im feeling at that moment. I opened up its a big ahh letter hahaha and its a museum letter. I always saw sa reels yon. Its big hehehe first I lay it out all the painting sa museum its our own moments from rome cinema and the painting the kiss its a meaningful piece and the layout is berlin so many symbolic meanings related to us hahaha. Ayon may video yon Habang Binabasa ko Im sure kitang kita ma kilig ako entire time sa letter its her first letter saken kaya yeah that letter means I am the one sakanya na I felt what she’s trying to convey, and Im assured and happy na narandaman nia want ko iparandam sakanya na kamahal mahal sia and inaappreciate ko sia like she feel appreciated and seen heard loved. Hehehe I love her cute nia entire time. Yeah Im grateful yo have her. Then ayun there so much time we roamed around and napunta sa taas where meron palang musuem don sa lct then we enter nakita ko up id nia hahaha. Then ayon mostly ginawa namin don is landian no doubt and smell some herbs and we have make memories together yung stamp on that place and mostly landian kisses hahaha.",

      "And  2 days after June 22, I give her letters naman pambawi and also appreciation naren extra love ba. I gave her pads, letters and chocobaby. Then we go sa dakasi landian soo much we landi landi and laughs and quality time but yeah shes so tired and thinking something deep within. Not all beautiful and sweet moments stay forever it test us with all challenges and problems to proved that its us til the end or even after the trials. Ayun there are rising problems nga which is yung kay crisha bayon at saken. Which is yeah shit is shit keng. I hurt her diko na pahahabain pa pero alam mo eversince this is our first time na honestly is way rin pala like okay lang palang maging honest no, nakakaginhawa pinarandam nia satin krames na mas okay maging honest kesa mag lie ka wala na hindi na uunlad puro nalang lie keng di naba tayo nag sasawa nyan sa 5 years haahaha. We really agree na no contact and ayusin ko muna sa side ko and inaya ko sia na mag meet sa winters which is yung most recommended saken ng mga pinsan ko hahaha. I am super nervous and as time goes im expecting na ma accept kona na stop and will be the end of it, I think no we think she can’t wait krames kase nga in our age gap and our needs. But yeah winters happened we still together. I admire her body but you know for me its not sex or what its love make love i dislike term sex kase it sounds na sex lang hollow feeling i dont like it at all mapatay pa kita or mandiri ako ng sobra hahaha. Make love, all that happened sa winters I treat it sacred and big deal. That moment you gave me ur trust, vulnerability, comfort and love. Ayon then she accepts me and understands me. Well make inopen up rin sia Im still processing it medj mabigat ren yon it raises some questions and lumindol yung standard or something ko whatever krames our love is bigger and that isnt the present. June 29 our last meet for the month I used zane to cover up my leave sabi ko date kami then yeah it went mostly well and we sa dakasi again. Usual landi and talks naman but there is just a moment na naging transparent and honest sia is sinabi nia na pumunta ex nia sakanya sa apartment nakainom and begs her ayun then listening clearly and at some point I asked her na kung minahal nia ba talaga sia she answers a loud and clear yes that alone is enough she sounded very sure and shit but yeah I have to understand more and deeply na wala pa ako sa past nia and may buhay rin sia before me.",

      "It kinda hurts diba keng ikaw panaman keng emotional ka hahaha tagos sayo yan teh ayan tayo pre wag tayo mag expect ng mataas lalo pag ikaw keng you value everything experience and etc you keep it logical and rational cause that is what the right thing and tama naman talaga in the end is on you and ur emotion. Tagos HAHAHAHAHHA si krames at matthew to pinag tatawanan si keng HAHAHAHHA we just won sa bet sa shit namin na hypothesis namin na ganon like diba?? Titiisin ba nia yang 6yrs at ugali non kung di nia mahal hauhaahha feel ko hahaunting sia nyan well kaming dalawa accepted nanamin na ganon yung past nia well kaunti ??? Still processing palang pero wala rin naman ako magagawa ayon. This month is a roller coaster andaming risk na itinaya and nanalo at natalo well it serve at the song ria. Feel ko may kasunod pato some events ay dipa tapos this month pero it will continue and sana ma solve na sa july. July help hahaha"
    ] },


    { song: "july.mp3",      songTitle: "UNDERSTAND", photos: 16, letter: [
      
      "July 1 lesgoooo start a flashy way yeah since ano nga winters kami ulet kami. So after class plan namin baga wait ko sia punta ako 711 sunod naman si jacob tas isa bumili ako durex featherlight as kapal sia and lubricated naman yeah balak ko rin bumili lubri kaso di na need kasi kiss palang basa na sia. Then yeah kita ni jacob abe haup to titira kananaman ayon then wait ako sa labas non then sakay kami ayob punta kami winters. We hug each other talaga kase its a tiring day ren then we make love una raw pa tas uy may condom pala ako. Edi nilagay ko then we good ayon then after some time we got too hard ayun warak yung condom hehehe mind y thats 3 lvl thick hahaha. So we good ayon then back sa raw haha and it was her ovulation hahaha lala. The next day july 2 its a proper date actually. We go sa Sm lazaro first muna we eat sa food court then roamed as we roam rinig namin song namin ria. Then hahaha tawa kami then our first ever photobooth lesgoo. We got two photobooth agad we enjoy and we happy. Tas pauwi dumaan muna kami simbahan espirito santo then we pray after palabas inaaya ko sia make out sa ano to recreate paris. Onw pritil kami to see sa puregold pero nag landian lng talaga purpose hahaha. Then hinatid ko sya sakayan. Then we meet again sa lct bumili me ng pt non then sira di nagana tas di kami satisfied dami pang oras so I suggest n mag winters kami like I math I calculate both our money to make it come tru. But the highlight is she is giving me blow then she did something a switch a flip damn 4 rounds all short im so dam sensitive. What a plan what a great day galing haup na araw nayan hahaha congrats sia sa record ni matmat haahahha. Some time again aaya sia uminom like puro sia inom want kia talaga uminom like inaaya raw sia nila ong at clein shit. Pinaparinggan ako then ako sigi winters tayo dala ko pitsel HAHAHAHA. Yes we arrived don anags ko tanggal kasi ayaw ako pakisamahan ng gin at lighter science is not sciencingg wthhhh. Pinapahiya ako anyway ayun we took some shots 3 shots bagsak na sia and we make love hahahaha soo hard tas lasing us hahaha buti nakauwi pa. July 11 di kami nag kita something happen lang its yung issue nga ni kim crisha againts sakanila ni akiko.",

      "Nag gym ako that day and I have a feeling n di sia okay tas after ko gym umamin sia na nag breakdown sia. Im concerned naman and want ko sabihin nia saken kaso ayaw nia no like okay naraw sia sinabi na nia kay clark nailabas naraw nia kay clark. Ah ganon? Hahaaha medj hurt ako non ah sabi nia na di nia masabi kasi di ako available pero yeah di naman ako ano syempre pero hahaha bat kay clark pa dimo b puwede saken di ba ako masasabihan ng ganon hahaha lala di ko pinakita pero yeah well lets forget that ayokonna tandaan pa hahaha di naman sa pinag babawalan or what yeah I feel like replaceable right there hahaha lets js forget ant keng hahaha. Ayon we meet again days after nag od ako non para uminom kami we mojitos ts pineapple yeah a forbidden memory bagsak sia malala and yeah I didn’t do anything im more worried than in heat tas may concert pa sia too bad onti lanh naabutan nia sorry po. Then winters ule kami quiapo kasalubong sila tita mhean tito jose hahahaha lala one of my fears and pinaranas saken hahaha. What a day that was shit and exciting tas buti andon bebeko she calm me down and said na uwi muna ako or what pero i dont want to leave her and sayang punta nia. Well ang nangyari naman sa winters is bloody war with matthew slash matmag combi. That is also 3 rounds and she opened nawawala ex nia and ininvite sia sa family pic which yea ni refused nia like dapat lang baby dapat lang wala na kayo tas kasama kapa don ???? Like what what. Ay oo advisory pa nia iyak ng iyak sakanya hauo iyak yakap yakap iyak yakap nubayan tatadyakan ko na kayo ah hays lala di pa nia sinasabi kung diko nakita lala talaga . Yeah after her retreat nakipag meet agad sia saken.",

      "Winters ule breaking record 3 rounds pero yung 2nd round is super tagal like 2hrs??? No mag 2hrs ang 2nd round hahahaha. Then she said want nia ko ipaint naked or sculp hahahaha narcissistic is showing na sakanya krames hahaha. The next dqy plan namin mag meet Manood odyssey kaso maulan sa rob place kaso super lakas ulan since papunta nasia non so whatever fuck it pumunta naren ako. We just ate sa ramen sa di matao laughs and convo I enjoyed every bits of it after that nag photobooth uss. Hehehehe then we went sa sm manila to watch odyssey kaso late sia super dat pala di nanamin tinuloy sayang bayad we should just eat nalng and photobooth. Badtrip sia super kase taina ni bbm hinarangan mga daan di tuloy sia maka punta sm. Ayon cute nia pre gahaha also we did it sa cr hahaha. Ive been doing a little gift sakanya and mga 9pm potah bag tp sa chowking hahahaha. Kase miss namin ko sia sobra hahaha gabi nayon ah nag tp sia here sa moriones from navotas hehehe kilig much. To end this july, first time kong mag mag od dahil di boring pero pra sakanya alam naman naten both krames na we want to do allat shit but yung kasama mo its not worth it hahahaha. Mukang sakanya worth it hahaha we watched spidermannnn lesgoooooo lesgooooo I enjoyed it and childhood  ko spidey hahahah. Lala sagot nia lahat puwede nako mamatay movie ticket fud tas check in hahahaha.tas tas may gift pa sia pendant saken or necklace fuck it im so luckyyyy then we 3 rounds tas tas after that 3 rounds she said isapa whaaat that is fucking first hell yeah I WILL DELIVER IT LOVEE ask more make me know that you want moreeee crave meeee it let me feel awww taina ansarap ko pala sarapan siaaa I felt fufilled I feel achieved.",

      "Hehehe what a month spidey to end innit hahahaha i love her. Also dito ren nag kakaroon na kami ng interaction ni ynah and shit hehehe close ko na agadch. Kahit medj awkward at first pero yeahh. Crave me. Anlala ren pala away namen dito natulog sia na at di nia ako pinansin for about a day. Diko na say pero anlala sabi walang matutulog na di okay reach out pa sana and ituloy nalang away bukas wala di sia reply adter nia sabihin yon I mean fault ko ren naman nasaktan sia. And that start of me. I let loose yk. Even tho I promise and shit Ive been hearing sorry na. I found him. And pinpoint by her clues. It only lasted 3 days investigation since the sched is unknown but I found him. Well Im better. Subukan mo talaga bumalik sakanya naku mawawala yung keng sa personality ko. Magiging krames matthew nalang dinako magmamahal ng ganun ganon dinako ma fifix. Ayun lang hehehe aug retreat kona what kaya plans ko huhuhu."
    ] },


    { song: "august.mp3",    songTitle: "I dont wanna be okay without you", photos: 14, letter: [
      
      "Asawa ko?? August huh hahaha lala ng august ang dramatic hahahah. Nothing much mas parang naging alanganin lang kami. Kase aug is mostly rain ng rain its i think the makulimlim na buwan namin where we are challenge and shit. I gave her a letter a cookie with yna cooperating. That will keep her company while im away. Supposedly after retreat meet kami pero di kaya so a day after nalang sana. Pero yeah super ulan non and winters is super layo pa talaga ayun di tayo pinayagan ni papa keng may sakit. It delayed some time and we meet sa aug 10 although pinilit ko and sinagad ko sila mama. Im glad I meet her this is second time na offer na no contact here we talk and kausap ako ni mama loudspeaker pinamimigay nia na ako sayo hahahaha syao na yan sia hahaha. Then we spend mostly missing each other being there sa isat isa like ldr nga nii hahahaha. Then at clinic binigyan ako ng pabango nanaman bench fuck kilig ako non kita witness ni yna how I became a child when I received that gift hahaha. My legs wiggled and like hapi kid. Yeah 11 days after meet kami for a while sa kyu ramen where we eat and landi sa lisbon ay sa kyu ren para kaming zoo kaso kami yung animal na nag lalandian hahaha. Yeah august is also where I learn yung fragmenta ng past nia where I set aside yung silos and shit because its not that important and it will cause more problems if I focus on that shit..",
      
      "Well it just fuel my inis sa ex nia and shit I want him suffer but again I can’t just dismiss what he did help sakanya while struggle sia kaso hays worst is I can only listen and absorb it di ko naman kayang ibalik and iligtas sia kahit want ko kase that time what am I ano pako I can’t help her kahit want ko gawa ako time machine Im manifesting magic and high level knowledge. And I promise naman na wala me gagawin. ANYWAY. a day after non sa lisbon nag tp ako dahil galing sia ule ng art class and nag tp me then delivered the hug. Aug 25 nag OD me again I think this is the last one since yung kaltas and me and yeah we missed each other so much pagbigyan mo na kamiiiii . this is our 10th winters yeah we hug all the time we spent sa winters more like from 12-3pm we just hug it out bawiin mga days that we not together and how this month tested us I dont want to be okay without her she the ones that completes me. and yeah cookies and cream, cookieAnd CrEAM just that and we eat out after 4 rounds and we end with 5 rounds. nabutas pants ko sa pag angkas hahahaha. last meet namin this month . I love her talaga we overcome ung challenge this month lesgoo. september make it better that aug."
    
    ] },


    { song: "september.mp3", songTitle: "Last Night ON Earth", photos: 12, letter: [
      
      " deliver her pickup choco auro pistachio and nakita ako ni cabral na inabot saknya hahahaha,I waited her mtapos to hug and kiss her I meet her nag tp ako so check all. it was her period and Ill taking all her kabaliwan. inaasikaso rin namin ang ID ko since yung pina ID ko nung aug is so fake hahaha. weve been planning to relocate para di hassle sa layo ng winters. so I scout ako, found some and nearest is royal. mukang need ng ID so yeah we taking care of it. we tried it since lapit lang nia talaga . Then we tried and that day its bloody war day and she gifted me nautica damn. She adorable and may alis pa kami that day so speed run we spent 2hrrs don usual 3 rounds and testing is nice smooth and well. On a random day random wednesday She was so honest and high sugar like she was so honest that she tell me the their story. well I could only say that keng is ... yeah and matthew and krames handle the rest. its big and this is where  I should accept her and her past I ask many questions to my self and hers. but hardest one are to myself. well some questions are need to be unanswered and let me suffered the consequences. Keng who is our emotional personality is conflicted. Im sorry for having these thoughts if ur reading it kate hehehe mababasa nia bato wag ah krames. well ayun nga what a past. I having mixed feelings and numb tbh. I feel the variants of me all versions of me or all age of me is strangling me altogether. but me decided this I no one to blame but me all actions are on me. I can kill but not worth it. Im hoping na I dont regret this decision or else diko na alam kung sino makakaligtas saken. Im numb dont know what to feel or what. We meet the next day I need comfort Im losing my head all voices all degrade all criticism I hate it when me myself who doubt me. I need her. I want to feel her. I can't speak. its controling me. I dont know. winters 1115. thats all it takes the hug. it was also I think will be our last sa winters. 1115 Im comforted and my voices shuts up, I or me, all of me in my heads quiet. Im decided. please dont do anything stupid hehehe. that Im offering me, me. last day on earth that just it leave it at that.", 
      
      "Monthsary we meet at royal and yeah I did take care na yung ID. I can't beliecve tagal na namin ng lablab ko hahahaha. lights off for the first time she ask hahaha. and 21 meet ule kami and 25  date kami robinson sorry its one of bad date na di talaga na plano well and we eat and had our photobooth also dont forget  fiting room makeout. she launches me ren as always sa ig dmp nia whenever we had photobooth. and we meet for a while sa jabe sa uan luna after a tiring day.",

      "Sept 28, the day they had closure. Its really overwhelming talaga sakanya and yes 6 yrs is no joke. Even there is a disturbance and disagreements satin keng krames matthew we still handled it rationally and logically lets be proud of that. Yeah di pa kasi i block e hays hahahaha keng chill it needs time, pero ihhh, keng tiis its not the right time na mag inarte and I know we are young and tend to be more emotional and lose its reasons but lets be mature and rational. And we can’t do anything in the first place but to trust her and thats enough keng. Look foward and leave whats in the past into the past. Dont lose focus on whats important and whats not. And Im very proud of her overcoming that I love her.",

      "Also there is a day here na both kami nag suffer on our own circumtances and we are both in pain and lowest. Still we are together and we are there for each other. The way we choose each other choose us despite our situations and Im proud that we overcome that challenge and we are fixing and overcoming whats the heavens throw at us",

      "september what amonth. it let me understand know and feel her much deeper thus, I get to know myself and understand me in more ways and experience more emotional growth and maturity come withit. I need to be by her side talaga I need to be her man the man that can protect her there for her and comfort her.  Love is setting your gaze beyond the horizon."
    ] },


    { song: "october.mp3",   songTitle: "Carino", photos: 14, letter: [
      
       "Labiedabieee! Asawaaakuhhh!",

       "We meet again on the first day of the month at royal and I just adore her so much na I can’t stop my self kissing her and adoring her so mauchhhhh. Again in the next day the clap clap cat ai HAHAHAHA also the fifty shades banat ni keng HAHAHAHA dont forget about the sleeping beauty roleplay HABAHAHAH we did so maichh crazy shit love. Then one of my most cherished memories and crazy Suprise I ever had. We going 3/3 on october crazayyyy. I was coding really hard then she suprises me with fuds glasses and letters wow and she even give me a hug and kiss SHE SHE TP ON THE MCDONALDS WHAAAA. Hehehe I really appreciate her and efforts Im beyond happy na to the point pinag yabang ko sia kela akiko elis and sino paman. Yes yes one of the highlights of the year I really said that na. Then then oct 5 dragon8 she give me naman perfume lala hawas. Taina whaaat I feel more love and hehehe so grateful hehehe hapi hapi.",
      
      "Then damn this month is going fast paced talaga andaming meets like this one keng, oct 7, 1-2 days lang interval eto naman katatapos nia lang work and kakain kami kinausap nia si jill for adv nga and sinama si si si rhian preee hahahaha. I was nervous as hell pero it went well. Awwwww I miss yung goya na bibigay nia na binawi nia hays. But it went well naman safe naman kay rhian interaction and she talk naman ren kahit pagod sia and biglaan ren naman hahahaha cute nia lang and we newspaper booth hehehe. Then 9 we meet againnnn wowww damn and we completed yung 3hrs here hahahaha. 14-15 she give me some snack meals and shit hehehe so sweet lam naman naten keng na pagiging sweet kahinaan naten both dyan sa pagbibigay like wow naisip mo yon and physically na initiative diba like hahawak sia lelean kikiss random love words hehehe basta kinikilig na ako iisipin palanh. 16 monthsary supposedly meet pero may sakit nanaman sia ayan e di nakikinig.",

      "onthsary supposedly meet pero may sakit nanaman sia ayan e di nakikinig. Then nag meet kami saglit lang nung 21 sa chowkinh kase that day pre binigyan nia tayo breadlock damn keychain ang cute Pinag yabang konyon sa lahat nakasalubong ko hahaha. Tas sa chowking kami lalandian tas sa harap may matanda nakkapickup na HAHAHAHAHA.  Then sa 23 we meet may event me non tas royal kami ubos ang 3hrs then we eat sa inasal. We part ways ng 7:40 damn tagal non hahahaha. Then one of my favorite na nagawa ko sakanya and unexpected to. Is pumunta akong navotas bought her flowers and sa sargo hehehe then pinakilala nia ako kela mommy like kabado pero gow laban si yna Hhahahahah. Then I gifted her ng kisses at tictac 2 days after she really needed that tictac",

      "then we meet again sa royal prinank ko sia na di kaya but suprise her with flowers ule heheh lesssgoooo. October whooo is one of the best month we had keng we met a lot and even meet rhian hahahaha. Im excited na malapit na christmas namin together and new year whoooo. I was reminded of her whenever I am listening to the song carino its a song by marias which she influence me to listen , carino means affection, fondness and tenderness exactly what I feel whener Im with her both physically and emotinally.                                        "
    
    ] },


    { song: "november.mp3",  songTitle: "My Kind of Women", photos: 19 , letter: [
      " mahal kuuhh awasa koo", 

      "november hahahah waht a way tos tart ng november keng haha. like nobyembre uno silos ang simula mo haup ka. selos na selos hayssss. inaatake kananman ng multo ng nakaraan nia hahaha. well  insecurity bayan?? hinayang bayan?? oh tainamo lang?? hahaha uusap kayo ng maayos sa motel tas di mo pala kinaya hahaha. sino ba kasi sinogo mo huh huh huh sino don sa tatlo ha. hays tagos si keng non operate tuloy kami ni krames at matthew hahha di na sia fully function. pero we dont blame u, I no we blame keng hahahha anyways.",

      "Syempre keng feel bad, Keng feel urge to fix soo she suprise nia si aki na sa sargo then lambing lambing ni keng si aki non since sia naman ang may kasalanan sia gumwa ng sitwasyon na tampohan and pinahirapan nia si aki. well it went good naman na bati nia kamiii hehehe ako lang naman talaga problema then I've been helping her to choose her outfits bikinis ohh yes bikinis. to be honest skeptical ako as possessive and selosong lalaki, I dont want any other men looking at my girl and on a trip na wala pako physically. pero I need to trust her and I just want her to understand my side our side hindi sa minamaliit or kinocontrol on what u want to wear it just simply I want to protect you from other men and I know what other men thinking process. But yeah my condition is let me first to see it in person and taste it. and yeah she did it hehehe she comfort me and shit reassured me.",

      "and average 4 rounds. then last gift nia before she go to cebu. she give me her vials and mag sniff session raw ako. then taina mga foreigner nayan she has good defence pero foreigner may araw ren kayo saken. then we meet na nung uwi nia nag od ren ako hehehe. 6hrs yon hehe hug kami and tell sia stories abt sa cebu she and her friends ayun. one of the best day worth it. she always reminded me of patience hehehehe. lagi me aaway mama e. then after a long time 7 days after we meet since galing me sa side nila papa sa mcu I decided na meet ko sia fishermall since kapitbahay lang navotas and caloocan. first time ko sa fisher but its nice and big. Im really kulit and mdj zesty kasi nga miss na miss ko sia superrrrr",

      " and na try ko naren sa wakas ang punching machine hahaha Ive always wanted to try that hahaha kaya medj mahiyain sia like first time kinda nervous tas  first time audience ko jowa ko pa haup pressure is on damn 75 una fck that I aint doing this but then 480 I can do more yk lemme do it again next time. we have our photobooth lesgooo. 11th royal cute nia sobra cuz of the twin tails hahaha. then she had a breakdown so I have to comfort her not just dahil partner nia ko but I dont want her to see and feel that way I hate to see it. then intrams jaya report saken na may natitipuhan sa bebe ko imma kill those niggs nakabawi ako ng 10% pero not enough. hmp.",

      " I give her some snack letters and drinks. we meet later on. miss each other and adore. lastly meet na sana kami wid ken kaso si daddy epal she give me kisses hehehe. Christmas is next month I hope next month is merry and wla pako maisip na regalo sakanya inis ako ex nia may regalo way before and ung mystery giver ng penguin huuys hays. grabe talaga isnistart nia yung journal nia sa selos tas tatapusin ren sa selos hahahaha. ",
    
    
    ] },


    { song: "december.mp3",  songTitle: "My Love Mine All Mine", photos: 20, letter: [
      "Mein Mondlicht", 
      
      "we started na pinuntahan ko sia after class sa main to be with her and may sakit nanaman sia . Im feeling beryyyyyy proud since IM THE FIRST TO STEP SA ROOMM NIA. lessgooooo achiewvement. bought her flowers too. we had the calmest we meet nng 8 and we've been planning na kung paano yung doomsday and shit also christmas party ng personnel and shit she said di sia iinom pero biglang nag paalam ay before non we had our phohtobooth sa scb hehehe and give her ng candy cane hehe.back to ano yun nga nung 15 meet kami before sia pumuntang batangas . fuck that trip daming lumandi tas tipsy pa sia hayup nayan. haysssss. mamatay naalang. keng stop she assured u. okay po lets go back sa planning. I get to plan and friends yeah I get them to agree. ",

      "I pay them food then tp before the screening I ran and I ran Im so happy. we get to finish the movie all the way in no interruption whatso ever. and DOOM keng born hahahha. then we had our photobooth hehehe I love that part then we decide to eat na then fck cuz its doomsday showing week daming tao matik and muntkan naaaa. yun cm ko taina. then ikot kami. then we sniff sniff sa perfumes and then we decided its not safe there so change loc kami. I wasnt so sure sa pace pero sinend ko that place sa reels ig and I didnt know it was pricey ashell. but we order pizza and  chill for the night. I love that place its peaceful like rome. we had our our laughs conversations and landian. we enjoyed bits of it. it is really a date na. sakses babyyy lesgooo. dec 21 our next meet still cant get over sa date namin hehehe.i replay it many times and andami naming pics hehehe. we are out soo long ourside together. 21 is just us missing each otehr again berfore chistmas",

      " and then christmas meet sana kami but yeah problems shit but but I came her gift nakalagay naka wrap  na body HHAHAHAHA tas sorry sia ng sorry HHAHAHA nahhh ur sorry na Im laughing my stomach out hahaha. hehehe and meet kami 28 ",

      "aND  she delivered and cook me my favorite food CARBONARAAAA and tenderrrr chicken hehehe. I am so kilig and fully full sa sarap at sweet ng asawa ko na nilutuan ako hehehe. thats just aughh Im so into her she has everthing",

      " and then christmas meet sana kami but yeah problems shit but but I came her gift nakalagay naka wrap  na body HHAHAHAHA tas sorry sia ng sorry HHAHAHA nahhh ur sorry na Im laughing my stomach out hahaha. ",
    
      "This year is very full of love my chapter 17 is full of plot twist and challenges. nut I discovered myself more and I loved a person with all my migth and heart. I am so grateful that I have her in my life and I will always be there for her. I love you mahal ko, baby ko. Happy new year 2027! you are and only you, my plot twist."
    ] }
  ],
  finale: {
    title: "One last letter",
    song: "finale.mp3",
    songTitle: "Dance with me",
    letter: [
      "Hi mahal ko, baby ko",
      
      "Its craxy na magtatapos na ang taong ito. kakatawa na isipin na super bilis ng panahon. Randam ko parang kahapon lang na lahat ay kakaiba na kinikilala palang kita or kinakausap palang kita and a time na minamatahan palang kita and wala akong idea na gaano ka kahalaga saken this year.",

      "2026 letcheng 6 yan hahaha our number di nawawala lagi. as we approach sa new year love i want tosay it one more time in this letter na how much I love you, I appreciate you, and thank you.",

      "I remember the time when you opened up to me about your attachment issue and how you feeling reliant on me and kakatapos lang ng rs mo. Im pretty nervous and anxious kasi I dont know how to react or what to say but I, We keng krames matthew said na I really want you to be mine and you become mine then I became  yours. I feel so lucky and grateful na you choose me and I will always be here for you. I will always be your safe place, your comfort, your home, your love, and your everything.",

      "Binigyan tayo ng katuwaan, beautiful moments, happiness, dicoveries mga ay ganon pala sia ay ganto sia, and experiences na nakakalula ang thrill hahahaha. also pag may saya may lungkot at hurdles na need ma overcome to grow and some of us na mas maging maintindihin.",

      "Diko sasabihin na perfect ah kase di naman talaga. we have our own circumtances na lagi mong iniintindi mahal, sitwsyon na need natin isipin at pagusapan kung papaano nate maaayos. I say love na what we have is not perfect it has flaws but that imperfections made it perfect for us. also we did it as a team as us its us vs the problem the challenges the trial and the storm, Im proud of that.",

      "You teach me something na di ko kayang matutunan ng mag isa. you let me experience, feel, and opened a part of me na diko alam. and I think ayun ang pinaka and always I appreciate this year. ",

      "Thank you for the time you shared with me, conversations, laughter, patience, honesty and mga away naten that made us understand each other deeply. Thank you for allowing me to be part of you as you've become mine. ",

      "As for next year, I dont have an exact list pero I hope to experience more fun moments with you, more dumb moments, more stories and love. I hope na malaki ma achieve naten both individually and together.",

      "I know na I have so much to learn pa and there so much life ahead of us. I dont have the answers o prophecy I still also figuring out, learning, growing on how to love you properly and let u feel appreciated.",

      "This year has given me something to be grateful at.  ",

      "Love is setting your gaze beyond the horizon - Keng 2026",

      "Again mahal ",

      "Thank you for being one of the meaningful parts of my 2026. I wish that the upcoming year is kind to you, di ka magkasakit mashado, love and appreciate yourself more, and feel my love more.",

      "Happy new year asawa ko",

      "More memories and more blessings to come",
      
      "Среди всех дорог я благодарен судьбе за то, что она привела меня к тебе", 

      "Ты стала самой прекрасной частью моей истории.",

      "You are my favorite plot twist.",

      "I love you über alles.",

    ]
  },
  receipt: {
    title: "Receipt of the year",
    subtitle: "Order for two, 2026",
    orderNo: "ORDER #0616",
    table: "TABLE FOR 2",
    collageTitle: "Keng & Kate 2026",                      // handwritten title on the photo board
    captions: ["You are Loved Kate , You are appreciated", "miraa and maii !!!", "matmat x kai", "06-16-26"],  // small typewriter captions on the board
    photo: "photos/receipt.jpg",      // the big one
    // the board always uses 1 big photo (photo above) + 15 small ones: photos/receipt/1.jpg ... 15.jpg
    galleryFolder: "photos/receipt/",
    song: "receipt.mp3",
    songTitle: "Risk it all",
    items: [  // name = what you did or where you went, date = shown as the "price"
      { name: "Berlin", date: "4-27" },
      { name: "Rome", date: "4-29" },
      { name: "Uno Cafe", date: "5-9" },
      { name: "Paris", date: "5-13" },
      { name: "Lisbon", date: "6-1" },
      { name: "Movie date", date: "6-12" },
      { name: "Ugbo date, officially us", date: "6-16" },
      { name: "Museum date", date: "6-20" },
      { name: "First Photobooth", date: "7-2" },
      { name: "Rainy day at Robinson", date: "7-25" },
      { name: "The box I gave you", date: "7-28" },
      { name: "The “K” pendant", date: "7-31" },
      { name: "Kyu Ramen", date: "8-21" },
      { name: "Love keys box", date: "10-5" },
      { name: "Lucky Chinatown", date: "10-7" },
      { name: "Sunflower day", date: "10-25" },
      { name: "Sunflower 2 party", date: "10-28" },
      { name: "Queen Hanabi Cafe", date: "11-6" },
      { name: "Fishermall", date: "11-17" },
      { name: "House visit main house", date: "12-1" },
      { name: "Christmas party", date: "12-14" },
      { name: "DOOMSDAY", date: "12-18" },
      { name: "Christmas", date: "12-25" },
      { name: "Krames, Keng, Matthew", date: "3-14" }
    ],
    totalLabel: "TOTAL",
    totalValue: "A whole year",
    thanks: "THANK YOU FOR BEING PART OF MY 2026",
  },
  footer: "Made for you, with love."
};
/* ===================== end of config ===================== */

const NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
function imgFallback(img) { img.onerror = () => { img.parentElement.classList.add("ph"); }; }

/* ---------- hero + static text ---------- */
$("hTitle").textContent = CONFIG.hero.title;
$("hText").textContent = CONFIG.hero.text;
$("hCue").textContent = CONFIG.hero.cue;

/* days counter: updates itself every day */
const counter = document.createElement("p");
counter.className = "since";
$("hText").after(counter);
function countDays() {
  const [y, m, d] = CONFIG.hero.since.split("-").map(Number), now = new Date();
  const days = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 864e5);
  counter.innerHTML = `<b>${days}</b> ${esc(CONFIG.hero.sinceText)}`;
}
countDays();
setInterval(countDays, 60000);
$("hPhoto").src = CONFIG.hero.photo; imgFallback($("hPhoto"));
$("calTitle").textContent = CONFIG.calendarTitle;
$("fTitle").textContent = CONFIG.finale.title;
$("fText").innerHTML = CONFIG.finale.letter.map(p => "<p>" + esc(p) + "</p>").join("");
$("foot").textContent = CONFIG.footer;

/* ---------- film rolls (top + bottom) ---------- */
function buildReel(el) {
  const n = Math.max(1, CONFIG.hero.filmCount);
  const frames = [];
  for (let i = 1; i <= n; i++) frames.push(i);
  // repeat so one half is wider than a big screen, then double it for a seamless loop
  let half = [];
  while (half.length < 16) half = half.concat(frames);
  const all = half.concat(half);
  el.innerHTML = all.map(i => `<div class="fr"><img alt="" src="photos/film/${i}${CONFIG.photoExt}"></div>`).join("");
  el.querySelectorAll("img").forEach(imgFallback);
}
buildReel($("reelT"));
buildReel($("reelB"));
buildReel($("reelT2"));
buildReel($("reelB2"));

/* ---------- calendar grid with circled dates ---------- */
const marks = {};
for (let m = 1; m <= 12; m++) (CONFIG.marks.purpleEvery || []).forEach(d => { marks[m + "-" + d] = "p"; });
[["p", "purple"], ["b", "blue"], ["r", "red"]].forEach(([cls, key]) => {
  (CONFIG.marks[key] || []).forEach(d => { marks[d] = cls; });
});
const nowD = new Date();
// each month gets its own colors, sticker and a slightly crooked paper tilt
const MC = [["#7ea6d6","#bcd3ee"],["#e58aa3","#f6c3d0"],["#7fc4a0","#c2e6d2"],["#ee9dbd","#f8cfe0"],["#f0b93a","#f9de96"],["#ef8f5e","#f8c9ae"],
            ["#f06f6f","#f8b5b5"],["#e7a82c","#f4d58d"],["#c58450","#e6c3a0"],["#d96f45","#f1b99f"],["#8a74bd","#c9bde6"],["#4f9479","#a9d3c1"]];
const STK = ["\u2744","\u2665","\u273F","\u2740","\u273A","\u2600","\u2605","\u2741","\u2766","\u2727","\u2743","\u2736"];
const TILT = [-1.2, 0.8, -0.6, 1.1, -0.9, 0.5];
$("grid").innerHTML = NAMES.map((n, m) => {
  const first = new Date(2026, m, 1).getDay();
  const len = new Date(2026, m + 1, 0).getDate();
  let d = "SMTWTFS".split("").map(w => `<u>${w}</u>`).join(""), cnt = 0, k = 0;
  for (let i = 0; i < first; i++) d += "<i></i>";
  for (let i = 1; i <= len; i++) {
    const c = marks[(m + 1) + "-" + i];
    const today = nowD.getFullYear() === 2026 && nowD.getMonth() === m && nowD.getDate() === i ? " today" : "";
    if (c === "b" || c === "r") cnt++;
    d += c ? `<i class="${c}${today}" style="--i:${k++}">${i}</i>` : `<i class="${today.trim()}">${i}</i>`;
  }
  return `<button class="mc" data-m="${m}" aria-label="Open ${n}" style="--h:${MC[m][0]};--h2:${MC[m][1]};--tilt:${TILT[m % 6]}deg"><span class="tape"></span><span class="stk">${STK[m]}\uFE0E</span><b>${n}${cnt ? `<small>${cnt} \u2665</small>` : ""}</b><div class="days">${d}</div></button>`;
}).join("");
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { $("grid").classList.add("in"); o.disconnect(); } }, { threshold: 0.2 }).observe($("grid"));
$("grid").onclick = e => { const b = e.target.closest(".mc"); if (b) openMonth(+b.dataset.m); };
$("legend").innerHTML = CONFIG.legend.map(l => `<span style="--c:${l.color}">${esc(l.label)}</span>`).join("");

/* ---------- month tabs ---------- */
$("tabs").innerHTML = NAMES.map((n, i) => `<button data-m="${i}">${n.slice(0, 3)}</button>`).join("");
$("tabs").onclick = e => { const b = e.target.closest("button"); if (b) flip(+b.dataset.m); };

/* ---------- record player ---------- */
$("ring").innerHTML = NAMES.map((n, i) => `<span style="--a:${i * 30}deg" title="${n}"></span>`).join("");
const audio = new Audio(); audio.loop = true;
let cur = 0, curSrc = "";
const setPlaying = on => {
  document.querySelectorAll(".pbtn").forEach(b => { b.textContent = on ? "Pause" : "Play"; });
  document.querySelectorAll(".disc").forEach(d => d.classList.toggle("playing", on));
};
audio.onplay = () => setPlaying(true);
audio.onpause = () => setPlaying(false);
/* the music only fades when the song changes (section or month), never while scrolling */
let vol = 0, wanted = "";
const startAudio = () => audio.play().catch(() => setPlaying(false));
function loadTrack(src) { curSrc = src; audio.src = src; vol = audio.volume = 0; startAudio(); }
function playTrack(file) {
  if (locked) return;   // no music until the right passcode is entered
  wanted = "songs/" + file;
  if (curSrc !== wanted) { if (audio.paused) loadTrack(wanted); }
  else if (audio.paused) { vol = audio.volume = 0; startAudio(); }
}
function stopMusic() { wanted = null; }
setInterval(() => {
  const goal = wanted === curSrc ? 1 : 0;
  vol = goal > vol ? Math.min(goal, vol + 0.03) : Math.max(goal, vol - 0.06);   // fade in speed, fade out speed (per 40ms)
  audio.volume = vol;
  if (vol === 0 && wanted !== curSrc) {
    if (wanted) loadTrack(wanted);
    else if (!audio.paused) audio.pause();
  }
}, 40);
function playSong(m) { playTrack(CONFIG.months[m].song); }
// every play/pause button on the site (month player + final letter + receipt)
document.addEventListener("click", e => {
  const b = e.target.closest(".pbtn"); if (!b) return;
  const f = b.dataset.file;
  if (f && curSrc !== "songs/" + f) playTrack(f);
  else if (audio.paused) { wanted = curSrc; startAudio(); }
  else audio.pause();
});
function miniPlayer(id, file, title, label) {
  $(id).innerHTML = `<div class="deck sm"><div class="disc"><div class="lab">${label}</div></div></div>` +
    `<div class="songText"><span>\u266A ${esc(title)}</span><button class="pbtn" data-file="${esc(file)}">Play</button></div>`;
}
miniPlayer("hPlayer", CONFIG.hero.song, CONFIG.hero.songTitle, "HELLO<br>2026");
miniPlayer("fPlayer", CONFIG.finale.song, CONFIG.finale.songTitle, "LAST<br>LETTER");
miniPlayer("rPlayer", CONFIG.receipt.song, CONFIG.receipt.songTitle, "2026");

function show(m) {
  cur = m;
  const c = CONFIG.months[m], key = NAMES[m].slice(0, 3).toLowerCase();
  $("mName").textContent = NAMES[m];
  document.querySelector(".pg.r").dataset.n = String(m + 1).padStart(2, "0");
  document.querySelectorAll(".pg").forEach(p => { p.scrollTop = 0; });
  $("mLetter").innerHTML = c.letter.map(p => "<p>" + esc(p) + "</p>").join("");
  $("songName").textContent = "\u266A " + c.songTitle;
  $("discLab").innerHTML = NAMES[m].slice(0, 3).toUpperCase() + "<br>2026";
  [...$("ring").children].forEach((s, i) => s.classList.toggle("on", i === m));
  $("pics").innerHTML = Array.from({ length: c.photos }, (_, i) =>
    `<div class="pol" style="--r:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg"><img alt="${NAMES[m]} photo ${i + 1}" src="photos/${key}/${i + 1}${CONFIG.photoExt}"></div>`).join("");
  $("pics").querySelectorAll("img").forEach(imgFallback);
  [...$("tabs").children].forEach((b, i) => b.classList.toggle("on", i === m));
  $("prev").style.visibility = m === 0 ? "hidden" : "visible";
  $("next").textContent = m === 11 ? "Final letter" : "Next";
  playSong(m);
}
function openMonth(m) { $("book").classList.add("open"); $("cal").classList.add("hasbook"); show(m); $("cal").scrollIntoView(); }
function closeBook() { $("book").classList.remove("open"); $("cal").classList.remove("hasbook"); stopMusic(); }
$("back").onclick = closeBook;
$("prev").onclick = () => flip(cur - 1);
$("next").onclick = () => { if (cur < 11) flip(cur + 1); else $("finale").scrollIntoView(); };
document.addEventListener("keydown", e => {
  if (locked || !$("book").classList.contains("open")) return;
  if (e.key === "ArrowRight") $("next").click();
  else if (e.key === "ArrowLeft" && cur > 0) $("prev").click();
});

/* ---------- tear-off calendar page: the corner curls up, then the sheet rips away ---------- */
const spread = document.querySelector(".spread");
const corner = document.createElement("button");
corner.className = "corner"; corner.setAttribute("aria-label", "Tear off to the next month");
corner.onclick = () => $("next").click();
spread.append(corner);
let flipping = false;
function ripSound() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)(), len = ac.sampleRate * 0.4;
    const buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2) * (Math.random() > 0.5 ? 1 : 0.25);
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = buf; f.type = "highpass"; f.frequency.value = 1800; g.gain.value = 0.22;
    src.connect(f); f.connect(g); g.connect(ac.destination); src.start();
    setTimeout(() => ac.close(), 700);
  } catch (e) {}
}
function flip(m) {
  if (flipping || m === cur || m < 0 || m > 11) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show(m);
  flipping = true;
  const dir = m > cur ? 1 : -1, w = spread.offsetWidth, h = spread.offsetHeight;   // 1 = peel from the bottom-right, -1 = bottom-left
  const wrap = document.createElement("div"), page = spread.cloneNode(true);
  const flap = document.createElement("div"), shade = document.createElement("div");
  page.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
  page.querySelectorAll(".corner").forEach(el => el.remove());
  const oldScroll = [...spread.querySelectorAll(":scope > .pg")].map(p => p.scrollTop);
  wrap.className = "tear"; wrap.style.cssText = `width:${w}px;height:${h}px;transform-origin:${dir > 0 ? "100% 100%" : "0 100%"}`;
  flap.className = "flap"; shade.className = "shade";
  flap.style.cssText = `clip-path:polygon(${dir > 0 ? "0 0,100% 0,0 100%" : "0 0,100% 0,100% 100%"});background:linear-gradient(${dir > 0 ? 135 : 225}deg,#f6f8fb,#bcc8d6)`;
  shade.style.cssText = `clip-path:polygon(${dir > 0 ? "100% 0,100% 100%,0 100%" : "0 0,0 100%,100% 100%"});background:linear-gradient(${dir > 0 ? 135 : 225}deg,transparent 50%,rgba(0,0,0,.4) 50%,transparent 100%)`;
  wrap.append(page, flap); spread.append(wrap, shade);
  page.querySelectorAll(".pg").forEach((p, i) => { p.scrollTop = oldScroll[i] || 0; });
  show(m);   // the new month waits underneath
  ripSound();
  const S = Math.min(h, w) * 0.6, t0 = performance.now(), T = 600;
  const frame = now => {
    const p = Math.min(1, (now - t0) / T), s = S * p * p * (3 - 2 * p);
    page.style.clipPath = dir > 0
      ? `polygon(0 0,${w}px 0,${w}px ${h - s}px,${w - s}px ${h}px,0 ${h}px)`
      : `polygon(0 0,${w}px 0,${w}px ${h}px,${s}px ${h}px,0 ${h - s}px)`;
    for (const el of [flap, shade]) { el.style.width = el.style.height = s + "px"; el.style.top = h - s + "px"; el.style.left = (dir > 0 ? w - s : 0) + "px"; }
    if (p < 1) return requestAnimationFrame(frame);
    wrap.animate([
      { transform: "none", opacity: 1 },
      { transform: `rotate(${-3 * dir}deg) translate(${-8 * dir}px,-6px)`, offset: 0.18 },   // the little yank
      { transform: `translate(${dir * 22}%,55%) rotate(${dir * 16}deg)`, opacity: 0 }
    ], { duration: 700, easing: "cubic-bezier(.5,0,.8,.6)", fill: "forwards" }).onfinish = () => {
      wrap.remove(); shade.remove(); flipping = false;
    };
    shade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
  };
  requestAnimationFrame(frame);
}

/* ---------- receipt ---------- */
const R = CONFIG.receipt;
$("rTitle").textContent = R.title;
$("rc").innerHTML = `<h3>${esc(R.title)}</h3><div class="sub">${esc(R.subtitle)}</div>` +
  `<div class="meta"><span>${esc(R.orderNo)}</span><span>${esc(R.table)}</span></div><hr>` +
  R.items.map(i => `<div class="row"><span>${esc(i.name)}</span><span></span><span>${esc(i.date)}</span></div>`).join("") +
  `<hr><div class="row tot"><span>${esc(R.totalLabel)}</span><span></span><span>${esc(R.totalValue)}</span></div>` +
  `<div class="bar"></div><div class="ty">${esc(R.thanks)}</div>`;
// photo board: tile 1 = big photo, tiles 2-16 = photos/receipt/1..15 (positions are set in style.css)
const cap = R.captions || [];
const tile = (n, src, alt) => `<div class="cp t${n}"><img alt="${alt}" src="${src}"></div>`;
$("collage").innerHTML = `<h4 class="ctitle">${esc(R.collageTitle || "")}</h4>` + tile(1, R.photo, "Us") +
  Array.from({ length: 15 }, (_, i) => tile(i + 2, `${R.galleryFolder}${i + 1}${CONFIG.photoExt}`, "Photo " + (i + 1))).join("") +
  `<p class="cap c1">${esc(cap[0] || "")}</p><p class="cap c2"><span>${esc(cap[1] || "")}</span><span>${esc(cap[2] || "")}</span></p><p class="cap c3">${esc(cap[3] || "")}</p>`;
$("collage").querySelectorAll("img").forEach(imgFallback);

/* ---------- side dots follow the page you are on ---------- */
const dotLinks = [...document.querySelectorAll("#dots a")];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const id = en.target.id;
    dotLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
    // music follows the page you are on
    if (id === "home") playTrack(CONFIG.hero.song);
    else if (id === "finale") playTrack(CONFIG.finale.song);
    else if (id === "receipt") playTrack(CONFIG.receipt.song);
    else if (id === "cal") { if ($("book").classList.contains("open")) playSong(cur); else playTrack(CONFIG.hero.song); }   // closed calendar keeps the home song going
    else stopMusic();
  });
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
["home", "cal", "finale", "receipt"].forEach(id => io.observe($(id)));

/* ---------- passcode screen ---------- */
const L = CONFIG.lock;
const setInert = v => [...document.body.children].forEach(el => { if (el.id !== "lock" && el.tagName !== "SCRIPT") el.inert = v; });
setInert(true);
let locked = true, entry = "";
$("lTitle").textContent = L.title;
$("lHint").textContent = L.hint;
$("lPhoto").src = L.photo; imgFallback($("lPhoto"));
$("scal").innerHTML = Array.from({ length: 16 }, (_, i) => `<span style="--a:${i * 22.5}deg"></span>`).join("");
$("boxes").innerHTML = L.code.split("").map(() => "<i></i>").join("");
$("keys").innerHTML = ["1","2","3","4","5","6","7","8","9","*","0","#"].map(k =>
  `<button class="k" data-k="${k}" aria-label="${k === "*" ? "Clear" : k === "#" ? "Delete" : k}">${k}</button>`).join("");
function paint() { [...$("boxes").children].forEach((b, i) => { b.textContent = i < entry.length ? "\u2726" : ""; }); }
function press(k) {
  if (!locked) return;
  $("lMsg").textContent = "";
  if (k === "*") entry = "";
  else if (k === "#") entry = entry.slice(0, -1);
  else if (entry.length < L.code.length) entry += k;
  paint();
  if (entry.length === L.code.length) setTimeout(check, 180);
}
function check() {
  if (entry.length !== L.code.length) return;
  if (entry === L.code) unlock();
  else {
    $("lcard").classList.add("bad"); $("lMsg").textContent = L.wrong;
    setTimeout(() => { $("lcard").classList.remove("bad"); entry = ""; paint(); }, 500);
  }
}
function unlock() {
  locked = false;
  playTrack(CONFIG.hero.song);   // the unlock click lets the browser allow sound
  const open = () => {
    $("lock").classList.add("gone");
    document.documentElement.classList.remove("locked");
    setInert(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return open();
  $("lMsg").textContent = L.right || "Yayyy, it's you!!";
  [...$("boxes").children].forEach(b => { b.textContent = "\u2665"; });
  $("lcard").classList.add("yay");
  burst();
  setTimeout(burst, 550);
  setTimeout(open, 1700);
}
// explosion of hearts, sparkles and flowers from the middle of the screen
function burst() {
  const icons = ["\u2665", "\u2726", "\u273F", "\uD83C\uDF39", "\uD83C\uDF3B"];
  const colors = ["#c2576a", "#e88aa0", "#4a7fb8", "#8a74bd", "#f2b705"];
  for (let i = 0; i < 70; i++) {
    const el = document.createElement("span");
    el.className = "boom";
    el.textContent = icons[i % icons.length];
    el.style.color = colors[(i * 3) % colors.length];
    el.style.fontSize = 18 + Math.random() * 34 + "px";
    document.body.appendChild(el);
    const angle = Math.random() * Math.PI * 2, far = 150 + Math.random() * Math.max(innerWidth, innerHeight) * 0.5;
    const x = Math.cos(angle) * far, y = Math.sin(angle) * far;
    el.animate([
      { transform: "translate(-50%,-50%) scale(.2)", opacity: 1 },
      { transform: `translate(${x}px,${y}px) scale(1.4) rotate(${x}deg)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${x}px,${y + 220}px) scale(1) rotate(${x * 2}deg)`, opacity: 0 }
    ], { duration: 1400 + Math.random() * 700, easing: "cubic-bezier(.15,.7,.4,1)", fill: "forwards" })
      .onfinish = () => el.remove();
  }
}

/* ---------- roses, sunflowers + falling petals behind the final letter ---------- */
const leaf = a => `<path transform="rotate(${a} 60 60)" d="M60 60Q88 34 116 60Q88 86 60 60Z" fill="#5f8a5b"/>`;
const sunflower = leaf(20) + leaf(150) +
  Array.from({ length: 18 }, (_, i) => `<ellipse cx="60" cy="27" rx="9" ry="23" fill="${i % 2 ? "#f2b705" : "#ffd23f"}" transform="rotate(${i * 20} 60 60)"/>`).join("") +
  `<circle cx="60" cy="60" r="21" fill="#5a3418"/><circle cx="60" cy="60" r="15" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-dasharray="2 4"/>`;
const rose = leaf(-30) + leaf(100) +
  `<circle cx="60" cy="60" r="34" fill="#a8324a"/>` +
  [0, 72, 144, 216, 288].map(a => `<circle cx="60" cy="40" r="18" fill="#c2455d" stroke="#8f2439" stroke-width="2" transform="rotate(${a} 60 60)"/>`).join("") +
  `<circle cx="60" cy="60" r="19" fill="#b23650"/><path d="M60 62c-4-3 0-9 6-6s4 14-7 14-16-12-9-21 23-10 28 3" fill="none" stroke="#7d1d31" stroke-width="3" stroke-linecap="round"/>`;
$("finale").insertAdjacentHTML("beforeend", [["tl", sunflower, rose], ["tr", rose, sunflower], ["bl", rose, sunflower], ["br", sunflower, rose]]
  .map(([pos, big, small]) => `<div class="bunch ${pos}" aria-hidden="true"><svg viewBox="0 0 120 120">${big}</svg><svg viewBox="0 0 120 120">${small}</svg></div>`).join(""));
$("finale").insertAdjacentHTML("beforeend", `<div class="petals" aria-hidden="true">` +
  Array.from({ length: 28 }, (_, i) => `<i style="left:${(i * 37) % 100}%;--c:${["#c2455d", "#ffd23f", "#e88aa0", "#f2b705"][i % 4]};--d:${9 + i % 7}s;--w:${-i * 1.3}s;--x:${i % 2 ? 70 : -70}px"></i>`).join("") + `</div>`);
const calFlower = (svg, pos) => `<svg class="calfl ${pos}" viewBox="0 0 120 120" aria-hidden="true">${svg}</svg>`;
$("cal").insertAdjacentHTML("beforeend", calFlower(sunflower, "f1") + calFlower(rose, "f2") + calFlower(rose, "f3") + calFlower(sunflower, "f4"));
new IntersectionObserver(([e]) => { $("finale").classList.toggle("bloom", e.isIntersecting); }, { threshold: 0.25 }).observe($("fText"));
$("keys").onclick = e => { const b = e.target.closest(".k"); if (b) press(b.dataset.k); };
document.addEventListener("keydown", e => {
  if (!locked) return;
  if (/^\d$/.test(e.key)) press(e.key);
  else if (e.key === "Backspace") press("#");
  else if (e.key === "Escape") press("*");
});