// ========================================================
// ⚙️ [학교 설정] 학교나 시험이 바뀔 때 여기만 수정하세요!
// ========================================================
const GAME_CONFIG = {
    schoolTag: "덕정고2",      // 부제 옆에 붙을 학교/버전명 (예: The Trial of EXAM · 덕정고2 ver)
    dbKey: "2026_2_2_dj2",      // 학교별 독립 DB 분리 키 (연도_학기_차_학교학년)

    // 🎛️ [교사용 마스터 계정] 선생님만 아는 관리자 로그인 아이디/비밀번호
    adminId: "qlagn",          // 관리자 로그인 아이디 (기본: admin)
    adminPw: "0112",           // 관리자 비밀번호 (기본: 0000)
    adminName: "책선생",        // 👈 선생님 성함 지정!
    
    // ⚔️ [수호령전 체력 & 시간 & 플레이어 목숨]
    guardianHp1: 5,            // 1회차 수호령 체력 (기본: 5)
    guardianTime1: 7.0,        // 1회차 수호령 시간 (기본: 7.0초)

    guardianHpRepeat: 7,       // 2회차 수호령 체력 (기본: 7)
    guardianTimeRepeat: 5.0,   // 2회차 수호령 시간 (기본: 5.0초)
    guardianPlayerHpRepeat: 3, // 👈 2회차 수호령전 플레이어 하트 수 (기본: 3개)

    // 👑 [마왕전 체력 & 시간 & 플레이어 목숨]
    bossHp1: 20,               // 1회차 마왕 체력 (기본: 10)
    bossTime1: 4.0,            // 1회차 마왕 시간 (기본: 5.0초)

    bossHpRepeat: 20,          // 2회차 마왕 체력 (기본: 12)
    bossTimeRepeat: 3.0,       // 2회차 마왕 시간 (기본: 4.0초)
    bossPlayerHpRepeat: 2,     // 👈 2회차 마왕전 플레이어 하트 수 (기본: 3개)

    // 🚨 [안개 구출전 일일 쿼터 설정] (일반 단어 계약량에 따라 하루 의무 구출량 배정)
    rescueQuota: [
        { reqWords: 400, quota: 20 }, // 일반 단어 400마리 이상: 하루 20마리
        { reqWords: 240, quota: 15 }, // 일반 단어 240마리 이상: 하루 15마리
        { reqWords: 120, quota: 10 }, // 일반 단어 120마리 이상: 하루 10마리
        { reqWords: 0,   quota: 5  }  // 기본(0마리 이상): 하루 5마리
    ],

    // 🔥 [시험 직전 파이널] 하드코어 마왕전 설정
    hardcoreMode: {
        enabled: true,                       // 켜기(true) / 끄기(false)
        title: "책 선생의 하드코어 점검",            // 시험 명칭
        targetMaps: "all",                   // "all" 또는 ["ch1", "ch2"]
        hp: 10,                              // 출제 문제 수 (마왕 체력)
        playerHp: 1,                         // 👈 하드코어 플레이어 하트 수 (기본: 3개, 1개로 하면 원코인 데스!)
        timeLimit: 3                       // 문제당 제한 시간 (초)
    }
};

// 🌿 [정령의 세계 지도]
// 새로운 맵을 만들고 싶으면 그냥 [맵 이름]을 적고 아래에 단어들을 적으시면 됩니다!
// 이름 후보군: 숲, 나무, 식물, 정원, 골짜기, 자연
//            호수, 바다, 물, 강, 샘, 폭포, 섬, 
//            하늘, 바람, 구름, 산, 고원, 언덕, 별
//            유적, 신전, 사원, 도서관, 책, 고대, 교과서\

