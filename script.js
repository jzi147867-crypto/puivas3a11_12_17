/* ===== 學術學習平台 - JavaScript ===== */

// ===== 頁面導航 =====
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-' + pageId);
    if (page) page.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== 分頁切換 =====
document.querySelectorAll('.tab-nav').forEach(nav => {
    nav.addEventListener('click', function(e) {
        if (e.target.classList.contains('tab-button')) {
            const tab = e.target.dataset.tab;
            const parentId = nav.id;
            nav.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const prefix = parentId.replace('-tabs', '');
            document.querySelectorAll('#page-' + prefix + ' .content-section').forEach(s => s.classList.remove('active'));
            const section = document.getElementById(prefix + '-' + tab);
            if (section) section.classList.add('active');
        }
    });
});

// ===== 語文專區資料 =====

// 詞專區（40張）
const wordDatabase = [
    { word: '崎嶇', pinyin: 'qí qū', meaning: '形容山路不平，也比喻處境艱難、道路不順，常用以描繪人生旅途的坎坷。' },
    { word: '蜿蜒', pinyin: 'wān yán', meaning: '形容山脈、河流等彎彎曲曲地延伸，如蛇行般迂迴不絕。' },
    { word: '嶙峋', pinyin: 'lín xún', meaning: '形容山石峻峭突兀，也形容人瘦骨如柴，骨節分明。' },
    { word: '瑰麗', pinyin: 'guī lì', meaning: '形容異常美麗，風姿奇麗，令人驚嘆其光彩與華美。' },
    { word: '靜謐', pinyin: 'jìng mì', meaning: '形容安靜、寧靜的狀態，給人以平和安詳、遠離喧囂之感。' },
    { word: '璀璨', pinyin: 'cuǐ càn', meaning: '形容光彩奪目，光輝燦爛，如星辰般閃耀動人。' },
    { word: '縹緲', pinyin: 'piāo miǎo', meaning: '形容隱隱約約，若有若無的樣子，如煙霧般虛幻不實。' },
    { word: '斑駁', pinyin: 'bān bó', meaning: '形容顏色雜亂不純，深淺不一，如歲月侵蝕的牆壁。' },
    { word: '氤氳', pinyin: 'yīn yūn', meaning: '形容煙氣、水氣彌漫的樣子，常帶有朦朧詩意之美。' },
    { word: '蕭瑟', pinyin: 'xiāo sè', meaning: '形容風吹樹木的聲音，也形容景色淒涼冷落，令人感傷。' },
    { word: '旖旎', pinyin: 'yǐ nǐ', meaning: '形容柔和美麗，多用來描寫風光的婉約與柔媚動人。' },
    { word: '磅礴', pinyin: 'páng bó', meaning: '形容氣勢盛大，雄偉壯闊，如山河般震撼人心。' },
    { word: '嫻靜', pinyin: 'xián jìng', meaning: '形容文雅安靜，從容不迫，舉止端莊優雅大方。' },
    { word: '雋永', pinyin: 'juàn yǒng', meaning: '形容意味深長，耐人尋味，如佳茗般餘韻悠長。' },
    { word: '蒼茫', pinyin: 'cāng máng', meaning: '形容遼闊無邊，模糊不清的樣子，常描繪天地之壯闊。' },
    { word: '繾綣', pinyin: 'qiǎn quǎn', meaning: '形容情意纏綿，依依不捨，用於表達深摯情感。' },
    { word: '崢嶸', pinyin: 'zhēng róng', meaning: '形容山勢高峻突出，也比喻不平凡、超越常人的氣概。' },
    { word: '澄澈', pinyin: 'chéng chè', meaning: '形容清澈透明，也形容心思純潔無瑕，如水晶般明淨。' },
    { word: '繽紛', pinyin: 'bīn fēn', meaning: '形容繁多而雜亂的色彩，絢麗多彩，如繁花盛開。' },
    { word: '靉靆', pinyin: 'ài dài', meaning: '形容雲氣濃厚的樣子，也指光線昏暗、雲層密布之景。' },
    { word: '迤邐', pinyin: 'yǐ lǐ', meaning: '形容曲折連綿，漸次而行，如山徑蜿蜒般不絕。' },
    { word: '岑寂', pinyin: 'cén jì', meaning: '形容寂靜無聲，清冷孤獨，帶有深沉的落寞之感。' },
    { word: '蹣跚', pinyin: 'pán shān', meaning: '形容步履不穩，走路搖晃的樣子，如幼童或老者行走。' },
    { word: '猶豫', pinyin: 'yóu yù', meaning: '形容拿不定主意，遲疑不決，心中反覆權衡難以抉擇。' },
    { word: '躊躇', pinyin: 'chóu chú', meaning: '形容猶豫不決，徘徊不前，內心掙扎遲遲無法邁步。' },
    { word: '緘默', pinyin: 'jiān mò', meaning: '形容閉口不言，保持沉默，多指有意識地選擇不發聲。' },
    { word: '佇立', pinyin: 'zhù lì', meaning: '形容長時間站立不動，常因深思或凝望而久久駐足。' },
    { word: '縈繞', pinyin: 'yíng rào', meaning: '形容盤旋往復，纏繞不斷，如思緒般揮之不去。' },
    { word: '躑躅', pinyin: 'zhí zhú', meaning: '形容徘徊不前，猶豫的樣子，心中遲疑而步履踟躕。' },
    { word: '躒礫', pinyin: 'lì lì', meaning: '形容碎石遍地的樣子，常用以描繪荒涼崎嶇的路途。' },
    { word: '縝密', pinyin: 'zhěn mì', meaning: '形容細緻周密，條理清楚，思考或做事嚴謹不疏漏。' },
    { word: '驀然', pinyin: 'mò rán', meaning: '形容忽然，突然之間，出乎意料地察覺或醒悟過來。' },
    { word: '逶迤', pinyin: 'wēi yí', meaning: '形容道路、山脈等彎彎曲曲延續不斷，長遠而曲折。' },
    { word: '潺潺', pinyin: 'chán chán', meaning: '形容水流聲緩慢而連續，如溪流輕吟般悅耳動聽。' },
    { word: '婆娑', pinyin: 'pó suō', meaning: '形容枝葉紛披的樣子，也形容舞蹈的姿態優美搖曳。' },
    { word: '踟躕', pinyin: 'chí chú', meaning: '形容猶豫不決，遲疑不前的樣子，內心忐忑而徘徊。' },
    { word: '氾濫', pinyin: 'fàn làn', meaning: '形容水流漫溢，也比喻事物過度擴散而難以遏制。' },
    { word: '漪漣', pinyin: 'yī lián', meaning: '形容水面上細小的波紋，微風拂過時輕柔盪漾之態。' },
    { word: '葳蕤', pinyin: 'wēi ruí', meaning: '形容枝葉繁密茂盛的樣子，草木青翠生機盎然之貌。' },
    { word: '睥睨', pinyin: 'pì nì', meaning: '形容斜著眼睛看，表示傲視或鄙夷，目中無人之態。' }
];

// 成語專區（40張）
const idiomDatabase = [
    { idiom: '畫龍點睛', pinyin: 'huà lóng diǎn jīng', meaning: '比喻在關鍵處加上精闢的點綴，使整體更加生動傳神。' },
    { idiom: '臥薪嘗膽', pinyin: 'wò xīn cháng dǎn', meaning: '比喻刻苦自勵，發憤圖強。' },
    { idiom: '破釜沉舟', pinyin: 'pò fǔ chén zhōu', meaning: '比喻下定決心，不留退路。' },
    { idiom: '聞雞起舞', pinyin: 'wén jī qǐ wǔ', meaning: '比喻志士及時奮發。' },
    { idiom: '守株待兔', pinyin: 'shǒu zhū dài tù', meaning: '比喻不勞而獲，或死守狹隘經驗。' },
    { idiom: '刻舟求劍', pinyin: 'kè zhōu qiú jiàn', meaning: '比喻拘泥成規，不知變通。' },
    { idiom: '亡羊補牢', pinyin: 'wáng yáng bǔ láo', meaning: '比喻出了問題後及時補救，尚不算晚。' },
    { idiom: '鷸蚌相爭', pinyin: 'yù bàng xiāng zhēng', meaning: '比喻雙方相持不下，讓第三者得利。' },
    { idiom: '一鳴驚人', pinyin: 'yī míng jīng rén', meaning: '比喻平時沒有表現，一下子做出驚人的成績。' },
    { idiom: '胸有成竹', pinyin: 'xiōng yǒu chéng zhú', meaning: '比喻做事之前已有充分準備和把握。' },
    { idiom: '負荊請罪', pinyin: 'fù jīng qǐng zuì', meaning: '比喻主動向人認錯賠罪，請求責罰。' },
    { idiom: '紙上談兵', pinyin: 'zhǐ shàng tán bīng', meaning: '比喻空談理論，不能解決實際問題。' },
    { idiom: '葉公好龍', pinyin: 'yè gōng hào lóng', meaning: '比喻表面上愛好某事物，實際上並不真正愛好。' },
    { idiom: '對牛彈琴', pinyin: 'duì niú tán qín', meaning: '比喻對不懂道理的人講道理，白費口舌。' },
    { idiom: '杯弓蛇影', pinyin: 'bēi gōng shé yǐng', meaning: '比喻因疑神疑鬼而引起恐懼。' },
    { idiom: '鵬程萬里', pinyin: 'péng chéng wàn lǐ', meaning: '比喻前程遠大。' },
    { idiom: '風聲鶴唳', pinyin: 'fēng shēng hè lì', meaning: '形容驚慌失措或自相驚擾。' },
    { idiom: '草木皆兵', pinyin: 'cǎo mù jiē bīng', meaning: '比喻驚恐萬狀，疑神疑鬼。' },
    { idiom: '望梅止渴', pinyin: 'wàng méi zhǐ kě', meaning: '比喻用空想安慰自己。' },
    { idiom: '指鹿為馬', pinyin: 'zhǐ lù wéi mǎ', meaning: '比喻故意顛倒黑白，混淆是非。' },
    { idiom: '朝三暮四', pinyin: 'zhāo sān mù sì', meaning: '比喻反覆無常或用詭術欺騙人。' },
    { idiom: '四面楚歌', pinyin: 'sì miàn chǔ gē', meaning: '比喻四面受敵，處於孤立無援的窘迫境地。' },
    { idiom: '毛遂自薦', pinyin: 'máo suì zì jiàn', meaning: '比喻自告奮勇，自己推薦自己。' },
    { idiom: '完璧歸趙', pinyin: 'wán bì guī zhào', meaning: '比喻把原物完好無損地歸還本人。' },
    { idiom: '退避三舍', pinyin: 'tuì bì sān shè', meaning: '比喻對人讓步，不與相爭。' },
    { idiom: '黔驢技窮', pinyin: 'qián lǘ jì qióng', meaning: '比喻有限的一點本領已經用完。' },
    { idiom: '井底之蛙', pinyin: 'jǐng dǐ zhī wā', meaning: '比喻見識狹窄的人。' },
    { idiom: '狐假虎威', pinyin: 'hú jiǎ hǔ wēi', meaning: '比喻仗著別人的勢力欺壓人。' },
    { idiom: '掩耳盜鈴', pinyin: 'yǎn ěr dào líng', meaning: '比喻自己欺騙自己。' },
    { idiom: '愚公移山', pinyin: 'yú gōng yí shān', meaning: '比喻堅持不懈地改造自然和堅定不移地進行鬥爭。' },
    { idiom: '班門弄斧', pinyin: 'bān mén nòng fǔ', meaning: '比喻在行家面前賣弄本領，不自量力。' },
    { idiom: '懸梁刺股', pinyin: 'xuán liáng cì gǔ', meaning: '比喻廢寢忘食地刻苦學習。' },
    { idiom: '鑿壁偷光', pinyin: 'záo bì tōu guāng', meaning: '形容家貧而讀書刻苦。' },
    { idiom: '囊螢映雪', pinyin: 'náng yíng yìng xuě', meaning: '比喻家境貧寒，刻苦讀書。' },
    { idiom: '鐵杵磨針', pinyin: 'tiě chǔ mó zhēn', meaning: '比喻只要有恆心，不怕困難，事情一定能成功。' },
    { idiom: '鞠躬盡瘁', pinyin: 'jū gōng jìn cuì', meaning: '指恭敬謹慎，竭盡心力。' },
    { idiom: '高瞻遠矚', pinyin: 'gāo zhān yuǎn zhǔ', meaning: '比喻眼光遠大。' },
    { idiom: '居安思危', pinyin: 'jū ān sī wēi', meaning: '雖然處於安全的境地，也要考慮可能出現的危險。' },
    { idiom: '鍥而不捨', pinyin: 'qiè ér bù shě', meaning: '比喻有恆心，有毅力。' },
    { idiom: '水滴石穿', pinyin: 'shuǐ dī shí chuān', meaning: '比喻力量雖小，只要堅持不懈，事情就能成功。' }
];

