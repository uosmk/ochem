'use strict';
// ───────── 손으로 푸는 문제: 자리 짚기, 생성물로 고치기, 시약 순서 놓기, mechanism 끝까지 그리기 ─────────
const ACT={},act=(t,q)=>{(ACT[t]??=[]).push({terms:[],smiles:'',page:'',...q})};
const kv=s=>Object.fromEntries((s||'').split(';').filter(Boolean).map(x=>{const i=x.indexOf(':');return[x.slice(0,i).trim(),x.slice(i+1).trim()]}));
// 자리 짚기: 주제~카드|하나(any) 또는 모두(all)|질문|번역|구조|정답 자리|힌트|풀이|자리별 까닭(*는 나머지)
`0~2|any|Tap the atom with two lone pairs.|비공유 전자쌍이 둘인 원자를 누르세요.|NCCO|3|손이 2개인 원자예요.|O는 바깥 전자 6개 중 2개를 결합에 쓰고 4개가 두 쌍으로 남아요.|0:N에는 한 쌍만 있어요.;*:중성 탄소에는 비공유 전자쌍이 없어요.
0~0|any|Tap the atom that forms three bonds.|결합을 3개 만드는 원자를 누르세요.|OCCN|3|손이 3개인 원자를 찾으세요.|중성 N은 결합을 3개 만들어요. 여기서는 C 하나, H 둘이에요.|0:O는 결합을 2개 만들어요.;*:탄소는 결합을 4개 만들어요.
18~2|all|This is 2,3-dibromobutane. Tap both chiral centers.|2,3-dibromobutane이에요. chiral center 둘을 모두 누르세요.|CC(Br)C(Br)C|1,3|가지 넷이 모두 다른 탄소예요.|두 중심이 R과 S로 짝을 이루면 안에 거울면이 생겨 meso 화합물이 돼요.|*:이 자리는 chiral center가 아니에요.
1~2|any|Tap the carbon that has no hydrogens.|수소가 하나도 없는 탄소를 누르세요.|CC(C)(C)CC|1|선이 4개 모인 탄소를 찾으세요.|탄소의 손 4개를 모두 다른 탄소가 잡아서 수소가 없어요.|4:선이 2개라 수소가 2개 숨어 있어요.;*:끝의 탄소는 선이 1개라 수소가 3개예요.
1~2|all|Tap every CH2 carbon.|CH2인 탄소를 모두 누르세요.|CCC(C)CC|1,4|선이 정확히 2개인 탄소예요.|선이 2개면 남은 손 2개에 수소가 붙어 CH2예요.|2:선이 3개라 CH예요.;*:선이 1개라 CH3예요.
1~3|all|Tap every heteroatom.|heteroatom을 모두 누르세요.|OCCCN|0,4|글자로 적힌 원자를 보세요.|탄소와 수소가 아닌 O와 N이 heteroatom이에요.|*:글자가 없는 자리는 탄소예요.
2~1|any|The condensed formula is CH3CH2CH(OH)CH3. Tap the carbon that holds OH.|축약식은 CH3CH2CH(OH)CH3예요. 그림에서 OH가 붙을 탄소를 누르세요.|CCCC|2,1|축약식을 왼쪽부터 덩어리로 끊어 세어 보세요.|CH3, CH2, CH(OH), CH3. 끝에서 두 번째 탄소예요. 사슬을 뒤집으면 어느 쪽에서 세든 같아요.|*:끝의 탄소는 CH3예요. 괄호는 바로 앞의 탄소에 붙어요.
3~3|all|Tap both carbons that can NOT rotate freely.|자유롭게 돌지 못하는 결합의 탄소 둘을 누르세요.|CC=CCO|1,2|두 줄인 곳을 찾으세요.|이중결합은 돌리면 π 결합이 끊어져서 그 자리에 묶여요.|*:단일결합뿐이라 자유롭게 돌아요.
3~0|any|Tap a carbon that has two pi bonds.|π 결합을 2개 가진 탄소를 누르세요.|CC=CCC#C|4,5|세 줄인 곳을 보세요.|삼중결합은 σ 1개와 π 2개예요.|1,2:이중결합에는 π가 1개예요.;*:단일결합에는 π가 없어요.
4~1|all|Tap every sp2 carbon.|sp2 탄소를 모두 누르세요.|CC(=O)C=C|1,3,4|두 줄이 하나 붙은 탄소예요. C=O도 세세요.|이중결합이 하나 있는 탄소는 sp2예요. C=O의 탄소도 마찬가지예요.|0:단일결합만 있어서 sp3예요.;2:산소예요. 탄소만 고르세요.
4~1|all|Tap every sp3 carbon.|sp3 탄소를 모두 누르세요.|CC(=O)CC#N|0,3|단일결합만 있는 탄소예요.|한 줄짜리 결합만 있으면 sp3예요.|1:C=O라서 sp2예요.;4:삼중결합이라 sp예요.;*:탄소가 아니에요.
6~3|all|Tap every atom that shares the negative charge.|음전하를 나눠 가진 원자를 모두 누르세요.|CC(=O)[O-]|2,3|다른 공명 구조를 그려 보세요.|공명으로 산소 둘이 −를 반씩 나눠 가져요.|1:−가 머무는 곳은 산소예요. 탄소는 사이를 이어 줄 뿐이에요.;*:단일결합만 있는 탄소는 공명에 끼지 못해요.
6~3|all|Tap every carbon that shares the positive charge.|양전하를 나눠 가진 탄소를 모두 누르세요.|C=C[CH2+]|0,2|π 전자를 옆으로 옮겨 보세요.|π 전자가 옮겨 가면 +가 반대쪽 끝으로 가요. 양 끝이 나눠 가져요.|1:가운데 탄소는 어느 그림에서도 +를 갖지 않아요.
7~2|any|Tap the carbonyl carbon.|carbonyl 탄소를 누르세요.|COC(=O)CC|2|산소와 두 줄로 이어진 탄소예요.|C=O의 탄소가 carbonyl 탄소예요.|0:산소와 한 줄로만 이어졌어요.;*:C=O의 탄소가 아니에요.
7~3|any|Tap the amide nitrogen.|amide의 질소를 누르세요.|NCCC(=O)NC|5|C=O 바로 옆의 N을 찾으세요.|C=O에 바로 붙은 N이 amide예요. 다른 N은 amine이에요.|0:C=O와 떨어져 있어서 amine이에요.;*:질소가 아니에요.
7~1|any|Tap the ether oxygen.|ether의 산소를 누르세요.|OCCOC|3|양쪽이 모두 탄소인 O예요.|산소 양쪽이 탄소면 ether, 한쪽이 H면 alcohol이에요.|0:한쪽이 H라서 alcohol이에요.;*:탄소예요.
8~2|any|Tap the atom that holds the most acidic H.|가장 산성인 H를 가진 원자를 누르세요.|OCCC(=O)O|5|H가 떠난 뒤 −가 공명으로 퍼지는 곳이에요.|COOH의 H는 pKa 약 5, alcohol은 약 16이에요.|0:alcohol의 H는 pKa 약 16이라 훨씬 약해요.;4:이 O에는 H가 없어요.;*:C–H의 H는 거의 산성이 아니에요.
8~0|any|Tap the atom that takes H⁺ first.|H⁺를 먼저 받는 원자를 누르세요.|OCCN|3|전자쌍을 더 쉽게 내주는 원자예요.|N은 O보다 전자쌍을 덜 세게 붙잡아서 더 센 염기예요.|0:O는 전자쌍을 더 세게 붙잡아 N보다 약한 염기예요.;*:lone pair가 없어요.
9~1|any|Tap carbon 2 of the parent chain.|주사슬의 2번 탄소를 누르세요.|CCCC(C)C|3|가지에 가까운 끝에서 세기 시작하세요.|오른쪽 끝에서 세면 가지가 2번이에요. 2-methylpentane이에요.|1:왼쪽에서 세면 가지가 4번이 돼요. 가지 번호가 작은 쪽에서 세세요.;*:2번 자리가 아니에요.
9~1|all|Tap every carbon of the parent chain.|주사슬의 탄소를 모두 누르세요.|CC(CC)CCC|1,2,3,4,5,6|꺾여도 괜찮아요. 가장 길게 이어지는 길을 찾으세요.|탄소 6개짜리 길이 가장 길어요. 남은 하나가 methyl 가지예요.|0:이 탄소를 지나는 길은 5개짜리예요. 이것이 가지예요.
11~0|any|Tap the chiral center.|chiral center를 누르세요.|CCC(C)CO|2|서로 다른 네 가지가 붙은 탄소예요.|H, CH3, CH2CH3, CH2OH가 모두 달라요.|1,4:H가 둘이라 같은 것이 있어요.;0,3:H가 셋이에요.;*:탄소가 아니에요.
11~0|all|Tap every chiral center.|chiral center를 모두 누르세요.|OC1CCCC(C)C1|1,5|고리를 양쪽으로 돌며 견주어 보세요.|OH가 붙은 탄소와 CH3가 붙은 탄소는 고리를 어느 쪽으로 도느냐가 달라서 넷이 모두 달라요.|*:H가 둘 이상이라 chiral center가 아니에요.
11~0|all|Tap every chiral center.|chiral center를 모두 누르세요.|CC(O)C(Br)CC|1,3|H가 하나만 붙은 탄소부터 보세요.|두 탄소 모두 서로 다른 네 가지를 가졌어요. 입체 이성질체는 최대 4개예요.|*:같은 H가 둘 이상 붙어 있어요.
12~2|any|Tap the electrophilic carbon.|친전자체인 탄소를 누르세요.|CCCBr|2|전자를 빼앗긴 쪽을 찾으세요.|Br이 전자를 당겨서 바로 붙은 탄소가 δ+예요.|3:Br은 전자를 당겨 온 쪽이라 δ−예요.;*:Br과 멀어서 거의 중성이에요.
12~2|any|Tap the atom that gives its electron pair.|전자쌍을 내주는 원자를 누르세요.|CCCN|3|lone pair가 있는 원자예요.|N의 lone pair가 친핵체로 나서요.|*:내줄 lone pair가 없어요.
13~0|any|Tap the leaving group.|이탈기를 누르세요.|OCCCBr|4|떠난 뒤에 편안한 것이에요.|Br⁻는 약한 염기라 잘 떠나요. OH⁻는 강한 염기라 못 떠나요.|0:OH⁻는 강한 염기라 그대로는 거의 못 떠나요.;*:탄소는 떠나지 않아요.
13~1|any|Tap the carbon where SN2 is faster.|SN2가 더 빠른 탄소를 누르세요.|BrCCCC(C)(C)Br|1|뒤쪽이 덜 막힌 곳을 찾으세요.|1차 탄소는 뒤쪽이 열려 있어요. 3차는 막혀서 SN2가 거의 안 돼요.|4:3차라서 뒤쪽이 CH3들로 막혀 있어요.;*:이탈기가 붙은 탄소를 고르세요.
13~3|any|Tap the carbon that forms a carbocation first.|탄소양이온이 먼저 되는 탄소를 누르세요.|BrCCCC(C)(C)Br|4|+를 도와줄 이웃이 많은 쪽이에요.|3차 carbocation이 1차보다 훨씬 안정해서 이쪽 Br이 먼저 떠나요.|1:1차 carbocation은 너무 불안정해서 거의 안 생겨요.;*:이탈기가 붙은 탄소를 고르세요.
14~0|all|Tap every carbon that carries a beta hydrogen.|beta 수소를 가진 탄소를 모두 누르세요.|CC(Br)CC|0,3|이탈기가 붙은 탄소의 바로 옆이에요.|Br이 붙은 탄소가 alpha, 그 이웃이 beta예요.|1:Br이 붙은 alpha 탄소예요.;4:한 칸 더 떨어져 있어요.;*:탄소가 아니에요.
14~5|any|NaOCH2CH3 causes E2. Tap the carbon that loses H for the major product.|NaOCH2CH3로 E2가 일어나요. 주생성물이 되려면 어느 탄소가 H를 잃을까요?|CCC(C)(C)Br|1|더 많이 붙은 alkene이 되는 쪽이에요.|이 탄소가 H를 잃으면 탄소가 셋 붙은 2-methylbut-2-ene이 돼요. Zaitsev rule이에요.|3,4:덜 붙은 alkene이 되어 부생성물이에요.;0:이탈기 옆 탄소가 아니에요.;*:이탈기가 붙은 탄소에는 H가 없어요.
14~5|any|The base is bulky tert-butoxide. Tap a carbon that loses H for the major product.|염기가 부피 큰 tert-butoxide예요. 주생성물이 되려면 어느 탄소가 H를 잃을까요?|CCC(C)(C)Br|3,4|덩치 큰 염기가 쉽게 닿는 H예요.|부피가 커서 바깥쪽 CH3의 H를 떼요. 덜 붙은 2-methylbut-1-ene이 많아요.|1:사슬 안쪽이라 덩치 큰 염기가 닿기 어려워요.;*:beta 탄소가 아니에요.
15~3|any|HBr adds. Tap the carbon that gets H.|HBr이 붙어요. H가 붙는 탄소를 누르세요.|CC(C)=CC|3|수소가 더 많은 탄소예요.|H는 H 많은 탄소로 가고, +는 탄소가 많이 붙은 쪽에 생겨요.|1:H가 없는 탄소예요. 여기에는 Br이 붙어요.;*:이중결합의 탄소가 아니에요.
15~3|any|HBr adds. Tap the carbon that gets Br.|HBr이 붙어요. Br이 붙는 탄소를 누르세요.|CCC=C|2|더 안정한 +가 생기는 자리예요.|2차 carbocation이 생기는 탄소에 Br⁻가 붙어요.|3:끝 탄소에는 H가 붙어요.;*:이중결합의 탄소가 아니에요.
19~1|all|Tap the higher-priority atom on each C=C carbon.|C=C의 탄소마다 순위가 높은 원자를 하나씩 누르세요.|CC(Cl)=CO|2,4|원자 번호를 견주세요.|Cl이 C보다, O가 H보다 원자 번호가 커요.|0:C보다 Cl의 원자 번호가 더 커요.;*:이중결합을 이룬 탄소 자신이에요.
20~3|any|BH3, then H2O2 and OH⁻. Tap the carbon that gets OH.|BH3, 그다음 H2O2와 OH⁻를 써요. OH가 붙는 탄소를 누르세요.|CCC=C|3|물 첨가와 거꾸로예요.|B가 덜 붐비는 끝 탄소에 붙고, 그 자리가 OH로 바뀌어요.|2:산과 물을 쓸 때 붙는 자리예요.;*:이중결합의 탄소가 아니에요.
20~4|any|Br2 in water. Tap the carbon that gets OH.|물 속에서 Br2를 써요. OH가 붙는 탄소를 누르세요.|CC=C|1|물은 +를 더 잘 견디는 쪽으로 와요.|bromonium 고리에서 탄소가 많이 붙은 쪽이 δ+가 커서 물이 그쪽을 열어요.|2:이 탄소에는 Br이 남아요.;*:이중결합의 탄소가 아니에요.
21~4|all|O3, then Zn. Tap every carbon that becomes C=O.|O3, 그다음 Zn을 써요. C=O가 되는 탄소를 모두 누르세요.|CC(C)=CCC=C|1,3,5,6|이중결합이 있던 탄소를 모두 세세요.|이중결합마다 잘려서 양쪽 탄소가 각각 C=O가 돼요.|*:이중결합에 있던 탄소가 아니라 그대로 남아요.
22~1|any|H2O, H2SO4 and HgSO4. Tap the carbon that becomes C=O.|H2O, H2SO4, HgSO4를 써요. C=O가 되는 탄소를 누르세요.|CCC#C|2|OH가 탄소 많은 쪽에 붙었다가 C=O로 바뀌어요.|안쪽 탄소에 OH가 붙은 enol이 ketone으로 바뀌어요.|3:R2BH를 쓸 때 C=O가 되는 자리예요.;*:삼중결합의 탄소가 아니에요.
22~2|any|R2BH, then H2O2. Tap the carbon that becomes C=O.|R2BH, 그다음 H2O2를 써요. C=O가 되는 탄소를 누르세요.|CCC#C|3|B는 끝 탄소에 붙어요.|끝 탄소에 OH가 붙은 enol이 aldehyde로 바뀌어요.|2:물과 HgSO4를 쓸 때의 자리예요.;*:삼중결합의 탄소가 아니에요.
23~0|any|Tap the carbon that holds the most acidic H.|가장 산성인 H를 가진 탄소를 누르세요.|C=CCCC#C|5|s 성분이 많을수록 −를 잘 견뎌요.|끝 alkyne의 C–H는 pKa 약 25, alkene은 약 44, alkane은 약 50이에요.|4:이 탄소에는 H가 없어요.;0,1:sp2 C–H라 pKa가 약 44예요.;*:sp3 C–H라 가장 약한 산이에요.
24~2|any|Br2 and light. Tap the carbon that loses H most easily.|Br2와 빛을 써요. H를 가장 쉽게 잃는 탄소를 누르세요.|CC(C)CC|1|가장 안정한 radical이 생기는 자리예요.|3차 radical이 가장 안정하고, Br은 까다롭게 그 자리만 골라요.|3:2차 자리예요. 3차가 있으면 Br은 3차를 골라요.;*:1차 자리라 거의 반응하지 않아요.
24~2|any|Tap the allylic carbon.|allylic 탄소를 누르세요.|C=CCCC|2|이중결합의 바로 옆이에요.|이중결합 바로 옆 sp3 탄소가 allylic이에요. NBS와 빛은 이 자리에 Br을 붙여요.|0,1:이중결합 자신의 탄소는 vinylic이에요.;*:이중결합에서 더 떨어져 있어요.
25~1|any|Mg in ether. Tap the carbon that becomes a nucleophile.|ether 속에서 Mg를 넣어요. 친핵체가 되는 탄소를 누르세요.|CCCBr|2|Mg가 끼어드는 자리예요.|C–Mg가 되면 탄소가 전자를 더 가져 δ−가 돼요.|3:Br은 Mg와 함께 남아요.;*:Br이 붙어 있던 탄소가 아니에요.
28~3|all|Tap every atom that can donate H in a hydrogen bond.|수소 결합에서 H를 줄 수 있는 원자를 모두 누르세요.|NCCOCCO|0,6|H가 붙은 N이나 O예요.|H를 주려면 N이나 O에 H가 바로 붙어 있어야 해요.|3:이 O에는 H가 없어요. 받기만 할 수 있어요.;*:C–H는 수소 결합을 거의 하지 않아요.
28~4|any|Tap the tertiary carbon.|3차 탄소를 누르세요.|CC(C)CC(C)(C)C|1|이웃한 탄소가 3개예요.|이웃 탄소가 셋이면 3차, 넷이면 4차예요.|4:이웃 탄소가 넷이라 4차예요.;3:이웃 탄소가 둘이라 2차예요.;*:이웃 탄소가 하나라 1차예요.
29~1|any|Tap the prochiral carbon.|prochiral 탄소를 누르세요.|CCO|1|H 하나를 D로 바꾸면 chiral이 되는 탄소예요.|H 하나를 바꾸면 H, D, CH3, OH 넷이 모두 달라져요.|0:H가 셋이라 하나를 바꿔도 같은 H가 둘 남아요.;*:탄소가 아니에요.
30~1|any|PCC is added. Tap the carbon that becomes a ketone.|PCC를 넣어요. ketone이 되는 탄소를 누르세요.|OCCC(O)C|3|OH가 붙은 탄소의 차수를 보세요.|2차 alcohol은 ketone, 1차는 aldehyde가 돼요.|1:1차라서 aldehyde가 돼요.;*:OH가 붙은 탄소가 아니에요.
30~3|any|NaOCH3 opens this epoxide. Tap the carbon it attacks.|NaOCH3가 이 epoxide를 열어요. 공격받는 탄소를 누르세요.|CC1(C)CO1|3|센 친핵체는 SN2처럼 들어와요.|염기성 조건에서는 덜 붐비는 탄소로 들어가요.|1:붐벼서 들어가기 어려워요. 산성 조건이면 이쪽이에요.;4:친핵체는 탄소를 공격해요.;*:고리의 탄소가 아니에요.
30~3|any|CH3OH and acid open this epoxide. Tap the carbon that is attacked.|CH3OH와 산이 이 epoxide를 열어요. 공격받는 탄소를 누르세요.|CC1(C)CO1|1|+를 더 잘 견디는 쪽이에요.|산이 O에 붙으면 C–O가 늘어나며 3차 탄소가 +를 더 많이 가져요. 약한 친핵체는 그쪽으로 가요.|3:염기성 조건에서 공격받는 자리예요.;4:친핵체는 탄소를 공격해요.;*:고리의 탄소가 아니에요.
31~1|all|H⁺ has added to one end of buta-1,3-diene. Tap both carbons that share the +.|buta-1,3-diene의 한쪽 끝에 H⁺가 붙었어요. +를 나눠 가진 탄소 둘을 누르세요.|C[CH+]C=C|1,3|π 전자를 한 칸 옮겨 보세요.|allylic carbocation이라 2번과 4번 탄소가 +를 나눠요. 그래서 1,2와 1,4 생성물이 나와요.|2:가운데 탄소는 +를 갖지 않아요.;*:H⁺가 붙은 탄소예요.
32~3|all|HNO3 and H2SO4. Tap every position where NO2 mainly goes.|HNO3와 H2SO4를 써요. NO2가 주로 가는 자리를 모두 누르세요.|CC1=CC=CC=C1|2,4,6|CH3는 전자를 주는 기예요.|CH3는 ortho와 para로 보내요. ortho가 둘, para가 하나예요.|3,5:meta 자리예요. 전자를 당기는 기가 있을 때 가요.;1:이미 CH3가 붙어 H가 없어요.;*:고리의 탄소가 아니에요.
32~3|all|Br2 and FeBr3. Tap every position where Br mainly goes.|Br2와 FeBr3를 써요. Br이 주로 가는 자리를 모두 누르세요.|OC(=O)C1=CC=CC=C1|5,7|COOH는 전자를 당기는 기예요.|COOH는 meta로 보내요. meta 자리는 둘이에요.|4,8,6:ortho나 para 자리예요. 전자를 주는 기가 있을 때 가요.;3:이미 COOH가 붙어 H가 없어요.;*:고리의 탄소가 아니에요.
32~4|any|Hot KMnO4. Tap the carbon that becomes COOH.|뜨거운 KMnO4를 써요. COOH가 되는 탄소를 누르세요.|CCC1=CC=CC=C1|1|고리 바로 옆 탄소예요.|benzylic 탄소만 남아 COOH가 되고, 나머지 사슬은 잘려 나가요.|0:잘려서 CO2로 나가요.;*:고리는 그대로 남아요.
33~3|any|Tap the carbon whose H signal is a quartet.|H 신호가 네 줄(quartet)인 탄소를 누르세요.|CCC(=O)C|1|이웃 H가 3개인 탄소예요.|옆 CH3의 H 3개 때문에 3 + 1 = 4줄이에요.|0:이웃이 CH2라 2 + 1 = 3줄이에요.;4:이웃에 H가 없어 한 줄이에요.;*:H가 없어요.
33~3|any|Tap the carbon whose H signal is farthest downfield.|H 신호가 가장 왼쪽(ppm이 큰 쪽)에 나오는 탄소를 누르세요.|CCC(=O)OC|5|전기음성도가 큰 원자에 바로 붙은 탄소예요.|O에 붙은 CH3는 약 3.7 ppm이에요.|1:C=O 옆이라 약 2.3 ppm이에요.;0:약 1.1 ppm이에요.;*:H가 없어요.
34~3|any|In DEPT-135, tap the carbon that points down.|DEPT-135에서 아래로 향하는 탄소를 누르세요.|CC(C)CO|3|CH2를 찾으세요.|CH2는 아래로, CH와 CH3는 위로 나와요.|1:CH라서 위로 나와요.;0,2:CH3라서 위로 나와요.;*:탄소가 아니에요.
35~2|any|Tap the basic nitrogen.|염기로 일하는 질소를 누르세요.|C1=CN=CN1|2|전자쌍이 방향족 전자 6개에 끼지 않는 N이에요.|이중결합에 낀 N의 전자쌍은 고리 밖을 향해 H⁺를 받을 수 있어요.|4:이 N의 전자쌍은 방향족 전자 6개에 쓰여서 내주기 어려워요.;*:탄소예요.
36~0|any|NaBH4 is added. Tap the carbon it attacks.|NaBH4를 넣어요. 공격받는 탄소를 누르세요.|O=CCCC(=O)OC|1|NaBH4는 순한 시약이에요.|NaBH4는 aldehyde와 ketone만 줄여요. ester는 그대로예요.|4:ester는 더 센 LiAlH4가 있어야 줄어요.;*:C=O의 탄소가 아니에요.
36~3|any|Tap the atom that holds the more acidic H.|더 산성인 H를 가진 원자를 누르세요.|OCC1=CC=C(O)C=C1|6|−가 고리로 퍼질 수 있는 쪽이에요.|phenol의 O⁻는 고리로 퍼져서 pKa 약 10이에요. 보통 alcohol은 약 16이에요.|0:사이에 CH2가 있어 −가 고리로 퍼지지 못해요.;*:산소에 붙은 H를 견주세요.
37~3|any|Tap the C=O carbon that a nucleophile attacks faster.|친핵체가 더 빨리 공격하는 C=O 탄소를 누르세요.|O=CCCC(C)=O|1|덜 붐비고 δ+가 큰 쪽이에요.|aldehyde는 한쪽이 H라 덜 붐비고 전자도 덜 받아 더 잘 반응해요.|4:ketone은 양쪽이 탄소라 더 붐비고 덜 배고파요.;*:C=O의 탄소가 아니에요.
38~4|any|(CH3)2CuLi, then H3O⁺. Tap the carbon that gets CH3.|(CH3)2CuLi, 그다음 H3O⁺를 써요. CH3가 붙는 탄소를 누르세요.|CC(=O)C=C|4|구리 시약은 두 칸 건너에 붙어요.|R2CuLi는 1,4 첨가를 해서 beta 탄소에 붙어요.|1:CH3Li를 쓸 때 붙는 자리예요.;3:H⁺를 받는 alpha 탄소예요.;*:공격받지 않아요.
38~4|any|CH3Li, then H3O⁺. Tap the carbon that gets CH3.|CH3Li, 그다음 H3O⁺를 써요. CH3가 붙는 탄소를 누르세요.|CC(=O)C=C|1|세고 급한 친핵체는 C=O를 바로 쳐요.|RLi는 1,2 첨가를 해서 C=O 탄소에 붙어요.|4:(CH3)2CuLi를 쓸 때 붙는 자리예요.;*:공격받지 않아요.
39~4|any|CH3MgBr is added. Tap the carbon it attacks.|CH3MgBr을 넣어요. 공격받는 탄소를 누르세요.|CCC#N|2|N이 전자를 당긴 탄소예요.|C≡N의 탄소가 δ+라서 Grignard 시약이 붙고, 물을 넣으면 ketone이 돼요.|3:N은 δ−예요.;*:δ+가 아니에요.
40~2|any|One mole of CH3OH is added. Tap the carbon it attacks first.|CH3OH를 1몰 넣어요. 먼저 공격받는 탄소를 누르세요.|COC(=O)CCC(=O)Cl|6|더 활발한 식구를 찾으세요.|acid chloride가 ester보다 훨씬 활발해요.|2:ester는 공명으로 편안해져서 덜 활발해요.;*:C=O의 탄소가 아니에요.
41~0|any|NaOH splits this ester. Tap the atom that leaves with the ethyl group.|NaOH가 이 ester를 쪼개요. ethyl과 함께 떠나는 원자를 누르세요.|CC(=O)OCC|3|C=O 탄소와 O 사이가 끊어져요.|OH⁻가 C=O에 붙었다가 C–O가 끊기며 ethoxide가 떠나요.|2:C=O의 산소는 생성물에 남아요.;*:산소를 찾으세요.
42~2|any|Tap the carbon with the most acidic C–H.|C–H가 가장 산성인 탄소를 누르세요.|CC(=O)CC(=O)OCC|3|두 C=O 사이를 보세요.|−가 양쪽 C=O로 퍼져서 pKa가 약 11이에요.|0:C=O 하나 옆이라 pKa가 약 20이에요.;7,8:C=O 옆이 아니에요.;*:H가 없어요.
42~0|all|Tap every alpha carbon.|alpha 탄소를 모두 누르세요.|CC(=O)CC|0,3|C=O 바로 옆 탄소예요. 양쪽을 보세요.|C=O의 왼쪽과 오른쪽이 모두 alpha예요.|4:한 칸 더 떨어진 beta 탄소예요.;1:carbonyl 탄소예요.;*:산소예요.
43~3|all|An aldol reaction made this. Tap the two carbons joined by the new C–C bond.|aldol 반응으로 만든 분자예요. 새 C–C 결합으로 이어진 탄소 둘을 누르세요.|CC(O)CC=O|1,3|OH가 붙은 탄소와 alpha 탄소 사이예요.|OH가 붙은 탄소는 원래 C=O였고, alpha 탄소가 그곳을 공격했어요.|4:남은 C=O예요.;*:새 결합의 탄소가 아니에요.
44~2|any|An enolate adds 1,4. Tap the carbon it attacks.|enolate가 1,4 첨가를 해요. 공격받는 탄소를 누르세요.|O=C1CCCC=C1|5|C=O에서 두 칸 건너예요.|beta 탄소가 δ+를 나눠 가져서 Michael 반응이 일어나요.|1:1,2 첨가가 일어나는 자리예요.;6:alpha 탄소예요. 여기는 H⁺를 받아요.;*:공격받지 않아요.
44~0|all|A Claisen condensation made this. Tap the two carbons joined by the new C–C bond.|Claisen 축합으로 만든 분자예요. 새 C–C 결합으로 이어진 탄소 둘을 누르세요.|CC(=O)CC(=O)OCC|1,3|ketone의 탄소와 그 옆 CH2 사이예요.|한 ester의 alpha 탄소가 다른 ester의 C=O를 공격하고 ethoxide가 떠났어요.|*:새 결합의 탄소가 아니에요.
45~1|any|Tap the most basic nitrogen.|가장 센 염기인 질소를 누르세요.|NCC1=CC=C(N)C=C1|0|전자쌍이 고리로 퍼지지 않는 쪽이에요.|CH2에 붙은 N은 전자쌍을 그대로 내줄 수 있어요. 고리에 붙은 N의 전자쌍은 고리로 퍼져요.|6:전자쌍이 benzene 고리로 퍼져서 내주기 어려워요.;*:질소가 아니에요.
45~1|any|Tap the nitrogen that takes H⁺.|H⁺를 받는 질소를 누르세요.|NC(=O)CCN|5|C=O 옆이 아닌 N이에요.|amide의 N은 전자쌍이 C=O로 퍼져서 염기가 아니에요.|0:전자쌍이 C=O로 퍼져서 H⁺를 거의 받지 않아요.;*:질소가 아니에요.`.split('\n').forEach((l,n)=>{const[h,need,question,ko,code,want,hint,solution,why]=l.split('|'),[t,card]=h.split('~').map(Number),w=kv(why),W={};for(const k in w)for(const i of k.split(','))W[i]=w[k];act(t,{g:'xt',type:'tap',key:'tap'+n,question,ko,code,need,want:want.split(',').map(Number),hint,solution,why:W,card})});

