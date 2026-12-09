/* winglish.tw 閱讀館文章資料：From Circuits to Creeks（好書介紹：她的名字叫安地斯．亞馬遜） */
window.ARTICLE = (function(){
const LEVELS = [
 { name:"Level 1", rec:"單字量約 2000",
   paras:[[0,1,2],[3,4,5,6,7],[8,9,10,11,12,13],[14,15,16,17]], figs:{2:"timeline"}, heads:{1:"Life by the River",2:"Eight Months in South America",3:"A Book Everyone Wants"},
   sents:[
    ["Yang Li-bo studied electrical engineering at National Taiwan University, one of the best schools in Taiwan.","楊理博在台灣最好的學校之一──台灣大學唸電機工程。"],
    ["Many of his classmates now work for big tech companies.","他的很多同學現在都在大型科技公司上班。"],
    ["But Yang decided to live a very different life.","但是楊理博決定過一種非常不一樣的生活。"],
    ["About eight years ago, he and his wife, Xiaoyu, moved to the mountains of Taitung.","大約八年前，他和太太小魚搬到了台東的山裡。"],
    ["They live in a small house next to a river.","他們住在河邊的一間小房子裡。"],
    ["The rent is only NT$3,000 a month.","房租一個月只要新台幣三千元。"],
    ["Yang grows vegetables and catches fish in the river.","楊理博自己種菜，也在河裡抓魚。"],
    ["Xiaoyu was a teacher, and now she teaches part-time and works as an English interpreter.","小魚以前是老師，現在她當代課老師，也做英文口譯。"],
    ["In 2023, the couple traveled to South America with only their backpacks.","2023 年，這對夫妻只背著背包就去了南美洲旅行。"],
    ["They did not book any hotels.","他們沒有預訂任何旅館。"],
    ["Instead, they lived with local families.","他們反而是和當地的家庭住在一起。"],
    ["In the Andes Mountains, they dug potatoes.","在安地斯山上，他們挖馬鈴薯。"],
    ["In the Amazon rainforest, they caught fish and picked plants.","在亞馬遜雨林裡，他們抓魚、採植物。"],
    ["Later, Yang wrote a book about the trip, Her Name Is Andes-Amazon.","後來，楊理博把這趟旅行寫成一本書，叫做《她的名字叫安地斯．亞馬遜》。"],
    ["In December 2026, a TV show about the couple became very popular online.","2026 年 12 月，一個介紹這對夫妻的電視節目在網路上爆紅。"],
    ["Soon, many people wanted to read Yang's book.","很快地，許多人都想讀楊理博的書。"],
    ["At the Taipei Public Library, more than 440 people are waiting for it!","在台北市立圖書館，有超過 440 個人在排隊等著借這本書！"],
    ["Yang's story makes many people ask: What is a good life?","楊理博的故事讓很多人開始問：什麼才是好的人生？"]
 ]},
 { name:"Level 2", rec:"單字量約 4500",
   paras:[[0,1,2,3],[4,5,6,7,8],[9,10,11,12,13,14,15],[16,17,18],[19,20,21,22]], figs:{3:"timeline"}, heads:{1:"A Simple Life by the River",2:"Eight Months Without a Plan",3:"A Long Waiting List",4:"What Is Success?"},
   sents:[
    ["Most graduates of National Taiwan University's electrical engineering department head for Hsinchu Science Park or Silicon Valley.","台大電機系的畢業生，大多會前往新竹科學園區或矽谷。"],
    ["Yang Li-bo took a very different path.","楊理博卻走了一條非常不一樣的路。"],
    ["About eight years ago, he and his wife, Xiaoyu, left the city behind and settled beside the Luming River in Yanping Township, Taitung.","大約八年前，他和太太小魚離開都市，在台東延平鄉的鹿鳴溪畔定居下來。"],
    ["This December, a public TV episode about their life went viral, drawing more than a million views in just a few days.","今年 12 月，公視一集介紹他們生活的節目爆紅，短短幾天就累積了超過一百萬次觀看。"],
    ["Their lifestyle is simple, but far from easy.","他們的生活方式很簡單，但一點也不輕鬆。"],
    ["The couple rents a tin-roofed house for NT$3,000 a month.","這對夫妻租了一間鐵皮屋，月租新台幣三千元。"],
    ["Yang grows cassava, taro and sweet potato leaves, and he wades into the river to catch fish and shrimp.","楊理博種樹薯、芋頭和地瓜葉，也會走進溪水裡抓魚捉蝦。"],
    ["Their monthly spending stays at only a few thousand NT dollars.","他們每個月的開銷只有幾千塊台幣。"],
    ["To earn a living, Yang leads nature education and field surveys in the mountains, while Xiaoyu, a former teacher, works as a substitute teacher and English interpreter.","為了維持生活，楊理博在山裡帶自然教育活動、做野外調查；曾經當過老師的小魚，則是當代課老師和英文口譯。"],
    ["Living near a Bunun village, Yang learned how the tribe traditionally lived off the land.","住在布農族部落附近，楊理博學習族人如何依靠土地過傳統的生活。"],
    ["That curiosity later carried him much farther.","這份好奇心後來帶著他走得更遠。"],
    ["In 2023, he and his partner set off for South America with nothing but backpacks — no hotel bookings and no return tickets.","2023 年，他和伴侶只背著背包就出發前往南美洲──沒有訂旅館，也沒有買回程機票。"],
    ["For eight months, they followed local families home.","整整八個月，他們跟著當地的家庭回家。"],
    ["High in the Andes, they dug potatoes, made freeze-dried ones the traditional way, and slept on beds of hay.","在安地斯高山上，他們挖馬鈴薯、用傳統方法做馬鈴薯凍乾，晚上睡在乾草床上。"],
    ["In the Amazon rainforest, they fished, brewed a drink from cassava and collected medicinal plants.","在亞馬遜雨林裡，他們抓魚、用樹薯釀酒，還採集藥草。"],
    ["The trip ended with a ten-day ceremony in which a seeker goes up a mountain without food, water or speech, while helpers below pray for him.","旅程最後，他們參加了一場十天的儀式：求道者上山，期間不吃、不喝、不說話；守護者則留在山下為他祈禱。"],
    ["Yang turned this journey into a book, Her Name Is Andes-Amazon.","楊理博把這趟旅程寫成了一本書：《她的名字叫安地斯．亞馬遜》。"],
    ["After the TV show aired, readers rushed to borrow it.","節目播出後，讀者紛紛搶著借這本書。"],
    ["At the Taipei Public Library, more than 440 people have reserved one of its 14 copies, so some may wait over a year.","在台北市立圖書館，超過 440 人預約了館內僅有的 14 本，有些人可能要等上一年多。"],
    ["Not everyone understood his choice at first.","一開始，並不是每個人都能理解他的選擇。"],
    ["His father, a professor who studied his way out of rural poverty, once wondered aloud what all those decades of hard work had been for.","他的父親是一位靠苦讀脫離農村貧窮的教授，曾經忍不住問：這幾十年的努力到底是為了什麼？"],
    ["Yet Yang's story has struck a chord with many viewers.","然而，楊理博的故事引起了許多觀眾的共鳴。"],
    ["In a society that measures success by salary, he reminds us that a good life can also be measured in rivers, harvests and shared meals.","在一個用薪水衡量成功的社會裡，他提醒我們：美好的人生，也可以用溪流、收成和一起分享的飯菜來衡量。"]
 ]},
 { name:"Level 3", rec:"單字量 7000 以上",
   paras:[[0,1,2],[3,4,5,6],[7,8,9,10,11,12],[13,14,15,16,17,18]], figs:{2:"timeline"}, heads:{1:"Subsistence by Design",2:"Eight Months Without a Map",3:"A Waiting List and a Question"},
   sents:[
    ["While classmates from National Taiwan University's prestigious electrical engineering department were landing jobs at Hsinchu Science Park or flying off to Silicon Valley, Yang Li-bo was heading in the opposite direction — toward a creek in the mountains of Taitung.","當台大電機系這個名校科系的同學們紛紛在新竹科學園區找到工作、或是飛往矽谷時，楊理博卻往相反的方向走──走向台東山裡的一條溪。"],
    ["For roughly eight years, he and his wife, Xiaoyu, have lived beside the Luming River in Yanping Township, largely beyond the reach of the salaries and schedules that define success for most of their peers.","大約八年來，他和太太小魚住在延平鄉的鹿鳴溪畔，幾乎遠離了那些為大多數同輩定義「成功」的薪水和行程表。"],
    ["Their story attracted little attention until December 2026, when a public television episode about them racked up more than a million views within days.","他們的故事原本沒什麼人注意，直到 2026 年 12 月，一集介紹他們的公視節目在幾天內累積了超過一百萬次觀看。"],
    ["The couple's existence is frugal by almost any standard.","以幾乎任何標準來看，這對夫妻的生活都相當節儉。"],
    ["They rent a tin-roofed shack for NT$3,000 a month, and their monthly card spending reportedly hovers between NT$3,000 and NT$5,000.","他們以月租三千元租下一間鐵皮屋，據報導每個月的刷卡開銷大約在三千到五千元之間。"],
    ["Yang cultivates cassava, taro and sweet potato leaves and wades into the stream for fish and shrimp; he earns what cash they need by leading nature education programs and conducting field surveys, while Xiaoyu, who gave up a teaching job in Taipei, works as a substitute teacher and English interpreter.","楊理博種植樹薯、芋頭和地瓜葉，也涉水進溪裡抓魚捉蝦；他靠帶自然教育活動和做野外調查賺取所需的現金，而辭去台北教職的小魚，則擔任代課老師和英文口譯。"],
    ["Their choice is not a rejection of knowledge but a redirection of it: Yang spent his early years in Yanping learning the traditional Bunun ways of reading the land.","他們的選擇不是拒絕知識，而是把知識轉了個方向：楊理博在延平的頭幾年，就在學習布農族解讀土地的傳統智慧。"],
    ["That apprenticeship eventually carried him across the Pacific.","這段拜師學藝般的經歷，最後帶著他橫越了太平洋。"],
    ["In 2023, he and his partner set out for South America with little more than a backpack each, deliberately booking neither accommodation nor return flights.","2023 年，他和伴侶幾乎只各背一個背包就出發前往南美洲，刻意不訂住宿，也不買回程機票。"],
    ["For eight months, they let chance encounters with local families decide their route.","整整八個月，他們讓與當地家庭的偶然相遇來決定路線。"],
    ["On the Andean plateau, they harvested potatoes, preserved them by freeze-drying in the traditional manner, and slept on beds of dry grass; in the Amazon basin, they fished, brewed cassava beer and gathered medicinal herbs.","在安地斯高原上，他們採收馬鈴薯、用傳統方式冷凍乾燥來保存，晚上睡在乾草床上；在亞馬遜流域，他們捕魚、釀樹薯酒、採集藥草。"],
    ["The journey culminated in a ten-day vision quest, in which a seeker fasts alone on a mountain, without food, water or speech, while guardians below eat, drink and pray on the seeker's behalf.","旅程的最高潮是一場為期十天的「靈境追尋」：求道者獨自在山上禁食，不吃、不喝、不語，守護者則在山下代替他吃、代替他喝，並為他祈禱。"],
    ["The book presents it not as a religious act but as an ancient practice of becoming oneself.","書中把它描述成一種「成為自己」的古老練習，而不是宗教行為。"],
    ["The account became Her Name Is Andes-Amazon, published in 2025.","這段經歷寫成了 2025 年出版的《她的名字叫安地斯．亞馬遜》。"],
    ["After the broadcast, demand for it surged: at the Taipei Public Library, more than 440 readers queued for one of 14 copies, prompting the library to shorten its loan period.","節目播出後，借閱需求暴增：在台北市立圖書館，超過 440 位讀者排隊等著借館內的 14 本書，促使圖書館縮短了借閱期限。"],
    ["Not everyone was won over immediately.","並不是每個人都馬上被說服。"],
    ["Yang's father, a professor who had escaped rural poverty in Tainan through relentless study, admitted to wondering what decades of effort had been for.","楊理博的父親是一位靠著不懈苦讀、才擺脫台南農村貧窮的教授，他坦承曾經懷疑：幾十年的努力到底是為了什麼？"],
    ["Yet the story has clearly struck a chord.","然而，這個故事顯然引起了廣大的共鳴。"],
    ["In a society that tends to equate achievement with income, Yang offers an unsettling but generous alternative: a life measured not in salary but in seasons, harvests and meals shared with strangers.","在一個往往把成就等同於收入的社會裡，楊理博提出了一個令人不安、卻又寬厚的選項：一種不用薪水、而用季節、收成和與陌生人分享的飯菜來衡量的人生。"]
 ]}
];

const GLOSS = {
  electrical:["adj.","電的；electrical engineering 電機工程"], engineering:["n.","工程"], university:["n.","大學"], classmate:["n.","同學"], tech:["adj.","科技的"],
  company:["n.","公司"], decide:["v.","決定"], different:["adj.","不同的"], mountain:["n.","山"], river:["n.","河；溪"], rent:["n./v.","房租；租"],
  vegetable:["n.","蔬菜"], catch:["v.","抓；捕"], interpreter:["n.","口譯員"], couple:["n.","夫妻；一對"], backpack:["n.","背包"], book:["v.","預訂"],
  hotel:["n.","旅館"], instead:["adv.","反而；取而代之"], local:["adj.","當地的"], dig:["v.","挖"], potato:["n.","馬鈴薯"], rainforest:["n.","雨林"],
  plant:["n.","植物"], popular:["adj.","受歡迎的"], library:["n.","圖書館"], public:["adj.","公共的；公立的"],
  graduate:["n.","畢業生"], department:["n.","（大學的）系"], path:["n.","道路；人生方向"], settle:["v.","定居"], township:["n.","鄉；鎮"],
  episode:["n.","（節目的）一集"], viral:["adj.","（在網路上）爆紅的"], lifestyle:["n.","生活方式"], cassava:["n.","樹薯"], taro:["n.","芋頭"],
  shrimp:["n.","蝦"], wade:["v.","涉水；走進水裡"], survey:["n.","調查"], former:["adj.","以前的"], substitute:["n./adj.","代替者；代理的"],
  tribe:["n.","部落；族群"], traditionally:["adv.","傳統上"], curiosity:["n.","好奇心"], hay:["n.","乾草"], brew:["v.","釀造"],
  medicinal:["adj.","藥用的"], ceremony:["n.","儀式"], seeker:["n.","追尋者；求道者"], pray:["v.","祈禱"], journey:["n.","旅程"],
  air:["v.","（節目）播出"], reserve:["v.","預約；預訂"], copy:["n.","（書的）一本"], professor:["n.","教授"], rural:["adj.","農村的；鄉下的"],
  poverty:["n.","貧窮"], decade:["n.","十年"], chord:["n.","和弦；strike a chord with sb 引起某人共鳴"], society:["n.","社會"],
  measure:["v.","衡量"], salary:["n.","薪水"], harvest:["n./v.","收成；收割"], success:["n.","成功"],
  prestigious:["adj.","有名望的；一流的"], opposite:["adj.","相反的"], creek:["n.","小溪"], roughly:["adv.","大約"], peer:["n.","同儕；同輩"],
  define:["v.","定義"], attention:["n.","注意"], existence:["n.","生活；存在"], frugal:["adj.","節儉的"], shack:["n.","簡陋小屋"],
  reportedly:["adv.","據報導"], hover:["v.","（數字）在…上下徘徊"], cultivate:["v.","種植；栽培"], stream:["n.","小溪"], conduct:["v.","進行；實施"],
  rejection:["n.","拒絕"], redirection:["n.","轉向；改變方向"], apprenticeship:["n.","學徒生涯；拜師學藝"], eventually:["adv.","最後；終於"],
  deliberately:["adv.","故意地；刻意地"], accommodation:["n.","住宿"], encounter:["n./v.","相遇；遇到"], route:["n.","路線"], plateau:["n.","高原"],
  preserve:["v.","保存"], basin:["n.","流域；盆地"], herb:["n.","草藥；香草"], culminate:["v.","以…告終；達到最高點"], quest:["n.","追尋；vision quest 靈境追尋"],
  fast:["v.","禁食"], guardian:["n.","守護者"], behalf:["n.","on sb's behalf 代表某人；為了某人"], religious:["adj.","宗教的"], ancient:["adj.","古老的"],
  practice:["n.","練習；習俗"], account:["n.","記述；描述"], broadcast:["n.","廣播；節目播出"], demand:["n.","需求"], surge:["v.","激增；暴增"],
  queue:["v.","排隊"], prompt:["v.","促使；引起"], loan:["n.","借出；借閱"], relentless:["adj.","不懈的；不停的"], admit:["v.","承認"],
  equate:["v.","把…等同於"], achievement:["n.","成就"], income:["n.","收入"], unsettling:["adj.","令人不安的"], generous:["adj.","慷慨的；寬厚的"],
  alternative:["n.","另一個選擇"], stranger:["n.","陌生人"]
};
const KEY = [["decide","river","rent","interpreter","backpack","instead","local","rainforest","popular","library"],
             ["settle","viral","wade","substitute","interpreter","curiosity","medicinal","ceremony","reserve","chord"],
             ["prestigious","peer","frugal","hover","cultivate","deliberately","encounter","preserve","culminate","surge","prompt","relentless","equate","unsettling"]];

const DEFS = {
  "decide": "to choose what you are going to do after thinking about it",
  "river": "a long, natural line of water that flows into the sea or a lake",
  "rent": "money that you pay every month to live in a house or room",
  "interpreter": "a person whose job is to change spoken words into another language",
  "backpack": "a bag that you carry on your back",
  "instead": "in the place of someone or something else",
  "local": "belonging to or living in a particular area",
  "rainforest": "a thick forest in a hot place where it rains a lot",
  "popular": "liked or enjoyed by many people",
  "library": "a place where people can read or borrow books",
  "settle": "to go and live in a place and make it your home",
  "viral": "spreading very quickly on the internet",
  "wade": "to walk through water",
  "substitute": "a person who takes the place of another person, for example a teacher",
  "curiosity": "a strong wish to know or learn about something",
  "medicinal": "used to treat illness",
  "ceremony": "a formal event with special actions, often for an important occasion",
  "reserve": "to ask for something to be kept for you to use later",
  "chord": "a group of musical notes; strike a chord with sb = make sb feel interest or sympathy",
  "prestigious": "respected and admired because it is very good or important",
  "peer": "a person who is the same age or has the same position as you",
  "frugal": "careful to spend very little money",
  "hover": "to stay at or near a particular level",
  "cultivate": "to grow plants or crops",
  "deliberately": "on purpose; in a planned way",
  "encounter": "a meeting with someone that happens by chance",
  "preserve": "to keep food from going bad for a long time",
  "culminate": "to end with or reach a final, most important point",
  "surge": "to suddenly increase very quickly",
  "prompt": "to cause someone to do something",
  "relentless": "never stopping or becoming weaker",
  "equate": "to think that one thing is the same as another",
  "unsettling": "making you feel worried or uncomfortable"
};

const USAGE = {
  "decide": ["decide to V · decide that … · decide on …", "She decided to learn Japanese this summer.", "她決定今年夏天學日文。"],
  "river": ["along the river · cross a river · by the river", "We had a picnic by the river.", "我們在河邊野餐。"],
  "rent": ["pay rent · the rent is … · rent a house", "The rent for this small room is very high.", "這間小房間的房租很貴。"],
  "interpreter": ["work as an interpreter · through an interpreter · sign language interpreter", "The singer spoke to her fans through an interpreter.", "那位歌手透過口譯和粉絲說話。"],
  "backpack": ["carry a backpack · a heavy backpack · travel with a backpack", "He traveled around Japan with just a backpack.", "他只背著一個背包就環遊了日本。"],
  "instead": ["instead of N/V-ing · … instead", "Let's walk instead of taking the bus.", "我們用走的，不要搭公車吧。"],
  "local": ["local people · local food · a local family", "Try the local food when you travel.", "旅行時要嘗嘗當地的食物。"],
  "rainforest": ["the Amazon rainforest · tropical rainforest · protect the rainforest", "Many animals live only in the rainforest.", "許多動物只生活在雨林裡。"],
  "popular": ["be popular with/among … · a popular song · become popular", "This game is very popular with students.", "這個遊戲很受學生歡迎。"],
  "library": ["borrow books from the library · public library · school library", "I borrowed three books from the library.", "我從圖書館借了三本書。"],
  "settle": ["settle in/on … · settle down · settle beside …", "After years of travel, they settled in a small town.", "旅行多年之後，他們在一個小鎮定居下來。"],
  "viral": ["go viral · a viral video · viral post", "Her dance video went viral overnight.", "她的跳舞影片一夜之間爆紅。"],
  "wade": ["wade into … · wade across a river · wade through …", "The kids waded into the cool stream.", "孩子們走進清涼的溪水裡。"],
  "substitute": ["substitute teacher · a substitute for … · substitute A for B", "We had a substitute teacher in math today.", "今天數學課是代課老師來上。"],
  "curiosity": ["out of curiosity · satisfy one's curiosity · natural curiosity", "Out of curiosity, I opened the old box.", "出於好奇，我打開了那個舊盒子。"],
  "medicinal": ["medicinal plants · medicinal herbs · for medicinal purposes", "Grandma grows medicinal herbs in her garden.", "奶奶在花園裡種藥草。"],
  "ceremony": ["hold a ceremony · wedding ceremony · opening ceremony", "The opening ceremony was held in the stadium.", "開幕典禮在體育館舉行。"],
  "reserve": ["reserve a table · reserve a book · be reserved for …", "I reserved a table for four at the restaurant.", "我在餐廳訂了一張四人桌。"],
  "chord": ["strike a chord with sb · touch a chord", "The movie struck a chord with many young people.", "這部電影引起許多年輕人的共鳴。"],
  "prestigious": ["a prestigious university · prestigious award · highly prestigious", "She won a prestigious prize for her first novel.", "她的第一本小說得了一個很有分量的獎。"],
  "peer": ["peer pressure · one's peers · compared with peers", "Teenagers often care a lot about what their peers think.", "青少年常常很在意同儕的看法。"],
  "frugal": ["a frugal life · frugal with money · a frugal meal", "My grandparents lived a frugal life and wasted nothing.", "我的祖父母過著節儉的生活，什麼都不浪費。"],
  "hover": ["hover around … · hover between A and B · hover near …", "Prices have hovered around NT$50 all year.", "價格一整年都在五十元上下。"],
  "cultivate": ["cultivate rice · cultivate a habit · cultivate the land", "Farmers here have cultivated tea for centuries.", "這裡的農民種茶已經好幾百年了。"],
  "deliberately": ["deliberately ignore · deliberately choose · do sth deliberately", "He deliberately left his phone at home.", "他故意把手機留在家裡。"],
  "encounter": ["a chance encounter · an encounter with … · encounter problems", "A chance encounter on a train changed her life.", "火車上的一次偶遇改變了她的人生。"],
  "preserve": ["preserve food · preserve tradition · be well preserved", "Salt was once used to preserve fish.", "鹽以前被用來保存魚。"],
  "culminate": ["culminate in … · culminate with …", "The school festival culminated in a fireworks show.", "校慶最後以煙火秀畫下高潮。"],
  "surge": ["demand surges · surge in … · prices surge", "Sales of umbrellas surged during the rainy week.", "下雨的那一週，雨傘的銷量暴增。"],
  "prompt": ["prompt sb to V · prompt a change · prompted by …", "The accident prompted the city to fix the road.", "這起事故促使市政府修路。"],
  "relentless": ["relentless effort · relentless rain · relentless pressure", "Her relentless practice made her a great pianist.", "不懈的練習讓她成為優秀的鋼琴家。"],
  "equate": ["equate A with B · be equated with …", "Many people equate happiness with money.", "很多人把快樂等同於金錢。"],
  "unsettling": ["an unsettling question · unsettling news · find sth unsettling", "The quiet, empty street felt a little unsettling.", "那條安靜無人的街道讓人有點不安。"]
};

const FIGS = {
  timeline:{svg:`<svg viewBox="0 0 600 320" role="img" aria-label="Yang Li-bo's journey from Taipei to Taitung to South America" style="display:block;width:100%;height:auto;border-radius:6px;background:#FBF6EC">
<path d="M40 168 C100 150 140 186 200 166 S300 140 360 168 S470 190 560 160" fill="none" stroke="#7A5A3A" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9"/>
<g transform="translate(60,166)">
<path d="M-26 -52 L0 -64 L26 -52 L0 -40 Z" fill="#3E5F8A" stroke="#22324A" stroke-width="2" stroke-linejoin="round"/>
<path d="M-15 -46 C-15 -36 -8 -32 0 -32 C8 -32 15 -36 15 -46" fill="#C9D7E6" stroke="#22324A" stroke-width="2"/>
<path d="M22 -50 C23 -44 23 -38 21 -32" stroke="#D9A32B" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle r="7" fill="#B2442E" stroke="#5A2A1E" stroke-width="2"/></g>
<g transform="translate(180,166)">
<path d="M-34 -40 C-20 -70 -6 -62 4 -76 C14 -62 28 -66 36 -40" fill="#A9C98F" stroke="#4E7A3A" stroke-width="2" stroke-linejoin="round"/>
<path d="M-16 -40 L-16 -24 L14 -24 L14 -40 M-20 -40 C-8 -48 6 -48 18 -40" fill="#E8E2D6" stroke="#6B5B4E" stroke-width="2" stroke-linejoin="round"/>
<path d="M-36 -18 C-20 -14 -6 -22 8 -17 S30 -14 38 -19" fill="none" stroke="#5B9BC8" stroke-width="3" stroke-linecap="round"/>
<circle r="7" fill="#B2442E" stroke="#5A2A1E" stroke-width="2"/></g>
<g transform="translate(300,166)">
<path d="M-38 -24 C-30 -44 -22 -52 -12 -70 C-4 -58 2 -54 8 -48 C14 -60 20 -66 26 -72 C32 -56 38 -40 40 -24" fill="#D8CBB8" stroke="#7A6450" stroke-width="2" stroke-linejoin="round"/>
<path d="M-17 -64 C-14 -66 -11 -66 -8 -64 M21 -66 C24 -68 28 -68 30 -66" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-6 -36 C-8 -26 -8 -20 -6 -16 L8 -16 C10 -20 10 -26 8 -36 C6 -40 -4 -40 -6 -36 Z" fill="#E0A458" stroke="#8C5A1E" stroke-width="2" stroke-linejoin="round"/>
<circle r="7" fill="#B2442E" stroke="#5A2A1E" stroke-width="2"/></g>
<g transform="translate(420,166)">
<path d="M-22 -66 C-10 -68 -2 -64 0 -60 C2 -64 10 -68 22 -66 L22 -26 C10 -28 2 -26 0 -22 C-2 -26 -10 -28 -22 -26 Z" fill="#FFF8EC" stroke="#7A4B2A" stroke-width="2" stroke-linejoin="round"/>
<path d="M0 -60 C-1 -48 -1 -34 0 -22" stroke="#7A4B2A" stroke-width="1.6" fill="none"/>
<path d="M-15 -56 C-11 -57 -7 -57 -5 -56 M-15 -48 C-11 -49 -7 -49 -5 -48 M5 -56 C9 -57 13 -57 15 -56 M5 -48 C9 -49 13 -49 15 -48" stroke="#C49A6C" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<circle r="7" fill="#B2442E" stroke="#5A2A1E" stroke-width="2"/></g>
<g transform="translate(540,162)">
<path d="M-24 -62 C-10 -64 10 -64 24 -62 C26 -50 26 -40 24 -30 C10 -28 -10 -28 -24 -30 C-26 -40 -26 -50 -24 -62 Z" fill="#DCE8F2" stroke="#3E5F8A" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-6 -54 L8 -46 L-6 -38 Z" fill="#B2442E"/>
<path d="M-10 -28 L-16 -20 M10 -28 L16 -20" stroke="#3E5F8A" stroke-width="2.4" stroke-linecap="round"/>
<circle r="7" fill="#B2442E" stroke="#5A2A1E" stroke-width="2"/></g>
<g font-family="Noto Sans TC,sans-serif" text-anchor="middle" fill="#3A2E25">
<text x="60" y="198" font-size="13" font-weight="700">NTU</text><text x="60" y="214" font-size="11">Electrical Eng.</text><text x="60" y="230" font-size="10" fill="#6B5B4E">台大電機系</text>
<text x="180" y="198" font-size="13" font-weight="700">~2018</text><text x="180" y="214" font-size="11">Moves to Taitung</text><text x="180" y="230" font-size="10" fill="#6B5B4E">搬到台東溪畔</text>
<text x="300" y="198" font-size="13" font-weight="700">2023</text><text x="300" y="214" font-size="11">8 months in S. America</text><text x="300" y="230" font-size="10" fill="#6B5B4E">南美八個月</text>
<text x="420" y="198" font-size="13" font-weight="700">2025</text><text x="420" y="214" font-size="11">The book comes out</text><text x="420" y="230" font-size="10" fill="#6B5B4E">出版新書</text>
<text x="540" y="198" font-size="13" font-weight="700">Dec 2026</text><text x="540" y="214" font-size="11">TV show goes viral</text><text x="540" y="230" font-size="10" fill="#6B5B4E">節目爆紅</text>
</g>
<text x="300" y="276" font-family="Noto Sans TC,sans-serif" font-size="13" fill="#3A2E25" text-anchor="middle" font-weight="700">From circuits to creeks</text>
<text x="300" y="294" font-family="Noto Sans TC,sans-serif" font-size="10.5" fill="#6B5B4E" text-anchor="middle">從電路板到溪谷：楊理博的人生路線</text>
</svg>`,
    cap:"楊理博的人生路線：台大電機系畢業，搬到台東溪畔生活，去南美洲旅行八個月，把旅程寫成書，2026 年因節目爆紅。",
    credit:"圖解：winglish.tw"}
};

const QUIZ = [
 [
  {"q":"1. What is the passage mainly about?","tag":"主旨",
   "opts":["A TV show that teaches people how to cook rice", "A man who chose a simple life and wrote a book", "Why many students want to work for tech companies", "How to grow vegetables and catch fish in a river"],
   "a":1,"exp":"文章介紹楊理博放棄科技業、住在台東河邊，並把南美旅行寫成書，答案是 (B)。"},
  {"q":"2. What did Yang and Xiaoyu do in the Andes Mountains?","tag":"細節",
   "opts":["They dug potatoes.", "They built hotels.", "They caught fish.", "They taught English."],
   "a":0,"exp":"第三段說 In the Andes Mountains, they dug potatoes（他們在安地斯山上挖馬鈴薯），答案是 (A)。(C) 抓魚是在亞馬遜雨林。"},
  {"q":"3. Which of the following is TRUE according to the passage?","tag":"是非",
   "opts":["Yang and Xiaoyu live in Taipei.", "The couple booked hotels for their trip.", "Xiaoyu works as an English interpreter.", "Only 40 people want to read Yang's book."],
   "a":2,"exp":"(C) 正確，第二段說小魚 works as an English interpreter。(A) 他們住在台東；(B) 他們沒有訂旅館；(D) 是超過 440 人。"}
 ],
 [
  {"q":"1. What is the passage mainly about?","tag":"主旨",
   "opts":["Why most engineers prefer jobs in Silicon Valley", "How a TV show made the library change its rules", "A graduate who chose a simple life and wrote about it", "The farming methods of the Bunun people in Taitung"],
   "a":2,"exp":"文章介紹台大電機畢業的楊理博選擇在台東過簡單的生活，並把南美之旅寫成書，答案是 (C)。"},
  {"q":"2. Which of the following is true?","tag":"是非",
   "opts":["Yang and Xiaoyu own a large farm in Taitung.", "The couple booked hotels before their long trip.", "The library has more than 440 copies of the book.", "Yang's book is about a trip to South America."],
   "a":3,"exp":"(D) 正確，書寫的是他們在南美洲八個月的旅程。(A) 他們是租鐵皮屋；(B) 沒有訂旅館也沒有回程機票；(C) 圖書館只有 14 本，是預約人數超過 440 人。"},
  {"q":"3. How did Yang's father probably feel at first?","tag":"推論",
   "opts":["Puzzled and uneasy", "Proud and excited", "Jealous and bitter", "Calm and relieved"],
   "a":0,"exp":"最後一段說一開始不是每個人都理解他的選擇，父親還問「這幾十年的努力是為了什麼」，可見他感到不解又不安，答案是 (A)。"},
  {"q":"4. The phrase \"struck a chord with\" in the last paragraph is closest in meaning to ______.","tag":"字義",
   "opts":["made a loud noise to", "touched the feelings of", "caused an argument with", "played some music for"],
   "a":1,"exp":"strike a chord with sb 是「引起某人的共鳴」，也就是觸動了觀眾的心，答案是 (B)。chord 原本是音樂的「和弦」，(D) 是照字面猜的陷阱。"}
 ],
 [
  {"q":"1. Which of the following best expresses the main idea of the passage?","tag":"主旨",
   "opts":["An engineer's unusual choice of life and the questions it raises", "Why public libraries should buy more copies of popular books", "How Bunun farming methods were brought to South America", "The rising cost of living for young engineers in Taipei"],
   "a":0,"exp":"文章從楊理博離開科技業的選擇、南美旅程、新書爆紅，一路談到社會如何定義成功，(A) 最完整。"},
  {"q":"2. The word \"frugal\" in the second paragraph is closest in meaning to ______.","tag":"字義",
   "opts":["generous", "lonely", "thrifty", "modern"],
   "a":2,"exp":"後文提到月租三千元、每月刷卡只花三千到五千元，可見生活很省，frugal 是「節儉的」，答案是 (C) thrifty。"},
  {"q":"3. Why does the writer say the couple's choice is \"not a rejection of knowledge but a redirection of it\"?","tag":"推論",
   "opts":["Yang plans to return to engineering in the future.", "Yang still learns, but from the land, not from labs.", "Yang teaches electrical engineering to Bunun children.", "Yang thinks a university education is a waste of time."],
   "a":1,"exp":"同一句接著說他在延平學習布農族解讀土地的傳統智慧，表示他沒有放棄學習，只是換了學習的對象，答案是 (B)。"},
  {"q":"4. According to the passage, what did the Taipei Public Library do?","tag":"細節",
   "opts":["It invited Yang to give a public talk.", "It bought 440 new copies of the book.", "It closed for ten days during the show.", "It shortened the loan period for the book."],
   "a":3,"exp":"最後一段說需求暴增，prompting the library to shorten its loan period（促使圖書館縮短借閱期限），答案是 (D)。"},
  {"q":"5. Which of the following is NOT mentioned in the passage?","tag":"細節",
   "opts":["How much rent the couple pays", "How long the South America trip lasted", "How many copies the book has sold", "When the book was published"],
   "a":2,"exp":"(A) 月租三千元、(B) 八個月、(D) 2025 年，文中都有提到。文章沒有說書賣了幾本，答案是 (C)。"}
 ]
];

const META = {
 id:"andes", title:"From Circuits to Creeks: The Man Behind Her Name Is Andes-Amazon", category:"好書介紹",
 dek:"台大電機系畢業的楊理博，選擇追自己的夢：在台東溪邊種菜抓魚，過自己想要的生活。楊理博把八個月的南美之旅寫成《她的名字叫安地斯．亞馬遜》，節目播出後，圖書館的預約排到一年以後。",
 date:"2026/12/10",
 hero:`<img class="photo" src="https://images.unsplash.com/photo-1718120068984-4a2baf09acb0?auto=format&fit=crop&w=1600&q=70" data-local="andes-hero.jpg" alt="A green valley surrounded by the mountains of the Andes in Peru" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.dataset.local}else{this.remove()}">
<svg viewBox="0 0 800 420" aria-hidden="true"><rect width="800" height="420" fill="#E3ECE4"/><path d="M0 250 C120 160 200 190 300 120 C380 70 460 150 540 110 C640 60 720 140 800 120 V420 H0Z" fill="#9BB58A"/><path d="M0 330 C180 300 360 340 520 310 S720 300 800 320 V420 H0Z" fill="#6F9160"/><path d="M0 372 C160 360 320 384 480 368 S700 360 800 372" fill="none" stroke="#5B9BC8" stroke-width="8" stroke-linecap="round"/></svg>
<figcaption>秘魯的安地斯山谷。楊理博和伴侶在安地斯高山上挖馬鈴薯、睡乾草床，跟著當地家庭生活。<span class="credit">Photo: Tannia Aviles / Unsplash</span></figcaption>`,
 fact:"樹薯（cassava）原產於南美洲，後來才傳到亞洲和非洲。楊理博在台東溪邊種的樹薯，和他在亞馬遜雨林裡拿來釀酒的，其實是同一種植物。",
 next:{title:"A Journey Through Taiwan, One Dish at a Time", href:"read.html#travelogue"}
};

/* 導讀模式＋單字小練習 */
const GUIDE = [[{"after": 0, "q": "Where did Yang Li-bo study?", "opts": ["At National Taiwan University", "At a school in South America", "At a big tech company"], "a": 0, "hint": "看 Yang Li-bo studied electrical engineering at…"}, {"after": 1, "q": "What does Yang do by the river?", "opts": ["He grows vegetables and catches fish.", "He teaches English to tourists.", "He runs a small hotel."], "a": 0, "hint": "看 Yang grows ____ and catches ____ in the river."}, {"after": 2, "q": "Where did the couple stay in South America?", "opts": ["With local families", "In cheap hotels", "In a tent by a lake"], "a": 0, "hint": "看 Instead, they lived with…"}], [{"after": 0, "q": "What path do most NTU electrical engineering graduates take?", "opts": ["They work in science parks or Silicon Valley.", "They move to the mountains to farm.", "They become teachers and interpreters."], "a": 0, "hint": "看 Most graduates… head for…"}, {"after": 1, "q": "How does Xiaoyu earn a living?", "opts": ["As a substitute teacher and interpreter", "By selling fish and shrimp at a market", "By leading field surveys in the mountains"], "a": 0, "hint": "看 while Xiaoyu, a former teacher, works as…"}, {"after": 2, "q": "What did the couple NOT bring or book for the trip?", "opts": ["Hotel rooms and return tickets", "Backpacks for their things", "Any plan to meet families"], "a": 0, "hint": "看 no hotel bookings and no…"}], [{"after": 0, "q": "What made the couple's story well known?", "opts": ["A TV episode with a million views", "A book that won a famous prize", "A job offer from Silicon Valley"], "a": 0, "hint": "看 until December 2026, when a public television episode…"}, {"after": 1, "q": "What did Yang learn in his early years in Yanping?", "opts": ["Traditional Bunun ways of reading the land", "How to design computer circuits for farms", "How to teach English to local children"], "a": 0, "hint": "看 learning the traditional Bunun ways of…"}, {"after": 2, "q": "What decided the couple's route in South America?", "opts": ["Chance meetings with local families", "A detailed plan made in Taiwan", "The cheapest flights they could find"], "a": 0, "hint": "看 they let chance encounters with local families decide…"}]];
const VPRAC = [[{"s": "Let's walk ____ of taking the bus.", "opts": ["instead", "local", "popular", "rent"], "a": 0, "w": "instead"}, {"s": "I borrowed two books from the ____.", "opts": ["library", "backpack", "river", "rainforest"], "a": 0, "w": "library"}, {"s": "The singer is very ____ with teenagers.", "opts": ["popular", "local", "instead", "different"], "a": 0, "w": "popular"}, {"s": "He put his books and water in his ____.", "opts": ["backpack", "library", "rent", "interpreter"], "a": 0, "w": "backpack"}, {"s": "The ____ for my apartment is NT$8,000 a month.", "opts": ["rent", "river", "library", "backpack"], "a": 0, "w": "rent"}], [{"s": "Her funny video went ____ and got a million views.", "opts": ["viral", "medicinal", "substitute", "former"], "a": 0, "w": "viral"}, {"s": "Out of ____, I opened the mysterious box.", "opts": ["curiosity", "ceremony", "substitute", "chord"], "a": 0, "w": "curiosity"}, {"s": "We had a ____ teacher because Mr. Lin was sick.", "opts": ["substitute", "viral", "medicinal", "rural"], "a": 0, "w": "substitute"}, {"s": "The wedding ____ was held in a garden.", "opts": ["ceremony", "curiosity", "chord", "harvest"], "a": 0, "w": "ceremony"}, {"s": "I ____ a table for four at the restaurant.", "opts": ["reserved", "settled", "waded", "measured"], "a": 0, "w": "reserve"}], [{"s": "My grandma lives a ____ life and never wastes food.", "opts": ["frugal", "prestigious", "relentless", "unsettling"], "a": 0, "w": "frugal"}, {"s": "The heavy rain ____ the city to close all schools.", "opts": ["prompted", "equated", "hovered", "cultivated"], "a": 0, "w": "prompt"}, {"s": "Many people ____ happiness with money.", "opts": ["equate", "preserve", "surge", "culminate"], "a": 0, "w": "equate"}, {"s": "He ____ left his phone at home to enjoy the trip.", "opts": ["deliberately", "frugally", "relentlessly", "roughly"], "a": 0, "w": "deliberately"}, {"s": "Salt was once used to ____ fish for the winter.", "opts": ["preserve", "prompt", "equate", "hover"], "a": 0, "w": "preserve"}]];
return Object.assign(META,{LEVELS,GLOSS,KEY,DEFS,FIGS,QUIZ,USAGE,GUIDE,VPRAC});
})();