// 文學常識（40個）
const literatureKnowledge = [
    { title: '《詩經》', content: '中國最早的詩歌總集，收錄西周初年至春秋中葉的詩歌305篇，分為風、雅、頌三部分，是中國現實主義文學的源頭。' },
    { title: '《楚辭》', content: '以屈原作品為代表的詩歌總集，開創了中國浪漫主義文學傳統，代表作《離騷》是中國古代最長的抒情詩。' },
    { title: '唐詩', content: '唐代詩歌達到中國古典詩歌的頂峰，代表人物有李白、杜甫、白居易等，分為初唐、盛唐、中唐、晚唐四個時期。' },
    { title: '宋詞', content: '宋代文學的代表形式，分為婉約派和豪放派。婉約派代表有李清照、柳永；豪放派代表有蘇軾、辛棄疾。' },
    { title: '四大名著', content: '《三國演義》（羅貫中）、《水滸傳》（施耐庵）、《西遊記》（吳承恩）、《紅樓夢》（曹雪芹），中國古典長篇小說的巔峰之作。' },
    { title: '古文運動', content: '韓愈、柳宗元倡導，主張恢復先秦兩漢的散文傳統，反對六朝以來的駢體文風，提出「文以載道」。' },
    { title: '《史記》', content: '西漢司馬遷所著，中國第一部紀傳體通史，記載從黃帝到漢武帝約三千年的歷史，被魯迅譽為「史家之絕唱，無韻之離騷」。' },
    { title: '《論語》', content: '記錄孔子及其弟子言行的語錄體著作，共20篇，核心思想為「仁」，是儒家學說的經典著作。' },
    { title: '元曲', content: '元代文學的代表形式，分為雜劇和散曲。代表作家有關漢卿（《竇娥冤》）、王實甫（《西廂記》）等。' },
    { title: '《左傳》', content: '相傳為左丘明所作，《春秋》的注釋性史書，中國第一部敘事詳盡的編年體史書，文學價值極高。' },
    { title: '樂府詩', content: '漢代設立樂府機構採集民間歌謠，代表作有《孔雀東南飛》《陌上桑》等，《孔雀東南飛》是中國古代最長的敘事詩。' },
    { title: '建安文學', content: '以曹操、曹丕、曹植父子為核心，還有「建安七子」。風格慷慨悲涼，人稱「建安風骨」。' },
    { title: '田園詩派', content: '以東晉陶淵明為代表，擅長描寫田園風光和隱居生活，陶淵明被稱為「隱逸詩人之宗」。' },
    { title: '山水詩派', content: '以南北朝謝靈運為代表，擅長描繪自然山水之美，是中國文學史上第一位大量創作山水詩的詩人。' },
    { title: '邊塞詩派', content: '盛唐時期以描寫邊塞風光和軍旅生活為主，代表詩人有王昌齡、岑參、高適、王之渙等。' },
    { title: '新樂府運動', content: '中唐時期白居易、元稹倡導，主張「文章合為時而著，歌詩合為事而作」，強調詩歌的社會功能。' },
    { title: '《資治通鑑》', content: '北宋司馬光主編的編年體通史巨著，歷時19年完成，記載從戰國到五代共1362年的歷史。' },
    { title: '明清小品文', content: '明清時期短小精悍的散文，風格清新自然。代表作家有張岱、歸有光、袁宏道等。' },
    { title: '《世說新語》', content: '南朝劉義慶編著的筆記小說，記載東漢末年至東晉時期士族的逸聞軼事，是「志人小說」的代表作。' },
    { title: '《文心雕龍》', content: '南朝劉勰所著的中國第一部系統的文學理論專著，全書50篇，涵蓋文體論、創作論、批評論等。' },
    { title: '桐城派', content: '清代最大的散文流派，以方苞、劉大櫆、姚鼐為代表，主張「義理、考據、辭章」三者合一。' },
    { title: '《水經注》', content: '北魏酈道元所著的地理名著，以《水經》為綱，記載1252條河流及沿岸地理、歷史、風俗。' },
    { title: '唐宋八大家', content: '唐代韓愈、柳宗元和宋代歐陽修、蘇洵、蘇軾、蘇轍、王安石、曾鞏八位散文家的合稱。' },
    { title: '花間派', content: '五代時期以溫庭筠、韋莊為代表的詞派，因《花間集》得名，詞風綺麗婉約。' },
    { title: '《孟子》', content: '記錄孟子言行的著作，主張「性善論」「仁政」，與《論語》同列四書，是儒家核心經典。' },
    { title: '《莊子》', content: '莊周及其後學所著，道家學派重要經典，文風汪洋恣肆，寓言豐富，代表作有《逍遙遊》《齊物論》。' },
    { title: '《荀子》', content: '荀況所著，主張「性惡論」，強調後天教化，提出「勸學」思想，是先秦儒學的重要典籍。' },
    { title: '《韓非子》', content: '韓非所著，法家學派的集大成之作，主張法、術、勢三者結合，影響秦國治國方略。' },
    { title: '《戰國策》', content: '西漢劉向編訂的國別體史書，記載戰國時期謀臣策士的縱橫捭闔，長於鋪陳誇飾。' },
    { title: '魏晉玄學', content: '魏晉時期以老莊思想為核心的哲學思潮，代表人物有何晏、王弼、嵇康、阮籍等，主張「越名教而任自然」。' },
    { title: '《紅樓夢》', content: '清代曹雪芹所著，中國古典小說的最高成就，以賈寶玉、林黛玉的愛情悲劇為主線，展現封建大家族的興衰。' },
    { title: '《西廂記》', content: '元代王實甫所著的雜劇，描寫張生與崔鶯鶯的愛情故事，提出「願天下有情人終成眷屬」的進步思想。' },
    { title: '宋代話本', content: '宋代市民文學的重要形式，是說書人的底本，代表作品有《錯斬崔寧》等，為後世白話小說奠基。' },
    { title: '明代八股文', content: '明清科舉考試的固定文體，格式嚴格（破題、承題、起講、入手、起股、中股、後股、束股），嚴重束縛思想。' },
    { title: '清代考據學', content: '清代學術主流，以乾嘉學派為代表，注重對古籍的校勘、考證、訓詁，代表人物有戴震、段玉裁等。' },
    { title: '《聊齋志異》', content: '清代蒲松齡所著的文言短篇小說集，以狐鬼花妖的故事反映社會現實，是中國文言小說的巔峰之作。' },
    { title: '《儒林外史》', content: '清代吳敬梓所著的長篇諷刺小說，以科舉制度下的文人群像為題材，是中國古代最傑出的諷刺文學。' },
    { title: '《老殘遊記》', content: '清末劉鶚所著，以遊記形式揭露晚清社會黑暗，被稱為晚清四大譴責小說之一。' },
    { title: '「五四」新文學', content: '1919年五四運動前後興起的文學革新運動，提倡白話文，反對文言文，代表人物有胡適、陳獨秀、魯迅等。' },
    { title: '魯迅', content: '中國現代文學的奠基人，代表作有小說《狂人日記》《阿Q正傳》、散文集《朝花夕拾》等，被譽為「民族魂」。' }
];

// 寫作素材
const writingMaterials = [
    { category: '勤奮', content: '「業精於勤，荒於嬉；行成於思，毀於隨。」——韓愈', usage: '適用於論述勤奮學習、腳踏實地主題。' },
    { category: '志向', content: '「長風破浪會有時，直掛雲帆濟滄海。」——李白', usage: '適用於論述遠大志向、積極進取主題。' },
    { category: '堅韌', content: '「千磨萬擊還堅勁，任爾東西南北風。」——鄭燮', usage: '適用於論述堅韌不拔、面對逆境主題。' },
    { category: '愛國', content: '「人生自古誰無死，留取丹心照汗青。」——文天祥', usage: '適用於論述愛國情操、捨生取義主題。' },
    { category: '自然', content: '「採菊東籬下，悠然見南山。」——陶淵明', usage: '適用於論述田園生活、淡泊寧靜主題。' },
    { category: '友誼', content: '「海內存知己，天涯若比鄰。」——王勃', usage: '適用於論述真摯友誼、遠距離情感主題。' },
    { category: '時間', content: '「少壯不努力，老大徒傷悲。」——《長歌行》', usage: '適用於論述珍惜時間、把握青春主題。' },
    { category: '毅力', content: '「鍥而不捨，金石可鏤。」——荀子《勸學》', usage: '適用於論述堅持不懈、持之以恆主題。' },
    { category: '品德', content: '「出淤泥而不染，濯清漣而不妖。」——周敦頤《愛蓮說》', usage: '適用於論述潔身自好、不同流合污主題。' },
    { category: '智慧', content: '「問渠那得清如許？為有源頭活水來。」——朱熹', usage: '適用於論述不斷學習、汲取新知主題。' },
    { category: '胸懷', content: '「海納百川，有容乃大；壁立千仞，無欲則剛。」——林則徐', usage: '適用於論述寬容大度、剛正不阿主題。' },
    { category: '思鄉', content: '「獨在異鄉為異客，每逢佳節倍思親。」——王維', usage: '適用於論述思鄉之情、思念親人主題。' },
    { category: '人生', content: '「山重水複疑無路，柳暗花明又一村。」——陸游', usage: '適用於論述絕處逢生、峰迴路轉主題。' },
    { category: '時間', content: '「一寸光陰一寸金，寸金難買寸光陰。」——《增廣賢文》', usage: '適用於論述時間寶貴、惜時如金主題。' },
    { category: '勤奮', content: '「書山有路勤為徑，學海無涯苦作舟。」——韓愈', usage: '適用於論述勤學苦讀、學無止境主題。' }
];

// ===== 英文專區資料 =====

// C2等級高級詞彙（40個）
const vocabularyData = [
    { word: 'Ephemeral', phonetic: '/ɪˈfem.ər.əl/', meaning: '短暫的，轉瞬即逝的。形容持續時間極為短促的事物。' },
    { word: 'Ubiquitous', phonetic: '/juːˈbɪk.wɪ.təs/', meaning: '無處不在的，普遍存在的。形容某事物似乎隨處可見。' },
    { word: 'Serendipity', phonetic: '/ˌser.ənˈdɪp.ə.ti/', meaning: '意外發現美好事物的運氣或天賦。' },
    { word: 'Quintessential', phonetic: '/ˌkwɪn.tɪˈsen.ʃəl/', meaning: '最典型的，精髓的。形容某事物是其類別中最完美的代表。' },
    { word: 'Perspicacious', phonetic: '/ˌpɜː.spɪˈkeɪ.ʃəs/', meaning: '敏銳的，洞察力強的。形容能迅速理解並做出正確判斷。' },
    { word: 'Surreptitious', phonetic: '/ˌsʌr.əpˈtɪʃ.əs/', meaning: '偷偷摸摸的，暗中的。形容做事隱秘不讓人察覺。' },
    { word: 'Mellifluous', phonetic: '/meˈlɪf.lu.əs/', meaning: '甜美流暢的（聲音）。形容聲音悅耳動聽。' },
    { word: 'Obfuscate', phonetic: '/ˈɒb.fʌ.skeɪt/', meaning: '使模糊，使困惑。形容故意使事物變得難以理解。' },
    { word: 'Recalcitrant', phonetic: '/rɪˈkæl.sɪ.trənt/', meaning: '頑抗的，不服從的。形容拒絕服從權威或命令。' },
    { word: 'Sycophant', phonetic: '/ˈsɪk.ə.fænt/', meaning: '諂媚者，馬屁精。形容為了獲得好處而奉承他人的人。' },
    { word: 'Pulchritudinous', phonetic: '/ˌpʌl.krɪˈtjuː.dɪ.nəs/', meaning: '美麗的，容貌姣好的。形容外表極具吸引力。' },
    { word: 'Ineffable', phonetic: '/ɪnˈef.ə.bəl/', meaning: '難以言表的，無法用語言形容的。形容美好到無法用言語描述。' },
    { word: 'Loquacious', phonetic: '/ləˈkweɪ.ʃəs/', meaning: '健談的，話多的。形容喜歡交談，說話滔滔不絕。' },
    { word: 'Erudite', phonetic: '/ˈer.ə.daɪt/', meaning: '博學的，有學問的。形容知識淵博，學識深厚。' },
    { word: 'Perfunctory', phonetic: '/pəˈfʌŋk.tər.i/', meaning: '敷衍的，草率的。形容做事不認真，只是走過場。' },
    { word: 'Cacophony', phonetic: '/kəˈkɒf.ən.i/', meaning: '刺耳的噪音，不和諧的聲音。形容令人不快的混亂聲響。' },
    { word: 'Insouciant', phonetic: '/ɪnˈsuː.si.ənt/', meaning: '漫不經心的，無憂無慮的。形容對事物表現出毫不在意的態度。' },
    { word: 'Ephemeron', phonetic: '/ɪˈfem.ər.ɒn/', meaning: '短命之物。形容壽命極為短暫的生物或事物。' },
    { word: 'Verisimilitude', phonetic: '/ˌver.ɪ.sɪˈmɪl.ɪ.tjuːd/', meaning: '逼真，似真性。形容某事物看起來非常真實可信。' },
    { word: 'Pejorative', phonetic: '/ˈpiː.dʒər.ə.tɪv/', meaning: '貶義的，輕蔑的。形容詞語帶有貶低或蔑視的含義。' },
    { word: 'Anachronism', phonetic: '/əˈnæk.rə.nɪ.zəm/', meaning: '時代錯誤，過時之物。形容與所處時代不符的人或事物。' },
    { word: 'Obsequious', phonetic: '/əbˈsiː.kwi.əs/', meaning: '諂媚的，奴顏婢膝的。形容過分順從以討好他人。' },
    { word: 'Magnanimous', phonetic: '/mæɡˈnæn.ɪ.məs/', meaning: '寬宏大量的，慷慨的。形容心胸開闊，不記仇。' },
    { word: 'Pusillanimous', phonetic: '/ˌpjuː.sɪˈlæn.ɪ.məs/', meaning: '膽小的，怯懦的。形容缺乏勇氣和決心。' },
    { word: 'Esoteric', phonetic: '/ˌes.əˈter.ɪk/', meaning: '深奧的，只有少數人懂的。形容知識或理論極為專門，不易理解。' },
    { word: 'Lugubrious', phonetic: '/luːˈɡjuː.bri.əs/', meaning: '悲傷的，陰鬱的。形容表情或氣氛極為沉悶悲涼。' },
    { word: 'Supercilious', phonetic: '/ˌsuː.pəˈsɪl.i.əs/', meaning: '傲慢的，目空一切的。形容高高在上，看不起別人。' },
    { word: 'Vituperative', phonetic: '/vɪˈtjuː.pər.ə.tɪv/', meaning: '辱罵的，責罵的。形容言辭激烈，充滿譴責和咒罵。' },
    { word: 'Penurious', phonetic: '/pəˈnjʊə.ri.əs/', meaning: '極度貧困的，吝嗇的。形容一貧如洗或極度小氣。' },
    { word: 'Contumacious', phonetic: '/ˌkɒn.tjuːˈmeɪ.ʃəs/', meaning: '頑抗的，拒不服從的。形容固執地反抗權威。' },
    { word: 'Persiflage', phonetic: '/ˈpɜː.sɪ.flɑːʒ/', meaning: '戲謔，打趣。形容輕鬆但不一定真誠的玩笑話。' },
    { word: 'Tergiversation', phonetic: '/ˌtɜː.dʒɪ.vɜːˈseɪ.ʃən/', meaning: '反覆無常，變節。形容頻繁改變立場或背叛。' },
    { word: 'Defenestration', phonetic: '/ˌdiː.fen.əˈstreɪ.ʃən/', meaning: '將人從窗戶扔出去的行為。也比喻突然解除某人職務。' },
    { word: 'Epistemology', phonetic: '/ɪˌpɪs.təˈmɒl.ə.dʒi/', meaning: '認識論，知識論。哲學中研究知識本質、起源和限度的分支。' },
    { word: 'Hegemony', phonetic: '/hɪˈdʒem.ə.ni/', meaning: '霸權，支配地位。形容一國或集團對他國的統治或控制。' },
    { word: 'Prolixity', phonetic: '/prəˈlɪk.sə.ti/', meaning: '冗長，囉嗦。形容言辭或文章過分冗長乏味。' },
    { word: 'Sesquipedalian', phonetic: '/ˌses.kwɪ.pəˈdeɪ.li.ən/', meaning: '多音節的，好用長詞的。形容詞語冗長或喜歡用長詞的人。' },
    { word: 'Halcyon', phonetic: '/ˈhæl.si.ən/', meaning: '寧靜的，太平的。形容美好而平靜的時光。' },
    { word: 'Conflagration', phonetic: '/ˌkɒn.fləˈɡreɪ.ʃən/', meaning: '大火災。形容大規模的毀滅性火災。' },
    { word: 'Ostentatious', phonetic: '/ˌɒs.tenˈteɪ.ʃəs/', meaning: '炫富的，招搖的。形容刻意炫耀財富或地位。' }
];

