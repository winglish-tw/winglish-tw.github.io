/* winglish.tw 閱讀館文章資料：Goodbye, Little Punch */
window.ARTICLE = (function(){
const LEVELS = [
 { name:"Level 1", rec:"單字量約 2000",
   paras:[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14]], figs:{2:"life"}, heads:{1:"A Toy Mom",2:"A Hard New Home",3:"Goodbye, Punch"},
   sents:[
    ["Have you ever seen a baby monkey hug a toy as if it were its mom?","你看過小猴子抱著玩偶，好像那就是牠媽媽一樣嗎？"],
    ["That was Punch, a little Japanese monkey who lived at a zoo near Tokyo.","那就是 Punch，一隻住在東京附近動物園的日本小猴子。"],
    ["In 2026, millions of people around the world fell in love with him.","2026 年，全世界有好幾百萬人都愛上了他。"],
    ["Sadly, on December 11, 2026, Punch died when he was only one year old.","令人難過的是，2026 年 12 月 11 日，Punch 過世了，他才一歲。"],
    ["Punch was born in July 2025.","Punch 在 2025 年 7 月出生。"],
    ["Soon after he was born, his mother did not take care of him.","他出生後不久，媽媽就沒有照顧他。"],
    ["So zookeepers gave him milk and kept him warm.","所以飼育員餵他喝奶，幫他保暖。"],
    ["They also gave him a soft toy orangutan, and Punch held it all day as if it were his mom.","他們還給了他一隻軟軟的紅毛猩猩玩偶，Punch 整天抱著它，好像它就是他的媽媽。"],
    ["In January 2026, Punch moved to Monkey Mountain, where about sixty monkeys lived.","2026 年 1 月，Punch 搬到猴山，那裡住了大約六十隻猴子。"],
    ["At first, some of the older monkeys pushed him away, and he often ran back to hug his toy.","一開始，有些年紀比較大的猴子把他推開，他常常跑回去抱住他的玩偶。"],
    ["People shared videos of him online and cheered, \"Hang in there, Punch!\"","大家在網路上分享他的影片，為他加油：「Punch，撐下去！」"],
    ["Slowly, Punch learned to play and eat with the other monkeys, and he made friends.","慢慢地，Punch 學會跟其他猴子一起玩、一起吃東西，也交到了朋友。"],
    ["In December, Punch suddenly stopped eating, and doctors found that something was wrong in his stomach.","12 月，Punch 突然不吃東西了，醫生發現他的肚子出了問題。"],
    ["They tried very hard to save him, but he died at the zoo hospital.","他們非常努力想救他，但他還是在動物園的醫院裡過世了。"],
    ["His toy orangutan was placed next to him, and people all over the world cried for the brave little monkey.","他的紅毛猩猩玩偶被放在他身旁，全世界的人都為這隻勇敢的小猴子哭了。"]
 ]},
 { name:"Level 2", rec:"單字量約 4500",
   paras:[[0,1,2],[3,4,5,6],[7,8,9,10,11],[12,13,14,15]], figs:{2:"life"}, heads:{1:"Raised by Humans",2:"Life on Monkey Mountain",3:"A Sudden Goodbye"},
   sents:[
    ["Few animals have touched as many hearts in a single year as Punch, a baby Japanese macaque from Ichikawa City Zoo, not far from Tokyo.","很少有動物能像 Punch 一樣，在短短一年內打動這麼多人的心。他是一隻日本獼猴寶寶，住在離東京不遠的市川市動植物園。"],
    ["Photos of the tiny monkey holding a soft orangutan toy spread across the internet in early 2026.","2026 年初，這隻小猴子抱著柔軟紅毛猩猩玩偶的照片傳遍了網路。"],
    ["On December 11, 2026, the zoo announced the sad news that Punch had died at the age of one.","2026 年 12 月 11 日，動物園宣布了令人難過的消息：Punch 過世了，年僅一歲。"],
    ["Punch was born on July 26, 2025, but his mother did not raise him, so zookeepers had to feed him by hand.","Punch 生於 2025 年 7 月 26 日，但媽媽沒有養育他，所以飼育員只好親手餵養。"],
    ["Baby monkeys naturally hold on to their mothers, so the keepers gave him a stuffed orangutan to hold instead.","猴子寶寶天生會緊緊抱著媽媽，所以飼育員給了他一隻紅毛猩猩布偶，讓他改抱著它。"],
    ["Punch carried it almost everywhere, and fans began calling the toy his \"mom.\"","Punch 幾乎走到哪裡都帶著它，粉絲也開始叫這隻玩偶「他的媽媽」。"],
    ["Interestingly, he was named after Monkey Punch, the Japanese artist who created the famous comic Lupin III.","有趣的是，他的名字來自日本漫畫家 Monkey Punch，也就是名作《魯邦三世》的作者。"],
    ["In January 2026, Punch joined Monkey Mountain, a large area shared by about sixty monkeys.","2026 年 1 月，Punch 加入了猴山，那是一個大約六十隻猴子共同生活的大區域。"],
    ["Life there was not easy for a small newcomer.","對一個小小的新成員來說，那裡的生活並不容易。"],
    ["Videos showing him being chased by older monkeys and then running back to his toy went viral, and fans encouraged him with the hashtag #HangInTherePunch.","他被年紀較大的猴子追趕、又跑回玩偶身邊的影片在網路上爆紅，粉絲用 #HangInTherePunch（Punch 撐下去）的標籤為他打氣。"],
    ["Some animal rights groups asked the zoo to move him, but the zoo explained that living with other monkeys was the best way for him to grow up.","有些動物權利團體要求動物園把他移走，但動物園解釋，和其他猴子一起生活，才是他長大最好的方式。"],
    ["Little by little, Punch learned to play and eat with the others.","一點一點地，Punch 學會了和其他猴子一起玩、一起吃東西。"],
    ["Then, in December 2026, he suddenly lost his appetite.","後來，在 2026 年 12 月，他突然沒了食慾。"],
    ["Tests showed that he had an infection in his intestines, and the zoo's doctors gave him medicine and tried hard to save him.","檢查發現他的腸道受到感染，動物園的獸醫給他吃藥，努力想救他。"],
    ["Sadly, he died two days later, and the exact cause is still being studied.","令人難過的是，兩天後他還是走了，確切的死因仍在調查中。"],
    ["Beside his body lay the toy that had comforted him since he was a baby, a quiet reminder of how much he had overcome in his short life.","他的遺體旁，放著那隻從他還是寶寶時就一直安慰著他的玩偶，靜靜提醒著大家，他在短短的一生中克服了多少困難。"]
 ]},
 { name:"Level 3", rec:"單字量 7000 以上",
   paras:[[0,1,2],[3,4,5,6],[7,8,9,10,11],[12,13,14],[15,16]], figs:{2:"life"}, heads:{1:"An Orphan and His Orangutan",2:"Growing Up in Public",3:"The Final Days",4:"What Punch Left Behind"},
   sents:[
    ["For such a small creature, Punch carried an unusually heavy load of public attention.","以一隻這麼小的動物來說，Punch 承受了異常沉重的大眾目光。"],
    ["The young Japanese macaque at Ichikawa City Zoo, just east of Tokyo, became a global sensation in early 2026, when images of him clutching a stuffed orangutan prompted an outpouring of sympathy.","這隻住在東京東邊市川市動植物園的日本小獼猴，在 2026 年初轟動全球：他緊抱著紅毛猩猩布偶的畫面，引發了排山倒海的同情。"],
    ["His death on December 11, 2026, at just sixteen months old, has left fans around the world in mourning.","他在 2026 年 12 月 11 日過世，才十六個月大，讓世界各地的粉絲沉浸在哀悼之中。"],
    ["Born on July 26, 2025, Punch was not raised by his mother, so his keepers bottle-fed him and kept him warm.","Punch 生於 2025 年 7 月 26 日，沒有被媽媽養育，所以飼育員用奶瓶餵他、為他保暖。"],
    ["Because infant macaques instinctively cling to their mothers for comfort and strength, the keepers offered him a plush orangutan, which he rarely let go of.","因為獼猴幼兒天生會緊緊攀抱著媽媽，從中得到安全感和力量，飼育員便給了他一隻紅毛猩猩絨毛玩偶，而他幾乎從不放手。"],
    ["The toy soon acquired nicknames of its own, such as \"Oran-Mama.\"","這隻玩偶很快也有了自己的暱稱，例如「猩猩媽媽」（Oran-Mama）。"],
    ["Punch's own name was a tribute to Monkey Punch, the manga artist behind Lupin III.","Punch 自己的名字，則是向《魯邦三世》的作者、漫畫家 Monkey Punch 致敬。"],
    ["On January 19, 2026, the zoo introduced him to Monkey Mountain, home to a troop of around sixty monkeys.","2026 年 1 月 19 日，動物園讓他進入猴山，那裡住著一群約六十隻的猴子。"],
    ["Clips of the newcomer being dragged or chased away, only to scurry back and bury his face in his toy, went viral, and supporters began to rally behind him with #HangInTherePunch.","這位新成員被拖走、被趕開，又匆匆跑回去把臉埋進玩偶裡的影片爆紅，支持者開始用 #HangInTherePunch 團結起來為他打氣。"],
    ["Critics, including animal rights groups, urged the zoo to transfer him to a sanctuary, but officials insisted that integrating him into his own species' society was in his best interest.","包括動物權利團體在內的批評者，敦促動物園把他轉送到動物保護區，但園方堅持，讓他融入同類的社會，才最符合他的利益。"],
    ["By late February, keepers reported that he was playing with other monkeys and feeding himself without assistance.","到了二月底，飼育員表示，他已經會跟其他猴子玩耍，也能自己進食，不需要協助。"],
    ["His popularity was so great that his name was even nominated for Japan's annual buzzword awards.","他的人氣高到連名字都入圍了日本的年度流行語大賞。"],
    ["Then, on December 9, keepers noticed that he had lost his appetite, and tests revealed balantidiasis, an intestinal infection caused by a single-celled parasite.","接著在 12 月 9 日，飼育員發現他沒了食慾，檢驗結果是「大腸纖毛蟲症」，一種由單細胞寄生蟲引起的腸道感染。"],
    ["Despite medication, two rounds of intravenous fluids and, finally, CPR, he died at the zoo's animal hospital on December 11, and the precise cause of death remains under investigation.","儘管用了藥、打了兩次點滴，最後還做了心肺復甦，他仍在 12 月 11 日於園內動物醫院過世，確切死因仍在調查中。"],
    ["In a video message, Ichikawa's mayor revealed that the stuffed orangutan that had served as his surrogate mother was gently laid beside his body.","市川市長在一段影片中透露，那隻一直扮演他代理媽媽的紅毛猩猩布偶，被輕輕地放在他的遺體旁。"],
    ["Punch's brief life raised difficult questions about how zoos should care for orphaned animals, yet it also showed how a single small creature can unite strangers across languages and borders.","Punch 短暫的一生，引發了動物園該如何照顧失去母親的動物這類難解的問題；但它也讓人看到，一隻小小的動物，就能讓說著不同語言、身在不同國家的陌生人團結在一起。"],
    ["Above all, his story reminded people everywhere that even the smallest and most vulnerable among us can show remarkable resilience.","最重要的是，他的故事提醒了世界各地的人：即使是我們之中最弱小、最容易受傷的生命，也能展現驚人的韌性。"]
 ]}
];

const GLOSS = {
  hug:["v.","擁抱"], toy:["n.","玩具；玩偶"], mom:["n.","媽媽"], monkey:["n.","猴子"], zoo:["n.","動物園"], tokyo:["n.","東京"],
  sadly:["adv.","令人難過地"], born:["adj.","出生的（be born 出生）"], mother:["n.","母親"], zookeeper:["n.","動物園飼育員"],
  keeper:["n.","飼育員"], milk:["n.","奶；牛奶"], warm:["adj.","溫暖的"], soft:["adj.","柔軟的"], orangutan:["n.","紅毛猩猩"],
  mountain:["n.","山（Monkey Mountain 猴山）"], push:["v.","推"], share:["v.","分享"], video:["n.","影片"], online:["adv.","在網路上"],
  cheer:["v.","歡呼；加油打氣"], slowly:["adv.","慢慢地"], friend:["n.","朋友"], suddenly:["adv.","突然地"], stomach:["n.","胃；肚子"],
  doctor:["n.","醫生；（此指）獸醫"], save:["v.","拯救"], hospital:["n.","醫院"], brave:["adj.","勇敢的"], cry:["v.","哭"], cried:["v.","cry 的過去式：哭"],
  place:["v.","放置"], millions:["n.","數百萬"], sixty:["num.","六十"], sixteen:["num.","十六"],
  macaque:["n.","獼猴"], ichikawa:["n.","市川（日本千葉縣的城市）"], touch:["v.","感動；觸動"], single:["adj.","單一的"],
  tiny:["adj.","非常小的"], spread:["v.","散播；傳開"], internet:["n.","網路"], announce:["v.","宣布"], raise:["v.","養育；提出（問題）"],
  feed:["v.","餵食"], fed:["v.","feed 的過去式：餵食"], naturally:["adv.","天生地；自然地"], stuffed:["adj.","填充的（stuffed toy 布偶）"],
  instead:["adv.","作為替代"], carry:["v.","攜帶；承受"], carried:["v.","carry 的過去式：攜帶；承受"], fan:["n.","粉絲"],
  interestingly:["adv.","有趣的是"], artist:["n.","藝術家；漫畫家"], comic:["n.","漫畫"], newcomer:["n.","新來的人（動物）"],
  chase:["v.","追趕"], viral:["adj.","（網路上）爆紅的"], encourage:["v.","鼓勵"], hashtag:["n.","主題標籤（#）"], explain:["v.","解釋"],
  appetite:["n.","食慾"], test:["n.","檢查；檢驗"], infection:["n.","感染"], intestine:["n.","腸"], medicine:["n.","藥"],
  exact:["adj.","確切的"], cause:["n.","原因"], beside:["prep.","在…旁邊"], lay:["v.","lie 的過去式：躺著；被放著；lay 放置"],
  comfort:["v./n.","安慰；安全感"], reminder:["n.","提醒的事物"], overcome:["v.","克服"],
  creature:["n.","生物；動物"], unusually:["adv.","異常地"], load:["n.","負擔；重量"], public:["adj.","大眾的"], attention:["n.","注意；關注"],
  global:["adj.","全球的"], sensation:["n.","轟動；引起轟動的人事物"], image:["n.","影像；畫面"], clutch:["v.","緊抓；緊抱"],
  prompt:["v.","引發；促使"], outpouring:["n.","（情感的）湧現；傾瀉"], sympathy:["n.","同情"], mourning:["n.","哀悼"],
  bottle:["n.","瓶子（bottle-fed 用奶瓶餵的）"], infant:["adj./n.","嬰兒（的）"], instinctively:["adv.","本能地；天生地"],
  cling:["v.","緊抓；攀附"], strength:["n.","力量"], offer:["v.","提供"], plush:["adj./n.","絨毛的；絨毛玩偶"], rarely:["adv.","很少；幾乎不"],
  acquire:["v.","獲得；取得"], nickname:["n.","暱稱"], tribute:["n.","致敬；紀念"], manga:["n.","（日本）漫畫"], introduce:["v.","引進；使加入"],
  troop:["n.","（猴子的）一群"], clip:["n.","影片片段"], drag:["v.","拖；拉"], dragged:["v.","drag 的過去分詞：被拖"], scurry:["v.","急匆匆地跑"],
  bury:["v.","埋；把（臉）埋進"], supporter:["n.","支持者"], rally:["v.","團結起來（支持）；rally behind 力挺"], critic:["n.","批評者"],
  urge:["v.","敦促；力勸"], transfer:["v.","轉移；轉送"], sanctuary:["n.","動物保護區；庇護所"], official:["n.","官員；（此指）園方人員"],
  insist:["v.","堅持"], integrate:["v.","使融入；整合"], species:["n.","物種"], society:["n.","社會"], interest:["n.","利益（in one's best interest 對某人最有利）"],
  report:["v.","報告；表示"], assistance:["n.","協助"], popularity:["n.","人氣；受歡迎"], nominate:["v.","提名"], annual:["adj.","每年的"],
  buzzword:["n.","流行語"], award:["n.","獎項"], notice:["v.","注意到"], reveal:["v.","揭露；顯示"],
  balantidiasis:["n.","大腸纖毛蟲症（由寄生蟲引起的腸道疾病）"], intestinal:["adj.","腸的"], parasite:["n.","寄生蟲"],
  despite:["prep.","儘管"], medication:["n.","藥物（治療）"], round:["n.","一輪；一次"], intravenous:["adj.","靜脈注射的（intravenous fluids 點滴）"],
  fluid:["n.","液體；（醫）點滴"], cpr:["n.","心肺復甦術"], precise:["adj.","精確的"], investigation:["n.","調查"], mayor:["n.","市長"],
  serve:["v.","serve as 充當；扮演"], surrogate:["adj.","代理的；替代的"], gently:["adv.","輕柔地"], laid:["v.","lay 的過去分詞：被放置"],
  brief:["adj.","短暫的"], orphaned:["adj.","失去父母的"], unite:["v.","使團結"], stranger:["n.","陌生人"], border:["n.","國界；邊界"],
  remind:["v.","提醒"], vulnerable:["adj.","脆弱的；容易受傷的"], remarkable:["adj.","驚人的；非凡的"], resilience:["n.","韌性；復原力"]
};
const KEY = [["hug","zookeeper","warm","soft","push","cheer","suddenly","stomach","save","brave"],
             ["announce","raise","naturally","newcomer","chase","viral","encourage","appetite","infection","comfort","overcome"],
             ["sensation","clutch","outpouring","sympathy","mourning","instinctively","cling","tribute","scurry","rally","sanctuary","integrate","surrogate","vulnerable","resilience"]];

const DEFS = {
  "hug": "to put your arms around someone or something and hold them tightly",
  "zookeeper": "a person whose job is to take care of the animals in a zoo",
  "warm": "a little hot, in a pleasant way",
  "soft": "not hard; nice to touch",
  "push": "to move someone or something away from you with your hands or body",
  "cheer": "to shout to show that you support someone or are happy",
  "suddenly": "quickly and without warning",
  "stomach": "the part inside your body where food goes after you eat it; also your belly",
  "save": "to help someone get away from danger or death",
  "brave": "not afraid to do difficult or dangerous things",
  "announce": "to tell people something officially, especially news",
  "raise": "to take care of a child or young animal until it is grown up",
  "naturally": "in a way that is part of a person's or animal's nature, without being taught",
  "newcomer": "someone who has just arrived in a place or group",
  "chase": "to run after someone or something to catch them or make them go away",
  "viral": "spreading very quickly on the internet from person to person",
  "encourage": "to give someone support or hope so that they keep trying",
  "appetite": "the feeling that you want to eat food",
  "infection": "a disease in part of the body caused by bacteria or a virus",
  "comfort": "to make someone feel less worried, sad or afraid",
  "overcome": "to succeed in dealing with a problem or difficulty",
  "sensation": "a person, thing or event that causes great excitement and interest",
  "clutch": "to hold something tightly, often because you are afraid",
  "outpouring": "a strong and sudden expression of feeling by many people",
  "sympathy": "the feeling of being sorry for someone who is in a bad situation",
  "mourning": "great sadness felt because someone has died",
  "instinctively": "in a way that is natural, without thinking or learning",
  "cling": "to hold on tightly to someone or something",
  "tribute": "something said or done to show respect or admiration for someone",
  "scurry": "to move quickly with short steps, especially because you are afraid",
  "rally": "to come together to support someone or something",
  "sanctuary": "a place where animals are protected and cared for",
  "integrate": "to become, or help someone become, part of a group",
  "surrogate": "taking the place of someone or something else",
  "vulnerable": "easily hurt, physically or emotionally",
  "resilience": "the ability to become strong, happy or successful again after something difficult"
};

const FIGS = {
  life:{svg:`<svg viewBox="0 0 600 330" role="img" aria-label="Timeline of Punch's life from July 2025 to December 2026" style="display:block;width:100%;height:auto;border-radius:6px;background:#FBF6EC">
<path d="M40 176 C110 150 150 196 220 172 S330 140 390 170 S500 198 560 166" fill="none" stroke="#B88A5E" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9"/>
<g fill="none" stroke="#8FB08A" stroke-width="2.2" stroke-linecap="round">
<path d="M70 300 C74 284 72 270 78 258"/><path d="M78 258 C88 254 96 258 100 266 C92 270 84 268 78 258Z" fill="#CFE2C6"/><path d="M75 278 C66 272 58 274 54 282 C62 286 70 284 75 278Z" fill="#CFE2C6"/>
<path d="M530 300 C526 286 530 272 524 260"/><path d="M524 260 C514 254 506 258 502 266 C510 270 518 268 524 260Z" fill="#CFE2C6"/>
</g>
<g transform="translate(78,166)"><circle r="30" fill="#FFF3D6" stroke="#E2A84B" stroke-width="2.5"/>
<path d="M-12 6 C-14 -6 -8 -14 0 -14 C8 -14 14 -6 12 6 C8 13 -8 13 -12 6Z" fill="#E9C9A3" stroke="#9A6B43" stroke-width="2"/><circle cx="-4" cy="-3" r="1.8" fill="#4A3424"/><circle cx="4" cy="-3" r="1.8" fill="#4A3424"/><path d="M-3 4 C-1 6 1 6 3 4" fill="none" stroke="#4A3424" stroke-width="1.5" stroke-linecap="round"/></g>
<g transform="translate(222,170)"><circle r="30" fill="#EAF2E4" stroke="#8FB08A" stroke-width="2.5"/>
<path d="M-18 12 C-16 -2 -6 -14 2 -16 C8 -10 12 -2 18 12 Z" fill="#C9B79A" stroke="#7D6A4C" stroke-width="2" stroke-linejoin="round"/><path d="M-6 -4 C-2 -8 4 -8 6 -2" fill="none" stroke="#7D6A4C" stroke-width="1.6" stroke-linecap="round"/></g>
<g transform="translate(388,168)"><circle r="30" fill="#FDE8E4" stroke="#E07A6A" stroke-width="2.5"/>
<path d="M0 12 C-14 2 -18 -8 -11 -13 C-6 -16 -2 -13 0 -9 C2 -13 6 -16 11 -13 C18 -8 14 2 0 12Z" fill="#F2A497" stroke="#C25B4B" stroke-width="2" stroke-linejoin="round"/></g>
<g transform="translate(540,168)"><circle r="30" fill="#EEF0F7" stroke="#8C93B8" stroke-width="2.5"/>
<path d="M-12 10 C-13 -2 -7 -12 0 -12 C7 -12 13 -2 12 10 C6 14 -6 14 -12 10Z" fill="#E8A35C" stroke="#9A5F2A" stroke-width="2"/><path d="M-12 2 C-18 6 -20 12 -18 16 M12 2 C18 6 20 12 18 16" fill="none" stroke="#9A5F2A" stroke-width="2" stroke-linecap="round"/><circle cx="-4" cy="-3" r="1.6" fill="#4A3424"/><circle cx="4" cy="-3" r="1.6" fill="#4A3424"/></g>
<g font-family="Noto Sans TC,sans-serif" fill="#1A2238" text-anchor="middle">
<text x="78" y="104" font-size="13" font-weight="700" fill="#B5761F">Jul 26, 2025</text><text x="78" y="122" font-size="14" font-weight="700">Born</text><text x="78" y="138" font-size="11" fill="#5A6478">出生</text>
<text x="222" y="232" font-size="13" font-weight="700" fill="#5E8A57">Jan 19, 2026</text><text x="222" y="250" font-size="14" font-weight="700">Joins Monkey Mountain</text><text x="222" y="266" font-size="11" fill="#5A6478">加入猴山（約 60 隻猴子）</text>
<text x="388" y="104" font-size="13" font-weight="700" fill="#C25B4B">Feb 2026</text><text x="388" y="122" font-size="14" font-weight="700">Goes viral, makes friends</text><text x="388" y="138" font-size="11" fill="#5A6478">影片爆紅，慢慢交到朋友</text>
<text x="540" y="232" font-size="13" font-weight="700" fill="#5D6594">Dec 11, 2026</text><text x="540" y="250" font-size="14" font-weight="700">Says goodbye</text><text x="540" y="266" font-size="11" fill="#5A6478">離開，玩偶陪在身旁</text>
</g></svg>`,
    cap:"Punch 短短十六個月的一生：從出生、搬進猴山、爆紅交到朋友，到 2026 年 12 月 11 日離開。",
    credit:"圖解：winglish.tw"}
};

const QUIZ = [
 [
  {"q":"1. What is the passage mainly about?","tag":"主旨",
   "opts":["How to take care of a pet monkey at home","Why kids around the world love orangutan toys","A little monkey's short life and his toy mom","The best things to see at zoos near Tokyo"],
   "a":2,"exp":"全文從 Punch 出生、抱著玩偶長大、交到朋友，一直寫到他過世，答案是 (C)。"},
  {"q":"2. Why did Punch hold a toy all day?","tag":"因果",
   "opts":["He wanted to give it to a friend.","His mom didn't take care of him.","The older monkeys told him to.","It was the only toy at the zoo."],
   "a":1,"exp":"第二段：媽媽沒有照顧他，飼育員給他玩偶，他就把玩偶當媽媽整天抱著，答案是 (B)。"},
  {"q":"3. Which of the following is TRUE?","tag":"細節",
   "opts":["Punch never made any friends at the zoo.","Punch's mother took good care of him.","Punch got sick and died in July.","Punch was born in July 2025."],
   "a":3,"exp":"第二段第一句：Punch was born in July 2025，(D) 正確。(A) 他後來交到朋友；(B) 媽媽沒有照顧他；(C) 他是 12 月生病過世。"}
 ],
 [
  {"q":"1. Which of the following is the best title for the passage?","tag":"主旨",
   "opts":["How Zoos Choose Names for Baby Animals","A Tiny Monkey Who Touched the World","Why Monkeys Need Stuffed Toys","The Dangers of Living on Monkey Mountain"],
   "a":1,"exp":"全文寫 Punch 怎麼被人類養大、怎麼在猴山努力適應、最後怎麼離開，以及他打動了全世界，(B) 最完整。"},
  {"q":"2. Why did the keepers give Punch a stuffed orangutan?","tag":"因果",
   "opts":["Fans from all over the world sent it to him as a gift.","The zoo hoped to sell more of the toys.","Baby monkeys naturally hold on to their mothers.","It helped him learn to climb trees."],
   "a":2,"exp":"第二段：猴子寶寶天生會抱著媽媽，所以飼育員給他布偶抱，答案是 (C)。"},
  {"q":"3. What does the hashtag #HangInTherePunch most likely mean?","tag":"字義",
   "opts":["Punch, stay inside","Punch, climb higher","Punch, go back home now","Punch, don't give up"],
   "a":3,"exp":"hang in there 是「撐下去、別放棄」，粉絲用它替被追趕的 Punch 加油，答案是 (D)。"},
  {"q":"4. According to the passage, which of the following is TRUE?","tag":"細節",
   "opts":["Punch died on the same day he lost his appetite.","Punch was named after a Japanese comic artist.","All animal groups agreed with the zoo's plan.","Punch's mother raised him for a few months."],
   "a":1,"exp":"第二段：他的名字來自《魯邦三世》的作者 Monkey Punch，(B) 正確。(A) 他沒食慾兩天後才走；(C) 有動物權利團體要求把他移走；(D) 媽媽沒有養育他。"}
 ],
 [
  {"q":"1. What is the passage mainly about?","tag":"主旨",
   "opts":["How online fame changed the way people visit zoos","A monkey the world adored and his short life","How balantidiasis spreads among macaques in the wild","Why Japanese manga artists often choose unusual pen names"],
   "a":1,"exp":"全文從 Punch 的出生、在猴山長大、生病離開，寫到他留給世人的意義，答案是 (B)。其他選項只是文中的小細節，或文中沒有談到。"},
  {"q":"2. The word \"surrogate\" in the fourth paragraph is closest in meaning to ______.","tag":"字義",
   "opts":["substitute","unfortunate","favorite","original"],
   "a":0,"exp":"布偶 had served as his surrogate mother，意思是「代替媽媽的角色」，surrogate＝substitute（替代的），答案是 (A)。"},
  {"q":"3. What did critics urge the zoo to do?","tag":"細節",
   "opts":["Stop showing videos of him online","Give him a second stuffed toy","Send him to a sanctuary","Return him to his mother"],
   "a":2,"exp":"第三段：批評者 urged the zoo to transfer him to a sanctuary，答案是 (C)。"},
  {"q":"4. What can be inferred about Punch by late February?","tag":"推論",
   "opts":["He had stopped needing his keepers for anything.","He had become the strongest monkey in the troop.","He had been sent away to a sanctuary.","He was starting to fit in with the troop."],
   "a":3,"exp":"第三段：二月底他已經會和其他猴子玩、自己進食，可見他正逐漸融入猴群，答案是 (D)。(A)(B) 說得太過頭；(C) 園方並沒有把他送走。"},
  {"q":"5. Which of the following is NOT mentioned in the passage?","tag":"細節",
   "opts":["Punch received intravenous fluids twice.","Punch's name was nominated for a buzzword award.","Punch was given a new toy every month.","Punch joined Monkey Mountain in January 2026."],
   "a":2,"exp":"文中沒有提到每個月給他新玩偶，所以 (C) 沒有被提到。其他三項都出現在第三、四段。"}
 ]
];

const META = {
 id:"punch", title:"Goodbye, Little Punch", category:"動物冷知識",
 dek:"一出生就沒有媽媽照顧，只能抱著一隻紅毛猩猩玩偶長大。他被趕、被拖，還是一次次鼓起勇氣，終於交到了朋友。2026 年 12 月 11 日，才一歲的 Punch 離開了，那隻陪了他一輩子的玩偶，就放在他身旁。",
 date:"2026/12/12",
 hero:`<img class="photo" src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Punch_the_Monkey_Ichikawa_City_Zoo_2026_6.png/960px-Punch_the_Monkey_Ichikawa_City_Zoo_2026_6.png" data-local="https://upload.wikimedia.org/wikipedia/commons/6/65/Punch_the_Monkey_Ichikawa_City_Zoo_2026_6.png" alt="Punch the young Japanese macaque with his stuffed orangutan" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.dataset.local}else{this.remove()}">
<svg viewBox="0 0 800 420" role="img" aria-label="A picture-book painting of Monkey Mountain at sunset, with an empty swing under an autumn tree" style="display:block;width:100%;height:auto"><defs><linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9E3F2"/><stop offset=".45" stop-color="#FBE3D2"/><stop offset="1" stop-color="#FFE9C4"/></linearGradient><radialGradient id="pkGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6DC"/><stop offset=".5" stop-color="#FFE2A8" stop-opacity=".7"/><stop offset="1" stop-color="#FFE2A8" stop-opacity="0"/></radialGradient><filter id="pkWash" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="16" result="d"/><feGaussianBlur in="d" stdDeviation="1.8"/></filter><filter id="pkWob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="pkPaper"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0.08 0"/></filter></defs><rect width="800" height="420" fill="url(#pkSky)"/><circle cx="250" cy="200" r="150" fill="url(#pkGlow)"/><g filter="url(#pkWash)"><circle cx="250" cy="200" r="38" fill="#FFD27E" opacity=".9"/><path d="M60 90 C110 70 170 78 210 92 C170 104 110 106 60 90Z" fill="#F7C9C0" opacity=".7"/><path d="M420 70 C480 52 560 60 610 78 C560 92 480 92 420 70Z" fill="#F3C7CF" opacity=".55"/><path d="M540 130 C580 118 640 122 680 134 C640 146 580 146 540 130Z" fill="#F9D6BE" opacity=".6"/><path d="M0 262 C90 236 170 250 250 240 C330 230 380 214 460 222 C560 232 660 214 800 232 V420 H0Z" fill="#D7C6D9" opacity=".7"/><path d="M120 300 C150 250 190 214 240 206 C300 196 350 222 380 252 C400 272 420 290 440 304 Z" fill="#C9B49A"/><path d="M180 304 C196 270 226 248 262 246 C296 244 326 262 342 290 L350 304Z" fill="#B9A285" opacity=".8"/><path d="M0 308 C140 290 280 316 420 300 S680 284 800 302 V420 H0Z" fill="#E3C98F"/><path d="M0 352 C160 338 340 364 540 348 S760 342 800 352 V420 H0Z" fill="#D7B677" opacity=".85"/><ellipse cx="560" cy="150" rx="120" ry="80" fill="#F0A35A" opacity=".55"/><ellipse cx="640" cy="120" rx="90" ry="64" fill="#E88A4A" opacity=".5"/><ellipse cx="500" cy="110" rx="70" ry="50" fill="#F6C46E" opacity=".55"/></g><g filter="url(#pkWob)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M120 300 C150 250 190 214 240 206 C300 196 350 222 380 252 C400 272 420 290 440 304" stroke="#8C7558" stroke-width="2.4"/><path d="M232 258 C238 246 252 242 262 248 C270 254 270 266 262 274 C252 278 238 274 232 258Z" stroke="#8C7558" stroke-width="2" fill="#8C7558" fill-opacity=".25"/><path d="M160 296 C170 286 184 284 194 290 M300 272 C312 266 326 268 336 278" stroke="#8C7558" stroke-width="1.8"/><path d="M316 214 C322 238 318 262 324 286 M340 222 C344 246 340 266 346 290" stroke="#A0805A" stroke-width="1.8"/><path d="M318 230 L342 236 M320 250 L342 254 M322 270 L344 274" stroke="#A0805A" stroke-width="1.8"/><path d="M590 318 C584 262 594 210 584 150 C580 124 586 100 582 80" stroke="#7A5A3E" stroke-width="12"/><path d="M586 200 C540 186 510 186 470 174 M588 156 C620 136 650 132 690 112 M584 120 C564 100 548 94 522 86" stroke="#7A5A3E" stroke-width="6"/><path d="M520 182 L516 262 M560 192 L556 262" stroke="#8B6A48" stroke-width="2"/><path d="M506 262 C520 258 556 258 570 262 L568 270 C552 266 524 266 508 270Z" fill="#B98552" stroke="#7A5A3E" stroke-width="2"/></g><g filter="url(#pkWob)" stroke="#A9612A" stroke-width="1.4" stroke-linejoin="round"><path d="M470 174 C460 162 444 164 440 176 C450 184 462 184 470 174Z" fill="#E88A4A"/><path d="M690 112 C702 98 720 100 726 112 C714 122 700 122 690 112Z" fill="#F0A35A"/><path d="M522 86 C512 72 494 72 486 84 C498 94 512 96 522 86Z" fill="#F6C46E"/><path d="M430 230 C437 219 451 220 454 231 C446 239 436 238 430 230Z" fill="#E88A4A" transform="rotate(-30 442 230)"/><path d="M660 250 C667 239 681 240 684 251 C676 259 666 258 660 250Z" fill="#F6C46E" transform="rotate(25 672 250)"/><path d="M610 330 C616 320 628 321 631 331 C624 338 615 337 610 330Z" fill="#F0A35A"/><path d="M470 360 C476 350 488 351 491 361 C484 368 475 367 470 360Z" fill="#E88A4A"/><path d="M380 140 C387 129 401 130 404 141 C396 149 386 148 380 140Z" fill="#F6C46E" transform="rotate(40 392 140)"/></g><g fill="none" stroke="#9A8AA6" stroke-width="2" stroke-linecap="round" filter="url(#pkWob)"><path d="M90 150 c6 -6 12 -6 16 0 c4 -6 10 -6 16 0"/><path d="M140 128 c5 -5 10 -5 13 0 c3 -5 8 -5 13 0"/></g><g fill="#FFF7E6"><circle cx="700" cy="40" r="2"/><circle cx="740" cy="70" r="1.6"/><circle cx="660" cy="30" r="1.4"/></g><rect width="800" height="420" filter="url(#pkPaper)"/></svg>
<figcaption>2026 年初的 Punch 和他的紅毛猩猩玩偶。<span class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Punch_the_Monkey_Ichikawa_City_Zoo_2026_6.png" target="_blank" rel="noopener">Daiei Onoguchi / Wikimedia Commons</a>（<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh_TW" target="_blank" rel="noopener">CC BY-SA 4.0</a>）</span></figcaption>`,
 fact:"動物園其實準備了兩隻一模一樣的紅毛猩猩玩偶，輪流拿去清洗，讓 Punch 的「媽媽」隨時保持乾淨。另外，Punch 爆紅後，動物園在 2026 年 3 月發起募款，不到一個月就收到世界各地超過 1,900 萬日圓的捐款。",
 next:{title:"The Animal That Never Grows Up", href:"read.html#axolotl"}
};
const USAGE = {
  "hug": ["give sb a hug · hug sb tightly · a big hug", "My little sister always hugs her teddy bear when she sleeps.", "我妹妹睡覺時總是抱著她的泰迪熊。"],
  "zookeeper": ["a zookeeper feeds the animals · work as a zookeeper", "The zookeeper feeds the penguins fresh fish every morning.", "飼育員每天早上餵企鵝吃新鮮的魚。"],
  "warm": ["keep warm · warm clothes · a warm welcome", "Wear a thick jacket to keep warm on cold days.", "冷天要穿厚外套保暖。"],
  "soft": ["soft fur · a soft voice · soft and fluffy", "Our cat has very soft fur, so everyone loves to pet her.", "我們家的貓毛很軟，大家都喜歡摸她。"],
  "push": ["push sb away · push a door open · push hard", "He pushed the door open and ran outside.", "他推開門跑了出去。"],
  "cheer": ["cheer for sb · cheer sb on · cheer loudly", "The whole class cheered for our team at the sports day.", "運動會上全班都在為我們的隊伍加油。"],
  "suddenly": ["suddenly stop · suddenly realize · all of a sudden", "The lights suddenly went out in the middle of the movie.", "電影演到一半，燈突然熄了。"],
  "stomach": ["an empty stomach · a stomachache · on a full stomach", "Don't take this medicine on an empty stomach.", "不要空腹吃這個藥。"],
  "save": ["save sb's life · save sb from danger · save money", "The firefighter saved a little girl from the burning house.", "消防員把一個小女孩從失火的房子裡救了出來。"],
  "brave": ["a brave act · be brave enough to · brave little", "It was brave of her to speak up for her classmate.", "她勇敢地替同學說話。"],
  "announce": ["announce the news · announce that … · officially announce", "The school announced that classes would be canceled because of the typhoon.", "學校宣布因為颱風停課。"],
  "raise": ["raise a child · raise money · raise a question", "My grandparents raised me while my parents worked overseas.", "爸媽在國外工作時，是爺爺奶奶把我帶大的。"],
  "naturally": ["come naturally to sb · naturally curious · act naturally", "Babies are naturally curious about everything around them.", "嬰兒天生對身邊的一切都很好奇。"],
  "newcomer": ["a newcomer to (a place/group) · welcome newcomers", "As a newcomer to the class, Amy felt nervous on her first day.", "身為班上的新同學，Amy 第一天很緊張。"],
  "chase": ["chase after sb · chase sb away · chase a dream", "The dog chased the cat up a tree.", "那隻狗把貓追到樹上。"],
  "viral": ["go viral · a viral video · viral on social media", "Her dance video went viral and got ten million views in a week.", "她的跳舞影片爆紅，一週就有一千萬次觀看。"],
  "encourage": ["encourage sb to V · be encouraged by · strongly encourage", "My teacher encouraged me to enter the English speech contest.", "老師鼓勵我參加英文演講比賽。"],
  "appetite": ["lose one's appetite · a big appetite · spoil one's appetite", "Don't eat snacks before dinner, or you'll spoil your appetite.", "晚餐前別吃零食，不然會吃不下飯。"],
  "infection": ["an ear infection · cause an infection · prevent infection", "Wash the cut carefully to prevent infection.", "仔細清洗傷口以防感染。"],
  "comfort": ["comfort sb · a source of comfort · take comfort in", "She comforted her crying friend with a warm hug.", "她用溫暖的擁抱安慰正在哭的朋友。"],
  "overcome": ["overcome a difficulty · overcome one's fear · overcome obstacles", "He overcame his fear of water and learned to swim at forty.", "他克服了怕水的恐懼，四十歲才學會游泳。"],
  "sensation": ["an overnight sensation · cause a sensation · an internet sensation", "The young singer became an overnight sensation after one TV show.", "那位年輕歌手上了一次電視節目就一夕爆紅。"],
  "clutch": ["clutch sth tightly · clutch at · clutch one's bag", "The nervous boy clutched his mother's hand at the train station.", "那個緊張的小男孩在火車站緊緊抓著媽媽的手。"],
  "outpouring": ["an outpouring of grief/love/support · a huge outpouring", "The singer's death led to an outpouring of grief from fans worldwide.", "那位歌手的死引發了全球歌迷排山倒海的哀傷。"],
  "sympathy": ["feel sympathy for · express sympathy · deep sympathy", "We all felt deep sympathy for the families who lost their homes in the flood.", "我們都非常同情那些在水災中失去家園的家庭。"],
  "mourning": ["in mourning · a day of mourning · national mourning", "Flags flew at half-mast as the country went into mourning.", "全國進入哀悼期，國旗降半旗。"],
  "instinctively": ["react instinctively · instinctively know · instinctively reach for", "When the ball flew toward her, she instinctively covered her face.", "球朝她飛過來時，她本能地遮住了臉。"],
  "cling": ["cling to sb/sth · cling onto · cling tightly", "The frightened kitten clung to the branch and wouldn't come down.", "那隻受驚的小貓緊緊攀著樹枝，不肯下來。"],
  "tribute": ["pay tribute to · a tribute to sb · in tribute", "The band played a song in tribute to their late drummer.", "樂團演奏了一首歌，向已故的鼓手致敬。"],
  "scurry": ["scurry away · scurry back · scurry across", "When I turned on the light, a mouse scurried across the kitchen floor.", "我一開燈，一隻老鼠就飛快跑過廚房地板。"],
  "rally": ["rally behind sb · rally support · rally around", "The whole town rallied behind the family after the fire.", "火災過後，全鎮的人都團結起來支持那一家人。"],
  "sanctuary": ["a wildlife sanctuary · an animal sanctuary · seek sanctuary", "The injured elephant was sent to a wildlife sanctuary in Thailand.", "那頭受傷的大象被送到泰國的野生動物保護區。"],
  "integrate": ["integrate into · integrate A with B · fully integrated", "It took the exchange student a few months to integrate into her new school.", "那位交換學生花了幾個月才融入新學校。"],
  "surrogate": ["a surrogate mother · a surrogate family · act as a surrogate", "After her parents died, her aunt became a surrogate mother to her.", "她父母過世後，阿姨成了她的代理媽媽。"],
  "vulnerable": ["vulnerable to · the most vulnerable · feel vulnerable", "Young children and the elderly are more vulnerable to the flu.", "幼童和老人比較容易感染流感。"],
  "resilience": ["show resilience · build resilience · emotional resilience", "The village showed great resilience and rebuilt everything within two years.", "這個村莊展現了驚人的韌性，兩年內就重建了一切。"]
};


/* 導讀模式＋單字小練習 */
const GUIDE = [
 [{"after":1,"q":"Why did zookeepers give Punch milk?","opts":["His mother did not take care of him.","He was too big to eat other food.","The other monkeys took his food away."],"a":0,"hint":"看 So zookeepers gave him milk 前面那一句。"},
  {"after":2,"q":"What did people say to cheer Punch on?","opts":["Hang in there, Punch!","Go back home, Punch!","Climb higher, Punch!"],"a":0,"hint":"找引號裡面的那句話。"},
  {"after":3,"q":"What was placed next to Punch after he died?","opts":["His toy orangutan","A photo of his mother","A bottle of milk"],"a":0,"hint":"看這段最後一句。"}],
 [{"after":0,"q":"When did Punch die?","opts":["On December 11, 2026","On July 26, 2025","In early 2026"],"a":0,"hint":"看 the zoo announced the sad news 那一句的日期。"},
  {"after":1,"q":"Why did fans call the toy his \"mom\"?","opts":["He carried it almost everywhere.","His real mother gave it to him.","It looked just like his mother."],"a":0,"hint":"找 fans began calling the toy his \"mom\" 那一句的前半句。"},
  {"after":2,"q":"What did the zoo say about moving Punch?","opts":["Living with other monkeys was best for him.","He should be sent to another zoo soon.","He would be happier living by himself."],"a":0,"hint":"看 but the zoo explained that…"}],
 [{"after":1,"q":"Why did the keepers give Punch a plush orangutan?","opts":["Infant macaques instinctively cling to their mothers.","Orangutans are the closest relatives of macaques.","Fans had sent it as a birthday present."],"a":0,"hint":"看 Because infant macaques instinctively… 那一句。"},
  {"after":2,"q":"How did officials respond to the critics?","opts":["They said joining his own species' society was best.","They agreed to send him to a sanctuary.","They stopped letting visitors see him."],"a":0,"hint":"找 but officials insisted that…"},
  {"after":3,"q":"What did tests reveal after Punch lost his appetite?","opts":["An intestinal infection caused by a parasite","A broken bone from a fight with others","A heart problem he had since birth"],"a":0,"hint":"看 tests revealed balantidiasis 後面的說明。"}]
];
const VPRAC = [
 [{"s":"The little girl gave her grandma a big ____ at the airport.","opts":["hug","stomach","zookeeper","brave"],"a":0,"w":"hug"},
  {"s":"Put on your coat to keep ____. It's cold outside.","opts":["warm","soft","brave","suddenly"],"a":0,"w":"warm"},
  {"s":"The fans ____ loudly when their team scored a goal.","opts":["cheered","pushed","saved","hugged"],"a":0,"w":"cheer"},
  {"s":"I ate too much ice cream, and now my ____ hurts.","opts":["stomach","zookeeper","hug","cheer"],"a":0,"w":"stomach"},
  {"s":"It was very ____ of the boy to jump into the river to help his dog.","opts":["brave","soft","warm","suddenly"],"a":0,"w":"brave"}],
 [{"s":"The singer ____ on TV that she would stop singing next year.","opts":["announced","chased","overcame","raised"],"a":0,"w":"announce"},
  {"s":"I had a cold and lost my ____, so I didn't eat much.","opts":["appetite","newcomer","infection","comfort"],"a":0,"w":"appetite"},
  {"s":"The funny cat video went ____ and was seen by millions of people.","opts":["viral","naturally","newcomer","comfort"],"a":0,"w":"viral"},
  {"s":"My parents always ____ me to try new things.","opts":["encourage","announce","chase","overcome"],"a":0,"w":"encourage"},
  {"s":"With hard work, she ____ her fear of speaking in public.","opts":["overcame","raised","chased","announced"],"a":0,"w":"overcome"}],
 [{"s":"The frightened child ____ to her father's leg and would not let go.","opts":["clung","rallied","scurried","integrated"],"a":0,"w":"cling"},
  {"s":"The new phone became a worldwide ____ as soon as it came out.","opts":["sensation","sanctuary","tribute","mourning"],"a":0,"w":"sensation"},
  {"s":"The concert was held as a ____ to the famous singer who died last year.","opts":["tribute","sympathy","resilience","outpouring"],"a":0,"w":"tribute"},
  {"s":"Rescued bears now live safely in a mountain ____.","opts":["sanctuary","sensation","sympathy","tribute"],"a":0,"w":"sanctuary"},
  {"s":"Older people are more ____ to the cold, so they should dress warmly.","opts":["vulnerable","instinctively","surrogate","remarkable"],"a":0,"w":"vulnerable"}]
];
return Object.assign(META,{LEVELS,GLOSS,KEY,DEFS,FIGS,QUIZ,USAGE,GUIDE,VPRAC});
})();
