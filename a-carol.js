/* winglish.tw 閱讀館文章資料：A Christmas Carol: Three Ghosts and a Second Chance（經典文學：狄更斯〈小氣財神〉） */
window.ARTICLE = (function(){
const LEVELS = [
 { name:"Level 1", rec:"單字量約 2000",
   paras:[[0,1],[2,3,4,5],[6,7,8,9,10,11],[12,13,14]], figs:{2:"ghosts"}, heads:{1:"A Very Mean Man",2:"Four Visitors in One Night",3:"A New Man"},
   sents:[
    ["What would you do if ghosts visited you on Christmas Eve?","如果聖誕夜有鬼魂來找你，你會怎麼做？"],
    ["That is what happens to Ebenezer Scrooge in A Christmas Carol, a famous story by the English writer Charles Dickens.","這正是英國作家狄更斯的名作《小氣財神》裡，史古基遇到的事。"],
    ["Scrooge is a rich old businessman in London, but he hates spending money.","史古基是倫敦一個有錢的老商人，可是他最討厭花錢。"],
    ["His office is very cold because he will not buy enough coal for the fire.","他的辦公室冷得要命，因為他不肯買足夠的煤來生火。"],
    ["His clerk, Bob Cratchit, works long hours for very little pay.","他的職員鮑伯．克拉契工作時間很長，薪水卻少得可憐。"],
    ["When people wish him a merry Christmas, Scrooge just says, \"Bah! Humbug!\"","有人祝他聖誕快樂，史古基只回一句：「呸！胡扯！」"],
    ["On Christmas Eve, the ghost of his dead business partner, Jacob Marley, comes to see him.","聖誕夜，他已經過世的生意夥伴雅各．馬里的鬼魂來找他。"],
    ["Marley wears heavy chains, and he warns Scrooge to change before it is too late.","馬里身上拖著沉重的鎖鏈，警告史古基趁還來得及趕快改變。"],
    ["Then three more ghosts come.","接著，又來了三個鬼魂。"],
    ["The first one shows Scrooge his lonely past, and the second one shows him Bob's family enjoying a happy Christmas, even though they are poor.","第一個讓史古基看見自己孤單的過去；第二個讓他看見鮑伯一家雖然窮，卻開開心心地過聖誕節。"],
    ["Bob's little son, Tiny Tim, is very sick.","鮑伯的小兒子小提姆病得很重。"],
    ["The last ghost shows him the future: when Scrooge dies, nobody is sad.","最後一個鬼魂讓他看見未來：史古基死的時候，沒有一個人難過。"],
    ["When Scrooge wakes up on Christmas morning, he is a new man.","聖誕節早上，史古基醒來時，已經變成了另一個人。"],
    ["He sends a big turkey to Bob's family, pays Bob more money and takes care of Tiny Tim.","他送了一隻大火雞到鮑伯家，給鮑伯加薪，還照顧小提姆。"],
    ["Today, people still call someone who hates spending money \"a scrooge.\"","直到今天，大家還是把很小氣、捨不得花錢的人叫做「a scrooge」。"]
 ]},
 { name:"Level 2", rec:"單字量約 4500",
   paras:[[0,1],[2,3,4,5],[6,7,8,9,10],[11,12,13,14,15]], figs:{2:"ghosts"}, heads:{1:"The Meanest Man in London",2:"A Night of Visitors",3:"A Second Chance"},
   sents:[
    ["Published in December 1843, Charles Dickens's A Christmas Carol is one of the most popular Christmas stories ever written, and it has never gone out of print.","狄更斯的《小氣財神》1843 年 12 月出版，是史上最受歡迎的聖誕故事之一，到現在從來沒有絕版過。"],
    ["Its main character, Ebenezer Scrooge, is so famous that his name has become an English word.","主角史古基有名到連他的名字都變成了一個英文單字。"],
    ["Scrooge is a wealthy moneylender who cares about nothing but profit.","史古基是個有錢的放款人，除了賺錢什麼都不在乎。"],
    ["He keeps his office so cold that his loyal clerk, Bob Cratchit, has to work in his coat and warm his hands over a candle.","他把辦公室弄得冷冰冰的，害他忠心的職員鮑伯．克拉契只能穿著大衣工作，靠一根蠟燭暖手。"],
    ["When his cheerful nephew invites him to Christmas dinner, Scrooge refuses, and when two gentlemen ask for donations for the poor, he sends them away.","開朗的外甥邀他來吃聖誕大餐，史古基一口回絕；兩位紳士來為窮人募款，也被他趕走了。"],
    ["To him, Christmas is nothing but \"humbug,\" or nonsense.","對他來說，聖誕節只是「humbug」，也就是一派胡言。"],
    ["That night, the ghost of his former business partner, Jacob Marley, appears, dragging a long chain made of cash boxes and keys.","那天晚上，他從前的生意夥伴雅各．馬里的鬼魂出現了，拖著一條用錢箱和鑰匙串成的長鎖鏈。"],
    ["Marley warns him that he, too, will suffer after death unless he changes, and that three spirits will visit him.","馬里警告他：除非他改變，否則死後也會跟自己一樣受苦；而且會有三個鬼魂來拜訪他。"],
    ["The Ghost of Christmas Past takes Scrooge back to his lonely school days and to the young woman who left him because he loved money more than her.","「過去之靈」帶史古基回到他孤單的學生時代，又讓他看見那位因為他愛錢勝過愛她而離開的年輕女子。"],
    ["The Ghost of Christmas Present shows him the Cratchits enjoying a small but joyful dinner, and Tiny Tim, Bob's sick son, who may not survive.","「現在之靈」讓他看見克拉契一家吃著簡單卻快樂的晚餐，還有鮑伯生病的兒子小提姆，他可能活不下去。"],
    ["Finally, the silent Ghost of Christmas Yet to Come points to a lonely grave with Scrooge's own name on it.","最後，沉默的「未來之靈」指向一座孤零零的墳墓，墓碑上刻的正是史古基自己的名字。"],
    ["Terrified, Scrooge promises to change, and he wakes up to find that it is Christmas morning.","史古基嚇壞了，發誓一定會改變；醒來時，發現已經是聖誕節早上。"],
    ["Full of joy, he sends the biggest turkey in the shop to the Cratchits, raises Bob's salary and becomes like a second father to Tiny Tim, who does not die.","他滿心歡喜，把店裡最大的火雞送到克拉契家，給鮑伯加薪，還像第二個父親一樣照顧小提姆，小提姆也沒有死。"],
    ["He even joins his nephew's Christmas party.","他甚至去參加了外甥的聖誕派對。"],
    ["The story ends with Tiny Tim's famous words: \"God bless Us, Every One!\"","故事最後，是小提姆那句有名的話：「願上帝保佑我們每一個人！」"],
    ["More than 180 years later, it still reminds readers that it is never too late to change.","過了一百八十多年，這個故事仍然提醒讀者：想改變，永遠不嫌晚。"]
 ]},
 { name:"Level 3", rec:"單字量 7000 以上",
   paras:[[0,1,2],[3,4,5],[6,7,8,9,10],[11,12,13,14]], figs:{2:"ghosts"}, heads:{1:"Portrait of a Miser",2:"Haunted into Change",3:"A Name Becomes a Word"},
   sents:[
    ["Few books have shaped the way the world celebrates a holiday as profoundly as A Christmas Carol, the novella Charles Dickens wrote in just six weeks in the autumn of 1843.","很少有書像《小氣財神》這樣，深深影響了全世界過節的方式；這部中篇小說，是狄更斯在 1843 年秋天只花六個星期寫成的。"],
    ["Published on December 19, its first printing of 6,000 copies had sold out by Christmas Eve, and the book has never been out of print since.","它在 12 月 19 日出版，第一刷六千本到聖誕夜就賣光了，從此再也沒有絕版過。"],
    ["Ironically, Dickens, who badly needed money at the time, earned only about 230 pounds from that first edition, largely because he had insisted on an expensive design with hand-colored illustrations.","諷刺的是，當時急需用錢的狄更斯，從第一版只賺到大約 230 英鎊，主要是因為他堅持用手工上色插圖這種昂貴的設計。"],
    ["Its protagonist, Ebenezer Scrooge, is a miser whom Dickens describes as \"solitary as an oyster.\"","主角史古基是個守財奴，狄更斯形容他「孤僻得像一顆緊閉的牡蠣」。"],
    ["He begrudges his clerk, Bob Cratchit, a single extra lump of coal, dismisses his nephew's warm invitation, and tells two gentlemen collecting for the poor that prisons and workhouses already exist for such people.","他連多給職員鮑伯．克拉契一塊煤都捨不得，一口回絕外甥熱情的邀請，還對兩位為窮人募款的紳士說，那種人自有監獄和濟貧院可去。"],
    ["Dickens was not merely inventing a villain: earlier that year, a government report on child labor and a visit to a so-called Ragged School for London's poorest children had left him outraged.","狄更斯並不只是在虛構一個壞人：那一年稍早，一份關於童工的政府報告，以及一次參觀倫敦最貧窮孩子就讀的「貧民學校」，讓他憤怒不已。"],
    ["On Christmas Eve, Scrooge is visited by the ghost of Jacob Marley, his late partner, who has been condemned to wander the earth in chains forged by his own greed.","聖誕夜，史古基已故的合夥人雅各．馬里的鬼魂來訪；馬里被判拖著由自己的貪婪打造的鎖鏈，永遠在人間遊蕩。"],
    ["Three spirits follow.","接著，三個鬼魂接連到來。"],
    ["The Ghost of Christmas Past revives memories Scrooge has long suppressed, including the engagement he lost because of his obsession with wealth.","「過去之靈」喚醒了史古基壓抑已久的回憶，包括他因為執著於財富而失去的那段婚約。"],
    ["The Ghost of Christmas Present reveals the modest feast of the Cratchit family and the fragile health of Tiny Tim, as well as two starving children named Ignorance and Want, hidden beneath the spirit's robe.","「現在之靈」讓他看見克拉契一家簡樸的聖誕大餐和小提姆虛弱的身體，還有藏在祂長袍底下、名叫「無知」與「匱乏」的兩個飢餓孩子。"],
    ["Most chilling of all, the Ghost of Christmas Yet to Come shows him strangers dividing up a dead man's belongings, and then a neglected grave bearing his own name.","最令人發毛的是「未來之靈」：祂讓史古基看見一群陌生人瓜分一個死人的遺物，接著是一座無人照料、刻著他自己名字的墳墓。"],
    ["Scrooge awakens transformed, and his generosity on Christmas morning gives the story its joyful ending.","史古基醒來後脫胎換骨，他在聖誕節早上的慷慨，替故事帶來歡喜的結局。"],
    ["The book's influence reached far beyond literature: it helped popularize the greeting \"Merry Christmas\" and strengthened the Victorian ideal of the holiday as a time for family, feasting and charity.","這本書的影響遠遠超出文學：它讓「Merry Christmas」這句問候更加普及，也強化了維多利亞時代的理想──聖誕節是闔家團聚、大吃一頓、行善助人的日子。"],
    ["Within two months, several unauthorized stage versions were playing in London, and Dickens himself later gave public readings of the story for nearly two decades.","不到兩個月，倫敦就上演了好幾齣未經授權的舞台劇；狄更斯本人後來也公開朗讀這個故事將近二十年。"],
    ["Perhaps the clearest sign of its legacy, however, is in the dictionary, where \"scrooge\" now appears as an ordinary noun meaning a stingy person.","不過，它留下的影響最明顯的證據，也許是在字典裡：「scrooge」現在已經是一個普通名詞，意思是「小氣鬼」。"]
 ]}
];

const GLOSS = {
  ghost:["n.","鬼魂"], visit:["v.","拜訪；探望"], famous:["adj.","有名的"], english:["adj.","英國的；英語的"], writer:["n.","作家"], story:["n.","故事"],
  rich:["adj.","有錢的"], businessman:["n.","商人"], hate:["v.","討厭；痛恨"], spend:["v.","花（錢、時間）"], office:["n.","辦公室"],
  coal:["n.","煤"], clerk:["n.","職員；辦事員"], pay:["n.","薪水；工資"], merry:["adj.","愉快的；歡樂的"], humbug:["n.","胡說八道；騙人的東西"],
  partner:["n.","夥伴；合夥人"], heavy:["adj.","沉重的"], chain:["n.","鎖鏈；鏈子"], warn:["v.","警告"], lonely:["adj.","孤單的；寂寞的"],
  past:["n.","過去"], poor:["adj.","貧窮的"], sick:["adj.","生病的"], future:["n.","未來"], turkey:["n.","火雞"], wake:["v.","醒來"],
  publish:["v.","出版"], popular:["adj.","受歡迎的"], print:["n.","印刷；out of print 絕版"], character:["n.","角色；人物"],
  wealthy:["adj.","富有的"], moneylender:["n.","放款人；放高利貸的人"], profit:["n.","利潤；收益"], loyal:["adj.","忠心的；忠誠的"],
  candle:["n.","蠟燭"], cheerful:["adj.","開朗的；愉快的"], nephew:["n.","外甥；姪子"], invite:["v.","邀請"], refuse:["v.","拒絕"],
  gentleman:["n.","紳士；先生"], donation:["n.","捐款；捐贈"], nonsense:["n.","胡說；廢話"], former:["adj.","以前的；前任的"],
  appear:["v.","出現"], drag:["v.","拖；拉"], suffer:["v.","受苦；遭受"], spirit:["n.","靈魂；幽靈"], joyful:["adj.","快樂的；充滿喜悅的"],
  survive:["v.","活下來；倖存"], silent:["adj.","沉默的；安靜的"], grave:["n.","墳墓"], terrified:["adj.","非常害怕的；嚇壞的"],
  promise:["v.","答應；保證"], joy:["n.","喜悅"], raise:["v.","提高；加（薪）"], salary:["n.","薪水"], bless:["v.","保佑；祝福"],
  remind:["v.","提醒"], shape:["v.","塑造；影響"], celebrate:["v.","慶祝"], profoundly:["adv.","深深地；深刻地"], novella:["n.","中篇小說"],
  autumn:["n.","秋天"], printing:["n.","印刷；一刷"], copy:["n.","（書的）一本"], ironically:["adv.","諷刺的是"], earn:["v.","賺（錢）"],
  edition:["n.","版本；版"], largely:["adv.","主要地；大部分"], insist:["v.","堅持"], expensive:["adj.","昂貴的"], illustration:["n.","插圖"],
  protagonist:["n.","主角"], miser:["n.","守財奴；小氣鬼"], describe:["v.","描述；形容"], solitary:["adj.","孤獨的；獨自的"], oyster:["n.","牡蠣；蚵仔"],
  begrudge:["v.","捨不得給；吝惜"], lump:["n.","（一）塊"], dismiss:["v.","不予理會；打發"], invitation:["n.","邀請"], collect:["v.","募集；收集"],
  prison:["n.","監獄"], workhouse:["n.","（英國舊時的）濟貧院"], exist:["v.","存在"], merely:["adv.","只是；僅僅"], invent:["v.","虛構；發明"],
  villain:["n.","壞人；反派"], government:["n.","政府"], report:["n.","報告"], labor:["n.","勞動；child labor 童工"], outraged:["adj.","憤怒的；憤慨的"],
  late:["adj.","已故的"], condemn:["v.","判…（刑）；譴責"], wander:["v.","遊蕩；漫步"], forge:["v.","打造；鍛造"], greed:["n.","貪婪"],
  follow:["v.","接著到來；跟隨"], revive:["v.","喚醒；使復甦"], memory:["n.","回憶；記憶"], suppress:["v.","壓抑；抑制"], engagement:["n.","婚約；訂婚"],
  obsession:["n.","執著；著迷"], wealth:["n.","財富"], reveal:["v.","揭露；顯示"], modest:["adj.","簡樸的；不起眼的"], feast:["n.","盛宴；大餐"],
  fragile:["adj.","虛弱的；脆弱的"], health:["n.","健康"], starving:["adj.","飢餓的"], ignorance:["n.","無知"], want:["n.","匱乏；貧困"],
  robe:["n.","長袍"], chilling:["adj.","令人毛骨悚然的"], stranger:["n.","陌生人"], belongings:["n.","財物；隨身物品"], neglected:["adj.","被忽略的；無人照料的"],
  bear:["v.","帶有；刻有"], awaken:["v.","醒來"], transform:["v.","徹底改變"], generosity:["n.","慷慨；大方"], ending:["n.","結局"],
  influence:["n.","影響"], literature:["n.","文學"], popularize:["v.","使普及；推廣"], greeting:["n.","問候語"], strengthen:["v.","加強"],
  ideal:["n.","理想"], charity:["n.","慈善；行善"], unauthorized:["adj.","未經授權的"], version:["n.","版本"], decade:["n.","十年"],
  legacy:["n.","遺產；留下的影響"], dictionary:["n.","字典"], ordinary:["adj.","普通的"], noun:["n.","名詞"], stingy:["adj.","小氣的；吝嗇的"]
};

const KEY = [["ghost","spend","clerk","partner","chain","warn","lonely","past","future","turkey"],
             ["profit","loyal","cheerful","nephew","refuse","donation","former","suffer","spirit","survive","grave","salary"],
             ["novella","insist","protagonist","miser","solitary","begrudge","outraged","condemn","suppress","fragile","neglected","generosity","legacy","stingy"]];

const DEFS = {
  "ghost": "the spirit of a dead person that some people believe can be seen",
  "spend": "to use money to pay for things",
  "clerk": "a person who works in an office, keeping records and doing simple tasks",
  "partner": "a person who owns a business together with someone else",
  "chain": "a line of metal rings joined together",
  "warn": "to tell someone about a danger or problem so they can avoid it",
  "lonely": "unhappy because you are alone or have no friends",
  "past": "the time before now, and the things that happened then",
  "future": "the time that will come after now",
  "turkey": "a large bird that people often cook for special holiday meals",
  "profit": "money that you gain from business after paying all costs",
  "loyal": "always supporting and staying faithful to a person or group",
  "cheerful": "happy and showing it in a friendly way",
  "nephew": "the son of your brother or sister",
  "refuse": "to say that you will not do or accept something",
  "donation": "money or goods given to help a person or group",
  "former": "having been a particular thing in the past, but not now",
  "suffer": "to feel pain, sadness or great difficulty",
  "spirit": "a ghost or a being without a body",
  "survive": "to continue to live after an illness or danger",
  "grave": "the place in the ground where a dead person is buried",
  "salary": "the fixed amount of money you are paid for your job",
  "novella": "a story that is longer than a short story but shorter than a novel",
  "insist": "to say firmly that something must be done in a certain way",
  "protagonist": "the main character in a story, play or film",
  "miser": "a person who loves money and hates spending it",
  "solitary": "living or being alone, often by choice",
  "begrudge": "to be unwilling to give something to someone",
  "outraged": "extremely angry and shocked, especially about something unfair",
  "condemn": "to give someone a punishment; to force into a bad situation",
  "suppress": "to stop yourself from feeling, showing or remembering something",
  "fragile": "weak and easily damaged or made ill",
  "neglected": "not given enough care or attention",
  "generosity": "the quality of being willing to give money, time or help to others",
  "legacy": "something that continues to exist or have an effect after a person or event is gone",
  "stingy": "not willing to spend or give money"
};

const USAGE = {
  "ghost": ["a ghost story · see a ghost · the ghost of …", "My little brother is afraid of ghost stories at night.", "我弟弟晚上很怕聽鬼故事。"],
  "spend": ["spend money on … · spend time (in) V-ing · spend a lot", "I spend too much money on snacks every week.", "我每個星期花太多錢在零食上。"],
  "clerk": ["a bank clerk · an office clerk · a hotel clerk", "The hotel clerk gave us a map of the city.", "飯店櫃台人員給了我們一張市區地圖。"],
  "partner": ["a business partner · a dance partner · work with a partner", "Please find a partner and practice the dialogue.", "請找一個夥伴一起練習這段對話。"],
  "chain": ["a gold chain · a chain of … · break the chain", "She wears a thin gold chain around her neck.", "她脖子上戴著一條細細的金項鍊。"],
  "warn": ["warn sb about/of … · warn sb (not) to V · warn that …", "The teacher warned us not to be late for the test.", "老師警告我們考試不要遲到。"],
  "lonely": ["feel lonely · a lonely life · a lonely place", "I felt lonely during my first week at the new school.", "剛到新學校的第一個星期，我覺得好寂寞。"],
  "past": ["in the past · the recent past · a thing of the past", "In the past, people wrote letters instead of texting.", "以前人們是寫信，不是傳訊息。"],
  "future": ["in the future · in the near future · a bright future", "I want to be a nurse in the future.", "我將來想當護理師。"],
  "turkey": ["roast turkey · a Christmas turkey · turkey sandwich", "We had roast turkey and potatoes for dinner.", "我們晚餐吃了烤火雞和馬鈴薯。"],
  "profit": ["make a profit · a profit of … · for profit", "The small shop made a good profit last year.", "那家小店去年賺了不少錢。"],
  "loyal": ["a loyal friend · loyal customers · be loyal to …", "Our dog is very loyal to my grandfather.", "我們家的狗對爺爺非常忠心。"],
  "cheerful": ["a cheerful smile · a cheerful person · cheerful colors", "Her cheerful smile makes the whole class happy.", "她開朗的笑容讓全班都很開心。"],
  "nephew": ["my nephew · nephews and nieces", "My nephew is only three, but he can count to fifty.", "我外甥才三歲，就會從一數到五十了。"],
  "refuse": ["refuse to V · refuse an offer · flatly refuse", "He refused to say sorry, even though he was wrong.", "他明明錯了，卻拒絕道歉。"],
  "donation": ["make a donation · a donation to … · accept donations", "The school collected donations for the families hit by the typhoon.", "學校為颱風受災的家庭募集捐款。"],
  "former": ["a former teacher · the former president · in former times", "I met my former classmate at the night market.", "我在夜市遇到以前的同學。"],
  "suffer": ["suffer from … · suffer a loss · suffer in silence", "Many people suffer from headaches when they don't sleep enough.", "很多人睡不夠就會頭痛。"],
  "spirit": ["evil spirits · a kind spirit · team spirit", "People in the past hung red paper to keep evil spirits away.", "以前的人掛紅紙來驅趕惡靈。"],
  "survive": ["survive a crash · survive on … · survive the winter", "Camels can survive for days without water.", "駱駝好幾天不喝水也能活下來。"],
  "grave": ["visit a grave · sweep a grave · from the cradle to the grave", "During Tomb Sweeping Day, families clean their ancestors' graves.", "清明節時，家人會去打掃祖先的墳墓。"],
  "salary": ["a high/low salary · a monthly salary · raise sb's salary", "Her first salary was spent on a gift for her parents.", "她的第一份薪水拿去買禮物送爸媽。"],
  "novella": ["a short novella · write a novella", "The novella is short enough to read in one afternoon.", "這本中篇小說短到一個下午就能讀完。"],
  "insist": ["insist on V-ing · insist that … · if you insist", "My mom insists on cooking dinner every night.", "我媽堅持每天晚上都自己煮晚餐。"],
  "protagonist": ["the main protagonist · the protagonist of …", "The protagonist of the movie is a girl who can talk to animals.", "這部電影的主角是一個能跟動物說話的女孩。"],
  "miser": ["an old miser · live like a miser", "The old miser kept all his coins in a box under his bed.", "那個老守財奴把所有硬幣都藏在床底下的箱子裡。"],
  "solitary": ["a solitary life · solitary animals · a solitary walk", "Tigers are solitary animals and usually live alone.", "老虎是獨居動物，通常獨自生活。"],
  "begrudge": ["begrudge sb sth · begrudge V-ing · not begrudge …", "I don't begrudge spending money on good books.", "花錢買好書，我一點都不心疼。"],
  "outraged": ["be outraged by/at … · outraged citizens · an outraged reply", "Fans were outraged by the unfair decision.", "球迷對那個不公平的判決感到非常憤怒。"],
  "condemn": ["condemn sb to … · be condemned to V · condemn violence", "Bad planning condemned the town to years of traffic jams.", "糟糕的規劃讓這個小鎮塞車塞了好幾年。"],
  "suppress": ["suppress a smile · suppress one's anger · suppress memories", "I tried to suppress a laugh during the serious meeting.", "在嚴肅的會議上，我努力忍住不笑出來。"],
  "fragile": ["fragile health · a fragile glass · Handle with care: fragile", "After the long illness, her health was still fragile.", "久病之後，她的身體還是很虛弱。"],
  "neglected": ["a neglected garden · feel neglected · a neglected child", "The neglected garden was full of weeds.", "那座沒人照顧的花園長滿了雜草。"],
  "generosity": ["thanks to sb's generosity · show generosity · great generosity", "Thanks to his generosity, the library got 500 new books.", "多虧他的慷慨，圖書館多了五百本新書。"],
  "legacy": ["leave a legacy · the legacy of … · a lasting legacy", "The teacher's greatest legacy is the love of reading she gave us.", "那位老師留給我們最大的禮物，是對閱讀的熱愛。"],
  "stingy": ["be stingy with … · a stingy boss · stingy about money", "Don't be so stingy; just share a few chips with me!", "別那麼小氣，分我幾片洋芋片嘛！"]
};

const FIGS = {
  ghosts:{svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Scrooge's four visitors" style="display:block;width:100%;height:auto;border-radius:6px;background:#F1F4F8">
<path d="M30 194 C120 186 200 200 300 192 S470 184 570 196" fill="none" stroke="#7C8AA3" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"/>
<g transform="translate(80,186)">
<path d="M-26 0 C-29 -28 -27 -66 0 -82 C27 -66 29 -28 26 0 C21 -6 15 3 9 -2 C3 -7 -3 3 -9 -2 C-15 -7 -21 3 -26 0Z" fill="#E6ECF4" stroke="#6E7F99" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="-8" cy="-56" rx="2.6" ry="3.4" fill="#4A536B"/><ellipse cx="8" cy="-56" rx="2.6" ry="3.4" fill="#4A536B"/>
<path d="M-6 -44 C-2 -46 2 -46 6 -44" fill="none" stroke="#4A536B" stroke-width="1.6" stroke-linecap="round"/>
<g fill="none" stroke="#8A8F99" stroke-width="2.2"><ellipse cx="-22" cy="-30" rx="5" ry="3.2" transform="rotate(18 -22 -30)"/><ellipse cx="-13" cy="-26" rx="5" ry="3.2" transform="rotate(10 -13 -26)"/><ellipse cx="-3" cy="-24" rx="5" ry="3.2"/><ellipse cx="7" cy="-24" rx="5" ry="3.2" transform="rotate(-6 7 -24)"/><ellipse cx="17" cy="-21" rx="5" ry="3.2" transform="rotate(-20 17 -21)"/><ellipse cx="25" cy="-14" rx="5" ry="3.2" transform="rotate(-40 25 -14)"/></g>
<path d="M27 -9 C33 -10 39 -9 42 -7 L41 3 C36 5 31 5 27 3Z" fill="#C9B79C" stroke="#7A6A55" stroke-width="1.6" stroke-linejoin="round"/>
</g>
<g transform="translate(212,186)">
<circle cx="0" cy="-62" r="36" fill="#FFE9A8" opacity=".55"/>
<path d="M-24 0 C-27 -28 -25 -64 0 -80 C25 -64 27 -28 24 0 C19 -6 13 3 8 -2 C3 -7 -3 3 -8 -2 C-13 -7 -19 3 -24 0Z" fill="#FFF8E3" stroke="#C9A227" stroke-width="2" stroke-linejoin="round"/>
<path d="M0 -80 C-9 -90 -4 -103 1 -112 C5 -102 11 -93 0 -80Z" fill="#F5B83D" stroke="#C98A1B" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-7" cy="-54" rx="2.4" ry="3.2" fill="#6B5A2E"/><ellipse cx="7" cy="-54" rx="2.4" ry="3.2" fill="#6B5A2E"/>
<path d="M-5 -43 C-2 -40 2 -40 5 -43" fill="none" stroke="#6B5A2E" stroke-width="1.6" stroke-linecap="round"/>
</g>
<g transform="translate(350,186)">
<path d="M-31 0 C-34 -32 -31 -76 0 -94 C31 -76 34 -32 31 0 C25 -7 18 3 11 -2 C4 -8 -4 3 -11 -2 C-18 -8 -25 3 -31 0Z" fill="#E4F2E2" stroke="#3F7A4A" stroke-width="2" stroke-linejoin="round"/>
<path d="M-20 -86 C-11 -97 11 -97 20 -86" fill="none" stroke="#3F7A4A" stroke-width="5" stroke-linecap="round"/>
<path d="M-16 -92 C-20 -97 -14 -100 -11 -95 M12 -95 C15 -100 21 -97 17 -92" fill="#5C9A62" stroke="#3F7A4A" stroke-width="1.4"/>
<g fill="#C8423B"><circle cx="-5" cy="-95" r="3"/><circle cx="1" cy="-96.5" r="3"/><circle cx="7" cy="-95" r="3"/></g>
<ellipse cx="-9" cy="-62" rx="2.6" ry="3.4" fill="#2F5A37"/><ellipse cx="9" cy="-62" rx="2.6" ry="3.4" fill="#2F5A37"/>
<path d="M-8 -50 C-3 -45 3 -45 8 -50" fill="none" stroke="#2F5A37" stroke-width="1.8" stroke-linecap="round"/>
<path d="M-28 -34 C-20 -28 -12 -27 -4 -30 M4 -30 C12 -27 20 -28 28 -34" fill="none" stroke="#3F7A4A" stroke-width="1.6" stroke-linecap="round"/>
</g>
<g transform="translate(508,186)">
<path d="M-27 0 C-30 -38 -23 -78 0 -92 C23 -78 30 -38 27 0 C13 -4 -13 -4 -27 0Z" fill="#A3A9B6" stroke="#5A6172" stroke-width="2" stroke-linejoin="round"/>
<path d="M-12 -64 C-13 -77 13 -77 12 -64 C10 -55 -10 -55 -12 -64Z" fill="#6E7585"/>
<path d="M20 -42 C30 -45 40 -44 49 -39" fill="none" stroke="#5A6172" stroke-width="3" stroke-linecap="round"/>
<path d="M-14 -30 C-8 -20 -6 -10 -8 0 M8 -40 C12 -26 12 -12 10 0" fill="none" stroke="#868D9B" stroke-width="1.4" stroke-linecap="round"/>
</g>
<g font-family="Noto Sans TC,sans-serif" text-anchor="middle">
<text x="80" y="216" font-size="12.5" font-weight="700" fill="#1A2238">Jacob Marley</text><text x="80" y="233" font-size="11" fill="#4A536B">已故的合夥人・拖著鎖鏈</text>
<text x="212" y="216" font-size="12" font-weight="700" fill="#1A2238">Christmas Past</text><text x="212" y="233" font-size="11" fill="#4A536B">過去之靈・孤單的童年</text>
<text x="350" y="216" font-size="12" font-weight="700" fill="#1A2238">Christmas Present</text><text x="350" y="233" font-size="11" fill="#4A536B">現在之靈・克拉契家的晚餐</text>
<text x="508" y="216" font-size="12" font-weight="700" fill="#1A2238">Christmas Yet to Come</text><text x="508" y="233" font-size="11" fill="#4A536B">未來之靈・一座墳墓</text>
<text x="300" y="268" font-size="12.5" font-weight="700" fill="#1A2238">Scrooge's four visitors on Christmas Eve</text>
<text x="300" y="286" font-size="10.5" fill="#4A536B">聖誕夜來找史古基的四位訪客</text>
</g>
</svg>`, cap:"聖誕夜裡，四位「訪客」輪流來找史古基：先是拖著鎖鏈的馬里，接著是過去、現在、未來三個鬼魂。", credit:"圖解：winglish.tw"}
};

const QUIZ = [
 [
  {q:"1. What is the passage mainly about?", tag:"主旨",
   opts:["How families in London cook a Christmas turkey","The life of the English writer Charles Dickens","A mean man who changes after a strange night","Why ghosts visit people only on Christmas Eve"], a:2,
   exp:"文章介紹《小氣財神》：小氣的史古基在聖誕夜被鬼魂拜訪，隔天早上變成了另一個人，答案是 (C)。"},
  {q:"2. Why is Scrooge's office very cold?", tag:"細節",
   opts:["He will not buy enough coal.","Bob forgets to start the fire.","The office window is broken.","He likes to work in the cold."], a:0,
   exp:"第二段說 he will not buy enough coal for the fire（他不肯買足夠的煤來生火），答案是 (A)。"},
  {q:"3. Which of the following is TRUE according to the passage?", tag:"是非",
   opts:["Bob Cratchit is a rich businessman.","Jacob Marley was Scrooge's partner.","Scrooge dies at the end of the story.","Tiny Tim is Scrooge's little son."], a:1,
   exp:"(B) 正確，第三段說 the ghost of his dead business partner, Jacob Marley。(A) 鮑伯是職員，薪水很少；(C) 史古基死去只是鬼魂讓他看到的未來；(D) 小提姆是鮑伯的兒子。"}
 ],
 [
  {q:"1. Which of the following is the best title for the passage?", tag:"主旨",
   opts:["Christmas Dinner in Old London","The Night That Changed a Miser","Why Ghosts Carry Heavy Chains","How a Poor Clerk Became Rich"], a:1,
   exp:"全文講史古基原本只愛錢，在一晚之間被鬼魂點醒、徹底改變，最好的標題是 (B)。"},
  {q:"2. Why does Jacob Marley visit Scrooge?", tag:"細節",
   opts:["To ask him to pay back a loan","To invite him to a Christmas party","To warn him that he must change","To bring him a gift from his nephew"], a:2,
   exp:"第三段說 Marley warns him that he, too, will suffer after death unless he changes，馬里是來警告他要改變，答案是 (C)。"},
  {q:"3. What can we infer about the Cratchit family?", tag:"推論",
   opts:["They are poor, but they love each other.","They are angry at Scrooge all the time.","They have more money than they really need.","They do not celebrate Christmas at all."], a:0,
   exp:"第三段說他們吃著 a small but joyful dinner（簡單卻快樂的晚餐），可見他們雖然窮，一家人卻很快樂、感情很好，答案是 (A)。"},
  {q:"4. Which of the following does Scrooge NOT do on Christmas morning?", tag:"細節",
   opts:["Send the Cratchits a big turkey","Give Bob a much higher salary","Go to his nephew's Christmas party","Sell his business in London"], a:3,
   exp:"最後一段提到他送火雞、幫鮑伯加薪、參加外甥的派對，文章沒有說他把生意賣掉，答案是 (D)。"}
 ],
 [
  {q:"1. Which of the following best expresses the main idea of the passage?", tag:"主旨",
   opts:["A ghost story that frightened readers away from Christmas","A short novel that changed the way people see Christmas","A government report about children working in London","A writer who grew rich by selling Christmas books"], a:1,
   exp:"文章介紹《小氣財神》的寫作背景、情節，以及它對聖誕節和英文的深遠影響，(B) 最符合。(D) 錯，第一段說狄更斯第一版只賺了大約 230 英鎊。"},
  {q:"2. The word \"begrudges\" in the second paragraph is closest in meaning to ______.", tag:"字義",
   opts:["generously offers","secretly steals","quickly sells","unwillingly gives"], a:3,
   exp:"史古基是守財奴，連「多一塊煤」都不肯給職員，begrudge 是「捨不得給」，答案是 (D) unwillingly gives。"},
  {q:"3. Why does the writer say it is ironic that Dickens earned only about 230 pounds?", tag:"推論",
   opts:["He was famous but never cared about money.","He wrote the whole story in just six weeks.","The book sold out fast, yet it paid him little.","The printer refused to sell the first edition."], a:2,
   exp:"第一段說第一刷六千本到聖誕夜就賣光，急需用錢的狄更斯卻只賺到大約 230 英鎊：書賣得很好、作者卻沒賺到什麼錢，這就是諷刺之處，答案是 (C)。"},
  {q:"4. What does the Ghost of Christmas Yet to Come show Scrooge?", tag:"細節",
   opts:["A grave that nobody takes care of","A party at his nephew's warm house","The young woman he once loved","Two children hidden under a robe"], a:0,
   exp:"第三段說未來之靈讓他看見 a neglected grave bearing his own name（一座無人照料、刻著他名字的墳墓），答案是 (A)。(D) 是現在之靈；(C) 是過去之靈。"},
  {q:"5. Which of the following is NOT mentioned in the passage?", tag:"細節",
   opts:["How many copies were first printed","What made Dickens angry that year","How \"scrooge\" is used as a word today","Where Dickens gave his first reading"], a:3,
   exp:"(A) 六千本、(B) 童工報告和參觀貧民學校、(C) 字典裡的普通名詞「小氣鬼」，文中都有提到。文章沒有說狄更斯第一次朗讀在哪裡，答案是 (D)。"}
 ]
];

const META = {
 id:"carol", title:"A Christmas Carol: Three Ghosts and a Second Chance", category:"經典文學",
 dek:"倫敦最小氣的老闆史古基，連一塊煤都捨不得多給職員，聽到「聖誕快樂」只會說「胡扯」。直到聖誕夜，四個鬼魂一個接一個來找他，讓他看見自己的過去、現在和沒有人在乎的未來。走進狄更斯的經典〈小氣財神〉，看一個人怎麼在一夜之間改變。",
 date:"2026/12/4",
 hero:`<img class="photo" src="https://images.unsplash.com/photo-1700870138663-b59a4d228a44?auto=format&fit=crop&w=1600&q=70" data-local="carol-hero.jpg" alt="A street lamp lit up on a snowy night" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.dataset.local}else{this.remove()}">
<svg viewBox="0 0 800 420" aria-hidden="true"><rect width="800" height="420" fill="#22304D"/><path d="M0 340 C180 322 420 350 800 326 V420 H0Z" fill="#EEF2F7"/><path d="M0 352 C220 338 460 362 800 342" fill="none" stroke="#D3DBE7" stroke-width="3"/><path d="M470 330 C468 260 472 190 469 120" fill="none" stroke="#141C2F" stroke-width="9" stroke-linecap="round"/><path d="M448 120 C456 108 482 108 490 120 L484 160 C476 166 462 166 454 160Z" fill="#FFD98A" stroke="#141C2F" stroke-width="4" stroke-linejoin="round"/><circle cx="469" cy="140" r="58" fill="#FFE7A8" opacity=".22"/><path d="M450 120 C458 100 480 100 488 120" fill="#141C2F"/><path d="M140 330 V200 C140 190 146 184 156 184 H300 C310 184 316 190 316 200 V330Z" fill="#30405F"/><path d="M178 222 H222 V270 H178Z M240 222 H284 V270 H240Z" fill="#F7C873"/><path d="M200 222 V270 M178 246 H222 M262 222 V270 M240 246 H284" stroke="#30405F" stroke-width="3"/><g fill="#fff" opacity=".85"><circle cx="90" cy="70" r="3"/><circle cx="230" cy="120" r="2.4"/><circle cx="340" cy="60" r="2.8"/><circle cx="600" cy="90" r="3"/><circle cx="700" cy="180" r="2.4"/><circle cx="560" cy="230" r="2.6"/><circle cx="380" cy="200" r="2.2"/><circle cx="640" cy="40" r="2.4"/><circle cx="60" cy="210" r="2.6"/></g></svg>
<figcaption>雪夜裡的一盞街燈。〈小氣財神〉的故事，就發生在 1840 年代倫敦寒冷的聖誕夜。<span class="credit">Photo: Anton Kotlovskii / Unsplash</span></figcaption>`,
 fact:"狄更斯寫這本書的那段時間，常在夜裡走上 15 到 20 英里（約 24 到 32 公里），一邊在倫敦街頭散步一邊構思情節。另外，迪士尼唐老鴨那位超有錢又超小氣的叔叔，英文名字就叫 Scrooge McDuck（史高治），名字正是從這個故事來的。",
 next:{title:"The Necklace: Ten Years for One Night", href:"read.html#necklace"}
};


/* 導讀模式＋單字小練習 */
const GUIDE = [
 [
  {after:0, q:"Who wrote A Christmas Carol?", opts:["Charles Dickens","Bob Cratchit","Jacob Marley"], a:0, hint:"看 a famous story by the English writer…"},
  {after:1, q:"What does Scrooge say about Christmas?", opts:["\"Bah! Humbug!\"","\"God bless us!\"","\"Thank you!\""], a:0, hint:"看 Scrooge just says…"},
  {after:2, q:"What does the last ghost show Scrooge?", opts:["The future","His school","A party"], a:0, hint:"看 The last ghost shows him the…"}
 ],
 [
  {after:0, q:"Why is Scrooge's name special?", opts:["It became an English word.","It is a very long name.","It is a place in London."], a:0, hint:"看 his name has become…"},
  {after:1, q:"What does Scrooge do when the gentlemen ask for donations?", opts:["He sends them away.","He gives them coal.","He invites them in."], a:0, hint:"看 ask for donations for the poor, he…"},
  {after:2, q:"What is Marley's chain made of?", opts:["Cash boxes and keys","Gold rings and coins","Old candles and cups"], a:0, hint:"看 a long chain made of…"}
 ],
 [
  {after:0, q:"Why did Dickens earn so little at first?", opts:["The design was very expensive.","The book did not sell well.","Someone stole his manuscript."], a:0, hint:"看 largely because he had insisted on…"},
  {after:1, q:"What made Dickens outraged that year?", opts:["The way poor children lived","A bad review of his novel","The price of coal in London"], a:0, hint:"看 a report on child labor and a visit to a so-called…"},
  {after:2, q:"What are the two children under the robe named?", opts:["Ignorance and Want","Past and Present","Hope and Charity"], a:0, hint:"看 two starving children named…"}
 ]
];
const VPRAC = [
 [
  {s:"Don't ____ all your money on games.", opts:["spend","warn","chain","turkey"], a:0, w:"spend"},
  {s:"Teachers often ____ students not to cheat on tests.", opts:["warn","spend","past","ghost"], a:0, w:"warn"},
  {s:"I felt ____ when all my friends moved away.", opts:["lonely","future","clerk","turkey"], a:0, w:"lonely"},
  {s:"Nobody knows what will happen in the ____.", opts:["future","partner","chain","ghost"], a:0, w:"future"},
  {s:"He and his ____ opened a coffee shop together.", opts:["partner","turkey","future","lonely"], a:0, w:"partner"}
 ],
 [
  {s:"The company made a big ____ from selling phones.", opts:["profit","nephew","grave","spirit"], a:0, w:"profit"},
  {s:"My ____ is my sister's son, and he is five.", opts:["nephew","salary","donation","profit"], a:0, w:"nephew"},
  {s:"Why did you ____ to help your little brother?", opts:["refuse","survive","suffer","loyal"], a:0, w:"refuse"},
  {s:"Only a few plants can ____ in the hot, dry desert.", opts:["survive","refuse","former","cheerful"], a:0, w:"survive"},
  {s:"He is a ____ friend who always stands by me.", opts:["loyal","former","grave","salary"], a:0, w:"loyal"}
 ],
 [
  {s:"My parents ____ on walking to the market every morning.", opts:["insist","condemn","suppress","begrudge"], a:0, w:"insist"},
  {s:"Don't be so ____; you can afford to buy your friend a drink.", opts:["stingy","fragile","solitary","neglected"], a:0, w:"stingy"},
  {s:"Wrap the glass carefully; it is very ____.", opts:["fragile","stingy","outraged","solitary"], a:0, w:"fragile"},
  {s:"I tried to ____ a yawn during the long speech.", opts:["suppress","insist","condemn","begrudge"], a:0, w:"suppress"},
  {s:"People were ____ when they learned the factory had polluted the river.", opts:["outraged","neglected","fragile","solitary"], a:0, w:"outraged"}
 ]
];
return Object.assign(META,{LEVELS,GLOSS,KEY,DEFS,FIGS,QUIZ,USAGE,GUIDE,VPRAC});
})();