const grammarData = [
    { title: '現在完成式', content: '構造：have/has + 過去分詞\n要旨：陳述往昔之事對當今之影響，或自昔日延續至今之動作。\n例：I have dwelt in this parish for ten years.' },
    { title: '被動語態', content: '構造：be + 過去分詞\n要旨：強調動作之承受者，而非其施為者。\n例：The treatise was composed by a learned gentleman.' },
    { title: '虛擬語氣', content: '構造：If + 過去式, would + 原形\n要旨：陳述與事實相悖之假設，或抒發心中願景。\n例：If I were a gentleman of fortune, I would traverse the seven seas.' },
    { title: '定語從句', content: '構造：先行詞 + 關係代詞 + 從句\n要旨：修飾名詞或代詞，使語意更為精確完備。\n例：The gentleman who stands yonder is the author of that volume.' },
    { title: '現在分詞與動名詞', content: '現在分詞：V-ing 作形容詞或副詞，描摹事物之狀態。\n動名詞：V-ing 作名詞，充當主詞或受詞。\n例：The murmuring brook / Reading by the fireside is a comfort.' }
];

const dailySentences = [
    { en: 'The only way to do great work is to love what you do.', zh: '做偉大工作的唯一方法就是熱愛你所做的事。' },
    { en: 'In the middle of difficulty lies opportunity.', zh: '困難之中蘊藏著機會。' },
    { en: 'Education is the most powerful weapon which you can use to change the world.', zh: '教育是你可以用來改變世界的最強大武器。' },
    { en: 'The journey of a thousand miles begins with one step.', zh: '千里之行，始於足下。' },
    { en: 'Knowledge is power.', zh: '知識就是力量。' },
    { en: 'The unexamined life is not worth living.', zh: '未經審視的人生不值得過。' },
    { en: 'Learn from yesterday, live for today, hope for tomorrow.', zh: '借鑒昨天，活在今天，展望明天。' }
];

// ===== 翻卡通用函數 =====

// 通用翻卡切換
function flipCard(cardId) {
    const card = document.getElementById(cardId);
    if (card) card.classList.toggle('flipped');
}

// 通用卡片導航
function navigateCard(direction, currentIndex, total, updateFn) {
    if (direction === 'next') {
        return (currentIndex + 1) % total;
    } else {
        return (currentIndex - 1 + total) % total;
    }
}

// 中文語音朗讀
function speakChinese(text, btn) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.75;
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find(v => v.lang === 'zh-CN') || voices.find(v => v.lang.startsWith('zh'));
    if (zhVoice) utterance.voice = zhVoice;
    if (btn) {
        btn.classList.add('speaking');
        utterance.onend = () => btn.classList.remove('speaking');
        utterance.onerror = () => btn.classList.remove('speaking');
    }
    window.speechSynthesis.speak(utterance);
}

// ===== 詞專區 =====
let currentWordIndex = 0;

function updateWordCard() {
    const card = wordDatabase[currentWordIndex];
    const flashcard = document.getElementById('word-flashcard');
    if (flashcard) flashcard.classList.remove('flipped');

    const wordEl = document.getElementById('word-text');
    const pinyinEl = document.getElementById('word-pinyin');
    const meaningEl = document.getElementById('word-meaning');
    const counterEl = document.getElementById('word-counter');

    if (wordEl) wordEl.textContent = card.word;
    if (pinyinEl) pinyinEl.textContent = card.pinyin;
    if (meaningEl) meaningEl.textContent = card.meaning;
    if (counterEl) counterEl.textContent = `${currentWordIndex + 1} / ${wordDatabase.length}`;
}

function nextWordCard() {
    currentWordIndex = (currentWordIndex + 1) % wordDatabase.length;
    updateWordCard();
}

function prevWordCard() {
    currentWordIndex = (currentWordIndex - 1 + wordDatabase.length) % wordDatabase.length;
    updateWordCard();
}

function speakWord(event) {
    event.stopPropagation();
    speakChinese(wordDatabase[currentWordIndex].word, event.currentTarget);
}

// ===== 成語專區 =====
let currentIdiomIndex = 0;

function updateIdiomCard() {
    const card = idiomDatabase[currentIdiomIndex];
    const flashcard = document.getElementById('idiom-flashcard');
    if (flashcard) flashcard.classList.remove('flipped');

    const idiomEl = document.getElementById('idiom-text');
    const pinyinEl = document.getElementById('idiom-pinyin');
    const meaningEl = document.getElementById('idiom-meaning');
    const counterEl = document.getElementById('idiom-counter');

    if (idiomEl) idiomEl.textContent = card.idiom;
    if (pinyinEl) pinyinEl.textContent = card.pinyin;
    if (meaningEl) meaningEl.textContent = card.meaning;
    if (counterEl) counterEl.textContent = `${currentIdiomIndex + 1} / ${idiomDatabase.length}`;
}

function nextIdiomCard() {
    currentIdiomIndex = (currentIdiomIndex + 1) % idiomDatabase.length;
    updateIdiomCard();
}

function prevIdiomCard() {
    currentIdiomIndex = (currentIdiomIndex - 1 + idiomDatabase.length) % idiomDatabase.length;
    updateIdiomCard();
}

function speakIdiom(event) {
    event.stopPropagation();
    speakChinese(idiomDatabase[currentIdiomIndex].idiom, event.currentTarget);
}

// ===== 文學常識 =====
let currentLitIndex = 0;

function updateLitCard() {
    const card = literatureKnowledge[currentLitIndex];
    const flashcard = document.getElementById('lit-flashcard');
    if (flashcard) flashcard.classList.remove('flipped');

    const numEl = document.getElementById('lit-num');
    const titleEl = document.getElementById('lit-title');
    const contentEl = document.getElementById('lit-content');
    const counterEl = document.getElementById('lit-counter');

    if (numEl) numEl.textContent = `NO.${String(currentLitIndex + 1).padStart(2, '0')}`;
    if (titleEl) titleEl.textContent = card.title;
    if (contentEl) contentEl.textContent = card.content;
    if (counterEl) counterEl.textContent = `${currentLitIndex + 1} / ${literatureKnowledge.length}`;

    // 更新導航圓點
    document.querySelectorAll('.lit-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentLitIndex);
    });
}

function nextLitCard() {
    currentLitIndex = (currentLitIndex + 1) % literatureKnowledge.length;
    updateLitCard();
}

function prevLitCard() {
    currentLitIndex = (currentLitIndex - 1 + literatureKnowledge.length) % literatureKnowledge.length;
    updateLitCard();
}

function goToLitCard(index) {
    currentLitIndex = index;
    updateLitCard();
}

function loadLitNavDots() {
    const container = document.getElementById('lit-nav-dots');
    if (!container) return;
    container.innerHTML = literatureKnowledge.map((_, i) =>
        `<div class="lit-dot${i === 0 ? ' active' : ''}" onclick="goToLitCard(${i})" title="${literatureKnowledge[i].title}"></div>`
    ).join('');
}

// ===== 寫作素材 =====
function loadWritingList() {
    const list = document.getElementById('writing-list');
    if (!list) return;
    list.innerHTML = writingMaterials.map(item =>
        `<div class="list-card"><span class="tag">${item.category}</span><h4>${item.content}</h4><div class="content">${item.usage}</div></div>`
    ).join('');
}

// ===== 英文翻卡 =====
let currentVocabIndex = 0;

function updateVocabCard() {
    const card = vocabularyData[currentVocabIndex];
    const flashcard = document.getElementById('vocab-flashcard');
    if (flashcard) flashcard.classList.remove('flipped');

    const wordEl = document.getElementById('vocab-word');
    const phoneticEl = document.getElementById('vocab-phonetic');
    const meaningEl = document.getElementById('vocab-meaning');
    const counterEl = document.getElementById('vocab-counter');

    if (wordEl) wordEl.textContent = card.word;
    if (phoneticEl) phoneticEl.textContent = card.phonetic;
    if (meaningEl) meaningEl.textContent = card.meaning;
    if (counterEl) counterEl.textContent = `${currentVocabIndex + 1} / ${vocabularyData.length}`;
}

function nextVocabCard() {
    currentVocabIndex = (currentVocabIndex + 1) % vocabularyData.length;
    updateVocabCard();
}

function prevVocabCard() {
    currentVocabIndex = (currentVocabIndex - 1 + vocabularyData.length) % vocabularyData.length;
    updateVocabCard();
}

// ===== 語法列表 =====
function loadGrammarList() {
    const list = document.getElementById('grammar-list');
    if (!list) return;
    list.innerHTML = grammarData.map(item =>
        `<div class="list-card"><h4>${item.title}</h4><div class="content" style="white-space:pre-line">${item.content}</div></div>`
    ).join('');
}

// ===== 每日一句 =====
function refreshDailySentence() {
    const item = dailySentences[Math.floor(Math.random() * dailySentences.length)];
    const quoteEl = document.getElementById('daily-quote');
    const transEl = document.getElementById('daily-translation');
    if (quoteEl) quoteEl.textContent = item.en;
    if (transEl) transEl.textContent = item.zh;
}

// ===== 測驗系統 =====
let userSelections = {};
let matchSelections = {};
let judgeSelections = {};

function selectOption(qi, oi, subject) {
    const key = `${subject}-opt-${qi}`;
    userSelections[key] = oi;
    document.querySelectorAll(`[data-qi="${qi}"].option-item`).forEach(el => el.classList.remove('selected'));
    const el = document.querySelector(`[data-qi="${qi}"][data-oi="${oi}"].option-item`);
    if (el) el.classList.add('selected');
}

function selectMatch(qi, side, idx) {
    if (!matchSelections[qi]) matchSelections[qi] = {};
    matchSelections[qi][side] = idx;
    document.querySelectorAll(`[data-qi="${qi}"][data-side="${side}"]`).forEach(el => el.classList.remove('selected'));
    const sel = document.querySelector(`[data-qi="${qi}"][data-side="${side}"][data-${side === 'left' ? 'li' : 'ri'}="${idx}"]`);
    if (sel) sel.classList.add('selected');
    if (matchSelections[qi].left !== undefined && matchSelections[qi].right !== undefined) {
        document.querySelectorAll(`[data-qi="${qi}"]`).forEach(el => el.classList.remove('matched'));
        const l = document.querySelector(`[data-qi="${qi}"][data-side="left"][data-li="${matchSelections[qi].left}"]`);
        const r = document.querySelector(`[data-qi="${qi}"][data-side="right"][data-ri="${matchSelections[qi].right}"]`);
        if (l) l.classList.add('matched');
        if (r) r.classList.add('matched');
    }
}

function selectJudge(qi, val) {
    judgeSelections[qi] = val;
    document.querySelectorAll(`[data-qi="${qi}"].judge-btn`).forEach(el => el.classList.remove('selected'));
    const el = document.querySelector(`[data-qi="${qi}"][data-val="${val}"].judge-btn`);
    if (el) el.classList.add('selected');
}

// ===== 語文測驗 =====
let chineseTestQuestions = [];

function startChineseTest() {
    chineseTestQuestions = [];
    // 新增10道選擇題（從詞語和成語兩個題庫中出題，避免重複）
    const usedWordIdx = new Set();
    const usedIdiomIdx = new Set();
    for (let i = 0; i < 10; i++) {
        if (i < 5) {
            // 前5題：詞語釋義選擇題
            let idx;
            do { idx = Math.floor(Math.random() * wordDatabase.length); } while (usedWordIdx.has(idx));
            usedWordIdx.add(idx);
            const word = wordDatabase[idx];
            const correct = word.meaning;
            const wrongs = wordDatabase.filter((_, j) => j !== idx).map(w => w.meaning).sort(() => Math.random() - 0.5).slice(0, 3);
            const options = [correct, ...wrongs].sort(() => Math.random() - 0.5);
            chineseTestQuestions.push({ type: 'choice', question: `「${word.word}」的釋義是？`, options, answer: correct, analysis: `「${word.word}」（${word.pinyin}）：${word.meaning}` });
        } else {
            // 後5題：成語釋義選擇題
            let idx;
            do { idx = Math.floor(Math.random() * idiomDatabase.length); } while (usedIdiomIdx.has(idx));
            usedIdiomIdx.add(idx);
            const idiom = idiomDatabase[idx];
            const correct = idiom.meaning;
            const wrongs = idiomDatabase.filter((_, j) => j !== idx).map(w => w.meaning).sort(() => Math.random() - 0.5).slice(0, 3);
            const options = [correct, ...wrongs].sort(() => Math.random() - 0.5);
            chineseTestQuestions.push({ type: 'choice', question: `「${idiom.idiom}」的釋義是？`, options, answer: correct, analysis: `「${idiom.idiom}」（${idiom.pinyin}）：${idiom.meaning}` });
        }
    }
    // 原有題型
    const dist = ['fillblank', 'fillblank', 'match', 'judge'];
    dist.forEach(type => chineseTestQuestions.push(generateChineseQuestion(type)));
    renderChineseTest();
}