const WORLD_MAPS_TEXT = `

[E2_L3_1: 3과 단어 1]
# 3과의 단어 정령들. 잘 보살펴주자.
varied	:	[형] 다양한
it appears[seems] that ~	:	[숙] ~인 것으로 보인다
exist	:	[동] 있다, 존재하다
solely	:	[부] 단독으로, 오로지
suffering	:	[명] 고통
humanity	:	[명] 인류, 인간; [명] 인간애, 인류애
influenza	:	[명] 유행성 감기, 독감
pandemic	:	[명] 전세계적인 유행병
estimate	:	[동] 추정하다
smallpox	:	[명] 천연두
claim	:	[동] (목숨을) 앗아 가다; [동] (자신의 것이라) 주장하다; [명] 주장
life	:	[명] 생명, 목숨; [명] 생명체, 생물
further	:	[형][부] 그 이상의, 더 나아가
according to ~	:	[전] ~에 따르면
affect	:	[동] ~에 영향을 미치다
aspect	:	[명] 일면, 측면
outbreak	:	[명] (전염병 등의) 발병, 발발
viral	:	[형] 바이러스(성)의; [형] 입소문의, 입소문으로 퍼지는
link ~ to …	:	[동] ~을 …와 관련시키다
wild	:	[형] 야생의
allow ~ toR	:	[동] ~가 …하는 것을 가능하게 하다
prior	:	[형] 사전(事前)의, 이전의
immunity	:	[명] 면역(력)
historically	:	[부] 전통적으로, 과거에
natural	:	[형] 자연의; [형] 자연스러운; [형] 타고난
barrier	:	[명] 장벽, 벽
prevent ~ from V-ing	:	[동] ~가 …하는 것을 막다
infect	:	[동] 감염[전염]시키다
industrialization	:	[명] 산업화, 공업화
destroy	:	[동] ~을 파괴하다
climate change	:	[명] 기후 변화
original	:	[형] 본래의, 원래의; [형] 독창적인
habitat	:	[명] 서식지
result in ~	:	[동] 야기하다, 초래하다
increase	:	[명] 증가, 상승; [동] 증가하다, 늘다
interaction	:	[명] 상호 작용
between A and B	:	[전] A와 B 사이의
present	:	[형] 있는, 현존하는; [동] 제시하다, 제공하다; [명] 현재, 선물
concern	:	[명] 우려, 근심, 걱정; [동] 걱정시키다
harmful	:	[형] 해로운, 유해한
not necessarily	:	[숙] 반드시 ~은 아닌
keeper	:	[명] 지키는 사람
play a(n) ~ role in …	:	[동] …에서 ~한 역할을 하다
crucial	:	[형] 결정적인, 매우 중요한
support	:	[동] 부양하다; [동] 지지하다, 지원하다; [명] 부양, 지지, 지원
researcher	:	[명] 연구자
investigate	:	[동] 조사하다
sustain	:	[동] 유지하다, 연명하게 하다
the planet	:	[명] 지구; [명] 그 행성
instead of ~	:	[전] ~ 대신에
harm	:	[동] ~에 해를 끼치다; [명] 해, 해로움
act as ~	:	[동] ~의 역할을 하다
regulator	:	[명] 조절기, 조절자
bacterial	:	[형] 세균의
population	:	[명] 개체수, 개체군; [명] 인구
reproductive	:	[형] 생식의, 번식의
function	:	[명] 기능; [동] 기능하다; [명] 함수
on one’s own	:	[전명] 혼자 힘으로, 스스로
organism	:	[명] 유기체, 생물체

[E2_L3_2: 3과 단어 2]
# 3과의 단어 정령들. 잘 보살펴주자.
multiply	:	[동] 증식[번식]하다; [동] 곱해지다, 배가되다
continue	:	[동] 계속하다, 지속하다
eventually	:	[부] 결국, 마침내
produce	:	[동] 만들어내다, 생성하다; [명] 농작물
go on toR	:	[동] 다음으로 ~하다, 이어서 ~하다
whole	:	[형] 전체의, 전부의
control	:	[동] ~을 통제·억제하다; [명] 통제, 제어
excessive	:	[형] 과도한, 지나친
growth	:	[명] 성장, 증가
certain	:	[형] 어떤, 특정의; [형] 확신하는
significance	:	[명] 중요성, 의의
supply ~ to …	:	[동] ~을 …에게 공급하다
oxygen	:	[명] 산소
source	:	[명] 원천, 근원, 출처
nutrient	:	[명] 영양소, 영양분
release	:	[동] 방출하다, 내뿜다, [명] 배출; [동] 발매하다, [명] 발매
infection	:	[명] 감염, 전염
remains	:	[명] 유해, 사체, 남아있는 것
lack	:	[명] 결여, 부족; [동] ~가 결여되어 있다, 부족하다
disappear	:	[동] 사라지다
survive	:	[동] (사건 등에서) 생존하다, 살아남다
species / species	:	[명] (생물학적) 종
regulate	:	[동] 조절하다, 조정하다, 규제하다
excessively	:	[부] 과도하게, 지나치게
reduce	:	[동] 줄이다; [동] 격하시키다
in turn	:	[전명] 차례로; [전명] 결국, 결과적으로
room	:	[명] 여지, 기회, 가능성; [명] 방, 공간
flourish	:	[동] (동식물이) 잘 자라다, 번성하다
considering ~	:	[전] ~을 고려하면
chain	:	[명] 일련의 것, 연쇄; [명] 사슬, 체인
assume	:	[동] 가정하다
fulfill	:	[동] (기능·역할 등)을 수행하다
ecosystem	:	[명] 생태계
evolution	:	[명] 진화
recognized	:	[형] 알려진
contribution	:	[명] 기여, 공헌
cell	:	[명] 세포; [명] (감옥 등의) 방 한 칸
host	:	[명] 숙주; [명] 주인, 주최자; [동] 주최하다
egg	:	[명] (생물의) 알; [명] 난자
sperm	:	[명] (수컷의) 정자
pass ~ down to …	:	[동] ~을 …에게 물려주다
offspring	:	[명] (동물의) 새끼
insertion	:	[명] 삽입
genome	:	[명] 게놈, 유전체
potential	:	[명] 잠재력; [형] 잠재적인
development	:	[명] 발달, 성장; [명] (사진의) 현상; [명] (병의) 발병
placenta	:	[명] 태반
mammal	:	[명] 포유동물, 포유류
complex	:	[형] 복잡한; [명] 복합단지
organ	:	[명] 장기, 기관
fetus	:	[명] 태아
facilitate	:	[동] 촉진하다, 용이하게 하다
exchange	:	[명] 교환; [동] 교환하다
waste product	:	[명] (신체의) 노폐물
protect ~ from …	:	[동] ~을 …로부터 보호하다
immune	:	[형] 면역의
female	:	[명] 암컷, 여성

[E2_L3_3: 3과 단어 3]
# 3과의 단어 정령들. 잘 보살펴주자.
leave	:	[동] 떠나다; [동] ~을 (놓아)두다; [동] ~을 …한 상태로 두다
location	:	[명] 장소, 위치
vulnerable	:	[형] 취약한, 연약한
predator	:	[명] 포식자, 포식 동물
emergence	:	[명] 출현, 대두
young	:	[명] (집합적) (동물의) 새끼; [형] 어린
remote	:	[형] 멀리 떨어진, 원격의
ancestor	:	[명] 조상, 선조
report	:	[동] 보고하다, 알리다; [동] 보도하다; [명] 보고서, 기사
serve	:	[동] ~에 도움이 되다; [동] (as) ~의 역할을 하다; [동] 제공하다, 대접하다
means	:	[명] 수단, 방법
cure	:	[명] 치료제, 치료법; 치유; [동] 치료하다, 치유하다
expand	:	[동] 확대되다
utilize	:	[동] 활용하다, 이용하다
arise	:	[동] 생기다, 발생하다
notable	:	[형] 주목할 만한
interest	:	[명] 흥미로움, 매력적임, 관심; [동] 관심을 끌다; [명] 이자, 이득
gene	:	[명] 유전자
therapy	:	[명] 치료, 요법
cancer	:	[명] 암, 종양
compare ~ to …	:	[동] ~를 …와 비교하다
guide	:	[명] 안내서, 지침; [동] 인도하다, 가이드하다
govern	:	[동] 지배하다
genetic	:	[형] 유전자의
disorder	:	[명] 이상, 장애, 질환
step in	:	[동] 끼어들다, 개입하다
fix	:	[동] 고치다, 처리하다; [동] 고정시키다
essence	:	[명] 본질, 정수
lie (- lay - lain)	:	[동] (생물이) 누워있다; [동] (물체가) 있다
deliver ~ to …	:	[동] ~을 …에게 전달하다
correct	:	[동] 바로잡다, 수정하다; [형] 맞는, 옳은
patient	:	[명] 환자; [형] 참을성 있는
enable ~ toR	:	[동] ~가 …할 수 있게 하다
modify	:	[동] 수정하다, 변경하다
carrier	:	[명] (병원체의) 매개체, 보균자
fight ~ off	:	[동] (질병 등)과 싸워 이겨내다
based on[upon] ~	:	[전] ~에 기초를 둔, ~을 바탕으로 하는
notion	:	[명] 생각, 개념, 관념
manipulate	:	[동] (배후에서) 조작하다; [동] (자료 등을) 가공하다, 조작하다
specifically	:	[부] 구체적으로, 분명하게
target	:	[동] 목표로 삼다; [명] 목표
unharmed	:	[형] 다치지[손상되지] 않은
still	:	[부] 아직(도); [형] 가만히 있는, 고요한; [부] 훨씬
stage	:	[명] 단계, 국면, 시기; [명] 무대, 스테이지
involve ~ in …	:	[동] ~을 …에 참여시키다
discover	:	[동] 발견하다
incurable	:	[형] 치료 불가능한, 불치의
find ~ out	:	[동] 알아내다
let alone	:	[전] ~은 말할 것도 없고, ~은 커녕
characteristic	:	[명] 특징, 특성
equip ~ toR	:	[동] ~에게 …할 능력[기술]을 키워주다
beneficial	:	[형] 유익한, 이로운
purpose	:	[명] 목적, 의도
defense	:	[명] 방어책, 방어 수단[시설]
diversity	:	[명] 다양성
reach	:	[동] 이르다, 도달하다
working	:	[명] 작동[운용/작용] (방식).


[mg_h2 26.10_1: 26.10모 1]
#고2 26.10모 단어를 쪼갠거
possibility	:	[명] 가능성
suitable	:	[형] 적합한, 알맞은
pace	:	[명] 속도, 보조
spontaneously	:	[부] 자발적으로, 저절로
curiosity	:	[명] 호기심
independence	:	[명] 독립(심), 자립
dare toR	:	[동] 감히 ~하다, 담대하게 ~하다
initiative	:	[명] 진취성, 주도권
possess	:	[동] 소유하다, 지니다
autonomy	:	[명] 자율(성)
accustomed to ~	:	[형] ~에 익숙한
instruction	:	[명] 지시, 설명
arrange	:	[동] 준비하다, 배치하다
fertile	:	[형] 비옥한
soil	:	[명] 흙, 토양
core	:	[명] 핵심, 중심
carpenter	:	[명] 목수
at one's own pace	:	[숙] 자신의 속도로
environment	:	[명] 환경
explore	:	[동] 탐사하다, 탐구하다
creativity	:	[명] 창의성
challenge	:	[명] 도전, 과제; [동] 도전하다; [동] 이의를 제기하다
gradually	:	[부] 서서히, 점진적으로
rather than ~	:	[숙] ~보다는, ~가 아니라
actively	:	[부] 적극적으로
naturally	:	[부] 자연스럽게, 편안하게
carve	:	[동] 조각하다, 깎아서 만들다
will	:	[명] 의지; [명] 유언장
complex	:	[형] 복잡한; [명] 복합단지
worldview	:	[명] 세계관
perception	:	[명] 인식, 지각
repay	:	[동] 갚다, 상환하다
opportunity cost	:	[숙] 기회비용
term	:	[명] 기간, 조건; [명] 용어, 말; [명] (-s) 관점, 측면
by definition	:	[숙] 정의상, 본질적으로
unknowable	:	[형] 알 수 없는
worthwhile	:	[형] 가치 있는, 보람 있는
income	:	[명] 소득, 수입
factor	:	[명] 요인; [동] (in) 고려하다, 감안하다
to put it another way	:	[부] 다시 말해서, 달리 표현하면
credit	:	[명] 신용; [명] 학점
loan	:	[명] 대출
rate of interest	:	[숙] 이자율
consider	:	[동] 고려하다
rate	:	[명] 비율, 요율
imagine	:	[동] 상상하다, 마음속에 그리다
chance	:	[명] 가능성, 기회
definition	:	[명] 정의
value	:	[명] 가치; [동] 가치를 매기다; [동] 소중히 여기다
benefit from ~	:	[숙] ~로부터 이익을 얻다
involve	:	[동] 포함하다, 수반하다
amount	:	[명] 양, 액수
ethical	:	[형] 윤리적인
consideration	:	[명] 고려, 숙고
awareness	:	[명] 인식, 자각
sustainability	:	[명] 지속 가능성
called upon toR	:	[형] ~하도록 요구받은
address	:	[동] (문제를) 다루다, 해결하려 하다


[mg_h2 26.10_2: 26.10모 2]
#고2 26.10모 단어를 쪼갠거
consumerism	:	[명] 소비주의
platform	:	[명] 플랫폼, 승강장
attitude	:	[명] 태도
promote	:	[동] 홍보하다, 촉진하다; [동] 승진시키다
equality	:	[명] 평등
justice	:	[명] 정의, 공정
meaningful	:	[형] 의미 있는
align	:	[동] (with) ~와 일치시키다, 맞추다
principle	:	[명] 원칙, 신념
increasingly	:	[부] 점점 더
content	:	[명] 내용(물), 콘텐츠; [형] 만족하는
impact	:	[명] 영향, 충격
include	:	[동] 포함하다
sustainable	:	[형] 지속 가능한
related to ~	:	[숙] ~와 관련된
raise	:	[동] 높이다, 올리다
focus on ~	:	[동] ~에 집중하다, 초점을 맞추다
ensure	:	[동] 보장하다, 확실히 하다
drive	:	[동] 이끌다, 추동하다; [동] 몰다, 운전하다; [명] 원동력
cause	:	[동] 초래하다, 야기하다; [명] 원인; [명] 명분
audience	:	[명] 청중, 관객
influence	:	[명] 영향력; [동] 영향을 미치다
responsibility	:	[명] 책임
broad	:	[형] 넓은
behavior / behaviour	:	[명] 행동, 행위
not only ~ but also	:	[숙] ~뿐만 아니라 ~도
cephalopod	:	[명] 두족류
neurobiology	:	[명] 신경생물학
neuron	:	[명] 뉴런, 신경 세포
roughly	:	[부] 대략, 거의
distribute	:	[동] 배포하다, 유통하다
concentrate	:	[동] 집중시키다, 모으다
nerve	:	[명] 신경
sensory	:	[형] 감각의
extension	:	[명] 연장(된 부분), 확장
interact	:	[동] (with) ~와 상호 작용하다
sucker	:	[명] 빨판
grip	:	[명] 잡기, 쥐기, 꽉 쥐는 힘
detect	:	[동] 발견하다, 탐지하다
chemical	:	[형] 화학적인
marine	:	[형] 해양의, 바다에 사는; [명] 해병대
capable	:	[형] 유능한, (of) ~할 수 있는, 
mechanism	:	[명] 기제, 작동 구조, 메커니즘
suit	:	[명] 정장, 슈트; [동] 적합하다, 꼭 맞다
suggest	:	[동] 제안하다; [동] 시사하다, 암시하다
unusual	:	[형] 특이한, 보통이 아닌
locate	:	[동] ~에 위치하다; [동] (위치를) 찾아내다
entirely	:	[부] 완전히, 전적으로
contain	:	[동] 포함하다, 함유하다
respond to ~	:	[숙] ~에 반응하다
locally	:	[부] 지역적으로, 현지에서
detailed	:	[형] 상세한
function	:	[명] 기능; [동] 기능하다; [명] 함수
nervous	:	[형] 초조한, 불안한; [형] 신경의
structure	:	[명] 구조; [명] 구조물, 건물
surface	:	[명] 표면
practical	:	[형] 실용적인, 실질적인
effectively	:	[부] 효과적으로, 사실상
line	:	[동] ~을 따라 늘어서다; [명] 줄, 선

[mg_h2 26.10_3: 26.10모 3]
#고2 26.10모 단어를 쪼갠거
nervous system	:	[명] 신경계
consistent	:	[형] 일관된
justify	:	[동] 정당화하다, 합리화하다
slavery	:	[명] 노예 제도
privilege	:	[명] 특권
contemplation	:	[명] 사색, 숙고
worthy	:	[형] ~을 받을 만한, 가치 있는
assertion	:	[명] 주장
self-serving	:	[형] 자기 잇속만 차리는
inclusive	:	[형] 포용적인, 차별 없는
indicator	:	[명] 지표, 척도
elite	:	[명] 엘리트, 상류층
flawed	:	[형] 결함이 있는
underprivileged	:	[형] 혜택받지 못한
deserve	:	[동] ~할 자격이 있다
trap	:	[동] 가두다, 붙잡다; [명] 함정, 덫
somehow	:	[부] 왠지, 어떻게든
serve	:	[동] ~에 도움이 되다; [동] (as) ~의 역할을 하다; [동] 제공하다, 대접하다
particular	:	[형] 특정한
exception	:	[명] 예외
nearly	:	[부] 거의
tend toR	:	[동] ~하는 경향이 있다
as a result	:	[숙] 그 결과
for all	:	[숙] ~에도 불구하고
era	:	[명] 시대
oddly	:	[부] 이상하게
thinker	:	[명] 사상가
have no difficulty (in) V-ing	:	[숙] ~하는 데 어려움이 없다
survival	:	[명] 생존, 살아남음
hurdle	:	[명] 장애물, 허들
clear	:	[동] (장애물을) 넘다, 통과하다
demographically	:	[부] 인구 통계학적으로
humankind	:	[명] 인류
state of nature	:	[숙] 자연 상태
wasteful	:	[형] 낭비하는
fig	:	[명] 무화과
baboon	:	[명] 개코원숭이
fairly	:	[부] 꽤, 상당히
typical	:	[형] 전형적인, 일반적인
primate	:	[명] 영장류
infant	:	[명] 유아, 젖먹이
mortality	:	[명] 사망률, 필멸, 죽음을 면치 못함
pre-modern	:	[형] 근대 이전의
agricultural	:	[형] 농업의
ape	:	[명] 유인원
hunter-gatherer	:	[명] 수렵 채집인
ancestor	:	[명] 조상, 선조
reproduce	:	[동] 번식하다
otherwise	:	[부] 그렇지 않으면, 그와 달리, 다르게
population	:	[명] 개체수, 개체군; [명] 인구
seed	:	[명] 씨앗
quarter	:	[명] 4분의 1
society	:	[명] 사회
occur	:	[동] 일어나다, 발생하다
growth	:	[명] 성장, 증가
recent	:	[형] 최근의, 근래의
had it been otherwise	:	[숙] 만약 그렇지 않았더라면
confirm	:	[동] 확인해 주다, 입증하다
dominance	:	[명] 우세, 지배

[mg_h2 26.10_4: 26.10모 4]
#고2 26.10모 단어를 쪼갠거
nonverbal	:	[형] 비언어적인
phenomenon / phenomena	:	[명] 현상
pronounced	:	[형] 뚜렷한, 현저한
conflict	:	[명] 갈등, 충돌; [동] 상충하다, 모순되다
differ	:	[동] 다르다
manipulate	:	[동] (배후에서) 조작하다; [동] (자료 등을) 가공하다, 조작하다
verbal	:	[형] 언어의, 말로 하는
accompany	:	[동] 동반하다, 수반하다
match	:	[동] 일치하다; [명] 경기, 매치; [명] 성냥
inclined toR	:	[형] ~하는 경향이 있는, 마음이 기우는
workload	:	[명] 업무량
take over	:	[동] 인계받다, 떠맡다
replace	:	[동] 대신하다, 대체하다
pronounce	:	[동] 발음하다
attempt	:	[명] 시도[도전]; [동] 시도하다
verbally	:	[부] 말로, 구두로
trust	:	[동] (사람을) 신뢰하다, 믿다; [명] 믿음, 신뢰
look away	:	[숙] 눈길을 돌리다, 시선을 피하다
displeased	:	[형] 불쾌한, 언짢은
force a smile	:	[숙] 억지웃음을 짓다
i.e.	:	[부] 즉
spoken	:	[형] 구어의, 말로 하는
notice	:	[동] 알아차리다; [명] 공지, [동] 공지하다
force	:	[동] 억지로 ~하다, 강요하다; [명] 힘; [명] 군대
colleague	:	[명] 동료
expression	:	[명] 표정, 표현
overwhelming	:	[형] 압도적인
majority	:	[명] 대다수
pack	:	[동] 채우다, 꾸려 넣다; [명] 팩, 꾸러미
setting	:	[명] 설정, 세팅, 환경
lay down	:	[숙] (규칙 등을) 정하다, 내려놓다
inspect	:	[동] 점검하다, 검사하다
triumph	:	[명] 승리, 대성공
engineering	:	[명] 공학, 설계
consciously	:	[부] 의식적으로
deliberate	:	[형] 신중한; [형] 의도적인
costly	:	[형] 비용이 많이 드는
outcompete	:	[동] 경쟁에서 이기다
free	:	[동] 해방하다, 자유롭게 하다; [형] 자유로운; [형] 무료인, 공짜인
deck	:	[명] (배의) 갑판
default	:	[명] 기본 설정, 초기값
flaw	:	[명] 결함, 흠
arguably	:	[부] 거의 틀림없이, 주장하건대
affordable	:	[형] (가격이) 알맞은, 저렴한
automation	:	[명] 자동화
manipulation	:	[명] 조작, 교묘한 조종
calculation	:	[명] 계산
in one light	:	[숙] 어떤 관점에서
behavior / behaviour	:	[명] 행동, 행위
decade	:	[명] 10년
hopeless	:	[형] 가망 없는, 절망적인
fork	:	[명] 갈림길, 분기점; [명] 포크
in real time	:	[숙] 실시간으로
creature	:	[명] 생명체, 생물
precisely	:	[부] 정확히
captain	:	[명] 선장, 주장
come up	:	[숙] 생기다, 나타나다
weaken	:	[동] 약화시키다
tie	:	[명] 유대, 관계; [동] 묶다, 엮다; [명] 넥타이

[mg_h2 26.10_5: 26.10모 5]
#고2 26.10모 단어를 쪼갠거
unite A to B	:	[동] A를 B에 결속시키다, 통합시키다
intermediary	:	[형] 매개하는, 중개의
institution	:	[명] 제도, 기관
diminish	:	[동] 줄이다, 감소시키다
overlap	:	[동] 겹치다, 중복되다
court	:	[명] 법원, 법정; [명] 정원 [명] 코트, 경기장
harmonious	:	[형] 조화로운, 화목한
collective	:	[형] 집단의, 공동의
put pressure on ~	:	[숙] ~에게 압력을 가하다
judicial	:	[형] 사법의, 재판의
politicize	:	[동] 정치화하다
popularize	:	[동] 대중화하다
habitual	:	[형] 습관적인
convert A into B	:	[숙] A를 B로 전환하다, 바꾸다
virtual	:	[형] 가상의
dimension	:	[명] 차원, 영역
democratic	:	[형] 민주적인, 민주주의의
negotiation	:	[명] 협상
square	:	[명] 광장; [명] 정사각형; [명] 제곱
state	:	[명] 국가; [명] 상태; [동] 말하다, 언급하다
practice	:	[명] 연습; [명] 실천, 실행; [명] 관행, 관습; [동] 연습하다, 실천하다
tradition	:	[명] 전통
functioning	:	[명] 기능, 작용
mediate	:	[동] 매개하다, 중재하다
process	:	[명] 과정; [동] 처리하다, 가공하다
harmful	:	[형] 해로운, 유해한
public square	:	[숙] 공공 광장, 공론의 장
state of law	:	[숙] 법치 국가
appropriate	:	[형] 적절한
judge	:	[동] 판단하다, 평가하다; [명] 판사, 심판
pressure	:	[명] 압력
supportive	:	[형] 지지하는, 격려하는
minority	:	[명] 소수, 소수자
responsive	:	[형] 반응하는, 호응하는
expectation	:	[명] 기대
ongoing	:	[형] 계속 진행 중인
evolve	:	[동] 진화하다, 서서히 발전하다
sequence	:	[명] 순서, 연속
plasticity	:	[명] 가소성, 유연성
perspective	:	[명] 관점, 시각
concept	:	[명] 개념
capacity	:	[명] 능력, 수용력
adapt	:	[동] 적응하다
reorganize	:	[동] 재편성하다, 재조직하다
cognitive	:	[형] 인지의
highlight	:	[동] 강조하다
passive	:	[형] 수동적인, 소극적인
recipient	:	[명] 받는 사람, 수령인
agent	:	[명] 주체, 행위자; [명] 대리인, 대리자
stability	:	[명] 안정(성)
decline	:	[명] 쇠퇴, 감소
rigid	:	[형] 엄격한, 경직된
outlook	:	[명] 관점, 전망
lifespan	:	[명] 수명, 생애
extent	:	[명] 정도, 범위
vary	:	[동] 다르다, 다양하다
adaptation	:	[명] 적응
transformation	:	[명] 변화, 변형
variation	:	[명] 변화, 변동

[mg_h2 26.10_6: 26.10모 6]
#고2 26.10모 단어를 쪼갠거
development	:	[명] 발달, 성장; [명] (사진의) 현상; [명] (병의) 발병
flexible	:	[형] 유연한, 융통성 있는
evolve	:	[동] 진화하다, 서서히 발전하다
refer to ~	:	[숙] ~을 가리키다, 언급하다
in response to ~	:	[숙] ~에 대응하여, ~에 반응하여
individual	:	[명] 개(개)인; [형] 개별적인, 개개의
merely	:	[부] 그저, 단지
phase	:	[명] 단계, 시기
entire	:	[형] 전체의
room	:	[명] 여지, 기회, 가능성; [명] 방, 공간
emotional	:	[형] 감정적인
behavioural	:	[형] 행동의
pattern	:	[명] 패턴, 양식
demand	:	[명] 요구; [동] 요구하다; [명] 수요
biological	:	[형] 생물학적인
view	:	[명] 시야, 광경; [명] 견해, 관점; [동] 보다
adulthood	:	[명] 성인기
independent	:	[형] (of) (~와) 무관한, 독립적인
limit	:	[동] 제한하다, 한정하다; [명] 제한, 한계
adjust to ~	:	[숙] ~에 적응하다
alter	:	[동] 바꾸다, 변경하다
go viral	:	[숙] (인터넷에서) 입소문이 나다, 빠르게 퍼지다
household term	:	[숙] 흔히 쓰이는 말, 누구나 아는 말
countless	:	[형] 무수한, 셀 수 없이 많은
vulnerable	:	[형] 취약한, 연약한
thereby	:	[부] 그렇게 함으로써
buffer	:	[동] 보호하다, 완충하다
digitization	:	[명] 디지털화
massive	:	[형] 엄청난, 대규모의
autonomously	:	[부] 자율적으로
give rise to ~	:	[동] ~을 일으키다, 낳다
infinite	:	[형] 무한한
breakdown	:	[명] 고장, 붕괴
interdependence	:	[명] 상호 의존
breeding ground	:	[숙] 온상, 번식지
bump	:	[동] (up against) ~와 부딪치다, 충돌하다
vulnerability	:	[명] 취약성
interconnectedness	:	[명] 상호 연결성
hierarchy	:	[명] 위계, 계층 구조
oversimplify	:	[동] 지나치게 단순화하다
politics	:	[명] 정치, 정치학
household	:	[명] 가정, 가구
take place	:	[동] (행사 등이) 열리다, 개최되다
strategy	:	[명] 전략
separate	:	[형] 분리된, 별개의; [동] 분리하다, 나누다
effect	:	[명] 영향, 효과
no longer	:	[숙] 더 이상 ~않는
enormously	:	[부] 엄청나게, 대단히
compute	:	[동] 계산하다
decrease	:	[동] 감소하다
used toR	:	[동] ~하곤 했다
instantly	:	[부] 즉시, 곧바로
spread	:	[명] 확산; [동] 퍼지다, 확산하다
infectious	:	[형] 전염성의, 감염성의
prevention	:	[명] 예방
breakthrough	:	[명] 돌파구, 획기적인 발전
smallpox	:	[명] 천연두
exposure	:	[명] 노출
harmless	:	[형] 무해한

[mg_h2 26.10_7: 26.10모 7]
#고2 26.10모 단어를 쪼갠거
life expectancy	:	[숙] 기대 수명
rely on ~	:	[숙] ~에 의존하다
vaccine	:	[명] 백신
contribute	:	[동] 기여하다, 공헌하다
burden	:	[명] 부담, 짐
bacterial	:	[형] 세균의
viral	:	[형] 바이러스(성)의; [형] 입소문의, 입소문으로 퍼지는
elimination	:	[명] 제거, 근절
cholera	:	[명] 콜레라
hygiene	:	[명] 위생
therapy	:	[명] 치료, 요법
chronic	:	[형] 만성의
enormous	:	[형] 막대한, 엄청난
progress	:	[명] 진보, 발전; [동] 진보하다, 발전하다
treatment	:	[명] 치료, 치료법
deadly	:	[형] 치명적인
laboratory	:	[명] 실험실
reduction	:	[명] 감소, 축소
lead to ~	:	[숙] ~으로 이어지다, ~을 초래하다
management	:	[명] 관리
measure	:	[명] (-s) 조치, 대책; [동] 측정하다
reduce	:	[동] 줄이다; [동] 격하시키다
disease	:	[명] 질병
discovery	:	[명] 발견
receive	:	[동] 받다, 수령하다
battle	:	[명] 싸움, 전투
average	:	[형] 평균의
medicine	:	[명] 약; [명] 의학
damage	:	[명] 피해, 손해; [동] 피해를 끼치다, 손상시키다
embrace	:	[동] 받아들이다, 포용하다
interface	:	[명] 인터페이스, 접점
objectively	:	[부] 객관적으로
observation	:	[명] 관찰
shape	:	[동] 형성하다, 만들다; [명] 형태, 형상
usability	:	[명] 사용 편의성, 사용성
uncover	:	[동] 밝혀내다, 알아내다
engage in ~	:	[숙] ~에 참여하다, 종사하다
realistic	:	[형] 현실적인
preference	:	[명] 선호(도)
representative	:	[형] 대표하는, 대표적인
subsequent	:	[형] 그 후의, 차후의
revision	:	[명] 수정, 개정
in order toR	:	[숙] ~하기 위해
interaction	:	[명] 상호 작용
incredibly	:	[부] 믿을 수 없을 정도로, 엄청나게
participant	:	[명] 참가자, 참여자
perform	:	[동] 수행하다, 공연하다
improve	:	[동] 개선하다, 향상시키다
base on	:	[동] ~에 근거하다
finding	:	[명] 결과, 발견
existing	:	[형] 현재 있는
effective	:	[형] 효과적인
technique	:	[명] 기술, 기법
method	:	[명] 방법
discover	:	[동] 발견하다
opportunity	:	[명] 기회
reappraisal	:	[명] 재평가, 재해석
avenue	:	[명] 거리, 길; [명] 방법, 수단
regulate	:	[동] 조절하다, 조정하다, 규제하다

[mg_h2 26.10_8: 26.10모 8]
#고2 26.10모 단어를 쪼갠거
transform	:	[동] 변형시키다, 바꾸다
illustrate	:	[동] 보여 주다, 설명하다; [동] 그리다, 삽화를 넣다
accumulate	:	[동] 쌓이다, 축적하다
resilience	:	[명] (힘든 상황으로부터의) 회복력, 탄력
adverse	:	[형] 부정적인, 불리한
divorce	:	[명] 이혼, [동] 이혼하다
construe	:	[동] 해석하다
alternatively	:	[부] 그 대신에, 다른 방법으로
in the long run	:	[숙] 장기적으로 보면
construal	:	[명] 해석, 이해 방식
crucially	:	[부] 결정적으로, 매우 중요하게
intense	:	[형] 강렬한, 극심한
gratitude	:	[명] 감사
consequence	:	[명] 결과, 영향
psychological	:	[형] 심리적인
particularly	:	[부] 특히
take ~ for example	:	[동] ~을 예로 들다
go through ~	:	[숙] ~을 겪다
and yet	:	[숙] 그런데도, 그렇지만
view A as B	:	[동] A를 B로 보다
overpower	:	[동] 압도하다
outcome	:	[명] 결과
strength	:	[명] 강인함, 힘, 강점
short-term	:	[형] 단기적인
response	:	[명] 반응, 응답
mark	:	[동] 흔적을 남기다, 표시하다; [명] 흔적, 표시; [명] 점수
at one's root	:	[숙] 본질적으로
root	:	[명] 근본, 뿌리; [동] 뿌리내리다, 뿌리박다
repeat	:	[동] 반복하다
loss	:	[명] 상실, 손실, 죽음
painful	:	[형] 아픈, 고통스러운
as a result of ~	:	[숙] ~의 결과로
sadness	:	[명] 슬픔
anger	:	[명] 분노
utilize	:	[동] 활용하다, 이용하다
one size fits all	:	[숙] 모두에게 맞는, 획일적인
diverse	:	[형] 여러 가지의, 다양한
criterion / criteria	:	[명] (당락, 분류의) 기준
benchmark	:	[명] (비교를 위한) 기준점
guideline	:	[명] 지침, 가이드라인
inform A of B	:	[동] A에게 B를 알려 주다
crop	:	[명] 작물, 농작물; [동] 잘라내다, 베어내다
industrial	:	[형] 산업의
boiler	:	[명] 보일러
power plant	:	[숙] 발전소
generator	:	[명] 발전기
tap	:	[명] 수도꼭지
dependent	:	[형] (on) ~에 달려 있는, ~에 의존하는
quality	:	[명] 질, 품질; [명] 특성, 성질; [형] 질좋은
physical	:	[형] 육체의; [형] 물리적인
cool down	:	[숙] 식히다, 진정시키다
a set of ~	:	[숙] 일련의, 한 벌의 ~
against the grain	:	[숙] 일반적인 방식과 다르게
at face value	:	[숙] 액면 그대로
primary source	:	[숙] 1차 자료
draw	:	[동] 끌어내다; [동] 그리다; [동] 비기다
access	:	[명] 접근, 출입, 이용; [명] 접근하다, 이용하다, 접속하다
substantial	:	[형] 상당한, 많은

[mg_h2 26.10_9: 26.10모 9]
#고2 26.10모 단어를 쪼갠거
documentation	:	[명] 문서, 기록
archive	:	[명] 기록 보관소, 자료실
preserve	:	[동] 보존하다
bias	:	[명] 편향, 편견
textual	:	[형] 텍스트의, 문헌의
official	:	[명] 관리, 간부 (직원); [형] 공식적인
slaveowner	:	[명] 노예 소유주
rumor	:	[명] 소문
hint	:	[명] 암시, 단서
enslave	:	[동] 노예로 만들다
a variety of ~	:	[숙] 다양한 ~
primary	:	[형] 주된, 주요한, 1차적인
source	:	[명] 원천, 근원, 출처
emphasize	:	[동] 강조하다
ordinary	:	[형] 평범한, 보통의
material	:	[명] 재료, 자료; [명] 물질, [형] 물질적인
end up V-ing	:	[숙] 결국 ~하게 되다
analyze	:	[동] 분석하다
employer	:	[명] 고용주
grain	:	[명] 곡물, 낟알
examine	:	[동] 검사하다, 조사하다
interruption	:	[명] 방해, 중단
detail	:	[명] 세부 사항
lack	:	[명] 결여, 부족; [동] ~가 결여되어 있다, 부족하다
available	:	[형] 이용 가능한
researcher	:	[명] 연구자
historical	:	[형] 역사적인
record	:	[동] (~을) 기록하다; [명] 기록
creative	:	[형] 창의적인
legal	:	[형] 법적인
document	:	[명] 문서; [동] 기록하다
provide A with B	:	[동] A에게 B를 제공하다
silence	:	[명] 침묵; [동] 침묵시키다, 조용히 시키다
offer	:	[동] 제공하다; [명] 제공, 제안
specialized	:	[형] 전문화된, 특화된
dedicated	:	[형] (to N/V-ing) ~에 전념하는, ~ 전용의
echolocation	:	[명] 반향 위치 측정
acoustic	:	[형] 음향의, 청각의
pathway	:	[명] 경로, 통로
transmit	:	[동] 전달하다, 전송하다
auditory	:	[형] 귀의, 청각의
cortex	:	[명] (대뇌) 피질
mammal	:	[명] 포유동물, 포유류
distinct	:	[형] 뚜렷이 다른, 별개의
frequency	:	[명] 빈도, 주파수
intensity	:	[명] 강도, 세기
in parallel	:	[숙] 동시에, 병행하여
assembly line	:	[숙] 조립 라인
cognitive load	:	[숙] 인지 부하
serially	:	[부] 연속적으로, 연속물로
simultaneously	:	[부] 동시에
sequentially	:	[부] 순차적으로
disrupt	:	[동] 방해하다, 지장을 주다
rapidly	:	[부] 빠르게
responsible for ~	:	[형] ~에 책임이 있는; [형] ~의 원인이 되는; [형] ~을 관장하는
aspect	:	[명] 일면, 측면
specialization	:	[명] 전문화
parallel	:	[명] 평행, 유사성; [형] 평행한, 유사한
associate A with B	:	[동] A를 B와 연관시키다

[mg_h2 26.10_10: 26.10모 10]
#고2 26.10모 단어를 쪼갠거
rapid	:	[형] 빠른, 신속한
signal	:	[명] 신호
timing	:	[명] 타이밍, 시기
echo	:	[명] 메아리, 반향
divide	:	[동] 나누다
efficiently	:	[부] 효율적으로
load	:	[명] 부담, 짐; [동] (짐을) 싣다
react	:	[동] 반응하다
boredom	:	[명] 지루함, 따분함
despair	:	[명] 절망
irritation	:	[명] 짜증, 화
idle	:	[형] 한가한, 놀고 있는
troubling	:	[형] 골치 아픈, 걱정스러운
self-improvement	:	[명] 자기 계발
reflection	:	[명] 숙고, 성찰; [명] 반사, 반영
indulgence	:	[명] 탐닉, 방종
pastime	:	[명] 취미, 소일거리
luxury	:	[명] 사치, 호사
perceive	:	[동] 인식하다, 여기다
manifest	:	[동] 나타나다, 드러내다
inactive	:	[형] 활동하지 않는, 비활동적인
occasion	:	[명] 기회, 경우
comprehend	:	[동] 이해하다; [동] 포괄하다
hazardous	:	[형] 위험한
paramount	:	[형] 가장 중요한
profound	:	[형] 깊은, 심오한; [형] 상당한
regard	:	[동] 여기다, 간주하다
constructive	:	[형] 건설적인
in disguise	:	[숙] 변장한, 위장한
irony	:	[명] 아이러니, 역설
crucial	:	[형] 결정적인, 매우 중요한
recognize	:	[동] (사실 등을) 인정하다; [동] 알아보다, 인식하다
depression	:	[명] 우울증, 우울감
adequately	:	[부] 적절히, 충분히
search	:	[명] 수색; [동] (A for B) (B 찾으려고 A를) 수색하다, 찾다
arise	:	[동] 생기다, 발생하다
workshop	:	[명] 작업장, 워크숍
imply	:	[동] 암시하다
reflect	:	[동] (on) 숙고하다; [동] 반사하다; [동] 반영하다
in the presence of ~	:	[숙] ~ 앞에서, ~이 있는 데서
appreciate	:	[동] ~의 진가를 알다; [동] 고마워하다; [동] 감상하다
circumstance	:	[명] 상황, 환경
represent	:	[동] 나타내다; [동] 대리하다, 대표하다
observe	:	[동] 관찰하다; [동] 준수하다; [동] 말하다
express	:	[동] 표현하다, 나타내다
balance	:	[명] 균형; [동] 균형을 잡다
waste	:	[명] 쓰레기, 폐기물; [동] 낭비하다
identification	:	[명] 식별, 정체성 확인
unavailable	:	[형] 이용할 수 없는
unproductive	:	[형] 비생산적인


[aio_dj2_1: AIO 선지 단어 1]
# AIO 속 단어를 적당히 쪼갠 것
reinforce	:	[동] 강화하다, 보강하다
unrestrained	:	[형] 억제되지 않은, 제지당하지 않는
trivial	:	[형] 사소한, 하찮은
emit	:	[동] 방출하다, 내뿜다
keep in check	:	[동] ~을 억제하다, 통제하다
evolutionary	:	[형] 진화의, 진화론적인
lie in	:	[동] ~에 있다, ~에 놓여 있다
empower	:	[동] 권한을 주다, 힘을 실어주다
intact	:	[형] 온전한, 손상되지 않은
obstacle	:	[명] 장애물, 방해물
detrimental	:	[형] 해로운, 유해한
unforeseen	:	[형] 예상치 못한, 뜻밖의
ecological	:	[형] 생태학적인, 생태계의
strain	:	[명] 부담, 긴장, 압박
applicable	:	[형] 적용 가능한, 해당되는
exponential	:	[형] 기하급수적인, 지수의
persistent	:	[형] 지속적인, 끈질긴
unavoidable	:	[형] 피할 수 없는
reconsider	:	[동] 재고하다, 다시 생각하다
devastation	:	[명] 파괴, 황폐화
likelihood	:	[명] 가능성
wildlife	:	[명] 야생 동물
transmission	:	[명] 전파, 전염; 전송
eliminate	:	[동] 제거하다, 없애다
inherently	:	[부] 본질적으로, 선천적으로
despite	:	[전] ~에도 불구하고
demonstrate	:	[동] 보여 주다, 시연하다, 입증하다
fundamentally	:	[부] 근본적으로, 본질적으로
hostile	:	[형] 적대적인, (환경이) 험한
overcome	:	[동] 극복하다, 이겨내다
settlement	:	[명] 정착(지); 해결, 합의
confine	:	[동] 제한하다, 가두다
encounter	:	[동] 마주치다, 접하다
isolate	:	[동] 분리하다, 고립시키다
restore	:	[동] 되찾다, 회복하다, 복구하다
approximately	:	[부] 대략, 약
exclusive	:	[형] 배타적인, 독점적인, 한정된
culprit	:	[명] 원인, 범인, 주범
dismantle	:	[동] 해체하다, 철폐하다
cite	:	[동] 인용하다, 언급하다
unrelated	:	[형] 관련이 없는, 무관한
accelerate	:	[동] 가속화하다, 촉진하다
viable	:	[형] 실행 가능한, 생존 가능한
originate	:	[동] 비롯되다, 유래하다
intentional	:	[형] 의도적인, 계획적인
inflict	:	[동] (고통·피해 등을) 가하다, 주다
underlie	:	[동] ~의 기저를 이루다, 기초가 되다
occurrence	:	[명] 발생, 사건
significant	:	[형] 중요한, 유의미한, 상당한
immediate	:	[형] 즉각적인, 당면한, 바로 주변의
combat	:	[동] 싸우다, 맞서다; [명] 전투
forcible	:	[형] 강제적인, 힘에 의한
relocate	:	[동] 이주하다, 이전하다
probability	:	[명] 확률, 가능성
expansion	:	[명] 확대, 확장
surge	:	[명] 급증, 쇄도; [동] 급증하다
climatic	:	[형] 기후의, 기후와 관련된
exploit	:	[동] 활용하다, 개발하다; [동] 착취하다
perish	:	[동] 죽다, 소멸하다
foster	:	[동] 조장하다, 촉진하다, 육성하다; [형] 입양의
dependence	:	[명] 의존, 종속
replication	:	[명] 복제
restrict	:	[동] 제한하다, 한정하다

[aio_dj2_2: AIO 선지 단어 2]
# AIO 속 단어를 적당히 쪼갠 것
multiplication	:	[명] 증식, 증가; 곱셈
neighbor	:	[명] 이웃; [형] 이웃하다, 옆에 있다
adequate	:	[형] 적절한, 충분한
conclude	:	[동] 결론을 내리다; 끝내다
overlook	:	[동] 간과하다, 못 보고 넘어가다
exaggerate	:	[동] 과장하다
diversify	:	[동] 다양화하다, 다각화하다
neglect	:	[동] 방치하다, 소홀히 하다; [명] 태만
acknowledge	:	[동] 인정하다, 시인하다
under-explored	:	[형] 충분히 탐구되지 않은
unnecessary	:	[형] 불필요한
planetary	:	[형] 행성의, 지구의
discontinue	:	[동] 중단하다, 그만두다
resistant	:	[형] 저항력이 있는, 저항하는
outnumber	:	[동] ~보다 수가 더 많다
decisive	:	[형] 결정적인, 단호한
eradicate	:	[동] 근절하다, 박멸하다
fatal	:	[형] 치명적인, 죽음을 초래하는
biodiversity	:	[명] 생물 다양성
overpopulation	:	[명] 인구 과잉, 개체 수 과잉
extinction	:	[명] 멸종, 소멸
voluntary	:	[형] 자발적인
sacrifice	:	[명] 희생; [동] 희생하다
threaten	:	[동] 위협하다
dedicate	:	[동] 바치다, 전념하다
indispensable	:	[형] 필수적인, 없어서는 안 될
shortage	:	[명] 부족, 결핍
restrain	:	[동] 억제하다, 제지하다
indirect	:	[형] 간접적인
intricate	:	[형] 복잡한, 정교한
dominant	:	[형] 지배적인, 우세한
secure	:	[동] 확보하다, 얻다; [형] 안전한
favorable	:	[형] 호의적인, 유리한
deplete	:	[동] 고갈시키다, 소모하다
portion	:	[명] 부분, 몫
abundant	:	[형] 풍부한
trace	:	[동] 추적하다; [명] 흔적
surround	:	[동] 둘러싸다
regulatory	:	[형] 규제의, 조절하는
sufficient	:	[형] 충분한
definitive	:	[형] 확정적인, 결정적인
measurable	:	[형] 측정 가능한, 상당한
continuation	:	[명] 계속, 지속, 연장
substance	:	[명] 실체, 물질
nourishment	:	[명] 영양분, 자양분
cease	:	[동] 중단하다, 그치다
vigorous	:	[형] 활발한, 왕성한
thrive	:	[동] 번성하다, 잘 자라다
reproduction	:	[명] 번식, 생식; 복제
overabundance	:	[명] 과잉, 지나치게 많음
populate	:	[동] 거주하다, 서식하다
overabundant	:	[형] 지나치게 많은, 과잉의
uncontrollable	:	[형] 통제할 수 없는
derive	:	[동] 얻다, 끌어내다; 유래하다
vanish	:	[동] 사라지다
prosper	:	[동] 번영하다, 번창하다
contributor	:	[명] 기여자; [명] (부분적인) 원인, 요인
inaccessible	:	[형] 접근할 수 없는
inherit	:	[동] 물려받다, 상속받다
inheritance	:	[명] 유전, 상속
gradual	:	[형] 점진적인, 서서히 일어나는
disappearance	:	[명] 사라짐, 실종, 소멸
unaffected	:	[형] 영향을 받지 않은

[aio_dj2_3: AIO 선지 단어 3]
# AIO 속 단어를 적당히 쪼갠 것
suppress	:	[동] 억누르다, 억제하다
progression	:	[명] 진행, 발전, 추이
transformative	:	[형] 변화를 가져오는, 혁신적인
synthetic	:	[형] 합성의, 인조의
diversification	:	[명] 다양화, 다각화
diagnose	:	[동] 진단하다
experimental	:	[형] 실험의, 실험적인
unmask	:	[동] 정체를 폭로하다, 드러내다
resist	:	[동] 저항하다
instructive	:	[형] 유익한, 교훈적인
advancement	:	[명] 발전, 진보
undesirable	:	[형] 바람직하지 않은
structural	:	[형] 구조적인
curable	:	[형] 치료 가능한
untreatable	:	[형] 치료할 수 없는
functionality	:	[명] 기능성, 기능
investigation	:	[명] 조사, 연구, 수사
deem	:	[동] 여기다, 간주하다
defective	:	[형] 결함이 있는
unsolvable	:	[형] 해결할 수 없는
alteration	:	[명] 변화, 변경, 수정
harness	:	[동] 활용하다, 이용하다; [명] 마구
abandon	:	[동] 버리다, 포기하다
indefinite	:	[형] 무기한의, 불명확한
innate	:	[형] 타고난, 선천적인
penetrate	:	[동] 침투하다, 뚫고 들어가다
assumption	:	[명] 가정, 추정
enhance	:	[동] 향상시키다, 높이다
emerge	:	[동] 나타나다, 생겨나다, 부상하다
dictate	:	[동] 좌우하다, 결정하다
trait	:	[명] 특성, 특징
forbid	:	[동] 금지하다
mitigate	:	[동] 완화하다, 경감하다
marginal	:	[형] 미미한, 주변의
dense	:	[형] 밀집한, 빽빽한
effectiveness	:	[명] 효과, 유효성
inhabit	:	[동] 거주하다, 서식하다
instability	:	[명] 불안정
interference	:	[명] 간섭, 방해
susceptible	:	[형] 취약한, 민감한, ~에 걸리기 쉬운
incorporate	:	[동] 포함하다, 통합하다, 흡수하다
faulty	:	[형] 결함이 있는, 잘못된
instruct	:	[동] 지시하다, 가르치다
nurture	:	[동] 양육하다, 육성하다
criticize	:	[동] 비판하다, 비난하다
uncertainty	:	[명] 불확실성
consumption	:	[명] 소비, 소모
offset	:	[동] 상쇄하다, 보완하다
conscience	:	[명] 양심
advertise	:	[동] 광고하다, 알리다
influential	:	[형] 영향력 있는
controversial	:	[형] 논란의 여지가 있는
embody	:	[동] 구현하다, 구체화하다, 포함하다
prevail	:	[동] 우세하다, 만연하다, 널리 퍼지다
flawless	:	[형] 흠잡을 데 없는
applicability	:	[명] 적용 가능성, 타당성
credibility	:	[명] 신뢰성, 신빙성
reexamine	:	[동] 재검토하다, 다시 조사하다
hinder	:	[동] 방해하다, 저해하다
advantageous	:	[형] 유리한, 이로운
devote	:	[동] 바치다, 헌신하다
unpredictable	:	[형] 예측할 수 없는
undermine	:	[동] 약화시키다, 훼손하다

[aio_dj2_4: AIO 선지 단어 4]
# AIO 속 단어를 적당히 쪼갠 것
erode	:	[동] 침식하다, 약화시키다
successive	:	[형] 연속적인, 잇따른
adaptable	:	[형] 적응할 수 있는, 융통성 있는
innumerable	:	[형] 무수한, 셀 수 없이 많은
empirical	:	[형] 경험적인, 실증적인
iterative	:	[형] 반복적인
anticipate	:	[동] 예상하다, 기대하다
draw on	:	[동] ~을 이용하다, ~에 의지하다
evidence-based	:	[형] 증거에 기반한
sophistication	:	[명] 정교함, 세련됨
inaccurate	:	[형] 부정확한
refinement	:	[명] 정제, 개선, 세련됨
interpretation	:	[명] 해석, 이해
irrelevant	:	[형] 무관한, 상관없는
adversity	:	[명] 역경, 고난
illustrative	:	[형] 설명하는, 예증이 되는
superiority	:	[명] 우월성, 우수성
compromise	:	[명] 타협(안), 절충(안); [동] 타협하다; [동] 악화시키다
extensive	:	[형] 광범위한, 대규모의
acceptable	:	[형] 받아들일 수 있는, 허용 가능한
disregard	:	[동] 무시하다, 경시하다
threshold	:	[명] 문턱, 한계점, 기준치
explicit	:	[형] 명시적인, 분명한
scarcity	:	[명] 희소성, 부족, 결핍
abundance	:	[명] 풍부함, 풍요
skeptical	:	[형] 회의적인
literal	:	[형] 글자 그대로의, 문자의
trade-off	:	[명] 상충 관계, 균형
forgo	:	[동] 포기하다, ~없이 지내다
contemplative	:	[형] 사색하는, 명상적인
sway	:	[동] 흔들다, 동요시키다, 설득하다
contradict	:	[동] 모순되다, 반박하다
convince	:	[동] 확신시키다, 설득하다
re-evaluate	:	[동] 재평가하다
depress	:	[동] 우울하게 만들다; 침체시키다
complicate	:	[동] 복잡하게 만들다
apparent	:	[형] 명백한, 겉으로 보이는
societal	:	[형] 사회의, 사회적인
obedient	:	[형] 순종적인, 말을 잘 듣는
orientation	:	[명] 방향, 성향, 지향
transcend	:	[동] 초월하다
interfere with ~	:	[동] ~을 방해하다
compel	:	[동] 강요하다, ~하게 만들다
legitimacy	:	[명] 정당성, 합법성
maturation	:	[명] 성숙, 완성
distress	:	[명] 고통, 괴로움
speculation	:	[명] 추측, 억측; 투기
uneven	:	[형] 고르지 않은, 불균등한
ripple	:	[동] 파문을 일으키다, 퍼져 나가다; [명] 잔물결
outward	:	[형] 겉으로 드러나는, 외적인
oversight	:	[명] 감독, 감시; 간과
resilient	:	[형] 회복력 있는, 탄력 있는
lighten	:	[동] 가볍게 하다, 줄이다
proactiveness	:	[명] 주도성, 적극성
disperse	:	[동] 흩어지다, 분산시키다
unworthy	:	[형] 가치가 없는, ~할 자격이 없는
peculiar	:	[형] 특이한, 기이한, 고유의
impartial	:	[형] 공정한, 편견 없는
impractical	:	[형] 비현실적인, 비실용적인
incapable	:	[형] ~할 수 없는, 무능한
pristine	:	[형] 원래 상태의, 아주 깨끗한, 오염되지 않은


[net_1: 동의어 테스트 / 반의어 테스트]
accumulate, amass, build up, pile up : [동] 쌓이다, 축적하다
<=>
dissipate, disperse, scatter, squander : [동] 흩어지다, 흩뿌리다, 낭비하다

address, tackle, handle, deal with : [동] (문제를) 다루다, 처리하다
<=>
neglect, disregard, overlook, ignore : [동] 방치하다, 무시하다, 간과하다

align, match, correspond, harmonize : [동] 일치시키다, 부합하다, 조화를 이루다
<=>
contradict, conflict, clash, diverge : [동] 모순되다, 상충하다, 어긋나다

alter, modify, change, transform : [동] 바꾸다, 변경하다, 변형하다
<=>
preserve, maintain, retain, sustain : [동] 보존하다, 유지하다

appreciate, value, cherish, treasure : [동] 진가를 알다, 소중히 여기다

arise, occur, happen, emerge : [동] 발생하다, 생기다, 나타나다
<=>
vanish, disappear, cease, die out : [동] 사라지다, 소멸하다, 그치다

associate, link, connect, correlate : [동] 연관시키다, 연결하다
<=>
isolate, separate, detach, disconnect : [동] 분리하다, 고립시키다

assume, presume, suppose, surmise : [동] 가정하다, 추정하다, 추측하다
<=>
verify, substantiate, prove, confirm : [동] 입증하다, 확인하다, 검증하다

buffer, cushion, shield, protect : [동] 완충하다, 보호하다
<=>
harm, damage, impair, injure : [동] 해를 끼치다, 손상시키다

cause, give rise to, trigger, bring about : [동] 초래하다, 야기하다, 일으키다

challenge, dispute, question, contest : [동] 이의를 제기하다, 반박하다

comprehend, grasp, fathom, understand : [동] 이해하다, 파악하다

compute, calculate, figure out, reckon : [동] 계산하다, 산출하다

contemplate, deliberate, ponder, reflect on : [동] 숙고하다, 곰곰이 생각하다

construe, interpret, decipher, decode : [동] 해석하다, 이해하다

contain, include, incorporate, comprise : [동] 포함하다, 함유하다

continue, persist, endure, carry on : [동] 계속하다, 지속하다
<=>
discontinue, halt, terminate, stop : [동] 중단하다, 끝내다

control, regulate, govern, restrain : [동] 통제하다, 규제하다, 억제하다

correct, rectify, remedy, amend : [동] 바로잡다, 수정하다

dedicate, devote, commit, pledge : [동] 바치다, 헌신하다, 전념하다

deem, regard, consider, view : [동] 여기다, 간주하다

deliver, transmit, convey, transfer : [동] 전달하다, 전송하다

deplete, exhaust, drain, use up : [동] 고갈시키다, 소모하다
<=>
replenish, restore, refill, renew : [동] 보충하다, 회복하다, 복구하다

depress, dishearten, demoralize, discourage : [동] 우울하게 만들다, 낙담시키다

deserve, merit, warrant, earn : [동] ~할 자격이 있다, ~을 받을 만하다

destroy, devastate, demolish, ruin : [동] 파괴하다, 황폐화하다

detect, discern, identify, spot : [동] 발견하다, 탐지하다, 식별하다

differ, diverge, deviate, vary : [동] 다르다, 갈라지다, 벗어나다

diminish, dwindle, wane, decrease : [동] 줄어들다, 감소하다
<=>
increase, escalate, grow, rise : [동] 증가하다, 늘어나다

discover, uncover, unearth, find out : [동] 발견하다, 밝혀내다
<=>
conceal, hide, mask, obscure : [동] 숨기다, 감추다

disrupt, impede, interfere with, hinder : [동] 방해하다, 중단시키다, 저해하다
<=>
facilitate, foster, promote, expedite : [동] 촉진하다, 조장하다, 용이하게 하다

distribute, allocate, dispense, hand out : [동] 배포하다, 분배하다

draw on, utilize, use, make use of : [동] 이용하다, 활용하다

embody, represent, personify, exemplify : [동] 구현하다, 나타내다, 대표하다

embrace, accept, adopt, welcome : [동] 받아들이다, 포용하다
<=>
reject, refuse, spurn, turn down : [동] 거부하다, 거절하다

emit, release, discharge, give off : [동] 방출하다, 내뿜다
<=>
absorb, take in, soak up, retain : [동] 흡수하다, 빨아들이다

emphasize, highlight, stress, underscore : [동] 강조하다, 부각하다

empower, authorize, entitle, enable : [동] 권한을 주다, 가능하게 하다

encounter, confront, face, come across : [동] 마주치다, 직면하다

ensure, guarantee, secure, assure : [동] 보장하다, 확보하다

eradicate, eliminate, abolish, wipe out : [동] 근절하다, 제거하다, 없애다

estimate, approximate, gauge, assess : [동] 추정하다, 가늠하다, 평가하다

evolve, develop, progress, advance : [동] 진화하다, 발전하다, 진보하다

exaggerate, overstate, magnify, overemphasize : [동] 과장하다, 부풀리다
<=>
understate, downplay, minimize, play down : [동] 축소해서 말하다, 경시하다

flourish, thrive, prosper, boom : [동] 번성하다, 번영하다, 잘 자라다
<=>
decline, deteriorate, stagnate, wither : [동] 쇠퇴하다, 악화되다, 침체되다

forbid, prohibit, ban, outlaw : [동] 금지하다
<=>
permit, allow, authorize, sanction : [동] 허용하다, 허락하다

force, compel, coerce, oblige : [동] 강요하다, 억지로 ~하게 하다

forgo, relinquish, give up, abandon : [동] 포기하다, 단념하다

fulfill, accomplish, execute, carry out : [동] 수행하다, 이행하다

imply, suggest, hint, intimate : [동] 암시하다, 시사하다

improve, enhance, refine, upgrade : [동] 개선하다, 향상시키다
<=>
worsen, aggravate, exacerbate, impair : [동] 악화시키다, 손상시키다

infect, contaminate, taint, pollute : [동] 감염시키다, 오염시키다

inform, notify, apprise, brief : [동] 알려 주다, 통지하다

involve, entail, require, necessitate : [동] 수반하다, 필요로 하다

justify, validate, vindicate, rationalize : [동] 정당화하다, 합리화하다

keep in check, restrain, curb, suppress : [동] 억제하다, 억누르다

lay down, establish, institute, stipulate : [동] 제정하다, 규정하다

lighten, alleviate, mitigate, ease : [동] 가볍게 하다, 완화하다, 경감하다

mediate, arbitrate, reconcile, negotiate : [동] 중재하다, 조정하다

multiply, proliferate, reproduce, breed : [동] 증식하다, 번식하다

nurture, cultivate, foster, raise : [동] 양육하다, 육성하다

offset, counterbalance, compensate for, neutralize : [동] 상쇄하다, 보완하다

originate, stem, derive, spring : [동] 유래하다, 비롯되다

outcompete, surpass, outdo, outstrip : [동] 경쟁에서 이기다, 능가하다

outnumber, exceed, surpass, top : [동] ~보다 수가 더 많다, 초과하다

overcome, surmount, conquer, get over : [동] 극복하다, 이겨내다

overlap, coincide, intersect, concur : [동] 겹치다, 중복되다

overpower, overwhelm, subdue, defeat : [동] 압도하다, 제압하다

penetrate, pierce, infiltrate, permeate : [동] 침투하다, 뚫고 들어가다

populate, inhabit, reside in, dwell in : [동] 거주하다, 서식하다

prevent, preclude, avert, deter : [동] 막다, 예방하다, 방지하다

recognize, acknowledge, admit, concede : [동] 인정하다, 시인하다
<=>
deny, refute, repudiate, disavow : [동] 부인하다, 반박하다

reconsider, re-evaluate, reexamine, reassess : [동] 재고하다, 재평가하다, 재검토하다

relocate, move, migrate, transfer : [동] 이주하다, 이전하다

reorganize, restructure, reshuffle, rearrange : [동] 재편성하다, 재조직하다

repay, reimburse, refund, pay back : [동] 갚다, 상환하다

repeat, reiterate, duplicate, replicate : [동] 반복하다, 되풀이하다

replace, substitute, supersede, supplant : [동] 대체하다, 대신하다

ripple, spread, diffuse, propagate : [동] 퍼져 나가다, 확산하다

step in, intervene, intercede, meddle : [동] 개입하다, 끼어들다

support, advocate, uphold, champion : [동] 지지하다, 옹호하다
<=>
oppose, resist, combat, defy : [동] 반대하다, 저항하다, 맞서다

surrender, yield, capitulate, succumb : [동] 굴복하다, 항복하다

transcend, surpass, exceed, go beyond : [동] 초월하다, 넘어서다

undermine, erode, weaken, subvert : [동] 약화시키다, 훼손하다, 침식하다
<=>
reinforce, strengthen, bolster, fortify : [동] 강화하다, 보강하다

unmask, expose, disclose, reveal : [동] 폭로하다, 드러내다

abundant, plentiful, ample, copious : [형] 풍부한, 많은
<=>
scarce, deficient, insufficient, lacking : [형] 부족한, 결핍된

accustomed to, familiar with, used to, habituated to : [형] ~에 익숙한

adequate, sufficient, enough, satisfactory : [형] 적절한, 충분한
<=>
inadequate, deficient, insufficient, scant : [형] 불충분한, 부적절한

adverse, detrimental, harmful, unfavorable : [형] 부정적인, 해로운, 불리한
<=>
beneficial, advantageous, favorable, helpful : [형] 유익한, 유리한, 도움이 되는

apparent, evident, obvious, clear : [형] 명백한, 뚜렷한
<=>
obscure, ambiguous, vague, unclear : [형] 모호한, 불분명한

applicable, relevant, pertinent, germane : [형] 적용 가능한, 관련된, 적절한
<=>
irrelevant, inapplicable, unrelated, extraneous : [형] 무관한, 적용할 수 없는

appropriate, fitting, proper, suitable : [형] 적절한, 알맞은
<=>
inappropriate, improper, unsuitable, unfit : [형] 부적절한, 부적합한

available, accessible, obtainable, attainable : [형] 이용 가능한, 접근할 수 있는
<=>
unavailable, inaccessible, unobtainable, out of reach : [형] 이용할 수 없는, 접근할 수 없는

capable, competent, proficient, adept : [형] 유능한, 능숙한
<=>
incapable, incompetent, inept, unqualified : [형] 무능한, ~할 수 없는

chronic, persistent, prolonged, longstanding : [형] 만성의, 지속적인

complex, intricate, complicated, elaborate : [형] 복잡한, 정교한
<=>
simple, straightforward, uncomplicated, elementary : [형] 단순한, 간단한

consistent, coherent, uniform, steady : [형] 일관된, 한결같은
<=>
inconsistent, erratic, contradictory, variable : [형] 일관성 없는, 변덕스러운

constructive, productive, helpful, useful : [형] 건설적인, 생산적인
<=>
unproductive, destructive, futile, useless : [형] 비생산적인, 파괴적인

contemplative, meditative, reflective, pensive : [형] 사색하는, 명상적인

controversial, debatable, disputed, contentious : [형] 논란의 여지가 있는, 논쟁적인

countless, innumerable, myriad, untold : [형] 무수한, 셀 수 없이 많은

crucial, critical, vital, indispensable : [형] 결정적인, 필수적인, 매우 중요한
<=>
trivial, marginal, negligible, unimportant : [형] 사소한, 미미한, 중요하지 않은

deadly, fatal, lethal, mortal : [형] 치명적인, 죽음을 초래하는

decisive, conclusive, definitive, final : [형] 결정적인, 확정적인

deliberate, intentional, planned, premeditated : [형] 의도적인, 계획적인
<=>
accidental, unintentional, unplanned, inadvertent : [형] 우발적인, 의도치 않은

dense, compact, crowded, thick : [형] 밀집한, 빽빽한
<=>
sparse, scattered, dispersed, thin : [형] 드문드문한, 흩어진

dependent, reliant, contingent, conditional : [형] 의존하는, ~에 달려 있는
<=>
independent, autonomous, self-reliant, self-sufficient : [형] 독립적인, 자율적인

distinct, separate, discrete, different : [형] 뚜렷이 다른, 별개의

diverse, varied, manifold, assorted : [형] 다양한, 여러 가지의
<=>
uniform, homogeneous, identical, same : [형] 획일적인, 동일한

dominant, prevailing, predominant, primary : [형] 지배적인, 우세한

enormous, massive, immense, colossal : [형] 막대한, 엄청난, 대규모의
<=>
tiny, minute, minuscule, microscopic : [형] 아주 작은, 극소의

excessive, exorbitant, extreme, immoderate : [형] 과도한, 지나친
<=>
moderate, reasonable, restrained, temperate : [형] 적당한, 절제된

exclusive, sole, restricted, limited : [형] 배타적인, 독점적인
<=>
inclusive, comprehensive, open, all-embracing : [형] 포용적인, 포괄적인

explicit, clear, unambiguous, unequivocal : [형] 명시적인, 분명한
<=>
implicit, implied, tacit, unspoken : [형] 암묵적인, 내포된

flexible, adaptable, pliable, versatile : [형] 유연한, 적응할 수 있는
<=>
rigid, inflexible, unyielding, stiff : [형] 엄격한, 경직된, 융통성 없는

harmonious, amicable, compatible, peaceful : [형] 조화로운, 화목한

hazardous, dangerous, perilous, risky : [형] 위험한

hostile, antagonistic, unfriendly, adverse : [형] 적대적인, 비우호적인
<=>
friendly, hospitable, welcoming, amicable : [형] 우호적인, 친절한

immune, resistant, impervious, invulnerable : [형] 면역이 된, 저항력이 있는, 영향받지 않는
<=>
vulnerable, susceptible, defenseless, exposed : [형] 취약한, 민감한, 노출된

impartial, unbiased, objective, neutral : [형] 공정한, 편견 없는, 객관적인
<=>
biased, prejudiced, partial, one-sided : [형] 편향된, 편파적인

impractical, unrealistic, unfeasible, unworkable : [형] 비현실적인, 비실용적인
<=>
practical, realistic, viable, feasible : [형] 실용적인, 현실적인, 실행 가능한

indefinite, vague, undetermined, unclear : [형] 불명확한, 무기한의

indirect, circuitous, roundabout, oblique : [형] 간접적인, 우회적인
<=>
direct, straightforward, immediate, straight : [형] 직접적인, 곧장 가는

inevitable, unavoidable, inescapable, certain : [형] 피할 수 없는, 불가피한
<=>
avoidable, preventable, evadable, avertable : [형] 피할 수 있는, 예방 가능한

infectious, contagious, communicable, transmissible : [형] 전염성의, 감염성의

infinite, limitless, boundless, endless : [형] 무한한, 끝없는
<=>
finite, limited, bounded, restricted : [형] 유한한, 제한된

influential, powerful, authoritative, impactful : [형] 영향력 있는, 유력한

innate, inborn, inherent, intrinsic : [형] 타고난, 선천적인, 내재된
<=>
acquired, learned, extrinsic, external : [형] 습득된, 후천적인, 외적인

instructive, educational, informative, enlightening : [형] 유익한, 교훈적인

meaningful, significant, worthwhile, important : [형] 의미 있는, 가치 있는, 중요한
<=>
meaningless, unworthy, worthless, pointless : [형] 무의미한, 가치가 없는

notable, remarkable, noteworthy, outstanding : [형] 주목할 만한, 두드러진

obedient, compliant, submissive, docile : [형] 순종적인, 말을 잘 듣는
<=>
rebellious, defiant, disobedient, unruly : [형] 반항적인, 불복종하는

ongoing, continuous, continuing, underway : [형] 계속 진행 중인

overpowering, overwhelming, irresistible, crushing : [형] 압도적인, 억누를 수 없는

parallel, analogous, comparable, similar : [형] 유사한, 평행한

passive, inactive, submissive, inert : [형] 수동적인, 소극적인

plausible, credible, believable, reasonable : [형] 그럴듯한, 타당한

previous, prior, preceding, former : [형] 이전의, 사전의
<=>
subsequent, following, succeeding, later : [형] 그 후의, 차후의

pristine, unspoiled, immaculate, untouched : [형] 원래 상태의, 오염되지 않은, 아주 깨끗한

profound, deep, insightful, philosophical : [형] 심오한, 깊은
<=>
superficial, shallow, cursory, surface : [형] 피상적인, 얕은

representative, typical, emblematic, symbolic : [형] 대표적인, 상징하는

resilient, tough, adaptable, flexible : [형] 회복력 있는, 탄력 있는

responsible for, accountable for, liable for, in charge of : [형] ~에 책임이 있는

responsive, receptive, reactive, attentive : [형] 반응하는, 호응하는

substantial, concrete, tangible, solid : [형] 실질적인, 구체적인

successive, consecutive, sequential, following : [형] 연속적인, 잇따른

sustainable, viable, maintainable, enduring : [형] 지속 가능한
<=>
unsustainable, unviable, ruinous, destructive : [형] 지속 불가능한

transformative, revolutionary, groundbreaking, radical : [형] 혁신적인, 변화를 가져오는

uncontrollable, unrestrained, unchecked, rampant : [형] 통제할 수 없는, 억제되지 않은

underprivileged, disadvantaged, deprived, impoverished : [형] 혜택받지 못한, 소외된
<=>
privileged, advantaged, affluent, favored : [형] 특권을 누리는, 유복한

unforeseen, unexpected, unanticipated, sudden : [형] 예상치 못한, 뜻밖의

unpredictable, erratic, volatile, changeable : [형] 예측할 수 없는, 변덕스러운
<=>
predictable, foreseeable, steady, consistent : [형] 예측 가능한, 안정적인

unsolvable, insoluble, insurmountable, impossible : [형] 해결할 수 없는

vigorous, energetic, dynamic, active : [형] 활발한, 왕성한

wasteful, extravagant, prodigal, uneconomical : [형] 낭비하는, 사치스러운
<=>
thrifty, frugal, economical, saving : [형] 검소한, 절약하는

abundance, plenty, profusion, wealth : [명] 풍부함, 풍요
<=>
scarcity, shortage, deficiency, lack : [명] 희소성, 부족, 결핍

adaptation, adjustment, modification, acclimation : [명] 적응, 순응

adversity, hardship, misfortune, difficulty : [명] 역경, 고난, 어려움

ancestor, forefather, predecessor, forebear : [명] 조상, 선조
<=>
descendant, offspring, successor, heir : [명] 후손, 자손

aspect, facet, dimension, feature : [명] 측면, 일면, 차원

assertion, claim, statement, declaration : [명] 주장, 진술

assumption, presumption, hypothesis, premise : [명] 가정, 추정, 전제

attitude, stance, outlook, viewpoint : [명] 태도, 관점, 시각

autonomy, independence, self-determination, freedom : [명] 자율성, 독립
<=>
dependence, reliance, subordination, subjection : [명] 의존, 종속

avenue, means, method, way : [명] 방법, 수단, 경로

awareness, consciousness, perception, recognition : [명] 인식, 자각, 지각

barrier, obstacle, hurdle, impediment : [명] 장벽, 장애물, 방해물

benchmark, criterion, standard, yardstick : [명] 기준, 척도, 표준

bias, prejudice, partiality, preconception : [명] 편향, 편견

boredom, tedium, monotony, dullness : [명] 지루함, 따분함

breeding ground, hotbed, cradle, nursery : [명] 온상, 번식지

burden, load, strain, weight : [명] 부담, 짐, 압박

characteristic, trait, quality, feature : [명] 특징, 특성

conscience, morality, scruples, ethics : [명] 양심, 도덕심

consequence, outcome, effect, result : [명] 결과, 영향

consideration, contemplation, reflection, deliberation : [명] 고려, 숙고, 성찰

construal, interpretation, reading, understanding : [명] 해석, 이해

consumption, expenditure, depletion, use : [명] 소비, 소모

core, essence, heart, center : [명] 핵심, 본질, 중심

credibility, reliability, trustworthiness, legitimacy : [명] 신뢰성, 신빙성, 정당성

decline, decrease, reduction, downturn : [명] 쇠퇴, 감소
<=>
growth, increase, surge, expansion : [명] 성장, 증가, 급증, 확대

disappearance, vanishing, extinction, loss : [명] 사라짐, 소멸, 멸종
<=>
emergence, appearance, advent, arrival : [명] 출현, 대두

diversity, variety, multiplicity, range : [명] 다양성

dominance, supremacy, ascendancy, control : [명] 우세, 지배

echo, reverberation, resonance, reflection : [명] 메아리, 반향

elimination, eradication, removal, abolition : [명] 제거, 근절, 폐지

equality, parity, fairness, sameness : [명] 평등, 동등
<=>
inequality, disparity, inequity, imbalance : [명] 불평등, 격차

hierarchy, ranking, pecking order, order : [명] 위계, 계층 구조

hygiene, sanitation, cleanliness, sanitary conditions : [명] 위생, 청결

indicator, index, gauge, measure : [명] 지표, 척도

indulgence, excess, extravagance, luxury : [명] 탐닉, 방종, 사치

instability, volatility, precariousness, unsteadiness : [명] 불안정
<=>
stability, steadiness, constancy, balance : [명] 안정성, 균형

institution, organization, establishment, agency : [명] 기관, 제도

interconnectedness, interdependence, interrelatedness, connection : [명] 상호 연결성, 상호 의존

interference, interruption, intrusion, meddling : [명] 간섭, 방해

irony, paradox, contradiction, incongruity : [명] 아이러니, 역설

justice, fairness, equity, righteousness : [명] 정의, 공정

mechanism, apparatus, system, workings : [명] 기제, 작동 구조, 메커니즘

mortality, death, fatality, loss of life : [명] 사망률, 죽음

negotiation, bargaining, dialogue, discussion : [명] 협상, 교섭

notion, concept, idea, thought : [명] 개념, 생각, 관념

nourishment, nutrient, sustenance, nutrition : [명] 영양분, 영양소

observation, scrutiny, inspection, surveillance : [명] 관찰, 감시

opportunity cost, trade-off, sacrifice, loss : [명] 기회비용, 상충 관계

oversight, supervision, monitoring, management : [명] 감독, 감시

pandemic, plague, pestilence, epidemic : [명] 전세계적인 유행병, 전염병

phenomenon, occurrence, event, happening : [명] 현상, 사건

practice, custom, convention, tradition : [명] 관행, 관습, 전통

preference, inclination, partiality, liking : [명] 선호, 경향

principle, rule, doctrine, belief : [명] 원칙, 신념

privilege, prerogative, advantage, benefit : [명] 특권, 혜택

resilience, toughness, elasticity, adaptability : [명] 회복력, 탄력

room, scope, leeway, margin : [명] 여지, 가능성

settlement, agreement, resolution, compromise : [명] 합의, 해결, 타협

significance, importance, consequence, weight : [명] 중요성, 의의

sophistication, refinement, elegance, complexity : [명] 정교함, 세련됨

spread, diffusion, proliferation, transmission : [명] 확산, 전파

superiority, supremacy, predominance, excellence : [명] 우월성, 우수성

survival, endurance, subsistence, persistence : [명] 생존, 살아남음

uncertainty, doubt, ambiguity, unpredictability : [명] 불확실성, 의문
<=>
certainty, assurance, conviction, confidence : [명] 확실성, 확신

variation, fluctuation, deviation, difference : [명] 변화, 변동, 차이

vulnerability, susceptibility, weakness, fragility : [명] 취약성, 연약함

worldview, ideology, philosophy, outlook : [명] 세계관, 가치관

actively, vigorously, energetically, enthusiastically : [부] 적극적으로, 활발하게
<=>
passively, idly, sluggishly, inactively : [부] 수동적으로, 소극적으로

adequately, sufficiently, satisfactorily, enough : [부] 적절히, 충분히
<=>
inadequately, insufficiently, poorly, scantily : [부] 불충분하게, 부적절하게

alternatively, instead, otherwise, on the other hand : [부] 그 대신에, 다르게

arguably, plausibly, conceivably, arguably speaking : [부] 주장하건대, 거의 틀림없이

autonomously, independently, freely, on one's own : [부] 자율적으로, 독립적으로

consciously, deliberately, intentionally, knowingly : [부] 의식적으로, 의도적으로
<=>
unconsciously, spontaneously, instinctively, automatically : [부] 무의식적으로, 저절로, 본능적으로

crucially, critically, vitally, decisively : [부] 결정적으로, 매우 중요하게

effectively, efficiently, productively, well : [부] 효과적으로, 효율적으로
<=>
ineffectively, inefficiently, fruitlessly, poorly : [부] 비효과적으로, 비효율적으로

entirely, completely, totally, wholly : [부] 완전히, 전적으로
<=>
partially, partly, incompletely, slightly : [부] 부분적으로, 불완전하게

eventually, ultimately, finally, in the long run : [부] 결국, 마침내, 장기적으로 보면

excessively, overly, unduly, too much : [부] 과도하게, 지나치게
<=>
moderately, reasonably, mildly, slightly : [부] 적당하게, 약간

fundamentally, essentially, inherently, basically : [부] 근본적으로, 본질적으로

gradually, progressively, steadily, little by little : [부] 서서히, 점진적으로
<=>
rapidly, swiftly, suddenly, quickly : [부] 빠르게, 갑자기

merely, solely, purely, exclusively : [부] 단지, 오로지, 순전히

objectively, impartially, neutrally, fairly : [부] 객관적으로, 공정하게
<=>
subjectively, partially, unfairly, biasedly : [부] 주관적으로, 편파적으로

sequentially, serially, consecutively, in turn : [부] 순차적으로, 연속적으로, 차례로
<=>
simultaneously, concurrently, in parallel, at once : [부] 동시에, 병행하여

thereby, thus, consequently, as a result : [부] 그렇게 함으로써, 그 결과

according to, based on, in accordance with, depending on : [전] ~에 따르면, ~에 기초하여

despite, in spite of, notwithstanding, for all : [전] ~에도 불구하고

and yet, nevertheless, nonetheless, however : [숙] 그런데도, 그렇지만

to put it another way, in other words, namely, i.e. : [숙] 다시 말해서, 즉

rather than, instead of, in place of, as opposed to : [숙] ~보다는, ~ 대신에


[passage_E2_L3: 3과 본문]
# 지문을 읽으며 그 속의 단어 뜻을 살펴보자.
[[It appears that | it appears[seems] that ~]] viruses [[exist | exist]] [[solely | solely]] to bring [[suffering | suffering]] to [[humanity | humanity]].
The 1918 [[influenza | influenza]] [[pandemic | pandemic]] is [[estimated | estimate]] to have killed 50 to 100 million people.
[[Smallpox | smallpox]] [[claimed | claim]] the [[lives | life]] of a [[further | further]] 200 million people in the 20th century alone, [[according to | according to ~]] estimates.
And of course, the recent COVID-19 [[pandemic | pandemic]] has taken several million [[lives | life]], [[affecting | affect]] almost every [[aspect | aspect]] of human [[life | life]] worldwide.
===
[[Outbreaks | outbreak]] of [[viral | viral]] diseases are frequently [[linked to | link ~ to …]] contact with [[wild | wild]] animals such as bats.
Such contacts [[allow | allow ~ toR]] new viruses [[to | allow ~ toR]] enter human bodies that have no [[prior | prior]] [[immunity | immunity]] to such viruses.
[[Historically | historically]], [[natural | natural]] [[barriers | barrier]] such as mountains and forests [[prevented | prevent ~ from V-ing]] animal viruses [[from | prevent ~ from V-ing]] infecting humans.
[[Industrialization | industrialization]] has [[destroyed | destroy]] these [[barriers | barrier]], and [[climate change | climate change]] has pushed some [[wild | wild]] animals out of their [[original | original]] [[habitats | habitat]].
===
These changes have [[resulted in | result in ~]] an [[increase | increase]] in [[interactions | interaction]] [[between | between A and B]] human [[and | between A and B]] wild animals, meaning more opportunities for the viruses [[present | present]] in [[wild | wild]] animals to spread to humans.
This is the [[primary | primary]] reason for scientists’ [[concern | concern]] that [[pandemics | pandemic]] may [[increase | increase]] in the future.
Then, is the virus truly a [[harmful | harmful]] presence to humans?
[[Not necessarily | not necessarily]].
===
*Keepers of the Earth*
What is less commonly known is that viruses [[play | play a(n) ~ role in …]] crucial [[roles in | play a(n) ~ role in …]] [[supporting | support]] much of [[life | life]] on Earth.
This is because [[researchers | researcher]] have only recently begun [[investigating | investigate]] the viruses that [[sustain | sustain]] us and [[the planet | the planet]], [[instead of | instead of ~]] just those that [[harm | harm]] us.
Therefore, scientists have much more to learn about viruses than they currently know.
What they do know is that viruses [[act as | act as ~]] the [[primary | primary]] [[regulators | regulator]] of [[bacterial | bacterial]] and insect [[populations | population]].
===
Since viruses do not have [[reproductive | reproductive]] [[functions | function]] [[on their own | on one’s own]], they steal the [[reproductive | reproductive]] [[functions | function]] of other [[organisms | organism]] to [[multiply | multiply]].
Some types of viruses use bacteria.
When the virus [[continues | continue]] to [[multiply | multiply]] inside the bacteria, the bacteria [[eventually | eventually]] die, and the newly [[produced | produce]] viruses [[go on to | go on toR]] infect other bacteria.
This [[whole | whole]] process helps viruses [[control | control]] the [[excessive | excessive]] [[growth | growth]] of [[certain | certain]] bacteria.
===
The greater [[significance | significance]] of viruses [[infecting | infect]] bacteria is that they [[play | play a(n) ~ role in …]] a vital [[role in | play a(n) ~ role in …]] [[supplying | supply ~ to …]] oxygen [[to | supply ~ to …]] our planet.
About half of the [[oxygen | oxygen]] on Earth is [[produced | produce]] by plankton in the [[oceans | ocean: [명] 바다, 대양]], and the [[primary | primary]] food [[source | source]] for these plankton is [[nutrients | nutrient]] [[released | release]] from bacteria killed by [[viral | viral]] [[infections | infection]].
If viruses did not [[infect | infect]] and kill bacteria, there would be no [[bacterial | bacterial]] [[remains | remains]], [[leading to | lead to ~]] a [[lack | lack]] of plankton.
Without plankton, half of Earth’s [[oxygen | oxygen]] would [[disappear | disappear]].
In short, without viruses, the [[lack | lack]] of [[oxygen | oxygen]] would make it impossible for humans to [[survive | survive]].
===
Insect [[species | species / species]] [[populations | population]] are also [[regulated | regulate]] by viruses.
When a specific type of insect increases [[excessively | excessively]], the viruses that [[infect | infect]] those insects also [[increase | increase]], [[reducing | reduce]] their numbers.
This, [[in turn | in turn]], creates [[room | room]] for other types of insects to [[flourish | flourish]].
[[Considering | considering ~]] the [[chain | chain]] of food in nature, it would not be difficult to [[assume | assume]] that viruses [[fulfill | fulfill]] important [[functions | function]] in [[regulating | regulate]] other [[species | species / species]].
We have just started to understand their various roles in the [[ecosystem | ecosystem]].
===
*Helpers of Evolution*
Another less [[recognized | recognized]] role of viruses is their [[contribution | contribution]] to the [[evolution | evolution]] of [[life | life]] on Earth.
When a virus [[infects | infect]] a [[reproductive | reproductive]] [[cell | cell]] of its [[host | host]], such as an [[egg | egg]] or [[sperm | sperm]], the viral DNA may be [[passed down to | pass ~ down to …]] the [[host’s | host]] [[offspring | offspring]].
The [[insertion | insertion]] of new DNA into [[genomes | genome]] is a significant [[mechanism | mechanism]] of [[evolution | evolution]].
Without viruses, in other words, the evolutionary [[potential | potential]] for all [[life | life]] on [[the planet | the planet]] would be impacted.
One example of viruses’ [[contributions | contribution]] to [[evolution | evolution]] is their role in the [[development | development]] of the [[placenta | placenta]] in [[mammals | mammal]].
===
A [[placenta | placenta]] is a [[complex | complex]] [[organ | organ]] that helps the [[fetus | fetus]] grow securely inside its mother’s body.
It [[facilitates | facilitate]] the [[exchange | exchange]] of [[oxygen | oxygen]], [[nutrients | nutrient]], and [[waste products | waste product]] while [[protecting | protect ~ from …]] the fetus [[from | protect ~ from …]] the mother’s [[immune | immune]] system.
In the early days of [[evolution | evolution]], [[female | female]] animals had to [[leave | leave]] their [[offspring | offspring]] in one [[location | location]], like [[eggs | egg]] in a nest, making them [[vulnerable | vulnerable]] to [[predators | predator]].
After the [[emergence | emergence]] of the [[placenta | placenta]], [[females | female]] were able to carry their [[young | young]] inside their bodies safely from one [[location | location]] to another.
Viruses that [[infected | infect]] our [[remote | remote]] [[ancestors | ancestor]] more than 130 million years ago have been [[reported | report]] to have [[served | serve]] a key [[function | function]] in the [[development | development]] of this vital [[organ | organ]].
===
*Means for Cures*
As [[scientific | scientific: [형] 과학적인, 과학의]] knowledge about viruses [[continues | continue]] to [[expand | expand]], new opportunities for [[utilizing | utilize]] them in the battle against diseases are [[arising | arise]].
Of [[notable | notable]] [[interest | interest]] are the areas of [[gene | gene]] [[therapy | therapy]] and [[cancer | cancer]] treatment.
[[Genes | gene]] can be [[compared to | compare ~ to …]] [[instruction | instruction]] [[guides | guide]] that [[govern | govern]] how our bodies [[function | function]].
Sometimes, people are born with [[genetic | genetic]] [[disorders | disorder]], which can [[lead to | lead to ~]] health problems.
[[Gene | gene]] [[therapy | therapy]] [[steps in | step in]] to [[fix | fix]] these issues.
The [[essence | essence]] of [[gene | gene]] [[therapy | therapy]] [[lies | lie (- lay - lain)]] in [[delivering | deliver ~ to …]] corrected genetic instructions [[to | deliver ~ to …]] a [[patient’s | patient]] [[cells | cell]], [[enabling them to function | enable ~ toR]] properly.
===
In this process, specially [[modified | modify]] viruses are used as one of the [[carriers | carrier]] of the [[genetic | genetic]] [[instructions | instruction]].
If the [[patient’s | patient]] [[cells | cell]] [[function | function]] properly, it can potentially help the body [[fight off | fight ~ off]] [[certain | certain]] diseases.
Using viruses to treat [[cancer | cancer]], another use of viruses, is [[based on | based on[upon] ~]] the [[notion | notion]] of [[utilizing | utilize]] their natural ability to [[infect | infect]] and kill [[cells | cell]].
If successful, viruses can be [[manipulated | manipulate]] to [[specifically | specifically]] [[target | target]] and [[destroy | destroy]] [[cancer | cancer]] [[cells | cell]] while leaving healthy [[cells | cell]] [[unharmed | unharmed]].
The use of viruses in [[gene | gene]] [[therapy | therapy]] and [[cancer | cancer]] treatment is [[still | still]] in the early [[stages | stage]].
However, many [[researchers | researcher]] are [[involved in | involve ~ in …]] hundreds of projects with the goal of [[discovering | discover]] [[cures | cure]] for diseases that were once thought to be [[incurable | incurable]].
===
We have yet to [[find out | find ~ out]] how many virus types even [[exist | exist]], [[let alone | let alone]] the [[characteristics | characteristic]] of each of them.
The more we learn about viruses, however, the better [[equipped | equip ~ toR]] we will be to use [[certain | certain]] viruses for [[beneficial | beneficial]] [[purposes | purpose]] and to develop [[defenses | defense]] against viruses that could [[lead to | lead to ~]] the next [[pandemic | pandemic]].
More than that, learning more about [[viral | viral]] [[diversity | diversity]] will help us [[reach | reach]] a deeper understanding of the [[working | working]] of our planet, [[ecosystems | ecosystem]], and our own bodies.


[passage_mg_h2_26.10_1: 모고 지문 1 (20~29)]
# 지문을 읽으며 그 속의 단어 뜻을 살펴보자.
=== 20번 ===
[[Life | life]] is full of [[possibilities | possibility]].
If we, like gardeners, provide a [[suitable | suitable]] [[environment | environment]] and let children [[grow | growth]] [[at their own pace | at one's own pace]], they will [[spontaneously | spontaneously]] [[explore | explore]] the world, developing [[curiosity | curiosity]], [[creativity | creativity]], and [[independence | independence]].
Such children love [[life | life]], [[dare to | dare toR]] [[challenge | challenge]], and [[possess | possess]] [[initiative | initiative]].
But if we, like carpenters, always try to "shape" children into our ideal image, they will [[gradually | gradually]] lose [[autonomy | autonomy]], becoming [[accustomed to | accustomed to ~]] following others' [[instructions | instruction]].
Such children quickly lose their sense of direction as they [[grow | growth]], because they are used to being arranged for, [[rather than | rather than ~]] [[actively | actively]] choosing their path.
As parents, our role should be that of gardeners, providing sunlight, rain, and [[fertile | fertile]] [[soil | soil]], allowing children to [[grow | growth]] [[naturally | naturally]] [[at their own pace | at one's own pace]].
It should not be that of carpenters, trying to [[carve | carve]] out a "perfect" piece [[according to | according to ~]] our [[will | will]].
The [[core | core]] of education starts with understanding [[life | life]] and helping children find their own "map" to find their direction in a [[complex | complex]] world.

=== 21번 ===
To see how borrowing and lending changes a person's [[worldview | worldview]], [[consider | consider]] what the [[rate of interest | rate of interest]] does to people's [[perception | perception]] of time.
[[Imagine | imagine]] you are lending to somebody at an [[interest | interest]] [[rate | rate]] of 10 percent per year for five years.
This [[rate | rate]] tells us that the money lent has a cost that reflects the risk of you not being repaid and the [[opportunity cost | opportunity cost]] of not spending that money yourself.
The longer the [[term | term]] of the [[loan | loan]], the higher the [[chance | chance]] you won't be paid back because it is [[further | further]] into the future ― which [[by definition | by definition]] is [[unknowable | unknowable]] ― and the longer you will have to wait before spending the money yourself.
In order to make this [[worthwhile | worthwhile]] for the lender, money has to have a price ― a cost to the borrower and [[income | income]] to the lender.
This price [[factors in | factor]] the [[value | value]] of time.
[[To put it another way | to put it another way]], a bird in the hand is worth two in the bush.

=== 22번 ===
Social and environmental [[responsibility | responsibility]] has become an [[increasingly | increasingly]] important [[ethical | ethical]] [[consideration | consideration]] for [[content | content]] creators.
As global [[awareness | awareness]] of social, environmental, and [[sustainability | sustainability]] issues grows, many [[content | content]] creators are being [[called upon to | called upon toR]] [[consider | consider]] the broader [[impact | impact]] of their work.
This [[includes | include]] [[addressing | address]] topics such as [[climate change | climate change]], social [[justice | justice]], and [[ethical | ethical]] [[consumerism | consumerism]] in their [[content | content]].
[[Content | content]] creators have a [[platform | platform]] that can [[influence | influence]] their audience's [[attitudes | attitude]] and [[behaviors | behavior / behaviour]], and they have a [[responsibility | responsibility]] to use that [[platform | platform]] for positive change.
For example, [[promoting | promote]] environmentally [[sustainable | sustainable]] products or supporting [[causes | cause]] [[related to | related to ~]] [[equality | equality]] and [[justice | justice]] can help [[raise | raise]] [[awareness | awareness]] and [[drive | drive]] [[meaningful | meaningful]] social [[impact | impact]].
[[Ethical | ethical]] [[content | content]] creators not only [[focus on | focus on ~]] [[promoting | promote]] their products or services [[but also | not only ~ but also]] [[consider | consider]] the values and [[causes | cause]] they [[support | support]], [[ensuring | ensure]] that their [[content | content]] aligns with their social and environmental principles.

=== 23번 ===
Research on [[cephalopod | cephalopod]] [[neurobiology | neurobiology]] [[suggests | suggest]] that an octopus [[possesses | possess]] [[roughly | roughly]] five hundred million [[neurons | neuron]].
What makes this system [[unusual | unusual]] is where many of those [[neurons | neuron]] are [[located | locate]].
More than half are [[distributed | distribute]] throughout the arms [[rather than | rather than ~]] concentrated [[entirely | entirely]] in the central brain.
Each arm contains networks of [[nerve | nerve]] cells [[capable of | capable]] controlling [[complex | complex]] movements and [[responding to | respond to ~]] [[sensory | sensory]] input [[locally | locally]].
This means that many actions do not require [[detailed | detailed]] [[instructions | instruction]] from the brain itself.
Instead, the arms [[function | function]] as highly [[capable | capable]] extensions of the [[nervous system | nervous system]] that [[interact | interact]] with the [[environment | environment]] directly.
The [[suckers | sucker]] [[lining | line]] each arm play an important role in this [[process | process]].
These [[structures | structure]] provide strong [[grip | grip]] but also [[detect | detect]] [[chemical | chemical]] signals on surfaces they contact.
[[Marine | marine]] biologists studying octopus [[behavior | behavior / behaviour]] have shown that this allows the animal to gather [[chemical | chemical]] information through touch.
In [[practical | practical]] terms, an octopus can [[effectively | effectively]] taste what it touches.

=== 24번 ===
[[Consistent | consistent]] though he may be, some of Aristotle's ideas meet us today as strange.
He had no [[difficulty | have no difficulty (in) V-ing]] [[justifying | justify]] [[slavery | slavery]], for example, and in his [[era | era]], philosophers enjoyed positions of high [[privilege | privilege]] and [[influence | influence]].
Because of their [[practice | practice]] of [[contemplation | contemplation]] for the highest human good, philosophers were considered [[worthy | worthy]] to have all the best things in [[life | life]].
[[Somehow | somehow]] that [[assertion | assertion]] seems [[oddly | oddly]] [[self-serving | self-serving]].
It [[serves | serve]] us to remember that every great [[thinker | thinker]] is of her own time and speaks to a [[particular | particular]] [[audience | audience]], and certainly Aristotle is no [[exception | exception]].
Human flourishing as he understood it probably would not be [[nearly | nearly]] as [[inclusive | inclusive]] as we would want it to be today.
How he understood right and good is best taken to be an [[indicator | indicator]] of how the privileged [[elite | elite]] of ancient Greek [[society | society]] [[tended to | tend toR]] understand right and good.
[[As a result | as a result]], [[for all | for all]] it does well, it is also deeply [[flawed | flawed]].

=== 29번 ===
You might think of [[survival | survival]] as a race in which a [[hurdle | hurdle]] has to be jumped every year.
The early hurdles were once very high, and many people fell before [[clearing | clear]] the first few.
[[Demographically | demographically]], [[humankind | humankind]] was living close to a [[state of nature | state of nature]], and nature is extremely [[wasteful | wasteful]] of [[life | life]].
From only a very small number of [[figs | fig]] will even one of many [[seeds | seed]] become a [[fig | fig]] tree.
Almost a [[quarter | quarter]] of baboons born in the [[wild | wild]] die before they are a year old, which is [[fairly | fairly]] [[typical | typical]] for [[primates | primate]].
[[Infant | infant]] [[mortality | mortality]] rates for humans in [[pre-modern | pre-modern]] [[agricultural | agricultural]] societies were similar to, and sometimes higher, than those of apes.
Things were little better for our [[hunter-gatherer | hunter-gatherer]] [[ancestors | ancestor]], a [[quarter | quarter]] of whom failed to [[reach | reach]] their first birthday, while another [[quarter | quarter]] didn't live long enough to [[reproduce | reproduce]] just about everywhere until the nineteenth century.
[[Had it been otherwise | had it been otherwise]], the huge [[recent | recent]] [[growth | growth]] in human [[population | population]] would have [[occurred | occur]] much earlier.


[passage_mg_h2_26.10_2: 모고 지문 2 (30~35)]
# 지문을 읽으며 그 속의 단어 뜻을 살펴보자.
=== 30번 ===
A study by Eva McMahan, professor of speech communication, [[confirmed | confirm]] the [[dominance | dominance]] of [[nonverbal | nonverbal]] signals.
The [[phenomenon | phenomenon / phenomena]], however, was especially [[pronounced | pronounced]] when adults found themselves in situations with conflicting messages ([[i.e. | i.e.]], situations in which the contents of the [[verbal | verbal]] and [[nonverbal | nonverbal]] messages [[differ | differ]]).
[[Attempts | attempt]] to [[manipulate | manipulate]] another person [[verbally | verbally]] are therefore likely to fail if the [[accompanying | accompany]] [[nonverbal | nonverbal]] communication does not [[match | match]] the [[spoken | spoken]] message.
This is because people [[trust | trust]] [[nonverbal | nonverbal]] messages more than [[verbal | verbal]] ones.
When somebody tells you that they enjoy spending time with you, but you [[notice | notice]] how they are [[looking away | look away]] and are [[forcing a smile | force a smile]], you are probably less [[inclined to | inclined toR]] believe their words.
The same is probably true when you are back at the office after a sickness and your [[colleague | colleague]] tells you with a [[displeased | displeased]] [[expression | expression]] that they were happy to [[take over | take over]] your [[workload | workload]].
You might not believe that they enjoyed [[replacing | replace]] you while you were gone.

=== 31번 ===
A person who lives eighty years lives some twentynine thousand days, and the [[overwhelming | overwhelming]] [[majority | majority]] of the [[behaviour | behavior / behaviour]] packed into them runs on settings [[laid down | lay down]], most of them, [[decades | decade]] earlier and rarely [[inspected | inspect]] since.
This need not be a [[hopeless | hopeless]] thought.
[[In one light | in one light]] it is a [[triumph | triumph]] of [[engineering | engineering]].
If you had to [[consciously | consciously]] decide every footstep and every forkgrip and every word, you would never make it out of bed; the [[deliberate | deliberate]] mind is far too slow and too [[costly | costly]] to run a [[whole | whole]] [[life | life]] [[in real time | in real time]], and any [[creature | creature]] that tried would be [[outcompeted | outcompete]] by a [[creature | creature]] that didn't.
The [[automation | automation]] is [[precisely | precisely]] what [[frees | free]] the [[captain | captain]] to [[come up | come up]] on [[deck | deck]] for the few problems that actually require him.
The [[default | default]] is not a [[flaw | flaw]] in the human design.
It is [[arguably | arguably]] the central feature, the thing that makes a [[complex | complex]] [[life | life]] [[affordable | affordable]] at all.

=== 32번 ===
If we understand mass culture as a weakening factor of the cultural [[ties | tie]] that [[unite | unite A to B]] people [[to | unite A to B]] their traditions, mass culture [[weakens | weaken]] the [[intermediary | intermediary]] [[institutions | institution]] in [[society | society]] (e.g. the family or the school), diminishing their role and [[overlapping | overlap]] these [[institutions | institution]].
For example, courts are traditional social [[institutions | institution]] and important for the normal and [[harmonious | harmonious]] [[functioning | functioning]] of [[collective | collective]] [[life | life]].
However, when people turn to social networks to [[put pressure on | put pressure on ~]] [[judicial | judicial]] decisions in [[certain | certain]] mediated and [[politicized | politicize]] processes, this [[practice | practice]] is [[popularized | popularize]] and becomes a [[habitual | habitual]] form of culture, which is [[harmful | harmful]].
Justice must not be done in the [[public square | public square]], which today is [[converted into | convert A into B]] a [[virtual | virtual]] [[dimension | dimension]], the social networks.
In a [[democratic | democratic]] [[state of law | state of law]], the [[appropriate | appropriate]] place to [[judge | judge]] and make [[justice | justice]] is the [[court | court]] and in a way that is immune to popular [[pressure | pressure]].

=== 33번 ===
Human [[development | development]] is now [[increasingly | increasingly]] understood as an [[ongoing | ongoing]], [[flexible | flexible]], and [[evolving | evolve]] [[process | process]] [[rather than | rather than ~]] a fixed [[sequence | sequence]] of stages.
At the [[core | core]] of this [[perspective | perspective]] [[lies | lie (- lay - lain)]] the [[concept | concept]] of [[plasticity | plasticity]].
[[Plasticity | plasticity]] [[refers to | refer to ~]] the human [[capacity | capacity]] to change, [[adapt | adapt]], and [[reorganize | reorganize]] [[cognitive | cognitive]], [[emotional | emotional]], and [[behavioural | behavioural]] [[patterns | pattern]] [[in response to | in response to ~]] [[life | life]] experiences, environmental [[demands | demand]], and [[biological | biological]] changes.
It [[highlights | highlight]] that [[individuals | individual]] are not [[merely | merely]] [[passive | passive]] [[recipients | recipient]] of [[development | development]] but active [[agents | agent]] [[capable of | capable]] [[growth | growth]] throughout their lives.
In earlier views, [[development | development]] was believed to [[occur | occur]] mainly during childhood, with [[adulthood | adulthood]] seen as a period of [[stability | stability]] and old age as a [[phase | phase]] of [[decline | decline]].
The [[concept | concept]] of [[plasticity | plasticity]] challenges this [[rigid | rigid]] [[outlook | outlook]] by emphasizing that [[development | development]] [[continues | continue]] across the [[entire | entire]] [[lifespan | lifespan]].
Although the [[extent | extent]] of change may [[vary | vary]] at different stages, every [[phase | phase]] of [[life | life]] allows [[room | room]] for [[adaptation | adaptation]] and [[transformation | transformation]].

=== 34번 ===
Social media has [[altered | alter]] business, [[politics | politics]], and friendships, making [[going viral | go viral]] a [[household term | household term]].
The global financial industry links every bank and [[countless | countless]] [[households | household]] in every country, making us [[vulnerable | vulnerable]] to human error [[taking place | take place]] on the other side of the world.
As Columbia University [[strategy | strategy]] professor Rita McGrath explains, years ago most of our [[institutions | institution]] were [[separate | separate]] and [[thereby | thereby]] [[buffered | buffer]] from the [[effects | effect]] of errors outside their walls.
That is [[no longer | no longer]] the case.
The [[digitization | digitization]] of [[massive | massive]] amounts of information has continued to [[grow | growth]] [[enormously | enormously]] as the cost of computing power has [[decreased | decrease]].
The [[development | development]] of smart systems that communicate [[autonomously | autonomously]] [[gave rise to | give rise to ~]] an [[infinite | infinite]] variety of [[potential | potential]] [[breakdowns | breakdown]].
This [[interdependence | interdependence]] is a [[breeding ground | breeding ground]] for [[complex | complex]] failure.
As Rita puts it, when "things that [[used to | used toR]] be kept [[separate | separate]] [[bump up against | bump]] each other, it becomes far more difficult to predict what's going to happen next."
Information technology creates new [[vulnerabilities | vulnerability]] because [[interconnectedness | interconnectedness]] [[instantly | instantly]] [[spreads | spread]] the [[impact | impact]] of small failures.

=== 35번 ===
Scientific developments and technologies in medical [[practice | practice]] have brought us [[enormous | enormous]] [[progress | progress]] in the [[treatment | treatment]] and [[prevention | prevention]] of [[infectious | infectious]] diseases.
The [[discovery | discovery]] of penicillin in 1928 by Alexander Fleming, for which he later [[received | receive]] the Nobel Prize, was one of the biggest [[breakthroughs | breakthrough]] in the [[battle | battle]] against [[infectious | infectious]] diseases.
Edward Jenner [[discovered | discover]] around 1796 that humans were protected against the [[deadly | deadly]] [[smallpox | smallpox]] virus after [[exposure | exposure]] to the cowpox virus, which is [[harmless | harmless]] to humans.
[[Vaccines | vaccine]] developed in laboratories have [[contributed | contribute]] [[enormously | enormously]] to the [[reduction | reduction]] of the [[burden | burden]] of [[bacterial | bacterial]] and [[viral | viral]] diseases and have even [[led to | lead to ~]] the [[elimination | elimination]] of poxvirus.
For other [[infectious | infectious]] diseases (for example [[cholera | cholera]] and malaria), [[control | control]] and [[hygiene | hygiene]] [[management | management]] [[measures | measure]] have [[reduced | reduce]] their [[burden | burden]], while for others [[treatment | treatment]] [[therapies | therapy]] turned [[viral | viral]] diseases that were [[deadly | deadly]] into [[chronic | chronic]] manageable diseases.


[passage_mg_h2_26.10_3: 모고 지문 3 (36~41)]
# 지문을 읽으며 그 속의 단어 뜻을 살펴보자.
=== 36번 ===
A simple truth that designers must [[embrace | embrace]] [[in order to | in order toR]] create more [[effective | effective]] products and experiences is the fact that we are not the user.
We're much too close to what we build to [[objectively | objectively]] see it and understand how users will [[interact | interact]] with it.
The best user [[interfaces | interface]] are those that have been shaped by [[observations | observation]] of real users and their [[interactions | interaction]] with them.
So how can designers [[shape | shape]] their work to be more [[effective | effective]]?
An [[incredibly | incredibly]] [[effective | effective]] way is with [[usability | usability]] testing.
The goal of this [[method | method]] is to [[uncover | uncover]] problems in a design, [[discover | discover]] [[existing | existing]] [[opportunities | opportunity]], and learn more about the [[behaviors | behavior / behaviour]] and [[preferences | preference]] of users by asking participants to [[engage in | engage in ~]] [[realistic | realistic]] activities.
This [[technique | technique]] is [[effective | effective]] for understanding how well a design will [[perform | perform]] once it is in the hands of real users.
Designers can use this [[method | method]] to [[improve | improve]] their work through [[subsequent | subsequent]] [[revisions | revision]] [[based on | base on]] the [[findings | finding]] from [[representative | representative]] users.

=== 37번 ===
[[Reappraisal | reappraisal]] ― changing the way one thinks about [[emotional | emotional]] situations ― might [[present | present]] a [[particularly | particularly]] [[effective | effective]] [[avenue | avenue]] to [[regulating | regulate]] emotions because it transforms emotions [[at their root | at one's root]].
[[Take | take ~ for example]], for example, someone who is [[going through | go through ~]] a [[divorce | divorce]].
This is often an [[adverse | adverse]] event, [[and yet | and yet]], it can be [[construed | construe]] in different ways.
One might [[view | view A as B]] it [[as | view A as B]] an [[overpowering | overpower]] [[loss | loss]] that will [[mark | mark]] one's family for [[life | life]].
[[Alternatively | alternatively]], one might see it as something that is [[painful | painful]] but that might [[lead to | lead to ~]] positive outcomes [[in the long run | in the long run]], such as improved relationships.
[[As a result of | as a result of ~]] these different [[construals | construal]], one might feel different emotions.
The first [[construal | construal]] may bring [[intense | intense]] [[sadness | sadness]] and [[anger | anger]].
The second [[construal | construal]] might also bring [[sadness | sadness]] and [[anger | anger]] but perhaps at lower levels.
[[Crucially | crucially]], it might also bring some positive emotions, such as hope, [[strength | strength]], or [[gratitude | gratitude]].
This example [[illustrates | illustrate]] how [[reappraisal | reappraisal]] might powerfully [[transform | transform]] [[short-term | short-term]] [[emotional | emotional]] [[responses | response]].
When repeated over time, these [[short-term | short-term]] [[emotional | emotional]] [[consequences | consequence]] of [[reappraisal | reappraisal]] might [[accumulate | accumulate]] to [[shape | shape]] people's [[psychological | psychological]] health.
[[Thereby | thereby]], [[reappraisal | reappraisal]] might be a key to [[resilience | resilience]].

=== 38번 ===
When we say that water is "clean," we don't just mean that it looks like a glass of water.
Water [[quality | quality]] is about following a [[certain | certain]] [[set of | a set of ~]] [[criteria | criterion / criteria]], or "[[benchmarks | benchmark]]."
These [[guidelines | guideline]] inform us exactly how much [[physical | physical]], [[chemical | chemical]], or [[biological | biological]] stuff can be in the water.
These rules [[ensure | ensure]] the water is safe for anything we want to do with it, whether that's drinking it at home, watering [[crops | crop]] on a farm, or running it through a huge [[industrial | industrial]] [[boiler | boiler]].
We can't [[utilize | utilize]] the same "[[one size fits all | one size fits all]]" rule for everyone because we use water for so many [[diverse | diverse]] things.
For instance, the water that [[cools down | cool down]] a huge [[power plant | power plant]] [[generator | generator]] doesn't need to be as clean as the water you drink from the kitchen [[tap | tap]].
This is why groups set different "safety limits" for the water [[dependent | dependent]] on how it will be [[utilized | utilize]].

=== 39번 ===
Like all historians, social historians [[draw | draw]] from [[a variety of | a variety of ~]] [[primary sources | primary source]].
Social history often emphasizes [[ordinary | ordinary]] people [[rather than | rather than ~]] elites.
Yet, in most places and times, nonelites [[lacked | lack]] [[access | access]] to education and, thus, did not [[produce | produce]] [[substantial | substantial]] amounts of [[documentation | documentation]].
Even when they did [[produce | produce]] [[documentation | documentation]], these [[materials | material]] rarely [[ended up | end up V-ing]] in [[archives | archive]] where they could be [[preserved | preserve]] and made [[available | available]] to [[researchers | researcher]].
Because of such [[biases | bias]] in the [[historical | historical]] [[record | record]], social historians have to be very [[creative | creative]] in their work.
Like other historians, social historians [[analyze | analyze]] [[textual | textual]] [[sources | source]] produced by government [[officials | official]], employers, and other elites.
Yet [[rather than | rather than ~]] simply take such [[sources | source]] [[at face value | at face value]], they read them "[[against the grain | against the grain]]".
So, for example, a social historian will read [[legal | legal]] [[documents | document]] not only for the "facts" provided by slaveowners; she will also [[examine | examine]] the silences, interruptions, rumors, and other [[details | detail]] that [[offer | offer]] hints about the enslaved peoples' [[attitudes | attitude]] and actions.

=== 40번 ===
Dolphins' brains have [[evolved | evolve]] [[specialized | specialized]] areas [[dedicated | dedicated]] to [[echolocation | echolocation]], allowing them to [[process | process]] [[acoustic | acoustic]] information more quickly and with less energy.
One key [[adaptation | adaptation]] is the [[structure | structure]] of the dolphin's [[auditory | auditory]] [[pathway | pathway]].
The signals from the ears are [[rapidly | rapidly]] [[transmitted | transmit]] to the [[auditory | auditory]] [[cortex | cortex]], the brain region [[responsible for | responsible for ~]] processing sound.
However, unlike many other [[mammals | mammal]], dolphins have a highly [[specialized | specialized]] [[auditory | auditory]] [[cortex | cortex]] with [[distinct | distinct]] areas [[dedicated | dedicated]] to processing different [[aspects | aspect]] of [[echolocation | echolocation]] signals.
Some areas may be [[responsible for | responsible for ~]] analyzing the [[timing | timing]] of echoes, while others [[focus on | focus on ~]] the [[frequency | frequency]] [[content | content]] or the [[intensity | intensity]] of the sound.
This [[specialization | specialization]] allows the dolphin's brain to [[process | process]] echo information [[in parallel | in parallel]], [[rather than | rather than ~]] [[sequentially | sequentially]].
[[Imagine | imagine]] a factory [[assembly line | assembly line]], where different workers are [[responsible for | responsible for ~]] different tasks.
By dividing the work among [[specialized | specialized]] areas, the brain can [[process | process]] information much faster and more [[efficiently | efficiently]].
This [[parallel | parallel]] processing reduces the [[cognitive load | cognitive load]] [[associated with | associate A with B]] [[echolocation | echolocation]], allowing dolphins to [[react | react]] quickly to changes in their [[environment | environment]].

=== 41~42번 ===
It is [[crucial | crucial]] to [[recognize | recognize]] that [[boredom | boredom]] can [[give rise to | give rise to ~]] [[harmful | harmful]] emotions such as [[depression | depression]], [[despair | despair]], and [[irritation | irritation]] if not [[adequately | adequately]] addressed.
When we believe that the only way to be happy is by searching for fun activities, then we become [[dependent | dependent]] on those activities, and negative thoughts and emotions [[arise | arise]].
It is suggested that '[[Idle | idle]] time is the devil's [[workshop | workshop]]' implies that those with too much time on their hands may fill that time with [[troubling | troubling]] thoughts and [[behavior | behavior / behaviour]].
The [[balance | balance]] is to not see it as [[idle | idle]] time, wasted time, or [[boredom | boredom]] but rather as a perfect time for [[self-improvement | self-improvement]], self-identification, and positive [[reflection | reflection]] time.
[[Reflecting | reflect]], just how lucky are we to be bored?
[[Boredom | boredom]] doesn't [[exist | exist]] [[in the presence of | in the presence of ~]] danger, as it is only an [[indulgence | indulgence]] [[pastime | pastime]] in a safe zone.
[[Boredom | boredom]] can be [[perceived | perceive]] as a [[luxury | luxury]] that typically [[manifests | manifest]] in safe and [[inactive | inactive]] situations, providing an [[occasion | occasion]] to [[appreciate | appreciate]] and [[comprehend | comprehend]] the [[environment | environment]].
In [[hazardous | hazardous]] circumstances, the [[luxury | luxury]] of [[boredom | boredom]] is [[unavailable | unavailable]].
Thus, it is [[paramount | paramount]] to [[utilize | utilize]] [[idle | idle]] moments for [[profound | profound]] self-reflection.
It represents an [[occasion | occasion]] to listen, [[observe | observe]], and [[appreciate | appreciate]] before expressing.
[[Rather than | rather than ~]] viewing [[boredom | boredom]] as [[unproductive | unproductive]], it should be [[regarded | regard]] as an [[opportunity | opportunity]] for personal [[development | development]] and [[constructive | constructive]] [[contemplation | contemplation]].


`;
