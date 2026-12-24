// 从 public/index.html 生成英文版 public/en/index.html。漏译或译文对不上时直接报错。
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const root=new URL('../public/',import.meta.url);
let t=readFileSync(new URL('index.html',root),'utf8');
const tr=[
['<html lang="zh-CN"','<html lang="en"'],['<title>锻一把刀</title>','<title>Forge a Knife</title>'],
[/<meta name="claude:search" content="[^"]*">/,'<meta name="claude:search" content="A relaxing portrait phone game about forging a knife. Pick one of five real knife steels, heat it by color and temperature, hammer it to shape, quench it in water, oil or aluminum plates, temper, grind and polish it, then test it on fruit and bamboo. Every blade turns out different. A calm blacksmith and bladesmithing simulator.">'],
['手机竖屏的锻刀解压小游戏：选钢、烧红、锤打、淬火、回火、打磨、试刀。','A relaxing knife-forging game for your phone: pick a steel, heat, hammer, quench, temper, polish and cut.'],
['hreflang="en" href="en/"','hreflang="zh-CN" href="../"'],['href="en/" lang="en">English<','href="../" lang="zh-CN">中文<'],
['family=Ma+Shan+Zheng','family=Grenze+Gotisch:wght@600'],[/font:400 (\d+px\/[\d.]+) "Ma Shan Zheng","Kaiti SC","STKaiti",KaiTi,serif/g,'font:600 $1 "Grenze Gotisch",Georgia,serif'],
['aria-label="声音开关"','aria-label="Sound on or off"'],
['用什么淬火？','Quench in what?'],['挑一块钢','Pick your steel'],['钢不同，火候不同，磨出来也不同。','Each one forges and polishes differently.'],['>再锻一把<','>Forge another<'],['🎬 精修刀口 +5 分','🎬 Master polish +5'],
["['烧红','按住，给炉子鼓风']","['Heat','Hold to pump the bellows']"],["['锤打','点刀身，或按住不放']","['Hammer','Tap the blade, or just hold']"],
["['淬火加热','再烧一次，这回要准']","['Reheat','Hit the exact heat this time']"],["['淬火','往下拖，一口气浸到底']","['Quench','Drag down in one plunge']"],["['回火','按住慢慢烤，看颜色']","['Temper','Hold gently, watch the color']"],
["['打磨','上下推磨石']","['Grind','Rub the stone up and down']"],["['擦亮','一把擦到底']","['Polish','Wipe it in one long stroke']"],["['试刀','划开它']","['Cut test','Swipe to slice']"],["['抱歉','这台设备的浏览器画不出这个游戏']","['Sorry','This browser can’t draw the game']"],
['1084 高碳钢','1084 carbon steel'],['最听话，火候宽，新手首选','Forgiving, great first knife'],['拉丝钢面，用久了会发蓝灰','Brushed, turns blue-gray with use'],
['5160 弹簧钢','5160 spring steel'],['最耐摔打，砍硬物不崩口','Toughest of all, shrugs off hard chops'],['刀背留着锻打的黑皮','Black forge scale left on the spine'],
['1084＋15N20 花纹钢','1084 + 15N20 Damascus'],['两种钢叠打，花纹每把不同','Layered, a new pattern every time'],['含镍的亮层和暗层交错','Bright nickel layers between dark ones'],
['1095 覆土烧刃','1095 clay-hardened'],['水淬出刃纹，但可能裂','Water brings out a hamon, or a crack'],['刀刃上一道云雾状的刃纹','A misty hamon along the edge'],
['AEB-L 不锈钢','AEB-L stainless'],['不生锈，但要烧到一千多度','Won’t rust, but needs over 1000°C'],['镜面，切完柠檬照样亮','Mirror finish, even after lemons'],
["name:'水'","name:'Water'"],['最快。硬得透，也最容易裂','Fastest. Hardest blade, highest crack risk'],["name:'快油'","name:'Fast oil'"],['快而稳，多数碳钢用它','Quick and safe, right for most carbon steels'],["name:'铝板夹冷'","name:'Aluminum plates'"],['慢而平直，碳钢会淬不硬','Slow and straight, too slow for carbon steel'],
["'主厨刀'","'chef’s knife'"],["'三德刀'","'santoku'"],["'尖刀'","'utility knife'"],
["['流水纹','梯纹','雨滴纹','扭转纹']","['flowing-pattern','ladder-pattern','raindrop-pattern','twist-pattern']"],
["'胡桃木'","'walnut'"],["'黄杨木'","'boxwood'"],["'乌木'","'ebony'"],["'花梨木'","'rosewood'"],
['往下拖，夹进铝板','Drag it between the plates'],
['${steel.name}冷得慢也能淬硬。','${steel.name} hardens even when cooled slowly.'],['${steel.name}容易淬硬，冷太快反而会裂。','${steel.name} hardens easily. Cool it too fast and it cracks.'],['1095 必须冷得快。水出的刃纹最漂亮，油更保险。','1095 must cool fast. Water gives the best hamon, oil is safer.'],['${steel.name}要冷得快，又怕太猛。','${steel.name} needs a fast quench, but not a brutal one.'],
['磁铁失灵','Magnet lets go'],['太热了，松手让它落一落','Too hot, let go for a moment'],['火色到了，稳住','Good color, hold it there'],['到了，点按着稳住','That’s it, tap to hold it'],['再吹一点','A little more air'],
['快了，盯着颜色','Close now, watch the color'],['浅麦黄，松手','Pale straw, let go'],['过了，刀会变软','Too far, the edge will soften'],
['回火到浅麦黄就松手，颜色变深刀就软了','Next time, stop tempering at pale straw. Darker colors mean a softer edge'],['锻打那一火烧过了头，下次看到橙色就稳住','The forging heat ran too hot. Next time, hold it at orange'],['淬火前烧过了头，晶粒变粗，下次少吹一点','It overheated before the quench and the grain grew coarse. Next time, use less air'],['冷得不够快，没淬硬，换快油或水试试','It cooled too slowly to harden. Try fast oil or water'],['浸得慢了会弯，下次一口气拖到底','A slow plunge bends the blade. Next time, go in one motion'],['水太猛，裂了。换快油更稳','Water was too harsh and it cracked. Fast oil is safer'],['过热又急冷，裂了一道','Overheated, then cooled fast, so it cracked'],
['`最好 ${best[s.id]} 分`','`Best ${best[s.id]}`'],["'第一把推荐'","'Start here'"],["'难度 '","''"],
['凉了，回炉再烧一火','Too cold, back in the fire'],['不够利，再来一刀','Not sharp enough, cut again'],['刃口崩了一点','The edge chipped'],['劈开了，刃口没事','Clean split, edge is fine'],['叮的一声，裂了','Ping! It cracked'],
["'有故事的刀'","'Flawed beauty'"],["'名刀出炉'","'Masterpiece'"],["'好刀'","'Fine blade'"],["'趁手的刀'","'Solid knife'"],["'练手刀'","'Practice piece'"],['` ${k.score}分`','`, ${k.score}`'],
["'水淬刃纹'","'bold-hamon'"],["'淡刃纹'","'faint-hamon'"],["'没有刃纹'","'plain'"],["'黑皮刀背'","'forge-finished'"],["'镜面'","'mirror-polished'"],["'拉丝面'","'brushed'"],
["`${steel.name}，${look}${SHAPES[k.shape].n}，${WOODS[k.wood][0]}柄${old&&k.score>old?'，新纪录':''}。`","`${steel.name}: ${look} ${SHAPES[k.shape].n}, ${WOODS[k.wood][0]} handle${old&&k.score>old?'. New best!':'.'}`"],
["'硬度'","'Hardness'"],["'锋利'","'Sharpness'"],["'耐用'","'Edge life'"],["'韧性'","'Toughness'"],["'防锈'","'Rust-proof'"],
["`${k.hardC}°C 淬火，${bath.name}，回火 ${k.temper}°C，锻打 ${k.heats} 火。`","`Quenched at ${k.hardC}°C (${bath.name.toLowerCase()}), tempered at ${k.temper}°C, forged in ${k.heats} heat${k.heats>1?'s':''}. `"],
["l[1]+'。'","l[1]+'.'"],['这种钢硬而脆，劈硬物会崩。','This steel is hard but brittle, so hard chops chip it.'],['每一步火候都对。','Every heat was right.'],
];
const size=x=>typeof x[0]==='string'?x[0].length:9999;
for(const[a,b]of tr.sort((x,y)=>size(y)-size(x))){
  if(typeof a==='string'?!t.includes(a):!new RegExp(a.source).test(t))throw Error('中文版里找不到：'+a);
  t=typeof a==='string'?t.split(a).join(b):t.replace(a,b);
}
const left=t.split('\n').map((l,i)=>[i+1,l.replace(/\/\/ .*$|\/\/[^'"]*$|\/\*.*?\*\//g,'').replace('lang="zh-CN">中文<','')]).filter(([,l])=>/[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/.test(l));
if(left.length)throw Error('还有没翻译的中文：\n'+left.map(([n,l])=>n+': '+(l.match(/.{0,30}[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]+.{0,20}/)||[l])[0]).join('\n'));
mkdirSync(new URL('en/',root),{recursive:true});writeFileSync(new URL('en/index.html',root),t);console.log('en/index.html ok');