function generateChineseQuestion(type) {
    if (type === 'choice') {
        const idx = Math.floor(Math.random() * wordDatabase.length);
        const word = wordDatabase[idx];
        const correct = word.meaning;
        const wrongs = wordDatabase.filter((_, i) => i !== idx).map(w => w.meaning).sort(() => Math.random() - 0.5).slice(0, 3);
        const options = [correct, ...wrongs].sort(() => Math.random() - 0.5);
        return { type, question: `「${word.word}」的釋義是？`, options, answer: correct, analysis: `「${word.word}」（${word.pinyin}）：${word.meaning}` };
    }
    if (type === 'fillblank') {
        const idx = Math.floor(Math.random() * idiomDatabase.length);
        const idiom = idiomDatabase[idx];
        const chars = idiom.idiom.split('');
        const blankIdx = Math.floor(Math.random() * chars.length);
        const display = chars.map((c, i) => i === blankIdx ? '____' : c).join('');
        return { type, question: `請填寫成語「${display}」中空缺的字：`, answer: chars[blankIdx], fullAnswer: idiom.idiom };
    }
    if (type === 'match') {
        const shuffled = [...idiomDatabase].sort(() => Math.random() - 0.5).slice(0, 3);
        const left = shuffled.map(item => ({ text: item.idiom, answer: item.meaning }));
        const right = shuffled.map(item => ({ text: item.meaning, idiom: item.idiom })).sort(() => Math.random() - 0.5);
        return { type, left, right, answer: shuffled.map(item => ({ idiom: item.idiom, meaning: item.meaning })) };
    }
    if (type === 'judge') {
        const pool = [
            { statement: '《詩經》是中國最早的詩歌總集。', answer: true, analysis: '《詩經》收錄西周初年至春秋中葉的詩歌305篇，是中國最早的詩歌總集。' },
            { statement: '李白被稱為「詩聖」。', answer: false, analysis: '李白被稱為「詩仙」，杜甫被稱為「詩聖」。' },
            { statement: '《紅樓夢》的作者是羅貫中。', answer: false, analysis: '《紅樓夢》的作者是曹雪芹，羅貫中是《三國演義》的作者。' },
            { statement: '宋詞分為婉約派和豪放派。', answer: true, analysis: '宋詞確實分為婉約派和豪放派。' }
        ];
        const item = pool[Math.floor(Math.random() * pool.length)];
        return { type, ...item };
    }
}

function renderChineseTest() {
    const area = document.getElementById('chinese-test-area');
    if (!chineseTestQuestions.length) { area.innerHTML = ''; return; }
    let html = '';
    chineseTestQuestions.forEach((q, i) => {
        html += `<div class="question-card" id="cq-${i}">`;
        html += `<div class="question-number">第 ${i + 1} 題</div>`;
        html += `<div class="question-text">${q.question}</div>`;
        if (q.type === 'choice') {
            html += '<div class="question-options">';
            q.options.forEach((opt, oi) => {
                const label = String.fromCharCode(65 + oi);
                html += `<div class="option-item" data-qi="${i}" data-oi="${oi}" onclick="selectOption(${i}, ${oi}, 'chinese')"><span class="option-label">${label}.</span> ${opt}</div>`;
            });
            html += '</div>';
        }
        if (q.type === 'fillblank') {
            html += `<input type="text" class="fill-input" id="chinese-fill-${i}" placeholder="請輸入答案">`;
        }
        if (q.type === 'match') {
            html += '<div class="match-container"><div class="match-column">';
            q.left.forEach((item, li) => {
                html += `<div class="match-item" data-side="left" data-qi="${i}" data-li="${li}" onclick="selectMatch(${i}, 'left', ${li})">${item.text}</div>`;
            });
            html += '</div><div class="match-column">';
            q.right.forEach((item, ri) => {
                html += `<div class="match-item" data-side="right" data-qi="${i}" data-ri="${ri}" onclick="selectMatch(${i}, 'right', ${ri})">${item.text}</div>`;
            });
            html += '</div></div>';
        }
        if (q.type === 'judge') {
            html += '<div class="judge-options">';
            html += `<button class="judge-btn" data-qi="${i}" data-val="true" onclick="selectJudge(${i}, true)">正確</button>`;
            html += `<button class="judge-btn" data-qi="${i}" data-val="false" onclick="selectJudge(${i}, false)">錯誤</button>`;
            html += '</div>';
        }
        html += `<div class="analysis-box" id="chinese-analysis-${i}"><div class="analysis-title">解析</div><div id="chinese-analysis-text-${i}"></div></div>`;
        html += '</div>';
    });
    html += '<div class="test-controls"><button class="btn btn-chinese-primary" onclick="submitChineseTest()">提交答案</button></div>';
    html += '<div id="chinese-test-result"></div>';
    area.innerHTML = html;
}

function submitChineseTest() {
    const totalQ = chineseTestQuestions.length;
    const perScore = Math.round(100 / totalQ * 10) / 10;
    let score = 0;
    chineseTestQuestions.forEach((q, i) => {
        let correct = false;
        let analysis = '';
        if (q.type === 'choice') {
            const selected = userSelections[`chinese-opt-${i}`];
            if (selected !== undefined) correct = q.options[selected] === q.answer;
            analysis = q.analysis || `正確答案：${q.answer}`;
        }
        if (q.type === 'fillblank') {
            const input = document.getElementById(`chinese-fill-${i}`);
            const userAns = input ? input.value.trim() : '';
            correct = userAns === q.answer;
            analysis = `正確答案：${q.answer}（完整成語：${q.fullAnswer}）`;
        }
        if (q.type === 'match') {
            if (matchSelections[i] && matchSelections[i].left !== undefined && matchSelections[i].right !== undefined) {
                const leftItem = q.left[matchSelections[i].left];
                const rightItem = q.right[matchSelections[i].right];
                correct = leftItem.answer === rightItem.text;
            }
            analysis = '正確配對：' + q.answer.map(a => `${a.idiom} → ${a.meaning}`).join('；');
        }
        if (q.type === 'judge') {
            correct = judgeSelections[i] === q.answer;
            analysis = q.analysis || '請參考相關資料。';
        }
        if (correct) score += perScore;
        const ab = document.getElementById(`chinese-analysis-${i}`);
        const at = document.getElementById(`chinese-analysis-text-${i}`);
        if (ab && at) { at.textContent = analysis; ab.classList.add('visible'); }
        const card = document.getElementById(`cq-${i}`);
        if (card) {
            if (q.type === 'choice') {
                const selected = userSelections[`chinese-opt-${i}`];
                document.querySelectorAll(`[data-qi="${i}"].option-item`).forEach((el, oi) => {
                    if (q.options[oi] === q.answer) el.classList.add('correct');
                    else if (oi === selected && !correct) el.classList.add('wrong');
                });
            }
            if (q.type === 'judge') {
                document.querySelectorAll(`[data-qi="${i}"].judge-btn`).forEach(el => {
                    const val = el.dataset.val === 'true';
                    if (val === q.answer) el.classList.add('correct');
                    else if (val === judgeSelections[i] && !correct) el.classList.add('wrong');
                });
            }
        }
    });
    document.getElementById('chinese-test-result').innerHTML = `
        <div class="test-result"><div class="test-score">${Math.round(score)}</div><div class="test-score-label">滿分 100 分</div>
        <div class="test-actions"><button class="btn btn-chinese-primary" onclick="startChineseTest()">重新測驗</button></div></div>`;
}

// ===== 英文測驗 =====
let englishTestQuestions = [];

function startEnglishTest() {
    englishTestQuestions = [];
    for (let i = 0; i < 2; i++) englishTestQuestions.push(generateEnglishTranslationQ());
    for (let i = 0; i < 3; i++) englishTestQuestions.push(generateEnglishGrammarQ());
    userSelections = {};
    renderEnglishTest();
}

function generateEnglishTranslationQ() {
    const pool = [
        { question: '請將「知識即力量」譯作英文：', answer: 'Knowledge is power' },
        { question: '請將「千里之行，始於足下」譯作英文：', answer: 'A journey of a thousand miles begins with a single step' },
        { question: '請將「活到老學到老」譯作英文：', answer: 'One is never too old to learn' },
        { question: '請將「Time flies」譯作中文：', answer: '時光飛逝' }
    ];
    return { type: 'translation', ...pool[Math.floor(Math.random() * pool.length)] };
}

function generateEnglishGrammarQ() {
    const pool = [
        { question: '選擇正確時態：She ___ here since 2010.', options: ['lived', 'has lived', 'is living', 'was living'], answer: 1, analysis: 'since 表示自過去延續至今，用現在完成式 has lived。' },
        { question: '選擇正確被動語態：The letter ___ yesterday.', options: ['sent', 'was sent', 'is sent', 'has been sent'], answer: 1, analysis: 'yesterday 表示過去，用過去被動態 was sent。' },
        { question: '選擇正確虛擬語氣：If I ___ you, I would accept.', options: ['am', 'was', 'were', 'be'], answer: 2, analysis: '虛擬語氣中，if 後的 be 動詞一律用 were。' },
        { question: '選擇正確關係代詞：The man ___ wrote the book is famous.', options: ['which', 'who', 'whom', 'whose'], answer: 1, analysis: '先行詞為人且作主語，用 who。' },
        { question: '選擇正確選項：___ is good for the soul.', options: ['Read', 'To read', 'Reading', 'Both B and C'], answer: 3, analysis: '動名詞和不定式皆可作主語，故 Both B and C 正確。' }
    ];
    const item = pool[Math.floor(Math.random() * pool.length)];
    return { type: 'grammar-choice', ...item };
}

function renderEnglishTest() {
    const area = document.getElementById('english-test-area');
    if (!englishTestQuestions.length) { area.innerHTML = ''; return; }
    let html = '';
    englishTestQuestions.forEach((q, i) => {
        html += `<div class="question-card" id="eq-${i}">`;
        html += `<div class="question-number">第 ${i + 1} 題</div>`;
        html += `<div class="question-text">${q.question}</div>`;
        if (q.type === 'translation') {
            html += `<input type="text" class="fill-input" id="eng-fill-${i}" placeholder="請輸入譯文">`;
        }
        if (q.type === 'grammar-choice') {
            html += '<div class="question-options">';
            q.options.forEach((opt, oi) => {
                const label = String.fromCharCode(65 + oi);
                html += `<div class="option-item" data-qi="${i}" data-oi="${oi}" onclick="selectOption(${i}, ${oi}, 'english')"><span class="option-label">${label}.</span> ${opt}</div>`;
            });
            html += '</div>';
        }
        html += `<div class="analysis-box" id="english-analysis-${i}"><div class="analysis-title">解析</div><div id="english-analysis-text-${i}"></div></div>`;
        html += '</div>';
    });
    html += '<div class="test-controls"><button class="btn btn-primary" onclick="submitEnglishTest()">提交答案</button></div>';
    html += '<div id="english-test-result"></div>';
    area.innerHTML = html;
}

function submitEnglishTest() {
    let score = 0;
    englishTestQuestions.forEach((q, i) => {
        let correct = false;
        let analysis = '';
        if (q.type === 'translation') {
            const input = document.getElementById(`eng-fill-${i}`);
            const userAns = input ? input.value.trim() : '';
            correct = userAns.toLowerCase() === q.answer.toLowerCase();
            analysis = `正確答案：${q.answer}`;
        }
        if (q.type === 'grammar-choice') {
            const selected = userSelections[`english-opt-${i}`];
            if (selected !== undefined) correct = selected === q.answer;
            analysis = q.analysis || `正確答案：${q.answer}`;
        }
        if (correct) score += 20;
        const ab = document.getElementById(`english-analysis-${i}`);
        const at = document.getElementById(`english-analysis-text-${i}`);
        if (ab && at) { at.textContent = analysis; ab.classList.add('visible'); }
        if (q.type === 'grammar-choice') {
            const selected = userSelections[`english-opt-${i}`];
            document.querySelectorAll(`[data-qi="${i}"].option-item`).forEach((el, oi) => {
                if (oi === q.answer) el.classList.add('correct');
                else if (oi === selected && !correct) el.classList.add('wrong');
            });
        }
    });
    document.getElementById('english-test-result').innerHTML = `
        <div class="test-result"><div class="test-score">${score}</div><div class="test-score-label">滿分 100 分</div>
        <div class="test-actions"><button class="btn btn-primary" onclick="startEnglishTest()">重新測驗</button></div></div>`;
}

