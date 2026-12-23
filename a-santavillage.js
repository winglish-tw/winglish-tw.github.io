/* winglish.tw 閱讀館文章資料：Santa Has an Address（芬蘭聖誕老人村） */
window.ARTICLE = (function(){
const LEVELS = [
 { name:"Level 1", rec:"單字量約 2000",
   paras:[[0,1],[2,3,4,5,6],[7,8,9,10],[11,12,13]], figs:{2:"tour"}, heads:{1:"Welcome to the Village",2:"Half a Million Letters",3:"The Red Mailbox"},
   sents:[
    ["Where does Santa Claus live?","聖誕老人住在哪裡呢？"],
    ["If you ask people in Finland, they will give you his address!","如果你問芬蘭人，他們會直接把地址給你！"],
    ["Santa Claus Village is near the city of Rovaniemi, in the snowy north of Finland.","聖誕老人村就在芬蘭北部多雪的羅瓦涅米市附近。"],
    ["It is open every day of the year, so you can meet Santa even in July.","那裡一年到頭天天開放，所以就算是七月，你也見得到聖誕老人。"],
    ["There is a white line on the ground in the village.","村子的地上有一條白線。"],
    ["Step over it, and you enter the Arctic!","跨過去，你就進入北極圈了！"],
    ["You can also ride in a sleigh pulled by a reindeer.","你還可以坐馴鹿拉的雪橇。"],
    ["One of the most popular places in the village is Santa's post office.","村裡最受歡迎的地方之一，是聖誕老人的郵局。"],
    ["About half a million letters arrive there every year, and workers dressed as elves sort them by country.","每年大約有五十萬封信寄到那裡，打扮成小精靈的工作人員會按照國家把信分類。"],
    ["Many children ask for toys, and some ask Santa for advice.","很多小朋友要玩具，也有人請聖誕老人給點建議。"],
    ["Some little ones even send him their pacifiers to show that they are not babies anymore!","有些小小孩甚至把自己的奶嘴寄給他，表示自己已經不是小寶寶了！"],
    ["The post office has a special red mailbox, too.","郵局裡還有一個特別的紅色信箱。"],
    ["If you put a card in it in summer, the card will wait there and go out in time for Christmas.","如果你夏天把卡片投進去，卡片會在那裡等著，趕在聖誕節前才寄出。"],
    ["So, who would you like to send a card to?","那麼，你想寄一張卡片給誰呢？"]
 ]},
 { name:"Level 2", rec:"單字量約 4500",
   paras:[[0,1,2],[3,4,5,6],[7,8,9],[10,11,12],[13,14,15]], figs:{2:"tour"}, heads:{1:"Open All Year Round",2:"A Cabin in a Hurry",3:"Toys, Worries and Pacifiers",4:"Mind the Mailbox"},
   sents:[
    ["Most children believe that Santa Claus lives at the North Pole, but people in Finland politely disagree.","大多數小朋友相信聖誕老人住在北極，不過芬蘭人會很有禮貌地說：不是喔。"],
    ["According to them, his secret home is on Korvatunturi, a faraway mountain in Lapland whose name comes from the Finnish word for \"ear.\"","他們說，聖誕老人的祕密住處在科爾瓦山，那是拉普蘭一座遙遠的山，名字來自芬蘭文的「耳朵」。"],
    ["It is the perfect place, they say, for hearing the wishes of children all over the world.","他們說，那裡最適合傾聽全世界孩子的願望了。"],
    ["Since the mountain is so hard to reach, Santa meets his guests at Santa Claus Village, just outside the city of Rovaniemi.","因為那座山很難到達，聖誕老人改在羅瓦涅米市外的聖誕老人村接待客人。"],
    ["The village is open 365 days a year, which means that you can chat with Santa in the middle of July.","村子一年 365 天都開放，也就是說，你可以在七月中跟聖誕老人聊天。"],
    ["A white line on the ground marks the Arctic Circle, and visitors love taking photos as they cross it.","地上一條白線標示出北極圈，遊客最愛在跨過去的時候拍照。"],
    ["Nearby, reindeer wait patiently to pull sleighs across the snow.","附近還有馴鹿耐心等著，準備拉雪橇跑過雪地。"],
    ["The story of the village began in 1950, when Eleanor Roosevelt, a former First Lady of the United States, wanted to visit the Arctic Circle.","村子的故事從 1950 年開始，當時美國前第一夫人愛蓮娜．羅斯福想去北極圈看看。"],
    ["There was no building there to welcome her, so a local architect designed a wooden cabin overnight, and it was finished in less than two weeks.","那裡連一棟可以接待她的房子都沒有，於是當地一位建築師連夜設計出一間小木屋，不到兩週就蓋好了。"],
    ["The little cabin still stands today, right next to Santa's post office.","這間小木屋到今天都還在，就在聖誕老人郵局的旁邊。"],
    ["At the post office, workers dressed as elves handle about half a million letters a year from nearly 200 countries.","在郵局裡，打扮成小精靈的工作人員，每年要處理來自將近兩百個國家、大約五十萬封信。"],
    ["Many children ask for presents, while others share their worries or ask for advice.","很多孩子來要禮物，也有孩子分享自己的煩惱，或請聖誕老人給建議。"],
    ["Some toddlers even mail their pacifiers to Santa, proudly showing that they no longer need them.","有些學步的小小孩甚至把奶嘴寄給聖誕老人，得意地表示自己再也用不著了。"],
    ["Visitors can send mail from the village as well, and every card gets a special Arctic Circle postmark.","遊客也可以從村裡寄信，每張卡片都會蓋上特別的北極圈郵戳。"],
    ["Be careful which mailbox you choose, though!","不過，選信箱的時候可要小心！"],
    ["Anything dropped into the red one is kept until Christmas, so a birthday card mailed there in January may arrive almost a year late.","投進紅色信箱的東西都會留到聖誕節才寄，所以一月在那裡寄出的生日卡，可能會晚將近一年才到。"]
 ]},
 { name:"Level 3", rec:"單字量 7000 以上",
   paras:[[0,1,2,3,4],[5,6,7,8],[9,10,11],[12,13]], figs:{2:"tour"}, heads:{1:"Built in a Hurry",2:"What People Tell Santa",3:"Beware of the Red Mailbox"},
   sents:[
    ["Ask where Santa Claus resides, and most people will point vaguely toward the North Pole.","問聖誕老人住在哪裡，大多數人會含糊地指向北極。"],
    ["Finns, however, will supply a postal code: 96930, Arctic Circle, Finland.","芬蘭人卻會直接給你郵遞區號：芬蘭北極圈 96930。"],
    ["Strictly speaking, that is merely his office.","嚴格來說，那只是他的辦公室。"],
    ["His actual home, legend has it, is Korvatunturi, a remote fell in Lapland whose name derives from the Finnish word for \"ear,\" and from which he can supposedly hear the wishes of every child on Earth.","傳說他真正的家在科爾瓦山，那是拉普蘭一座偏遠的荒山，名字源自芬蘭文的「耳朵」，據說他在那裡聽得見地球上每個孩子的願望。"],
    ["As the fell is all but inaccessible to tourists, Santa conveniently receives them at Santa Claus Village, on the outskirts of Rovaniemi, 365 days a year.","由於遊客幾乎到不了那座山，聖誕老人便很貼心地在羅瓦涅米市郊的聖誕老人村接待大家，全年 365 天無休。"],
    ["The village owes its existence to a burst of frantic improvisation.","這座村子的誕生，要歸功於一陣手忙腳亂的臨時應變。"],
    ["When word came in 1950 that Eleanor Roosevelt, the former American First Lady, wished to see the Arctic Circle, there was not a single building there in which to receive her.","1950 年，消息傳來，說美國前第一夫人愛蓮娜．羅斯福想看看北極圈，而那裡竟然連一棟可以接待她的房子也沒有。"],
    ["A local architect designed a log cabin overnight, workers rushed to complete it in time for her visit, and it stands there to this day.","當地一位建築師連夜設計出一間原木小屋，工人趕在她來訪前完工，小屋至今仍屹立在那裡。"],
    ["Nowadays more than 700,000 visitors a year come to straddle the white line that marks the Arctic Circle, most of them unaware that the real one is slowly creeping north.","如今每年有超過七十萬名遊客前來，雙腳跨在標示北極圈的白線兩側，大多不知道真正的北極圈正慢慢往北移。"],
    ["The true heart of the village, though, is its post office, where multilingual elves deal with roughly half a million letters a year.","不過，村子真正的核心是郵局，會說多種語言的小精靈每年在這裡處理大約五十萬封信。"],
    ["Alongside the predictable pleas for toys come confidences about family life, worries about the state of the world and, from toddlers eager to prove their maturity, used pacifiers.","除了意料之中的討玩具，還有家庭生活的心事、對世界局勢的擔憂，以及急著證明自己長大了的小小孩寄來的二手奶嘴。"],
    ["Adults write too, often to wish for world peace, which is rather harder to gift-wrap.","大人也會寫信，常常是祈求世界和平，這份禮物包裝起來可就難多了。"],
    ["Should you mail a card there yourself, beware of the red mailbox, whose contents are held back until Christmas, however urgent they may be.","如果你自己要在那裡寄卡片，請當心那個紅色信箱：裡面的東西不管多緊急，都會扣到聖誕節才寄。"],
    ["Skeptics may dismiss the whole enterprise as clever marketing, and they have a point; yet few of them, one suspects, can resist mailing a card before they leave.","愛懷疑的人或許會說這一切不過是高明的行銷，這話也有道理；但讓人忍不住猜想，他們離開前恐怕也很少有人忍得住不寄一張卡片。"]
 ]}
];

const GLOSS = {
  santa:["n.","Santa Claus 聖誕老人"], claus:["n.","Santa Claus 聖誕老人"], finland:["n.","芬蘭"], finnish:["adj.","芬蘭的；芬蘭文的"], finn:["n.","芬蘭人"], address:["n.","地址"], village:["n.","村莊"], rovaniemi:["n.","羅瓦涅米（芬蘭北部城市）"], snowy:["adj.","多雪的"], north:["n.","北方"], july:["n.","七月"], january:["n.","一月"],
  ground:["n.","地面"], step:["v.","跨步；踩"], enter:["v.","進入"], arctic:["n.","北極地區；the Arctic Circle 北極圈"], circle:["n.","圓圈；the Arctic Circle 北極圈"], ride:["v.","乘坐"], sleigh:["n.","雪橇"], pull:["v.","拉"], reindeer:["n.","馴鹿"], popular:["adj.","受歡迎的"], post:["n.","郵政；post office 郵局"], office:["n.","辦公室；post office 郵局"],
  half:["n.","一半"], million:["n.","百萬"], letter:["n.","信"], arrive:["v.","到達"], worker:["n.","工作人員"], dressed:["adj.","打扮成…的（dressed as）"], elves:["n.","小精靈（elf 的複數）"], sort:["v.","分類"], country:["n.","國家"], countrie:["n.","國家"], advice:["n.","建議"], pacifier:["n.","奶嘴"], anymore:["adv.","（不）再"], babie:["n.","嬰兒"], special:["adj.","特別的"], mailbox:["n.","信箱"], card:["n.","卡片"], christmas:["n.","聖誕節"],
  believe:["v.","相信"], pole:["n.","the North Pole 北極"], politely:["adv.","有禮貌地"], disagree:["v.","不同意"], according:["prep.","according to 根據"], secret:["adj.","祕密的"], korvatunturi:["n.","科爾瓦山（傳說中聖誕老人的家）"], faraway:["adj.","遙遠的"], mountain:["n.","山"], lapland:["n.","拉普蘭（芬蘭最北的地區）"], perfect:["adj.","完美的"], wish:["n.","願望；v. 希望"], wishe:["n.","願望"], reach:["v.","到達"], guest:["n.","客人"],
  chat:["v.","聊天"], middle:["n.","中間"], mark:["v.","標示"], visitor:["n.","遊客"], photo:["n.","照片"], cross:["v.","越過"], nearby:["adv.","在附近"], patiently:["adv.","耐心地"], former:["adj.","前任的"], lady:["n.","First Lady 第一夫人"], building:["n.","建築物"], welcome:["v.","歡迎"], local:["adj.","當地的"], architect:["n.","建築師"], design:["v.","設計"], wooden:["adj.","木造的"], cabin:["n.","小木屋"], overnight:["adv.","一夜之間；連夜"], finish:["v.","完成"], hurry:["n.","匆忙"],
  handle:["v.","處理"], nearly:["adv.","將近"], present:["n.","禮物"], share:["v.","分享"], worry:["n.","煩惱；擔憂"], toddler:["n.","學步的幼兒"], mail:["v.","郵寄"], proudly:["adv.","得意地；驕傲地"], postmark:["n.","郵戳"], careful:["adj.","小心的"], choose:["v.","選擇"], drop:["v.","投入；丟下"], dropp:["v.","投入（drop）"], birthday:["n.","生日"], mind:["v.","當心"],
  reside:["v.","居住"], vaguely:["adv.","含糊地"], toward:["prep.","朝向"], supply:["v.","提供"], postal:["adj.","郵政的；postal code 郵遞區號"], code:["n.","代碼"], strictly:["adv.","strictly speaking 嚴格來說"], merely:["adv.","僅僅"], actual:["adj.","真正的"], legend:["n.","傳說；legend has it 傳說"], remote:["adj.","偏遠的"], fell:["n.","（北歐的）荒山；高地"], derive:["v.","derive from 源自"], supposedly:["adv.","據說"], inaccessible:["adj.","難以到達的"],
  tourist:["n.","觀光客"], conveniently:["adv.","便利地"], receive:["v.","接待；收到"], outskirts:["n.","市郊；外圍"], owe:["v.","owe A to B 把 A 歸功於 B"], existence:["n.","存在"], burst:["n.","一陣；爆發"], frantic:["adj.","手忙腳亂的"], improvisation:["n.","臨時應變；即興"], word:["n.","消息；字詞"], single:["adj.","單一的"], log:["n.","原木"], rush:["v.","趕；急忙"], complete:["v.","完成"], nowadays:["adv.","如今"], straddle:["v.","跨坐；兩腳跨在…兩側"], unaware:["adj.","不知道的"], creep:["v.","緩慢移動"],
  multilingual:["adj.","會說多種語言的"], deal:["v.","deal with 處理"], roughly:["adv.","大約"], alongside:["prep.","在…之外；和…一起"], predictable:["adj.","可預料的"], plea:["n.","懇求"], confidence:["n.","心事；信任；信心"], state:["n.","狀況"], eager:["adj.","急切的"], prove:["v.","證明"], maturity:["n.","成熟"], adult:["n.","成人"], peace:["n.","和平"], wrap:["v.","包裝"], "gift-wrap":["v.","用禮物紙包裝"], beware:["v.","當心"], content:["n.","內容物"], urgent:["adj.","緊急的"],
  skeptic:["n.","懷疑論者"], dismiss:["v.","dismiss A as B 認為 A 不過是 B 而不予理會"], enterprise:["n.","事業；計畫"], clever:["adj.","聰明的；高明的"], marketing:["n.","行銷"], suspect:["v.","猜想；懷疑"], resist:["v.","忍住；抗拒"]
};
const KEY = [["address","snowy","ground","sleigh","reindeer","popular","arrive","sort","advice","mailbox"],
             ["politely","disagree","secret","mark","patiently","architect","cabin","handle","worry","toddler","proudly","postmark"],
             ["reside","vaguely","derive","supposedly","inaccessible","outskirts","frantic","improvisation","straddle","multilingual","plea","maturity","skeptic","dismiss"]];

const DEFS = {
  "address": "the details of where someone lives or where a building is",
  "snowy": "covered with snow or having a lot of snow",
  "ground": "the surface of the earth that you stand on",
  "sleigh": "a vehicle that is pulled over snow by animals",
  "reindeer": "a large deer that lives in cold northern areas",
  "popular": "liked by many people",
  "arrive": "to get to a place",
  "sort": "to put things into groups or in order",
  "advice": "ideas about what someone should do",
  "mailbox": "a box where people put letters to be sent",
  "politely": "in a way that shows good manners",
  "disagree": "to have a different opinion from someone",
  "secret": "known by only a few people and not told to others",
  "mark": "to show where something is",
  "patiently": "in a calm way, without getting angry about waiting",
  "architect": "a person whose job is to design buildings",
  "cabin": "a small house made of wood, often in the forest or mountains",
  "handle": "to deal with something",
  "worry": "a problem that makes you feel anxious",
  "toddler": "a young child who has just learned to walk",
  "proudly": "in a way that shows you are pleased with what you have done",
  "postmark": "an official mark on a letter showing where and when it was sent",
  "reside": "to live in a particular place",
  "vaguely": "in a way that is not clear or exact",
  "derive": "to come from something (derive from)",
  "supposedly": "according to what people say, though it may not be true",
  "inaccessible": "very difficult or impossible to reach",
  "outskirts": "the parts of a city that are farthest from the center",
  "frantic": "done in a great hurry and in a disorganized way",
  "improvisation": "making or doing something quickly without planning",
  "straddle": "to stand or sit with one leg on each side of something",
  "multilingual": "able to speak several languages",
  "plea": "an urgent or emotional request",
  "maturity": "the quality of behaving like an adult",
  "skeptic": "a person who doubts that something is true",
  "dismiss": "to decide that something is not worth taking seriously"
};

const USAGE = {
  "address": ["home address · email address · change of address", "Please write your name and address on the box.", "請在箱子上寫下你的姓名和地址。"],
  "snowy": ["a snowy day · snowy mountains · cold and snowy", "We walked home on a cold and snowy night.", "我們在一個又冷又下雪的夜晚走路回家。"],
  "ground": ["on the ground · above ground · hit the ground", "The ground was wet after the rain.", "下過雨後，地面濕濕的。"],
  "sleigh": ["a sleigh ride · sleigh bells · pull a sleigh", "The children sang songs during the sleigh ride.", "孩子們坐雪橇時一路唱歌。"],
  "reindeer": ["a herd of reindeer · reindeer antlers · wild reindeer", "Both male and female reindeer have antlers.", "公馴鹿和母馴鹿都有鹿角。"],
  "popular": ["be popular with … · a popular singer · become popular", "This night market is popular with tourists.", "這個夜市很受觀光客歡迎。"],
  "arrive": ["arrive at school · arrive in Taipei · arrive on time", "The train arrived in Tainan on time.", "火車準時抵達台南。"],
  "sort": ["sort the trash · sort A into B · sort by size", "We have to sort the trash before we throw it away.", "丟垃圾之前，我們必須先分類。"],
  "advice": ["give sb advice · a piece of advice · take sb's advice", "My aunt gave me a good piece of advice.", "阿姨給了我一個很好的建議。"],
  "mailbox": ["a red mailbox · check the mailbox · put sth in the mailbox", "Dad checks the mailbox every evening.", "爸爸每天傍晚都會看信箱。"],
  "politely": ["ask politely · politely refuse · smile politely", "She politely refused the second bowl of rice.", "她禮貌地婉拒了第二碗飯。"],
  "disagree": ["disagree with sb · disagree about sth · strongly disagree", "My brother and I always disagree about what to watch.", "我和弟弟對要看什麼節目總是意見不合。"],
  "secret": ["a secret recipe · keep sth secret · a secret door", "Grandma has a secret recipe for beef noodles.", "奶奶有一份牛肉麵的祕密食譜。"],
  "mark": ["mark the spot · mark A with B · mark sth on a map", "He marked the best beaches on the map.", "他在地圖上標出最棒的海灘。"],
  "patiently": ["wait patiently · listen patiently · explain patiently", "The dog waited patiently outside the store.", "那隻狗在店外耐心等候。"],
  "architect": ["a famous architect · work as an architect · landscape architect", "The museum was designed by a famous architect.", "這座博物館由一位知名建築師設計。"],
  "cabin": ["a log cabin · a wooden cabin · a cabin in the woods", "We stayed in a wooden cabin on Alishan.", "我們住在阿里山的一間小木屋。"],
  "handle": ["handle a problem · handle with care · hard to handle", "One clerk had to handle all the orders.", "一名店員得處理所有訂單。"],
  "worry": ["share one's worries · a big worry · worry about", "She told her best friend all her worries.", "她把所有煩惱都告訴最好的朋友。"],
  "toddler": ["a curious toddler · babies and toddlers", "The toddler laughed and ran after the bubbles.", "那個小小孩笑著追泡泡跑。"],
  "proudly": ["proudly announce · smile proudly · proudly present", "He proudly showed us the cake he had baked.", "他得意地讓我們看他烤的蛋糕。"],
  "postmark": ["a special postmark · a clear postmark · the date on the postmark", "The postmark shows that the letter was sent from Penghu.", "郵戳顯示這封信是從澎湖寄出的。"],
  "reside": ["reside in … · reside abroad · currently reside", "The writer now resides in a quiet town in Hualien.", "那位作家現在住在花蓮一個安靜的小鎮。"],
  "vaguely": ["vaguely remember · vaguely familiar · answer vaguely", "I vaguely remember meeting him at a wedding.", "我依稀記得在一場婚禮上見過他。"],
  "derive": ["derive from … · be derived from · derive pleasure from", "Many English words derive from Latin.", "許多英文字源自拉丁文。"],
  "supposedly": ["supposedly true · supposedly haunted · is supposedly", "This spring water is supposedly good for the skin.", "據說這種泉水對皮膚很好。"],
  "inaccessible": ["inaccessible to sb · inaccessible by car · remote and inaccessible", "The beach is inaccessible by car, so we had to walk.", "車子開不到那片海灘，我們只好用走的。"],
  "outskirts": ["on the outskirts of … · city outskirts", "They bought a house on the outskirts of Taichung.", "他們在台中市郊買了一間房子。"],
  "frantic": ["a frantic search · frantic with worry · a frantic rush", "There was a frantic rush for the last train.", "大家手忙腳亂地趕末班車。"],
  "improvisation": ["musical improvisation · a bit of improvisation · improvisation skills", "With a little improvisation, she turned leftovers into a feast.", "靠著一點臨機應變，她把剩菜變成一頓大餐。"],
  "straddle": ["straddle a border · straddle a bike · straddle the line", "He straddled the motorcycle and put on his helmet.", "他跨坐上機車，戴好安全帽。"],
  "multilingual": ["multilingual staff · a multilingual country · multilingual signs", "The hotel has multilingual staff to help guests.", "這家飯店有會說多種語言的員工協助客人。"],
  "plea": ["a plea for help · make a plea · ignore a plea", "The shelter made a plea for blankets and food.", "收容所懇請大家捐贈毛毯和食物。"],
  "maturity": ["show maturity · reach maturity · a lack of maturity", "She showed great maturity in dealing with the problem.", "她處理這個問題時表現得非常成熟。"],
  "skeptic": ["convince the skeptics · a climate skeptic · remain a skeptic", "The amazing results convinced even the skeptics.", "驚人的成果連懷疑的人都信服了。"],
  "dismiss": ["dismiss A as B · dismiss an idea · dismiss a rumor", "Don't dismiss her idea as a joke.", "不要把她的點子當成玩笑而不當一回事。"]
};

const FIGS = {
  tour:{svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Four stops in Santa Claus Village" style="display:block;width:100%;height:auto;border-radius:6px;background:#E8F1F7">
<path d="M0 128 C70 104 130 118 196 106 S330 122 402 104 S540 116 600 102 V176 H0Z" fill="#D3E3EE"/>
<g stroke-linejoin="round"><path d="M160 150 C154 146 152 142 150 137 C154 137 156 136 158 134 C153 129 152 125 151 120 C154 121 157 120 158 118 C156 110 160 101 163 95 C167 102 170 111 169 118 C171 120 173 121 176 120 C175 126 173 130 169 134 C171 136 174 137 177 137 C175 143 172 147 167 150Z" fill="#6F9C86" stroke="#44695A" stroke-width="1.6"/><path d="M448 152 C441 147 439 142 437 136 C441 137 444 135 446 133 C441 128 439 123 438 117 C442 118 445 117 447 114 C445 105 449 96 453 89 C457 97 461 106 460 114 C462 117 464 118 468 117 C466 124 464 129 460 133 C462 135 465 137 469 136 C467 143 463 149 457 152Z" fill="#6F9C86" stroke="#44695A" stroke-width="1.6"/></g>
<path d="M0 158 C90 148 180 162 300 154 S500 150 600 160 V190 H0Z" fill="#FBFDFF"/>
<path d="M24 172 C120 166 210 178 300 171 S480 166 578 174" fill="none" stroke="#7C8AA3" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="2 8"/>
<g transform="translate(80,164)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-4 0 C-3 -24 -4 -52 -3 -80 L5 -80 C6 -52 5 -24 6 0Z" fill="#A9754A" stroke="#6A4527" stroke-width="2"/>
<path d="M-36 -76 C-14 -79 12 -78 30 -76 L42 -65 L30 -54 C10 -52 -14 -52 -36 -54 C-35 -61 -35 -69 -36 -76Z" fill="#FFF4DC" stroke="#6A4527" stroke-width="2.2"/>
<path d="M-24 -65 C-10 -66 8 -66 22 -65 M15 -71 L23 -65 L15 -59" fill="none" stroke="#CF4A41" stroke-width="2.6"/>
<path d="M-46 7 C-16 4 18 9 48 5" fill="none" stroke="#7C8AA3" stroke-width="10"/><path d="M-46 7 C-16 4 18 9 48 5" fill="none" stroke="#FFFFFF" stroke-width="6.5"/></g>
<g transform="translate(226,164)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-38 -44 C-42 -28 -34 -14 -20 -12 C0 -10 18 -11 32 -14 C40 -22 40 -34 36 -44 C30 -34 20 -30 8 -30 C-10 -29 -26 -32 -38 -44Z" fill="#CF4A41" stroke="#7E241F" stroke-width="2.2"/>
<path d="M-30 -30 C-14 -22 14 -21 34 -27" fill="none" stroke="#FFD98A" stroke-width="2.4"/>
<path d="M-42 3 C-20 6 18 6 42 2 C52 -1 53 -13 45 -15 M-22 -11 C-23 -5 -23 -1 -24 4 M20 -11 C21 -5 21 -1 22 4" fill="none" stroke="#6A4527" stroke-width="2.6"/>
<path d="M-14 -32 C-18 -46 -6 -56 4 -54 C16 -54 20 -42 15 -32Z" fill="#C7A36B" stroke="#6A4527" stroke-width="2"/><path d="M-6 -53 C-4 -60 6 -61 8 -54" fill="none" stroke="#6A4527" stroke-width="2.2"/></g>
<g transform="translate(374,164)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-34 0 C-35 -14 -35 -28 -34 -40 C-12 -42 12 -42 34 -40 C35 -28 35 -14 34 0Z" fill="#B98455" stroke="#6A4527" stroke-width="2.2"/>
<path d="M-34 -30 C-12 -31 12 -31 34 -30 M-34 -20 C-12 -21 12 -21 34 -20 M-34 -10 C-12 -11 12 -11 34 -10" fill="none" stroke="#8A5C36" stroke-width="1.6"/>
<path d="M-44 -38 C-28 -50 -12 -64 0 -74 C14 -63 30 -50 45 -38 C28 -41 -28 -41 -44 -38Z" fill="#FFFFFF" stroke="#8D98A8" stroke-width="2.2"/>
<path d="M-8 0 C-9 -10 -9 -20 -8 -27 C-3 -29 4 -29 9 -27 C10 -20 10 -10 9 0Z" fill="#7A4E2C" stroke="#54341B" stroke-width="1.8"/><path d="M17 -27 C21 -28 25 -28 28 -27 L28 -16 C25 -15 21 -15 17 -16Z" fill="#FFD98A" stroke="#54341B" stroke-width="1.6"/></g>
<g transform="translate(518,164)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-6 0 C-5 -8 -5 -14 -5 -20 L6 -20 C6 -14 6 -8 7 0Z" fill="#8D98A8" stroke="#4A536B" stroke-width="1.8"/>
<path d="M-24 -18 C-25 -32 -25 -46 -24 -56 C-22 -72 22 -73 25 -56 C26 -46 26 -32 25 -18 C10 -16 -10 -16 -24 -18Z" fill="#CF4A41" stroke="#7E241F" stroke-width="2.4"/>
<path d="M-15 -50 C-5 -51 6 -51 16 -50" stroke="#54170F" stroke-width="4" fill="none"/>
<path d="M-13 -41 C-4 -42 5 -42 14 -41 L14 -27 C5 -26 -4 -26 -13 -27Z" fill="#FFFDF6" stroke="#7E241F" stroke-width="1.6"/><path d="M-13 -40 C-6 -34 -2 -32 1 -32 C5 -33 9 -36 14 -40" fill="none" stroke="#7E241F" stroke-width="1.4"/>
<path d="M-23 -62 C-14 -72 14 -73 24 -61 C14 -65 -12 -66 -23 -62Z" fill="#FFFFFF" stroke="#B9C4D0" stroke-width="1.2"/></g>
<rect x="0" y="190" width="600" height="110" fill="#FBFDFF"/>
<g font-family="Noto Sans TC,sans-serif" text-anchor="middle" fill="#1A2238">
<text x="80" y="212" font-size="13" font-weight="700">Arctic Circle line</text><text x="80" y="230" font-size="11" fill="#4A536B">跨過白線，進入北極圈</text>
<text x="226" y="212" font-size="13" font-weight="700">Sleigh ride</text><text x="226" y="230" font-size="11" fill="#4A536B">坐馴鹿拉的雪橇</text>
<text x="374" y="212" font-size="13" font-weight="700">The 1950 cabin</text><text x="374" y="230" font-size="11" fill="#4A536B">村裡的第一間小木屋</text>
<text x="518" y="212" font-size="13" font-weight="700">Red mailbox</text><text x="518" y="230" font-size="11" fill="#4A536B">聖誕節才寄的信箱</text>
<text x="300" y="272" font-size="13" font-weight="700">Four things to see in Santa Claus Village</text></g>
</svg>`,
    cap:"聖誕老人村必看的四個地方。",
    credit:"圖解：winglish.tw"}
};

const QUIZ = [
 [
  {q:"1. What is the passage mainly about?", tag:"主旨",
   opts:["How to write a good Christmas card","A village where people can meet Santa","How reindeer live in the snowy north","A child who worked at a post office"], a:1,
   exp:"全文介紹芬蘭的聖誕老人村，可以見聖誕老人、坐雪橇、寄信，答案是 (B)。"},
  {q:"2. Why do some little children send Santa their pacifiers?", tag:"細節",
   opts:["They want Santa to fix them.","They want to get new ones.","Santa asked them to do so.","They are not babies anymore."], a:3,
   exp:"第三段說 to show that they are not babies anymore（表示自己不是小寶寶了），答案是 (D)。"},
  {q:"3. Which of the following is TRUE according to the passage?", tag:"是非",
   opts:["The village is open in summer, too.","The village is in the south of Finland.","The red mailbox is only for children.","Santa gets about 500 letters a year."], a:0,
   exp:"(A) 正確，第二段說村子天天開放，七月也見得到聖誕老人。(B) 在芬蘭北部；(C) 文中沒有這樣說；(D) 是大約五十萬封。"}
 ],
 [
  {q:"1. Which of the following is the best title for the passage?", tag:"主旨",
   opts:["The Long History of the Postmark","How to Find the North Pole","The Village Where Santa Works","Eleanor Roosevelt's Trips Abroad"], a:2,
   exp:"全文介紹聖誕老人在哪裡見客、村子的由來和郵局的工作，最好的標題是 (C)。"},
  {q:"2. According to Finnish people, why is Korvatunturi perfect for Santa?", tag:"細節",
   opts:["He can hear children's wishes there.","It is close to a large airport.","Reindeer can find food there.","It is easy for guests to visit."], a:0,
   exp:"第一段說山名來自「耳朵」，是 the perfect place for hearing the wishes of children（最適合傾聽孩子願望的地方），答案是 (A)。"},
  {q:"3. Why was the wooden cabin built in 1950?", tag:"因果",
   opts:["To store letters for Santa","To welcome a special guest","To keep the reindeer warm","To sell cards to visitors"], a:1,
   exp:"第三段說羅斯福夫人想參觀北極圈，但那裡沒有房子可以接待她，所以趕蓋了小木屋，答案是 (B)。"},
  {q:"4. What can we infer about a letter put in the red mailbox in March?", tag:"推論",
   opts:["It will be sent back to the writer.","It will be read aloud by an elf.","It will arrive in a few days.","It will not be sent for months."], a:3,
   exp:"最後一段說投進紅色信箱的東西會 kept until Christmas（留到聖誕節），三月投的信要等好幾個月才會寄出，答案是 (D)。"}
 ],
 [
  {q:"1. What is the passage mainly about?", tag:"主旨",
   opts:["The reasons children stop believing in Santa","The problems tourism has brought to Lapland","The origin and charm of Santa's Finnish village","The way the Arctic Circle was first measured"], a:2,
   exp:"文章介紹聖誕老人村怎麼來的，以及郵局和信件有趣的地方，答案是 (C)。"},
  {q:"2. The word \"inaccessible\" in the first paragraph is closest in meaning to ______.", tag:"字義",
   opts:["hard to get to","easy to forget","cheap to visit","famous for snow"], a:0,
   exp:"因為遊客幾乎到不了那座山，聖誕老人才改在村子裡接待大家，inaccessible 是「難以到達的」，答案是 (A)。"},
  {q:"3. What does the writer suggest about the first cabin?", tag:"推論",
   opts:["It was moved from another town.","It was put up in a great hurry.","It was designed by Mrs. Roosevelt.","It was torn down after her visit."], a:1,
   exp:"第二段說 frantic improvisation、designed a log cabin overnight、workers rushed，可見是匆忙趕出來的，答案是 (B)。(D) 錯，小屋至今還在。"},
  {q:"4. Why does the writer say that world peace is \"rather harder to gift-wrap\"?", tag:"推論",
   opts:["To complain about the price of wrapping paper","To show that adults never get any presents","To explain how the elves prepare gifts","To joke that it is not an easy wish to grant"], a:3,
   exp:"世界和平不是能包起來送的東西，作者用幽默的說法表示這個願望很難實現，答案是 (D)。"},
  {q:"5. Which of the following is NOT mentioned in the passage?", tag:"細節",
   opts:["The postal code of the village","The number of visitors each year","The price of mailing a postcard","The origin of Korvatunturi's name"], a:2,
   exp:"(A) 96930、(B) 超過七十萬人、(D) 源自「耳朵」，文中都有提到。文章沒有說寄明信片要多少錢，答案是 (C)。"}
 ]
];

const IMG="https://upload.wikimedia.org/wikipedia/commons/";
const FN="%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D0%BD%D1%8B%D0%B9_%D0%BE%D0%BB%D0%B5%D0%BD%D1%8C_%D0%B2_%D1%83%D0%BF%D1%80%D1%8F%D0%B6%D0%BA%D0%B5.jpg";
const META = {
 id:"santavillage", title:"Santa Has an Address", category:"文化節慶",
 dek:"聖誕老人住在哪裡？芬蘭人會直接給你地址！在北極圈上的聖誕老人村，你七月也能跟聖誕老人聊天，還能坐馴鹿雪橇、到小精靈的郵局寄卡片。每年有五十萬封信寄到這裡，有人要玩具，有人問建議，還有小小孩把奶嘴也寄來了。",
 date:"2026/12/24",
 hero:`<img class="photo" src="${IMG}thumb/0/09/${FN}/1280px-${FN}" data-local="${IMG}0/09/${FN}" alt="A reindeer with a sleigh in the snow at Santa Claus Village" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.dataset.local}else{this.remove()}">
<svg viewBox="0 0 800 420" aria-hidden="true"><rect width="800" height="420" fill="#2B3F63"/><path d="M0 120 C160 60 300 150 460 80 S700 90 800 50 V110 C680 150 560 120 440 150 S160 130 0 190Z" fill="#6FCFA8" opacity=".35"/><path d="M0 330 C200 306 420 344 800 314 V420 H0Z" fill="#F3F7FB"/><g transform="translate(400,336) scale(2.6)" stroke-linejoin="round"><path d="M-34 0 C-35 -14 -35 -28 -34 -40 C-12 -42 12 -42 34 -40 C35 -28 35 -14 34 0Z" fill="#B98455" stroke="#6A4527" stroke-width="2"/><path d="M-44 -38 C-28 -50 -12 -64 0 -74 C14 -63 30 -50 45 -38 C28 -41 -28 -41 -44 -38Z" fill="#fff" stroke="#8D98A8" stroke-width="2"/><path d="M-8 0 C-9 -10 -9 -20 -8 -27 C-3 -29 4 -29 9 -27 C10 -20 10 -10 9 0Z" fill="#7A4E2C"/><path d="M17 -27 L28 -27 L28 -16 L17 -16Z" fill="#FFD98A"/></g><g fill="#fff" opacity=".85"><circle cx="90" cy="70" r="3"/><circle cx="230" cy="40" r="2.4"/><circle cx="560" cy="200" r="2.8"/><circle cx="700" cy="180" r="2.4"/><circle cx="140" cy="250" r="2.6"/></g></svg>
<figcaption>聖誕老人村裡，拉著雪橇的馴鹿正低頭找東西吃。<span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:${FN}" target="_blank" rel="noopener">Alyunina / Wikimedia Commons</a>（<a href="https://creativecommons.org/licenses/by/4.0/deed.zh_TW" target="_blank" rel="noopener">CC BY 4.0</a>）</span></figcaption>`,
 fact:"聖誕老人的芬蘭文是 Joulupukki，字面意思竟然是「聖誕山羊」！因為芬蘭從前有個習俗，會有人打扮成山羊的樣子，在節日期間挨家挨戶拜訪。後來山羊慢慢變成了送禮物的聖誕老人，名字卻一直留到今天。",
 next:{title:"A Christmas Carol: Three Ghosts and a Second Chance", href:"read.html#carol"}
};


/* 導讀模式＋單字小練習 */
const GUIDE = [
 [
  {after:1, q:"What happens when you step over the white line?", opts:["You enter the Arctic.","You meet a reindeer.","You leave Finland."], a:0, hint:"看 Step over it, and you…"},
  {after:2, q:"How do the workers sort the letters?", opts:["By country","By color","By size"], a:0, hint:"看 workers dressed as elves sort them…"},
  {after:3, q:"When does a card in the red mailbox go out?", opts:["In time for Christmas","On the same day","At the end of summer"], a:0, hint:"看 the card will wait there and go out…"}
 ],
 [
  {after:0, q:"What does the name Korvatunturi come from?", opts:["The Finnish word for \"ear\"","The Finnish word for \"snow\"","The Finnish word for \"gift\""], a:0, hint:"看 whose name comes from…"},
  {after:2, q:"How long did it take to finish the cabin?", opts:["Less than two weeks","Almost two months","More than a year"], a:0, hint:"看 it was finished in…"},
  {after:3, q:"Besides asking for presents, what do some children do?", opts:["Share their worries","Send Santa money","Draw maps for elves"], a:0, hint:"看 while others share…"}
 ],
 [
  {after:0, q:"Why does Santa receive tourists at the village?", opts:["His real home is hard to reach.","His real home is being repaired.","His real home is too small."], a:0, hint:"看 As the fell is all but inaccessible…"},
  {after:1, q:"What are most visitors unaware of?", opts:["The real Arctic Circle is moving.","The white line is made of snow.","The cabin was built in 1950."], a:0, hint:"看 most of them unaware that…"},
  {after:2, q:"What do adults often wish for in their letters?", opts:["World peace","A new house","More holidays"], a:0, hint:"看 Adults write too, often to wish for…"}
 ]
];
const VPRAC = [
 [
  {s:"Please write your ____ here so we can send you the book.", opts:["address","sleigh","ground","advice"], a:0, w:"address"},
  {s:"I don't know what to do. Can you give me some ____?", opts:["advice","mailbox","ground","reindeer"], a:0, w:"advice"},
  {s:"The bus will ____ at the station at nine.", opts:["arrive","sort","address","ground"], a:0, w:"arrive"},
  {s:"This song is very ____ with teenagers.", opts:["popular","snowy","ground","sleigh"], a:0, w:"popular"},
  {s:"Please ____ these socks by color.", opts:["sort","arrive","advice","address"], a:0, w:"sort"}
 ],
 [
  {s:"The ____ drew a plan for our new library.", opts:["architect","toddler","cabin","worry"], a:0, w:"architect"},
  {s:"We waited ____ in line for an hour.", opts:["patiently","proudly","secret","cabin"], a:0, w:"patiently"},
  {s:"I ____ with you. I think the first movie was better.", opts:["disagree","handle","mark","postmark"], a:0, w:"disagree"},
  {s:"They spent the weekend in a small ____ in the woods.", opts:["cabin","toddler","worry","architect"], a:0, w:"cabin"},
  {s:"The ____ took his first steps and smiled at his mom.", opts:["toddler","architect","cabin","secret"], a:0, w:"toddler"}
 ],
 [
  {s:"They live on the ____ of the city, far from the noisy center.", opts:["outskirts","pleas","skeptics","maturity"], a:0, w:"outskirts"},
  {s:"The mountain village is ____ in winter because the only road is closed.", opts:["inaccessible","multilingual","frantic","supposedly"], a:0, w:"inaccessible"},
  {s:"Our guide is ____; she speaks English, Japanese and Thai.", opts:["multilingual","frantic","inaccessible","vaguely"], a:0, w:"multilingual"},
  {s:"The word \"piano\" is ____ from Italian.", opts:["derived","resided","straddled","dismissed"], a:0, w:"derive"},
  {s:"He made a ____ search for his passport an hour before the flight.", opts:["frantic","multilingual","inaccessible","skeptic"], a:0, w:"frantic"}
 ]
];
return Object.assign(META,{LEVELS,GLOSS,KEY,DEFS,FIGS,QUIZ,USAGE,GUIDE,VPRAC});
})();
