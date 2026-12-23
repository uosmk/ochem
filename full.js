'use strict';
// 17~32번 주제. 한 주제: t 이름·한 줄·범위, pic, goal, life, pre, k 요약 넷, c 카드(st 계단, ask 확인 문제), q 개념 문제, es 서술형
// q 한 줄: 카드|질문|번역|정답~번역|오답~번역~이유 ×3|힌트|풀이|그림
const FULL=[
// ───────── 5부 ─────────
{t:['반응과 에너지','반응이 왜, 얼마나 빨리 일어나는지 봐요','첨가·제거·치환·자리옮김, 발열·에너지 방출, 결합 해리 에너지, 에너지 그림, 전이 상태, 중간체, 속도 결정 단계'],pic:'@en:2',goal:'에너지 그림에서 전이 상태와 중간체를 가리킬 수 있어요',life:'자동차의 촉매 변환기는 언덕을 낮추는 일을 해요. 해로운 기체가 낮은 온도에서도 빨리 바뀌어요.',pre:[12],
k:['첨가, 제거, 치환, 자리옮김 넷뿐','ΔG가 −면 생성물 쪽이 유리','언덕 꼭대기는 전이 상태, 높이는 활성화 에너지','골짜기는 중간체, 가장 높은 언덕이 속도를 정한다'],
c:[{h:'반응은 네 종류',e:'Kinds of reactions',p:'유기 반응은 원자가 들고나는 모습에 따라 넷으로 나눠요. *addition*(첨가), *elimination*(제거), *substitution*(치환), *rearrangement*(자리옮김)이에요.',r:[['addition','A + B → C'],['elimination','A → B + C'],['substitution','서로 하나씩 바꿈'],['rearrangement','안에서 자리만 바꿈']],
st:`앞에서 배운 반응들을 한자리에 모아 볼게요. 종류는 넷뿐이에요.
둘이 하나로 합쳐지면 *addition*(첨가)이에요. alkene에 HBr이 붙는 것이 그래요.|C=C::앞&&CCBr::HBr이 붙은 뒤
하나에서 둘이 떨어져 나오면 *elimination*(제거)이에요. 첨가를 거꾸로 돌린 모습이에요.|CCBr::앞&&C=C::HBr이 빠진 뒤
자리를 하나씩 맞바꾸면 *substitution*(치환)이에요. 붙는 것도 하나, 떠나는 것도 하나예요.|CCBr::앞&&CCO::OH로 바뀐 뒤`,ask:['이중결합이 사라지고 두 원자가 새로 붙었어요. 무슨 반응인가요?','addition','elimination','substitution']},
{h:'내려가는 반응, 올라가는 반응',e:'Energy change',p:'생성물의 에너지가 더 낮으면 ΔG가 −이고, 생성물 쪽이 유리해요. 이런 반응을 *exergonic*(에너지 방출), 반대를 *endergonic*(에너지 흡수)이라고 해요.',r:[['ΔG < 0','생성물이 많다'],['ΔG > 0','출발 물질이 많다'],['ΔH < 0','열이 나온다']],
st:`공은 높은 곳에서 낮은 곳으로 굴러요. 분자도 에너지가 낮은 쪽이 편해요.|@en:1::왼쪽이 출발, 오른쪽이 도착
출발과 도착의 높이 차이를 *free energy change*(자유 에너지 변화), ΔG라고 써요. 도착이 더 낮으면 −예요.
결합을 끊으려면 에너지를 넣어야 하고, 결합이 생기면 에너지가 나와요. 결합 하나를 끊는 값이 *bond dissociation energy*(결합 해리 에너지)예요.
넣은 값에서 나온 값을 빼면 ΔH예요. 약한 결합을 끊고 강한 결합을 만들면 열이 나와요.`,ask:['끊을 때 440, 만들 때 570 kJ/mol이에요. 이 반응은?','열이 나온다','열을 빨아들인다','변화가 없다']},
{h:'넘어야 할 언덕',e:'Transition state',p:'반응하려면 언덕을 넘어야 해요. 꼭대기의 순간 모습이 *transition state*(전이 상태)이고, 출발점에서 꼭대기까지의 높이가 *activation energy*(활성화 에너지)예요.',m:[['@en:1','한 단계 반응']],
st:`도착이 더 낮아도 바로 굴러가지 않아요. 사이에 언덕이 하나 있어요.|@en:1::TS가 언덕 꼭대기
꼭대기에서는 옛 결합이 반쯤 끊기고 새 결합이 반쯤 생겨요. 이 순간이 *transition state*(전이 상태)예요. 너무 짧아서 병에 담을 수 없어요.
출발점에서 꼭대기까지의 높이가 *activation energy*(활성화 에너지)예요. 언덕이 낮을수록 빨리 넘어요.
*catalyst*(촉매)는 더 낮은 언덕을 만들어 줘요. 출발과 도착의 높이는 그대로예요.`,ask:['촉매가 바꾸는 것은?','언덕의 높이','도착의 높이','ΔG의 값']},
{h:'언덕 사이의 골짜기',e:'Intermediate',p:'두 단계 반응은 언덕이 둘이에요. 사이 골짜기에 잠깐 머무는 분자가 *intermediate*(중간체)예요. 가장 느린 단계를 *rate-determining step*(속도 결정 단계)이라고 해요.',m:[['@en:2','두 단계 반응']],
st:`SN1과 E1은 두 단계였어요. 그림으로 그리면 언덕이 두 개예요.|@en:2::언덕 둘, 골짜기 하나
두 언덕 사이 골짜기에 carbocation이 잠깐 머물러요. 이렇게 길 중간에 생겼다 사라지는 분자가 *intermediate*(중간체)예요.
전이 상태는 꼭대기, 중간체는 골짜기예요. 골짜기에는 진짜 분자가 있어서 짧게나마 존재해요.
전체 속도는 가장 넘기 힘든 언덕이 정해요. 길이 좁아지는 곳에서 차가 막히는 것과 같아요. 그 단계가 *rate-determining step*(속도 결정 단계)이에요.
높은 언덕의 꼭대기는 가까운 쪽 분자를 닮아요. 그래서 안정한 carbocation이 생길수록 그 앞의 언덕도 낮아요. 이것이 *Hammond postulate*예요.`,ask:['골짜기에 있는 것은?','intermediate','transition state','catalyst']}],
q:`2|What is at the top of the hill in an energy diagram?|에너지 그림에서 언덕 꼭대기에는 무엇이 있을까요?|A transition state~전이 상태|An intermediate~중간체~중간체는 골짜기에 있어요.|A catalyst~촉매~촉매는 언덕을 낮춰 줘요.|A product~생성물~생성물은 오른쪽 끝이에요.|꼭대기와 골짜기를 나눠 보세요.|꼭대기는 transition state(전이 상태)예요.|@en:1
3|Which one can exist for a short time in a valley?|골짜기에서 잠깐 존재할 수 있는 것은 무엇일까요?|An intermediate~중간체|A transition state~전이 상태~꼭대기라서 머물 수 없어요.|Activation energy~활성화 에너지~물질이 아니라 높이예요.|The rate law~속도식~식이에요.|SN1의 carbocation을 떠올리세요.|두 언덕 사이 골짜기의 분자가 intermediate(중간체)예요.|@en:2
2|A catalyst makes a reaction faster. What does it change?|촉매는 반응을 빠르게 해요. 무엇을 바꿀까요?|The activation energy~활성화 에너지|The energy of the product~생성물의 에너지~도착 높이는 그대로예요.|The sign of ΔG~ΔG의 부호~출발과 도착은 안 바뀌어요.|The formula of the product~생성물의 식~같은 물질이 생겨요.|언덕과 도착점 중 무엇일까요?|더 낮은 언덕으로 가는 길을 만들어요.
1|ΔG of a reaction is negative. What does this mean?|반응의 ΔG가 음수예요. 무슨 뜻일까요?|Products are favored~생성물이 유리함|The reaction is always fast~언제나 빠름~빠르기는 언덕 높이가 정해요.|Reactants are favored~출발 물질이 유리함~ΔG가 +일 때예요.|A catalyst is needed~촉매가 필요함~부호와는 별개예요.|높이 차이와 빠르기는 다른 이야기예요.|도착이 더 낮아서 생성물이 많아요. 속도는 따로 봐요.
0|CH3Br + OH- gives CH3OH + Br-. What kind of reaction is this?|CH3Br + OH-가 CH3OH + Br-가 돼요. 무슨 종류의 반응일까요?|Substitution~치환|Addition~첨가~첨가라면 하나로 합쳐져야 해요.|Elimination~제거~이중결합이 생기지 않았어요.|Rearrangement~자리옮김~다른 분자와 맞바꿨어요.|무엇이 들어오고 무엇이 나갔나요?|OH가 들어오고 Br이 나가서 substitution(치환)이에요.
3|Which step controls the rate of a two-step reaction?|두 단계 반응의 속도는 어느 단계가 정할까요?|The slow step~느린 단계|The fast step~빠른 단계~빠른 단계는 기다리게 하지 않아요.|The last step always~언제나 마지막 단계~순서가 아니라 빠르기예요.|Both steps equally~두 단계가 똑같이~가장 높은 언덕이 정해요.|길이 막히는 곳을 떠올리세요.|가장 느린 단계가 rate-determining step(속도 결정 단계)이에요.
1|Breaking a bond does what with energy?|결합을 끊을 때 에너지는 어떻게 될까요?|It needs energy~에너지가 필요함|It releases energy~에너지를 내놓음~결합이 생길 때의 일이에요.|It changes no energy~변화가 없음~손을 떼려면 힘이 들어요.|It makes a catalyst~촉매를 만듦~관계가 없어요.|손을 억지로 떼는 모습을 떠올리세요.|끊을 때는 넣고, 만들 때는 나와요.`,
es:`Why can a reaction with negative ΔG still be slow?|ΔG가 음수인 반응이 왜 느릴 수도 있을까요?|ΔG가 높이 차이임을 말한다;속도는 활성화 에너지가 정함을 말한다;예시나 촉매를 든다|ΔG는 출발과 도착의 높이 차이일 뿐이에요. 빠르기는 활성화 에너지, 곧 언덕 높이가 정해요. 휘발유는 타는 것이 유리하지만 불꽃이 언덕을 넘겨 줄 때까지 그대로 있어요.`},

{t:['고리와 의자형','고리가 왜 불편한지, 가지 둘은 어디에 있는지 봐요','각무리·비틀림 무리, 고리 크기와 안정성, cis-trans 고리, 이치환 cyclohexane의 축·적도'],pic:'CC1CCCCC1C',goal:'가지가 둘 달린 고리에서 더 안정한 의자형을 고를 수 있어요',life:'설탕과 포도당의 고리도 의자형이에요. 포도당은 큰 가지가 모두 equatorial에 놓일 수 있어 자연에 가장 흔해요.',pre:[10],
k:['3원자 고리가 가장 불편, 6원자 고리가 가장 편함','같은 면이면 cis, 다른 면이면 trans','1,2와 1,4는 trans가, 1,3은 cis가 둘 다 equatorial','둘 다 못 놓으면 큰 가지를 equatorial에'],
c:[{h:'작은 고리는 불편하다',e:'Ring strain',p:'sp3 탄소는 109.5°를 좋아해요. 억지로 좁히면 생기는 불편이 *angle strain*(각무리)이에요. 여기에 비틀림까지 더한 전체 불편을 *ring strain*(고리 무리)이라고 해요.',r:[['cyclopropane','60°, 가장 불편'],['cyclobutane','약 90°, 불편'],['cyclopentane','거의 편함'],['cyclohexane','무리 없음']],
st:`탄소는 네 손을 109.5°로 벌리고 싶어 해요. 그런데 삼각형 고리는 각이 60°예요.|~C1CC1::cyclopropane
억지로 좁힌 각 때문에 생기는 불편이 *angle strain*(각무리)이에요. 굽은 활처럼 언제든 튀어 나갈 힘을 품고 있어요.
사각형은 약 90°라 조금 낫고, 오각형은 거의 편해요.|~C1CCC1::cyclobutane&&~C1CCCC1::cyclopentane
육각형은 의자 모양으로 접으면 각도도 맞고 H끼리 겹치지도 않아요. 그래서 무리가 없어요.|@chair::cyclohexane`,ask:['가장 불편한 고리는?','cyclopropane','cyclopentane','cyclohexane']},
{h:'고리의 같은 면, 다른 면',e:'Cis and trans rings',p:'고리는 빙글 돌 수 없어서 위와 아래가 정해져요. 두 가지가 같은 면이면 *cis*, 다른 면이면 *trans*예요. 쐐기와 점선으로 구별해요.',m:[['C[C@H]1CC[C@@H](C)C1','cis'],['C[C@H]1CC[C@H](C)C1','trans']],
st:`고리를 쟁반이라고 생각해 보세요. 쟁반에는 윗면과 아랫면이 있어요.
두 가지가 모두 윗면에 있으면 같은 편이에요. 이것이 cis예요.|C[C@H]1CC[C@@H](C)C1::둘 다 같은 면
하나는 위, 하나는 아래면 trans예요. 고리는 돌아갈 수 없으니 둘은 서로 다른 분자예요.|C[C@H]1CC[C@H](C)C1::서로 다른 면
쐐기는 위, 점선은 아래라고 읽으면 돼요. 둘 다 쐐기여도, 둘 다 점선이어도 cis예요.`,ask:['하나는 쐐기, 하나는 점선이에요. 이 고리는?','trans','cis','둘 다 아님']},
{h:'위아래와 축·적도는 다른 말',e:'Up, down, axial, equatorial',p:'의자형의 각 탄소는 위쪽 자리와 아래쪽 자리를 하나씩 가져요. 둘 중 하나가 axial, 나머지가 equatorial이고, 이웃 탄소로 가면 짝이 서로 바뀌어요.',r:[['1번 위','axial'],['2번 위','equatorial'],['3번 위','axial'],['4번 위','equatorial']],
st:`헷갈리기 쉬운 곳이에요. axial이라고 늘 위가 아니에요.|@chair::축은 위로도 아래로도 서요
axial은 한 칸마다 위, 아래, 위, 아래로 번갈아 서요. 그래서 1번이 위로 섰다면 2번은 아래로 서요.
1번의 윗자리가 axial이면, 2번의 윗자리는 equatorial이에요. 한 칸 갈 때마다 짝이 바뀌어요.
그래서 cis인지 trans인지 알면 자리를 계산할 수 있어요. 칸 수가 홀수면 바뀌고, 짝수면 그대로예요.`,ask:['1번의 위가 axial이에요. 3번의 위는?','axial','equatorial','정할 수 없다']},
{h:'가지 둘의 가장 편한 자리',e:'Disubstituted cyclohexane',p:'가지가 둘이면 둘 다 equatorial인 의자형이 가장 편해요. 그것이 안 되는 짝이면 더 큰 가지를 equatorial에 놓아요. axial 가지는 *1,3-diaxial interaction*(1,3-이축 부딪힘)을 겪어요.',r:[['trans-1,2','둘 다 equatorial 가능'],['cis-1,3','둘 다 equatorial 가능'],['trans-1,4','둘 다 equatorial 가능'],['나머지 셋','하나는 axial']],
st:`1번과 2번에 같은 면으로 둘이 붙었다고 해 봐요. cis-1,2예요.|CC1CCCCC1C!*1,6::1번과 2번 탄소
윗자리끼리인데 한 칸 차이라 하나는 axial, 하나는 equatorial이에요. 뒤집어도 똑같이 하나씩이에요.
trans-1,2는 달라요. 둘 다 equatorial이 될 수 있어요. 그래서 cis보다 안정해요.
1,3은 두 칸 차이라 거꾸로예요. 같은 면인 cis가 둘 다 equatorial이 돼요. 1,4는 세 칸이라 다시 trans예요.
둘 다 equatorial이 안 되면 덩치를 보세요. tert-butyl처럼 큰 가지가 넓은 자리를 차지해요.`,ask:['둘 다 equatorial이 될 수 있는 것은?','trans-1,2','cis-1,2','trans-1,3']}],
q:`0|Which ring has the most ring strain?|고리 무리가 가장 큰 고리는 무엇일까요?|Cyclopropane~cyclopropane|Cyclopentane~cyclopentane~거의 편한 고리예요.|Cyclohexane~cyclohexane~의자형이면 무리가 없어요.|All are the same~모두 같음~크기에 따라 달라요.|109.5°에서 가장 먼 각을 찾으세요.|60°는 109.5°에서 가장 멀어요.
1|Both methyl groups of a ring are on wedges. Is it cis or trans?|고리의 두 methyl이 모두 굵은 쐐기예요. cis일까요, trans일까요?|cis|trans~~서로 다른 면이어야 해요.|Both~둘 다~하나로 정해져요.|Neither~둘 다 아님~고리도 cis, trans로 나눠요.|같은 면인지 보세요.|둘 다 위쪽이니 같은 면, cis예요.
2|C1 has an axial group pointing up. Where does axial point on C2?|1번 탄소의 축 방향 가지가 위를 향해요. 2번 탄소의 축 방향은 어디를 향할까요?|Down~아래|Up~위~한 칸마다 번갈아요.|To the side~옆~옆은 equatorial이에요.|It has no axial position~축 방향이 없음~모든 탄소에 하나씩 있어요.|이웃 탄소끼리는 번갈아 서요.|axial은 한 칸마다 위아래가 바뀌어요.
3|Which isomer can put both methyl groups equatorial?|두 methyl을 모두 적도 방향에 놓을 수 있는 이성질체는 무엇일까요?|trans-1,2-dimethyl|cis-1,2-dimethyl~~하나는 꼭 axial이에요.|trans-1,3-dimethyl~~두 칸 차이라 하나는 axial이에요.|cis-1,4-dimethyl~~세 칸 차이라 하나는 axial이에요.|칸 수가 홀수면 trans를 고르세요.|한 칸 차이인 trans-1,2는 둘 다 equatorial이 돼요.
3|A ring has one tert-butyl and one methyl, and only one can be equatorial. Which one is it?|고리에 tert-butyl과 methyl이 있고 하나만 적도 방향에 놓여요. 어느 쪽일까요?|tert-butyl|methyl~~작은 쪽이 axial을 참아요.|It is random~아무거나~덩치 차이가 커요.|Neither can~둘 다 안 됨~하나는 놓일 수 있어요.|누가 더 큰가요?|큰 tert-butyl이 넓은 equatorial에 놓여요.
0|Why is cyclohexane free of ring strain?|cyclohexane은 왜 고리 무리가 없을까요?|It folds into a chair~의자형으로 접혀서|It is flat~평평해서~평평하면 120°라 불편해요.|It has double bonds~이중결합이 있어서~모두 단일결합이에요.|It has few hydrogens~수소가 적어서~H는 12개예요.|평평하지 않다는 것이 핵심이에요.|의자형이면 각도는 거의 109.5°이고 모두 엇갈려요.
1|Are cis- and trans-1,2-dimethylcyclohexane the same compound?|cis와 trans-1,2-dimethylcyclohexane은 같은 화합물일까요?|No, they are stereoisomers~아니요, 입체 이성질체|Yes, by ring flip~네, 고리 뒤집기로~뒤집어도 위는 위예요.|Yes, by rotation~네, 돌려서~고리 결합은 다 돌 수 없어요.|No, formulas differ~아니요, 식이 달라서~분자식은 같아요.|결합을 끊어야 바뀔까요?|이어진 순서는 같고 방향만 다른 stereoisomer(입체 이성질체)예요.`,
es:`Why is trans-1,4-dimethylcyclohexane more stable than the cis isomer?|trans-1,4-dimethylcyclohexane은 왜 cis보다 안정할까요?|trans는 둘 다 equatorial이 될 수 있음을 말한다;cis는 하나가 axial임을 말한다;1,3-diaxial 부딪힘을 말한다|trans-1,4는 두 methyl이 모두 equatorial에 놓일 수 있어요. cis는 어떤 의자형이든 하나가 axial이라 같은 쪽 axial H와 1,3-diaxial로 부딪혀 에너지가 높아요.`},

{t:['meso와 광학 활성','거울상이 같은 분자와 빛의 회전을 봐요','광학 활성, 고유 광회전도, racemic mixture, meso 화합물, 부분입체 이성질체의 성질, 분리'],pic:'C[C@H](O)[C@H](O)C',goal:'meso 화합물을 찾고 빛을 돌리는지 말할 수 있어요',life:'파스퇴르는 포도주에서 나온 결정을 핀셋으로 하나하나 골라 두 거울상을 나눴어요. 입체화학의 시작이에요.',pre:[11],
k:['chiral 분자는 편광을 돌린다','1:1 racemic mixture는 돌리지 않는다','안에 거울면이 있으면 meso, achiral','거울상은 성질이 같고 부분입체는 다르다'],
c:[{h:'빛을 돌리는 분자',e:'Optical activity',p:'chiral 분자는 *plane-polarized light*(평면 편광)의 방향을 돌려요. 이런 성질이 *optical activity*(광학 활성)예요. 거울상끼리는 같은 크기로 반대 방향이에요.',r:[['(+)','오른쪽, 시계 방향'],['(−)','왼쪽, 반시계 방향'],['R, S','방향과 관계없음']],
st:`보통 빛은 사방으로 떨려요. 특별한 막을 지나면 한 방향으로만 떨리는데, 이것이 *plane-polarized light*(평면 편광)예요.
chiral 분자가 담긴 용액을 지나면 떨리는 방향이 조금 돌아가요. 오른쪽이면 (+), 왼쪽이면 (−)라고 적어요.
거울상은 똑같은 각도만큼 반대로 돌려요. 하나가 +13°면 다른 하나는 −13°예요.
R과 S는 이름 규칙이고, (+)와 (−)는 재 본 값이에요. R이라고 꼭 (+)는 아니에요.`,ask:['R인 분자가 +10°로 돌려요. S는?','−10°','+10°','0°']},
{h:'반반 섞으면 0',e:'Racemic mixture',p:'두 거울상이 1:1로 섞인 것이 *racemic mixture*예요. 서로 지워서 빛을 돌리지 않아요. 한쪽이 더 많은 정도는 *enantiomeric excess*(거울상 초과량)로 나타내요.',r:[['50 : 50','0%, 돌리지 않음'],['75 : 25','50%'],['100 : 0','100%']],
st:`한쪽은 오른쪽으로, 다른 쪽은 왼쪽으로 똑같이 돌려요. 같은 수로 섞으면 합이 0이에요.
이것이 *racemic mixture*예요. SN1에서 거의 이런 섞임이 나왔어요.
한쪽이 75%, 다른 쪽이 25%라면 25%끼리는 서로 지워져요. 남은 50%만 빛을 돌려요. 이 50%가 *enantiomeric excess*(거울상 초과량)예요.
그래서 빛을 얼마나 돌리는지 재면 순수한 정도를 알 수 있어요.`,ask:['90 : 10으로 섞였어요. 초과량은?','80%','90%','10%']},
{h:'중심이 있는데 chiral이 아니다',e:'Meso compound',p:'chiral center가 있어도 분자 안에 *plane of symmetry*(대칭면)가 있으면 거울상과 겹쳐요. 이런 분자가 *meso compound*고 빛을 돌리지 않아요.',m:[['C[C@H](O)[C@H](O)C','가운데가 거울면']],
st:`중심이 둘이고 양쪽에 붙은 것이 똑같은 분자를 봐요. 왼쪽 절반과 오른쪽 절반이 닮았어요.|CC(O)C(O)C!*1,3::중심 둘, 붙은 것이 같음
한쪽이 R, 다른 쪽이 S면 가운데를 접었을 때 딱 겹쳐요. 접는 자리가 *plane of symmetry*(대칭면)예요.
왼쪽이 오른쪽으로 돌리는 만큼 오른쪽이 왼쪽으로 돌려요. 한 분자 안에서 지워지는 거예요. 이것이 *meso compound*예요.
그래서 이 분자의 입체 이성질체는 4개가 아니라 3개예요. R,R과 S,S, 그리고 meso 하나예요.`,ask:['붙은 것이 같은 두 중심이 R, S예요. 이 분자는?','meso, achiral','chiral','racemic mixture']},
{h:'나눌 수 있는 것과 없는 것',e:'Separation',p:'거울상끼리는 끓는점과 녹는점이 같아 보통 방법으로 못 나눠요. *diastereomer*(부분입체 이성질체)는 성질이 달라 나눌 수 있어요. chiral 시약을 붙여 diastereomer로 바꿔 나누는 일이 *resolution*(분할)이에요.',r:[['enantiomer','성질이 같다'],['diastereomer','성질이 다르다'],['resolution','잠시 다르게 바꿔 나눔']],
st:`왼쪽 장갑과 오른쪽 장갑은 무게도 크기도 같아요. 저울로는 못 나눠요. 거울상 분자도 그래요.
그런데 오른손에 끼워 보면 바로 알아요. 오른손은 그 자체로 한쪽 방향이니까요.
화학자는 한쪽 거울상만 있는 시약을 손처럼 써요. 붙이고 나면 R,R과 S,R이 되어 거울상이 아니에요. 성질이 달라서 나뉘어요.
나눈 뒤 붙였던 것을 떼면 끝이에요. 이것이 *resolution*(분할)이에요.`,ask:['끓는점 차이로 나눌 수 있는 것은?','diastereomer','enantiomer','racemic mixture']}],
q:`0|(R)-X rotates light by +20°. What does (S)-X do under the same conditions?|(R)-X는 빛을 +20° 돌려요. 같은 조건에서 (S)-X는 어떨까요?|−20°~−20°|+20°~+20°~거울상은 반대로 돌려요.|0°~~섞지 않았으니 돌려요.|+40°~+40°~크기는 같아요.|크기는 같고 방향만 달라요.|enantiomer(거울상)는 같은 크기로 반대 방향이에요.
1|Why does a racemic mixture not rotate light?|racemic mixture는 왜 빛을 돌리지 않을까요?|The two rotations cancel~두 회전이 지워져서|It has no chiral molecule~chiral 분자가 없어서~분자는 모두 chiral이에요.|It is meso~meso라서~meso는 한 분자예요.|It absorbs light~빛을 빨아들여서~방향의 문제예요.|오른쪽과 왼쪽이 같은 수라면?|(+)와 (−)가 1:1이라 합이 0이에요.
1|A sample is 80% R and 20% S. What is the enantiomeric excess?|시료가 R 80%, S 20%예요. 거울상 초과량은 얼마일까요?|60%|80%~~20%는 서로 지워져요.|20%~~S의 양이에요.|40%~~80에서 20을 빼 보세요.|많은 쪽에서 적은 쪽을 빼세요.|80 − 20 = 60%예요.
2|What makes a compound meso?|meso 화합물은 무엇 때문에 meso일까요?|A plane of symmetry inside~안에 있는 대칭면|No chiral centers at all~chiral center가 없음~중심은 있어요.|Two R centers~R 중심 둘~R과 S로 짝을 이뤄요.|A charge on carbon~탄소의 전하~전하와 상관없어요.|가운데를 접어 보세요.|중심이 있어도 대칭면이 있으면 거울상과 겹쳐요.|C[C@H](O)[C@H](O)C
2|How many stereoisomers does butane-2,3-diol have?|butane-2,3-diol의 입체 이성질체는 몇 개일까요?|3|4~~R,S와 S,R이 같은 분자예요.|2~~R,R과 S,S 말고 하나 더 있어요.|1~~중심이 둘이에요.|최대 4개에서 겹치는 것을 빼세요.|R,R과 S,S, meso까지 3개예요.|CC(O)C(O)C
3|Which pair has different boiling points?|끓는점이 다른 짝은 무엇일까요?|R,R and R,S~R,R과 R,S|R and S~R과 S~거울상끼리는 같아요.|R,R and S,S~R,R과 S,S~모두 반대라 거울상이에요.|R,S,R and S,R,S~R,S,R과 S,R,S~모두 반대라 거울상이에요.|거울상이 아닌 짝을 찾으세요.|하나만 달라서 diastereomer(부분입체 이성질체)예요.
3|What is resolution in stereochemistry?|입체화학에서 분할은 무엇일까요?|Separating two enantiomers~두 거울상을 나누는 일|Mixing two enantiomers~두 거울상을 섞는 일~섞으면 racemic이 돼요.|Breaking a C–C bond~C–C 결합을 끊는 일~뼈대는 그대로예요.|Naming R and S~R과 S를 정하는 일~그것은 이름 규칙이에요.|나눈다는 뜻이에요.|diastereomer로 바꿔 나눈 뒤 되돌려요.`,
es:`Explain why a meso compound has chiral centers but is not chiral.|meso 화합물은 chiral center가 있는데 왜 chiral이 아닌지 설명하세요.|대칭면을 말한다;거울상과 겹침을 말한다;회전이 분자 안에서 지워짐을 말한다|한쪽 중심이 R, 다른 쪽이 S이고 붙은 것이 같아 가운데에 대칭면이 있어요. 그래서 거울상과 겹치고, 두 중심의 회전이 한 분자 안에서 지워져 빛을 돌리지 않아요.`},

{t:['E/Z와 alkene의 안정성','이중결합의 이름과 편한 정도를 따져요','불포화도, E/Z 명명, alkene 안정성, 수소화열, 치환이 많을수록 안정'],pic:'C/C=C/C',goal:'분자식에서 고리와 π 결합 수를 알고 E/Z를 정할 수 있어요',life:'식용유의 불포화 지방은 대부분 cis(Z)예요. 꺾인 모양이라 잘 쌓이지 않아서 냉장고에서도 액체예요.',pre:[3,11],
k:['불포화도 = (2C+2−H)/2, halogen은 H로, N은 H 하나 뺌','높은 순위끼리 같은 쪽 Z, 반대쪽 E','탄소가 많이 붙은 alkene이 안정','trans가 cis보다 안정, 수소화열이 작을수록 안정'],
c:[{h:'모자란 수소 세기',e:'Degree of unsaturation',p:'고리 하나나 pi 결합 하나마다 수소가 2개씩 줄어요. 모자란 수소의 절반이 *degree of unsaturation*(불포화도)이에요.',r:[['기준','C n개면 H는 2n+2'],['halogen','H로 센다'],['산소','무시한다'],['질소','H에서 하나 뺀다']],
st:`고리 없이 단일결합만 있으면 탄소 n개에 수소는 2n+2개였어요. 이것이 가득 찬 상태예요.|+CCC!H::C3H8, 가득 참
이중결합이 하나 생기면 수소가 2개 줄어요. 고리로 이어도 양 끝이 손을 잡으니 2개 줄어요.|CC=C::C3H6&&~C1CC1::이것도 C3H6
그래서 모자란 수소를 2로 나누면 고리와 π 결합이 모두 몇 개인지 나와요. 이 수가 *degree of unsaturation*(불포화도)이에요.
C6H6을 해 볼게요. 가득 차면 14개인데 6개뿐이에요. 8개가 모자라니 4예요. benzene은 고리 1, π 3이에요.|c1ccccc1::고리 1 + π 3`,ask:['C5H8의 불포화도는?','2','1','4']},
{h:'cis로는 부족할 때',e:'E and Z',p:'가지가 셋, 넷이면 cis와 trans로 정할 수 없어요. 각 탄소에서 CIP 순위가 높은 쪽을 골라, 둘이 같은 쪽이면 *Z*, 반대쪽이면 *E*예요.',m:[['C/C(Cl)=C(/C)Br','Cl과 Br을 견줌, E']],
st:`가지가 모두 다르면 누구와 누구를 비교해야 할지 몰라요. 그래서 R/S 때 쓴 순위를 다시 가져와요.
왼쪽 탄소에서 순위가 높은 쪽을 하나 골라요. 오른쪽 탄소에서도 하나 골라요. 원자 번호가 클수록 높아요.
고른 둘이 같은 쪽이면 *Z*, 반대쪽이면 *E*예요. 독일어 zusammen(함께)과 entgegen(반대)의 첫 글자예요.
가장 흔한 실수는 왼쪽끼리 오른쪽끼리 비교하지 않고 섞는 거예요. 반드시 탄소 하나 안에서 먼저 골라요.`,ask:['순위 높은 둘이 같은 쪽에 있어요. 이름은?','Z','E','R']},
{h:'많이 붙을수록 편하다',e:'Alkene stability',p:'이중결합 탄소에 다른 탄소가 많이 붙을수록 안정해요. 옆의 C–H 결합이 *hyperconjugation*(초공액)으로 도와주기 때문이에요.',r:[['안정','tetrasubstituted'],['','trisubstituted'],['','disubstituted, trans > cis'],['불안정','monosubstituted']],
st:`Zaitsev 규칙에서 탄소가 많이 붙은 alkene이 주로 생긴다고 했어요. 이제 그 이유를 봐요.|CC=C(C)C!*1,2::탄소 3개가 붙음
이웃 탄소의 C–H 결합 전자가 π 결합 쪽으로 살짝 번져 도와줘요. 이웃이 많을수록 도움이 커요.
같은 개수라면 모양을 봐요. cis는 큰 가지 둘이 같은 쪽이라 부딪혀요. 그래서 trans가 더 편해요.|C/C=C/C::trans, 편함&&C/C=C\\C::cis, 부딪힘`,ask:['가장 안정한 alkene은?','탄소 4개가 붙은 것','탄소 2개가 붙은 것','탄소 1개가 붙은 것']},
{h:'안정한지 재는 방법',e:'Heat of hydrogenation',p:'alkene에 H2를 붙이면 열이 나와요. 이 열이 *heat of hydrogenation*(수소화열)이에요. 열이 적게 나올수록 처음부터 안정했다는 뜻이에요.',r:[['but-1-ene','약 126 kJ/mol'],['cis-but-2-ene','약 119 kJ/mol'],['trans-but-2-ene','약 115 kJ/mol']],
st:`세 alkene에 H2를 붙이면 모두 같은 butane이 돼요. 도착점이 같아요.|C=CCC::but-1-ene&&CCCC::모두 butane
도착이 같으니 나온 열이 많을수록 출발점이 높았다는 뜻이에요. 높은 곳에 있었다면 불안정했던 거예요.
재 보면 but-1-ene이 가장 많고, trans-but-2-ene이 가장 적어요. 그래서 trans-but-2-ene이 가장 안정해요.`,ask:['수소화열이 가장 작은 alkene은?','가장 안정하다','가장 불안정하다','알 수 없다']}],
q:`0|What is the degree of unsaturation of C6H6?|C6H6의 불포화도는 얼마일까요?|4|3~~π 3개에 고리 1개를 더해야 해요.|8~~모자란 수소를 2로 나눠요.|6~~탄소 수가 아니에요.|가득 차면 H가 14개예요.|(14 − 6) ÷ 2 = 4예요.
0|C4H8 has one degree of unsaturation. What can it be?|C4H8의 불포화도는 1이에요. 무엇일 수 있을까요?|A ring or a double bond~고리 하나 또는 이중결합 하나|A triple bond~삼중결합~삼중결합은 2예요.|Two double bonds~이중결합 둘~2가 돼요.|Only single bonds in a chain~단일결합뿐인 사슬~그러면 0이에요.|1을 만드는 방법은 둘이에요.|고리 하나나 π 결합 하나가 1이에요.
1|The two high-priority groups are on opposite sides. What is the label?|순위가 높은 두 가지가 서로 반대쪽에 있어요. 이름표는 무엇일까요?|E|Z~~Z는 같은 쪽이에요.|R~~chiral center의 이름이에요.|S~~chiral center의 이름이에요.|독일어 entgegen(반대)을 떠올리세요.|반대쪽이면 E예요.
1|On one alkene carbon there are CH3 and Br. Which has higher priority?|이중결합의 한 탄소에 CH3와 Br이 있어요. 순위가 높은 것은 무엇일까요?|Br|CH3~~탄소는 6번, Br은 35번이에요.|They are equal~같음~원자 번호가 달라요.|The one on the left~왼쪽에 있는 것~자리와 상관없어요.|원자 번호를 보세요.|원자 번호가 큰 Br이 높아요.
2|Which alkene is the most stable?|가장 안정한 alkene은 무엇일까요?|2-methylbut-2-ene|but-1-ene~~탄소가 하나만 붙었어요.|propene~~탄소가 하나만 붙었어요.|ethene~~붙은 탄소가 없어요.|이중결합에 붙은 탄소를 세세요.|탄소 3개가 붙어 가장 안정해요.
2|Why is trans-but-2-ene more stable than cis-but-2-ene?|trans-but-2-ene은 왜 cis보다 안정할까요?|The methyls are far apart~methyl끼리 멀어서|It has more carbons~탄소가 더 많아서~탄소 수는 같아요.|It has no pi bond~π 결합이 없어서~둘 다 하나 있어요.|It is charged~전하가 있어서~둘 다 중성이에요.|큰 가지끼리의 거리를 보세요.|반대쪽이라 steric strain(입체 무리)이 없어요.|C/C=C/C
3|Three alkenes give butane with H2. The one that releases the least heat is...|세 alkene이 H2와 만나 butane이 돼요. 열을 가장 적게 내는 것은?|The most stable one~가장 안정한 것|The least stable one~가장 불안정한 것~높은 곳에서 떨어지면 열이 많아요.|The heaviest one~가장 무거운 것~무게는 모두 같아요.|The one with a ring~고리가 있는 것~고리와 상관없어요.|도착점이 같다는 점을 쓰세요.|출발점이 낮을수록 열이 적게 나와요.`,
es:`How does heat of hydrogenation tell us which alkene is more stable?|수소화열로 어느 alkene이 더 안정한지 어떻게 알 수 있을까요?|같은 생성물을 말한다;열의 양과 출발 에너지를 잇는다;예시를 든다|세 butene은 모두 같은 butane이 되어 도착 높이가 같아요. 열이 적게 나올수록 출발 높이가 낮았다는 뜻이라, 115로 가장 적은 trans-but-2-ene이 가장 안정해요.`},

// ───────── 6부 ─────────
{t:['alkene에 물 붙이기','alcohol을 만드는 세 가지 길을 견주어요','산 촉매 수화, oxymercuration, 수소화붕소-산화, halohydrin, 위치 선택성과 자리옮김'],pic:'CC(C)(O)C',goal:'같은 alkene에서 원하는 자리에 OH를 붙이는 방법을 고를 수 있어요',life:'소독용 ethanol의 일부는 석유에서 나온 ethene에 물을 붙여 만들어요.',pre:[15],
k:['산과 물: Markovnikov, 자리옮김 있음','수은 acetate 뒤 NaBH4: Markovnikov, 자리옮김 없음','BH3 뒤 H2O2: 반대 자리, syn','물 속의 Br2: OH는 많이 붙은 쪽, anti'],
c:[{h:'산과 물로 붙이기',e:'Acid-catalyzed hydration',p:'산이 있으면 alkene에 물이 붙어 alcohol이 돼요. 이것이 *hydration*(수화)이에요. carbocation을 거쳐서 Markovnikov를 따르고 rearrangement도 일어나요.',r:[['시약','H2O, H2SO4'],['OH 자리','탄소가 많이 붙은 쪽'],['자리옮김','일어날 수 있음']],
st:`HBr 첨가와 똑같은 길이에요. 이번에는 Br⁻ 대신 물이 빈자리를 채워요.|CC(C)=C::2-methylpropene
먼저 alkene이 H⁺를 잡아요. 더 안정한 쪽에 +가 생겨요.|C[C+](C)C!*1::3차 carbocation
물의 전자쌍이 +에 붙고, 남는 H⁺를 내놓아요. 그러면 alcohol이에요. 이렇게 물이 붙는 일이 *hydration*(수화)이에요.|CC(C)(C)O!*4::OH가 붙음
H⁺는 처음에 쓰이고 마지막에 되돌아와요. 그래서 산은 촉매예요.`,ask:['산과 물에서 OH가 붙는 쪽은?','탄소가 많이 붙은 쪽','수소가 많은 쪽','언제나 끝']},
{h:'한 걸음씩 보기: 물 첨가',e:'Hydration, step by step',s:[
{p:'*pi electron*(π 전자)가 H⁺를 잡아요. H₃O⁺에서 H 하나를 떼어 오는 거예요.',A:[['CH₂',50,94],['C(CH₃)₂',126,94],['H',88,28],['⁺OH₂',150,28]],B:[[0,1,2],[2,3]],R:[[[0,1],2,-22],[[2,3],3,-18]]},
{p:'3차 *carbocation*(탄소양이온)이 생겼어요. 물의 전자쌍이 + 탄소로 가요.',A:[['CH₃',60,90],['⁺C(CH₃)₂',140,90],['H₂O',232,34]],B:[[0,1]],R:[[2,1,22]]},
{p:'물이 H를 하나 더 가진 모습이에요. 다른 물이 H⁺를 가져가요.',A:[['(CH₃)₃C',60,80],['⁺OH',136,80],['H',196,80],['H₂O',262,34]],B:[[0,1],[1,2]],R:[[3,2,24],[[1,2],1,-24]]},
{p:'*alcohol*이 됐고 H₃O⁺가 되돌아왔어요. 산은 줄지 않았어요.',A:[['(CH₃)₃C',100,66],['OH',176,66],['H₃O⁺',262,66]],B:[[0,1]]}]},
{h:'자리옮김 없이 붙이기',e:'Oxymercuration',p:'*oxymercuration*은 수은을 다리처럼 걸쳐 두어 carbocation이 생기지 않아요. Markovnikov 자리에 OH가 붙지만 rearrangement는 없어요.',r:[['1단계','Hg(OAc)2, H2O'],['2단계','NaBH4'],['OH 자리','Markovnikov']],
st:`산과 물을 쓰면 +가 옆으로 옮겨 가서 엉뚱한 생성물이 나올 수 있어요. 이것을 막고 싶어요.|CC(C)C=C::옮겨 가기 쉬운 alkene
수은 이온이 두 탄소에 다리처럼 걸쳐 앉아요. +가 한 탄소에 혼자 있지 않으니 옮겨 갈 일이 없어요.
물은 탄소가 많이 붙은 쪽을 공격해요. 그다음 *sodium borohydride*, NaBH4가 수은을 H로 바꿔요. 이 방법이 *oxymercuration*이에요.|CC(C)C(C)O!*5::OH가 2차 자리 그대로`,ask:['oxymercuration의 좋은 점은?','자리옮김이 없다','OH가 끝에 붙는다','물이 필요 없다']},
{h:'거꾸로 붙이기',e:'Hydroboration',p:'*hydroboration*(수소화붕소 첨가)은 B와 H가 같은 면에서 한꺼번에 붙어요. 산화하면 B 자리에 OH가 들어가요. OH가 수소 많은 쪽에 가는 *anti-Markovnikov* 결과예요.',r:[['1단계','BH3, THF'],['2단계','H2O2, OH−'],['입체','syn, 같은 면']],
st:`끝에 OH를 붙이고 싶을 때가 있어요. 산과 물로는 안 돼요.|CCCO!*3::원하는 것
붕소 B는 전자가 모자란 원자예요. 덩치가 커서 덜 붐비는 끝 탄소에 앉고, H는 옆 탄소에 앉아요. 동시에 일어나요.
한꺼번에 붙으니 둘은 같은 면이에요. 이것을 *syn addition*(같은 쪽 첨가)라고 해요.
마지막으로 과산화수소 H2O2와 염기가 B를 OH로 바꿔요. 자리와 방향은 그대로예요. 그래서 OH가 끝에 있어요.`,ask:['propene에 BH3, 그다음 H2O2와 OH⁻를 쓰면?','propan-1-ol','propan-2-ol','propane']},
{h:'물 속에서 Br2를 만나면',e:'Halohydrin',p:'물에 녹인 Br2를 쓰면 Br과 OH가 하나씩 붙은 *halohydrin*이 돼요. OH는 탄소가 많이 붙은 쪽, 둘은 서로 반대 면이에요.',m:[['CC=C','propene'],['CC(O)CBr','Br과 OH']],
st:`alkene이 Br2를 만나면 Br이 두 탄소에 다리처럼 걸쳐요. 이 삼각형이 *bromonium ion*이에요.
다리 반대쪽에서 친핵체가 들어와요. 보통은 Br⁻지만, 물이 가득하면 물이 먼저 붙어요.
물은 +를 더 많이 나눠 가진, 탄소가 많이 붙은 쪽을 공격해요. 그래서 OH는 그쪽, Br은 끝이에요.|CC(O)CBr!*2,4::OH는 안쪽, Br은 끝`,ask:['Br2와 물에서 OH가 붙는 쪽은?','탄소가 많이 붙은 쪽','끝 탄소','Br과 같은 탄소']}],
q:`0|Propene reacts with H2O and H2SO4. What is the major product?|propene이 물, 황산과 반응해요. 주생성물은 무엇일까요?|propan-2-ol~propan-2-ol|propan-1-ol~propan-1-ol~BH3를 쓸 때의 자리예요.|propane~propane~H2가 붙은 것이에요.|propanone~propanone~산화가 필요해요.|Markovnikov 규칙을 쓰세요.|2차 carbocation을 거쳐 OH가 가운데에 붙어요.|CC=C
3|Propene reacts with BH3, then H2O2 and OH-. What is the product?|propene이 BH3, 그다음 H2O2와 OH-를 만나요. 생성물은 무엇일까요?|propan-1-ol~propan-1-ol|propan-2-ol~propan-2-ol~산과 물을 쓸 때의 자리예요.|2-bromopropane~2-bromopropane~Br이 없어요.|propane~propane~OH가 들어가요.|B는 덜 붐비는 쪽에 앉아요.|B가 앉은 끝 탄소에 OH가 들어가요.|CC=C
2|Which method gives Markovnikov alcohol without rearrangement?|자리옮김 없이 Markovnikov alcohol을 주는 방법은 무엇일까요?|Oxymercuration~oxymercuration|Acid-catalyzed hydration~산 촉매 수화~carbocation이 옮겨 갈 수 있어요.|Hydroboration~수소화붕소 첨가~반대 자리에 붙어요.|Hydrogenation~수소화~OH가 붙지 않아요.|carbocation이 생기지 않는 길이에요.|수은이 다리를 놓아 +가 옮겨 가지 않아요.
3|What is the stereochemistry of hydroboration?|수소화붕소 첨가의 입체화학은 무엇일까요?|syn addition~syn 첨가|anti addition~anti 첨가~Br2가 붙을 때예요.|racemization only~racemization만~한 단계라 면이 정해져요.|no new bond~새 결합 없음~B와 H가 붙어요.|둘이 한꺼번에 붙어요.|B와 H가 같은 면에서 동시에 붙어요.
4|Propene reacts with Br2 in water. Where does OH go?|propene이 물 속에서 Br2와 반응해요. OH는 어디로 갈까요?|The more substituted carbon~더 치환된 탄소|The end carbon~끝 탄소~끝에는 Br이 있어요.|Both carbons~두 탄소 모두~하나에는 Br이 붙어요.|The methyl carbon~methyl 탄소~이중결합 탄소에만 붙어요.|+를 더 나눠 가진 쪽이에요.|물은 탄소가 많이 붙은 쪽을 공격해요.|CC=C
0|Why is H+ called a catalyst in hydration?|수화에서 H+를 왜 촉매라고 할까요?|It comes back at the end~마지막에 되돌아와서|It is the product~생성물이라서~생성물은 alcohol이에요.|It slows the reaction~반응을 늦춰서~빠르게 해요.|It removes water~물을 없애서~물은 붙는 쪽이에요.|처음과 끝의 H⁺를 세어 보세요.|쓰인 만큼 마지막에 다시 나와요.
3|In hydroboration, why does B go to the less crowded carbon?|수소화붕소 첨가에서 B는 왜 덜 붐비는 탄소로 갈까요?|B is the bulky part~B가 덩치가 커서|B is an anion~B가 음이온이라서~B는 전자가 모자라요.|H is heavier~H가 더 무거워서~H가 가장 가벼워요.|The end has a charge~끝에 전하가 있어서~중성이에요.|큰 것은 넓은 자리를 좋아해요.|큰 B가 끝에 앉고 작은 H가 안쪽에 앉아요.`,
es:`Compare acid hydration and hydroboration of propene.|propene의 산 촉매 수화와 수소화붕소-산화를 비교하세요.|OH의 자리를 비교한다;carbocation이 있는지 말한다;syn 첨가를 말한다|산과 물은 2차 carbocation을 거쳐 propan-2-ol을 줘요. 수소화붕소는 carbocation 없이 B와 H가 같은 면에서 함께 붙고, 큰 B가 끝에 앉아 propan-1-ol이 돼요.`},

{t:['alkene의 산화와 환원','이중결합에 산소를 붙이거나 잘라요','수소화(syn), Br2 첨가(anti), epoxide, diol, 오존 분해, 산화·환원의 뜻'],pic:'CC1CO1',goal:'시약을 보고 이중결합이 어떻게 바뀌는지 말할 수 있어요',life:'epoxy 접착제의 이름은 epoxide에서 왔어요. 좁은 삼각 고리가 열리며 단단하게 굳어요.',pre:[15,17],
k:['산소가 늘거나 H가 줄면 산화','H2/Pd는 syn, Br2는 anti','RCO3H는 epoxide, OsO4는 syn diol','O3는 이중결합을 잘라 C=O 둘로'],
c:[{h:'산화와 환원을 세는 법',e:'Oxidation and reduction',p:'유기화학에서는 C–O 결합이 늘거나 C–H가 줄면 *oxidation*(산화), 반대면 *reduction*(환원)이에요.',r:[['산화','C–O 늘어남, C–H 줄어듦'],['환원','C–H 늘어남, C–O 줄어듦'],['둘 다 아님','물이 붙거나 빠짐']],
st:`전자를 일일이 세지 않아도 돼요. 탄소에 붙은 O와 H만 보세요.
O가 늘거나 H가 줄면 *oxidation*(산화)이에요. alcohol이 aldehyde가 되는 것이 그래요.|CCO::앞&&CC=O::H가 줄고 C–O가 늘어남
H가 늘거나 O가 줄면 *reduction*(환원)이에요. alkene에 H2가 붙는 것이 그래요.|C=C::앞&&CC::H가 늘어남
물이 붙는 것은 한쪽에 H, 한쪽에 OH라 비겨요. 그래서 산화도 환원도 아니에요.`,ask:['alkene에 H2를 붙였어요. 이것은?','reduction','oxidation','둘 다 아님']},
{h:'같은 면, 반대 면',e:'Syn and anti addition',p:'H2는 금속 표면에서 같은 면으로 붙어 *syn addition*(같은 쪽 첨가)예요. Br2는 *bromonium ion*의 반대쪽에서 들어와 *anti addition*(반대쪽 첨가)예요.',m:[['Br[C@H]1CCCC[C@@H]1Br','trans-1,2-dibromide']],
st:`고리 alkene으로 보면 붙는 면이 눈에 보여요.|~C1=CCCCC1::cyclohexene
H2는 금속 표면에 먼저 붙어 있어요. alkene이 그 위에 눕듯이 앉으니 H 둘이 모두 같은 면에서 붙어요. 이것이 *syn addition*(같은 쪽 첨가)예요.
Br2는 달라요. 먼저 Br 하나가 다리처럼 걸쳐 한 면을 막아요. 이것이 *bromonium ion*이에요.
두 번째 Br⁻는 막히지 않은 반대편에서 들어와요. SN2의 뒤쪽 공격과 같아요. 그래서 *anti addition*(반대쪽 첨가)고, 고리에서는 trans가 돼요.|Br[C@H]1CCCC[C@@H]1Br::서로 다른 면`,ask:['cyclohexene에 Br2를 붙이면?','trans 생성물','cis 생성물','반응하지 않음']},
{h:'한 걸음씩 보기: Br₂ 첨가',e:'Bromination, step by step',s:[
{p:'*pi electron*(π 전자)가 가까운 Br을 잡고, Br–Br 결합의 전자는 먼 쪽 Br로 가요.',A:[['CH₂',60,98],['CH₂',130,98],['Br',95,50],['Br',95,14]],B:[[0,1,2],[2,3]],R:[[[0,1],2,-22],[[2,3],3,-20]]},
{p:'Br이 두 탄소에 다리처럼 걸쳤어요. Br⁻가 아래, 반대편에서 탄소로 들어오며 다리 한쪽이 끊어져요.',A:[['CH₂',120,66],['CH₂',200,66],['⁺Br',160,18],['Br⁻',270,108]],B:[[0,1],[0,2],[1,2]],R:[[3,1,22],[[1,2],2,22]]},
{p:'Br 하나는 위, 하나는 아래에 붙었어요. *anti addition*(반대쪽 첨가)예요.',A:[['CH₂',120,62],['CH₂',200,62],['Br',120,18],['Br',200,108]],B:[[0,1],[0,2],[1,3]]}]},
{h:'산소를 붙이기',e:'Epoxide and diol',p:'*peroxyacid*(과산화산), RCO3H는 산소 하나를 삼각 고리로 붙여 *epoxide*를 만들어요. OsO4는 같은 면에 OH 둘을 붙여 *diol*을 만들어요.',m:[['CC1CO1','epoxide'],['CC(O)CO','diol']],
st:`산소 하나를 두 탄소에 걸쳐 놓으면 삼각 고리가 돼요. 이것이 *epoxide*예요. 시약은 *peroxyacid*(과산화산), RCO3H예요.|~CC=C::앞&&~CC1CO1::산소 하나가 걸침
삼각 고리는 불편해서 쉽게 열려요. 산과 물을 넣으면 반대편에서 물이 들어와 OH 둘이 서로 다른 면에 놓여요. anti diol이에요.
처음부터 OsO4를 쓰면 같은 면에 OH 둘이 한꺼번에 생겨요. syn diol이에요.|O[C@H]1CCCC[C@H]1O::OsO4와 cyclohexene, cis
그래서 cis가 필요하면 OsO4, trans가 필요하면 epoxide를 거쳐요.`,ask:['cyclohexene에서 cis diol을 만드는 시약은?','OsO4','RCO3H, 그다음 물과 산','Br2']},
{h:'이중결합 자르기',e:'Ozonolysis',p:'*ozone*(오존), O3는 이중결합을 완전히 잘라 양쪽을 C=O로 바꿔요. 이것이 *ozonolysis*(오존 분해)예요. 조각을 보면 원래 alkene을 알 수 있어요.',r:[['C에 탄소 둘','ketone이 됨'],['C에 H 하나','aldehyde가 됨'],['C에 H 둘','formaldehyde, CH2O']],
st:`이중결합을 가위로 자르고, 잘린 두 끝에 O를 하나씩 달아 주세요. 그것이 답이에요.|CC(C)=CC!*1,3::자를 곳
왼쪽 조각은 탄소 둘이 붙어 있었으니 ketone, 오른쪽은 H가 있었으니 aldehyde예요.|CC(C)=O::왼쪽 조각&&CC=O::오른쪽 조각
시약은 *ozone*(오존), O3이고 뒤에 아연과 산을 넣어요. 이 반응이 *ozonolysis*(오존 분해)예요.
거꾸로 쓰면 탐정이 돼요. 조각의 O를 떼고 마주 이으면 원래 alkene이 나와요.`,ask:['but-2-ene을 O3로 자르면?','ethanal 둘','propanone 둘','butanal 하나']}],
q:`0|Which change is an oxidation?|산화인 변화는 무엇일까요?|Alcohol to ketone~alcohol에서 ketone|Alkene to alkane~alkene에서 alkane~H가 늘어 환원이에요.|Ketone to alcohol~ketone에서 alcohol~H가 늘어 환원이에요.|Alkene to alcohol~alkene에서 alcohol~물이 붙어 비겨요.|O가 늘거나 H가 주는 것을 찾으세요.|C–H가 줄고 C–O 결합이 늘어요.
1|Why does Br2 add anti to an alkene?|Br2는 왜 alkene에 anti로 첨가할까요?|A bromonium ion blocks one face~bromonium이 한 면을 막아서|A metal holds both Br~금속이 Br 둘을 잡아서~그것은 H2예요.|Both Br come together~Br 둘이 함께 와서~그러면 syn이에요.|The alkene is a cation~alkene이 양이온이라서~alkene은 전자가 많아요.|첫 번째 Br이 어디에 있나요?|걸쳐 앉은 Br의 반대편으로 Br⁻가 들어와요.
3|Which reagent turns an alkene into an epoxide?|alkene을 epoxide로 바꾸는 시약은 무엇일까요?|A peroxyacid, RCO3H~과산화산 RCO3H|OsO4~osmium tetroxide~OH 둘이 붙어요.|H2 with Pd~H2와 Pd~alkane이 돼요.|O3, then Zn~O3, 그다음 Zn~이중결합이 잘려요.|산소 하나만 건네주는 것이에요.|RCO3H가 산소 하나를 걸쳐 놓아요.
3|OsO4 reacts with cyclohexene. What is the product?|OsO4가 cyclohexene과 반응해요. 생성물은 무엇일까요?|A cis diol~cis diol|A trans diol~trans diol~epoxide를 물로 열 때예요.|A ketone~ketone~잘리지 않아요.|A dibromide~dibromide~Br이 없어요.|두 O가 한꺼번에 같은 면에서 붙어요.|syn으로 붙어 cis-1,2-diol이에요.|~C1=CCCCC1
4|Ozonolysis of an alkene gives only propanone. What was the alkene?|alkene을 오존 분해했더니 propanone만 나왔어요. alkene은 무엇이었을까요?|2,3-dimethylbut-2-ene|but-2-ene~~ethanal이 나와요.|propene~~조각이 둘로 달라요.|2-methylpropene~~한쪽은 CH2O예요.|O를 떼고 마주 이으세요.|propanone 둘을 마주 이으면 (CH3)2C=C(CH3)2예요.|CC(C)=O
1|H2 and Pd react with 1,2-dimethylcyclohexene. Which isomer forms?|H2와 Pd가 1,2-dimethylcyclohexene과 반응해요. 어떤 이성질체가 생길까요?|cis|trans~~H 둘은 같은 면에 붙어요.|an equal mixture~똑같이 섞인 것~한 면에서만 붙어요.|no reaction~반응 없음~alkene은 H2를 받아요.|H 둘이 같은 면이면 methyl은?|H가 같은 면에서 붙으니 methyl 둘도 같은 면이에요.
4|What does O3 do to a double bond?|O3는 이중결합을 어떻게 할까요?|Cuts it into two C=O~잘라서 C=O 둘로|Adds two OH groups~OH 둘을 붙임~OsO4의 일이에요.|Adds two H atoms~H 둘을 붙임~H2의 일이에요.|Moves it one carbon~한 칸 옮김~자리를 옮기지 않아요.|가위를 떠올리세요.|두 탄소 사이가 완전히 끊겨 C=O가 둘 생겨요.`,
es:`How can ozonolysis help find the structure of an unknown alkene?|오존 분해로 모르는 alkene의 구조를 어떻게 알아낼 수 있을까요?|이중결합이 잘림을 말한다;조각이 ketone이나 aldehyde임을 말한다;거꾸로 잇는 방법을 말한다|O3가 이중결합을 잘라 양쪽을 C=O로 바꿔요. 나온 ketone과 aldehyde를 확인한 뒤 O를 떼고 두 탄소를 이중결합으로 이으면 원래 alkene이 나와요.`},

{t:['alkyne의 반응','세 줄에는 두 번 붙을 수 있어요','alkyne 명명, HX·X2 첨가, 수화와 tautomerization, 수소화붕소, Lindlar 촉매와 Na/NH3 환원'],pic:'CC#CC',goal:'alkyne에서 cis와 trans alkene, ketone과 aldehyde를 골라 만들 수 있어요',life:'용접 불꽃에 쓰는 acetylene이 ethyne이에요. 산소와 함께 타면 3000°C가 넘어요.',pre:[20,21],
k:['π가 둘이라 두 번 첨가','물과 수은 촉매는 ketone, BH3 길은 aldehyde','Lindlar는 cis, Na/NH3는 trans','enol은 곧 keto로 바뀐다'],
c:[{h:'두 번 붙는 세 줄',e:'Addition to alkynes',p:'alkyne은 pi 결합이 둘이라 HX나 X2가 두 번까지 붙어요. 한 번이면 alkene, 두 번이면 alkane 꼴이에요. 두 X는 같은 탄소에 모여요.',m:[['CC#C','propyne'],['CC(Br)(Br)C','HBr 두 번']],
st:`삼중결합은 σ 하나와 π 둘이에요. π가 둘이니 첨가도 두 번 할 수 있어요.|CC#C!*1,2::propyne
HBr을 한 번 붙이면 이중결합이 남아요. H는 H가 많은 끝 탄소로 가요.|CC(Br)=C!*2::한 번
한 번 더 붙이면 Br은 또 같은 탄소로 가요. 먼저 붙은 Br이 + 전하를 전자쌍으로 달래 주기 때문이에요.|CC(Br)(Br)C!*2,3::두 번, 같은 탄소에 둘`,ask:['propyne에 HBr을 두 번 붙이면?','2,2-dibromo\u200bpropane','1,2-dibromo\u200bpropane','1,1-dibromo\u200bpropane']},
{h:'물이 붙으면 C=O가 된다',e:'Hydration and tautomerism',p:'물이 붙으면 이중결합 탄소에 OH가 달린 *enol*이 생겨요. enol은 곧 C=O를 가진 *keto form*으로 바뀌어요. H 하나가 옮겨 가는 이 관계가 *tautomer*(호변 이성질체)예요.',m:[['CC(O)=C','enol'],['CC(C)=O','ketone']],
st:`alkene에 물을 붙이면 alcohol이었어요. alkyne은 한 걸음이 더 있어요.|CC#C::propyne
물과 수은 촉매를 쓰면 안쪽 탄소에 OH가 붙어요. 이중결합이 아직 남아 있어서 ene과 ol을 합쳐 *enol*이라고 불러요.|CC(O)=C!*2::enol
enol은 불안정해요. O의 H가 탄소로 옮겨 가고 이중결합이 C=O로 옮겨요. 훨씬 편한 ketone이 돼요.|CC(C)=O!*1,3::ketone
원자가 옮겨 갔으니 공명이 아니에요. 서로 바뀌는 두 분자이고, 이런 짝이 *tautomer*(호변 이성질체)예요.`,ask:['propyne에 물과 수은 촉매를 쓰면?','propanone','propanal','propan-2-ol']},
{h:'끝에 C=O를 만들기',e:'Hydroboration of alkynes',p:'끝에 있는 alkyne에 부피 큰 borane을 붙이고 H2O2로 산화하면 OH가 끝에 와요. enol이 바뀌면 *aldehyde*예요.',r:[['물 + Hg²⁺','ketone'],['R2BH, 그다음 H2O2','aldehyde']],
st:`alkene에서 BH3는 OH를 끝으로 보냈어요. alkyne에서도 똑같아요.|CC#C!*2::끝 탄소
B가 끝에 앉고, 산화하면 끝에 OH가 달린 enol이 돼요. 두 번 붙지 않게 덩치 큰 borane을 써요.|CC=CO!*3::끝에 OH
enol이 바뀌면 사슬 끝의 C=O, 곧 aldehyde예요.|CCC=O!*2,3::propanal`,ask:['끝 alkyne을 aldehyde로 바꾸는 길은?','borane, 그다음 H2O2','물과 수은 촉매','H2와 Pd']},
{h:'cis로 멈출까, trans로 멈출까',e:'Reduction of alkynes',p:'보통 촉매는 alkane까지 가요. 힘을 약하게 만든 *Lindlar catalyst*는 cis alkene에서 멈추고, 액체 ammonia 속의 Na나 Li는 trans alkene을 줘요.',r:[['H2, Pd','alkane'],['H2, Lindlar','cis alkene'],['Na, NH3','trans alkene']],
st:`H2와 Pd를 쓰면 쉬지 않고 두 번 붙어 alkane이 돼요.|CC#CC::but-2-yne&&CCCC::butane
중간에 멈추려면 촉매의 힘을 약하게 만들어요. 이것이 *Lindlar catalyst*예요. 금속 표면에서 같은 면으로 붙으니 cis예요.|C/C=C\\C::cis
*liquid ammonia*에 녹인 sodium은 전자를 하나씩 건네요. 덩치끼리 멀어진 모양으로 굳어 trans가 돼요.|C/C=C/C::trans`,ask:['but-2-yne에서 trans alkene을 만드는 것은?','Na, NH3','H2, Lindlar','H2, Pd']}],
q:`0|How many moles of HBr can add to one mole of propyne?|propyne 1몰에 HBr은 몇 몰까지 붙을 수 있을까요?|2|1~~π 결합이 하나 더 남아요.|3~~σ에는 붙지 않아요.|4~~π 결합은 둘이에요.|π 결합 수를 세세요.|π 결합이 2개라 두 번 붙어요.|CC#C
1|An enol quickly changes into what?|enol은 곧 무엇으로 바뀔까요?|A carbonyl compound~carbonyl 화합물|An alkane~alkane~H2가 필요해요.|An alkyne~alkyne~거꾸로 가지 않아요.|An ether~ether~C–O–C가 아니에요.|C=O가 더 편해요.|H가 옮겨 가며 C=O를 가진 keto form이 돼요.
1|Propyne reacts with H2O, H2SO4 and HgSO4. What is the product?|propyne이 물, 황산, 황산수은과 반응해요. 생성물은 무엇일까요?|propanone~propanone|propanal~propanal~borane 길의 생성물이에요.|propan-2-ol~propan-2-ol~alkene일 때의 생성물이에요.|propene~propene~H2가 필요해요.|OH가 안쪽에 붙고 한 번 더 바뀌어요.|안쪽 OH enol이 ketone으로 바뀌어요.|CC#C
2|Which starting alkyne gives an aldehyde after hydroboration?|수소화붕소-산화 뒤에 aldehyde를 주는 alkyne은 무엇일까요?|but-1-yne~but-1-yne|but-2-yne~but-2-yne~안쪽이라 ketone이 돼요.|pent-2-yne~pent-2-yne~안쪽이라 ketone이 돼요.|hex-3-yne~hex-3-yne~안쪽이라 ketone이 돼요.|C=O가 사슬 끝에 오려면?|끝에 있는 alkyne이어야 OH가 끝에 붙어요.
3|H2 with Lindlar catalyst reacts with but-2-yne. What forms?|H2와 Lindlar 촉매가 but-2-yne과 반응해요. 무엇이 생길까요?|cis-but-2-ene|trans-but-2-ene~~Na와 NH3를 쓸 때예요.|butane~butane~힘을 약하게 한 촉매라 멈춰요.|but-1-ene~but-1-ene~자리는 그대로예요.|H 둘이 같은 면에서 붙어요.|syn으로 한 번만 붙어 cis예요.|CC#CC
3|Which reagent gives a trans alkene from an alkyne?|alkyne에서 trans alkene을 주는 시약은 무엇일까요?|Na in liquid NH3~액체 ammonia 속 Na|H2 with Lindlar~H2와 Lindlar~cis가 돼요.|H2 with Pd~H2와 Pd~alkane까지 가요.|BH3 in THF~THF 속 BH3~C=O로 가는 길이에요.|전자를 하나씩 건네는 금속이에요.|Na가 전자를 건네면 멀리 떨어진 모양으로 굳어요.
1|Keto and enol forms are related how?|keto form과 enol form은 어떤 관계일까요?|They are tautomers~호변 이성질체|They are resonance forms~공명 구조~H가 자리를 옮겼어요.|They are enantiomers~거울상 이성질체~거울상이 아니에요.|They are the same molecule~같은 분자~이어진 순서가 달라요.|H 원자가 움직였나요?|H와 이중결합이 함께 옮겨 간 tautomer예요.`,
es:`Why are keto and enol forms not resonance structures?|keto form과 enol form은 왜 공명 구조가 아닐까요?|수소 원자의 이동을 말한다;공명은 전자만 움직임을 말한다;실제로 다른 두 분자임을 말한다|공명에서는 전자만 움직이고 원자는 그대로예요. keto와 enol은 H 원자가 O와 C 사이를 옮겨 갔으니 서로 다른 두 분자이고, 평형을 이루는 tautomer예요.`},

{t:['acetylide','탄소와 탄소를 새로 이어 봐요','말단 alkyne의 산성도, acetylide 음이온, 1차 halide와 SN2, 사슬 늘리기'],pic:'CCC#C',goal:'끝 alkyne에 새 탄소 사슬을 붙일 수 있어요',life:'먹는 피임약의 성분에도 끝 alkyne이 달려 있어요. 이 조각 덕분에 몸에서 천천히 분해돼요.',pre:[22,13],
k:['끝 alkyne의 H는 pKa 약 25','NaNH2가 H를 떼어 acetylide를 만든다','acetylide는 1차 halide와 SN2','2차, 3차와는 E2가 일어난다'],
c:[{h:'수소를 내놓는 탄소',e:'Terminal alkyne acidity',p:'사슬 끝에 있는 *terminal alkyne*(말단 alkyne)의 H는 C–H치고 잘 떨어져요. sp orbital은 s 성분이 50%라 음전하를 핵 가까이에 붙들어요.',r:[['alkyne, sp','pKa 약 25'],['ammonia','pKa 약 35–38'],['alkene, sp2','pKa 약 44'],['alkane, sp3','pKa 약 50–60']],
st:`C–H는 보통 H를 안 내놓아요. 그런데 삼중결합 끝의 H는 달라요.|CC#C!h*2::끝의 H
sp orbital은 s와 p가 반반이에요. s는 핵에 가까운 자리라, 전자를 핵 곁에 단단히 붙들어요.
그래서 H⁺를 잃고 남은 전자쌍이 덜 불안해요. 짝염기가 편하면 산이 강하다는 원리 그대로예요.
pKa로 보면 alkyne은 약 25, alkane은 50이 넘어요. 물(약 16)보다는 훨씬 약한 산이에요.`,ask:['가장 산성이 강한 C–H는?','sp 탄소의 H','sp2 탄소의 H','sp3 탄소의 H']},
{h:'센 염기로 떼어 내기',e:'Acetylide anion',p:'끝 H를 떼면 탄소가 −를 띤 *acetylide anion*이 돼요. OH⁻로는 안 되고, 짝산의 pKa가 더 큰 *sodium amide*, NaNH2가 필요해요.',r:[['OH⁻','짝산 pKa 16, 부족'],['NH2⁻','짝산 pKa 약 38, 충분']],
st:`H를 떼려면 누가 필요할까요? 평형은 더 약한 산 쪽으로 기운다고 했어요.
OH⁻가 H를 가져가면 물이 돼요. 물은 16, alkyne은 25라 물이 더 강한 산이에요. 그래서 되돌아가요.
NH2⁻가 가져가면 ammonia가 돼요. ammonia는 약 38이라 훨씬 약한 산이에요. 그래서 앞으로 나아가요. 시약은 *sodium amide*, NaNH2예요.
이제 탄소가 전자쌍과 −를 가졌어요. 이것이 *acetylide anion*이고, 아주 좋은 친핵체예요.|CC#[C-]!*2::탄소가 친핵체`,ask:['끝 alkyne의 H를 뗄 수 있는 염기는?','NaNH2','NaOH','NaCl']},
{h:'한 걸음씩 보기: 사슬 늘리기',e:'Alkylation, step by step',s:[
{p:'NH₂⁻의 전자쌍이 끝 H를 잡고, C–H 전자는 탄소에 남아요. 곧 *acetylide*가 돼요.',A:[['CH₃C',56,70],['C',122,70],['H',176,70],['⁻NH₂',250,70]],B:[[0,1,3],[1,2]],R:[[3,2,26],[[1,2],1,-24]]},
{p:'acetylide의 전자쌍이 탄소를 공격하고 *leaving group*(이탈기) Br이 떠나요. SN2예요.',A:[['CH₃C',48,70],['C⁻',112,70],['CH₃',202,70],['Br',270,70]],B:[[0,1,3],[2,3]],R:[[1,2,-26],[[2,3],3,-22]]},
{p:'탄소와 탄소 사이에 새 결합이 생겼어요. 사슬이 한 칸 길어졌어요.',A:[['CH₃C',70,70],['CCH₃',158,70],['Br⁻',262,70]],B:[[0,1,3]]}]},
{h:'탄소와 탄소를 잇다',e:'Alkylation',p:'acetylide가 1차 halide를 SN2로 공격하면 새 C–C 결합이 생겨요. 이렇게 탄소 가지를 붙이는 일이 *alkylation*이에요. 사슬이 그만큼 길어져요.',m:[['CC#C','탄소 3개'],['CC#CCC','ethyl을 붙임']],
st:`지금까지 배운 반응은 대부분 뼈대를 그대로 뒀어요. 이번에는 뼈대 자체를 키워요.
acetylide가 bromoethane의 탄소를 뒤에서 공격해요. SN2 그대로예요.|CC#[C-]::친핵체&&CCBr!*1::공격받는 탄소
Br이 떠나고 탄소끼리 이어져요. 탄소 3개와 2개가 만나 5개가 됐어요.|CC#CCC!*2,3::새로 생긴 결합
탄소를 잇는 일은 레고처럼 큰 분자를 만드는 기본 기술이에요. 이것을 *alkylation*이라고 해요.`,ask:['탄소 4개짜리 acetylide에 bromomethane을 붙이면 탄소는?','5개','4개','6개']},
{h:'붙지 않고 빠질 때',e:'Limits of alkylation',p:'acetylide는 센 염기이기도 해요. 2차나 3차 halide에서는 H를 떼어 E2가 일어나요. 그래서 methyl과 1차 halide만 써요.',r:[['methyl, 1차','SN2, 사슬이 늘어남'],['2차, 3차','E2, alkene이 생김']],
st:`SN2는 뒤쪽이 막히면 안 된다고 했어요. 가지가 많으면 들어갈 수가 없어요.|CC(C)Br!*1::2차, 좁음
acetylide는 센 염기라 들어가지 못하면 옆의 H를 떼어 버려요. 그러면 E2예요.|CC=C::alkene이 되어 버림
그래서 어느 쪽을 halide로 둘지 골라야 해요. 1차인 쪽을 halide로, 나머지를 alkyne 쪽으로 둬요.`,ask:['acetylide와 2-bromopropane이 만나면 주로?','E2 제거','SN2 치환','아무 일도 없음']}],
q:`0|Which H is the most acidic?|가장 산성이 강한 H는 무엇일까요?|H on a terminal alkyne~말단 alkyne의 H|H on an alkane~alkane의 H~가장 약한 산이에요.|H on an alkene~alkene의 H~sp2라 더 약해요.|All are equal~모두 같음~혼성에 따라 달라요.|s 성분이 많은 탄소를 찾으세요.|sp는 s 성분이 50%라 음전하를 잘 붙들어요.
1|Why can NaOH not remove the H of propyne completely?|NaOH는 왜 propyne의 H를 제대로 떼지 못할까요?|Water is the stronger acid~물이 더 강한 산이라서|NaOH is not a base~NaOH가 염기가 아니라서~센 염기예요.|Propyne has no H~propyne에 H가 없어서~4개 있어요.|NaOH is too bulky~NaOH가 너무 커서~OH⁻는 작아요.|생기는 산과 pKa를 비교하세요.|물(약 16)이 alkyne(약 25)보다 강한 산이라 되돌아가요.
1|Which base is strong enough to make an acetylide anion?|acetylide 음이온을 만들 만큼 센 염기는 무엇일까요?|NaNH2~sodium amide|NaCl~소금~염기성이 거의 없어요.|NaOH~sodium hydroxide~짝산의 pKa가 16뿐이에요.|NaBr~sodium bromide~아주 약한 염기예요.|짝산의 pKa가 25보다 커야 해요.|NH3의 pKa가 약 38이라 충분해요.
3|Propyne is treated with NaNH2, then CH3CH2Br. What is the product?|propyne에 NaNH2, 그다음 CH3CH2Br을 넣어요. 생성물은 무엇일까요?|pent-2-yne~pent-2-yne|pent-1-yne~pent-1-yne~삼중결합 끝에 새 탄소가 붙어요.|but-2-yne~but-2-yne~탄소를 2개 붙였어요.|propene~propene~H2가 필요해요.|3 + 2 = 5, 삼중결합 자리는 그대로예요.|CH3C≡C에 ethyl이 이어져 pent-2-yne이에요.|CC#C
4|An acetylide anion meets a tertiary halide. What mainly happens?|acetylide 음이온이 3차 halide를 만나요. 주로 무엇이 일어날까요?|E2 elimination~E2 제거|SN2 substitution~SN2 치환~뒤쪽이 막혀 있어요.|Addition~첨가~이중결합이 없어요.|Ozonolysis~오존 분해~O3가 없어요.|센 염기인데 들어갈 틈이 없다면?|H를 떼어 alkene이 생겨요.
3|What is special about the alkylation of an acetylide?|acetylide의 alkylation은 무엇이 특별할까요?|It makes a new C–C bond~새 C–C 결합을 만듦|It breaks a C–C bond~C–C 결합을 끊음~이어 주는 반응이에요.|It removes a triple bond~삼중결합을 없앰~그대로 남아요.|It adds an OH group~OH를 붙임~산소가 없어요.|탄소 뼈대가 어떻게 되나요?|탄소끼리 새로 이어져 사슬이 길어져요.
0|Why is a terminal alkyne more acidic than an alkane?|말단 alkyne은 왜 alkane보다 산성이 강할까요?|sp carbon holds the charge well~sp 탄소가 전하를 잘 붙들어서|It has more hydrogens~수소가 더 많아서~더 적어요.|It is heavier~더 무거워서~무게는 상관없어요.|Its anion has resonance~음이온이 공명을 해서~공명이 아니라 혼성이 이유예요.|음전하가 어디에 있나요?|s 성분이 많아 음전하가 핵 가까이에서 안정해요.`,
es:`You want to make 4-methylpent-2-yne. Why use 3-methylbut-1-yne and CH3Br, not propyne and 2-bromopropane?|4-methylpent-2-yne을 만들 때 왜 propyne과 2-bromopropane이 아니라 3-methylbut-1-yne과 CH3Br을 쓸까요?|2차 halide에서 E2가 일어남을 말한다;CH3Br은 SN2가 잘 됨을 말한다;acetylide가 센 염기임을 말한다|acetylide는 센 염기라 2차인 2-bromopropane을 만나면 E2로 propene이 생겨요. CH3Br은 막힌 곳이 없고 뗄 beta H도 없어서 SN2로 깔끔하게 이어져요.`},

{t:['radical 반응','전자가 하나씩 움직이는 반응이에요','radical 연쇄 반응, 개시·전파·종결, halogenation 선택성, allylic radical과 NBS, 과산화물 HBr, 첨가 중합'],pic:'C=Cc1ccccc1',goal:'연쇄 반응의 세 단계를 나누고 Br2와 Cl2의 차이를 말할 수 있어요',life:'비닐봉지의 저밀도 polyethylene, PVC 파이프, 스티로폼은 radical 중합으로 만들어요. 화학공학의 큰 공정이에요.',pre:[16,12],
k:['radical은 짝 없는 전자 하나','개시, 전파, 종결의 연쇄','Br은 까다롭게 고르고 Cl은 덜 고른다','과산화물 + HBr은 Br이 끝으로'],
c:[{h:'짝을 잃은 전자',e:'Radical',p:'짝 없는 전자 하나를 가진 원자나 분자가 *radical*이에요. 결합이 반반으로 갈라지는 *homolysis*(균일 분해)로 생겨요. 안정한 순서는 carbocation과 같아요.',r:[['homolysis','전자를 하나씩 나눠 가짐'],['heterolysis','한쪽이 둘 다 가져감'],['안정성','3차 > 2차 > 1차']],
st:`지금까지는 전자가 늘 두 개씩 짝지어 움직였어요. 이번에는 하나씩 움직여요.
Cl2에 빛을 쬐면 결합이 반으로 갈라져 Cl 둘이 전자를 하나씩 나눠 가져요. 이것이 *homolysis*(균일 분해)예요.
짝 없는 전자 하나를 가진 조각이 *radical*이에요. 점 하나를 찍어 Cl· 이라고 써요. 짝을 찾으려고 아주 활발해요.
화살표도 달라요. 전자 하나가 움직일 때는 깃이 하나뿐인 낚싯바늘 화살표를 써요.
탄소 radical도 전자가 모자라요. 그래서 이웃 탄소가 많은 3차가 가장 안정해요.`,ask:['radical이 가진 것은?','짝 없는 전자 하나','짝 없는 전자쌍 둘','양전하 하나']},
{h:'꼬리를 무는 반응',e:'Chain reaction',p:'radical 반응은 *initiation*(개시), *propagation*(전파), *termination*(종결) 세 단계예요. 전파에서 radical 하나가 새 radical 하나를 만들어 계속 이어져요.',r:[['개시','radical 0 → 2개'],['전파','1 → 1개'],['종결','2 → 0개']],
st:`methane과 Cl2에 빛을 쬐어 볼게요. 먼저 Cl2가 갈라져 radical이 둘 생겨요. *initiation*(개시)이에요.
Cl·이 methane의 H를 빼앗아 HCl이 되고, methyl radical이 남아요.|[CH3]::methyl radical, 전자 하나
methyl radical이 다른 Cl2에서 Cl을 빼앗아요. CH3Cl이 생기고 Cl·이 또 남아요. 이 Cl·이 다음 methane으로 가요.|CCl::생성물
하나가 쓰이면 하나가 생기니 도미노처럼 이어져요. 이 되풀이가 *propagation*(전파)이에요.
radical 둘이 만나 짝을 지으면 끝나요. 이것이 *termination*(종결)이에요.`,ask:['radical 하나가 들어가 하나가 나오는 단계는?','propagation','initiation','termination']},
{h:'까다로운 Br, 급한 Cl',e:'Selectivity',p:'Br·은 느긋해서 가장 안정한 radical이 생기는 H를 골라 떼요. Cl·은 급해서 덜 가려요. 고르는 정도를 *selectivity*(선택성)라고 해요. 이중결합 바로 옆의 *allylic* H는 특히 잘 떨어져요.',r:[['Br2, 빛','3차 H를 주로'],['Cl2, 빛','여러 자리가 섞임'],['NBS, 빛','allylic 자리']],
st:`H가 여러 종류면 어느 H가 떨어질까요? 떨어진 뒤의 radical이 안정한 쪽이에요.|CC(C)C!h*1::3차 H 하나
Br·은 이 차이에 아주 민감해요. 3차 H를 1차보다 천 배 넘게 잘 떼요. 그래서 거의 한 가지만 생겨요.|CC(C)(C)Br!*4::Br2의 주생성물
Cl·은 힘이 세서 닥치는 대로 떼요. 여러 생성물이 섞여요. 이 고르는 정도가 *selectivity*(선택성)예요.
이중결합 옆 탄소의 H는 더 특별해요. 떨어지면 전자가 공명으로 퍼져요. 이 자리를 *allylic*이라고 하고, 시약은 NBS예요.|C=CC!h*2::allylic 탄소`,ask:['2-methylpropane에 Br2와 빛을 쓰면 주로?','3차 탄소에 Br','1차 탄소에 Br','반반']},
{h:'alkene을 줄줄이 잇기',e:'Radical polymerization',p:'radical이 alkene에 붙으면 끝에 새 radical이 생기고, 또 다음 alkene에 붙어요. 작은 *monomer*(단량체)가 수천 개 이어져 *polymer*(고분자)가 돼요. 과산화물과 HBr이 만나 Br이 끝에 붙는 것도 같은 원리예요.',r:[['ethene','polyethylene'],['chloroethene','PVC'],['styrene','polystyrene']],
st:`과산화물은 쉽게 갈라져 radical을 만들어요. 이 radical이 alkene의 π 결합에 붙어요.|C=C::ethene
π 전자 하나는 새 결합에 쓰이고 하나는 반대쪽 탄소에 남아요. 또 radical이니 다음 alkene에 붙어요.
수천 번 되풀이하면 긴 사슬이 돼요. 작은 조각이 *monomer*(단량체), 긴 사슬이 *polymer*(고분자)예요.|CCCCCCCC::polyethylene의 한 토막
HBr에 과산화물을 넣으면 Br·이 먼저 alkene 끝에 붙어요. 더 안정한 radical이 안쪽에 남기 때문이에요. 그래서 결과가 Markovnikov와 반대예요.|CCCBr!*3::Br이 끝에`,ask:['propene에 HBr과 과산화물을 쓰면?','1-bromo\u200bpropane','2-bromo\u200bpropane','1,2-dibromo\u200bpropane']}],
q:`0|What is a radical?|radical은 무엇일까요?|It has one unpaired electron~짝 없는 전자 하나를 가진 것|It has only a lone pair~전자쌍만 가진 것~짝이 있으면 radical이 아니에요.|A carbon with a positive charge~양전하를 띤 탄소~그것은 carbocation이에요.|A carbon with a negative charge~음전하를 띤 탄소~그것은 carbanion이에요.|점 하나를 떠올리세요.|unpaired electron(짝 없는 전자)이 하나 있어요.
1|In which step are two radicals made from a neutral molecule?|중성 분자에서 radical 둘이 생기는 단계는 무엇일까요?|Initiation~개시|Propagation~전파~하나가 들어가 하나가 나와요.|Termination~종결~둘이 만나 사라져요.|Hydration~수화~물이 붙는 반응이에요.|맨 처음 단계예요.|빛이나 열이 결합을 반으로 갈라 시작해요.
1|Two methyl radicals join to form ethane. Which step is this?|methyl radical 둘이 만나 ethane이 돼요. 어느 단계일까요?|Termination~종결|Initiation~개시~radical이 생기는 단계예요.|Propagation~전파~radical 수가 그대로여야 해요.|Elimination~제거~이중결합이 안 생겨요.|radical 수가 어떻게 됐나요?|radical이 둘에서 0으로 줄어 끝나요.
2|2-methylpropane reacts with Br2 and light. What is the major product?|2-methylpropane이 Br2와 빛으로 반응해요. 주생성물은 무엇일까요?|2-bromo-2-methylpropane|1-bromo-2-methylpropane~~Br은 3차 H를 골라 떼요.|2-methylpropene~~halogen이 붙는 반응이에요.|2-bromobutane~~탄소 뼈대는 바뀌지 않아요.|가장 안정한 radical을 떠올리세요.|3차 radical을 거쳐 3차 탄소에 Br이 붙어요.|CC(C)C
2|Why is Br2 more selective than Cl2?|Br2는 왜 Cl2보다 선택적일까요?|Br radical is less reactive~Br radical이 덜 활발해서|Br radical is smaller~Br radical이 더 작아서~Br이 더 커요.|Br2 needs no light~Br2는 빛이 필요 없어서~둘 다 빛이나 열이 필요해요.|Br radical has a charge~Br radical이 전하를 띠어서~radical은 중성이에요.|급한 쪽과 느긋한 쪽을 떠올리세요.|덜 활발해서 안정한 radical 쪽을 골라요.
3|HBr adds to propene with peroxides. Where does Br go?|과산화물과 함께 HBr이 propene에 붙어요. Br은 어디로 갈까요?|The end carbon~끝 탄소|The middle carbon~가운데 탄소~과산화물이 없을 때예요.|Both carbons~두 탄소 모두~HBr에는 Br이 하나예요.|The methyl carbon~methyl 탄소~이중결합에 붙어요.|Br radical이 먼저 붙어요.|Br·이 끝에 붙어 안정한 2차 radical을 남겨요.|CC=C
3|What is the monomer of polyethylene?|polyethylene의 단량체는 무엇일까요?|ethene~ethene|ethane~ethane~π 결합이 있어야 이어져요.|ethanol~ethanol~OH가 없어요.|propene~propene~그것은 polypropylene이에요.|이름 속 ethylene의 다른 이름이에요.|ethylene은 ethene이에요.`,
es:`Why does radical bromination give mainly one product while chlorination gives a mixture?|radical bromination은 왜 주로 한 생성물을 주고 염소화는 섞인 것을 줄까요?|Br radical이 덜 활발함을 말한다;radical 안정성을 말한다;Cl은 덜 고름을 말한다|Br·은 덜 활발해서 H를 떼는 단계가 어렵고, 전이 상태가 radical을 많이 닮아요. 그래서 안정한 3차 radical 쪽만 골라요. Cl·은 활발해서 어느 H든 쉽게 떼어 여러 생성물이 섞여요.`},
// ───────── 7부 ─────────
{t:['halide와 Grignard','alcohol을 바꾸고 탄소를 친핵체로 뒤집어요','alcohol에서 halide 만들기(HX, SOCl2, PBr3), Grignard 시약, 양성자와의 반응, Gilman 시약 짝지음'],pic:'CCBr',goal:'alcohol을 halide로, halide를 Grignard 시약으로 바꿀 수 있어요',life:'Grignard는 이 시약으로 1912년 노벨상을 받았어요. 지금도 향료와 약을 만드는 공장에서 큰 통으로 쓰여요.',pre:[13],
k:['3차 alcohol은 HX, 1·2차는 SOCl2나 PBr3','R–X + Mg → RMgX, 탄소가 δ−','Grignard는 물을 만나면 R–H가 된다','R2CuLi는 R–X와 만나 C–C를 잇는다'],
c:[{h:'OH를 좋은 이탈기로',e:'Alkyl halides from alcohols',p:'OH⁻는 나쁜 이탈기라 그냥은 안 떠나요. 3차 alcohol은 HX로, 1차와 2차는 *thionyl chloride* SOCl2나 *phosphorus tribromide* PBr3로 바꿔요.',r:[['3차 + HCl, HBr','SN1, 빠름'],['1·2차 + SOCl2','염화물'],['1·2차 + PBr3','bromide']],
st:`alcohol의 OH를 Br로 바꾸고 싶어요. 그런데 OH⁻는 센 염기라 혼자 떠나기 싫어해요.|CCO!*2::나쁜 이탈기
산을 넣으면 OH가 H⁺를 받아 물이 돼요. 물은 기꺼이 떠나요. 3차 alcohol은 이 길로 SN1이 돼요.|CC(C)(C)O!*4::3차 alcohol
1차와 2차는 산만으로 느리고 자리옮김도 걱정돼요. 그래서 SOCl2나 PBr3를 써요. 산소를 좋은 이탈기로 바꾼 뒤 SN2로 들어가요.|CCO::앞&&CCBr::PBr3 뒤
SN2라서 carbocation이 없어요. 자리옮김이 없고 입체는 뒤집혀요.`,ask:['1차 alcohol을 bromide로 바꾸는 좋은 시약은?','PBr3','NaBr','Br2']},
{h:'탄소의 성격을 뒤집기',e:'Grignard reagent',p:'halide에 Mg를 넣으면 *Grignard reagent*, RMgX가 돼요. 탄소가 δ+에서 δ−로 바뀌어 친핵체이자 센 염기가 돼요.',r:[['R–Br','탄소 δ+, 친전자체'],['R–MgBr','탄소 δ−, 친핵체']],
st:`halide의 탄소는 Br에게 전자를 빼앗겨 δ+예요. 그래서 늘 공격을 받는 쪽이었어요.|CCBr!*1::δ+ 탄소
*ether* 속에서 Mg를 넣으면 Mg가 C와 Br 사이로 들어가요. 금속은 전자를 내주는 원소라 이번에는 탄소가 전자를 얻어요.
그래서 탄소가 δ−가 돼요. 공격받던 탄소가 공격하는 탄소로 바뀐 거예요. 이것이 *Grignard reagent*예요.
나중에 C=O를 공격해 탄소를 이을 때 주인공이 돼요. 2학기의 큰 줄기예요.`,ask:['CH3CH2MgBr에서 Mg에 붙은 탄소는?','δ−, 친핵체','δ+, 친전자체','전하 치우침 없음']},
{h:'물이 닿으면 끝',e:'Protonation',p:'Grignard 시약은 아주 센 염기라 물이나 alcohol의 H를 바로 떼어 alkane이 돼요. 그래서 마른 기구와 ether를 써요. 거꾸로 이용하면 halogen을 H로 바꿀 수 있어요.',m:[['CCBr','Mg, 그다음 H2O'],['CC','ethane']],
st:`alkane의 pKa는 50이 넘어요. 그 짝염기와 같은 Grignard 시약은 엄청나게 센 염기예요.
물을 만나면 H를 바로 빼앗아 R–H가 돼요. 애써 만든 시약이 사라지는 거예요.|CC::ethane이 되어 버림
그래서 O–H, N–H, COOH가 있는 분자로는 만들 수 없어요. 자기 H를 스스로 떼어 버리니까요.
일부러 물을 넣으면 쓸모가 생겨요. Br을 H로 바꾸는 방법이 되고, 무거운 물 D2O를 쓰면 그 자리에 D가 표시돼요.`,ask:['CH3CH2MgBr에 물을 넣으면?','ethane','ethanol','bromoethane']},
{h:'탄소끼리 짝지어 주기',e:'Organocopper coupling',p:'구리를 쓴 *Gilman reagent*, R2CuLi는 다른 halide와 만나 R–R′를 만들어요. 새 C–C 결합이 생기는 *coupling*(짝지음)이에요.',r:[['만들기','2 RLi + CuI'],['반응','R2CuLi + R′X → R–R′']],
st:`탄소를 잇는 방법을 하나 더 배워요. 이번에는 구리예요.
Grignard 시약은 halide와 잘 이어지지 않아요. 구리를 쓴 *Gilman reagent*, R2CuLi는 잘 이어져요.
R이 halogen의 자리로 들어가 R–R′가 돼요. methyl을 쓰면 탄소 하나를 붙이는 거예요.|CCCCBr::1-bromobutane&&CCCCC::(CH3)2CuLi 뒤
두 조각을 이어 붙인다고 해서 *coupling*(짝지음)이라고 불러요.`,ask:['(CH3)2CuLi와 1-bromobutane이 만나면?','pentane','butane','hexane']}],
q:`0|Which reagent turns ethanol into bromoethane without rearrangement?|자리옮김 없이 ethanol을 bromoethane으로 바꾸는 시약은 무엇일까요?|PBr3~phosphorus tribromide|NaOH~sodium hydroxide~OH를 떼지 못해요.|H2 with Pd~H2와 Pd~π 결합이 없어요.|NaBr in water~물 속 NaBr~OH⁻는 혼자 떠나지 않아요.|산소를 좋은 이탈기로 바꿔야 해요.|PBr3가 O를 좋은 이탈기로 바꾸고 Br⁻가 SN2로 들어가요.
0|Which alcohol reacts fastest with HCl?|HCl과 가장 빨리 반응하는 alcohol은 무엇일까요?|2-methylpropan-2-ol~2-methylpropan-2-ol|ethanol~ethanol~1차 carbocation은 거의 안 생겨요.|butan-1-ol~butan-1-ol~1차예요.|propan-2-ol~propan-2-ol~2차라 더 느려요.|가장 안정한 carbocation을 찾으세요.|3차라 SN1이 빨라요.
1|In CH3MgBr, what is the charge on carbon?|CH3MgBr에서 탄소의 전하는 어떨까요?|Partly negative~조금 음전하|Partly positive~조금 양전하~CH3Br일 때예요.|Exactly zero~정확히 0~Mg와 C는 치우쳐 있어요.|A full +1~완전한 +1~전자를 얻는 쪽이에요.|금속은 전자를 내주나요, 당기나요?|Mg가 전자를 내주어 탄소가 δ−예요.
2|CH3CH2MgBr meets water. What forms?|CH3CH2MgBr이 물을 만나요. 무엇이 생길까요?|ethane~ethane|ethanol~ethanol~OH가 아니라 H를 가져가요.|ethene~ethene~제거가 아니에요.|butane~butane~둘이 이어지지 않아요.|센 염기가 물에서 무엇을 떼나요?|탄소가 물의 H를 떼어 ethane이 돼요.
2|Why must the flask be dry when making a Grignard reagent?|Grignard 시약을 만들 때 플라스크가 왜 말라 있어야 할까요?|Water destroys the reagent~물이 시약을 없애서|Water makes it too cold~물이 너무 차게 해서~온도 문제가 아니에요.|Mg dissolves in water~Mg가 물에 녹아서~문제는 RMgX예요.|Ether burns in water~ether가 물에서 타서~물에서는 타지 않아요.|센 염기와 물이 만나면?|RMgX가 물의 H를 떼어 R–H로 사라져요.
3|(CH3)2CuLi reacts with 1-bromohexane. What is the product?|(CH3)2CuLi가 1-bromohexane과 반응해요. 생성물은 무엇일까요?|heptane~heptane|hexane~hexane~탄소가 하나 늘어요.|octane~octane~CH3는 하나만 붙어요.|hex-1-ene~hex-1-ene~제거가 아니라 짝지음이에요.|6 + 1을 하세요.|CH3가 Br 자리에 들어가 탄소 7개가 돼요.
1|Which molecule cannot be turned into a Grignard reagent?|Grignard 시약으로 만들 수 없는 분자는 무엇일까요?|HOCH2CH2Br|CH3CH2Br~~H를 내놓을 자리가 없어 괜찮아요.|CH3Br~~가장 간단한 예예요.|CH3CH2CH2Br~~1차 halide라 잘 돼요.|O–H가 있는 분자를 찾으세요.|자기 O–H의 H를 떼어 스스로 없어져요.`,
es:`How does magnesium change the reactivity of the carbon in CH3CH2Br?|Mg는 CH3CH2Br 탄소의 반응성을 어떻게 바꿀까요?|처음에 δ+임을 말한다;Mg를 넣으면 δ−가 됨을 말한다;친핵체나 센 염기가 됨을 말한다|Br은 전자를 당겨 탄소를 δ+로 만들지만, Mg는 전자를 내주어 탄소를 δ−로 만들어요. 그래서 공격받던 탄소가 친핵체이자 센 염기로 바뀌어 물의 H도 떼어요.`},

{t:['치환이냐 제거냐','SN1, SN2, E1, E2를 한 번에 가려요','기질 차수·염기성·친핵성·부피·온도로 주된 길 예측, 고리에서의 E2'],pic:'CC(C)Br',goal:'기질과 시약을 보고 네 길 가운데 하나를 고를 수 있어요',life:'약을 만드는 공장에서는 원하지 않는 제거 생성물이 곧 버리는 돈이에요. 그래서 시약과 온도를 이 표대로 골라요.',pre:[13,14],
k:['기질을 먼저, 시약을 다음에, 온도를 마지막에','1차는 SN2, 부피 큰 염기면 E2','3차는 센 염기면 E2, 약하면 SN1과 E1','2차는 센 염기 E2, 약염기 좋은 친핵체 SN2'],
c:[{h:'시약을 네 무리로 나누기',e:'Base or nucleophile',p:'같은 시약도 탄소를 치면 친핵체, H를 떼면 염기예요. *basicity*(염기성)와 *nucleophilicity*(친핵성)를 따로 보고 넷으로 나눠요.',r:[['친핵체만','I⁻, Br⁻, CN⁻, RS⁻'],['센 염기이자 친핵체','OH⁻, CH3O⁻'],['센 염기, 부피 큼','tert-butoxide'],['둘 다 약함','H2O, ROH']],
st:`네 길이 헷갈리는 이유는 한 시약이 두 일을 할 수 있어서예요. 탄소를 치면 치환, H를 떼면 제거예요.
H를 떼는 힘이 *basicity*(염기성), 탄소를 빨리 치는 힘이 *nucleophilicity*(친핵성)예요.
I⁻는 탄소는 잘 치지만 염기로는 아주 약해요. tert-butoxide는 거꾸로예요. 센 염기인데 너무 커서 탄소에 못 들어가요.|CC(C)(C)[O-]::tert-butoxide, 부피 큰 염기
OH⁻와 CH3O⁻는 둘 다 잘해요. 그래서 기질을 봐야 정해져요. 물과 alcohol은 둘 다 약해요.`,ask:['탄소만 치고 H는 거의 안 떼는 것은?','I⁻','tert-butoxide','OH⁻']},
{h:'기질부터 보기',e:'Substrate first',p:'먼저 이탈기가 붙은 탄소의 차수를 세요. 1차는 거의 SN2이고, 3차는 SN2가 절대 안 돼요. 망설이는 것은 2차뿐이에요.',r:[['methyl','SN2'],['1차','SN2, 큰 염기면 E2'],['2차','시약이 정함'],['3차','E2, 또는 SN1과 E1']],
st:`순서를 정해 두면 흔들리지 않아요. 첫 번째 질문은 '몇 차인가'예요.
methyl에는 옆 탄소가 없어 뗄 beta H가 없어요. 그래서 제거가 아예 안 돼요. 답은 늘 SN2예요.|CBr::methyl
1차는 뒤가 트여 있어 SN2예요. 단, 시약이 tert-butoxide처럼 크면 E2로 바뀌어요.|CCCBr!*2::1차
3차는 뒤가 막혀 SN2가 안 돼요. 센 염기면 E2, 약한 것뿐이면 carbocation을 거쳐 SN1과 E1이 함께 나와요.|CC(C)(C)Br!*1::3차`,ask:['3차 기질에서 절대 일어나지 않는 것은?','SN2','E2','SN1']},
{h:'가장 헷갈리는 2차',e:'Secondary substrates',p:'2차에 OH⁻, CH3O⁻ 같은 센 염기를 쓰면 E2가 주로 일어나요. CN⁻, I⁻처럼 염기성이 약한 친핵체를 *polar aprotic*(극성 비양성자성) 용매에서 쓰면 SN2예요.',r:[['센 염기','E2'],['약염기, 좋은 친핵체','SN2'],['둘 다 약함','SN1과 E1, 느림']],
st:`2차 탄소는 들어가기도 애매하고 carbocation도 애매해요. 그래서 시약이 정해요.|CC(C)Br!*1::2차
센 염기가 오면 좁은 곳을 비집고 들어가느니 바깥쪽 H를 떼는 편이 쉬워요. 그래서 E2예요.|CC=C::CH3CH2O⁻와 만난 뒤
CN⁻나 I⁻는 염기성이 약해서 H에 관심이 적어요. acetone 같은 polar aprotic 용매에서는 SN2가 돼요.|CC(C)I::I⁻와 만난 뒤
물이나 alcohol만 있으면 이탈기가 혼자 떠날 때까지 기다려요. 느리지만 SN1과 E1이 섞여 나와요.`,ask:['2-bromopropane에 CH3CH2O⁻를 쓰면 주로?','E2','SN2','SN1']},
{h:'온도와 고리까지',e:'Heat and rings',p:'온도를 올리면 조각 수가 늘어나는 제거가 유리해져요. 고리에서 E2가 되려면 H와 이탈기가 모두 axial로 서서 정반대를 봐야 해요. 이것을 *trans-diaxial*이라고 해요.',r:[['heat','제거 쪽으로'],['고리의 E2','H와 이탈기가 둘 다 axial']],
st:`제거는 분자 하나가 여러 조각으로 나뉘어요. 조각이 늘면 *entropy*(무질서도)가 커지고, 뜨거울수록 그 효과가 커져요. 그래서 heat가 보이면 제거예요.
고리에서는 모양도 따져요. E2는 H와 이탈기가 정반대를 봐야 했어요. 고리에서 그런 짝은 축 방향끼리뿐이에요.|@chair::위로 선 a와 아래로 선 a
그래서 이탈기가 axial인 의자형으로 먼저 뒤집혀야 해요. 큰 가지 때문에 뒤집기 힘들면 E2가 아주 느려요.
이웃한 H 중에서도 이탈기와 trans인 것만 떼어져요. 그래서 Zaitsev와 다른 alkene이 나오기도 해요.`,ask:['고리의 E2에서 이탈기의 자리는?','axial','equatorial','상관없다']}],
q:`1|CH3CH2Br reacts with NaCN in acetone. Which path is followed?|CH3CH2Br이 acetone에서 NaCN과 반응해요. 어느 길로 갈까요?|SN2|E1~~1차는 carbocation이 안 생겨요.|SN1~~1차는 carbocation이 안 생겨요.|E2~~CN⁻는 H를 잘 떼지 않아요.|몇 차인지 먼저 보세요.|1차에 좋은 친핵체라 SN2예요.
1|(CH3)3CBr is mixed with NaOCH3. What is the main path?|(CH3)3CBr에 NaOCH3를 섞어요. 주된 길은 무엇일까요?|E2|SN2~~3차는 뒤쪽이 막혀 있어요.|SN1~~센 염기가 있으면 E2가 먼저예요.|Addition~첨가~이중결합이 없어요.|3차에 센 염기예요.|SN2는 안 되고 센 염기가 H를 떼어 E2예요.
2|2-bromopropane reacts with NaI in acetone. What is the product?|2-bromopropane이 acetone에서 NaI와 반응해요. 생성물은 무엇일까요?|2-iodopropane|propene~~I⁻는 약한 염기예요.|1-iodopropane~~자리는 바뀌지 않아요.|propane~~H가 들어갈 곳이 없어요.|I⁻는 염기일까요, 친핵체일까요?|약염기, 좋은 친핵체라 SN2로 I가 들어가요.
0|Why does tert-butoxide favor elimination?|tert-butoxide는 왜 제거를 더 일으킬까요?|It is too bulky to attack carbon~커서 탄소를 못 쳐서|It is a weak base~약한 염기라서~아주 센 염기예요.|It has no lone pair~전자쌍이 없어서~O⁻에 있어요.|It is a good leaving group~좋은 이탈기라서~시약이지 이탈기가 아니에요.|크기를 떠올리세요.|탄소에 못 들어가고 바깥쪽 H를 떼요.
3|A mixture of SN1 and E1 is heated. What happens to the ratio?|SN1과 E1이 섞인 반응을 가열해요. 비율은 어떻게 될까요?|More alkene forms~alkene이 늘어남|More substitution forms~치환이 늘어남~조각이 느는 쪽이 유리해져요.|Nothing changes~변화 없음~온도가 비율을 바꿔요.|Only SN2 occurs~SN2만 일어남~3차에서는 안 돼요.|조각 수가 느는 쪽이에요.|뜨거울수록 entropy가 커지는 제거가 유리해요.
3|In a cyclohexane E2 reaction, where must H and the leaving group be?|cyclohexane의 E2에서 H와 이탈기는 어디 있어야 할까요?|Both axial~둘 다 축 방향|Both equatorial~둘 다 적도 방향~서로 정반대를 보지 못해요.|On the same carbon~같은 탄소~이웃한 탄소여야 해요.|Anywhere on the ring~고리 어디든~방향이 맞아야 해요.|anti-periplanar가 되는 자리예요.|위아래로 선 축 방향끼리만 정반대예요.
1|Which substrate can never undergo elimination?|절대 제거가 일어날 수 없는 기질은 무엇일까요?|CH3Br|CH3CH2Br~~beta H가 셋 있어요.|(CH3)3CBr~~beta H가 아홉 있어요.|(CH3)2CHBr~~beta H가 여섯 있어요.|beta 탄소가 없는 것을 찾으세요.|탄소가 하나뿐이라 뗄 beta hydrogen이 없어요.`,
es:`2-bromobutane gives different main products with NaI in acetone and with NaOCH2CH3. Explain.|2-bromobutane은 acetone의 NaI와 NaOCH2CH3에서 주생성물이 달라요. 설명하세요.|2차 기질임을 말한다;I⁻는 약염기 친핵체라 SN2임을 말한다;ethoxide는 센 염기라 E2임을 말한다|2차라서 시약이 길을 정해요. I⁻는 염기성이 약한 좋은 친핵체라 SN2로 2-iodobutane을 줘요. ethoxide는 센 염기라 H를 떼어 E2로 but-2-ene을 주로 줘요.`},

{t:['합성 설계','목표에서 거꾸로 걸어 나와요','역합성 분석, 작용기 변환 지도, 사슬 늘리기, 위치·입체 조절, 여러 단계 순서 정하기'],pic:'CC#CCC',goal:'두세 단계짜리 합성 길을 거꾸로 찾아낼 수 있어요',life:'타미플루 같은 약도 이렇게 거꾸로 따져서 값싼 원료에서 시작하는 길을 찾아냈어요.',pre:[20,23,25],
k:['목표에서 거꾸로, 한 걸음씩','탄소 수부터 비교, 늘었다면 acetylide나 R2CuLi','그다음 작용기, 그다음 자리와 입체','다 정했으면 앞으로 걸으며 확인'],
c:[{h:'거꾸로 생각하기',e:'Retrosynthesis',p:'출발점에서 앞으로 가면 길이 너무 많아요. 목표에서 시작해 *"바로 앞 물질은 무엇이었나"*를 되묻는 것이 *retrosynthesis*(역합성)예요. 화살표는 ⇒를 써요.',r:[['목표','propan-2-ol'],['⇐ 바로 앞','propene'],['⇐ 그 앞','1-bromopropane']],
st:`미로는 출구에서 거꾸로 풀면 쉬워요. 합성도 그래요.
목표 분자를 보고 '이것을 한 번에 만들 수 있는 바로 앞 물질은?' 하고 물어요. 이 방법이 *retrosynthesis*(역합성)예요.|CC(O)C::목표
propan-2-ol은 propene에 물을 붙이면 돼요. 그러면 새 목표는 propene이에요.|CC=C::바로 앞
propene은 halide에서 E2로 만들어요. 이렇게 손에 있는 원료가 나올 때까지 되풀이해요.|CCCBr::그 앞`,ask:['역합성을 시작하는 곳은?','목표 분자','출발 물질','용매']},
{h:'첫 질문: 탄소 수가 늘었나',e:'Carbon skeleton',p:'출발 물질과 목표의 탄소 수를 먼저 세요. 늘었다면 C–C 결합을 만드는 반응이 꼭 들어가요. 지금까지 배운 것은 acetylide와 R2CuLi예요.',r:[['끝 alkyne + 1차 R–X','acetylide alkylation'],['R2CuLi + R′–X','짝지음'],['CN⁻ + 1차 R–X','탄소 하나 추가']],
st:`탄소를 세는 것이 가장 먼저예요. 뼈대는 가장 바꾸기 힘들거든요.
탄소 2개짜리 ethyne에서 hex-3-yne을 만들라고 해 볼게요. 2개에서 6개니 4개를 더 붙여야 해요.|CCC#CCC!*0,1,4,5::새로 붙일 탄소
ethyl을 양쪽에 하나씩 붙이면 돼요. NaNH2와 bromoethane을 두 번 되풀이해요.|C#C::출발&&CCC#C::한 번 뒤
탄소 수가 같다면 작용기만 바꾸면 되니 훨씬 쉬워요.`,ask:['탄소 수가 늘어야 할 때 꼭 필요한 것은?','C–C 결합을 만드는 반응','산화 반응','수화 반응']},
{h:'작용기 사이의 길',e:'Functional group map',p:'alkene은 네거리예요. halide, alcohol, alkane, diol로 모두 이어져요. 막히면 *"alkene을 거쳐 갈 수 있나"*를 먼저 물으세요.',r:[['R–X → alkene','센 염기, E2'],['alkene → alcohol','수화 또는 BH3'],['alkyne → alkene','Lindlar, 또는 Na와 NH3'],['alkene → alkyne','Br2, 그다음 NaNH2']],
st:`작용기를 바꾸는 길은 지도처럼 외워요. 자료의 반응 지도에서 다시 볼 수 있어요.
alkene은 네거리예요. 어디로든 갈 수 있고 어디서든 올 수 있어요.|CC=C!*1,2::가운데 역
alkene에서 alkyne으로도 갈 수 있어요. Br2를 붙인 뒤 센 염기로 HBr을 두 번 빼요.|CC(Br)CBr::Br2 뒤&&CC#C::NaNH2 뒤`,ask:['alkene을 alkyne으로 바꾸는 순서는?','Br2, 그다음 NaNH2','H2, 그다음 Br2','O3, 그다음 Zn']},
{h:'자리와 입체까지 맞추기',e:'Regio- and stereocontrol',p:'마지막으로 자리와 입체를 맞춰요. 자리를 고르는 것이 *regioselectivity*(위치 선택성), 입체를 고르는 것이 *stereoselectivity*(입체 선택성)예요.',r:[['OH를 안쪽에','수화, oxymercuration'],['OH를 끝에','BH3, 그다음 H2O2'],['cis alkene','H2, Lindlar'],['trans alkene','Na, NH3']],
st:`뼈대와 작용기가 맞았다면 이제 어디에, 어느 쪽으로 붙었는지를 봐요.
OH가 끝에 있어야 하면 BH3, 안쪽이면 물과 산이나 oxymercuration이에요. 이것이 *regioselectivity*(위치 선택성)예요.|CCCO!*3::BH3&&CC(O)C!*2::산과 물
cis alkene이 필요하면 Lindlar, trans면 Na와 NH3예요. 이것은 *stereoselectivity*(입체 선택성)예요.
다 정했으면 처음부터 앞으로 걸어 보세요. 단계마다 다른 작용기가 다치지 않는지 확인하면 끝이에요.`,ask:['alkyne에서 cis alkene이 필요해요. 무엇을 쓸까요?','H2, Lindlar','Na, NH3','Br2']}],
q:`0|In retrosynthesis, which question do you ask first?|역합성에서 맨 먼저 하는 질문은 무엇일까요?|What makes it in one step?~무엇이 한 번에 목표가 될까?|What is the cheapest solvent?~가장 싼 용매는?~길을 정한 뒤의 일이에요.|What color is the target?~목표의 색은?~구조와 상관없어요.|How long does it take?~얼마나 걸릴까?~길을 정한 뒤의 일이에요.|바로 앞 물질을 찾으세요.|목표를 한 번에 만드는 바로 앞 물질을 되물어요.
1|Ethyne must become but-1-yne. Which reagents are needed?|ethyne을 but-1-yne으로 바꿔야 해요. 필요한 시약은 무엇일까요?|NaNH2, then CH3CH2Br|H2, then CH3CH2Br~~H2는 삼중결합을 없애요.|NaOH, then CH3Br~~염기가 약하고 탄소도 부족해요.|Br2, then NaNH2~~탄소 수가 늘지 않아요.|탄소 2개가 늘어야 해요.|acetylide를 만들고 ethyl을 붙여요.|C#C
2|How can propene be turned into propyne?|propene을 propyne으로 어떻게 바꿀까요?|Br2, then excess NaNH2~Br2, 그다음 넉넉한 NaNH2|HBr, then NaOH~HBr, 그다음 NaOH~다시 propene이나 alcohol이 돼요.|H2 with Pd~H2와 Pd~propane이 돼요.|O3, then Zn~O3, 그다음 Zn~잘려 버려요.|HBr을 두 번 빼려면 Br이 둘 있어야 해요.|Br2를 붙이고 HBr을 두 번 빼요.
3|You need hexan-1-ol from hex-1-ene. Which reagents do you choose?|hex-1-ene에서 hexan-1-ol이 필요해요. 어떤 시약을 고를까요?|BH3, then H2O2 and OH-~BH3, 그다음 H2O2와 OH⁻|H2O and H2SO4~물과 황산~OH가 안쪽에 붙어요.|Hg(OAc)2, then NaBH4~mercuric acetate, 그다음 NaBH4~OH가 안쪽에 붙어요.|OsO4~osmium tetroxide~OH가 둘 붙어요.|OH가 끝에 있어야 해요.|끝에 붙이는 것은 hydroboration이에요.
3|Which sequence gives cis-hex-3-ene from hex-3-yne?|hex-3-yne에서 cis-hex-3-ene을 주는 것은 무엇일까요?|H2 with Lindlar catalyst~H2와 Lindlar 촉매|Na in liquid NH3~액체 ammonia 속 Na~trans가 돼요.|H2 with Pd~H2와 Pd~hexane까지 가요.|HBr, one mole~HBr 1몰~Br이 붙어요.|같은 면에서 한 번만 붙여야 해요.|Lindlar는 syn으로 한 번만 붙여 cis예요.|CCC#CCC
2|1-bromobutane must become butan-2-ol. What is the best plan?|1-bromobutane을 butan-2-ol로 바꿔야 해요. 가장 좋은 계획은 무엇일까요?|tert-Butoxide, then H2O and acid~tert-butoxide, 그다음 물과 산|NaOH only~NaOH만~butan-1-ol이 돼요.|Mg, then H2O~Mg, 그다음 물~butane이 돼요.|H2O2 only~H2O2만~산화만 하려 해요.|alkene을 거쳐 가세요.|E2로 but-1-ene을 만들고 Markovnikov 수화를 해요.
1|The target has three more carbons than the starting alkyne. What must the plan include?|목표는 출발 alkyne보다 탄소가 3개 많아요. 계획에 꼭 있어야 할 것은 무엇일까요?|A step that makes a C–C bond~C–C 결합을 만드는 단계|An ozonolysis step~오존 분해 단계~사슬을 잘라 버려요.|Only oxidation steps~산화 단계만~뼈대가 안 바뀌어요.|A resolution step~분할 단계~거울상을 나누는 일이에요.|뼈대가 커져야 해요.|탄소가 늘려면 acetylide 같은 탄소 잇기가 필요해요.`,
es:`Plan a synthesis of hexan-3-one from ethyne and any alkyl halides.|ethyne과 alkyl halide로 hexan-3-one을 만드는 계획을 세우세요.|탄소 수를 비교한다;NaNH2와 bromoethane을 두 번 쓴다고 말한다;수화로 ketone이 됨을 말한다|탄소 2개에서 6개로 늘어야 하니 NaNH2와 CH3CH2Br을 두 번 써서 hex-3-yne을 만들어요. 대칭이라 물과 산, 수은 촉매로 수화하면 hexan-3-one 하나만 나와요.`},

// ───────── 8부 2학기 미리보기 ─────────
{t:['alcohol과 ether','산소가 들어간 분자의 반응이에요','수소 결합과 산성도, 탈수, alcohol 산화(PCC, chromic acid), Williamson ether 합성, epoxide 열기'],pic:'CCOCC',goal:'alcohol을 산화하고 ether를 만드는 시약을 고를 수 있어요',life:'음주 측정기는 예전에 ethanol이 산화되며 chromium의 색이 주황에서 초록으로 바뀌는 것을 이용했어요.',pre:[25,8],
k:['1차 → aldehyde(PCC) → acid, 2차 → ketone','3차 alcohol은 산화되지 않는다','alkoxide + 1차 R–X → ether','epoxide: 염기는 덜 붐비는 쪽, 산은 더 치환된 쪽'],
c:[{h:'alcohol의 두 얼굴',e:'Alcohols',p:'alcohol은 *hydrogen bond*(수소 결합) 때문에 끓는점이 높아요. H를 내놓으면 *alkoxide*가 되어 센 염기이자 친핵체이고, 산 속에서는 물로 떠날 수 있어요.',r:[['pKa','약 16–18'],['+ Na','alkoxide, H2'],['+ H2SO4, 가열','alkene, H2O']],
st:`alcohol끼리는 O–H의 H가 옆 분자의 O에 살짝 붙어요. 이 *hydrogen bond*(수소 결합) 때문에 끓이기 힘들어요.|CCO!l*2::O에 전자쌍 둘
sodium 금속을 넣으면 H를 내놓고 *alkoxide*, RO⁻가 돼요. 센 염기이자 좋은 친핵체예요.|CC[O-]::ethoxide
산을 넣고 가열하면 OH가 물이 되어 떠나요. 옆의 H까지 빠지면 alkene이에요. 물이 빠진다고 *dehydration*(탈수)이라고 해요.|CC(C)(C)O::앞&&CC(C)=C::H2O가 빠진 뒤`,ask:['alcohol에 산을 넣고 가열하면 주로?','alkene과 물','alkane과 물','ketone']},
{h:'alcohol의 산화',e:'Oxidation of alcohols',p:'OH가 붙은 탄소의 H가 몇 개인지가 전부예요. 1차는 *aldehyde*를 거쳐 acid까지, 2차는 *ketone*까지, 3차는 산화되지 않아요. *PCC*는 aldehyde에서 멈춰요.',r:[['1차 + PCC','aldehyde'],['1차 + chromic acid','carboxylic acid'],['2차','ketone'],['3차','반응 없음']],
st:`C=O를 만들려면 O의 H와 탄소의 H를 하나씩 떼야 해요. 그래서 OH 달린 탄소의 H를 세면 답이 나와요.|CCO!h*1::H 둘, 1차
2차는 H가 하나예요. 한 번 떼고 나면 ketone에서 끝이에요.|CC(O)C::2차&&CC(C)=O::ketone
1차는 H가 둘이에요. 한 번 떼면 aldehyde, 물이 있으면 한 번 더 가서 acid가 돼요. 물 없이 *PCC*를 쓰면 aldehyde에서 멈춰요.|CC=O::PCC&&CC(=O)O::chromic acid
3차는 뗄 H가 없어요. 그래서 그대로예요.|CC(C)(C)O!*1::H가 없음`,ask:['propan-2-ol을 산화하면?','propanone','propanal','propanoic acid']},
{h:'ether 만들기',e:'Williamson ether synthesis',p:'alkoxide가 halide를 SN2로 공격하면 *ether*가 돼요. 이것이 *Williamson ether synthesis*예요. halide는 1차여야 해요.',r:[['시약','RO⁻ + 1차 R′–X'],['주의','3차 R′–X는 E2'],['ether의 성질','반응을 잘 안 함']],
st:`O의 양쪽에 탄소를 달면 ether예요. 한쪽은 alkoxide, 한쪽은 halide로 준비해요.|CC[O-]::친핵체&&CBr!*0::공격받는 탄소
SN2로 이어지면 끝이에요. 이 방법이 *Williamson ether synthesis*예요.|CCOC!*2,3::새 C–O 결합
SN2니까 halide 쪽이 좁으면 안 돼요. tert-butyl methyl ether를 만든다면 tert-butyl은 alkoxide 쪽, methyl은 halide 쪽이에요.|CC(C)(C)OC::짝을 잘 골라야 함
ether는 반응을 잘 안 해서 용매로 많이 써요. Grignard 시약도 ether 속에서 만들었어요.`,ask:['tert-butyl methyl ether를 만들 halide는?','CH3Br','(CH3)3CBr','(CH3)2CHBr']},
{h:'삼각 고리 열기',e:'Opening epoxides',p:'*epoxide*는 고리 무리 때문에 쉽게 열려요. 염기성이면 SN2처럼 덜 붐비는 탄소를, 산성이면 + 전하를 더 나눠 가진 탄소를 쳐요. 언제나 반대편에서 들어와요.',r:[['염기성','덜 붐비는 쪽'],['산성','더 치환된 쪽'],['입체','anti, 뒤쪽 공격']],
st:`보통 ether는 튼튼해요. 그런데 삼각형은 각이 좁아서 튀어 나가고 싶어 해요.|CC1CO1!*1,2::어느 탄소를 칠까요?
센 친핵체가 오면 SN2예요. 덜 붐비는 쪽으로 들어가요.|CC(O)COC::CH3O⁻가 끝을 침
산이 있으면 O가 먼저 H⁺를 받아 떠날 준비를 해요. 두 탄소가 +를 나눠 갖는데 3차 쪽이 더 많이 가져요. 그래서 약한 친핵체는 그쪽을 쳐요.|CC1(C)CO1!*1::산에서 치는 곳`,ask:['염기성에서 친핵체가 치는 곳은?','덜 붐비는 탄소','더 치환된 탄소','산소']}],
q:`1|Which alcohol cannot be oxidized by chromic acid?|chromic acid로 산화되지 않는 alcohol은 무엇일까요?|2-methylpropan-2-ol~2-methylpropan-2-ol|ethanol~ethanol~1차라 acid까지 가요.|propan-2-ol~propan-2-ol~2차라 ketone이 돼요.|butan-1-ol~butan-1-ol~1차라 acid까지 가요.|OH 달린 탄소에 H가 없는 것이에요.|3차는 떼어 낼 H가 없어요.
1|Which reagent stops at the aldehyde?|aldehyde에서 멈추는 시약은 무엇일까요?|PCC~pyridinium chlorochromate|Chromic acid in water~물 속 chromic acid~acid까지 가요.|H2 with Pd~H2와 Pd~환원제예요.|Na metal~sodium 금속~alkoxide를 만들어요.|물이 없어야 멈춰요.|물 없이 쓰는 PCC는 aldehyde에서 멈춰요.
2|Which pair makes tert-butyl methyl ether well?|tert-butyl methyl ether를 잘 만드는 짝은 무엇일까요?|tert-Butoxide and CH3Br~tert-butoxide와 CH3Br|CH3O- and (CH3)3CBr~CH3O⁻와 (CH3)3CBr~3차라 E2가 일어나요.|CH3OH and Br2~CH3OH와 Br2~C–O를 못 이어요.|CH3Br and H2O~CH3Br과 물~methanol이 돼요.|SN2를 받을 쪽이 넓어야 해요.|halide가 methyl이라 SN2가 잘 돼요.
3|CH3O- opens 1,2-epoxypropane. Which carbon does it attack?|CH3O⁻가 1,2-epoxypropane을 열어요. 어느 탄소를 칠까요?|The CH2 end~끝의 CH2|The CH carbon~가운데 CH~산성일 때 더 유리해요.|The CH3 carbon~CH3 탄소~고리 밖이에요.|The oxygen~산소~전자가 많은 곳이에요.|SN2는 넓은 쪽을 좋아해요.|염기성에서는 덜 붐비는 CH2를 쳐요.|CC1CO1
0|What forms when ethanol reacts with sodium metal?|ethanol이 sodium 금속과 반응하면 무엇이 생길까요?|Sodium ethoxide and H2~sodium ethoxide와 H2|Ethane and NaOH~ethane과 NaOH~C–O는 그대로예요.|Ethene and water~ethene과 물~산과 가열일 때예요.|Ethanal and NaH~ethanal과 NaH~산화가 아니에요.|O–H의 H가 떨어져요.|H가 H2로 나가고 alkoxide가 남아요.|CCO
0|Why does ethanol boil higher than dimethyl ether?|ethanol은 왜 dimethyl ether보다 높은 온도에서 끓을까요?|It forms hydrogen bonds~수소 결합을 해서|It is heavier~더 무거워서~분자량이 같아요.|It has a double bond~이중결합이 있어서~둘 다 없어요.|It is an ion~이온이라서~둘 다 중성이에요.|O–H가 있는 쪽을 보세요.|O–H끼리 hydrogen bond(수소 결합)를 해요.
1|Cyclohexanol is oxidized. What is the product?|cyclohexanol을 산화해요. 생성물은 무엇일까요?|cyclohexanone~cyclohexanone|cyclohexane~cyclohexane~그것은 환원이에요.|cyclohexene~cyclohexene~그것은 탈수예요.|hexanoic acid~hexanoic acid~고리는 열리지 않아요.|몇 차 alcohol인가요?|2차라서 ketone이 돼요.|OC1CCCCC1`,
es:`Why can PCC give an aldehyde while aqueous chromic acid gives a carboxylic acid?|PCC는 aldehyde를 주는데 물 속 chromic acid는 왜 carboxylic acid를 줄까요?|1차 alcohol이 aldehyde를 거침을 말한다;물이 더해짐을 말한다;PCC는 물이 없어 멈춤을 말한다|1차 alcohol은 먼저 aldehyde가 돼요. 물이 있으면 aldehyde에 물이 붙어 OH가 새로 생기고, 이것이 한 번 더 산화돼 acid가 돼요. PCC는 물 없는 용매에서 써서 aldehyde에서 멈춰요.`},

{t:['conjugated diene','이중결합이 한 칸 건너 있을 때 생기는 일이에요','conjugation 안정성, 1,2-와 1,4-첨가, 속도론적·열역학적 조절, Diels–Alder 반응, UV'],pic:'C=CC=C',goal:'1,2-첨가와 1,4-첨가를 가르고 Diels–Alder 생성물을 알아볼 수 있어요',life:'당근의 주황색은 이중결합 11개가 한 칸씩 건너 이어진 beta-carotene 때문이에요.',pre:[6,15,16],
k:['한 칸 건너 있으면 conjugated, 더 안정','차가우면 1,2, 뜨거우면 1,4','diene(s-cis) + dienophile → 6원자 고리','conjugation이 길수록 긴 파장의 빛을 흡수'],
c:[{h:'한 칸 건너 나란히',e:'Conjugated diene',p:'이중결합이 단일결합 하나를 사이에 두고 있으면 *conjugated*라고 해요. p orbital 넷이 이어져 전자가 퍼지고 더 안정해요.',r:[['C=C–C=C','conjugated, 안정'],['C=C–C–C=C','isolated, 보통'],['C=C=C','cumulated, 불안정']],
st:`이중결합이 둘인 분자가 *diene*이에요. 둘 사이의 거리가 성격을 정해요.|C=CC=C!*0,1,2,3::buta-1,3-diene
단일결합 하나만 사이에 있으면 네 탄소의 p orbital이 모두 나란히 이어져요. 전자가 넷에 퍼져요. 이것이 *conjugated*예요.
그래서 가운데 단일결합이 보통보다 짧고, 수소화열도 예상보다 작아요. 안정하다는 증거예요.
두 칸 넘게 떨어지면 서로 남남이에요. 보통 alkene 둘과 똑같이 행동해요.|C=CCC=C::떨어져 있음`,ask:['conjugated diene은?','C=C–C=C','C=C–C–C=C','C=C=C']},
{h:'생성물이 둘 나오는 첨가',e:'1,2- and 1,4-addition',p:'HBr이 붙으면 *allylic carbocation*이 생겨 +가 2번과 4번에 퍼져요. Br⁻는 둘 중 어디든 붙어서 *1,2-addition*(1,2-첨가)과 *1,4-addition*(1,4-첨가)이 함께 나와요.',m:[['CC(Br)C=C','1,2-생성물'],['CC=CCBr','1,4-생성물']],
st:`H⁺가 끝 탄소에 붙으면 +가 바로 옆에 생겨요. 이중결합 옆의 +예요.|C[CH+]C=C!*1::2번에 +
이중결합 전자가 넘어오면 +는 4번으로 가요. 공명이에요. 이런 +를 *allylic carbocation*이라고 해요.|CC=C[CH2+]!*3::4번에 +
Br⁻는 2번에도 4번에도 붙을 수 있어요. 그래서 생성물이 둘이에요.|CC(Br)C=C::1,2-첨가&&CC=CCBr::1,4-첨가
1,4로 붙으면 이중결합이 가운데로 옮겨 가 있어요. 이것으로 알아보세요.`,ask:['1,4-첨가 생성물의 이중결합은?','가운데로 옮겨 감','그대로 끝에 있음','없어짐']},
{h:'빠른 길, 편한 길',e:'Kinetic and thermodynamic control',p:'차가우면 빨리 생기는 1,2가 많고 *kinetic control*(속도론적 조절)이라고 해요. 뜨거우면 되돌아갈 수 있어 더 안정한 1,4가 많고 *thermodynamic control*(열역학적 조절)이라고 해요.',r:[['0°C','1,2, 언덕이 낮음'],['40°C','1,4, 더 안정함']],
st:`두 생성물 중 어느 쪽이 많을까요? 온도가 정해요.
차가우면 한번 생긴 뒤 되돌아갈 힘이 없어요. 그래서 낮은 언덕을 넘는 1,2가 많아요. 빠르기가 이기는 *kinetic control*(속도론적 조절)이에요.
뜨거우면 생성물이 다시 carbocation으로 되돌아갔다 와요. 몇 번이고 오가다 보면 더 편한 쪽에 모여요.
1,4 쪽은 이중결합에 탄소가 둘 붙어 더 안정해요. 안정함이 이기는 *thermodynamic control*(열역학적 조절)이에요.|CC=CCBr!*1,2::탄소 둘이 붙은 alkene`,ask:['차가운 온도에서 주로 생기는 것은?','1,2-생성물','1,4-생성물','둘이 똑같이']},
{h:'한 번에 생기는 육각 고리',e:'Diels–Alder reaction',p:'conjugated diene과 *dienophile*이 만나면 6원자 고리가 한 번에 생겨요. 이것이 *Diels–Alder reaction*이에요. diene은 *s-cis* 모양이어야 하고 입체는 그대로 보존돼요.',m:[['C=CC=C','diene'],['C=CC=O','dienophile'],['O=CC1CC=CCC1','생성물']],
st:`탄소 4개짜리 diene과 2개짜리 alkene이 만나면 6개짜리 고리가 돼요.|C=CC=C::4개&&C=CC=O::2개
π 전자 여섯 개가 한 바퀴 돌며 자리를 바꿔요. 중간체 없이 한 번에 일어나요.
그래서 π 결합 셋이 하나로 줄고 σ 결합이 둘 생겨요. 남은 이중결합은 diene의 가운데에 있어요.|O=CC1CC=CCC1::새 육각 고리
짝이 되는 alkene을 *dienophile*이라고 해요. C=O처럼 전자를 당기는 가지가 있으면 빨라져요.
diene은 두 이중결합이 같은 쪽을 본 *s-cis* 모양이어야 해요. 그래야 양 끝이 닿아요. 한 번에 일어나니 dienophile의 cis는 cis로 남아요.`,ask:['Diels–Alder 반응으로 생기는 것은?','6원자 고리','5원자 고리','긴 사슬']}],
q:`0|Which diene is conjugated?|conjugated diene은 무엇일까요?|penta-1,3-diene|penta-1,4-diene~~사이에 단일결합이 둘이에요.|propa-1,2-diene~~이중결합이 붙어 있어요.|hexa-1,5-diene~~멀리 떨어져 있어요.|단일결합 하나만 사이에 있어야 해요.|1번과 3번이면 사이에 단일결합이 하나예요.
2|HBr adds to buta-1,3-diene at 0 °C. Which product is major?|0 °C에서 HBr이 buta-1,3-diene에 붙어요. 주생성물은 무엇일까요?|3-bromobut-1-ene|1-bromobut-2-ene~~따뜻할 때 많아요.|1-bromobutane~~이중결합이 하나 남아요.|2,3-dibromobutane~~HBr은 한 번만 붙었어요.|차가우면 빠른 쪽이에요.|kinetic control이라 1,2-첨가가 많아요.|C=CC=C
1|Why do two products form when HBr adds to a conjugated diene?|conjugated diene에 HBr이 붙을 때 왜 생성물이 둘일까요?|Two carbons share the cation~+를 두 탄소가 나눠서|HBr has two H atoms~HBr에 H가 둘이라서~하나뿐이에요.|The diene breaks in half~diene이 반으로 갈라져서~뼈대는 그대로예요.|Br adds before H~Br이 H보다 먼저 붙어서~H⁺가 먼저예요.|공명 구조를 그려 보세요.|allylic carbocation의 +가 2번과 4번에 퍼져요.
3|How many pi electrons move in a Diels-Alder reaction?|Diels–Alder 반응에서 움직이는 π 전자는 몇 개일까요?|6|4~~dienophile의 2개를 더하세요.|2~~diene의 4개를 더하세요.|8~~π 결합은 모두 셋이에요.|π 결합 수에 2를 곱하세요.|diene 4개와 dienophile 2개, 모두 6개예요.
3|What shape must the diene have to react?|diene이 반응하려면 어떤 모양이어야 할까요?|s-cis|s-trans~~양 끝이 너무 멀어요.|chair~의자형~고리의 모양이에요.|staggered~엇갈린 형태~단일결합 이야기예요.|양 끝이 같은 쪽을 봐야 해요.|s-cis라야 양 끝이 dienophile에 닿아요.
2|What does thermodynamic control mean?|열역학적 조절은 무슨 뜻일까요?|The more stable product wins~더 안정한 생성물이 이김|The faster product wins~더 빠른 생성물이 이김~그것은 kinetic control이에요.|No product forms~생성물이 없음~가열하면 잘 생겨요.|Only light matters~빛만 중요함~온도가 중요해요.|뜨거우면 되돌아갈 수 있어요.|오가다가 더 안정한 쪽에 모여요.
0|What happens to light absorption as conjugation gets longer?|conjugation이 길어지면 빛 흡수는 어떻게 될까요?|It moves to longer wavelength~긴 파장으로 옮겨 감|It moves to shorter wavelength~짧은 파장으로 옮겨 감~거꾸로예요.|It disappears~사라짐~오히려 색이 보여요.|It stays the same~그대로~길이에 따라 달라져요.|당근의 색을 떠올리세요.|길수록 에너지 간격이 줄어 긴 파장을 흡수하고 색이 보여요.`,
es:`Explain why temperature changes the product ratio when HBr adds to buta-1,3-diene.|buta-1,3-diene에 HBr이 붙을 때 온도가 왜 생성물 비율을 바꾸는지 설명하세요.|차가울 때 빠른 1,2를 말한다;뜨거울 때 되돌아감을 말한다;1,4가 더 안정한 이유를 말한다|차가우면 되돌아갈 힘이 없어 언덕이 낮은 1,2가 많아요. 뜨거우면 반응이 되돌아가며 평형을 이뤄, 이중결합에 탄소가 더 많이 붙은 안정한 1,4가 많아져요.`},

{t:['benzene과 방향족','유난히 안정한 육각 고리예요','방향족성, Hückel 규칙, 친전자성 방향족 치환 다섯 가지, 지향기와 활성화'],pic:'Cc1ccccc1',goal:'방향족인지 판단하고 두 번째 가지가 갈 자리를 맞힐 수 있어요',life:'아스피린, 해열제, 합성 섬유, 페트병의 원료가 모두 benzene 고리를 품고 있어요. 석유화학의 중심 물질이에요.',pre:[6,15],
k:['고리, 평평, 모두 p orbital, 전자 4n+2','benzene은 첨가보다 치환','주는 기는 ortho·para, 당기는 기는 meta','halogen은 느리지만 ortho·para'],
c:[{h:'유난히 편한 고리',e:'Aromaticity',p:'benzene은 이중결합 셋보다 훨씬 안정해요. 이런 성질이 *aromaticity*(방향족성)예요. 고리이고, 평평하고, 모든 원자에 p orbital이 있고, π 전자가 4n+2개여야 해요. 이 수 규칙이 *Hückel rule*이에요.',r:[['2, 6, 10개','aromatic'],['4, 8개','aromatic 아님']],
st:`benzene에 Br2를 넣어도 alkene처럼 바로 붙지 않아요. 이중결합이 셋이나 있어 보이는데 이상하죠?|c1ccccc1::benzene
π 전자 여섯 개가 고리 전체에 고르게 퍼져 있어서예요. 이 특별한 안정함이 *aromaticity*(방향족성)예요.
조건은 넷이에요. 고리일 것, 평평할 것, 모든 원자에 p orbital이 있을 것, π 전자가 2, 6, 10처럼 4n+2개일 것.
benzene은 6개라 맞아요. 사각 고리 cyclobutadiene은 4개라 안 맞아서 아주 불안정해요.`,ask:['방향족이 될 수 있는 π 전자 수는?','6개','4개','8개']},
{h:'붙지 않고 바꾼다',e:'Electrophilic aromatic substitution',p:'benzene은 안정함을 잃기 싫어서 첨가 대신 H를 하나 바꿔요. 이것이 *electrophilic aromatic substitution*(친전자성 방향족 치환)이에요. 센 친전자체를 만드는 촉매가 필요해요.',r:[['Br2, FeBr3','–Br'],['HNO3, H2SO4','–NO2'],['SO3, H2SO4','–SO3H'],['RCl, AlCl3','–R'],['RCOCl, AlCl3','–COR']],
st:`첨가를 하면 고리의 안정함이 깨져요. 그래서 benzene은 H 하나를 내주고 그 자리에 새것을 받아요.|c1ccccc1::앞&&Brc1ccccc1::Br로 바뀐 뒤
그런데 benzene은 느긋해서 보통 친전자체에는 꿈쩍도 안 해요. 촉매 FeBr3가 Br2를 더 사납게 만들어 줘요.
시약 다섯 가지만 외우면 돼요. Br, NO2, SO3H, 그리고 탄소를 붙이는 R과 COR이에요.
AlCl3로 탄소를 붙이는 두 가지를 *Friedel–Crafts reaction*이라고 해요.`,ask:['benzene이 Br2와 FeBr3를 만나면?','치환','첨가','제거']},
{h:'한 걸음씩 보기: benzene의 bromination',e:'Bromination of benzene',s:[
{p:'고리의 *pi electron*(π 전자)가 사나워진 Br을 잡아요. 여기서는 고리의 두 탄소만 그렸어요.',A:[['HC',70,92],['CH',150,92],['Br',110,34],['Br–FeBr₃',216,34]],B:[[0,1,2],[2,3]],R:[[[0,1],2,-24],[[2,3],3,-22]]},
{p:'한 탄소가 Br과 H를 함께 가지고 옆에 +가 생겼어요. Br⁻가 H⁺를 떼고 전자가 고리로 돌아와요.',A:[['⁺CH',76,70],['C',160,70],['Br',160,20],['H',160,112],['⁻Br',262,106]],B:[[0,1],[1,2],[1,3]],R:[[4,3,24],[[1,3],[0,1],26]]},
{p:'고리가 다시 방향족이 됐어요. H가 Br로 바뀐 *substitution*(치환)이에요.',A:[['HC',100,74],['C',184,74],['Br',184,24],['HBr',270,74]],B:[[0,1,2],[1,2]]}]},
{h:'두 번째 가지는 어디로',e:'Directing effects',p:'이미 있는 가지가 다음 자리를 정해요. 전자를 주는 기는 *ortho*와 *para*로, 당기는 기는 *meta*로 보내요. 이런 힘을 *directing effect*(지향 효과)라고 해요.',r:[['OH, OR, NH2, alkyl','ortho·para, 빨라짐'],['Cl, Br, I','ortho·para, 느려짐'],['NO2, C=O, CN, SO3H','meta, 느려짐']],
st:`가지 바로 옆이 *ortho*, 한 칸 건너가 *meta*, 정반대가 *para*예요.|Cc1ccccc1::toluene
전자를 밀어 주는 기가 있으면 ortho와 para에 +가 올 때 도와줄 수 있어요. 그래서 그 자리로 가요. 고리 전체도 더 활발해요.
전자를 당기는 기는 바로 옆에 +가 오는 것이 싫어요. 그나마 나은 meta로 보내요. 고리도 느려져요.|O=[N+]([O-])c1ccccc1::nitrobenzene
halogen은 별난 녀석이에요. 세게 당겨서 느리게 만들지만, 전자쌍으로 +를 도와줘서 자리는 ortho와 para예요.|Clc1ccccc1::chlorobenzene`,ask:['nitrobenzene에 Br2, FeBr3를 쓰면 Br은 어디로?','meta','ortho와 para','가지 위로']},
{h:'benzene 옆자리',e:'Benzylic position',p:'고리에 바로 붙은 탄소를 *benzylic position*이라고 해요. 여기에 생긴 +나 radical은 고리로 퍼져 안정해요. KMnO4는 이 자리의 사슬을 COOH로 바꿔요.',m:[['Cc1ccccc1','toluene'],['OC(=O)c1ccccc1','KMnO4 뒤']],
st:`고리 자체는 튼튼하지만 바로 옆 탄소는 특별히 활발해요. 이 자리가 *benzylic position*이에요.|CCc1ccccc1::고리에 붙은 CH2
여기에 +나 radical이 생기면 고리의 π 전자와 공명해 퍼져요. allylic과 같은 원리예요.
NBS와 빛을 쓰면 benzylic 자리에 Br이 붙어요. KMnO4를 쓰면 사슬 길이와 상관없이 COOH 하나만 남아요. benzylic H가 하나는 있어야 해요.`,ask:['ethylbenzene에 KMnO4를 쓰면?','benzoic acid','ethanol','cyclohexane']}],
q:`0|How many pi electrons does benzene have?|benzene의 π 전자는 몇 개일까요?|6|3~~π 결합이 셋이고 전자는 둘씩이에요.|12~~σ까지 세지 않아요.|4~~4개면 방향족이 아니에요.|π 결합 수에 2를 곱하세요.|3 × 2 = 6, 4n+2에서 n이 1이에요.|c1ccccc1
1|Why does benzene prefer substitution to addition?|benzene은 왜 첨가보다 치환을 좋아할까요?|It keeps its aromaticity~방향족성을 지켜서|It has no pi electrons~π 전자가 없어서~6개나 있어요.|It is a cation~양이온이라서~중성이에요.|It has sp3 carbons~sp3 탄소라서~모두 sp2예요.|첨가하면 무엇을 잃나요?|치환하면 고리의 특별한 안정함이 그대로 남아요.
1|Which reagents put a nitro group on benzene?|benzene에 nitro group을 붙이는 시약은 무엇일까요?|HNO3 and H2SO4~질산과 황산|Br2 and FeBr3~Br2와 FeBr3~Br이 붙어요.|SO3 and H2SO4~SO3와 황산~SO3H가 붙어요.|NaNO2 in water~물 속 NaNO2~센 친전자체가 안 생겨요.|질소가 든 센산을 찾으세요.|황산이 질산에서 NO2⁺를 만들어요.
3|Toluene reacts with HNO3 and H2SO4. Where does NO2 mainly go?|toluene이 질산, 황산과 반응해요. NO2는 주로 어디로 갈까요?|ortho and para~ortho와 para|meta only~meta만~당기는 기가 있을 때예요.|on the CH3 group~CH3에~고리에 붙어요.|it does not react~반응 안 함~benzene보다 빨라요.|CH3는 전자를 주나요?|alkyl은 전자를 주어 ortho와 para로 보내요.|Cc1ccccc1
3|Which group is a meta director?|meta로 보내는 기는 무엇일까요?|NO2~nitro group|OH~~전자쌍을 주는 기예요.|CH3~~전자를 밀어 주는 기예요.|Cl~~느리지만 ortho와 para로 보내요.|전자를 당기고 전자쌍이 없는 기예요.|NO2는 전자를 세게 당겨 meta로 보내요.
4|Propylbenzene is heated with KMnO4. What is the aromatic product?|propylbenzene을 KMnO4와 가열해요. 방향족 생성물은 무엇일까요?|benzoic acid~benzoic acid|propanoic acid~propanoic acid~고리가 없는 산이에요.|phenol~phenol~C–O가 고리에 붙지 않아요.|benzene~benzene~탄소 하나는 남아요.|사슬 길이와 상관없어요.|benzylic 탄소만 COOH로 남아요.|CCCc1ccccc1
0|Why is cyclobutadiene not aromatic?|cyclobutadiene은 왜 방향족이 아닐까요?|It has 4 pi electrons~π 전자가 4개라서|It is not a ring~고리가 아니라서~사각 고리예요.|It has no double bonds~이중결합이 없어서~둘 있어요.|It has too much oxygen~산소가 많아서~탄소와 수소뿐이에요.|4n+2에 넣어 보세요.|4는 4n+2가 아니에요.|C1=CC=C1`,
es:`Why does nitrobenzene react more slowly than benzene and give the meta product?|nitrobenzene은 왜 benzene보다 느리고 meta 생성물을 줄까요?|NO2가 전자를 당김을 말한다;고리가 덜 친핵적이 됨을 말한다;ortho·para의 +가 더 불안정함을 말한다|NO2가 전자를 세게 당겨 고리가 친전자체를 잡는 힘이 약해져요. ortho나 para로 붙으면 +가 NO2 바로 옆에 놓여 아주 불안정하니, 그나마 나은 meta로 가요.`},

{t:['구조 분석','기계가 준 그림으로 분자를 맞혀요','IR 작용기 봉우리, 13C와 1H NMR 신호 수·화학적 이동·적분·n+1 갈라짐, 질량 분석의 분자 이온과 동위원소'],pic:'CCOC(C)=O',goal:'봉우리 몇 개로 간단한 분자의 구조를 맞힐 수 있어요',life:'병원의 MRI는 NMR과 같은 원리예요. 몸속 물의 H가 내는 신호를 그림으로 바꿔요.',pre:[19,7],
k:['세 기계: MS는 무게, IR은 작용기, NMR은 이웃','IR: 1700은 C=O, 3300의 넓은 것은 O–H','신호 수 = 서로 다른 자리 수','이웃 H가 n개면 n+1개로 갈라짐','M+2가 1:1이면 Br, 3:1이면 Cl'],
c:[{h:'세 기계의 역할',e:'Three tools',p:'*mass spectrometry*(질량 분석)는 무게를, *infrared spectroscopy*(적외선 분광법)는 작용기를, *NMR spectroscopy*(핵자기 공명)는 탄소와 수소의 이어진 모습을 알려 줘요.',r:[['MS','분자량과 분자식'],['IR','어떤 작용기가 있나'],['NMR','무엇이 무엇 옆에 있나']],
st:`눈에 안 보이는 분자를 어떻게 알아낼까요? 성질이 다른 기계 셋에 물어봐요.
*mass spectrometry*(질량 분석)는 저울이에요. 분자가 전자를 하나 잃고 날아가는 모습에서 무게를 재요. 이 온전한 분자가 *molecular ion*(분자 이온), M⁺예요.
*infrared spectroscopy*(적외선 분광법), IR은 결합이 떨리는 소리를 들어요. 작용기마다 떨림이 달라요.
*NMR spectroscopy*(핵자기 공명)는 탄소와 수소가 어떤 이웃을 두었는지 알려 줘요. 가장 많은 것을 말해 줘요.`,ask:['어떤 작용기가 있는지 알려 주는 것은?','IR','저울','온도계']},
{h:'IR에서 꼭 볼 봉우리',e:'Infrared spectrum',p:'두 곳만 먼저 보세요. *1700 cm⁻¹* 근처의 센 봉우리는 C=O, *3300 cm⁻¹* 근처의 넓은 봉우리는 O–H예요. 단위는 *wavenumber*(파수)예요.',r:[['3200–3600, 넓음','O–H alcohol'],['2500–3300, 아주 넓음','O–H carboxylic acid'],['2100–2260','C≡C, C≡N'],['1670–1780, 셈','C=O'],['1640–1680','C=C']],
st:`결합은 용수철 같아요. 단단할수록, 매달린 원자가 가벼울수록 빨리 떨려요.
빨리 떨리면 *wavenumber*(파수) 숫자가 커요. 그래서 가벼운 H가 붙은 결합은 3000 근처, 무거운 것끼리는 작은 숫자예요.
먼저 1700을 보세요. 세고 뾰족하면 C=O가 있어요. 없으면 ketone, ester, acid는 모두 탈락이에요.|CC(C)=O!*1,3::1715 근처
그다음 3300을 보세요. 넓고 둥근 산이면 O–H예요. 수소 결합 때문에 넓어져요.|CCO!*2::3300 근처, 넓음
둘 다 있고 O–H가 2500까지 아주 넓게 퍼졌다면 carboxylic acid예요.`,ask:['1715에 세고 뾰족한 봉우리가 있어요. 무엇일까요?','C=O','O–H','C≡C']},
{h:'신호는 몇 개일까',e:'Number of signals',p:'서로 바꿔도 똑같은 자리를 *equivalent*(동등한)하다고 해요. 동등한 탄소끼리는 13C NMR에서 한 신호로 겹쳐요. 그래서 신호 수는 서로 다른 탄소의 수예요.',m:[['CCOCC','신호 2개'],['CC(C)=O','신호 2개']],
st:`대칭인 분자는 왼쪽과 오른쪽이 똑같아요. 기계도 구별하지 못해 한 신호로 보여 줘요.|CCOCC!*0,4::서로 똑같은 탄소
이렇게 자리가 똑같은 것을 *equivalent*(동등한)하다고 해요. diethyl ether는 탄소가 4개지만 종류는 둘이라 신호도 둘이에요.
propanone은 CH3 둘이 똑같고 C=O 탄소가 하나 더 있어요. 그래서 신호가 둘이에요.|CC(C)=O!*0,2::똑같은 CH3 둘
신호가 탄소 수보다 적으면 대칭이 숨어 있다는 뜻이에요.`,ask:['propane의 13C 신호는 몇 개인가요?','2개','3개','1개']},
{h:'1H NMR의 세 가지 정보',e:'Reading a proton NMR',p:'*chemical shift*(화학적 이동)는 이웃한 작용기를, *integration*(적분)은 H의 수를, 갈라진 수는 이웃 H의 수를 알려 줘요. 이웃 H가 n개면 n+1개로 갈라져요.',r:[['0.9–1.8 ppm','보통 C–H'],['2.0–2.7','C=O 옆'],['3.3–4.5','O나 halogen 옆'],['6.5–8','benzene 고리'],['9–10','aldehyde'],['10–13','COOH']],
st:`신호의 위치가 *chemical shift*(화학적 이동)예요. O나 Br처럼 전자를 당기는 원자 옆의 H일수록 큰 숫자로 가요.|CCO!h*1::O 옆, 약 3.6
신호의 넓이가 *integration*(적분)이에요. H가 몇 개인지 비율로 알려 줘요. CH3CH2OH라면 3 : 2 : 1이에요.
신호가 갈라진 수는 옆 탄소에 사는 H가 정해요. 옆에 H가 n개면 n+1개로 갈라져요. 이것이 *n + 1 rule*(n+1 규칙)이에요.
ethyl은 바로 알아봐요. CH3는 옆에 H가 2개라 세 줄, CH2는 옆에 3개라 네 줄이에요.|CCBr!h*0,1::세 줄과 네 줄
여섯 H짜리 두 줄과 한 H짜리 일곱 줄이 보이면 isopropyl이에요.|CC(C)Br!h*0,2::두 줄, H 6개`,ask:['옆 탄소에 H가 2개 있으면 몇 줄로 갈라지나요?','3줄','2줄','4줄']},
{h:'단서를 모아 맞히기',e:'Solving a structure',p:'순서는 분자식 → 불포화도 → IR의 작용기 → NMR의 조각 → 조각 맞추기예요. 질량 분석에서 두 칸 위의 봉우리가 같은 크기면 Br, 3분의 1이면 Cl이에요.',r:[['M : M+2 = 1 : 1','Br 하나'],['M : M+2 = 3 : 1','Cl 하나'],['M이 홀수','N이 홀수 개']],
st:`문제를 풀어 볼게요. 분자식 C3H6O, IR 1715에 센 봉우리, 1H NMR은 2.1에 신호 하나뿐이에요.
먼저 불포화도예요. 가득 차면 H가 8개인데 6개니 1이에요. 고리나 이중결합이 하나 있어요.
IR이 C=O라고 알려 줬어요. 불포화도 하나를 여기에 썼어요.
H 신호가 하나뿐이니 H 6개가 모두 똑같은 자리예요. C=O 양쪽에 CH3가 하나씩, propanone이에요.|CC(C)=O!*0,2::H 6개가 모두 똑같음
질량 분석도 도와줘요. Br은 79와 81이 반반이라 M과 M+2가 똑같은 키로 나와요. Cl은 35와 37이 3대 1이에요.`,ask:['M과 M+2가 똑같은 크기예요. 무엇이 들었나요?','Br','Cl','N']}],
q:`1|An IR spectrum has a strong peak at 1715. Which group is present?|IR에서 1715에 센 봉우리가 있어요. 어떤 작용기가 있을까요?|C=O~carbonyl|O–H~~3300 근처의 넓은 봉우리예요.|C≡N~~2250 근처예요.|C–H~~3000 근처예요.|1700의 주인을 떠올리세요.|1670에서 1780 사이의 센 봉우리는 C=O예요.
1|A broad IR peak near 3300 and no peak near 1700 suggest which compound?|3300 근처에 넓은 봉우리가 있고 1700에는 없어요. 어떤 화합물일까요?|An alcohol~alcohol|A ketone~ketone~1700에 봉우리가 있어야 해요.|A carboxylic acid~carboxylic acid~1700에도 있어야 해요.|An alkane~alkane~O–H가 없어요.|O–H는 있고 C=O는 없어요.|넓은 O–H만 있으니 alcohol이에요.
3|How many lines does the CH3 of CH3CH2Br show in the 1H NMR?|CH3CH2Br의 CH3는 1H NMR에서 몇 줄로 보일까요?|3|4~~그것은 CH2예요.|2~~옆 H의 수에 1을 더해요.|1~~옆에 H가 있어요.|옆 탄소의 H를 세고 1을 더하세요.|옆의 CH2에 H가 2개라 2 + 1 = 3줄이에요.|CCBr
4|In a mass spectrum, M and M+2 have equal height. Which atom is present?|질량 스펙트럼에서 M과 M+2의 높이가 같아요. 어떤 원자가 있을까요?|Br~bromine|Cl~염소~그러면 3 대 1이에요.|O~산소~M+2가 아주 작아요.|F~fluorine~한 종류뿐이에요.|두 동위원소가 반반인 원소예요.|79Br과 81Br이 거의 1:1이에요.
3|Which H has the largest chemical shift?|화학적 이동이 가장 큰 H는 무엇일까요?|COOH|CH3 of an alkane~alkane의 CH3~1 근처로 가장 작아요.|benzene H~benzene의 H~7 근처예요.|H next to O~O 옆의 H~3에서 4 사이예요.|10이 넘는 H를 찾으세요.|carboxylic acid의 H는 10에서 13 사이예요.
4|C3H6O shows one 1H NMR signal and an IR peak at 1715. What is it?|C3H6O가 1H NMR 신호 하나와 IR 1715 봉우리를 보여요. 무엇일까요?|propanone~propanone|propanal~propanal~신호가 셋이에요.|prop-2-en-1-ol~~C=O가 없어요.|propan-2-ol~propan-2-ol~H가 8개예요.|H 6개가 모두 똑같은 자리예요.|C=O 양쪽에 똑같은 CH3가 있어요.
2|Why does diethyl ether show only two 13C signals?|diethyl ether는 왜 13C 신호가 둘뿐일까요?|Its two halves are equivalent~양쪽 절반이 동등해서|It has only two carbons~탄소가 둘뿐이라서~4개 있어요.|Oxygen hides the signals~산소가 신호를 가려서~가리지 않아요.|It is a salt~염이라서~중성 분자예요.|가운데를 접어 보세요.|대칭이라 CH3끼리, CH2끼리 같은 신호예요.|CCOCC`,
es:`A compound C4H8O2 has a strong IR peak at 1740, and 1H NMR shows a triplet, a singlet and a quartet (3:3:2). Find it.|C4H8O2가 IR 1740에 센 봉우리, 1H NMR에 세 줄, 한 줄, 네 줄(3:3:2)을 보여요. 무엇일까요?|C=O와 불포화도를 말한다;세 줄과 네 줄이 ethyl임을 말한다;한 줄 CH3를 C=O 옆에 놓는다|불포화도 1은 1740의 ester C=O예요. 세 줄과 네 줄은 OCH2CH3, 한 줄짜리 H 3개는 이웃이 없는 CH3예요. 모으면 CH3COOCH2CH3, 곧 ethyl ethanoate예요.`}];