// ===== 數學專區資料 =====
const formulaData = [
    // ── 代數 ──
    { name: '一元二次方程求根公式', formula: 'x = (-b ± √(b²-4ac)) / 2a', note: '適用於 ax²+bx+c=0 (a≠0)', category: '代數' },
    { name: '韋達定理', formula: 'x₁+x₂ = -b/a，x₁·x₂ = c/a', note: '一元二次方程兩根之和與積', category: '代數' },
    { name: '二項式定理', formula: '(a+b)ⁿ = ΣC(n,k)·aⁿ⁻ᵏ·bᵏ', note: 'C(n,k)為組合數，k從0到n', category: '代數' },
    { name: '均值不等式', formula: '(a+b)/2 ≥ √(ab)', note: '算術平均≥幾何平均 (a,b>0)', category: '代數' },
    { name: '絕對值不等式', formula: '||a|-|b|| ≤ |a±b| ≤ |a|+|b|', note: '絕對值三角不等式', category: '代數' },
    // ── 數列 ──
    { name: '等差數列通項', formula: 'aₙ = a₁ + (n-1)d', note: 'd為公差', category: '數列' },
    { name: '等差數列求和', formula: 'Sₙ = n(a₁+aₙ) / 2', note: 'n為項數，a₁首項，aₙ末項', category: '數列' },
    { name: '等比數列通項', formula: 'aₙ = a₁·qⁿ⁻¹', note: 'q為公比', category: '數列' },
    { name: '等比數列求和', formula: 'Sₙ = a₁(1-qⁿ)/(1-q)', note: 'q≠1', category: '數列' },
    { name: '自然數求和', formula: '1+2+…+n = n(n+1)/2', note: '前n個自然數之和', category: '數列' },
    { name: '自然數平方和', formula: '1²+2²+…+n² = n(n+1)(2n+1)/6', note: '前n個自然數平方之和', category: '數列' },
    // ── 三角函數 ──
    { name: '基本恆等式', formula: 'sin²θ + cos²θ = 1', note: '三角函數最基本恆等式', category: '三角' },
    { name: '正弦和角公式', formula: 'sin(α+β) = sinαcosβ + cosαsinβ', note: '兩角和的正弦展開', category: '三角' },
    { name: '餘弦和角公式', formula: 'cos(α+β) = cosαcosβ - sinαsinβ', note: '兩角和的餘弦展開', category: '三角' },
    { name: '正弦二倍角', formula: 'sin2α = 2sinαcosα', note: '二倍角正弦公式', category: '三角' },
    { name: '餘弦二倍角', formula: 'cos2α = cos²α-sin²α = 2cos²α-1 = 1-2sin²α', note: '三種等價形式', category: '三角' },
    { name: '正切二倍角', formula: 'tan2α = 2tanα/(1-tan²α)', note: '二倍角正切公式', category: '三角' },
    { name: '正弦定理', formula: 'a/sinA = b/sinB = c/sinC = 2R', note: 'R為外接圓半徑', category: '三角' },
    { name: '餘弦定理', formula: 'c² = a²+b²-2ab·cosC', note: '勾股定理的推廣', category: '三角' },
    { name: '輔助角公式', formula: 'asinx+bcosx = √(a²+b²)·sin(x+φ)', note: 'tanφ = b/a，合一變換', category: '三角' },
    { name: '半角公式', formula: 'sin(α/2) = ±√((1-cosα)/2)', note: '正負號由α/2所在象限決定', category: '三角' },
    { name: '正切和角公式', formula: 'tan(α+β) = (tanα+tanβ)/(1-tanαtanβ)', note: '兩角和的正切', category: '三角' },
    // ── 導數 ──
    { name: '冪函數導數', formula: "(xⁿ)' = nxⁿ⁻¹", note: '冪函數求導法則', category: '導數' },
    { name: '指數函數導數', formula: "(eˣ)' = eˣ", note: '自然指數的導數等於自身', category: '導數' },
    { name: '一般指數導數', formula: "(aˣ)' = aˣ·lna", note: '一般指數函數的導數', category: '導數' },
    { name: '對數導數', formula: "(lnx)' = 1/x", note: '自然對數的導數', category: '導數' },
    { name: '正弦導數', formula: "(sinx)' = cosx", note: '正弦函數的導數', category: '導數' },
    { name: '餘弦導數', formula: "(cosx)' = -sinx", note: '餘弦函數的導數', category: '導數' },
    { name: '正切導數', formula: "(tanx)' = sec²x = 1/cos²x", note: '正切函數的導數', category: '導數' },
    { name: '鏈式法則', formula: "[f(g(x))]' = f'(g(x))·g'(x)", note: '複合函數求導法則', category: '導數' },
    { name: '乘法法則', formula: "(uv)' = u'v + uv'", note: '兩函數乘積的導數', category: '導數' },
    { name: '除法法則', formula: "(u/v)' = (u'v - uv')/v²", note: '兩函數商的導數', category: '導數' },
    // ── 積分 ──
    { name: '冪函數積分', formula: '∫xⁿdx = xⁿ⁺¹/(n+1) + C', note: 'n≠-1', category: '積分' },
    { name: '指數積分', formula: '∫eˣdx = eˣ + C', note: '自然指數的積分', category: '積分' },
    { name: '正弦積分', formula: '∫sinx dx = -cosx + C', note: '正弦函數的積分', category: '積分' },
    { name: '餘弦積分', formula: '∫cosx dx = sinx + C', note: '餘弦函數的積分', category: '積分' },
    { name: '倒數積分', formula: '∫(1/x)dx = ln|x| + C', note: '1/x的積分', category: '積分' },
    { name: '牛頓-萊布尼茨公式', formula: '∫ₐᵇf(x)dx = F(b)-F(a)', note: '定積分基本定理', category: '積分' },
    // ── 解析幾何 ──
    { name: '兩點間距離', formula: 'd = √((x₂-x₁)²+(y₂-y₁)²)', note: '平面上兩點間的距離', category: '解析幾何' },
    { name: '直線斜率', formula: 'k = (y₂-y₁)/(x₂-x₁)', note: '過兩點的直線斜率', category: '解析幾何' },
    { name: '圓的標準方程', formula: '(x-a)²+(y-b)² = r²', note: '(a,b)為圓心，r為半徑', category: '解析幾何' },
    { name: '橢圓標準方程', formula: 'x²/a²+y²/b² = 1 (a>b)', note: '焦點在x軸', category: '解析幾何' },
    { name: '雙曲線標準方程', formula: 'x²/a²-y²/b² = 1', note: '焦點在x軸的雙曲線', category: '解析幾何' },
    { name: '拋物線標準方程', formula: 'y² = 2px (p>0)', note: '焦點在x軸正半軸', category: '解析幾何' },
    // ── 概率統計 ──
    { name: '排列數', formula: 'P(n,k) = n!/(n-k)!', note: '從n個取k個的排列', category: '概率' },
    { name: '組合數', formula: 'C(n,k) = n!/(k!(n-k)!)', note: '從n個取k個的組合', category: '概率' },
    { name: '古典概率', formula: 'P(A) = m/n', note: 'm為事件A包含的基本事件數', category: '概率' },
    { name: '數學期望', formula: 'E(X) = Σxᵢ·pᵢ', note: '隨機變量X的期望值', category: '概率' },
    { name: '方差', formula: 'D(X) = E(X²)-[E(X)]²', note: '衡量偏離期望的程度', category: '概率' }
];

const mathExamples = [
    { title: '解一元二次方程', content: '解方程 x² - 5x + 6 = 0\n\n1. a=1, b=-5, c=6\n2. Δ = 25 - 24 = 1 > 0\n3. x = (5 ± 1) / 2\n4. x₁ = 3, x₂ = 2', difficulty: '中等' },
    { title: '等差數列求和', content: '求 1+2+3+...+100\n\n1. a₁=1, aₙ=100, n=100\n2. S₁₀₀ = 100×(1+100)/2 = 5050', difficulty: '簡單' },
    { title: '勾股定理應用', content: '兩直角邊為 3 和 4，求斜邊。\n\nc² = 9 + 16 = 25\nc = 5', difficulty: '簡單' },
    { title: '等比數列求和', content: '求 1 + 2 + 4 + ... + 2⁹\n\na₁=1, q=2, n=10\nS₁₀ = (1-1024)/(-1) = 1023', difficulty: '中等' },
    { title: '求導：x³+2x²-5x+1', content: "f(x) = x³+2x²-5x+1\n\nf'(x) = 3x²+4x-5\n\n利用冪函數求導法則：(xⁿ)'=nxⁿ⁻¹", difficulty: '中等' },
    { title: '求不定積分 ∫(3x²+2x)dx', content: '∫(3x²+2x)dx\n\n= 3·x³/3 + 2·x²/2 + C\n= x³ + x² + C\n\n利用冪函數積分公式', difficulty: '中等' },
    { title: '正弦定理求邊長', content: '△ABC中，A=30°，B=45°，a=10，求b。\n\n由正弦定理：a/sinA = b/sinB\n10/sin30° = b/sin45°\n10/0.5 = b/(√2/2)\nb = 10√2 ≈ 14.14', difficulty: '中等' },
    { title: '求函數極值', content: '求 f(x) = x³-3x 的極值。\n\n1. f\'(x) = 3x²-3 = 3(x+1)(x-1)\n2. 令 f\'(x)=0 → x=1 或 x=-1\n3. f\'(x)在x=-1左負右正→極小值=-2\n4. f\'(x)在x=1左正右負→極大值=2', difficulty: '困難' },
    { title: '二項式展開係數', content: '求(x+1)⁵展開式中x³的係數。\n\nC(5,3)·x³·1² = 10x³\n\n由二項式定理：\nC(5,k) = 5!/(3!·2!) = 10\n故 x³ 的係數為 10', difficulty: '困難' },
    { title: '定積分求面積', content: '求 y=x² 與 y=2x 所圍面積。\n\n1. 聯立：x²=2x → x=0 或 x=2\n2. S = ∫₀²(2x-x²)dx\n   = [x²-x³/3]₀²\n   = 4-8/3 = 4/3', difficulty: '困難' }
];

const geometryShapes = [
    { name: '圓形', formulas: ['面積 = πr²', '周長 = 2πr'], note: 'r 為半徑' },
    { name: '三角形', formulas: ['面積 = ½×底×高'], note: '海龍公式：S = √(p(p-a)(p-b)(p-c))，p=(a+b+c)/2' },
    { name: '矩形', formulas: ['面積 = 長×寬', '周長 = 2×(長+寬)'], note: '正方形是長=寬的特殊矩形' },
    { name: '梯形', formulas: ['面積 = ½×(上底+下底)×高'], note: '上底與下底平行' },
    { name: '平行四邊形', formulas: ['面積 = 底×高'], note: '對邊平行且相等' },
    { name: '菱形', formulas: ['面積 = ½×d₁×d₂', '周長 = 4×邊長'], note: 'd₁, d₂ 為兩條對角線' },
    { name: '正多邊形', formulas: ['面積 = ½×周長×邊心距'], note: 'n邊形內角和 = (n-2)×180°' },
    { name: '球體', formulas: ['體積 = ⁴⁄₃πr³', '表面積 = 4πr²'], note: 'r 為半徑' },
    { name: '圓柱體', formulas: ['體積 = πr²h', '側面積 = 2πrh', '全面積 = 2πr(r+h)'], note: 'r 為底面半徑，h 為高' },
    { name: '圓錐體', formulas: ['體積 = ⅓πr²h', '側面積 = πrl', '全面積 = πr(r+l)'], note: 'l為母線長，l=√(r²+h²)' },
    { name: '稜柱體', formulas: ['體積 = 底面積×高'], note: '直稜柱側面積 = 底面周長×高' },
    { name: '稜錐體', formulas: ['體積 = ⅓×底面積×高'], note: '正稜錐側面積 = ½×底面周長×斜高' }
];

// ===== 數學專區功能 =====
let currentFormulaIndex = 0;
let formulaCategory = 'all';
const formulaCategories = ['all', '代數', '數列', '三角', '導數', '積分', '解析幾何', '概率'];

function getFilteredFormulas() {
    if (formulaCategory === 'all') return formulaData;
    return formulaData.filter(f => f.category === formulaCategory);
}

function filterFormulas(cat) {
    formulaCategory = cat;
    document.querySelectorAll('.formula-cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === cat);
    });
    currentFormulaIndex = 0;
    updateFormulaCard();
}

function loadFormulaCategories() {
    const container = document.getElementById('formula-categories');
    if (!container) return;
    const labels = { all: '全部', '代數': '代數', '數列': '數列', '三角': '三角', '導數': '導數', '積分': '積分', '解析幾何': '解析幾何', '概率': '概率' };
    container.innerHTML = formulaCategories.map(cat =>
        `<button class="formula-cat-btn${cat === 'all' ? ' active' : ''}" data-cat="${cat}" onclick="filterFormulas('${cat}')">${labels[cat]}</button>`
    ).join('');
}

function updateFormulaCard() {
    const filtered = getFilteredFormulas();
    if (!filtered.length) return;
    if (currentFormulaIndex >= filtered.length) currentFormulaIndex = 0;
    const card = filtered[currentFormulaIndex];
    const flashcard = document.getElementById('formula-flashcard');
    if (flashcard) flashcard.classList.remove('flipped');

    const nameEl = document.getElementById('formula-name');
    const formulaEl = document.getElementById('formula-formula');
    const noteEl = document.getElementById('formula-note');
    const counterEl = document.getElementById('formula-counter');
    const catEl = document.getElementById('formula-category');

    if (nameEl) nameEl.textContent = card.name;
    if (formulaEl) formulaEl.textContent = card.formula;
    if (noteEl) noteEl.textContent = card.note;
    if (counterEl) counterEl.textContent = `${currentFormulaIndex + 1} / ${filtered.length}`;
    if (catEl) catEl.textContent = card.category;
}

function nextFormulaCard() {
    const filtered = getFilteredFormulas();
    currentFormulaIndex = (currentFormulaIndex + 1) % filtered.length;
    updateFormulaCard();
}

function prevFormulaCard() {
    const filtered = getFilteredFormulas();
    currentFormulaIndex = (currentFormulaIndex - 1 + filtered.length) % filtered.length;
    updateFormulaCard();
}

function loadExampleList() {
    const list = document.getElementById('example-list');
    if (!list) return;
    list.innerHTML = mathExamples.map(item =>
        `<div class="list-card"><span class="tag">${item.difficulty}</span><h4>${item.title}</h4><div class="content" style="white-space:pre-line">${item.content}</div></div>`
    ).join('');
}

