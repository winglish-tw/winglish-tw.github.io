/* winglish.tw 閱讀館文章資料：Goodbye, 2026: The Song We Sing at Midnight（Auld Lang Syne 的故事） */
window.ARTICLE = (function(){
const LEVELS = [
 { name:"Level 1", rec:"單字量約 2000",
   paras:[[0,1],[2,3,4,5],[6,7,8],[9,10,11,12]], figs:{2:"verse",3:"tune"}, heads:{1:"An Old Man's Song",2:"What Is It About?",3:"One Tune, Many Goodbyes"},
   sents:[
    ["It is time to say goodbye to 2026!","該跟 2026 年說再見了！"],
    ["When the clock strikes twelve tonight, people in many countries will sing the same old song.","今晚時鐘敲響十二點時，許多國家的人會唱起同一首老歌。"],
    ["It is called \"Auld Lang Syne,\" and it comes from Scotland.","這首歌叫〈Auld Lang Syne〉，來自蘇格蘭。"],
    ["The title is in Scots, a language of Scotland, and it means \"times long ago.\"","歌名是蘇格蘭語，意思是「很久以前的時光」。"],
    ["In 1788, a poet named Robert Burns wrote down the words.","1788 年，一位名叫羅伯特．伯恩斯的詩人把歌詞寫了下來。"],
    ["He said that he learned the song from an old man.","他說，這首歌是他從一位老人那裡學來的。"],
    ["The song asks a simple question: Should we forget our old friends?","這首歌問了一個簡單的問題：我們該忘記老朋友嗎？"],
    ["The answer, of course, is no.","答案當然是：不該。"],
    ["In the song, two friends meet again, talk about the hills where they used to play, and raise a cup together.","歌裡有兩個朋友重逢，聊起以前一起玩耍的山丘，然後一同舉杯。"],
    ["In Taiwan, many people know the tune from graduation day.","在台灣，很多人是在畢業典禮上認識這個曲調的。"],
    ["In Japan, many stores play it when they are about to close.","在日本，很多商店快打烊時會播放它。"],
    ["So if you hear it while you are shopping there, hurry up and pay!","所以在那裡逛街時如果聽到這首歌，趕快去結帳吧！"],
    ["And before the new year begins, why not send a message to an old friend?","還有，在新的一年開始之前，何不傳個訊息給老朋友呢？"]
 ]},
 { name:"Level 2", rec:"單字量約 4500",
   paras:[[0,1,2],[3,4,5],[6,7,8,9],[10,11,12],[13,14,15]], figs:{2:"verse",4:"tune"}, heads:{1:"A Song from an Old Man",2:"What the Words Say",3:"How It Reached New York",4:"One Tune, Many Goodbyes"},
   sents:[
    ["In the last seconds of 2026, crowds around the world will count down, cheer and hug one another.","在 2026 年的最後幾秒，世界各地的人群會一起倒數、歡呼、互相擁抱。"],
    ["Then, in many places, they will sing a song that few of them fully understand.","接著，在許多地方，大家會唱起一首沒幾個人完全聽得懂的歌。"],
    ["Its name is \"Auld Lang Syne,\" which literally means \"old long since,\" or, more naturally, \"the good old days.\"","歌名是〈Auld Lang Syne〉，字面意思是「很久很久以前」，說得自然一點，就是「往日美好時光」。"],
    ["The words are usually credited to Robert Burns, Scotland's national poet, who wrote them down in 1788.","歌詞通常歸功於蘇格蘭的國民詩人羅伯特．伯恩斯，他在 1788 年把歌詞寫了下來。"],
    ["Burns, however, never claimed to have invented the song; he said that he had learned it from an old man.","不過，伯恩斯從來沒說這首歌是他創作的；他說是從一位老人那裡學來的。"],
    ["It was not printed until 1796, the year he died, and the tune we know today was added three years later.","這首歌直到 1796 年、也就是他過世那年才印出來，而我們今天熟悉的曲調，是三年後才配上去的。"],
    ["The song opens with a question: should old friends be forgotten and never remembered?","歌曲用一個問題開頭：老朋友應該被遺忘、再也不被想起嗎？"],
    ["The rest of the song is the answer.","歌曲接下來的部分就是答案。"],
    ["Two friends recall how they ran about the hills and played in a stream as children, before wide seas separated them.","兩個朋友回想起小時候怎麼在山丘上奔跑、在小溪裡玩水，直到遼闊的大海把他們分開。"],
    ["Now that they have met again, they take each other's hand and share \"a cup of kindness.\"","如今再次相見，他們握住彼此的手，共飲「一杯情誼」。"],
    ["In Scotland, people had long sung it on the last night of the year, standing in a circle and crossing their arms for the final verse.","在蘇格蘭，人們早就習慣在一年的最後一晚唱這首歌，大家圍成一圈，唱到最後一段時雙臂交叉、手牽著手。"],
    ["Then, in 1929, a Canadian bandleader named Guy Lombardo played it at a New Year's Eve party in New York, and the music was broadcast on the radio.","後來在 1929 年，加拿大籍的樂團領隊蓋．隆巴多在紐約的跨年派對上演奏它，並透過廣播播送出去。"],
    ["He did the same thing year after year, until many Americans could not imagine midnight without it.","他年復一年這麼做，直到許多美國人無法想像跨年午夜沒有這首歌。"],
    ["In other places, the melody marks different kinds of endings.","在其他地方，這段旋律代表的是不同的結束。"],
    ["In Taiwan, it has long been heard at graduations and even funerals, while in Japan, it tells shoppers that the store is about to close.","在台灣，長久以來畢業典禮、甚至喪禮上都會聽到它；在日本，它則是告訴客人商店快打烊了。"],
    ["Wherever it is played, the message is similar: something is ending, so remember the people who shared it with you.","不管在哪裡播放，它傳達的訊息都差不多：有些事要結束了，所以請記得陪你一起走過的人。"]
 ]},
 { name:"Level 3", rec:"單字量 7000 以上",
   paras:[[0,1,2],[3,4,5,6],[7,8,9],[10,11,12],[13,14,15]], figs:{2:"verse",3:"tune"}, heads:{1:"The Modest Poet",2:"A Reunion, Not a Farewell",3:"From Scotland to Times Square",4:"A Cup of Kindness"},
   sents:[
    ["There is something faintly comic about the final moments of any year.","每一年的最後時刻，總有那麼一點好笑。"],
    ["As 2026 slips away, millions of people will link arms and sing, with great conviction, a song whose words most of them can barely recall, let alone explain.","當 2026 年悄悄溜走，數以百萬計的人會手挽著手，無比投入地唱起一首歌，而歌詞大多數人連記都記不太得，更別說解釋了。"],
    ["\"Auld Lang Syne\" is Scots for \"old long since,\" a phrase best rendered as \"days gone by.\"","〈Auld Lang Syne〉是蘇格蘭語的「很久很久以前」，最貼切的譯法是「逝去的時光」。"],
    ["Robert Burns, who wrote the lyrics down in 1788, was remarkably modest about his role.","羅伯特．伯恩斯在 1788 年寫下歌詞，但他對自己的貢獻謙虛得出奇。"],
    ["He insisted that it was an old song, never before printed, which he had merely taken down from an old man.","他堅稱這是一首從沒印行過的老歌，自己不過是從一位老人那裡記錄下來而已。"],
    ["Scholars suspect that he was being too humble: although an earlier ballad opens in much the same way, some of the most moving verses are widely thought to be his own.","學者懷疑他太客氣了：雖然更早就有一首民謠用幾乎一樣的方式開頭，但一般認為，其中幾段最動人的歌詞是他自己寫的。"],
    ["Nor did he live to hear the song become famous, for the melody familiar today was not published with his words until 1799, three years after his death.","他也沒能活著聽到這首歌成名，因為今天大家熟悉的旋律，直到他過世三年後的 1799 年，才和他的歌詞一起出版。"],
    ["For all its association with endings, the song is really about a reunion.","儘管這首歌總讓人聯想到結束，它說的其實是重逢。"],
    ["It begins by asking whether an old acquaintance should be forgotten, and spends the remaining verses arguing that the answer is no.","它一開始問，老朋友是否應該被遺忘，接下來的每一段都在說明答案是「不」。"],
    ["Two friends who once roamed the hillsides and paddled in the stream have been parted by roaring seas; together again at last, they clasp hands and drink to the past.","兩個曾經一起漫遊山坡、在溪裡踩水的朋友，被怒吼的大海隔開；終於再度相聚，他們緊握雙手，為往日乾杯。"],
    ["Scots had long sung it at Hogmanay, their New Year's Eve, but it took a Canadian to turn it into a worldwide ritual.","蘇格蘭人早就會在他們的除夕 Hogmanay 唱這首歌，但把它變成全球儀式的，卻是一個加拿大人。"],
    ["In 1929, the bandleader Guy Lombardo played it on a New Year's Eve broadcast from a New York hotel, and so beloved did his annual performance become that his 1947 recording still rings out over Times Square after the ball drops.","1929 年，樂團領隊蓋．隆巴多在紐約一家飯店的跨年廣播中演奏它，他每年的演出深受喜愛，以至於他 1947 年的錄音，至今仍會在水晶球落下後響徹時報廣場。"],
    ["Elsewhere, the tune has led several other lives: it has sent off generations of graduates in Taiwan, signaled closing time in Japanese shops and even carried the words of Korea's national anthem.","在其他地方，這首曲子還有好幾種身分：它在台灣送走一屆又一屆的畢業生，在日本的商店裡提醒客人打烊時間到了，甚至還配過韓國國歌的歌詞。"],
    ["Perhaps that versatility is the secret of its appeal.","也許這種百搭的特質，正是它迷人的祕密。"],
    ["Only by pausing to honor what is over, the song seems to suggest, can we step lightly into what comes next.","這首歌似乎在說，唯有停下來向結束的事物致意，我們才能輕盈地走進下一段旅程。"],
    ["So here is a cup of kindness to 2026, and to everyone who made it worth remembering.","所以，敬 2026 年一杯情誼，也敬每一位讓這一年值得回憶的人。"]
 ]}
];

const GLOSS = {
  goodbye:["n.","再見"], clock:["n.","時鐘"], strike:["v.","（時鐘）敲響；打擊"], twelve:["n.","十二"], tonight:["adv.","今晚"], country:["n.","國家"], countrie:["n.","國家"], auld:["adj.","（蘇格蘭語）老的，＝old"], lang:["adj.","（蘇格蘭語）長久的，＝long"], syne:["adv.","（蘇格蘭語）以前，＝since"], scotland:["n.","蘇格蘭"], scot:["n.","蘇格蘭人；Scots 蘇格蘭語"], title:["n.","標題；名稱"], language:["n.","語言"], ago:["adv.","以前"], poet:["n.","詩人"], robert:["n.","羅伯特（人名）"], burns:["n.","Robert Burns 羅伯特．伯恩斯（蘇格蘭詩人）"],
  simple:["adj.","簡單的"], forget:["v.","忘記"], forgotten:["v.","忘記（forget 的過去分詞）"], hill:["n.","山丘"], raise:["v.","舉起"], cup:["n.","杯子"], tune:["n.","曲調"], graduation:["n.","畢業；畢業典禮"], store:["n.","商店"], close:["v.","關門；打烊"], hurry:["v.","趕快（hurry up）"], pay:["v.","付錢"], message:["n.","訊息"], begin:["v.","開始"],
  second:["n.","秒"], crowd:["n.","人群"], count:["v.","數；count down 倒數"], cheer:["v.","歡呼"], hug:["v.","擁抱"], fully:["adv.","完全地"], understand:["v.","了解"], literally:["adv.","照字面地"], since:["adv.","以前；從那時起"], naturally:["adv.","自然地"], usually:["adv.","通常"], credit:["v.","把…歸功於（be credited to）"], national:["adj.","國家的"], however:["adv.","然而"], claim:["v.","聲稱"], invent:["v.","發明；創作"], print:["v.","印刷；出版"], recall:["v.","回想起"], stream:["n.","小溪"], wide:["adj.","寬闊的"], separate:["v.","使分開"], kindness:["n.","善意；情誼"], circle:["n.","圓圈"], cross:["v.","使交叉"], final:["adj.","最後的"], verse:["n.","（歌、詩的）一段"],
  canadian:["adj.","加拿大的；n. 加拿大人"], bandleader:["n.","樂團領隊"], broadcast:["v.","廣播；播送；n. 廣播節目"], radio:["n.","收音機；廣播"], american:["n.","美國人"], imagine:["v.","想像"], midnight:["n.","午夜"], melody:["n.","旋律"], mark:["v.","標示；代表"], ending:["n.","結束；結局"], funeral:["n.","喪禮"], shopper:["n.","購物的人"], wherever:["conj.","無論在哪裡"], similar:["adj.","相似的"], share:["v.","分享；共度"],
  faintly:["adv.","微微地；隱約地"], comic:["adj.","好笑的"], moment:["n.","時刻"], slip:["v.","slip away 悄悄溜走"], million:["n.","百萬"], link:["v.","連結；link arms 手挽著手"], conviction:["n.","堅定的信念；深信不疑"], barely:["adv.","幾乎不"], alone:["adv.","let alone 更別說"], explain:["v.","解釋"], phrase:["n.","片語"], render:["v.","翻譯；表達"], lyric:["n.","歌詞（lyrics）"], remarkably:["adv.","非常；出奇地"], modest:["adj.","謙虛的"], role:["n.","角色"], insist:["v.","堅持；堅稱"], merely:["adv.","僅僅"], scholar:["n.","學者"], suspect:["v.","懷疑；猜想"], humble:["adj.","謙遜的"], ballad:["n.","民謠；敘事歌謠"], widely:["adv.","廣泛地"], familiar:["adj.","熟悉的"], publish:["v.","出版"], death:["n.","死亡"],
  association:["n.","關聯；聯想"], reunion:["n.","重逢；團聚"], acquaintance:["n.","相識的人"], remaining:["adj.","剩下的"], argue:["v.","主張；爭論"], argu:["v.","主張；爭論"], roam:["v.","漫遊"], hillside:["n.","山坡"], paddle:["v.","在淺水中踩水"], part:["v.","使分離"], roar:["v.","怒吼；轟鳴"], clasp:["v.","緊握"], hogmanay:["n.","蘇格蘭的除夕"], eve:["n.","前夕；New Year's Eve 除夕"], worldwide:["adj.","全世界的"], ritual:["n.","儀式"], hotel:["n.","飯店"], beloved:["adj.","深受喜愛的"], annual:["adj.","每年的"], performance:["n.","表演"], recording:["n.","錄音"], ring:["v.","ring out 響徹"], square:["n.","廣場；Times Square 紐約時報廣場"], generation:["n.","世代"], graduate:["n.","畢業生"], signal:["v.","發出信號；表示"], anthem:["n.","national anthem 國歌"], versatility:["n.","多用途；多才多藝"], secret:["n.","祕密"], appeal:["n.","吸引力"], pause:["v.","暫停"], paus:["v.","暫停"], honor:["v.","向…致敬"], suggest:["v.","暗示；建議"], lightly:["adv.","輕盈地"], worth:["adj.","值得…的"], farewell:["n.","告別"]
};
const KEY = [["strike","title","language","poet","forget","hill","raise","tune","graduation","hurry"],
             ["crowd","literally","credit","claim","invent","recall","stream","separate","verse","broadcast","melody","funeral"],
             ["faintly","conviction","render","modest","insist","humble","ballad","reunion","acquaintance","roam","clasp","ritual","beloved","versatility"]];

const DEFS = {
  "strike": "(of a clock) to make a sound that shows the hour",
  "title": "the name of a song, book, movie, etc.",
  "language": "the words that people in a country or area speak and write",
  "poet": "a person who writes poems",
  "forget": "to be unable to remember something or someone",
  "hill": "an area of high land that is smaller than a mountain",
  "raise": "to lift something up",
  "tune": "the musical notes of a song",
  "graduation": "the time when you finish your studies, or the event held for it",
  "hurry": "to move or do something quickly",
  "crowd": "a large group of people in one place",
  "literally": "in the most basic meaning of each word",
  "credit": "to say that someone is the person who did something (be credited to)",
  "claim": "to say that something is true, often without proof",
  "invent": "to create something completely new",
  "recall": "to remember something from the past",
  "stream": "a small, narrow river",
  "separate": "to move or keep people or things apart",
  "verse": "one part of a song or poem",
  "broadcast": "to send out a program on the radio, TV or Internet",
  "melody": "a series of musical notes that you can sing or remember",
  "funeral": "a ceremony held for a person who has died",
  "faintly": "slightly; in a way that is only just noticeable",
  "conviction": "the feeling of being completely sure about something",
  "render": "to express something in another language or form",
  "modest": "not talking proudly about your own abilities or success",
  "insist": "to say firmly that something is true",
  "humble": "not thinking that you are better than other people",
  "ballad": "a song or poem that tells a story, often an old one",
  "reunion": "a meeting of people who have not seen each other for a long time",
  "acquaintance": "a person you know",
  "roam": "to walk around an area without a particular plan",
  "clasp": "to hold something tightly",
  "ritual": "something that is always done in the same way at a certain time",
  "beloved": "loved very much by many people",
  "versatility": "the quality of being useful in many different ways"
};

const USAGE = {
  "strike": ["strike twelve · the clock strikes · strike midnight", "The clock struck nine, and the store opened its doors.", "時鐘敲了九下，商店開門了。"],
  "title": ["the title of a book · a song title · under the title", "I can't remember the title of that movie.", "我想不起那部電影的片名。"],
  "language": ["a foreign language · one's first language · sign language", "She can speak three languages.", "她會說三種語言。"],
  "poet": ["a famous poet · a national poet · a modern poet", "The poet wrote about the sea near his home.", "那位詩人寫的是他家附近的海。"],
  "forget": ["forget to do sth · forget about · never forget", "Don't forget to bring your umbrella.", "別忘了帶雨傘。"],
  "hill": ["climb a hill · at the top of the hill · a steep hill", "We watched the sunset from the top of the hill.", "我們在山丘頂上看夕陽。"],
  "raise": ["raise one's hand · raise a glass · raise money", "Please raise your hand if you have a question.", "有問題請舉手。"],
  "tune": ["a popular tune · hum a tune · in tune", "Dad hummed a tune while he washed the dishes.", "爸爸一邊洗碗一邊哼著曲子。"],
  "graduation": ["graduation day · after graduation · a graduation ceremony", "My grandparents came to my graduation.", "我的爺爺奶奶來參加我的畢業典禮。"],
  "hurry": ["hurry up · hurry home · hurry to do sth", "Hurry up, or we will miss the bus!", "快一點，不然我們會錯過公車！"],
  "crowd": ["a large crowd · a crowd of fans · in the crowd", "A crowd of fans waited outside the theater.", "一大群粉絲在劇院外等候。"],
  "literally": ["literally mean · translate literally · take sth literally", "The Chinese name for Taipei literally means \"north of Taiwan.\"", "「台北」的中文字面意思是「台灣的北邊」。"],
  "credit": ["be credited to sb · be credited with · credit A with B", "The recipe is credited to a chef in Tainan.", "這道食譜歸功於台南的一位廚師。"],
  "claim": ["claim to do sth · claim that … · falsely claim", "He claims to have seen a bear in the mountains.", "他聲稱在山裡看過一頭熊。"],
  "invent": ["invent a machine · invent a story · newly invented", "Who invented the paper clip?", "迴紋針是誰發明的？"],
  "recall": ["recall doing sth · recall that … · as I recall", "I don't recall meeting him before.", "我不記得以前見過他。"],
  "stream": ["a mountain stream · cross a stream · a clear stream", "The hikers crossed a shallow stream.", "登山客越過一條淺淺的小溪。"],
  "separate": ["separate A from B · be separated by · separate the trash", "The two villages are separated by a river.", "那兩個村莊被一條河隔開。"],
  "verse": ["the first verse · verse and chorus · the final verse", "Everyone knew the chorus, but no one knew the second verse.", "大家都會唱副歌，卻沒人會第二段。"],
  "broadcast": ["broadcast live · be broadcast on TV · a news broadcast", "The final game will be broadcast live.", "決賽將會現場直播。"],
  "melody": ["a sweet melody · a simple melody · a familiar melody", "The garbage truck in Taiwan plays a familiar melody.", "台灣的垃圾車會播放一段熟悉的旋律。"],
  "funeral": ["attend a funeral · hold a funeral · a funeral service", "Hundreds of people attended the singer's funeral.", "數百人參加了那位歌手的喪禮。"],
  "faintly": ["smile faintly · faintly remember · smell faintly of", "The room smelled faintly of coffee.", "房間裡隱約有咖啡的味道。"],
  "conviction": ["with conviction · a strong conviction · lack conviction", "She spoke with such conviction that we all believed her.", "她說得那麼堅定，我們全都相信了。"],
  "render": ["be rendered as · render sth into English · be rendered useless", "The poem was beautifully rendered into English.", "那首詩被優美地譯成英文。"],
  "modest": ["be modest about · a modest person · a modest house", "He is modest about his gold medal.", "他對自己的金牌很謙虛。"],
  "insist": ["insist that … · insist on doing sth · firmly insist", "She insisted that she had locked the door.", "她堅稱自己有鎖門。"],
  "humble": ["a humble person · humble beginnings · stay humble", "The company grew from humble beginnings in a garage.", "那家公司是從車庫裡小小的起步發展起來的。"],
  "ballad": ["a folk ballad · a love ballad · sing a ballad", "The old ballad tells the story of a lost sailor.", "那首古老的民謠訴說一名失蹤水手的故事。"],
  "reunion": ["a family reunion · a class reunion · an emotional reunion", "Our class reunion is held every five years.", "我們的同學會每五年舉辦一次。"],
  "acquaintance": ["an old acquaintance · make sb's acquaintance · a business acquaintance", "I ran into an old acquaintance at the station.", "我在車站巧遇一位舊識。"],
  "roam": ["roam the streets · roam freely · roam around", "Deer roam freely in the park.", "鹿在公園裡自由漫步。"],
  "clasp": ["clasp hands · clasp sth tightly · clasp sb in one's arms", "The little girl clasped her mother's hand tightly.", "小女孩緊緊握住媽媽的手。"],
  "ritual": ["a daily ritual · a religious ritual · perform a ritual", "Making tea is her morning ritual.", "泡茶是她每天早上的儀式。"],
  "beloved": ["a beloved teacher · beloved by all · one's beloved pet", "The beloved bakery closed after sixty years.", "那家深受喜愛的麵包店在六十年後歇業了。"],
  "versatility": ["great versatility · the versatility of … · show versatility", "Cooks love tofu for its versatility.", "廚師喜歡豆腐，因為它百搭。"]
};

/* 歌曲播放：兩個錄音都是公有領域（Wikimedia Commons）。開始放歌時會停掉朗讀和另一個錄音；放 1910 年的歌聲時，歌詞會跟著亮 */
const WM="https://upload.wikimedia.org/wikipedia/commons/";
const SONG={
 stanley:[WM+"transcoded/e/e3/Auld_Lang_Syne.ogg/Auld_Lang_Syne.ogg.mp3",WM+"e/e3/Auld_Lang_Syne.ogg"],
 marine:[WM+"4/46/%22Auld_Lang_Syne%22_performed_by_the_United_States_Marine_Band.mp3"]
};
const LINES=[13,20.1,24.6,32.1,38.1,45.1,51.1,57.1,64];
window.alsPlay=function(a){ const b=document.getElementById("listenBig"); if(b&&b.classList.contains("playing")) b.click(); try{speechSynthesis.cancel();}catch(e){}
  document.querySelectorAll("audio.als").forEach(x=>{ if(x!==a) x.pause(); }); };
window.alsTime=function(a){ const t=a.ended||a.paused?-1:a.currentTime; document.querySelectorAll(".als-line").forEach((el,i)=>{ el.style.background=t>=LINES[i]&&t<LINES[i+1]?"#FFE98A":""; }); };
window.alsErr=function(s){ const p=s.closest(".als-box").querySelector(".als-err"); if(p) p.style.display="block"; };
if(typeof document!=="undefined"&&!window.alsBound){ window.alsBound=1; document.addEventListener("click",e=>{ if(e.target.closest("#listenBig,#tListen,#sPlay,#wSpk,.spk,.spk2,.w")) document.querySelectorAll("audio.als").forEach(x=>x.pause()); },true); }
const AU=(k,page)=>`<div class="als-box"><audio class="als" controls preload="none" style="display:block;width:100%;height:44px" onplay="alsPlay(this)"${k==="stanley"?' ontimeupdate="alsTime(this)" onpause="alsTime(this)" onended="alsTime(this)"':""}>${SONG[k].map((u,i,l)=>`<source src="${u}" type="${/ogg$/.test(u)?"audio/ogg":"audio/mpeg"}"${i===l.length-1?' onerror="alsErr(this)"':""}>`).join("")}</audio><div class="als-err" style="display:none;font-size:14px;color:#B3372E">這裡暫時播不出來，請<a href="${page}" target="_blank" rel="noopener">點這裡聽</a>。</div></div>`;
const P1="https://commons.wikimedia.org/wiki/File:Auld_Lang_Syne.ogg", P2="https://commons.wikimedia.org/wiki/File:%22Auld_Lang_Syne%22_performed_by_the_United_States_Marine_Band.mp3";
const V=(a,b,c)=>`<div class="als-line" style="padding:9px 6px;margin:0 -6px;transition:background .3s;border-top:1px dashed #C9BFA3"><div lang="sco" style="font-weight:700;color:#1A2238">${a}</div><div lang="en" style="color:#3F6E8C;font-size:.92em">${b}</div><div style="color:#4A536B;font-size:.86em">${c}</div></div>`;
const FIGS = {
  verse:{svg:`<div style="background:#FFFBEE;border:1px solid #E4D9B8;border-radius:8px;padding:16px 18px;font-size:17px;line-height:1.55">
<div style="font-weight:700;color:#1A2238;padding-bottom:8px">The First Verse and the Chorus<div style="font-weight:400;font-size:.8em;color:#4A536B">第一段與副歌（粗體是蘇格蘭語原文，藍字是現代英文）</div></div>
<div style="font-size:14px;color:#4A536B;padding-bottom:6px">🎤 按播放，唱到哪一句就亮哪一句（前奏約 13 秒）。歌手有幾個字唱得跟原文不同，例如 my jo 唱成 my dear。</div>${AU("stanley",P1)}<div style="height:10px"></div>
${V("Should auld acquaintance be forgot,","Should old friends be forgotten,","老朋友怎麼能忘記，")}
${V("And never brought to mind?","And never remembered?","再也不想起？")}
${V("Should auld acquaintance be forgot,","Should old friends be forgotten,","老朋友怎麼能忘記，")}
${V("And auld lang syne!","And the days of long ago?","還有那些往日時光？")}
<div style="height:12px"></div>
${V("For auld lang syne, my jo,","For the days of long ago, my dear,","為了往日時光，親愛的朋友，")}
${V("For auld lang syne,","For the days of long ago,","為了往日時光，")}
${V("We'll tak a cup o' kindness yet,","We'll still share a cup of kindness,","讓我們再乾一杯情誼，")}
${V("For auld lang syne.","For the days of long ago.","敬那些往日時光。")}
</div>`,
    cap:"伯恩斯 1788 年寫下的歌詞。auld＝old、lang＝long、syne＝since，是不是沒那麼難懂了？",
    credit:"歌詞：Robert Burns；英譯、中譯：winglish.tw"},
  tune:{svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Where you may hear the tune of Auld Lang Syne" style="display:block;width:100%;height:auto;border-radius:6px;background:#EAF1F6">
<path d="M0 150 C90 140 170 156 270 149 S470 143 600 152 V190 H0Z" fill="#D5E3EC"/>
<g fill="none" stroke="#A9BFCD" stroke-width="1.5" stroke-linecap="round"><path d="M10 40 C120 18 220 60 330 36 S520 22 592 42"/><path d="M10 49 C120 27 220 69 330 45 S520 31 592 51"/><path d="M10 58 C120 36 220 78 330 54 S520 40 592 60"/></g>
<g fill="#5B7DB1" stroke="#5B7DB1" stroke-width="2" stroke-linecap="round"><ellipse cx="150" cy="46" rx="5" ry="3.8" transform="rotate(-18 150 46)"/><path d="M154.500 45 C155 37 154.600 31 155 24"/><ellipse cx="300" cy="55" rx="5" ry="3.800" transform="rotate(-18 300 55)"/><path d="M304.500 54 C305 46 304.600 40 305 33"/><ellipse cx="446" cy="40" rx="5" ry="3.800" transform="rotate(-18 446 40)"/><path d="M450.500 39 C451 31 450.600 25 451 18 C456 21 460 25 459 31" fill="none"/><circle cx="446" cy="40" r="1"/></g>
<g transform="translate(80,166)" stroke-linejoin="round" stroke-linecap="round">
<path d="M1 0 C-2 -16 3 -28 0 -44" fill="none" stroke="#5E8A5F" stroke-width="4"/>
<path d="M0 -10 C-12 -12 -20 -20 -30 -23 C-26 -15 -27 -12 -33 -9 C-22 -7 -12 -3 0 -4Z M2 -18 C13 -20 20 -29 30 -32 C27 -24 28 -20 34 -17 C22 -14 12 -11 2 -12Z" fill="#83AD80" stroke="#4C744E" stroke-width="1.700"/>
<path d="M-15 -52 C-17 -64 -9 -70 0 -70 C10 -70 17 -63 15 -52 C12 -43 -11 -43 -15 -52Z" fill="#83AD80" stroke="#4C744E" stroke-width="2"/><path d="M-9 -64 L-3 -49 M8 -65 L1 -49 M-14 -55 L13 -54" stroke="#4C744E" stroke-width="1.200" fill="none"/>
<path d="M-11 -67 C-16 -78 -18 -83 -21 -89 C-14 -86 -11 -84 -9 -80 C-9 -87 -8 -92 -6 -97 C-2 -91 -1 -87 0 -82 C2 -89 4 -93 8 -97 C9 -91 9 -86 8 -80 C12 -85 15 -87 21 -88 C18 -81 15 -75 11 -67 C4 -71 -4 -71 -11 -67Z" fill="#A77BC0" stroke="#6D4687" stroke-width="2"/></g>
<g transform="translate(226,166)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-1 0 C1 -28 -1 -60 0 -98" fill="none" stroke="#6C7789" stroke-width="4"/><path d="M-15 1 C-6 -3 7 -3 15 1" fill="none" stroke="#6C7789" stroke-width="4"/>
<path d="M-24 -62 C-25 -78 -12 -87 1 -86 C15 -86 25 -76 24 -62 C23 -48 13 -39 0 -39 C-13 -39 -23 -48 -24 -62Z" fill="#FFE7A3" stroke="#B3852B" stroke-width="2.200"/>
<path d="M-22 -70 C-8 -65 9 -65 22 -71 M-23 -55 C-8 -50 9 -50 23 -56 M-10 -85 C-15 -70 -15 -54 -9 -41 M10 -85 C15 -70 15 -54 10 -41" fill="none" stroke="#C99C3F" stroke-width="1.500"/>
<path d="M-38 -84 L-32 -78 M37 -86 L31 -79 M-40 -56 L-33 -58 M41 -57 L33 -58" stroke="#E0A93A" stroke-width="2.600"/></g>
<g transform="translate(374,166)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-30 0 C-31 -20 -31 -44 -30 -62 C-10 -64 11 -64 31 -62 C32 -42 31 -20 30 0Z" fill="#F6E9D2" stroke="#7A5A3A" stroke-width="2.200"/>
<path d="M-38 -58 C-35 -67 -32 -74 -29 -80 C-9 -82 11 -82 30 -80 C33 -73 36 -66 39 -58 C32 -51 26 -51 20 -57 C14 -51 6 -51 0 -57 C-6 -51 -14 -51 -20 -57 C-26 -51 -32 -51 -38 -58Z" fill="#CF5A4E" stroke="#7E2F27" stroke-width="2.200"/>
<path d="M-22 -42 C-14 -43 -6 -43 1 -42 L1 -16 C-6 -15 -14 -15 -22 -16Z" fill="#CFE3EC" stroke="#7A5A3A" stroke-width="1.800"/><path d="M9 0 C8 -16 8 -30 9 -43 C14 -45 19 -45 24 -43 C25 -29 25 -15 24 0Z" fill="#A9754A" stroke="#6A4527" stroke-width="1.800"/>
<path d="M-18 -36 C-15 -40 -10 -42 -10 -42 M-3 -42 C-6 -40 -8 -38 -10 -36" fill="none" stroke="#7A5A3A" stroke-width="1"/><path d="M-19 -35 C-13 -36 -7 -36 -2 -35 L-2 -24 C-7 -23 -13 -23 -19 -24Z" fill="#FFFDF6" stroke="#7A5A3A" stroke-width="1.400"/><path d="M-15 -30 C-12 -31 -9 -29 -6 -30" stroke="#CF5A4E" stroke-width="2" fill="none"/></g>
<g transform="translate(520,166)" stroke-linejoin="round" stroke-linecap="round">
<path d="M-22 -46 C-23 -36 -22 -28 -21 -22 C-8 -13 10 -13 22 -22 C23 -30 24 -38 22 -47Z" fill="#33456B" stroke="#1A2238" stroke-width="2.200"/>
<path d="M-46 -54 C-30 -60 -14 -67 1 -73 C16 -67 32 -61 47 -54 C32 -47 16 -40 1 -34 C-14 -40 -30 -47 -46 -54Z" fill="#435985" stroke="#1A2238" stroke-width="2.200"/>
<path d="M1 -54 C14 -52 26 -49 36 -45 C38 -36 36 -28 37 -20" fill="none" stroke="#E8B93E" stroke-width="2.800"/><path d="M33 -21 C36 -22 39 -22 41 -20 C42 -14 43 -9 44 -4 C40 -2 35 -2 31 -4 C32 -10 32 -15 33 -21Z" fill="#E8B93E" stroke="#A67C1E" stroke-width="1.500"/></g>
<rect x="0" y="190" width="600" height="110" fill="#FBFDFF"/>
<g font-family="Noto Sans TC,sans-serif" text-anchor="middle" fill="#1A2238">
<text x="80" y="214" font-size="15" font-weight="700">Scotland</text><text x="80" y="234" font-size="13" fill="#4A536B">除夕夜圍圈合唱</text>
<text x="226" y="214" font-size="15" font-weight="700">New York</text><text x="226" y="234" font-size="13" fill="#4A536B">時報廣場跨年</text>
<text x="374" y="214" font-size="15" font-weight="700">Japan</text><text x="374" y="234" font-size="13" fill="#4A536B">商店打烊、畢業</text>
<text x="520" y="214" font-size="15" font-weight="700">Taiwan</text><text x="520" y="234" font-size="13" fill="#4A536B">畢業典禮的驪歌</text>
<text x="300" y="276" font-size="15" font-weight="700">One tune, four ways to say goodbye</text></g>
</svg>`,
    cap:"同一段旋律，在四個地方有四種道別的方式。",
    credit:"圖解：winglish.tw"}
};

const QUIZ = [
 [
  {q:"1. What is the passage mainly about?", tag:"主旨",
   opts:["How to write a song for a friend","Why stores in Japan close early","An old song about old friends","The life of a poet in Scotland"], a:2,
   exp:"全文介紹〈Auld Lang Syne〉這首老歌的由來、歌詞在說什麼，以及各地什麼時候會聽到，答案是 (C)。"},
  {q:"2. How did Robert Burns say he learned the song?", tag:"細節",
   opts:["From an old man","From an old book","From his teacher","From his mother"], a:0,
   exp:"第二段說 he learned the song from an old man（從一位老人那裡學來的），答案是 (A)。"},
  {q:"3. Which of the following is TRUE according to the passage?", tag:"是非",
   opts:["The song was first sung in Japan.","The song tells us to forget the past.","The title is in modern English.","The tune is known in Taiwan, too."], a:3,
   exp:"(D) 正確，最後一段說台灣很多人在畢業典禮上聽過這個曲調。(A) 來自蘇格蘭；(B) 歌詞說不該忘記老朋友；(C) 歌名是蘇格蘭語。"}
 ],
 [
  {q:"1. Which of the following is the best title for the passage?", tag:"主旨",
   opts:["New York's Biggest Winter Party","The Story Behind a Midnight Song","How Radio Changed Modern Music","Learning to Speak Scots in a Day"], a:1,
   exp:"全文介紹跨年午夜那首歌的由來、歌詞內容和流傳過程，最好的標題是 (B)。"},
  {q:"2. When was today's tune added to the words?", tag:"細節",
   opts:["In 1788","In 1796","In 1799","In 1929"], a:2,
   exp:"第二段說歌詞 1796 年才印出來，曲調是 three years later（三年後）才加上，1796＋3＝1799，答案是 (C)。"},
  {q:"3. According to the song, what separated the two friends?", tag:"細節",
   opts:["A fight over money","A long, cold war","Their busy jobs","The wide seas"], a:3,
   exp:"第三段說 before wide seas separated them（遼闊的大海把他們分開），答案是 (D)。"},
  {q:"4. What can we infer about Guy Lombardo?", tag:"推論",
   opts:["He helped make the song a tradition in the US.","He wrote new words for the song in New York.","He was the first person to sing it in Scotland.","He stopped playing the song after one year."], a:0,
   exp:"第四段說他年復一年演奏，直到許多美國人無法想像午夜沒有這首歌，可見是他讓這首歌成為美國的跨年傳統，答案是 (A)。"}
 ],
 [
  {q:"1. What is the passage mainly about?", tag:"主旨",
   opts:["The decline of traditional music in Scotland","The origin, meaning and spread of a famous song","The rivalry between two well-known bandleaders","The best ways to celebrate the end of a year"], a:1,
   exp:"文章依序談這首歌的由來、歌詞真正的意思，以及怎麼傳到世界各地，答案是 (B)。"},
  {q:"2. The word \"rendered\" in the first paragraph is closest in meaning to ______.", tag:"字義",
   opts:["repeated","forgotten","corrected","translated"], a:3,
   exp:"這裡在說 old long since 這個蘇格蘭語片語最好「譯成」days gone by，rendered 是「翻譯、表達」，答案是 (D)。"},
  {q:"3. Why do scholars think Burns was \"too humble\"?", tag:"推論",
   opts:["He probably wrote some of the best verses himself.","He refused to be paid for printing the old song.","He composed the melody that is familiar today.","He never told anyone about the old man he met."], a:0,
   exp:"第二段說其中幾段最動人的歌詞 are widely thought to be his own（一般認為是他自己寫的），但他卻說只是記錄下來，答案是 (A)。"},
  {q:"4. What does the writer say about the song's content?", tag:"細節",
   opts:["It describes two enemies who become friends.","It advises people to let go of the past.","It tells of friends who meet again after a long time.","It celebrates a sailor's return to his family."], a:2,
   exp:"第三段說這首歌 is really about a reunion（其實在說重逢），兩個被大海隔開的朋友終於再相聚，答案是 (C)。"},
  {q:"5. Which of the following is NOT mentioned as a use of the tune?", tag:"細節",
   opts:["Sending off graduates in Taiwan","Opening sports events in Canada","Marking closing time in Japan","Carrying the words of an anthem"], a:1,
   exp:"第四段提到台灣的畢業生、日本商店打烊和韓國國歌的歌詞，沒有提到加拿大的運動賽事，答案是 (B)。"}
 ]
];

const PH="photo-1796117465602-94f15a943351";
const META = {
 id:"auldlangsyne", title:"Goodbye, 2026: The Song We Sing at Midnight", category:"文化節慶",
 dek:"再見了，2026！跨年倒數完，全世界都在唱的那首歌叫〈Auld Lang Syne〉。你一定聽過，因為它就是畢業典禮上的〈驪歌〉。奇怪的是，會唱的人很多，知道它在說什麼的人卻很少。原來，它唱的是兩個老朋友的重逢。",
 date:"2026/12/31",
 hero:`<img class="photo" src="https://images.unsplash.com/${PH}?auto=format&fit=crop&crop=bottom&w=1600&h=900&q=75" data-local="https://images.unsplash.com/${PH}?w=1200" alt="The words THANK YOU 2026 written in the sand as the waves come in" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.dataset.local}else{this.remove()}">
<svg viewBox="0 0 800 420" aria-hidden="true"><rect width="800" height="420" fill="#D9C7B2"/><path d="M0 0 H800 V170 C690 196 560 160 430 184 S150 170 0 192Z" fill="#8FC1CE"/><path d="M0 176 C150 154 300 184 430 168 S690 180 800 154 V172 C690 198 560 162 430 186 S150 172 0 194Z" fill="#fff"/><text x="400" y="325" text-anchor="middle" font-size="92" font-weight="700" fill="#8A7460" font-family="'Bricolage Grotesque',sans-serif">2026</text></svg>
<figcaption>寫在沙灘上的「謝謝你，2026」。海浪一來，這一年就輕輕道別了。<span class="credit">Photo: <a href="https://unsplash.com/photos/thank-you-2026-written-in-sand-MTAQzdBxvrw" target="_blank" rel="noopener">White Wings / Unsplash</a></span></figcaption>
<div style="background:#FFFBEE;border:1px solid #E4D9B8;border-radius:10px;padding:14px 16px;margin-top:14px;color:#1A2238;font-size:16px;line-height:1.5">
<div style="font-weight:700;font-size:18px;margin-bottom:10px">🎵 先聽聽這首歌</div>
<div style="margin-bottom:4px"><b>樂團演奏</b>：現代錄音，先聽熟旋律</div>${AU("marine",P2)}
<div style="margin:12px 0 4px"><b>有人唱的版本</b>：1910 年的老唱片，歌手 Frank C. Stanley</div>${AU("stanley",P1)}
<div style="font-size:12.5px;color:#6B7285;margin-top:8px">錄音：<a href="${P2}" target="_blank" rel="noopener">U.S. Marine Band</a>、<a href="${P1}" target="_blank" rel="noopener">Frank C. Stanley (1910)</a>／Wikimedia Commons，公有領域</div></div>`,
 fact:"唱這首歌時，手什麼時候要交叉？很多人一開始就交叉，但蘇格蘭的傳統是：先手牽手圍成一圈，唱到最後一段才把雙臂交叉，再牽住左右兩邊的人。2000 年跨年時，英國女王伊莉莎白二世照著蘇格蘭傳統做，結果還被一些媒體批評，其實女王才是對的！",
 next:{title:"Santa Has an Address", href:"read.html#santavillage"}
};


/* 導讀模式＋單字小練習 */
const GUIDE = [
 [
  {after:0, q:"When will people sing the song?", opts:["At twelve o'clock tonight","Early tomorrow morning","At dinner time tonight"], a:0, hint:"看 When the clock strikes…"},
  {after:1, q:"What does the title mean?", opts:["Times long ago","A happy new year","An old man's name"], a:0, hint:"看 and it means…"},
  {after:2, q:"What do the two friends do in the song?", opts:["They raise a cup together.","They climb a hill again.","They write to each other."], a:0, hint:"看 two friends meet again…and…"}
 ],
 [
  {after:1, q:"What did Burns say about the song?", opts:["He learned it from an old man.","He invented it by himself.","He found it in an old book."], a:0, hint:"看 he said that he had…"},
  {after:2, q:"What did the two friends do as children?", opts:["They played in a stream.","They sailed across the sea.","They sang on the radio."], a:0, hint:"看 Two friends recall how…"},
  {after:3, q:"When do people in Scotland cross their arms?", opts:["During the final verse","Before the song starts","After the song is over"], a:0, hint:"看 crossing their arms for…"}
 ],
 [
  {after:0, q:"What does the writer find comic?", opts:["People sing words they hardly know.","People sing the song far too fast.","People forget what year it is."], a:0, hint:"看 a song whose words most of them…"},
  {after:1, q:"When was today's melody published with Burns's words?", opts:["After his death","In 1788","On his birthday"], a:0, hint:"看 three years after…"},
  {after:3, q:"Whose recording is played in Times Square?", opts:["Guy Lombardo's","Robert Burns's","A Korean band's"], a:0, hint:"看 his 1947 recording…，his 指的是誰？"}
 ]
];
const VPRAC = [
 [
  {s:"____ up! The movie starts in five minutes.", opts:["Hurry","Raise","Forget","Strike"], a:0, w:"hurry"},
  {s:"I love this song, but I don't know its ____.", opts:["title","hill","poet","graduation"], a:0, w:"title"},
  {s:"English is the ____ that most pilots use at work.", opts:["language","tune","hill","graduation"], a:0, w:"language"},
  {s:"Please ____ your hand before you speak.", opts:["raise","forget","hurry","strike"], a:0, w:"raise"},
  {s:"We took pictures with our teachers on ____ day.", opts:["graduation","language","tune","poet"], a:0, w:"graduation"}
 ],
 [
  {s:"A large ____ gathered to watch the fireworks.", opts:["crowd","stream","verse","melody"], a:0, w:"crowd"},
  {s:"A wall ____ the garden from the street.", opts:["separates","invents","recalls","claims"], a:0, w:"separate"},
  {s:"The concert will be ____ live on TV tonight.", opts:["broadcast","separated","invented","recalled"], a:0, w:"broadcast"},
  {s:"I can't ____ where I put my keys.", opts:["recall","invent","separate","credit"], a:0, w:"recall"},
  {s:"We cooled our feet in a mountain ____.", opts:["stream","crowd","funeral","verse"], a:0, w:"stream"}
 ],
 [
  {s:"Our family ____ brought together forty relatives from five countries.", opts:["reunion","ballad","versatility","conviction"], a:0, w:"reunion"},
  {s:"She is ____ about her success and always thanks her team.", opts:["modest","beloved","rendered","roamed"], a:0, w:"modest"},
  {s:"He ____ that he was telling the truth.", opts:["insisted","roamed","clasped","rendered"], a:0, w:"insist"},
  {s:"Wild horses still ____ the plains.", opts:["roam","clasp","render","insist"], a:0, w:"roam"},
  {s:"Reading a story before bed is a nightly ____ in our house.", opts:["ritual","acquaintance","ballad","conviction"], a:0, w:"ritual"}
 ]
];
return Object.assign(META,{LEVELS,GLOSS,KEY,DEFS,FIGS,QUIZ,USAGE,GUIDE,VPRAC});
})();
