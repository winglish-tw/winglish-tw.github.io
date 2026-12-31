/* winglish.tw 閱讀館文章資料：Happy New Year: The ABBA Song That Waited（ABBA〈Happy New Year〉的故事）
   歌曲有版權：只嵌入 ABBA 官方 YouTube 影片，不放音檔、不抄歌詞 */
window.ARTICLE = (function(){
const LEVELS = [
 { name:"Level 1", rec:"單字量約 2000",
   paras:[[0,1],[2,3,4,5],[6,7,8],[9,10,11,12]], figs:{2:"road"}, heads:{1:"Four People, Four Letters",2:"A Song Without a Show",3:"A Big Hit in Vietnam"},
   sents:[
    ["It is time to say goodbye to 2026!","該跟 2026 年說再見了！"],
    ["Tonight, many people will welcome 2027 with \"Happy New Year,\" an old song by ABBA.","今晚，許多人會用 ABBA 的老歌〈Happy New Year〉迎接 2027 年。"],
    ["ABBA was a pop group from Sweden.","ABBA 是來自瑞典的流行樂團。"],
    ["It had four members, and the letters A, B, B and A came from their first names.","團裡有四位成員，A、B、B、A 這四個字母就來自他們的名字。"],
    ["In January 1980, two of them flew to a warm island to write new songs.","1980 年 1 月，其中兩位飛到一座溫暖的小島去寫新歌。"],
    ["On the plane, they had a great idea: a musical about the last night of the year!","在飛機上，他們想到一個好點子：做一齣關於一年最後一晚的音樂劇！"],
    ["On the island, they met a famous comedian and asked him to write the story.","在島上，他們遇到一位有名的喜劇演員，便請他來寫劇本。"],
    ["He said no, so there was no musical.","他說不要，音樂劇就這樣沒了。"],
    ["But they kept one song, and that song was \"Happy New Year.\"","不過他們留下了一首歌，就是〈Happy New Year〉。"],
    ["Today, it is very popular in Vietnam.","如今，這首歌在越南非常受歡迎。"],
    ["When a new year comes, people there hear it in stores, on the street and on TV.","每到新年，那裡的人在商店、街上和電視上都會聽到它。"],
    ["The song has a warm wish: people everywhere should live like friends.","這首歌有個溫暖的願望：希望各地的人都能像朋友一樣相處。"],
    ["What is your wish for 2027?","你的 2027 年新年願望是什麼呢？"]
 ]},
 { name:"Level 2", rec:"單字量約 4500",
   paras:[[0,1,2],[3,4,5,6],[7,8,9],[10,11,12],[13,14,15]], figs:{2:"road"}, heads:{1:"An Idea on a Plane",2:"A Slow Start",3:"Vietnam's Favorite",4:"After the Party"},
   sents:[
    ["When the countdown ends tonight, many people will turn on a cheerful old tune: \"Happy New Year\" by ABBA.","今晚倒數結束後，許多人會播放一首輕快的老歌：ABBA 的〈Happy New Year〉。"],
    ["The Swedish pop group recorded it back in 1980, yet it returns every winter like an old friend.","這個瑞典流行樂團早在 1980 年就錄了這首歌，但它每年冬天都像老朋友一樣回來。"],
    ["What few listeners know is that it was first written for a show that never opened.","很少聽眾知道，它最初是為一齣從未上演的戲寫的。"],
    ["In January 1980, Benny Andersson and Björn Ulvaeus, the two songwriters of ABBA, flew to the island of Barbados to work on new songs.","1980 年 1 月，ABBA 的兩位詞曲創作者班尼．安德森和比約恩．奧瓦爾斯飛到巴貝多島創作新歌。"],
    ["On the way, they came up with the idea of a musical in which a few people look back on the past and think about the future on New Year's Eve.","途中，他們想到一齣音樂劇：幾個人在除夕夜回顧過去、思考未來。"],
    ["By chance, the British comedian John Cleese was also on the island, so they asked him to write the story.","碰巧英國喜劇演員約翰．克里斯也在島上，他們便請他來寫劇本。"],
    ["He turned them down, and the musical was abandoned.","他拒絕了，音樂劇也就放棄了。"],
    ["One song survived, however, and it appeared on ABBA's album Super Trouper later that year.","不過有一首歌留了下來，並在同年稍晚收錄在 ABBA 的專輯《Super Trouper》裡。"],
    ["It was released as a single in only a few countries, so it was far from a worldwide hit.","它只在少數幾個國家發行單曲，離全球暢銷還差得遠。"],
    ["Not until 1999, when the world was getting ready for the year 2000, did it finally become a major single.","直到 1999 年，全世界準備迎接 2000 年時，它才終於成為主打單曲。"],
    ["In Vietnam, though, the song needed no such help.","不過在越南，這首歌根本不需要這種幫忙。"],
    ["It is played in shops, on the streets and on television, not only on January 1 but also during Tet, the Lunar New Year.","商店、街上和電視都在播，不只元旦，連農曆新年 Tet 也放。"],
    ["One reason is that Sweden kept friendly ties with Vietnam when some other countries refused to trade with it, so Swedish music was easier to find there.","原因之一是，當其他一些國家拒絕和越南貿易時，瑞典仍與越南保持友好，所以瑞典音樂在那裡比較容易買到。"],
    ["The song is not all fun and fireworks, for it describes the quiet hours after a party.","這首歌不全是歡樂和煙火，它描寫的是派對結束後安靜的時刻。"],
    ["Still, its message is hopeful: it wishes for a world in which people treat one another as friends.","儘管如此，它的訊息充滿希望：盼望世界上的人都能把彼此當朋友。"],
    ["That may be why, more than forty years later, we are still singing along.","也許這就是為什麼四十多年後，我們還在跟著唱。"]
 ]},
 { name:"Level 3", rec:"單字量 7000 以上",
   paras:[[0,1,2],[3,4,5,6],[7,8],[9,10],[11,12,13,14,15]], figs:{2:"road"}, heads:{1:"The Musical That Never Was",2:"Nineteen Years Late",3:"An Unlikely Anthem",4:"Hope, with a Hint of Blue"},
   sents:[
    ["Few pop songs have been as patient as ABBA's \"Happy New Year.\"","很少有流行歌像 ABBA 的〈Happy New Year〉這麼有耐心。"],
    ["Conceived for a musical that never materialized and largely overlooked when it first came out, it waited almost two decades for its moment.","它原是為一齣從未成真的音樂劇構思的，剛推出時又大多被忽略，等了將近二十年才等到自己的時刻。"],
    ["Tonight, as 2026 draws to a close, it will be hard to escape.","今晚，2026 年即將落幕，你恐怕很難不聽到它。"],
    ["The story begins in January 1980, when Benny Andersson and Björn Ulvaeus left wintry Stockholm for a working holiday in Barbados.","故事始於 1980 年 1 月，班尼．安德森和比約恩．奧瓦爾斯離開寒冬中的斯德哥爾摩，到巴貝多邊度假邊工作。"],
    ["During the flight they hit upon the premise for a musical: a handful of people gather in a room on New Year's Eve, recalling what has been and speculating about what lies ahead.","飛行途中，他們想到一齣音樂劇的構想：幾個人在除夕夜聚在一個房間裡，回憶過往，猜想未來。"],
    ["As luck would have it, the comedian John Cleese was vacationing on the same island, and the pair asked him to write the script.","說來也巧，喜劇演員約翰．克里斯正在同一座島上度假，兩人便請他來寫劇本。"],
    ["Cleese declined, the project was shelved, and all that remained was a song.","克里斯婉拒了，計畫遭到擱置，最後只剩下一首歌。"],
    ["It found a home on the album Super Trouper, but only in a handful of countries was it released as a single.","它在專輯《Super Trouper》裡找到了歸宿，但只在少數幾個國家發行單曲。"],
    ["Not until 1999, with the new millennium looming, was it given a major release, and it has crept back into European charts on many a New Year since.","直到 1999 年，新的千禧年逼近，它才正式大規模發行，此後也常在新年期間悄悄回到歐洲的排行榜上。"],
    ["Perhaps nowhere is it more cherished than in Vietnam, where it accompanies both the Western New Year and Tet, the lunar one.","也許沒有哪個地方比越南更珍愛這首歌，在那裡，它既陪伴元旦，也陪伴農曆新年 Tet。"],
    ["The explanation lies partly in politics: as Sweden had not joined the American trade embargo, its music could enter the country with few obstacles.","部分原因在於政治：瑞典沒有加入美國的貿易禁運，因此瑞典音樂進入越南幾乎沒有阻礙。"],
    ["Those who listen closely may be surprised, for beneath the sparkling melody lies a distinctly wistful mood.","仔細聽的人也許會感到意外，因為閃亮的旋律底下，藏著一股明顯的淡淡愁緒。"],
    ["The party is over, and the singer wonders what the coming years will bring.","派對結束了，歌者想著未來的日子會帶來什麼。"],
    ["Yet the song refuses to surrender to gloom, reminding us that hope, and the determination to keep trying, are what carry us forward.","但這首歌不肯向憂鬱低頭，它提醒我們，帶著我們往前走的，是希望，以及繼續努力的決心。"],
    ["Perhaps that blend of melancholy and optimism is precisely what the last night of a year calls for.","也許這種憂傷與樂觀的交融，正是一年最後一晚所需要的。"],
    ["So turn up the volume, thank 2026 for everything it taught you, and step into 2027 with your hopes intact.","所以，把音量調大，謝謝 2026 年教會你的一切，然後帶著完好的希望踏進 2027 年。"]
 ]}
];

const GLOSS = {
  goodbye:["n.","再見"], tonight:["adv.","今晚"], welcome:["v.","迎接；歡迎"], pop:["adj.","流行的"], group:["n.","團體；樂團"], sweden:["n.","瑞典"], swedish:["adj.","瑞典的"], member:["n.","成員"], letter:["n.","字母；信"], january:["n.","一月"], island:["n.","島"], idea:["n.","點子；想法"], musical:["n.","音樂劇"], famous:["adj.","有名的"], comedian:["n.","喜劇演員"], keep:["v.","保留；保持"], kept:["v.","保留；保持（keep 的過去式）"], popular:["adj.","受歡迎的"], vietnam:["n.","越南"], store:["n.","商店"], street:["n.","街道"], wish:["n.","願望；v. 希望"], wishe:["v.","希望"], everywhere:["adv.","到處"], hit:["n.","暢銷歌曲；v. hit upon 突然想到"],
  countdown:["n.","倒數"], cheerful:["adj.","輕快的；愉快的"], tune:["n.","曲調"], record:["v.","錄製"], return:["v.","返回"], listener:["n.","聽眾"], songwriter:["n.","詞曲創作者"], barbado:["n.","巴貝多（加勒比海島國）"], barbados:["n.","巴貝多（加勒比海島國）"], past:["n.","過去"], future:["n.","未來"], eve:["n.","前夕；New Year's Eve 除夕"], chance:["n.","機會；by chance 碰巧"], british:["adj.","英國的"], turned:["v.","turn down 拒絕"], turn:["v.","轉；turn down 拒絕"], abandon:["v.","放棄"], survive:["v.","留存；倖存"], appear:["v.","出現"], album:["n.","專輯"], release:["v.","發行；n. 發行"], single:["n.","單曲"], worldwide:["adj.","全世界的"], major:["adj.","主要的；重大的"], television:["n.","電視"], tet:["n.","越南農曆新年"], lunar:["adj.","農曆的；月亮的"], reason:["n.","理由"], tie:["n.","關係；聯繫"], refuse:["v.","拒絕"], trade:["v.","貿易；n. 貿易"], firework:["n.","煙火"], describe:["v.","描述"], message:["n.","訊息"], hopeful:["adj.","充滿希望的"], treat:["v.","對待"], party:["n.","派對"],
  patient:["adj.","有耐心的"], conceive:["v.","構思"], materialize:["v.","實現；成真"], largely:["adv.","大多"], overlook:["v.","忽略"], decade:["n.","十年"], draw:["v.","draw to a close 接近尾聲"], escape:["v.","逃離"], wintry:["adj.","寒冬的"], stockholm:["n.","斯德哥爾摩（瑞典首都）"], flight:["n.","飛行；班機"], premise:["n.","（故事的）前提；構想"], handful:["n.","少數；a handful of 幾個"], gather:["v.","聚集"], recall:["v.","回想"], speculate:["v.","猜測"], ahead:["adv.","在前方"], vacation:["v.","度假"], script:["n.","劇本"], decline:["v.","婉拒"], project:["n.","計畫"], shelve:["v.","擱置"], remain:["v.","剩下"], millennium:["n.","千禧年；一千年"], loom:["v.","逼近"], crept:["v.","悄悄移動（creep 的過去分詞）"], european:["adj.","歐洲的"], chart:["n.","排行榜"], cherish:["v.","珍愛"], accompany:["v.","陪伴"], accompanie:["v.","陪伴"], western:["adj.","西方的"], explanation:["n.","解釋"], politic:["n.","政治（politics）"], embargo:["n.","禁運；貿易禁令"], obstacle:["n.","阻礙"], beneath:["prep.","在…之下"], sparkling:["adj.","閃亮的"], sparkl:["adj.","閃亮的（sparkling）"], melody:["n.","旋律"], distinctly:["adv.","明顯地"], wistful:["adj.","惆悵的；帶著淡淡愁緒的"], mood:["n.","情緒；氣氛"], wonder:["v.","想知道"], surrender:["v.","屈服；投降"], gloom:["n.","憂鬱"], remind:["v.","提醒"], determination:["n.","決心"], blend:["n.","混合"], melancholy:["n.","憂傷"], optimism:["n.","樂觀"], precisely:["adv.","正好"], volume:["n.","音量"], intact:["adj.","完好無缺的"], anthem:["n.","代表性的歌曲；國歌"], hint:["n.","一絲；暗示"], unlikely:["adj.","意想不到的"]
};
const KEY = [["welcome","group","member","letter","island","idea","famous","popular","street","wish"],
             ["countdown","cheerful","record","comedian","chance","abandon","survive","release","major","trade","message","hopeful"],
             ["conceive","materialize","overlook","premise","speculate","decline","shelve","loom","cherish","embargo","wistful","surrender","optimism","intact"]];

const DEFS = {
  "welcome": "to be happy to see someone or something come",
  "group": "a number of people who play music together",
  "member": "a person who belongs to a group",
  "letter": "one of the signs, such as A or B, that we use to write words",
  "island": "a piece of land with water all around it",
  "idea": "a plan or thought that you have about something",
  "famous": "known by many people",
  "popular": "liked by many people",
  "street": "a road in a city or town with buildings along it",
  "wish": "something that you hope will happen",
  "countdown": "the counting of numbers backward to zero before an event",
  "cheerful": "happy, or making you feel happy",
  "record": "to store music or sound so that people can hear it later",
  "comedian": "a person whose job is to make people laugh",
  "chance": "luck; the way things happen without being planned (by chance)",
  "abandon": "to stop doing something before it is finished",
  "survive": "to continue to exist after a difficult time",
  "release": "to make a song, movie, etc. available to the public",
  "major": "large or important",
  "trade": "to buy and sell goods between countries",
  "message": "the main idea that a song, book, etc. wants to share",
  "hopeful": "believing that good things will happen",
  "conceive": "to think of a new idea or plan",
  "materialize": "to become real or actually happen",
  "overlook": "to fail to notice something or see how good it is",
  "premise": "the basic idea that a story or film is built on",
  "speculate": "to guess about something without knowing the facts",
  "decline": "to say no to an offer or invitation",
  "shelve": "to decide not to continue with a plan, at least for now",
  "loom": "(of an event) to be coming soon, often in a worrying way",
  "cherish": "to love something and consider it very important",
  "embargo": "an official order that stops trade with a country",
  "wistful": "slightly sad because you are thinking about the past or something you cannot have",
  "surrender": "to stop fighting and give in to something",
  "optimism": "the belief that good things will happen",
  "intact": "complete and not damaged"
};

const USAGE = {
  "welcome": ["welcome the new year · welcome guests · warmly welcome", "The whole class welcomed the new student.", "全班歡迎新同學。"],
  "group": ["a pop group · a study group · a group of friends", "My sister sings in a pop group.", "我姊姊在一個流行樂團裡唱歌。"],
  "member": ["a team member · a family member · a member of the club", "Every member of the team got a new shirt.", "隊上每位成員都拿到一件新球衣。"],
  "letter": ["capital letters · the first letter · a five-letter word", "\"Cat\" is a three-letter word.", "cat 是由三個字母組成的字。"],
  "island": ["a small island · on the island · a desert island", "Taiwan is a beautiful island.", "台灣是一座美麗的島嶼。"],
  "idea": ["a great idea · have an idea · come up with an idea", "I have an idea for our school show.", "我對我們的學校表演有個點子。"],
  "famous": ["be famous for · a famous singer · world-famous", "Tainan is famous for its food.", "台南以美食聞名。"],
  "popular": ["be popular with … · a popular song · become popular", "This game is popular with young children.", "這個遊戲很受小朋友歡迎。"],
  "street": ["cross the street · on the street · a busy street", "Look both ways before you cross the street.", "過馬路前要看看左右兩邊。"],
  "wish": ["make a wish · a birthday wish · best wishes", "Close your eyes and make a wish.", "閉上眼睛許個願。"],
  "countdown": ["the final countdown · start the countdown · a countdown party", "Thousands of people joined the countdown at Taipei 101.", "成千上萬的人到台北 101 參加倒數。"],
  "cheerful": ["a cheerful voice · cheerful music · stay cheerful", "Her cheerful voice always lifts my mood.", "她開朗的聲音總能讓我心情變好。"],
  "record": ["record a song · record an album · be recorded in", "The band recorded the song in one afternoon.", "那個樂團用一個下午就錄好了那首歌。"],
  "comedian": ["a stand-up comedian · a famous comedian", "The comedian made the whole room laugh.", "那位喜劇演員逗得全場大笑。"],
  "chance": ["by chance · by any chance · meet by chance", "I met my old teacher by chance on the MRT.", "我在捷運上碰巧遇到以前的老師。"],
  "abandon": ["abandon a plan · abandon hope · an abandoned house", "They abandoned the plan because it cost too much.", "他們因為花費太高而放棄計畫。"],
  "survive": ["survive a storm · barely survive · survive on", "Only one tree survived the typhoon.", "只有一棵樹撐過了颱風。"],
  "release": ["release an album · be released in · newly released", "The singer will release a new album in March.", "那位歌手三月會發行新專輯。"],
  "major": ["a major event · a major problem · play a major role", "Traffic is a major problem in this city.", "交通是這座城市的一大問題。"],
  "trade": ["trade with … · foreign trade · a trade agreement", "Taiwan trades with many countries.", "台灣和許多國家有貿易往來。"],
  "message": ["a clear message · send a message · the message of the song", "The message of the movie is simple: never give up.", "這部電影的訊息很簡單：永不放棄。"],
  "hopeful": ["feel hopeful · be hopeful about · a hopeful sign", "Doctors are hopeful about the new medicine.", "醫師對這種新藥抱持希望。"],
  "conceive": ["conceive an idea · conceive a plan · conceive of", "The bridge was conceived by a young engineer.", "那座橋是由一位年輕工程師構思的。"],
  "materialize": ["fail to materialize · plans materialize · finally materialize", "The promised pay raise never materialized.", "承諾好的加薪始終沒有實現。"],
  "overlook": ["overlook a mistake · be easily overlooked · overlook the fact", "It is easy to overlook small mistakes when you are tired.", "疲倦時很容易忽略小錯誤。"],
  "premise": ["the premise of the film · a simple premise · a false premise", "The film has a simple premise: a dog runs for mayor.", "這部片的設定很簡單：一隻狗競選市長。"],
  "speculate": ["speculate about … · speculate on … · speculate that …", "Fans are speculating about the singer's next move.", "粉絲正在猜測那位歌手的下一步。"],
  "decline": ["decline an offer · decline an invitation · politely decline", "She politely declined the invitation to dinner.", "她婉拒了晚餐的邀約。"],
  "shelve": ["shelve a plan · shelve a project · be shelved", "The project was shelved for lack of money.", "那項計畫因缺乏經費而遭擱置。"],
  "loom": ["loom large · a looming deadline · with exams looming", "With exams looming, the library is full every night.", "考試逼近，圖書館每晚都坐滿了人。"],
  "cherish": ["cherish a memory · a cherished tradition · cherish the moment", "I cherish the summers I spent with my grandparents.", "我珍惜和爺爺奶奶共度的那些夏天。"],
  "embargo": ["a trade embargo · impose an embargo · lift an embargo", "The two countries agreed to lift the embargo.", "兩國同意解除禁運。"],
  "wistful": ["a wistful smile · a wistful look · sound wistful", "He gave a wistful smile as the train left.", "火車離開時，他露出惆悵的微笑。"],
  "surrender": ["surrender to … · refuse to surrender · surrender to temptation", "She refused to surrender to fear.", "她不肯向恐懼低頭。"],
  "optimism": ["cautious optimism · a sense of optimism · be full of optimism", "The team started the season full of optimism.", "球隊滿懷樂觀地展開新球季。"],
  "intact": ["remain intact · survive intact · keep sth intact", "The old temple remained intact after the earthquake.", "地震過後，那座古廟依然完好無損。"]
};

const FIGS = {
  road:{svg:`<svg viewBox="0 0 600 300" role="img" aria-label="The journey of a New Year song in four steps" style="display:block;width:100%;height:auto;border-radius:6px;background:#EAF1F6">
<path d="M0 152 C90 142 170 157 270 150 S470 144 600 153 V190 H0Z" fill="#D5E3EC"/>
<path d="M30 40 C120 20 200 58 300 38 S480 24 572 42" fill="none" stroke="#9DB6C6" stroke-width="2" stroke-dasharray="3 8" stroke-linecap="round"/>
<g transform="translate(80,118) rotate(-12)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-46 0 C-40 -11 -18 -13 6 -13 C26 -13 42 -8 49 0 C42 8 24 11 4 11 C-18 11 -38 9 -46 0Z" fill="#FFFDF6" stroke="#4A536B" stroke-width="2.200"/>
<path d="M-40 -4 C-45 -14 -49 -22 -51 -29 C-44 -29 -39 -28 -36 -26 C-31 -20 -27 -15 -23 -11Z" fill="#CF5A4E" stroke="#7E2F27" stroke-width="1.900"/>
<path d="M-6 3 C-13 14 -20 25 -26 34 C-20 35 -14 34 -11 32 C-2 23 8 13 16 4Z" fill="#8FB4C9" stroke="#4A536B" stroke-width="1.900"/>
<path d="M-20 -4 h.1 M-9 -5 h.1 M2 -5 h.1 M13 -5 h.1 M24 -4 h.1" stroke="#4A536B" stroke-width="4.500"/><path d="M36 -6 C40 -5 43 -3 45 -1" stroke="#4A536B" stroke-width="2" fill="none"/></g>
<g transform="translate(226,112)" stroke-linecap="round">
<path d="M-42 1 C-43 -24 -24 -43 1 -42 C26 -42 43 -23 42 1 C42 26 23 43 0 42 C-25 42 -42 24 -42 1Z" fill="#4C5D80" stroke="#1A2238" stroke-width="2.200"/>
<path d="M-32 1 C-32 -18 -17 -32 1 -32 M32 2 C31 20 17 32 0 32 M-24 2 C-23 -13 -12 -24 1 -24 M24 1 C24 14 13 24 1 24" fill="none" stroke="#8FA0C2" stroke-width="1.500"/>
<path d="M-15 0 C-15 -9 -8 -15 0 -15 C9 -15 15 -8 15 0 C15 9 8 15 0 15 C-9 15 -15 8 -15 0Z" fill="#F4C95D" stroke="#A67C1E" stroke-width="1.800"/><circle r="2.600" fill="#1A2238"/></g>
<g transform="translate(374,150)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-18 0 C-9 -2 1 -2 9 0 M-5 -1 C-4 -12 -5 -22 -6 -32" fill="none" stroke="#8D98A8" stroke-width="2.600"/><path d="M-20 -72 C-23 -52 -20 -34 -6 -32 C9 -33 13 -52 9 -73 C0 -75 -11 -75 -20 -72Z" fill="#FFFFFF" stroke="#8D98A8" stroke-width="2.200"/><path d="M-20 -58 C-10 -61 0 -56 10 -59 C10 -46 5 -35 -6 -34 C-16 -35 -20 -46 -20 -58Z" fill="#F7D98B"/>
<path d="M-11 -44 h.1 M-3 -50 h.1 M2 -43 h.1 M-7 -53 h.1" stroke="#FFFDF6" stroke-width="4"/>
<path d="M25 -74 C28 -84 27 -90 30 -97 M34 -68 C42 -73 47 -79 54 -82 M36 -57 C44 -56 50 -57 57 -54" stroke="#CF5A4E" stroke-width="3" fill="none"/><path d="M-32 -78 h.1 M-37 -60 h.1 M24 -40 h.1" stroke="#5B7DB1" stroke-width="6"/></g>
<g transform="translate(520,150)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-26 2 C-20 -14 -17 -28 -8 -42 C-2 -54 10 -62 14 -80 M-9 -41 C-18 -48 -27 -52 -32 -62 M2 -55 C14 -54 25 -52 36 -60 M-17 -20 C-6 -24 4 -24 14 -32" fill="none" stroke="#7A5A3A" stroke-width="3.400"/>
${[[-32,-65],[14,-84],[37,-62],[15,-34],[-10,-46],[22,-54],[-22,-55]].map(([x,y],i)=>`<g transform="translate(${x},${y}) rotate(${i*23}) scale(${i%2?1.05:.88})"><path d="M0 -2 C-5 -5 -5 -11 0 -11 C5 -11 5 -5 0 -2Z M2 0 C4 -6 10 -7 11 -2 C11 3 5 3 2 0Z M1 2 C7 3 9 9 5 11 C0 12 -1 6 1 2Z M-1 2 C1 7 -2 12 -7 10 C-10 6 -6 2 -1 2Z M-2 0 C-6 3 -11 2 -11 -3 C-9 -8 -4 -5 -2 0Z" fill="#F3A6BC" stroke="#B9566F" stroke-width="1.100"/><circle r="2.200" fill="#F4C95D"/></g>`).join("")}</g>
<rect x="0" y="190" width="600" height="110" fill="#FBFDFF"/>
<g font-family="Noto Sans TC,sans-serif" text-anchor="middle" fill="#1A2238">
<text x="80" y="214" font-size="15" font-weight="700">January 1980</text><text x="80" y="234" font-size="13" fill="#4A536B">飛機上的點子</text>
<text x="226" y="214" font-size="15" font-weight="700">Late 1980</text><text x="226" y="234" font-size="13" fill="#4A536B">收進專輯</text>
<text x="374" y="214" font-size="15" font-weight="700">1999</text><text x="374" y="234" font-size="13" fill="#4A536B">終於成為主打單曲</text>
<text x="520" y="214" font-size="15" font-weight="700">Today</text><text x="520" y="234" font-size="13" fill="#4A536B">越南年年播放</text>
<text x="300" y="276" font-size="15" font-weight="700">The long journey of a New Year song</text></g>
</svg>`,
    cap:"從飛機上的一個點子，到越南年年播放的新年歌。",
    credit:"圖解：winglish.tw"}
};

const QUIZ = [
 [
  {q:"1. What is the passage mainly about?", tag:"主旨",
   opts:["A trip to a warm island","A pop group's new musical","How people in Sweden live","The story of an old song"], a:3,
   exp:"全文介紹 ABBA〈Happy New Year〉這首老歌怎麼來的，以及為什麼有人每年都聽，答案是 (D)。"},
  {q:"2. Where does the name ABBA come from?", tag:"細節",
   opts:["The members' first names","The name of an island","A famous comedian","An old Swedish song"], a:0,
   exp:"第二段說 the letters A, B, B and A came from their first names（來自成員的名字），答案是 (A)。"},
  {q:"3. Which of the following is TRUE according to the passage?", tag:"是非",
   opts:["The comedian wrote a story for ABBA.","ABBA had two members in all.","The song is often heard in Vietnam.","The musical opened in 1980."], a:2,
   exp:"(C) 正確，最後一段說越南人在商店、街上和電視上都會聽到它。(A) 他拒絕了；(B) 有四位成員；(D) 音樂劇沒有做成。"}
 ],
 [
  {q:"1. Which of the following is the best title for the passage?", tag:"主旨",
   opts:["How to Plan a Countdown Party","The Long Journey of a New Year Song","Why John Cleese Loved Musicals","The Best Beaches in Barbados"], a:1,
   exp:"文章介紹這首歌從飛機上的點子，到 1999 年成為主打單曲，再到越南年年播放，最好的標題是 (B)。"},
  {q:"2. Why was the musical abandoned?", tag:"因果",
   opts:["The songs were too sad for a show.","ABBA had no money to pay for it.","John Cleese said no to the writing job.","The two songwriters lost interest in it."], a:2,
   exp:"第二段說 He turned them down, and the musical was abandoned（他拒絕了，音樂劇就放棄了），答案是 (C)。"},
  {q:"3. What happened to the song in 1999?", tag:"細節",
   opts:["It finally became a major single.","It was first recorded by ABBA.","It was used in a new musical.","It was first heard in Vietnam."], a:0,
   exp:"第三段說 Not until 1999 … did it finally become a major single（直到 1999 年才成為主打單曲），答案是 (A)。"},
  {q:"4. What can we infer about Swedish music in Vietnam?", tag:"推論",
   opts:["It was too expensive for most people.","It was played only during Tet.","It was not allowed on television.","It was helped by friendly relations."], a:3,
   exp:"第四段說瑞典和越南保持友好（friendly ties），所以瑞典音樂在那裡比較容易買到，答案是 (D)。"}
 ],
 [
  {q:"1. What is the passage mainly about?", tag:"主旨",
   opts:["How a neglected song became a New Year favorite","Why ABBA gave up writing songs for musicals","How Vietnam's pop music spread to Sweden","Why New Year's Eve parties often end sadly"], a:0,
   exp:"文章談這首歌原本被忽略，多年後卻成為新年必聽的歌，答案是 (A)。"},
  {q:"2. The word \"shelved\" in the second paragraph is closest in meaning to ______.", tag:"字義",
   opts:["paid for","put aside","shown off","written down"], a:1,
   exp:"克里斯拒絕後，計畫就停了，只剩一首歌，shelved 是「被擱置」，答案是 (B)。"},
  {q:"3. According to the passage, why could Swedish music reach Vietnam easily?", tag:"因果",
   opts:["ABBA often performed in Vietnam.","Vietnam had many Swedish visitors.","Sweden stayed out of the trade ban.","The songs were sung in Vietnamese."], a:2,
   exp:"第四段說 Sweden had not joined the American trade embargo（瑞典沒有加入貿易禁運），答案是 (C)。"},
  {q:"4. How does the writer describe the mood of the song?", tag:"推論",
   opts:["Angry and full of regret","Funny from start to finish","Calm but rather boring","A little sad yet hopeful"], a:3,
   exp:"最後一段說旋律底下有 wistful mood，但又 refuses to surrender to gloom，是 melancholy 和 optimism 的混合，答案是 (D)。"},
  {q:"5. Which of the following is NOT mentioned in the passage?", tag:"細節",
   opts:["The album that includes the song","The number of copies it has sold","The place where ABBA met Cleese","The year of its major release"], a:1,
   exp:"(A) Super Trouper、(C) 巴貝多、(D) 1999 年都有提到。文章沒有說賣了幾張，答案是 (B)。"}
 ]
];

const PH="photo-1796117465602-94f15a943351", YT="3Uo0JAUWijM";
const META = {
 id:"abba", title:"Happy New Year: The ABBA Song That Waited", category:"文化節慶",
 dek:"再見 2026，你好 2027！說到新年歌，很多人第一個想到的就是 ABBA 的〈Happy New Year〉。可是你知道嗎？它原本是為一齣音樂劇寫的，結果音樂劇沒做成，歌也等了十九年才成為主打單曲。更有趣的是，最愛這首歌的可能不是瑞典人，而是越南人！",
 date:"2026/12/31",
 hero:`<img class="photo" src="https://images.unsplash.com/${PH}?auto=format&fit=crop&crop=bottom&w=1600&h=900&q=75" data-local="https://images.unsplash.com/${PH}?w=1200" alt="The words THANK YOU 2026 written in the sand as the waves come in" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.dataset.local}else{this.remove()}">
<svg viewBox="0 0 800 420" aria-hidden="true"><rect width="800" height="420" fill="#D9C7B2"/><path d="M0 0 H800 V170 C690 196 560 160 430 184 S150 170 0 192Z" fill="#8FC1CE"/><path d="M0 176 C150 154 300 184 430 168 S690 180 800 154 V172 C690 198 560 162 430 186 S150 172 0 194Z" fill="#fff"/><text x="400" y="325" text-anchor="middle" font-size="92" font-weight="700" fill="#8A7460" font-family="'Bricolage Grotesque',sans-serif">2026</text></svg>
<figcaption>謝謝你，2026！準備迎接 2027。<span class="credit">Photo: <a href="https://unsplash.com/photos/thank-you-2026-written-in-sand-MTAQzdBxvrw" target="_blank" rel="noopener">White Wings / Unsplash</a></span></figcaption>
<div style="background:#FFFBEE;border:1px solid #E4D9B8;border-radius:10px;padding:14px 16px;margin-top:14px;color:#1A2238;font-size:16px;line-height:1.5">
<div style="font-weight:700;font-size:18px;margin-bottom:10px">🎵 先聽聽這首歌</div>
<iframe src="https://www.youtube-nocookie.com/embed/${YT}?rel=0&playsinline=1" title="ABBA - Happy New Year (Video)" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" style="display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:6px;background:#1A2238"></iframe>
<div style="font-size:14px;color:#6B7285;margin-top:8px">ABBA 官方影片。播不出來的話，<a href="https://www.youtube.com/watch?v=${YT}" target="_blank" rel="noopener">點這裡到 YouTube 聽</a>。</div></div>`,
 fact:"這首歌一開始的暫定歌名超爆笑，叫做〈Daddy Don't Get Drunk on Christmas Day〉，意思是「爸爸，聖誕節別喝醉」！還好後來改成〈Happy New Year〉，不然大家跨年就要一起唱「爸爸別喝醉」了。",
 next:{title:"Santa Has an Address", href:"read.html#santavillage"}
};


/* 導讀模式＋單字小練習 */
const GUIDE = [
 [
  {after:0, q:"What is \"Happy New Year\"?", opts:["An old song by ABBA","A new movie from 2026","A party on an island"], a:0, hint:"看 with \"Happy New Year,\" an old…"},
  {after:1, q:"Where did they get the idea for a musical?", opts:["On the plane","On the beach","In a store"], a:0, hint:"看 On the …, they had a great idea"},
  {after:2, q:"What did the comedian say?", opts:["He said no.","He said yes.","He asked for money."], a:0, hint:"看 He said …, so there was no musical."}
 ],
 [
  {after:0, q:"What was the song first written for?", opts:["A show that never opened","A radio station in Sweden","A winter sports event"], a:0, hint:"看 it was first written for…"},
  {after:1, q:"Who was on the island by chance?", opts:["John Cleese","A Swedish singer","A film director"], a:0, hint:"看 By chance, the British comedian…"},
  {after:3, q:"What is Tet?", opts:["The Lunar New Year","A Vietnamese song","A kind of trade"], a:0, hint:"看 during Tet, the…"}
 ],
 [
  {after:0, q:"How long did the song wait for its moment?", opts:["Almost twenty years","About two years","Over forty years"], a:0, hint:"看 it waited almost two decades…（decade＝十年）"},
  {after:1, q:"What was the musical going to be about?", opts:["People gathering on New Year's Eve","A comedian lost on an island","A pop group flying to Stockholm"], a:0, hint:"看 a handful of people gather in a room…"},
  {after:3, q:"When is the song played in Vietnam?", opts:["On both New Years","Only on January 1","Only during Tet"], a:0, hint:"看 it accompanies both…"}
 ]
];
const VPRAC = [
 [
  {s:"Close your eyes and make a ____ before you cut the cake.", opts:["wish","street","letter","group"], a:0, w:"wish"},
  {s:"\"B\" is the second ____ of the English alphabet.", opts:["letter","island","member","idea"], a:0, w:"letter"},
  {s:"We took a boat to a small ____.", opts:["island","wish","member","letter"], a:0, w:"island"},
  {s:"He became ____ after he won three gold medals.", opts:["famous","street","group","welcome"], a:0, w:"famous"},
  {s:"Every ____ of our family helped clean the house.", opts:["member","letter","island","idea"], a:0, w:"member"}
 ],
 [
  {s:"The ____ told jokes for an hour, and we could not stop laughing.", opts:["comedian","countdown","message","trade"], a:0, w:"comedian"},
  {s:"I found this old photo by ____ when I was cleaning my room.", opts:["chance","message","trade","record"], a:0, w:"chance"},
  {s:"The company will ____ the new game next month.", opts:["release","survive","abandon","trade"], a:0, w:"release"},
  {s:"Few plants can ____ in such dry weather.", opts:["survive","release","record","abandon"], a:0, w:"survive"},
  {s:"They had to ____ the trip because of the typhoon.", opts:["abandon","survive","trade","record"], a:0, w:"abandon"}
 ],
 [
  {s:"The vase was still ____ after falling off the shelf.", opts:["intact","wistful","shelved","conceived"], a:0, w:"intact"},
  {s:"I had to ____ the invitation because I was out of town.", opts:["decline","cherish","loom","conceive"], a:0, w:"decline"},
  {s:"Reporters can only ____ about the cause of the fire.", opts:["speculate","shelve","cherish","overlook"], a:0, w:"speculate"},
  {s:"I will always ____ the letters my grandmother wrote me.", opts:["cherish","decline","shelve","speculate"], a:0, w:"cherish"},
  {s:"Proofread carefully, because small errors are easy to ____.", opts:["overlook","cherish","loom","surrender"], a:0, w:"overlook"}
 ]
];
return Object.assign(META,{LEVELS,GLOSS,KEY,DEFS,FIGS,QUIZ,USAGE,GUIDE,VPRAC});
})();