function loadGeometryList() {
    const list = document.getElementById('geometry-list');
    if (!list) return;
    list.innerHTML = geometryShapes.map(item =>
        `<div class="list-card"><h4>${item.name}</h4><div class="content">${item.formulas.map(f => `<p>${f}</p>`).join('')}<p style="color:var(--color-text-muted);font-size:13px;margin-top:8px">${item.note}</p></div></div>`
    ).join('');
}

// ===== 計算器 =====
let calcExpression = '';

function calcInput(val) {
    calcExpression += val;
    document.getElementById('calc-display').value = calcExpression;
}

function calcEquals() {
    try {
        const result = Function('"use strict"; return (' + calcExpression + ')')();
        document.getElementById('calc-display').value = result;
        calcExpression = String(result);
    } catch (e) {
        document.getElementById('calc-display').value = '錯誤';
        calcExpression = '';
    }
}

function calcClear() {
    calcExpression = '';
    document.getElementById('calc-display').value = '';
}

function calcBackspace() {
    calcExpression = calcExpression.slice(0, -1);
    document.getElementById('calc-display').value = calcExpression;
}

// ===== 數學測驗 =====
let mathTestQuestions = [];

function startMathTest() {
    const difficulty = document.getElementById('math-difficulty').value;
    mathTestQuestions = [];
    userSelections = {};
    for (let i = 0; i < 5; i++) {
        mathTestQuestions.push(generateMathQuestion(['calculation', 'formula', 'concept'][i % 3], difficulty));
    }
    renderMathTest();
}

function generateMathQuestion(type, difficulty) {
    if (type === 'calculation') {
        if (difficulty === 'easy') {
            const a = Math.floor(Math.random() * 50) + 10;
            const b = Math.floor(Math.random() * 50) + 10;
            const ops = ['+', '-'];
            const op = ops[Math.floor(Math.random() * ops.length)];
            const answer = op === '+' ? a + b : a - b;
            return { type: 'calculation', question: `計算：${a} ${op} ${b} = ?`, answer: String(answer), hint: '按照運算法則計算。', steps: `${a} ${op} ${b} = ${answer}` };
        }
        const a = Math.floor(Math.random() * 20) + 5;
        const b = Math.floor(Math.random() * 20) + 5;
        const c = Math.floor(Math.random() * 10) + 1;
        const answer = a * b + c;
        return { type: 'calculation', question: `計算：${a} × ${b} + ${c} = ?`, answer: String(answer), hint: '先乘除後加減。', steps: `${a}×${b}=${a*b}，${a*b}+${c}=${answer}` };
    }
    if (type === 'formula') {
        const pool = [
            { question: '方程 x² - 5x + 6 = 0 的兩根之和？', options: ['5', '6', '-5', '-6'], answer: 0, analysis: '由韋達定理，x₁+x₂ = -b/a = 5。' },
            { question: '等差數列 2, 5, 8, 11... 的第10項？', options: ['29', '27', '32', '26'], answer: 0, analysis: 'a₁₀ = a₁ + 9d = 2 + 27 = 29。' },
            { question: '半徑為3的圓面積？（π≈3.14）', options: ['28.26', '18.84', '9.42', '31.4'], answer: 0, analysis: 'S = πr² = 3.14 × 9 = 28.26。' }
        ];
        return { type: 'formula', ...pool[Math.floor(Math.random() * pool.length)] };
    }
    const pool = [
        { question: '下列哪個是勾股定理？', options: ['a²+b²=c²', 'a+b=c', 'a×b=c', 'a²-b²=c²'], answer: 0, analysis: '勾股定理：a² + b² = c²' },
        { question: '判別式 Δ = ？', options: ['b²-4ac', 'b²+4ac', '4ac-b²', '-b²-4ac'], answer: 0, analysis: '判別式 Δ = b² - 4ac' },
        { question: '等比數列 q 為何時求和公式適用？', options: ['q≠1', 'q>1', 'q<1', 'q=1'], answer: 0, analysis: 'q=1時分母為0，此時 Sₙ = na₁' }
    ];
    return { type: 'concept', ...pool[Math.floor(Math.random() * pool.length)] };
}

function renderMathTest() {
    const area = document.getElementById('math-test-area');
    if (!mathTestQuestions.length) { area.innerHTML = ''; return; }
    let html = '';
    mathTestQuestions.forEach((q, i) => {
        html += `<div class="question-card" id="mq-${i}">`;
        html += `<div class="question-number">第 ${i + 1} 題</div>`;
        html += `<div class="question-text">${q.question}</div>`;
        if (q.type === 'calculation') {
            html += `<input type="text" class="fill-input" id="math-fill-${i}" placeholder="請輸入答案">`;
            html += `<button class="hint-btn" onclick="toggleHint(${i})">顯示提示</button>`;
            html += `<div class="hint-content" id="math-hint-${i}">${q.hint}</div>`;
        } else {
            html += '<div class="question-options">';
            q.options.forEach((opt, oi) => {
                const label = String.fromCharCode(65 + oi);
                html += `<div class="option-item" data-qi="m${i}" data-oi="${oi}" onclick="selectOption('m${i}', ${oi}, 'math')"><span class="option-label">${label}.</span> ${opt}</div>`;
            });
            html += '</div>';
        }
        html += `<div class="analysis-box" id="math-analysis-${i}"><div class="analysis-title">解析</div><div id="math-analysis-text-${i}"></div></div>`;
        html += '</div>';
    });
    html += '<div class="test-controls"><button class="btn btn-primary" onclick="submitMathTest()">提交答案</button></div>';
    html += '<div id="math-test-result"></div>';
    area.innerHTML = html;
}

function toggleHint(i) {
    const hint = document.getElementById(`math-hint-${i}`);
    if (hint) hint.classList.toggle('visible');
}

function submitMathTest() {
    let score = 0;
    mathTestQuestions.forEach((q, i) => {
        let correct = false;
        let analysis = '';
        if (q.type === 'calculation') {
            const input = document.getElementById(`math-fill-${i}`);
            const userAns = input ? input.value.trim() : '';
            correct = userAns === q.answer;
            analysis = `正確答案：${q.answer}\n${q.steps}`;
        } else {
            const selected = userSelections[`math-opt-m${i}`];
            if (selected !== undefined) correct = selected === q.answer;
            analysis = q.analysis || '請參考相關公式。';
        }
        if (correct) score += 20;
        const ab = document.getElementById(`math-analysis-${i}`);
        const at = document.getElementById(`math-analysis-text-${i}`);
        if (ab && at) { at.textContent = analysis; ab.classList.add('visible'); }
        if (q.type !== 'calculation') {
            const selected = userSelections[`math-opt-m${i}`];
            document.querySelectorAll(`[data-qi="m${i}"].option-item`).forEach((el, oi) => {
                if (oi === q.answer) el.classList.add('correct');
                else if (oi === selected && !correct) el.classList.add('wrong');
            });
        }
    });
    document.getElementById('math-test-result').innerHTML = `
        <div class="test-result"><div class="test-score">${score}</div><div class="test-score-label">滿分 100 分</div>
        <div class="test-actions"><button class="btn btn-primary" onclick="startMathTest()">重新測驗</button></div></div>`;
}

// ===== 函數繪圖工具 =====
const plotterFunctions = [
    { name: 'y = sin(x)', fn: x => Math.sin(x), color: '#2C5282' },
    { name: 'y = cos(x)', fn: x => Math.cos(x), color: '#B83B3B' },
    { name: 'y = tan(x)', fn: x => Math.tan(x), color: '#2F7A4B' },
    { name: 'y = x²', fn: x => x * x, color: '#8B6914' },
    { name: 'y = x³', fn: x => x * x * x, color: '#7B2D8E' },
    { name: 'y = 1/x', fn: x => 1 / x, color: '#C75C2E' },
    { name: 'y = eˣ', fn: x => Math.exp(x), color: '#1A5276' },
    { name: 'y = ln(x)', fn: x => Math.log(x), color: '#8B1A1A' },
    { name: 'y = √x', fn: x => Math.sqrt(x), color: '#2F7A4B' },
    { name: 'y = |x|', fn: x => Math.abs(x), color: '#5C3A28' }
];

let plotter = {
    canvas: null, ctx: null,
    centerX: 0, centerY: 0,
    scale: 40,
    activeFunctions: new Set([0]),
    isDragging: false, lastX: 0, lastY: 0
};

function initPlotter() {
    plotter.canvas = document.getElementById('plotter-canvas');
    if (!plotter.canvas) return;
    plotter.ctx = plotter.canvas.getContext('2d');
    resizePlotter();
    drawPlotter();
    plotter.canvas.addEventListener('mousedown', e => { plotter.isDragging = true; plotter.lastX = e.offsetX; plotter.lastY = e.offsetY; });
    plotter.canvas.addEventListener('mousemove', e => {
        if (!plotter.isDragging) return;
        plotter.centerX -= (e.offsetX - plotter.lastX) / plotter.scale;
        plotter.centerY += (e.offsetY - plotter.lastY) / plotter.scale;
        plotter.lastX = e.offsetX; plotter.lastY = e.offsetY;
        drawPlotter();
    });
    plotter.canvas.addEventListener('mouseup', () => plotter.isDragging = false);
    plotter.canvas.addEventListener('mouseleave', () => plotter.isDragging = false);
    plotter.canvas.addEventListener('wheel', e => {
        e.preventDefault();
        plotter.scale *= e.deltaY > 0 ? 0.9 : 1.1;
        plotter.scale = Math.max(5, Math.min(200, plotter.scale));
        drawPlotter();
    });
    // 觸控支援
    plotter.canvas.addEventListener('touchstart', e => { e.preventDefault(); const t = e.touches[0]; plotter.isDragging = true; plotter.lastX = t.clientX; plotter.lastY = t.clientY; }, { passive: false });
    plotter.canvas.addEventListener('touchmove', e => {
        e.preventDefault();
        if (!plotter.isDragging) return;
        const t = e.touches[0];
        plotter.centerX -= (t.clientX - plotter.lastX) / plotter.scale;
        plotter.centerY += (t.clientY - plotter.lastY) / plotter.scale;
        plotter.lastX = t.clientX; plotter.lastY = t.clientY;
        drawPlotter();
    }, { passive: false });
    plotter.canvas.addEventListener('touchend', () => plotter.isDragging = false);
}

function resizePlotter() {
    const wrap = plotter.canvas.parentElement;
    if (!wrap) return;
    const w = Math.min(wrap.clientWidth - 2, 720);
    plotter.canvas.width = w;
    plotter.canvas.height = Math.min(460, w * 0.65);
}

function toCanvasX(wx) { return (wx - plotter.centerX) * plotter.scale + plotter.canvas.width / 2; }
function toCanvasY(wy) { return plotter.canvas.height / 2 - (wy - plotter.centerY) * plotter.scale; }

function drawPlotter() {
    const { canvas, ctx, centerX, centerY, scale } = plotter;
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = '#FDFCF8';
    ctx.fillRect(0, 0, w, h);
    // 網格
    let gs = 1;
    if (scale < 15) gs = 5; if (scale < 8) gs = 10;
    if (scale > 80) gs = 0.5; if (scale > 150) gs = 0.25;
    ctx.strokeStyle = '#E5E4DF';
    ctx.lineWidth = 0.5;
    const sx = Math.floor((centerX - w / 2 / scale) / gs) * gs;
    const ex = Math.ceil((centerX + w / 2 / scale) / gs) * gs;
    const sy = Math.floor((centerY - h / 2 / scale) / gs) * gs;
    const ey = Math.ceil((centerY + h / 2 / scale) / gs) * gs;
    ctx.beginPath();
    for (let x = sx; x <= ex; x += gs) { const cx = toCanvasX(x); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); }
    for (let y = sy; y <= ey; y += gs) { const cy = toCanvasY(y); ctx.moveTo(0, cy); ctx.lineTo(w, cy); }
    ctx.stroke();
    // 坐標軸
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 1.5;
    const ay = toCanvasY(0);
    if (ay >= 0 && ay <= h) { ctx.beginPath(); ctx.moveTo(0, ay); ctx.lineTo(w, ay); ctx.stroke(); }
    const ax = toCanvasX(0);
    if (ax >= 0 && ax <= w) { ctx.beginPath(); ctx.moveTo(ax, 0); ctx.lineTo(ax, h); ctx.stroke(); }
    // 刻度標籤
    ctx.fillStyle = '#888';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    for (let x = sx; x <= ex; x += gs) {
        if (Math.abs(x) < 0.001) continue;
        const cx = toCanvasX(x);
        const ly = Math.min(Math.max(ay + 14, 14), h - 4);
        ctx.fillText(+x.toFixed(2) + '', cx, ly);
    }
    ctx.textAlign = 'right';
    for (let y = sy; y <= ey; y += gs) {
        if (Math.abs(y) < 0.001) continue;
        const cy = toCanvasY(y);
        const lx = Math.min(Math.max(ax - 4, 28), w - 4);
        ctx.fillText(+y.toFixed(2) + '', lx, cy + 4);
    }
    if (ax >= 0 && ax <= w && ay >= 0 && ay <= h) { ctx.textAlign = 'right'; ctx.fillText('O', ax - 4, ay + 14); }
    // 繪製函數曲線
    plotterFunctions.forEach((func, idx) => {
        if (!plotter.activeFunctions.has(idx)) return;
        ctx.strokeStyle = func.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        let started = false;
        for (let px = 0; px < w; px += 0.5) {
            const wx = centerX + (px - w / 2) / scale;
            let wy;
            try { wy = func.fn(wx); } catch { started = false; continue; }
            if (!isFinite(wy) || Math.abs(wy) > 1e6) { started = false; continue; }
            const cy = toCanvasY(wy);
            if (!started) { ctx.moveTo(px, cy); started = true; } else { ctx.lineTo(px, cy); }
        }
        ctx.stroke();
    });
}