// 생성물로 고치기: 주제~카드|시약|출발|정답|틀리기 쉬운 답=까닭|힌트|풀이|(조건이 시약이 아닐 때의 질문=번역)
`2~2||CCCC|CC(C)C||탄소 하나를 가지로 옮기세요.|C4H10의 이성질체는 butane과 2-methylpropane 둘뿐이에요.|Edit butane into its constitutional isomer.=butane을 그 구조 이성질체로 고치세요.
2~2||CCO|COC||O를 탄소 사이로 옮기세요.|둘 다 C2H6O예요. CH3OCH3는 ether라 성질이 아주 달라요.|Edit ethanol into its constitutional isomer.=ethanol을 그 구조 이성질체로 고치세요.
7~3||CCC=O|CCC(=O)O|CCCO::C=O가 없어졌어요. C=O는 그대로 두세요.|C=O 탄소에 OH를 붙이세요.|aldehyde의 H 자리에 OH가 들어가면 carboxylic acid예요.|Edit this aldehyde into a carboxylic acid with three carbons.=이 aldehyde를 탄소 3개짜리 carboxylic acid로 고치세요.
7~2||CCC=O|CC(C)=O||O를 가운데 탄소로 옮기세요.|C=O가 사슬 중간에 있으면 ketone이에요. 분자식은 C3H6O로 같아요.|Edit this aldehyde into the ketone with the same formula.=이 aldehyde를 분자식이 같은 ketone으로 고치세요.
13~1|NaOH|CCCBr|CCCO|CC(C)O::OH는 Br이 있던 바로 그 탄소에 붙어요.|Br이 있던 자리를 바꾸세요.|1차 halide라 SN2예요. Br이 떠난 자리에 OH가 들어와요.
13~1|NaCN|CCBr|CCC#N|CCN::질소만 붙었어요. CN은 탄소 쪽으로 붙어요.|CN의 C가 탄소에 붙어요.|⁻C≡N이 Br을 밀어내요. 탄소가 하나 늘어요.
14~5|NaOCH2CH3, heat|CCC(C)(C)Br|CC=C(C)C|CCC(C)=C::덜 붙은 alkene이에요. 작은 염기는 많이 붙은 쪽을 만들어요.;;CCC(C)(C)OCC::3차 halide는 SN2를 못 해요. H가 빠지는 쪽을 생각하세요.|더 많이 붙은 alkene을 만드세요.|E2가 일어나고 Zaitsev rule대로 탄소가 셋 붙은 alkene이 주로 생겨요.
14~5|tert-butoxide|CCC(C)(C)Br|CCC(C)=C|CC=C(C)C::작은 염기일 때의 주생성물이에요. 이 염기는 덩치가 커요.|덩치 큰 염기가 닿기 쉬운 H를 떼세요.|부피 큰 염기는 바깥쪽 CH3의 H를 떼서 덜 붙은 alkene을 만들어요.
15~3|HBr|CC=C|CC(C)Br|CCCBr::Br이 끝에 붙었어요. 과산화물이 있을 때만 그래요.|더 안정한 carbocation을 떠올리세요.|H는 끝 탄소로, Br은 가운데 탄소로 가요.
15~3|HBr, ROOR|CC=C|CCCBr|CC(C)Br::과산화물이 없을 때의 생성물이에요.|과산화물이 있으면 거꾸로예요.|radical 길로 가서 Br이 먼저 끝 탄소에 붙어요.
15~0|Br2|CC=CC|CC(Br)C(Br)C|CCC(C)Br::Br은 둘 다 붙어요.|이중결합의 두 탄소에 하나씩이에요.|π 결합이 끊기고 이웃한 두 탄소에 Br이 하나씩 붙어요.
15~4|HBr|CC(C)C=C|CCC(C)(C)Br|CC(C)C(C)Br::2차 carbocation에서 멈춘 답이에요. 바로 옆에 더 좋은 자리가 있어요.;;CC(C)CCBr::Br이 끝 탄소에 붙었어요.|옆 탄소의 H가 옮겨 올 수 있는지 보세요.|2차 carbocation이 생긴 뒤 옆의 H가 옮겨 와 3차가 돼요. Br은 그 3차 탄소에 붙어요.
20~0|H3O⁺|CCC=C|CCC(C)O|CCCCO::BH3를 쓸 때의 생성물이에요.|Markovnikov rule을 쓰세요.|OH가 탄소 많은 쪽에 붙어요.
20~3|BH3; H2O2, OH⁻|CCC=C|CCCCO|CCC(C)O::산과 물을 쓸 때의 생성물이에요.|OH가 끝으로 가요.|수소화붕소 첨가-산화는 OH를 덜 붐비는 끝 탄소에 붙여요.
20~2|Hg(OAc)2, H2O; NaBH4|CC(C)C=C|CC(C)C(C)O|CCC(C)(C)O::자리옮김이 일어난 답이에요. 수은 길에서는 자리옮김이 없어요.;;CC(C)CCO::OH가 끝에 붙었어요.|자리옮김이 없는 방법이에요.|수은이 다리를 놓아 +가 자유롭게 떠돌지 않아요. 그래서 자리옮김 없이 Markovnikov 자리에 붙어요.
20~4|Br2, H2O|CC=C|CC(O)CBr|CC(Br)CO::OH와 Br의 자리가 바뀌었어요.;;CC(Br)CBr::물이 훨씬 많아서 두 번째로는 물이 붙어요.|물이 탄소가 많이 붙은 쪽으로 들어와요.|bromonium 고리를 물이 열어 OH는 안쪽, Br은 끝에 있는 halohydrin이 돼요.
21~3|RCO3H|CC=CC|CC1OC1C|CC(O)C(O)C::OsO4를 쓸 때의 diol이에요.|O 하나가 두 탄소에 걸쳐요.|산소 하나가 두 탄소에 걸친 epoxide가 생겨요.
21~3|OsO4; NaHSO3|CCC=C|CCC(O)CO|CCC(C)O::OH는 둘이 붙어요.|OH 둘이 한꺼번에 붙어요.|이웃한 두 탄소에 OH가 하나씩, 같은 면에서 붙어 diol이 돼요.
21~4|O3; Zn|C1=CCCCC1|O=CCCCCC=O||고리의 이중결합을 자르고 양 끝에 O를 붙이세요.|고리가 열려 양 끝이 모두 aldehyde인 탄소 6개 사슬이 돼요.
22~1|H2O, H2SO4, HgSO4|CC#C|CC(C)=O|CCC=O::R2BH를 쓸 때의 생성물이에요.;;CC(O)=C::enol까지는 맞아요. enol은 곧 더 안정한 모습으로 바뀌어요.|enol이 된 다음까지 생각하세요.|가운데 탄소에 OH가 붙은 enol이 ketone으로 바뀌어요.
22~2|R2BH; H2O2|CC#C|CCC=O|CC(C)=O::HgSO4를 쓸 때의 생성물이에요.;;CC=CO::enol까지는 맞아요. 한 걸음 더 가세요.|끝 탄소에 O가 생겨요.|끝에 OH가 붙은 enol이 aldehyde로 바뀌어요.
22~3|H2, Lindlar|CCC#CCC|CCC=CCC|CCCCCC::끝까지 수소를 붙였어요. Lindlar 촉매는 한 번에서 멈춰요.|H2가 한 번만 붙어요.|alkene에서 멈추고, 실제 입체는 cis예요.
23~2|NaNH2; CH3CH2Br|CC#C|CC#CCC|CC#CC::탄소가 하나 모자라요. CH3CH2가 통째로 붙어요.|끝 alkyne에 탄소 2개를 이으세요.|acetylide가 SN2로 ethyl과 이어져요.
24~2|Br2, light|CC(C)C|CC(C)(C)Br|CC(C)CBr::Br은 까다로워서 3차 자리를 골라요.|가장 안정한 radical을 떠올리세요.|3차 radical이 가장 안정해서 그 자리에 Br이 붙어요.
24~2|NBS, light|C1=CCCCC1|BrC1CCCC=C1|BrC1CCC=CC1::이중결합에서 한 칸 더 떨어졌어요. 바로 옆이 allylic이에요.;;BrC1CCCCC1Br::첨가가 아니라 치환이에요. 이중결합은 남아요.|이중결합의 바로 옆이에요.|allylic radical이 공명으로 안정해서 그 자리에 Br이 붙고 이중결합은 남아요.
25~0|PBr3|CCC(C)O|CCC(C)Br||OH 자리만 바꾸세요.|OH가 좋은 이탈기로 바뀐 뒤 Br⁻가 SN2로 들어와요.
25~2|Mg; H2O|CCCBr|CCC|CCCO::물의 OH가 아니라 H가 붙어요.|Grignard의 탄소는 H⁺를 떼어 가요.|RMgX의 탄소가 물의 H를 떼어 alkane이 돼요.
25~3|(CH3)2CuLi|CCCBr|CCCC||탄소 하나를 이으세요.|Gilman 시약의 CH3가 Br 자리에 들어와 C–C가 이어져요.
26~1|tert-butoxide|CCCCBr|CCC=C|CC=CC::자리가 옮겨졌어요. Br 옆 탄소의 H만 빠져요.|1차 halide라도 덩치 큰 염기면 달라요.|부피 큰 염기는 SN2를 못 해서 E2로 가요.
26~2|NaOCH2CH3|CC(C)Br|CC=C|CC(C)OCC::조금 생기지만 부생성물이에요. 2차에 센 염기면 무엇이 이길까요?|2차에 센 염기예요.|2차 halide와 센 염기는 E2가 주로 일어나요.
29~5|NaOH, heat|CC(O)CC=O|CC=CC=O|C=CCC=O::C=O 옆의 산성인 H가 빠져야 해요.|C=O 옆의 산성인 H가 먼저 빠져요.|alpha H가 빠져 −가 생긴 뒤 OH가 떠나요. E1cB예요.
30~1|PCC|CCCO|CCC=O|CCC(=O)O::H2CrO4를 쓸 때예요. PCC는 한 번에서 멈춰요.|물이 없는 순한 산화예요.|1차 alcohol이 aldehyde에서 멈춰요.
30~1|H2CrO4|CCCO|CCC(=O)O|CCC=O::여기서 멈추지 않아요. 물이 있으면 더 산화돼요.|끝까지 산화돼요.|aldehyde를 거쳐 carboxylic acid까지 가요.
30~3|NaOCH3; H2O|CC1CO1|CC(O)COC|CC(CO)OC::산성 조건의 생성물이에요.|덜 붐비는 탄소를 공격해요.|OCH3가 끝 탄소에 붙고, 열린 O는 H⁺를 받아 OH가 돼요.
30~3|CH3OH, H⁺|CC1(C)CO1|CC(C)(CO)OC|CC(C)(O)COC::염기성 조건의 생성물이에요.|+를 더 잘 견디는 탄소예요.|산성에서는 탄소가 많이 붙은 쪽이 공격받아요.
31~2|HBr, −80 °C|C=CC=C|CC(Br)C=C|CC=CCBr::따뜻할 때 많아지는 1,4 생성물이에요.|차가우면 빨리 생기는 것이 이겨요.|가까운 자리에 빨리 붙는 1,2 생성물이 많아요.
31~2|HBr, 40 °C|C=CC=C|CC=CCBr|CC(Br)C=C::차가울 때 많은 1,2 생성물이에요.|따뜻하면 더 안정한 것이 이겨요.|되돌아갈 수 있어서 많이 붙은 alkene을 가진 1,4 생성물에 모여요.
31~3|CH2=CH2, heat|C=CC=C|C1=CCCCC1|C1CCCCC1::이중결합 하나가 가운데에 새로 생겨요.|탄소 2개를 더해 육각 고리를 닫으세요.|Diels–Alder 반응이에요. 새 이중결합은 원래 두 이중결합 사이에 생겨요.
32~1|Br2, FeBr3|C1=CC=CC=C1|BrC1=CC=CC=C1|BrC1C(Br)C=CC=C1::첨가하면 방향족성이 깨져요. 치환이에요.|H 하나를 바꾸세요.|방향족성을 지키려고 첨가가 아니라 치환이 일어나요.
32~4|KMnO4, heat|CC1=CC=CC=C1|OC(=O)C1=CC=CC=C1||고리 옆 탄소를 끝까지 산화하세요.|benzylic CH3가 COOH가 돼요. 고리는 그대로예요.
36~0|NaBH4; H3O⁺|CCC(C)=O|CCC(C)O||C=O에 H 둘을 더하세요.|H⁻가 탄소에, H⁺가 산소에 붙어 2차 alcohol이 돼요.
36~1|CH3MgBr; H3O⁺|CCC=O|CCC(C)O|CCC(C)=O::O는 H⁺를 받아 OH가 돼요.|C=O 탄소에 CH3를 붙이세요.|aldehyde에 Grignard를 쓰면 2차 alcohol이에요.
36~1|CH3MgBr; H3O⁺|CC(C)=O|CC(C)(C)O||C=O 탄소에 CH3를 붙이세요.|ketone에 Grignard를 쓰면 3차 alcohol이에요.
37~4|HCN|CCC=O|CCC(O)C#N||C=O 탄소에 CN이 붙어요.|CN⁻가 C=O 탄소에 붙고 O는 OH가 돼요. cyanohydrin이에요.
38~0|CH3NH2, H⁺|CC(C)=O|CC(C)=NC|CC(C)NC::NaBH4까지 써야 이렇게 돼요. 여기서는 C=N이 남아요.|O가 물로 빠지고 N이 들어와요.|1차 amine은 C=O를 C=N으로 바꿔 imine을 만들어요.
38~3|Ph3P=CH2|CCC(C)=O|CCC(C)=C||O 자리에 CH2를 넣으세요.|Wittig 반응은 C=O를 C=C로 바꿔요.
38~1|N2H4, KOH, heat|CCC(C)=O|CCCC|CCC(C)O::O가 남아 있어요. 이 반응은 O를 통째로 지워요.|O를 통째로 지우세요.|Wolff–Kishner 반응은 C=O를 CH2로 바꿔요.
38~2|CH3OH, H⁺|CC=O|CC(OC)OC|CC(O)OC::hemiacetal이에요. alcohol이 하나 더 붙어요.|OCH3가 둘 붙어요.|물이 빠지며 OCH3 둘이 한 탄소에 붙은 acetal이 돼요.
39~3|Mg; CO2; H3O⁺|CCCBr|CCCC(=O)O|CCCO::CO2의 탄소가 붙어요.|탄소가 하나 늘어요.|Grignard가 CO2를 공격해 탄소 하나 긴 carboxylic acid가 돼요.
39~4|H3O⁺, heat|CCC#N|CCC(=O)O|CCC(N)=O::중간의 amide예요. 가열하면 더 가요.|N이 모두 떨어져 나가요.|nitrile은 amide를 거쳐 carboxylic acid까지 가수분해돼요.
40~4|SOCl2|CCC(=O)O|CCC(=O)Cl||OH를 바꾸세요.|OH가 좋은 이탈기로 바뀌고 Cl이 들어와요.
40~5|NH3|CCC(=O)Cl|CCC(N)=O||Cl 자리에 NH2를 넣으세요.|NH3가 C=O에 붙었다가 Cl이 떠나 amide가 돼요.
41~1|DIBAH, −78 °C; H3O⁺|CCC(=O)OC|CCC=O|CCCO::LiAlH4를 쓸 때예요. DIBAH는 차갑게 한 번에서 멈춰요.|한 번만 줄어요.|ester가 aldehyde에서 멈춰요.
41~2|LiAlH4; H2O|CCC(N)=O|CCCN|CCCO::N은 떠나지 않고 남아요.|O가 떠나고 N은 남아요.|amide의 C=O가 CH2가 되어 amine이에요.
42~4|LDA; CH3I|CC(C)=O|CCC(C)=O|CC(C)(C)O::CH3I는 C=O가 아니라 alpha 탄소와 만나요.|alpha 탄소에 CH3를 붙이세요.|LDA가 alpha H를 떼고, enolate가 SN2로 CH3와 이어져요.
42~1|Br2, PBr3; H2O|CCC(=O)O|CC(Br)C(=O)O|BrCCC(=O)O::beta 자리예요. COOH의 바로 옆이에요.|COOH 바로 옆이에요.|Hell–Volhard–Zelinskii 반응은 alpha 자리에 Br을 붙여요.
43~1|NaOH, cold|CC=O|CC(O)CC=O|CC=CC=O::가열했을 때의 생성물이에요.|같은 분자 둘을 이으세요.|한쪽의 alpha 탄소가 다른 쪽의 C=O에 붙어 OH와 CHO를 함께 가져요.
43~2|NaOH, heat|CC=O|CC=CC=O|CC(O)CC=O::여기서 멈추지 않아요. 가열하면 물이 빠져요.|aldol이 된 뒤 물이 빠져요.|물이 빠져 C=C와 C=O가 이어진 enone이 돼요.
44~0|NaOCH2CH3; H3O⁺|CC(=O)OCC|CC(=O)CC(=O)OCC||같은 ester 둘을 잇고 OCH2CH3 하나를 떼세요.|alpha 탄소가 다른 ester의 C=O를 공격하고 ethoxide가 떠나 beta-keto ester가 돼요.
45~3|Br2, NaOH|CCC(N)=O|CCN|CCCN::탄소 수가 그대로예요. C=O의 탄소가 CO2로 빠져요.|탄소가 하나 줄어요.|Hofmann 자리옮김이에요. C=O의 탄소가 CO2로 나가요.
45~2|CH3NH2; NaBH4|CC(C)=O|CC(C)NC|CC(C)=NC::imine까지는 맞아요. NaBH4가 C=N을 줄여요.|C=N이 된 뒤 H가 붙어요.|reductive amination이에요. imine이 줄어 2차 amine이 돼요.`.split('\n').forEach((l,n)=>{const[h,rx,start,target,tr,hint,solution,own]=l.split('|'),[t,card]=h.split('~').map(Number),[qe,qk]=(own||'').split('='),traps=(tr||'').split(';;').filter(Boolean).map(x=>x.split('::'));
  act(t,{g:'xd',type:'draw',key:'rx'+n,rx,start,target,traps,question:qe||`Edit the structure into the major product with ${rx.replaceAll(';',', then')}.`,ko:qk||`${rx.replaceAll(';',', 그다음')}와 반응했을 때의 주생성물로 그림을 고치세요.`,hint,solution,card})});

