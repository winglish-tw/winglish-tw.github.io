/* winglish.tw 閱讀館文章資料：Hello, Is This Santa?（聖誕節：北美防空司令部追蹤聖誕老人） */
window.ARTICLE = (function(){
const LEVELS = [
 { name:"Level 1", rec:"單字量約 2000",
   paras:[[0,1],[2,3,4,5,6],[7,8,9,10],[11,12,13]], figs:{2:"timeline"}, heads:{1:"The Wrong Number",2:"A Sleigh on the Map",3:"Where Is Santa Now?"},
   sents:[
    ["What would you do if a child called you by mistake and asked for Santa Claus?","如果有個小朋友打錯電話找上你，說要找聖誕老人，你會怎麼做？"],
    ["This happened to an American colonel in 1955, and it started a new Christmas tradition.","1955 年，一位美國上校就遇到了這件事，還因此開啟了一個新的聖誕傳統。"],
    ["Harry Shoup worked at an important military office in Colorado.","哈利．舒普在科羅拉多州一個重要的軍方單位工作。"],
    ["His job was to watch the sky for enemy planes.","他的工作是監視天空，看有沒有敵人的飛機。"],
    ["One day in November, the phone on his desk rang.","十一月的某一天，他桌上的電話響了。"],
    ["He was ready for bad news, but a small voice asked, \"Is this Santa Claus?\"","他準備好要聽壞消息，卻聽到一個小小的聲音問：「請問是聖誕老人嗎？」"],
    ["A store had put Santa's phone number in the newspaper, but the child got the wrong number!","原來有家商店把聖誕老人的電話號碼登在報紙上，結果這個孩子打錯了！"],
    ["Shoup's children say he thought it was a joke at first.","舒普的孩子說，他一開始以為是有人在開玩笑。"],
    ["Then he said, \"Ho, ho, ho!\" and talked to the child in a kind voice.","後來他說了「呵、呵、呵！」，用親切的語氣和那個孩子說話。"],
    ["That Christmas, someone at his office put a picture of Santa's sleigh on the big map for planes.","那年聖誕節，辦公室裡有人把聖誕老人的雪橇畫到了追蹤飛機的大地圖上。"],
    ["This gave Shoup an idea, and soon his office told the newspapers that it was tracking Santa.","舒普因此有了個點子，不久他的單位就告訴報社：他們正在追蹤聖誕老人。"],
    ["Today, a group called NORAD still does this every Christmas Eve.","直到今天，一個叫做 NORAD（北美防空司令部）的組織，每年聖誕夜都還在做這件事。"],
    ["More than 1,000 volunteers answer calls from children and tell them where Santa is.","一千多名志工會接聽孩子們的電話，告訴他們聖誕老人現在到哪裡了。"],
    ["You can also follow his trip online, so where do you think he will go first?","你也可以上網跟著他的旅程走，猜猜看，他會先去哪裡呢？"]
 ]},
 { name:"Level 2", rec:"單字量約 4500",
   paras:[[0,1],[2,3,4,5,6],[7,8,9,10],[11,12,13],[14,15]], figs:{2:"timeline"}, heads:{1:"A Call in the Cold War",2:"From a Joke to a Mission",3:"Still Flying",4:"The Santa Colonel"},
   sents:[
    ["Every December 24, more than a thousand volunteers in Colorado answer the same question again and again: \"Where is Santa now?\"","每年 12 月 24 日，科羅拉多州有一千多名志工，一次又一次回答同一個問題：「聖誕老人現在在哪裡？」"],
    ["They are helping NORAD, the organization that guards the skies over the United States and Canada, and this unusual holiday duty began with a wrong number.","他們是來幫 NORAD 的忙，也就是守護美國和加拿大天空的組織；而這項特別的節日任務，是從一通打錯的電話開始的。"],
    ["In 1955, the United States and the Soviet Union were in the middle of the Cold War, and many people feared a sudden attack from the air.","1955 年，美國和蘇聯正處在冷戰當中，很多人害怕會突然遭到空中攻擊。"],
    ["Colonel Harry Shoup worked at a command center in Colorado Springs, where his team watched for enemy planes.","哈利．舒普上校在科羅拉多泉的一個指揮中心工作，他的團隊負責監視敵機。"],
    ["On November 30, his phone rang.","11 月 30 日，他的電話響了。"],
    ["Instead of a general, he heard a small voice asking, \"Is this Santa Claus?\"","電話那頭不是將軍，而是一個小小的聲音問：「請問是聖誕老人嗎？」"],
    ["That year, a Sears store had printed a newspaper ad inviting children to call Santa, and one child had reached the military by accident.","那一年，西爾斯百貨在報紙上登廣告，邀請小朋友打電話給聖誕老人，結果有個孩子意外打到軍方去了。"],
    ["According to Shoup's children, he thought it was a joke until the little boy burst into tears.","根據舒普的孩子的說法，他本來以為是惡作劇，直到那個小男孩突然哭了出來。"],
    ["He then softened his voice, said \"ho, ho, ho\" and asked whether the boy had been good.","於是他放柔聲音，說了「呵、呵、呵」，還問小男孩這一年乖不乖。"],
    ["Near Christmas, someone on his team added a sleigh to the map used for tracking unknown aircraft.","聖誕節前夕，他的團隊裡有人在追蹤不明飛機的地圖上，加了一架雪橇。"],
    ["Shoup saw a chance to win people's hearts, so his office announced that it was tracking Santa.","舒普覺得這是贏得民心的好機會，於是他的單位宣布：我們正在追蹤聖誕老人。"],
    ["Reporters loved the story and asked about it again the next year, and NORAD, which was formed in 1958, has kept the tradition alive ever since.","記者很喜歡這個故事，隔年又來詢問；1958 年成立的 NORAD，從此一直延續著這個傳統。"],
    ["Today, NORAD jokes that its satellites can easily detect Rudolph's bright red nose and that fighter jets fly beside the sleigh.","現在，NORAD 會開玩笑說，他們的衛星可以輕鬆偵測到魯道夫發亮的紅鼻子，還有戰鬥機在雪橇旁邊護航。"],
    ["In 2025, its volunteers handled nearly 440,000 calls, and its website received about 20 million views.","2025 年，志工們處理了將近 44 萬通電話，網站也有大約兩千萬次瀏覽。"],
    ["Shoup became known as the \"Santa Colonel,\" and people from around the world wrote to thank him.","舒普後來被稱為「聖誕上校」，世界各地都有人寫信感謝他。"],
    ["Even in his nineties, he carried those letters in a locked briefcase, as if they were top secret.","到了九十幾歲，他還把那些信鎖在公事包裡隨身帶著，好像那是最高機密一樣。"]
 ]},
 { name:"Level 3", rec:"單字量 7000 以上",
   paras:[[0,1,2],[3,4,5,6],[7,8,9],[10,11,12,13]], figs:{2:"timeline"}, heads:{1:"Untangling the Legend",2:"Santa Enters the Radar",3:"A Tradition Worth Keeping"},
   sents:[
    ["At the height of the Cold War, a ringing telephone on Colonel Harry Shoup's desk could conceivably have heralded catastrophe.","在冷戰最緊張的時候，哈利．舒普上校桌上的電話一響，都有可能預告一場大災難。"],
    ["Based at the Continental Air Defense Command in Colorado Springs, he was charged with watching for a Soviet attack by air.","他任職於科羅拉多泉的大陸防空司令部，負責監視蘇聯是否從空中發動攻擊。"],
    ["When the phone rang on November 30, 1955, however, the voice on the line belonged not to a general but to a child, who wanted to know whether Shoup was Santa Claus.","然而，1955 年 11 月 30 日電話響起時，線上不是將軍，而是一個孩子，想知道舒普是不是聖誕老人。"],
    ["What followed has been embellished so often that fact and folklore are difficult to disentangle.","接下來的事，一再被加油添醋，事實和民間傳說已經很難分得清楚。"],
    ["In the most beloved version, recounted by Shoup's children, a Sears advertisement misprinted Santa's number, calls flooded in, and the gruff colonel, moved by a tearful child, ordered his airmen to impersonate Santa on the phone.","最受喜愛的版本出自舒普的孩子：西爾斯百貨的廣告印錯了聖誕老人的號碼，電話蜂擁而至；粗聲粗氣的上校被一個含淚的孩子打動，下令要空軍弟兄在電話裡假扮聖誕老人。"],
    ["Accounts from the time suggest something more modest: a single child had apparently misdialed, and Shoup dryly remarked that he worried about other visitors from the direction of the North Pole.","當時的報導則平淡得多：似乎只有一個孩子撥錯號碼，而舒普冷冷地打趣說，從北極方向來的訪客，他擔心的是別人。"],
    ["Even the date has shifted, with some later retellings moving the call to Christmas Eve.","就連日期也變了，後來有些版本把這通電話改到了聖誕夜。"],
    ["What happened that December is better documented.","那年 12 月發生的事，紀錄就比較完整了。"],
    ["After a staff member added Santa and his sleigh to the transparent map used to plot unidentified aircraft, Shoup sensed an opportunity and had the press informed that his command was tracking them.","有位同仁在標示不明飛機的透明地圖上，加了聖誕老人和他的雪橇；舒普察覺到機會，便請人通知媒體，說司令部正在追蹤他們。"],
    ["Some writers have argued that the gesture was as much about the Cold War as about Christmas, for it made a formidable military machine seem reassuring, even charming.","有些作家認為，這個舉動和聖誕節有關，也同樣和冷戰有關，因為它讓令人生畏的軍事機器顯得使人安心，甚至有點可愛。"],
    ["NORAD, which inherited the task in 1958, has since turned a whimsical stunt into a vast operation, with over a thousand volunteers, a website in nine languages and, in 2025, nearly 440,000 calls.","NORAD 在 1958 年接下這項任務，從此把一個異想天開的噱頭變成龐大的行動：一千多名志工、九種語言的網站，2025 年更接到將近 44 萬通電話。"],
    ["With a perfectly straight face, it maintains that its satellites have no trouble detecting Rudolph's glowing nose.","它還一本正經地堅稱，自家的衛星要偵測魯道夫發光的鼻子，一點困難也沒有。"],
    ["Shoup, for his part, kept the letters of thanks he had received from around the world in a locked briefcase well into his nineties, as though they were classified documents.","至於舒普，他把世界各地寄來的感謝信鎖在公事包裡，直到九十多歲都還留著，彷彿那是機密文件。"],
    ["Perhaps the precise details matter less than the impulse people have chosen to celebrate: in an age of suspicion, someone met a wrong number with a little warmth.","也許確切的細節沒那麼重要，重要的是人們選擇頌揚的那份心意：在一個充滿猜疑的年代，有人用一點溫暖回應了一通打錯的電話。"]
 ]}
];

const GLOSS = {
  mistake:["n.","錯誤；by mistake 不小心"], santa:["n.","Santa Claus 聖誕老人"], claus:["n.","Santa Claus 聖誕老人"], happen:["v.","發生"], colonel:["n.","（陸、空軍）上校"], christmas:["n.","聖誕節"],
  tradition:["n.","傳統"], important:["adj.","重要的"], military:["adj.","軍事的；軍方的"], office:["n.","辦公室；辦事單位"], colorado:["n.","科羅拉多州"], enemy:["n.","敵人"], plane:["n.","飛機"],
  november:["n.","十一月"], december:["n.","十二月"], desk:["n.","書桌"], rang:["v.","（鈴）響（ring 的過去式）"], ring:["v.","（鈴）響"], ready:["adj.","準備好的"], news:["n.","消息；新聞"], voice:["n.","聲音"], store:["n.","商店"],
  number:["n.","號碼；數字"], newspaper:["n.","報紙"], wrong:["adj.","錯誤的"], joke:["n.","玩笑"], kind:["adj.","親切的；仁慈的"], picture:["n.","圖畫；照片"], sleigh:["n.","（馬或鹿拉的）雪橇"], map:["n.","地圖"],
  idea:["n.","點子"], track:["v.","追蹤"], group:["n.","團體"], norad:["n.","北美防空司令部（North American Aerospace Defense Command）"], eve:["n.","前夕"], volunteer:["n.","志工"], answer:["v.","接聽；回答"],
  follow:["v.","跟隨；跟著看"], trip:["n.","旅程"], online:["adv.","在網路上"], child:["n.","小孩"], children:["n.","小孩（child 的複數）"],
  organization:["n.","組織；機構"], guard:["v.","守衛；保護"], skie:["n.","天空"], sky:["n.","天空"], unusual:["adj.","不尋常的"], holiday:["n.","節日；假日"], duty:["n.","職責；勤務"], soviet:["adj.","蘇聯的"], union:["n.","the Soviet Union 蘇聯"],
  fear:["v.","害怕"], sudden:["adj.","突然的"], attack:["n.","攻擊"], command:["n.","指揮；指揮部"], center:["n.","中心"], team:["n.","團隊"], general:["n.","將軍"], print:["v.","刊登；印刷"], ad:["n.","廣告"], invite:["v.","邀請"], inviting:["v.","邀請（invite）"],
  reach:["v.","（用電話）聯絡上；到達"], accident:["n.","意外；by accident 意外地"], according:["prep.","according to 根據"], burst:["v.","burst into tears 突然哭出來"], tear:["n.","眼淚"], soften:["v.","使變柔和"], unknown:["adj.","不明的"], aircraft:["n.","飛機；航空器"],
  chance:["n.","機會"], announce:["v.","宣布"], reporter:["n.","記者"], form:["v.","成立；形成"], alive:["adj.","活著的；持續存在的"], satellite:["n.","衛星"], easily:["adv.","輕易地"], detect:["v.","偵測；察覺"], rudolph:["n.","魯道夫（紅鼻子馴鹿）"], bright:["adj.","明亮的"], nose:["n.","鼻子"],
  fighter:["n.","戰鬥機；戰士"], jet:["n.","噴射機"], handle:["v.","處理"], nearly:["adv.","將近"], website:["n.","網站"], receive:["v.","收到"], million:["n.","百萬"], view:["n.","瀏覽；觀看次數"], letter:["n.","信"], nineties:["n.","九十幾歲；九〇年代"], locked:["adj.","上鎖的"],
  briefcase:["n.","公事包"], secret:["adj.","祕密的；top secret 最高機密的"],
  height:["n.","高峰；高度"], conceivably:["adv.","可以想像地；可能"], herald:["v.","預告；預示"], catastrophe:["n.","大災難"], continental:["adj.","大陸的"], defense:["n.","防禦"], charge:["v.","be charged with… 負責…"], belong:["v.","屬於"], embellish:["v.","加油添醋；美化"], folklore:["n.","民間傳說"],
  disentangle:["v.","分清；解開"], untangling:["v.","理清（untangle）"], beloved:["adj.","深受喜愛的"], version:["n.","版本"], recount:["v.","敘述"], advertisement:["n.","廣告"], misprint:["v.","印錯"], flood:["v.","大量湧入"], gruff:["adj.","（聲音、態度）粗啞的；粗魯的"], tearful:["adj.","含淚的"], order:["v.","命令"], airmen:["n.","空軍士兵（airman 的複數）"],
  impersonate:["v.","假扮；冒充"], account:["n.","記述；報導"], suggest:["v.","顯示；暗示"], modest:["adj.","不起眼的；樸實的"], single:["adj.","單一的"], apparently:["adv.","似乎；顯然"], misdial:["v.","撥錯號碼"], dryly:["adv.","冷冷地（帶幽默）"], remark:["v.","評論；說"], visitor:["n.","訪客"], direction:["n.","方向"], pole:["n.","（地球的）極"], shift:["v.","改變；移動"], retelling:["n.","重述的版本"],
  document:["v.","記錄；n. 文件"], staff:["n.","全體員工"], transparent:["adj.","透明的"], plot:["v.","標繪（位置）"], unidentified:["adj.","身分不明的"], sense:["v.","察覺"], opportunity:["n.","機會"], press:["n.","新聞界；媒體"], inform:["v.","通知"],
  argue:["v.","主張；爭論"], argu:["v.","主張；爭論"], gesture:["n.","舉動；姿態"], formidable:["adj.","令人生畏的；強大的"], machine:["n.","機器"], reassuring:["adj.","令人安心的"], charming:["adj.","迷人的；討喜的"], inherit:["v.","接手；繼承"], task:["n.","任務"], whimsical:["adj.","異想天開的"], stunt:["n.","噱頭；特技"],
  vast:["adj.","龐大的"], operation:["n.","行動；運作"], language:["n.","語言"], perfectly:["adv.","完全地"], straight:["adj.","with a straight face 一本正經地"], maintain:["v.","堅稱；維持"], trouble:["n.","困難；麻煩"], glowing:["adj.","發光的"], classified:["adj.","機密的"], precise:["adj.","確切的"], detail:["n.","細節"],
  matter:["v.","重要"], impulse:["n.","衝動；一股心意"], celebrate:["v.","頌揚；慶祝"], suspicion:["n.","猜疑"], warmth:["n.","溫暖"], met:["v.","meet A with B 用 B 回應 A（meet 的過去式）"]
};
const KEY = [["mistake","tradition","military","enemy","joke","sleigh","track","volunteer","answer","follow"],
             ["organization","guard","duty","command","reach","burst","soften","aircraft","announce","detect","handle","briefcase"],
             ["conceivably","herald","catastrophe","embellish","folklore","disentangle","gruff","impersonate","transparent","formidable","reassuring","inherit","whimsical","impulse"]];

const DEFS = {
  "mistake": "something you do that is wrong, often without meaning to",
  "tradition": "something a group of people has done for many years",
  "military": "relating to soldiers and the armed forces",
  "enemy": "a person or country that fights against you",
  "joke": "something said or done to make people laugh",
  "sleigh": "a vehicle that is pulled over snow by animals",
  "track": "to follow the movement of someone or something",
  "volunteer": "a person who does work without being paid",
  "answer": "to pick up the phone when it rings, or to reply to a question",
  "follow": "to go after or keep watching someone or something",
  "organization": "a group of people who work together for a special purpose",
  "guard": "to protect a place or person from danger",
  "duty": "something you must do as part of your job",
  "command": "control over a group of soldiers or an operation",
  "reach": "to succeed in speaking to someone by phone",
  "burst": "to suddenly begin to do something, such as cry or laugh",
  "soften": "to become or make something gentler",
  "aircraft": "a plane, helicopter or other machine that flies",
  "announce": "to tell people something officially",
  "detect": "to notice or find something that is hard to see or hear",
  "handle": "to deal with a job, problem or situation",
  "briefcase": "a flat case for carrying papers and documents",
  "conceivably": "possibly; in a way that can be imagined",
  "herald": "to be a sign that something is about to happen",
  "catastrophe": "a sudden event that causes terrible damage or suffering",
  "embellish": "to make a story more interesting by adding details that may not be true",
  "folklore": "the traditional stories and beliefs of a group of people",
  "disentangle": "to separate things that have become mixed together",
  "gruff": "sounding rough and unfriendly",
  "impersonate": "to pretend to be another person",
  "transparent": "clear enough to see through",
  "formidable": "very powerful and slightly frightening",
  "reassuring": "making you feel less worried",
  "inherit": "to receive a job, problem or property from someone before you",
  "whimsical": "unusual and playful in an amusing way",
  "impulse": "a sudden strong wish to do something"
};

const USAGE = {
  "mistake": ["by mistake · make a mistake · a silly mistake", "I took my classmate's umbrella by mistake.", "我不小心拿錯了同學的雨傘。"],
  "tradition": ["a family tradition · keep a tradition · by tradition", "Eating mooncakes together is a family tradition.", "一起吃月餅是我們家的傳統。"],
  "military": ["military service · a military base · military training", "My cousin finished his military service last month.", "我表哥上個月服完兵役。"],
  "enemy": ["a natural enemy · make enemies · enemy soldiers", "Snakes are the natural enemy of mice.", "蛇是老鼠的天敵。"],
  "joke": ["tell a joke · play a joke on sb · take a joke", "Our math teacher likes to tell jokes in class.", "我們數學老師喜歡在課堂上講笑話。"],
  "sleigh": ["a sleigh ride · sleigh bells · pull a sleigh", "We took a sleigh ride through the snowy forest in Hokkaido.", "我們在北海道坐雪橇穿過下雪的森林。"],
  "track": ["track a package · track sb down · keep track of", "You can track your package on the store's app.", "你可以用商店的 App 追蹤包裹。"],
  "volunteer": ["work as a volunteer · volunteer work · a hospital volunteer", "She works as a volunteer at an animal shelter on weekends.", "她週末在動物收容所當志工。"],
  "answer": ["answer the phone · answer a question · answer the door", "Nobody answered the phone, so I sent a message.", "沒有人接電話，所以我傳了訊息。"],
  "follow": ["follow the rules · follow sb home · as follows", "A little dog followed me home from school.", "一隻小狗從學校一路跟我回家。"],
  "organization": ["an international organization · set up an organization", "The organization helps old people who live alone.", "這個組織幫助獨居的老人。"],
  "guard": ["guard against … · guard a secret · a security guard", "Two dogs guard the farm at night.", "晚上有兩隻狗看守農場。"],
  "duty": ["on duty · off duty · a sense of duty", "The nurse was on duty until midnight.", "那位護理師值班到半夜。"],
  "command": ["in command · take command · give a command", "The captain took command of the ship during the storm.", "暴風雨中，船長接手指揮整艘船。"],
  "reach": ["reach sb by phone · reach a decision · within reach", "You can reach me by phone after six.", "六點以後可以打電話找到我。"],
  "burst": ["burst into tears · burst out laughing · burst into song", "The whole class burst out laughing at his answer.", "全班聽到他的答案都大笑起來。"],
  "soften": ["soften the butter · soften one's voice · soften the blow", "Soften the butter before you add the sugar.", "加糖之前，先讓奶油變軟。"],
  "aircraft": ["a military aircraft · light aircraft · board an aircraft", "Passengers must turn off their phones on the aircraft.", "乘客在飛機上必須關閉手機。"],
  "announce": ["announce a plan · announce that … · proudly announce", "The band announced that it would perform in Taipei.", "那個樂團宣布要來台北演出。"],
  "detect": ["detect a problem · detect a smell · early detection", "Dogs can detect smells that humans cannot.", "狗能察覺人類聞不到的氣味。"],
  "handle": ["handle a problem · handle with care · hard to handle", "She handled the angry customer very well.", "她把那位生氣的客人應對得很好。"],
  "briefcase": ["carry a briefcase · a leather briefcase · open a briefcase", "My father carries his laptop in an old leather briefcase.", "我爸爸把筆電放在一個舊皮革公事包裡。"],
  "conceivably": ["could conceivably · may conceivably · quite conceivably", "The project could conceivably take another year.", "這項計畫有可能還要再花一年。"],
  "herald": ["herald a new era · herald the arrival of … · herald a change", "Cherry blossoms herald the arrival of spring.", "櫻花預告了春天的到來。"],
  "catastrophe": ["a natural catastrophe · avoid a catastrophe · end in catastrophe", "Quick action by the driver prevented a catastrophe.", "司機的迅速反應避免了一場大災難。"],
  "embellish": ["embellish a story · embellish the truth · be embellished with", "Grandpa likes to embellish his fishing stories.", "爺爺喜歡把他釣魚的故事加油添醋。"],
  "folklore": ["local folklore · in folklore · folklore and legend", "In Taiwanese folklore, the tiger aunt eats naughty children.", "在台灣民間傳說裡，虎姑婆會吃不乖的小孩。"],
  "disentangle": ["disentangle A from B · disentangle oneself · hard to disentangle", "It is hard to disentangle truth from rumor online.", "在網路上很難把事實和謠言分清楚。"],
  "gruff": ["a gruff voice · gruff manner · gruff but kind", "The shop owner is gruff but very kind.", "那位老闆講話粗聲粗氣，人卻很好。"],
  "impersonate": ["impersonate a police officer · impersonate a singer", "The thief impersonated a police officer to trick the old man.", "那名小偷假扮警察來騙老人家。"],
  "transparent": ["transparent glass · transparent plastic · a transparent process", "The fish is so transparent that you can see its bones.", "這種魚透明到看得見骨頭。"],
  "formidable": ["a formidable opponent · a formidable task · formidable power", "Japan's baseball team is a formidable opponent.", "日本棒球隊是很難對付的對手。"],
  "reassuring": ["a reassuring smile · it is reassuring to … · reassuring words", "The doctor gave the little girl a reassuring smile.", "醫生給了小女孩一個令人安心的微笑。"],
  "inherit": ["inherit sth from sb · inherit a house · inherit a problem", "She inherited her curly hair from her mother.", "她的捲髮遺傳自媽媽。"],
  "whimsical": ["a whimsical idea · whimsical humor · whimsical design", "The café is known for its whimsical decorations.", "這家咖啡廳以充滿奇想的裝潢聞名。"],
  "impulse": ["on impulse · a sudden impulse · impulse buying", "I bought these shoes on impulse and never wore them.", "我一時衝動買了這雙鞋，結果從來沒穿過。"]
};

const FIGS = {
  timeline:{svg:`<svg viewBox="0 0 600 290" role="img" aria-label="How tracking Santa grew from one phone call" style="display:block;width:100%;height:auto;border-radius:6px;background:#EEF3F8">
<g fill="#C4D3E2"><circle cx="40" cy="36" r="2.6"/><circle cx="162" cy="24" r="2.2"/><circle cx="308" cy="42" r="2.8"/><circle cx="446" cy="22" r="2.2"/><circle cx="574" cy="48" r="2.6"/><circle cx="236" cy="74" r="2"/><circle cx="380" cy="82" r="2.2"/></g>
<path d="M26 164 C110 158 196 169 292 162 S474 157 576 165" fill="none" stroke="#7C8AA3" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8"/>
<g transform="translate(84,160)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-31 -20 C-29 -38 -19 -49 -9 -51 C-2 -53 6 -53 12 -51 C22 -47 30 -37 32 -20 C12 -16 -12 -16 -31 -20Z" fill="#CF4A41" stroke="#7E241F" stroke-width="2.2"/>
<path d="M-36 -53 C-38 -64 -26 -69 -15 -68 C-4 -70 8 -70 18 -68 C30 -68 39 -63 37 -53 C35 -47 23 -48 21 -55 C8 -59 -8 -59 -20 -55 C-22 -48 -34 -47 -36 -53Z" fill="#E0655A" stroke="#7E241F" stroke-width="2.2"/>
<ellipse cx="0" cy="-34" rx="11.5" ry="11" fill="#FFF7E8" stroke="#7E241F" stroke-width="1.8"/>
<g fill="#7E241F"><circle cx="0" cy="-41" r="1.5"/><circle cx="6" cy="-37.5" r="1.5"/><circle cx="6" cy="-30.5" r="1.5"/><circle cx="0" cy="-27" r="1.5"/><circle cx="-6" cy="-30.5" r="1.5"/><circle cx="-6" cy="-37.5" r="1.5"/></g>
<path d="M-44 -78 C-49 -73 -50 -66 -48 -60 M46 -78 C51 -73 52 -66 50 -60" fill="none" stroke="#CF4A41" stroke-width="2.2"/></g>
<g transform="translate(230,160)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-15 -17 C-10 -26 -5 -34 -1 -42 C5 -34 10 -26 16 -17 C6 -15 -6 -15 -15 -17Z" fill="#A9B6C6" stroke="#46566E" stroke-width="2"/>
<path d="M-27 -66 C-31 -44 -10 -28 13 -34 C5 -47 -9 -60 -27 -66Z" fill="#DCE6F0" stroke="#46566E" stroke-width="2.2"/>
<path d="M-7 -49 C0 -55 6 -60 12 -66" fill="none" stroke="#46566E" stroke-width="2.2"/><circle cx="13" cy="-67" r="3.2" fill="#CF4A41" stroke="#7E241F" stroke-width="1.4"/>
<path d="M21 -62 C24 -67 23 -73 18 -77 M29 -59 C34 -68 32 -79 24 -85" fill="none" stroke="#5B8FBF" stroke-width="2.2"/></g>
<g transform="translate(374,160)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-30 -66 C-12 -68 12 -68 31 -66 C32 -53 32 -41 30 -29 C12 -27 -12 -27 -30 -29 C-32 -41 -32 -53 -30 -66Z" fill="#46566E" stroke="#2B384D" stroke-width="2"/>
<path d="M-25 -61 C-10 -62 10 -62 26 -61 C27 -52 26 -43 25 -34 C10 -33 -10 -33 -25 -34 C-26 -43 -26 -52 -25 -61Z" fill="#DDF0E6"/>
<path d="M-20 -40 C-13 -50 -4 -42 2 -49 S14 -56 20 -53" fill="none" stroke="#CF4A41" stroke-width="2" stroke-dasharray="1 4.5"/><circle cx="20" cy="-53" r="3" fill="#CF4A41"/>
<path d="M-38 -19 C-34 -24 -32 -27 -30 -29 C-12 -27 12 -27 30 -29 C33 -26 36 -23 39 -19 C14 -15 -14 -15 -38 -19Z" fill="#A9B6C6" stroke="#2B384D" stroke-width="2"/></g>
<g transform="translate(518,160)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-26 -34 C-23 -56 -8 -75 14 -74 C25 -73 33 -64 34 -52 C28 -57 23 -58 20 -56 C24 -49 26 -42 27 -34 C10 -38 -10 -38 -26 -34Z" fill="#CF4A41" stroke="#7E241F" stroke-width="2.2"/>
<path d="M-31 -27 C-34 -35 -28 -40 -21 -38 C-15 -43 -8 -41 -4 -39 C1 -43 9 -43 13 -39 C20 -42 29 -40 32 -33 C34 -26 28 -21 22 -23 C16 -19 8 -19 3 -22 C-3 -18 -11 -18 -15 -22 C-22 -19 -28 -21 -31 -27Z" fill="#FFFDF8" stroke="#8D98A8" stroke-width="1.8"/>
<circle cx="35" cy="-48" r="6.5" fill="#FFFDF8" stroke="#8D98A8" stroke-width="1.8"/></g>
<g fill="#CF4A41" stroke="#3A2E25" stroke-width="1.8"><circle cx="84" cy="161" r="6"/><circle cx="230" cy="165" r="6"/><circle cx="374" cy="160" r="6"/><circle cx="518" cy="161" r="6"/></g>
<g font-family="Noto Sans TC,sans-serif" fill="#1A2238" text-anchor="middle">
<text x="84" y="194" font-size="17" font-weight="800">1955</text><text x="84" y="214" font-size="12.5">A wrong number</text><text x="84" y="231" font-size="11" fill="#4A536B">一通打錯的電話</text>
<text x="230" y="194" font-size="17" font-weight="800">1958</text><text x="230" y="214" font-size="12.5">NORAD takes over</text><text x="230" y="231" font-size="11" fill="#4A536B">NORAD 接下任務</text>
<text x="374" y="194" font-size="17" font-weight="800">1997</text><text x="374" y="214" font-size="12.5">Santa goes online</text><text x="374" y="231" font-size="11" fill="#4A536B">開始可以上網追蹤</text>
<text x="518" y="194" font-size="17" font-weight="800">2025</text><text x="518" y="214" font-size="12.5">Nearly 440,000 calls</text><text x="518" y="231" font-size="11" fill="#4A536B">將近 44 萬通電話</text>
<text x="300" y="268" font-size="12.5" font-weight="700">From one phone call to a worldwide tradition</text></g>
</svg>`,
    cap:"從一通打錯的電話，到全世界一起追蹤聖誕老人。",
    credit:"圖解：winglish.tw"}
};

const QUIZ = [
 [
  {q:"1. What is the passage mainly about?", tag:"主旨",
   opts:["How a store sold more toys at Christmas","How a wrong call began a tradition","How children write letters to Santa","How planes help carry Christmas gifts"], a:1,
   exp:"全文從 1955 年一通打錯的電話，講到今天每年聖誕夜都在追蹤聖誕老人，答案是 (B)。"},
  {q:"2. What was Harry Shoup's job?", tag:"細節",
   opts:["Selling toys in a big store","Writing stories for a newspaper","Answering calls for Santa Claus","Watching the sky for enemy planes"], a:3,
   exp:"第二段說 His job was to watch the sky for enemy planes（他的工作是監視天空、注意敵機），答案是 (D)。"},
  {q:"3. Which of the following is TRUE according to the passage?", tag:"是非",
   opts:["Volunteers tell children where Santa is.","Shoup put his own number in the paper.","The phone rang on Christmas morning.","NORAD stopped tracking Santa long ago."], a:0,
   exp:"(A) 正確，最後一段說志工會告訴孩子聖誕老人在哪裡。(B) 登報的是一家商店；(C) 電話是十一月響的；(D) NORAD 到今天每年都還在追蹤。"}
 ],
 [
  {q:"1. Which of the following is the best title for the passage?", tag:"主旨",
   opts:["Why Sears Stopped Printing Its Ads","The Fastest Jets of the Cold War","The Wrong Number That Found Santa","A Day in the Life of a Volunteer"], a:2,
   exp:"全文講一通打錯的電話如何變成追蹤聖誕老人的傳統，最好的標題是 (C)。"},
  {q:"2. Why did a child's call reach the military?", tag:"因果",
   opts:["The child wanted to talk to a general.","The child was trying to call Santa.","Shoup had asked children to call him.","A reporter gave the child the number."], a:1,
   exp:"第二段說西爾斯百貨登廣告邀請小朋友打電話給聖誕老人，有個孩子意外打到了軍方，答案是 (B)。"},
  {q:"3. Why did Shoup's office announce that it was tracking Santa?", tag:"細節",
   opts:["To win the hearts of the public","To test a new map for aircraft","To answer a general's question","To help a store sell more gifts"], a:0,
   exp:"第三段說 Shoup saw a chance to win people's hearts（贏得民心的機會），所以他的單位才這樣宣布，答案是 (A)。"},
  {q:"4. What can we infer from the last paragraph?", tag:"推論",
   opts:["Shoup was afraid of losing his job.","Shoup never read the letters he got.","Shoup worked until he was ninety.","The letters meant a lot to Shoup."], a:3,
   exp:"九十幾歲還把感謝信鎖在公事包裡隨身帶著，可見他非常珍惜這些信，答案是 (D)。"}
 ],
 [
  {q:"1. What is the main purpose of the passage?", tag:"主旨",
   opts:["To explain how radar was used to stop Soviet attacks","To persuade readers to volunteer for NORAD next year","To trace a holiday tradition and sort fact from legend","To criticize a store for printing the wrong number"], a:2,
   exp:"文章一方面交代追蹤聖誕老人的由來，一方面比較家人的版本和當時的報導，把事實與傳說分開，答案是 (C)。"},
  {q:"2. The word \"embellished\" in the second paragraph is closest in meaning to ______.", tag:"字義",
   opts:["decorated with added details","shortened to save some time","translated into other languages","kept hidden from the public"], a:0,
   exp:"後面說 fact and folklore are difficult to disentangle（事實和傳說難以分清），可見故事一再被「加油添醋」，答案是 (A)。"},
  {q:"3. According to accounts from the time, what most likely happened on November 30, 1955?", tag:"細節",
   opts:["Calls from children flooded the office all day.","Airmen were told to pretend to be Santa.","A store printed a secret military number.","One child dialed the wrong number."], a:3,
   exp:"第二段說當時的報導顯示 a single child had apparently misdialed（似乎只有一個孩子撥錯號碼），答案是 (D)。(A)(B)(C) 都是舒普的孩子所說的版本。"},
  {q:"4. According to some writers, what did tracking Santa do for the military?", tag:"細節",
   opts:["It helped train airmen to use the radar.","It made the military seem less frightening.","It hid the real number of its aircraft.","It raised money for its new satellites."], a:1,
   exp:"第三段說這個舉動 made a formidable military machine seem reassuring, even charming（讓令人生畏的軍事機器顯得使人安心、甚至可愛），答案是 (B)。"},
  {q:"5. Which of the following is NOT mentioned in the passage?", tag:"細節",
   opts:["The year NORAD took over the task","How many languages the website uses","What the child on the phone was named","Where Shoup kept his letters of thanks"], a:2,
   exp:"(A) 1958 年、(B) 九種語言、(D) 上鎖的公事包，文中都有提到。文章沒有說打電話的孩子叫什麼名字，答案是 (C)。"}
 ]
];

const META = {
 id:"santa", title:"Hello, Is This Santa?", category:"文化節慶",
 dek:"1955 年冷戰期間，美國一位負責監視敵機的上校接起桌上的電話，聽到的卻是一個孩子的聲音：「請問是聖誕老人嗎？」一通打錯的電話，變成了七十多年的聖誕傳統。直到今天，每年聖誕夜還有一千多名志工，忙著告訴全世界的孩子：聖誕老人現在飛到哪裡了。",
 date:"2026/12/24",
 hero:`<img class="photo" src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/121224-F-YX459-044_%288329671871%29.jpg/1280px-121224-F-YX459-044_%288329671871%29.jpg" data-local="https://upload.wikimedia.org/wikipedia/commons/a/aa/121224-F-YX459-044_%288329671871%29.jpg" alt="Volunteers wearing headsets answer children's calls about Santa beside Christmas decorations" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.dataset.local}else{this.remove()}">
<svg viewBox="0 0 800 420" aria-hidden="true"><rect width="800" height="420" fill="#22304D"/><path d="M0 344 C180 322 420 356 800 328 V420 H0Z" fill="#EEF2F7"/><circle cx="620" cy="104" r="46" fill="#FFF0C4"/><path d="M120 250 C240 150 380 210 560 120" fill="none" stroke="#FFD98A" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 14"/><g transform="translate(300,344) scale(2.4)" stroke-linejoin="round"><path d="M-31 -4 C-29 -22 -19 -33 -9 -35 C-2 -37 6 -37 12 -35 C22 -31 30 -21 32 -4 C12 0 -12 0 -31 -4Z" fill="#CF4A41" stroke="#7E241F" stroke-width="2"/><path d="M-36 -37 C-38 -48 -26 -53 -15 -52 C-4 -54 8 -54 18 -52 C30 -52 39 -47 37 -37 C35 -31 23 -32 21 -39 C8 -43 -8 -43 -20 -39 C-22 -32 -34 -31 -36 -37Z" fill="#E0655A" stroke="#7E241F" stroke-width="2"/><ellipse cx="0" cy="-18" rx="11.5" ry="11" fill="#FFF7E8" stroke="#7E241F" stroke-width="1.6"/></g><g fill="#fff" opacity=".85"><circle cx="90" cy="70" r="3"/><circle cx="230" cy="110" r="2.4"/><circle cx="420" cy="60" r="2.8"/><circle cx="720" cy="190" r="2.4"/><circle cx="520" cy="240" r="2.6"/><circle cx="60" cy="210" r="2.6"/></g></svg>
<figcaption>2012 年聖誕夜，志工戴著耳機，回答孩子們「聖誕老人在哪裡」的電話。<span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:121224-F-YX459-044_(8329671871).jpg" target="_blank" rel="noopener">Tech. Sgt. Thomas J. Doscher, U.S. Air Force / Wikimedia Commons</a>（公有領域）</span></figcaption>`,
 fact:"軍方「發現」聖誕老人，其實比那通電話更早：1948 年，美國空軍就曾開玩笑發布消息，說雷達偵測到一架由八隻馴鹿拉的雪橇。想看聖誕老人現在到哪裡，每年 12 月 24 日可以上 NORAD 的官方網站 noradsanta.org 追蹤。",
 next:{title:"A Christmas Carol: Three Ghosts and a Second Chance", href:"read.html#carol"}
};


/* 導讀模式＋單字小練習 */
const GUIDE = [
 [
  {after:1, q:"Why did the child call Shoup?", opts:["The child got the wrong number.","The child wanted to be a soldier.","The child saw an enemy plane."], a:0, hint:"看這段最後一句 but the child got…"},
  {after:2, q:"What was put on the big map?", opts:["A picture of Santa's sleigh","A picture of a big phone","A picture of the store"], a:0, hint:"看 That Christmas, someone at his office put…"},
  {after:3, q:"When does NORAD track Santa?", opts:["Every Christmas Eve","Every day in November","Every weekend"], a:0, hint:"看 NORAD still does this…"}
 ],
 [
  {after:0, q:"What does NORAD usually do?", opts:["It guards the skies.","It sells holiday gifts.","It prints newspapers."], a:0, hint:"看 the organization that guards…"},
  {after:2, q:"When did Shoup stop thinking the call was a joke?", opts:["When the boy began to cry","When a general called him","When he saw the ad"], a:0, hint:"看 he thought it was a joke until…"},
  {after:3, q:"What does NORAD say its satellites can detect?", opts:["Rudolph's red nose","Santa's heavy bag","Children's voices"], a:0, hint:"看 NORAD jokes that its satellites can…"}
 ],
 [
  {after:0, q:"What was Shoup responsible for?", opts:["Watching for a Soviet air attack","Answering letters sent to Santa","Printing a store's advertisements"], a:0, hint:"看 he was charged with…"},
  {after:1, q:"Who told the most beloved version of the story?", opts:["Shoup's own children","The child who called","A Sears store manager"], a:0, hint:"看 recounted by…"},
  {after:2, q:"What did Shoup do after the sleigh was added to the map?", opts:["He had the press informed.","He had the map cleaned.","He called the child back."], a:0, hint:"看 Shoup sensed an opportunity and had…"}
 ]
];
const VPRAC = [
 [
  {s:"I'm sorry. I took your book by ____.", opts:["mistake","sleigh","enemy","tradition"], a:0, w:"mistake"},
  {s:"He told a funny ____, and everyone laughed.", opts:["joke","sleigh","enemy","volunteer"], a:0, w:"joke"},
  {s:"Giving red envelopes at New Year is an old ____ in Taiwan.", opts:["tradition","mistake","enemy","joke"], a:0, w:"tradition"},
  {s:"You can use this app to ____ your package.", opts:["track","joke","answer","volunteer"], a:0, w:"track"},
  {s:"My aunt is a ____ at the hospital. She is not paid for her work.", opts:["volunteer","mistake","sleigh","tradition"], a:0, w:"volunteer"}
 ],
 [
  {s:"The school will ____ the winner of the contest tomorrow.", opts:["announce","guard","soften","burst"], a:0, w:"announce"},
  {s:"The little girl ____ into tears when she lost her toy.", opts:["burst","reached","guarded","announced"], a:0, w:"burst"},
  {s:"This machine can ____ even a tiny amount of gas in the air.", opts:["detect","soften","announce","command"], a:0, w:"detect"},
  {s:"A police officer is on ____ at the station all night.", opts:["duty","aircraft","briefcase","organization"], a:0, w:"duty"},
  {s:"I tried to call her all day, but I couldn't ____ her.", opts:["reach","burst","soften","detect"], a:0, w:"reach"}
 ],
 [
  {s:"The window is made of ____ glass, so we can see the garden clearly.", opts:["transparent","gruff","formidable","whimsical"], a:0, w:"transparent"},
  {s:"The comedian is famous for his ability to ____ politicians.", opts:["impersonate","inherit","herald","disentangle"], a:0, w:"impersonate"},
  {s:"The dentist's calm voice was very ____ to the nervous boy.", opts:["reassuring","formidable","gruff","transparent"], a:0, w:"reassuring"},
  {s:"She bought the expensive bag on ____ and regretted it the next day.", opts:["impulse","folklore","catastrophe","herald"], a:0, w:"impulse"},
  {s:"The oil spill was a ____ for sea animals along the coast.", opts:["catastrophe","folklore","impulse","whimsical"], a:0, w:"catastrophe"}
 ]
];
return Object.assign(META,{LEVELS,GLOSS,KEY,DEFS,FIGS,QUIZ,USAGE,GUIDE,VPRAC});
})();