function togglePlotterFunc(idx) {
    if (plotter.activeFunctions.has(idx)) plotter.activeFunctions.delete(idx);
    else plotter.activeFunctions.add(idx);
    document.querySelectorAll('.plotter-func-btn').forEach((btn, i) => {
        btn.classList.toggle('active', plotter.activeFunctions.has(i));
        btn.style.borderColor = plotter.activeFunctions.has(i) ? plotterFunctions[i].color : '';
        btn.style.color = plotter.activeFunctions.has(i) ? plotterFunctions[i].color : '';
    });
    drawPlotter();
}

function plotterZoom(factor) {
    plotter.scale = Math.max(5, Math.min(200, plotter.scale * factor));
    drawPlotter();
}

function plotterReset() {
    plotter.centerX = 0; plotter.centerY = 0; plotter.scale = 40;
    drawPlotter();
}

// ===== 單位換算器 =====
const unitCategories = {
    length: { name: '長度', base: '米(m)', units: [
        { name: '毫米(mm)', factor: 0.001 }, { name: '厘米(cm)', factor: 0.01 },
        { name: '分米(dm)', factor: 0.1 }, { name: '米(m)', factor: 1 },
        { name: '千米(km)', factor: 1000 }, { name: '英寸(in)', factor: 0.0254 },
        { name: '英尺(ft)', factor: 0.3048 }, { name: '碼(yd)', factor: 0.9144 },
        { name: '英里(mi)', factor: 1609.344 }
    ]},
    area: { name: '面積', base: '平方米(m²)', units: [
        { name: 'mm²', factor: 1e-6 }, { name: 'cm²', factor: 1e-4 },
        { name: 'm²', factor: 1 }, { name: 'km²', factor: 1e6 },
        { name: '公頃(ha)', factor: 1e4 }, { name: '畝', factor: 666.667 },
        { name: '英畝(ac)', factor: 4046.856 }
    ]},
    volume: { name: '體積', base: '升(L)', units: [
        { name: '毫升(mL)', factor: 0.001 }, { name: '升(L)', factor: 1 },
        { name: '立方米(m³)', factor: 1000 }, { name: '加侖(gal)', factor: 3.785 },
        { name: '品脫(pt)', factor: 0.473 }
    ]},
    weight: { name: '重量', base: '克(g)', units: [
        { name: '毫克(mg)', factor: 0.001 }, { name: '克(g)', factor: 1 },
        { name: '千克(kg)', factor: 1000 }, { name: '噸(t)', factor: 1e6 },
        { name: '磅(lb)', factor: 453.592 }, { name: '盎司(oz)', factor: 28.35 }
    ]},
    temperature: { name: '溫度', base: '°C', units: [
        { name: '攝氏(°C)' }, { name: '華氏(°F)' }, { name: '開爾文(K)' }
    ]}
};

let currentUnitCat = 'length';