// 시약 순서 놓기: 주제~카드|질문|번역|출발|목표|정답 순서|섞인 시약|힌트|풀이
`27~2|Turn 1-bromopropane into 2-bromopropane.|1-bromopropane을 2-bromopropane으로 바꾸세요.|CCCBr|CC(C)Br|tert-butoxide ; HBr|NaOH ; HBr, ROOR|먼저 이중결합을 만드세요.|E2로 propene을 만들고, HBr을 Markovnikov 자리에 붙여요.
27~1|Turn propyne into cis-but-2-ene.|propyne을 cis-but-2-ene으로 바꾸세요.|CC#C|CC=CC|NaNH2 ; CH3Br ; H2, Lindlar|Na, NH3 ; H2, Pd|사슬을 먼저 늘리고, 그다음 줄이세요.|acetylide로 CH3를 잇고, Lindlar로 cis에서 멈춰요. Na와 NH3면 trans가 돼요.
27~3|Turn propyne into trans-but-2-ene.|propyne을 trans-but-2-ene으로 바꾸세요.|CC#C|CC=CC|NaNH2 ; CH3Br ; Na, NH3|H2, Lindlar ; H2, Pd|마지막 시약이 입체를 정해요.|CH3를 이은 뒤 Na와 NH3로 줄이면 trans예요.
30~1|Turn propene into propanal.|propene을 propanal로 바꾸세요.|CC=C|CCC=O|BH3, then H2O2 ; PCC|H3O⁺ ; H2CrO4|C=O가 사슬 끝에 있어야 해요.|OH를 끝 탄소에 붙인 뒤, PCC로 aldehyde에서 멈춰요.
30~1|Turn propene into propanone.|propene을 propanone으로 바꾸세요.|CC=C|CC(C)=O|H3O⁺ ; H2CrO4|BH3, then H2O2 ; H2, Pd|OH가 가운데에 있어야 해요.|물을 Markovnikov 자리에 붙여 2차 alcohol을 만들고 산화해요.
30~2|Turn ethanol into ethyl methyl ether.|ethanol을 ethyl methyl ether로 바꾸세요.|CCO|CCOC|Na ; CH3Br|H2SO4 ; PCC|먼저 alkoxide를 만드세요.|Na로 ethoxide를 만들고 CH3Br과 SN2를 해요. Williamson ether 합성이에요.
35~5|Turn benzene into m-bromonitrobenzene.|benzene을 m-bromonitrobenzene으로 바꾸세요.|C1=CC=CC=C1|BrC1=CC([N+]([O-])=O)=CC=C1|HNO3, H2SO4 ; Br2, FeBr3|Fe, HCl ; KMnO4|meta로 보내는 기를 먼저 붙이세요.|NO2가 먼저 있어야 Br을 meta로 보내요. Br을 먼저 붙이면 ortho와 para가 돼요.
35~5|Turn toluene into p-nitrobenzoic acid.|toluene을 p-nitrobenzoic acid로 바꾸세요.|CC1=CC=CC=C1|OC(=O)C1=CC=C([N+]([O-])=O)C=C1|HNO3, H2SO4 ; KMnO4|Br2, FeBr3 ; H2, Pd|CH3가 para로 보내는 동안 붙이세요.|CH3가 있을 때 NO2를 para에 붙이고, 그다음 CH3를 COOH로 산화해요.
35~5|Turn benzene into butylbenzene without rearrangement.|benzene을 자리옮김 없이 butylbenzene으로 바꾸세요.|C1=CC=CC=C1|CCCCC1=CC=CC=C1|CH3CH2CH2COCl, AlCl3 ; H2, Pd|CH3(CH2)3Cl, AlCl3 ; KMnO4|acylation으로 사슬을 붙이세요.|acyl로 붙이면 자리옮김이 없고, C=O는 H2와 Pd로 CH2가 돼요.
36~1|Turn bromoethane into propan-1-ol.|bromoethane을 propan-1-ol로 바꾸세요.|CCBr|CCCO|Mg, ether ; CH2=O ; H3O⁺|H2O ; CH3CHO|탄소가 하나 늘어야 해요.|Grignard 시약을 만들어 formaldehyde에 붙이고, 마지막에 산을 넣어요.
36~2|Turn 3-bromopropan-1-ol into pentane-1,4-diol.|3-bromopropan-1-ol을 pentane-1,4-diol로 바꾸세요.|OCCCBr|OCCCC(C)O|TMSCl ; Mg, ether ; CH3CHO ; H3O⁺|H2O|OH가 Grignard를 망치지 않게 먼저 가리세요.|OH를 TMS로 가리고 Grignard를 만들어 CH3CHO에 붙인 뒤, 산으로 TMS까지 떼요.
39~3|Turn bromoethane into propanoic acid.|bromoethane을 propanoic acid로 바꾸세요.|CCBr|CCC(=O)O|Mg, ether ; CO2 ; H3O⁺|KMnO4 ; NaOH|탄소 하나를 더하는 방법이에요.|Grignard가 CO2를 공격하고, 산을 넣으면 COOH가 돼요.
40~4|Turn acetic acid into N-methylacetamide.|acetic acid를 N-methylacetamide로 바꾸세요.|CC(=O)O|CC(=O)NC|SOCl2 ; CH3NH2|LiAlH4 ; NaOH|OH를 먼저 좋은 이탈기로 바꾸세요.|acid chloride로 활발하게 만든 뒤 amine을 넣어요. 바로 섞으면 염만 생겨요.
41~2|Turn acetic acid into N-methylethanamine.|acetic acid를 N-methylethanamine으로 바꾸세요.|CC(=O)O|CCNC|SOCl2 ; CH3NH2 ; LiAlH4|PCC ; NaBH4|amide를 거쳐 가세요.|acid chloride, amide를 거쳐 C=O를 CH2로 줄여요. NaBH4는 amide를 못 줄여요.
42~5|Turn diethyl malonate into butanoic acid.|diethyl malonate를 butanoic acid로 바꾸세요.|CCOC(=O)CC(=O)OCC|CCCC(=O)O|NaOCH2CH3 ; CH3CH2Br ; H3O⁺, heat|NaBH4 ; CH3Br|사이의 CH2를 먼저 enolate로 만드세요.|enolate에 ethyl을 붙이고, 산과 열로 ester를 쪼개면 CO2 하나가 빠져요.
45~4|Turn aniline into bromobenzene.|aniline을 bromobenzene으로 바꾸세요.|NC1=CC=CC=C1|BrC1=CC=CC=C1|NaNO2, HCl ; CuBr|Br2 ; FeBr3|질소를 날아가기 쉬운 모습으로 바꾸세요.|diazonium salt를 만든 뒤 CuBr로 N2를 Br로 바꿔요. Sandmeyer 반응이에요.
45~2|Turn benzene into aniline.|benzene을 aniline으로 바꾸세요.|C1=CC=CC=C1|NC1=CC=CC=C1|HNO3, H2SO4 ; Fe, HCl ; NaOH|NH3 ; CuCN|질소는 NO2로 먼저 들어와요.|NO2를 붙이고 Fe와 산으로 줄인 뒤, 염기로 amine을 꺼내요.`.split('\n').forEach((l,n)=>{const[h,question,ko,from,to,want,extra,hint,solution]=l.split('|'),[t,card]=h.split('~').map(Number),sp=x=>x.split(' ; ').map(y=>y.trim());act(t,{g:'xo',type:'order',key:'ord'+n,question,ko,from,to,want:sp(want),extra:sp(extra),hint,solution,card})});

