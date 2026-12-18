'use strict';
/* 원서(McMurry 10판) 차례에서 빠졌던 절과 2학기 범위. 형식은 full.js와 같음. MINI: 유기화학1 보충(29~30번), REST: 구조 분석 뒤(35번부터) */
const MINI=[
{t:['극성과 분자 사이 힘','전자의 자리, 치우침, 분자끼리 끌리는 힘을 봐요','전자 배치, 전기음성도와 쌍극자, Lewis 산·염기, 비공유 상호작용과 끓는점, alkyl group과 차수, 분자 orbital'],pic:'CC(C)=O',goal:'결합의 치우침을 표시하고 끓는점을 견줄 수 있어요',life:'도마뱀붙이는 발바닥 털과 벽 사이의 분산력만으로 천장에 매달려요.',pre:[0,7],ch:'1, 2, 3',
k:['탄소는 1s² 2s² 2p²','전기음성도가 큰 쪽이 δ−','Lewis acid는 전자쌍을 받는다','수소 결합 > 쌍극자 > 분산력','methyl, 1차, 2차, 3차는 붙은 탄소 수','bonding MO가 차면 결합이 생긴다'],
c:[{h:'전자가 앉는 자리',e:'Electron configuration',p:'전자는 낮은 자리부터 채워요. 이 자리표가 *electron configuration*(전자 배치)이에요. orbital 하나에는 전자가 둘까지 들어가요.',r:[['H','1s¹'],['C','1s² 2s² 2p²'],['N','1s² 2s² 2p³'],['O','1s² 2s² 2p⁴']],
st:`원자 속 전자에게는 방이 있어요. 이 방이 *orbital*(궤도함수)예요. 공 모양이 s, 아령 모양이 p예요.
방 하나에는 둘까지만 들어가요. 두 전자는 서로 반대로 도는 *spin*이어야 해요.
아래층부터 채워요. 1s, 2s, 2p 순서예요. p 방은 셋이라 하나씩 먼저 나눠 앉아요.
탄소는 전자가 6개예요. 1s에 둘, 2s에 둘, 2p에 둘이에요. 바깥층의 네 개가 결합에 나서요.`,ask:['orbital 하나에 들어가는 전자는 최대 몇 개인가요?','2개','1개','8개']},
{h:'전자가 치우친 결합',e:'Electronegativity and dipole',p:'전자를 당기는 힘이 *electronegativity*(전기음성도)예요. 차이가 나면 한쪽이 δ−, 다른 쪽이 δ+인 *polar covalent bond*(극성 공유결합)가 돼요. 분자 전체의 치우침은 *dipole moment*이에요.',r:[['F','4.0'],['O','3.5'],['N','3.0'],['Cl','3.0'],['C','2.5'],['H','2.1']],
st:`줄다리기를 떠올려 보세요. 힘이 같으면 줄이 가운데 있고, 한쪽이 세면 끌려가요.
F, O, N, Cl은 힘이 세요. C와 H는 힘이 비슷해서 C–H는 거의 치우치지 않아요.
C–O에서는 전자가 O 쪽으로 끌려가요. 그래서 O가 δ−, C가 δ+예요.|CC(C)=O!*1,3::C는 δ+, O는 δ−
분자 전체도 봐야 해요. CO2는 양쪽에서 똑같이 당겨 비겨요. 그래서 쌍극자가 0이에요.|O=C=O::서로 비김`,ask:['C–Cl에서 δ+인 쪽은?','C','Cl','둘 다 아님']},
{h:'전자쌍으로 보는 산과 염기',e:'Lewis acid and base',p:'전자쌍을 받으면 *Lewis acid*, 주면 *Lewis base*예요. H⁺가 없어도 쓸 수 있는 더 넓은 정의예요.',r:[['Lewis acid','H⁺, BF3, AlCl3, FeBr3, Mg²⁺'],['Lewis base','O, N의 lone pair를 가진 것']],
st:`Brønsted는 H⁺를 주고받는 것으로 봤어요. Lewis는 전자쌍을 주고받는 것으로 봐요.
BF3의 붕소는 전자가 6개뿐이라 빈자리가 있어요. 전자쌍을 받을 수 있으니 산이에요.
ether의 산소는 전자쌍이 있으니 주는 쪽, 염기예요.|CCOCC!l*2::전자쌍을 주는 O
benzene 반응에 쓴 AlCl3와 FeBr3가 바로 Lewis acid였어요. 빈자리로 halogen을 끌어당겨 사납게 만들었지요.`,ask:['Lewis acid가 하는 일은?','전자쌍을 받는다','전자쌍을 준다','H를 준다']},
{h:'분자끼리 끌리는 힘',e:'Noncovalent interactions',p:'끓는점은 분자끼리 끌리는 힘이 정해요. *hydrogen bond*(수소 결합)가 가장 세고, *dipole–dipole force*(쌍극자 힘), *dispersion force*(분산력) 순서예요.',r:[['수소 결합','O–H, N–H가 있을 때'],['쌍극자 힘','극성 분자끼리'],['분산력','모든 분자. 클수록 셈']],
st:`물이 끓을 때 O–H는 끊어지지 않아요. 분자끼리 떨어질 뿐이에요. 그래서 끌리는 힘이 중요해요.
모든 분자에는 *dispersion force*(분산력)가 있어요. 전자가 잠깐 쏠리며 생기는 약한 힘이에요. 분자가 크고 길수록 세요.|~CCCCC::36 °C&&~CC(C)(C)C::9.5 °C
가지가 많으면 공처럼 둥글어 닿는 면이 좁아요. 그래서 같은 C5H12라도 가지가 많으면 낮은 온도에서 끓어요.
O나 N에 붙은 H는 옆 분자의 전자쌍에 끌려요. 이것이 *hydrogen bond*(수소 결합)예요. 물과 친하면 *hydrophilic*(친수성), 멀리하면 *hydrophobic*(소수성)이에요.`,ask:['끓는점이 가장 높은 것은?','pentane','2-methyl\u200bbutane','2,2-dimethyl\u200bpropane']},
{h:'가지 이름과 차수',e:'Alkyl groups',p:'alkane에서 H 하나를 뺀 조각이 *alkyl group*이에요. 붙은 탄소의 수에 따라 *primary*(1차), *secondary*(2차), *tertiary*(3차), *quaternary*(4차)로 불러요.',r:[['isopropyl','(CH3)2CH–'],['sec-butyl','CH3CH2CH(CH3)–'],['isobutyl','(CH3)2CHCH2–'],['tert-butyl','(CH3)3C–']],
st:`methyl, ethyl은 이미 배웠어요. 탄소가 셋을 넘으면 어디로 붙느냐에 따라 이름이 달라져요.
propyl은 끝으로, isopropyl은 가운데로 붙은 것이에요.|CCCBr::propyl&&CC(C)Br::isopropyl
butyl은 넷이에요. 곧은 butyl, 안쪽으로 붙은 sec-butyl, 갈라진 isobutyl, 가장 뭉친 tert-butyl이에요.|CCC(C)Br::sec-butyl&&CC(C)CBr::isobutyl&&CC(C)(C)Br::tert-butyl
차수는 그 탄소에 붙은 탄소의 수예요. 하나면 1차, 둘이면 2차, 셋이면 3차, 넷이면 4차예요. 반응이 이 수를 따라 달라져요.|CC(C)(C)CC!*1::4차 탄소`,ask:['(CH3)3C–의 이름은?','tert-butyl','sec-butyl','isobutyl']},
{h:'orbital이 합쳐지면',e:'Molecular orbitals',p:'두 원자의 orbital이 합쳐지면 *molecular orbital*(분자 궤도함수)가 둘 생겨요. 낮은 쪽이 *bonding*(결합성), 높은 쪽이 *antibonding*(반결합성)이에요. 전자는 낮은 쪽부터 채워요.',r:[['σ, π','낮음, 결합을 만듦'],['σ*, π*','높음, 결합을 약하게 함'],['ethene의 π 전자 2개','모두 π에']],
st:`두 물결이 만나면 합쳐져 커지거나 서로 지워져요. orbital도 물결이라 똑같아요.
커지게 합쳐지면 두 원자 사이에 전자가 모여 편해져요. 이것이 *bonding orbital*(결합성 궤도함수)예요.
지워지게 합쳐지면 사이가 텅 비어 불편해요. *antibonding orbital*(반결합성 궤도함수)고 별표를 붙여 σ*, π*라고 써요.
전자는 낮은 자리부터 앉으니 보통 별표 자리는 비어 있어요. 빛을 받으면 전자가 별표로 뛰어올라요. UV를 배울 때 다시 만나요.`,ask:['전자가 먼저 채우는 쪽은?','bonding','antibonding','아무 쪽이나']}],
q:`1|Which atom is the most electronegative?|전기음성도가 가장 큰 원자는 무엇일까요?|F~fluorine|O~산소~두 번째예요.|N~질소~산소보다 작아요.|C~탄소~가운데쯤이에요.|주기율표의 오른쪽 위를 보세요.|F가 4.0으로 가장 커요.
1|Why is the dipole moment of CO2 zero?|CO2의 dipole moment은 왜 0일까요?|Its two bond dipoles cancel~두 결합의 치우침이 비겨서|Its bonds are not polar~결합에 치우침이 없어서~C=O는 크게 치우쳐요.|It has no electrons~전자가 없어서~많이 있어요.|It is bent~꺾여 있어서~곧은 분자예요.|양쪽에서 똑같이 당기면?|곧은 분자라 양쪽 힘이 서로 지워져요.|O=C=O
2|Why is BF3 a Lewis acid?|BF3는 왜 Lewis 산일까요?|B can accept an electron pair~B가 전자쌍을 받을 수 있어서|B gives an electron pair~B가 전자쌍을 줘서~줄 전자쌍이 없어요.|It has an acidic H~산성 H가 있어서~H가 없어요.|F is a metal~F가 금속이라서~halogen이에요.|B의 전자 수를 세어 보세요.|B는 전자가 6개뿐이라 빈자리로 전자쌍을 받아요.
3|Which compound boils at the highest temperature?|가장 높은 온도에서 끓는 것은 무엇일까요?|butan-1-ol~butan-1-ol|diethyl ether~다이ethyl ether~O–H가 없어요.|pentane~pentane~분산력뿐이에요.|butanal~butanal~O–H가 없어요.|크기가 비슷하니 O–H를 찾으세요.|hydrogen bond(수소 결합)를 하는 alcohol이 가장 높아요.
4|What type of carbon is bonded to four other carbons?|다른 탄소 넷과 결합한 탄소는 무엇일까요?|Quaternary~4차|Tertiary~3차~탄소 셋과 H 하나예요.|Secondary~2차~탄소 둘이에요.|Primary~1차~탄소 하나예요.|붙은 탄소의 수가 곧 이름이에요.|넷이면 quaternary(4차)이고 H가 없어요.
5|Where do the two pi electrons of ethene sit?|ethene의 π 전자 둘은 어디에 있을까요?|In the bonding pi orbital~결합성 π orbital|In the antibonding pi orbital~반결합성 π orbital~높은 자리라 비어 있어요.|One in each orbital~하나씩 나눠서~낮은 쪽에 둘이 들어가요.|In the 1s orbital~1s orbital~안쪽 전자의 자리예요.|낮은 자리부터 채워요.|낮은 bonding π에 둘이 모두 들어가 결합이 돼요.|C=C`,
es:`Why does 2,2-dimethylpropane boil at a lower temperature than pentane?|2,2-dimethylpropane은 왜 pentane보다 낮은 온도에서 끓을까요?|분자식이 같음을 말한다;모양과 닿는 면적을 비교한다;분산력과 끓는점을 잇는다|둘 다 C5H12예요. 2,2-dimethylpropane은 공처럼 둥글어 서로 닿는 면이 좁아요. 그래서 분산력이 약해 더 낮은 온도에서 떨어져 끓어요.`},

{t:['더 깊은 입체와 반응','1학기 원서의 남은 절을 채워요','cycloalkane 이름, 다환 고리, prochirality, N·P·S chiral, carbene과 고리 만들기, alkyne 절단, 동위원소 효과, E1cB, 생체 반응'],pic:'~C1CC2CCC1C2',goal:'prochiral 탄소를 찾고 E1cB와 carbene 반응을 알아볼 수 있어요',life:'몸속 효소는 ethanol의 똑같아 보이는 H 둘을 구별해서 언제나 같은 하나만 떼어 가요.',pre:[11,14,21],ch:'4, 5, 8, 9, 11',
k:['고리 이름은 cyclo-, 가지는 작은 번호로','하나만 바꾸면 chiral이 되는 탄소가 prochiral','carbene은 alkene에 붙어 삼각 고리','KMnO4나 O3는 alkyne을 COOH로 자른다','C–D가 느리면 그 단계에서 C–H가 끊긴다'],
c:[{h:'고리의 이름과 겹친 고리',e:'Cycloalkane names and polycycles',p:'고리는 cyclo-를 붙이고 가지에 가장 작은 번호를 줘요. 두 고리가 붙은 *decalin*이나 다리를 놓은 *norbornane*은 *polycyclic*(다환) 분자예요.',m:[['~C1CCC2CCCCC2C1','decalin'],['~C1CC2CCC1C2','norbornane']],
st:`고리에 가지가 하나면 번호가 필요 없어요. 둘부터 번호를 매겨요.|CC1CCCC1::methylcyclopentane
알파벳이 앞선 가지를 1번에 두고, 나머지가 작은 번호를 받게 돌아요.|CCC1CCCC(C)C1::1-ethyl-3-methyl
고리 둘이 변 하나를 나누면 *decalin*이에요. 이어진 자리의 H가 반대면 trans, 같은 쪽이면 cis예요. 둘은 서로 바뀔 수 없어요.|~C1CCC2CCCCC2C1::decalin
고리에 다리를 놓으면 *norbornane*처럼 단단한 모양이 돼요. 스테로이드도 겹친 고리예요.`,ask:['CH3 둘이 이웃한 탄소에 있는 육각 고리의 이름은?','1,2-dimethyl\u200bcyclohexane','1,3-dimethyl\u200bcyclohexane','2,3-dimethyl\u200bcyclohexane']},
{h:'chiral이 되기 한 걸음 전',e:'Prochirality',p:'하나만 바꾸면 chiral이 되는 자리를 *prochiral*이라고 해요. 평평한 C=O는 *Re face*와 *Si face*가 있고, CH2의 두 H는 *pro-R*와 *pro-S*로 나눠요.',r:[['sp2 탄소','Re 면, Si 면'],['sp3 CH2','pro-R H, pro-S H'],['효소','둘 중 하나만 고름']],
st:`butanone은 chiral이 아니에요. 그런데 C=O에 H가 하나 붙으면 중심이 생겨요. 이런 자리를 *prochiral*이라고 해요.|CCC(C)=O!*2::앞뒤로 공격받는 탄소
앞에서 붙으면 R, 뒤에서 붙으면 S가 될 수 있어요. 실험실에서는 반반이라 racemic이 돼요.
평평한 탄소의 두 면은 이름이 있어요. 순위를 따라 시계 방향으로 보이면 *Re*, 반대면 *Si*예요.
CH2의 H 둘도 하나씩 D로 바꿔 보면 R과 S로 갈려요. 각각 *pro-R*, *pro-S* H예요. 효소는 둘을 구별해요.|CCO!h*1::ethanol의 CH2
질소나 인, 황도 중심이 될 수 있어요. 질소는 우산처럼 빨리 뒤집혀서 보통 나눌 수 없어요.`,ask:['효소가 없는 실험실에서 butanone에 H를 붙이면?','racemic mixture','R만','S만']},
{h:'전자가 6개뿐인 탄소',e:'Carbenes',p:'결합이 둘이고 전자쌍이 하나인 중성 탄소가 *carbene*이에요. alkene에 한 번에 붙어 *cyclopropane* 고리를 만들어요. CH2I2와 Zn(Cu)를 쓰면 *Simmons–Smith reaction*이에요.',r:[['CHCl3 + KOH','CCl2, dichlorocarbene'],['CH2I2 + Zn(Cu)','CH2를 건넴'],['입체','syn, 모양이 보존됨']],
st:`탄소는 손이 넷인데 둘만 잡고 전자쌍 하나를 들고 있는 녀석이 있어요. 전하는 0이지만 전자가 6개라 몹시 급해요. 이것이 *carbene*이에요.
chloroform, CHCl3에 센 염기를 넣으면 H와 Cl이 같은 탄소에서 빠져 CCl2가 생겨요.
carbene은 alkene의 두 탄소에 한꺼번에 걸쳐 앉아 삼각 고리가 돼요.|~C1=CCCCC1::앞&&ClC1(Cl)C2CCCCC12::CCl2가 붙은 뒤
Cl 없는 고리를 원하면 CH2I2와 Zn(Cu)를 써요. 한 번에 붙으니 cis alkene은 cis로 남아요.`,ask:['carbene이 alkene에 붙으면 생기는 것은?','삼각 고리','사각 고리','긴 사슬']},
{h:'alkyne 자르기',e:'Oxidative cleavage of alkynes',p:'O3나 KMnO4는 삼중결합도 잘라요. 안쪽 탄소는 *carboxylic acid*가 되고, 끝의 ≡CH는 CO2가 돼요. alkyne은 dibromide에서 HBr을 두 번 빼서 만들어요.',r:[['R–C≡C–R′','RCOOH + R′COOH'],['R–C≡C–H','RCOOH + CO2'],['만들기','Br2, 그다음 NaNH2']],
st:`alkene을 자르면 C=O였어요. alkyne은 더 산화되어 COOH까지 가요.|CCC#CC!*2,3::자를 곳
조각마다 COOH를 달아 주면 돼요.|CCC(=O)O::propanoic acid&&CC(=O)O::acetic acid
끝에 있는 탄소는 혼자라 CO2로 날아가요. 요즘은 구조를 NMR로 보니 자르는 일은 드물어요.`,ask:['but-1-yne을 KMnO4로 자르면 나오는 기체는?','CO2','H2','O2']},
{h:'무거운 수소로 알아내기',e:'Isotope effect and E1cB',p:'D로 바꿨을 때 느려지면 그 C–H가 느린 단계에서 끊긴다는 뜻이에요. 이것이 *deuterium isotope effect*(중수소 동위원소 효과)예요. H가 먼저 떨어져 음이온을 거치는 제거는 *E1cB*(짝염기 제거) 반응이에요.',r:[['E2','D면 느려짐'],['E1','D여도 비슷함'],['E1cB','C=O 옆 H, 나쁜 이탈기']],
st:`*deuterium*(중수소), D는 H보다 두 배 무거워요. C–D는 C–H보다 조금 더 단단해서 끊기 힘들어요.
D로 바꿨더니 반응이 일곱 배쯤 느려졌다면, 느린 단계에서 그 결합이 끊기는 거예요. E2가 그래요.
E1은 이탈기가 떠나는 단계가 느려서 D로 바꿔도 거의 같아요.
세 번째 제거 길도 있어요. C=O 옆의 H는 산성이라 먼저 떨어져 음이온이 돼요. 그다음 나쁜 이탈기 OH⁻까지 밀어내요. 이것이 *E1cB*(짝염기 제거)예요.|CC(O)CC=O!*1,2::OH와 C=O가 두 칸 사이`,ask:['D로 바꿨더니 크게 느려졌어요. 어느 길인가요?','E2','E1','SN1']},
{h:'몸속의 같은 반응',e:'Biological reactions',p:'몸속 반응도 같은 화살표를 따라요. 촉매는 *enzyme*(효소)이고, 이탈기로는 halogen 대신 *diphosphate*(이인산)를 많이 써요. 효소는 한쪽 거울상만 만들어요.',r:[['실험실','halogen, 유기 용매, 가열'],['몸속','인산, 물, 37 °C'],['선택성','거울상 하나만']],
st:`세포는 37도의 물속에서 일해요. 뜨겁게 끓이지도 않는데 빨라요. *enzyme*(효소)이 언덕을 여러 작은 언덕으로 나눠 주기 때문이에요.
halogen 대신 인산 묶음이 떠나요. *diphosphate*(이인산)는 음전하가 여러 산소에 퍼져 편안히 떠날 수 있어요.
효소의 자리는 한쪽 손 장갑 같아요. 그래서 기질의 한 면으로만 반응하고 거울상 하나만 나와요.`,ask:['몸속 반응에서 자주 떠나는 이탈기는?','diphosphate','Br⁻','OH⁻']}],
q:`0|What is the name of a six-membered ring with CH3 groups on C1 and C3?|1번과 3번에 CH3가 있는 육각 고리의 이름은 무엇일까요?|1,3-dimethylcyclohexane|1,5-dimethylcyclohexane~~더 작은 번호로 돌아야 해요.|1,2-dimethylcyclohexane~~이웃한 탄소일 때예요.|1,3-dimethylcyclopentane~~오각 고리의 이름이에요.|작은 번호가 되게 돌아 보세요.|1번에서 가까운 쪽으로 세어 1,3이에요.|~CC1CCCC(C)C1
1|Which molecule has a prochiral carbonyl carbon?|carbonyl 탄소가 prochiral인 분자는 무엇일까요?|butanone~butanone|propanone~propanone~양쪽이 같은 CH3예요.|pentan-3-one~pentan-3-one~양쪽이 같은 ethyl이에요.|methanal~methanal~양쪽이 모두 H예요.|C=O의 양쪽이 다른 것을 찾으세요.|CH3와 ethyl이 달라 H가 붙으면 중심이 생겨요.
2|What forms when a carbene adds to an alkene?|carbene이 alkene에 붙으면 무엇이 생길까요?|A cyclopropane ring~cyclopropane 고리|A cyclobutane ring~cyclobutane 고리~탄소는 하나만 더해져요.|An alkyne~alkyne~π 결합이 줄어요.|An epoxide~epoxide~산소가 아니라 탄소예요.|alkene 탄소 둘에 하나를 더하세요.|탄소 2 + 1 = 3, 삼각 고리예요.
3|Pent-2-yne is cut by KMnO4. Which acids form?|pent-2-yne을 KMnO4로 잘라요. 어떤 산이 생길까요?|Acetic and propanoic acid~acetic acid와 propanoic acid|Two acetic acids~acetic acid 둘~탄소가 5개예요.|Butanoic acid and CO2~butanoic acid와 CO2~pent-1-yne일 때예요.|Pentanoic acid only~pentanoic acid만~사슬이 잘려요.|2번과 3번 사이를 자르세요.|탄소 2개와 3개 조각이 모두 COOH를 가져요.|CCC#CC
4|Replacing H with D slows a reaction seven times. What does this show?|H를 D로 바꾸니 일곱 배 느려졌어요. 무엇을 뜻할까요?|C–H breaks in the slow step~느린 단계에서 C–H가 끊김|The reaction is E1~E1 반응임~E1은 거의 안 변해요.|D is a better base~D가 더 좋은 염기임~D는 H와 같은 원소예요.|The product is unstable~생성물이 불안정함~속도와 안정성은 달라요.|어느 결합이 더 끊기 힘든가요?|C–D가 더 단단해서 그 결합이 끊기는 단계가 느려져요.
4|Which compound is most likely to react by E1cB?|E1cB로 반응하기 쉬운 화합물은 무엇일까요?|A beta-hydroxy ketone~beta-hydroxy ketone|A tertiary bromide~3차 bromide~E2나 E1로 가요.|A simple alkane~단순한 alkane~이탈기가 없어요.|A primary iodide~1차 iodide~SN2로 가요.|C=O 옆의 산성 H를 찾으세요.|산성 H와 두 칸 건너 OH가 있어야 해요.`,
es:`Why does an enzyme give one enantiomer from a prochiral ketone while NaBH4 gives a racemate?|prochiral ketone에서 효소는 왜 한 거울상만, NaBH4는 왜 racemic을 줄까요?|평평한 C=O의 두 면을 말한다;NaBH4가 양쪽에서 똑같이 붙음을 말한다;효소의 chiral 자리가 한 면만 보임을 말한다|C=O는 평평해서 두 면이 있어요. NaBH4는 어느 면이든 똑같이 붙어 R과 S가 반반이에요. 효소는 chiral한 자리에 ketone을 한 방향으로만 붙들어 한 면만 열어 줘요.`}];
const REST=[
{t:['분석 심화','조각, 복잡한 갈라짐, 빛의 색까지 읽어요','질량 분석의 조각내기, 전자기파, 복잡한 spin 갈라짐, DEPT, 방향족 신호, UV와 Beer–Lambert, 색과 시각'],pic:'CC=CC=O',goal:'조각 봉우리와 DEPT, UV를 읽어 구조를 좁힐 수 있어요',life:'눈 속의 retinal은 빛을 받으면 cis에서 trans로 바뀌며 신호를 보내요. 그래서 우리가 봐요.',pre:[33],ch:'12, 13, 14, 15',
k:['C–C는 안정한 양이온이 생기는 쪽으로 끊긴다','DEPT-135: CH와 CH3 위로, CH2 아래로','이웃이 서로 다르면 (n+1)(m+1)줄','π가 길수록 λmax가 커진다','A = ε × c × l'],
c:[{h:'부서진 조각 읽기',e:'Fragmentation',p:'분자 이온은 부서지며 *fragment*(조각)를 남겨요. 가장 큰 봉우리가 *base peak*(기준 봉우리)예요. 더 안정한 양이온이 생기는 쪽으로 끊어져요.',r:[['alcohol','alpha 쪽 끊김, M − 18(물)'],['ketone','alpha 쪽 끊김, acyl 양이온'],['긴 사슬 C=O','McLafferty 자리옮김']],
st:`무게를 재려고 세게 치면 분자가 부서져요. 양이온이 된 조각만 봉우리로 보여요.
아무 데서나 부서지지 않아요. 3차나 allylic처럼 편한 양이온이 생기는 곳이 잘 끊어져요.|CC(C)(C)CC!*1::이쪽에 +가 남음
C=O나 OH 바로 옆 결합도 잘 끊어져요. 이것을 *alpha cleavage*라고 해요.|CCC(C)=O!*1,2::C=O 옆이 끊김
alcohol은 물이 빠져 18만큼 가벼운 봉우리를 남겨요. gamma H가 있는 ketone은 H를 건네며 alkene이 빠져요. 이것이 *McLafferty rearrangement*예요.
단백질처럼 큰 분자는 살살 띄워 날아간 시간으로 무게를 재요. *TOF*(비행 시간) 방식이에요.`,ask:['alcohol에서 M − 18 봉우리는 무엇이 빠진 것인가요?','물','CH3','CO']},
{h:'빛의 종류와 에너지',e:'Electromagnetic spectrum',p:'*frequency*(진동수)가 클수록 에너지가 크고 *wavelength*(파장)는 짧아요. UV는 전자를, IR은 결합의 떨림을, 라디오파는 핵의 spin을 움직여요.',r:[['UV, 200–400 nm','π 전자가 뛰어오름'],['IR','결합이 떨림'],['radio wave','핵 spin이 뒤집힘']],
st:`빛은 물결이에요. 물결 하나의 길이가 파장, 1초에 지나가는 수가 진동수예요.
짧은 물결일수록 에너지가 커요. 식으로는 E = hν = hc/λ예요.
기계마다 쓰는 빛이 달라요. UV는 전자를 높은 방으로 올리고, IR은 결합을 떨게 하고, 라디오파는 핵을 뒤집어요.`,ask:['에너지가 가장 큰 빛은?','UV','IR','라디오파']},
{h:'겹쳐서 갈라진 신호',e:'Complex splitting',p:'이웃이 두 종류면 따로따로 갈라져요. 벌어진 폭이 *coupling constant*(짝지음 상수), J예요. trans 이웃은 약 15 Hz, cis는 약 10 Hz라 이중결합의 모양도 알 수 있어요.',r:[['n개와 m개','(n+1)(m+1)줄까지'],['trans C=C','J 약 15 Hz'],['cis C=C','J 약 10 Hz'],['benzene의 H','6.5–8 ppm']],
st:`옆집이 한 종류면 n+1이었어요. 양옆에 성격이 다른 이웃이 살면 한 번 갈라지고 또 갈라져요.|CC=CC=O!h*2::양옆이 다른 H
이웃 하나에 두 줄, 또 다른 이웃 하나에 두 줄이면 모두 네 줄이에요. 이것을 *doublet of doublets*(이중선의 이중선)라고 불러요.
줄 사이의 폭은 이웃마다 정해져 있어요. 폭이 같으면 서로 이웃이라는 증거예요.
같은 탄소의 H 둘도 chiral center 옆이면 자리가 달라 신호가 둘로 나뉘기도 해요. *diastereotopic*(부분입체성) H라고 해요.`,ask:['J가 15 Hz예요. 이중결합의 모양은?','trans','cis','삼중결합']},
{h:'CH, CH2, CH3 가려내기',e:'DEPT NMR',p:'*DEPT*는 13C 신호에 H가 몇 개 붙었는지 알려 줘요. DEPT-90에는 CH만, DEPT-135에는 CH와 CH3가 위로, CH2가 아래로 나와요. H 없는 탄소는 사라져요.',r:[['DEPT-90','CH만'],['DEPT-135 위','CH, CH3'],['DEPT-135 아래','CH2'],['둘 다 없음','H 없는 C']],
st:`보통 13C는 탄소의 종류 수만 알려 줘요. H가 몇 개인지는 몰라요.
*DEPT*는 같은 시료를 세 번 재요. 세 장을 견주면 탄소의 신분이 드러나요.
90도 사진에 나오면 CH예요. 135도에서 아래로 뒤집히면 CH2, 90도에 없고 135도에서 위면 CH3예요.|CC(C)CO!h::CH3, CH, CH2
보통 사진에는 있는데 DEPT에 없으면 H가 없는 탄소예요. C=O나 가지가 넷인 탄소가 그래요.`,ask:['DEPT-135에서 아래로 나온 신호는?','CH2','CH','CH3']},
{h:'UV와 색',e:'Ultraviolet spectroscopy',p:'conjugated 분자는 UV를 흡수해 π 전자가 *HOMO*에서 *LUMO*로 올라가요. 가장 많이 흡수하는 파장이 *λmax*예요. 흡수량은 농도에 비례해요.',r:[['buta-1,3-diene','217 nm'],['hexa-1,3,5-triene','258 nm'],['beta-carotene','455 nm, 주황색'],['A = εcl','농도를 잰다']],
st:`π가 길게 이어질수록 채워진 방과 빈 방의 높이 차가 줄어요. 그래서 힘이 약한, 긴 파장의 빛으로도 올라가요.|C=CC=C::217 nm&&C=CC=CC=C::258 nm
이중결합이 여덟 개쯤 넘으면 눈에 보이는 빛까지 흡수해요. 남은 빛이 우리가 보는 색이에요.
당근은 푸른빛을 먹고 주황빛을 돌려보내요. 청바지의 남색도 긴 conjugation 덕분이에요.
얼마나 먹는지는 농도와 지나간 길이에 비례해요. A = εcl, 이것으로 농도를 재요.`,ask:['conjugation이 길어지면 λmax는?','커진다','작아진다','그대로다']}],
q:`0|Why does 2,2-dimethylbutane show a large peak at m/z 57?|2,2-dimethylbutane은 왜 m/z 57에 큰 봉우리가 있을까요?|A stable tert-butyl cation forms~안정한 tert-butyl 양이온이 생겨서|Water is lost~물이 빠져서~산소가 없어요.|It is the molecular ion~분자 이온이라서~분자량은 86이에요.|A CH3 cation forms~CH3 양이온이 생겨서~그것은 15예요.|57은 탄소 4개와 H 9개예요.|ethyl이 떨어지고 3차인 C4H9⁺가 남아요.|CC(C)(C)CC
3|A carbon signal points down in DEPT-135. What is it?|DEPT-135에서 아래를 향한 탄소 신호예요. 무엇일까요?|CH2|CH3~~위로 나와요.|CH~~위로 나와요.|C with no H~H 없는 C~아예 안 나와요.|뒤집히는 것은 하나뿐이에요.|DEPT-135에서는 CH2만 아래로 나와요.
2|A vinyl H has J = 16 Hz with its neighbor. What is the geometry?|vinyl H가 이웃과 J = 16 Hz예요. 모양은 무엇일까요?|trans|cis~~약 10 Hz예요.|Both on one carbon~한 탄소에 둘 다~약 2 Hz예요.|It is a ring~고리임~J만으로는 몰라요.|큰 값은 서로 반대쪽이에요.|trans 이웃끼리의 J가 약 15 Hz로 가장 커요.
4|Which compound absorbs at the longest wavelength?|가장 긴 파장을 흡수하는 화합물은 무엇일까요?|octa-1,3,5,7-tetraene|hexa-1,3,5-triene~~π가 하나 적어요.|buta-1,3-diene~~π가 둘뿐이에요.|ethene~~이어진 π가 없어요.|이어진 이중결합을 세세요.|넷이 이어져 HOMO와 LUMO의 차이가 가장 작아요.
1|Which radiation flips nuclear spins in NMR?|NMR에서 핵 spin을 뒤집는 빛은 무엇일까요?|Radio waves~라디오파|Ultraviolet light~자외선~전자를 올려요.|Infrared light~적외선~결합을 떨게 해요.|X-rays~엑스선~결정의 구조를 봐요.|에너지가 가장 작은 빛이에요.|핵 spin의 차이는 아주 작아 라디오파면 충분해요.
2|An H has one neighbor of one kind and two of another. How many lines at most?|H 하나의 이웃이 한 종류 1개, 다른 종류 2개예요. 최대 몇 줄일까요?|6|4~~두 이웃을 따로 세요.|3~~한쪽만 셌어요.|5~~더하지 않고 곱해요.|(n+1)과 (m+1)을 곱하세요.|(1+1) × (2+1) = 6줄이에요.`,
es:`How do DEPT spectra tell a CH3 carbon from a CH carbon?|DEPT로 CH3와 CH를 어떻게 구별할까요?|DEPT-90에는 CH만 나옴을 말한다;DEPT-135에는 둘 다 위로 나옴을 말한다;둘을 견준다고 말한다|DEPT-135에서는 CH와 CH3가 모두 위로 나와 헷갈려요. DEPT-90에는 CH만 나오니, 135에는 있고 90에는 없는 위쪽 신호가 CH3예요.`},

{t:['방향족 심화','benzene의 친척과 남은 반응들이에요','방향족 이름, 방향족 이온과 heterocycle, 다환 방향족, 세 번째 가지, 친핵성 방향족 치환, benzyne, 환원, 여러 단계 합성'],pic:'c1ccncc1',goal:'두 가지 이상 달린 benzene을 순서대로 만들 수 있어요',life:'카페인과 니코틴, DNA의 염기에도 질소가 든 방향족 고리가 들어 있어요.',pre:[32],ch:'15, 16',
k:['cyclopentadienyl 음이온은 6전자라 방향족','pyridine의 전자쌍은 고리 밖, pyrrole은 안','센 활성기가 자리를 정한다','NO2가 ortho, para에 있으면 친핵체가 치환','붙이는 순서가 자리를 정한다'],
c:[{h:'benzene 식구의 이름',e:'Naming aromatic compounds',p:'오래된 이름을 그대로 써요. benzene이 가지로 붙으면 *phenyl*, C6H5CH2–는 *benzyl*이에요. 두 가지의 자리는 ortho, meta, para로 나타내요.',r:[['toluene','CH3'],['phenol','OH'],['aniline','NH2'],['benzoic acid','COOH'],['benzaldehyde','CHO'],['styrene','CH=CH2']],
st:`간단한 것은 가지 이름에 benzene을 붙여요.|Brc1ccccc1::bromobenzene
자주 쓰는 것은 별명이 정식 이름이 됐어요. 이 별명에서 그 가지가 1번이에요.|Oc1ccccc1::phenol&&Nc1ccccc1::aniline
benzene이 가지일 때는 *phenyl*, Ph라고 써요. CH2가 하나 끼면 *benzyl*이에요. 이름이 비슷하니 조심하세요.
가지가 셋 이상이면 번호를 써요. 별명이 있으면 그 자리가 1번이에요.|Cc1ccc(Br)cc1::p-bromotoluene`,ask:['benzene에 NH2가 붙은 것은?','aniline','phenol','toluene']},
{h:'전하가 있어도 방향족',e:'Aromatic ions',p:'전자 수만 4n+2면 이온도 방향족이에요. *cyclopentadienyl anion*과 *tropylium ion*은 모두 6개예요.',r:[['5각 고리 음이온','6개, aromatic'],['5각 고리 양이온','4개, 불안정'],['7각 고리 양이온','6개, aromatic'],['8각 고리','8개, 접혀서 회피']],
st:`cyclopentadiene은 탄소 하나가 sp3라 방향족이 아니에요. π 전자도 4개예요.|C1=CCC=C1::cyclopentadiene
H⁺를 하나 잃으면 전자쌍이 고리에 들어와 6개가 돼요. 갑자기 방향족이 되니 H를 쉽게 내놓아요. pKa가 16으로 물과 비슷해요.|[CH-]1C=CC=C1::6개, 방향족
칠각 고리는 거꾸로예요. H⁻를 내주고 +가 되면 6개가 돼서 안정해요. *tropylium ion*이에요.|[CH+]1C=CC=CC=C1::6개, 방향족
8각 고리 *cyclooctatetraene*은 8개라 평평해지기 싫어 욕조 모양으로 접혀요.`,ask:['cyclopentadiene의 H가 잘 떨어지는 이유는?','방향족 음이온이 되어서','고리가 열려서','sp 탄소라서']},
{h:'질소가 든 고리',e:'Aromatic heterocycles',p:'고리에 다른 원자가 든 것이 *heterocycle*이에요. *pyridine*의 전자쌍은 고리 밖에 있어 염기성이고, *pyrrole*의 전자쌍은 6개에 들어가 염기성이 거의 없어요.',m:[['c1ccncc1','pyridine'],['c1cc[nH]c1','pyrrole']],
st:`pyridine은 benzene의 CH 하나가 N으로 바뀐 거예요. π 전자는 이미 6개예요. N의 전자쌍은 바깥을 향해 남아 있어요.|c1ccncc1::전자쌍이 밖에
그래서 H⁺를 받을 수 있어요. 염기예요.
pyrrole은 오각 고리라 이중결합이 둘, 4개뿐이에요. N의 전자쌍 둘을 빌려 와야 6개가 돼요.|c1cc[nH]c1::전자쌍이 안에
빌려준 전자쌍으로 H⁺를 잡으면 방향족이 깨져요. 그래서 거의 염기가 아니에요.
고리가 겹친 *naphthalene*과 *indole*도 방향족이에요. 좀약 냄새가 naphthalene이었어요.|c1ccc2ccccc2c1::naphthalene`,ask:['염기성이 더 강한 것은?','pyridine','pyrrole','둘이 같다']},
{h:'세 번째 가지의 자리',e:'Additivity of effects',p:'두 가지가 같은 자리를 가리키면 쉬워요. 다르게 가리키면 더 센 *activating group*(활성화기)이 이겨요. 둘 사이의 좁은 자리에는 잘 안 들어가요.',r:[['센 활성','OH, NH2, OR'],['약한 활성','alkyl'],['약한 비활성','halogen'],['센 비활성','NO2, C=O, CN']],
st:`p-nitrotoluene을 봐요. CH3는 ortho로, NO2는 meta로 보내요. 둘 다 같은 자리를 가리켜요. 다툼이 없어요.|Cc1ccc([N+](=O)[O-])cc1::한마음
다투면 전자를 많이 주는 쪽이 이겨요. OH와 CH3가 함께 있으면 OH의 말을 들어요.|Cc1ccc(O)cc1::OH가 이김
meta로 마주 본 두 가지 사이는 비좁아요. 자리가 맞아도 거의 안 들어가요.
I는 산화제와 함께 I2로, F는 특별한 시약으로 붙여요. SO3H는 묽은 산과 가열하면 다시 떨어져서 자리를 잠깐 막는 데 써요.`,ask:['OH와 CH3가 다투면 누구를 따르나요?','OH','CH3','반반']},
{h:'친핵체가 benzene을 칠 때',e:'Nucleophilic aromatic substitution',p:'ortho나 para에 NO2가 있으면 친핵체가 halogen을 바꿔요. 첨가한 뒤 제거하고, 중간체는 *Meisenheimer complex*예요. NO2가 없으면 아주 센 조건에서 *benzyne*을 거쳐요.',r:[['NO2가 ortho, para','첨가 후 제거'],['NO2가 meta','거의 안 됨'],['NaNH2, 또는 340 °C NaOH','benzyne, 제거 후 첨가']],
st:`benzene은 전자가 많아 친핵체를 싫어해요. SN2도 뒤가 고리라 안 되고 SN1도 안 돼요.|Clc1ccccc1::보통은 무반응
그런데 NO2가 전자를 세게 당기면 이야기가 달라요. 친핵체가 Cl 달린 탄소에 먼저 붙고, −를 NO2가 받아 줘요. 그다음 Cl이 떠나요.|O=[N+]([O-])c1ccc(Cl)cc1::para의 NO2
−가 NO2까지 닿으려면 ortho나 para여야 해요. meta면 소용이 없어요.
NO2가 없어도 억지로 할 수 있어요. 아주 센 염기가 HX를 빼내 삼중결합 비슷한 *benzyne*을 만들어요. 친핵체는 두 탄소 어디로든 붙어서 생성물이 섞여요.`,ask:['benzyne 길의 순서는?','제거, 그다음 첨가','첨가, 그다음 제거','한 번에 치환']},
{h:'순서가 전부인 합성',e:'Synthesis of substituted benzenes',p:'가지를 붙이는 순서가 자리를 정해요. acyl group은 H2, Pd로 alkyl이 되고, NO2는 Fe와 산으로 NH2가 돼요. *catalytic hydrogenation*(촉매 수소화)을 센 조건에서 하면 고리도 cyclohexane이 돼요.',r:[['COR → CH2R','H2, Pd'],['NO2 → NH2','Fe, H3O⁺ 또는 H2'],['CH3 → COOH','KMnO4'],['Friedel–Crafts','센 비활성기가 있으면 안 됨']],
st:`목표가 m-chloropropylbenzene이라고 해 볼게요. propyl은 ortho, para로 보내니 먼저 붙이면 안 돼요.|CCCc1cccc(Cl)c1::목표
meta로 보내는 C=O를 먼저 달아요. propanoyl을 붙이고, Cl을 meta에 넣고, 마지막에 C=O를 H2, Pd로 지워요.|CCC(=O)c1ccccc1::첫걸음&&CCC(=O)c1cccc(Cl)c1::둘째
기억할 규칙이 있어요. Friedel–Crafts는 NO2 같은 센 비활성기가 있으면 안 되고, NH2가 있어도 안 돼요.
halogen과 alkyl은 바꿀 수 없는 가지, NO2와 C=O는 나중에 바꿀 수 있는 가지라고 생각하면 편해요.`,ask:['NO2가 이미 붙은 benzene에서 안 되는 것은?','Friedel–Crafts','bromination','nitration']}],
q:`1|Why is cyclopentadiene unusually acidic?|cyclopentadiene은 왜 유난히 산성일까요?|Its anion is aromatic~음이온이 방향족이라서|It has an sp carbon~sp 탄소가 있어서~sp2와 sp3뿐이에요.|It has an O–H bond~O–H가 있어서~탄소와 수소뿐이에요.|Its cation is aromatic~양이온이 방향족이라서~양이온은 4개예요.|H⁺를 잃은 뒤 π 전자를 세세요.|전자쌍이 들어와 6개가 되어 방향족이 돼요.|C1=CCC=C1
2|Which compound is the stronger base?|더 센 염기는 무엇일까요?|pyridine~pyridine|pyrrole~pyrrole~전자쌍이 방향족에 묶여 있어요.|benzene~benzene~전자쌍이 없어요.|naphthalene~naphthalene~질소가 없어요.|자유로운 전자쌍을 찾으세요.|pyridine의 전자쌍은 고리 밖에 있어 H⁺를 받아요.
4|Which compound reacts fastest with NaOH by addition and elimination?|NaOH와 첨가-제거로 가장 빨리 반응하는 것은 무엇일까요?|p-chloronitrobenzene~para|m-chloronitrobenzene~meta~−가 NO2에 닿지 않아요.|chlorobenzene~chlorobenzene~당기는 기가 없어요.|p-chlorotoluene~para toluene~CH3는 전자를 줘요.|−를 받아 줄 기의 자리를 보세요.|para의 NO2가 −를 받아 안정하게 해요.
4|What is the intermediate when chlorobenzene reacts with NaNH2?|chlorobenzene이 NaNH2와 반응할 때의 중간체는 무엇일까요?|Benzyne~benzyne|A carbocation~탄소양이온~센 염기 조건이에요.|A carbene~carbene~이웃 탄소에서 H가 빠져요.|A radical~radical~전자쌍이 움직여요.|HCl이 빠지면?|이웃한 H와 Cl이 빠져 삼중결합 같은 benzyne이 돼요.
5|How is aniline made from benzene?|benzene에서 aniline을 어떻게 만들까요?|Nitration, then reduction~nitration, 그다음 환원|NH3 and FeBr3~NH3와 FeBr3~NH2를 바로 붙일 수 없어요.|Bromination, then H2~bromination, 그다음 H2~질소가 들어오지 않아요.|KMnO4, then NH3~KMnO4, 그다음 NH3~benzene은 KMnO4에 안 변해요.|질소를 먼저 NO2로 붙이세요.|HNO3로 NO2를 달고 Fe와 산으로 NH2로 바꿔요.|Nc1ccccc1
3|In 4-methylphenol, where does Br2 mainly go?|4-methylphenol에서 Br2는 주로 어디로 갈까요?|ortho to OH~OH의 ortho|ortho to CH3~CH3의 ortho~OH가 더 세요.|on the CH3 group~CH3에~radical 조건이 아니에요.|it replaces OH~OH를 바꿈~H를 바꿔요.|전자를 더 많이 주는 기를 따르세요.|OH가 더 센 활성화기라 그 옆으로 가요.|Cc1ccc(O)cc1`,
es:`Why is pyridine basic but pyrrole almost not?|pyridine은 염기성인데 pyrrole은 왜 거의 아닐까요?|pyridine의 전자쌍이 고리 밖임을 말한다;pyrrole의 전자쌍이 6개에 포함됨을 말한다;H⁺가 붙으면 방향족이 깨짐을 말한다|pyridine은 이미 π 전자 6개라 N의 전자쌍이 고리 밖에 남아 H⁺를 받아요. pyrrole은 그 전자쌍까지 합쳐야 6개라, H⁺를 잡으면 방향족성을 잃으니 거의 받지 않아요.`},

{t:['alcohol 만들기와 phenol','C=O에서 alcohol로, 산소의 친척 황까지','alcohol·phenol 이름, carbonyl 환원과 Grignard로 alcohol 만들기, 보호기, phenol과 quinone, ether 끊기, crown ether, thiol과 sulfide'],pic:'Oc1ccccc1',goal:'원하는 alcohol을 Grignard 시약으로 만들 수 있어요',life:'스컹크의 냄새는 탄소 4개짜리 thiol 때문이에요. 도시가스의 냄새도 황 화합물을 일부러 넣은 거예요.',pre:[30,25],ch:'17, 18',
k:['NaBH4는 aldehyde·ketone, LiAlH4는 ester·산까지','Grignard + ketone = 3차 alcohol','OH가 방해되면 TMS로 잠깐 가린다','phenol이 산화되면 quinone','thiol은 alcohol보다 센 산, 산화되면 disulfide'],
c:[{h:'C=O를 줄여 alcohol로',e:'Reduction to alcohols',p:'*sodium borohydride* NaBH4는 aldehyde와 ketone만 바꿔요. *lithium aluminum hydride* LiAlH4는 더 세서 ester와 carboxylic acid까지 1차 alcohol로 만들어요.',r:[['aldehyde','1차 alcohol'],['ketone','2차 alcohol'],['ester, acid','LiAlH4로 1차 alcohol']],
st:`산화의 반대로 가 볼게요. C=O에 H를 둘 붙이면 alcohol이에요.|CC(C)=O::앞&&CC(C)O::H 둘이 붙은 뒤
H⁻를 건네는 시약이 둘 있어요. NaBH4는 순해서 물이나 alcohol 속에서도 써요. aldehyde와 ketone만 건드려요.
LiAlH4는 사나워요. 물과 만나면 폭발하듯 반응하니 마른 ether에서 써요. ester와 산까지 바꿔요.|CC(=O)OC::ester&&CCO::LiAlH4 뒤
C=C는 둘 다 건드리지 않아요. 그래서 이중결합을 살린 채 C=O만 바꿀 수 있어요.`,ask:['carboxylic acid를 1차 alcohol로 바꾸는 시약은?','LiAlH4','NaBH4','PCC']},
{h:'Grignard로 alcohol 짓기',e:'Alcohols from Grignard reagents',p:'RMgX의 탄소가 C=O의 탄소를 공격하고, 산을 넣으면 alcohol이에요. 무엇과 만나느냐가 차수를 정해요.',r:[['formaldehyde','1차'],['aldehyde','2차'],['ketone','3차'],['ester + 2당량','3차, 같은 R 둘'],['CO2','carboxylic acid']],
st:`드디어 Grignard 시약이 일할 차례예요. δ−인 탄소가 C=O의 δ+ 탄소로 가요.|CC(C)=O!*1::공격받는 탄소
C–C 결합이 생기고 O⁻가 남아요. 산을 넣으면 OH가 돼요.|CC(C)(C)O!*1::CH3MgBr이 붙은 뒤
원하는 alcohol을 보고 거꾸로 생각하세요. OH 달린 탄소에서 가지 하나를 떼면, 그 가지가 RMgX, 나머지가 C=O예요.|CCC(C)(O)c1ccccc1::어디를 뗄까요?
ester는 두 번 공격받아요. 한 번 맞으면 ketone이 되고, ketone이 또 맞아서 같은 가지가 둘 붙어요.`,ask:['ketone과 Grignard 시약이 만나면?','3차 alcohol','2차 alcohol','1차 alcohol']},
{h:'OH를 잠깐 가려 두기',e:'Protecting groups',p:'O–H는 Grignard 시약을 망가뜨려요. 그래서 먼저 TMS–Cl로 *silyl ether*를 만들어 가려요. 이런 가리개가 *protecting group*(보호기)이에요. 일이 끝나면 산이나 F⁻로 벗겨요.',r:[['씌우기','(CH3)3SiCl, 염기'],['일하기','Grignard 등'],['벗기기','H3O⁺ 또는 F⁻']],
st:`한 분자에 O–H와 Br이 함께 있으면 Mg를 넣어도 스스로 망가져요.|OCCCBr!*0::방해하는 OH
페인트칠할 때 문손잡이에 테이프를 붙이지요. 화학에서도 그래요. 이것이 *protecting group*(보호기)이에요.
(CH3)3SiCl로 OSi(CH3)3를 만들면 H가 없어 안전해요. 일이 끝나면 묽은 산으로 벗겨요.
두 단계가 늘어나니 꼭 필요할 때만 써요.`,ask:['보호기를 쓰는 까닭은?','방해하는 OH를 가리려고','반응을 뜨겁게 하려고','색을 내려고']},
{h:'phenol은 다르다',e:'Phenols',p:'benzene에 OH가 붙은 *phenol*은 pKa가 약 10이라 alcohol보다 훨씬 센 산이에요. 음전하가 고리로 퍼져요. 산화하면 *quinone*이 되고, 다시 *hydroquinone*으로 돌아와요.',m:[['O=C1C=CC(=O)C=C1','quinone'],['Oc1ccc(O)cc1','hydroquinone']],
st:`phenol은 NaOH에도 녹아요. alcohol은 못 하는 일이에요.|Oc1ccccc1::pKa 약 10
H⁺를 잃은 뒤 −가 고리의 ortho와 para로 퍼지기 때문이에요. NO2가 있으면 더 세져요.
OH는 센 활성화기라 benzene 치환도 아주 빨라요. 촉매 없이도 Br이 붙어요.
산화하면 C=O가 둘인 quinone이 돼요. 쉽게 되돌아와서 세포가 전자를 나르는 데 써요. *ubiquinone*, 곧 coenzyme Q가 그것이에요.`,ask:['phenol을 산화하면?','quinone','cyclohexane','benzoic acid']},
{h:'ether 끊기와 왕관',e:'Ether cleavage and crown ethers',p:'ether는 센 산 HI나 HBr에만 끊겨요. 1·2차면 SN2로 덜 붐비는 쪽이, 3차면 SN1로 3차 쪽이 halogen을 가져요. *crown ether*는 금속 이온을 품어요.',r:[['CH3–O–CH2CH3 + HI','CH3I + CH3CH2OH'],['3차 ether + 산','SN1 또는 E1'],['18-crown-6','K⁺를 품음']],
st:`ether는 얌전하지만 HI를 만나면 끊겨요. O가 H⁺를 받아 떠날 준비를 하고 I⁻가 덜 붐비는 탄소를 쳐요.|CCOC!*3::I⁻가 치는 곳
3차 탄소가 있으면 스스로 떠나 carbocation이 돼요. 그래서 3차 쪽이 halogen을 가져요.
고리로 이어진 ether *crown ether*는 왕관처럼 생겼어요. 안쪽 산소들이 금속 이온을 감싸요.
18-crown-6는 K⁺에 꼭 맞아요. K⁺가 붙들리면 짝이던 음이온이 홀가분해져 친핵성이 세져요.`,ask:['ethyl methyl ether에 HI를 쓰면 I는 어디로?','CH3','ethyl','둘 다']},
{h:'산소 대신 황',e:'Thiols and sulfides',p:'O 자리에 S가 온 것이 *thiol* RSH와 *sulfide* RSR이에요. thiol은 더 센 산이고 순하게 산화되면 *disulfide* RS–SR이 돼요.',r:[['thiol 만들기','R–X + thiourea, 그다음 염기'],['sulfide 만들기','RS⁻ + R′–X'],['산화','sulfoxide, 그다음 sulfone']],
st:`주기율표에서 O 아래가 S예요. 생김새는 닮았고 성격은 조금 달라요.|CCS::ethanethiol&&CSC::dimethyl sulfide
thiol의 pKa는 약 10이에요. S가 커서 −를 넓게 펼쳐요. RS⁻는 염기성은 약한데 친핵성은 아주 좋아요.
thiol 둘을 순하게 산화하면 S끼리 손을 잡아요. *disulfide*예요. 머리카락의 파마가 이 결합을 풀고 다시 맺는 일이에요.|CCSSCC!*2,3::S–S 결합
sulfide는 산소를 하나 받으면 *sulfoxide*, 둘이면 *sulfone*이에요. 용매 DMSO가 sulfoxide예요.`,ask:['thiol 둘이 순하게 산화되면?','disulfide','sulfone','ether']}],
q:`0|Which reagent reduces an ester to a primary alcohol?|ester를 1차 alcohol로 바꾸는 시약은 무엇일까요?|LiAlH4~lithium aluminum hydride|NaBH4~sodium borohydride~ester에는 너무 순해요.|PCC~pyridinium chlorochromate~산화제예요.|H2O2~과산화수소~산화제예요.|더 사나운 쪽을 고르세요.|LiAlH4는 ester와 산까지 바꿔요.
1|CH3MgBr reacts with butanone, then H3O+. What is the product?|CH3MgBr이 butanone과 반응한 뒤 H3O⁺를 넣어요. 생성물은 무엇일까요?|2-methylbutan-2-ol|butan-2-ol~~CH3가 하나 더 붙어요.|pentan-2-ol~~사슬 끝이 아니라 C=O에 붙어요.|2-methylbutan-1-ol~~OH는 C=O 자리에 있어요.|C=O 탄소에 CH3를 붙이세요.|ketone에 붙어 3차 alcohol이 돼요.|CCC(C)=O
2|Why is an OH group protected before making a Grignard reagent?|Grignard 시약을 만들기 전에 왜 OH를 가릴까요?|O–H would destroy the reagent~O–H가 시약을 없애서|O–H makes it too cold~O–H가 차게 해서~온도 문제가 아니에요.|O–H is a leaving group~O–H가 이탈기라서~산성 H가 문제예요.|O–H blocks the light~O–H가 빛을 막아서~빛이 필요 없어요.|센 염기와 산성 H가 만나면?|RMgX가 O–H의 H를 떼고 사라져요.
3|What forms when hydroquinone is oxidized?|hydroquinone을 산화하면 무엇이 될까요?|quinone~quinone|phenol~phenol~산소가 줄어요.|benzene~benzene~산화가 아니에요.|cyclohexanol~cyclohexanol~환원한 모양이에요.|O–H가 C=O로 바뀌어요.|OH 둘이 C=O 둘인 quinone이 돼요.|Oc1ccc(O)cc1
4|Ethyl methyl ether reacts with HI. Which products form first?|ethyl methyl ether가 HI와 반응해요. 먼저 생기는 것은 무엇일까요?|CH3I and ethanol~CH3I와 ethanol|CH3OH and CH3CH2I~CH3OH와 CH3CH2I~덜 붐비는 쪽을 쳐요.|Ethane and CH3OH~ethane과 CH3OH~I가 붙어야 해요.|Ethene and CH3OH~ethene과 CH3OH~치환이에요.|SN2는 넓은 쪽을 좋아해요.|I⁻가 methyl을 쳐서 CH3I가 생겨요.|CCOC
5|What bond links two thiols after mild oxidation?|순한 산화 뒤 두 thiol을 잇는 결합은 무엇일까요?|S–S|S–O~~더 센 산화예요.|C–C~~탄소는 그대로예요.|S–H~~H는 떨어져 나가요.|파마를 떠올리세요.|H를 잃은 S끼리 이어져 disulfide가 돼요.`,
es:`Plan two Grignard routes to 2-phenylbutan-2-ol.|2-phenylbutan-2-ol을 만드는 Grignard 길 두 가지를 세우세요.|OH 탄소에서 가지 하나를 뗀다고 말한다;남은 ketone을 말한다;다른 가지로 또 하나를 말한다|OH 달린 탄소에서 가지를 하나 떼면 돼요. phenyl을 떼면 PhMgBr과 butanone, ethyl을 떼면 CH3CH2MgBr과 acetophenone이에요. CH3를 떼어 CH3MgBr과 propiophenone을 쓸 수도 있어요.`},

{t:['aldehyde와 ketone','C=O에 친핵체가 붙는 반응이에요','이름, 만들기, Tollens 산화, 친핵성 첨가의 원리와 반응성, 수화, cyanohydrin, hydride와 Grignard 첨가'],pic:'CC=O',goal:'C=O에 친핵체가 붙는 길을 화살표로 설명할 수 있어요',life:'바닐라 향 vanillin, 계피 향 cinnamaldehyde는 모두 aldehyde예요.',pre:[36],ch:'19',
k:['C는 δ+, O는 δ−','aldehyde가 ketone보다 빠르다','센 친핵체는 바로, 약한 친핵체는 산의 도움으로','HCN은 cyanohydrin, H⁻는 alcohol'],
c:[{h:'이름 붙이고 만들기',e:'Naming and preparation',p:'aldehyde는 -al, ketone은 -one으로 끝나요. 고리에 CHO가 붙으면 -carbaldehyde예요. 1차 alcohol을 PCC로, 2차 alcohol을 산화해서, 또는 ozone이나 alkyne 수화로 만들어요.',r:[['HCHO','formaldehyde'],['CH3CHO','acetaldehyde'],['CH3COCH3','acetone'],['PhCOCH3','acetophenone']],
st:`CHO 탄소는 늘 사슬 끝이라 1번이에요. 번호를 쓸 필요가 없어요.|CCC=O::propanal
ketone은 사슬 안쪽이라 번호가 필요해요. C=O가 작은 번호를 받아요.|CCCC(C)=O::pentan-2-one
만드는 법은 이미 다 배웠어요. 1차 alcohol에 PCC, 2차 alcohol의 산화, alkene의 ozonolysis, alkyne의 수화예요.
ester를 차가운 DIBAH로 줄이면 aldehyde에서 멈춰요. benzene에는 Friedel–Crafts acylation으로 ketone을 달아요.|CC(=O)c1ccccc1::acetophenone`,ask:['CH3CH2CH2CHO의 이름은?','butanal','butanone','butan-1-ol']},
{h:'C=O가 공격받는 까닭',e:'Nucleophilic addition',p:'C=O의 탄소는 δ+라 친핵체가 와요. π 전자가 O로 올라가 sp3 *tetrahedral intermediate*(사면체 중간체)가 되고, O⁻가 H⁺를 받으면 끝이에요. 이것이 *nucleophilic addition*(친핵성 첨가)이에요.',r:[['센 친핵체','바로 붙고 나중에 H⁺'],['약한 친핵체','산이 O에 H⁺를 먼저'],['방향','약 105°로 비스듬히']],
st:`O가 전자를 끌어가서 C는 δ+예요. 게다가 평평해서 위아래가 훤히 열려 있어요.|CC=O!*1::열려 있는 δ+ 탄소
친핵체가 C에 붙으면 C는 결합이 다섯이 될 수 없어요. 그래서 π 전자가 O로 올라가 O⁻가 돼요.
평평하던 탄소가 *tetrahedral intermediate*(사면체 중간체)로 바뀌어요. H⁺를 받으면 alcohol이에요.|CC(O)C#N::CN이 붙은 뒤
약한 친핵체는 혼자 힘으로 못 붙어요. 산이 O에 H⁺를 달아 주면 C가 더 배고파져서 붙을 수 있어요.`,ask:['친핵체가 붙는 곳은?','C=O의 탄소','C=O의 산소','CH3의 H']},
{h:'한 걸음씩 보기: Grignard 첨가',e:'Grignard addition, step by step',s:[
{p:'CH₃의 탄소가 *nucleophile*(친핵체)이에요. C=O의 탄소로 가고, π 전자는 O로 올라가요.',A:[['H₃C',46,86],['MgBr',110,86],['C(CH₃)₂',226,86],['O',226,26]],B:[[0,1],[2,3,2]],R:[[[0,1],2,-30],[[2,3],3,-22]]},
{p:'새 C–C 결합이 생기고 O⁻가 남았어요. *acid*(산)를 넣으면 O⁻가 H를 잡아요.',A:[['(CH₃)₃C',70,76],['O⁻',140,76],['H',206,76],['⁺OH₂',262,76]],B:[[0,1],[2,3]],R:[[1,2,-26],[[2,3],3,-22]]},
{p:'3차 *alcohol*이 됐어요. ketone에 가지가 하나 더 붙은 모습이에요.',A:[['(CH₃)₃C',110,70],['OH',188,70],['H₂O',264,70]],B:[[0,1]]}]},
{h:'누가 더 잘 반응하나',e:'Relative reactivity',p:'aldehyde가 ketone보다 잘 반응해요. 덜 붐비고 δ+가 더 커요. benzene에 붙은 aldehyde는 고리가 전자를 나눠 줘서 느려요. aldehyde는 산화도 쉬워 *Tollens reagent*로 가려내요.',r:[['빠름','formaldehyde'],['','aldehyde'],['느림','ketone'],['Tollens','aldehyde만 은거울']],
st:`문 앞에 짐이 많으면 들어가기 힘들어요. ketone은 양쪽에 탄소 가지가 있어 좁아요.|CC=O::한쪽은 H&&CC(C)=O::양쪽이 CH3
가지는 전자도 밀어 줘요. 그래서 ketone의 탄소는 δ+가 덜해요. 두 이유 모두 aldehyde 편이에요.
aldehyde에는 C=O에 H가 있어서 산화도 쉬워요. 은 이온을 쓴 *Tollens reagent*를 넣으면 유리벽에 은거울이 생겨요.
ketone은 뗄 H가 없어 그대로예요. 이것으로 둘을 가려내요.`,ask:['은거울을 만드는 것은?','propanal','propanone','propan-2-ol']},
{h:'물과 HCN 붙이기',e:'Hydrates and cyanohydrins',p:'물이 붙으면 OH가 둘인 *hydrate*(수화물)가 되지만 대개 되돌아가요. HCN이 붙으면 *cyanohydrin*이 돼요. CN은 나중에 COOH나 CH2NH2로 바꿀 수 있어요.',m:[['CC(O)C#N','cyanohydrin'],['OCO','formaldehyde hydrate']],
st:`물도 친핵체예요. C=O에 붙으면 한 탄소에 OH가 둘 달려요. 이런 것을 *gem-diol*이라고 해요.|OCO::formaldehyde의 수화물
이 반응은 왔다 갔다 해요. ketone은 거의 C=O로 있고, formaldehyde만 물속에서 거의 다 수화물이에요.
HCN은 쓸모가 커요. 탄소가 하나 늘거든요. OH와 CN이 한 탄소에 있는 *cyanohydrin*이에요.|CC(O)C#N!*3,4::새로 온 CN
CN을 물과 산으로 끓이면 COOH, LiAlH4로 줄이면 CH2NH2가 돼요.`,ask:['aldehyde에 HCN이 붙으면?','cyanohydrin','hydrate','acetal']},
{h:'H⁻와 R⁻ 붙이기',e:'Hydride and carbon nucleophiles',p:'NaBH4와 LiAlH4는 H⁻를, RMgX는 R⁻를 건네요. 이 둘은 되돌아가지 않아요. 몸속에서는 *NADH*가 H⁻를 건네는 일을 해요.',r:[['H⁻','alcohol'],['R⁻','가지가 늘어난 alcohol'],['NADH','몸속의 H⁻']],
st:`앞 주제에서 만든 alcohol들이 모두 이 반응이었어요. 이제 화살표로 이어 볼 수 있어요.
H⁻도 전자쌍을 가진 친핵체예요. C에 붙으면 O⁻가 생기고 물을 넣으면 OH예요.|CC(C)=O::H⁻가 오기 전&&CC(C)O::뒤
H⁻나 R⁻는 너무 나쁜 이탈기라 다시 나가지 못해요. 그래서 되돌아가지 않아요.
세포는 NADH라는 분자를 써요. 육각 고리가 H⁻를 내주면 방향족이 되어 기꺼이 건네요.`,ask:['몸속에서 H⁻를 건네는 분자는?','NADH','ATP','DNA']}],
q:`3|Which compound reacts fastest with a nucleophile?|친핵체와 가장 빨리 반응하는 것은 무엇일까요?|formaldehyde~formaldehyde|acetone~acetone~양쪽에 가지가 있어요.|acetaldehyde~acetaldehyde~한쪽에 가지가 있어요.|benzaldehyde~benzaldehyde~고리가 전자를 나눠 줘요.|가지가 가장 적은 것을 찾으세요.|양쪽이 모두 H라 가장 열려 있고 δ+도 커요.
1|What shape does the carbonyl carbon have after a nucleophile adds?|친핵체가 붙은 뒤 carbonyl 탄소는 어떤 모양일까요?|Tetrahedral, sp3~정사면체, sp3|Planar, sp2~평면, sp2~붙기 전의 모양이에요.|Linear, sp~직선, sp~π가 둘일 때예요.|It has five bonds~결합이 다섯~탄소는 넷까지예요.|결합 수를 세어 보세요.|결합이 넷이 되어 tetrahedral이에요.
4|What forms when HCN adds to acetone?|acetone에 HCN이 붙으면 무엇이 생길까요?|A cyanohydrin~cyanohydrin|A nitrile only~nitrile만~OH도 함께 있어요.|An amide~amide~물이 더 필요해요.|An imine~imine~amine이 붙을 때예요.|OH와 CN이 한 탄소에 있어요.|CN⁻가 C에 붙고 O⁻가 H를 받아요.|CC(C)=O
3|Tollens reagent gives a silver mirror with which compound?|Tollens 시약이 은거울을 만드는 것은 무엇일까요?|butanal~butanal|butanone~butanone~C=O에 H가 없어요.|butan-2-ol~butan-2-ol~C=O가 없어요.|diethyl ether~다이ethyl ether~C=O가 없어요.|산화되기 쉬운 것을 찾으세요.|aldehyde가 산화되며 은 이온이 은이 돼요.
0|What is the name of CH3CH2COCH2CH3?|CH3CH2COCH2CH3의 이름은 무엇일까요?|pentan-3-one|pentanal~~C=O가 사슬 끝에 없어요.|pentan-2-one~~C=O의 양쪽이 같아요.|diethyl ether~~C=O가 있어요.|C=O의 자리를 세세요.|탄소 5개의 가운데라 3번이에요.
5|Why does NaBH4 addition not go backward?|NaBH4 첨가는 왜 되돌아가지 않을까요?|H- is a very poor leaving group~H⁻가 아주 나쁜 이탈기라서|H- is too heavy~H⁻가 너무 무거워서~가장 가벼워요.|The product is a gas~생성물이 기체라서~액체예요.|Na blocks the carbon~Na가 탄소를 막아서~Na⁺는 구경꾼이에요.|떠나기 싫은 것은 무엇인가요?|H⁻는 너무 센 염기라 혼자 떠나지 못해요.`,
es:`Give two reasons why aldehydes are more reactive than ketones.|aldehyde가 ketone보다 반응성이 큰 이유 두 가지를 쓰세요.|붐비는 정도를 말한다;전자를 주는 가지를 말한다;δ+의 크기와 잇는다|첫째, aldehyde는 한쪽이 작은 H라 친핵체가 들어가기 쉬워요. 둘째, ketone은 alkyl 가지 둘이 전자를 밀어 줘 δ+가 작지만 aldehyde는 하나뿐이라 δ+가 더 커요.`},

{t:['imine, acetal, Wittig','C=O를 다른 것으로 통째로 바꿔요','imine·enamine, Wolff–Kishner, acetal과 보호, Wittig 반응, conjugate addition, C=O의 분석'],pic:'CC(C)=NC',goal:'C=O를 C=N, C=C, CH2로 바꾸는 시약을 고를 수 있어요',life:'비타민 A와 beta-carotene은 공장에서 Wittig 반응으로 만들어요.',pre:[37],ch:'19',
k:['1차 amine은 imine, 2차 amine은 enamine','alcohol 둘과 산은 acetal, 염기에 강하다','ylide는 C=O를 C=C로','N2H4와 KOH는 C=O를 CH2로','R2CuLi는 1,4, RLi는 1,2'],
c:[{h:'amine이 붙으면',e:'Imines and enamines',p:'1차 amine RNH2는 물이 빠지며 C=N인 *imine*을, 2차 amine R2NH는 C=C–N인 *enamine*을 만들어요. pH 4–5에서 가장 빨라요.',m:[['CC(C)=NC','imine'],['CC(=C)N(C)C','enamine']],
st:`질소의 전자쌍이 C=O를 공격해요. 그다음 O가 물이 되어 떠나고 N이 그 자리를 채워요.|CC(C)=O::앞&&CC(C)=NC::CH3NH2 뒤
1차 amine에는 H가 둘 있어요. 둘 다 물로 빠지면서 C=N, 곧 *imine*이 돼요.
2차 amine은 H가 하나뿐이에요. 나머지 H는 옆 탄소에서 빌려요. 그래서 이중결합이 탄소 쪽에 생겨요. *enamine*이에요.
산이 너무 많으면 amine이 H⁺를 받아 쉬어 버리고, 너무 적으면 물이 안 떠나요. 그래서 중간인 pH 4–5가 좋아요.`,ask:['2차 amine과 ketone이 만나면?','enamine','imine','acetal']},
{h:'C=O를 통째로 지우기',e:'Wolff–Kishner reaction',p:'*hydrazine* N2H4와 KOH를 쓰면 C=O가 CH2로 바뀌어요. 이것이 *Wolff–Kishner reaction*이에요. N2 기체가 빠져나가요.',m:[['CCC(=O)c1ccccc1','앞'],['CCCc1ccccc1','뒤']],
st:`C=O를 alcohol이 아니라 아예 CH2로 만들고 싶을 때가 있어요.
N2H4가 imine처럼 붙어 C=N–NH2가 돼요. 이것을 *hydrazone*이라고 해요.
센 염기와 가열하면 질소 둘이 N2 기체로 날아가요. 기체는 돌아오지 않으니 끝까지 가요.
benzene에 곧은 사슬을 달 때 좋아요. acyl group을 붙이고 C=O를 지우면 자리옮김 걱정이 없어요.`,ask:['이 반응에서 빠져나가는 기체는?','N2','CO2','O2']},
{h:'alcohol 둘로 감싸기',e:'Acetals',p:'산이 있을 때 alcohol 둘이 붙으면 한 탄소에 OR이 둘인 *acetal*이 돼요. 하나만 붙은 것은 *hemiacetal*이에요. 염기에는 끄떡없고 산과 물이면 풀려서 C=O의 *protecting group*(보호기)으로 써요.',m:[['COC(C)(C)OC','acetal'],['CC1(C)OCCO1','고리 acetal']],
st:`alcohol은 약한 친핵체라 산의 도움이 필요해요. 하나가 붙으면 OH와 OR이 함께 달린 *hemiacetal*이에요.|COC(C)(C)O::hemiacetal
OH가 물로 떠나고 alcohol이 하나 더 붙으면 *acetal*이에요.|COC(C)(C)OC::acetal
모든 단계가 되돌아가요. 물을 빼면 acetal로, 물을 넣으면 C=O로 가요.
acetal은 염기와 Grignard 시약에도 멀쩡해요. 그래서 C=O를 잠깐 가려요. 보통 *ethylene glycol*로 고리를 만들어요.|CC1(C)OCCO1::가려진 C=O
설탕과 포도당의 고리도 이 구조예요.`,ask:['acetal을 다시 C=O로 되돌리는 것은?','산과 물','센 염기','Grignard 시약']},
{h:'C=O를 C=C로',e:'Wittig reaction',p:'인과 탄소가 +와 −로 이웃한 *ylide*가 C=O를 만나면 O를 빼앗고 C=C를 남겨요. 이것이 *Wittig reaction*이에요. 이중결합의 자리가 정확해요.',m:[['O=C1CCCCC1','앞'],['C=C1CCCCC1','뒤']],
st:`E2로 alkene을 만들면 자리가 섞였어요. Wittig는 C=O가 있던 바로 그 자리에 C=C를 만들어요.|O=C1CCCCC1!*0,1::바뀔 곳
시약은 triphenylphosphine, Ph3P와 1차 halide로 만들어요. SN2로 붙인 뒤 센 염기로 H를 떼면 *ylide*예요.
−인 탄소가 C=O의 C를 치고, +인 P가 O를 낚아채요. P는 O를 아주 좋아하거든요.
Ph3P=O가 떨어져 나가며 C=C가 남아요.|C=C1CCCCC1!*0,1::같은 자리의 C=C`,ask:['Wittig 반응이 만드는 것은?','C=C','C=N','C–OH']},
{h:'두 칸 건너 붙기',e:'Conjugate addition',p:'C=C–C=O에서는 친핵체가 C=O에 바로 붙거나(1,2) 끝의 β 탄소에 붙어요(1,4). β에 붙는 것이 *conjugate addition*이에요. amine과 R2CuLi는 1,4로, RLi와 RMgX는 1,2로 가요.',m:[['CC(=O)C=C','enone'],['CC(=O)CCC','(CH3)2CuLi 뒤']],
st:`C=C와 C=O가 이어진 것을 *enone*이라고 해요. O가 전자를 당기면 그 영향이 β 탄소까지 가요.|CC(=O)C=C!*1,4::δ+인 두 곳
그래서 친핵체가 앉을 자리가 둘이에요. C=O 탄소에 바로 붙으면 1,2, 끝에 붙으면 1,4예요.
1,4로 붙으면 먼저 enol이 생기고 곧 C=O로 돌아와요. 겉보기에는 C=C에만 붙은 것 같아요.
amine과 구리 시약 R2CuLi는 1,4, 성질 급한 RLi와 RMgX는 1,2예요.|CC(=O)CCC!*4,5::CH3가 끝에 붙음`,ask:['enone의 끝에 CH3를 붙이는 시약은?','(CH3)2CuLi','CH3Li','CH3MgBr']},
{h:'C=O를 알아보는 신호',e:'Spectroscopy of carbonyls',p:'IR에서 ketone은 1715, aldehyde는 1730 근처예요. C=C나 benzene과 이어지면 30쯤 낮아지고, 작은 고리면 높아져요. CHO의 H는 10 근처, C=O 탄소는 200 근처예요.',r:[['IR ketone','1715'],['IR aldehyde','1730, 2720과 2820'],['conjugated','약 1690'],['13C','190–215']],
st:`같은 C=O라도 이웃에 따라 떨리는 빠르기가 달라요.
C=C와 이어지면 이중결합 성격이 옅어져 느려져요. 숫자가 작아져요.|CC(=O)C=C::약 1685
오각, 사각 고리에 갇히면 더 빳빳해져 숫자가 커져요.|O=C1CCCC1::약 1750
aldehyde는 2720과 2820에 쌍둥이 봉우리가 있고, 1H NMR에서 10 근처에 H가 나와요. 그 자리에는 다른 H가 거의 없어요.`,ask:['1H NMR 10 근처의 신호는?','CHO의 H','CH3의 H','benzene의 H']}],
q:`0|Cyclohexanone reacts with CH3NH2. What forms?|cyclohexanone이 CH3NH2와 반응해요. 무엇이 생길까요?|An imine~imine|An enamine~enamine~2차 amine일 때예요.|An amide~amide~산 유도체가 필요해요.|An acetal~acetal~alcohol일 때예요.|몇 차 amine인지 보세요.|1차 amine이라 C=N인 imine이 돼요.|O=C1CCCCC1
1|Which reagents change C=O into CH2?|C=O를 CH2로 바꾸는 시약은 무엇일까요?|N2H4 and KOH~hydrazine과 KOH|NaBH4 and H2O~NaBH4와 물~alcohol에서 멈춰요.|CH3OH and acid~CH3OH와 산~acetal이 돼요.|Ph3P=CH2~ylide~C=C가 돼요.|N2가 빠져나가는 반응이에요.|Wolff–Kishner 반응으로 산소가 완전히 사라져요.
2|Under which conditions is an acetal stable?|acetal은 어떤 조건에서 안정할까요?|In base~염기 속|In aqueous acid~산과 물 속~C=O로 되돌아가요.|In hot HCl~뜨거운 HCl~쉽게 풀려요.|Nowhere~어디에서도 아님~염기에서는 튼튼해요.|풀리려면 산이 필요해요.|염기는 OR을 밀어내지 못해 acetal이 그대로예요.
3|What does Ph3P=CH2 do to cyclohexanone?|Ph3P=CH2는 cyclohexanone을 어떻게 바꿀까요?|It turns C=O into C=CH2~C=O를 C=CH2로|It turns C=O into CHOH~C=O를 CHOH로~환원제의 일이에요.|It breaks the ring~고리를 끊음~고리는 그대로예요.|It adds P to the ring~고리에 P를 붙임~P는 O와 떠나요.|P가 O를 가져가요.|Ph3P=O가 떨어지고 그 자리에 CH2가 남아요.|O=C1CCCCC1
4|(CH3)2CuLi adds to but-3-en-2-one. What forms after water?|(CH3)2CuLi가 but-3-en-2-one에 붙어요. 물을 넣으면 무엇이 될까요?|pentan-2-one|2-methylbut-3-en-2-ol~~RLi나 RMgX의 1,2-첨가예요.|butan-2-one~~CH3가 붙어야 해요.|pentan-3-one~~C=O의 자리는 그대로예요.|구리 시약은 끝으로 가요.|β 탄소에 CH3가 붙어 사슬이 5개가 돼요.|CC(=O)C=C
5|Conjugation with C=C does what to the C=O peak in the IR?|C=C와 이어지면 IR의 C=O 봉우리는 어떻게 될까요?|It moves to a lower number~작은 숫자로 옮김|It moves to a higher number~큰 숫자로 옮김~작은 고리일 때예요.|It disappears~사라짐~C=O는 있어요.|It splits in two~둘로 갈라짐~한 봉우리예요.|이중결합이 옅어지면 떨림은?|결합이 조금 약해져 천천히 떨려요.`,
es:`You must reduce an ester in a molecule that also has a ketone, and keep the ketone. How?|ketone과 ester가 함께 있는 분자에서 ketone은 두고 ester만 환원하려면 어떻게 할까요?|ketone이 더 잘 반응함을 말한다;acetal로 ketone을 가린다고 말한다;LiAlH4 뒤 산과 물로 벗긴다고 말한다|ketone이 ester보다 먼저 반응하니 가려야 해요. ethylene glycol과 산으로 ketone을 acetal로 바꾸고, LiAlH4로 ester를 alcohol로 만든 뒤, 산과 물로 acetal을 벗겨 ketone을 되찾아요.`},

{t:['carboxylic acid와 nitrile','COOH와 CN의 성질과 만드는 법이에요','이름, 산성도와 치환기 효과, Henderson–Hasselbalch 식, 만들기, nitrile의 가수분해·환원·Grignard, 분석'],pic:'CC(=O)O',goal:'치환기를 보고 산의 세기를 견주고 carboxylic acid를 만들 수 있어요',life:'비타민 C와 식초, 개미의 독, 땀 냄새가 모두 산이에요. formic acid의 이름도 개미에서 왔어요.',pre:[37,8],ch:'20',
k:['이름은 -oic acid, 고리에 붙으면 -carboxylic acid','전자를 당기는 기가 가까울수록 센 산','pH = pKa + log([A⁻]/[HA])','R–X에서 CN⁻ 길 또는 Mg와 CO2 길','nitrile은 물로 acid, LiAlH4로 amine'],
c:[{h:'이름과 모양',e:'Naming acids and nitriles',p:'alkane의 -e를 -oic acid로 바꿔요. COOH 탄소가 1번이에요. CN이 달리면 -nitrile이고, 그 탄소도 사슬에 세요. 산은 둘씩 짝지은 *dimer*(이합체)를 이뤄 끓는점이 아주 높아요.',r:[['HCOOH','formic acid'],['CH3COOH','acetic acid'],['HOOC–COOH','oxalic acid'],['CH3CN','acetonitrile']],
st:`COOH는 늘 사슬 끝이에요. 그래서 1번을 따로 적지 않아요.|CC(C)CC(=O)O::3-methylbutanoic acid
고리에 붙으면 -carboxylic acid라고 이름 뒤에 붙여요.|OC(=O)C1CCCCC1::cyclohexanecarboxylic acid
CN은 -nitrile이에요. CN의 탄소도 세요. CH3CN은 탄소 둘이라 ethanenitrile, 흔히 acetonitrile이라고 해요.|CC#N::acetonitrile
두 산 분자는 서로의 O–H와 C=O를 맞대고 수소 결합을 둘씩 해요. 꼭 껴안은 셈이라 끓이기 힘들어요.`,ask:['CH3CH2CN에서 이름에 세는 탄소는 몇 개인가요?','3개','2개','1개']},
{h:'산의 세기를 바꾸는 것',e:'Substituent effects on acidity',p:'H⁺를 잃은 *carboxylate*가 편할수록 센 산이에요. 전자를 당기는 기는 −를 나눠 가져 산을 세게 하고, 멀어지면 힘이 빨리 줄어요. 이것이 *inductive effect*(유도 효과)예요.',r:[['CH3COOH','4.76'],['ClCH2COOH','2.85'],['Cl3CCOOH','0.64'],['CF3COOH','0.23'],['p-NO2 benzoic acid','3.41'],['benzoic acid','4.19']],
st:`짝염기의 −를 누가 달래 주느냐가 전부예요. 공명으로 두 산소가 나눠 갖는 것은 모든 carboxylic acid가 같아요.|CC(=O)[O-]!*2,3::나눠 가진 −
옆에 Cl이 있으면 결합을 타고 전자를 더 끌어가요. 이 힘이 *inductive effect*(유도 효과)예요. Cl이 많을수록 세져요.|OC(=O)CCl::2.85&&OC(=O)C(Cl)(Cl)Cl::0.64
거리도 중요해요. 한 칸만 멀어져도 힘이 뚝 떨어져요.
benzoic acid에서는 NO2처럼 당기는 기가 산을 세게, OCH3처럼 주는 기가 약하게 해요. benzene 치환에서 배운 활성, 비활성과 거꾸로 외우면 돼요.`,ask:['가장 센 산은?','Cl3CCOOH','ClCH2COOH','CH3COOH']},
{h:'pH가 정하는 모습',e:'Henderson–Hasselbalch equation',p:'pH가 pKa와 같으면 반은 HA, 반은 A⁻예요. pH가 더 크면 A⁻가 많아요. 몸속 pH 7.3에서 carboxylic acid는 거의 모두 *carboxylate*로 있어요.',r:[['pH = pKa','1 : 1'],['pH = pKa + 1','A⁻가 10배'],['pH = pKa + 2','A⁻가 100배']],
st:`pKa는 H를 내놓기 시작하는 문턱이에요. pH가 문턱과 같으면 딱 반반이에요.
식은 pH = pKa + log([A⁻]/[HA])예요. 1 올라갈 때마다 열 배씩 기울어요.
acetic acid의 pKa는 4.76, 몸속은 7.3이에요. 차이가 2.5쯤이니 300배 넘게 A⁻가 많아요.
그래서 생물 책에서는 산 이름 대신 acetate, citrate, lactate라고 -ate를 써요.`,ask:['pH 4.76에서 acetic acid의 A⁻ : HA는?','1 : 1','10 : 1','1 : 10']},
{h:'carboxylic acid 만들기',e:'Preparing carboxylic acids',p:'1차 alcohol이나 aldehyde의 산화, benzylic 자리의 산화가 있어요. R–X에서는 CN⁻를 붙여 *hydrolysis*(가수분해)하거나, Grignard 시약에 CO2를 넣어요. 둘 다 탄소가 하나 늘어요.',r:[['RCH2OH + chromic acid','RCOOH'],['R–X → R–CN → RCOOH','1차만, SN2'],['R–X → RMgX → RCOOH','CO2, 그다음 산']],
st:`R–X에서 탄소 하나를 늘리며 산을 만드는 길이 둘이에요.|CCBr::출발&&CCC(=O)O::탄소 하나가 늘어남
첫째, CN⁻로 SN2를 하고 물과 산이나 염기로 끓여요. CN이 COOH로 바뀌어요. 물로 쪼갠다고 *hydrolysis*(가수분해)라고 해요.|CCC#N::중간 물질
둘째, Mg로 Grignard를 만들고 드라이아이스 CO2를 넣어요. C=O를 공격한 셈이에요.
기질을 보고 고르세요. 3차 halide는 SN2가 안 되니 Grignard예요. OH가 있는 분자는 Grignard가 안 되니 CN⁻예요.`,ask:['(CH3)3CBr을 산으로 바꾸는 좋은 길은?','Mg, 그다음 CO2','NaCN, 그다음 물','KMnO4']},
{h:'nitrile의 반응',e:'Chemistry of nitriles',p:'C≡N의 탄소도 δ+라 C=O처럼 공격받아요. 물이면 amide를 거쳐 acid, LiAlH4면 1차 amine, RMgX면 ketone이에요. amide에서 물을 빼면 nitrile이 돼요.',r:[['H2O, 산 또는 염기','amide → acid'],['LiAlH4','RCH2NH2'],['RMgX, 그다음 물','ketone'],['amide + SOCl2','nitrile']],
st:`C≡N과 C=O는 사촌이에요. N이 전자를 끌어가서 C가 δ+예요.|CC#N!*1::공격받는 탄소
물이 한 번 붙으면 amide, 한 번 더 가면 acid예요.|CC(N)=O::amide&&CC(=O)O::acid
LiAlH4로 줄이면 H가 넷 붙어 1차 amine이 돼요.|CCN::ethylamine
Grignard 시약은 한 번만 붙어요. 물을 넣으면 ketone이에요. ester와 달리 두 번 공격받지 않아 좋아요.|CC(=O)CC::ketone`,ask:['nitrile에 RMgX, 그다음 물을 넣으면?','ketone','3차 alcohol','amine']},
{h:'산을 알아보는 신호',e:'Spectroscopy of acids',p:'IR에서 O–H가 2500–3300에 아주 넓게, C=O가 1710에 보여요. 1H NMR의 COOH는 약 12, 13C는 165–185예요. nitrile은 2250에 날카로운 봉우리가 있어요.',r:[['COOH O–H','2500–3300, 아주 넓음'],['COOH C=O','1710'],['C≡N','2250'],['COOH의 1H','약 12 ppm'],['COOH의 13C','165–185 ppm']],
st:`수소 결합으로 꼭 껴안고 있어서 O–H가 제각각 떨려요. 그래서 봉우리가 산맥처럼 넓어요.
C–H 봉우리까지 덮을 만큼 넓고 1710에 C=O가 있으면 carboxylic acid예요.
COOH의 H는 거의 벌거벗은 H라 12 근처까지 가요. D2O를 넣으면 D로 바뀌어 사라져요.
13C에서 ketone은 200 근처, 산과 그 식구들은 165–185예요. 이 차이로 가려내요.`,ask:['2250에 날카로운 봉우리가 있어요. 무엇인가요?','C≡N','C=O','O–H']}],
q:`1|Which acid is the strongest?|가장 센 산은 무엇일까요?|CF3COOH~trifluoroacetic acid|CH3COOH~acetic acid~당기는 기가 없어요.|ClCH2COOH~chloroacetic acid~Cl이 하나뿐이에요.|CH3CH2COOH~propanoic acid~alkyl은 전자를 밀어 줘요.|전자를 가장 세게 당기는 것을 찾으세요.|F 셋이 −를 나눠 가져 짝염기가 아주 편해요.
2|At pH 6.76, what is the ratio of acetate to acetic acid (pKa 4.76)?|pH 6.76에서 acetate와 acetic acid(pKa 4.76)의 비는 얼마일까요?|100 to 1~100 대 1|2 to 1~2 대 1~차이만큼 10을 곱해요.|1 to 100~1 대 100~pH가 pKa보다 커요.|10 to 1~10 대 1~차이가 1일 때예요.|6.76 − 4.76 = 2예요.|차이 2는 10 × 10 = 100배예요.
3|A tertiary bromide must become a carboxylic acid. Which route works?|3차 bromide를 carboxylic acid로 바꿔야 해요. 되는 길은 무엇일까요?|Mg, then CO2, then acid~Mg, CO2, 산|NaCN, then H3O+~NaCN, 그다음 산~3차라 SN2가 안 돼요.|KMnO4 only~KMnO4만~자리가 맞지 않아요.|NaBH4, then water~NaBH4, 그다음 물~환원제예요.|SN2가 필요 없는 길이에요.|Grignard 시약이 CO2를 공격해 COOH가 돼요.
4|What forms when LiAlH4 reduces CH3CN?|LiAlH4가 CH3CN을 환원하면 무엇이 될까요?|CH3CH2NH2~ethylamine|CH3CONH2~acetamide~물이 붙은 것이에요.|CH3CHO~acetaldehyde~DIBAH를 쓸 때예요.|CH3CH3~ethane~N은 남아요.|H가 넷 붙어요.|C≡N이 CH2NH2가 되어 1차 amine이에요.|CC#N
0|Why does acetic acid boil at a high temperature for its size?|acetic acid는 왜 크기에 비해 높은 온도에서 끓을까요?|It forms dimers~이합체를 이뤄서|It is an ion~이온이라서~대부분 중성 분자예요.|It has a ring~고리가 있어서~고리는 없어요.|It has strong C–C bonds~C–C가 세서~끓을 때 안 끊겨요.|두 분자가 껴안는 모습을 떠올리세요.|수소 결합 둘로 짝지어 떨어지기 힘들어요.|CC(=O)O
5|Which 13C signal belongs to a carboxylic acid carbon?|carboxylic acid 탄소의 13C 신호는 무엇일까요?|178 ppm|205 ppm~~ketone이에요.|128 ppm~~benzene 고리예요.|30 ppm~~보통 alkane 탄소예요.|165와 185 사이예요.|산과 그 유도체는 165–185에 나와요.`,
es:`Why does a chlorine close to COOH make the acid stronger, but not when it is far away?|COOH 가까이의 Cl은 산을 세게 하는데 멀면 왜 아닐까요?|Cl이 전자를 당김을 말한다;짝염기의 −가 안정해짐을 말한다;결합을 탈수록 효과가 줄어듦을 말한다|Cl은 σ 결합을 타고 전자를 당겨 carboxylate의 −를 나눠 가져요. 짝염기가 편해지니 산이 세져요. 이 힘은 결합을 하나 지날 때마다 크게 약해져 멀면 거의 사라져요.`},

{t:['acyl 치환','carboxylic acid 식구끼리 바뀌는 원리예요','유도체 이름, 친핵성 acyl 치환의 원리와 반응성 순서, Fischer esterification, 산 염화물과 산 무수물, DCC'],pic:'CC(=O)Cl',goal:'carboxylic acid 유도체의 반응성 순서로 갈 수 있는 길을 고를 수 있어요',life:'아스피린은 salicylic acid에 산 무수물을 반응시켜 만들어요. 화학공학 실험 시간에 자주 만드는 물질이에요.',pre:[39],ch:'21',
k:['첨가한 뒤 이탈기가 떠난다','acid chloride > anhydride > ester > amide','높은 것에서 낮은 것으로만 쉽게 간다','Fischer: 산 + alcohol ⇌ ester + 물','SOCl2로 acid chloride를 만든다'],
c:[{h:'carboxylic acid의 식구들',e:'Carboxylic acid derivatives',p:'C=O 옆의 OH를 다른 것으로 바꾼 것이 *derivative*(유도체)예요. *acid chloride*(산 염화물), *acid anhydride*(산 무수물), ester, *thioester*, amide가 있어요.',r:[['RCOCl','-oyl chloride'],['(RCO)2O','-oic anhydride'],['RCOOR′','alkyl -oate'],['RCONH2','-amide'],['RCOSR′','thioester']],
st:`모두 RC(=O)–Y 꼴이에요. Y만 달라요. R과 C=O를 합쳐 *acyl group*이라고 해요.|CC(=O)Cl!*3::Y가 Cl
두 산이 물을 하나 잃고 이어지면 산 무수물이에요.|CC(=O)OC(C)=O::acetic anhydride
ester 이름은 O에 붙은 alkyl을 먼저, 산 쪽을 -oate로 불러요.|CCC(=O)OC::methyl propanoate
amide의 N에 가지가 있으면 N-을 붙여요.|CC(=O)NC::N-methylacetamide`,ask:['CH3COOCH2CH3의 이름은?','ethyl ethanoate','methyl propanoate','ethanoic anhydride']},
{h:'붙고 나서 떠난다',e:'Nucleophilic acyl substitution',p:'친핵체가 C=O에 붙어 *tetrahedral intermediate*(사면체 중간체)가 되고, Y가 떠나며 C=O가 되살아나요. 이것이 *nucleophilic acyl substitution*이에요. aldehyde와 ketone은 떠날 것이 없어 첨가로 끝나요.',r:[['aldehyde, ketone','첨가'],['산 유도체','첨가 + 제거 = 치환'],['SN2와의 차이','두 단계, sp2 탄소']],
st:`시작은 C=O 첨가와 똑같아요. 친핵체가 붙고 O⁻가 생겨요.|CC(=O)Cl!*1::공격받는 탄소
다른 점은 옆에 떠날 수 있는 Y가 있다는 것이에요. O⁻의 전자가 다시 내려와 C=O를 만들면서 Y를 밀어내요.|CC(=O)OC::CH3OH와 만난 뒤
결과만 보면 Y가 바뀌었으니 치환이에요. 하지만 SN2처럼 한 번에 밀어낸 것이 아니라 붙고 나서 떠난 거예요.`,ask:['ketone이 acyl 치환을 못 하는 까닭은?','떠날 이탈기가 없어서','C=O가 없어서','친핵체가 안 붙어서']},
{h:'누가 더 활발한가',e:'Reactivity order',p:'Y가 좋은 이탈기이고 전자를 덜 나눠 줄수록 활발해요. 활발한 쪽에서 얌전한 쪽으로는 쉽게 가지만 거꾸로는 어려워요.',r:[['가장 활발','acid chloride'],['','acid anhydride'],['','thioester'],['','ester'],['가장 얌전','amide']],
st:`두 가지를 봐요. Y가 잘 떠나는가, 그리고 Y가 C=O에 전자를 얼마나 나눠 주는가예요.
Cl⁻는 잘 떠나고 전자도 잘 안 나눠 줘요. 그래서 acid chloride가 가장 활발해요.
N은 전자쌍을 아낌없이 나눠 주고 NH2⁻는 절대 떠나기 싫어해요. 그래서 amide가 가장 얌전해요.|CC(N)=O!*2::전자를 나눠 주는 N
계단을 내려가는 것은 쉬워요. acid chloride에서는 ester도 amide도 바로 돼요. amide에서 ester로 올라가는 것은 안 돼요.`,ask:['바로 만들 수 있는 길은?','acid chloride → amide','amide → acid chloride','ester → anhydride']},
{h:'한 걸음씩 보기: Fischer esterification',e:'Fischer esterification',s:[
{p:'산이 C=O의 O에 H⁺를 달아 줬어요. *alcohol*의 전자쌍이 배고픈 탄소로 가요.',A:[['CH₃',46,76],['C',110,76],['OH⁺',110,22],['OH',166,76],['CH₃OH',262,50]],B:[[0,1],[1,2,2],[1,3]],R:[[4,1,-30],[[1,2],2,-20]]},
{p:'사면체 중간체에서 H⁺가 옮겨 가 OH가 물이 됐어요. 물이 떠나며 C=O가 되살아나요.',A:[['CH₃',56,78],['C',126,78],['OH',126,22],['⁺OH₂',196,78],['OCH₃',126,112]],B:[[0,1],[1,2],[1,3],[1,4]],R:[[2,[1,2],-24],[[1,3],3,-22]]},
{p:'*ester*와 물이 됐어요. 모든 단계가 되돌아갈 수 있어요.',A:[['CH₃',60,80],['C',126,80],['O',126,26],['OCH₃',194,80],['H₂O',272,80]],B:[[0,1],[1,2,2],[1,3]]}]},
{h:'산에서 ester, 산 염화물로',e:'Reactions of carboxylic acids',p:'산과 alcohol을 산 촉매로 가열하면 ester가 돼요. *Fischer esterification*이에요. SOCl2는 acid chloride를, *DCC*는 순한 조건에서 amide를 만들어 줘요.',r:[['ROH, H⁺','ester, 평형'],['SOCl2','acid chloride'],['RNH2, DCC','amide'],['LiAlH4','1차 alcohol']],
st:`carboxylic acid의 OH는 나쁜 이탈기라 그대로는 힘들어요. 산을 넣어 물로 떠나게 해 줘요.
ester가 되는 반응은 평형이에요. alcohol을 듬뿍 넣거나 물을 빼내면 ester 쪽으로 가요. 증류로 물을 빼는 공정이 흔해요.|CC(=O)O::앞&&CC(=O)OCC::ethanol 뒤
아예 활발한 acid chloride로 바꾸는 방법도 있어요. SOCl2를 쓰면 SO2와 HCl이 기체로 날아가 되돌아오지 않아요.
산과 amine을 그냥 섞으면 염이 되어 버려요. DCC가 OH를 좋은 이탈기로 바꿔 주면 amide가 돼요. 단백질을 만들 때 써요.`,ask:['Fischer esterification을 ester 쪽으로 미는 방법은?','물을 빼낸다','물을 더 넣는다','촉매를 뺀다']},
{h:'산 염화물과 산 무수물',e:'Acid halides and anhydrides',p:'둘 다 물, alcohol, amine과 바로 반응해 acid, ester, amide를 줘요. acid chloride는 R2CuLi와 만나 ketone, RMgX와 만나 3차 alcohol이 돼요.',r:[['+ H2O','acid'],['+ ROH','ester'],['+ 2 NH3','amide'],['+ R2CuLi','ketone'],['+ 2 RMgX','3차 alcohol']],
st:`acid chloride는 공기 속 물과도 반응해요. 그래서 꼭 닫아 둬요.
amine을 쓸 때는 두 배를 넣어요. 하나는 반응하고, 하나는 나온 HCl을 잡아요. 대신 *pyridine*을 넣어도 돼요.
구리 시약은 순해서 ketone에서 멈추고, Grignard는 끝까지 가서 3차 alcohol이 돼요.|CC(=O)Cl::앞&&CC(C)=O::(CH3)2CuLi 뒤
산 무수물은 조금 순해서 다루기 쉬워요. 아스피린과 해열제 acetaminophen을 만들 때 acetic anhydride를 써요.|CC(=O)Nc1ccc(O)cc1::acetaminophen`,ask:['acid chloride에서 ketone을 얻는 시약은?','R2CuLi','RMgX 2당량','LiAlH4']}],
q:`2|Which derivative is the most reactive toward nucleophiles?|친핵체에 가장 잘 반응하는 유도체는 무엇일까요?|Acid chloride~산 염화물|Amide~amide~가장 얌전해요.|Ester~ester~amide 다음으로 얌전해요.|Acid anhydride~산 무수물~두 번째예요.|가장 좋은 이탈기를 찾으세요.|Cl⁻가 잘 떠나고 전자도 잘 나눠 주지 않아요.
1|What happens after a nucleophile adds to an acid derivative?|산 유도체에 친핵체가 붙은 다음에는 무슨 일이 일어날까요?|The leaving group is expelled~이탈기가 밀려남|The C=O is lost for good~C=O가 영영 사라짐~다시 생겨요.|A carbocation forms~탄소양이온이 생김~중간체는 사면체예요.|An alkene forms~alkene이 생김~C=C가 아니에요.|O⁻의 전자가 다시 내려와요.|C=O가 되살아나며 Y가 떠나 치환이 돼요.
4|Acetic acid, ethanol and H2SO4 are heated. What forms?|acetic acid, ethanol, 황산을 가열해요. 무엇이 생길까요?|ethyl acetate and water~ethyl acetate와 물|acetic anhydride~acetic anhydride~alcohol이 이겨요.|acetyl chloride~acetyl chloride~Cl이 없어요.|diethyl ketone~다이ethyl ketone~C–C가 생기지 않아요.|산과 alcohol이 물을 잃어요.|Fischer esterification으로 ester가 돼요.|CC(=O)O
4|Which reagent turns a carboxylic acid into an acid chloride?|carboxylic acid를 산 염화물로 바꾸는 시약은 무엇일까요?|SOCl2~thionyl chloride|NaCl~소금~Cl⁻는 OH를 밀어내지 못해요.|HCl in water~염산~물이 되돌려요.|Cl2 and light~Cl2와 빛~C–H를 바꿔요.|기체 둘이 날아가는 시약이에요.|SOCl2가 OH를 좋은 이탈기로 바꾸고 Cl이 들어가요.
5|Why are two moles of amine used with an acid chloride?|산 염화물에 왜 amine을 두 몰 쓸까요?|One mole traps HCl~한 몰은 HCl을 잡아서|Two amines add to C=O~amine 둘이 C=O에 붙어서~하나만 붙어요.|Amine is the solvent~amine이 용매라서~시약이에요.|It slows the reaction~반응을 늦추려고~늦출 까닭이 없어요.|반응에서 나오는 산을 떠올리세요.|HCl이 amine을 염으로 만들어 쉬게 하니 하나가 더 필요해요.
2|Which change cannot be done directly?|바로 할 수 없는 변화는 무엇일까요?|Amide to acid chloride~amide에서 산 염화물|Acid chloride to ester~산 염화물에서 ester~내려가는 길이라 쉬워요.|Anhydride to amide~무수물에서 amide~내려가는 길이라 쉬워요.|Acid chloride to amide~산 염화물에서 amide~내려가는 길이라 쉬워요.|거꾸로 올라가는 길을 찾으세요.|얌전한 amide에서 활발한 acid chloride로는 못 올라가요.`,
es:`Why does an acid chloride undergo substitution while a ketone undergoes addition?|산 염화물은 치환을, ketone은 첨가를 하는 이유는 무엇일까요?|둘 다 사면체 중간체를 거침을 말한다;Cl⁻가 좋은 이탈기임을 말한다;ketone의 R⁻나 H⁻는 못 떠남을 말한다|둘 다 친핵체가 붙어 사면체 중간체가 돼요. 산 염화물은 Cl⁻가 잘 떠나 C=O가 되살아나지만, ketone에서 떠나야 할 R⁻는 아주 센 염기라 떠나지 못해 O⁻가 H⁺를 받아 첨가로 끝나요.`},

{t:['ester, amide와 고분자','물로 쪼개고, 줄이고, 길게 이어요','ester의 비누화·환원·Grignard, amide의 가수분해·환원, thioester, polyamide와 polyester, C=O 분석'],pic:'CC(=O)OCC',goal:'ester와 amide가 무엇으로 바뀌는지 말할 수 있어요',life:'페트병과 polyester 옷은 같은 고분자예요. 병을 녹여 실로 뽑으면 옷이 돼요.',pre:[40],ch:'21',
k:['ester + NaOH = saponification, 되돌아가지 않음','ester: LiAlH4는 1차 alcohol, DIBAH는 aldehyde','amide + LiAlH4 = amine (C=O가 CH2로)','thioester는 몸속의 활발한 acyl group','diacid + diamine = nylon'],
c:[{h:'ester를 물로 쪼개기',e:'Ester hydrolysis',p:'NaOH로 쪼개는 것이 *saponification*(비누화)이에요. 마지막에 carboxylate가 되어 되돌아가지 않아요. 산으로 쪼개면 Fischer esterification의 반대라 평형이에요.',r:[['NaOH, H2O','carboxylate + ROH, 끝까지'],['H3O⁺','acid + ROH, 평형']],
st:`OH⁻가 C=O를 치고, 사면체를 거쳐 RO⁻가 떠나요. 여기까지는 되돌아갈 수도 있어요.|CC(=O)OCC!*1::OH⁻가 치는 탄소
그런데 생긴 산이 곧바로 RO⁻에게 H⁺를 줘 버려요. 산은 carboxylate가 되고 다시는 공격받지 않아요.|CC(=O)[O-]::끝에 남는 것
그래서 끝까지 가요. 기름을 이렇게 쪼개 비누를 만들어서 *saponification*(비누화)이라고 불러요. NaOH는 촉매가 아니라 쓰여 없어져요.
끊어지는 곳은 C=O와 O 사이예요. 무거운 산소로 표시한 실험으로 알아냈어요.`,ask:['비누화에서 되돌아가지 못하게 하는 것은?','carboxylate가 생기는 것','물이 끓는 것','색이 변하는 것']},
{h:'ester의 다른 반응',e:'Reactions of esters',p:'LiAlH4는 1차 alcohol, 차가운 *DIBAH*는 aldehyde, RMgX 두 번은 3차 alcohol을 줘요. 다른 alcohol과 바꾸는 것은 *transesterification*(ester 교환)이에요.',r:[['LiAlH4','RCH2OH + R′OH'],['DIBAH, −78 °C','RCHO'],['2 RMgX','3차 alcohol'],['NH3','amide']],
st:`H⁻가 한 번 붙고 OR이 떠나면 aldehyde예요. aldehyde는 ester보다 활발해서 LiAlH4가 또 공격해요. 그래서 alcohol까지 가요.|CC(=O)OC::ester&&CCO::LiAlH4 뒤
DIBAH를 아주 차갑게 한 번만 쓰면 aldehyde에서 멈출 수 있어요.|CC=O::DIBAH 뒤
Grignard도 두 번 붙어요. 같은 가지가 둘 달린 3차 alcohol이에요.|CC(C)(C)O::CH3MgBr 두 번
ester끼리 alcohol을 바꾸는 *transesterification*(ester 교환)으로 식용유를 바이오디젤로 만들어요.`,ask:['ester를 aldehyde에서 멈추게 하는 시약은?','DIBAH','LiAlH4','RMgX']},
{h:'얌전한 amide',e:'Chemistry of amides',p:'amide는 센 산이나 염기와 오래 끓여야 쪼개져요. LiAlH4로 줄이면 C=O가 통째로 CH2가 되어 amine이 돼요. 고리 amide는 *lactam*, 고리 ester는 *lactone*이에요.',r:[['H3O⁺, 가열','acid + amine 염'],['LiAlH4','RCH2NR2'],['SOCl2','1차 amide만, nitrile']],
st:`몸의 단백질은 amide로 이어져 있어요. 쉽게 쪼개진다면 큰일이겠지요. 그만큼 튼튼해요.|CC(=O)NC::쪼개기 힘듦
쪼개려면 센 산이나 NaOH에 오래 끓여야 해요. 몸에서는 효소가 해 줘요.
환원할 때 특별한 일이 생겨요. ester라면 OR이 떠나지만, amide는 N 대신 O가 떠나요. 그래서 C=O가 CH2가 돼요.|CC(=O)NC::앞&&CCNC::LiAlH4 뒤
amine을 만드는 좋은 길이에요. 페니실린의 사각 고리도 *lactam*인데, 좁은 고리라 활발해서 세균의 효소를 막아요.|O=C1CCN1::사각 lactam`,ask:['amide에 LiAlH4를 쓰면?','amine','alcohol','nitrile']},
{h:'몸속의 활발한 acyl group',e:'Thioesters and acyl phosphates',p:'몸속에서는 acid chloride 대신 *thioester*와 *acyl phosphate*를 써요. *acetyl CoA*가 대표예요.',m:[['CC(=O)SC','thioester']],
st:`물로 가득한 세포에서 acid chloride는 바로 망가져요. amide는 너무 얌전하고요.
*thioester*가 딱 알맞아요. 물에는 견디면서 효소가 부르면 반응해요.|CC(=O)SC!*3::O 대신 S
S는 커서 C=O와 전자를 잘 나누지 못하고, RS⁻는 RO⁻보다 잘 떠나요.
*acetyl CoA*는 acetyl기를 나르는 택배 상자예요. 지방과 콜레스테롤이 모두 여기에서 나와요.`,ask:['acetyl CoA는 어떤 유도체인가요?','thioester','amide','acid chloride']},
{h:'길게 잇는 고분자',e:'Polyamides and polyesters',p:'양 끝에 기능이 있는 두 분자가 물을 잃으며 이어지면 *step-growth polymer*(단계 성장 고분자)예요. diacid와 diamine이면 *nylon*, diacid와 diol이면 *polyester*예요.',r:[['adipic acid + hexanediamine','nylon 66'],['terephthalic acid + ethylene glycol','PET'],['caprolactam','nylon 6']],
st:`양손이 있는 사람들이 손을 잡으면 긴 줄이 돼요. 분자도 양 끝에 반응하는 곳이 있으면 끝없이 이어져요.
COOH가 둘인 분자와 NH2가 둘인 분자가 만나면 amide로 이어진 *nylon*이에요.
nylon 66의 66은 두 원료의 탄소 수가 6개씩이라는 뜻이에요. 고리 하나를 열어 만든 nylon 6도 있어요.
OH가 둘이면 ester로 이어져요. terephthalic acid와 ethylene glycol로 만든 것이 페트병의 PET예요. 원료를 만드는 일이 석유화학 공장의 큰 몫이에요.|OC(=O)c1ccc(C(=O)O)cc1::terephthalic acid&&OCCO::ethylene glycol`,ask:['PET를 잇는 결합은?','ester','amide','ether']},
{h:'식구를 가려내는 IR',e:'Spectroscopy of derivatives',p:'IR의 C=O 숫자가 식구를 알려 줘요. 활발할수록 숫자가 커요. 13C에서는 모두 160–180에 나와요.',r:[['acid chloride','1810'],['anhydride','1820, 1760'],['ester','1735'],['amide','1650–1690'],['ketone','1715']],
st:`전자를 나눠 받으면 C=O가 홑결합 쪽으로 물러져 천천히 떨려요. N이 많이 나눠 주는 amide가 가장 작아요.
acid chloride는 나눠 주는 이가 없어 가장 커요. 반응성 순서와 똑같아요.
산 무수물은 C=O가 둘이라 봉우리도 둘이에요.
1735에 C=O, 1H NMR 4.1에 OCH2가 보이면 ester예요.|CC(=O)OCC!h*4::4.1 근처`,ask:['IR 1735의 센 봉우리는 무엇에 가까운가요?','ester','amide','alcohol']}],
q:`0|Why does saponification go to completion?|비누화는 왜 끝까지 갈까요?|A carboxylate forms at the end~마지막에 carboxylate가 생겨서|NaOH is a catalyst~NaOH가 촉매라서~쓰여 없어져요.|The ester is a gas~ester가 기체라서~액체나 고체예요.|Water is removed~물을 빼내서~물속에서 해요.|마지막에 H⁺가 옮겨 가요.|carboxylate는 친핵체가 치지 않아 되돌아가지 못해요.
1|An ester reacts with two moles of CH3MgBr, then H3O+. What type of product forms?|ester가 CH3MgBr 두 몰, 그다음 H3O⁺와 반응해요. 어떤 생성물일까요?|A tertiary alcohol~3차 alcohol|A ketone~ketone~ketone이 또 반응해요.|A primary alcohol~1차 alcohol~LiAlH4일 때예요.|An aldehyde~aldehyde~DIBAH일 때예요.|같은 가지가 둘 붙어요.|ketone을 거쳐 CH3가 한 번 더 붙어요.
2|LiAlH4 reduces N-methylacetamide. What is the product?|LiAlH4가 N-methylacetamide를 환원해요. 생성물은 무엇일까요?|N-methylethylamine~N-methylethylamine|ethanol and methylamine~ethanol과 methylamine~C–N은 안 끊겨요.|acetaldehyde~acetaldehyde~더 줄어들어요.|ethane~ethane~N은 남아요.|떠나는 것은 N이 아니라 O예요.|C=O가 CH2가 되어 amine이 돼요.|CC(=O)NC
4|Which two monomers make nylon 66?|nylon 66을 만드는 두 단량체는 무엇일까요?|A diacid and a diamine~이산과 diamine|A diacid and a diol~이산과 diol~polyester가 돼요.|Two alkenes~alkene 둘~사슬 성장 고분자예요.|A diol and a diamine~diol과 diamine~C=O가 없어요.|amide로 이어져야 해요.|COOH 둘과 NH2 둘이 물을 잃으며 이어져요.
3|Why do cells use thioesters as acyl carriers?|세포는 왜 thioester를 acyl group 운반에 쓸까요?|They react but survive in water~활발하지만 물에서 견뎌서|They are less reactive than amides~amide보다 얌전해서~더 활발해요.|They are strong acids~센 산이라서~산이 아니에요.|They contain no carbon~탄소가 없어서~탄소 화합물이에요.|너무 활발하지도 얌전하지도 않아요.|acid chloride보다 순하고 ester보다 활발해 알맞아요.
5|An IR peak at 1650 to 1690 with N–H bands suggests which group?|IR 1650–1690 봉우리와 N–H 띠가 있어요. 어떤 작용기일까요?|Amide~amide|Ester~ester~1735 근처예요.|Acid chloride~산 염화물~1810 근처예요.|Ketone~ketone~N–H가 없어요.|C=O가 가장 물러진 식구예요.|N이 전자를 나눠 줘 C=O 숫자가 작아요.`,
es:`Why is base hydrolysis of an ester irreversible but acid hydrolysis reversible?|ester의 염기 가수분해는 왜 되돌아가지 않고 산 가수분해는 되돌아갈까요?|염기에서는 carboxylate가 생김을 말한다;carboxylate가 친핵체를 받지 않음을 말한다;산에서는 carboxylic acid와 alcohol이 평형임을 말한다|염기에서는 생긴 산이 바로 H⁺를 잃고 carboxylate가 돼요. 음전하라 alcohol이 공격하지 못해 되돌아가지 못해요. 산에서는 carboxylic acid가 그대로 남아 alcohol과 다시 ester가 될 수 있어요.`},

{t:['enolate와 alpha 치환','C=O 옆 탄소가 친핵체가 돼요','keto–enol tautomerization, alpha halogenation, HVZ, alpha H의 산성도, LDA, haloform, alkylation, malonic acid·acetoacetic ester 합성'],pic:'CC(=O)CC(C)=O',goal:'C=O 옆 탄소에 새 가지를 붙이는 길을 고를 수 있어요',life:'수면제로 쓰이던 barbiturate는 malonic ester로 만들어요.',pre:[38,41],ch:'22',
k:['alpha H의 pKa는 ketone 약 19, ester 약 25','C=O 둘 사이의 H는 pKa 9–13','LDA는 enolate를 남김없이 만든다','enolate + 1차 R–X = 새 C–C','malonic ester → 치환된 acetic acid','acetoacetic ester → methyl ketone'],
c:[{h:'enol이라는 다른 얼굴',e:'Keto–enol tautomerism',p:'C=O 옆의 탄소가 *alpha carbon*, 거기 H가 *alpha hydrogen*이에요. alpha H가 O로 옮겨 가면 *enol*이에요. 보통은 keto form이 거의 전부지만 enol이 반응을 이끌어요.',m:[['CC(C)=O','keto, 거의 전부'],['CC(O)=C','enol, 아주 조금']],
st:`C=O의 바로 옆 탄소가 alpha, 그다음이 beta예요.|CCC(C)=O!*1,3::alpha 탄소 둘
alpha의 H가 O로 건너가고 이중결합이 옮겨 가면 enol이에요. 산이나 염기가 빠르게 도와줘요.
acetone에서 enol은 만 분의 일도 안 돼요. 그래도 enol의 C=C는 전자가 넉넉해서 친전자체를 바로 잡아요.|CC(O)=C!*3::친핵체가 되는 탄소
쓰인 만큼 enol이 다시 생겨요. 그래서 조금씩 있어도 반응은 끝까지 가요.`,ask:['alpha 탄소는 어디인가요?','C=O 바로 옆 탄소','C=O의 탄소','사슬의 끝 탄소']},
{h:'alpha에 halogen 붙이기',e:'Alpha halogenation',p:'산 속에서 Br2를 넣으면 alpha H가 Br로 바뀌어요. 속도는 Br2와 상관없고 enol이 생기는 속도예요. carboxylic acid는 PBr3와 Br2를 쓰는 *Hell–Volhard–Zelinskii reaction*으로 바꿔요.',m:[['CC(=O)CBr','alpha-bromoketone'],['CC(Br)C(=O)O','HVZ 뒤']],
st:`enol의 C=C가 Br2를 잡아요. alkene의 첨가와 비슷하지만 끝에는 C=O로 돌아와요.|CC(C)=O::앞&&CC(=O)CBr::Br2, 산 뒤
Br2를 두 배 넣어도 빨라지지 않아요. 느린 단계가 enol 만들기라서 그래요.
생긴 물질에서 HBr을 빼면 enone이 돼요. C=C를 C=O 옆에 만드는 좋은 길이에요.|CC(=O)C=C::pyridine과 가열
carboxylic acid는 enol이 잘 안 생겨요. 먼저 acid bromide로 바꿔 주면 돼요. 그것이 HVZ예요.`,ask:['alpha bromination의 속도를 정하는 것은?','enol이 생기는 단계','Br2의 양','용매의 색']},
{h:'alpha H는 산이다',e:'Enolate ions',p:'alpha H를 염기로 떼면 −가 O까지 퍼진 *enolate ion*이에요. *LDA*는 아주 센 부피 큰 염기라 ketone과 ester를 모두 enolate로 바꿔요.',r:[['ketone','pKa 19'],['ester','pKa 25'],['acetoacetic ester','pKa 11'],['malonic ester','pKa 13'],['LDA의 짝산','pKa 36']],
st:`보통 C–H의 pKa는 50이 넘는데 alpha H는 20 근처예요. 왜 이렇게 산성일까요?|CC(C)=O!h*0,2::alpha H 여섯
떼고 남은 −가 C에만 있지 않고 O까지 퍼지기 때문이에요. 이것이 *enolate ion*이에요.|CC(=O)[CH2-]::−가 C에&&CC([O-])=C::−가 O에
C=O 둘 사이에 낀 H는 더 쉽게 떨어져요. −가 O 둘로 퍼져서 pKa가 9–13이에요. ethoxide로도 충분해요.|CC(=O)CC(C)=O!*3::특별히 산성인 곳
ketone 하나뿐이면 ethoxide로는 조금만 떨어져요. LDA를 쓰면 남김없이 바뀌어요.`,ask:['가장 산성인 H는?','C=O 둘 사이의 H','C=O 하나 옆의 H','alkane의 H']},
{h:'haloform 반응',e:'Haloform reaction',p:'염기와 halogen이 넉넉하면 methyl ketone의 CH3가 CX3까지 바뀌고, CX3⁻가 떠나 carboxylic acid가 돼요. I2를 쓰면 노란 *iodoform* CHI3가 가라앉아 methyl ketone을 알아볼 수 있어요.',m:[['CC(=O)c1ccccc1','methyl ketone'],['OC(=O)c1ccccc1','CHI3가 빠진 뒤']],
st:`염기 속에서는 Br이 하나 붙으면 멈추지 않아요. Br이 전자를 당겨 남은 H를 더 산성으로 만들거든요.
CH3가 CI3가 될 때까지 가요. CI3⁻는 halogen 셋이 −를 달래 줘서 탄소인데도 떠날 수 있어요.
OH⁻가 C=O를 치면 CI3⁻가 떠나고 산이 남아요. 떠난 것은 H⁺를 받아 노란 고체 *iodoform*이 돼요.
그래서 노란 가루가 생기면 C(=O)CH3가 있다는 뜻이에요.`,ask:['I2와 NaOH에 노란 고체를 주는 것은?','methyl ketone','ester','alkane']},
{h:'alpha에 탄소 붙이기',e:'Alkylation of enolates',p:'enolate가 methyl이나 1차 R–X를 SN2로 공격하면 새 C–C가 생겨요. LDA로 ketone, ester, nitrile을 바로 *alkylation*할 수 있어요.',m:[['O=C1CCCCC1','앞'],['CC1CCCCC1=O','LDA, CH3I 뒤']],
st:`enolate는 탄소 친핵체예요. acetylide처럼 탄소끼리 이어 줘요.|O=C1CCCCC1::LDA로 H를 떼고&&CC1CCCCC1=O!*0,1::CH3I를 붙임
SN2니까 halide는 methyl, 1차, allylic, benzylic이어야 해요. 3차는 E2로 새요.
양쪽 alpha가 다르면 LDA를 차갑게 써서 덜 붐비는 쪽을 먼저 떼요.`,ask:['enolate와 잘 맞는 halide는?','CH3I','(CH3)3CBr','C6H5Br']},
{h:'malonic acid와 acetoacetic acid 길',e:'Malonic and acetoacetic ester synthesis',p:'*malonic ester synthesis*는 산을, *acetoacetic ester synthesis*는 ketone을 줘요. 끝에 CO2가 빠져요.',r:[['malonic ester','R–CH2–COOH, 탄소 둘이 늘어남'],['acetoacetic ester','R–CH2–CO–CH3, 셋이 늘어남']],
st:`C=O 둘 사이의 H는 순한 염기로도 떨어져요. 그 자리에 R–X를 붙여요.|CCOC(=O)CC(=O)OCC!*5::가지가 붙을 자리
다 붙였으면 산과 물로 가열해요. ester가 COOH로 바뀌고, 두 칸 떨어진 C=O 덕분에 CO2가 쉽게 빠져요. 이것이 *decarboxylation*이에요.
남는 것은 R–CH2COOH예요. 보기로 1-bromobutane을 넣으면 hexanoic acid가 나와요.|CCCCBr::넣은 것&&CCCCCC(=O)O!*4,5::새로 온 탄소 둘
한쪽이 ketone인 acetoacetic ester를 쓰면 끝이 COCH3인 ketone이 나와요.
가지를 두 번 붙일 수도 있어요. 사이의 H가 둘이니까요.`,ask:['malonic ester 합성의 생성물은?','carboxylic acid','methyl ketone','aldehyde']}],
q:`2|Which compound has the most acidic C–H?|가장 산성인 C–H를 가진 것은 무엇일까요?|pentane-2,4-dione|acetone~acetone~C=O가 하나뿐이에요.|ethyl acetate~ethyl acetate~ester 하나라 더 약해요.|ethane~ethane~C=O가 없어요.|C=O 둘 사이를 찾으세요.|−가 O 둘로 퍼져 pKa가 약 9예요.|CC(=O)CC(C)=O
1|Why does doubling [Br2] not speed up acid-catalyzed bromination of acetone?|[Br2]를 두 배로 해도 왜 acetone의 산 촉매 bromination이 빨라지지 않을까요?|Enol formation is the slow step~enol 만들기가 느린 단계라서|Br2 is a catalyst~Br2가 촉매라서~쓰여 없어져요.|Br2 is not soluble~Br2가 안 녹아서~잘 녹아요.|Acetone has no H~acetone에 H가 없어서~alpha H가 여섯이에요.|느린 단계에 Br2가 있나요?|enol이 생겨야 Br2를 잡으니 enol이 속도를 정해요.
5|Malonic ester is treated with NaOEt, then 1-bromopropane, then H3O+ and heat. What forms?|malonic ester에 NaOEt, 1-bromopropane, 그다음 H3O⁺와 열을 써요. 무엇이 생길까요?|pentanoic acid~pentanoic acid|butanoic acid~butanoic acid~탄소 둘이 늘어요.|hexan-2-one~~acetoacetic ester일 때예요.|propanoic acid~propanoic acid~CO2는 하나만 빠져요.|R–X의 탄소에 둘을 더하세요.|3 + 2 = 5, pentanoic acid예요.
4|Which base turns a ketone completely into its enolate?|ketone을 남김없이 enolate로 바꾸는 염기는 무엇일까요?|LDA~LDA|NaOCH2CH3~sodium ethoxide~조금만 바꿔요.|NaCl~소금~염기가 아니에요.|pyridine~pyridine~너무 약해요.|짝산의 pKa가 19보다 훨씬 커야 해요.|LDA의 짝산은 pKa 36이라 한쪽으로 쏠려요.
3|A yellow solid forms with I2 and NaOH. Which compound was tested?|I2와 NaOH에서 노란 고체가 생겼어요. 어떤 화합물이었을까요?|butan-2-one|pentan-3-one~~CH3CO가 없어요.|propanal~propanal~CH3CO가 없어요.|diethyl ether~다이ethyl ether~C=O가 없어요.|C=O에 CH3가 바로 붙은 것을 찾으세요.|methyl ketone이라 CHI3가 가라앉아요.
5|Why does a beta-keto acid lose CO2 easily?|beta-keto acid는 왜 CO2를 쉽게 잃을까요?|An enol forms through a ring~고리 모양을 거쳐 enol이 돼서|It is a strong base~센 염기라서~산이에요.|It has an sp carbon~sp 탄소가 있어서~sp2예요.|It reacts with light~빛과 반응해서~가열하면 돼요.|두 칸 건너 C=O가 무엇을 하나요?|C=O가 H를 받아 주며 CO2가 빠지고 enol이 생겨요.`,
es:`Plan a synthesis of hexan-2-one by the acetoacetic ester route.|acetoacetic ester 길로 hexan-2-one을 만드는 계획을 세우세요.|acetone 부분 셋을 찾는다;남은 R이 propyl임을 말한다;염기, R–X, 산과 가열의 순서를 말한다|hexan-2-one은 CH3COCH2와 propyl로 나뉘어요. acetoacetic ester에 NaOCH2CH3, 1-bromopropane을 차례로 쓰고, 산과 물로 가열하면 CO2가 빠져 hexan-2-one이 돼요.`},

{t:['aldol 반응','C=O 화합물끼리 이어 봐요','aldol 첨가와 축합, enone, 합성에 쓰기, 섞인 aldol, 분자 안 aldol, alpha 치환과의 비교'],pic:'CC(O)CC=O',goal:'aldol 생성물을 그리고 거꾸로 원료를 찾을 수 있어요',life:'몸은 포도당을 만들 때 탄소 3개짜리 둘을 aldol 반응으로 이어요.',pre:[42,38],ch:'23',
k:['하나는 enolate, 하나는 C=O','생성물은 beta-hydroxy C=O','가열하면 물이 빠져 enone','섞을 때는 한쪽에 alpha H가 없어야','1,4-diketone은 5각, 1,5-diketone은 6각 고리'],
c:[{h:'둘이 이어지는 원리',e:'Aldol reaction',p:'한 분자의 enolate가 다른 분자의 C=O를 공격해요. OH가 C=O의 두 칸 옆에 생겨요. ald와 ol을 합쳐 *aldol reaction*이라고 해요.',m:[['CC=O','둘이 만나'],['CC(O)CC=O','aldol']],
st:`C=O 화합물은 두 얼굴이 있어요. C=O의 탄소는 공격받는 쪽, alpha 탄소는 enolate가 되면 공격하는 쪽이에요.
염기를 조금 넣으면 일부만 enolate가 돼요. 나머지는 그대로 C=O예요. 둘이 만나요.|CC=O!*0::공격하는 탄소&&CC=O!*1::공격받는 탄소
이어지면 새 C–C가 생기고 O⁻는 H를 받아 OH가 돼요.|CC(O)CC=O!*1,3::새로 이어진 두 탄소
OH는 늘 C=O의 beta 탄소에 있어요. *beta-hydroxy carbonyl*이 보이면 aldol을 떠올리세요.`,ask:['aldol 생성물에서 OH가 있는 곳은?','beta 탄소','alpha 탄소','C=O 탄소']},
{h:'한 걸음씩 보기: aldol 반응',e:'Aldol mechanism',s:[
{p:'OH⁻의 전자쌍이 *alpha hydrogen*을 떼요. C–H의 전자는 탄소에 남아요.',A:[['HO⁻',40,70],['H',110,70],['CH₂',176,70],['CHO',248,70]],B:[[1,2],[2,3]],R:[[0,1,-28],[[1,2],2,-26]]},
{p:'*enolate ion*의 탄소가 다른 분자의 C=O를 공격해요. π 전자는 O로 가요.',A:[['OHC',36,84],['CH₂⁻',100,84],['CH',200,84],['O',200,28],['CH₃',268,84]],B:[[0,1],[2,3,2],[2,4]],R:[[1,2,-28],[[2,3],3,-22]]},
{p:'새 C–C가 생기고 O⁻가 남았어요. 물의 H를 받아 와요.',A:[['OHCCH₂',50,84],['CH',130,84],['O⁻',130,30],['CH₃',196,84],['H',206,30],['OH',262,30]],B:[[0,1],[1,2],[1,3],[4,5]],R:[[2,4,-22],[[4,5],5,-18]]},
{p:'*aldol*이 됐어요. OH⁻가 되돌아왔으니 염기는 촉매예요.',A:[['OHCCH₂',60,84],['CH',142,84],['OH',142,30],['CH₃',210,84],['OH⁻',280,40]],B:[[0,1],[1,2],[1,3]]}]},
{h:'물이 빠지면 enone',e:'Dehydration to enones',p:'aldol을 가열하거나 염기를 세게 하면 물이 빠져 C=C–C=O, 곧 *enone*이 돼요. 이어진 π가 안정해서 잘 빠져요. 작은 분자가 빠지며 이어지는 일을 *condensation*(축합)이라고 해요.',m:[['CC(O)CC=O','앞'],['CC=CC=O','물이 빠진 뒤']],
st:`보통 alcohol에서 물을 빼려면 센 산이 필요해요. aldol은 염기로도 쉬워요.
C=O 옆의 H가 산성이라 먼저 떨어지고, 그다음 OH⁻가 밀려나요. E1cB 길이에요.|CC(O)CC=O!*1,3::H와 OH가 빠질 자리
생기는 C=C가 C=O와 이어져 편해져요. 물까지 빼내면 평형도 이쪽으로 기울어요.|CC=CC=O!*1,2::새 C=C
ketone의 aldol은 되돌아가기를 좋아해서, 물을 빼내야 잘 나와요.`,ask:['aldol에서 물이 빠지면 생기는 것은?','enone','ester','acetal']},
{h:'거꾸로 원료 찾기',e:'Aldol reactions in synthesis',p:'beta-hydroxy C=O는 alpha와 beta 사이를 끊어요. enone은 C=C를 끊고 beta 탄소에 O를 달아요. 그러면 원료 둘이 보여요.',r:[['enone의 alpha 쪽','alpha H가 있던 분자'],['enone의 beta 쪽','C=O였던 분자']],
st:`목표에 enone이 보이면 이중결합을 자르세요.|CCC=C(C)C=O!*2,3::자를 곳
beta 쪽 탄소에는 O를 달고, alpha 쪽에는 H 둘을 돌려줘요. 둘 다 propanal이에요.|CCC=O::원료가 둘 다 같음
원료가 같으면 좋은 길이에요. 다르면 다음 카드의 조건을 확인해야 해요.`,ask:['enone을 거꾸로 자르는 곳은?','C=C','C=O','C–H']},
{h:'서로 다른 둘을 섞을 때',e:'Mixed aldol reactions',p:'아무거나 섞으면 생성물이 넷까지 나와요. 한쪽에 alpha H가 없거나(*benzaldehyde*, formaldehyde), 한쪽이 유난히 산성이면 깔끔해요.',m:[['O=Cc1ccccc1','alpha H가 없음'],['CC(=O)C=Cc1ccccc1','acetone과의 생성물']],
st:`A와 B를 섞으면 AA, AB, BA, BB가 모두 생겨요. 쓸모가 없어요.
한쪽에 alpha H가 없으면 그쪽은 공격받기만 해요. benzaldehyde가 그래요.|O=Cc1ccccc1!*1::공격만 받음
alpha H가 없는 쪽을 넉넉히 두고 다른 쪽을 천천히 넣으면 거의 한 가지만 나와요.
다른 방법도 있어요. C=O 둘 사이에 낀 H가 있으면 그쪽만 먼저 enolate가 돼요.`,ask:['섞인 aldol에서 공격만 받는 것은?','benzaldehyde','acetone','propanal']},
{h:'한 분자 안에서 고리 만들기',e:'Intramolecular aldol',p:'C=O가 둘이면 자기끼리 이어져 고리가 돼요. 5각이나 6각이 되는 쪽으로 가요. 1,4-diketone은 *cyclopentenone*, 1,5-diketone은 *cyclohexenone*을 줘요.',m:[['CC(=O)CCC(C)=O','1,4-diketone'],['CC1=CC(=O)CC1','cyclopentenone']],
st:`한 분자에 C=O가 둘이면 꼬리를 물 수 있어요.|CC(=O)CCC(C)=O::hexane-2,5-dione
alpha 탄소가 여럿이라 고리 크기도 여러 가지가 가능해요. 하지만 삼각, 사각은 불편하니 오각이나 육각만 나와요.
aldol은 모든 단계가 되돌아가요. 불편한 고리가 잠깐 생겨도 풀렸다가 가장 편한 쪽에 모여요.|CC1=CC(=O)CC1::오각 고리`,ask:['1,5-diketone이 만드는 고리는?','6각 고리','3각 고리','4각 고리']}],
q:`0|What is the product when two ethanal molecules undergo an aldol addition?|ethanal 둘이 aldol 첨가를 하면 생성물은 무엇일까요?|3-hydroxybutanal|4-hydroxybutanal~~OH는 beta 탄소예요.|2-hydroxybutanal~~OH는 두 칸 옆이에요.|butane-1,3-diol~~CHO가 남아요.|새 결합은 alpha와 C=O 탄소 사이예요.|탄소 4개, OH는 3번 탄소예요.|CC=O
2|Heating an aldol product in base gives what?|aldol 생성물을 염기와 가열하면 무엇이 될까요?|A conjugated enone~conjugated enone|An ester~ester~alcohol과 산이 필요해요.|An alkyne~alkyne~물이 한 번만 빠져요.|A carboxylic acid~carboxylic acid~산화가 아니에요.|물이 빠져요.|H₂O가 빠져 C=C–C=O가 돼요.
4|Why does benzaldehyde work well in mixed aldol reactions?|benzaldehyde는 왜 섞인 aldol에 좋을까요?|It has no alpha hydrogen~alpha 수소가 없어서|It has many alpha hydrogens~alpha 수소가 많아서~하나도 없어요.|It is a strong base~센 염기라서~염기가 아니에요.|It is a ketone~ketone이라서~aldehyde예요.|enolate가 될 수 있나요?|enolate가 못 되니 공격받기만 해요.|O=Cc1ccccc1
3|Which starting material gives 2-ethylhex-2-enal by aldol condensation?|aldol 축합으로 2-ethylhex-2-enal을 주는 원료는 무엇일까요?|butanal~butanal|propanal~propanal~탄소가 6개가 돼요.|ethanal~ethanal~탄소가 4개가 돼요.|hexanal~hexanal~탄소가 12개가 돼요.|탄소 8개를 반으로 나누세요.|butanal 둘이 이어지고 물이 빠져요.
5|Hexane-2,5-dione is treated with base. What ring forms?|hexane-2,5-dione에 염기를 넣어요. 어떤 고리가 생길까요?|Five-membered~오각 고리|Three-membered~삼각 고리~너무 불편해요.|Four-membered~사각 고리~너무 불편해요.|Seven-membered~칠각 고리~탄소가 여섯뿐이에요.|1,4-diketone이에요.|3-methylcyclopent-2-enone이 생겨요.|CC(=O)CCC(C)=O
0|What role does OH- play in the aldol reaction?|aldol 반응에서 OH⁻는 무슨 일을 할까요?|A base that makes the enolate~enolate를 만드는 염기|The leaving group only~이탈기일 뿐~첨가에서는 떠나지 않아요.|An oxidizing agent~산화제~전자를 빼앗지 않아요.|The solvent~용매~물이나 alcohol이 용매예요.|무엇을 떼어 내나요?|alpha H를 떼고 마지막에 되돌아와요.`,
es:`How do the conditions decide between alpha substitution and aldol condensation?|alpha 치환과 aldol 축합은 조건이 어떻게 가를까요?|LDA로 모두 enolate로 바꾸면 치환임을 말한다;염기를 조금 쓰면 C=O가 남음을 말한다;R–X를 바로 넣는다고 말한다|LDA 1당량으로 모두 enolate로 바꾸고 바로 R–X를 넣으면 공격할 C=O가 남지 않아 치환만 해요. 약한 염기를 조금만 쓰면 enolate와 C=O가 함께 있어 서로 이어지는 aldol이 돼요.`},

{t:['Claisen과 Michael','C=O로 큰 뼈대를 짓는 기술이에요','Claisen 축합과 섞인 Claisen, Dieckmann 고리화, Michael 반응, Stork enamine, Robinson 고리 만들기, 생체 축합'],pic:'CC(=O)CC(=O)OCC',goal:'ester 축합과 1,4-첨가로 고리를 설계할 수 있어요',life:'스테로이드 약의 육각 고리 여럿은 Robinson 고리 만들기로 이어 붙여 왔어요.',pre:[43],ch:'23',
k:['ester 둘 → beta-keto ester (Claisen)','염기는 ester의 alcohol과 같은 것, 1당량','diester 안에서 하면 Dieckmann, 5·6각 고리','안정한 enolate + enone = Michael, 1,5-dicarbonyl','Michael + aldol = Robinson'],
c:[{h:'ester끼리 잇기',e:'Claisen condensation',p:'ester의 enolate가 다른 ester를 공격하고 OR이 떠나요. *beta-keto ester*가 나와요. 이것이 *Claisen condensation*이에요.',m:[['CC(=O)OCC','둘이 만나'],['CC(=O)CC(=O)OCC','beta-keto ester']],
st:`aldol과 시작이 같아요. 다른 점은 공격받는 쪽에 떠날 수 있는 OR이 있다는 거예요.|CC(=O)OCC!*3::떠나는 OR
그래서 OH로 끝나지 않고 C=O가 되살아나요. ketone과 ester가 두 칸 사이로 놓여요.|CC(=O)CC(=O)OCC!*1,4::C=O 둘
염기는 1당량이 다 쓰여요. 사이에 낀 H가 아주 산성이라 마지막에 떨어지고, 이것이 반응을 끝까지 끌어요. 끝에 산을 넣어 되돌려요.
염기는 ester와 짝을 맞춰요. ethyl ester면 ethoxide예요. 다른 것을 쓰면 OR이 섞여 버려요.`,ask:['ethyl acetate의 Claisen에 맞는 염기는?','NaOCH2CH3','NaOH','NaOCH3']},
{h:'섞거나, 한 분자 안에서',e:'Mixed Claisen and Dieckmann',p:'한쪽에 alpha H가 없으면 섞인 Claisen도 깔끔해요. 한 분자에 ester가 둘이면 고리가 되는 *Dieckmann cyclization*이에요. 5각이나 6각 고리 beta-keto ester가 나와요.',m:[['O=C1CCCC1C(=O)OC','1,6-diester에서']],
st:`ethyl benzoate나 ethyl formate는 alpha H가 없어 공격받기만 해요.|CCOC(=O)c1ccccc1::ethyl benzoate
ketone의 enolate가 ester를 쳐도 돼요. 그러면 C=O 둘이 두 칸 사이인 diketone이에요.
1,6-diester는 5각, 1,7-diester는 6각 고리를 만들어요. C=O 탄소까지 세어 보면 맞아요.|COC(=O)CCCCC(=O)OC::1,6-diester&&O=C1CCCC1C(=O)OC::5각 고리
생긴 것은 acetoacetic ester처럼 쓸 수 있어요. 가지를 붙이고 가열해 CO2를 빼면 치환된 cyclopentanone이에요.`,ask:['1,7-diester의 Dieckmann 생성물은?','6각 고리','5각 고리','7각 고리']},
{h:'두 칸 건너 잇기',e:'Michael reaction',p:'안정한 enolate가 enone의 beta 탄소에 붙는 것이 *Michael reaction*이에요. C=O 둘이 네 탄소 건너 놓인 *1,5-dicarbonyl*이 나와요.',r:[['주는 쪽','beta-diketone, malonic ester, beta-keto ester'],['받는 쪽','enone, acrylonitrile, nitroethylene']],
st:`앞에서 본 conjugate addition을 탄소 친핵체로 하는 거예요.|CC(=O)C=C!*4::붙는 자리
C=O 둘 사이에 낀, 안정한 enolate가 잘해요. 너무 급한 것은 C=O를 바로 쳐 버려요.|CC(=O)CC(C)=O!*3::공격하는 탄소
새 C–C가 생긴 뒤 두 C=O 사이를 세면 1번과 5번이에요. 1,5-dicarbonyl이 보이면 Michael을 떠올리세요.|CC(=O)CCC(C(C)=O)C(C)=O::생성물`,ask:['Michael 반응의 생성물은?','1,5-dicarbonyl','1,2-dicarbonyl','1,3-dicarbonyl']},
{h:'enamine으로 잇기',e:'Stork enamine reaction',p:'ketone을 *enamine*으로 바꾸면 alpha 탄소가 순한 친핵체가 돼요. enone에 붙인 뒤 물로 풀면 다시 ketone이에요. 이것이 *Stork enamine reaction*이에요.',r:[['1','ketone + 2차 amine'],['2','enone에 1,4-첨가'],['3','물로 enamine을 풀기']],
st:`ketone 하나뿐인 enolate는 너무 급해서 Michael에 안 맞아요. 성질을 죽일 방법이 필요해요.
2차 amine을 붙여 enamine으로 만들면 N이 전자를 밀어 줘 alpha 탄소가 적당히 친핵성을 띠어요.|C1CCC(=CC1)N1CCCC1::enamine
enone에 붙고 나서 물을 넣으면 amine이 떨어지고 ketone이 돌아와요. 센 염기가 필요 없고 한 번만 붙는 것이 장점이에요.`,ask:['Stork 반응의 첫 단계에서 쓰는 것은?','2차 amine','센 산','Br2']},
{h:'고리를 덧붙이기',e:'Robinson annulation',p:'Michael로 잇고 바로 분자 안 aldol로 닫으면 새 육각 고리 enone이 생겨요. 이것이 *Robinson annulation*이에요.',m:[['CC(=O)C=C','methyl vinyl ketone'],['O=C1C=C2CCCCC2CC1','새 고리가 붙음']],
st:`annulation은 고리를 덧붙인다는 말이에요. 배운 것 둘을 이어서 해요.
첫째, ketone의 alpha 탄소가 but-3-en-2-one에 Michael로 붙어요. 1,5-diketone이 돼요.
둘째, 1,5-diketone은 분자 안 aldol로 육각 고리가 된다고 했어요. 물까지 빠지면 enone이에요.|O=C1C=C2CCCCC2CC1::두 고리가 이어짐
한 번에 고리가 하나 늘어요. 스테로이드처럼 고리가 겹친 분자를 지을 때 써요.`,ask:['Robinson의 두 단계는?','Michael, 그다음 aldol','aldol, 그다음 Claisen','SN2, 그다음 E2']},
{h:'몸속의 축합',e:'Biological condensations',p:'몸은 탄소 사슬을 aldol과 Claisen으로 지어요. *aldolase*는 당을, acetyl CoA의 Claisen은 지방산과 콜레스테롤을 만들어요.',r:[['aldol형','포도당 만들기'],['Claisen형','지방산 만들기'],['거꾸로 Claisen','지방산 태우기']],
st:`세포도 똑같은 원리를 써요. 염기는 효소 속의 아미노산이 맡아요.
acetyl CoA 둘이 Claisen으로 이어지면 탄소 4개짜리 acetoacetyl CoA예요. 되풀이하면 사슬이 길어져요.|CC(=O)SC::acetyl CoA의 끝부분
지방을 태울 때는 이 반응을 거꾸로 돌려 탄소를 둘씩 잘라요.`,ask:['지방산을 만드는 몸속 반응은 무엇과 닮았나요?','Claisen','SN1','hydroboration']}],
q:`0|What type of product does a Claisen condensation give?|Claisen 축합은 어떤 생성물을 줄까요?|A beta-keto ester~beta-keto ester|A beta-hydroxy aldehyde~beta-hydroxy aldehyde~aldol이에요.|A diol~diol~C=O가 되살아나요.|An acid chloride~산 염화물~Cl이 없어요.|OR이 떠나고 C=O가 남아요.|ketone과 ester가 두 칸 사이로 놓여요.|CC(=O)OCC
1|Dimethyl hexanedioate (a 1,6-diester) is treated with NaOCH3. What ring forms?|1,6-diester에 NaOCH3를 넣어요. 어떤 고리가 생길까요?|Five-membered~오각 고리|Six-membered~육각 고리~1,7-diester일 때예요.|Four-membered~사각 고리~불편한 고리예요.|No ring~고리 없음~Dieckmann이 일어나요.|2번 탄소가 6번 C=O를 쳐요.|2, 3, 4, 5, 6번 탄소가 고리를 이뤄요.|COC(=O)CCCCC(=O)OC
2|Which pair is best for a Michael reaction?|Michael 반응에 가장 좋은 짝은 무엇일까요?|Malonic ester and an enone~malonic ester와 enone|Benzene and Br2~benzene과 Br2~방향족 치환이에요.|An alkane and an ester~alkane과 ester~enolate가 없어요.|Acetylide and an alkene~acetylide와 alkene~C=O가 없어요.|안정한 enolate와 C=C–C=O를 찾으세요.|malonic ester의 enolate가 beta 탄소에 붙어요.
4|Which two reactions make up the Robinson annulation?|Robinson 고리 만들기를 이루는 두 반응은 무엇일까요?|Michael, then aldol~Michael, 그다음 aldol|Claisen, then SN2~Claisen, 그다음 SN2~ester가 필요 없어요.|Wittig, then Michael~Wittig, 그다음 Michael~인이 안 들어가요.|Diels-Alder, then E2~Diels–Alder, 그다음 E2~enolate 반응이에요.|잇고 나서 닫아요.|1,5-diketone을 만든 뒤 육각 고리로 닫아요.
0|Why is one full equivalent of base needed in a Claisen condensation?|Claisen 축합에는 왜 염기가 1당량 필요할까요?|The product is deprotonated~생성물이 H⁺를 잃어서|The base is a solvent~염기가 용매라서~alcohol이 용매예요.|The base is oxidized~염기가 산화돼서~산화가 아니에요.|The ester is a strong acid~ester가 센 산이라서~pKa 25로 약해요.|C=O 둘 사이의 H를 떠올리세요.|산성인 beta-keto ester가 염기를 하나 먹어요.
3|What is the advantage of an enamine over an enolate in a Michael reaction?|Michael 반응에서 enamine이 enolate보다 좋은 점은 무엇일까요?|It is neutral and less reactive~중성이고 덜 급해서|It is a stronger base~더 센 염기라서~덜 세서 좋아요.|It has no nitrogen~질소가 없어서~N이 있어야 해요.|It needs no water~물이 필요 없어서~마지막에 물로 풀어요.|너무 급하면 어떻게 되나요?|센 염기 없이 한 번만 깔끔하게 붙어요.`,
es:`Compare the aldol and Claisen reactions.|aldol과 Claisen 반응을 비교하세요.|둘 다 enolate가 C=O를 공격함을 말한다;ester에는 이탈기가 있음을 말한다;생성물의 차이를 말한다|둘 다 enolate가 다른 분자의 C=O를 공격해요. aldehyde와 ketone은 떠날 것이 없어 OH로 끝나고(aldol), ester는 OR이 떠나 C=O가 되살아나 beta-keto ester가 돼요(Claisen).`},

{t:['amine과 heterocycle','질소가 든 염기들의 세계예요','이름, 염기성, arylamine, 만들기(Gabriel, reductive amination, Hofmann·Curtius), Hofmann 제거, diazonium, heterocycle, 분석'],pic:'CCNCC',goal:'amine의 염기성을 견주고 만드는 길을 고를 수 있어요',life:'아드레날린, 카페인, 모르핀이 모두 amine이에요. 생선 비린내도 작은 amine이라 레몬(산)을 뿌리면 사라져요.',pre:[40,35],ch:'24',
k:['alkylamine 짝산 pKa 10–11, aniline 4.6','amide의 N은 염기가 아니다','1차 amine은 Gabriel이나 azide로','reductive amination: C=O + amine + NaBH4','Hofmann 제거는 덜 치환된 alkene','ArN2⁺는 Cl, Br, CN, OH, H로'],
c:[{h:'amine의 이름과 모양',e:'Naming amines',p:'N에 붙은 탄소의 수로 1차, 2차, 3차를 정해요. alcohol의 차수와 세는 곳이 달라요. 넷이 붙어 +가 되면 *quaternary ammonium salt*예요.',r:[['CH3NH2','1차, methylamine'],['(CH3)2NH','2차, dimethylamine'],['(CH3)3N','3차, trimethylamine'],['(CH3)4N⁺','4차 ammonium']],
st:`alcohol은 OH 달린 탄소를 봤어요. amine은 N에 직접 붙은 탄소를 세요. 헷갈리기 쉬워요.|CC(C)(C)N!*4::1차 amine
tert-butylamine은 탄소가 3차지만 N에 탄소가 하나라 1차 amine이에요.
N에 다른 가지가 있으면 N-을 앞에 붙여요.|CCCNC::N-methylpropylamine
N은 sp3이고 전자쌍이 네 번째 자리를 차지해요. 우산처럼 빨리 뒤집혀서 보통 거울상을 나눌 수 없어요.|CN(C)C!l*1::전자쌍 하나`,ask:['(CH3)3C–NH2는 몇 차 amine인가요?','1차','2차','3차']},
{h:'누가 더 센 염기인가',e:'Basicity of amines',p:'짝산 RNH3⁺의 pKa가 클수록 센 염기예요. *arylamine*은 전자쌍이 고리로 퍼져 약하고, amide의 N은 C=O로 퍼져 거의 염기가 아니에요.',r:[['alkylamine','10–11'],['ammonia','9.26'],['pyridine','5.25'],['aniline','4.63'],['pyrrole','0.4'],['amide','약 0']],
st:`전자쌍이 자유로울수록 H⁺를 잘 잡아요. alkyl 가지는 전자를 조금 밀어 줘서 ammonia보다 세요.
aniline의 전자쌍은 benzene 쪽으로 퍼져 있어요. 그래서 백만 배쯤 약해요.|Nc1ccccc1::퍼진 전자쌍
pyridine의 N은 sp2라 전자를 핵 가까이 붙들어요. alkylamine보다 약해요.|c1ccncc1::sp2의 N
몸속 pH에서는 alkylamine이 거의 모두 H⁺를 받은 RNH3⁺로 있어요. 약을 염산염으로 만드는 까닭도 물에 잘 녹게 하려는 거예요.`,ask:['가장 센 염기는?','ethylamine','aniline','acetamide']},
{h:'amine 만들기',e:'Synthesis of amines',p:'NH3와 R–X를 섞으면 여러 번 붙어 섞여요. *Gabriel synthesis*나 azide, N3⁻를 쓰면 1차 amine만 나와요. C=O와 amine을 NaBH4로 줄이는 것은 *reductive amination*이에요.',r:[['nitrile, amide + LiAlH4','amine'],['NO2 + Fe, H3O⁺','aniline'],['N3⁻, 그다음 LiAlH4','1차 amine'],['phthalimide','Gabriel, 1차 amine'],['C=O + RNH2 + NaBH4','reductive amination']],
st:`amine은 붙을수록 더 센 친핵체가 돼요. 그래서 R–X와 섞으면 2차, 3차, 4차까지 줄줄이 생겨요.
한 번만 붙게 하려면 N의 다른 자리를 막아 두면 돼요. *phthalimide*는 C=O 둘에 낀 N이라 한 번만 붙어요. 나중에 떼어 내면 1차 amine이에요.|O=C1NC(=O)c2ccccc12::phthalimide
*reductive amination*은 가장 쓸모 있어요. imine을 만들자마자 H⁻로 줄여요. 몸도 아미노산을 이렇게 만들어요.|CC(C)=O::acetone&&CC(C)NC::CH3NH2, NaBH4 뒤`,ask:['ketone을 amine으로 바꾸는 한 번의 방법은?','reductive amination','Friedel–Crafts','ozonolysis']},
{h:'탄소 하나를 버리는 길',e:'Hofmann and Curtius rearrangements',p:'amide에 Br2와 NaOH를 쓰는 *Hofmann rearrangement*와 acyl azide를 가열하는 *Curtius rearrangement*는 C=O를 CO2로 버리고 1차 amine을 줘요.',m:[['CC(C)(C)C(N)=O','amide'],['CC(C)(C)N','탄소가 하나 줄어듦']],
st:`지금까지는 탄소 수가 같거나 늘었어요. 이번에는 하나 줄여요.
R이 C=O에서 N으로 건너뛰어요. 중간에 *isocyanate* R–N=C=O가 생겨요.
물이 붙으면 CO2가 빠지고 RNH2가 남아요.|CC(C)(C)C(N)=O!*4::사라질 C=O
R은 떨어지지 않고 미끄러지듯 옮겨 가서 입체가 그대로예요. 3차 탄소에 NH2를 달 때 좋아요.`,ask:['Hofmann 자리옮김에서 빠져나가는 것은?','CO2','N2','H2O만']},
{h:'amine이 떠날 때, 그리고 arylamine',e:'Hofmann elimination and diazonium salts',p:'CH3I로 4차 ammonium을 만들어 Ag2O와 가열하면 *Hofmann elimination*이에요. 덜 치환된 alkene이 나와요. aniline에 HNO2를 쓰면 *diazonium salt*가 되고 N2가 떠나며 여러 기로 바뀌어요.',r:[['ArN2⁺ + CuCl, CuBr','Ar–Cl, Ar–Br'],['+ CuCN','Ar–CN'],['+ NaI','Ar–I'],['+ Cu2O, H2O','Ar–OH'],['+ H3PO2','Ar–H'],['+ phenol','azo 염료']],
st:`NH2⁻는 떠나기 싫어하지만 N(CH3)3는 기꺼이 떠나요. 그래서 CH3I를 넉넉히 써서 바꿔요.|CCC(C)[N+](C)(C)C::떠날 준비
이탈기가 커서 염기가 안쪽 H에 못 닿아요. 그래서 Zaitsev와 반대로 덜 치환된 alkene이에요.|CCC=C::주생성물
aniline은 차가운 HNO2와 만나 ArN2⁺가 돼요. N2는 세상에서 가장 좋은 이탈기예요. 구리 염을 쓰는 치환을 *Sandmeyer reaction*이라고 해요.
NH2를 H로 바꿀 수도 있어요. 자리를 정해 주는 일만 시키고 떼어 버리는 거예요.
phenol과 이으면 N=N으로 이어진 *azo compound*예요. 색이 선명해서 염료로 써요.|Oc1ccc(N=Nc2ccccc2)cc1::주황색 염료`,ask:['Hofmann 제거의 주생성물은?','덜 치환된 alkene','더 치환된 alkene','alkyne']},
{h:'질소 고리와 신호',e:'Heterocycles and spectroscopy',p:'pyrrole과 imidazole은 전자가 넉넉해 benzene보다 잘 치환되고 2번 자리로 가요. pyridine은 전자가 모자라 느려요. IR에서 1차 amine은 3350 근처에 봉우리가 둘, 2차는 하나, 3차는 없어요.',r:[['pyrrole','치환 빠름, 2번'],['pyridine','치환 느림, 3번'],['1차, 2차 amine IR','N–H 둘, 하나'],['MS','M이 홀수면 N이 홀수 개']],
st:`오각 고리 pyrrole은 다섯 원자가 전자 여섯을 나눠 가져 넉넉해요. 친전자체를 반겨요.|c1cc[nH]c1::pyrrole
*imidazole*은 N이 둘이에요. 하나는 전자쌍을 고리에 냈고 하나는 밖에 있어 염기 노릇을 해요. 아미노산 histidine에 있어요.|c1c[nH]cn1::imidazole
DNA의 염기는 *pyrimidine*과 *purine*에서 왔어요.|c1cncnc1::pyrimidine&&c1ncc2[nH]cnc2n1::purine
IR에서 3350 근처가 두 갈래면 NH2, 한 갈래면 NH예요. 분자량이 홀수면 질소를 의심하세요.`,ask:['IR 3350 근처에 봉우리가 둘이에요. 무엇인가요?','1차 amine','2차 amine','3차 amine']}],
q:`1|Which amine is the weakest base?|가장 약한 염기는 무엇일까요?|aniline~aniline|methylamine~methylamine~alkyl이 전자를 밀어 줘요.|ammonia~ammonia~aniline보다 세요.|diethylamine~다이ethylamine~센 편이에요.|전자쌍이 퍼진 것을 찾으세요.|전자쌍이 benzene으로 퍼져 H⁺를 잘 못 잡아요.
2|Which method gives only a primary amine from CH3CH2CH2Br?|CH3CH2CH2Br에서 1차 amine만 주는 방법은 무엇일까요?|Gabriel synthesis~Gabriel 합성|Excess CH3I~넉넉한 CH3I~amine을 4차로 만들어요.|One mole of NH3~NH3 1몰~여러 번 붙어 섞여요.|Friedel–Crafts~Friedel–Crafts~benzene 반응이에요.|N을 한 번만 붙게 막아야 해요.|phthalimide의 N은 한 번만 붙어요.
2|Acetone, CH3NH2 and NaBH4 give what?|acetone, CH3NH2, NaBH4는 무엇을 줄까요?|N-methylpropan-2-amine~2차 amine|propan-2-ol only~propan-2-ol만~imine이 먼저 생겨요.|N-methylacetamide~amide~산 유도체가 필요해요.|propan-2-amine~~CH3가 N에 붙어 있어야 해요.|imine을 만들고 줄여요.|C=N이 CH–NH로 줄어 2차 amine이 돼요.|CC(C)=O
4|Aniline is treated with HNO2, then CuBr. What forms?|aniline에 HNO2, 그다음 CuBr을 써요. 무엇이 생길까요?|bromobenzene~bromobenzene|phenol~phenol~Cu2O와 물일 때예요.|benzene~benzene~H3PO2일 때예요.|benzonitrile~benzonitrile~CuCN일 때예요.|구리 염의 짝이 N2 자리에 들어가요.|Sandmeyer reaction으로 Br이 들어가요.|Nc1ccccc1
4|Why does Hofmann elimination give the less substituted alkene?|Hofmann 제거는 왜 덜 치환된 alkene을 줄까요?|The leaving group is very bulky~이탈기가 아주 커서|The base is very weak~염기가 아주 약해서~OH⁻예요.|It goes through a radical~radical을 거쳐서~E2예요.|It needs light~빛이 필요해서~가열해요.|N(CH3)3의 크기를 떠올리세요.|안쪽 H가 가려져 바깥쪽 H를 떼요.
3|An amide R–CONH2 becomes R–NH2 with Br2 and NaOH. What is lost?|amide R–CONH2가 Br2와 NaOH로 R–NH2가 돼요. 무엇을 잃을까요?|The carbonyl carbon as CO2~carbonyl 탄소가 CO2로|The R group~R기~R은 N으로 옮겨 가요.|The nitrogen as N2~질소가 N2로~N은 남아요.|Only a hydrogen~수소만~탄소가 하나 줄어요.|탄소 수를 세어 보세요.|Hofmann rearrangement로 C=O가 CO2가 돼요.`,
es:`How would you make 1,3,5-tribromobenzene from aniline?|aniline에서 1,3,5-tribromobenzene을 어떻게 만들까요?|NH2가 ortho·para로 보냄을 말한다;Br2로 셋을 붙인다고 말한다;diazonium과 H3PO2로 NH2를 뗀다고 말한다|NH2는 아주 센 활성화기라 Br2를 넣으면 ortho 둘과 para에 Br이 모두 붙어요. HNO2로 diazonium을 만들고 H3PO2를 쓰면 N2가 떠나고 H가 들어와 Br 셋만 남아요.`},
];