function switchUnitCategory(cat) {
    currentUnitCat = cat;
    document.querySelectorAll('.unit-cat-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.cat === cat));
    const units = unitCategories[cat].units;
    const opts = units.map((u, i) => `<option value="${i}">${u.name}</option>`).join('');
    const fromSel = document.getElementById('unit-from');
    const toSel = document.getElementById('unit-to');
    if (fromSel) fromSel.innerHTML = opts;
    if (toSel) { toSel.innerHTML = opts; if (units.length > 1) toSel.selectedIndex = 1; }
    convertUnit();
}

function convertUnit() {
    const val = parseFloat(document.getElementById('unit-input').value);
    const fi = parseInt(document.getElementById('unit-from').value);
    const ti = parseInt(document.getElementById('unit-to').value);
    const resEl = document.getElementById('unit-result');
    if (isNaN(val)) { if (resEl) resEl.textContent = '—'; return; }
    let result;
    if (currentUnitCat === 'temperature') {
        let c;
        if (fi === 0) c = val; else if (fi === 1) c = (val - 32) * 5 / 9; else c = val - 273.15;
        if (ti === 0) result = c; else if (ti === 1) result = c * 9 / 5 + 32; else result = c + 273.15;
    } else {
        const cat = unitCategories[currentUnitCat];
        result = val * cat.units[fi].factor / cat.units[ti].factor;
    }
    if (resEl) {
        if (Math.abs(result) >= 1e8 || (Math.abs(result) < 1e-6 && result !== 0)) resEl.textContent = result.toExponential(6);
        else resEl.textContent = parseFloat(result.toPrecision(10));
    }
}

function swapUnits() {
    const f = document.getElementById('unit-from');
    const t = document.getElementById('unit-to');
    const tmp = f.value; f.value = t.value; t.value = tmp;
    convertUnit();
}

// ===== 互動解題系統 =====
const interactiveProblems = [
    { id:1, category:'代數', difficulty:'中等', question:'解方程 2x² - 7x + 3 = 0', hint:'使用求根公式，先找出 a、b、c 的值。', approach:'1. 判別 a=2, b=-7, c=3\n2. 計算判別式 Δ = b²-4ac\n3. 代入求根公式 x = (-b ± √Δ) / 2a', solution:'a=2, b=-7, c=3\nΔ = 49 - 24 = 25 > 0\nx = (7 ± 5) / 4\nx₁ = 3, x₂ = 1/2', answer:'x₁=3, x₂=1/2' },
    { id:2, category:'代數', difficulty:'困難', question:'已知 x₁, x₂ 是方程 x² - 4x + 1 = 0 的兩根，求 x₁³ + x₂³ 的值。', hint:'利用韋達定理和立方和公式。', approach:'1. 由韋達定理：x₁+x₂=4, x₁·x₂=1\n2. 立方和公式：x₁³+x₂³ = (x₁+x₂)³ - 3x₁x₂(x₁+x₂)\n3. 代入計算', solution:'x₁+x₂=4, x₁x₂=1\nx₁³+x₂³ = 4³ - 3×1×4 = 64-12 = 52', answer:'52' },
    { id:3, category:'數列', difficulty:'中等', question:'等差數列 {aₙ} 中，a₃=7, a₇=15，求 a₁ 和公差 d。', hint:'利用通項公式列方程組。', approach:'1. a₃ = a₁ + 2d = 7\n2. a₇ = a₁ + 6d = 15\n3. 兩式相減求 d，再求 a₁', solution:'a₇ - a₃ = 4d = 8 → d = 2\na₁ = 7 - 2×2 = 3', answer:'a₁=3, d=2' },
    { id:4, category:'數列', difficulty:'困難', question:'求等比數列 1, -2, 4, -8, ... 的前 8 項和。', hint:'這是一個公比為 -2 的等比數列。', approach:'1. a₁=1, q=-2, n=8\n2. 使用求和公式 Sₙ = a₁(1-qⁿ)/(1-q)\n3. 注意 q 為負數的計算', solution:'S₈ = 1×(1-(-2)⁸)/(1-(-2))\n= (1-256)/3\n= -255/3 = -85', answer:'-85' },
    { id:5, category:'三角', difficulty:'中等', question:'已知 sinα = 3/5，且 α 為第二象限角，求 cosα 和 tanα。', hint:'利用 sin²α + cos²α = 1，注意象限符號。', approach:'1. 由恆等式 cos²α = 1 - sin²α\n2. α 在第二象限，cosα < 0\n3. tanα = sinα/cosα', solution:'cosα = -√(1-9/25) = -4/5\ntanα = (3/5)/(-4/5) = -3/4', answer:'cosα=-4/5, tanα=-3/4' },
    { id:6, category:'三角', difficulty:'困難', question:'求 sin15° 的值。', hint:'利用 15° = 45° - 30° 和差角公式。', approach:'1. sin15° = sin(45°-30°)\n2. 展開 sin(α-β) = sinαcosβ - cosαsinβ\n3. 代入特殊值計算', solution:'sin15° = sin45°cos30° - cos45°sin30°\n= (√2/2)(√3/2) - (√2/2)(1/2)\n= (√6 - √2)/4', answer:'(√6-√2)/4' },
    { id:7, category:'導數', difficulty:'中等', question:'求 f(x) = x³ - 6x² + 9x + 1 的單調遞增區間。', hint:'求導數後分析正負號。', approach:'1. 求 f\'(x)\n2. 令 f\'(x) > 0\n3. 解不等式得單調遞增區間', solution:"f'(x) = 3x² - 12x + 9 = 3(x²-4x+3) = 3(x-1)(x-3)\nf'(x) > 0 ⟹ x < 1 或 x > 3\n單調遞增區間：(-∞,1)∪(3,+∞)", answer:'(-∞,1)∪(3,+∞)' },
    { id:8, category:'導數', difficulty:'困難', question:'求 f(x) = x·eˣ 的極值。', hint:"使用乘法法則 (uv)' = u'v + uv'。", approach:"1. f'(x) = eˣ + x·eˣ = (1+x)eˣ\n2. 令 f'(x) = 0，因 eˣ>0 故 x = -1\n3. 分析 x=-1 左右導數符號", solution:"f'(x) = (1+x)eˣ\n令 f'(x)=0 ⟹ x=-1\nx<-1: f'<0 遞減；x>-1: f'>0 遞增\n故 x=-1 處取極小值 f(-1) = -1/e", answer:'極小值 -1/e (x=-1)' },
    { id:9, category:'積分', difficulty:'中等', question:'計算 ∫₀¹ (2x + 1) dx', hint:'分別對各項積分後代入上下限。', approach:'1. 利用冪函數積分公式\n2. 分別積分 2x 和 1\n3. 代入上下限', solution:'∫₀¹(2x+1)dx = [x²+x]₀¹ = (1+1)-(0+0) = 2', answer:'2' },
    { id:10, category:'積分', difficulty:'困難', question:'計算 ∫₀^(π/2) sin²x dx', hint:'利用二倍角公式降冪。', approach:'1. sin²x = (1-cos2x)/2\n2. 分別積分兩項\n3. 代入上下限', solution:'∫₀^(π/2) sin²x dx\n= ∫₀^(π/2) (1-cos2x)/2 dx\n= [x/2 - sin2x/4]₀^(π/2)\n= π/4', answer:'π/4' },
    { id:11, category:'解析幾何', difficulty:'中等', question:'求過點 (2,3) 且斜率為 -2 的直線方程。', hint:'使用點斜式 y - y₀ = k(x - x₀)。', approach:'1. 點斜式：y - 3 = -2(x - 2)\n2. 展開整理', solution:'y - 3 = -2(x - 2)\ny - 3 = -2x + 4\n2x + y - 7 = 0', answer:'2x + y - 7 = 0' },
    { id:12, category:'解析幾何', difficulty:'困難', question:'求圓心為 (3,-2)，且過點 (0,1) 的圓的方程。', hint:'半徑等於圓心到圓上一點的距離。', approach:'1. r = √((0-3)²+(1+2)²)\n2. 代入標準方程', solution:'r = √(9+9) = 3√2\n圓方程：(x-3)²+(y+2)² = 18', answer:'(x-3)²+(y+2)²=18' },
    { id:13, category:'概率', difficulty:'中等', question:'從 1 到 10 的自然數中隨機取一個數，求取到質數的概率。', hint:'先列舉 1~10 中的質數。', approach:'1. 1~10 中質數：2,3,5,7\n2. 共 4 個質數\n3. P = 4/10 = 2/5', solution:'質數有 2,3,5,7 共 4 個\nP = 4/10 = 2/5', answer:'2/5' },
    { id:14, category:'概率', difficulty:'困難', question:'擲兩枚骰子，求點數之和為 7 的概率。', hint:'列舉所有和為 7 的組合。', approach:'1. 總事件數 6×6=36\n2. 和為7的組合：(1,6)(2,5)(3,4)(4,3)(5,2)(6,1)\n3. P = 6/36', solution:'和為7的組合共6種\nP = 6/36 = 1/6', answer:'1/6' },
    { id:15, category:'代數', difficulty:'簡單', question:'化簡 (2x+3)² - (2x-3)²', hint:'使用平方差公式或直接展開。', approach:'方法一：平方差公式 a²-b²=(a+b)(a-b)\n方法二：直接展開相減', solution:'方法一：(2x+3+2x-3)(2x+3-2x+3) = 4x·6 = 24x\n方法二：4x²+12x+9 - 4x²+12x-9 = 24x', answer:'24x' }
];

let currentIPIndex = 0;
let ipFiltered = [...interactiveProblems];
let ipShowFavoritesOnly = false;
let ipRevealed = { hint: false, approach: false, solution: false };

// 計時器
let timerState = { running: false, seconds: 0, interval: null };

function toggleTimer() {
    if (timerState.running) {
        clearInterval(timerState.interval);
        timerState.running = false;
        document.getElementById('timer-toggle').textContent = '▶ 繼續';
    } else {
        timerState.interval = setInterval(() => {
            timerState.seconds++;
            updateTimerDisplay();
        }, 1000);
        timerState.running = true;
        document.getElementById('timer-toggle').textContent = '⏸ 暫停';
    }
}

function resetTimer() {
    clearInterval(timerState.interval);
    timerState.running = false;
    timerState.seconds = 0;
    updateTimerDisplay();
    document.getElementById('timer-toggle').textContent = '▶ 開始';
}

function updateTimerDisplay() {
    const m = Math.floor(timerState.seconds / 60).toString().padStart(2, '0');
    const s = (timerState.seconds % 60).toString().padStart(2, '0');
    const el = document.getElementById('timer-display');
    if (el) el.textContent = `${m}:${s}`;
}

// 收藏夾
function getFavorites() {
    try { return JSON.parse(localStorage.getItem('mathFavorites') || '[]'); } catch { return []; }
}

function toggleFavorite(id) {
    let favs = getFavorites();
    const idx = favs.indexOf(id);
    if (idx > -1) favs.splice(idx, 1);
    else favs.push(id);
    localStorage.setItem('mathFavorites', JSON.stringify(favs));
    renderInteractiveCard();
}

function showFavoritesOnly() {
    ipShowFavoritesOnly = !ipShowFavoritesOnly;
    filterInteractive();
}

function filterInteractive() {
    const cat = document.getElementById('ip-category').value;
    const diff = document.getElementById('ip-difficulty').value;
    ipFiltered = interactiveProblems.filter(p => {
        if (cat !== 'all' && p.category !== cat) return false;
        if (diff !== 'all' && p.difficulty !== diff) return false;
        if (ipShowFavoritesOnly && !getFavorites().includes(p.id)) return false;
        return true;
    });
    currentIPIndex = 0;
    renderInteractiveCard();
}

function loadNextInteractive() {
    if (!ipFiltered.length) return;
    currentIPIndex = (currentIPIndex + 1) % ipFiltered.length;
    ipRevealed = { hint: false, approach: false, solution: false };
    resetTimer();
    renderInteractiveCard();
}

function revealLevel(level) {
    ipRevealed[level] = true;
    renderInteractiveCard();
}

function renderInteractiveCard() {
    const card = document.getElementById('interactive-card');
    if (!ipFiltered.length) {
        card.innerHTML = '<div class="ip-empty">暫無符合條件的題目</div>';
        return;
    }
    const p = ipFiltered[currentIPIndex];
    const isFav = getFavorites().includes(p.id);
    const diffClass = p.difficulty === '簡單' ? 'ip-diff-easy' : p.difficulty === '中等' ? 'ip-diff-med' : 'ip-diff-hard';

    let html = `<div class="ip-question-area">
        <div class="ip-meta">
            <span class="ip-cat">${p.category}</span>
            <span class="ip-diff ${diffClass}">${p.difficulty}</span>
            <span class="ip-counter">${currentIPIndex + 1} / ${ipFiltered.length}</span>
            <button class="ip-fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${p.id})">${isFav ? '★' : '☆'}</button>
        </div>
        <div class="ip-question">${p.question}</div>
        <div class="ip-actions">`;

    if (!ipRevealed.hint) {
        html += `<button class="btn btn-math-outline btn-sm" onclick="revealLevel('hint')">💡 顯示提示</button>`;
    }
    if (ipRevealed.hint && !ipRevealed.approach) {
        html += `<button class="btn btn-math-outline btn-sm" onclick="revealLevel('approach')">🧠 顯示思路</button>`;
    }
    if (ipRevealed.approach && !ipRevealed.solution) {
        html += `<button class="btn btn-math-primary btn-sm" onclick="revealLevel('solution')">📝 顯示完整解</button>`;
    }
    html += `</div></div>`;

    if (ipRevealed.hint) {
        html += `<div class="ip-level ip-level-hint"><div class="ip-level-label">💡 提示</div><div class="ip-level-content">${p.hint}</div></div>`;
    }
    if (ipRevealed.approach) {
        html += `<div class="ip-level ip-level-approach"><div class="ip-level-label">🧠 解題思路</div><pre class="ip-level-content">${p.approach}</pre></div>`;
    }
    if (ipRevealed.solution) {
        html += `<div class="ip-level ip-level-solution"><div class="ip-level-label">📝 完整解答</div><pre class="ip-level-content">${p.solution}</pre></div>`;
        html += `<div class="ip-answer">答案：${p.answer}</div>`;
        html += `<div class="ip-nav"><button class="btn btn-math-primary" onclick="loadNextInteractive()">下一題 →</button></div>`;
        // 記錄完成
        recordProblemAttempt(p, true);
    }

    card.innerHTML = html;
}

// ===== 學習數據追蹤 =====
function getLearningData() {
    try { return JSON.parse(localStorage.getItem('mathLearningData') || '{}'); } catch { return {}; }
}

function saveLearningData(data) {
    localStorage.setItem('mathLearningData', JSON.stringify(data));
}

function recordProblemAttempt(problem, completed) {
    const data = getLearningData();
    if (!data[problem.category]) data[problem.category] = { total: 0, correct: 0, problems: [] };
    data[problem.category].total++;
    if (completed) data[problem.category].correct++;
    if (!data[problem.category].problems.find(p => p.id === problem.id)) {
        data[problem.category].problems.push({ id: problem.id, question: problem.question, answer: problem.answer });
    }
    saveLearningData(data);
}

function recordTestResult(category, correct, question, userAnswer, correctAnswer) {
    const data = getLearningData();
    if (!data[category]) data[category] = { total: 0, correct: 0, problems: [] };
    data[category].total++;
    if (correct) data[category].correct++;
    if (!correct) {
        // 加入錯題本
        addErrorToBook(category, question, userAnswer, correctAnswer);
    }
    saveLearningData(data);
    renderDashboard();
}

function addErrorToBook(category, question, userAnswer, correctAnswer) {
    let errors = getErrorBook();
    const exists = errors.find(e => e.question === question);
    if (!exists) {
        errors.push({ category, question, userAnswer, correctAnswer, date: new Date().toLocaleDateString(), tags: [category] });
        localStorage.setItem('mathErrorBook', JSON.stringify(errors));
    }
}

function getErrorBook() {
    try { return JSON.parse(localStorage.getItem('mathErrorBook') || '[]'); } catch { return []; }
}

// ===== 個人儀表板 =====
const radarCategories = ['代數', '數列', '三角', '導數', '積分', '解析幾何', '概率'];

function renderDashboard() {
    renderRadarChart();
    renderProgressBars();
    renderErrorBook('all');
}

function renderRadarChart() {
    const canvas = document.getElementById('radar-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const data = getLearningData();
    const n = radarCategories.length;
    const cx = 200, cy = 200, maxR = 150;

    ctx.clearRect(0, 0, 400, 400);

    // 繪製背景網格
    for (let level = 1; level <= 5; level++) {
        const r = maxR * level / 5;
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
            const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = level === 5 ? '#C2D4C2' : '#E0E8E0';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // 繪製軸線和標籤
    for (let i = 0; i < n; i++) {
        const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
        const ex = cx + maxR * Math.cos(angle);
        const ey = cy + maxR * Math.sin(angle);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = '#C2D4C2';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 標籤
        const lx = cx + (maxR + 28) * Math.cos(angle);
        const ly = cy + (maxR + 28) * Math.sin(angle);
        ctx.fillStyle = '#1A2E1A';
        ctx.font = '13px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(radarCategories[i], lx, ly);
    }

    // 繪製數據區域
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
        const idx = i % n;
        const cat = radarCategories[idx];
        const catData = data[cat];
        const ratio = catData && catData.total > 0 ? catData.correct / catData.total : 0;
        const r = Math.max(maxR * ratio, 8);
        const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.fillStyle = 'rgba(47,122,75,0.2)';
    ctx.fill();
    ctx.strokeStyle = '#2F7A4B';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 繪製數據點
    for (let i = 0; i < n; i++) {
        const cat = radarCategories[i];
        const catData = data[cat];
        const ratio = catData && catData.total > 0 ? catData.correct / catData.total : 0;
        const r = Math.max(maxR * ratio, 8);
        const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#2F7A4B';
        ctx.fill();
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
}

function renderProgressBars() {
    const container = document.getElementById('progress-list');
    if (!container) return;
    const data = getLearningData();
    let html = '';
    radarCategories.forEach(cat => {
        const catData = data[cat];
        const total = catData ? catData.total : 0;
        const correct = catData ? catData.correct : 0;
        const pct = total > 0 ? Math.round(correct / total * 100) : 0;
        const barColor = pct >= 70 ? '#2F7A4B' : pct >= 40 ? '#8B6914' : '#B83B3B';
        html += `<div class="progress-item">
            <div class="progress-label"><span>${cat}</span><span class="progress-pct">${pct}% (${correct}/${total})</span></div>
            <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%;background:${barColor}"></div></div>
        </div>`;
    });
    container.innerHTML = html;
}

function renderErrorBook(tag) {
    const errors = getErrorBook();
    const container = document.getElementById('error-list');
    if (!container) return;
    const filtered = tag === 'all' ? errors : errors.filter(e => e.tags && e.tags.includes(tag));
    if (!filtered.length) {
        container.innerHTML = '<p class="error-empty">尚無錯題記錄，完成測驗後自動收集</p>';
        return;
    }
    container.innerHTML = filtered.map((e, i) => `
        <div class="error-item">
            <div class="error-item-tags">${(e.tags||[]).map(t => `<span class="error-tag">${t}</span>`).join('')}</div>
            <div class="error-item-question">${e.question}</div>
            <div class="error-item-detail"><span class="error-wrong">你的答案：${e.userAnswer || '未作答'}</span><span class="error-correct">正確答案：${e.correctAnswer}</span></div>
            <div class="error-item-date">${e.date}</div>
            <button class="btn btn-math-outline btn-sm" onclick="removeError(${i})">移除</button>
        </div>
    `).join('');
    // 更新標籤按鈕
    updateErrorTagButtons(errors);
}

function updateErrorTagButtons(errors) {
    const bar = document.querySelector('.error-filter-bar');
    if (!bar) return;
    const tags = new Set();
    errors.forEach(e => (e.tags||[]).forEach(t => tags.add(t)));
    bar.innerHTML = `<button class="error-tag-btn active" data-tag="all" onclick="filterErrors('all')">全部</button>` +
        [...tags].map(t => `<button class="error-tag-btn" data-tag="${t}" onclick="filterErrors('${t}')">${t}</button>`).join('');
}

function filterErrors(tag) {
    document.querySelectorAll('.error-tag-btn').forEach(b => b.classList.toggle('active', b.dataset.tag === tag));
    renderErrorBook(tag);
}

function removeError(idx) {
    let errors = getErrorBook();
    errors.splice(idx, 1);
    localStorage.setItem('mathErrorBook', JSON.stringify(errors));
    renderErrorBook('all');
}

// ===== 資源工具頁 =====
let currentResourceTab = 'cheatsheet';

function switchResourceTab(tab) {
    currentResourceTab = tab;
    document.querySelectorAll('.resource-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.rtab === tab));
    document.querySelectorAll('.resource-content').forEach(c => c.classList.remove('active'));
    const el = document.getElementById('resource-' + tab);
    if (el) el.classList.add('active');
    if (tab === 'cheatsheet') renderCheatSheet();
    if (tab === 'search') { renderSearchResults(''); document.getElementById('formula-search-input').value = ''; }
    if (tab === 'examples') renderResourceExamples();
}

function renderCheatSheet() {
    const grid = document.getElementById('cheatsheet-grid');
    if (!grid) return;
    const categories = ['代數', '數列', '三角', '導數', '積分', '解析幾何', '概率'];
    grid.innerHTML = categories.map(cat => {
        const items = formulaData.filter(f => f.category === cat);
        return `<div class="cheatsheet-section">
            <h4 class="cheatsheet-cat">${cat}</h4>
            <div class="cheatsheet-items">${items.map(f =>
                `<div class="cheatsheet-item"><span class="cs-name">${f.name}</span><span class="cs-formula">${f.formula}</span></div>`
            ).join('')}</div>
        </div>`;
    }).join('');
}

function searchFormula() {
    const query = document.getElementById('formula-search-input').value.trim();
    renderSearchResults(query);
}

function renderSearchResults(query) {
    const container = document.getElementById('formula-search-results');
    if (!container) return;
    let results = formulaData;
    if (query) {
        const q = query.toLowerCase();
        results = formulaData.filter(f => f.name.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q) || f.category.toLowerCase().includes(q));
    }
    if (!results.length) {
        container.innerHTML = '<p class="search-empty">未找到匹配的公式</p>';
        return;
    }
    container.innerHTML = results.map(f => `
        <div class="formula-search-item">
            <span class="fsi-cat">${f.category}</span>
            <span class="fsi-name">${f.name}</span>
            <span class="fsi-formula">${f.formula}</span>
            <span class="fsi-note">${f.note}</span>
        </div>
    `).join('');
}

function renderResourceExamples() {
    const bar = document.getElementById('example-filter-bar');
    const cards = document.getElementById('example-cards');
    if (!bar || !cards) return;

    const cats = ['全部', '簡單', '中等', '困難'];
    bar.innerHTML = cats.map((c, i) =>
        `<button class="example-filter-btn${i===0?' active':''}" onclick="filterResourceExamples('${c}', this)">${c}</button>`
    ).join('');

    renderExampleCards('全部');
}

function filterResourceExamples(diff, btn) {
    document.querySelectorAll('.example-filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderExampleCards(diff);
}

function renderExampleCards(diff) {
    const cards = document.getElementById('example-cards');
    if (!cards) return;
    const filtered = diff === '全部' ? mathExamples : mathExamples.filter(e => e.difficulty === diff);
    cards.innerHTML = filtered.map((e, i) => `
        <div class="example-card" id="res-example-${i}">
            <div class="example-card-header">
                <span class="example-card-diff ${e.difficulty === '簡單' ? 'ip-diff-easy' : e.difficulty === '中等' ? 'ip-diff-med' : 'ip-diff-hard'}">${e.difficulty}</span>
                <h4>${e.title}</h4>
            </div>
            <div class="example-card-body" id="res-example-body-${i}" style="display:none">
                <pre class="example-card-content">${e.content}</pre>
            </div>
            <button class="btn btn-math-outline btn-sm" onclick="toggleResourceExample(${i})">展開詳解 ▾</button>
        </div>
    `).join('');
}

function toggleResourceExample(idx) {
    const body = document.getElementById(`res-example-body-${idx}`);
    const card = document.getElementById(`res-example-${idx}`);
    const btn = card.querySelector('.btn');
    if (body.style.display === 'none') {
        body.style.display = 'block';
        btn.textContent = '收起詳解 ▴';
    } else {
        body.style.display = 'none';
        btn.textContent = '展開詳解 ▾';
    }
}


function init() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
    updateWordCard();
    updateIdiomCard();
    updateLitCard();
    loadLitNavDots();
    loadWritingList();
    updateVocabCard();
    loadGrammarList();
    loadFormulaCategories();
    updateFormulaCard();
    loadExampleList();
    loadGeometryList();
    initPlotter();
    switchUnitCategory('length');
    refreshDailySentence();
    // 互動解題
    filterInteractive();
    // 儀表板
    renderDashboard();
    // 資源工具
    renderCheatSheet();
    renderSearchResults('');
    renderResourceExamples();
}

document.addEventListener('DOMContentLoaded', init);