// ───────── mechanism: 개념 카드의 것에 연습용을 더해 처음부터 끝까지 ─────────
const MECHS=[];{const EN={'양성자 이동':'a proton transfer','HBr 첨가':'HBr addition','물 첨가':'acid-catalyzed hydration','Br₂ 첨가':'Br2 addition','사슬 늘리기':'acetylide alkylation','benzene의 bromination':'bromination of benzene','Grignard 첨가':'Grignard addition','Fischer esterification':'Fischer esterification','aldol 반응':'the aldol reaction'};
  ARW.forEach((a,i)=>{const m=MECHS.find(m=>m.t===a.t&&m.c===a.c);if(m)m.ids.push(i);else MECHS.push({t:a.t,c:a.c,name:a.name,en:EN[a.name]||a.name,ids:[i]})});
  const add=(t,c,name,en,...steps)=>{const ids=steps.map((st,k)=>ARW.push({t,c,st,name,k,own:1})-1);MECHS.push({t,c,name,en,ids})};
  add(6,1,'acetate의 공명','the other resonance structure of acetate',{p:'O⁻의 전자쌍이 내려와 새 π 결합이 되고, 원래 π 전자는 위쪽 O로 올라가요. 원자는 움직이지 않아요.',A:[['CH₃',96,92],['C',160,92],['O',160,30],['O⁻',224,92]],B:[[0,1],[1,2,2],[1,3]],R:[[3,[1,3],22],[[1,2],2,20]]});
  add(6,1,'allylic 양이온의 공명','the other resonance structure of the allylic cation',{p:'π 전자가 + 쪽 결합으로 옮겨 가요. +는 반대쪽 끝에 생겨요.',A:[['CH₂',96,64],['CH',160,64],['CH₂⁺',224,64]],B:[[0,1,2],[1,2]],R:[[[0,1],[1,2],-30]]});
  add(6,1,'enolate의 공명','the other resonance structure of this enolate',{p:'탄소의 전자쌍이 C–C 사이로 내려오고 C=O의 π 전자가 O로 가요. −는 산소에 있을 때 더 편해요.',A:[['CH₂⁻',96,92],['C',160,92],['CH₃',224,92],['O',160,30]],B:[[0,1],[1,2],[1,3,2]],R:[[0,[0,1],-22],[[1,3],3,20]]});
  add(8,0,'HCl과 물','H⁺ transfer from HCl to water',{p:'물의 lone pair가 H를 잡고, H–Cl 결합의 전자는 Cl로 가요.',A:[['H₂O',90,62],['H',170,62],['Cl',234,62]],B:[[1,2]],R:[[0,1,-24],[[1,2],2,-22]]});
  add(8,0,'acetic acid와 ammonia','H⁺ transfer from acetic acid to ammonia',{p:'더 센 염기인 N의 lone pair가 O–H의 H를 잡고, 결합 전자는 O에 남아요.',A:[['H₃N',76,62],['H',146,62],['O',206,62],['COCH₃',262,62]],B:[[1,2],[2,3]],R:[[0,1,-24],[[1,2],2,-22]]});
  add(28,2,'BF₃와 NH₃','the Lewis acid–base reaction of BF3 and NH3',{p:'N의 lone pair가 전자 6개뿐인 B로 가요. 끊어지는 결합이 없으니 화살표는 하나예요.',A:[['H₃N',96,62],['B',190,62],['F',190,14],['F',246,90],['F',190,112]],B:[[1,2],[1,3],[1,4]],R:[[0,1,-24]]});
  add(29,5,'E1cB 제거','E1cB elimination',{p:'C=O 옆의 산성인 H를 OH⁻가 먼저 떼요. 전자는 탄소에 남아요.',A:[['HO⁻',40,26],['H',104,26],['CH',160,84],['CHO',96,108],['CHCH₃',232,84],['OH',232,26]],B:[[1,2],[2,3],[2,4],[4,5]],R:[[0,1,-20],[[1,2],2,20]]},{p:'탄소의 전자쌍이 이중결합으로 내려오고 OH가 떠나요.',A:[['CH⁻',120,84],['OHC',56,84],['CHCH₃',202,84],['OH',202,26]],B:[[0,1],[0,2],[2,3]],R:[[0,[0,2],-24],[[2,3],3,22]]});
  add(30,2,'Williamson ether 합성','Williamson ether synthesis',{p:'ethoxide의 전자쌍이 탄소를 뒤쪽에서 공격하고, 같은 순간 Br이 떠나요.',A:[['CH₃CH₂O⁻',76,62],['CH₃',184,62],['Br',252,62]],B:[[1,2]],R:[[0,1,-26],[[1,2],2,-22]]});
  add(30,3,'epoxide 열기','base-promoted epoxide opening',{p:'OH⁻가 덜 붐비는 CH₂를 공격하고, C–O 결합의 전자가 O로 가며 고리가 열려요.',A:[['HO⁻',50,100],['CH₂',140,88],['CHCH₃',222,88],['O',178,32]],B:[[1,2],[1,3],[2,3]],R:[[0,1,24],[[1,3],3,-20]]},{p:'생긴 O⁻가 물의 H를 받아 OH가 돼요.',A:[['HOCH₂',70,92],['CHCH₃',152,92],['O⁻',152,34],['H',216,34],['OH',274,34]],B:[[0,1],[1,2],[3,4]],R:[[2,3,-20],[[3,4],4,-20]]});
  add(31,3,'Diels–Alder 반응','the Diels–Alder reaction',{p:'화살표 셋이 동그랗게 돌아요. 새 σ 결합 둘과 가운데 새 π 결합이 한꺼번에 생겨요.',A:[['CH₂',92,20],['CH',52,44],['CH',52,84],['CH₂',92,108],['CH₂',188,92],['CH₂',188,36]],B:[[0,1,2],[1,2],[2,3,2],[4,5,2]],R:[[[0,1],[1,2],-18],[[2,3],4,22],[[4,5],0,24]],alt:[[[[2,3],[1,2]],[[0,1],5],[[4,5],3]]]});
  add(36,0,'NaBH₄ 환원','reduction of acetone by NaBH4',{p:'B–H 결합의 전자가 H를 데리고 C=O 탄소로 가고, π 전자는 O로 올라가요.',A:[['H₃B⁻',44,78],['H',104,78],['C(CH₃)₂',196,78],['O',196,22]],B:[[0,1],[2,3,2]],R:[[[0,1],2,-26],[[2,3],3,20]]},{p:'O⁻가 물의 H를 받아 alcohol이 돼요.',A:[['(CH₃)₂CH',90,92],['O⁻',90,34],['H',166,34],['OH',226,34]],B:[[0,1],[2,3]],R:[[1,2,-20],[[2,3],3,-20]]});
  add(37,4,'cyanohydrin 만들기','cyanohydrin formation',{p:'CN⁻의 탄소 쪽 전자쌍이 C=O 탄소를 공격하고 π 전자는 O로 가요.',A:[['⁻CN',64,88],['CHCH₃',168,88],['O',168,28]],B:[[1,2,2]],R:[[0,1,24],[[1,2],2,20]]},{p:'O⁻가 HCN의 H를 받고 CN⁻가 다시 나와요.',A:[['NCCHCH₃',88,92],['O⁻',88,34],['H',166,34],['CN',228,34]],B:[[0,1],[2,3]],R:[[1,2,-20],[[2,3],3,-20]]});
  add(40,1,'acid chloride와 물의 반응','attack of water on acetyl chloride',{p:'물의 lone pair가 C=O 탄소를 공격하고 π 전자는 O로 가요.',A:[['H₂O',58,84],['C',156,84],['O',156,24],['Cl',220,84],['CH₃',156,118]],B:[[1,2,2],[1,3],[1,4]],R:[[0,1,24],[[1,2],2,20]]},{p:'O⁻의 전자쌍이 내려와 C=O가 되살아나고 Cl이 떠나요.',A:[['⁺OH₂',92,84],['C',156,84],['O⁻',156,24],['Cl',220,84],['CH₃',156,118]],B:[[0,1],[1,2],[1,3],[1,4]],R:[[2,[1,2],20],[[1,3],3,-22]]});
  add(41,0,'비누화','saponification of an ester',{p:'OH⁻가 C=O 탄소를 공격하고 π 전자는 O로 올라가요.',A:[['HO⁻',56,84],['C',150,84],['O',150,24],['OCH₃',218,84],['CH₃',150,118]],B:[[1,2,2],[1,3],[1,4]],R:[[0,1,24],[[1,2],2,20]]},{p:'C=O가 되살아나며 OCH₃가 떠나요.',A:[['HO',92,84],['C',150,84],['O⁻',150,24],['OCH₃',218,84],['CH₃',150,118]],B:[[0,1],[1,2],[1,3],[1,4]],R:[[2,[1,2],20],[[1,3],3,-24]]},{p:'떠난 OCH₃⁻가 산의 H를 떼어 가요. 이 단계는 되돌아가지 않아서 끝까지 가요.',A:[['CH₃O⁻',70,62],['H',150,62],['O',206,62],['COCH₃',264,62]],B:[[1,2],[2,3]],R:[[0,1,-24],[[1,2],2,-20]]});
  add(42,2,'enolate 만들기','enolate formation at the oxygen',{p:'염기가 alpha H를 떼고, C–H 전자가 C=C로, π 전자가 O로 가요. −가 산소에 머무는 그림이에요.',A:[['HO⁻',38,30],['H',100,30],['CH₂',146,88],['C',212,88],['CH₃',274,88],['O',212,28]],B:[[1,2],[2,3],[3,4],[3,5,2]],R:[[0,1,-20],[[1,2],[2,3],22],[[3,5],5,20]]});
  add(44,0,'Claisen 축합','the Claisen condensation',{p:'enolate의 탄소가 다른 ester의 C=O 탄소를 공격하고 π 전자는 O로 가요.',A:[['EtO₂CCH₂⁻',66,84],['C',174,84],['O',174,24],['OEt',238,84],['CH₃',174,118]],B:[[1,2,2],[1,3],[1,4]],R:[[0,1,24],[[1,2],2,20]]},{p:'C=O가 되살아나며 ethoxide가 떠나요. 여기가 aldol과 다른 점이에요.',A:[['EtO₂CCH₂',76,84],['C',160,84],['O⁻',160,24],['OEt',224,84],['CH₃',160,118]],B:[[0,1],[1,2],[1,3],[1,4]],R:[[2,[1,2],20],[[1,3],3,-24]]});
  add(44,2,'Michael 반응','a Michael addition',{p:'enolate가 beta 탄소를 공격하고, C=C 전자가 한 칸 옮겨 가고, C=O 전자가 O로 가요. 화살표는 셋이에요.',A:[['Nu⁻',44,44],['CH₂',112,84],['CH',172,84],['C',232,84],['CH₃',292,84],['O',232,24]],B:[[1,2,2],[2,3],[3,4],[3,5,2]],R:[[0,1,-18],[[1,2],[2,3],-24],[[3,5],5,20]]});
  add(45,2,'amine의 alkylation','alkylation of ammonia',{p:'N의 lone pair가 CH₃를 뒤쪽에서 공격하고 Br이 떠나요.',A:[['H₃N',90,62],['CH₃',180,62],['Br',246,62]],B:[[1,2]],R:[[0,1,-26],[[1,2],2,-22]]},{p:'남아 있던 다른 NH₃가 H⁺를 떼면 amine이 돼요.',A:[['CH₃⁺NH₂',92,62],['H',164,62],['NH₃',238,62]],B:[[0,1]],R:[[2,1,24],[[0,1],0,22]]})}
const mechQ=m=>{const n=m.ids.length,k=m.ids.reduce((a,i)=>a+ARW[i].st.R.length,0);return{g:'xm',type:'arrow',key:'mech'+m.ids[0],arw:m.ids[0],ids:m.ids,question:n>1?`Draw every step of ${m.en} with curved arrows.`:/resonance/.test(m.en)?`Draw the curved arrow${k>1?'s':''} that lead${k>1?'':'s'} to ${m.en}.`:`Draw the ${k>1?k+' ':''}curved arrow${k>1?'s':''} for ${m.en}.`,ko:/공명/.test(m.name)?`다른 공명 구조로 가는 굽은 화살표를 그리세요. (${m.name})`:`${m.name}의 ${n>1?`${n}단계를 처음부터 끝까지`:'전자 이동을'} 굽은 화살표로 그리세요.`,terms:[],hint:'전자가 있는 곳, 곧 lone pair나 결합에서 출발하세요.',solution:ARW[m.ids.at(-1)].st.p.replaceAll('*',''),card:Math.min(m.c,C[m.t].length-1),smiles:'',page:''}};
MECHS.forEach(m=>act(m.t,mechQ(m)));
for(const t in ACT){const L=ACT[t],f=()=>clone0(pick(L));(GEN[t]??=[]).push(f,...(L.length>3?[()=>clone0(pick(L))]:[]))}
function clone0(q){return JSON.parse(JSON.stringify(q))}
// 한 계단씩 풀이
function actSteps(q){const A=q.type==='arrow'&&(q.ids||[q.arw]);
  if(q.type==='tap')return[{p:q.hint,f:[[q.code+'!','문제의 그림']]},{p:q.solution,f:[[q.code+'!*'+q.want.join(','),'정답 자리']]}];
  if(q.type==='draw')return q.start?[{p:`출발 물질을 먼저 보세요. ${q.hint}`,f:[['~'+q.start+'!','출발 물질']]},...(q.traps||[]).slice(0,1).map(([s,m])=>({p:`흔한 실수예요. ${m}`,f:[['~'+s+'!','틀린 그림']]})),{p:q.solution,f:[['~'+q.target+'!','생성물']]}]:null;
  if(q.type==='order')return[{p:q.hint,f:[['~'+q.from+'!','출발'],['~'+q.to+'!','목표']]},...q.want.map((x,i)=>({p:`${i+1}번째는 ${x}예요.`})),{p:q.solution}];
  return A?[{p:'먼저 전자가 넉넉한 곳을 찾아요. 점 두 개로 그린 lone pair나 결합에서 화살표가 출발해요.'},...A.map((i,k)=>({p:(A.length>1?`${k+1}단계예요. `:'')+ARW[i].st.p.replaceAll('*',''),f:[[`@m:${i}:9`,A.length>1?`${k+1}단계`:'정답']]}))]:null}
for(const[k,m]of Object.entries({downfield:'ppm이 큰 쪽, 그래프의 왼쪽',nbs:'allylic 자리에 Br을 붙이는 시약','base-promoted':'염기가 일으키는',tmscl:'OH를 잠깐 가리는 시약',malonate:'COOH 둘 사이에 CH2가 있는 산의 ester','n-methylethanamine':'N에 CH3와 ethyl이 붙은 2차 amine','higher-priority':'CIP 순위가 더 높은',ch:'탄소 1개에 수소 1개'}))WORD[k]??=m;
