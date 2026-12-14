/* MindPick 보관용 테스트 데이터 (비공개)
 * 콘텐츠 템플릿 반복 문제 + 페이지 수 축소를 위해 사이트에서 제외한 32개 테스트를
 * 여기로 옮겨 보관한다. 이 파일은 어떤 HTML에서도 <script src>로 로드하지 않으므로
 * 실제 사이트에는 반영되지 않는다 (index.html/tests.html/quiz-<id>.html 미생성, sitemap 미포함).
 * 나중에 문구를 다시 다듬어서 되살리고 싶으면 이 중 필요한 항목을 js/tests-data.js의
 * TESTS 배열로 옮기고 scripts/build-quiz-pages.js를 다시 실행하면 된다.
 * 이관 시점: 2026-09-06, AdSense 재승인 준비(콘텐츠 축소) 작업 중.
 */
const TESTS_ARCHIVE = [
  {
    "id": "color",
    "tag": "성격",
    "title": "나의 성격 컬러 테스트",
    "emoji": "🎨",
    "tagline": "당신의 마음을 물들이는 색깔은 무엇일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "주말 아침, 눈을 뜨자마자 드는 생각은?",
        "options": [
          {
            "text": "오늘은 뭘 하고 놀지!",
            "value": "red"
          },
          {
            "text": "오늘 할 일부터 정리해야지",
            "value": "blue"
          },
          {
            "text": "일단 더 잘래...",
            "value": "yellow"
          },
          {
            "text": "다들 뭐 하고 있으려나?",
            "value": "green"
          }
        ]
      },
      {
        "text": "친구들과 여행 계획을 짤 때 나는?",
        "options": [
          {
            "text": "재밌는 액티비티부터 찾는다",
            "value": "red"
          },
          {
            "text": "일정과 예산을 꼼꼼히 짠다",
            "value": "blue"
          },
          {
            "text": "가서 정하지 뭐~",
            "value": "yellow"
          },
          {
            "text": "다들 좋다는 곳으로 맞춘다",
            "value": "green"
          }
        ]
      },
      {
        "text": "새로운 프로젝트를 맡았을 때",
        "options": [
          {
            "text": "일단 뛰어들어서 시작한다",
            "value": "red"
          },
          {
            "text": "계획부터 꼼꼼히 세운다",
            "value": "blue"
          },
          {
            "text": "분위기 봐가며 천천히",
            "value": "yellow"
          },
          {
            "text": "팀원들과 먼저 상의한다",
            "value": "green"
          }
        ]
      },
      {
        "text": "의견 충돌이 생기면 나는?",
        "options": [
          {
            "text": "하고 싶은 말은 바로 한다",
            "value": "red"
          },
          {
            "text": "논리적으로 정리해서 말한다",
            "value": "blue"
          },
          {
            "text": "웬만하면 그냥 넘어간다",
            "value": "yellow"
          },
          {
            "text": "상대 입장을 먼저 헤아린다",
            "value": "green"
          }
        ]
      },
      {
        "text": "옷장을 열어보면 대체로?",
        "options": [
          {
            "text": "눈에 띄는 색이 많다",
            "value": "red"
          },
          {
            "text": "깔끔한 무채색 위주다",
            "value": "blue"
          },
          {
            "text": "그냥 편한 옷들이다",
            "value": "yellow"
          },
          {
            "text": "따뜻한 파스텔톤이 많다",
            "value": "green"
          }
        ]
      },
      {
        "text": "스트레스가 쌓이면 나는?",
        "options": [
          {
            "text": "몸을 움직인다 (운동, 춤)",
            "value": "red"
          },
          {
            "text": "혼자 생각을 정리한다",
            "value": "blue"
          },
          {
            "text": "그냥 눕는다",
            "value": "yellow"
          },
          {
            "text": "사람 만나서 수다를 떤다",
            "value": "green"
          }
        ]
      },
      {
        "text": "회의 중 아이디어가 떠오르면?",
        "options": [
          {
            "text": "바로 손 들고 말한다",
            "value": "red"
          },
          {
            "text": "순서를 기다렸다 말한다",
            "value": "blue"
          },
          {
            "text": "굳이 말 안 해도 괜찮다",
            "value": "yellow"
          },
          {
            "text": "다른 사람 의견부터 듣는다",
            "value": "green"
          }
        ]
      },
      {
        "text": "내 방을 한마디로 표현한다면?",
        "options": [
          {
            "text": "활기찬 놀이터",
            "value": "red"
          },
          {
            "text": "정돈된 사무실",
            "value": "blue"
          },
          {
            "text": "포근한 이불 속",
            "value": "yellow"
          },
          {
            "text": "아늑한 카페",
            "value": "green"
          }
        ]
      }
    ],
    "categories": {
      "red": {
        "title": "레드 – 열정 폭발형",
        "emoji": "🔴",
        "desc": "에너지 넘치고 즉흥적인 당신은 어디서든 분위기 메이커! 하고 싶은 일은 일단 시작하고 보는 실행력이 최대 강점이에요. 가끔은 숨 고르는 여유도 챙겨보세요."
      },
      "blue": {
        "title": "블루 – 신중한 전략가형",
        "emoji": "🔵",
        "desc": "계획적이고 분석적인 당신은 믿고 맡길 수 있는 사람이에요. 무슨 일이든 흔들림 없이 차근차근 해내죠. 가끔은 계획 없이 즉흥적으로 움직여보는 것도 좋아요."
      },
      "yellow": {
        "title": "옐로우 – 자유로운 영혼형",
        "emoji": "🟡",
        "desc": "느긋하고 유연한 당신은 어떤 상황에서도 크게 흔들리지 않는 편안함을 지녔어요. 스트레스에 강하지만, 가끔은 조금 더 적극적으로 나서보는 것도 좋겠어요."
      },
      "green": {
        "title": "그린 – 따뜻한 조율자형",
        "emoji": "🟢",
        "desc": "배려심 많고 평화를 사랑하는 당신은 주변 사람들을 편안하게 만드는 재주가 있어요. 다만 본인의 마음을 더 자주 표현하는 연습도 필요해요."
      }
    }
  },
  {
    "id": "animal",
    "tag": "동물상",
    "title": "나와 닮은 동물상 테스트",
    "emoji": "🐾",
    "tagline": "당신 안에 숨어있는 동물 캐릭터를 찾아보세요",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "낯선 모임에 초대받았을 때 나는?",
        "options": [
          {
            "text": "먼저 다가가서 인사한다",
            "value": "dog"
          },
          {
            "text": "분위기를 살피며 거리를 둔다",
            "value": "cat"
          },
          {
            "text": "눈치껏 필요한 사람에게만 다가간다",
            "value": "fox"
          },
          {
            "text": "구석에서 편하게 관찰한다",
            "value": "bear"
          }
        ]
      },
      {
        "text": "친구가 힘들다고 연락이 왔을 때?",
        "options": [
          {
            "text": "바로 달려가서 옆에 있어준다",
            "value": "dog"
          },
          {
            "text": "필요할 때 조용히 도와준다",
            "value": "cat"
          },
          {
            "text": "현실적인 해결책을 제시한다",
            "value": "fox"
          },
          {
            "text": "묵묵히 이야기를 들어준다",
            "value": "bear"
          }
        ]
      },
      {
        "text": "칭찬을 받았을 때 반응은?",
        "options": [
          {
            "text": "표정에 바로 드러난다 (신남)",
            "value": "dog"
          },
          {
            "text": "속으로만 좋아하고 티 안 낸다",
            "value": "cat"
          },
          {
            "text": "겸손하게 받아치며 여유롭게 넘긴다",
            "value": "fox"
          },
          {
            "text": "쑥스러워서 어쩔 줄 모른다",
            "value": "bear"
          }
        ]
      },
      {
        "text": "일할 때 나의 스타일은?",
        "options": [
          {
            "text": "팀원들과 에너지 넘치게",
            "value": "dog"
          },
          {
            "text": "혼자 집중해서 처리",
            "value": "cat"
          },
          {
            "text": "효율적으로 요령있게",
            "value": "fox"
          },
          {
            "text": "묵묵하고 꾸준하게",
            "value": "bear"
          }
        ]
      },
      {
        "text": "연애할 때 나는?",
        "options": [
          {
            "text": "애정 표현을 아낌없이 한다",
            "value": "dog"
          },
          {
            "text": "은근하고 담백하게 표현한다",
            "value": "cat"
          },
          {
            "text": "밀당을 즐기는 편이다",
            "value": "fox"
          },
          {
            "text": "우직하게 한 사람만 바라본다",
            "value": "bear"
          }
        ]
      },
      {
        "text": "주말에 가장 하고 싶은 것은?",
        "options": [
          {
            "text": "사람들과 왁자지껄 모임",
            "value": "dog"
          },
          {
            "text": "혼자만의 조용한 시간",
            "value": "cat"
          },
          {
            "text": "새로운 곳으로 여행/탐험",
            "value": "fox"
          },
          {
            "text": "집에서 뒹굴며 휴식",
            "value": "bear"
          }
        ]
      },
      {
        "text": "화가 났을 때 나는?",
        "options": [
          {
            "text": "바로 표현하고 금방 푼다",
            "value": "dog"
          },
          {
            "text": "티 안 내고 조용히 삭힌다",
            "value": "cat"
          },
          {
            "text": "차분하게 논리로 짚는다",
            "value": "fox"
          },
          {
            "text": "속으로 오래 담아둔다",
            "value": "bear"
          }
        ]
      },
      {
        "text": "사람들이 나를 표현할 때 자주 쓰는 말은?",
        "options": [
          {
            "text": "붙임성 좋고 다정하다",
            "value": "dog"
          },
          {
            "text": "차분하고 신비롭다",
            "value": "cat"
          },
          {
            "text": "영리하고 눈치가 빠르다",
            "value": "fox"
          },
          {
            "text": "듬직하고 믿음직하다",
            "value": "bear"
          }
        ]
      }
    ],
    "categories": {
      "dog": {
        "title": "강아지상 – 사랑둥이",
        "emoji": "🐶",
        "desc": "표현이 솔직하고 다정한 당신 곁에는 늘 사람이 끊이지 않아요. 감정을 숨기지 않는 매력이 있지만, 가끔은 혼자만의 시간도 챙겨주세요."
      },
      "cat": {
        "title": "고양이상 – 은은한 매력",
        "emoji": "🐱",
        "desc": "차분하고 신비로운 분위기의 당신은 알수록 매력적인 사람이에요. 곁을 잘 안 주는 편이지만 한 번 마음을 열면 누구보다 깊게 챙기죠."
      },
      "fox": {
        "title": "여우상 – 영리한 전략가",
        "emoji": "🦊",
        "desc": "눈치가 빠르고 상황 판단이 뛰어난 당신! 어디서든 손해 보지 않는 영리함을 가졌어요. 그 재치로 주변 사람들을 즐겁게 만들죠."
      },
      "bear": {
        "title": "곰상 – 듬직한 버팀목",
        "emoji": "🐻",
        "desc": "우직하고 믿음직한 당신은 주변 사람들의 든든한 버팀목이에요. 표현은 서툴러도 진심은 누구보다 깊은 사람이에요."
      }
    }
  },
  {
    "id": "mentalage",
    "tag": "재미",
    "title": "나의 정신연령 테스트",
    "emoji": "🎂",
    "tagline": "실제 나이 말고, 마음 나이는 몇 살일까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "친구와 약속을 잡을 때 나는?",
        "options": [
          {
            "text": "즉흥적으로 바로 나간다",
            "value": 1
          },
          {
            "text": "당일에 계획을 짠다",
            "value": 2
          },
          {
            "text": "며칠 전부터 준비한다",
            "value": 3
          },
          {
            "text": "일정표에 미리 적어둔다",
            "value": 4
          }
        ]
      },
      {
        "text": "새로운 유행이 생기면?",
        "options": [
          {
            "text": "제일 먼저 따라 해본다",
            "value": 1
          },
          {
            "text": "재밌어 보이면 시도한다",
            "value": 2
          },
          {
            "text": "굳이 따라갈 필요를 못 느낀다",
            "value": 3
          },
          {
            "text": "이해가 잘 안 된다",
            "value": 4
          }
        ]
      },
      {
        "text": "돈 관리 스타일은?",
        "options": [
          {
            "text": "있으면 있는 대로 쓴다",
            "value": 1
          },
          {
            "text": "그때그때 상황 봐서",
            "value": 2
          },
          {
            "text": "가계부를 쓰며 관리한다",
            "value": 3
          },
          {
            "text": "저축과 투자 계획이 뚜렷하다",
            "value": 4
          }
        ]
      },
      {
        "text": "주말에 더 끌리는 활동은?",
        "options": [
          {
            "text": "액티비티, 클럽, 축제",
            "value": 1
          },
          {
            "text": "친구들과 카페, 맛집 탐방",
            "value": 2
          },
          {
            "text": "전시, 산책, 독서",
            "value": 3
          },
          {
            "text": "집 정리, 텃밭, 다도",
            "value": 4
          }
        ]
      },
      {
        "text": "고민이 생겼을 때?",
        "options": [
          {
            "text": "일단 부딪혀 보며 해결한다",
            "value": 1
          },
          {
            "text": "친구에게 털어놓는다",
            "value": 2
          },
          {
            "text": "혼자 차분히 정리해본다",
            "value": 3
          },
          {
            "text": "장단점을 표로 정리해 분석한다",
            "value": 4
          }
        ]
      },
      {
        "text": "좋아하는 콘텐츠 취향은?",
        "options": [
          {
            "text": "최신 유행 챌린지/밈",
            "value": 1
          },
          {
            "text": "예능, 드라마",
            "value": 2
          },
          {
            "text": "다큐멘터리, 시사교양",
            "value": 3
          },
          {
            "text": "뉴스, 경제 프로그램",
            "value": 4
          }
        ]
      },
      {
        "text": "선물을 받고 싶다면?",
        "options": [
          {
            "text": "재밌는 굿즈나 소품",
            "value": 1
          },
          {
            "text": "예쁜 옷이나 액세서리",
            "value": 2
          },
          {
            "text": "실용적인 생활용품",
            "value": 3
          },
          {
            "text": "건강식품이나 안마기",
            "value": 4
          }
        ]
      },
      {
        "text": "요즘 가장 큰 관심사는?",
        "options": [
          {
            "text": "재밌는 거 찾아다니기",
            "value": 1
          },
          {
            "text": "연애, 인간관계",
            "value": 2
          },
          {
            "text": "자기계발, 커리어",
            "value": 3
          },
          {
            "text": "건강, 노후 준비",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "10대 감성 만렙",
        "emoji": "🍭",
        "desc": "무엇이든 즉흥적이고 에너지 넘치는 당신! 세상 모든 게 재밌고 신나는 10대 감성을 가지고 있어요. 그 순수한 호기심을 오래오래 간직하세요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "20대 초반 감성",
        "emoji": "🎧",
        "desc": "유행에 민감하고 사람 만나는 걸 좋아하는 당신. 하고 싶은 게 많고 도전을 두려워하지 않는 청춘의 마음을 가지고 있어요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "30대 어른 감성",
        "emoji": "☕",
        "desc": "안정과 자기계발 사이에서 균형을 잘 잡는 당신. 차분하지만 여전히 새로운 것에 열려있는 성숙한 마음을 가지고 있어요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "인생 선배 감성",
        "emoji": "🍵",
        "desc": "여유롭고 신중한 당신은 이미 많은 걸 겪어본 듯한 통찰력을 지녔어요. 주변 사람들이 조언을 구하러 오는 든든한 존재죠."
      }
    ]
  },
  {
    "id": "stress",
    "tag": "힐링",
    "title": "나의 스트레스 지수 테스트",
    "emoji": "🌿",
    "tagline": "요즘 내 마음, 얼마나 지쳐있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "요즘 잠은 잘 자나요?",
        "options": [
          {
            "text": "눕자마자 푹 잔다",
            "value": 1
          },
          {
            "text": "가끔 뒤척인다",
            "value": 2
          },
          {
            "text": "자주 뒤척이고 깬다",
            "value": 3
          },
          {
            "text": "거의 매일 잠들기 힘들다",
            "value": 4
          }
        ]
      },
      {
        "text": "작은 일에도 짜증이 나나요?",
        "options": [
          {
            "text": "거의 없다",
            "value": 1
          },
          {
            "text": "가끔 그렇다",
            "value": 2
          },
          {
            "text": "자주 그렇다",
            "value": 3
          },
          {
            "text": "거의 매일 그렇다",
            "value": 4
          }
        ]
      },
      {
        "text": "식욕은 평소와 비교해서?",
        "options": [
          {
            "text": "평소와 비슷하다",
            "value": 1
          },
          {
            "text": "조금 줄거나 늘었다",
            "value": 2
          },
          {
            "text": "꽤 많이 변했다",
            "value": 3
          },
          {
            "text": "거의 없거나 폭식한다",
            "value": 4
          }
        ]
      },
      {
        "text": "혼자만의 시간이 있나요?",
        "options": [
          {
            "text": "충분히 있다",
            "value": 1
          },
          {
            "text": "가끔 있다",
            "value": 2
          },
          {
            "text": "거의 없다",
            "value": 3
          },
          {
            "text": "전혀 없다",
            "value": 4
          }
        ]
      },
      {
        "text": "몸이 자주 피곤하거나 아픈가요?",
        "options": [
          {
            "text": "거의 없다",
            "value": 1
          },
          {
            "text": "가끔 그렇다",
            "value": 2
          },
          {
            "text": "자주 그렇다",
            "value": 3
          },
          {
            "text": "매일 그렇다",
            "value": 4
          }
        ]
      },
      {
        "text": "집중이 잘 안 될 때가 있나요?",
        "options": [
          {
            "text": "거의 없다",
            "value": 1
          },
          {
            "text": "가끔 그렇다",
            "value": 2
          },
          {
            "text": "자주 그렇다",
            "value": 3
          },
          {
            "text": "일이 손에 안 잡힌다",
            "value": 4
          }
        ]
      },
      {
        "text": "요즘 웃는 일이?",
        "options": [
          {
            "text": "많다",
            "value": 1
          },
          {
            "text": "보통이다",
            "value": 2
          },
          {
            "text": "적은 편이다",
            "value": 3
          },
          {
            "text": "거의 없다",
            "value": 4
          }
        ]
      },
      {
        "text": "할 일이 쌓여있다고 느끼나요?",
        "options": [
          {
            "text": "여유롭게 처리 중이다",
            "value": 1
          },
          {
            "text": "조금 밀려있다",
            "value": 2
          },
          {
            "text": "많이 밀려있다",
            "value": 3
          },
          {
            "text": "감당이 안 될 정도다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "여유만렙 – 평온 지수",
        "emoji": "🌤️",
        "desc": "마음이 꽤 편안한 상태예요. 지금의 좋은 루틴과 여유를 잘 유지해보세요. 가끔은 작은 변화를 주는 것도 활력이 될 수 있어요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "보통 – 관리가 필요해요",
        "emoji": "🌥️",
        "desc": "약간의 피로가 쌓여있는 상태예요. 짧은 산책이나 충분한 수면처럼 작은 휴식을 꾸준히 챙겨보세요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "주의 – 마음이 지쳐있어요",
        "emoji": "🌧️",
        "desc": "스트레스가 꽤 쌓여있는 상태예요. 하루 중 온전히 나만을 위한 시간을 꼭 마련하고, 주변에 마음을 나눠보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "경고 – 충분한 휴식이 필요해요",
        "emoji": "⛈️",
        "desc": "몸과 마음이 많이 지쳐있는 상태로 보여요. 혼자 견디기보다 가까운 사람과 이야기하거나, 필요하다면 전문가의 도움을 받는 것도 좋은 방법이에요."
      }
    ]
  },
  {
    "id": "food",
    "tag": "음식",
    "title": "나의 음식 취향 테스트",
    "emoji": "🍽️",
    "tagline": "당신의 진짜 입맛은 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "회식 메뉴를 내가 고를 수 있다면?",
        "options": [
          {
            "text": "마라탕이나 불닭처럼 매콤한 메뉴",
            "value": "spicy"
          },
          {
            "text": "고기 무제한 메뉴",
            "value": "meat"
          },
          {
            "text": "샐러드바나 건강식당",
            "value": "light"
          },
          {
            "text": "디저트 뷔페",
            "value": "dessert"
          }
        ]
      },
      {
        "text": "배달앱을 켰을 때 가장 먼저 검색하는 건?",
        "options": [
          {
            "text": "'매운맛' 필터부터 켠다",
            "value": "spicy"
          },
          {
            "text": "고기, 치킨류",
            "value": "meat"
          },
          {
            "text": "샐러드, 포케",
            "value": "light"
          },
          {
            "text": "케이크, 빙수",
            "value": "dessert"
          }
        ]
      },
      {
        "text": "스트레스 받을 때 당기는 음식은?",
        "options": [
          {
            "text": "불닭볶음면",
            "value": "spicy"
          },
          {
            "text": "삼겹살, 스테이크",
            "value": "meat"
          },
          {
            "text": "과일, 요거트",
            "value": "light"
          },
          {
            "text": "초콜릿, 아이스크림",
            "value": "dessert"
          }
        ]
      },
      {
        "text": "여행지에서 꼭 먹어봐야 하는 음식은?",
        "options": [
          {
            "text": "현지의 매운 향신료 요리",
            "value": "spicy"
          },
          {
            "text": "그 지역 명물 고기 요리",
            "value": "meat"
          },
          {
            "text": "신선한 채소·해산물 요리",
            "value": "light"
          },
          {
            "text": "유명한 디저트나 빵집",
            "value": "dessert"
          }
        ]
      },
      {
        "text": "매운맛 단계를 고를 수 있다면 나는?",
        "options": [
          {
            "text": "가장 매운 단계에 도전한다",
            "value": "spicy"
          },
          {
            "text": "매운 건 별로, 고기나 더 먹는다",
            "value": "meat"
          },
          {
            "text": "순한 맛으로 무난하게",
            "value": "light"
          },
          {
            "text": "애초에 매운 것보다 단 게 좋다",
            "value": "dessert"
          }
        ]
      },
      {
        "text": "카페에 가면 주로 주문하는 건?",
        "options": [
          {
            "text": "매콤한 스낵류",
            "value": "spicy"
          },
          {
            "text": "든든한 샌드위치·브런치",
            "value": "meat"
          },
          {
            "text": "그린 스무디나 샐러드",
            "value": "light"
          },
          {
            "text": "조각 케이크와 달달한 음료",
            "value": "dessert"
          }
        ]
      },
      {
        "text": "냉장고를 열었을 때 항상 있는 재료는?",
        "options": [
          {
            "text": "청양고추, 핫소스",
            "value": "spicy"
          },
          {
            "text": "고기, 계란",
            "value": "meat"
          },
          {
            "text": "채소, 두부",
            "value": "light"
          },
          {
            "text": "초콜릿, 아이스크림",
            "value": "dessert"
          }
        ]
      },
      {
        "text": "나에게 완벽한 한 끼란?",
        "options": [
          {
            "text": "땀 나게 매운 한 그릇",
            "value": "spicy"
          },
          {
            "text": "고기가 듬뿍 든 든든한 한 상",
            "value": "meat"
          },
          {
            "text": "가볍고 신선한 건강식",
            "value": "light"
          },
          {
            "text": "메인보다 디저트가 진짜 주인공",
            "value": "dessert"
          }
        ]
      }
    ],
    "categories": {
      "spicy": {
        "title": "화끈 매운맛파 – 자극적인 짜릿함",
        "emoji": "🌶️",
        "desc": "화끈하고 짜릿한 매운맛이 있어야 스트레스가 풀리는 당신! 자극적인 걸 즐기는 만큼 도전정신도 강해요. 가끔은 위장을 위해 순한 음식도 챙겨주세요."
      },
      "meat": {
        "title": "든든 고기파 – 포만감이 최고",
        "emoji": "🍖",
        "desc": "배부르고 든든해야 진짜 잘 먹었다고 느끼는 당신. 확실한 포만감을 주는 메뉴를 좋아해요. 야채도 곁들여 먹으면 더 좋겠죠?"
      },
      "light": {
        "title": "건강 담백파 – 가볍고 신선하게",
        "emoji": "🥗",
        "desc": "몸이 가벼워야 마음도 편한 당신은 신선하고 담백한 음식을 선호해요. 자기관리에 신경 쓰는 편이지만, 가끔은 맛있는 것도 마음껏 즐겨보세요."
      },
      "dessert": {
        "title": "달콤 디저트파 – 인생은 단짠단짠",
        "emoji": "🍰",
        "desc": "메인 메뉴보다 디저트가 더 중요한 당신에게 하루의 행복은 달콤함에서 와요. 단 걸 먹을 때 스트레스가 풀리는 타입이지만 당 섭취는 적당히!"
      }
    }
  },
  {
    "id": "travel",
    "tag": "여행",
    "title": "나의 여행 스타일 테스트",
    "emoji": "✈️",
    "tagline": "떠나는 방식만 봐도 알 수 있는 진짜 나의 모습",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행 계획을 짤 때 나는?",
        "options": [
          {
            "text": "시간표까지 짜서 완벽하게 준비한다",
            "value": "plan"
          },
          {
            "text": "비행기표만 끊고 나머진 가서 정한다",
            "value": "spontaneous"
          },
          {
            "text": "숙소 위주로 느긋하게 정한다",
            "value": "relax"
          },
          {
            "text": "액티비티 예약부터 알아본다",
            "value": "active"
          }
        ]
      },
      {
        "text": "여행지에 도착하면 제일 먼저 하는 건?",
        "options": [
          {
            "text": "미리 짜둔 코스대로 출발",
            "value": "plan"
          },
          {
            "text": "발길 닿는 대로 걷는다",
            "value": "spontaneous"
          },
          {
            "text": "숙소에서 여유롭게 쉰다",
            "value": "relax"
          },
          {
            "text": "액티비티 센터부터 찾는다",
            "value": "active"
          }
        ]
      },
      {
        "text": "여행 중 예상치 못한 일이 생기면?",
        "options": [
          {
            "text": "당황스럽지만 바로 대안을 짠다",
            "value": "plan"
          },
          {
            "text": "오히려 재밌는 이벤트라고 생각한다",
            "value": "spontaneous"
          },
          {
            "text": "그냥 흘러가는 대로 받아들인다",
            "value": "relax"
          },
          {
            "text": "몸으로 부딪히며 해결한다",
            "value": "active"
          }
        ]
      },
      {
        "text": "여행 사진첩을 보면 대체로?",
        "options": [
          {
            "text": "명소별로 각 잡고 찍은 사진들",
            "value": "plan"
          },
          {
            "text": "즉흥적으로 찍은 웃긴 사진들",
            "value": "spontaneous"
          },
          {
            "text": "노을, 풍경 위주의 힐링샷",
            "value": "relax"
          },
          {
            "text": "액티비티하며 찍은 역동적인 사진",
            "value": "active"
          }
        ]
      },
      {
        "text": "이상적인 여행 동반자는?",
        "options": [
          {
            "text": "계획을 함께 짜줄 사람",
            "value": "plan"
          },
          {
            "text": "어디로 튈지 모르는 자유로운 사람",
            "value": "spontaneous"
          },
          {
            "text": "말 없이도 편안한 사람",
            "value": "relax"
          },
          {
            "text": "체력 좋고 뭐든 같이 도전할 사람",
            "value": "active"
          }
        ]
      },
      {
        "text": "여행 예산을 짤 때는?",
        "options": [
          {
            "text": "항목별로 세세하게 계산한다",
            "value": "plan"
          },
          {
            "text": "일단 쓰고 본다",
            "value": "spontaneous"
          },
          {
            "text": "숙소에 가장 많이 투자한다",
            "value": "relax"
          },
          {
            "text": "액티비티·체험에 아낌없이 쓴다",
            "value": "active"
          }
        ]
      },
      {
        "text": "낯선 도시에서 길을 잃으면?",
        "options": [
          {
            "text": "미리 저장해둔 지도로 바로 해결한다",
            "value": "plan"
          },
          {
            "text": "그냥 헤매는 것도 여행이라 생각한다",
            "value": "spontaneous"
          },
          {
            "text": "근처 카페에서 쉬며 생각한다",
            "value": "relax"
          },
          {
            "text": "지나가는 사람에게 물어보며 모험처럼 즐긴다",
            "value": "active"
          }
        ]
      },
      {
        "text": "나에게 완벽한 여행이란?",
        "options": [
          {
            "text": "계획한 대로 완벽하게 끝난 여행",
            "value": "plan"
          },
          {
            "text": "예상 밖의 순간들로 가득한 여행",
            "value": "spontaneous"
          },
          {
            "text": "아무것도 안 하고 푹 쉰 여행",
            "value": "relax"
          },
          {
            "text": "몸이 부서져라 놀았던 여행",
            "value": "active"
          }
        ]
      }
    ],
    "categories": {
      "plan": {
        "title": "완벽 계획형 – 여행은 준비부터 즐거움",
        "emoji": "🗺️",
        "desc": "꼼꼼하게 세운 계획 덕분에 여행 중 시행착오가 적은 당신. 알찬 일정을 소화하는 능력이 뛰어나요. 가끔은 계획을 내려놓고 즉흥적인 순간도 즐겨보세요."
      },
      "spontaneous": {
        "title": "즉흥 방랑형 – 발길 닿는 대로",
        "emoji": "🎒",
        "desc": "정해진 것 없이 흘러가는 여행에서 진짜 매력을 느끼는 당신. 예상치 못한 순간들이 최고의 추억이 되곤 해요. 최소한의 안전장치는 챙겨두는 게 좋아요."
      },
      "relax": {
        "title": "힐링 여유형 – 쉼이 곧 여행",
        "emoji": "🌅",
        "desc": "빡빡한 일정보다 여유로운 휴식이 진짜 여행이라고 생각하는 당신. 몸과 마음을 충전하는 시간을 소중히 여겨요. 가끔은 새로운 도전도 재충전이 될 수 있어요."
      },
      "active": {
        "title": "액티비티 탐험형 – 몸으로 즐기는 여행",
        "emoji": "🏄",
        "desc": "가만히 있기보다 직접 부딪히며 체험해야 여행이 실감 나는 당신. 에너지 넘치는 모험을 즐길 줄 알아요. 체력 관리도 여행 준비물 중 하나라는 걸 잊지 마세요."
      }
    }
  },
  {
    "id": "pastlife",
    "tag": "판타지",
    "title": "나의 전생 테스트",
    "emoji": "🔮",
    "tagline": "재미로 알아보는 나의 전생은 어떤 모습이었을까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "어릴 때부터 유독 끌렸던 것은?",
        "options": [
          {
            "text": "화려한 궁전, 왕관 같은 것들",
            "value": "royal"
          },
          {
            "text": "그림, 음악, 시 같은 예술",
            "value": "artist"
          },
          {
            "text": "검, 갑옷, 전쟁 이야기",
            "value": "warrior"
          },
          {
            "text": "지도, 낯선 나라 이야기",
            "value": "wanderer"
          }
        ]
      },
      {
        "text": "꿈에서 자주 나타나는 배경은?",
        "options": [
          {
            "text": "웅장한 성이나 궁궐",
            "value": "royal"
          },
          {
            "text": "조용한 작업실이나 무대",
            "value": "artist"
          },
          {
            "text": "전쟁터나 훈련장",
            "value": "warrior"
          },
          {
            "text": "바다, 사막 같은 낯선 풍경",
            "value": "wanderer"
          }
        ]
      },
      {
        "text": "사람들과 있을 때 나의 역할은?",
        "options": [
          {
            "text": "자연스럽게 중심에 서서 이끈다",
            "value": "royal"
          },
          {
            "text": "분위기를 감성적으로 채운다",
            "value": "artist"
          },
          {
            "text": "위기 상황에서 앞장선다",
            "value": "warrior"
          },
          {
            "text": "새로운 이야기와 정보를 물어다 준다",
            "value": "wanderer"
          }
        ]
      },
      {
        "text": "갑자기 큰돈이 생긴다면?",
        "options": [
          {
            "text": "품격 있는 물건에 투자한다",
            "value": "royal"
          },
          {
            "text": "작품 활동, 예술에 쓴다",
            "value": "artist"
          },
          {
            "text": "몸을 단련하는 데 쓴다",
            "value": "warrior"
          },
          {
            "text": "바로 여행 티켓을 끊는다",
            "value": "wanderer"
          }
        ]
      },
      {
        "text": "스트레스를 풀 때 나는?",
        "options": [
          {
            "text": "품위 있게 혼자만의 시간을 갖는다",
            "value": "royal"
          },
          {
            "text": "글을 쓰거나 그림을 그린다",
            "value": "artist"
          },
          {
            "text": "몸을 움직이며 땀을 뺀다",
            "value": "warrior"
          },
          {
            "text": "훌쩍 어디론가 떠난다",
            "value": "wanderer"
          }
        ]
      },
      {
        "text": "골동품 시장에서 눈길이 가는 물건은?",
        "options": [
          {
            "text": "화려한 장신구나 왕관 모양 소품",
            "value": "royal"
          },
          {
            "text": "오래된 악기나 그림",
            "value": "artist"
          },
          {
            "text": "낡은 칼이나 갑옷",
            "value": "warrior"
          },
          {
            "text": "이국적인 지도나 나침반",
            "value": "wanderer"
          }
        ]
      },
      {
        "text": "사람들이 나를 표현한다면?",
        "options": [
          {
            "text": "품격 있고 카리스마 있는 사람",
            "value": "royal"
          },
          {
            "text": "감성적이고 독특한 사람",
            "value": "artist"
          },
          {
            "text": "용감하고 의리 있는 사람",
            "value": "warrior"
          },
          {
            "text": "자유롭고 호기심 많은 사람",
            "value": "wanderer"
          }
        ]
      },
      {
        "text": "만약 과거로 돌아간다면 살고 싶은 삶은?",
        "options": [
          {
            "text": "궁전에서 나라를 다스리는 삶",
            "value": "royal"
          },
          {
            "text": "예술로 이름을 남기는 삶",
            "value": "artist"
          },
          {
            "text": "명예를 지키며 싸우는 삶",
            "value": "warrior"
          },
          {
            "text": "세계 곳곳을 누비는 상인의 삶",
            "value": "wanderer"
          }
        ]
      }
    ],
    "categories": {
      "royal": {
        "title": "왕족 – 우아한 통치자의 전생",
        "emoji": "👑",
        "desc": "타고난 카리스마와 품격을 지닌 당신. 전생에 사람들을 이끄는 자리에 있었을지도 몰라요. 지금도 무리 속에서 자연스럽게 중심이 되는 편이죠."
      },
      "artist": {
        "title": "예술가 – 시대를 앞서간 창작자의 전생",
        "emoji": "🎨",
        "desc": "감성이 풍부하고 표현력이 남다른 당신. 전생에 그림이나 음악으로 사람들의 마음을 움직였을지도 몰라요. 지금도 독특한 시선으로 세상을 바라봐요."
      },
      "warrior": {
        "title": "무사 – 명예를 지킨 전사의 전생",
        "emoji": "⚔️",
        "desc": "의리 있고 용감한 당신. 전생에 소중한 것을 지키기 위해 앞장섰을지도 몰라요. 지금도 위기 상황에서 믿음직한 사람으로 통해요."
      },
      "wanderer": {
        "title": "방랑 상인 – 세상을 누빈 자유인의 전생",
        "emoji": "🧭",
        "desc": "호기심 많고 자유로운 영혼을 가진 당신. 전생에 세계 곳곳을 누비며 새로운 것들을 발견했을지도 몰라요. 지금도 낯선 곳에 대한 설렘이 남다르죠."
      }
    }
  },
  {
    "id": "meme",
    "tag": "밈",
    "title": "나의 인터넷 밈 캐릭터 테스트",
    "emoji": "📱",
    "tagline": "단톡방·SNS 속 나는 어떤 캐릭터일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "단톡방에 웃긴 짤이 올라오면 나는?",
        "options": [
          {
            "text": "ㅋㅋㅋㅋㅋ 바로 폭풍 리액션",
            "value": "hype"
          },
          {
            "text": "속으로 웃지만 그냥 읽는다",
            "value": "lurker"
          },
          {
            "text": "더 웃긴 짤로 바로 받아친다",
            "value": "trendsetter"
          },
          {
            "text": "짧고 임팩트 있는 한마디만 던진다",
            "value": "deadpan"
          }
        ]
      },
      {
        "text": "새로운 유행어가 생기면?",
        "options": [
          {
            "text": "바로 써먹으면서 신나한다",
            "value": "hype"
          },
          {
            "text": "남들 쓰는 거 보고 나서야 안다",
            "value": "lurker"
          },
          {
            "text": "내가 먼저 퍼뜨리는 편이다",
            "value": "trendsetter"
          },
          {
            "text": "알아도 굳이 잘 안 쓴다",
            "value": "deadpan"
          }
        ]
      },
      {
        "text": "단체 사진을 찍을 때 나는?",
        "options": [
          {
            "text": "제일 과한 포즈를 잡는다",
            "value": "hype"
          },
          {
            "text": "뒤쪽에서 조용히 서 있는다",
            "value": "lurker"
          },
          {
            "text": "컨셉을 제안하고 이끈다",
            "value": "trendsetter"
          },
          {
            "text": "무표정으로 그냥 서 있는다",
            "value": "deadpan"
          }
        ]
      },
      {
        "text": "SNS 스토리를 올릴 때는?",
        "options": [
          {
            "text": "하루에도 여러 번 올린다",
            "value": "hype"
          },
          {
            "text": "거의 안 올리고 남의 것만 본다",
            "value": "lurker"
          },
          {
            "text": "트렌디한 포맷을 제일 먼저 시도한다",
            "value": "trendsetter"
          },
          {
            "text": "어쩌다 한 번, 짧고 심플하게",
            "value": "deadpan"
          }
        ]
      },
      {
        "text": "친구가 실수로 웃긴 짓을 하면?",
        "options": [
          {
            "text": "크게 웃으며 바로 놀린다",
            "value": "hype"
          },
          {
            "text": "속으로만 빵 터진다",
            "value": "lurker"
          },
          {
            "text": "그 순간을 바로 밈으로 만든다",
            "value": "trendsetter"
          },
          {
            "text": "'그럴 줄 알았다'는 표정만 짓는다",
            "value": "deadpan"
          }
        ]
      },
      {
        "text": "모임에서 침묵이 흐르면?",
        "options": [
          {
            "text": "먼저 나서서 분위기를 띄운다",
            "value": "hype"
          },
          {
            "text": "그냥 가만히 있는다",
            "value": "lurker"
          },
          {
            "text": "재밌는 이야깃거리를 꺼낸다",
            "value": "trendsetter"
          },
          {
            "text": "짧은 드립 하나 던지고 다시 조용해진다",
            "value": "deadpan"
          }
        ]
      },
      {
        "text": "이모티콘을 고를 때 나는?",
        "options": [
          {
            "text": "감정 과장된 이모티콘 총출동",
            "value": "hype"
          },
          {
            "text": "기본 이모티콘 하나로 끝",
            "value": "lurker"
          },
          {
            "text": "최신 유행 이모티콘부터 산다",
            "value": "trendsetter"
          },
          {
            "text": "뼈 있는 드립 이모티콘 선호",
            "value": "deadpan"
          }
        ]
      },
      {
        "text": "친구들이 생각하는 나는?",
        "options": [
          {
            "text": "있으면 시끌벅적, 에너자이저",
            "value": "hype"
          },
          {
            "text": "조용하지만 다 지켜보고 있는 사람",
            "value": "lurker"
          },
          {
            "text": "늘 새로운 걸 제일 먼저 아는 사람",
            "value": "trendsetter"
          },
          {
            "text": "말은 없지만 할 말은 다 하는 사람",
            "value": "deadpan"
          }
        ]
      }
    ],
    "categories": {
      "hype": {
        "title": "리액션 대장형 – 텐션이 국룰",
        "emoji": "🎉",
        "desc": "언제나 에너지 넘치는 리액션으로 분위기를 살리는 당신. 있는 것만으로도 모임이 즐거워져요. 가끔은 리액션 없이 조용히 듣는 것도 매력이에요."
      },
      "lurker": {
        "title": "눈팅 관찰형 – 조용히 다 보고 있다",
        "emoji": "👀",
        "desc": "말은 적어도 대화의 흐름을 놓치지 않는 당신. 조용하지만 은근히 존재감 있는 타입이에요. 가끔은 먼저 말을 걸어보는 것도 좋아요."
      },
      "trendsetter": {
        "title": "밈 제조기형 – 유행은 내가 만든다",
        "emoji": "🔥",
        "desc": "누구보다 빠르게 유행을 캐치하고 만들어내는 당신. 센스 있는 드립으로 대화방의 분위기 메이커예요. 가끔은 트렌드 없이도 편하게 쉬어가세요."
      },
      "deadpan": {
        "title": "무심 드립형 – 말은 없어도 임팩트는 확실히",
        "emoji": "😏",
        "desc": "말수는 적지만 한마디가 늘 웃긴 당신. 무심한 듯 던지는 드립이 진짜 매력이에요. 가끔은 리액션을 조금 더 크게 해줘도 상대가 좋아할 거예요."
      }
    }
  },
  {
    "id": "worktype",
    "tag": "직장생활",
    "title": "나의 업무 스타일 테스트",
    "emoji": "💼",
    "tagline": "회사에서, 학교에서 진짜 내 모습은 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새 프로젝트가 주어지면?",
        "options": [
          {
            "text": "계획부터 세운다",
            "value": "plan"
          },
          {
            "text": "일단 시작하고 본다",
            "value": "speed"
          },
          {
            "text": "팀원들과 역할부터 나눈다",
            "value": "team"
          },
          {
            "text": "세부사항부터 꼼꼼히 파악한다",
            "value": "detail"
          }
        ]
      },
      {
        "text": "마감이 촉박할 때 나는?",
        "options": [
          {
            "text": "일정을 재조정한다",
            "value": "plan"
          },
          {
            "text": "속도를 끌어올려 몰아친다",
            "value": "speed"
          },
          {
            "text": "도움을 요청해 나눈다",
            "value": "team"
          },
          {
            "text": "그래도 퀄리티를 지키려 애쓴다",
            "value": "detail"
          }
        ]
      },
      {
        "text": "회의에서 나의 역할은?",
        "options": [
          {
            "text": "안건과 순서를 정리한다",
            "value": "plan"
          },
          {
            "text": "빠르게 결론을 낸다",
            "value": "speed"
          },
          {
            "text": "의견을 모으고 조율한다",
            "value": "team"
          },
          {
            "text": "놓친 부분을 짚어준다",
            "value": "detail"
          }
        ]
      },
      {
        "text": "실수를 발견하면?",
        "options": [
          {
            "text": "재발 방지 계획을 세운다",
            "value": "plan"
          },
          {
            "text": "바로 수정하고 넘어간다",
            "value": "speed"
          },
          {
            "text": "팀에 공유하고 함께 해결한다",
            "value": "team"
          },
          {
            "text": "원인을 끝까지 파고든다",
            "value": "detail"
          }
        ]
      },
      {
        "text": "이상적인 업무 환경은?",
        "options": [
          {
            "text": "체계적인 프로세스가 있는 곳",
            "value": "plan"
          },
          {
            "text": "빠르게 실행할 수 있는 곳",
            "value": "speed"
          },
          {
            "text": "소통이 활발한 곳",
            "value": "team"
          },
          {
            "text": "꼼꼼함을 인정해주는 곳",
            "value": "detail"
          }
        ]
      },
      {
        "text": "업무 툴을 고를 때 중요한 건?",
        "options": [
          {
            "text": "일정 관리 기능",
            "value": "plan"
          },
          {
            "text": "빠른 실행 속도",
            "value": "speed"
          },
          {
            "text": "협업 기능",
            "value": "team"
          },
          {
            "text": "정확한 기록 기능",
            "value": "detail"
          }
        ]
      },
      {
        "text": "번아웃이 올 것 같을 때 나는?",
        "options": [
          {
            "text": "계획을 다시 세워 정리한다",
            "value": "plan"
          },
          {
            "text": "더 몰아붙여서 끝낸다",
            "value": "speed"
          },
          {
            "text": "동료에게 털어놓는다",
            "value": "team"
          },
          {
            "text": "원인을 분석한다",
            "value": "detail"
          }
        ]
      },
      {
        "text": "동료가 나를 평가한다면?",
        "options": [
          {
            "text": "\"체계적인 사람\"",
            "value": "plan"
          },
          {
            "text": "\"일 처리가 빠른 사람\"",
            "value": "speed"
          },
          {
            "text": "\"함께 일하기 좋은 사람\"",
            "value": "team"
          },
          {
            "text": "\"꼼꼼하고 믿음직한 사람\"",
            "value": "detail"
          }
        ]
      }
    ],
    "categories": {
      "plan": {
        "title": "계획형 – 체계적인 전략가",
        "emoji": "📋",
        "desc": "무엇이든 계획을 세워야 마음이 놓이는 당신. 예측 가능한 프로세스 안에서 최고의 효율을 만들어내요. 가끔은 계획 밖의 변수도 유연하게 받아들여보세요."
      },
      "speed": {
        "title": "속도형 – 일단 해내는 실행러",
        "emoji": "⚡",
        "desc": "고민보다 실행이 빠른 당신은 어디서든 추진력 있는 사람으로 통해요. 속도만큼 중요한 디테일도 놓치지 않도록 한 번씩 점검해보세요."
      },
      "team": {
        "title": "협업형 – 함께라서 빛나는 사람",
        "emoji": "🤝",
        "desc": "혼자보다 함께할 때 더 큰 힘을 발휘하는 당신. 사람들과의 소통 속에서 최선의 결과를 만들어내요. 가끔은 혼자만의 판단도 믿어보세요."
      },
      "detail": {
        "title": "디테일형 – 완벽을 추구하는 장인",
        "emoji": "🔍",
        "desc": "작은 것 하나도 허투루 넘기지 않는 당신 덕분에 결과물의 완성도가 높아져요. 가끔은 완벽보다 속도가 필요한 순간도 있다는 걸 기억하세요."
      }
    }
  },
  {
    "id": "money",
    "tag": "재테크",
    "title": "나의 소비 습관 테스트",
    "emoji": "💰",
    "tagline": "월급이 통장을 스칠 때, 진짜 내 소비 스타일은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "저축부터 이체한다",
            "value": "save"
          },
          {
            "text": "갖고 싶었던 걸 지른다",
            "value": "flex"
          },
          {
            "text": "예산을 짜서 분배한다",
            "value": "plan"
          },
          {
            "text": "딱히 계획 없이 쓴다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "친구가 좋은 물건을 추천하면?",
        "options": [
          {
            "text": "필요한지 한참 고민한다",
            "value": "save"
          },
          {
            "text": "바로 산다",
            "value": "flex"
          },
          {
            "text": "예산에 맞는지 확인한다",
            "value": "plan"
          },
          {
            "text": "일단 장바구니에 담아둔다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "세일 기간이 되면?",
        "options": [
          {
            "text": "꼭 필요한 것만 산다",
            "value": "save"
          },
          {
            "text": "이 기회에 왕창 산다",
            "value": "flex"
          },
          {
            "text": "미리 리스트를 짜서 산다",
            "value": "plan"
          },
          {
            "text": "눈에 띄는 대로 담는다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "소비 기록(가계부)은?",
        "options": [
          {
            "text": "안 쓰는 게 목표라 딱히 안 챙긴다",
            "value": "save"
          },
          {
            "text": "딱히 신경 안 쓴다",
            "value": "flex"
          },
          {
            "text": "매달 정리하며 관리한다",
            "value": "plan"
          },
          {
            "text": "쓰다가 흐지부지된다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "여행을 갈 때 예산은?",
        "options": [
          {
            "text": "최대한 아껴서 다녀온다",
            "value": "save"
          },
          {
            "text": "이번엔 제대로 즐긴다",
            "value": "flex"
          },
          {
            "text": "항목별로 세세하게 계획한다",
            "value": "plan"
          },
          {
            "text": "가서 상황 보고 쓴다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "갖고 싶은 게 생기면?",
        "options": [
          {
            "text": "정말 필요한지 며칠 고민한다",
            "value": "save"
          },
          {
            "text": "나에게 주는 선물이라 생각하고 산다",
            "value": "flex"
          },
          {
            "text": "예산에 여유가 있는지 확인한다",
            "value": "plan"
          },
          {
            "text": "그 순간 못 참고 산다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "주변 사람들이 보는 나의 소비 스타일은?",
        "options": [
          {
            "text": "\"절약왕\"",
            "value": "save"
          },
          {
            "text": "\"플렉스 부자\"",
            "value": "flex"
          },
          {
            "text": "\"계획적인 사람\"",
            "value": "plan"
          },
          {
            "text": "\"지르고 보는 사람\"",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "돈에 대한 나의 철학은?",
        "options": [
          {
            "text": "안 쓰는 게 버는 것",
            "value": "save"
          },
          {
            "text": "있을 때 즐기자",
            "value": "flex"
          },
          {
            "text": "계획적으로 모으고 쓰자",
            "value": "plan"
          },
          {
            "text": "하고 싶은 건 일단 하고 본다",
            "value": "impulse"
          }
        ]
      }
    ],
    "categories": {
      "save": {
        "title": "알뜰형 – 티끌 모아 태산",
        "emoji": "🐿️",
        "desc": "필요한 것과 원하는 것을 구분할 줄 아는 당신. 꾸준한 절약 습관이 미래의 큰 자산이 될 거예요. 가끔은 스스로에게 작은 보상도 허락해주세요."
      },
      "flex": {
        "title": "플렉스형 – 인생은 한 번뿐",
        "emoji": "💸",
        "desc": "지금 이 순간의 행복을 중요하게 여기는 당신. 아낌없이 쓰는 만큼 만족감도 크죠. 미래를 위한 최소한의 저축도 함께 챙겨보세요."
      },
      "plan": {
        "title": "계획형 – 가계부의 정석",
        "emoji": "📊",
        "desc": "예산과 목표가 뚜렷한 당신은 돈 관리에서도 믿음직한 사람이에요. 계획적인 소비 덕분에 흔들림이 적죠. 가끔은 계획 없는 즉흥적 소비도 즐거움이 될 수 있어요."
      },
      "impulse": {
        "title": "충동형 – 지르고 후회, 그래도 또 지른다",
        "emoji": "🛍️",
        "desc": "마음이 끌리면 바로 행동에 옮기는 당신. 순간의 만족은 크지만 통장은 늘 아쉬울 수 있어요. 큰 지출 전엔 하루만 참아보는 습관을 들여보세요."
      }
    }
  },
  {
    "id": "friendship",
    "tag": "관계",
    "title": "우정 속 나의 역할 테스트",
    "emoji": "👯",
    "tagline": "친구들 사이에서 나는 어떤 존재일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "모임 약속을 잡을 때 나는?",
        "options": [
          {
            "text": "날짜와 장소를 먼저 제안한다",
            "value": "leader"
          },
          {
            "text": "다른 사람 의견에 맞춘다",
            "value": "supporter"
          },
          {
            "text": "다들 편한 시간을 조율한다",
            "value": "peacemaker"
          },
          {
            "text": "편한 친구랑 먼저 정한다",
            "value": "bestie"
          }
        ]
      },
      {
        "text": "친구가 고민을 털어놓으면?",
        "options": [
          {
            "text": "해결책을 적극적으로 제시한다",
            "value": "leader"
          },
          {
            "text": "옆에서 묵묵히 들어준다",
            "value": "supporter"
          },
          {
            "text": "감정을 다독이며 중재한다",
            "value": "peacemaker"
          },
          {
            "text": "같이 맞장구치며 공감한다",
            "value": "bestie"
          }
        ]
      },
      {
        "text": "친구들 사이 다툼이 생기면?",
        "options": [
          {
            "text": "상황을 정리하고 나선다",
            "value": "leader"
          },
          {
            "text": "힘든 쪽을 먼저 챙긴다",
            "value": "supporter"
          },
          {
            "text": "중간에서 화해를 시킨다",
            "value": "peacemaker"
          },
          {
            "text": "그냥 눈치껏 지켜본다",
            "value": "bestie"
          }
        ]
      },
      {
        "text": "여행 계획을 짤 때 나는?",
        "options": [
          {
            "text": "코스와 일정을 주도한다",
            "value": "leader"
          },
          {
            "text": "필요한 걸 챙기고 서포트한다",
            "value": "supporter"
          },
          {
            "text": "다들 만족하는 방향으로 조율한다",
            "value": "peacemaker"
          },
          {
            "text": "재밌으면 다 좋다",
            "value": "bestie"
          }
        ]
      },
      {
        "text": "친구가 새로운 도전을 한다면?",
        "options": [
          {
            "text": "방향을 제시해준다",
            "value": "leader"
          },
          {
            "text": "필요한 걸 옆에서 도와준다",
            "value": "supporter"
          },
          {
            "text": "응원하며 균형을 잡아준다",
            "value": "peacemaker"
          },
          {
            "text": "누구보다 먼저 응원한다",
            "value": "bestie"
          }
        ]
      },
      {
        "text": "단톡방에서 나의 포지션은?",
        "options": [
          {
            "text": "대화를 이끈다",
            "value": "leader"
          },
          {
            "text": "필요할 때 도움을 준다",
            "value": "supporter"
          },
          {
            "text": "분위기를 부드럽게 만든다",
            "value": "peacemaker"
          },
          {
            "text": "편하게 아무 말이나 한다",
            "value": "bestie"
          }
        ]
      },
      {
        "text": "친구들이 나를 찾는 이유는?",
        "options": [
          {
            "text": "결정을 잘 내려서",
            "value": "leader"
          },
          {
            "text": "늘 챙겨줘서",
            "value": "supporter"
          },
          {
            "text": "이야기를 잘 들어줘서",
            "value": "peacemaker"
          },
          {
            "text": "편하고 재밌어서",
            "value": "bestie"
          }
        ]
      },
      {
        "text": "나에게 우정이란?",
        "options": [
          {
            "text": "함께 성장하는 것",
            "value": "leader"
          },
          {
            "text": "서로 힘이 되어주는 것",
            "value": "supporter"
          },
          {
            "text": "서로를 이해하는 것",
            "value": "peacemaker"
          },
          {
            "text": "편안하게 있는 그대로인 것",
            "value": "bestie"
          }
        ]
      }
    ],
    "categories": {
      "leader": {
        "title": "리더형 – 모임의 중심",
        "emoji": "🎤",
        "desc": "자연스럽게 모임을 이끄는 당신. 결단력 있는 모습 덕분에 친구들이 믿고 따라와요. 가끔은 다른 사람에게 주도권을 넘겨보는 것도 좋아요."
      },
      "supporter": {
        "title": "서포터형 – 든든한 조력자",
        "emoji": "🛟",
        "desc": "필요한 순간 옆에서 힘이 되어주는 당신. 친구들에게 없어서는 안 될 존재예요. 가끔은 스스로를 위한 도움도 받아보세요."
      },
      "peacemaker": {
        "title": "조율자형 – 갈등을 푸는 평화주의자",
        "emoji": "🕊️",
        "desc": "모두가 편안하도록 균형을 맞추는 당신. 관계 속 갈등을 지혜롭게 풀어내는 능력이 있어요. 본인의 감정도 잊지 말고 챙겨주세요."
      },
      "bestie": {
        "title": "절친형 – 편안함 그 자체",
        "emoji": "🍯",
        "desc": "함께 있으면 편하고 즐거운 당신. 꾸밈없는 모습 그대로가 친구들에게 큰 위로가 돼요. 가끔은 조금 더 적극적으로 나서보는 것도 좋아요."
      }
    }
  },
  {
    "id": "talent",
    "tag": "자기계발",
    "title": "나의 숨은 재능 테스트",
    "emoji": "✨",
    "tagline": "아직 발견하지 못한 나만의 재능은 무엇일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새로운 문제를 마주하면?",
        "options": [
          {
            "text": "기발한 아이디어부터 떠올린다",
            "value": "creative"
          },
          {
            "text": "데이터와 근거를 먼저 찾는다",
            "value": "analytic"
          },
          {
            "text": "팀을 모아 방향을 정한다",
            "value": "leadership"
          },
          {
            "text": "관련된 사람들 입장을 먼저 헤아린다",
            "value": "empathy"
          }
        ]
      },
      {
        "text": "어릴 때 유독 잘했던 것은?",
        "options": [
          {
            "text": "그림, 글쓰기, 만들기",
            "value": "creative"
          },
          {
            "text": "퍼즐, 수학, 논리 게임",
            "value": "analytic"
          },
          {
            "text": "반장, 조장 같은 역할",
            "value": "leadership"
          },
          {
            "text": "친구 고민 들어주기",
            "value": "empathy"
          }
        ]
      },
      {
        "text": "칭찬을 자주 듣는 부분은?",
        "options": [
          {
            "text": "\"아이디어가 참신하다\"",
            "value": "creative"
          },
          {
            "text": "\"설명을 논리적으로 잘한다\"",
            "value": "analytic"
          },
          {
            "text": "\"믿고 따라가게 된다\"",
            "value": "leadership"
          },
          {
            "text": "\"이야기가 잘 통한다\"",
            "value": "empathy"
          }
        ]
      },
      {
        "text": "여가 시간에 끌리는 활동은?",
        "options": [
          {
            "text": "그림 그리기, 글쓰기, 만들기",
            "value": "creative"
          },
          {
            "text": "퍼즐, 전략 게임, 독서",
            "value": "analytic"
          },
          {
            "text": "사람들과 모임 주최하기",
            "value": "leadership"
          },
          {
            "text": "친구와 깊은 대화 나누기",
            "value": "empathy"
          }
        ]
      },
      {
        "text": "문제가 안 풀릴 때 나는?",
        "options": [
          {
            "text": "완전히 새로운 방식으로 접근한다",
            "value": "creative"
          },
          {
            "text": "원인을 하나씩 분석한다",
            "value": "analytic"
          },
          {
            "text": "다른 사람의 힘을 모은다",
            "value": "leadership"
          },
          {
            "text": "잠시 감정을 정리하고 다시 본다",
            "value": "empathy"
          }
        ]
      },
      {
        "text": "그룹 과제에서 자연스럽게 맡는 역할은?",
        "options": [
          {
            "text": "아이디어 담당",
            "value": "creative"
          },
          {
            "text": "자료 조사·분석 담당",
            "value": "analytic"
          },
          {
            "text": "총괄·발표 담당",
            "value": "leadership"
          },
          {
            "text": "조율·분위기 담당",
            "value": "empathy"
          }
        ]
      },
      {
        "text": "사람들이 나에게 조언을 구할 때는?",
        "options": [
          {
            "text": "색다른 시각이 필요할 때",
            "value": "creative"
          },
          {
            "text": "객관적인 판단이 필요할 때",
            "value": "analytic"
          },
          {
            "text": "결정을 내려야 할 때",
            "value": "leadership"
          },
          {
            "text": "마음의 위로가 필요할 때",
            "value": "empathy"
          }
        ]
      },
      {
        "text": "나의 강점을 한 단어로 표현하면?",
        "options": [
          {
            "text": "상상력",
            "value": "creative"
          },
          {
            "text": "통찰력",
            "value": "analytic"
          },
          {
            "text": "추진력",
            "value": "leadership"
          },
          {
            "text": "공감력",
            "value": "empathy"
          }
        ]
      }
    ],
    "categories": {
      "creative": {
        "title": "창의형 – 무에서 유를 만드는 사람",
        "emoji": "🎨",
        "desc": "남들이 생각 못 한 아이디어를 떠올리는 당신. 상상력이 재능의 핵심이에요. 그 아이디어를 실현시키는 꾸준함을 더하면 완벽해질 거예요."
      },
      "analytic": {
        "title": "분석형 – 논리로 답을 찾는 사람",
        "emoji": "🧠",
        "desc": "복잡한 문제도 차분히 분석해 답을 찾아내는 당신. 통찰력이 뛰어난 재능을 가졌어요. 가끔은 논리를 넘어선 직관도 믿어보세요."
      },
      "leadership": {
        "title": "리더십형 – 사람을 이끄는 사람",
        "emoji": "🚩",
        "desc": "사람들을 모으고 방향을 제시하는 힘을 가진 당신. 자연스러운 리더십이 재능이에요. 팀원들의 목소리에 귀 기울이는 것도 잊지 마세요."
      },
      "empathy": {
        "title": "공감형 – 마음을 읽는 사람",
        "emoji": "💗",
        "desc": "타인의 마음을 잘 헤아리는 당신. 사람을 이해하는 재능이 관계 속에서 빛을 발해요. 본인의 마음도 잘 챙기는 연습을 해보세요."
      }
    }
  },
  {
    "id": "season",
    "tag": "감성",
    "title": "나와 어울리는 계절 테스트",
    "emoji": "🍃",
    "tagline": "당신의 분위기를 닮은 계절은 무엇일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "나를 표현하는 색깔은?",
        "options": [
          {
            "text": "연한 파스텔톤",
            "value": "spring"
          },
          {
            "text": "쨍한 원색",
            "value": "summer"
          },
          {
            "text": "따뜻한 갈색·주황",
            "value": "autumn"
          },
          {
            "text": "차분한 흰색·회색",
            "value": "winter"
          }
        ]
      },
      {
        "text": "좋아하는 날씨는?",
        "options": [
          {
            "text": "따뜻하고 화창한 날",
            "value": "spring"
          },
          {
            "text": "뜨겁고 활기찬 날",
            "value": "summer"
          },
          {
            "text": "선선하고 차분한 날",
            "value": "autumn"
          },
          {
            "text": "춥고 고요한 날",
            "value": "winter"
          }
        ]
      },
      {
        "text": "선호하는 분위기의 카페는?",
        "options": [
          {
            "text": "꽃과 파스텔 소품이 있는 곳",
            "value": "spring"
          },
          {
            "text": "시원하고 트렌디한 곳",
            "value": "summer"
          },
          {
            "text": "감성적인 조명의 빈티지 카페",
            "value": "autumn"
          },
          {
            "text": "미니멀하고 조용한 곳",
            "value": "winter"
          }
        ]
      },
      {
        "text": "친구들이 나에게 느끼는 첫인상은?",
        "options": [
          {
            "text": "밝고 상큼하다",
            "value": "spring"
          },
          {
            "text": "에너지 넘치고 화끈하다",
            "value": "summer"
          },
          {
            "text": "차분하고 감성적이다",
            "value": "autumn"
          },
          {
            "text": "신비롭고 차갑게 느껴진다",
            "value": "winter"
          }
        ]
      },
      {
        "text": "스트레스 해소법은?",
        "options": [
          {
            "text": "산책하며 꽃 구경",
            "value": "spring"
          },
          {
            "text": "신나게 놀거나 운동",
            "value": "summer"
          },
          {
            "text": "음악 들으며 혼자 사색",
            "value": "autumn"
          },
          {
            "text": "조용히 방에서 휴식",
            "value": "winter"
          }
        ]
      },
      {
        "text": "좋아하는 음악 분위기는?",
        "options": [
          {
            "text": "밝고 경쾌한 팝",
            "value": "spring"
          },
          {
            "text": "신나는 댄스, 여름 노래",
            "value": "summer"
          },
          {
            "text": "잔잔한 발라드, 재즈",
            "value": "autumn"
          },
          {
            "text": "차분한 피아노, 클래식",
            "value": "winter"
          }
        ]
      },
      {
        "text": "옷을 고를 때 선호하는 스타일은?",
        "options": [
          {
            "text": "화사하고 사랑스러운 스타일",
            "value": "spring"
          },
          {
            "text": "시원하고 대담한 스타일",
            "value": "summer"
          },
          {
            "text": "따뜻하고 클래식한 스타일",
            "value": "autumn"
          },
          {
            "text": "심플하고 시크한 스타일",
            "value": "winter"
          }
        ]
      },
      {
        "text": "나에게 어울리는 감성 한마디는?",
        "options": [
          {
            "text": "설렘 가득한 시작",
            "value": "spring"
          },
          {
            "text": "뜨거운 열정",
            "value": "summer"
          },
          {
            "text": "깊어지는 사색",
            "value": "autumn"
          },
          {
            "text": "고요한 여백",
            "value": "winter"
          }
        ]
      }
    ],
    "categories": {
      "spring": {
        "title": "봄 – 설렘 가득한 새싹",
        "emoji": "🌸",
        "desc": "밝고 사랑스러운 에너지를 가진 당신. 함께 있으면 마음이 몽글몽글해지는 봄 같은 사람이에요. 새로운 시작을 두려워하지 않는 점이 매력이죠."
      },
      "summer": {
        "title": "여름 – 뜨거운 에너지",
        "emoji": "☀️",
        "desc": "누구보다 열정적이고 화끈한 당신. 함께 있으면 에너지가 전염되는 여름 같은 사람이에요. 가끔은 그 열정을 식히는 휴식도 필요해요."
      },
      "autumn": {
        "title": "가을 – 깊어지는 감성",
        "emoji": "🍁",
        "desc": "생각이 깊고 감성이 풍부한 당신. 잔잔하지만 여운이 오래 남는 가을 같은 사람이에요. 그 감성을 표현하는 데 조금 더 용기를 내보세요."
      },
      "winter": {
        "title": "겨울 – 고요한 신비로움",
        "emoji": "❄️",
        "desc": "차분하고 신비로운 분위기를 가진 당신. 알아갈수록 매력적인 겨울 같은 사람이에요. 마음을 조금 더 자주 열어 보이는 것도 좋아요."
      }
    }
  },
  {
    "id": "balance-mild",
    "tag": "순한맛",
    "title": "커플 밸런스게임 순한맛편",
    "emoji": "🥛",
    "tagline": "가볍고 편안한 일상 취향으로 몸 풀기",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "여행 갈 때 나는?",
        "options": [
          {
            "text": "계획 세워서 다니는 편",
            "value": 1
          },
          {
            "text": "발 닿는 대로 다니는 편",
            "value": 2
          }
        ]
      },
      {
        "text": "데이트 코스는?",
        "options": [
          {
            "text": "조용한 카페",
            "value": 1
          },
          {
            "text": "신나는 놀이공원",
            "value": 2
          }
        ]
      },
      {
        "text": "좋아하는 계절은?",
        "options": [
          {
            "text": "선선한 가을",
            "value": 1
          },
          {
            "text": "뜨거운 여름",
            "value": 2
          }
        ]
      },
      {
        "text": "영화 볼 때는?",
        "options": [
          {
            "text": "잔잔한 로맨스",
            "value": 1
          },
          {
            "text": "자극적인 스릴러",
            "value": 2
          }
        ]
      },
      {
        "text": "매운 음식은?",
        "options": [
          {
            "text": "순한 맛만",
            "value": 1
          },
          {
            "text": "매운맛 챌린지",
            "value": 2
          }
        ]
      },
      {
        "text": "커플룩은?",
        "options": [
          {
            "text": "안 입는 편",
            "value": 1
          },
          {
            "text": "자주 맞춰 입는 편",
            "value": 2
          }
        ]
      },
      {
        "text": "선물은?",
        "options": [
          {
            "text": "실용적인 선물이 좋다",
            "value": 1
          },
          {
            "text": "이벤트 넘치는 서프라이즈가 좋다",
            "value": 2
          }
        ]
      },
      {
        "text": "연락 스타일은?",
        "options": [
          {
            "text": "할 말 있을 때만 연락",
            "value": 1
          },
          {
            "text": "하루 종일 붙어서 카톡",
            "value": 2
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 11,
        "title": "찐순한맛형 – 안정 최고",
        "emoji": "🐑",
        "desc": "잔잔하고 편안한 걸 좋아하는 당신, 커플 사이에서도 안정감을 최우선으로 여겨요. 가끔은 소소한 이벤트로 설렘을 더해보세요."
      },
      {
        "min": 12,
        "max": 16,
        "title": "숨은 액티브형 – 은근 톡톡",
        "emoji": "🎢",
        "desc": "순한맛이라 해도 의외로 톡톡 튀는 선택이 많은 당신! 자극적인 걸 은근히 즐기는 타입일지도 몰라요. 다음 단계인 중간맛에도 도전해보세요."
      }
    ]
  },
  {
    "id": "balance-medium",
    "tag": "중간맛",
    "title": "커플 밸런스게임 중간맛편",
    "emoji": "🍜",
    "tagline": "조금 더 솔직해지는 커플 생활 질문들",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "기념일은?",
        "options": [
          {
            "text": "소소하게 챙긴다",
            "value": 1
          },
          {
            "text": "화려하게 챙긴다",
            "value": 2
          }
        ]
      },
      {
        "text": "다툼 후에는?",
        "options": [
          {
            "text": "시간을 두고 화해한다",
            "value": 1
          },
          {
            "text": "바로 그 자리에서 풀어야 한다",
            "value": 2
          }
        ]
      },
      {
        "text": "애정표현은?",
        "options": [
          {
            "text": "둘이 있을 때만",
            "value": 1
          },
          {
            "text": "SNS에도 대놓고",
            "value": 2
          }
        ]
      },
      {
        "text": "미래 계획은?",
        "options": [
          {
            "text": "그때그때 정한다",
            "value": 1
          },
          {
            "text": "미리 구체적으로 얘기한다",
            "value": 2
          }
        ]
      },
      {
        "text": "친구 모임에는?",
        "options": [
          {
            "text": "각자 따로 참석",
            "value": 1
          },
          {
            "text": "항상 같이 참석",
            "value": 2
          }
        ]
      },
      {
        "text": "질투는?",
        "options": [
          {
            "text": "거의 안 하는 편",
            "value": 1
          },
          {
            "text": "솔직히 좀 하는 편",
            "value": 2
          }
        ]
      },
      {
        "text": "연애 스타일은?",
        "options": [
          {
            "text": "쿨하게, 서로 자유롭게",
            "value": 1
          },
          {
            "text": "하나부터 열까지 공유",
            "value": 2
          }
        ]
      },
      {
        "text": "동거·결혼 이야기는?",
        "options": [
          {
            "text": "아직 먼 얘기",
            "value": 1
          },
          {
            "text": "진지하게 생각 중",
            "value": 2
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 11,
        "title": "안정 지향 중간맛형",
        "emoji": "🍵",
        "desc": "적당한 거리감 속에서 편안함을 지키는 당신. 커플 사이에서도 각자의 페이스를 존중하는 편이에요. 가끔은 조금 더 적극적으로 표현해보는 것도 좋아요."
      },
      {
        "min": 12,
        "max": 16,
        "title": "은근 화끈 중간맛형",
        "emoji": "🌤️",
        "desc": "편안함 속에서도 표현할 건 확실히 표현하는 당신. 애정도 질투도 숨기지 않는 솔직한 스타일이에요. 다음 단계인 매운맛도 한번 도전해보세요."
      }
    ]
  },
  {
    "id": "balance-spicy",
    "tag": "매운맛",
    "title": "커플 밸런스게임 매운맛편",
    "emoji": "🌶️",
    "tagline": "조금 예민할 수 있는, 솔직한 질문들",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "애인 핸드폰을 우연히 본다면?",
        "options": [
          {
            "text": "그냥 안 본다",
            "value": 1
          },
          {
            "text": "궁금해서 살짝 본다",
            "value": 2
          }
        ]
      },
      {
        "text": "전 애인과 아직 연락한다면?",
        "options": [
          {
            "text": "이해하려 노력한다",
            "value": 1
          },
          {
            "text": "솔직히 신경 쓰인다",
            "value": 2
          }
        ]
      },
      {
        "text": "애인이 이성 친구와 단둘이 밥을 먹는다면?",
        "options": [
          {
            "text": "괜찮다",
            "value": 1
          },
          {
            "text": "미리 말해줬으면 한다",
            "value": 2
          }
        ]
      },
      {
        "text": "애인의 SNS 좋아요 목록을 본다면?",
        "options": [
          {
            "text": "별생각 없다",
            "value": 1
          },
          {
            "text": "누구 건지 궁금하다",
            "value": 2
          }
        ]
      },
      {
        "text": "연애 중 가장 힘든 건?",
        "options": [
          {
            "text": "연락 텀이 뜸해질 때",
            "value": 1
          },
          {
            "text": "내 얘기에 공감 못 받을 때",
            "value": 2
          }
        ]
      },
      {
        "text": "애인의 과거 연애사는?",
        "options": [
          {
            "text": "굳이 안 궁금하다",
            "value": 1
          },
          {
            "text": "자세히 알고 싶다",
            "value": 2
          }
        ]
      },
      {
        "text": "애인이 나보다 친구를 먼저 챙긴다면?",
        "options": [
          {
            "text": "그럴 수도 있지",
            "value": 1
          },
          {
            "text": "서운할 것 같다",
            "value": 2
          }
        ]
      },
      {
        "text": "장거리 연애를 하게 된다면?",
        "options": [
          {
            "text": "믿음으로 버틸 수 있다",
            "value": 1
          },
          {
            "text": "솔직히 자신 없다",
            "value": 2
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 11,
        "title": "쿨한 매운맛형",
        "emoji": "😎",
        "desc": "질투나 불안보다 믿음이 앞서는 당신. 상대를 있는 그대로 신뢰하는 여유로운 스타일이에요. 가끔은 솔직한 감정 표현도 관계에 도움이 될 수 있어요."
      },
      {
        "min": 12,
        "max": 16,
        "title": "찐 매운맛형",
        "emoji": "🌶️",
        "desc": "감정에 솔직하고 신경 쓰이는 건 확실히 신경 쓰는 당신. 애정이 깊은 만큼 예민해지는 지점도 뚜렷해요. 불안한 마음을 대화로 풀어가는 연습을 해보세요."
      }
    ]
  },
  {
    "id": "petmatch",
    "tag": "라이프",
    "title": "나와 잘 맞는 반려동물 테스트",
    "emoji": "🐕",
    "tagline": "라이프스타일로 알아보는 나의 반려동물 궁합",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "퇴근(하교) 후 가장 하고 싶은 건?",
        "options": [
          {
            "text": "같이 산책하며 에너지 발산",
            "value": "dog"
          },
          {
            "text": "조용히 각자의 시간 보내기",
            "value": "cat"
          },
          {
            "text": "가만히 바라보며 힐링하기",
            "value": "fish"
          },
          {
            "text": "재잘거리는 소리 들으며 쉬기",
            "value": "bird"
          }
        ]
      },
      {
        "text": "집을 오래 비우는 날이 많다면?",
        "options": [
          {
            "text": "최대한 빨리 돌아가려 한다",
            "value": "dog"
          },
          {
            "text": "크게 걱정 안 한다",
            "value": "cat"
          },
          {
            "text": "먹이만 잘 챙기면 괜찮다",
            "value": "fish"
          },
          {
            "text": "짝을 지어 키우면 괜찮다",
            "value": "bird"
          }
        ]
      },
      {
        "text": "나의 애정표현 스타일은?",
        "options": [
          {
            "text": "적극적으로 안고 쓰다듬는다",
            "value": "dog"
          },
          {
            "text": "은근하고 잔잔하게",
            "value": "cat"
          },
          {
            "text": "눈으로 지켜보는 걸로 충분",
            "value": "fish"
          },
          {
            "text": "말 걸고 소통하는 걸 좋아한다",
            "value": "bird"
          }
        ]
      },
      {
        "text": "관리(청소, 산책 등)에 들일 수 있는 시간은?",
        "options": [
          {
            "text": "매일 산책+관리, 자신 있다",
            "value": "dog"
          },
          {
            "text": "적당히, 화장실 정도",
            "value": "cat"
          },
          {
            "text": "정기적인 수질 관리면 충분",
            "value": "fish"
          },
          {
            "text": "새장 청소, 크게 부담 없다",
            "value": "bird"
          }
        ]
      },
      {
        "text": "나에게 이상적인 주말은?",
        "options": [
          {
            "text": "밖에 나가 함께 뛰노는 주말",
            "value": "dog"
          },
          {
            "text": "집에서 각자 편하게 쉬는 주말",
            "value": "cat"
          },
          {
            "text": "조용한 공간에서 여유롭게",
            "value": "fish"
          },
          {
            "text": "소소한 대화와 소리가 있는 주말",
            "value": "bird"
          }
        ]
      },
      {
        "text": "소음이나 활동량에 대한 생각은?",
        "options": [
          {
            "text": "활기찬 소음은 오히려 좋다",
            "value": "dog"
          },
          {
            "text": "조용한 게 최고다",
            "value": "cat"
          },
          {
            "text": "소음 없는 게 제일 좋다",
            "value": "fish"
          },
          {
            "text": "적당한 지저귐은 반갑다",
            "value": "bird"
          }
        ]
      },
      {
        "text": "예상치 못한 돌발 행동을 마주하면?",
        "options": [
          {
            "text": "그러려니, 오히려 귀엽다",
            "value": "dog"
          },
          {
            "text": "각자 개성이니 존중한다",
            "value": "cat"
          },
          {
            "text": "특별히 신경 쓸 일이 적다",
            "value": "fish"
          },
          {
            "text": "그때그때 대화하듯 반응한다",
            "value": "bird"
          }
        ]
      },
      {
        "text": "나에게 반려동물이란?",
        "options": [
          {
            "text": "언제나 곁을 지키는 단짝",
            "value": "dog"
          },
          {
            "text": "함께 있지만 자유로운 동거인",
            "value": "cat"
          },
          {
            "text": "바라만 봐도 힐링되는 존재",
            "value": "fish"
          },
          {
            "text": "소소한 대화 상대",
            "value": "bird"
          }
        ]
      }
    ],
    "categories": {
      "dog": {
        "title": "강아지 궁합형 – 활동적인 단짝",
        "emoji": "🐶",
        "desc": "에너지 넘치고 함께하는 시간을 소중히 여기는 당신에겐 산책하고 뛰노는 강아지가 찰떡궁합이에요. 다만 산책과 케어에 꾸준한 시간을 낼 수 있는지 먼저 점검해보세요."
      },
      "cat": {
        "title": "고양이 궁합형 – 자유로운 동거인",
        "emoji": "🐱",
        "desc": "각자의 공간과 시간을 존중하는 당신에게는 독립적인 고양이가 잘 맞아요. 무심한 듯 다가오는 애정표현에서 큰 위로를 받을 거예요."
      },
      "fish": {
        "title": "물고기 궁합형 – 잔잔한 힐링러",
        "emoji": "🐠",
        "desc": "조용하고 안정적인 걸 좋아하는 당신에게는 바라보는 것만으로 힐링되는 어항이 딱이에요. 정기적인 수질 관리만 챙기면 부담 없는 동반자가 되어줄 거예요."
      },
      "bird": {
        "title": "새 궁합형 – 소소한 대화상대",
        "emoji": "🦜",
        "desc": "소소한 소리와 교감을 즐기는 당신에게는 재잘거리는 새가 좋은 친구가 될 수 있어요. 다만 새장 청소와 꾸준한 관심은 잊지 말고 챙겨주세요."
      }
    }
  },
  {
    "id": "fandom",
    "tag": "덕질",
    "title": "나의 덕질 유형 테스트",
    "emoji": "💜",
    "tagline": "최애를 대하는 나의 진짜 모습은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "최애가 생기면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "관련 콘텐츠를 밤새 정주행한다",
            "value": "allin"
          },
          {
            "text": "굿즈부터 알아본다",
            "value": "collector"
          },
          {
            "text": "조용히 SNS를 팔로우한다",
            "value": "lurker"
          },
          {
            "text": "팬 커뮤니티부터 찾아 가입한다",
            "value": "social"
          }
        ]
      },
      {
        "text": "덕질 예산이 생기면?",
        "options": [
          {
            "text": "굿즈든 콘서트든 아낌없이 쓴다",
            "value": "allin"
          },
          {
            "text": "한정판, 포토카드 수집에 쓴다",
            "value": "collector"
          },
          {
            "text": "크게 안 쓰고 눈으로 즐긴다",
            "value": "lurker"
          },
          {
            "text": "같이 갈 친구들과의 활동에 쓴다",
            "value": "social"
          }
        ]
      },
      {
        "text": "최애의 새 소식이 뜨면?",
        "options": [
          {
            "text": "만사 제쳐두고 바로 확인한다",
            "value": "allin"
          },
          {
            "text": "관련 굿즈 발매 여부부터 본다",
            "value": "collector"
          },
          {
            "text": "나중에 조용히 챙겨본다",
            "value": "lurker"
          },
          {
            "text": "커뮤니티에 바로 공유한다",
            "value": "social"
          }
        ]
      },
      {
        "text": "덕질 사실을 주변에?",
        "options": [
          {
            "text": "숨김없이 티내고 자랑한다",
            "value": "allin"
          },
          {
            "text": "물어보면 수집품을 보여준다",
            "value": "collector"
          },
          {
            "text": "웬만하면 티 안 낸다",
            "value": "lurker"
          },
          {
            "text": "같이 덕질할 친구를 만든다",
            "value": "social"
          }
        ]
      },
      {
        "text": "콘서트나 팬미팅 티켓팅은?",
        "options": [
          {
            "text": "모든 걸 걸고 도전한다",
            "value": "allin"
          },
          {
            "text": "MD 구매 목적이 더 크다",
            "value": "collector"
          },
          {
            "text": "되면 좋고 안 되면 만다",
            "value": "lurker"
          },
          {
            "text": "같이 갈 사람부터 구한다",
            "value": "social"
          }
        ]
      },
      {
        "text": "최애의 콘텐츠를 볼 때 나는?",
        "options": [
          {
            "text": "몰입해서 여러 번 반복 시청한다",
            "value": "allin"
          },
          {
            "text": "캡처하고 자료로 정리한다",
            "value": "collector"
          },
          {
            "text": "느긋하게 나중에 챙겨본다",
            "value": "lurker"
          },
          {
            "text": "실시간으로 반응 공유하며 본다",
            "value": "social"
          }
        ]
      },
      {
        "text": "덕질이 주는 가장 큰 의미는?",
        "options": [
          {
            "text": "삶의 원동력 그 자체",
            "value": "allin"
          },
          {
            "text": "나만의 소중한 컬렉션",
            "value": "collector"
          },
          {
            "text": "일상의 소소한 힐링",
            "value": "lurker"
          },
          {
            "text": "사람들과 나누는 즐거움",
            "value": "social"
          }
        ]
      },
      {
        "text": "다른 사람이 내 덕질을 물어보면?",
        "options": [
          {
            "text": "신나서 몇 시간이고 이야기한다",
            "value": "allin"
          },
          {
            "text": "수집한 걸 하나씩 보여준다",
            "value": "collector"
          },
          {
            "text": "간단히 답하고 만다",
            "value": "lurker"
          },
          {
            "text": "같이 덕질하자고 권한다",
            "value": "social"
          }
        ]
      }
    ],
    "categories": {
      "allin": {
        "title": "올인 덕후형 – 삶이 곧 덕질",
        "emoji": "🔥",
        "desc": "최애를 향한 마음이 넘치는 당신은 덕질에 온 힘을 쏟는 타입이에요. 그 열정이 큰 행복을 주지만, 가끔은 스스로를 위한 시간도 챙겨보세요."
      },
      "collector": {
        "title": "수집형 덕후 – 소장의 미학",
        "emoji": "📦",
        "desc": "소중한 것들을 하나씩 모아가는 재미로 덕질하는 당신. 정성스레 쌓아온 컬렉션이 큰 자랑거리예요. 예산 관리도 잊지 말고 챙기세요."
      },
      "lurker": {
        "title": "조용한 덕후형 – 마음속 깊은 애정",
        "emoji": "🤫",
        "desc": "티 내지 않아도 누구보다 진심인 당신. 혼자만의 방식으로 최애를 응원하는 게 편안하죠. 가끔은 같은 마음의 사람들과 나눠보는 것도 즐거울 거예요."
      },
      "social": {
        "title": "함께하는 덕후형 – 덕메가 최고",
        "emoji": "🤝",
        "desc": "좋아하는 마음을 사람들과 나눌 때 더 행복한 당신. 덕질로 만난 인연이 삶의 큰 자산이 될 거예요. 혼자만의 힐링 시간도 잊지 마세요."
      }
    }
  },
  {
    "id": "idealtype",
    "tag": "연애심리",
    "title": "나의 이상형 테스트",
    "emoji": "💘",
    "tagline": "나도 몰랐던 내 이상형의 실체는?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "소개팅에서 가장 먼저 눈에 들어오는 건?",
        "options": [
          {
            "text": "다정하게 챙겨주는 말투",
            "value": "warm"
          },
          {
            "text": "흔들림 없는 편안한 태도",
            "value": "reliable"
          },
          {
            "text": "재치있는 농담과 텐션",
            "value": "fun"
          },
          {
            "text": "알 수 없는 묘한 분위기",
            "value": "mystery"
          }
        ]
      },
      {
        "text": "연애할 때 가장 중요하게 생각하는 건?",
        "options": [
          {
            "text": "서로 챙기는 따뜻함",
            "value": "warm"
          },
          {
            "text": "믿고 의지할 수 있는 신뢰",
            "value": "reliable"
          },
          {
            "text": "함께 있으면 즐거운 케미",
            "value": "fun"
          },
          {
            "text": "서로를 알아가는 설렘",
            "value": "mystery"
          }
        ]
      },
      {
        "text": "힘든 일이 있을 때 상대가 해줬으면 하는 건?",
        "options": [
          {
            "text": "옆에서 다정하게 위로해준다",
            "value": "warm"
          },
          {
            "text": "묵묵히 곁을 지켜준다",
            "value": "reliable"
          },
          {
            "text": "웃게 해주는 유머를 던진다",
            "value": "fun"
          },
          {
            "text": "혼자만의 시간을 존중해준다",
            "value": "mystery"
          }
        ]
      },
      {
        "text": "끌리는 데이트 코스는?",
        "options": [
          {
            "text": "감성 카페에서 도란도란",
            "value": "warm"
          },
          {
            "text": "익숙하고 편안한 단골집",
            "value": "reliable"
          },
          {
            "text": "액티비티 넘치는 나들이",
            "value": "fun"
          },
          {
            "text": "낯선 곳으로 즉흥 여행",
            "value": "mystery"
          }
        ]
      },
      {
        "text": "상대의 어떤 모습에 반하나요?",
        "options": [
          {
            "text": "나를 세심하게 챙기는 모습",
            "value": "warm"
          },
          {
            "text": "위기에도 흔들리지 않는 모습",
            "value": "reliable"
          },
          {
            "text": "텐션을 업 시켜주는 모습",
            "value": "fun"
          },
          {
            "text": "쉽게 파악되지 않는 모습",
            "value": "mystery"
          }
        ]
      },
      {
        "text": "선호하는 연락 스타일은?",
        "options": [
          {
            "text": "자잘한 일상까지 다정하게",
            "value": "warm"
          },
          {
            "text": "필요할 때 확실하게",
            "value": "reliable"
          },
          {
            "text": "재밌는 드립이 가득하게",
            "value": "fun"
          },
          {
            "text": "가끔 툭 던지는 의미심장한 연락",
            "value": "mystery"
          }
        ]
      },
      {
        "text": "이상형에게 듣고 싶은 말은?",
        "options": [
          {
            "text": "\"오늘 하루 어땠어? 힘들지 않았어?\"",
            "value": "warm"
          },
          {
            "text": "\"무슨 일 있어도 내가 있잖아\"",
            "value": "reliable"
          },
          {
            "text": "\"너랑 있으면 진짜 재밌어\"",
            "value": "fun"
          },
          {
            "text": "\"너 은근 모르겠단 말이야, 그게 매력이야\"",
            "value": "mystery"
          }
        ]
      }
    ],
    "categories": {
      "warm": {
        "title": "다정다감형 – 마음을 채워주는 사랑",
        "emoji": "🌷",
        "desc": "세심하게 챙겨주는 다정함에 마음이 열리는 당신. 사소한 배려 하나에도 크게 감동받아요. 다만 다정함 뒤에 숨은 진심도 함께 봐주세요."
      },
      "reliable": {
        "title": "든든한 안정형 – 흔들리지 않는 믿음",
        "emoji": "🛡️",
        "desc": "화려함보다 믿음직함에 끌리는 당신. 편안하고 안정적인 관계를 만드는 사람이에요. 가끔은 설렘도 놓치지 말고 즐겨보세요."
      },
      "fun": {
        "title": "유쾌한 텐션형 – 함께 있으면 즐거운",
        "emoji": "🎉",
        "desc": "같이 있을 때 즐거운 사람에게 끌리는 당신. 관계에서 웃음과 에너지를 가장 중요하게 여겨요. 가끔은 진지한 대화도 놓치지 마세요."
      },
      "mystery": {
        "title": "신비로운 매력형 – 알아갈수록 빠지는",
        "emoji": "🌙",
        "desc": "쉽게 다 보여주지 않는 매력에 끌리는 당신. 알아가는 과정 자체를 즐기는 사람이에요. 다만 너무 어려운 상대만 좇지는 않도록 균형을 잡아보세요."
      }
    }
  },
  {
    "id": "jealousy",
    "tag": "연애심리",
    "title": "나의 질투 유형 테스트",
    "emoji": "😤",
    "tagline": "사랑 앞에서 진짜 내 모습은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "연인이 다른 이성과 톡을 오래 하면?",
        "options": [
          {
            "text": "바로 물어본다 \"누구야?\"",
            "value": "direct"
          },
          {
            "text": "신경쓰이지만 티 내지 않는다",
            "value": "silent"
          },
          {
            "text": "대수롭지 않게 넘긴다",
            "value": "logical"
          },
          {
            "text": "계속 신경 쓰이고 불안해진다",
            "value": "anxious"
          }
        ]
      },
      {
        "text": "SNS에 연인이 다른 사람과 찍은 사진이 올라오면?",
        "options": [
          {
            "text": "바로 연락해서 물어본다",
            "value": "direct"
          },
          {
            "text": "마음속으로만 신경쓴다",
            "value": "silent"
          },
          {
            "text": "그럴 수도 있지 생각한다",
            "value": "logical"
          },
          {
            "text": "계속 사진을 다시 확인하게 된다",
            "value": "anxious"
          }
        ]
      },
      {
        "text": "질투가 날 때 나의 행동은?",
        "options": [
          {
            "text": "솔직하게 감정을 표현한다",
            "value": "direct"
          },
          {
            "text": "혼자 삭이다가 나중에 티가 난다",
            "value": "silent"
          },
          {
            "text": "감정보다 상황을 먼저 판단한다",
            "value": "logical"
          },
          {
            "text": "계속 확인하고 싶어진다",
            "value": "anxious"
          }
        ]
      },
      {
        "text": "연인의 과거 연애 이야기를 들으면?",
        "options": [
          {
            "text": "궁금한 건 그냥 물어본다",
            "value": "direct"
          },
          {
            "text": "듣고 싶지 않지만 참는다",
            "value": "silent"
          },
          {
            "text": "과거는 과거일 뿐이라고 생각한다",
            "value": "logical"
          },
          {
            "text": "자꾸 비교하게 된다",
            "value": "anxious"
          }
        ]
      },
      {
        "text": "연인이 친구들과 늦게까지 놀면?",
        "options": [
          {
            "text": "언제 오는지 솔직히 물어본다",
            "value": "direct"
          },
          {
            "text": "서운하지만 말은 안 한다",
            "value": "silent"
          },
          {
            "text": "각자의 시간을 존중한다",
            "value": "logical"
          },
          {
            "text": "연락이 안 되면 불안해진다",
            "value": "anxious"
          }
        ]
      },
      {
        "text": "질투를 표현하는 나만의 방식은?",
        "options": [
          {
            "text": "직접적으로 말한다",
            "value": "direct"
          },
          {
            "text": "은근한 말투로 티를 낸다",
            "value": "silent"
          },
          {
            "text": "표현하지 않는 편이다",
            "value": "logical"
          },
          {
            "text": "서운함이나 눈물로 표현된다",
            "value": "anxious"
          }
        ]
      },
      {
        "text": "연인이 나를 안심시켜줄 때 필요한 건?",
        "options": [
          {
            "text": "명확한 설명",
            "value": "direct"
          },
          {
            "text": "시간이 지나면 자연히 풀린다",
            "value": "silent"
          },
          {
            "text": "별로 필요하지 않다",
            "value": "logical"
          },
          {
            "text": "꾸준한 애정 표현",
            "value": "anxious"
          }
        ]
      }
    ],
    "categories": {
      "direct": {
        "title": "직진 표현형 – 솔직하게 확인하는",
        "emoji": "🔥",
        "desc": "질투가 나면 숨기지 않고 바로 표현하는 당신. 오해를 오래 끌지 않는 게 장점이에요. 다만 상대가 놀라지 않게 말투는 조금 부드럽게!"
      },
      "silent": {
        "title": "조용한 삭임형 – 속으로 삼키는",
        "emoji": "🌫️",
        "desc": "질투가 나도 겉으로는 티를 잘 안 내는 당신. 상대를 배려하는 마음이지만, 쌓아두면 마음이 힘들어져요. 가끔은 솔직하게 표현해보세요."
      },
      "logical": {
        "title": "쿨한 이성형 – 질투에 잘 흔들리지 않는",
        "emoji": "😎",
        "desc": "감정보다 상황을 먼저 보는 당신은 질투에 크게 휘둘리지 않아요. 안정적인 연애를 하는 편이지만, 가끔은 솔직한 감정 표현도 관계에 도움이 돼요."
      },
      "anxious": {
        "title": "불안 증폭형 – 사랑이 큰 만큼 불안도 큰",
        "emoji": "💭",
        "desc": "좋아하는 마음이 큰 만큼 불안도 쉽게 커지는 당신. 그만큼 진심으로 사랑하고 있다는 뜻이에요. 스스로 안정감을 채우는 연습을 함께 해보세요."
      }
    }
  },
  {
    "id": "sns",
    "tag": "라이프",
    "title": "나의 SNS 성향 테스트",
    "emoji": "📱",
    "tagline": "피드 속 진짜 내 모습은 어떤 유형일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "SNS를 켜면 제일 먼저 하는 행동은?",
        "options": [
          {
            "text": "내 이야기부터 올린다",
            "value": "sharer"
          },
          {
            "text": "남들 피드부터 구경한다",
            "value": "lurker"
          },
          {
            "text": "저장할 만한 콘텐츠부터 찾는다",
            "value": "curator"
          },
          {
            "text": "댓글이나 DM부터 확인한다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "맛집에 가면?",
        "options": [
          {
            "text": "바로 스토리에 올린다",
            "value": "sharer"
          },
          {
            "text": "사진만 찍고 안 올린다",
            "value": "lurker"
          },
          {
            "text": "나중에 예쁘게 편집해서 올린다",
            "value": "curator"
          },
          {
            "text": "같이 간 사람과 태그하며 올린다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "팔로워 수보다 나에게 중요한 건?",
        "options": [
          {
            "text": "얼마나 자주 올리느냐",
            "value": "sharer"
          },
          {
            "text": "남의 게시물 보는 재미",
            "value": "lurker"
          },
          {
            "text": "피드의 통일감",
            "value": "curator"
          },
          {
            "text": "사람들과의 소통",
            "value": "connector"
          }
        ]
      },
      {
        "text": "SNS에서 시간을 가장 많이 쓰는 곳은?",
        "options": [
          {
            "text": "내 게시물 관리",
            "value": "sharer"
          },
          {
            "text": "남의 피드 둘러보기",
            "value": "lurker"
          },
          {
            "text": "저장한 게시물 정리",
            "value": "curator"
          },
          {
            "text": "댓글 달고 답장하기",
            "value": "connector"
          }
        ]
      },
      {
        "text": "게시물 올릴 때 가장 고민하는 건?",
        "options": [
          {
            "text": "얼마나 빨리 올릴지",
            "value": "sharer"
          },
          {
            "text": "올릴지 말지",
            "value": "lurker"
          },
          {
            "text": "어떤 필터, 어떤 배치로 올릴지",
            "value": "curator"
          },
          {
            "text": "누구랑 태그할지",
            "value": "connector"
          }
        ]
      },
      {
        "text": "알림이 울리면?",
        "options": [
          {
            "text": "내 게시물 반응인지 바로 확인한다",
            "value": "sharer"
          },
          {
            "text": "크게 신경 쓰지 않는다",
            "value": "lurker"
          },
          {
            "text": "저장·좋아요한 계정 알림만 확인한다",
            "value": "curator"
          },
          {
            "text": "댓글이나 DM부터 반갑게 확인한다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "나에게 SNS란?",
        "options": [
          {
            "text": "나를 표현하는 공간",
            "value": "sharer"
          },
          {
            "text": "정보를 얻는 창구",
            "value": "lurker"
          },
          {
            "text": "취향을 기록하는 공간",
            "value": "curator"
          },
          {
            "text": "사람들과 이어지는 공간",
            "value": "connector"
          }
        ]
      }
    ],
    "categories": {
      "sharer": {
        "title": "공유왕형 – 일상을 부지런히 남기는",
        "emoji": "📸",
        "desc": "일상 하나하나를 부지런히 기록하고 공유하는 당신. 소소한 순간도 특별하게 만드는 힘이 있어요. 가끔은 올리지 않고 그 순간 자체를 온전히 즐겨보세요."
      },
      "lurker": {
        "title": "눈팅형 – 조용히 지켜보는",
        "emoji": "👀",
        "desc": "직접 올리기보다 구경하는 게 편한 당신. 정보를 얻고 트렌드를 읽는 눈이 밝아요. 가끔은 나의 이야기도 살짝 꺼내보는 것도 재밌을 거예요."
      },
      "curator": {
        "title": "큐레이터형 – 취향을 정갈하게 담는",
        "emoji": "🗂️",
        "desc": "피드 하나하나에 취향과 정성을 담는 당신. 보는 사람도 기분 좋아지는 감각을 가졌어요. 가끔은 완벽하지 않은 순간도 편하게 올려보세요."
      },
      "connector": {
        "title": "소통왕형 – 사람과 이어지는 게 즐거운",
        "emoji": "💬",
        "desc": "게시물보다 사람과의 대화가 즐거운 당신. 댓글과 DM으로 관계를 넓혀가는 힘이 있어요. 온라인만큼 오프라인 만남도 챙겨보세요."
      }
    }
  },
  {
    "id": "emotion",
    "tag": "성격심리",
    "title": "나의 감정표현 유형 테스트",
    "emoji": "🎭",
    "tagline": "감정을 느낄 때, 나는 어떻게 표현하는 사람일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "기쁜 일이 생기면 나는?",
        "options": [
          {
            "text": "바로 티가 나게 신나한다",
            "value": "expressive"
          },
          {
            "text": "속으로 좋아하고 잘 안 드러낸다",
            "value": "reserved"
          },
          {
            "text": "왜 좋은 일인지 차분히 생각해본다",
            "value": "rational"
          },
          {
            "text": "주변 사람과 함께 기쁨을 나누고 싶어한다",
            "value": "empathic"
          }
        ]
      },
      {
        "text": "속상한 일이 있을 때?",
        "options": [
          {
            "text": "바로 표정과 말에 드러난다",
            "value": "expressive"
          },
          {
            "text": "혼자 삭이고 티 내지 않는다",
            "value": "reserved"
          },
          {
            "text": "원인을 분석하며 감정을 정리한다",
            "value": "rational"
          },
          {
            "text": "누군가에게 털어놓고 위로받고 싶다",
            "value": "empathic"
          }
        ]
      },
      {
        "text": "친구가 슬픈 이야기를 하면?",
        "options": [
          {
            "text": "같이 눈물이 날 만큼 감정이입한다",
            "value": "expressive"
          },
          {
            "text": "묵묵히 옆에서 들어준다",
            "value": "reserved"
          },
          {
            "text": "문제를 해결할 방법을 같이 생각한다",
            "value": "rational"
          },
          {
            "text": "그 마음이 어떤지 깊이 공감해준다",
            "value": "empathic"
          }
        ]
      },
      {
        "text": "화가 났을 때 나는?",
        "options": [
          {
            "text": "바로 표현하고 금방 푼다",
            "value": "expressive"
          },
          {
            "text": "오래 담아두고 잘 안 푼다",
            "value": "reserved"
          },
          {
            "text": "화난 이유를 논리적으로 설명한다",
            "value": "rational"
          },
          {
            "text": "화보다 서운함이 먼저 앞선다",
            "value": "empathic"
          }
        ]
      },
      {
        "text": "감동적인 영화나 이야기를 보면?",
        "options": [
          {
            "text": "눈물이 많고 리액션이 크다",
            "value": "expressive"
          },
          {
            "text": "마음속으로만 깊이 느낀다",
            "value": "reserved"
          },
          {
            "text": "스토리의 구조나 메시지를 분석한다",
            "value": "rational"
          },
          {
            "text": "등장인물의 감정에 깊이 몰입한다",
            "value": "empathic"
          }
        ]
      },
      {
        "text": "나의 감정을 남에게 표현하는 방식은?",
        "options": [
          {
            "text": "말과 행동으로 확실하게 드러낸다",
            "value": "expressive"
          },
          {
            "text": "굳이 말하지 않아도 알아주길 바란다",
            "value": "reserved"
          },
          {
            "text": "상황을 정리해서 조리 있게 설명한다",
            "value": "rational"
          },
          {
            "text": "상대의 반응을 살피며 조심스레 표현한다",
            "value": "empathic"
          }
        ]
      },
      {
        "text": "사람들이 나를 표현한다면?",
        "options": [
          {
            "text": "\"감정이 얼굴에 다 드러나는 사람\"",
            "value": "expressive"
          },
          {
            "text": "\"속을 잘 모르겠는 사람\"",
            "value": "reserved"
          },
          {
            "text": "\"침착하고 이성적인 사람\"",
            "value": "rational"
          },
          {
            "text": "\"공감을 잘해주는 사람\"",
            "value": "empathic"
          }
        ]
      },
      {
        "text": "스트레스를 해소하는 방식은?",
        "options": [
          {
            "text": "소리 지르거나 울면서 감정을 쏟아낸다",
            "value": "expressive"
          },
          {
            "text": "혼자 조용히 시간을 보내며 삭인다",
            "value": "reserved"
          },
          {
            "text": "원인을 분석하고 해결책을 찾는다",
            "value": "rational"
          },
          {
            "text": "누군가와 대화하며 마음을 나눈다",
            "value": "empathic"
          }
        ]
      }
    ],
    "categories": {
      "expressive": {
        "title": "표현형 – 감정에 솔직한 사람",
        "emoji": "🎨",
        "desc": "기쁨도 슬픔도 숨기지 않고 솔직하게 표현하는 당신. 감정이 살아있어서 주변 사람들도 당신의 진심을 쉽게 느껴요. 다만 순간의 감정에 휩쓸려 후회할 말이 나올 수 있으니, 한 박자 쉬고 표현하는 연습도 도움이 돼요."
      },
      "reserved": {
        "title": "신중형 – 속으로 깊이 느끼는 사람",
        "emoji": "🌙",
        "desc": "감정을 잘 드러내지 않지만 속으로는 누구보다 깊이 느끼는 당신. 차분하고 안정적인 인상을 주지만, 주변 사람들은 가끔 당신의 진심을 몰라 답답해할 수 있어요. 가끔은 작은 감정이라도 표현해보세요."
      },
      "rational": {
        "title": "이성형 – 감정도 분석하는 사람",
        "emoji": "🧠",
        "desc": "감정이 생기면 그 원인과 이유를 먼저 들여다보는 당신. 침착하게 상황을 정리하는 능력이 뛰어나요. 다만 지나치게 분석하다 감정 자체를 놓칠 수 있으니, 가끔은 그냥 느끼는 대로 두는 것도 필요해요."
      },
      "empathic": {
        "title": "공감형 – 함께 느끼는 사람",
        "emoji": "🤝",
        "desc": "내 감정만큼 상대의 감정에도 깊이 공감하는 당신. 사람들이 마음을 터놓고 싶어하는 존재예요. 다만 타인의 감정에 너무 몰입해 지칠 수 있으니, 나의 감정을 먼저 챙기는 것도 잊지 마세요."
      }
    }
  },
  {
    "id": "cafe",
    "tag": "라이프",
    "title": "나의 카페 주문 스타일 테스트",
    "emoji": "☕",
    "tagline": "카페에서 주문하는 방식만 봐도 알 수 있는 나의 성격",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "카페에 들어가면 나는?",
        "options": [
          {
            "text": "늘 마시던 아메리카노를 바로 주문한다",
            "value": "classic"
          },
          {
            "text": "디저트 메뉴부터 살펴본다",
            "value": "sweet"
          },
          {
            "text": "신메뉴가 있는지부터 확인한다",
            "value": "trend"
          },
          {
            "text": "옵션을 하나하나 커스텀해서 주문한다",
            "value": "custom"
          }
        ]
      },
      {
        "text": "새로운 카페에 가면?",
        "options": [
          {
            "text": "시그니처보다 무난한 메뉴를 고른다",
            "value": "classic"
          },
          {
            "text": "제일 달아 보이는 메뉴를 고른다",
            "value": "sweet"
          },
          {
            "text": "SNS에서 화제였던 메뉴를 찾는다",
            "value": "trend"
          },
          {
            "text": "나만의 조합으로 주문할 수 있는지 물어본다",
            "value": "custom"
          }
        ]
      },
      {
        "text": "주문할 때 직원에게 요청하는 것은?",
        "options": [
          {
            "text": "거의 없다, 기본 그대로",
            "value": "classic"
          },
          {
            "text": "시럽이나 휘핑을 추가해달라고 한다",
            "value": "sweet"
          },
          {
            "text": "요즘 제일 잘 나가는 메뉴를 추천받는다",
            "value": "trend"
          },
          {
            "text": "얼음 양, 샷 추가 등 세세하게 요청한다",
            "value": "custom"
          }
        ]
      },
      {
        "text": "친구가 카페 메뉴를 고민하면?",
        "options": [
          {
            "text": "실패 없는 무난한 메뉴를 추천한다",
            "value": "classic"
          },
          {
            "text": "제일 달콤한 디저트류를 추천한다",
            "value": "sweet"
          },
          {
            "text": "요즘 유행하는 신메뉴를 추천한다",
            "value": "trend"
          },
          {
            "text": "취향에 맞게 커스텀하는 법을 알려준다",
            "value": "custom"
          }
        ]
      },
      {
        "text": "카페 대기줄이 길면?",
        "options": [
          {
            "text": "그냥 무난하게 아무거나 시킨다",
            "value": "classic"
          },
          {
            "text": "디저트라도 하나 건져야 한다는 생각뿐",
            "value": "sweet"
          },
          {
            "text": "그래도 신메뉴는 꼭 맛본다",
            "value": "trend"
          },
          {
            "text": "줄이 길어도 원하는 옵션은 꼭 요청한다",
            "value": "custom"
          }
        ]
      },
      {
        "text": "집에서 커피를 마신다면?",
        "options": [
          {
            "text": "믹스커피나 아메리카노로 심플하게",
            "value": "classic"
          },
          {
            "text": "달달한 라떼나 초코음료로",
            "value": "sweet"
          },
          {
            "text": "요즘 유행하는 레시피를 따라 만든다",
            "value": "trend"
          },
          {
            "text": "원두, 우유 비율까지 직접 맞춰서",
            "value": "custom"
          }
        ]
      },
      {
        "text": "카페 메뉴판을 볼 때 가장 먼저 보는 것은?",
        "options": [
          {
            "text": "늘 마시던 메뉴가 있는지",
            "value": "classic"
          },
          {
            "text": "디저트나 달콤한 음료 코너",
            "value": "sweet"
          },
          {
            "text": "새로 나온 시즌 메뉴",
            "value": "trend"
          },
          {
            "text": "커스텀 옵션이 뭐가 있는지",
            "value": "custom"
          }
        ]
      },
      {
        "text": "사람들이 내 커피 취향을 표현한다면?",
        "options": [
          {
            "text": "\"군더더기 없이 심플한 취향\"",
            "value": "classic"
          },
          {
            "text": "\"디저트 없인 못 사는 단맛 러버\"",
            "value": "sweet"
          },
          {
            "text": "\"늘 최신 유행을 아는 트렌드세터\"",
            "value": "trend"
          },
          {
            "text": "\"나만의 방식이 확실한 사람\"",
            "value": "custom"
          }
        ]
      }
    ],
    "categories": {
      "classic": {
        "title": "클래식파 – 아메리카노 한 잔이면 충분",
        "emoji": "☕",
        "desc": "화려한 것보다 늘 마시던 익숙한 맛이 편안한 당신. 자신만의 확고한 취향이 있고, 유행에 쉽게 흔들리지 않는 편이에요. 가끔은 새로운 메뉴에 도전해보는 것도 소소한 재미가 될 거예요."
      },
      "sweet": {
        "title": "디저트파 – 단맛이 곧 행복",
        "emoji": "🍰",
        "desc": "카페는 곧 디저트 타임인 당신에게 달콤함은 하루의 힐링이에요. 소소한 것에서 행복을 찾는 감각이 뛰어나죠. 당 섭취는 적당히 조절하는 것도 잊지 마세요."
      },
      "trend": {
        "title": "트렌드파 – 유행은 내가 먼저",
        "emoji": "✨",
        "desc": "새로운 메뉴, 새로운 유행을 누구보다 빠르게 캐치하는 당신. 남들보다 한발 앞서가는 감각이 매력이에요. 가끔은 익숙한 메뉴에서 편안함을 느껴보는 것도 좋아요."
      },
      "custom": {
        "title": "커스텀파 – 취향은 내가 만든다",
        "emoji": "🎛️",
        "desc": "정해진 메뉴보다 나만의 조합을 만드는 게 더 즐거운 당신. 뚜렷한 취향과 디테일을 챙기는 섬세함이 있어요. 가끔은 그냥 메뉴판 그대로 편하게 주문해보는 것도 색다른 즐거움이 될 거예요."
      }
    }
  },
  {
    "id": "gamer",
    "tag": "밈",
    "title": "나의 게임 캐릭터 유형 테스트",
    "emoji": "🎮",
    "tagline": "게임 속 나는 딜러, 탱커, 힐러, 서포터 중 어떤 역할일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "팀 게임을 할 때 나의 역할은?",
        "options": [
          {
            "text": "앞장서서 공격하고 화력을 낸다",
            "value": "dealer"
          },
          {
            "text": "맨 앞에서 맞으며 팀을 지킨다",
            "value": "tank"
          },
          {
            "text": "팀원 상태를 살피며 회복시킨다",
            "value": "healer"
          },
          {
            "text": "버프, 아이템 등으로 팀을 보조한다",
            "value": "support"
          }
        ]
      },
      {
        "text": "위기 상황이 오면?",
        "options": [
          {
            "text": "최대한 빠르게 적을 처치하려 한다",
            "value": "dealer"
          },
          {
            "text": "몸으로 막아서며 버틴다",
            "value": "tank"
          },
          {
            "text": "팀원들을 살리는 데 집중한다",
            "value": "healer"
          },
          {
            "text": "상황을 보조할 방법을 찾는다",
            "value": "support"
          }
        ]
      },
      {
        "text": "게임에서 가장 짜릿한 순간은?",
        "options": [
          {
            "text": "큰 데미지로 적을 처치할 때",
            "value": "dealer"
          },
          {
            "text": "위험한 공격을 대신 막아낼 때",
            "value": "tank"
          },
          {
            "text": "죽어가는 팀원을 살려낼 때",
            "value": "healer"
          },
          {
            "text": "결정적인 버프로 승기를 잡을 때",
            "value": "support"
          }
        ]
      },
      {
        "text": "팀원이 위험에 처하면?",
        "options": [
          {
            "text": "빠르게 적을 처리해서 상황을 끝낸다",
            "value": "dealer"
          },
          {
            "text": "몸으로 막아서서 시간을 번다",
            "value": "tank"
          },
          {
            "text": "즉시 회복 스킬을 사용한다",
            "value": "healer"
          },
          {
            "text": "보호막이나 이동기로 도와준다",
            "value": "support"
          }
        ]
      },
      {
        "text": "캐릭터를 고를 때 중시하는 것은?",
        "options": [
          {
            "text": "강력한 공격력",
            "value": "dealer"
          },
          {
            "text": "높은 방어력과 체력",
            "value": "tank"
          },
          {
            "text": "회복과 생존 지원 능력",
            "value": "healer"
          },
          {
            "text": "팀에 도움 되는 유틸리티 스킬",
            "value": "support"
          }
        ]
      },
      {
        "text": "게임이 잘 안 풀릴 때 나는?",
        "options": [
          {
            "text": "더 공격적으로 몰아붙인다",
            "value": "dealer"
          },
          {
            "text": "묵묵히 버티며 팀을 지킨다",
            "value": "tank"
          },
          {
            "text": "팀 전체 컨디션부터 챙긴다",
            "value": "healer"
          },
          {
            "text": "상황을 보조하며 흐름을 바꾸려 한다",
            "value": "support"
          }
        ]
      },
      {
        "text": "팀원들이 나에게 기대하는 것은?",
        "options": [
          {
            "text": "확실한 딜, 승부를 끝내는 한 방",
            "value": "dealer"
          },
          {
            "text": "든든하게 버텨주는 존재감",
            "value": "tank"
          },
          {
            "text": "팀을 살리는 회복력",
            "value": "healer"
          },
          {
            "text": "눈에 띄지 않아도 꼭 필요한 도움",
            "value": "support"
          }
        ]
      },
      {
        "text": "현실에서도 나는 어떤 사람에 가까운가?",
        "options": [
          {
            "text": "확실한 성과로 앞장서는 사람",
            "value": "dealer"
          },
          {
            "text": "힘든 일도 묵묵히 버텨내는 사람",
            "value": "tank"
          },
          {
            "text": "지친 사람을 챙기고 회복시키는 사람",
            "value": "healer"
          },
          {
            "text": "티 안 나게 뒤에서 도와주는 사람",
            "value": "support"
          }
        ]
      }
    ],
    "categories": {
      "dealer": {
        "title": "딜러형 – 화력을 책임지는 사람",
        "emoji": "⚔️",
        "desc": "확실한 성과로 승부를 끝내는 당신. 목표를 향해 거침없이 나아가는 추진력이 최대 강점이에요. 다만 혼자 앞서 나가다 팀과 호흡이 어긋날 수 있으니, 주변과 속도를 맞추는 것도 챙겨보세요."
      },
      "tank": {
        "title": "탱커형 – 앞에서 지켜주는 사람",
        "emoji": "🛡️",
        "desc": "힘든 순간에도 묵묵히 버티며 자리를 지키는 당신. 팀에게 든든한 존재감을 주는 사람이에요. 다만 혼자 다 막아내려다 지칠 수 있으니, 가끔은 뒤로 물러나 쉬어가는 것도 필요해요."
      },
      "healer": {
        "title": "힐러형 – 회복을 책임지는 사람",
        "emoji": "💚",
        "desc": "지친 사람을 알아보고 먼저 챙기는 당신. 곁에 있는 사람들을 회복시키는 따뜻한 힘을 가졌어요. 다만 남을 챙기다 정작 자신의 회복은 뒷전이 되기 쉬우니, 스스로를 돌보는 시간도 꼭 챙기세요."
      },
      "support": {
        "title": "서포터형 – 티 안 나게 돕는 사람",
        "emoji": "✨",
        "desc": "눈에 띄지 않아도 꼭 필요한 순간에 힘이 되어주는 당신. 팀 전체의 흐름을 바꾸는 숨은 주역이에요. 다만 공을 드러내지 않다 보니 존재감이 가려질 수 있으니, 가끔은 자신의 기여도 당당히 표현해보세요."
      }
    }
  },
  {
    "id": "productivity",
    "tag": "자기계발",
    "title": "나의 갓생 지수 테스트",
    "emoji": "📈",
    "tagline": "요즘 내 하루, 얼마나 알차게 채워지고 있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "아침에 일어나면 가장 먼저 하는 것은?",
        "options": [
          {
            "text": "눈뜨자마자 휴대폰부터 본다",
            "value": 1
          },
          {
            "text": "조금 미적대다 겨우 일어난다",
            "value": 2
          },
          {
            "text": "정해진 루틴대로 움직인다",
            "value": 3
          },
          {
            "text": "계획한 목표부터 떠올린다",
            "value": 4
          }
        ]
      },
      {
        "text": "하루 일과를 계획하는 편인가요?",
        "options": [
          {
            "text": "거의 즉흥적으로 움직인다",
            "value": 1
          },
          {
            "text": "머릿속으로만 대충 생각한다",
            "value": 2
          },
          {
            "text": "간단하게라도 적어둔다",
            "value": 3
          },
          {
            "text": "시간 단위로 꼼꼼히 계획한다",
            "value": 4
          }
        ]
      },
      {
        "text": "운동이나 자기관리는?",
        "options": [
          {
            "text": "거의 하지 않는다",
            "value": 1
          },
          {
            "text": "마음만 먹고 잘 안 된다",
            "value": 2
          },
          {
            "text": "가끔이라도 챙기려 한다",
            "value": 3
          },
          {
            "text": "꾸준한 루틴으로 자리 잡았다",
            "value": 4
          }
        ]
      },
      {
        "text": "목표를 세울 때 나는?",
        "options": [
          {
            "text": "목표 자체를 잘 안 세운다",
            "value": 1
          },
          {
            "text": "세워도 금방 흐지부지된다",
            "value": 2
          },
          {
            "text": "작은 목표는 곧잘 지킨다",
            "value": 3
          },
          {
            "text": "장단기 목표를 나눠서 실천한다",
            "value": 4
          }
        ]
      },
      {
        "text": "잠자리에 들기 전 하루를 돌아보면?",
        "options": [
          {
            "text": "오늘 뭘 했는지 기억이 안 난다",
            "value": 1
          },
          {
            "text": "시간을 허비한 것 같아 아쉽다",
            "value": 2
          },
          {
            "text": "나름 할 일은 했다고 느낀다",
            "value": 3
          },
          {
            "text": "뿌듯한 마음으로 하루를 마무리한다",
            "value": 4
          }
        ]
      },
      {
        "text": "새로운 습관을 만들 때 나는?",
        "options": [
          {
            "text": "시도조차 잘 안 한다",
            "value": 1
          },
          {
            "text": "며칠 하다 포기한다",
            "value": 2
          },
          {
            "text": "조금씩이라도 이어간다",
            "value": 3
          },
          {
            "text": "꾸준히 기록하며 습관화한다",
            "value": 4
          }
        ]
      },
      {
        "text": "시간 관리 앱이나 다이어리 사용은?",
        "options": [
          {
            "text": "전혀 쓰지 않는다",
            "value": 1
          },
          {
            "text": "받아만 놓고 안 쓴다",
            "value": 2
          },
          {
            "text": "가끔 필요할 때 쓴다",
            "value": 3
          },
          {
            "text": "매일 습관처럼 활용한다",
            "value": 4
          }
        ]
      },
      {
        "text": "스스로의 하루를 점수로 매긴다면?",
        "options": [
          {
            "text": "늘 낮은 점수를 준다",
            "value": 1
          },
          {
            "text": "평균 이하라고 느낀다",
            "value": 2
          },
          {
            "text": "평균은 한다고 생각한다",
            "value": 3
          },
          {
            "text": "꽤 만족스러운 점수를 준다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "충전이 필요한 널브러짐형",
        "emoji": "🛌",
        "desc": "요즘 하루하루가 유독 늘어지는 편이에요. 무리해서 갓생을 살기보다, 딱 하나만 작은 루틴을 만들어보는 것부터 시작해보세요. 작은 성공이 다음 동력이 될 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "느슨한 시작형",
        "emoji": "🌱",
        "desc": "마음은 있지만 실천이 아직 서툰 편이에요. 거창한 계획보다 5분짜리 작은 습관 하나를 꾸준히 이어가 보세요. 완벽보다 꾸준함이 먼저예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "꾸준한 루틴형",
        "emoji": "📅",
        "desc": "나름의 루틴을 가지고 하루하루를 채워가는 당신. 계획한 것들을 착실히 해내는 편이에요. 가끔은 무리하지 않고 쉬어가는 여유도 챙겨보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "완전 갓생러",
        "emoji": "🏆",
        "desc": "계획하고, 실천하고, 기록까지 하는 완벽한 갓생 루틴을 가진 당신. 스스로를 성장시키는 힘이 대단해요. 가끔은 계획 없이 쉬어가는 하루도 소중하다는 걸 잊지 마세요."
      }
    ]
  },
  {
    "id": "moviegenre",
    "tag": "취향",
    "title": "나의 인생 영화 장르 테스트",
    "emoji": "🎬",
    "tagline": "내 삶을 영화로 만든다면 어떤 장르일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "주말에 보고 싶은 영화 장르는?",
        "options": [
          {
            "text": "설레는 로맨스",
            "value": "romance"
          },
          {
            "text": "빵빵 터지는 코미디",
            "value": "comedy"
          },
          {
            "text": "손에 땀을 쥐는 액션",
            "value": "action"
          },
          {
            "text": "마음을 울리는 드라마",
            "value": "drama"
          }
        ]
      },
      {
        "text": "인생에서 가장 중요한 가치는?",
        "options": [
          {
            "text": "사랑과 감정",
            "value": "romance"
          },
          {
            "text": "즐거움과 유머",
            "value": "comedy"
          },
          {
            "text": "도전과 성취",
            "value": "action"
          },
          {
            "text": "의미와 성장",
            "value": "drama"
          }
        ]
      },
      {
        "text": "스트레스를 풀 때 나는?",
        "options": [
          {
            "text": "좋아하는 사람과 시간을 보낸다",
            "value": "romance"
          },
          {
            "text": "실컷 웃고 떠든다",
            "value": "comedy"
          },
          {
            "text": "몸을 움직이며 발산한다",
            "value": "action"
          },
          {
            "text": "조용히 생각을 정리한다",
            "value": "drama"
          }
        ]
      },
      {
        "text": "친구들 사이에서 나의 포지션은?",
        "options": [
          {
            "text": "연애 상담을 도맡는 편",
            "value": "romance"
          },
          {
            "text": "분위기를 띄우는 개그 담당",
            "value": "comedy"
          },
          {
            "text": "뭐든 앞장서서 이끄는 편",
            "value": "action"
          },
          {
            "text": "진지한 고민을 들어주는 편",
            "value": "drama"
          }
        ]
      },
      {
        "text": "인생의 위기가 닥치면?",
        "options": [
          {
            "text": "사랑하는 사람을 먼저 떠올린다",
            "value": "romance"
          },
          {
            "text": "웃음으로 이겨내려 한다",
            "value": "comedy"
          },
          {
            "text": "정면으로 부딪혀 돌파한다",
            "value": "action"
          },
          {
            "text": "깊이 성찰하며 답을 찾는다",
            "value": "drama"
          }
        ]
      },
      {
        "text": "좋아하는 이야기의 결말은?",
        "options": [
          {
            "text": "해피엔딩 사랑 이야기",
            "value": "romance"
          },
          {
            "text": "유쾌하게 웃으며 끝나는 이야기",
            "value": "comedy"
          },
          {
            "text": "짜릿한 승리로 끝나는 이야기",
            "value": "action"
          },
          {
            "text": "여운이 남는 감동적인 이야기",
            "value": "drama"
          }
        ]
      },
      {
        "text": "나를 한 단어로 표현한다면?",
        "options": [
          {
            "text": "다정함",
            "value": "romance"
          },
          {
            "text": "유쾌함",
            "value": "comedy"
          },
          {
            "text": "열정",
            "value": "action"
          },
          {
            "text": "진솔함",
            "value": "drama"
          }
        ]
      },
      {
        "text": "인생 최고의 순간은 언제였나?",
        "options": [
          {
            "text": "누군가와 사랑에 빠졌을 때",
            "value": "romance"
          },
          {
            "text": "사람들과 배꼽 잡고 웃었을 때",
            "value": "comedy"
          },
          {
            "text": "큰 도전에 성공했을 때",
            "value": "action"
          },
          {
            "text": "진짜 나를 발견했을 때",
            "value": "drama"
          }
        ]
      }
    ],
    "categories": {
      "romance": {
        "title": "로맨스 – 사랑이 이끄는 인생",
        "emoji": "💕",
        "desc": "관계와 감정을 소중히 여기는 당신의 인생은 설렘 가득한 로맨스 영화 같아요. 사람과의 깊은 연결에서 삶의 의미를 찾는 편이에요. 가끔은 나 혼자만의 서사도 소중히 여겨보세요."
      },
      "comedy": {
        "title": "코미디 – 웃음이 넘치는 인생",
        "emoji": "😂",
        "desc": "어떤 상황에서도 유머를 잃지 않는 당신의 인생은 유쾌한 코미디 영화 같아요. 주변 사람들에게 웃음을 주는 힘을 가졌어요. 가끔은 진지한 순간도 피하지 말고 마주해보세요."
      },
      "action": {
        "title": "액션 – 도전으로 가득한 인생",
        "emoji": "💥",
        "desc": "끊임없이 도전하고 부딪히는 당신의 인생은 짜릿한 액션 영화 같아요. 목표를 향해 거침없이 나아가는 추진력이 매력이에요. 가끔은 잠시 멈춰 숨을 고르는 것도 필요해요."
      },
      "drama": {
        "title": "휴먼드라마 – 성장으로 채워진 인생",
        "emoji": "🎭",
        "desc": "깊이 고민하고 성찰하며 나아가는 당신의 인생은 잔잔한 감동을 주는 드라마 같아요. 진솔함으로 사람들의 마음을 움직여요. 가끔은 가볍게 즐기는 순간도 스스로에게 허락해주세요."
      }
    }
  },
  {
    "id": "energytype",
    "tag": "관계심리",
    "title": "나의 관계 에너지 유형 테스트",
    "emoji": "🔋",
    "tagline": "관계 속에서 나는 에너지를 주는 사람일까, 채우는 사람일까?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구와 만나고 집에 돌아오면?",
        "options": [
          {
            "text": "뿌듯하지만 살짝 지친다",
            "value": "giver"
          },
          {
            "text": "에너지가 오히려 채워진다",
            "value": "taker"
          },
          {
            "text": "적당히 좋고 적당히 피곤하다",
            "value": "balanced"
          }
        ]
      },
      {
        "text": "모임에서 나의 역할은?",
        "options": [
          {
            "text": "분위기를 챙기고 사람들을 살핀다",
            "value": "giver"
          },
          {
            "text": "자연스럽게 대접받고 힘을 얻는다",
            "value": "taker"
          },
          {
            "text": "상황에 따라 주기도 받기도 한다",
            "value": "balanced"
          }
        ]
      },
      {
        "text": "힘든 친구의 이야기를 들을 때?",
        "options": [
          {
            "text": "내 감정보다 상대를 먼저 살핀다",
            "value": "giver"
          },
          {
            "text": "들어주는 게 버겁게 느껴질 때가 있다",
            "value": "taker"
          },
          {
            "text": "공감하되 적당한 선을 지킨다",
            "value": "balanced"
          }
        ]
      },
      {
        "text": "관계에서 지칠 때 나는?",
        "options": [
          {
            "text": "그래도 상대를 먼저 챙긴다",
            "value": "giver"
          },
          {
            "text": "내가 채워질 때까지 거리를 둔다",
            "value": "taker"
          },
          {
            "text": "스스로를 먼저 돌본 후 다시 다가간다",
            "value": "balanced"
          }
        ]
      },
      {
        "text": "부탁을 받으면 나는?",
        "options": [
          {
            "text": "웬만하면 다 들어주려 한다",
            "value": "giver"
          },
          {
            "text": "내키지 않으면 잘 거절한다",
            "value": "taker"
          },
          {
            "text": "상황을 보고 적당히 조율한다",
            "value": "balanced"
          }
        ]
      },
      {
        "text": "사람들이 나를 찾는 이유는?",
        "options": [
          {
            "text": "이야기를 잘 들어주고 챙겨줘서",
            "value": "giver"
          },
          {
            "text": "함께 있으면 즐겁고 힘이 나서",
            "value": "taker"
          },
          {
            "text": "편안하고 균형 잡힌 사람이라서",
            "value": "balanced"
          }
        ]
      },
      {
        "text": "연애나 우정에서 나는?",
        "options": [
          {
            "text": "늘 더 많이 주는 편인 것 같다",
            "value": "giver"
          },
          {
            "text": "받는 것에 더 익숙한 편이다",
            "value": "taker"
          },
          {
            "text": "주고받는 게 비교적 균형 잡혀있다",
            "value": "balanced"
          }
        ]
      },
      {
        "text": "관계에서 가장 중요한 건?",
        "options": [
          {
            "text": "상대를 챙기고 배려하는 마음",
            "value": "giver"
          },
          {
            "text": "나에게 힘이 되어주는 관계",
            "value": "taker"
          },
          {
            "text": "서로에게 도움이 되는 균형",
            "value": "balanced"
          }
        ]
      }
    ],
    "categories": {
      "giver": {
        "title": "기버형 – 먼저 채워주는 사람",
        "emoji": "🌷",
        "desc": "관계 속에서 늘 먼저 챙기고 배려하는 당신. 곁에 있는 사람들에게 큰 힘이 되어주는 존재예요. 다만 계속 주기만 하면 쉽게 지칠 수 있으니, 나를 채워주는 관계도 곁에 두는 게 중요해요."
      },
      "taker": {
        "title": "테이커형 – 에너지를 채우는 사람",
        "emoji": "🔋",
        "desc": "관계에서 자연스럽게 힘을 얻고 채워지는 당신. 좋은 에너지를 받아들이는 데 능숙해요. 가끔은 상대에게도 먼저 마음을 써주는 연습을 해보면 관계가 더 풍성해질 거예요."
      },
      "balanced": {
        "title": "밸런스형 – 주고받음이 균형 잡힌 사람",
        "emoji": "⚖️",
        "desc": "관계 속에서 주는 것과 받는 것의 균형을 잘 맞추는 당신. 건강하고 지속 가능한 관계를 만드는 힘이 있어요. 지금처럼 스스로를 먼저 살피는 균형 감각을 잘 유지해보세요."
      }
    }
  },
  {
    "id": "fashion",
    "tag": "패션",
    "title": "나의 패션 스타일 테스트",
    "emoji": "👗",
    "tagline": "옷장만 봐도 알 수 있는 진짜 나의 스타일은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "옷을 고를 때 가장 중요하게 생각하는 것은?",
        "options": [
          {
            "text": "편안함과 활동성",
            "value": "casual"
          },
          {
            "text": "깔끔한 핏과 정돈된 느낌",
            "value": "minimal"
          },
          {
            "text": "남들과 다른 개성",
            "value": "street"
          },
          {
            "text": "부드럽고 여성스러운 느낌",
            "value": "romantic"
          }
        ]
      },
      {
        "text": "옷장을 열어보면 가장 많은 아이템은?",
        "options": [
          {
            "text": "후드티, 맨투맨",
            "value": "casual"
          },
          {
            "text": "무채색 셔츠와 슬랙스",
            "value": "minimal"
          },
          {
            "text": "그래픽 티셔츠, 볼캡",
            "value": "street"
          },
          {
            "text": "플라워 원피스, 블라우스",
            "value": "romantic"
          }
        ]
      },
      {
        "text": "쇼핑할 때 나는?",
        "options": [
          {
            "text": "편하게 걸칠 수 있는 옷 위주로 고른다",
            "value": "casual"
          },
          {
            "text": "핏과 소재를 꼼꼼히 따진다",
            "value": "minimal"
          },
          {
            "text": "한정판이나 특이한 아이템에 끌린다",
            "value": "street"
          },
          {
            "text": "예쁘고 러블리한 디자인에 끌린다",
            "value": "romantic"
          }
        ]
      },
      {
        "text": "데이트할 때 즐겨 입는 스타일은?",
        "options": [
          {
            "text": "청바지에 편한 티셔츠",
            "value": "casual"
          },
          {
            "text": "깔끔한 셋업이나 니트",
            "value": "minimal"
          },
          {
            "text": "트렌디한 레이어드 룩",
            "value": "street"
          },
          {
            "text": "원피스나 스커트",
            "value": "romantic"
          }
        ]
      },
      {
        "text": "좋아하는 신발 스타일은?",
        "options": [
          {
            "text": "운동화, 스니커즈",
            "value": "casual"
          },
          {
            "text": "심플한 로퍼나 단화",
            "value": "minimal"
          },
          {
            "text": "볼드한 디자인의 하이탑",
            "value": "street"
          },
          {
            "text": "리본이나 플랫슈즈",
            "value": "romantic"
          }
        ]
      },
      {
        "text": "액세서리에 대한 나의 생각은?",
        "options": [
          {
            "text": "거의 안 하는 편이다",
            "value": "casual"
          },
          {
            "text": "미니멀한 아이템 한두 개만",
            "value": "minimal"
          },
          {
            "text": "체인, 볼캡 등으로 포인트를 준다",
            "value": "street"
          },
          {
            "text": "귀걸이, 목걸이로 러블리하게",
            "value": "romantic"
          }
        ]
      },
      {
        "text": "친구들이 내 스타일을 표현한다면?",
        "options": [
          {
            "text": "편안하고 자연스러운",
            "value": "casual"
          },
          {
            "text": "깔끔하고 세련된",
            "value": "minimal"
          },
          {
            "text": "개성 있고 힙한",
            "value": "street"
          },
          {
            "text": "여리여리하고 사랑스러운",
            "value": "romantic"
          }
        ]
      },
      {
        "text": "옷을 살 때 가장 많이 찾는 색은?",
        "options": [
          {
            "text": "무난한 데님, 그레이",
            "value": "casual"
          },
          {
            "text": "블랙, 화이트, 베이지",
            "value": "minimal"
          },
          {
            "text": "비비드하거나 강렬한 컬러",
            "value": "street"
          },
          {
            "text": "파스텔톤, 핑크 계열",
            "value": "romantic"
          }
        ]
      }
    ],
    "categories": {
      "casual": {
        "title": "캐주얼 – 편안함이 진짜 스타일",
        "emoji": "👕",
        "desc": "편안함과 자연스러움을 가장 중요하게 생각하는 당신. 꾸미지 않아도 매력이 넘치는 자유로운 감각을 지녔어요. 가끔은 포인트 아이템 하나로 새로운 분위기를 내보는 것도 즐거운 변화가 될 거예요."
      },
      "minimal": {
        "title": "미니멀 – 심플함 속의 세련미",
        "emoji": "🤍",
        "desc": "군더더기 없는 깔끔함을 추구하는 당신은 어디서나 정돈된 인상을 남겨요. 소재와 핏을 세심하게 챙기는 안목이 진짜 강점이죠. 가끔은 과감한 컬러나 아이템으로 포인트를 줘보는 것도 새로운 매력이 될 수 있어요."
      },
      "street": {
        "title": "스트리트 – 나만의 개성 폭발",
        "emoji": "🧢",
        "desc": "트렌드를 앞서가며 자신만의 개성을 뚜렷하게 표현하는 당신. 남들과 다른 아이템을 두려움 없이 소화하는 자신감이 매력이에요. 가끔은 힘을 뺀 심플한 룩도 시도해보면 스타일의 폭이 더 넓어질 거예요."
      },
      "romantic": {
        "title": "로맨틱 – 사랑스러운 무드메이커",
        "emoji": "🌸",
        "desc": "부드럽고 여성스러운 무드로 주변을 사랑스럽게 물들이는 당신. 디테일 하나하나에서 섬세한 감성이 묻어나요. 가끔은 러프한 아이템을 매치해 보면 반전 매력을 보여줄 수 있을 거예요."
      }
    }
  },
  {
    "id": "gift",
    "tag": "선물",
    "title": "나의 선물 스타일 테스트",
    "emoji": "🎁",
    "tagline": "선물 고르는 방식에 진짜 성격이 담겨있어요",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "선물을 고를 때 가장 먼저 생각하는 것은?",
        "options": [
          {
            "text": "그 사람과의 추억이나 의미",
            "value": "thoughtful"
          },
          {
            "text": "평소에 필요하다고 했던 것",
            "value": "practical"
          },
          {
            "text": "어떻게 하면 더 감동적으로 전달할지",
            "value": "event"
          },
          {
            "text": "예산은 상관없이 최고로 좋은 것",
            "value": "flex"
          }
        ]
      },
      {
        "text": "생일 선물을 준비하는 기간은?",
        "options": [
          {
            "text": "몇 주 전부터 의미를 고민한다",
            "value": "thoughtful"
          },
          {
            "text": "필요한 거 물어보고 바로 산다",
            "value": "practical"
          },
          {
            "text": "깜짝 이벤트를 몰래 기획한다",
            "value": "event"
          },
          {
            "text": "예산 크게 잡고 통 크게 지른다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "선물과 함께 챙기는 것은?",
        "options": [
          {
            "text": "손편지나 진심 담은 메시지",
            "value": "thoughtful"
          },
          {
            "text": "교환 가능하게 영수증도 함께",
            "value": "practical"
          },
          {
            "text": "풍선, 케이크 같은 이벤트 소품",
            "value": "event"
          },
          {
            "text": "포장부터 고급스럽게",
            "value": "flex"
          }
        ]
      },
      {
        "text": "선물 예산을 정할 때 나는?",
        "options": [
          {
            "text": "가격보다 마음이 중요하다고 생각한다",
            "value": "thoughtful"
          },
          {
            "text": "합리적인 선에서 고민한다",
            "value": "practical"
          },
          {
            "text": "분위기 연출 비용까지 고려한다",
            "value": "event"
          },
          {
            "text": "예산 제한 없이 통 크게 쓴다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "상대가 선물을 받고 가장 좋아했으면 하는 포인트는?",
        "options": [
          {
            "text": "'나를 이렇게까지 생각해줬구나' 하는 마음",
            "value": "thoughtful"
          },
          {
            "text": "'진짜 필요했던 거였어' 하는 반응",
            "value": "practical"
          },
          {
            "text": "'완전 깜짝 놀랐잖아' 하는 반응",
            "value": "event"
          },
          {
            "text": "'이걸 나한테?!' 하는 놀란 반응",
            "value": "flex"
          }
        ]
      },
      {
        "text": "친구가 선물 취향을 모르겠다고 하면 나의 조언은?",
        "options": [
          {
            "text": "평소 관심사를 잘 관찰해보라고 한다",
            "value": "thoughtful"
          },
          {
            "text": "위시리스트를 물어보라고 한다",
            "value": "practical"
          },
          {
            "text": "서프라이즈로 감동을 주라고 한다",
            "value": "event"
          },
          {
            "text": "그냥 비싼 걸로 사면 다 좋아한다고 한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "선물을 받았을 때 나는?",
        "options": [
          {
            "text": "의미를 곱씹으며 오래 간직한다",
            "value": "thoughtful"
          },
          {
            "text": "바로 유용하게 쓴다",
            "value": "practical"
          },
          {
            "text": "이벤트 자체가 기억에 남는다",
            "value": "event"
          },
          {
            "text": "가격이나 브랜드에 눈이 먼저 간다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "커플이나 친구 사이 선물에서 가장 중요한 건?",
        "options": [
          {
            "text": "진심이 담긴 스토리",
            "value": "thoughtful"
          },
          {
            "text": "실생활에 도움이 되는 것",
            "value": "practical"
          },
          {
            "text": "잊지 못할 순간을 만드는 것",
            "value": "event"
          },
          {
            "text": "화끈하게 통 크게 쏘는 것",
            "value": "flex"
          }
        ]
      }
    ],
    "categories": {
      "thoughtful": {
        "title": "감동파 – 마음을 전하는 선물",
        "emoji": "💌",
        "desc": "선물 하나에도 상대와의 추억과 진심을 담아내는 당신. 받는 사람이 감동할 만큼 세심한 배려가 느껴져요. 가끔은 부담 갖지 말고 가볍게 선물해보는 것도 좋아요."
      },
      "practical": {
        "title": "실용파 – 꼭 필요한 걸 챙기는",
        "emoji": "🧰",
        "desc": "겉치레보다 상대에게 실제로 도움이 되는 걸 챙기는 당신. 현실적인 센스 덕분에 늘 만족도 높은 선물을 골라요. 가끔은 짧은 편지 한 장을 더해보면 감동이 배가 될 거예요."
      },
      "event": {
        "title": "이벤트파 – 서프라이즈 장인",
        "emoji": "🎉",
        "desc": "깜짝 이벤트와 분위기 연출로 특별한 순간을 만드는 당신. 준비 과정 자체를 즐기는 로맨티스트예요. 가끔은 힘을 빼고 소소하게 선물하는 것도 관계에 여유를 줄 수 있어요."
      },
      "flex": {
        "title": "플렉스파 – 통 크게 쏘는 스타일",
        "emoji": "💎",
        "desc": "마음을 표현할 때는 화끈하게, 아낌없이 쏘는 당신. 통 큰 선물로 상대를 확실하게 감동시켜요. 가끔은 작은 정성이 담긴 선물도 큰 울림을 줄 수 있다는 걸 기억해보세요."
      }
    }
  },
  {
    "id": "decision",
    "tag": "성격심리",
    "title": "나의 선택 유형 테스트",
    "emoji": "🧭",
    "tagline": "인생의 갈림길, 당신은 어떻게 결정하나요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "카페에서 메뉴를 고를 때 나는?",
        "options": [
          {
            "text": "딱 봐도 맛있어 보이는 걸 바로 고른다",
            "value": "intuition"
          },
          {
            "text": "리뷰와 별점을 꼼꼼히 비교해본다",
            "value": "analysis"
          },
          {
            "text": "먹어본 적 있는 안전한 메뉴를 고른다",
            "value": "caution"
          },
          {
            "text": "옆 사람이 뭐 시키는지 먼저 물어본다",
            "value": "depend"
          }
        ]
      },
      {
        "text": "큰돈 들여 물건을 살 때 나는?",
        "options": [
          {
            "text": "마음에 확 꽂히면 바로 지른다",
            "value": "intuition"
          },
          {
            "text": "여러 제품을 비교하고 스펙을 따진다",
            "value": "analysis"
          },
          {
            "text": "며칠이고 고민하다 결정한다",
            "value": "caution"
          },
          {
            "text": "주변에 뭐가 좋은지 물어보고 산다",
            "value": "depend"
          }
        ]
      },
      {
        "text": "새 학기나 새 직장처럼 중요한 선택을 앞두고 나는?",
        "options": [
          {
            "text": "느낌이 좋은 쪽으로 마음이 기운다",
            "value": "intuition"
          },
          {
            "text": "장단점을 표로 정리해본다",
            "value": "analysis"
          },
          {
            "text": "최대한 정보를 모으고 늦게 결정한다",
            "value": "caution"
          },
          {
            "text": "가까운 사람의 조언에 많이 좌우된다",
            "value": "depend"
          }
        ]
      },
      {
        "text": "친구와 영화를 고를 때 나는?",
        "options": [
          {
            "text": "포스터나 제목 느낌으로 바로 고른다",
            "value": "intuition"
          },
          {
            "text": "평점과 줄거리를 검색해본다",
            "value": "analysis"
          },
          {
            "text": "안 봐서 후회 없을 확실한 걸 고른다",
            "value": "caution"
          },
          {
            "text": "친구가 보고 싶다는 걸 따라간다",
            "value": "depend"
          }
        ]
      },
      {
        "text": "여행 일정을 짤 때 나는?",
        "options": [
          {
            "text": "가서 끌리는 대로 움직인다",
            "value": "intuition"
          },
          {
            "text": "동선과 시간을 촘촘히 계산한다",
            "value": "analysis"
          },
          {
            "text": "후기 좋은 코스로만 다닌다",
            "value": "caution"
          },
          {
            "text": "동행자가 원하는 일정에 맞춘다",
            "value": "depend"
          }
        ]
      },
      {
        "text": "옷을 고를 때 나는?",
        "options": [
          {
            "text": "입어보고 느낌 오면 바로 산다",
            "value": "intuition"
          },
          {
            "text": "코디를 미리 머릿속으로 그려본다",
            "value": "analysis"
          },
          {
            "text": "무난하게 오래 입을 것 위주로 고른다",
            "value": "caution"
          },
          {
            "text": "다른 사람 의견을 들어보고 정한다",
            "value": "depend"
          }
        ]
      },
      {
        "text": "결정을 내린 후 나는?",
        "options": [
          {
            "text": "웬만하면 잘 안 돌아본다",
            "value": "intuition"
          },
          {
            "text": "결과를 따져보고 다음에 반영한다",
            "value": "analysis"
          },
          {
            "text": "혹시 더 나은 선택이 있었는지 계속 생각한다",
            "value": "caution"
          },
          {
            "text": "주변 반응을 보고 안심하거나 불안해한다",
            "value": "depend"
          }
        ]
      },
      {
        "text": "갑자기 계획이 틀어지면 나는?",
        "options": [
          {
            "text": "그때그때 새로 정하면 되지!",
            "value": "intuition"
          },
          {
            "text": "대안을 빠르게 다시 계산한다",
            "value": "analysis"
          },
          {
            "text": "일단 멈추고 신중하게 재검토한다",
            "value": "caution"
          },
          {
            "text": "같이 있는 사람과 상의해서 정한다",
            "value": "depend"
          }
        ]
      }
    ],
    "categories": {
      "intuition": {
        "title": "직감형 – 순간의 촉을 믿는 사람",
        "emoji": "⚡",
        "desc": "당신은 복잡하게 재기보다 마음이 이끄는 대로 빠르게 결정하는 편이에요. 그 순발력 덕분에 기회를 놓치지 않고 스트레스도 덜 받죠. 가끔은 중요한 선택 앞에서 한 박자 쉬며 정보를 점검해보는 것도 도움이 될 거예요."
      },
      "analysis": {
        "title": "분석형 – 근거로 판단하는 전략가",
        "emoji": "📊",
        "desc": "당신은 감보다 데이터와 논리를 믿고 차근차근 비교한 뒤 결정하는 사람이에요. 덕분에 후회 없는 선택을 할 확률이 높고 주변에서도 신뢰를 받아요. 다만 너무 오래 재다가 타이밍을 놓치지 않도록 스스로 마감 시간을 정해보세요."
      },
      "caution": {
        "title": "신중형 – 돌다리도 두드리는 사람",
        "emoji": "🐢",
        "desc": "당신은 실수를 줄이기 위해 충분히 고민하고 안전한 선택을 선호하는 편이에요. 그 신중함 덕분에 큰 위험은 잘 피해가지만, 고민이 길어지면 오히려 지치기 쉬워요. 결정에 '마감 시한'을 정해두면 한결 가벼워질 거예요."
      },
      "depend": {
        "title": "의존형 – 함께 결정하는 조율자",
        "emoji": "🤝",
        "desc": "당신은 주변 사람의 의견을 소중히 여기고 함께 결정할 때 더 확신을 갖는 편이에요. 그 덕분에 관계 속에서 균형 잡힌 선택을 잘 해내죠. 가끔은 온전히 내 마음의 소리에 귀 기울여 스스로 결정해보는 연습도 해보세요."
      }
    }
  },
  {
    "id": "interior",
    "tag": "라이프",
    "title": "나의 인테리어 취향 테스트",
    "emoji": "🛋️",
    "tagline": "내 방을 보면 알 수 있는 진짜 나의 취향은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새 집으로 이사한다면 가장 먼저 사고 싶은 가구는?",
        "options": [
          {
            "text": "깔끔한 화이트 소파",
            "value": "minimal"
          },
          {
            "text": "튼튼한 원목 테이블",
            "value": "natural"
          },
          {
            "text": "세월이 느껴지는 앤틱 서랍장",
            "value": "vintage"
          },
          {
            "text": "폭신한 러그와 쿠션",
            "value": "cozy"
          }
        ]
      },
      {
        "text": "방을 꾸밀 때 가장 중요하게 생각하는 것은?",
        "options": [
          {
            "text": "불필요한 물건은 최소화",
            "value": "minimal"
          },
          {
            "text": "자연 소재가 주는 편안함",
            "value": "natural"
          },
          {
            "text": "나만의 개성과 스토리",
            "value": "vintage"
          },
          {
            "text": "아늑하고 따뜻한 분위기",
            "value": "cozy"
          }
        ]
      },
      {
        "text": "좋아하는 색감 조합은?",
        "options": [
          {
            "text": "화이트와 그레이",
            "value": "minimal"
          },
          {
            "text": "베이지와 우드톤",
            "value": "natural"
          },
          {
            "text": "짙은 브라운과 골드",
            "value": "vintage"
          },
          {
            "text": "파스텔톤과 웜톤 조명",
            "value": "cozy"
          }
        ]
      },
      {
        "text": "인테리어 소품을 고를 때 나는?",
        "options": [
          {
            "text": "있는 듯 없는 듯 심플한 디자인을 고른다",
            "value": "minimal"
          },
          {
            "text": "식물이나 라탄 소재 소품을 고른다",
            "value": "natural"
          },
          {
            "text": "벼룩시장에서 오래된 물건을 찾는다",
            "value": "vintage"
          },
          {
            "text": "캔들이나 담요 같은 감성 소품을 고른다",
            "value": "cozy"
          }
        ]
      },
      {
        "text": "조명을 고를 때 나는?",
        "options": [
          {
            "text": "매립등처럼 깔끔한 조명을 선호한다",
            "value": "minimal"
          },
          {
            "text": "은은한 우드 스탠드 조명을 선호한다",
            "value": "natural"
          },
          {
            "text": "클래식한 샹들리에 느낌을 선호한다",
            "value": "vintage"
          },
          {
            "text": "노란빛 무드등을 여러 개 켜둔다",
            "value": "cozy"
          }
        ]
      },
      {
        "text": "SNS에서 저장해두는 인테리어 사진은?",
        "options": [
          {
            "text": "군더더기 없는 화이트 톤의 집",
            "value": "minimal"
          },
          {
            "text": "초록 식물이 가득한 집",
            "value": "natural"
          },
          {
            "text": "유럽 감성이 느껴지는 빈티지 룸",
            "value": "vintage"
          },
          {
            "text": "이불 속처럼 포근한 침실",
            "value": "cozy"
          }
        ]
      },
      {
        "text": "손님이 온다면 가장 자신 있게 보여주고 싶은 공간은?",
        "options": [
          {
            "text": "정돈된 미니멀 거실",
            "value": "minimal"
          },
          {
            "text": "식물로 꾸민 베란다",
            "value": "natural"
          },
          {
            "text": "소장품이 진열된 책장",
            "value": "vintage"
          },
          {
            "text": "폭신한 침대와 조명이 있는 방",
            "value": "cozy"
          }
        ]
      },
      {
        "text": "이상적인 주말 집콕 분위기는?",
        "options": [
          {
            "text": "깔끔하게 정리하고 여유롭게 보내기",
            "value": "minimal"
          },
          {
            "text": "창문 열고 식물 돌보며 바람 쐬기",
            "value": "natural"
          },
          {
            "text": "좋아하는 LP나 오래된 책 읽기",
            "value": "vintage"
          },
          {
            "text": "이불 덮고 영화 보며 뒹굴기",
            "value": "cozy"
          }
        ]
      }
    ],
    "categories": {
      "minimal": {
        "title": "미니멀 심플형 – 군더더기 없는 공간",
        "emoji": "🤍",
        "desc": "불필요한 것은 덜어내고 꼭 필요한 것만 남기는 당신은 깔끔하고 정돈된 공간에서 안정감을 느껴요. 심플한 감각이 돋보이는 만큼, 가끔은 포인트가 되는 소품 하나로 공간에 온기를 더해보세요."
      },
      "natural": {
        "title": "내추럴 우드형 – 자연을 담은 공간",
        "emoji": "🌿",
        "desc": "식물과 원목처럼 자연스러운 소재를 곁에 둘 때 마음이 편안해지는 당신. 살아있는 느낌을 주는 공간을 만드는 감각이 뛰어나요. 가끔은 식물 돌보는 수고로움도 즐거움으로 받아들여보세요."
      },
      "vintage": {
        "title": "빈티지 앤틱형 – 이야기가 담긴 공간",
        "emoji": "🕰️",
        "desc": "시간이 쌓인 물건에서 특별한 매력을 발견하는 당신은 남다른 취향과 안목을 가졌어요. 나만의 개성이 담긴 공간을 만들 줄 알죠. 가끔은 새로운 스타일도 과감히 시도해보세요."
      },
      "cozy": {
        "title": "아늑한 무드형 – 포근함이 가득한 공간",
        "emoji": "🕯️",
        "desc": "따뜻한 조명과 포근한 패브릭으로 마음까지 편안해지는 공간을 만드는 당신. 집이 곧 힐링 공간이 되는 타입이에요. 가끔은 환기와 정리로 공간에 산뜻함도 더해보세요."
      }
    }
  },
  {
    "id": "plant",
    "tag": "라이프",
    "title": "나의 반려식물 집사 유형 테스트",
    "emoji": "🪴",
    "tagline": "당신은 어떤 스타일의 식물집사인가요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새 식물을 데려오기 전 나는?",
        "options": [
          {
            "text": "종류와 키우는 법을 꼼꼼히 검색한다",
            "value": "perfectionist"
          },
          {
            "text": "일단 예뻐 보이면 데려온다",
            "value": "emotional"
          },
          {
            "text": "정해둔 루틴에 맞춰 시기를 고른다",
            "value": "diligent"
          },
          {
            "text": "그냥 눈에 들어오면 산다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "물 주는 주기는?",
        "options": [
          {
            "text": "캘린더에 적어두고 꼭 지킨다",
            "value": "diligent"
          },
          {
            "text": "흙 상태를 보고 그때그때 준다",
            "value": "freestyle"
          },
          {
            "text": "혹시 과습될까 매번 검색해본다",
            "value": "perfectionist"
          },
          {
            "text": "기분 내킬 때 듬뿍 준다",
            "value": "emotional"
          }
        ]
      },
      {
        "text": "식물 잎이 조금 시들었을 때 나는?",
        "options": [
          {
            "text": "바로 원인을 찾아 조치한다",
            "value": "diligent"
          },
          {
            "text": "며칠 지켜보다 괜찮아지겠지 한다",
            "value": "freestyle"
          },
          {
            "text": "인터넷에 사진 올려 원인을 물어본다",
            "value": "perfectionist"
          },
          {
            "text": "괜히 마음이 짠해서 말을 걸어준다",
            "value": "emotional"
          }
        ]
      },
      {
        "text": "식물을 데려오는 곳은 주로?",
        "options": [
          {
            "text": "전문 식물샵에서 상담받고 고른다",
            "value": "perfectionist"
          },
          {
            "text": "꽃집을 지나다 마음에 들면 바로",
            "value": "emotional"
          },
          {
            "text": "관리하기 쉬운 걸로 화원에서 고른다",
            "value": "diligent"
          },
          {
            "text": "지인에게 나눔 받는 경우가 많다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "여행을 갈 때 식물은?",
        "options": [
          {
            "text": "자동 급수 장치까지 준비한다",
            "value": "perfectionist"
          },
          {
            "text": "이웃이나 가족에게 부탁해둔다",
            "value": "diligent"
          },
          {
            "text": "며칠쯤이야 괜찮겠지 한다",
            "value": "freestyle"
          },
          {
            "text": "다녀와서 반갑게 인사부터 건넨다",
            "value": "emotional"
          }
        ]
      },
      {
        "text": "식물에게 이름을 붙이는 편인가요?",
        "options": [
          {
            "text": "이름도 짓고 말도 자주 건다",
            "value": "emotional"
          },
          {
            "text": "특별히 이름은 안 짓는다",
            "value": "freestyle"
          },
          {
            "text": "종류와 구입일을 기록해둔다",
            "value": "diligent"
          },
          {
            "text": "성장 일지를 앱으로 관리한다",
            "value": "perfectionist"
          }
        ]
      },
      {
        "text": "분갈이를 해야 할 타이밍이 되면?",
        "options": [
          {
            "text": "시기와 화분 크기를 계산해 진행한다",
            "value": "perfectionist"
          },
          {
            "text": "필요하다 싶으면 바로 해준다",
            "value": "diligent"
          },
          {
            "text": "미루다가 뿌리가 꽉 차서야 한다",
            "value": "freestyle"
          },
          {
            "text": "예쁜 새 화분 고르는 게 더 설렌다",
            "value": "emotional"
          }
        ]
      },
      {
        "text": "집에 있는 식물이 잘 자랐을 때 드는 생각은?",
        "options": [
          {
            "text": "역시 계획대로 관리한 보람이 있다",
            "value": "diligent"
          },
          {
            "text": "얘도 다 지 알아서 크는구나",
            "value": "freestyle"
          },
          {
            "text": "혹시 더 좋은 환경은 없을까 고민한다",
            "value": "perfectionist"
          },
          {
            "text": "너무 뿌듯해서 사진을 백 장 찍는다",
            "value": "emotional"
          }
        ]
      }
    ],
    "categories": {
      "diligent": {
        "title": "성실한 정원사형",
        "emoji": "🌱",
        "desc": "정해진 루틴과 꾸준한 관심으로 식물을 알뜰하게 돌보는 당신은 타고난 성실한 정원사예요. 덕분에 집안의 초록이들이 건강하고 안정적으로 자라나죠. 가끔은 계획을 잠시 내려놓고 식물이 자라는 모습 자체를 여유롭게 즐겨보는 것도 좋아요."
      },
      "freestyle": {
        "title": "자유방임 힐링형",
        "emoji": "🍃",
        "desc": "느긋하고 여유로운 마음으로 식물을 대하는 당신은 스트레스 없이 초록이와 함께하는 편안한 집사예요. 자연스러운 리듬을 믿는 태도 덕분에 식물도 사람도 편안하죠. 가끔은 물 주는 날 정도는 살짝 체크해두면 더 튼튼하게 키울 수 있을 거예요."
      },
      "perfectionist": {
        "title": "꼼꼼한 연구형 집사",
        "emoji": "🔍",
        "desc": "식물 하나하나의 특성을 꼼꼼히 공부하고 세심하게 챙기는 당신은 믿음직한 연구형 집사예요. 덕분에 웬만한 문제는 미리 예방하고 빠르게 해결하죠. 가끔은 너무 완벽하게 하려는 마음을 내려놓고 작은 실수도 괜찮다고 여겨보세요."
      },
      "emotional": {
        "title": "감성 충만 애정형",
        "emoji": "💚",
        "desc": "식물 하나하나에 이름을 붙이고 마음을 나누는 당신은 애정이 가득한 감성 집사예요. 진심 어린 관심 덕분에 식물도 당신의 온기를 느끼고 잘 자라날 거예요. 가끔은 감정만큼이나 실용적인 관리 팁도 함께 챙겨보면 더 좋겠어요."
      }
    }
  },
  {
    "id": "moneytype",
    "tag": "소비심리",
    "title": "나의 소비 스타일 테스트",
    "emoji": "💸",
    "tagline": "돈을 쓸 때 진짜 내 마음은 어떤 모습일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "예산을 항목별로 나눠서 정리한다",
            "value": "planner"
          },
          {
            "text": "그동안 참았던 걸 바로 결제한다",
            "value": "flex"
          },
          {
            "text": "힘들었던 나에게 작은 선물부터 산다",
            "value": "emotional"
          },
          {
            "text": "가격 비교부터 하고 필요한 걸 산다",
            "value": "value"
          }
        ]
      },
      {
        "text": "쇼핑몰에서 마음에 드는 옷을 발견하면?",
        "options": [
          {
            "text": "예산 안에 들어오는지부터 계산한다",
            "value": "planner"
          },
          {
            "text": "입어보고 마음에 들면 바로 결제한다",
            "value": "flex"
          },
          {
            "text": "오늘 기분이 안 좋아서 위안 삼아 산다",
            "value": "emotional"
          },
          {
            "text": "비슷한 다른 상품과 가격을 비교해본다",
            "value": "value"
          }
        ]
      },
      {
        "text": "갖고 싶은 물건이 예산을 초과하면?",
        "options": [
          {
            "text": "다음 달 예산에 반영해서 계획적으로 모은다",
            "value": "planner"
          },
          {
            "text": "할부나 카드로 일단 지르고 본다",
            "value": "flex"
          },
          {
            "text": "기분 전환이 필요하니 그냥 산다",
            "value": "emotional"
          },
          {
            "text": "세일 기간이나 중고를 기다린다",
            "value": "value"
          }
        ]
      },
      {
        "text": "친구가 새로 산 물건을 자랑하면?",
        "options": [
          {
            "text": "나도 예산에 여유가 생기면 사야지 계획한다",
            "value": "planner"
          },
          {
            "text": "나도 질 수 없다는 생각에 바로 검색해본다",
            "value": "flex"
          },
          {
            "text": "괜히 기분이 처져서 나도 뭔가 사고 싶어진다",
            "value": "emotional"
          },
          {
            "text": "정말 필요한 물건인지부터 따져본다",
            "value": "value"
          }
        ]
      },
      {
        "text": "스트레스 받는 날엔?",
        "options": [
          {
            "text": "미리 정해둔 취미 예산 안에서 해소한다",
            "value": "planner"
          },
          {
            "text": "오늘만큼은 나를 위해 크게 쓴다",
            "value": "flex"
          },
          {
            "text": "장바구니에 담아둔 걸 결제하며 기분을 푼다",
            "value": "emotional"
          },
          {
            "text": "돈 쓰는 것보다 다른 방법으로 푼다",
            "value": "value"
          }
        ]
      },
      {
        "text": "기념일(생일, 승진 등) 선물이나 나를 위한 소비는?",
        "options": [
          {
            "text": "미리 예산을 정해두고 그 안에서 고른다",
            "value": "planner"
          },
          {
            "text": "평소 갖고 싶었던 걸 과감하게 지른다",
            "value": "flex"
          },
          {
            "text": "그날 기분에 따라 즉흥적으로 정한다",
            "value": "emotional"
          },
          {
            "text": "가성비 좋은 걸로 알차게 준비한다",
            "value": "value"
          }
        ]
      },
      {
        "text": "온라인 쇼핑 장바구니 속 물건들은?",
        "options": [
          {
            "text": "예산에 맞춰 필요한 순서대로 결제한다",
            "value": "planner"
          },
          {
            "text": "마음에 드는 건 다 결제 버튼을 누른다",
            "value": "flex"
          },
          {
            "text": "기분 따라 담았다 뺐다를 반복한다",
            "value": "emotional"
          },
          {
            "text": "할인 알림이 뜰 때까지 기다린다",
            "value": "value"
          }
        ]
      },
      {
        "text": "소비를 마치고 나서 드는 생각은?",
        "options": [
          {
            "text": "계획대로 썼다는 뿌듯함이 든다",
            "value": "planner"
          },
          {
            "text": "그 순간 만족했으니 후회는 없다",
            "value": "flex"
          },
          {
            "text": "살 때는 행복한데 나중에 후회가 밀려올 때도 있다",
            "value": "emotional"
          },
          {
            "text": "잘 비교해서 알뜰하게 샀다는 만족감이 든다",
            "value": "value"
          }
        ]
      }
    ],
    "categories": {
      "planner": {
        "title": "계획형 소비자 – 예산의 달인",
        "emoji": "📊",
        "desc": "당신은 돈을 쓰기 전에 항상 계획부터 세우는 사람이에요. 예산 안에서 움직이니 통장 잔고에 크게 놀랄 일이 없고, 주변에서도 '돈 관리 잘한다'는 말을 자주 듣죠. 다만 너무 계획에만 갇히면 가끔 찾아오는 소소한 즐거움을 놓칠 수 있으니, 한 달에 한 번쯤은 예산 밖의 작은 사치도 스스로에게 허락해보세요."
      },
      "flex": {
        "title": "플렉스형 소비자 – 지를 땐 화끈하게",
        "emoji": "💳",
        "desc": "당신은 마음에 드는 게 있으면 망설이지 않고 지르는 사람이에요. 하고 싶은 걸 미루지 않고 스스로에게 아낌없이 투자할 줄 아는 자신감이 매력이죠. 다만 순간의 만족이 나중에 카드값 걱정으로 돌아올 수 있으니, 지르기 전에 딱 하루만 담아두는 습관을 들여보세요."
      },
      "emotional": {
        "title": "감성형 소비자 – 마음이 이끄는 대로",
        "emoji": "🛍️",
        "desc": "당신에게 쇼핑은 물건을 사는 것 이상으로 기분을 다스리는 방법이에요. 스트레스받을 때 작은 소비로 마음을 다독일 줄 아는 섬세한 사람이지만, 감정이 가라앉고 나면 '이걸 왜 샀지' 싶은 순간도 종종 찾아와요. 결제 버튼을 누르기 전에 잠깐 심호흡을 하고, 지금 필요한 게 물건인지 위로인지 한 번만 더 물어보세요."
      },
      "value": {
        "title": "실속형 소비자 – 알뜰한 협상가",
        "emoji": "🧮",
        "desc": "당신은 같은 돈으로도 최대한 알차게 쓰는 방법을 아는 사람이에요. 비교하고 따져보는 습관 덕분에 후회 없는 소비를 하는 편이라 주변에서 쇼핑 조언을 구하러 올 때도 많죠. 다만 아끼는 데만 집중하다 가끔은 스스로에게 인색해질 수 있으니, 정말 원하는 것 앞에서는 가격표 대신 마음의 만족도를 먼저 살펴보세요."
      }
    },
    "intro": "월급날부터 쇼핑 장바구니까지, 돈 쓰는 습관에는 나도 몰랐던 마음이 숨어있어요. 8가지 질문으로 나의 소비 스타일을 알아보세요.",
    "insight": "소비 스타일에는 정답이 없지만, 내 패턴을 알면 돈과 더 건강한 관계를 맺을 수 있어요. 계획형이라면 가끔의 일탈을, 플렉스형이라면 하루의 여유를, 감성형이라면 잠깐의 심호흡을, 실속형이라면 스스로에 대한 투자를 잊지 마세요."
  },
  {
    "id": "spending",
    "tag": "소비심리",
    "title": "나의 소비 습관 테스트",
    "emoji": "💳",
    "tagline": "돈을 쓰는 방식에서 드러나는 진짜 나의 성향은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "갖고 싶었던 걸 바로 지른다",
            "value": "flex"
          },
          {
            "text": "저축할 돈을 먼저 떼어 놓는다",
            "value": "saver"
          },
          {
            "text": "예산을 세워 쓸 곳을 정리한다",
            "value": "planner"
          },
          {
            "text": "일단 두고 그때그때 쓴다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "쇼핑몰 장바구니에 물건을 담는 기준은?",
        "options": [
          {
            "text": "남들 눈에 좋아 보이는 것",
            "value": "flex"
          },
          {
            "text": "할인하거나 꼭 필요한 것",
            "value": "saver"
          },
          {
            "text": "미리 찾아보고 비교한 것",
            "value": "planner"
          },
          {
            "text": "그 순간 마음에 든 것",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "친구들과의 모임에서 밥값을 낼 때 나는?",
        "options": [
          {
            "text": "기분 좋게 먼저 쏜다",
            "value": "flex"
          },
          {
            "text": "더치페이로 깔끔하게 나눈다",
            "value": "saver"
          },
          {
            "text": "다음엔 누가 낼지 미리 계산한다",
            "value": "planner"
          },
          {
            "text": "그날 분위기 따라 그냥 낸다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "가계부나 소비 내역을 확인하는 빈도는?",
        "options": [
          {
            "text": "거의 안 본다, 쓰고 싶을 때 쓴다",
            "value": "flex"
          },
          {
            "text": "하루도 빠짐없이 꼼꼼히 체크한다",
            "value": "saver"
          },
          {
            "text": "월 단위로 계획과 비교해본다",
            "value": "planner"
          },
          {
            "text": "생각날 때만 가끔 들여다본다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "큰맘 먹고 사고 싶은 물건이 생기면?",
        "options": [
          {
            "text": "고민 없이 바로 결제한다",
            "value": "flex"
          },
          {
            "text": "정말 필요한지 몇 번이나 되묻는다",
            "value": "saver"
          },
          {
            "text": "리뷰와 가격을 비교하며 적당한 시점을 기다린다",
            "value": "planner"
          },
          {
            "text": "눈에 들어온 그날 바로 지른다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "세일이나 할인 소식을 보면?",
        "options": [
          {
            "text": "평소 안 사던 것도 끌린다",
            "value": "flex"
          },
          {
            "text": "필요했던 걸 싸게 살 기회다",
            "value": "saver"
          },
          {
            "text": "장바구니 리스트와 비교해본다",
            "value": "planner"
          },
          {
            "text": "일단 구경하다 충동적으로 담는다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "여행이나 특별한 날을 준비할 때 지출 방식은?",
        "options": [
          {
            "text": "이번만큼은 아낌없이 쓴다",
            "value": "flex"
          },
          {
            "text": "최대한 저렴하게 다닐 방법을 찾는다",
            "value": "saver"
          },
          {
            "text": "예산을 미리 짜고 그 안에서 쓴다",
            "value": "planner"
          },
          {
            "text": "그날 기분 따라 즉흥적으로 쓴다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "통장 잔고를 보고 드는 생각은?",
        "options": [
          {
            "text": "다시 벌면 되니 크게 신경 안 쓴다",
            "value": "flex"
          },
          {
            "text": "숫자가 쌓이는 걸 볼 때 뿌듯하다",
            "value": "saver"
          },
          {
            "text": "계획한 만큼 남았는지부터 확인한다",
            "value": "planner"
          },
          {
            "text": "생각보다 줄어 있어 깜짝 놀란다",
            "value": "impulse"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금을 위해 쓰는 사람",
        "emoji": "💸",
        "desc": "당신은 돈을 쌓아두기보다 원하는 순간에 과감하게 쓰는 사람이에요. 그만큼 하고 싶은 걸 미루지 않고 지금의 행복을 챙기는 힘이 있죠. 다만 통장을 스치는 돈이 많아질 수 있으니, 한 달에 한 번쯤은 지출 내역을 가볍게 훑어보는 습관을 들여보세요."
      },
      "saver": {
        "title": "알짜 저축형 – 모으는 게 재미있는 사람",
        "emoji": "🐷",
        "desc": "당신은 작은 지출도 신중하게 따지며 꾸준히 모아가는 사람이에요. 통장에 숫자가 쌓이는 걸 보는 게 큰 즐거움이라 미래에 대한 안정감이 든든하죠. 다만 너무 아끼기만 하면 지칠 수 있으니, 가끔은 스스로를 위한 작은 소비도 허락해보세요."
      },
      "planner": {
        "title": "계획 소비형 – 비교하고 따져보는 사람",
        "emoji": "📊",
        "desc": "당신은 예산을 세우고 그 안에서 합리적으로 쓰는 걸 좋아하는 사람이에요. 충동적으로 돈을 쓰는 일이 적어 돈 관리에 있어서는 믿음직한 편이죠. 다만 비교하고 따지는 데 시간을 너무 많이 쓰고 있다면, 가끔은 직감을 믿고 빠르게 결정해보는 것도 괜찮아요."
      },
      "impulse": {
        "title": "즉흥 소비형 – 기분 따라 움직이는 사람",
        "emoji": "🎈",
        "desc": "당신은 그 순간의 감정과 분위기에 솔직하게 반응하며 소비하는 사람이에요. 망설임 없이 마음이 가는 대로 행동하는 자유로움이 매력이죠. 다만 나중에 지출을 보고 놀라는 일이 잦다면, 결제 전에 딱 10분만 기다려보는 나만의 규칙을 만들어보세요."
      }
    },
    "intro": "같은 돈도 사람마다 쓰는 방식은 다 다르죠. 8가지 질문으로 나의 소비 성향이 어떤 유형에 가까운지 확인해보세요.",
    "insight": "소비 습관에는 정답이 없어요. 다만 내 유형을 알아두면 과소비나 과한 절약으로 치닫기 전에 스스로 균형을 잡기가 훨씬 쉬워져요. 오늘의 결과를 보고 나에게 맞는 작은 습관 하나만 더해보세요."
  },
  {
    "id": "empathy",
    "tag": "공감력",
    "title": "나의 공감능력 테스트",
    "emoji": "💞",
    "tagline": "다른 사람의 마음을 얼마나 깊이 이해하고 공감할 수 있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "친구가 울면서 전화했을 때 나는?",
        "options": [
          {
            "text": "같이 눈물이 날 것 같다",
            "value": 1
          },
          {
            "text": "마음이 아파서 위로해준다",
            "value": 2
          },
          {
            "text": "차분히 상황을 들어본다",
            "value": 3
          },
          {
            "text": "빨리 해결 방법부터 찾는다",
            "value": 4
          }
        ]
      },
      {
        "text": "영화나 드라마를 볼 때 나는?",
        "options": [
          {
            "text": "주인공 감정에 완전히 몰입한다",
            "value": 1
          },
          {
            "text": "슬픈 장면에서 눈물이 날 때가 많다",
            "value": 2
          },
          {
            "text": "이야기 전개에 더 집중하는 편이다",
            "value": 3
          },
          {
            "text": "별다른 감정 동요 없이 본다",
            "value": 4
          }
        ]
      },
      {
        "text": "타인의 실수를 보면?",
        "options": [
          {
            "text": "그 사람 마음이 얼마나 불편할지 먼저 생각난다",
            "value": 1
          },
          {
            "text": "안쓰러운 마음이 든다",
            "value": 2
          },
          {
            "text": "왜 그랬는지 이유가 궁금하다",
            "value": 3
          },
          {
            "text": "내 일이 아니니 크게 신경 쓰지 않는다",
            "value": 4
          }
        ]
      },
      {
        "text": "낯선 사람이 길에서 넘어지는 걸 보면?",
        "options": [
          {
            "text": "바로 다가가서 괜찮은지 살핀다",
            "value": 1
          },
          {
            "text": "걱정되는 마음이 들지만 머뭇거린다",
            "value": 2
          },
          {
            "text": "누군가 도와주겠지 생각한다",
            "value": 3
          },
          {
            "text": "대수롭지 않게 지나간다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구와 의견이 다를 때 나는?",
        "options": [
          {
            "text": "상대 입장에서 왜 그렇게 생각하는지 먼저 이해하려 한다",
            "value": 1
          },
          {
            "text": "내 생각을 말하기 전에 상대 말을 끝까지 듣는다",
            "value": 2
          },
          {
            "text": "내 의견을 분명히 먼저 전달한다",
            "value": 3
          },
          {
            "text": "굳이 맞출 필요 없다고 생각한다",
            "value": 4
          }
        ]
      },
      {
        "text": "뉴스에서 안타까운 사연을 보면?",
        "options": [
          {
            "text": "마음이 쓰여서 하루 종일 생각난다",
            "value": 1
          },
          {
            "text": "잠깐이지만 마음이 무거워진다",
            "value": 2
          },
          {
            "text": "안타깝다고 느끼고 넘어간다",
            "value": 3
          },
          {
            "text": "나와 상관없는 일이라 금방 잊는다",
            "value": 4
          }
        ]
      },
      {
        "text": "상대방의 표정이나 말투가 평소와 다르면?",
        "options": [
          {
            "text": "바로 알아채고 무슨 일 있는지 물어본다",
            "value": 1
          },
          {
            "text": "신경 쓰이지만 먼저 묻지는 않는다",
            "value": 2
          },
          {
            "text": "시간이 지나면 자연히 알게 된다고 생각한다",
            "value": 3
          },
          {
            "text": "잘 눈치채지 못하는 편이다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가 나에게 고민을 털어놓을 때 나는?",
        "options": [
          {
            "text": "내 일처럼 느껴져서 같이 고민한다",
            "value": 1
          },
          {
            "text": "진지하게 들어주고 공감해준다",
            "value": 2
          },
          {
            "text": "들어주되 적당히 거리를 둔다",
            "value": 3
          },
          {
            "text": "빨리 끝내고 싶은 마음이 든다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "공감 만렙형 – 마음을 깊이 느끼는 사람",
        "emoji": "💞",
        "desc": "다른 사람의 감정을 내 일처럼 느끼는 섬세한 마음을 가졌어요. 주변 사람들이 기댈 수 있는 존재로 여겨지지만, 그만큼 타인의 감정에 쉽게 휩쓸려 지칠 수도 있어요. 공감하는 만큼 나를 위한 감정 충전 시간도 꼭 챙겨주세요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "따뜻한 균형형 – 공감과 거리의 균형을 아는 사람",
        "emoji": "🤝",
        "desc": "상대의 마음을 헤아리면서도 적당한 거리를 유지할 줄 아는 사람이에요. 감정에 휩쓸리지 않으면서도 따뜻하게 곁을 지켜줄 수 있어서 관계가 안정적으로 오래가는 편이에요. 가끔은 조금 더 깊이 마음을 표현해봐도 좋아요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "담백한 현실형 – 상황을 먼저 보는 사람",
        "emoji": "🧭",
        "desc": "감정보다 상황과 맥락을 먼저 살피는 침착한 사람이에요. 덕분에 흔들리지 않고 문제를 객관적으로 풀어낼 수 있지만, 상대는 가끔 위로보다 해결책이 먼저 나와 서운해할 수 있어요. 말보다 먼저 가만히 들어주는 연습을 해보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "쿨한 독립형 – 감정보다 사실에 집중하는 사람",
        "emoji": "🧊",
        "desc": "타인의 감정에 쉽게 휘둘리지 않는 단단한 사람이에요. 덕분에 위기 상황에서도 침착함을 유지할 수 있지만, 가까운 사람은 가끔 내 마음을 잘 모르는 것 같다고 느낄 수 있어요. 상대의 감정에 한 번 더 관심을 가져보는 것만으로도 관계가 더 깊어질 거예요."
      }
    ],
    "intro": "누군가의 마음을 읽어내는 능력은 사람마다 다르게 발달해요. 8가지 질문으로 내 공감력이 어느 정도인지 확인해보세요.",
    "insight": "공감력은 타고나는 것이 아니라 연습으로 더 깊어질 수 있는 능력이에요. 오늘 결과를 참고해서, 가까운 사람의 감정을 한 번 더 들여다보는 연습을 해보면 관계가 한층 편안해질 거예요."
  },
  {
    "id": "travelstyle",
    "tag": "여행",
    "title": "나의 여행 스타일 테스트",
    "emoji": "✈️",
    "tagline": "여행지에서 드러나는 진짜 내 모습은 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행 계획을 세울 때 나는?",
        "options": [
          {
            "text": "출발 전에 일정표를 꼼꼼하게 짜둔다",
            "value": "plan"
          },
          {
            "text": "숙소만 정하고 나머지는 그때그때 정한다",
            "value": "free"
          },
          {
            "text": "맛집과 호캉스 리스트부터 채운다",
            "value": "luxury"
          },
          {
            "text": "액티비티와 체험 프로그램부터 찾아본다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행지에 도착해서 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "미리 짜둔 동선대로 이동한다",
            "value": "plan"
          },
          {
            "text": "일단 동네를 정처 없이 걸어본다",
            "value": "free"
          },
          {
            "text": "숙소에 짐을 풀고 여유를 즐긴다",
            "value": "luxury"
          },
          {
            "text": "지도를 보며 모험할 코스를 찾는다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 중 예상치 못한 일이 생기면?",
        "options": [
          {
            "text": "대체 계획(플랜 B)을 바로 꺼낸다",
            "value": "plan"
          },
          {
            "text": "오히려 재미있는 변수라고 생각한다",
            "value": "free"
          },
          {
            "text": "불편하지 않게 조용히 해결한다",
            "value": "luxury"
          },
          {
            "text": "더 신나는 도전으로 받아들인다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 사진첩을 보면 가장 많이 찍힌 건?",
        "options": [
          {
            "text": "체크리스트처럼 남긴 관광지 인증샷",
            "value": "plan"
          },
          {
            "text": "우연히 마주친 골목과 사람들",
            "value": "free"
          },
          {
            "text": "예쁜 카페와 플레이팅 사진",
            "value": "luxury"
          },
          {
            "text": "액티비티 하는 역동적인 순간들",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "같이 가는 일행에게 자주 하는 말은?",
        "options": [
          {
            "text": "이거 다음엔 여기 가야 해, 시간 체크하자",
            "value": "plan"
          },
          {
            "text": "일단 가보고 정하자",
            "value": "free"
          },
          {
            "text": "오늘은 좀 쉬었다 가자",
            "value": "luxury"
          },
          {
            "text": "저거 한번 해보자!",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 예산을 쓰는 방식은?",
        "options": [
          {
            "text": "항목별로 미리 정해두고 그 안에서 쓴다",
            "value": "plan"
          },
          {
            "text": "크게 신경 안 쓰고 그때 기분대로 쓴다",
            "value": "free"
          },
          {
            "text": "숙소와 음식에 아낌없이 투자한다",
            "value": "luxury"
          },
          {
            "text": "체험·액티비티에 가장 많이 쓴다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행에서 돌아온 후 가장 뿌듯한 건?",
        "options": [
          {
            "text": "계획한 걸 다 해냈다는 성취감",
            "value": "plan"
          },
          {
            "text": "예상 못한 즐거운 추억이 많다는 것",
            "value": "free"
          },
          {
            "text": "푹 쉬고 재충전했다는 것",
            "value": "luxury"
          },
          {
            "text": "새로운 걸 도전해봤다는 것",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "이상적인 여행 메이트는?",
        "options": [
          {
            "text": "시간 약속을 잘 지키는 사람",
            "value": "plan"
          },
          {
            "text": "계획 없이도 잘 맞춰주는 사람",
            "value": "free"
          },
          {
            "text": "함께 여유를 즐길 줄 아는 사람",
            "value": "luxury"
          },
          {
            "text": "뭐든 같이 도전해줄 사람",
            "value": "adventure"
          }
        ]
      }
    ],
    "categories": {
      "plan": {
        "title": "계획형 – 완벽한 일정표 여행자",
        "emoji": "📝",
        "desc": "여행도 하나의 프로젝트처럼 꼼꼼히 준비하는 사람이에요. 덕분에 시간 낭비 없이 알찬 일정을 소화하고, 함께 가는 사람들도 든든하게 여행을 즐길 수 있어요. 다만 계획이 틀어졌을 때 너무 아쉬워하지 말고, 가끔은 일정표를 접어두고 즉흥적인 순간도 받아들여보세요."
      },
      "free": {
        "title": "즉흥형 – 발길 닿는 대로 여행자",
        "emoji": "🎈",
        "desc": "정해진 틀보다 그 순간의 기분과 우연을 즐길 줄 아는 사람이에요. 그래서 남들이 못 보는 숨은 장소나 뜻밖의 인연을 만나는 행운이 자주 따라와요. 다만 숙소나 교통편처럼 꼭 필요한 부분은 최소한만 미리 정해두면 여행이 훨씬 편해질 거예요."
      },
      "luxury": {
        "title": "힐링형 – 여유로운 럭셔리 여행자",
        "emoji": "🛏️",
        "desc": "바쁜 일상에서 벗어나 제대로 쉬는 법을 아는 사람이에요. 좋은 숙소와 맛있는 음식으로 스스로를 아낄 줄 알아서, 여행에서 돌아오면 확실히 재충전된 기분을 느껴요. 가끔은 계획 없이 동네를 걸어보는 것도 색다른 힐링이 될 수 있어요."
      },
      "adventure": {
        "title": "모험형 – 짜릿한 액티비티 여행자",
        "emoji": "🧭",
        "desc": "새로운 도전과 짜릿한 경험을 여행의 목적으로 삼는 사람이에요. 몸으로 부딪히며 얻는 생생한 추억 덕분에 여행 하나하나가 특별한 이야기가 돼요. 다만 가끔은 아무것도 안 하고 가만히 쉬는 시간도 일정에 넣어보세요."
      }
    },
    "intro": "짐을 싸는 순간부터 이미 여행은 시작돼요. 8가지 질문으로 여행지에서 드러나는 나의 진짜 스타일을 확인해보세요.",
    "insight": "여행 스타일은 함께 가는 사람과 비교해보면 더 재미있어요. 서로 다른 스타일이 만났을 때 어디서 부딪히고 어디서 잘 맞춰갈 수 있는지 미리 알아두면, 다음 여행이 훨씬 편해질 거예요."
  },
  {
    "id": "nunchi",
    "tag": "눈치",
    "title": "나의 눈치력 테스트",
    "emoji": "📡",
    "tagline": "그 상황, 너는 눈치챘어? 8가지 질문으로 알아보는 나의 눈치력",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "회의(수업) 중 갑자기 분위기가 싸늘해졌을 때 나는?",
        "options": [
          {
            "text": "바로 알아채고 자연스럽게 화제를 돌린다",
            "value": 1
          },
          {
            "text": "뭔가 이상한 건 알지만 가만히 있는다",
            "value": 2
          },
          {
            "text": "다들 조용해지고 나서야 뒤늦게 깨닫는다",
            "value": 3
          },
          {
            "text": "전혀 눈치채지 못하고 하던 얘기를 계속한다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구가 말끝을 흐리며 '아니 그냥... 됐어'라고 하면?",
        "options": [
          {
            "text": "서운한 게 있다는 걸 바로 알아챈다",
            "value": 1
          },
          {
            "text": "신경 쓰이지만 먼저 묻기는 망설여진다",
            "value": 2
          },
          {
            "text": "진짜 괜찮은 줄 알고 그냥 넘어간다",
            "value": 3
          },
          {
            "text": "무슨 말인지도 모르고 화제를 바꾼다",
            "value": 4
          }
        ]
      },
      {
        "text": "모임에서 한 사람이 분위기와 상관없이 혼자 계속 말할 때?",
        "options": [
          {
            "text": "자연스럽게 다른 주제나 사람에게 대화를 넘긴다",
            "value": 1
          },
          {
            "text": "슬슬 지루해지는 걸 느끼지만 그냥 듣는다",
            "value": 2
          },
          {
            "text": "다른 사람들 표정이 굳은 뒤에야 알아챈다",
            "value": 3
          },
          {
            "text": "전혀 못 느끼고 계속 맞장구친다",
            "value": 4
          }
        ]
      },
      {
        "text": "상사(선배)가 평소와 다르게 말이 없고 표정이 굳어 있으면?",
        "options": [
          {
            "text": "바로 눈치채고 조심스럽게 행동한다",
            "value": 1
          },
          {
            "text": "뭔가 있나 싶지만 평소처럼 행동한다",
            "value": 2
          },
          {
            "text": "나중에 다른 사람이 알려줘서야 안다",
            "value": 3
          },
          {
            "text": "전혀 눈치채지 못한다",
            "value": 4
          }
        ]
      },
      {
        "text": "단체 채팅방에서 내 메시지에만 한참 반응이 없을 때?",
        "options": [
          {
            "text": "타이밍이 안 좋았나보다 하고 자연스럽게 넘긴다",
            "value": 1
          },
          {
            "text": "괜히 신경 쓰여서 한 번 더 들여다본다",
            "value": 2
          },
          {
            "text": "왜 답이 없지 싶어 계속 생각난다",
            "value": 3
          },
          {
            "text": "신경도 안 쓰고 계속 메시지를 보낸다",
            "value": 4
          }
        ]
      },
      {
        "text": "식당 직원이 바빠 보이는데 주문한 음식이 늦게 나올 때?",
        "options": [
          {
            "text": "바쁜 상황을 알아채고 느긋하게 기다린다",
            "value": 1
          },
          {
            "text": "신경은 쓰이지만 별다른 행동은 안 한다",
            "value": 2
          },
          {
            "text": "그냥 많이 늦는다고만 생각한다",
            "value": 3
          },
          {
            "text": "상황은 신경 쓰지 않고 빨리 달라고 재촉한다",
            "value": 4
          }
        ]
      },
      {
        "text": "연인(친구)의 대답이 평소보다 짧고 톤이 가라앉아 있으면?",
        "options": [
          {
            "text": "바로 무슨 일 있냐고 물어본다",
            "value": 1
          },
          {
            "text": "신경 쓰이지만 먼저 말 걸진 않는다",
            "value": 2
          },
          {
            "text": "시간이 좀 지나서야 이상하다고 느낀다",
            "value": 3
          },
          {
            "text": "평소와 다르다는 걸 전혀 못 느낀다",
            "value": 4
          }
        ]
      },
      {
        "text": "내가 한 말에 상대방 표정이 살짝 굳었을 때?",
        "options": [
          {
            "text": "바로 알아채고 다음 말을 조심스럽게 고른다",
            "value": 1
          },
          {
            "text": "뭔가 이상함을 느끼지만 그냥 넘어간다",
            "value": 2
          },
          {
            "text": "한참 지나서야 '아까 그 말 때문인가' 싶다",
            "value": 3
          },
          {
            "text": "전혀 눈치채지 못하고 계속 같은 식으로 말한다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "눈치 만렙 – 분위기 읽기의 고수",
        "emoji": "📡",
        "desc": "당신은 미세한 표정 변화나 말투만으로도 상황을 바로 읽어내는 사람이에요. 그 덕분에 주변 사람들은 당신과 있으면 편안하다고 느끼고, 갈등이 커지기 전에 먼저 분위기를 풀어주는 역할을 하죠. 다만 늘 남을 살피느라 정작 내 감정은 뒤로 미루기 쉬우니, 가끔은 내 기분부터 먼저 들여다보는 시간도 챙겨보세요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "센스 있는 관찰자형 – 알아채는 눈치파",
        "emoji": "👀",
        "desc": "분위기나 신호를 꽤 잘 알아채는 편이지만, 알아챈 걸 바로 행동으로 옮기기보다 한 박자 쉬었다 움직이는 타입이에요. 신중한 성격 덕분에 실수는 적지만, 망설이는 사이에 타이밍을 놓칠 때도 있어요. 눈치챈 순간 떠오른 첫 느낌을 조금 더 믿고 바로 움직여보세요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "마이페이스형 – 내 할 일에 집중하는 사람",
        "emoji": "🌳",
        "desc": "주변 분위기에 쉽게 휘둘리지 않고 자기 할 일과 리듬에 집중하는 사람이에요. 덕분에 눈치 보느라 지치는 일은 적지만, 가끔은 상대가 보내는 작은 신호를 놓쳐 오해가 생기기도 해요. 대화할 때 상대방의 표정이나 말투를 한 번 더 살펴보는 습관을 들이면 관계가 한결 편해질 거예요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "해맑음 그 자체 – 눈치보다 솔직함이 매력",
        "emoji": "🌞",
        "desc": "복잡한 눈치싸움보다 눈앞의 대화와 순간에 솔직하게 집중하는 사람이에요. 꾸밈없고 편견 없는 태도 덕분에 사람들이 당신 앞에서는 긴장을 풀고 편하게 대하죠. 다만 가끔은 상대의 표정이 평소와 다르진 않은지 한 번 더 살펴보는 여유를 가져보면 더 좋은 관계를 만들 수 있어요."
      }
    ],
    "intro": "눈치가 빠르다는 건 타고난 감각일까요, 경험에서 쌓이는 능력일까요? 8가지 상황으로 지금 나의 눈치력을 점검해보세요.",
    "insight": "눈치가 빠른 사람도 가끔은 남 눈치 그만 보고 쉬어가는 연습이 필요하고, 눈치가 느긋한 사람도 작은 신호 하나만 더 챙기면 관계가 훨씬 편해질 수 있어요. 오늘 하루는 대화 상대의 표정과 말투를 한 번 더 살펴보는 연습을 해보는 것도 좋아요."
  },
  {
    "id": "boundary",
    "tag": "관계",
    "title": "나의 '선 긋기' 유형 테스트",
    "emoji": "🚧",
    "tagline": "인간관계에서 나는 선을 얼마나 잘 긋는 편일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구가 부담스러운 부탁을 해올 때 나는?",
        "options": [
          {
            "text": "단호하게 어렵다고 말한다",
            "value": "firm"
          },
          {
            "text": "미안해하며 조심스럽게 거절한다",
            "value": "polite"
          },
          {
            "text": "불편해도 일단 들어준다",
            "value": "open"
          },
          {
            "text": "아예 연락을 피해버린다",
            "value": "wall"
          }
        ]
      },
      {
        "text": "누군가 내 시간이나 공간을 침범하는 것 같으면?",
        "options": [
          {
            "text": "바로 선을 긋고 이야기한다",
            "value": "firm"
          },
          {
            "text": "속으로만 불편해하고 티는 안 낸다",
            "value": "polite"
          },
          {
            "text": "그냥 참고 넘어간다",
            "value": "open"
          },
          {
            "text": "그 사람과 거리를 둬버린다",
            "value": "wall"
          }
        ]
      },
      {
        "text": "회사나 모임에서 내 몫이 아닌 일이 자꾸 넘어오면?",
        "options": [
          {
            "text": "\"이건 제 일이 아니에요\"라고 분명히 말한다",
            "value": "firm"
          },
          {
            "text": "눈치를 보다 결국 떠안는다",
            "value": "polite"
          },
          {
            "text": "거부감 없이 그냥 해준다",
            "value": "open"
          },
          {
            "text": "다음부터 그 사람 부탁은 못 들은 척한다",
            "value": "wall"
          }
        ]
      },
      {
        "text": "가까운 사람이 나의 사생활을 캐물을 때?",
        "options": [
          {
            "text": "\"그건 말하고 싶지 않아\"라고 솔직히 말한다",
            "value": "firm"
          },
          {
            "text": "둘러대며 슬쩍 대답을 피한다",
            "value": "polite"
          },
          {
            "text": "숨기는 것 없이 다 이야기해준다",
            "value": "open"
          },
          {
            "text": "그 질문 자체에 입을 닫아버린다",
            "value": "wall"
          }
        ]
      },
      {
        "text": "원하지 않는 역할(총무, 발표 등)을 맡게 될 분위기면?",
        "options": [
          {
            "text": "미리 못한다고 선을 그어둔다",
            "value": "firm"
          },
          {
            "text": "분위기상 떠밀려 맡게 된다",
            "value": "polite"
          },
          {
            "text": "필요하면 내가 먼저 자원한다",
            "value": "open"
          },
          {
            "text": "그런 자리는 애초에 가지 않는다",
            "value": "wall"
          }
        ]
      },
      {
        "text": "내가 정한 원칙(예: 늦은 연락 안 받기)을 누가 자꾸 어기면?",
        "options": [
          {
            "text": "원칙을 다시 분명히 설명하고 지킨다",
            "value": "firm"
          },
          {
            "text": "한 번은 그냥 넘어가 준다",
            "value": "polite"
          },
          {
            "text": "상황을 보고 유연하게 맞춰준다",
            "value": "open"
          },
          {
            "text": "그 사람과는 조용히 선을 그어버린다",
            "value": "wall"
          }
        ]
      },
      {
        "text": "친한 사람이 선을 넘는 장난이나 말을 할 때?",
        "options": [
          {
            "text": "그 자리에서 바로 기분을 말한다",
            "value": "firm"
          },
          {
            "text": "웃어넘기지만 속으로는 상한다",
            "value": "polite"
          },
          {
            "text": "별일 아니라며 넘긴다",
            "value": "open"
          },
          {
            "text": "이후로 그 사람을 조금씩 멀리한다",
            "value": "wall"
          }
        ]
      },
      {
        "text": "나에게 건강한 관계를 위해 가장 중요한 것은?",
        "options": [
          {
            "text": "서로 지킬 선을 분명히 하는 것",
            "value": "firm"
          },
          {
            "text": "상대가 서운하지 않게 맞춰주는 것",
            "value": "polite"
          },
          {
            "text": "마음을 열고 넓게 품어주는 것",
            "value": "open"
          },
          {
            "text": "애초에 너무 깊이 얽히지 않는 것",
            "value": "wall"
          }
        ]
      }
    ],
    "categories": {
      "firm": {
        "title": "단단한 선긋기형",
        "emoji": "🧭",
        "desc": "나에게 편안한 것과 불편한 것을 스스로 잘 알고, 필요할 땐 솔직하게 표현할 수 있는 사람이에요. 그 덕분에 관계에서 쉽게 지치지 않고 나를 잘 지켜내는 편이죠. 가끔은 상대의 상황도 한 번 더 헤아려주는 유연함을 더하면, 관계가 한층 편안해질 거예요."
      },
      "polite": {
        "title": "조심스러운 선긋기형",
        "emoji": "🫣",
        "desc": "상대를 배려하는 마음이 커서 거절이 쉽지 않지만, 마음속에는 분명한 자신의 기준을 가지고 있는 사람이에요. 그 배려심 덕분에 주변 사람들이 나와 있을 때 편안함을 느껴요. 서운한 마음을 조금씩 말로 꺼내는 연습을 더하면, 혼자 쌓아두는 마음의 짐이 가벼워질 거예요."
      },
      "open": {
        "title": "마음이 넓은 오픈형",
        "emoji": "🤗",
        "desc": "사람들에게 쉽게 마음을 열고 넓게 품어주는 따뜻한 사람이에요. 그 포용력 덕분에 관계가 편안하고 깊어지기 쉽죠. 나를 위한 작은 선 하나쯤은 남겨두는 연습을 더하면, 그 따뜻함을 지치지 않고 오래 지켜갈 수 있을 거예요."
      },
      "wall": {
        "title": "거리두기형",
        "emoji": "🧱",
        "desc": "불편한 상황에서 한 발 물러나며 스스로를 지키는 데 익숙한 사람이에요. 그 덕분에 쉽게 상처받지 않고 평온을 유지할 수 있어요. 믿을 수 있는 사람에게 작은 선부터 조금씩 보여주는 연습을 하면, 더 깊은 관계도 편하게 누릴 수 있을 거예요."
      }
    },
    "intro": "거절도 어렵고, 선 넘는 사람에게 할 말도 떠오르지 않을 때가 있죠. 8가지 질문으로 인간관계 속에서 나는 선을 어떻게 긋는 사람인지 확인해보세요.",
    "insight": "선을 긋는다는 건 상대를 밀어내는 게 아니라, 나와 관계를 모두 지키기 위한 방법이에요. 결과를 본 뒤에는 이번 주, 누구에게 어떤 선 하나를 분명히 해보고 싶은지 떠올려보세요."
  },
  {
    "id": "spendingtype",
    "tag": "소비심리",
    "title": "나의 소비 유형 테스트",
    "emoji": "💸",
    "tagline": "돈 앞에서 진짜 드러나는 나의 소비 스타일은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "평소 갖고 싶던 걸 바로 지른다",
            "value": "flex"
          },
          {
            "text": "일부를 적금이나 저축 통장에 넣는다",
            "value": "thrifty"
          },
          {
            "text": "예산을 짜고 항목별로 나눠둔다",
            "value": "planner"
          },
          {
            "text": "의미 있는 곳에 쓸 돈부터 떼어둔다",
            "value": "value"
          }
        ]
      },
      {
        "text": "쇼핑할 때 나의 모습은?",
        "options": [
          {
            "text": "마음에 들면 가격은 크게 안 본다",
            "value": "flex"
          },
          {
            "text": "할인·적립을 꼼꼼히 비교한다",
            "value": "thrifty"
          },
          {
            "text": "미리 정한 목록 안에서만 산다",
            "value": "planner"
          },
          {
            "text": "오래 쓸 수 있는지, 가치가 있는지 따진다",
            "value": "value"
          }
        ]
      },
      {
        "text": "친구들과 모임에서 돈 쓰는 스타일은?",
        "options": [
          {
            "text": "분위기 내려고 먼저 계산하는 편",
            "value": "flex"
          },
          {
            "text": "더치페이로 깔끔하게 나눈다",
            "value": "thrifty"
          },
          {
            "text": "미리 예산을 정해두고 그 안에서 쓴다",
            "value": "planner"
          },
          {
            "text": "좋은 경험이면 아끼지 않고 쓴다",
            "value": "value"
          }
        ]
      },
      {
        "text": "갖고 싶은 물건이 생기면?",
        "options": [
          {
            "text": "바로 결제한다",
            "value": "flex"
          },
          {
            "text": "더 싸게 살 방법부터 찾아본다",
            "value": "thrifty"
          },
          {
            "text": "예산에 맞는지 계산해본 뒤 산다",
            "value": "planner"
          },
          {
            "text": "정말 필요한지, 오래 쓸지부터 고민한다",
            "value": "value"
          }
        ]
      },
      {
        "text": "카드값(지출) 내역을 확인할 때 드는 생각은?",
        "options": [
          {
            "text": "그만큼 즐겼으니 후회는 없다",
            "value": "flex"
          },
          {
            "text": "더 줄일 데가 없는지 점검한다",
            "value": "thrifty"
          },
          {
            "text": "예산대로 썼는지 맞춰본다",
            "value": "planner"
          },
          {
            "text": "값어치 있게 썼는지 돌아본다",
            "value": "value"
          }
        ]
      },
      {
        "text": "여행 갈 때 소비 스타일은?",
        "options": [
          {
            "text": "숙소·맛집 등 좋은 건 아낌없이 쓴다",
            "value": "flex"
          },
          {
            "text": "최대한 저렴하게 다니는 방법을 찾는다",
            "value": "thrifty"
          },
          {
            "text": "예산을 미리 짜고 그 안에서만 쓴다",
            "value": "planner"
          },
          {
            "text": "돈보다 그 경험이 주는 의미를 더 본다",
            "value": "value"
          }
        ]
      },
      {
        "text": "주변에서 나를 보고 하는 말은?",
        "options": [
          {
            "text": "화려하고 통이 크다",
            "value": "flex"
          },
          {
            "text": "알뜰하고 계산이 빠르다",
            "value": "thrifty"
          },
          {
            "text": "돈 관리가 철저하다",
            "value": "planner"
          },
          {
            "text": "자기만의 소비 기준이 확실하다",
            "value": "value"
          }
        ]
      },
      {
        "text": "돈에 대해 가장 중요하게 생각하는 가치는?",
        "options": [
          {
            "text": "지금 이 순간의 만족",
            "value": "flex"
          },
          {
            "text": "안 쓰고 모으는 안정감",
            "value": "thrifty"
          },
          {
            "text": "계획대로 흘러가는 통제감",
            "value": "planner"
          },
          {
            "text": "내 삶에 의미 있는 곳에 쓰는 것",
            "value": "value"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금을 즐기는 소비파",
        "emoji": "💳",
        "desc": "지금 이 순간의 만족을 소중히 여기는 사람이에요. 나에게 주는 보상을 아끼지 않는 마음 덕분에 일상에 생기와 즐거움이 끊이지 않죠. 가끔은 통장을 한 번씩 들여다보며 다음 달의 나에게도 여유를 남겨주는 습관을 만들어보세요."
      },
      "thrifty": {
        "title": "알짜형 – 똑똑하게 아끼는 절약파",
        "emoji": "🐷",
        "desc": "작은 돈도 허투루 쓰지 않는 알짜 소비자예요. 할인과 적립을 꼼꼼히 챙기는 습관 덕분에 또래보다 안정적인 자산을 모아가고 있을 가능성이 높아요. 가끔은 너무 아끼기만 하지 말고, 나를 위한 작은 소비에도 마음을 열어보세요."
      },
      "planner": {
        "title": "계획형 – 예산을 지키는 신중파",
        "emoji": "📊",
        "desc": "지출 하나하나에 분명한 기준과 계획이 있는 사람이에요. 예산을 세우고 그 안에서 움직이는 습관 덕분에 큰 돈 걱정 없이 안정적인 생활을 이어갈 수 있어요. 다만 계획에 없던 작은 즐거움에도 가끔은 여유를 허락해주세요."
      },
      "value": {
        "title": "가치소비형 – 의미에 투자하는 소비파",
        "emoji": "🌱",
        "desc": "가격보다 의미와 가치를 먼저 보는 사람이에요. 남들 눈엔 사소해 보여도 나에게 중요한 것이라면 아끼지 않는 확고한 기준이 있어서 후회 없는 소비를 하는 편이에요. 가끔은 그 기준을 가계부에도 적용해 전체 지출의 흐름도 함께 점검해보세요."
      }
    },
    "intro": "지갑을 여는 순간, 사람마다 전혀 다른 얼굴이 드러나요. 8가지 질문으로 돈 앞에서 진짜 내 모습이 어떤 소비 유형인지 확인해보세요.",
    "insight": "소비 유형은 수입이나 상황에 따라 조금씩 달라지기도 해요. 지금 결과를 하나의 참고로 삼아, 내 소비에서 지키고 싶은 부분과 조금 바꿔보고 싶은 부분을 함께 생각해보는 시간을 가져보세요."
  },
  {
    "id": "sayno",
    "tag": "관계심리",
    "title": "나의 거절 스타일 테스트",
    "emoji": "✋",
    "tagline": "부탁 앞에서 나는 Yes와 No, 어느 쪽에 더 가까울까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구가 갑자기 '지금 좀 도와줄 수 있어?'라고 물으면?",
        "options": [
          {
            "text": "바로 가서 도와준다",
            "value": "yes"
          },
          {
            "text": "일단 무슨 일인지 물어보고 고민한다",
            "value": "think"
          },
          {
            "text": "내 상황을 보고 가능하면 돕는다",
            "value": "balance"
          },
          {
            "text": "지금은 안 된다고 바로 말한다",
            "value": "firm"
          }
        ]
      },
      {
        "text": "하기 싫은 부탁을 받았을 때 가장 먼저 드는 생각은?",
        "options": [
          {
            "text": "그래도 거절하면 상대가 서운하겠지",
            "value": "yes"
          },
          {
            "text": "어떻게 말해야 덜 서운할까 고민된다",
            "value": "think"
          },
          {
            "text": "내가 할 수 있는 선까지만 말해야겠다",
            "value": "balance"
          },
          {
            "text": "못 하는 건 못 한다고 말하면 된다",
            "value": "firm"
          }
        ]
      },
      {
        "text": "주말 약속이 있는데 상사(선배)가 갑자기 일을 부탁하면?",
        "options": [
          {
            "text": "약속을 미루고 일단 해준다",
            "value": "yes"
          },
          {
            "text": "곤란하지만 바로 말 못 하고 눈치를 본다",
            "value": "think"
          },
          {
            "text": "일부만 처리해주고 나머지는 다음에 하겠다고 한다",
            "value": "balance"
          },
          {
            "text": "선약이 있어서 어렵다고 바로 말한다",
            "value": "firm"
          }
        ]
      },
      {
        "text": "누군가에게 거절의 말을 전한 후 내 마음은?",
        "options": [
          {
            "text": "거절한 게 계속 마음에 걸린다",
            "value": "yes"
          },
          {
            "text": "상대가 어떻게 받아들였을지 계속 신경 쓰인다",
            "value": "think"
          },
          {
            "text": "필요한 선택이었으니 금방 잊는다",
            "value": "balance"
          },
          {
            "text": "할 말을 했으니 개운하다",
            "value": "firm"
          }
        ]
      },
      {
        "text": "돈을 빌려달라는 부탁을 받으면?",
        "options": [
          {
            "text": "힘들어도 빌려주는 쪽을 택한다",
            "value": "yes"
          },
          {
            "text": "거절하면 관계가 어색해질까 봐 고민한다",
            "value": "think"
          },
          {
            "text": "줄 수 있는 만큼만 선을 정해 돕는다",
            "value": "balance"
          },
          {
            "text": "원칙대로 어렵다고 분명히 말한다",
            "value": "firm"
          }
        ]
      },
      {
        "text": "단체 채팅방에서 내가 원치 않는 일정이 정해지면?",
        "options": [
          {
            "text": "불편해도 맞춰서 참여한다",
            "value": "yes"
          },
          {
            "text": "속으로는 불편하지만 일단 알겠다고 한다",
            "value": "think"
          },
          {
            "text": "내 사정을 짧게 알리고 조율해본다",
            "value": "balance"
          },
          {
            "text": "참석이 어렵다고 바로 의견을 남긴다",
            "value": "firm"
          }
        ]
      },
      {
        "text": "'너라면 괜찮지?'라는 말을 들으면?",
        "options": [
          {
            "text": "기대에 부응하고 싶어서 승낙한다",
            "value": "yes"
          },
          {
            "text": "부담스러워도 티 내지 못한다",
            "value": "think"
          },
          {
            "text": "가능한 부분과 어려운 부분을 나눠 말한다",
            "value": "balance"
          },
          {
            "text": "괜찮지 않으면 괜찮지 않다고 말한다",
            "value": "firm"
          }
        ]
      },
      {
        "text": "거절을 잘하는 사람을 보면 드는 생각은?",
        "options": [
          {
            "text": "나도 저렇게 되고 싶지만 쉽지 않다",
            "value": "yes"
          },
          {
            "text": "부럽지만 나는 눈치가 더 보인다",
            "value": "think"
          },
          {
            "text": "적절한 균형을 아는 사람 같다",
            "value": "balance"
          },
          {
            "text": "나도 비슷하게 분명히 말하는 편이다",
            "value": "firm"
          }
        ]
      }
    ],
    "categories": {
      "yes": {
        "title": "다정한 수용형 – 마음 먼저 주는 사람",
        "emoji": "💛",
        "desc": "상대의 부탁을 들으면 거절보다 돕고 싶은 마음이 먼저 드는 사람이에요. 그 다정함 덕분에 주변 사람들이 편하게 도움을 청하고 믿고 의지하게 되죠. 다만 내 몫까지 다 떠안다 보면 지치기 쉬우니, 가끔은 '지금은 어려울 것 같아'라고 솔직하게 말하는 연습도 해보세요."
      },
      "think": {
        "title": "신중한 눈치형 – 분위기부터 살피는 사람",
        "emoji": "👀",
        "desc": "거절하기 전에 상대 기분과 상황을 먼저 헤아리는 사람이에요. 섬세한 눈치 덕분에 관계에서 큰 마찰이 적지만, 정작 내 생각을 말할 타이밍을 놓쳐 혼자 마음을 끓일 때도 있어요. 생각이 정리되면 하루 안에는 답을 전해보는 습관을 들여보세요."
      },
      "balance": {
        "title": "균형 잡힌 조율형 – 상황 따라 현명하게",
        "emoji": "⚖️",
        "desc": "상황과 관계에 따라 수락과 거절을 유연하게 오가는 사람이에요. 무조건 다 받아주지도, 무조건 밀어내지도 않는 균형감이 관계를 오래, 건강하게 유지하는 힘이 돼요. 가끔 애매한 순간엔 조금 더 빠르게 결정해도 괜찮아요."
      },
      "firm": {
        "title": "단호한 직진형 – 분명하게 말하는 사람",
        "emoji": "🙅",
        "desc": "내 시간과 마음의 한계를 분명히 알고 그걸 말로 표현할 줄 아는 사람이에요. 덕분에 불필요한 부탁에 끌려다니지 않고 내 할 일에 집중할 수 있어요. 가까운 사이에는 거절 뒤에 짧게라도 이유를 덧붙이면 오해를 줄일 수 있어요."
      }
    },
    "intro": "거절 한마디가 유난히 어려운 순간들이 있죠. 8가지 상황으로 지금 내가 부탁 앞에서 어떤 선택을 하는 사람인지 알아봐요.",
    "insight": "거절을 잘 못한다고 해서 성격이 약한 게 아니라, 관계를 소중히 여기는 마음이 큰 것일 수도 있어요. 중요한 건 모든 부탁에 Yes 하지 않아도 관계가 무너지지 않는다는 걸 몸으로 익혀가는 과정이에요."
  },
  {
    "id": "travelstyle-2",
    "tag": "여행",
    "title": "나의 여행 스타일 테스트",
    "emoji": "✈️",
    "tagline": "떠날 때 진짜 나의 모습은 어떤 여행자일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행 계획을 세울 때 나는?",
        "options": [
          {
            "text": "시간표까지 꼼꼼히 짜둔다",
            "value": "plan"
          },
          {
            "text": "그 자리에서 즉흥적으로 정한다",
            "value": "adventure"
          },
          {
            "text": "최소한의 일정만 알아둔다",
            "value": "relax"
          },
          {
            "text": "가보고 싶은 장소 위주로 느슨하게 짠다",
            "value": "culture"
          }
        ]
      },
      {
        "text": "여행지에 도착해서 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "숙소에서 짐 정리하고 일정을 체크한다",
            "value": "plan"
          },
          {
            "text": "밖으로 나가 돌아다니며 탐색한다",
            "value": "adventure"
          },
          {
            "text": "숙소에서 푹 쉬며 여유를 즐긴다",
            "value": "relax"
          },
          {
            "text": "근처 맛집이나 카페부터 찾아본다",
            "value": "culture"
          }
        ]
      },
      {
        "text": "낯선 길에서 길을 잃으면?",
        "options": [
          {
            "text": "미리 저장한 지도로 바로 해결한다",
            "value": "plan"
          },
          {
            "text": "오히려 새로운 걸 발견한 기분이다",
            "value": "adventure"
          },
          {
            "text": "아무 데서나 앉아서 쉬었다 간다",
            "value": "relax"
          },
          {
            "text": "지나가는 사람들과 풍경을 구경한다",
            "value": "culture"
          }
        ]
      },
      {
        "text": "여행 중 가장 기대되는 순간은?",
        "options": [
          {
            "text": "계획한 일정을 하나씩 완수할 때",
            "value": "plan"
          },
          {
            "text": "예상 못한 새로운 경험을 할 때",
            "value": "adventure"
          },
          {
            "text": "아무것도 안 하고 멍하니 쉴 때",
            "value": "relax"
          },
          {
            "text": "현지 문화와 사람을 느낄 때",
            "value": "culture"
          }
        ]
      },
      {
        "text": "여행 짐을 쌀 때 나는?",
        "options": [
          {
            "text": "체크리스트대로 빠짐없이 챙긴다",
            "value": "plan"
          },
          {
            "text": "가서 필요한 거 사면 된다는 마음으로 가볍게 챙긴다",
            "value": "adventure"
          },
          {
            "text": "편한 옷과 쉴 준비물 위주로 챙긴다",
            "value": "relax"
          },
          {
            "text": "사진 찍을 장비나 기록할 노트를 챙긴다",
            "value": "culture"
          }
        ]
      },
      {
        "text": "동행이 갑자기 일정을 바꾸자고 하면?",
        "options": [
          {
            "text": "계획이 틀어져서 조금 불편하다",
            "value": "plan"
          },
          {
            "text": "재밌겠다며 바로 따라간다",
            "value": "adventure"
          },
          {
            "text": "어느 쪽이든 쉴 수 있으면 상관없다",
            "value": "relax"
          },
          {
            "text": "새로운 이야기가 생기겠다며 반긴다",
            "value": "culture"
          }
        ]
      },
      {
        "text": "여행에서 돌아온 후 가장 남는 것은?",
        "options": [
          {
            "text": "알차게 다 돌아봤다는 성취감",
            "value": "plan"
          },
          {
            "text": "예상 밖의 짜릿했던 순간들",
            "value": "adventure"
          },
          {
            "text": "몸과 마음이 충전된 느낌",
            "value": "relax"
          },
          {
            "text": "사진과 기록으로 남은 추억들",
            "value": "culture"
          }
        ]
      },
      {
        "text": "다음 여행지를 고를 때 가장 중요한 기준은?",
        "options": [
          {
            "text": "효율적으로 많이 볼 수 있는 곳",
            "value": "plan"
          },
          {
            "text": "아직 안 가본 새로운 곳",
            "value": "adventure"
          },
          {
            "text": "편히 쉴 수 있는 곳",
            "value": "relax"
          },
          {
            "text": "특별한 경험과 이야기가 있는 곳",
            "value": "culture"
          }
        ]
      }
    ],
    "categories": {
      "plan": {
        "title": "계획형 여행자 – 완벽한 일정표 마스터",
        "emoji": "🗺️",
        "desc": "여행 전부터 이미 설레는 사람이에요. 꼼꼼하게 짜둔 일정 덕분에 시간 낭비 없이 알차게 여행지를 누릴 수 있어요. 가끔은 일정표를 잠시 내려놓고 예상치 못한 순간에 몸을 맡겨보는 것도 여행의 또 다른 재미가 될 거예요."
      },
      "adventure": {
        "title": "모험형 여행자 – 즉흥 탐험가",
        "emoji": "🧭",
        "desc": "정해진 길보다 낯선 골목에서 더 반짝이는 사람이에요. 계획에 없던 상황도 웃으며 즐길 줄 아는 유연함이 여행을 특별하게 만들어줘요. 다만 최소한의 안전 정보는 미리 챙겨두면 그 모험이 더 안심되고 오래 기억될 거예요."
      },
      "relax": {
        "title": "힐링형 여행자 – 느긋한 휴양러",
        "emoji": "🌴",
        "desc": "여행의 목적을 '쉼'에 두는 사람이에요. 바쁘게 돌아다니지 않아도 그 시간 자체로 충분히 재충전되는 자신만의 리듬을 알고 있어요. 가끔 숙소 밖으로 나가 가벼운 산책이라도 해보면 쉼의 만족감이 한층 더 커질 거예요."
      },
      "culture": {
        "title": "감성형 여행자 – 경험 수집가",
        "emoji": "📸",
        "desc": "눈앞의 장면과 분위기를 마음에 담아두는 사람이에요. 유명한 명소보다 그 순간의 느낌과 사람들과의 교감을 더 소중히 여기는 섬세함이 있어요. 기록만큼 그 순간을 있는 그대로 느끼는 시간도 잊지 말고 가져보세요."
      }
    },
    "intro": "떠나는 방식만 봐도 그 사람의 성향이 보인다고 하죠. 8가지 상황으로 당신이 어떤 여행자인지 확인해보세요.",
    "insight": "여행 스타일은 함께 가는 사람, 그날의 기분에 따라 조금씩 달라지기도 해요. 동행과 함께 테스트해보고 서로 다른 스타일이 만났을 때 어떻게 맞춰가면 좋을지 미리 이야기해보는 것도 좋은 방법이에요."
  },
  {
    "id": "jealousy-2",
    "tag": "감정심리",
    "title": "나의 질투심 유형 테스트",
    "emoji": "😤",
    "tagline": "나도 모르게 스며드는 질투, 나는 어떤 방식으로 느끼고 표현할까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구가 나보다 좋은 소식(승진·연애 등)을 전했을 때 나는?",
        "options": [
          {
            "text": "축하하면서도 솔직히 질투난다고 말한다",
            "value": "express"
          },
          {
            "text": "겉으론 축하하지만 속으론 신경이 쓰인다",
            "value": "hide"
          },
          {
            "text": "나는 왜 아직 저런 성과가 없는지 비교하게 된다",
            "value": "compare"
          },
          {
            "text": "나도 더 열심히 해야겠다는 자극을 받는다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "연인이 다른 사람과 즐겁게 대화하는 모습을 보면?",
        "options": [
          {
            "text": "바로 티 내며 서운함을 표현한다",
            "value": "express"
          },
          {
            "text": "신경 쓰이지만 아무 말 안 한다",
            "value": "hide"
          },
          {
            "text": "나는 저렇게 못하는데 싶어 위축된다",
            "value": "compare"
          },
          {
            "text": "나도 더 매력적인 모습을 보여줘야겠다 생각한다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "SNS에서 지인의 화려한 일상 게시물을 보면?",
        "options": [
          {
            "text": "댓글로 솔직하게 부럽다고 남긴다",
            "value": "express"
          },
          {
            "text": "그냥 넘기지만 괜히 기분이 가라앉는다",
            "value": "hide"
          },
          {
            "text": "내 일상과 비교하며 작아지는 기분이 든다",
            "value": "compare"
          },
          {
            "text": "나만의 목표를 다시 점검하는 계기로 삼는다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "동료가 내가 원하던 프로젝트를 맡게 됐을 때?",
        "options": [
          {
            "text": "부럽다고 직접 이야기한다",
            "value": "express"
          },
          {
            "text": "내색 안 하지만 계속 신경 쓰인다",
            "value": "hide"
          },
          {
            "text": "내 실력이 부족한가 자책하게 된다",
            "value": "compare"
          },
          {
            "text": "다음 기회를 위해 무엇을 준비할지 고민한다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "형제·자매나 친한 친구가 주변 사람들에게 칭찬받을 때?",
        "options": [
          {
            "text": "나도 칭찬받고 싶다고 솔직히 말한다",
            "value": "express"
          },
          {
            "text": "괜찮은 척하지만 서운함이 남는다",
            "value": "hide"
          },
          {
            "text": "나는 늘 비교당하는 것 같아 속상하다",
            "value": "compare"
          },
          {
            "text": "나만의 장점을 더 키우자고 다짐한다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "내가 낸 아이디어를 다른 사람이 칭찬받을 때?",
        "options": [
          {
            "text": "내 아이디어였다고 바로 밝힌다",
            "value": "express"
          },
          {
            "text": "말은 못 하고 혼자 삭힌다",
            "value": "hide"
          },
          {
            "text": "원래 나는 인정 못 받는 사람인가 싶다",
            "value": "compare"
          },
          {
            "text": "다음엔 더 적극적으로 어필해야겠다 생각한다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "새로운 취미를 시작한 지 얼마 안 됐는데 남이 나보다 훨씬 잘할 때?",
        "options": [
          {
            "text": "대놓고 질투난다고 웃으며 말한다",
            "value": "express"
          },
          {
            "text": "괜히 의욕이 없어지지만 티 내지 않는다",
            "value": "hide"
          },
          {
            "text": "나는 재능이 없나 하는 생각이 든다",
            "value": "compare"
          },
          {
            "text": "저 사람에게 팁을 물어보며 배우려 한다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "질투심을 느낄 때 나에게 가장 필요한 건?",
        "options": [
          {
            "text": "그 감정을 솔직하게 표현할 상대",
            "value": "express"
          },
          {
            "text": "혼자 감정을 삭일 시간",
            "value": "hide"
          },
          {
            "text": "비교를 멈출 수 있는 마음의 여유",
            "value": "compare"
          },
          {
            "text": "그 감정을 동력으로 바꿀 구체적인 목표",
            "value": "growth"
          }
        ]
      }
    ],
    "categories": {
      "express": {
        "title": "표현형 – 솔직하게 마음을 보여주는 사람",
        "emoji": "😤",
        "desc": "당신은 질투심을 느끼면 솔직하게 표현하는 사람이에요. 감정을 숨기지 않는 솔직함 덕분에 관계에서 오해가 쌓이는 일이 적죠. 다만 표현의 타이밍과 방식을 조금 더 다정하게 다듬으면, 상대도 더 편하게 받아들일 수 있을 거예요."
      },
      "hide": {
        "title": "억제형 – 겉으론 담담하게 참아내는 사람",
        "emoji": "🫣",
        "desc": "당신은 질투가 나도 겉으로는 잘 드러내지 않는 차분한 사람이에요. 주변 분위기를 해치지 않으려는 배려심이 깊다는 뜻이기도 해요. 다만 감정을 너무 오래 혼자 쌓아두면 지칠 수 있으니, 믿을 수 있는 사람에게 가끔은 솔직하게 털어놓아 보세요."
      },
      "compare": {
        "title": "비교형 – 남과 나를 자주 견주는 사람",
        "emoji": "😔",
        "desc": "당신은 질투심을 느낄 때 자신과 상대를 비교하며 스스로를 돌아보는 편이에요. 기준이 높고 더 나아지고 싶은 마음이 크다는 신호이기도 해요. 다만 비교의 기준을 '어제의 나'로 옮겨보면, 같은 노력으로도 훨씬 편안한 마음을 가질 수 있을 거예요."
      },
      "growth": {
        "title": "전환형 – 질투를 동력으로 바꾸는 사람",
        "emoji": "🔥",
        "desc": "당신은 질투심을 느껴도 그 감정을 성장의 자극으로 바꿀 줄 아는 사람이에요. 감정에 휘둘리지 않고 다음 행동으로 옮기는 힘이 큰 장점이죠. 가끔은 그 감정을 억지로 동력화하지 않고, 그냥 느껴지는 대로 잠시 머물러보는 여유도 가져보세요."
      }
    },
    "intro": "'부럽다'는 마음이 드는 순간, 그걸 어떻게 느끼고 표현하는지는 사람마다 다 달라요. 8가지 질문으로 나만의 질투심 유형을 확인해보세요.",
    "insight": "질투는 숨겨야 할 감정이 아니라 나를 이해하는 신호예요. 표현형이라면 전달 방식을 다정하게, 억제형이라면 가끔은 솔직하게 털어놓는 연습을, 비교형이라면 비교 기준을 자신에게로, 전환형이라면 가끔은 감정을 그대로 느껴보는 여유를 가져보세요."
  },
  {
    "id": "direction",
    "tag": "재미",
    "title": "나의 길치 지수 테스트",
    "emoji": "🧭",
    "tagline": "지도 없이 약속 장소 찾아가기, 나는 몇 점짜리 방향감각일까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "새로운 장소에 처음 가야 할 때 나는?",
        "options": [
          {
            "text": "지도 없이도 감으로 잘 찾아간다",
            "value": 1
          },
          {
            "text": "지도를 한번 보고 가면 웬만큼 찾아간다",
            "value": 2
          },
          {
            "text": "가는 중에도 몇 번씩 지도를 확인한다",
            "value": 3
          },
          {
            "text": "분명 봤는데도 자꾸 헷갈린다",
            "value": 4
          }
        ]
      },
      {
        "text": "익숙한 동네에서 가본 적 없는 길로 가보면?",
        "options": [
          {
            "text": "금방 방향을 파악한다",
            "value": 1
          },
          {
            "text": "조금 헷갈리지만 결국 찾는다",
            "value": 2
          },
          {
            "text": "한참을 헤매다 겨우 찾는다",
            "value": 3
          },
          {
            "text": "결국 원래 아는 길로 돌아간다",
            "value": 4
          }
        ]
      },
      {
        "text": "지도 앱(내비게이션)을 볼 때 나는?",
        "options": [
          {
            "text": "전체 경로를 한눈에 파악하고 움직인다",
            "value": 1
          },
          {
            "text": "중요한 갈림길에서만 확인한다",
            "value": 2
          },
          {
            "text": "계속 켜놓고 수시로 확인한다",
            "value": 3
          },
          {
            "text": "봐도 방향이 헷갈려서 자꾸 반대로 간다",
            "value": 4
          }
        ]
      },
      {
        "text": "큰 건물(백화점, 지하철역)에 들어가면?",
        "options": [
          {
            "text": "구조가 금방 머릿속에 그려진다",
            "value": 1
          },
          {
            "text": "안내도를 한 번 보면 충분하다",
            "value": 2
          },
          {
            "text": "같은 자리를 몇 번 돌게 된다",
            "value": 3
          },
          {
            "text": "출구를 찾는 것만으로도 벅차다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구에게 길을 설명해줄 때 나는?",
        "options": [
          {
            "text": "방향과 거리까지 정확하게 짚어준다",
            "value": 1
          },
          {
            "text": "대략적인 방향은 알려줄 수 있다",
            "value": 2
          },
          {
            "text": "말로 설명하다 보면 나도 헷갈린다",
            "value": 3
          },
          {
            "text": "그냥 지도 앱 링크를 보내준다",
            "value": 4
          }
        ]
      },
      {
        "text": "가다가 길을 잘못 들었다면?",
        "options": [
          {
            "text": "금방 알아채고 바로 방향을 바꾼다",
            "value": 1
          },
          {
            "text": "조금 가다가 이상함을 느끼고 되돌린다",
            "value": 2
          },
          {
            "text": "한참 가서야 잘못된 걸 깨닫는다",
            "value": 3
          },
          {
            "text": "누가 말해줘야 비로소 알아챈다",
            "value": 4
          }
        ]
      },
      {
        "text": "여행지에서 숙소로 돌아올 때 나는?",
        "options": [
          {
            "text": "왔던 길의 풍경을 기억해서 돌아간다",
            "value": 1
          },
          {
            "text": "큰 특징 몇 개를 기준으로 찾아간다",
            "value": 2
          },
          {
            "text": "사진이나 기록을 다시 봐야 안심된다",
            "value": 3
          },
          {
            "text": "처음부터 내비게이션에 의존한다",
            "value": 4
          }
        ]
      },
      {
        "text": "길을 잃었다는 걸 깨달았을 때 내 반응은?",
        "options": [
          {
            "text": "침착하게 주변을 살피고 방향을 다시 잡는다",
            "value": 1
          },
          {
            "text": "잠깐 당황하지만 금방 평정을 찾는다",
            "value": 2
          },
          {
            "text": "살짝 패닉이 오지만 누군가에게 물어본다",
            "value": 3
          },
          {
            "text": "방향 감각이 아예 사라져서 한참 헤맨다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "길잘알형 – 타고난 네비게이터",
        "emoji": "🧭",
        "desc": "낯선 곳에서도 금방 방향을 잡는 뛰어난 공간 감각을 가진 사람이에요. 친구들 사이에서 길 안내를 도맡아 하는 믿음직한 존재로 통하죠. 그 감각을 믿고 지도 확인을 건너뛰기 쉬운데, 처음 가는 곳은 한 번쯤 미리 훑어보는 습관을 더하면 더 든든해져요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "균형감각형 – 적당히 잘 찾아가는 편",
        "emoji": "🗺️",
        "desc": "완벽하진 않아도 필요할 때 지도를 확인하며 무난하게 길을 찾아가는 사람이에요. 가끔 헤매는 날이 있어도 크게 당황하지 않고 금방 방향을 되찾는 여유가 있어요. 자주 가는 길의 랜드마크 한두 개만 더 기억해두면 다음엔 훨씬 수월해질 거예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "길치 주의형 – 헤매는 게 더 익숙한",
        "emoji": "🌀",
        "desc": "방향보다는 분위기나 느낌으로 길을 기억하는 사람이에요. 같은 곳을 몇 번 돌게 되는 날도 있지만, 그 덕분에 예상치 못한 골목을 발견하는 뜻밖의 재미도 누리는 편이에요. 중요한 약속 전에는 경로를 미리 한 번 더 확인해두면 한결 편해져요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "길치 끝판왕 – 지도 앱이 생명줄",
        "emoji": "🆘",
        "desc": "방향 감각보다 직감에 의존하다 자주 길을 잃는 사람이에요. 그만큼 낯선 길도 겁내지 않고 일단 나서보는 용기가 있다는 뜻이기도 해요. 내비게이션 음성 안내를 미리 켜두고 큰 랜드마크 한두 개만 기억해두면 길 찾기가 훨씬 편해질 거예요."
      }
    ],
    "intro": "지도 없이 약속 장소를 찾아갈 때, 나는 과연 몇 점짜리 방향감각일까요? 8가지 상황으로 나의 길치 지수를 확인해보세요.",
    "insight": "길을 잘 찾고 못 찾고는 능력의 문제가 아니라 공간을 기억하는 방식의 차이일 뿐이에요. 길치 지수가 높게 나왔다면 자책하기보다, 랜드마크 중심으로 길을 외우거나 경로를 미리 캡처해두는 등 나에게 맞는 방법을 찾아보는 게 더 도움이 돼요."
  },
  {
    "id": "stressrelief",
    "tag": "힐링",
    "title": "나의 스트레스 해소 유형 테스트",
    "emoji": "🍃",
    "tagline": "힘든 하루, 당신은 어떻게 마음을 풀어내나요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "스트레스가 쌓였을 때 가장 먼저 하고 싶은 것은?",
        "options": [
          {
            "text": "밖에 나가서 몸을 움직이고 싶다",
            "value": "move"
          },
          {
            "text": "누군가에게 털어놓고 이야기하고 싶다",
            "value": "talk"
          },
          {
            "text": "좋아하는 영상이나 게임에 빠지고 싶다",
            "value": "escape"
          },
          {
            "text": "아무 말 없이 혼자 누워있고 싶다",
            "value": "rest"
          }
        ]
      },
      {
        "text": "주말에 가장 마음이 편해지는 순간은?",
        "options": [
          {
            "text": "땀 흘리며 운동을 하고 났을 때",
            "value": "move"
          },
          {
            "text": "친한 사람과 실컷 수다를 떨고 났을 때",
            "value": "talk"
          },
          {
            "text": "드라마나 영화를 몰아보고 났을 때",
            "value": "escape"
          },
          {
            "text": "아무것도 안 하고 늘어져 있을 때",
            "value": "rest"
          }
        ]
      },
      {
        "text": "친구가 힘든 일을 겪고 있다면 나는?",
        "options": [
          {
            "text": "같이 산책이나 운동을 하자고 제안한다",
            "value": "move"
          },
          {
            "text": "끝까지 이야기를 들어주며 공감한다",
            "value": "talk"
          },
          {
            "text": "재밌는 걸 같이 보며 분위기를 바꿔준다",
            "value": "escape"
          },
          {
            "text": "그냥 옆에 조용히 있어준다",
            "value": "rest"
          }
        ]
      },
      {
        "text": "화가 나는 일이 생겼을 때 나의 행동은?",
        "options": [
          {
            "text": "밖으로 나가 걷거나 몸을 움직인다",
            "value": "move"
          },
          {
            "text": "누구에게든 바로 이야기해서 풀어낸다",
            "value": "talk"
          },
          {
            "text": "다른 일에 집중해서 잊으려 한다",
            "value": "escape"
          },
          {
            "text": "방에 들어가 혼자 가라앉힌다",
            "value": "rest"
          }
        ]
      },
      {
        "text": "스트레스 해소를 위해 가장 많이 돈을 쓰는 곳은?",
        "options": [
          {
            "text": "운동이나 액티비티",
            "value": "move"
          },
          {
            "text": "사람들과의 모임이나 술자리",
            "value": "talk"
          },
          {
            "text": "게임, OTT 구독, 덕질",
            "value": "escape"
          },
          {
            "text": "숙박이나 마사지 같은 휴식",
            "value": "rest"
          }
        ]
      },
      {
        "text": "힘든 하루 끝, 집에 가서 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "가볍게 운동이나 스트레칭을 한다",
            "value": "move"
          },
          {
            "text": "누군가와 전화하거나 메시지를 주고받는다",
            "value": "talk"
          },
          {
            "text": "유튜브나 게임에 몰입한다",
            "value": "escape"
          },
          {
            "text": "씻고 바로 눕는다",
            "value": "rest"
          }
        ]
      },
      {
        "text": "스트레스가 심할 때 주변 사람들이 보는 내 모습은?",
        "options": [
          {
            "text": "평소보다 더 활동적으로 움직인다",
            "value": "move"
          },
          {
            "text": "말이 많아지고 누군가를 찾는다",
            "value": "talk"
          },
          {
            "text": "혼자 딴 세상에 빠진 것처럼 보인다",
            "value": "escape"
          },
          {
            "text": "말수가 줄고 조용해진다",
            "value": "rest"
          }
        ]
      },
      {
        "text": "이상적인 힐링 여행지를 고른다면?",
        "options": [
          {
            "text": "액티비티가 많은 역동적인 곳",
            "value": "move"
          },
          {
            "text": "사람들과 어울릴 수 있는 활기찬 곳",
            "value": "talk"
          },
          {
            "text": "테마파크나 콘텐츠가 가득한 곳",
            "value": "escape"
          },
          {
            "text": "조용하고 한적한 자연 속",
            "value": "rest"
          }
        ]
      }
    ],
    "categories": {
      "move": {
        "title": "활동형 – 몸을 움직이며 푸는 사람",
        "emoji": "🏃",
        "desc": "스트레스가 쌓이면 가만히 있기보다 몸을 움직이며 에너지를 환기하는 사람이에요. 땀을 흘리고 나면 마음까지 가벼워지는 걸 잘 아는 타입이죠. 다만 몸이 많이 지친 날엔 움직임 대신 가볍게 숨을 고르는 휴식도 챙겨주세요."
      },
      "talk": {
        "title": "사교형 – 대화로 마음을 풀어내는 사람",
        "emoji": "💬",
        "desc": "힘든 마음을 혼자 끌어안기보다 누군가에게 털어놓으며 가볍게 만드는 사람이에요. 말하다 보면 생각이 정리되고 위로도 받는 건강한 해소 방식이죠. 이야기를 들어준 사람에게 가끔 고마움을 표현해보는 것도 좋겠어요."
      },
      "escape": {
        "title": "몰입형 – 다른 세계에 빠져드는 사람",
        "emoji": "🎧",
        "desc": "좋아하는 콘텐츠나 취미에 몰입하면서 머릿속을 환기하는 사람이에요. 잠깐 다른 세상에 다녀오는 것만으로도 마음이 한결 가벼워지는 효과적인 방법이죠. 다만 몰입이 너무 길어지지 않도록, 끝나고 나면 원래 고민도 잠깐 들여다봐주세요."
      },
      "rest": {
        "title": "휴식형 – 혼자 조용히 회복하는 사람",
        "emoji": "🛋️",
        "desc": "지쳤을 때는 혼자만의 시간과 침묵 속에서 에너지를 되찾는 사람이에요. 스스로를 다그치지 않고 쉴 틈을 허락해주는 건 꼭 필요한 능력이에요. 가끔은 쌓아둔 마음을 조금씩 꺼내 보여줄 사람도 곁에 둬보세요."
      }
    },
    "intro": "힘든 하루를 보내고 나면 누구나 자기만의 방법으로 마음을 다독여요. 8가지 질문으로 내가 스트레스를 푸는 진짜 방식을 확인해보세요.",
    "insight": "스트레스를 푸는 방법에는 정답이 없어요. 지금의 방식이 나에게 잘 맞는다면 충분히 좋은 거고, 가끔 다른 유형의 방법도 섞어보면 마음의 회복 탄력성이 한층 더 좋아질 수 있어요."
  },
  {
    "id": "creativity",
    "tag": "창의력",
    "title": "나의 창의력 유형 테스트",
    "emoji": "🎨",
    "tagline": "나는 어떤 방식으로 반짝이는 아이디어를 떠올릴까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새로운 프로젝트를 시작할 때 나는?",
        "options": [
          {
            "text": "일단 머릿속에 다양한 아이디어를 마구 그려본다",
            "value": "dreamer"
          },
          {
            "text": "전체 그림과 단계부터 차근차근 설계한다",
            "value": "architect"
          },
          {
            "text": "일단 뭐라도 만들어보면서 감을 잡는다",
            "value": "experimenter"
          },
          {
            "text": "비슷한 사례나 다른 사람 아이디어부터 찾아본다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "아이디어가 막힐 때 나는?",
        "options": [
          {
            "text": "상상 속 세계로 빠져들며 영감을 기다린다",
            "value": "dreamer"
          },
          {
            "text": "문제를 쪼개서 원인을 하나씩 분석한다",
            "value": "architect"
          },
          {
            "text": "손으로 이것저것 시도하며 답을 찾는다",
            "value": "experimenter"
          },
          {
            "text": "다른 사람과 이야기하며 힌트를 얻는다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "친구가 고민을 들고 나에게 찾아오면?",
        "options": [
          {
            "text": "기발하고 엉뚱한 해결책을 던진다",
            "value": "dreamer"
          },
          {
            "text": "논리적으로 정리된 해결 방안을 제시한다",
            "value": "architect"
          },
          {
            "text": "일단 해보고 같이 결과를 보자고 한다",
            "value": "experimenter"
          },
          {
            "text": "비슷한 상황을 겪은 사람 이야기를 들려준다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "내 메모장(다이어리)을 보면?",
        "options": [
          {
            "text": "두서없는 아이디어와 낙서로 가득하다",
            "value": "dreamer"
          },
          {
            "text": "목록과 구조도로 깔끔하게 정리돼 있다",
            "value": "architect"
          },
          {
            "text": "해봤던 시도와 결과 기록이 많다",
            "value": "experimenter"
          },
          {
            "text": "다른 사람에게 들은 말과 자료가 많다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "무언가를 새로 만들 때 가장 먼저 하는 것은?",
        "options": [
          {
            "text": "떠오르는 이미지나 분위기부터 상상한다",
            "value": "dreamer"
          },
          {
            "text": "전체 구성과 흐름부터 짠다",
            "value": "architect"
          },
          {
            "text": "재료를 만지며 즉흥적으로 시작한다",
            "value": "experimenter"
          },
          {
            "text": "참고할 만한 다른 사례를 찾아본다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "팀 회의에서 나의 역할은?",
        "options": [
          {
            "text": "예상 밖의 아이디어로 분위기를 환기한다",
            "value": "dreamer"
          },
          {
            "text": "아이디어를 실행 가능한 계획으로 정리한다",
            "value": "architect"
          },
          {
            "text": "\"일단 해보고 얘기하자\"고 제안한다",
            "value": "experimenter"
          },
          {
            "text": "여러 사람의 의견을 연결해 새로운 안을 만든다",
            "value": "connector"
          }
        ]
      },
      {
        "text": "영감을 가장 많이 얻는 순간은?",
        "options": [
          {
            "text": "혼자 멍 때리거나 공상할 때",
            "value": "dreamer"
          },
          {
            "text": "자료를 조사하고 패턴을 찾을 때",
            "value": "architect"
          },
          {
            "text": "직접 몸으로 부딪히며 경험할 때",
            "value": "experimenter"
          },
          {
            "text": "사람들과 대화하고 교류할 때",
            "value": "connector"
          }
        ]
      },
      {
        "text": "나의 창의력을 한마디로 표현한다면?",
        "options": [
          {
            "text": "끝없이 샘솟는 상상력",
            "value": "dreamer"
          },
          {
            "text": "탄탄하게 설계된 논리",
            "value": "architect"
          },
          {
            "text": "부딪히며 배우는 실행력",
            "value": "experimenter"
          },
          {
            "text": "다양한 것을 잇는 연결력",
            "value": "connector"
          }
        ]
      }
    ],
    "categories": {
      "dreamer": {
        "title": "몽상가형 – 상상력 가득한 아이디어 뱅크",
        "emoji": "💭",
        "desc": "머릿속에 끊임없이 새로운 장면과 아이디어가 떠오르는 사람이에요. 남들이 생각하지 못한 기발한 발상으로 분위기를 환기시키는 재주가 있지만, 떠오른 아이디어를 끝까지 완성하는 데는 조금 더 끈기가 필요할 수 있어요. 아이디어가 날아가기 전에 짧게라도 바로 기록해두는 습관을 들여보세요."
      },
      "architect": {
        "title": "설계자형 – 체계적으로 쌓아올리는 전략가",
        "emoji": "📐",
        "desc": "아이디어를 그냥 흘려보내지 않고 탄탄한 구조로 완성해내는 사람이에요. 전체 그림을 그리고 단계별로 실행하는 능력 덕분에 복잡한 프로젝트도 끝까지 완성해내지만, 계획에 너무 얽매이면 즉흥적인 영감을 놓칠 수 있어요. 가끔은 계획을 잠시 내려놓고 즉흥적으로 시도해보는 여유도 가져보세요."
      },
      "experimenter": {
        "title": "실험가형 – 몸으로 부딪히며 배우는 행동파",
        "emoji": "🧪",
        "desc": "일단 해보면서 답을 찾아가는 사람이에요. 직접 시도하고 실패하면서 빠르게 배우는 능력 덕분에 누구보다 현실적인 결과물을 만들어내지만, 방향을 미리 점검하지 않으면 시행착오가 길어질 수 있어요. 시작 전에 잠깐 멈춰 목표를 그려보는 시간을 더해보면 좋아요."
      },
      "connector": {
        "title": "연결가형 – 다양한 것을 잇는 아이디어 허브",
        "emoji": "🔗",
        "desc": "서로 다른 분야나 사람들의 생각을 엮어 새로운 것을 만들어내는 사람이에요. 폭넓은 호기심과 네트워크 덕분에 생각지도 못한 조합을 만들어내지만, 자신만의 색깔을 더하는 데는 시간이 조금 더 필요할 수 있어요. 다른 사람의 아이디어에 나만의 관점을 한 스푼 더해보세요."
      }
    },
    "intro": "아이디어가 떠오르는 방식은 사람마다 달라요. 8가지 질문으로 나만의 창의력 발휘 스타일을 확인해보세요.",
    "insight": "창의력 유형을 알면 내가 가장 몰입하는 작업 방식을 찾을 수 있어요. 다만 한 가지 방식에만 머물지 않고 다른 유형의 강점도 조금씩 빌려오면, 아이디어가 더 단단하고 풍성해질 거예요."
  },
  {
    "id": "travelstyle-3",
    "tag": "라이프",
    "title": "나의 여행 스타일 테스트",
    "emoji": "✈️",
    "tagline": "여행 갈 때 진짜 드러나는 나의 성향은 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행 가기 전 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "엑셀로 시간대별 일정표부터 만든다",
            "value": "planner"
          },
          {
            "text": "일단 비행기표만 끊어놓는다",
            "value": "spontaneous"
          },
          {
            "text": "조용하고 전망 좋은 숙소를 찾는다",
            "value": "relax"
          },
          {
            "text": "그 지역에서 할 특별한 액티비티를 찾는다",
            "value": "adventure"
          },
          {
            "text": "맛집 리스트부터 저장해둔다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행지에 도착하면 가장 먼저 하는 행동은?",
        "options": [
          {
            "text": "짜둔 일정표를 다시 한번 확인한다",
            "value": "planner"
          },
          {
            "text": "발길 닿는 대로 일단 걸어본다",
            "value": "spontaneous"
          },
          {
            "text": "숙소에 체크인해서 짐부터 풀고 쉰다",
            "value": "relax"
          },
          {
            "text": "예약해둔 액티비티 시간을 확인한다",
            "value": "adventure"
          },
          {
            "text": "근처 맛집부터 검색한다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행 중 일정이 틀어지면 나는?",
        "options": [
          {
            "text": "당황해서 바로 일정을 다시 짠다",
            "value": "planner"
          },
          {
            "text": "오히려 더 재밌는 쪽으로 흘러간다",
            "value": "spontaneous"
          },
          {
            "text": "어쩔 수 없지 하고 숙소에서 쉰다",
            "value": "relax"
          },
          {
            "text": "새로운 길을 탐험할 기회로 여긴다",
            "value": "adventure"
          },
          {
            "text": "근처 다른 맛집을 찾아간다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행 가방을 싸는 스타일은?",
        "options": [
          {
            "text": "날짜별로 입을 옷을 미리 다 정리해둔다",
            "value": "planner"
          },
          {
            "text": "떠나기 직전에 몰아서 싼다",
            "value": "spontaneous"
          },
          {
            "text": "편한 옷과 잠옷 위주로 챙긴다",
            "value": "relax"
          },
          {
            "text": "활동하기 편한 신발과 장비부터 챙긴다",
            "value": "adventure"
          },
          {
            "text": "넉넉한 위장과 소화제부터 챙긴다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "같이 여행 갈 사람에게 가장 많이 하는 말은?",
        "options": [
          {
            "text": "\"이 시간까지는 꼭 여기 가야 돼\"",
            "value": "planner"
          },
          {
            "text": "\"일단 가보고 그때 정하자\"",
            "value": "spontaneous"
          },
          {
            "text": "\"오늘은 그냥 좀 쉬자\"",
            "value": "relax"
          },
          {
            "text": "\"저거 한번 해보자!\"",
            "value": "adventure"
          },
          {
            "text": "\"저 식당은 꼭 가야 해\"",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행 중 SNS에 올리는 사진은 주로?",
        "options": [
          {
            "text": "계획대로 완벽하게 찍은 인증샷",
            "value": "planner"
          },
          {
            "text": "즉흥적으로 담은 그 순간들",
            "value": "spontaneous"
          },
          {
            "text": "숙소 뷰나 여유로운 풍경",
            "value": "relax"
          },
          {
            "text": "액티비티를 하는 생생한 모습",
            "value": "adventure"
          },
          {
            "text": "먹은 음식 사진들",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행 경비 중 가장 아끼지 않는 부분은?",
        "options": [
          {
            "text": "효율적인 동선을 위한 교통패스",
            "value": "planner"
          },
          {
            "text": "그 순간 하고 싶은 걸 위한 즉흥 비용",
            "value": "spontaneous"
          },
          {
            "text": "편하게 쉴 수 있는 숙소",
            "value": "relax"
          },
          {
            "text": "특별한 체험이나 액티비티",
            "value": "adventure"
          },
          {
            "text": "먹는 것",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행이 끝나고 나면 가장 많이 남는 건?",
        "options": [
          {
            "text": "완벽하게 소화한 일정표에 대한 만족감",
            "value": "planner"
          },
          {
            "text": "예상치 못했던 특별한 에피소드",
            "value": "spontaneous"
          },
          {
            "text": "푹 쉬고 왔다는 개운함",
            "value": "relax"
          },
          {
            "text": "새롭게 도전해본 경험들",
            "value": "adventure"
          },
          {
            "text": "그 지역에서 먹었던 맛의 기억",
            "value": "foodie"
          }
        ]
      }
    ],
    "categories": {
      "planner": {
        "title": "완벽 플래너형 – 일정표 없인 못 움직이는 사람",
        "emoji": "📋",
        "desc": "여행을 가기 전부터 이미 여행을 시작하는 사람이에요. 꼼꼼한 계획 덕분에 시간 낭비 없이 알차게 다닐 수 있다는 큰 장점이 있어요. 가끔은 일정표를 살짝 내려놓고 예상치 못한 순간에도 마음을 열어보면 여행이 한층 더 즐거워질 거예요."
      },
      "spontaneous": {
        "title": "즉흥 모험형 – 발길 따라 움직이는 사람",
        "emoji": "🎒",
        "desc": "정해진 틀보다 그 순간의 기분과 발걸음을 믿는 사람이에요. 덕분에 예상치 못한 장소에서 뜻밖의 즐거움을 자주 만나곤 해요. 가끔은 최소한의 동선만 미리 확인해두면 소중한 시간을 더 알차게 쓸 수 있을 거예요."
      },
      "relax": {
        "title": "힐링 여유형 – 쉬는 것도 여행의 목적인 사람",
        "emoji": "🛋️",
        "desc": "바쁜 일상에서 벗어나 온전히 쉬는 것 자체를 여행의 목적으로 삼는 사람이에요. 무리하지 않고 내 리듬을 지키는 센스가 있어서 여행 후에도 지치지 않아요. 가끔은 숙소 밖으로 한 걸음만 더 나가보면 뜻밖의 즐거움을 만날 수도 있어요."
      },
      "adventure": {
        "title": "모험 탐험형 – 새로운 경험에 몸을 던지는 사람",
        "emoji": "🧭",
        "desc": "낯선 것에 대한 두려움보다 설렘이 더 큰 사람이에요. 새로운 체험을 두려워하지 않는 용기 덕분에 여행이 늘 특별한 이야기로 남아요. 가끔은 체력과 안전도 함께 챙기면서 모험을 즐기면 그 즐거움을 더 오래 누릴 수 있을 거예요."
      },
      "foodie": {
        "title": "맛집 탐방형 – 먹는 것이 곧 여행인 사람",
        "emoji": "🍜",
        "desc": "그 지역의 진짜 매력은 음식에 있다고 믿는 사람이에요. 맛있는 한 끼를 위해 부지런히 움직이는 정성 덕분에 여행의 기억이 더 풍부해져요. 가끔은 다음 식당으로 가는 길에 주변 풍경도 천천히 눈에 담아보면 좋을 것 같아요."
      }
    },
    "intro": "계획표부터 세우는 사람, 발길 닿는 대로 걷는 사람... 여행에서 드러나는 성향은 생각보다 뚜렷해요. 8가지 질문으로 내가 진짜 어떤 여행 스타일인지 확인해보세요.",
    "insight": "내 여행 스타일을 알면 다음 여행이 훨씬 수월해져요. 같이 가는 사람과 스타일이 다르다면 서로의 방식을 미리 공유해보는 것만으로도 여행이 훨씬 편해질 거예요."
  },
  {
    "id": "moviegenre-2",
    "tag": "취향",
    "title": "나의 영화 취향 심리테스트",
    "emoji": "🎬",
    "tagline": "요즘 당신의 마음이 끌리는 이야기는 어떤 장르인가요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "영화를 고를 때 가장 먼저 눈에 들어오는 것은?",
        "options": [
          {
            "text": "예고편 속 설레는 분위기",
            "value": "romance"
          },
          {
            "text": "반전과 팽팽한 긴장감",
            "value": "thriller"
          },
          {
            "text": "유쾌한 리뷰와 웃음 포인트",
            "value": "comedy"
          },
          {
            "text": "평점보다 담긴 메시지와 여운",
            "value": "drama"
          }
        ]
      },
      {
        "text": "친구와 영화를 보고 나와서 가장 하고 싶은 말은?",
        "options": [
          {
            "text": "\"둘이 너무 잘 어울리지 않아?\"",
            "value": "romance"
          },
          {
            "text": "\"그 장면 어떻게 그런 반전이야?\"",
            "value": "thriller"
          },
          {
            "text": "\"진짜 웃겨서 눈물 날 뻔했어\"",
            "value": "comedy"
          },
          {
            "text": "\"그 대사 계속 생각나\"",
            "value": "drama"
          }
        ]
      },
      {
        "text": "영화관에서 가장 몰입하게 되는 순간은?",
        "options": [
          {
            "text": "두 사람의 감정이 교차하는 장면",
            "value": "romance"
          },
          {
            "text": "긴장감이 최고조에 달하는 순간",
            "value": "thriller"
          },
          {
            "text": "예상치 못한 개그 포인트",
            "value": "comedy"
          },
          {
            "text": "인물의 삶이 그대로 담긴 담담한 장면",
            "value": "drama"
          }
        ]
      },
      {
        "text": "영화 속 주인공에게 가장 끌리는 매력은?",
        "options": [
          {
            "text": "진심을 다해 사랑하는 모습",
            "value": "romance"
          },
          {
            "text": "위기를 냉정하게 풀어내는 모습",
            "value": "thriller"
          },
          {
            "text": "유쾌하게 상황을 넘기는 모습",
            "value": "comedy"
          },
          {
            "text": "묵묵히 자신의 삶을 버텨내는 모습",
            "value": "drama"
          }
        ]
      },
      {
        "text": "OTT를 켰을 때 썸네일에 자연스럽게 손이 가는 쪽은?",
        "options": [
          {
            "text": "설레는 분위기의 포스터",
            "value": "romance"
          },
          {
            "text": "어둡고 긴장감 있는 포스터",
            "value": "thriller"
          },
          {
            "text": "밝고 유쾌한 분위기의 포스터",
            "value": "comedy"
          },
          {
            "text": "잔잔하고 현실적인 분위기의 포스터",
            "value": "drama"
          }
        ]
      },
      {
        "text": "영화가 끝난 뒤 여운이 가장 오래 남는 쪽은?",
        "options": [
          {
            "text": "두 사람의 관계가 어떻게 됐을지",
            "value": "romance"
          },
          {
            "text": "그 반전이 어떻게 가능했는지",
            "value": "thriller"
          },
          {
            "text": "자꾸 떠올라서 웃게 되는 장면",
            "value": "comedy"
          },
          {
            "text": "등장인물의 선택이 계속 마음에 남는 것",
            "value": "drama"
          }
        ]
      },
      {
        "text": "스트레스 받는 날 보고 싶은 영화는?",
        "options": [
          {
            "text": "마음이 몽글몽글해지는 이야기",
            "value": "romance"
          },
          {
            "text": "몰입해서 다른 생각이 안 나는 이야기",
            "value": "thriller"
          },
          {
            "text": "머리 비우고 웃을 수 있는 이야기",
            "value": "comedy"
          },
          {
            "text": "내 상황을 돌아보게 하는 담담한 이야기",
            "value": "drama"
          }
        ]
      },
      {
        "text": "주변 사람에게 영화를 추천할 때 나는?",
        "options": [
          {
            "text": "\"너무 설레서 꼭 봐야 해\"",
            "value": "romance"
          },
          {
            "text": "\"긴장감 때문에 숨도 못 쉬었어\"",
            "value": "thriller"
          },
          {
            "text": "\"스트레스 풀기엔 최고야\"",
            "value": "comedy"
          },
          {
            "text": "\"보고 나면 생각이 많아질 거야\"",
            "value": "drama"
          }
        ]
      }
    ],
    "categories": {
      "romance": {
        "title": "로맨스형 – 마음으로 이야기를 보는",
        "emoji": "💕",
        "desc": "당신은 이야기 속 감정의 흐름에 깊이 공감하는 사람이에요. 인물들의 관계와 감정선을 따라가며 자신의 마음도 함께 움직이곤 하죠. 다만 감정에 깊이 몰입할수록, 가끔은 한 발 떨어져 상황을 바라보는 여유도 함께 가져보세요."
      },
      "thriller": {
        "title": "스릴러형 – 긴장 속에서 몰입하는",
        "emoji": "🔎",
        "desc": "복잡한 전개와 팽팽한 긴장감 속에서 오히려 집중력이 살아나는 사람이에요. 상황을 논리적으로 분석하고 다음을 예측하는 걸 즐기는 편이죠. 가끔은 긴장을 내려놓고 아무 생각 없이 편안하게 쉬어가는 시간도 챙겨보세요."
      },
      "comedy": {
        "title": "코미디형 – 가볍게 웃어넘기는",
        "emoji": "😄",
        "desc": "어떤 상황에서도 유쾌함을 찾아내는 밝은 에너지를 가진 사람이에요. 주변 사람들에게 웃음과 활력을 전해주는 존재죠. 다만 가벼운 농담 뒤에 숨겨둔 진짜 감정은 없는지 가끔 스스로에게도 물어봐주세요."
      },
      "drama": {
        "title": "드라마형 – 삶의 결을 들여다보는",
        "emoji": "🎭",
        "desc": "화려함보다 삶의 진짜 모습과 메시지에 마음이 가는 사람이에요. 깊이 생각하고 오래 곱씹는 편이라 작은 장면 하나에도 큰 여운을 느끼곤 하죠. 때로는 생각을 잠시 내려놓고 가볍게 즐기는 여유도 가져보세요."
      }
    },
    "intro": "영화를 고르는 취향에는 그 사람만의 감정 스타일이 숨어있어요. 8가지 질문으로 요즘 당신의 마음이 어떤 이야기에 끌리는지 알아보세요.",
    "insight": "영화 취향은 그날의 기분에 따라 달라지기도 해요. 결과를 통해 지금 내 마음이 어떤 감정을 원하고 있는지, 가볍게 들여다보는 계기로 삼아보세요."
  },
  {
    "id": "spendingstyle",
    "tag": "소비심리",
    "title": "나의 소비 심리 테스트",
    "emoji": "💰",
    "tagline": "나는 돈을 쓸 때 어떤 마음이 움직일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "쇼핑몰이나 마트에서 마음에 드는 물건을 발견했을 때 나는?",
        "options": [
          {
            "text": "일단 바로 장바구니에 담거나 결제한다",
            "value": "impulse"
          },
          {
            "text": "집에 가서 가격과 후기를 더 비교해본다",
            "value": "planner"
          },
          {
            "text": "이게 나한테 어떤 의미가 있을지 먼저 생각한다",
            "value": "value"
          },
          {
            "text": "꼭 필요한 건지 다시 한번 고민한다",
            "value": "saver"
          }
        ]
      },
      {
        "text": "월급이나 용돈을 받으면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "평소 사고 싶었던 걸 바로 지른다",
            "value": "impulse"
          },
          {
            "text": "이번 달 예산을 가계부에 정리한다",
            "value": "planner"
          },
          {
            "text": "나를 위한 의미 있는 경험에 투자할 계획을 세운다",
            "value": "value"
          },
          {
            "text": "일정 금액을 먼저 저축 계좌로 옮긴다",
            "value": "saver"
          }
        ]
      },
      {
        "text": "친구가 \"이거 완전 대박, 꼭 사\"라고 추천하면?",
        "options": [
          {
            "text": "설명을 듣는 순간 이미 결제창을 열고 있다",
            "value": "impulse"
          },
          {
            "text": "리뷰와 가격을 꼼꼼히 비교해보고 결정한다",
            "value": "planner"
          },
          {
            "text": "내 취향과 가치관에 맞는지부터 따져본다",
            "value": "value"
          },
          {
            "text": "\"나한테 꼭 필요한가\"를 가장 먼저 묻는다",
            "value": "saver"
          }
        ]
      },
      {
        "text": "지갑을 열기 전에 가장 먼저 드는 생각은?",
        "options": [
          {
            "text": "\"일단 사고 나중에 생각하자\"",
            "value": "impulse"
          },
          {
            "text": "\"예산 안에서 해결 가능한가\"",
            "value": "planner"
          },
          {
            "text": "\"이게 내 삶을 더 풍요롭게 해줄까\"",
            "value": "value"
          },
          {
            "text": "\"진짜 이거 없이 못 사나\"",
            "value": "saver"
          }
        ]
      },
      {
        "text": "여행을 가게 되면 돈을 쓰는 방식은?",
        "options": [
          {
            "text": "현지에서 마음 가는 대로 즉흥적으로 쓴다",
            "value": "impulse"
          },
          {
            "text": "숙소, 식비, 액티비티 예산을 미리 다 짜둔다",
            "value": "planner"
          },
          {
            "text": "평소 안 해본 특별한 경험에는 아낌없이 쓴다",
            "value": "value"
          },
          {
            "text": "최대한 아끼면서 알짜 여행을 하려 한다",
            "value": "saver"
          }
        ]
      },
      {
        "text": "쇼핑 후 집에 돌아왔을 때 드는 기분은?",
        "options": [
          {
            "text": "\"오늘 완전 만족스러운 쇼핑이었다\"",
            "value": "impulse"
          },
          {
            "text": "\"계획한 대로 잘 샀다\"는 뿌듯함",
            "value": "planner"
          },
          {
            "text": "\"내가 좋아하는 걸 위해 썼으니 후회 없다\"",
            "value": "value"
          },
          {
            "text": "\"그래도 필요한 것만 샀다\"는 안심",
            "value": "saver"
          }
        ]
      },
      {
        "text": "통장 잔액을 확인할 때 나는?",
        "options": [
          {
            "text": "잔액보다 오늘 뭘 샀는지가 먼저 떠오른다",
            "value": "impulse"
          },
          {
            "text": "지출 내역을 카테고리별로 분석해본다",
            "value": "planner"
          },
          {
            "text": "의미 있었던 소비였는지를 돌아본다",
            "value": "value"
          },
          {
            "text": "얼마나 모았는지를 가장 먼저 확인한다",
            "value": "saver"
          }
        ]
      },
      {
        "text": "주변에서 나의 소비 스타일을 한마디로 표현하면?",
        "options": [
          {
            "text": "지르고 보는 스타일",
            "value": "impulse"
          },
          {
            "text": "계산기가 머릿속에 있는 스타일",
            "value": "planner"
          },
          {
            "text": "취향에는 돈을 아끼지 않는 스타일",
            "value": "value"
          },
          {
            "text": "안 쓰는 게 제일 편한 스타일",
            "value": "saver"
          }
        ]
      }
    ],
    "categories": {
      "impulse": {
        "title": "즉흥형 – 마음이 움직이면 바로 지르는 사람",
        "emoji": "🛍️",
        "desc": "마음에 드는 게 눈에 들어오면 망설임 없이 지르는 행동파예요. 그 순간의 만족감과 결단력은 당신만의 매력이지만, 결제 전에 잠깐 장바구니에 담아두고 하루만 기다려보면 통장도 마음도 더 든든해질 거예요."
      },
      "planner": {
        "title": "계획형 – 꼼꼼히 따져보고 쓰는 사람",
        "emoji": "📊",
        "desc": "예산을 세우고 비교하며 합리적으로 돈을 쓰는 똑똑한 소비자예요. 체계적인 관리 덕분에 큰 낭비가 없지만, 너무 재느라 좋은 기회를 놓칠 때도 있으니 가끔은 직감을 믿고 결정해보는 것도 괜찮아요."
      },
      "value": {
        "title": "가치소비형 – 의미 있는 곳에 쓰는 사람",
        "emoji": "💎",
        "desc": "나를 즐겁게 하거나 내 가치관과 맞는 곳에는 아낌없이 지갑을 여는 사람이에요. 돈보다 경험과 의미를 우선하는 태도가 삶을 풍요롭게 만들지만, 가끔은 그 의미가 정말 나에게서 온 건지 한 번 더 점검해보세요."
      },
      "saver": {
        "title": "절약형 – 꼭 필요한 것만 쓰는 사람",
        "emoji": "🐷",
        "desc": "불필요한 지출을 줄이고 차근차근 모으는 데 강한 사람이에요. 그 절제력 덕분에 목돈을 만드는 속도가 빠르지만, 너무 아끼기만 하면 작은 행복을 놓칠 수 있으니 가끔은 나를 위한 소비도 허락해보세요."
      }
    },
    "intro": "같은 월급을 받아도 돈 쓰는 방식은 사람마다 다 다르죠. 8가지 질문으로 나의 소비 심리 유형을 확인해보세요.",
    "insight": "소비 유형을 알면 나에게 맞는 돈 관리법을 찾기가 훨씬 쉬워져요. 즉흥형이라면 장바구니에 담아두고 하루만 기다려보고, 절약형이라면 한 달에 한 번은 나를 위한 소비를 계획해보는 식으로, 내 유형에 맞는 작은 습관부터 시작해보세요."
  },
  {
    "id": "stubborn",
    "tag": "성격",
    "title": "나의 고집 지수 테스트",
    "emoji": "🐂",
    "tagline": "내 생각을 지키는 힘, 나는 어디까지 단단할까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "친구와 의견이 다를 때 나는?",
        "options": [
          {
            "text": "금방 상대 의견에 맞춰준다",
            "value": 1
          },
          {
            "text": "잠깐 고민하다 결국 맞춰준다",
            "value": 2
          },
          {
            "text": "내 생각을 먼저 설명하고 조율해본다",
            "value": 3
          },
          {
            "text": "끝까지 내 생각을 밀고 나간다",
            "value": 4
          }
        ]
      },
      {
        "text": "한번 정한 계획이 틀어지면?",
        "options": [
          {
            "text": "바로 다른 방법을 찾는다",
            "value": 1
          },
          {
            "text": "아쉽지만 금방 받아들인다",
            "value": 2
          },
          {
            "text": "되돌릴 방법을 한 번 더 찾아본다",
            "value": 3
          },
          {
            "text": "원래 계획대로 밀어붙이려 한다",
            "value": 4
          }
        ]
      },
      {
        "text": "새로운 방식을 추천받으면?",
        "options": [
          {
            "text": "바로 시도해본다",
            "value": 1
          },
          {
            "text": "괜찮아 보이면 바꿔본다",
            "value": 2
          },
          {
            "text": "익숙한 방식이 편해서 고민한다",
            "value": 3
          },
          {
            "text": "내 방식이 맞다고 생각해 잘 안 바꾼다",
            "value": 4
          }
        ]
      },
      {
        "text": "토론에서 내 주장이 틀렸다는 걸 알게 되면?",
        "options": [
          {
            "text": "바로 인정하고 사과한다",
            "value": 1
          },
          {
            "text": "금방 인정한다",
            "value": 2
          },
          {
            "text": "조금 시간을 두고 인정한다",
            "value": 3
          },
          {
            "text": "쉽게 인정하기 싫다",
            "value": 4
          }
        ]
      },
      {
        "text": "식당에서 메뉴를 고를 때 나는?",
        "options": [
          {
            "text": "아무거나 잘 먹어서 상대 의견을 따른다",
            "value": 1
          },
          {
            "text": "추천해주면 그걸로 정한다",
            "value": 2
          },
          {
            "text": "먹고 싶은 게 있으면 말해본다",
            "value": 3
          },
          {
            "text": "한번 정한 메뉴는 잘 안 바꾼다",
            "value": 4
          }
        ]
      },
      {
        "text": "가까운 사람이 조언을 해주면?",
        "options": [
          {
            "text": "적극적으로 받아들인다",
            "value": 1
          },
          {
            "text": "귀 기울여 듣고 반영한다",
            "value": 2
          },
          {
            "text": "들어보지만 내 방식대로 할 때가 많다",
            "value": 3
          },
          {
            "text": "결국 내 뜻대로 한다",
            "value": 4
          }
        ]
      },
      {
        "text": "좋아하는 스타일이 유행과 다르면?",
        "options": [
          {
            "text": "유행을 따라 쉽게 바꾼다",
            "value": 1
          },
          {
            "text": "궁금하면 시도해본다",
            "value": 2
          },
          {
            "text": "내 스타일을 유지하되 가끔 섞는다",
            "value": 3
          },
          {
            "text": "무조건 내 스타일을 고수한다",
            "value": 4
          }
        ]
      },
      {
        "text": "\"그건 아닌 것 같아\"라는 말을 들으면?",
        "options": [
          {
            "text": "바로 다시 생각해본다",
            "value": 1
          },
          {
            "text": "일단 듣고 받아들인다",
            "value": 2
          },
          {
            "text": "내 입장도 설명하며 대화한다",
            "value": 3
          },
          {
            "text": "속으로 반박하며 생각을 바꾸지 않는다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "유연한 바람개비형",
        "emoji": "🍃",
        "desc": "다른 사람의 의견을 열린 마음으로 받아들이는 유연함이 가장 큰 매력이에요. 상황에 맞춰 빠르게 적응하는 능력은 분명한 강점이지만, 가끔은 내 생각을 끝까지 밀어붙여 보는 연습도 스스로를 더 단단하게 만들어줄 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "균형 잡힌 조율형",
        "emoji": "⚖️",
        "desc": "내 생각과 다른 사람의 의견 사이에서 균형을 잘 잡는 편이에요. 상황에 따라 유연하게 조율하면서도 중요한 순간엔 내 뜻을 지킬 줄 아는 안정적인 스타일이죠. 이 균형감을 믿고, 정말 중요한 가치에는 조금 더 자신 있게 목소리를 내보세요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "단단한 주관형",
        "emoji": "🌳",
        "desc": "확고한 기준과 주관을 가지고 살아가는 사람이에요. 쉽게 흔들리지 않는 중심이 있어서 주변 사람들에게 믿음을 주는 편이죠. 다만 가끔은 상대의 의견에 조금 더 귀를 기울여보면 관계가 한층 더 부드러워질 수 있어요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "철벽 고집형",
        "emoji": "🐂",
        "desc": "한번 정한 생각과 방향은 끝까지 밀고 나가는 뚜렷한 소신의 소유자예요. 그 단단한 의지 덕분에 목표를 이뤄내는 힘이 크지만, 가까운 사람의 의견을 한 번 더 들어보는 여유를 더하면 관계도 목표 달성도 한층 수월해질 거예요."
      }
    ],
    "intro": "누구나 자기만의 기준과 생각이 있지만, 그 생각을 지키는 정도는 사람마다 달라요. 8가지 질문으로 내 안에 숨어있는 고집의 정도를 가볍게 확인해보세요.",
    "insight": "고집이 세다는 건 나쁜 게 아니라 뚜렷한 기준이 있다는 뜻이기도 해요. 중요한 건 언제 내 생각을 지키고 언제 유연해질지 스스로 선택하는 것, 오늘 결과를 보며 그 균형점을 한번 생각해보세요."
  },
  {
    "id": "competitive",
    "tag": "승부욕",
    "title": "나의 승부욕 지수 테스트",
    "emoji": "⚔️",
    "tagline": "게임이든 일이든, 지는 건 절대 못 참는 편인가요? 숨어 있는 승부욕 지수를 확인해보세요!",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "보드게임이나 카드게임을 할 때 나는?",
        "options": [
          {
            "text": "그냥 즐기면서 한다",
            "value": 1
          },
          {
            "text": "이기면 좋지만 크게 신경 안 쓴다",
            "value": 2
          },
          {
            "text": "이기고 싶은 마음이 꽤 크다",
            "value": 3
          },
          {
            "text": "무조건 이겨야 한다는 생각이 든다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구가 같은 분야에서 나보다 좋은 성과를 냈을 때 드는 감정은?",
        "options": [
          {
            "text": "특별한 감정이 들지 않는다",
            "value": 1
          },
          {
            "text": "조금 부럽지만 금방 잊는다",
            "value": 2
          },
          {
            "text": "나도 더 잘하고 싶어진다",
            "value": 3
          },
          {
            "text": "반드시 따라잡아야겠다는 생각이 든다",
            "value": 4
          }
        ]
      },
      {
        "text": "팀 프로젝트에서 내가 맡은 부분이 다른 팀보다 못한 평가를 받으면?",
        "options": [
          {
            "text": "그럴 수도 있지 하고 넘긴다",
            "value": 1
          },
          {
            "text": "조금 신경 쓰이지만 넘어간다",
            "value": 2
          },
          {
            "text": "다음엔 꼭 더 잘하겠다고 다짐한다",
            "value": 3
          },
          {
            "text": "자존심이 상해서 밤새 보완한다",
            "value": 4
          }
        ]
      },
      {
        "text": "운동이나 스포츠 경기에서 지고 있을 때?",
        "options": [
          {
            "text": "그냥 즐기는 데 의미를 둔다",
            "value": 1
          },
          {
            "text": "아쉽지만 결과를 받아들인다",
            "value": 2
          },
          {
            "text": "끝까지 역전을 노리며 집중한다",
            "value": 3
          },
          {
            "text": "끝날 때까지 악착같이 매달린다",
            "value": 4
          }
        ]
      },
      {
        "text": "퀴즈나 상식 대결에서 오답을 내면?",
        "options": [
          {
            "text": "재미로 한 거니까 신경 안 쓴다",
            "value": 1
          },
          {
            "text": "조금 아쉽지만 금방 넘긴다",
            "value": 2
          },
          {
            "text": "정답을 찾아보고 기억해둔다",
            "value": 3
          },
          {
            "text": "왜 틀렸는지 분석하고 다음엔 꼭 맞히려 한다",
            "value": 4
          }
        ]
      },
      {
        "text": "나보다 어린 사람이나 후배가 나를 이기면?",
        "options": [
          {
            "text": "흔쾌히 축하해준다",
            "value": 1
          },
          {
            "text": "대단하다고 인정한다",
            "value": 2
          },
          {
            "text": "자극이 돼서 더 열심히 하게 된다",
            "value": 3
          },
          {
            "text": "자존심이 상해서 재대결을 신청한다",
            "value": 4
          }
        ]
      },
      {
        "text": "평소 내 성격을 한마디로 하면?",
        "options": [
          {
            "text": "결과보다 과정이 중요한 사람",
            "value": 1
          },
          {
            "text": "무난하게 흘러가는 걸 좋아하는 사람",
            "value": 2
          },
          {
            "text": "목표를 정하면 끝까지 해내는 사람",
            "value": 3
          },
          {
            "text": "1등이 아니면 아쉬운 사람",
            "value": 4
          }
        ]
      },
      {
        "text": "내기(커피, 밥값 등)를 하게 되면?",
        "options": [
          {
            "text": "내기 자체를 별로 안 좋아한다",
            "value": 1
          },
          {
            "text": "재미로 가볍게 참여한다",
            "value": 2
          },
          {
            "text": "이기기 위해 나름 전략을 세운다",
            "value": 3
          },
          {
            "text": "반드시 이겨서 사게 만들어야 한다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "느긋한 평화주의형 – 승부보다 즐거움이 먼저",
        "emoji": "🌿",
        "desc": "경쟁보다 과정 자체를 즐기는 편이에요. 이기고 지는 것에 크게 얽매이지 않아서 주변 사람들과의 관계가 편안하고 여유롭게 느껴져요. 가끔은 작은 목표를 세워 도전해보는 것도 새로운 즐거움이 될 수 있어요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "균형 잡힌 여유형 – 적당히 즐기는 승부욕",
        "emoji": "😊",
        "desc": "이기면 좋지만 지더라도 크게 흔들리지 않는 안정적인 균형감을 가지고 있어요. 상황에 따라 유연하게 경쟁심을 조절할 수 있는 건 큰 장점이에요. 때로는 조금 더 몰입해보는 것도 성취감을 키우는 데 도움이 될 거예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "열정 가득 승부사형 – 목표 앞에선 진지해지는 사람",
        "emoji": "🔥",
        "desc": "목표가 생기면 눈빛이 달라지는 사람이에요. 이 열정과 끈기 덕분에 많은 성과를 이뤄내는 편이지만, 가끔은 작은 일에도 너무 진지해질 때가 있어요. 승부가 아닌 순간에는 조금 힘을 빼고 즐기는 여유도 챙겨보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "타고난 승부사 – 지는 걸 못 참는 사람",
        "emoji": "🏆",
        "desc": "이기고 싶은 마음이 누구보다 강한 사람이에요. 이 강한 승부욕이 목표를 이루는 큰 원동력이 되지만, 주변 사람들은 가끔 그 진지함에 부담을 느낄 수도 있어요. 승부가 아닌 사소한 순간에는 결과보다 함께하는 시간 자체를 즐기는 연습을 해보세요."
      }
    ],
    "intro": "작은 게임에도 괜히 이기고 싶어지는 순간이 있죠. 8가지 질문으로 내 안에 숨어 있는 승부욕의 크기를 확인해보세요.",
    "insight": "승부욕은 나를 움직이게 하는 좋은 원동력이 될 수도 있지만, 관계를 피곤하게 만들 수도 있어요. 점수가 높게 나왔다면 '꼭 이겨야 하는 순간'과 '그냥 즐기면 되는 순간'을 구분하는 연습을 해보면 더 편안한 관계를 만들 수 있어요."
  },
  {
    "id": "spending-2",
    "tag": "소비심리",
    "title": "나의 소비 습관 테스트",
    "emoji": "💳",
    "tagline": "돈을 쓸 때 진짜 나의 소비 성향은 어떤 타입일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어온 날, 나는?",
        "options": [
          {
            "text": "\"오늘은 맘껏 쓰는 날!\" 하고 바로 쓴다",
            "value": "flex"
          },
          {
            "text": "자동저축부터 챙기고 남은 돈만 쓴다",
            "value": "saver"
          },
          {
            "text": "이번 달 쓸 돈을 항목별로 미리 나눈다",
            "value": "planner"
          },
          {
            "text": "통장 잔고만 확인하고 딱히 계획은 없다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "쇼핑몰에서 마음에 드는 옷을 발견했다면?",
        "options": [
          {
            "text": "기분 전환 겸 바로 결제한다",
            "value": "flex"
          },
          {
            "text": "비슷한 걸 이미 가지고 있나 생각해본다",
            "value": "saver"
          },
          {
            "text": "리뷰와 가격을 꼼꼼히 비교해보고 결정한다",
            "value": "planner"
          },
          {
            "text": "\"예쁘다!\" 싶으면 일단 담고 본다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "친구들과의 모임에서 밥값을 낼 때 나는?",
        "options": [
          {
            "text": "\"오늘은 내가 쏠게!\" 하고 먼저 계산한다",
            "value": "flex"
          },
          {
            "text": "더치페이로 깔끔하게 나눈다",
            "value": "saver"
          },
          {
            "text": "다음 모임엔 누가 낼지 미리 생각해둔다",
            "value": "planner"
          },
          {
            "text": "분위기 봐서 그냥 즉흥적으로 계산한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "갖고 싶은 물건이 있는데 가격이 좀 비싸다면?",
        "options": [
          {
            "text": "그만큼 가치 있으면 산다",
            "value": "flex"
          },
          {
            "text": "세일 기간까지 기다린다",
            "value": "saver"
          },
          {
            "text": "한 달 예산에 넣어서 계획적으로 모은다",
            "value": "planner"
          },
          {
            "text": "고민하다가 결국 못 참고 바로 산다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "지난달 소비 내역을 보면 드는 생각은?",
        "options": [
          {
            "text": "그만큼 즐겁게 썼으니 후회 없다",
            "value": "flex"
          },
          {
            "text": "어디서 더 줄일 수 있을지 분석한다",
            "value": "saver"
          },
          {
            "text": "예산대로 잘 지켰는지 확인한다",
            "value": "planner"
          },
          {
            "text": "\"내가 언제 이걸 다 샀지?\" 하고 놀란다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "여행을 간다면 나의 소비 스타일은?",
        "options": [
          {
            "text": "가서 쓸 생각에 숙소나 맛집은 아끼지 않는다",
            "value": "flex"
          },
          {
            "text": "숙소나 항공권부터 최대한 저렴하게 찾는다",
            "value": "saver"
          },
          {
            "text": "일정별 예산을 미리 짜서 그 안에서 쓴다",
            "value": "planner"
          },
          {
            "text": "현지에서 즉흥적으로 쓸 곳을 정한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "할인(세일) 소식을 들으면?",
        "options": [
          {
            "text": "꼭 필요한 건 아니지만 기분 좋게 장바구니에 담는다",
            "value": "flex"
          },
          {
            "text": "평소 필요했던 걸 저렴하게 사서 뿌듯하다",
            "value": "saver"
          },
          {
            "text": "할인 목록을 보고 필요한 것만 체크해둔다",
            "value": "planner"
          },
          {
            "text": "할인 소식에 이끌려 충동구매한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "주변에서 나의 소비 스타일을 본다면?",
        "options": [
          {
            "text": "\"돈 쓸 때는 화끈하게 쓰는 사람\"",
            "value": "flex"
          },
          {
            "text": "\"알뜨미 절약왕\"",
            "value": "saver"
          },
          {
            "text": "\"계획적이고 똑똑하게 쓰는 사람\"",
            "value": "planner"
          },
          {
            "text": "\"그때그때 마음대로 쓰는 사람\"",
            "value": "impulse"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 화끈한 통큰 소비파",
        "emoji": "💸",
        "desc": "돈을 쓸 때 망설임이 적고, 나와 주변 사람을 기쁘게 하는 데 아낌없이 쓰는 타입이에요. 그 순간의 행복과 경험에 가치를 두는 당신 덕분에 주변 사람들도 즐거운 순간을 많이 누려요. 다만 큰 지출 전에 한 번만 더 생각해보는 습관을 들이면, 플렉스의 즐거움을 더 오래 누릴 수 있을 거예요."
      },
      "saver": {
        "title": "알짠형 – 알뜨미 절약파",
        "emoji": "🐷",
        "desc": "돈을 모으고 지키는 데 강한 타입이에요. 작은 돈도 소중히 여기고 꼼꼼히 비교하는 습관 덕분에 든든한 저축을 차근차근 쌓아가고 있을 거예요. 가끔은 꼭 필요한 곳에는 과감하게 써보는 것도 삶의 만족을 높이는 데 도움이 될 수 있어요."
      },
      "planner": {
        "title": "계획형 – 똑똑한 소비 설계자",
        "emoji": "📊",
        "desc": "예산을 세우고 그 안에서 합리적으로 소비하는 데 강한 타입이에요. 미리 계획하는 습관 덕분에 큰 지출에도 당황하지 않고 안정적으로 돈을 관리할 수 있어요. 가끔은 계획에서 벗어나 즉흥적인 즐거움을 스스로에게 허락해주는 것도 삶에 활력을 더해줄 거예요."
      },
      "impulse": {
        "title": "지름신형 – 즉흥 소비파",
        "emoji": "🛍️",
        "desc": "마음이 움직이는 순간 솔직하게 반응하는 타입이에요. 설레는 걸 발견하면 바로 행동으로 옮기는 추진력이 있어서 삶이 지루할 틈이 없어요. 다만 결제 전에 하루만 생각할 시간을 가지면, 더 만족스러운 소비를 할 수 있을 거예요."
      }
    },
    "intro": "돈을 쓰는 방식에는 저마다 다른 심리가 숨어있어요. 8가지 질문으로 나는 플렉스형, 알짠형, 계획형, 지름신형 중 어떤 소비 스타일에 가까운지 확인해보세요.",
    "insight": "소비 스타일에 정답은 없지만, 내 패턴을 알면 돈과의 관계를 더 건강하게 만들 수 있어요. 플렉스형이라면 큰 지출 전 하루만 더 고민해보고, 알짠형이라면 가끔은 나를 위한 소비도 허락해주는 식으로 균형을 찾아보세요. 계획형은 가끔 즉흥적인 선택도 즐겨보고, 지름신형은 결제 전 '하루 유예'를 걸어보면 좋아요."
  },
  {
    "id": "phonehabit",
    "tag": "라이프",
    "title": "나의 스마트폰 사용 습관 테스트",
    "emoji": "📱",
    "tagline": "하루 종일 손에서 놓지 않는 폰, 나는 어떻게 쓰고 있을까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "아침에 눈을 뜨면 가장 먼저 하는 행동은?",
        "options": [
          {
            "text": "쌓인 알림부터 전부 확인한다",
            "value": "notify"
          },
          {
            "text": "날씨, 메시지, SNS를 동시에 훑어본다",
            "value": "multi"
          },
          {
            "text": "알람만 끄고 잠시 그대로 둔다",
            "value": "offline"
          },
          {
            "text": "눈 뜬 채로 피드를 한참 넘겨본다",
            "value": "scroll"
          }
        ]
      },
      {
        "text": "메시지 알림이 뜨면 나는?",
        "options": [
          {
            "text": "하던 일을 멈추고 바로 확인한다",
            "value": "notify"
          },
          {
            "text": "하던 일을 하면서 틈틈이 확인한다",
            "value": "multi"
          },
          {
            "text": "나중에 시간 날 때 한꺼번에 확인한다",
            "value": "offline"
          },
          {
            "text": "답장하다 다른 앱까지 열어본다",
            "value": "scroll"
          }
        ]
      },
      {
        "text": "밥 먹을 때 폰은?",
        "options": [
          {
            "text": "옆에 두고 알림 오면 바로 본다",
            "value": "notify"
          },
          {
            "text": "영상을 보면서 같이 먹는다",
            "value": "multi"
          },
          {
            "text": "가방이나 다른 곳에 치워둔다",
            "value": "offline"
          },
          {
            "text": "먹으면서 피드를 계속 넘긴다",
            "value": "scroll"
          }
        ]
      },
      {
        "text": "잠자리에 누운 후 모습은?",
        "options": [
          {
            "text": "마지막 알림까지 확인하고 눈을 감는다",
            "value": "notify"
          },
          {
            "text": "음악 틀고 다른 앱도 켜둔 채 잔다",
            "value": "multi"
          },
          {
            "text": "충전기에 꽂아두고 바로 잔다",
            "value": "offline"
          },
          {
            "text": "짧은 영상을 보다 시간을 훌쩍 넘긴다",
            "value": "scroll"
          }
        ]
      },
      {
        "text": "잠깐 심심할 때 나는?",
        "options": [
          {
            "text": "혹시 온 연락이 있나 바로 확인한다",
            "value": "notify"
          },
          {
            "text": "여러 앱을 왔다갔다 하며 시간을 보낸다",
            "value": "multi"
          },
          {
            "text": "폰 대신 다른 걸 하며 보낸다",
            "value": "offline"
          },
          {
            "text": "짧은 영상 하나만 보려다 한참 본다",
            "value": "scroll"
          }
        ]
      },
      {
        "text": "하루 사용 시간 알림(스크린타임)을 보면?",
        "options": [
          {
            "text": "생각보다 많아서 깜짝 놀란다",
            "value": "notify"
          },
          {
            "text": "여러 앱에 골고루 나뉘어 있다",
            "value": "multi"
          },
          {
            "text": "별로 신경 쓰지 않거나 적게 나온다",
            "value": "offline"
          },
          {
            "text": "한 앱에서 유독 시간이 몰려 있다",
            "value": "scroll"
          }
        ]
      },
      {
        "text": "사람들과 같이 있을 때 폰은?",
        "options": [
          {
            "text": "대화 중에도 와있는 연락은 바로 챙긴다",
            "value": "notify"
          },
          {
            "text": "대화하면서 틈틈이 확인한다",
            "value": "multi"
          },
          {
            "text": "가방에 넣어두고 거의 안 본다",
            "value": "offline"
          },
          {
            "text": "대화가 끊기면 금방 피드를 넘긴다",
            "value": "scroll"
          }
        ]
      },
      {
        "text": "폰을 집에 두고 나온 걸 깨달으면?",
        "options": [
          {
            "text": "연락을 못 받을까 봐 불안하다",
            "value": "notify"
          },
          {
            "text": "할 일이 꼬인 것 같아 답답하다",
            "value": "multi"
          },
          {
            "text": "오히려 홀가분한 기분이 든다",
            "value": "offline"
          },
          {
            "text": "뭘 봐야 할지 몰라 허전하다",
            "value": "scroll"
          }
        ]
      }
    ],
    "categories": {
      "notify": {
        "title": "알림 집착형 – 연결에 예민한 사람",
        "emoji": "🔔",
        "desc": "누군가와의 연결이 끊기지 않길 바라는 마음이 큰 사람이에요. 그만큼 주변 사람들의 상황을 빠르게 챙기고 반응하는 센스가 있지만, 모든 알림에 즉시 반응하다 보면 쉽게 피로해질 수 있어요. 하루 몇 번은 알림을 끄고 나만의 시간을 지켜보세요."
      },
      "multi": {
        "title": "멀티형 – 동시에 여러 걸 다루는 사람",
        "emoji": "🔀",
        "desc": "여러 가지 일을 동시에 처리하는 데 익숙한 효율파예요. 폰 하나로 정보도 챙기고 소통도 하는 멀티태스킹 능력이 뛰어나지만, 정작 한 가지에 깊이 집중하는 시간이 부족해질 수 있어요. 하루 한 번쯤은 폰을 내려두고 한 가지에만 몰입해보세요."
      },
      "offline": {
        "title": "디지털 디톡스형 – 거리 두기의 고수",
        "emoji": "🌿",
        "desc": "폰과 적당한 거리를 두는 법을 이미 알고 있는 사람이에요. 그 여유 덕분에 눈앞의 순간에 더 잘 집중할 수 있지만, 가끔은 중요한 연락을 놓치고 뒤늦게 확인할 때도 있을 거예요. 중요한 약속이나 연락만큼은 알림을 따로 챙겨두면 좋아요."
      },
      "scroll": {
        "title": "무한스크롤형 – 몰입력 최고의 콘텐츠 러버",
        "emoji": "🌀",
        "desc": "흥미로운 콘텐츠에 몰입하는 능력이 남다른 사람이에요. 그만큼 새로운 정보와 트렌드를 빠르게 흡수하지만, '조금만 더' 하다가 시간이 훌쩍 지나버리는 경우가 많을 거예요. 보고 싶은 콘텐츠를 미리 정해두고 시작하면 스크롤이 조금 더 가벼워질 거예요."
      }
    },
    "intro": "눈뜨자마자 손에 쥐고, 잠들기 직전까지 놓지 않는 폰. 8가지 질문으로 나의 스마트폰 사용 습관을 들여다봐요.",
    "insight": "스마트폰 습관에 정답은 없지만, 내 패턴을 알아두면 필요할 때 스스로 조절하기가 훨씬 쉬워져요. 알림 집착형이라면 '방해금지' 모드를, 멀티형이라면 몰입 타이머를, 무한스크롤형이라면 앱별 시간 제한을 걸어보는 것부터 시작해보세요."
  },
  {
    "id": "empathy-2",
    "tag": "공감력",
    "title": "나의 공감능력 테스트",
    "emoji": "🫂",
    "tagline": "다른 사람의 마음을 얼마나 깊이 느끼고 이해하고 있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "친구가 힘든 일을 이야기할 때 나는?",
        "options": [
          {
            "text": "내가 겪었던 비슷한 일을 먼저 얘기한다",
            "value": 1
          },
          {
            "text": "어떻게 해결하면 좋을지부터 생각한다",
            "value": 2
          },
          {
            "text": "그 사람의 감정에 집중해서 들어준다",
            "value": 3
          },
          {
            "text": "마치 내 일처럼 마음이 저려온다",
            "value": 4
          }
        ]
      },
      {
        "text": "영화나 드라마를 볼 때 나는?",
        "options": [
          {
            "text": "줄거리 전개에 더 집중한다",
            "value": 1
          },
          {
            "text": "인물의 상황은 이해하지만 감정엔 크게 안 흔들린다",
            "value": 2
          },
          {
            "text": "주인공의 감정을 따라가며 몰입한다",
            "value": 3
          },
          {
            "text": "등장인물이 울면 나도 같이 눈물이 난다",
            "value": 4
          }
        ]
      },
      {
        "text": "낯선 사람이 길에서 넘어졌다면?",
        "options": [
          {
            "text": "다친 데 없는지 눈으로만 살핀다",
            "value": 1
          },
          {
            "text": "주변에 도와줄 사람이 있는지 둘러본다",
            "value": 2
          },
          {
            "text": "괜찮은지 다가가서 물어본다",
            "value": 3
          },
          {
            "text": "순간 나도 모르게 몸이 움찔하며 걱정이 앞선다",
            "value": 4
          }
        ]
      },
      {
        "text": "대화 중 상대 표정이 평소와 다르면?",
        "options": [
          {
            "text": "별로 신경 쓰지 않는다",
            "value": 1
          },
          {
            "text": "나중에 괜찮은지 슬쩍 물어본다",
            "value": 2
          },
          {
            "text": "바로 무슨 일 있냐고 물어본다",
            "value": 3
          },
          {
            "text": "말하지 않아도 분위기만으로 금방 눈치챈다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가 화를 내는 모습을 보면?",
        "options": [
          {
            "text": "왜 저러는지 이해가 잘 안 된다",
            "value": 1
          },
          {
            "text": "그럴 수도 있겠다고 담담하게 생각한다",
            "value": 2
          },
          {
            "text": "그 사람의 입장을 헤아려본다",
            "value": 3
          },
          {
            "text": "화난 이유를 듣기도 전에 마음이 쓰인다",
            "value": 4
          }
        ]
      },
      {
        "text": "뉴스에서 어려운 사람들의 사연을 보면?",
        "options": [
          {
            "text": "안타깝지만 금방 잊는다",
            "value": 1
          },
          {
            "text": "잠깐 마음이 쓰이고 지나간다",
            "value": 2
          },
          {
            "text": "계속 생각나서 마음이 무겁다",
            "value": 3
          },
          {
            "text": "나도 모르게 눈물이 날 때가 많다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구와 다투고 난 뒤 가장 먼저 드는 생각은?",
        "options": [
          {
            "text": "누가 맞고 틀렸는지가 궁금하다",
            "value": 1
          },
          {
            "text": "내 입장을 어떻게 설명할지 고민한다",
            "value": 2
          },
          {
            "text": "상대가 왜 그렇게 느꼈을지 생각해본다",
            "value": 3
          },
          {
            "text": "상대가 얼마나 상처받았을지부터 마음이 쓰인다",
            "value": 4
          }
        ]
      },
      {
        "text": "주변 사람들이 나에게 자주 하는 말은?",
        "options": [
          {
            "text": "\"넌 참 냉정하게 판단을 잘해\"",
            "value": 1
          },
          {
            "text": "\"침착해서 좋아\"",
            "value": 2
          },
          {
            "text": "\"네 얘기 들으면 위로가 돼\"",
            "value": 3
          },
          {
            "text": "\"너랑 있으면 다 이해받는 느낌이야\"",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "독립형 공감 – 거리를 두고 보는 마음",
        "emoji": "🧊",
        "desc": "당신은 감정에 휩쓸리기보다 상황을 객관적으로 바라보는 힘이 있어요. 덕분에 침착하게 조언하고 현실적인 도움을 줄 수 있지만, 가끔은 해결책보다 상대의 감정 자체에 조금 더 머물러주는 연습을 해보면 관계가 한층 깊어질 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "균형형 공감 – 적당한 거리의 따뜻함",
        "emoji": "🌤️",
        "desc": "상황에 따라 공감과 거리 두기를 적절히 오갈 수 있는 균형 잡힌 사람이에요. 상대를 이해하려는 마음은 충분하니, 가끔은 해결책을 주기보다 그냥 들어주는 것만으로도 충분하다는 걸 기억해보세요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "따뜻한 공감형 – 마음을 잘 알아채는 사람",
        "emoji": "💛",
        "desc": "상대의 감정을 빠르게 알아채고 진심으로 함께 느끼는 따뜻한 사람이에요. 주변 사람들에게 큰 위로가 되지만, 다른 사람의 감정에 너무 깊이 들어가 지치지 않도록 가끔은 나를 위한 거리 두기도 필요해요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "깊은 공감형 – 마음까지 함께 느끼는 사람",
        "emoji": "🫂",
        "desc": "다른 사람의 감정을 내 것처럼 생생하게 느끼는, 공감 능력이 아주 뛰어난 사람이에요. 그 섬세함이 큰 장점이지만, 감정이 쉽게 전이되는 만큼 스스로의 감정과 타인의 감정을 구분하는 연습도 함께 해보세요."
      }
    ],
    "intro": "누군가의 마음을 읽어내는 능력은 사람마다 다르게 발달해 있어요. 8가지 질문으로 나의 공감 능력이 어느 정도인지 확인해보세요.",
    "insight": "공감 능력은 타고나는 것이 아니라 대화와 경험을 통해 키울 수 있는 힘이에요. 점수가 낮게 나왔다면 상대의 말을 끝까지 들어주는 연습부터 시작해보고, 점수가 높게 나왔다면 타인의 감정에 지치지 않도록 나만의 회복 시간을 챙기는 것도 잊지 마세요."
  },
  {
    "id": "communication",
    "tag": "소통",
    "title": "나의 대화 스타일 테스트",
    "emoji": "💬",
    "tagline": "말할 때, 들을 때 드러나는 진짜 내 모습은 어떤 스타일일까요?",
    "type": "category",
    "questions": [
      {
        "text": "회의나 모임에서 의견을 말할 때 나는?",
        "options": [
          {
            "text": "생각을 바로 직설적으로 말한다",
            "value": "direct"
          },
          {
            "text": "분위기를 살피며 부드럽게 돌려 말한다",
            "value": "cushion"
          },
          {
            "text": "다른 사람 의견을 먼저 충분히 듣는다",
            "value": "listener"
          },
          {
            "text": "분위기를 풀어주는 말로 시작한다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "친구가 고민을 털어놓으면 나는?",
        "options": [
          {
            "text": "바로 해결책이나 조언을 준다",
            "value": "direct"
          },
          {
            "text": "공감의 말을 먼저 건네고 조심스레 의견을 덧붙인다",
            "value": "cushion"
          },
          {
            "text": "판단 없이 끝까지 들어준다",
            "value": "listener"
          },
          {
            "text": "가볍게 웃게 만들어서 기분을 풀어준다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "상대방의 말이나 행동이 서운했을 때?",
        "options": [
          {
            "text": "그 자리에서 솔직하게 말한다",
            "value": "direct"
          },
          {
            "text": "시간을 두고 돌려서 이야기한다",
            "value": "cushion"
          },
          {
            "text": "일단 속으로 삭이고 지켜본다",
            "value": "listener"
          },
          {
            "text": "장난처럼 웃으며 슬쩍 티를 낸다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "메시지를 보낼 때 나의 스타일은?",
        "options": [
          {
            "text": "용건만 간단명료하게 쓴다",
            "value": "direct"
          },
          {
            "text": "이모티콘이나 완곡한 표현을 많이 쓴다",
            "value": "cushion"
          },
          {
            "text": "상대 메시지 톤에 맞춰서 맞춘다",
            "value": "listener"
          },
          {
            "text": "농담이나 드립을 자주 섞는다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "단체 대화방에서 나의 역할은?",
        "options": [
          {
            "text": "할 말은 바로바로 하는 사람",
            "value": "direct"
          },
          {
            "text": "눈치껏 분위기를 맞추는 사람",
            "value": "cushion"
          },
          {
            "text": "조용히 읽고 필요할 때만 말하는 사람",
            "value": "listener"
          },
          {
            "text": "리액션과 드립으로 분위기를 살리는 사람",
            "value": "mood"
          }
        ]
      },
      {
        "text": "의견이 다른 사람과 대화할 때?",
        "options": [
          {
            "text": "내 생각을 명확히 밀고 나간다",
            "value": "direct"
          },
          {
            "text": "상대 입장을 먼저 존중하며 말을 고른다",
            "value": "cushion"
          },
          {
            "text": "왜 그렇게 생각하는지 질문부터 한다",
            "value": "listener"
          },
          {
            "text": "너무 무거워지지 않게 가볍게 풀어간다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "전화 통화와 문자 중 더 편한 쪽은?",
        "options": [
          {
            "text": "전화로 빠르게 끝내는 게 편하다",
            "value": "direct"
          },
          {
            "text": "문자로 생각을 정리해서 보내는 게 편하다",
            "value": "cushion"
          },
          {
            "text": "상대가 편한 방식에 맞춘다",
            "value": "listener"
          },
          {
            "text": "영상통화나 음성메시지로 재밌게 주고받는 게 좋다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "대화가 끝난 후 나에게 더 중요한 것은?",
        "options": [
          {
            "text": "결론이 명확히 났는지",
            "value": "direct"
          },
          {
            "text": "서로 기분이 상하지 않았는지",
            "value": "cushion"
          },
          {
            "text": "상대의 마음을 잘 이해했는지",
            "value": "listener"
          },
          {
            "text": "즐겁고 유쾌했는지",
            "value": "mood"
          }
        ]
      }
    ],
    "categories": {
      "direct": {
        "title": "직진형 – 명쾌한 소통가",
        "emoji": "🗣️",
        "desc": "생각을 숨기지 않고 바로 전달하는 사람이에요. 대화가 빙빙 돌지 않아서 상대는 내 의도를 빠르게 파악할 수 있어요. 다만 직설적인 표현이 날카롭게 들릴 때도 있으니, 전달하기 전에 한 번만 톤을 부드럽게 다듬어보세요."
      },
      "cushion": {
        "title": "완충형 – 배려 섞인 말랑이",
        "emoji": "🌷",
        "desc": "상대의 기분까지 헤아려서 말을 고르는 사람이에요. 그 덕분에 대화 자리가 편안하고 상처받는 사람이 적어요. 다만 말을 너무 많이 돌리다 보면 핵심이 흐려질 수 있으니, 중요한 순간엔 조금 더 분명하게 말해보세요."
      },
      "listener": {
        "title": "경청형 – 마음을 읽는 귀",
        "emoji": "👂",
        "desc": "말보다 듣는 것에 먼저 마음을 쓰는 사람이에요. 상대는 내 앞에서 편하게 이야기를 풀어놓을 수 있어서 깊은 신뢰를 쌓기 좋아요. 다만 내 생각이나 감정을 표현하는 데는 소극적일 수 있으니, 가끔은 먼저 속마음을 꺼내보세요."
      },
      "mood": {
        "title": "분위기형 – 대화의 분위기 메이커",
        "emoji": "🎈",
        "desc": "말 한마디로 분위기를 가볍고 즐겁게 만드는 사람이에요. 덕분에 어색한 자리도 금방 풀리고 사람들이 곁에 있고 싶어해요. 다만 진지한 이야기까지 유머로 넘기면 가벼운 사람으로 오해받을 수 있으니, 중요한 순간엔 진지함도 보여주세요."
      }
    },
    "intro": "대화를 나눌 때 나도 모르게 드러나는 습관이 있어요. 대화 스타일 테스트는 그 습관을 8가지 상황으로 비춰봐요.",
    "insight": "대화 스타일에 정답은 없지만, 상대의 스타일을 알면 오해가 줄어들어요. 가까운 사람과 결과를 서로 비교해보면서 '왜 그때 그렇게 말했는지' 이야기해보는 것도 관계를 더 편하게 만드는 방법이에요."
  },
  {
    "id": "moneytype-2",
    "tag": "라이프",
    "title": "나의 소비 스타일 테스트",
    "emoji": "💰",
    "tagline": "월급날과 세일 기간의 내 모습으로 알아보는 진짜 소비 유형",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "갖고 싶었던 걸 바로 산다",
            "value": "flex"
          },
          {
            "text": "가계부에 예산부터 나눈다",
            "value": "planner"
          },
          {
            "text": "일정 금액을 저축 계좌로 옮긴다",
            "value": "saver"
          },
          {
            "text": "그날 기분에 따라 쓸 곳을 정한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "친구들과 밥을 먹을 때 나는?",
        "options": [
          {
            "text": "분위기 좋은 곳으로 통 크게 쏜다",
            "value": "flex"
          },
          {
            "text": "정산 앱으로 깔끔하게 나눈다",
            "value": "planner"
          },
          {
            "text": "가성비 좋은 곳을 미리 찾아본다",
            "value": "saver"
          },
          {
            "text": "그날 땡기는 메뉴에 따라 정한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "쇼핑할 때 결제 전 나의 모습은?",
        "options": [
          {
            "text": "마음에 들면 일단 장바구니에 담는다",
            "value": "flex"
          },
          {
            "text": "리뷰와 가격을 꼼꼼히 비교한다",
            "value": "planner"
          },
          {
            "text": "할인 쿠폰이나 적립을 꼭 챙긴다",
            "value": "saver"
          },
          {
            "text": "보는 순간 바로 결제한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "큰돈(보너스, 용돈 등)이 생기면?",
        "options": [
          {
            "text": "평소 원하던 걸 시원하게 지른다",
            "value": "flex"
          },
          {
            "text": "투자나 적금 계획을 세운다",
            "value": "planner"
          },
          {
            "text": "비상금으로 차곡차곡 모은다",
            "value": "saver"
          },
          {
            "text": "일단 즐기고 나중에 생각한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "소비 기록(가계부)에 대한 나의 태도는?",
        "options": [
          {
            "text": "굳이 안 써도 감으로 안다",
            "value": "flex"
          },
          {
            "text": "매달 꼼꼼히 정리하며 관리한다",
            "value": "planner"
          },
          {
            "text": "어디서 아낄지 찾으려고 기록한다",
            "value": "saver"
          },
          {
            "text": "쓰다가 금방 포기한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "세일 기간(블랙프라이데이 등)이 되면?",
        "options": [
          {
            "text": "평소 못 산 것들을 몰아서 산다",
            "value": "flex"
          },
          {
            "text": "필요한 것만 리스트대로 산다",
            "value": "planner"
          },
          {
            "text": "꼭 필요한 것도 더 할인될 때까지 기다린다",
            "value": "saver"
          },
          {
            "text": "안 사던 것까지 사게 된다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "돈을 쓸 때 가장 중요하게 생각하는 것은?",
        "options": [
          {
            "text": "지금 이 순간의 만족과 경험",
            "value": "flex"
          },
          {
            "text": "미래를 위한 안정적인 계획",
            "value": "planner"
          },
          {
            "text": "하나하나 아끼는 보람",
            "value": "saver"
          },
          {
            "text": "그 순간의 기분과 감정",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "통장 잔고를 확인했을 때 드는 생각은?",
        "options": [
          {
            "text": "번 만큼 쓰는 거지 뭐",
            "value": "flex"
          },
          {
            "text": "계획대로 잘 가고 있다",
            "value": "planner"
          },
          {
            "text": "조금 더 모을 수 있었는데 아쉽다",
            "value": "saver"
          },
          {
            "text": "언제 이렇게 썼는지 깜짝 놀란다",
            "value": "impulse"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 화려하게 쓰는 사람",
        "emoji": "💎",
        "desc": "돈을 쓸 때 망설임보다 확신이 앞서는 사람이에요. 좋아하는 것에 아낌없이 투자하는 과감함 덕분에 인생의 좋은 순간들을 제대로 누리고 있어요. 다만 통장을 한 번씩 들여다보며 균형을 챙기는 습관을 더하면 플렉스를 더 오래, 더 즐겁게 이어갈 수 있을 거예요."
      },
      "planner": {
        "title": "알찬 플래너형 – 계획적으로 쓰는 사람",
        "emoji": "📝",
        "desc": "돈의 흐름을 스스로 설계하고 지키는 사람이에요. 예산과 목표가 뚜렷해서 큰돈이 생겨도 흔들리지 않고 차분하게 활용할 줄 알아요. 가끔은 계획에서 살짝 벗어난 작은 소비도 허락해주면 삶이 한층 즐거워질 거예요."
      },
      "saver": {
        "title": "짠테크 절약형 – 아끼는 재미를 아는 사람",
        "emoji": "🐷",
        "desc": "작은 돈도 소중히 여기고 차곡차곡 모으는 데서 보람을 느끼는 사람이에요. 그 꾸준함 덕분에 남들보다 든든한 안전망을 미리 쌓아두고 있어요. 다만 꼭 필요한 순간에는 아끼는 것보다 쓰는 것이 더 나은 선택일 수 있다는 것도 기억해두세요."
      },
      "impulse": {
        "title": "즉흥 충동형 – 마음 가는 대로 쓰는 사람",
        "emoji": "🎈",
        "desc": "그 순간의 기분과 감정에 솔직하게 반응하는 사람이에요. 덕분에 일상에 작은 즐거움이 끊이지 않고, 쌓인 스트레스도 그때그때 잘 풀어내는 편이에요. 큰 지출 앞에서 하루만 생각해보는 습관을 들이면 나중에 후회하는 일이 훨씬 줄어들 거예요."
      }
    },
    "intro": "월급날의 내 모습과 세일 기간의 내 모습을 떠올려보면 의외로 선명한 소비 패턴이 보여요. 8가지 질문으로 내 돈 쓰는 스타일을 알아보세요.",
    "insight": "소비 스타일은 옳고 그름의 문제가 아니라 나만의 돈과의 관계 방식이에요. 내 유형을 알고 나면 무작정 아끼거나 참기보다, 나에게 맞는 방식으로 돈과 더 편하게 지낼 수 있는 힌트를 얻을 수 있어요."
  },
  {
    "id": "tidying",
    "tag": "정리",
    "title": "나의 정리정돈 스타일 테스트",
    "emoji": "🧺",
    "tagline": "내 방 상태만 봐도 알 수 있는 나의 진짜 정리 스타일은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "옷장을 정리할 때 나는?",
        "options": [
          {
            "text": "안 입는 옷은 바로 버리거나 기부한다",
            "value": "minimal"
          },
          {
            "text": "추억이 담긴 옷은 못 버리고 모아둔다",
            "value": "memory"
          },
          {
            "text": "계절·색깔별로 칸을 나눠 체계적으로 정리한다",
            "value": "system"
          },
          {
            "text": "일단 넣어두고 필요할 때 찾아서 꺼내 쓴다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "내 책상 위 모습은?",
        "options": [
          {
            "text": "꼭 필요한 것만 두고 깔끔하게 비워둔다",
            "value": "minimal"
          },
          {
            "text": "소품이나 사진들로 아늑하게 꾸며져 있다",
            "value": "memory"
          },
          {
            "text": "물건마다 자리가 정해져 있다",
            "value": "system"
          },
          {
            "text": "그날그날 쓰는 물건들이 자연스럽게 올라와 있다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "서랍이나 수납장을 열어보면?",
        "options": [
          {
            "text": "칸마다 여유 공간이 넉넉하다",
            "value": "minimal"
          },
          {
            "text": "언제 샀는지도 기억나는 오래된 물건들이 많다",
            "value": "memory"
          },
          {
            "text": "라벨이나 칸막이로 종류별로 나뉘어 있다",
            "value": "system"
          },
          {
            "text": "이것저것 뒤섞여 있지만 나는 어디 있는지 안다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "새로운 물건을 사기 전 나는?",
        "options": [
          {
            "text": "비슷한 게 있는지, 꼭 필요한지부터 따진다",
            "value": "minimal"
          },
          {
            "text": "마음에 들면 일단 들이고 본다",
            "value": "memory"
          },
          {
            "text": "어디에 둘지, 기존 물건과 어울릴지부터 생각한다",
            "value": "system"
          },
          {
            "text": "그냥 끌리는 대로 산다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "이사나 대청소를 할 때 나는?",
        "options": [
          {
            "text": "오히려 신나서 물건을 확 줄이는 기회로 삼는다",
            "value": "minimal"
          },
          {
            "text": "하나하나 추억이 떠올라 시간이 오래 걸린다",
            "value": "memory"
          },
          {
            "text": "미리 계획을 세워서 효율적으로 진행한다",
            "value": "system"
          },
          {
            "text": "일단 몸으로 부딪히며 그때그때 처리한다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "정리가 잘 된 공간을 보면 드는 느낌은?",
        "options": [
          {
            "text": "여백이 있어야 진짜 편안하다고 느낀다",
            "value": "minimal"
          },
          {
            "text": "조금 비어 보이면 오히려 허전하게 느껴진다",
            "value": "memory"
          },
          {
            "text": "규칙과 순서가 보이면 만족스럽다",
            "value": "system"
          },
          {
            "text": "조금 어수선해도 내 물건들 사이에 있으면 편하다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "마음에 안 드는 선물을 받으면?",
        "options": [
          {
            "text": "바로 정리해서 다른 사람에게 주거나 버린다",
            "value": "minimal"
          },
          {
            "text": "준 사람 생각에 일단 보관해둔다",
            "value": "memory"
          },
          {
            "text": "쓸 곳이 생길 때까지 분류해서 보관한다",
            "value": "system"
          },
          {
            "text": "어딘가에 뒀다가 나중에 다시 발견한다",
            "value": "freestyle"
          }
        ]
      },
      {
        "text": "친구가 내 방(집)에 놀러 온다면?",
        "options": [
          {
            "text": "미리 싹 비워서 깔끔하게 보여주고 싶다",
            "value": "minimal"
          },
          {
            "text": "내 취향이 담긴 물건들을 보여주고 싶다",
            "value": "memory"
          },
          {
            "text": "정리된 체계를 설명해주고 싶다",
            "value": "system"
          },
          {
            "text": "평소 모습 그대로 편하게 보여준다",
            "value": "freestyle"
          }
        ]
      }
    ],
    "categories": {
      "minimal": {
        "title": "미니멀 심플형 – 비움에서 편안함을 찾는 사람",
        "emoji": "🤍",
        "desc": "물건보다 여백에서 더 큰 편안함을 느끼는 사람이에요. 필요 없는 것을 빠르게 알아보고 정리하는 감각이 있어서 공간이 늘 깔끔하고 머리도 가벼워지는 편이에요. 가끔은 추억이 담긴 작은 물건 하나쯤은 남겨두어도 괜찮다는 것도 기억해보세요."
      },
      "memory": {
        "title": "감성 수집형 – 추억을 소중히 품는 사람",
        "emoji": "📦",
        "desc": "물건 하나하나에 담긴 이야기를 소중하게 여기는 사람이에요. 그 덕분에 공간 곳곳에 나만의 역사와 온기가 쌓여가죠. 다만 공간이 버거워질 땐 추억은 사진으로 남기고, 물건은 가볍게 보내주는 연습도 해보면 좋아요."
      },
      "system": {
        "title": "체계적 시스템형 – 자리가 정해진 사람",
        "emoji": "🗂️",
        "desc": "모든 물건에 제자리를 만들어주는 사람이에요. 이 꼼꼼함 덕분에 필요한 걸 금방 찾고, 함께 사는 사람들도 덕분에 편해질 때가 많아요. 가끔은 계획대로 되지 않아도 스스로에게 너그러워져 보세요."
      },
      "freestyle": {
        "title": "자유분방형 – 내 방식대로 편한 사람",
        "emoji": "🎈",
        "desc": "겉보기엔 어수선해도 자신만의 질서가 분명한 사람이에요. 틀에 얽매이지 않고 그 순간 편한 방식을 택하는 유연함이 큰 장점이에요. 가끔 5분만 투자해서 눈에 보이는 곳 한 군데만 정리해두면 마음도 한결 가벼워질 거예요."
      }
    },
    "intro": "책상 위, 옷장 속, 서랍 안... 정리된 모습만 봐도 그 사람의 성향이 보여요. 8가지 질문으로 나의 진짜 정리정돈 스타일을 알아보세요.",
    "insight": "정리정돈 스타일에는 정답이 없어요. 내 방식이 나에게 편안하다면 그게 가장 좋은 방법이니, 오늘 알게 된 내 유형을 바탕으로 나에게 맞는 정리 습관을 하나씩 만들어가 보세요."
  },
  {
    "id": "spending-3",
    "tag": "소비심리",
    "title": "나의 소비 습관 테스트",
    "emoji": "💳",
    "tagline": "돈을 쓸 때 드러나는 진짜 내 모습은 어떤 유형일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "갖고 싶던 걸 바로 지른다",
            "value": "flex"
          },
          {
            "text": "일정 금액을 먼저 떼어 저축한다",
            "value": "saver"
          },
          {
            "text": "평소 원하던 의미 있는 것을 위해 모아둔다",
            "value": "value"
          },
          {
            "text": "이번 달 지출 계획부터 짠다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "친구들과의 모임, 계산할 때 나는?",
        "options": [
          {
            "text": "분위기 좋게 내가 먼저 쏜다",
            "value": "flex"
          },
          {
            "text": "더치페이로 깔끔하게 나눈다",
            "value": "saver"
          },
          {
            "text": "소중한 사람이면 흔쾌히 낸다",
            "value": "value"
          },
          {
            "text": "미리 예상 금액을 생각해두고 간다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "쇼핑 중 마음에 드는 물건을 발견하면?",
        "options": [
          {
            "text": "일단 사고 나중에 생각한다",
            "value": "flex"
          },
          {
            "text": "정말 필요한지 몇 번 더 고민한다",
            "value": "saver"
          },
          {
            "text": "평소 관심 있던 분야라면 투자한다",
            "value": "value"
          },
          {
            "text": "장바구니에 담아두고 세일을 기다린다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "통장 잔고를 확인하는 빈도는?",
        "options": [
          {
            "text": "거의 확인하지 않는다",
            "value": "flex"
          },
          {
            "text": "매일 들여다보며 관리한다",
            "value": "saver"
          },
          {
            "text": "큰 지출을 앞두고 확인한다",
            "value": "value"
          },
          {
            "text": "가계부 앱으로 꾸준히 기록한다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "여행 갈 때 숙소나 맛집을 고르는 기준은?",
        "options": [
          {
            "text": "인생샷 나오는 화려한 곳",
            "value": "flex"
          },
          {
            "text": "가성비가 가장 좋은 곳",
            "value": "saver"
          },
          {
            "text": "평소 가보고 싶었던 특별한 곳",
            "value": "value"
          },
          {
            "text": "미리 예산 짜고 꼼꼼히 비교한 곳",
            "value": "plan"
          }
        ]
      },
      {
        "text": "카드값 고지서를 받아보면?",
        "options": [
          {
            "text": "그래도 만족스러운 소비였다고 생각한다",
            "value": "flex"
          },
          {
            "text": "아낀 만큼 뿌듯함을 느낀다",
            "value": "saver"
          },
          {
            "text": "의미 있게 쓴 돈이라 후회 없다",
            "value": "value"
          },
          {
            "text": "예상한 범위라 크게 당황하지 않는다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "주변 사람이 명품이나 고가 아이템을 사면?",
        "options": [
          {
            "text": "나도 하나 질러볼까 싶다",
            "value": "flex"
          },
          {
            "text": "굳이 그 돈을 왜 쓰나 싶다",
            "value": "saver"
          },
          {
            "text": "그 사람에게 의미가 있다면 이해한다",
            "value": "value"
          },
          {
            "text": "가격 대비 가치를 따져보게 된다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "돈에 대한 나의 평소 생각은?",
        "options": [
          {
            "text": "있을 때 즐기는 게 남는 거다",
            "value": "flex"
          },
          {
            "text": "안 쓰는 게 버는 것이다",
            "value": "saver"
          },
          {
            "text": "가치 있는 곳에 쓰는 게 진짜 소비다",
            "value": "value"
          },
          {
            "text": "계획대로 써야 마음이 편하다",
            "value": "plan"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 화려한 소비파",
        "emoji": "✨",
        "desc": "오늘의 행복을 위해 쓰는 데 망설임이 없는 사람이에요. 마음이 끌리는 순간 과감하게 지르는 결단력 덕분에 하고 싶은 걸 미루지 않고 바로 누리죠. 다만 그 즐거움이 꾸준히 이어지려면, 지출 전에 한 번만 더 생각하는 3초의 여유를 가져보세요."
      },
      "saver": {
        "title": "알짠형 – 알뜬살림 고수",
        "emoji": "🐷",
        "desc": "작은 돈도 허투루 쓰지 않는 알뜬살림의 고수예요. 한 푼이라도 아끼려는 습관 덕분에 통장이 늘 든든하게 채워지죠. 가끔은 그동안 모은 돈으로 나를 위한 작은 선물을 해주는 것도 좋은 보상이 될 거예요."
      },
      "value": {
        "title": "가치형 – 의미 있는 소비파",
        "emoji": "💎",
        "desc": "돈을 쓸 때 '왜'를 먼저 생각하는 사람이에요. 유행보다 자신에게 진짜 의미 있는 것에 집중해서 쓰다 보니 후회가 적고 만족도가 높은 소비를 하죠. 가끔은 별다른 이유 없이 그냥 기분 전환용 소비를 해보는 것도 괜찮아요."
      },
      "plan": {
        "title": "계획형 – 예산의 달인",
        "emoji": "📊",
        "desc": "숫자로 자신의 소비를 정확히 파악하고 있는 사람이에요. 미리 세운 예산 안에서 움직이는 습관 덕분에 큰 재정 위기 없이 안정적으로 돈을 관리하죠. 다만 너무 계획에만 얽매이면 숨 쉴 틈이 부족해지니, 가끔은 예산 밖의 작은 일탈도 허락해주세요."
      }
    },
    "intro": "돈을 쓰는 방식에는 그 사람의 성격과 가치관이 고스란히 드러나요. 8가지 상황으로 나의 진짜 소비 습관을 확인해보세요.",
    "insight": "소비 습관은 월급이 오르거나 생활이 바뀌면 자연스럽게 변하기도 해요. 지금의 유형을 알아두면 돈을 쓸 때마다 '나는 왜 이런 선택을 했을까' 돌아보는 데 도움이 되고, 나에게 맞는 저축과 소비 계획을 세우는 출발점이 될 수 있어요."
  },
  {
    "id": "decision-2",
    "tag": "성향",
    "title": "나의 의사결정 스타일 테스트",
    "emoji": "⚖️",
    "tagline": "중요한 순간, 나는 어떤 방식으로 결정을 내릴까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새로운 메뉴를 고를 때 나는?",
        "options": [
          {
            "text": "메뉴판 보자마자 바로 정한다",
            "value": "quick"
          },
          {
            "text": "리뷰와 평점을 비교해보고 고른다",
            "value": "logic"
          },
          {
            "text": "같이 온 사람에게 추천을 물어본다",
            "value": "social"
          },
          {
            "text": "먹어본 것 중 가장 안전한 걸 고른다",
            "value": "cautious"
          }
        ]
      },
      {
        "text": "쇼핑할 때 결정하는 방식은?",
        "options": [
          {
            "text": "마음에 들면 바로 결제한다",
            "value": "quick"
          },
          {
            "text": "가격과 성능을 꼼꼼히 비교한다",
            "value": "logic"
          },
          {
            "text": "주변 사람 의견을 들어보고 정한다",
            "value": "social"
          },
          {
            "text": "며칠 고민하다가 결정한다",
            "value": "cautious"
          }
        ]
      },
      {
        "text": "여행지를 정할 때?",
        "options": [
          {
            "text": "떠오르는 곳으로 바로 예약한다",
            "value": "quick"
          },
          {
            "text": "여러 후보를 정리해 장단점을 따진다",
            "value": "logic"
          },
          {
            "text": "함께 갈 사람들과 투표하듯 정한다",
            "value": "social"
          },
          {
            "text": "변수가 적은 안전한 곳을 고른다",
            "value": "cautious"
          }
        ]
      },
      {
        "text": "중요한 발표나 과제를 시작할 때?",
        "options": [
          {
            "text": "떠오르는 대로 바로 시작한다",
            "value": "quick"
          },
          {
            "text": "전체 구조와 계획을 먼저 세운다",
            "value": "logic"
          },
          {
            "text": "동료나 친구에게 방향을 먼저 물어본다",
            "value": "social"
          },
          {
            "text": "자료를 충분히 모은 뒤에야 시작한다",
            "value": "cautious"
          }
        ]
      },
      {
        "text": "낯선 갈림길 앞에서 나는?",
        "options": [
          {
            "text": "감이 가는 쪽으로 바로 간다",
            "value": "quick"
          },
          {
            "text": "지도를 보고 가장 효율적인 길을 따진다",
            "value": "logic"
          },
          {
            "text": "지나가는 사람에게 물어본다",
            "value": "social"
          },
          {
            "text": "돌아가더라도 익숙한 길로 간다",
            "value": "cautious"
          }
        ]
      },
      {
        "text": "친구가 급하게 의견을 물어보면?",
        "options": [
          {
            "text": "생각할 필요 없이 바로 답해준다",
            "value": "quick"
          },
          {
            "text": "상황을 따져보고 논리적으로 답한다",
            "value": "logic"
          },
          {
            "text": "다른 사람들 생각도 같이 물어보자고 한다",
            "value": "social"
          },
          {
            "text": "성급한 답은 피하고 신중하게 답한다",
            "value": "cautious"
          }
        ]
      },
      {
        "text": "결정을 내린 후 나의 모습은?",
        "options": [
          {
            "text": "뒤돌아보지 않고 바로 실행한다",
            "value": "quick"
          },
          {
            "text": "선택의 근거를 다시 한번 점검한다",
            "value": "logic"
          },
          {
            "text": "주변 반응을 살피며 조율한다",
            "value": "social"
          },
          {
            "text": "혹시 놓친 게 없는지 계속 재확인한다",
            "value": "cautious"
          }
        ]
      },
      {
        "text": "친구들이 나에게 결정을 맡긴다면?",
        "options": [
          {
            "text": "\"내가 바로 정해줄게!\" 하고 앞장선다",
            "value": "quick"
          },
          {
            "text": "장단점을 표로 정리해서 알려준다",
            "value": "logic"
          },
          {
            "text": "\"다 같이 정하자\"며 의견을 모은다",
            "value": "social"
          },
          {
            "text": "충분히 고민할 시간을 달라고 한다",
            "value": "cautious"
          }
        ]
      }
    ],
    "categories": {
      "quick": {
        "title": "즉단즉결형 – 번개같은 결단력의 소유자",
        "emoji": "🚀",
        "desc": "당신은 고민보다 행동이 빠른 사람이에요. 직감을 믿고 바로 움직이는 덕분에 기회를 놓치지 않고, 주변 사람들도 당신의 추진력에 의지하게 되죠. 다만 중요한 선택 앞에서는 한 번만 더 숨을 고르고 확인하는 습관을 들이면 실수를 줄일 수 있을 거예요."
      },
      "logic": {
        "title": "분석형 – 데이터로 말하는 전략가",
        "emoji": "🧮",
        "desc": "당신은 감정보다 근거를 따져 판단하는 사람이에요. 장단점을 비교하고 정보를 충분히 모은 뒤 결정하기 때문에 선택의 만족도가 높고 후회가 적은 편이죠. 다만 비교할 정보가 너무 많아지면 결정이 늦어질 수 있으니, 스스로 마감 시간을 정해두는 것도 좋은 방법이에요."
      },
      "social": {
        "title": "협력형 – 함께 정하는 조율가",
        "emoji": "🤝",
        "desc": "당신은 주변 의견을 폭넓게 듣고 반영해서 결정하는 사람이에요. 다양한 시선을 모아 균형 잡힌 선택을 할 수 있고, 함께 결정한 만큼 주변 사람들도 당신을 믿고 따르게 되죠. 다만 의견이 갈릴 때는 결국 내 선택의 기준을 스스로 세워두는 연습도 필요해요."
      },
      "cautious": {
        "title": "신중형 – 돌다리도 두드려보는 사람",
        "emoji": "🐢",
        "desc": "당신은 충분히 따져보고 나서야 움직이는 사람이에요. 섣부른 선택으로 생기는 리스크를 미리 차단할 수 있어서 큰 실수가 적은 편이죠. 다만 고민이 길어지면 좋은 기회를 놓칠 수도 있으니, 결정 전 '생각 마감 시간'을 스스로 정해보는 것도 도움이 될 거예요."
      }
    },
    "intro": "메뉴 고르기부터 인생의 큰 선택까지, 사람마다 결정을 내리는 방식은 다 달라요. 8가지 상황으로 나만의 의사결정 스타일을 확인해보세요.",
    "insight": "의사결정 스타일에는 정답이 없어요. 다만 내 스타일의 강점과 약점을 알면 중요한 선택 앞에서 조금 더 균형 잡힌 판단을 할 수 있어요. 즉단즉결형이라면 한 번만 더 확인하는 습관을, 신중형이라면 스스로 생각 마감 시간을 정해보는 식으로 내 유형에 맞는 처방을 시도해보세요."
  },
  {
    "id": "travel-2",
    "tag": "여행",
    "title": "나의 여행 스타일 테스트",
    "emoji": "✈️",
    "tagline": "여행 갈 때 진짜 나의 모습은 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행을 가기로 정하면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "세부 일정을 시간대별로 꼼꼼히 짠다",
            "value": "planner"
          },
          {
            "text": "일단 날짜만 잡고 가서 정한다",
            "value": "spontaneous"
          },
          {
            "text": "편안한 숙소부터 예약한다",
            "value": "healing"
          },
          {
            "text": "액티비티나 체험을 먼저 알아본다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행지에서 아침에 눈을 뜨면?",
        "options": [
          {
            "text": "오늘 일정표를 다시 확인한다",
            "value": "planner"
          },
          {
            "text": "일단 나가서 발길 닿는 대로 걷는다",
            "value": "spontaneous"
          },
          {
            "text": "느긋하게 침대에서 뒹굴다 일어난다",
            "value": "healing"
          },
          {
            "text": "당장 밖으로 나가 뭔가 해보고 싶다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 짐을 쌀 때 나는?",
        "options": [
          {
            "text": "체크리스트대로 빠짐없이 챙긴다",
            "value": "planner"
          },
          {
            "text": "대충 던져 넣고 가서 산다",
            "value": "spontaneous"
          },
          {
            "text": "편한 옷과 쉴 때 필요한 것들 위주로 챙긴다",
            "value": "healing"
          },
          {
            "text": "운동화와 활동적인 장비부터 챙긴다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 중 예상치 못한 변수가 생기면?",
        "options": [
          {
            "text": "당황스러워서 바로 대안을 다시 짠다",
            "value": "planner"
          },
          {
            "text": "오히려 재밌는 에피소드라고 생각한다",
            "value": "spontaneous"
          },
          {
            "text": "그냥 쉬면서 흘러가는 대로 둔다",
            "value": "healing"
          },
          {
            "text": "오히려 더 신나는 도전으로 받아들인다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 중 식당을 고를 때는?",
        "options": [
          {
            "text": "미리 찾아둔 맛집 리스트대로 간다",
            "value": "planner"
          },
          {
            "text": "걷다가 눈에 들어오는 곳으로 들어간다",
            "value": "spontaneous"
          },
          {
            "text": "조용하고 편안한 분위기의 곳을 찾는다",
            "value": "healing"
          },
          {
            "text": "현지인들이 많이 가는 특이한 곳을 찾는다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행에서 가장 기억에 남는 순간은?",
        "options": [
          {
            "text": "계획한 일정이 완벽하게 맞아떨어진 순간",
            "value": "planner"
          },
          {
            "text": "전혀 예상 못 한 우연한 만남이나 장소",
            "value": "spontaneous"
          },
          {
            "text": "아무 걱정 없이 푹 쉬었던 순간",
            "value": "healing"
          },
          {
            "text": "짜릿한 액티비티를 해냈던 순간",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 예산을 쓸 때 나는?",
        "options": [
          {
            "text": "항목별로 예산을 미리 정해둔다",
            "value": "planner"
          },
          {
            "text": "그날 기분에 따라 쓴다",
            "value": "spontaneous"
          },
          {
            "text": "좋은 숙소나 식사에 아낌없이 쓴다",
            "value": "healing"
          },
          {
            "text": "체험이나 액티비티에 돈을 아끼지 않는다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행에서 돌아온 후 나는?",
        "options": [
          {
            "text": "사진과 기록을 깔끔하게 정리한다",
            "value": "planner"
          },
          {
            "text": "다음엔 또 어디로 떠날지 벌써 궁리한다",
            "value": "spontaneous"
          },
          {
            "text": "푹 쉬고 왔다는 느낌에 만족한다",
            "value": "healing"
          },
          {
            "text": "다음 모험은 뭘로 할지 벌써 기대된다",
            "value": "adventure"
          }
        ]
      }
    ],
    "categories": {
      "planner": {
        "title": "플래너형 – 완벽한 일정의 설계자",
        "emoji": "🗺️",
        "desc": "여행 전부터 이미 설레기 시작하는 당신은, 꼼꼼한 계획으로 여행의 만족도를 최고로 끌어올리는 사람이에요. 덕분에 동행들도 믿고 따라갈 수 있는 든든한 가이드가 되어주죠. 계획이 틀어졌을 때 너무 스트레스받지 말고, 가끔은 일정표를 잠시 내려놓고 그 순간의 분위기에 몸을 맡겨보는 것도 좋은 추억이 될 거예요."
      },
      "spontaneous": {
        "title": "즉흥형 – 발길 닿는 대로 떠나는 모험가",
        "emoji": "🎲",
        "desc": "정해진 계획보다 그 순간의 기분과 직감을 따라가는 당신은, 여행지에서 뜻밖의 즐거움을 가장 많이 만나는 사람이에요. 예상치 못한 변수도 재미있는 이야기로 바꿀 줄 아는 유연함이 큰 매력이죠. 중요한 예약이나 교통편만큼은 최소한으로 준비해두면, 즉흥의 즐거움을 더 오래 누릴 수 있을 거예요."
      },
      "healing": {
        "title": "힐링형 – 쉼을 찾아 떠나는 여행자",
        "emoji": "🛋️",
        "desc": "바쁜 일상에서 벗어나 온전히 쉬는 것 자체가 여행의 목적인 당신은, 몸과 마음을 제대로 회복시키는 법을 아는 사람이에요. 편안한 숙소와 여유로운 시간 속에서 진짜 재충전을 하고 돌아오죠. 가끔은 짧은 산책이나 가벼운 체험 하나쯤 더해보면, 쉼 속에서도 새로운 활력을 느낄 수 있을 거예요."
      },
      "adventure": {
        "title": "모험형 – 짜릿한 경험을 찾는 탐험가",
        "emoji": "🏄",
        "desc": "새로운 체험과 도전이 있어야 여행이 완성되는 당신은, 액티비티 하나로도 여행 전체를 특별하게 만드는 사람이에요. 몸을 움직이고 낯선 것에 뛰어드는 용기가 당신의 가장 큰 매력이죠. 체력과 안전도 함께 챙기면서, 가끔은 아무것도 안 하는 여유도 자신에게 선물해보세요."
      }
    },
    "intro": "같은 여행지를 가도 사람마다 즐기는 방식은 완전히 달라요. 8가지 질문으로 나의 진짜 여행 스타일을 확인해보세요.",
    "insight": "여행 스타일을 알면 동행과의 작은 갈등도 쉽게 이해할 수 있어요. 나와 다른 스타일의 동행을 만나면 서로의 방식을 존중하면서 중간 지점을 찾아보는 것도 여행을 더 즐겁게 만드는 방법이에요."
  },
  {
    "id": "spending-4",
    "tag": "소비심리",
    "title": "나의 소비 습관 테스트",
    "emoji": "💳",
    "tagline": "돈을 쓸 때 진짜 내 모습은 어떤 소비 유형일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "갖고 싶었던 걸 바로 산다",
            "value": "flex"
          },
          {
            "text": "일정 금액을 바로 저축 계좌로 옮긴다",
            "value": "save"
          },
          {
            "text": "지출 계획표에 맞춰 예산을 나눈다",
            "value": "plan"
          },
          {
            "text": "일단 쓰고 나중에 생각한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "쇼핑몰 장바구니에 담긴 물건을 보면?",
        "options": [
          {
            "text": "마음에 들면 바로 결제한다",
            "value": "flex"
          },
          {
            "text": "며칠 더 고민하다 대부분 지운다",
            "value": "save"
          },
          {
            "text": "할인 기간이나 예산에 맞춰 결제 시점을 정한다",
            "value": "plan"
          },
          {
            "text": "알림이 뜨면 그 순간 바로 사버린다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "친구들과의 모임 자리에서 나는?",
        "options": [
          {
            "text": "분위기 좋게 내가 먼저 계산한다",
            "value": "flex"
          },
          {
            "text": "더치페이로 정확히 나눠서 낸다",
            "value": "save"
          },
          {
            "text": "모임 전에 예상 비용을 미리 생각해둔다",
            "value": "plan"
          },
          {
            "text": "분위기에 휩쓸려 생각보다 많이 쓴다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "가계부(소비 내역)를 보면?",
        "options": [
          {
            "text": "거의 안 쓰지만 딱히 불안하지 않다",
            "value": "flex"
          },
          {
            "text": "꼼꼼히 기록하고 매달 점검한다",
            "value": "save"
          },
          {
            "text": "카테고리별 예산과 비교해본다",
            "value": "plan"
          },
          {
            "text": "쓰고 보면 생각보다 많이 나가 있다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "세일(할인) 소식을 보면?",
        "options": [
          {
            "text": "평소 눈여겨본 비싼 걸 지를 기회라고 생각한다",
            "value": "flex"
          },
          {
            "text": "필요한 것만 골라 알차게 산다",
            "value": "save"
          },
          {
            "text": "미리 사야 할 목록과 비교해서 산다",
            "value": "plan"
          },
          {
            "text": "안 사던 것도 괜히 더 산다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "큰돈이 필요한 일이 생기면?",
        "options": [
          {
            "text": "일단 카드로 긁고 나중에 메꾼다",
            "value": "flex"
          },
          {
            "text": "모아둔 비상금에서 충당한다",
            "value": "save"
          },
          {
            "text": "미리 세운 자금 계획에서 꺼내 쓴다",
            "value": "plan"
          },
          {
            "text": "그때그때 상황 봐서 해결한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "SNS에서 예쁜 카페·맛집을 보면?",
        "options": [
          {
            "text": "바로 예약하고 가서 경험한다",
            "value": "flex"
          },
          {
            "text": "저렴한 시간대나 할인 쿠폰을 찾아본다",
            "value": "save"
          },
          {
            "text": "다음 외출 일정에 끼워 넣어 계획한다",
            "value": "plan"
          },
          {
            "text": "그 자리에서 바로 찾아간다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "돈을 쓰고 난 후 드는 기분은?",
        "options": [
          {
            "text": "만족스럽고 뿌듯하다",
            "value": "flex"
          },
          {
            "text": "아낀 만큼 든든하다",
            "value": "save"
          },
          {
            "text": "계획대로 됐다는 안도감이 든다",
            "value": "plan"
          },
          {
            "text": "좋긴 한데 조금 후회가 남는다",
            "value": "impulse"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 화려하게 즐기는 소비파",
        "emoji": "💎",
        "desc": "당신은 돈을 쓸 때 망설임보다 확신이 앞서는 사람이에요. 원하는 걸 적시에 손에 넣을 줄 알아서 삶의 만족도가 높고, 주변 사람들에게도 선뜻 베푸는 편이라 인심 좋다는 말을 자주 들어요. 다만 큰 지출 전에는 통장 잔고를 한 번쯤 확인하는 습관을 들이면 더 오래 즐겁게 소비할 수 있을 거예요."
      },
      "save": {
        "title": "알뜰형 – 든든하게 지키는 소비파",
        "emoji": "🐷",
        "desc": "당신은 꼭 필요한 곳에만 돈을 쓰는 신중한 사람이에요. 작은 지출도 허투루 넘기지 않는 습관 덕분에 통장에 든든한 안전망이 쌓여가죠. 다만 가끔은 스스로를 위한 작은 선물도 괜찮다는 걸 기억하면 삶이 조금 더 풍요로워질 거예요."
      },
      "plan": {
        "title": "계획형 – 체계적인 소비파",
        "emoji": "📊",
        "desc": "당신은 예산과 목표를 세워두고 그 안에서 소비하는 걸 좋아하는 사람이에요. 덕분에 돈의 흐름을 스스로 통제하고 있다는 안정감을 늘 느끼죠. 다만 계획에 없던 즐거운 변수도 가끔은 허용해주면 삶의 재미가 한층 더해질 거예요."
      },
      "impulse": {
        "title": "즉흥형 – 순간을 즐기는 소비파",
        "emoji": "🎈",
        "desc": "당신은 그 순간의 기분과 즐거움을 소중히 여기는 사람이에요. 망설이지 않고 행동하는 덕분에 인생의 소소한 재미를 누구보다 잘 챙기죠. 다만 지출 전에 잠깐 숨을 고르고 '정말 필요한가'를 한 번만 더 물어보면 후회를 줄일 수 있을 거예요."
      }
    },
    "intro": "지갑을 열 때마다 사람마다 다른 패턴이 드러나요. 소비 습관 테스트는 그 패턴을 8가지 상황으로 비춰봐요.",
    "insight": "소비 유형에는 정답이 없고, 각자의 삶의 방식과 가치관이 담겨 있어요. 내 유형을 알았다면 강점은 살리고, 가끔 아쉬운 부분만 살짝 보완하는 식으로 나만의 소비 습관을 다듬어가 보세요."
  },
  {
    "id": "music",
    "tag": "음악취향",
    "title": "나의 음악 취향 테스트",
    "emoji": "🎧",
    "tagline": "즐겨 듣는 음악으로 알아보는 나의 감성 코드는?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "플레이리스트를 채울 때 나는?",
        "options": [
          {
            "text": "슬프거나 잔잔한 노래부터 찾는다",
            "value": "ballad"
          },
          {
            "text": "신나고 템포 빠른 곡부터 담는다",
            "value": "dance"
          },
          {
            "text": "비트감 있고 가사가 쿨한 곡을 고른다",
            "value": "hiphop"
          },
          {
            "text": "잘 알려지지 않은 숨은 명곡을 찾는다",
            "value": "indie"
          }
        ]
      },
      {
        "text": "노래방에 가면 주로 부르는 곡은?",
        "options": [
          {
            "text": "감정 잡고 부르는 발라드",
            "value": "ballad"
          },
          {
            "text": "다같이 흥나는 댄스곡",
            "value": "dance"
          },
          {
            "text": "플로우 살려서 부르는 랩 넘버",
            "value": "hiphop"
          },
          {
            "text": "나만 아는 인디 밴드 곡",
            "value": "indie"
          }
        ]
      },
      {
        "text": "이어폰을 끼는 순간은 주로?",
        "options": [
          {
            "text": "마음이 복잡하고 울컥할 때",
            "value": "ballad"
          },
          {
            "text": "기분 전환이 필요하고 들뜰 때",
            "value": "dance"
          },
          {
            "text": "자신감을 끌어올리고 싶을 때",
            "value": "hiphop"
          },
          {
            "text": "혼자만의 시간에 몰입하고 싶을 때",
            "value": "indie"
          }
        ]
      },
      {
        "text": "새 음악을 고를 때 가장 중요한 기준은?",
        "options": [
          {
            "text": "가사가 내 마음을 대변해주는가",
            "value": "ballad"
          },
          {
            "text": "같이 들었을 때 흥이 나는가",
            "value": "dance"
          },
          {
            "text": "메시지와 플로우가 당당한가",
            "value": "hiphop"
          },
          {
            "text": "아무도 모를 신선한 사운드인가",
            "value": "indie"
          }
        ]
      },
      {
        "text": "좋아하는 가수들의 공통점은?",
        "options": [
          {
            "text": "감정선이 섬세하고 목소리가 깊다",
            "value": "ballad"
          },
          {
            "text": "무대 장악력과 에너지가 넘친다",
            "value": "dance"
          },
          {
            "text": "자기 색깔이 분명하고 당당하다",
            "value": "hiphop"
          },
          {
            "text": "개성 있고 대중적이지 않은 매력이 있다",
            "value": "indie"
          }
        ]
      },
      {
        "text": "친구가 플레이리스트를 추천해달라고 하면?",
        "options": [
          {
            "text": "위로가 되는 잔잔한 곡들을 보낸다",
            "value": "ballad"
          },
          {
            "text": "신나는 파티용 플레이리스트를 보낸다",
            "value": "dance"
          },
          {
            "text": "쿨하고 힙한 트랙들을 보낸다",
            "value": "hiphop"
          },
          {
            "text": "아무도 모를 숨은 명곡들을 보낸다",
            "value": "indie"
          }
        ]
      },
      {
        "text": "비 오는 날 듣고 싶은 음악은?",
        "options": [
          {
            "text": "감성 가득한 발라드",
            "value": "ballad"
          },
          {
            "text": "오히려 신나는 업템포 곡",
            "value": "dance"
          },
          {
            "text": "묵직한 비트의 힙합",
            "value": "hiphop"
          },
          {
            "text": "분위기 있는 인디 음악",
            "value": "indie"
          }
        ]
      },
      {
        "text": "음악을 들을 때 가장 중요하게 생각하는 건?",
        "options": [
          {
            "text": "가사와 감정이 와닿는가",
            "value": "ballad"
          },
          {
            "text": "듣자마자 몸이 반응하는가",
            "value": "dance"
          },
          {
            "text": "리듬과 메시지에 자신감이 담겼는가",
            "value": "hiphop"
          },
          {
            "text": "나만의 분위기를 만들어주는가",
            "value": "indie"
          }
        ]
      }
    ],
    "categories": {
      "ballad": {
        "title": "발라드 감성형 – 마음을 울리는 공감형",
        "emoji": "💧",
        "desc": "감정에 솔직하고 섬세하게 공감하는 사람이에요. 노래 가사 한 줄에도 마음이 움직이고, 그 감정을 깊이 들여다볼 줄 알죠. 다만 너무 감정에 깊이 머물다 보면 마음이 쉽게 가라앉을 수 있으니, 가끔은 가벼운 템포의 음악으로 기분을 전환해보세요."
      },
      "dance": {
        "title": "댄스 에너지형 – 분위기를 이끄는 흥부자",
        "emoji": "🪩",
        "desc": "활기차고 에너지가 넘쳐서 있는 자리마다 분위기를 살리는 사람이에요. 신나는 비트 하나로 주변 사람들까지 웃게 만드는 힘이 있죠. 다만 가끔은 조용한 음악을 틀어두고 마음을 쉬게 해주는 시간도 챙겨보세요."
      },
      "hiphop": {
        "title": "힙합 자유형 – 당당하고 솔직한 사람",
        "emoji": "🎤",
        "desc": "자기 색깔이 분명하고 할 말은 할 줄 아는 당당한 사람이에요. 흔들리지 않는 자신감으로 자신만의 리듬을 만들어가죠. 다만 가끔은 부드러운 멜로디로 마음을 누그러뜨리는 여유도 가져보세요."
      },
      "indie": {
        "title": "인디 몰입형 – 나만의 세계가 있는 사람",
        "emoji": "🎸",
        "desc": "자기만의 감성과 깊이를 가지고 있어 하나에 몰입하는 힘이 좋은 사람이에요. 남들이 모르는 걸 먼저 발견하는 안목도 돋보이죠. 다만 가끔은 대중적인 곡도 함께 즐기면서 주변 사람들과 공감 포인트를 넓혀보세요."
      }
    },
    "intro": "무심코 플레이리스트에 담는 노래들, 사실 그 안에 내 감성 코드가 숨어 있어요. 8가지 질문으로 내가 어떤 음악에 끌리는 사람인지 확인해보세요.",
    "insight": "좋아하는 음악 스타일을 알면 내가 어떤 순간에 위로받고 어떤 순간에 에너지를 얻는지 알 수 있어요. 오늘은 평소와 다른 장르도 한번 틀어보면서 감성의 폭을 넓혀보는 것도 좋아요."
  },
  {
    "id": "anger",
    "tag": "감정심리",
    "title": "나의 분노 유형 테스트",
    "emoji": "😤",
    "tagline": "화가 날 때 나는 어떤 모습일까? 나만의 분노 표현 유형을 알아보세요.",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구가 약속을 또 어겼을 때 나는?",
        "options": [
          {
            "text": "바로 전화해서 서운함을 쏟아낸다",
            "value": "explosive"
          },
          {
            "text": "속으로만 서운해하고 아무 말 안 한다",
            "value": "suppress"
          },
          {
            "text": "일단 연락을 줄이고 거리를 둔다",
            "value": "avoid"
          },
          {
            "text": "왜 늦었는지 차분히 이유를 물어본다",
            "value": "logic"
          }
        ]
      },
      {
        "text": "운전 중 갑자기 끼어드는 차를 만나면?",
        "options": [
          {
            "text": "경적을 울리며 바로 화를 낸다",
            "value": "explosive"
          },
          {
            "text": "짜증나지만 혼자 속으로 삭인다",
            "value": "suppress"
          },
          {
            "text": "신경 쓰지 않으려 다른 생각을 한다",
            "value": "avoid"
          },
          {
            "text": "저 사람도 급한 일이 있나보다 생각한다",
            "value": "logic"
          }
        ]
      },
      {
        "text": "직장에서 내 의견이 묵살당했을 때?",
        "options": [
          {
            "text": "그 자리에서 바로 반박한다",
            "value": "explosive"
          },
          {
            "text": "표정은 괜찮지만 속은 부글부글한다",
            "value": "suppress"
          },
          {
            "text": "일단 자리로 돌아가 혼자 식힌다",
            "value": "avoid"
          },
          {
            "text": "나중에 논리적으로 다시 제안한다",
            "value": "logic"
          }
        ]
      },
      {
        "text": "가족이 내 험담을 했다는 걸 알게 되면?",
        "options": [
          {
            "text": "바로 가서 따진다",
            "value": "explosive"
          },
          {
            "text": "서운하지만 내색하지 않는다",
            "value": "suppress"
          },
          {
            "text": "한동안 그 가족과 대화를 피한다",
            "value": "avoid"
          },
          {
            "text": "오해인지 먼저 사실을 확인한다",
            "value": "logic"
          }
        ]
      },
      {
        "text": "화가 머리끝까지 났을 때 몸에서 느껴지는 반응은?",
        "options": [
          {
            "text": "목소리와 손이 바로 떨린다",
            "value": "explosive"
          },
          {
            "text": "속이 답답하고 체한 것 같다",
            "value": "suppress"
          },
          {
            "text": "그 자리를 벗어나고 싶어진다",
            "value": "avoid"
          },
          {
            "text": "머릿속으로 상황을 정리하기 시작한다",
            "value": "logic"
          }
        ]
      },
      {
        "text": "화를 낸 뒤 나의 모습은?",
        "options": [
          {
            "text": "후련하지만 가끔 후회가 남는다",
            "value": "explosive"
          },
          {
            "text": "티는 안 냈지만 며칠을 곱씹는다",
            "value": "suppress"
          },
          {
            "text": "시간이 지나야 겨우 괜찮아진다",
            "value": "avoid"
          },
          {
            "text": "원인을 되짚어보고 다음을 대비한다",
            "value": "logic"
          }
        ]
      },
      {
        "text": "주변 사람이 화를 낼 때 나는?",
        "options": [
          {
            "text": "같이 감정이 격해져서 맞받아친다",
            "value": "explosive"
          },
          {
            "text": "일단 맞춰주며 상황을 넘긴다",
            "value": "suppress"
          },
          {
            "text": "조용히 자리를 비켜준다",
            "value": "avoid"
          },
          {
            "text": "왜 화가 났는지 차근차근 물어본다",
            "value": "logic"
          }
        ]
      },
      {
        "text": "나의 분노를 한마디로 표현하면?",
        "options": [
          {
            "text": "타오르듯 확 올라오는 불꽃",
            "value": "explosive"
          },
          {
            "text": "조용히 쌓이는 눌린 감정",
            "value": "suppress"
          },
          {
            "text": "슬그머니 사라지는 안개",
            "value": "avoid"
          },
          {
            "text": "차갑게 식혀서 분석하는 얼음",
            "value": "logic"
          }
        ]
      }
    ],
    "categories": {
      "explosive": {
        "title": "폭발형 – 솔직한 감정 표현가",
        "emoji": "🔥",
        "desc": "화가 나면 그 순간 바로 표현해서 뒤끝이 없는 솔직한 사람이에요. 감정을 숨기지 않는 솔직함은 큰 장점이지만, 순간의 말이 상처가 될 수 있으니 한 템포만 쉬고 말해보는 연습을 더해보세요."
      },
      "suppress": {
        "title": "억제형 – 참을성 있는 평화주의자",
        "emoji": "🫠",
        "desc": "갈등을 피하고 분위기를 지키려 화를 꾹 참는 평화주의자예요. 주변을 편안하게 만드는 배려심이 돋보이지만, 쌓인 감정이 더 커지기 전에 믿을 수 있는 사람에게 솔직하게 털어놓는 습관을 들여보세요."
      },
      "avoid": {
        "title": "회피형 – 쿨한 거리두기 달인",
        "emoji": "🌫️",
        "desc": "화가 날 상황에서는 일단 자리를 피하며 감정을 가라앉히는 쿨한 사람이에요. 즉흥적으로 번지지 않게 하는 지혜가 있지만, 너무 오래 미루면 오해가 쌓일 수 있으니 마음이 정리되면 짧게라도 대화를 나눠보세요."
      },
      "logic": {
        "title": "분석형 – 차분한 문제 해결사",
        "emoji": "🧠",
        "desc": "화가 나도 원인을 먼저 짚어보고 차분히 해결하려는 이성적인 사람이에요. 감정에 휘둘리지 않는 균형감이 강점이지만, 가끔은 분석보다 먼저 감정 그 자체를 느끼고 표현해도 괜찮다는 걸 기억해보세요."
      }
    },
    "intro": "욱하는 순간, 나는 어떤 모습일까요? 8가지 질문으로 나만의 분노 표현 유형을 알아보세요.",
    "insight": "분노는 억누르거나 참아야 할 감정이 아니라 내 마음이 보내는 신호예요. 내 유형을 알면 화가 날 때 나를 더 잘 다룰 수 있고, 상대의 유형도 이해하면 갈등을 더 부드럽게 풀어갈 수 있어요."
  },
  {
    "id": "travel-3",
    "tag": "여행",
    "title": "나의 여행 스타일 테스트",
    "emoji": "🧳",
    "tagline": "여행 갈 때 진짜 내 모습, 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행 가기 전 내 모습은?",
        "options": [
          {
            "text": "엑셀로 일정표까지 짠다",
            "value": "planner"
          },
          {
            "text": "일단 비행기표만 끊고 본다",
            "value": "spontaneous"
          },
          {
            "text": "숙소 좋은 곳부터 알아본다",
            "value": "healer"
          },
          {
            "text": "그 지역 맛집 리스트부터 찾는다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행지에서 아침에 눈을 뜨면?",
        "options": [
          {
            "text": "오늘 일정표를 다시 체크한다",
            "value": "planner"
          },
          {
            "text": "그날 기분 따라 발길 가는 대로 움직인다",
            "value": "spontaneous"
          },
          {
            "text": "느긋하게 침대에서 더 머문다",
            "value": "healer"
          },
          {
            "text": "아침 먹을 곳부터 검색한다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "동행이 갑자기 일정을 바꾸자고 하면?",
        "options": [
          {
            "text": "이미 짜둔 계획이 있어서 곤란해한다",
            "value": "planner"
          },
          {
            "text": "오히려 반갑다, 새로운 걸 해보자 한다",
            "value": "spontaneous"
          },
          {
            "text": "일정 바뀌는 것보다 쉬는 게 중요하다",
            "value": "healer"
          },
          {
            "text": "거기 맛집이 있는지부터 확인한다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행 예산을 짤 때 나는?",
        "options": [
          {
            "text": "항목별로 세세하게 예산을 나눈다",
            "value": "planner"
          },
          {
            "text": "대략적인 총액만 정해두고 움직인다",
            "value": "spontaneous"
          },
          {
            "text": "숙소에 돈을 가장 많이 쓴다",
            "value": "healer"
          },
          {
            "text": "먹는 데 아낌없이 쓴다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행 중 길을 잃으면?",
        "options": [
          {
            "text": "미리 저장해둔 지도로 바로 찾는다",
            "value": "planner"
          },
          {
            "text": "몰랐던 골목을 발견한 것처럼 즐긴다",
            "value": "spontaneous"
          },
          {
            "text": "아무 카페나 들어가 쉬었다 생각한다",
            "value": "healer"
          },
          {
            "text": "근처에 뭐 맛있는 게 있는지부터 찾아본다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행에서 가장 기억에 남는 순간은?",
        "options": [
          {
            "text": "계획대로 완벽하게 끝낸 하루",
            "value": "planner"
          },
          {
            "text": "예상 못했던 우연한 만남이나 사건",
            "value": "spontaneous"
          },
          {
            "text": "아무것도 안 하고 멍하니 쉬었던 시간",
            "value": "healer"
          },
          {
            "text": "인생 맛집을 발견했던 순간",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "여행 사진첩을 보면 주로?",
        "options": [
          {
            "text": "일정표와 똑같이 찍힌 명소 사진들",
            "value": "planner"
          },
          {
            "text": "그때그때 즉흥적으로 찍은 다양한 사진들",
            "value": "spontaneous"
          },
          {
            "text": "숙소 전망이나 풍경 사진이 많다",
            "value": "healer"
          },
          {
            "text": "음식 사진이 절반 이상이다",
            "value": "foodie"
          }
        ]
      },
      {
        "text": "다음 여행지를 고를 때 가장 먼저 보는 것은?",
        "options": [
          {
            "text": "효율적인 동선과 교통편",
            "value": "planner"
          },
          {
            "text": "아직 안 가본 낯선 곳",
            "value": "spontaneous"
          },
          {
            "text": "조용히 쉴 수 있는 숙소",
            "value": "healer"
          },
          {
            "text": "그 지역 대표 음식",
            "value": "foodie"
          }
        ]
      }
    ],
    "categories": {
      "planner": {
        "title": "플래너형 – 완벽한 설계자",
        "emoji": "🗺️",
        "desc": "여행을 가기도 전에 이미 머릿속에서 완벽한 동선을 그려보는 사람이에요. 덕분에 시간과 돈을 낭비하지 않고 알차게 여행을 즐길 수 있어요. 가끔은 빈 시간표 한 칸쯤 비워두면 계획 밖의 즐거움도 만날 수 있을 거예요."
      },
      "spontaneous": {
        "title": "즉흥 모험가형 – 발길 따라가는 사람",
        "emoji": "🎒",
        "desc": "정해진 일정보다 그 순간의 느낌을 믿고 움직이는 사람이에요. 그래서 남들이 잘 못 보는 뜻밖의 풍경이나 인연을 만나는 경우가 많아요. 숙소나 교통편처럼 중요한 예약만 미리 챙겨두면 더 든든한 여행이 될 거예요."
      },
      "healer": {
        "title": "힐링 휴양형 – 제대로 쉬는 사람",
        "emoji": "🏖️",
        "desc": "바쁜 일상에서 벗어나 제대로 쉬는 것 자체가 여행의 목적인 사람이에요. 무리해서 이것저것 보러 다니지 않아도 충분히 만족하는 편이라 여행 후에도 금방 회복돼요. 가끔은 숙소 밖으로 나가 가까운 곳을 가볍게 둘러보는 것도 좋은 추억이 될 수 있어요."
      },
      "foodie": {
        "title": "맛집 탐험가형 – 미식으로 여행하는 사람",
        "emoji": "🍜",
        "desc": "그 지역을 가장 잘 이해하는 방법은 음식이라고 믿는 사람이에요. 덕분에 여행마다 그 동네만의 맛과 분위기를 제대로 느끼고 돌아와요. 한 끼 정도는 느긋하게 걸으며 동네 구경하는 시간도 남겨두면 더 풍성한 여행이 될 거예요."
      }
    },
    "intro": "여행지를 고르고 짐을 싸는 순간부터 사람마다 성향이 다 다르게 드러나요. 8가지 상황으로 나의 진짜 여행 스타일을 알아보세요.",
    "insight": "여행 스타일에는 정답이 없어요. 함께 여행하는 사람과 스타일이 다르다면 미리 알아두는 것만으로도 여행 중 다툼을 많이 줄일 수 있어요. 서로의 스타일을 공유하고 적당히 맞춰가 보세요."
  },
  {
    "id": "nunchi-2",
    "tag": "사회생활",
    "title": "나의 눈치 지수 테스트",
    "emoji": "👀",
    "tagline": "그 말, 진짜 의미를 알아챌 수 있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "상사가 \"오늘 회식 꼭 참석 안 해도 돼요~\"라고 말했다. 나는?",
        "options": [
          {
            "text": "진짜 안 가도 되는구나 하고 바로 집에 간다",
            "value": 1
          },
          {
            "text": "조금 고민되지만 일단 안 간다",
            "value": 2
          },
          {
            "text": "분위기를 봐서 참석 여부를 결정한다",
            "value": 3
          },
          {
            "text": "말투와 표정을 보고 진짜 의미를 파악해 참석한다",
            "value": 4
          }
        ]
      },
      {
        "text": "단체 카톡방에서 내 메시지에만 한참 답장이 없다. 나는?",
        "options": [
          {
            "text": "전혀 신경 쓰지 않는다",
            "value": 1
          },
          {
            "text": "조금 신경 쓰이지만 그냥 넘긴다",
            "value": 2
          },
          {
            "text": "왜 그런지 대화 분위기를 살펴본다",
            "value": 3
          },
          {
            "text": "대화 흐름을 다시 읽고 타이밍을 파악한다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구가 평소와 달리 말수가 눈에 띄게 줄었다. 나는?",
        "options": [
          {
            "text": "평소와 다름을 거의 느끼지 못한다",
            "value": 1
          },
          {
            "text": "시간이 좀 지난 뒤에야 \"무슨 일 있어?\"라고 묻는다",
            "value": 2
          },
          {
            "text": "표정을 보고 금방 눈치챈다",
            "value": 3
          },
          {
            "text": "말하기 전에 먼저 다가가 슬쩍 챙긴다",
            "value": 4
          }
        ]
      },
      {
        "text": "회의 중 내가 말하고 있는데 다들 슬쩍 시계를 본다. 나는?",
        "options": [
          {
            "text": "신경 쓰지 않고 하던 말을 계속 이어간다",
            "value": 1
          },
          {
            "text": "말은 끝까지 하지만 살짝 신경이 쓰인다",
            "value": 2
          },
          {
            "text": "눈치채고 말을 짧게 정리한다",
            "value": 3
          },
          {
            "text": "분위기를 바로 파악하고 서둘러 마무리한다",
            "value": 4
          }
        ]
      },
      {
        "text": "가족 모임에서 갑자기 어색한 침묵이 흐른다. 나는?",
        "options": [
          {
            "text": "침묵을 특별히 의식하지 못한다",
            "value": 1
          },
          {
            "text": "어색함을 느끼지만 가만히 있는다",
            "value": 2
          },
          {
            "text": "분위기를 바꿀 말을 생각해본다",
            "value": 3
          },
          {
            "text": "바로 화제를 돌려 분위기를 풀어준다",
            "value": 4
          }
        ]
      },
      {
        "text": "식당에서 직원이 눈에 띄게 바쁘게 움직인다. 나는?",
        "options": [
          {
            "text": "상관없이 바로 손을 들어 주문을 요청한다",
            "value": 1
          },
          {
            "text": "잠깐 기다리다 그냥 부른다",
            "value": 2
          },
          {
            "text": "타이밍을 봐서 조심스럽게 부른다",
            "value": 3
          },
          {
            "text": "직원의 동선을 살피다 적절한 순간에 요청한다",
            "value": 4
          }
        ]
      },
      {
        "text": "발표 중 상사의 표정이 살짝 굳어지는 게 보인다. 나는?",
        "options": [
          {
            "text": "전혀 알아차리지 못하고 계속 진행한다",
            "value": 1
          },
          {
            "text": "발표가 끝난 뒤에야 분위기를 느낀다",
            "value": 2
          },
          {
            "text": "눈치채지만 일단 계속 진행한다",
            "value": 3
          },
          {
            "text": "바로 톤을 바꾸거나 설명을 조정한다",
            "value": 4
          }
        ]
      },
      {
        "text": "소개팅 자리에서 상대방이 자꾸 시계를 확인한다. 나는?",
        "options": [
          {
            "text": "눈치채지 못하고 계속 이야기를 이어간다",
            "value": 1
          },
          {
            "text": "신경 쓰이지만 특별히 행동을 바꾸지 않는다",
            "value": 2
          },
          {
            "text": "슬쩍 자리를 마무리할 준비를 한다",
            "value": 3
          },
          {
            "text": "분위기를 바로 읽고 자연스럽게 마무리를 제안한다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "눈치보다 직진이 편한 타입이에요",
        "emoji": "🌱",
        "desc": "말을 돌리지 않고 솔직하게 받아들이는 꾸밈없는 사람이에요. 덕분에 관계가 단순하고 편해지는 장점이 있으니, 가끔 상대의 표정이나 말투를 한 번 더 살펴보는 습관을 들이면 사람들과의 호흡이 한층 편해질 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "눈치를 익혀가는 중이에요",
        "emoji": "🌤️",
        "desc": "분위기를 읽어내는 감각이 서서히 자라고 있는 사람이에요. 때로는 놓치고 때로는 딱 알아채는 편이니, 애매한 순간에는 조금 더 기다려보며 상황을 살피는 연습을 하면 눈치가 한결 빨라질 거예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "눈치가 빠른 편이에요",
        "emoji": "🔍",
        "desc": "표정이나 말투의 작은 변화도 잘 캐치하는 센스 있는 사람이에요. 분위기를 읽고 적절히 대응하는 능력이 좋으니, 가끔은 눈치 보기보다 솔직한 내 생각을 먼저 꺼내보는 것도 관계에 도움이 될 거예요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "눈치 백단, 분위기 메이커예요",
        "emoji": "✨",
        "desc": "사람들의 미묘한 신호까지 빠르게 읽어내는 타고난 분위기 메이커예요. 주변 사람들이 편하게 느끼는 이유가 바로 당신 덕분이니, 때로는 남을 살피는 만큼 자신의 마음도 잘 챙겨주는 걸 잊지 마세요."
      }
    ],
    "intro": "같은 말도 누군가는 그대로 듣고, 누군가는 숨은 의미까지 읽어내죠. 8가지 상황으로 지금 내 눈치 지수를 확인해보세요.",
    "insight": "눈치가 빠르다는 건 결국 상대를 배려하는 마음에서 나와요. 다만 너무 눈치만 보다 보면 내 마음은 뒷전이 되기 쉬우니, 상황을 읽는 능력에 더해 내 생각도 솔직하게 표현하는 균형을 연습해보세요."
  },
  {
    "id": "spending-5",
    "tag": "소비심리",
    "title": "나의 소비 성향 테스트",
    "emoji": "💸",
    "tagline": "돈을 쓸 때 드러나는 진짜 내 모습은 어떤 유형일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "바로 저축과 예산을 나눠놓는다",
            "value": "planner"
          },
          {
            "text": "평소 사고 싶었던 걸 바로 지른다",
            "value": "impulse"
          },
          {
            "text": "여행이나 하고 싶던 경험을 예약한다",
            "value": "experience"
          },
          {
            "text": "좋아하는 카페나 마사지 등으로 나를 위한 소비를 한다",
            "value": "healing"
          }
        ]
      },
      {
        "text": "쇼핑할 때 나의 모습은?",
        "options": [
          {
            "text": "미리 리스트를 적어가서 그대로 산다",
            "value": "planner"
          },
          {
            "text": "매장을 둘러보다 마음에 드는 걸 바로 담는다",
            "value": "impulse"
          },
          {
            "text": "그 물건으로 할 수 있는 새로운 경험을 떠올린다",
            "value": "experience"
          },
          {
            "text": "스트레스가 풀리는 걸 고른다",
            "value": "healing"
          }
        ]
      },
      {
        "text": "친구가 갑자기 여행을 제안하면?",
        "options": [
          {
            "text": "예산부터 확인하고 계획에 넣을지 고민한다",
            "value": "planner"
          },
          {
            "text": "일단 간다고 하고 나중에 생각한다",
            "value": "impulse"
          },
          {
            "text": "바로 좋다고 하며 설레한다",
            "value": "experience"
          },
          {
            "text": "힐링할 기회라며 반긴다",
            "value": "healing"
          }
        ]
      },
      {
        "text": "세일 소식을 보면?",
        "options": [
          {
            "text": "필요한 것만 장바구니에 담아둔다",
            "value": "planner"
          },
          {
            "text": "이것저것 담다가 결제 금액에 놀란다",
            "value": "impulse"
          },
          {
            "text": "평소 못 가본 곳 체험권을 찾아본다",
            "value": "experience"
          },
          {
            "text": "나를 위한 작은 선물을 고른다",
            "value": "healing"
          }
        ]
      },
      {
        "text": "한 달 카드값 고지서를 보면?",
        "options": [
          {
            "text": "항목별로 꼼꼼히 확인하고 다음 달 예산을 조정한다",
            "value": "planner"
          },
          {
            "text": "어디에 썼는지 가물가물하다",
            "value": "impulse"
          },
          {
            "text": "추억이 남는 소비라 후회 없다",
            "value": "experience"
          },
          {
            "text": "그만큼 힐링했으니 괜찮다고 생각한다",
            "value": "healing"
          }
        ]
      },
      {
        "text": "갑자기 큰 돈이 생긴다면?",
        "options": [
          {
            "text": "일부는 저축, 일부는 계획된 곳에 쓴다",
            "value": "planner"
          },
          {
            "text": "평소 갖고 싶던 걸 바로 산다",
            "value": "impulse"
          },
          {
            "text": "버킷리스트 여행을 떠난다",
            "value": "experience"
          },
          {
            "text": "집이나 공간을 아늑하게 꾸미는 데 쓴다",
            "value": "healing"
          }
        ]
      },
      {
        "text": "돈을 쓰고 나서 드는 감정은?",
        "options": [
          {
            "text": "계획대로 썼다는 뿌듯함",
            "value": "planner"
          },
          {
            "text": "짜릿하지만 가끔 드는 후회",
            "value": "impulse"
          },
          {
            "text": "새로운 걸 경험했다는 만족감",
            "value": "experience"
          },
          {
            "text": "마음이 편안해졌다는 안도감",
            "value": "healing"
          }
        ]
      },
      {
        "text": "주변 사람들이 보는 나의 소비 스타일은?",
        "options": [
          {
            "text": "알뜰하고 계획적이다",
            "value": "planner"
          },
          {
            "text": "즉흥적이고 화끈하다",
            "value": "impulse"
          },
          {
            "text": "경험을 중요하게 여긴다",
            "value": "experience"
          },
          {
            "text": "자기관리를 잘한다",
            "value": "healing"
          }
        ]
      }
    ],
    "categories": {
      "planner": {
        "title": "알찬 계획형 – 똑똑한 소비자",
        "emoji": "🧮",
        "desc": "쓰기 전에 생각하고, 쓰고 난 뒤엔 후회가 적은 사람이에요. 정해진 예산 안에서도 만족을 찾아내는 영리함이 있어서 돈 관리에 자신감도 생겨요. 다만 너무 계획에만 갇히면 작은 즐거움을 놓칠 수 있으니, 가끔은 예산 밖에서 즉흥적인 선물을 스스로에게 줘보세요."
      },
      "impulse": {
        "title": "즉흥 지름신형 – 순간을 사는 사람",
        "emoji": "⚡",
        "desc": "마음이 움직이는 순간을 놓치지 않는 사람이에요. 그 순발력 덕분에 좋아하는 걸 망설임 없이 손에 넣는 즐거움을 자주 누리죠. 결제 후 당황하는 일이 잦다면, 담은 걸 바로 사지 말고 10분만 더 생각해보는 습관을 들여보세요."
      },
      "experience": {
        "title": "경험 수집형 – 추억에 투자하는 사람",
        "emoji": "🧳",
        "desc": "물건보다 순간과 추억에 가치를 두는 사람이에요. 여행이나 새로운 체험에 아낌없이 투자하는 덕분에 인생의 이야기가 점점 풍성해져요. 통장이 자주 비어 있다면, 경험을 위한 돈을 따로 모아두는 것도 좋은 방법이에요."
      },
      "healing": {
        "title": "힐링 자본형 – 나를 돌보는 소비자",
        "emoji": "🛁",
        "desc": "자신을 돌보는 데 돈을 쓸 줄 아는 사람이에요. 작은 사치가 쌓인 스트레스를 풀어주고 다시 일상을 버틸 힘을 주죠. 힐링 소비가 습관처럼 반복된다면, 돈 없이도 쉴 수 있는 나만의 방법을 함께 찾아보는 것도 균형에 도움이 돼요."
      }
    },
    "intro": "같은 월급을 받아도 쓰는 방식은 사람마다 다 달라요. 8가지 소비 상황으로 나의 진짜 소비 유형을 확인해보세요.",
    "insight": "소비 성향에는 옳고 그름이 없어요. 내 유형을 알고 나면 무작정 참기보다 내 성향에 맞는 절약법을 찾는 게 훨씬 오래 지속하기 쉬워요."
  },
  {
    "id": "reading",
    "tag": "독서",
    "title": "나의 독서 취향 테스트",
    "emoji": "📚",
    "tagline": "책장을 넘기는 방식에 숨겨진 내 마음은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "서점에 가면 제일 먼저 향하는 코너는?",
        "options": [
          {
            "text": "스릴러·추리 코너로 바로 간다",
            "value": "adventure"
          },
          {
            "text": "에세이·힐링 코너를 천천히 둘러본다",
            "value": "healing"
          },
          {
            "text": "인문·과학 코너에서 궁금한 주제를 찾는다",
            "value": "explorer"
          },
          {
            "text": "소설·판타지 코너에서 표지에 끌리는 책을 고른다",
            "value": "dreamer"
          }
        ]
      },
      {
        "text": "책을 고를 때 가장 중요한 기준은?",
        "options": [
          {
            "text": "얼마나 긴장감 있고 몰입되는지",
            "value": "adventure"
          },
          {
            "text": "읽고 나서 마음이 편안해지는지",
            "value": "healing"
          },
          {
            "text": "새로운 정보나 통찰을 얻을 수 있는지",
            "value": "explorer"
          },
          {
            "text": "다른 세계로 빠져들게 해주는지",
            "value": "dreamer"
          }
        ]
      },
      {
        "text": "주인공에게 가장 바라는 모습은?",
        "options": [
          {
            "text": "위기를 뚫고 나가는 용기",
            "value": "adventure"
          },
          {
            "text": "자신의 상처를 보듬는 따뜻함",
            "value": "healing"
          },
          {
            "text": "끝까지 진실을 파헤치는 집요함",
            "value": "explorer"
          },
          {
            "text": "현실을 뛰어넘는 특별한 능력",
            "value": "dreamer"
          }
        ]
      },
      {
        "text": "책 추천을 받을 때 가장 듣고 싶은 말은?",
        "options": [
          {
            "text": "\"한 장 넘기면 멈출 수 없어\"",
            "value": "adventure"
          },
          {
            "text": "\"읽고 나면 마음이 따뜻해져\"",
            "value": "healing"
          },
          {
            "text": "\"생각할 거리를 많이 던져줘\"",
            "value": "explorer"
          },
          {
            "text": "\"완전히 다른 세상에 빠질 수 있어\"",
            "value": "dreamer"
          }
        ]
      },
      {
        "text": "책을 읽다가 중간에 포기하게 되는 경우는?",
        "options": [
          {
            "text": "사건 전개가 너무 느릴 때",
            "value": "adventure"
          },
          {
            "text": "분위기가 너무 무겁고 삭막할 때",
            "value": "healing"
          },
          {
            "text": "내용에 설득력이나 근거가 부족할 때",
            "value": "explorer"
          },
          {
            "text": "세계관이나 설정이 와닿지 않을 때",
            "value": "dreamer"
          }
        ]
      },
      {
        "text": "여행 갈 때 챙길 책 한 권을 고른다면?",
        "options": [
          {
            "text": "반전이 쉴 새 없이 터지는 추리소설",
            "value": "adventure"
          },
          {
            "text": "가볍게 읽히는 힐링 에세이",
            "value": "healing"
          },
          {
            "text": "평소 관심 있던 주제의 교양서",
            "value": "explorer"
          },
          {
            "text": "낯선 세계를 그린 장편 판타지",
            "value": "dreamer"
          }
        ]
      },
      {
        "text": "좋아하는 책을 다 읽고 난 뒤 드는 생각은?",
        "options": [
          {
            "text": "\"다음엔 또 어떤 반전이 있을까\"",
            "value": "adventure"
          },
          {
            "text": "\"한동안 마음이 포근했다\"",
            "value": "healing"
          },
          {
            "text": "\"이 주제를 더 찾아보고 싶다\"",
            "value": "explorer"
          },
          {
            "text": "\"그 세계에 더 머물고 싶다\"",
            "value": "dreamer"
          }
        ]
      },
      {
        "text": "나에게 독서란?",
        "options": [
          {
            "text": "짜릿한 자극이자 스트레스 해소",
            "value": "adventure"
          },
          {
            "text": "하루를 마무리하는 위로의 시간",
            "value": "healing"
          },
          {
            "text": "세상을 이해하는 공부의 도구",
            "value": "explorer"
          },
          {
            "text": "현실에서 잠시 벗어나는 탈출구",
            "value": "dreamer"
          }
        ]
      }
    ],
    "categories": {
      "adventure": {
        "title": "모험가형 – 짜릿한 몰입을 즐기는 독자",
        "emoji": "🗺️",
        "desc": "긴장감 있는 전개와 예측 못한 반전에서 짜릿함을 느끼는 사람이에요. 몰입력이 좋아서 한 번 책을 펼치면 끝까지 손에서 놓지 못하는 편이죠. 다만 가끔은 천천히 머무는 챕터도 건너뛰지 않고 음미해보면 또 다른 재미를 발견할 수 있어요."
      },
      "healing": {
        "title": "힐링가형 – 마음을 다독이는 독자",
        "emoji": "🌿",
        "desc": "책을 통해 지친 마음을 쉬게 하고 위로받는 사람이에요. 조용히 책장을 넘기는 그 시간만으로도 하루의 피로가 풀리곤 하죠. 가끔은 조금 낯설고 도전적인 이야기도 한 편 집어본다면 익숙한 위로 말고도 새로운 발견이 기다리고 있을 거예요."
      },
      "explorer": {
        "title": "탐구가형 – 질문을 파고드는 독자",
        "emoji": "🔍",
        "desc": "궁금한 게 생기면 끝까지 파고들어 답을 찾으려는 사람이에요. 읽은 지식을 차곡차곡 쌓아가는 태도가 큰 강점이죠. 다만 정보 찾기에만 몰두하다 보면 이야기 자체가 주는 감정은 놓치기 쉬우니, 가끔은 분석을 내려두고 그냥 이야기에 푹 빠져보는 것도 좋아요."
      },
      "dreamer": {
        "title": "몽상가형 – 상상 속에 머무는 독자",
        "emoji": "✨",
        "desc": "책장을 넘기는 순간 현실과는 다른 세계로 자유롭게 떠나는 사람이에요. 풍부한 상상력으로 이야기 속 세계를 누구보다 생생하게 느끼는 편이죠. 가끔은 그 상상을 일기나 메모로 옮겨보면 나만의 이야기로 발전시킬 수도 있을 거예요."
      }
    },
    "intro": "서점에서 어떤 코너로 발이 먼저 향하는지에는 생각보다 많은 마음이 담겨 있어요. 8가지 질문으로 내가 책과 어떤 방식으로 만나는 사람인지 확인해보세요.",
    "insight": "독서 취향에 좋고 나쁨은 없어요. 다만 내가 어떤 이야기에 끌리는지 알면 지금 마음이 무엇을 원하는지도 함께 보일 때가 많아요. 결과를 참고해서 오늘은 평소와 다른 코너의 책 한 권을 집어보는 것도 재미있는 시도가 될 거예요."
  },
  {
    "id": "friendship-2",
    "tag": "우정",
    "title": "나의 우정 스타일 테스트",
    "emoji": "🤝",
    "tagline": "친구 사이에서 나는 어떤 역할을 하고 있을까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구가 갑자기 연락이 뜸해지면?",
        "options": [
          {
            "text": "내가 먼저 연락해서 안부를 묻는다",
            "value": "sunflower"
          },
          {
            "text": "특별히 신경 쓰지 않고 기다린다",
            "value": "basecamp"
          },
          {
            "text": "다른 친구들한테 연락해서 다같이 모이자고 한다",
            "value": "moodmaker"
          },
          {
            "text": "무슨 일 있는지 조용히 지켜본다",
            "value": "observer"
          }
        ]
      },
      {
        "text": "새로운 모임에 가면 나는?",
        "options": [
          {
            "text": "자연스럽게 먼저 말을 걸며 친해진다",
            "value": "sunflower"
          },
          {
            "text": "있는 그대로 편하게 녹아든다",
            "value": "basecamp"
          },
          {
            "text": "분위기를 살리려고 적극적으로 나선다",
            "value": "moodmaker"
          },
          {
            "text": "구석에서 지켜보다 마음 맞는 사람과 깊게 대화한다",
            "value": "observer"
          }
        ]
      },
      {
        "text": "친구가 힘든 일을 겪고 있을 때 나는?",
        "options": [
          {
            "text": "바로 연락해서 괜찮은지 물어본다",
            "value": "sunflower"
          },
          {
            "text": "옆에서 묵묵히 곁을 지켜준다",
            "value": "basecamp"
          },
          {
            "text": "다같이 모여서 기분 전환할 자리를 만든다",
            "value": "moodmaker"
          },
          {
            "text": "조용히 이야기를 들어주고 공감해준다",
            "value": "observer"
          }
        ]
      },
      {
        "text": "약속을 잡을 때 나는?",
        "options": [
          {
            "text": "내가 먼저 날짜와 장소를 제안한다",
            "value": "sunflower"
          },
          {
            "text": "누가 정하든 맞춰서 간다",
            "value": "basecamp"
          },
          {
            "text": "다같이 재밌게 놀 거리를 기획한다",
            "value": "moodmaker"
          },
          {
            "text": "친한 한두 명과만 조용히 약속을 잡는다",
            "value": "observer"
          }
        ]
      },
      {
        "text": "친구 관계에서 내가 가장 자신 있는 부분은?",
        "options": [
          {
            "text": "먼저 다가가는 용기",
            "value": "sunflower"
          },
          {
            "text": "변하지 않는 꾸준함",
            "value": "basecamp"
          },
          {
            "text": "분위기를 즐겁게 만드는 센스",
            "value": "moodmaker"
          },
          {
            "text": "상대의 말을 깊이 들어주는 것",
            "value": "observer"
          }
        ]
      },
      {
        "text": "오랜만에 만난 친구와 대화할 때?",
        "options": [
          {
            "text": "밀린 이야기를 신나게 쏟아낸다",
            "value": "sunflower"
          },
          {
            "text": "어제 만난 것처럼 편하게 이어간다",
            "value": "basecamp"
          },
          {
            "text": "분위기를 띄우며 다같이 웃게 만든다",
            "value": "moodmaker"
          },
          {
            "text": "한 사람 한 사람과 깊은 이야기를 나눈다",
            "value": "observer"
          }
        ]
      },
      {
        "text": "단체 카톡방에서 나는?",
        "options": [
          {
            "text": "먼저 메시지를 보내고 대화를 이끈다",
            "value": "sunflower"
          },
          {
            "text": "필요할 때만 조용히 답장한다",
            "value": "basecamp"
          },
          {
            "text": "이모티콘과 드립으로 분위기를 살린다",
            "value": "moodmaker"
          },
          {
            "text": "읽고 있지만 잘 나서지 않는다",
            "value": "observer"
          }
        ]
      },
      {
        "text": "친구에게 서운한 일이 생기면?",
        "options": [
          {
            "text": "솔직하게 바로 이야기해서 풀어버린다",
            "value": "sunflower"
          },
          {
            "text": "시간이 지나면 자연스레 괜찮아진다",
            "value": "basecamp"
          },
          {
            "text": "가볍게 웃으며 넘기고 다음에 더 잘해준다",
            "value": "moodmaker"
          },
          {
            "text": "혼자 생각을 정리한 뒤 차분히 말을 건넨다",
            "value": "observer"
          }
        ]
      }
    ],
    "categories": {
      "sunflower": {
        "title": "해바라기형 – 먼저 다가가는 든든한 친구",
        "emoji": "🌻",
        "desc": "먼저 연락하고 먼저 챙기는 사람이에요. 관계가 끊어지지 않는 건 대부분 이 사람의 그 한 걸음 덕분이죠. 가끔은 나도 받는 연습을 해보면 관계가 더 편안해질 거예요."
      },
      "basecamp": {
        "title": "베이스캠프형 – 언제나 그 자리에 있는 친구",
        "emoji": "🏕️",
        "desc": "자주 연락하지 않아도 마음은 늘 그 자리에 있는 사람이에요. 호들갑 없이 묵묵히 곁을 지켜주는 존재감이 오래가는 친구 관계의 비결이죠. 가끔은 먼저 안부를 묻는 작은 한마디도 건네보세요."
      },
      "moodmaker": {
        "title": "분위기메이커형 – 모임을 살리는 활력소",
        "emoji": "🎉",
        "desc": "어디서든 분위기를 밝게 만드는 재주가 있는 사람이에요. 그 에너지 덕분에 모임마다 사람들이 당신을 찾게 되죠. 신나는 순간들 사이에 가끔은 속마음을 터놓는 시간도 가져보세요."
      },
      "observer": {
        "title": "조용한 관찰자형 – 깊이 들어주는 친구",
        "emoji": "🌙",
        "desc": "말보다 귀를 먼저 여는 사람이에요. 가벼운 수다보다 깊은 이야기를 나눌 때 더 편안함을 느끼고, 그 진심 덕분에 사람들이 비밀을 편히 털어놓게 되죠. 가끔은 당신의 이야기도 먼저 꺼내보세요."
      }
    },
    "intro": "같이 있을 때 더 빛나는 사람이 있고, 늘 그 자리에서 편안함을 주는 사람이 있어요. 우정 스타일 테스트는 8가지 상황으로 당신이 친구 관계에서 어떤 역할을 하고 있는지 보여줘요.",
    "insight": "우정의 모양은 저마다 다르지만, 그 다름이 관계를 더 풍성하게 만들어줘요. 친구들과 함께 테스트해보고 서로 어떤 역할을 맡고 있는지 이야기 나눠보면, 그동안 당연하게 여겼던 서로의 배려를 다시 발견하게 될 거예요."
  },
  {
    "id": "spending-6",
    "tag": "소비",
    "title": "나의 소비 스타일 테스트",
    "emoji": "💳",
    "tagline": "나는 돈 앞에서 어떤 사람일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 제일 먼저 드는 생각은?",
        "options": [
          {
            "text": "그동안 참았던 걸 질러야지",
            "value": "flex"
          },
          {
            "text": "일단 저축부터 해야 안심된다",
            "value": "saver"
          },
          {
            "text": "이번 달 예산을 다시 짜본다",
            "value": "planner"
          },
          {
            "text": "좋아하는 것에 먼저 투자한다",
            "value": "value"
          }
        ]
      },
      {
        "text": "쇼핑할 때 나의 모습은?",
        "options": [
          {
            "text": "마음에 들면 고민 없이 결제한다",
            "value": "flex"
          },
          {
            "text": "할인가를 보고 또 봐도 아깝다",
            "value": "saver"
          },
          {
            "text": "장바구니에 담고 예산과 비교해본다",
            "value": "planner"
          },
          {
            "text": "취향에 맞으면 비싸도 산다",
            "value": "value"
          }
        ]
      },
      {
        "text": "스트레스를 받으면?",
        "options": [
          {
            "text": "일단 사고 나서 기분을 푼다",
            "value": "flex"
          },
          {
            "text": "돈 쓰는 게 더 스트레스라 참는다",
            "value": "saver"
          },
          {
            "text": "쓸 만큼만 정해두고 그 안에서 쓴다",
            "value": "planner"
          },
          {
            "text": "평소 안 쓰던 취미에 지갑을 연다",
            "value": "value"
          }
        ]
      },
      {
        "text": "친구가 비싼 물건을 샀다고 하면?",
        "options": [
          {
            "text": "나도 당장 사고 싶어진다",
            "value": "flex"
          },
          {
            "text": "그 돈이면 얼마를 모을 수 있는지 계산한다",
            "value": "saver"
          },
          {
            "text": "정말 필요한 건지부터 따져본다",
            "value": "planner"
          },
          {
            "text": "취향에 맞으면 괜찮다고 생각한다",
            "value": "value"
          }
        ]
      },
      {
        "text": "소비 내역을 돌아보면?",
        "options": [
          {
            "text": "거의 기록해본 적이 없다",
            "value": "flex"
          },
          {
            "text": "꼼꼼히 기록하고 아낀 걸 확인한다",
            "value": "saver"
          },
          {
            "text": "매달 비슷한 비율로 맞춰져 있다",
            "value": "planner"
          },
          {
            "text": "특정 분야에 유독 몰려 있다",
            "value": "value"
          }
        ]
      },
      {
        "text": "여행 갈 때 소비 방식은?",
        "options": [
          {
            "text": "현지에서 끌리는 대로 쓴다",
            "value": "flex"
          },
          {
            "text": "최대한 아끼는 코스로 짠다",
            "value": "saver"
          },
          {
            "text": "예산을 미리 정해두고 그 안에서만 쓴다",
            "value": "planner"
          },
          {
            "text": "맛집이나 경험 등 좋아하는 데만 크게 쓴다",
            "value": "value"
          }
        ]
      },
      {
        "text": "할부나 카드 혜택에 대한 생각은?",
        "options": [
          {
            "text": "일단 쓰고 나중에 갚으면 된다",
            "value": "flex"
          },
          {
            "text": "할부는 최대한 피하고 싶다",
            "value": "saver"
          },
          {
            "text": "혜택과 조건을 비교해 똑똑하게 쓴다",
            "value": "planner"
          },
          {
            "text": "혜택보다 좋아하는 브랜드가 우선이다",
            "value": "value"
          }
        ]
      },
      {
        "text": "돈이 부족하다고 느껴질 때?",
        "options": [
          {
            "text": "그래도 쓸 건 쓰면서 산다",
            "value": "flex"
          },
          {
            "text": "바로 지출을 줄이고 긴장한다",
            "value": "saver"
          },
          {
            "text": "지출 내역을 점검하고 계획을 세운다",
            "value": "planner"
          },
          {
            "text": "좋아하는 것만은 줄이지 않는다",
            "value": "value"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금 이 순간에 투자하는 사람",
        "emoji": "💥",
        "desc": "돈을 쌓아두기보다 지금의 기분과 순간을 위해 쓰는 사람이에요. 망설임 없이 질러버리는 과감함 덕분에 하고 싶은 건 미루지 않고 바로 해보는 편이죠. 가끔은 한 달 뒤의 나를 위해 소액이라도 남겨두는 습관을 만들어보세요."
      },
      "saver": {
        "title": "알짠형 – 모으는 데서 안심을 얻는 사람",
        "emoji": "🐿️",
        "desc": "통장에 숫자가 쌓이는 걸 볼 때 가장 든든함을 느끼는 사람이에요. 작은 지출도 허투루 넘기지 않는 꼼꼼함 덕분에 미래를 위한 자산이 단단하게 쌓이고 있어요. 가끔은 그 돈의 일부를 지금의 나를 위한 작은 선물로 써봐도 좋아요."
      },
      "planner": {
        "title": "플랜형 – 예산 안에서 똑똑하게 쓰는 사람",
        "emoji": "📊",
        "desc": "쓰기 전에 먼저 계획을 세우고, 그 틀 안에서 합리적으로 소비하는 사람이에요. 충동구매로 후회하는 일이 적고, 돈의 흐름을 스스로 통제하고 있다는 안정감이 큰 장점이에요. 때로는 계획에 없던 작은 즐거움에도 여유를 내줘보세요."
      },
      "value": {
        "title": "취향형 – 좋아하는 것엔 아낌없는 사람",
        "emoji": "🎯",
        "desc": "관심 없는 분야는 짠돌이지만, 진짜 좋아하는 분야 앞에서는 지갑이 활짝 열리는 사람이에요. 취향이 뚜렷해서 소비에도 '나다움'이 분명히 드러나요. 다만 그 분야의 지출만큼은 가끔 상한선을 정해두면 더 건강한 소비가 될 수 있어요."
      }
    },
    "intro": "월급날의 설렘부터 카드값 고지서의 한숨까지, 돈을 대하는 태도에는 저마다의 성격이 담겨 있어요. 8가지 상황으로 나의 소비 스타일을 확인해보세요.",
    "insight": "소비 스타일에 정답은 없지만, 내가 어떤 상황에서 지갑을 쉽게 여는지 알아두면 과소비를 막는 데 도움이 돼요. 이번 달 소비 내역을 테스트 결과와 비교해보면서, 나에게 맞는 소비 습관을 하나씩 만들어가 보세요."
  },
  {
    "id": "empathy-3",
    "tag": "공감능력",
    "title": "나의 공감능력 지수 테스트",
    "emoji": "🤝",
    "tagline": "말하지 않아도 느껴지는 마음, 나는 얼마나 공감할 수 있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "친구가 힘든 일을 털어놓을 때 나는?",
        "options": [
          {
            "text": "내 얘기로 넘어가거나 해결책만 던진다",
            "value": 1
          },
          {
            "text": "듣기는 하지만 크게 공감되지는 않는다",
            "value": 2
          },
          {
            "text": "진심으로 들어주려 노력한다",
            "value": 3
          },
          {
            "text": "그 감정에 깊이 몰입해 같이 울컥한다",
            "value": 4
          }
        ]
      },
      {
        "text": "영화나 드라마를 볼 때 나는?",
        "options": [
          {
            "text": "캐릭터의 감정에 잘 몰입이 안 된다",
            "value": 1
          },
          {
            "text": "상황은 이해해도 감정까지는 와닿지 않는다",
            "value": 2
          },
          {
            "text": "주인공의 감정에 자연스럽게 공감한다",
            "value": 3
          },
          {
            "text": "캐릭터가 울면 나도 같이 눈물이 난다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가 화를 내고 있을 때 나는?",
        "options": [
          {
            "text": "왜 저러나 싶고 거리를 두게 된다",
            "value": 1
          },
          {
            "text": "일단 진정시키는 데만 집중한다",
            "value": 2
          },
          {
            "text": "그 사람 입장에서 이해해보려 한다",
            "value": 3
          },
          {
            "text": "그 감정이 전해져서 나도 같이 긴장된다",
            "value": 4
          }
        ]
      },
      {
        "text": "길에서 넘어진 사람을 보면?",
        "options": [
          {
            "text": "별생각 없이 지나간다",
            "value": 1
          },
          {
            "text": "괜찮을까 잠깐 생각하고 지나간다",
            "value": 2
          },
          {
            "text": "다가가서 괜찮은지 물어본다",
            "value": 3
          },
          {
            "text": "내 일처럼 놀라서 바로 뛰어간다",
            "value": 4
          }
        ]
      },
      {
        "text": "대화 중 상대 표정이 평소와 다르면?",
        "options": [
          {
            "text": "잘 눈치채지 못한다",
            "value": 1
          },
          {
            "text": "나중에서야 알아챈다",
            "value": 2
          },
          {
            "text": "금방 알아채고 신경이 쓰인다",
            "value": 3
          },
          {
            "text": "말보다 표정에서 먼저 감정을 읽는다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구가 기쁜 소식을 전할 때 나는?",
        "options": [
          {
            "text": "무덤덤하게 반응한다",
            "value": 1
          },
          {
            "text": "축하는 하지만 크게 감흥은 없다",
            "value": 2
          },
          {
            "text": "같이 기뻐하며 축하해준다",
            "value": 3
          },
          {
            "text": "내 일처럼 신나서 호들갑을 떤다",
            "value": 4
          }
        ]
      },
      {
        "text": "다른 사람과 의견이 다를 때 나는?",
        "options": [
          {
            "text": "내 입장만 설명하기 바쁘다",
            "value": 1
          },
          {
            "text": "듣긴 하지만 와닿지는 않는다",
            "value": 2
          },
          {
            "text": "왜 그렇게 생각하는지 이해해보려 한다",
            "value": 3
          },
          {
            "text": "상대 입장이 되어 보면 금방 납득된다",
            "value": 4
          }
        ]
      },
      {
        "text": "슬픈 뉴스나 사연을 접하면?",
        "options": [
          {
            "text": "크게 신경 쓰지 않는다",
            "value": 1
          },
          {
            "text": "안타깝지만 금방 잊는다",
            "value": 2
          },
          {
            "text": "한동안 마음이 쓰인다",
            "value": 3
          },
          {
            "text": "내 일처럼 마음이 아프고 오래 남는다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "분석형 공감러예요",
        "emoji": "🧩",
        "desc": "감정보다 상황과 해결책에 먼저 집중하는 편이에요. 침착하게 문제를 풀어주는 든든한 사람이지만, 가끔은 해결책보다 먼저 상대의 감정을 그대로 들어주는 연습을 해보면 관계가 한층 더 따뜻해질 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "공감의 스위치를 찾는 중이에요",
        "emoji": "🔍",
        "desc": "상황에 따라 공감이 잘 될 때도, 잘 안 될 때도 있는 편이에요. 상대의 감정을 알아채는 센스는 충분하니, 말보다 표정이나 말투에 조금 더 귀 기울이는 습관을 들이면 공감력이 한결 자라날 거예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "따뜻하게 공감하는 사람이에요",
        "emoji": "🌷",
        "desc": "상대의 마음을 자연스럽게 알아차리고 함께 느끼는 편이에요. 주변 사람들이 편하게 마음을 터놓는 이유가 있는 거죠. 가끔은 그 공감이 나를 지치게 하지 않도록 적당한 거리도 함께 챙겨보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "공감 능력자예요",
        "emoji": "💞",
        "desc": "다른 사람의 감정을 내 일처럼 느끼고 깊이 나눌 줄 아는 사람이에요. 누군가에게는 가장 든든한 버팀목이 되어주는 존재죠. 다만 타인의 감정에 너무 깊이 빠지지 않도록, 나만의 감정 회복 시간도 꼭 챙겨주세요."
      }
    ],
    "intro": "말하지 않아도 상대의 마음이 느껴질 때가 있나요? 8가지 질문으로 나의 공감능력 지수를 확인해보세요.",
    "insight": "공감능력은 타고나는 것도 있지만, 상대의 감정에 귀 기울이는 연습으로도 충분히 키울 수 있어요. 점수가 낮게 나왔다고 속상해하기보다, 오늘 누군가의 표정 하나에 조금 더 관심을 가져보는 것부터 시작해보세요."
  },
  {
    "id": "sensitivity",
    "tag": "성격심리",
    "title": "나의 민감도(HSP) 지수 테스트",
    "emoji": "🦋",
    "tagline": "작은 자극에도 마음이 크게 움직이나요? 나의 섬세함 지수를 확인해보세요.",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "시끄럽고 사람 많은 곳에 가면?",
        "options": [
          {
            "text": "오히려 활기차고 신난다",
            "value": 1
          },
          {
            "text": "별로 신경 쓰지 않고 잘 지낸다",
            "value": 2
          },
          {
            "text": "금방 피곤함을 느낀다",
            "value": 3
          },
          {
            "text": "소음과 자극에 압도돼서 빨리 벗어나고 싶다",
            "value": 4
          }
        ]
      },
      {
        "text": "강한 냄새, 밝은 빛, 거친 옷감 같은 감각 자극에?",
        "options": [
          {
            "text": "거의 못 느끼고 넘어간다",
            "value": 1
          },
          {
            "text": "가끔 신경 쓰이지만 금방 적응한다",
            "value": 2
          },
          {
            "text": "다른 사람보다 더 예민하게 느낀다",
            "value": 3
          },
          {
            "text": "작은 자극에도 몸이 바로 반응한다",
            "value": 4
          }
        ]
      },
      {
        "text": "주변 사람의 기분 변화를 알아챌 때는?",
        "options": [
          {
            "text": "거의 눈치채지 못한다",
            "value": 1
          },
          {
            "text": "말해줘야 그제서야 안다",
            "value": 2
          },
          {
            "text": "표정이나 말투만 봐도 금방 알아챈다",
            "value": 3
          },
          {
            "text": "말하지 않아도 분위기만으로 다 느껴진다",
            "value": 4
          }
        ]
      },
      {
        "text": "슬픈 영화나 감동적인 이야기를 보면?",
        "options": [
          {
            "text": "크게 감정이 동요하지 않는다",
            "value": 1
          },
          {
            "text": "그 순간만 살짝 울컥한다",
            "value": 2
          },
          {
            "text": "한동안 그 감정이 남아있다",
            "value": 3
          },
          {
            "text": "장면이 머릿속에서 계속 떠올라 여운이 오래간다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가에게 비판이나 지적을 받으면?",
        "options": [
          {
            "text": "그냥 참고하고 넘긴다",
            "value": 1
          },
          {
            "text": "잠깐 신경 쓰이지만 곧 잊는다",
            "value": 2
          },
          {
            "text": "며칠 동안 그 말이 계속 떠오른다",
            "value": 3
          },
          {
            "text": "작은 말투 하나까지 곱씹으며 오래 마음에 담아둔다",
            "value": 4
          }
        ]
      },
      {
        "text": "갑작스러운 일정 변경이나 예상 못한 상황이 생기면?",
        "options": [
          {
            "text": "별로 개의치 않고 바로 적응한다",
            "value": 1
          },
          {
            "text": "조금 당황하지만 금방 괜찮아진다",
            "value": 2
          },
          {
            "text": "마음의 준비가 필요해서 한동안 혼란스럽다",
            "value": 3
          },
          {
            "text": "너무 큰 자극으로 느껴져서 하루 종일 신경 쓰인다",
            "value": 4
          }
        ]
      },
      {
        "text": "하루 중 혼자만의 시간이 없으면?",
        "options": [
          {
            "text": "크게 상관없다",
            "value": 1
          },
          {
            "text": "조금 아쉽지만 괜찮다",
            "value": 2
          },
          {
            "text": "에너지가 금방 바닥나는 느낌이다",
            "value": 3
          },
          {
            "text": "꼭 혼자 회복하는 시간이 있어야 다음 날을 버틸 수 있다",
            "value": 4
          }
        ]
      },
      {
        "text": "여러 가지 일을 동시에 처리해야 할 때?",
        "options": [
          {
            "text": "오히려 집중력이 올라간다",
            "value": 1
          },
          {
            "text": "약간 분주하지만 해낼 수 있다",
            "value": 2
          },
          {
            "text": "쉽게 과부하가 걸리는 느낌이 든다",
            "value": 3
          },
          {
            "text": "머릿속이 뒤죽박죽돼서 하나도 제대로 못할 것 같다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "웬만한 자극엔 흔들리지 않는 안정형",
        "emoji": "🪨",
        "desc": "작은 일에 쉽게 휘둘리지 않고 중심을 잘 잡는 편이에요. 웬만한 소음이나 변화에도 크게 영향받지 않아서 주변에서 든든하다는 말을 많이 들을 거예요. 가끔은 주변 사람의 작은 신호나 감정 변화에도 조금 더 귀 기울여보면 관계가 한층 깊어질 수 있어요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "적당히 유연한 밸런스형",
        "emoji": "🌤️",
        "desc": "자극에 무조건 둔감하지도, 쉽게 압도되지도 않는 균형 잡힌 감각을 가지고 있어요. 상황에 따라 민감해져야 할 때와 흘려보내야 할 때를 알아서 판단하는 유연함이 강점이에요. 이 균형 감각을 믿고, 스스로를 너무 다그치지 않으면서 지금의 리듬을 유지해보세요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "섬세하고 공감 잘하는 감성형",
        "emoji": "🌿",
        "desc": "작은 표정 변화나 분위기까지 금방 알아채는, 섬세한 촉을 가진 사람이에요. 그만큼 다른 사람의 마음을 깊이 이해하고 공감할 줄 아는 따뜻함도 가지고 있죠. 다만 그 섬세함이 자신을 지치게 하지 않도록, 혼자 충전하는 시간을 꼭 챙겨보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "섬세함 만렙, 고감수성인(HSP)형",
        "emoji": "🦋",
        "desc": "소리, 분위기, 사람의 감정까지 누구보다 깊고 섬세하게 느끼는 사람이에요. 그 풍부한 감수성 덕분에 예술적인 감각이나 깊은 공감 능력을 가진 경우가 많아요. 다만 자극에 쉽게 지칠 수 있으니, 의식적으로 자극을 줄이고 혼자만의 회복 시간을 자주 가져보세요."
      }
    ],
    "intro": "작은 소리에도 신경이 쓰이고, 남의 기분까지 다 느껴지는 편인가요? 8가지 질문으로 나의 민감도, 즉 감각과 감정에 얼마나 섬세하게 반응하는 사람인지 확인해보세요.",
    "insight": "민감도는 좋고 나쁨이 아니라 타고난 기질의 차이예요. 민감한 편이라면 자극을 줄이고 혼자 회복하는 시간을 의식적으로 만들고, 무던한 편이라면 가끔 주변의 작은 신호에 조금 더 귀 기울여보는 것만으로도 관계와 일상이 한층 편안해질 수 있어요."
  },
  {
    "id": "risktaking",
    "tag": "성격",
    "title": "나의 위험 감수 지수 테스트",
    "emoji": "🎲",
    "tagline": "당신은 안전하게 갈까, 과감하게 뛰어들까?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "처음 보는 메뉴가 있는 식당에 가면?",
        "options": [
          {
            "text": "늘 먹던 메뉴만 시킨다",
            "value": 1
          },
          {
            "text": "고민하다가 결국 아는 메뉴로",
            "value": 2
          },
          {
            "text": "가끔은 새 메뉴에 도전한다",
            "value": 3
          },
          {
            "text": "무조건 처음 보는 메뉴를 시도한다",
            "value": 4
          }
        ]
      },
      {
        "text": "목돈이 생기면 나는?",
        "options": [
          {
            "text": "무조건 안전한 예금에 넣는다",
            "value": 1
          },
          {
            "text": "대부분 안전하게, 일부만 다르게",
            "value": 2
          },
          {
            "text": "절반은 안전하게, 절반은 새로운 곳에",
            "value": 3
          },
          {
            "text": "높은 수익을 노리고 과감하게 투자한다",
            "value": 4
          }
        ]
      },
      {
        "text": "여행 계획을 짤 때 나는?",
        "options": [
          {
            "text": "일정과 숙소를 전부 꼼꼼히 예약해둔다",
            "value": 1
          },
          {
            "text": "큰 틀만 정하고 나머지는 여유를 둔다",
            "value": 2
          },
          {
            "text": "숙소만 정하고 나머진 즉흥적으로",
            "value": 3
          },
          {
            "text": "계획 없이 가서 그날그날 정한다",
            "value": 4
          }
        ]
      },
      {
        "text": "처음 해보는 일을 제안받으면?",
        "options": [
          {
            "text": "실패할까 봐 거절하는 편이다",
            "value": 1
          },
          {
            "text": "망설이다 조건이 맞으면 한다",
            "value": 2
          },
          {
            "text": "재미있을 것 같으면 바로 한다",
            "value": 3
          },
          {
            "text": "모르는 일일수록 더 끌린다",
            "value": 4
          }
        ]
      },
      {
        "text": "중요한 결정을 내릴 때 나의 기준은?",
        "options": [
          {
            "text": "가장 안전하고 확실한 선택",
            "value": 1
          },
          {
            "text": "위험이 적은 쪽을 우선 고려",
            "value": 2
          },
          {
            "text": "얻을 게 크면 위험도 감수한다",
            "value": 3
          },
          {
            "text": "가능성이 보이면 바로 선택한다",
            "value": 4
          }
        ]
      },
      {
        "text": "길을 가다 낯선 골목을 발견하면?",
        "options": [
          {
            "text": "원래 가던 길로만 간다",
            "value": 1
          },
          {
            "text": "궁금하지만 그냥 지나간다",
            "value": 2
          },
          {
            "text": "시간 있으면 한번 들어가본다",
            "value": 3
          },
          {
            "text": "바로 들어가서 탐험해본다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구가 즉흥적인 제안(번지점프, 갑작스런 여행 등)을 하면?",
        "options": [
          {
            "text": "바로 거절한다",
            "value": 1
          },
          {
            "text": "고민하다 결국 안 한다",
            "value": 2
          },
          {
            "text": "설득되면 해본다",
            "value": 3
          },
          {
            "text": "오히려 내가 먼저 제안한다",
            "value": 4
          }
        ]
      },
      {
        "text": "시도했던 일이 실패로 끝나면?",
        "options": [
          {
            "text": "다시는 시도하지 않겠다고 다짐한다",
            "value": 1
          },
          {
            "text": "한동안 조심스러워진다",
            "value": 2
          },
          {
            "text": "금방 털고 다시 도전한다",
            "value": 3
          },
          {
            "text": "실패도 경험이라며 더 적극적으로 도전한다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "신중한 안전주의자예요",
        "emoji": "🛡️",
        "desc": "당신은 섣부른 선택보다 확실한 길을 택하는 사람이에요. 꼼꼼히 따져보고 움직이는 신중함 덕분에 큰 실수 없이 안정적인 삶을 꾸려가죠. 가끔은 작은 일 하나쯤 계획 없이 저질러보면 또 다른 재미를 발견할 수 있을 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "조심스러운 균형형이에요",
        "emoji": "⚖️",
        "desc": "당신은 무작정 뛰어들기보다 가능성을 먼저 가늠해보는 사람이에요. 신중하게 따져본 뒤에만 움직이기 때문에 큰 후회를 남기는 일이 적죠. 확신이 들 때는 조금 더 과감하게 밀어붙여봐도 괜찮아요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "균형 잡힌 도전형이에요",
        "emoji": "🧭",
        "desc": "당신은 안전과 도전 사이에서 적절한 균형을 찾는 사람이에요. 상황을 살피면서도 기회가 왔을 때는 주저 없이 손을 뻗을 줄 알죠. 지금처럼 상황에 맞게 유연하게 판단하는 태도를 계속 믿어보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "타고난 모험가예요",
        "emoji": "🚀",
        "desc": "당신은 새로운 가능성 앞에서 망설임보다 설렘을 먼저 느끼는 사람이에요. 과감한 선택이 가져다주는 짜릿함을 즐기며 남들이 주저하는 일에도 먼저 뛰어들죠. 다만 중요한 결정 앞에서는 한 번쯤 숨을 고르고 점검하는 습관도 곁에 둬보세요."
      }
    ],
    "intro": "새로운 기회 앞에서 나는 몸을 사릴까, 먼저 뛰어들까? 8가지 질문으로 내 안에 숨은 위험 감수 지수를 확인해보세요.",
    "insight": "위험을 대하는 태도에는 정답이 없어요. 안전을 중시하는 성향도, 과감하게 도전하는 성향도 각자의 삶에서 빛을 발하니까요. 다만 내 기본 성향을 알아두면 중요한 선택의 순간에 스스로를 한 번 더 점검해볼 수 있어요."
  },
  {
    "id": "resilience",
    "tag": "힐링",
    "title": "나의 회복탄력성 테스트",
    "emoji": "🌱",
    "tagline": "힘든 일이 있어도 나는 얼마나 빨리 다시 일어설까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "큰 실패나 좌절을 겪었을 때 나는?",
        "options": [
          {
            "text": "한참 동안 그 생각에서 못 벗어난다",
            "value": 1
          },
          {
            "text": "꽤 오래 신경이 쓰인다",
            "value": 2
          },
          {
            "text": "며칠 지나면 괜찮아진다",
            "value": 3
          },
          {
            "text": "금방 털어내고 다음 걸 생각한다",
            "value": 4
          }
        ]
      },
      {
        "text": "예상치 못한 변화(갑작스런 일정 변경, 통보 등)가 생기면?",
        "options": [
          {
            "text": "당황해서 한동안 아무것도 못한다",
            "value": 1
          },
          {
            "text": "스트레스를 받지만 어떻게든 버틴다",
            "value": 2
          },
          {
            "text": "조금 당황해도 금방 다른 방법을 찾는다",
            "value": 3
          },
          {
            "text": "오히려 새로운 기회로 받아들인다",
            "value": 4
          }
        ]
      },
      {
        "text": "힘든 일이 있을 때 나는 보통?",
        "options": [
          {
            "text": "혼자 끌어안고 끝까지 버틴다",
            "value": 1
          },
          {
            "text": "가끔 털어놓지만 자주는 아니다",
            "value": 2
          },
          {
            "text": "믿는 사람에게 털어놓고 조언을 구한다",
            "value": 3
          },
          {
            "text": "필요할 때 주변에 솔직하게 도움을 요청한다",
            "value": 4
          }
        ]
      },
      {
        "text": "\"이번엔 틀렸다\" 싶은 순간이 오면?",
        "options": [
          {
            "text": "모든 게 끝난 것처럼 느껴진다",
            "value": 1
          },
          {
            "text": "당분간 의욕이 크게 꺾인다",
            "value": 2
          },
          {
            "text": "속상하지만 다른 방법을 찾아본다",
            "value": 3
          },
          {
            "text": "실패도 과정의 일부라고 생각한다",
            "value": 4
          }
        ]
      },
      {
        "text": "실수나 실패를 한 뒤 드는 생각은 주로?",
        "options": [
          {
            "text": "\"나는 역시 이 정도구나\" 하고 자책한다",
            "value": 1
          },
          {
            "text": "왜 그랬을까 계속 곱씹는다",
            "value": 2
          },
          {
            "text": "무엇이 잘못됐는지 침착하게 살펴본다",
            "value": 3
          },
          {
            "text": "다음엔 어떻게 다르게 할지부터 생각한다",
            "value": 4
          }
        ]
      },
      {
        "text": "스트레스를 받았을 때 마음이 회복되는 속도는?",
        "options": [
          {
            "text": "회복까지 꽤 오랜 시간이 걸린다",
            "value": 1
          },
          {
            "text": "회복은 하지만 더디다",
            "value": 2
          },
          {
            "text": "하루 이틀이면 어느 정도 회복된다",
            "value": 3
          },
          {
            "text": "비교적 빨리 평소 상태로 돌아온다",
            "value": 4
          }
        ]
      },
      {
        "text": "앞일이 불확실할 때 드는 생각은?",
        "options": [
          {
            "text": "최악의 상황부터 떠오른다",
            "value": 1
          },
          {
            "text": "불안한 마음이 크게 자리잡는다",
            "value": 2
          },
          {
            "text": "걱정은 되지만 일단 해보자는 마음이 든다",
            "value": 3
          },
          {
            "text": "어떻게든 풀어갈 수 있을 거라 믿는다",
            "value": 4
          }
        ]
      },
      {
        "text": "요즘 힘든 일이 생긴다면 나는?",
        "options": [
          {
            "text": "\"왜 나한테만 이런 일이\" 라는 생각이 먼저 든다",
            "value": 1
          },
          {
            "text": "금방 지치고 무기력해진다",
            "value": 2
          },
          {
            "text": "힘들어도 내 나름의 리듬을 찾아간다",
            "value": 3
          },
          {
            "text": "이 또한 지나갈 거라 믿고 움직인다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "회복 중 – 아직은 마음이 많이 쓰이는 시기예요",
        "emoji": "🌧️",
        "desc": "당신은 힘든 일을 가볍게 넘기지 않고 끝까지 마음에 담아두는 사람이에요. 그만큼 매사에 진지하고 책임감 있게 임한다는 뜻이기도 해요. 혼자 끌어안기보다 믿는 사람에게 짧게라도 마음을 털어놓는 연습을 해보면 회복의 속도가 조금씩 빨라질 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "천천히 회복하는 유형 – 조금씩 다시 일어서요",
        "emoji": "🌱",
        "desc": "당신은 힘든 일이 있으면 충분히 느끼고 나서야 다시 움직이기 시작하는 사람이에요. 급하게 괜찮아지려 하지 않는 만큼 회복도 꾸준하고 단단하게 이루어지죠. 쉬는 시간을 게으름이 아니라 회복의 과정으로 받아들이면 마음이 한결 가벼워질 거예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "탄탄한 회복력 – 금방 중심을 되찾는 편이에요",
        "emoji": "🧘",
        "desc": "당신은 어려운 일이 생겨도 비교적 빠르게 중심을 되찾는 편이에요. 상황을 있는 그대로 받아들이고 다음 걸음을 찾아내는 힘이 있죠. 가끔은 회복이 빠른 만큼 힘들었던 순간을 충분히 돌아보는 시간도 함께 가져보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "단단한 회복탄력성 – 어떤 일이 와도 다시 일어서요",
        "emoji": "💪",
        "desc": "당신은 넘어져도 금방 다시 일어서는 단단한 마음근력을 가진 사람이에요. 힘든 순간조차 성장의 재료로 바꿔내는 힘이 당신의 가장 큰 강점이죠. 너무 혼자서만 버티지 말고, 가끔은 그 단단함을 주변에도 나눠주며 함께 회복하는 연습을 해보세요."
      }
    ],
    "intro": "힘든 일이 생겨도 금방 털고 일어나는 사람이 있는 반면, 오래도록 마음에 머무는 사람도 있어요. 8가지 질문으로 지금 내 마음의 회복탄력성은 어느 정도인지 확인해보세요.",
    "insight": "회복탄력성은 타고나는 성격이 아니라 경험 속에서 조금씩 길러지는 마음의 근육이에요. 지금 점수가 낮게 나왔더라도 작은 성공과 휴식을 반복해서 쌓아가면 회복탄력성도 꾸준히 단단해질 수 있어요."
  },
  {
    "id": "spending-7",
    "tag": "소비",
    "title": "나의 소비 유형 테스트",
    "emoji": "💸",
    "tagline": "나는 돈을 쓸 때 어떤 사람일까?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어온 날 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "갖고 싶었던 걸 바로 질러본다",
            "value": "flex"
          },
          {
            "text": "일정 금액을 바로 저축 계좌로 옮긴다",
            "value": "saving"
          },
          {
            "text": "이번 달 예산을 다시 한번 짜본다",
            "value": "planner"
          },
          {
            "text": "일단 기분 내키는 대로 쓴다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "온라인 쇼핑몰 장바구니를 보면?",
        "options": [
          {
            "text": "보이는 대로 담고 바로 결제한다",
            "value": "flex"
          },
          {
            "text": "할인 쿠폰이나 적립 혜택부터 찾는다",
            "value": "saving"
          },
          {
            "text": "예산에 맞는지부터 계산해본다",
            "value": "planner"
          },
          {
            "text": "그날 기분에 따라 담았다 뺐다 한다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "큰 세일 기간이 되면?",
        "options": [
          {
            "text": "이때 아니면 못 산다는 생각에 지른다",
            "value": "flex"
          },
          {
            "text": "꼭 필요한 것만 알아보고 최저가로 산다",
            "value": "saving"
          },
          {
            "text": "미리 살 목록을 정해두고 그것만 산다",
            "value": "planner"
          },
          {
            "text": "분위기에 휩쓸려 이것저것 담는다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "친구 생일선물을 준비할 때?",
        "options": [
          {
            "text": "예산 생각보다 마음 가는 대로 산다",
            "value": "flex"
          },
          {
            "text": "가격 비교를 여러 번 해보고 산다",
            "value": "saving"
          },
          {
            "text": "미리 예산을 정해두고 그 안에서 고른다",
            "value": "planner"
          },
          {
            "text": "그 순간 끌리는 걸 바로 고른다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "갖고 싶은 물건이 생기면?",
        "options": [
          {
            "text": "일단 사고 나중에 생각한다",
            "value": "flex"
          },
          {
            "text": "진짜 필요한지 며칠 고민해본다",
            "value": "saving"
          },
          {
            "text": "다음 달 예산에 넣을지부터 계산한다",
            "value": "planner"
          },
          {
            "text": "기분이 좋을 때 바로 사버린다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "스트레스를 받는 날엔?",
        "options": [
          {
            "text": "기분 전환으로 쇼핑을 한다",
            "value": "flex"
          },
          {
            "text": "오히려 지갑을 더 꽉 닫게 된다",
            "value": "saving"
          },
          {
            "text": "원래 계획에서 벗어나지 않으려 한다",
            "value": "planner"
          },
          {
            "text": "충동적으로 뭔가를 사버린다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "가계부(소비 기록)에 대한 내 생각은?",
        "options": [
          {
            "text": "귀찮아서 거의 안 쓴다",
            "value": "flex"
          },
          {
            "text": "할인·적립 내역은 꼼꼼히 챙긴다",
            "value": "saving"
          },
          {
            "text": "매일 꾸준히 기록하는 편이다",
            "value": "planner"
          },
          {
            "text": "쓰다가 말다가 한다",
            "value": "mood"
          }
        ]
      },
      {
        "text": "통장 잔고를 확인했을 때 주변에서 많이 듣는 말은?",
        "options": [
          {
            "text": "\"또 텅장이야?\"라는 말",
            "value": "flex"
          },
          {
            "text": "\"너 돈 진짜 잘 모은다\"라는 말",
            "value": "saving"
          },
          {
            "text": "\"너 진짜 계획적이다\"라는 말",
            "value": "planner"
          },
          {
            "text": "\"그날 기분 따라 다르네\"라는 말",
            "value": "mood"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금 이 순간을 사는 소비러",
        "emoji": "🤑",
        "desc": "당신은 돈을 모으는 것보다 지금의 행복과 경험에 과감하게 투자하는 사람이에요. 갖고 싶은 게 있으면 미루지 않고 바로 손에 넣는 결단력이 있어서 주변에서 '플렉스 인생'이라는 말을 듣기도 해요. 다만 통장 잔고가 예상보다 빨리 비어버릴 때가 있으니, 한 달에 한 번만이라도 가계부를 들여다보는 습관을 들여보세요."
      },
      "saving": {
        "title": "알짜형 – 한 푼도 아까운 짠테크 고수",
        "emoji": "🐷",
        "desc": "당신은 작은 돈도 허투루 쓰지 않고 차곡차곡 모으는 데 능숙한 사람이에요. 할인 정보와 적립 혜택을 꼼꼼히 챙기는 센스 덕분에 또래보다 통장이 훨씬 든든하죠. 다만 너무 아끼기만 하면 가끔 스스로에게 주는 선물의 즐거움을 놓칠 수 있으니, 작은 보상은 가끔 허락해줘도 괜찮아요."
      },
      "planner": {
        "title": "계획형 – 숫자로 관리하는 똑똑한 소비자",
        "emoji": "📊",
        "desc": "당신은 지출을 미리 계획하고 예산 안에서 움직이는 체계적인 사람이에요. 가계부나 소비 앱을 꾸준히 기록하는 성실함 덕분에 돈의 흐름을 누구보다 잘 파악하고 있죠. 다만 계획에 없던 지출이 생기면 유독 스트레스를 받을 수 있으니, 예산에 '예상치 못한 지출' 항목을 조금 넉넉히 남겨두세요."
      },
      "mood": {
        "title": "기분파형 – 감정 따라 움직이는 소비자",
        "emoji": "🎭",
        "desc": "당신은 그날의 기분과 상황에 따라 지갑을 여는 유연한 사람이에요. 스트레스를 풀 때나 기분이 좋을 때 소비로 활력을 찾는 편이라 삶에 활기가 넘치죠. 다만 감정이 소비를 좌우하다 보면 예상보다 지출이 커질 수 있으니, 결제 전에 '24시간 담아두기'를 한 번 거쳐보는 것도 좋아요."
      }
    },
    "intro": "같은 월급을 받아도 쓰는 방식은 사람마다 다 다르죠. 8가지 질문으로 내가 돈 앞에서 어떤 모습인지 확인해보세요.",
    "insight": "소비 성향에는 정답이 없어요. 다만 내 유형을 알면 단점을 보완하는 방법도 훨씬 쉬워져요. 플렉스형이라면 작은 저축 습관을, 알짜형이라면 가끔의 보상을, 계획형이라면 여유 예산을, 기분파형이라면 잠깐의 멈춤을 더해보면 돈과의 관계가 한결 편안해질 거예요."
  },
  {
    "id": "decision-3",
    "tag": "의사결정",
    "title": "나의 결정 스타일 테스트",
    "emoji": "🧭",
    "tagline": "중요한 순간, 나는 어떤 방식으로 선택을 내릴까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새 물건을 살 때 나는?",
        "options": [
          {
            "text": "마음에 들면 바로 결제한다",
            "value": "dash"
          },
          {
            "text": "후기와 비교표까지 꼼꼼히 찾아본다",
            "value": "deep"
          },
          {
            "text": "주변 사람들 추천을 먼저 물어본다",
            "value": "social"
          },
          {
            "text": "일단 장바구니에 담아두고 미룬다",
            "value": "defer"
          }
        ]
      },
      {
        "text": "식당에서 메뉴를 정할 때 나는?",
        "options": [
          {
            "text": "보자마자 바로 정한다",
            "value": "dash"
          },
          {
            "text": "메뉴판을 끝까지 다 읽고 고른다",
            "value": "deep"
          },
          {
            "text": "다른 사람들이 뭐 먹는지 먼저 본다",
            "value": "social"
          },
          {
            "text": "아무거나 괜찮다며 선택을 미룬다",
            "value": "defer"
          }
        ]
      },
      {
        "text": "여행 계획을 짤 때는?",
        "options": [
          {
            "text": "일단 날짜부터 정하고 움직인다",
            "value": "dash"
          },
          {
            "text": "동선과 예산을 꼼꼼히 짜둔다",
            "value": "deep"
          },
          {
            "text": "일행의 의견을 모아서 정한다",
            "value": "social"
          },
          {
            "text": "출발 직전까지 계획을 미룬다",
            "value": "defer"
          }
        ]
      },
      {
        "text": "진로나 이직을 고민할 때는?",
        "options": [
          {
            "text": "마음이 가는 쪽으로 빠르게 결정한다",
            "value": "dash"
          },
          {
            "text": "장단점을 리스트로 정리해 비교한다",
            "value": "deep"
          },
          {
            "text": "주변 사람들 의견을 폭넓게 들어본다",
            "value": "social"
          },
          {
            "text": "확신이 들 때까지 결정을 미룬다",
            "value": "defer"
          }
        ]
      },
      {
        "text": "친구들끼리 어디서 모일지 의견이 갈리면?",
        "options": [
          {
            "text": "내가 먼저 장소를 정해서 제안한다",
            "value": "dash"
          },
          {
            "text": "각 장소의 장단점을 비교해 설명한다",
            "value": "deep"
          },
          {
            "text": "다수가 원하는 쪽으로 따라간다",
            "value": "social"
          },
          {
            "text": "정해지면 알려달라고 하고 기다린다",
            "value": "defer"
          }
        ]
      },
      {
        "text": "큰돈이 들어가는 결정을 할 때는?",
        "options": [
          {
            "text": "직감을 믿고 바로 결정한다",
            "value": "dash"
          },
          {
            "text": "여러 자료를 비교하며 신중히 따진다",
            "value": "deep"
          },
          {
            "text": "믿을 만한 사람에게 꼭 물어본다",
            "value": "social"
          },
          {
            "text": "결정을 최대한 뒤로 미룬다",
            "value": "defer"
          }
        ]
      },
      {
        "text": "갑자기 일정이 바뀌어야 할 때는?",
        "options": [
          {
            "text": "바로 대안을 정하고 움직인다",
            "value": "dash"
          },
          {
            "text": "바뀐 상황을 차분히 분석부터 한다",
            "value": "deep"
          },
          {
            "text": "같이 있는 사람들과 상의해서 정한다",
            "value": "social"
          },
          {
            "text": "상황이 좀 더 정리될 때까지 기다린다",
            "value": "defer"
          }
        ]
      },
      {
        "text": "내 결정이 잘못된 걸 알게 되면?",
        "options": [
          {
            "text": "바로 인정하고 다음 결정으로 넘어간다",
            "value": "dash"
          },
          {
            "text": "원인을 분석해서 다음엔 고치려 한다",
            "value": "deep"
          },
          {
            "text": "주변에 털어놓고 조언을 구한다",
            "value": "social"
          },
          {
            "text": "한동안 결정 자체를 피하게 된다",
            "value": "defer"
          }
        ]
      }
    ],
    "categories": {
      "dash": {
        "title": "돌진형 – 빠른 실행파",
        "emoji": "🏃",
        "desc": "당신은 고민보다 행동이 빠른 사람이에요. 결정을 내리는 속도가 빨라서 기회를 놓치지 않고 추진력 있게 상황을 이끌어가죠. 다만 가끔은 속도를 늦추고, 중요한 선택 앞에서는 한 번 더 점검하는 시간을 가져보세요."
      },
      "deep": {
        "title": "신중형 – 꼼꼼한 분석파",
        "emoji": "🔍",
        "desc": "당신은 충분한 정보를 모아야 마음이 편안해지는 사람이에요. 꼼꼼하게 따져보는 습관 덕분에 큰 실수 없이 안정적인 선택을 하는 편이죠. 다만 너무 오래 고민하면 타이밍을 놓칠 수 있으니, 정보가 충분히 모이면 스스로 마감 시점을 정해두는 것도 좋아요."
      },
      "social": {
        "title": "눈치형 – 공감형 조율파",
        "emoji": "👥",
        "desc": "당신은 주변 사람들의 생각과 분위기를 살피며 결정을 조율하는 사람이에요. 다른 사람의 입장을 잘 헤아리는 덕분에 갈등이 적고 함께하는 사람들도 편안함을 느껴요. 다만 정말 중요한 결정에서는 다른 사람 의견보다 내 마음이 무엇을 원하는지부터 먼저 물어보세요."
      },
      "defer": {
        "title": "유보형 – 순리 따라가는 사람",
        "emoji": "⏳",
        "desc": "당신은 결정을 서두르기보다 흐름에 맡기는 여유를 가진 사람이에요. 급하게 결정해서 후회하는 일이 적고, 상황이 자연스럽게 정리되는 걸 기다릴 줄 알죠. 다만 결정을 너무 오래 미루면 선택권 자체가 사라질 수 있으니, 작은 결정부터 기한을 정해 연습해보세요."
      }
    },
    "intro": "선택의 순간마다 사람마다 다른 속도와 방식이 있어요. 결정 스타일 테스트는 8가지 상황으로 당신만의 선택 패턴을 비춰봐요.",
    "insight": "결정 스타일은 상황과 상대에 따라 조금씩 달라질 수 있어요. 중요한 선택을 앞두고 있다면 내가 지금 어떤 방식으로 결정하려 하는지 한 번 점검해보고, 필요하다면 다른 유형의 장점을 빌려와보는 것도 좋은 방법이에요."
  },
  {
    "id": "empathy-4",
    "tag": "공감력",
    "title": "나의 공감능력 테스트",
    "emoji": "🫂",
    "tagline": "다른 사람의 마음, 나는 얼마나 깊이 느끼고 있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "친구가 속상한 일을 털어놓을 때 나는?",
        "options": [
          {
            "text": "해결책부터 알려주고 싶어진다",
            "value": 1
          },
          {
            "text": "듣긴 하지만 빨리 화제를 바꾸고 싶다",
            "value": 2
          },
          {
            "text": "공감하며 끝까지 들어주려 한다",
            "value": 3
          },
          {
            "text": "마음이 함께 아려올 만큼 깊이 공감한다",
            "value": 4
          }
        ]
      },
      {
        "text": "영화나 드라마를 볼 때 나는?",
        "options": [
          {
            "text": "인물의 감정에 잘 몰입되지 않는다",
            "value": 1
          },
          {
            "text": "줄거리에는 집중해도 감정엔 무덤덤하다",
            "value": 2
          },
          {
            "text": "주인공의 감정에 자연스레 이입된다",
            "value": 3
          },
          {
            "text": "눈물이 날 만큼 깊이 빠져든다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가 화를 낼 때 나는?",
        "options": [
          {
            "text": "왜 저러나 싶어 짜증이 먼저 난다",
            "value": 1
          },
          {
            "text": "일단 거리를 두고 지켜본다",
            "value": 2
          },
          {
            "text": "그 사람의 입장을 생각해보려 한다",
            "value": 3
          },
          {
            "text": "그 사람의 속상함이 먼저 느껴진다",
            "value": 4
          }
        ]
      },
      {
        "text": "길에서 넘어진 사람을 보면?",
        "options": [
          {
            "text": "보고도 그냥 지나친다",
            "value": 1
          },
          {
            "text": "신경 쓰이지만 머뭇거린다",
            "value": 2
          },
          {
            "text": "괜찮은지 다가가 살펴본다",
            "value": 3
          },
          {
            "text": "바로 손을 내밀어 일으켜 세운다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구의 자랑을 들을 때 나는?",
        "options": [
          {
            "text": "속으로 비교하며 불편해진다",
            "value": 1
          },
          {
            "text": "겉으론 축하해도 마음은 복잡하다",
            "value": 2
          },
          {
            "text": "진심으로 기쁘게 축하해준다",
            "value": 3
          },
          {
            "text": "내 일처럼 함께 신나한다",
            "value": 4
          }
        ]
      },
      {
        "text": "대화할 때 나의 모습은?",
        "options": [
          {
            "text": "내가 할 말을 먼저 생각한다",
            "value": 1
          },
          {
            "text": "듣고는 있지만 딴생각이 많다",
            "value": 2
          },
          {
            "text": "상대의 표정과 말투까지 살핀다",
            "value": 3
          },
          {
            "text": "상대의 감정을 먼저 알아차린다",
            "value": 4
          }
        ]
      },
      {
        "text": "낯선 사람의 사연을 들으면?",
        "options": [
          {
            "text": "나와 상관없는 일이라 느낀다",
            "value": 1
          },
          {
            "text": "안타깝지만 금방 잊는다",
            "value": 2
          },
          {
            "text": "한동안 마음에 남는다",
            "value": 3
          },
          {
            "text": "내 일처럼 마음이 쓰여 돕고 싶어진다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가 나에게 고민을 털어놓으면?",
        "options": [
          {
            "text": "빨리 해결책부터 제시한다",
            "value": 1
          },
          {
            "text": "듣기는 하지만 공감이 잘 안 된다",
            "value": 2
          },
          {
            "text": "그 마음이 어떨지 헤아려본다",
            "value": 3
          },
          {
            "text": "내 일처럼 함께 아파하며 들어준다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "분석형 공감자 – 논리로 다가가는 마음",
        "emoji": "🧠",
        "desc": "감정보다 상황과 해결책을 먼저 떠올리는 편이에요. 침착하게 문제를 짚어주는 건 분명한 강점이니, 가끔은 해결책보다 먼저 '그랬구나' 하고 마음을 알아주는 한마디를 건네보세요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "상황형 공감자 – 때에 따라 깊어지는 마음",
        "emoji": "🌥️",
        "desc": "가까운 사람에게는 깊이 공감하지만 낯선 상황에서는 조금 거리를 두는 편이에요. 지금도 충분히 따뜻한 사람이니, 조금만 더 귀 기울이면 공감의 폭이 한층 넓어질 거예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "따뜻한 공감자 – 마음을 잘 알아주는 사람",
        "emoji": "🌼",
        "desc": "상대의 감정을 자연스럽게 알아차리고 다독여주는 사람이에요. 주변 사람들이 편하게 마음을 터놓는 이유가 바로 여기 있으니, 그 따뜻함을 잃지 않으면서 가끔은 내 마음도 챙겨주세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "깊은 공감자 – 마음까지 함께 느끼는 사람",
        "emoji": "💞",
        "desc": "다른 사람의 감정을 내 일처럼 깊이 느끼는 섬세한 사람이에요. 그 따뜻함이 주변에 큰 힘이 되지만, 타인의 감정에 너무 깊이 빠지지 않도록 가끔은 나만의 회복 시간도 가져보세요."
      }
    ],
    "intro": "누군가의 이야기를 들을 때, 나는 얼마나 그 마음까지 함께 느끼고 있을까요? 8가지 질문으로 나의 공감능력을 확인해보세요.",
    "insight": "공감은 타고난 성격이 아니라 연습으로 깊어지는 능력이에요. 점수가 낮게 나왔어도 괜찮아요, 상대의 말에 한 번 더 귀 기울이는 것부터 공감력은 자라나니까요."
  },
  {
    "id": "anxiety",
    "tag": "심리",
    "title": "나의 불안 지수 테스트",
    "emoji": "🌀",
    "tagline": "지금 내 마음속 불안은 얼마나 커져 있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "갑자기 일정이 바뀌면 드는 생각은?",
        "options": [
          {
            "text": "별일 아니라고 넘긴다",
            "value": 1
          },
          {
            "text": "살짝 신경 쓰이지만 금방 괜찮아진다",
            "value": 2
          },
          {
            "text": "계획이 틀어진 게 계속 신경 쓰인다",
            "value": 3
          },
          {
            "text": "머릿속이 복잡해지고 진정이 안 된다",
            "value": 4
          }
        ]
      },
      {
        "text": "중요한 결과(시험, 발표, 면접 등)를 기다릴 때는?",
        "options": [
          {
            "text": "결과가 나올 때까지 평소처럼 지낸다",
            "value": 1
          },
          {
            "text": "가끔 떠오르지만 크게 신경 쓰지 않는다",
            "value": 2
          },
          {
            "text": "자꾸 생각나서 다른 일에 집중이 안 된다",
            "value": 3
          },
          {
            "text": "최악의 상황까지 상상하며 초조해진다",
            "value": 4
          }
        ]
      },
      {
        "text": "잠들기 전 머릿속은?",
        "options": [
          {
            "text": "오늘 하루를 정리하고 편하게 잠든다",
            "value": 1
          },
          {
            "text": "이런저런 생각을 하다 잠이 든다",
            "value": 2
          },
          {
            "text": "걱정거리가 떠올라 잠이 잘 안 온다",
            "value": 3
          },
          {
            "text": "불안한 생각이 반복돼서 한참 뒤척인다",
            "value": 4
          }
        ]
      },
      {
        "text": "긴장되는 상황에서 몸이 보이는 반응은?",
        "options": [
          {
            "text": "특별히 느껴지는 게 없다",
            "value": 1
          },
          {
            "text": "가끔 심장이 조금 빨리 뛴다",
            "value": 2
          },
          {
            "text": "손에 땀이 나거나 속이 불편해진다",
            "value": 3
          },
          {
            "text": "가슴이 답답하거나 숨이 가빠질 때가 있다",
            "value": 4
          }
        ]
      },
      {
        "text": "할 일이 한꺼번에 몰려 있을 때 나는?",
        "options": [
          {
            "text": "순서를 정해 하나씩 처리한다",
            "value": 1
          },
          {
            "text": "조금 막막하지만 시작하면 괜찮다",
            "value": 2
          },
          {
            "text": "어디서부터 해야 할지 몰라 머뭇거린다",
            "value": 3
          },
          {
            "text": "압도돼서 아무것도 손을 못 댈 때가 있다",
            "value": 4
          }
        ]
      },
      {
        "text": "주변 사람의 표정이나 반응이 평소와 다르면?",
        "options": [
          {
            "text": "그 사람 사정이 있겠지 하고 넘긴다",
            "value": 1
          },
          {
            "text": "살짝 궁금하지만 금방 잊는다",
            "value": 2
          },
          {
            "text": "내가 뭘 잘못했나 계속 생각하게 된다",
            "value": 3
          },
          {
            "text": "온갖 이유를 상상하며 불안해진다",
            "value": 4
          }
        ]
      },
      {
        "text": "불확실한 미래(진로, 앞날 등)를 떠올리면?",
        "options": [
          {
            "text": "그때 가서 생각하면 된다고 느낀다",
            "value": 1
          },
          {
            "text": "약간 걱정되지만 괜찮을 거라 믿는다",
            "value": 2
          },
          {
            "text": "구체적인 계획이 없으면 불안해진다",
            "value": 3
          },
          {
            "text": "생각만 해도 가슴이 조이듯 답답하다",
            "value": 4
          }
        ]
      },
      {
        "text": "불안한 마음이 들 때 나는?",
        "options": [
          {
            "text": "금방 다른 일로 넘어간다",
            "value": 1
          },
          {
            "text": "잠깐 신경 쓰이다 가라앉는다",
            "value": 2
          },
          {
            "text": "한동안 그 감정에서 벗어나기 힘들다",
            "value": 3
          },
          {
            "text": "불안이 불안을 키워 점점 더 심해진다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "평온 안정형 – 마음이 잔잔해요",
        "emoji": "🌿",
        "desc": "쉽게 흔들리지 않는 단단한 마음을 가진 편이에요. 웬만한 변화나 불확실함 앞에서도 평정심을 잘 유지해서 주변 사람들에게 안정감을 주는 존재이기도 해요. 가끔은 적당한 긴장도 집중력과 동기부여에 도움이 된다는 걸 기억해두면 좋아요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "균형 민감형 – 적당히 신경 쓰는 편",
        "emoji": "🌤️",
        "desc": "상황에 따라 걱정이 늘었다 줄었다 하지만 대체로 균형을 잘 잡는 편이에요. 신경 쓸 일이 있으면 미리 챙기는 성실함으로 이어지기도 해요. 걱정이 길어질 땐 '지금 내가 할 수 있는 것'에만 집중해보는 연습을 해보세요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "민감 경보형 – 불안이 자주 찾아와요",
        "emoji": "🌊",
        "desc": "작은 변화에도 마음이 크게 출렁이고, 걱정이 한번 시작되면 쉽게 가라앉지 않는 편이에요. 그만큼 신중하고 세심하게 상황을 살피는 힘도 가지고 있어요. 걱정이 떠오를 때 그걸 종이에 적어보는 것만으로도 머릿속이 한결 가벼워질 수 있어요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "과부하 돌봄형 – 마음이 많이 지쳐있어요",
        "emoji": "🫠",
        "desc": "요즘 마음속 불안이 꽤 커져 있는 상태로 보여요. 그만큼 많은 것을 신경 쓰고 책임지려 애써왔다는 뜻이기도 해요. 혼자 끌어안기보다 믿을 수 있는 사람에게 이야기하거나, 필요하다면 전문가의 도움을 받아보는 것도 지금 나를 돌보는 좋은 방법이에요."
      }
    ],
    "intro": "불안은 누구나 느끼는 자연스러운 감정이지만, 그 정도와 빈도는 사람마다 크게 달라요. 8가지 질문으로 지금 내 마음속 불안 지수를 점검해보세요.",
    "insight": "불안 지수가 높게 나왔다고 해서 문제가 있는 건 아니에요. 오히려 평소 눌러두었던 마음의 신호를 미리 알아차렸다는 뜻이기도 해요. 평소보다 점수가 높게 나왔다면 충분한 휴식을 먼저 챙기고, 필요하다면 주변이나 전문가의 도움을 받아보는 것도 좋은 선택이에요."
  },
  {
    "id": "spending-8",
    "tag": "머니심리",
    "title": "나의 소비 성향 테스트",
    "emoji": "💳",
    "tagline": "통장을 스쳐 지나가는 돈, 나는 어떤 방식으로 쓰고 있을까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "이번 달 예산을 짜고 항목별로 나눈다",
            "value": "plan"
          },
          {
            "text": "갖고 싶었던 걸 바로 질러본다",
            "value": "impulse"
          },
          {
            "text": "평소 아껴둔 '나를 위한 선물'을 산다",
            "value": "worth"
          },
          {
            "text": "일단 적금이나 저축 통장에 먼저 넣는다",
            "value": "thrifty"
          }
        ]
      },
      {
        "text": "쇼핑몰 장바구니에 물건을 담아두면?",
        "options": [
          {
            "text": "예산에 맞는지 다시 한번 계산해본다",
            "value": "plan"
          },
          {
            "text": "결제 버튼을 바로 눌러버린다",
            "value": "impulse"
          },
          {
            "text": "이게 내 삶에 어떤 만족을 주는지 생각한다",
            "value": "worth"
          },
          {
            "text": "할인 쿠폰이나 적립 혜택을 찾아본다",
            "value": "thrifty"
          }
        ]
      },
      {
        "text": "친구가 \"이거 완전 좋아, 꼭 사\"라고 하면?",
        "options": [
          {
            "text": "내 예산 계획에 넣을 수 있는지 따져본다",
            "value": "plan"
          },
          {
            "text": "듣자마자 바로 주문한다",
            "value": "impulse"
          },
          {
            "text": "나한테 정말 의미 있는 소비인지 고민한다",
            "value": "worth"
          },
          {
            "text": "최저가를 검색해보고 산다",
            "value": "thrifty"
          }
        ]
      },
      {
        "text": "세일 기간이 되면 나는?",
        "options": [
          {
            "text": "미리 필요했던 것만 골라 산다",
            "value": "plan"
          },
          {
            "text": "세일한다는 이유만으로 이것저것 담는다",
            "value": "impulse"
          },
          {
            "text": "가격보다 평소 눈여겨본 좋은 제품을 산다",
            "value": "worth"
          },
          {
            "text": "최대 할인가와 적립률을 꼼꼼히 비교한다",
            "value": "thrifty"
          }
        ]
      },
      {
        "text": "가계부(소비 내역)를 보면 드는 생각은?",
        "options": [
          {
            "text": "계획대로 잘 쓰고 있어서 만족스럽다",
            "value": "plan"
          },
          {
            "text": "언제 이렇게 썼는지 스스로도 놀란다",
            "value": "impulse"
          },
          {
            "text": "만족스러운 소비였으니 괜찮다고 생각한다",
            "value": "worth"
          },
          {
            "text": "더 아낄 수 있었던 부분을 찾아본다",
            "value": "thrifty"
          }
        ]
      },
      {
        "text": "큰 금액을 써야 할 때 나의 기준은?",
        "options": [
          {
            "text": "미리 세워둔 예산 범위 안에서 결정한다",
            "value": "plan"
          },
          {
            "text": "지금 마음이 끌리는 쪽으로 결정한다",
            "value": "impulse"
          },
          {
            "text": "나에게 얼마나 가치 있는 경험·물건인지로 결정한다",
            "value": "worth"
          },
          {
            "text": "가격 대비 효율이 가장 좋은 쪽으로 결정한다",
            "value": "thrifty"
          }
        ]
      },
      {
        "text": "스트레스를 받을 때 나의 소비 패턴은?",
        "options": [
          {
            "text": "원래 계획해둔 소비 외엔 지출을 더 줄인다",
            "value": "plan"
          },
          {
            "text": "뭔가를 사면서 스트레스를 푼다",
            "value": "impulse"
          },
          {
            "text": "나를 위한 작은 사치로 기분을 전환한다",
            "value": "worth"
          },
          {
            "text": "저렴하게 기분 낼 수 있는 방법을 찾는다",
            "value": "thrifty"
          }
        ]
      },
      {
        "text": "나에게 이상적인 소비 생활이란?",
        "options": [
          {
            "text": "계획한 대로 흔들림 없이 지출하는 삶",
            "value": "plan"
          },
          {
            "text": "그 순간 원하는 걸 마음껏 누리는 삶",
            "value": "impulse"
          },
          {
            "text": "적더라도 의미 있는 곳에 쓰는 삶",
            "value": "worth"
          },
          {
            "text": "같은 돈으로 최대한 많은 걸 얻는 삶",
            "value": "thrifty"
          }
        ]
      }
    ],
    "categories": {
      "plan": {
        "title": "플래너형 소비자 – 흔들림 없는 예산 관리자",
        "emoji": "📝",
        "desc": "당신은 돈의 흐름을 스스로 통제할 줄 아는 사람이에요. 미리 예산을 세우고 그 안에서 움직이기 때문에 큰 지출 사고가 잘 생기지 않고, 주변에서도 '돈 관리 잘한다'는 말을 듣는 편이죠. 다만 계획에만 너무 얽매이다 보면 가끔 찾아오는 작은 즐거움을 놓칠 수 있으니, 예산 안에 '이유 없이 쓰는 돈' 항목을 살짝 만들어두는 것도 좋아요."
      },
      "impulse": {
        "title": "즉흥형 소비자 – 순간의 행복을 아는 사람",
        "emoji": "🛍️",
        "desc": "당신은 마음이 끌리는 순간을 놓치지 않고 바로 행동으로 옮기는 사람이에요. 그 덕분에 일상에서 느끼는 작은 행복의 빈도가 높고, 하고 싶은 걸 참지 않아 스트레스도 덜 쌓이는 편이죠. 다만 통장 잔고가 예상보다 빨리 줄어들 때가 있으니, 결제 전 '하루만 더 생각해보기'를 습관으로 만들어보면 후회를 줄일 수 있을 거예요."
      },
      "worth": {
        "title": "가심비형 소비자 – 가격보다 가치를 보는 사람",
        "emoji": "💎",
        "desc": "당신은 단순히 싼 것보다 자신에게 진짜 만족을 주는 것에 돈을 쓰는 사람이에요. 그래서 소비한 뒤에도 후회가 적고, 자신만의 확실한 기준이 있어 주변 유행에 쉽게 흔들리지 않죠. 가끔은 그 가치가 정말 지금 필요한 것인지 한 번 더 점검해보면 만족도가 더 오래갈 거예요."
      },
      "thrifty": {
        "title": "알짠형 소비자 – 혜택을 꿰고 있는 알림이",
        "emoji": "🐷",
        "desc": "당신은 같은 돈으로 더 많은 것을 얻어내는 데 능숙한 사람이에요. 할인과 적립, 최저가를 꼼꼼히 비교하는 습관 덕분에 또래보다 돈을 모으는 속도가 빠른 편이죠. 다만 아끼는 데에만 집중하다 보면 정작 쓰고 싶을 때 쓰지 못해 아쉬움이 남을 수 있으니, 가끔은 '이번엔 그냥 사자'고 스스로에게 허락해주는 것도 필요해요."
      }
    },
    "intro": "월급날 통장에 돈이 들어오는 순간, 사람마다 머릿속에 떠오르는 그림은 다 달라요. 8가지 질문으로 나의 소비 성향이 어떤 유형에 가까운지 확인해보세요.",
    "insight": "소비 성향에 정답은 없지만, 내 유형을 알면 돈과의 관계가 한결 편해져요. 플래너형이라면 가끔은 계획 밖의 작은 즐거움을 허락해보고, 즉흥형이라면 결제 전 하루만 더 생각해보는 습관을 들여보세요. 가심비형은 그 가치가 지금 꼭 필요한지 점검하고, 알짠형은 가끔 스스로에게 소비를 허락해보는 식으로 각자에게 맞는 균형을 찾아가 보세요."
  },
  {
    "id": "exercise",
    "tag": "라이프",
    "title": "나의 운동 스타일 테스트",
    "emoji": "🏃",
    "tagline": "몸을 움직일 때 진짜 나의 모습은 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "운동을 시작하는 가장 큰 이유는?",
        "options": [
          {
            "text": "눈에 보이는 몸의 변화를 만들고 싶어서",
            "value": "strength"
          },
          {
            "text": "땀 흘리고 나면 머리가 맑아져서",
            "value": "cardio"
          },
          {
            "text": "몸과 마음의 균형을 맞추고 싶어서",
            "value": "flexible"
          },
          {
            "text": "사람들과 함께 움직이는 게 즐거워서",
            "value": "social"
          }
        ]
      },
      {
        "text": "운동할 때 선호하는 환경은?",
        "options": [
          {
            "text": "기구가 잘 갖춰진 헬스장",
            "value": "strength"
          },
          {
            "text": "공원이나 트랙처럼 트인 공간",
            "value": "cardio"
          },
          {
            "text": "조용한 스튜디오",
            "value": "flexible"
          },
          {
            "text": "팀을 이루는 체육관이나 구장",
            "value": "social"
          }
        ]
      },
      {
        "text": "운동 강도에 대한 생각은?",
        "options": [
          {
            "text": "숫자(무게, 횟수)로 성장을 확인해야 만족스럽다",
            "value": "strength"
          },
          {
            "text": "숨이 차야 제대로 운동한 느낌이다",
            "value": "cardio"
          },
          {
            "text": "무리하지 않는 선에서 꾸준히 하는 게 좋다",
            "value": "flexible"
          },
          {
            "text": "경쟁하듯 몸을 던지는 게 재미있다",
            "value": "social"
          }
        ]
      },
      {
        "text": "운동 전후 루틴은?",
        "options": [
          {
            "text": "세트별로 쉬는 시간까지 철저히 계산한다",
            "value": "strength"
          },
          {
            "text": "가볍게 몸을 풀고 바로 뛰기 시작한다",
            "value": "cardio"
          },
          {
            "text": "호흡과 스트레칭에 충분히 시간을 쓴다",
            "value": "flexible"
          },
          {
            "text": "동료들과 수다 떨며 몸을 푼다",
            "value": "social"
          }
        ]
      },
      {
        "text": "운동할 때 듣고 싶은 소리는?",
        "options": [
          {
            "text": "박자가 강한 신나는 노래",
            "value": "strength"
          },
          {
            "text": "리듬감 있는 플레이리스트",
            "value": "cardio"
          },
          {
            "text": "잔잔한 음악이나 숨소리에 집중",
            "value": "flexible"
          },
          {
            "text": "사람들의 응원과 대화 소리",
            "value": "social"
          }
        ]
      },
      {
        "text": "운동 목표를 세울 때 나는?",
        "options": [
          {
            "text": "벤치프레스 무게처럼 구체적인 수치를 정한다",
            "value": "strength"
          },
          {
            "text": "몇 km, 몇 분 완주처럼 거리나 시간을 정한다",
            "value": "cardio"
          },
          {
            "text": "유연성이나 균형감 같은 몸의 느낌을 목표로 한다",
            "value": "flexible"
          },
          {
            "text": "같이 할 사람이나 팀의 목표에 맞춘다",
            "value": "social"
          }
        ]
      },
      {
        "text": "운동을 쉬고 싶을 때 나를 다시 움직이게 하는 건?",
        "options": [
          {
            "text": "전보다 늘어난 무게나 기록",
            "value": "strength"
          },
          {
            "text": "땀 흘린 뒤의 상쾌함이 그리워질 때",
            "value": "cardio"
          },
          {
            "text": "몸이 뻣뻣해지는 느낌이 싫어서",
            "value": "flexible"
          },
          {
            "text": "같이 하자는 동료의 연락",
            "value": "social"
          }
        ]
      },
      {
        "text": "운동복을 고를 때 중요한 건?",
        "options": [
          {
            "text": "움직임이 편하고 힘을 잘 받는 핏",
            "value": "strength"
          },
          {
            "text": "가볍고 통풍이 잘 되는 기능성",
            "value": "cardio"
          },
          {
            "text": "몸을 부드럽게 감싸는 편안함",
            "value": "flexible"
          },
          {
            "text": "팀이나 모임과 어울리는 디자인",
            "value": "social"
          }
        ]
      }
    ],
    "categories": {
      "strength": {
        "title": "웨이트형 – 숫자로 성장을 확인하는 사람",
        "emoji": "🏋️",
        "desc": "당신은 몸을 만드는 과정 자체를 즐기고, 작은 숫자의 변화에서도 성취감을 느끼는 사람이에요. 꾸준히 기록을 쌓아가는 끈기가 큰 강점이지만, 가끔은 숫자보다 그날의 몸 상태에 맞춰 강도를 조절하는 여유도 가져보세요."
      },
      "cardio": {
        "title": "러닝형 – 땀으로 머리를 비우는 사람",
        "emoji": "🏃",
        "desc": "당신은 달리고 움직이며 몸과 마음을 함께 환기하는 사람이에요. 숨이 차오르는 순간 오히려 머리가 맑아지는 걸 아는 사람이죠. 다만 무리한 페이스가 쌓이면 부상으로 이어질 수 있으니, 충분한 휴식일도 함께 챙겨주세요."
      },
      "flexible": {
        "title": "밸런스형 – 몸과 마음의 중심을 잡는 사람",
        "emoji": "🧘",
        "desc": "당신은 빠르게 해내는 것보다 바르게, 꾸준히 하는 것을 더 중요하게 여기는 사람이에요. 호흡 하나까지 신경 쓰는 섬세함이 몸과 마음의 균형을 지켜주죠. 가끔은 심장이 빠르게 뛰는 운동도 섞어주면 체력까지 함께 챙길 수 있어요."
      },
      "social": {
        "title": "팀 운동형 – 함께할 때 더 빛나는 사람",
        "emoji": "⚽",
        "desc": "당신은 혼자보다 사람들과 부딪히고 호흡을 맞출 때 운동의 재미를 가장 크게 느끼는 사람이에요. 함께하는 분위기 속에서 힘든 줄도 모르고 몸을 움직이는 에너지가 있죠. 다만 같이 할 사람이 없을 때를 위한 나만의 루틴도 하나쯤 만들어두면 운동을 더 꾸준히 이어갈 수 있어요."
      }
    },
    "intro": "숨이 가빠지는 순간, 사람마다 끌리는 움직임은 달라요. 8가지 질문으로 내가 어떤 방식으로 몸을 움직일 때 가장 즐거운지 확인해보세요.",
    "insight": "운동 스타일에 좋고 나쁨은 없어요. 다만 내 스타일을 알면 꾸준히 이어갈 운동을 고르기가 훨씬 쉬워져요. 혼자 하는 운동이 지겨워졌다면 팀 운동을, 숫자에 집착하게 됐다면 유연성 운동을 살짝 섞어보는 것도 좋은 방법이에요."
  },
  {
    "id": "focus",
    "tag": "집중력",
    "title": "나의 집중력 유형 테스트",
    "emoji": "🎯",
    "tagline": "당신의 집중 스위치는 언제, 어떻게 켜질까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "해야 할 일을 시작할 때 나는?",
        "options": [
          {
            "text": "일단 빠지면 시간 가는 줄 모른다",
            "value": "flow"
          },
          {
            "text": "짧게 끊어서 집중하고 바로 쉰다",
            "value": "sprint"
          },
          {
            "text": "여러 가지를 동시에 조금씩 진행한다",
            "value": "multitrack"
          },
          {
            "text": "정해진 시간, 정해진 자리에서만 시작한다",
            "value": "rhythm"
          }
        ]
      },
      {
        "text": "집중이 가장 잘 될 때는?",
        "options": [
          {
            "text": "마감이 없어도 흥미만 있으면 몰입된다",
            "value": "flow"
          },
          {
            "text": "타이머를 맞춰놓고 할 때",
            "value": "sprint"
          },
          {
            "text": "여러 할 일을 번갈아 할 때",
            "value": "multitrack"
          },
          {
            "text": "매일 같은 루틴을 따를 때",
            "value": "rhythm"
          }
        ]
      },
      {
        "text": "일하다가 방해를 받으면?",
        "options": [
          {
            "text": "흐름이 끊겨서 다시 몰입하기 힘들다",
            "value": "flow"
          },
          {
            "text": "어차피 쉴 타이밍이라 괜찮다",
            "value": "sprint"
          },
          {
            "text": "다른 할 일로 자연스럽게 넘어간다",
            "value": "multitrack"
          },
          {
            "text": "루틴이 깨져서 리듬을 다시 잡아야 한다",
            "value": "rhythm"
          }
        ]
      },
      {
        "text": "장시간 작업할 때 나의 모습은?",
        "options": [
          {
            "text": "몇 시간이고 한 가지에 파고든다",
            "value": "flow"
          },
          {
            "text": "25분 집중, 5분 휴식을 반복한다",
            "value": "sprint"
          },
          {
            "text": "지루해지면 다른 일로 바꿔가며 한다",
            "value": "multitrack"
          },
          {
            "text": "정해둔 계획표대로 차근차근 진행한다",
            "value": "rhythm"
          }
        ]
      },
      {
        "text": "집중력이 뚝 떨어지는 순간은?",
        "options": [
          {
            "text": "흥미가 떨어지는 주제를 다룰 때",
            "value": "flow"
          },
          {
            "text": "너무 오래 쉬지 않고 이어갈 때",
            "value": "sprint"
          },
          {
            "text": "한 가지에만 매달려야 할 때",
            "value": "multitrack"
          },
          {
            "text": "평소와 다른 환경에 놓일 때",
            "value": "rhythm"
          }
        ]
      },
      {
        "text": "할 일 목록을 관리하는 방식은?",
        "options": [
          {
            "text": "하나에 몰입하면 나머지는 뒷전이 된다",
            "value": "flow"
          },
          {
            "text": "작은 단위로 쪼개서 하나씩 끝낸다",
            "value": "sprint"
          },
          {
            "text": "여러 개를 동시에 열어놓고 오간다",
            "value": "multitrack"
          },
          {
            "text": "시간대별로 정리해서 순서대로 처리한다",
            "value": "rhythm"
          }
        ]
      },
      {
        "text": "친구가 '지금 뭐해?'라고 물으면 자주 하는 대답은?",
        "options": [
          {
            "text": "한 가지에 빠져서 시간 가는 줄 몰랐어",
            "value": "flow"
          },
          {
            "text": "짧게 하고 잠깐 쉬고 있었어",
            "value": "sprint"
          },
          {
            "text": "이것저것 동시에 하고 있었어",
            "value": "multitrack"
          },
          {
            "text": "정해둔 순서대로 하고 있었어",
            "value": "rhythm"
          }
        ]
      },
      {
        "text": "나에게 집중이란?",
        "options": [
          {
            "text": "빠져드는 것, 몰입 자체가 즐거움",
            "value": "flow"
          },
          {
            "text": "짧은 전력질주, 리듬을 타는 것",
            "value": "sprint"
          },
          {
            "text": "여러 갈래를 오가며 균형을 맞추는 것",
            "value": "multitrack"
          },
          {
            "text": "정해진 틀 안에서 안정을 찾는 것",
            "value": "rhythm"
          }
        ]
      }
    ],
    "categories": {
      "flow": {
        "title": "딥다이브형 – 한번 빠지면 끝까지",
        "emoji": "🌊",
        "desc": "한 가지에 빠지면 시간 가는 줄 모르고 깊이 파고드는 사람이에요. 몰입하는 힘 자체가 큰 장점이지만, 흥미가 적은 일 앞에서는 집중 스위치가 잘 안 켜질 수 있어요. 재미없는 일도 아주 작은 단위로 쪼개서 시작해보면 몰입의 문턱을 낮출 수 있을 거예요."
      },
      "sprint": {
        "title": "스퍼트형 – 짧고 강하게",
        "emoji": "⚡",
        "desc": "짧은 시간에 에너지를 확 끌어올려 집중하는 타입이에요. 지치기 전에 끊어서 쉬는 감각이 뛰어나지만, 쉬는 시간이 길어지면 다시 시작하는 데 품이 들 수 있어요. 타이머로 쉬는 시간까지 미리 정해두면 리듬을 더 안정적으로 이어갈 수 있어요."
      },
      "multitrack": {
        "title": "멀티트랙형 – 여러 갈래로 뻗어나가는 집중",
        "emoji": "🎛️",
        "desc": "여러 가지 일을 오가며 균형을 잡는 데 능숙한 사람이에요. 지루함을 덜 느끼고 유연하게 전환할 수 있다는 게 강점이지만, 한 가지를 끝까지 마무리하는 힘은 상대적으로 약할 수 있어요. 가끔은 하나를 완전히 끝내고 다음으로 넘어가는 연습을 섞어보면 좋아요."
      },
      "rhythm": {
        "title": "루틴형 – 정해진 틀 안에서 집중",
        "emoji": "⏰",
        "desc": "정해진 시간과 환경이 갖춰지면 흔들림 없이 집중하는 사람이에요. 꾸준함과 안정감이 큰 자산이지만, 예상치 못한 변화가 생기면 리듬을 되찾는 데 시간이 걸릴 수 있어요. 가끔은 낯선 환경에서도 짧게 집중해보는 연습을 해두면 유연성이 더 늘어날 거예요."
      }
    },
    "intro": "할 일 앞에서 집중 스위치가 켜지는 방식은 사람마다 다 달라요. 8가지 질문으로 내가 어떤 방식으로 몰입하는 사람인지 확인해보세요.",
    "insight": "집중력에는 정답이 없어요. 내 방식이 어떤 유형인지 알면, 억지로 남의 방법을 따라 하기보다 나에게 맞는 환경과 리듬을 찾는 게 훨씬 수월해져요."
  },
  {
    "id": "replyspeed",
    "tag": "소통",
    "title": "나의 답장 속도 유형 테스트",
    "emoji": "💬",
    "tagline": "메시지 올 때마다 달라지는 내 반응 속도, 나는 어떤 답장 유형일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "메시지 알림이 뜨면 나는?",
        "options": [
          {
            "text": "손이 먼저 움직여서 바로 확인하고 답장한다",
            "value": "instant"
          },
          {
            "text": "내용과 상대방 상황을 먼저 가늠해본다",
            "value": "judge"
          },
          {
            "text": "일단 읽긴 하지만 답장은 살짝 미뤄 두는 편이다",
            "value": "tease"
          },
          {
            "text": "하던 일에 빠져 있으면 알림 자체를 못 본다",
            "value": "deep"
          }
        ]
      },
      {
        "text": "\"뭐해?\"라는 메시지를 받으면?",
        "options": [
          {
            "text": "바로 \"그냥 있어! 왜?\"라고 답한다",
            "value": "instant"
          },
          {
            "text": "지금 상황을 정리해서 적당한 답을 고른다",
            "value": "judge"
          },
          {
            "text": "심심해 보이고 싶지 않아서 살짝 뜸을 들인다",
            "value": "tease"
          },
          {
            "text": "한참 지나서야 \"어 미안, 지금 봤어\"라고 답한다",
            "value": "deep"
          }
        ]
      },
      {
        "text": "단체 채팅방에서 나는?",
        "options": [
          {
            "text": "가장 먼저 반응하며 대화를 이끈다",
            "value": "instant"
          },
          {
            "text": "분위기를 살피고 적절한 타이밍에 끼어든다",
            "value": "judge"
          },
          {
            "text": "조용히 있다가 결정적인 순간에 한마디 던진다",
            "value": "tease"
          },
          {
            "text": "쌓인 메시지를 나중에 한꺼번에 읽는다",
            "value": "deep"
          }
        ]
      },
      {
        "text": "좋아하는 사람에게 메시지가 오면?",
        "options": [
          {
            "text": "설레는 마음에 곧바로 답장한다",
            "value": "instant"
          },
          {
            "text": "상대의 기분을 살펴보고 답장 톤을 정한다",
            "value": "judge"
          },
          {
            "text": "너무 좋아 보이기 싫어서 살짝 시간을 끈다",
            "value": "tease"
          },
          {
            "text": "뭐라고 답할지 고민하다 보니 답장이 느려진다",
            "value": "deep"
          }
        ]
      },
      {
        "text": "바쁜 일(공부) 중에 메시지가 오면?",
        "options": [
          {
            "text": "짧게라도 답장부터 보내고 다시 집중한다",
            "value": "instant"
          },
          {
            "text": "급한 내용인지 먼저 확인하고 답장 시점을 정한다",
            "value": "judge"
          },
          {
            "text": "답장을 미뤄두면 괜히 여유 있어 보일 것 같아 일부러 늦춘다",
            "value": "tease"
          },
          {
            "text": "몰입하다 보면 메시지가 온 것조차 모른다",
            "value": "deep"
          }
        ]
      },
      {
        "text": "내 답장이 늦어졌다면, 그 이유는 주로?",
        "options": [
          {
            "text": "거의 늦는 적이 없어서 해당 상황이 드물다",
            "value": "instant"
          },
          {
            "text": "타이밍을 재다가 자연스럽게 늦어진 거다",
            "value": "judge"
          },
          {
            "text": "일부러 약간의 틈을 둔 거다",
            "value": "tease"
          },
          {
            "text": "정말로 못 보고 지나친 거다",
            "value": "deep"
          }
        ]
      },
      {
        "text": "상대방이 \"왜 이렇게 답장이 늦어?\"라고 물으면?",
        "options": [
          {
            "text": "\"늦었어? 바로 본 건데\" 하며 의아해한다",
            "value": "instant"
          },
          {
            "text": "\"타이밍 보고 있었지\" 하며 솔직하게 말한다",
            "value": "judge"
          },
          {
            "text": "\"조금 궁금하게 만들고 싶었어\"라며 웃는다",
            "value": "tease"
          },
          {
            "text": "\"진짜 미안, 하나도 못 봤어\"라며 당황한다",
            "value": "deep"
          }
        ]
      },
      {
        "text": "나의 답장 속도를 한마디로 표현한다면?",
        "options": [
          {
            "text": "번개같이 빠른 즉석 답장러",
            "value": "instant"
          },
          {
            "text": "타이밍을 아는 상황판단러",
            "value": "judge"
          },
          {
            "text": "적당한 밀당을 즐기는 밀당러",
            "value": "tease"
          },
          {
            "text": "몰입하면 세상과 단절되는 몰입러",
            "value": "deep"
          }
        ]
      }
    ],
    "categories": {
      "instant": {
        "title": "즉답형 – 번개처럼 빠른 답장러",
        "emoji": "⚡",
        "desc": "메시지가 오면 거의 바로 확인하고 답장하는 솔직하고 적극적인 스타일이에요. 상대방을 기다리지 않게 해주는 세심함이 큰 매력이지만, 가끔은 답장을 보내기 전에 한 번 더 생각할 여유를 가져보는 것도 도움이 될 거예요."
      },
      "judge": {
        "title": "상황판단형 – 타이밍을 아는 밸런스러",
        "emoji": "🧭",
        "desc": "그때그때 상황과 상대방의 마음을 살펴서 답장 속도와 톤을 조절하는 센스 있는 사람이에요. 균형감 있게 관계를 이끌어가는 능력이 돋보이지만, 너무 재다가 타이밍을 놓칠 때도 있으니 가끔은 생각보다 직감을 믿어보세요."
      },
      "tease": {
        "title": "밀당형 – 여운을 남기는 밀당러",
        "emoji": "😏",
        "desc": "적당히 답장을 늦추면서 상대방이 나를 궁금해하게 만드는 매력적인 스타일이에요. 관계에 설렘과 긴장감을 더하는 재주가 있지만, 상대방이 서운해하지 않도록 가끔은 솔직하게 마음을 보여주는 것도 좋아요."
      },
      "deep": {
        "title": "몰입형 – 세상과 잠시 단절되는 몰입러",
        "emoji": "🌊",
        "desc": "한 가지에 집중하면 주변 알림조차 잊어버릴 만큼 몰입력이 뛰어난 사람이에요. 이런 깊은 집중력은 큰 장점이지만, 중요한 연락을 놓치지 않도록 알림을 확인하는 짧은 틈을 의식적으로 만들어보면 더 좋을 거예요."
      }
    },
    "intro": "메시지 하나에도 사람마다 반응 속도가 다 달라요. 8가지 질문으로 나의 답장 스타일을 알아보세요.",
    "insight": "답장 속도는 성격뿐 아니라 그 순간의 상황도 함께 보여줘요. 내 스타일을 알면 상대방의 답장 속도도 너그럽게 이해할 수 있게 될 거예요."
  },
  {
    "id": "travelstyle-4",
    "tag": "여행",
    "title": "나의 여행 스타일 테스트",
    "emoji": "✈️",
    "tagline": "여행지에서 드러나는 진짜 나의 성향은 어떤 모습일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행을 떠나기 전 나는?",
        "options": [
          {
            "text": "일정표를 세세하게 짠다",
            "value": "plan"
          },
          {
            "text": "일단 가서 그때그때 정한다",
            "value": "impulse"
          },
          {
            "text": "숙소와 휴식 시간만 체크한다",
            "value": "healing"
          },
          {
            "text": "액티비티 예약부터 서두른다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행지에서 아침에 일어나면?",
        "options": [
          {
            "text": "오늘 일정표를 다시 확인한다",
            "value": "plan"
          },
          {
            "text": "날씨를 보고 즉흥적으로 정한다",
            "value": "impulse"
          },
          {
            "text": "느긋하게 침대에서 뒹군다",
            "value": "healing"
          },
          {
            "text": "바로 나갈 준비를 한다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "숙소를 고를 때 가장 중요한 기준은?",
        "options": [
          {
            "text": "위치와 동선 효율",
            "value": "plan"
          },
          {
            "text": "그날그날 마음에 드는 곳",
            "value": "impulse"
          },
          {
            "text": "조용하고 편안한 분위기",
            "value": "healing"
          },
          {
            "text": "주변 액티비티 접근성",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 중 예상치 못한 일이 생기면?",
        "options": [
          {
            "text": "미리 짜둔 대안으로 바꾼다",
            "value": "plan"
          },
          {
            "text": "오히려 재밌는 경험이라 생각한다",
            "value": "impulse"
          },
          {
            "text": "일단 쉬면서 천천히 해결한다",
            "value": "healing"
          },
          {
            "text": "새로운 도전 기회로 받아들인다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 사진첩을 보면 주로?",
        "options": [
          {
            "text": "박물관, 명소 위주 기록",
            "value": "plan"
          },
          {
            "text": "그 순간 느낌대로 찍은 사진들",
            "value": "impulse"
          },
          {
            "text": "풍경, 카페, 휴식 사진",
            "value": "healing"
          },
          {
            "text": "액티비티, 스포츠 장면들",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 동반자에게 자주 하는 말은?",
        "options": [
          {
            "text": "다음 일정 체크했어?",
            "value": "plan"
          },
          {
            "text": "그냥 발길 닿는 데로 가보자",
            "value": "impulse"
          },
          {
            "text": "오늘은 아무것도 안 해도 돼",
            "value": "healing"
          },
          {
            "text": "이거 한번 해보자!",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 예산을 짤 때?",
        "options": [
          {
            "text": "항목별로 꼼꼼히 계산한다",
            "value": "plan"
          },
          {
            "text": "대략적인 금액만 정하고 움직인다",
            "value": "impulse"
          },
          {
            "text": "편안한 숙소에 투자한다",
            "value": "healing"
          },
          {
            "text": "체험·액티비티에 아낌없이 쓴다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "이상적인 여행의 마무리는?",
        "options": [
          {
            "text": "계획한 일정을 모두 완수했을 때",
            "value": "plan"
          },
          {
            "text": "예상 못한 추억이 생겼을 때",
            "value": "impulse"
          },
          {
            "text": "몸과 마음이 푹 쉬었을 때",
            "value": "healing"
          },
          {
            "text": "짜릿한 경험을 하나 더 늘렸을 때",
            "value": "adventure"
          }
        ]
      }
    ],
    "categories": {
      "plan": {
        "title": "계획형 – 완벽한 동선의 여행가",
        "emoji": "🗺️",
        "desc": "당신은 여행 전부터 이미 여행을 시작한 사람이에요. 일정과 동선을 꼼꼼히 짜두는 덕분에 시간과 비용을 낭비하지 않고 알차게 돌아다닐 수 있죠. 가끔은 계획표를 잠시 접어두고 즉흥적인 골목길 산책을 허락해주면 여행이 한층 풍성해질 거예요."
      },
      "impulse": {
        "title": "즉흥형 – 바람 따라가는 여행가",
        "emoji": "🎈",
        "desc": "당신은 정해진 일정보다 그 순간의 기분과 분위기를 더 소중히 여기는 사람이에요. 덕분에 예상치 못한 골목에서 뜻밖의 추억을 만들어내는 재주가 있죠. 다만 숙소나 교통처럼 꼭 필요한 부분만큼은 최소한으로 미리 챙겨두면 여행이 한결 편안해질 거예요."
      },
      "healing": {
        "title": "힐링형 – 쉼을 찾아가는 여행가",
        "emoji": "🌿",
        "desc": "당신에게 여행은 새로운 걸 보러 가는 것보다 지친 몸과 마음을 내려놓는 시간이에요. 바쁜 일상에서 벗어나 온전히 쉬는 법을 아는 사람이라 여행 후에도 금방 회복하죠. 가끔은 짧은 산책이나 가벼운 체험 하나쯤 일정에 살짝 끼워 넣으면 쉼이 더 즐거워질 거예요."
      },
      "adventure": {
        "title": "모험형 – 짜릿함을 쫓는 여행가",
        "emoji": "🏄",
        "desc": "당신은 여행지에서도 가만히 있지 못하고 몸으로 직접 부딪혀보는 사람이에요. 새로운 액티비티와 도전을 두려워하지 않는 에너지 덕분에 남들보다 다채로운 경험을 쌓게 되죠. 가끔은 일정 사이에 아무것도 안 하는 시간을 끼워 넣어야 체력이 끝까지 버텨줄 거예요."
      }
    },
    "intro": "짐을 싸는 순간부터 여행은 이미 시작돼요. 8가지 질문으로 여행 속에 숨어있는 나의 진짜 성향을 확인해보세요.",
    "insight": "여행 스타일은 함께 가는 사람과의 궁합에도 큰 영향을 줘요. 계획형과 즉흥형이 만나면 서로의 다름을 미리 이야기해두고, 힐링형과 모험형이 만나면 쉬는 날과 움직이는 날을 나눠보는 식으로 조율하면 훨씬 즐거운 여행이 될 거예요."
  },
  {
    "id": "moneystyle",
    "tag": "머니심리",
    "title": "나의 소비 스타일 테스트",
    "emoji": "💸",
    "tagline": "돈을 쓸 때 진짜 나의 모습은 어떤 소비 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "가지고 싶었던 걸 바로 지른다",
            "value": "impulsive"
          },
          {
            "text": "먼저 저축 계좌로 일정 금액을 옮긴다",
            "value": "saver"
          },
          {
            "text": "이번 달 예산을 다시 꼼꼼히 짠다",
            "value": "planner"
          },
          {
            "text": "친구들에게 한턱 쏘고 싶어진다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "쇼핑할 때 나의 모습은?",
        "options": [
          {
            "text": "마음에 들면 바로 결제한다",
            "value": "impulsive"
          },
          {
            "text": "꼭 필요한 것만 최소한으로 산다",
            "value": "saver"
          },
          {
            "text": "가격 비교와 후기를 꼼꼼히 확인하고 산다",
            "value": "planner"
          },
          {
            "text": "브랜드나 디자인이 좋으면 가격은 크게 신경 안 쓴다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "갖고 싶은 물건을 발견했을 때?",
        "options": [
          {
            "text": "보는 순간 결제 버튼을 누른다",
            "value": "impulsive"
          },
          {
            "text": "\"이걸 꼭 사야 하나\" 먼저 고민하며 참는다",
            "value": "saver"
          },
          {
            "text": "일단 장바구니에 담고 며칠 고민한다",
            "value": "planner"
          },
          {
            "text": "특별한 날이라며 스스로에게 선물한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "친구들과 밥을 먹을 때 계산은?",
        "options": [
          {
            "text": "분위기 봐서 즉흥적으로 결정한다",
            "value": "impulsive"
          },
          {
            "text": "오늘은 내 차례가 아니길 바란다",
            "value": "saver"
          },
          {
            "text": "각자 낸 만큼 정확히 나눈다",
            "value": "planner"
          },
          {
            "text": "통 크게 내가 먼저 계산한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "세일 소식을 보면?",
        "options": [
          {
            "text": "평소 사고 싶던 걸 바로 담는다",
            "value": "impulsive"
          },
          {
            "text": "세일이어도 꼭 필요한지부터 따진다",
            "value": "saver"
          },
          {
            "text": "필요한 게 있을 때만 챙겨본다",
            "value": "planner"
          },
          {
            "text": "이 기회에 하나 더 플렉스한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "가계부(소비 내역)를 보면?",
        "options": [
          {
            "text": "거의 기록하지 않는다",
            "value": "impulsive"
          },
          {
            "text": "한 푼까지 아껴 쓰는지 확인한다",
            "value": "saver"
          },
          {
            "text": "매달 꼬박꼬박 정리하며 분석한다",
            "value": "planner"
          },
          {
            "text": "큰 지출만 대략 기억한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "돈을 쓸 때 가장 중요하게 여기는 가치는?",
        "options": [
          {
            "text": "지금 이 순간의 만족과 즐거움",
            "value": "impulsive"
          },
          {
            "text": "미래를 위한 안정감",
            "value": "saver"
          },
          {
            "text": "합리적인 소비, 가성비",
            "value": "planner"
          },
          {
            "text": "품질과 경험이 주는 특별함",
            "value": "flex"
          }
        ]
      },
      {
        "text": "주변에서 나를 보고 하는 말은?",
        "options": [
          {
            "text": "\"돈 쓰는 거 보면 즉흥적이야\"",
            "value": "impulsive"
          },
          {
            "text": "\"짠돌이/짠순이네\"",
            "value": "saver"
          },
          {
            "text": "\"따질 거 다 따지고 사네\"",
            "value": "planner"
          },
          {
            "text": "\"쓸 때는 화려하게 쓰는구나\"",
            "value": "flex"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 화려하게 쓰는 사람",
        "emoji": "💎",
        "desc": "당신은 돈을 쓸 때 통이 크고 화려하게 쓰는 사람이에요. 좋아하는 것에는 아낌없이 투자하고 주변 사람들에게도 베푸는 데 인색하지 않아서 함께 있으면 즐거움을 주는 존재죠. 큰 지출 전에는 잠깐 숨을 고르고 꼭 필요한 소비인지 한 번만 더 점검해보면 더 든든한 소비 습관이 될 거예요."
      },
      "saver": {
        "title": "알뜰 저축형 – 차근차근 모으는 사람",
        "emoji": "🐷",
        "desc": "당신은 당장의 즐거움보다 미래의 안정을 먼저 생각하는 사람이에요. 작은 돈도 소중히 여기고 꾸준히 모으는 습관 덕분에 통장을 보면 든든한 안정감을 느낄 수 있죠. 가끔은 모은 돈의 일부를 나를 위한 작은 선물에 써봐도 좋아요, 그 역시 미래를 위한 투자가 될 수 있으니까요."
      },
      "planner": {
        "title": "계획 소비형 – 따져보고 쓰는 사람",
        "emoji": "📊",
        "desc": "당신은 지출 하나하나를 신중하게 따져보고 결정하는 사람이에요. 가격과 필요성을 꼼꼼히 비교하는 덕분에 후회 없는 합리적인 소비를 하는 편이죠. 너무 오래 재다가 타이밍을 놓치는 경우도 있으니, 확신이 섰다면 과감하게 결정하는 연습도 해보세요."
      },
      "impulsive": {
        "title": "충동 구매형 – 마음 가는 대로 쓰는 사람",
        "emoji": "⚡",
        "desc": "당신은 마음이 가는 대로 솔직하게 소비하는 사람이에요. 그 순간의 설렘과 만족을 중요하게 여기기 때문에 하루하루를 즐겁게 채워나갈 줄 아는 사람이죠. 지르기 전에 하루만 고민해보는 습관을 들이면 만족감은 그대로 유지하면서 후회는 줄일 수 있을 거예요."
      }
    },
    "intro": "월급날의 설렘, 세일 알림의 유혹... 돈 앞에서 드러나는 내 모습은 평소와 또 달라요. 8가지 질문으로 나의 진짜 소비 스타일을 확인해보세요.",
    "insight": "소비 스타일에는 좋고 나쁨이 없어요. 플렉스형이라면 지출 전 잠깐 멈추는 습관을, 알뜰 저축형이라면 가끔의 플렉스를, 계획 소비형이라면 결정의 속도를, 충동 구매형이라면 하루의 여유를 더해보면 지금의 장점은 그대로 살리면서 아쉬운 점은 보완할 수 있어요."
  },
  {
    "id": "snsstyle",
    "tag": "SNS심리",
    "title": "나의 SNS 사용 스타일 테스트",
    "emoji": "📱",
    "tagline": "당신은 SNS에서 어떤 캐릭터일까요? 8가지 질문으로 알아봐요",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행 가서 멋진 풍경을 만나면?",
        "options": [
          {
            "text": "바로 스토리에 올려서 자랑한다",
            "value": "poster"
          },
          {
            "text": "제일 잘 나온 사진 한두 장만 골라 올린다",
            "value": "curator"
          },
          {
            "text": "내가 올리기보단 친구들 여행 사진에 댓글을 남긴다",
            "value": "liker"
          },
          {
            "text": "사진은 찍지만 굳이 올리지는 않는다",
            "value": "lurker"
          }
        ]
      },
      {
        "text": "인생 사진이라고 생각되는 한 장을 찍었을 때?",
        "options": [
          {
            "text": "바로 피드에 올린다",
            "value": "poster"
          },
          {
            "text": "필터와 보정까지 꼼꼼히 하고 올린다",
            "value": "curator"
          },
          {
            "text": "올리기보단 친구들에게 먼저 보여주고 반응을 본다",
            "value": "liker"
          },
          {
            "text": "휴대폰 앨범에만 저장해둔다",
            "value": "lurker"
          }
        ]
      },
      {
        "text": "친구 피드에 새 게시물이 올라오면?",
        "options": [
          {
            "text": "나도 비슷한 소재로 올리고 싶어진다",
            "value": "poster"
          },
          {
            "text": "좋은 아이디어다 싶으면 저장해둔다",
            "value": "curator"
          },
          {
            "text": "바로 좋아요를 누르고 댓글을 남긴다",
            "value": "liker"
          },
          {
            "text": "그냥 눈으로 보고 넘긴다",
            "value": "lurker"
          }
        ]
      },
      {
        "text": "오늘 하루 특별한 일이 없었다면?",
        "options": [
          {
            "text": "평범한 일상도 그냥 올린다",
            "value": "poster"
          },
          {
            "text": "특별한 일이 생길 때까지 기다린다",
            "value": "curator"
          },
          {
            "text": "다른 사람들 일상에 댓글을 남기며 하루를 보낸다",
            "value": "liker"
          },
          {
            "text": "굳이 올릴 필요를 못 느낀다",
            "value": "lurker"
          }
        ]
      },
      {
        "text": "SNS 프로필 사진이나 상태메시지는?",
        "options": [
          {
            "text": "자주 바꾸고 꾸민다",
            "value": "poster"
          },
          {
            "text": "마음에 드는 걸로 신중하게 고른다",
            "value": "curator"
          },
          {
            "text": "남들 프로필 구경하는 게 더 재밌다",
            "value": "liker"
          },
          {
            "text": "거의 바꾸지 않고 신경 안 쓴다",
            "value": "lurker"
          }
        ]
      },
      {
        "text": "새로운 취미나 관심사가 생기면?",
        "options": [
          {
            "text": "바로 인증하듯 올린다",
            "value": "poster"
          },
          {
            "text": "어느 정도 익숙해지면 정리해서 올린다",
            "value": "curator"
          },
          {
            "text": "같은 취미를 가진 사람들 게시물에 공감 댓글을 남긴다",
            "value": "liker"
          },
          {
            "text": "혼자 조용히 즐긴다",
            "value": "lurker"
          }
        ]
      },
      {
        "text": "게시물을 올리기 전에 나는?",
        "options": [
          {
            "text": "별생각 없이 바로 올린다",
            "value": "poster"
          },
          {
            "text": "문구와 사진을 몇 번씩 고친다",
            "value": "curator"
          },
          {
            "text": "애초에 올릴 생각보다 반응할 생각부터 한다",
            "value": "liker"
          },
          {
            "text": "올릴까 말까 고민하다 결국 안 올린다",
            "value": "lurker"
          }
        ]
      },
      {
        "text": "친구들이 나의 SNS를 본다면 뭐라고 할까?",
        "options": [
          {
            "text": "\"또 뭐 올렸네\" 할 정도로 자주 올리는 사람",
            "value": "poster"
          },
          {
            "text": "\"피드가 예쁘다\"는 말을 듣는 사람",
            "value": "curator"
          },
          {
            "text": "\"항상 댓글 달아주는 사람\"",
            "value": "liker"
          },
          {
            "text": "\"SNS 하는지도 몰랐다\"는 사람",
            "value": "lurker"
          }
        ]
      }
    ],
    "categories": {
      "poster": {
        "title": "기록형 포스터 – 순간을 바로 남기는 사람",
        "emoji": "📸",
        "desc": "당신은 좋은 순간을 놓치지 않고 바로 기록하고 공유하는 사람이에요. 솔직하고 꾸밈없는 모습 덕분에 주변 사람들도 당신의 SNS를 보면 일상을 함께 나누는 기분을 느끼죠. 가끔은 올리기 전에 지금 이 순간을 충분히 즐기고 있는지 스스로에게 한 번 물어봐도 좋아요."
      },
      "curator": {
        "title": "큐레이터형 – 신중하게 고르는 사람",
        "emoji": "🖼️",
        "desc": "당신은 아무거나 올리지 않고 마음에 드는 순간만 골라서 보여주는 사람이에요. 그만큼 안목이 좋고 자신만의 결이 분명해서 피드만 봐도 그 사람다움이 느껴지죠. 완벽한 한 장을 고르다 타이밍을 놓칠 때도 있으니, 가끔은 덜 다듬어진 순간도 그대로 올려보세요."
      },
      "liker": {
        "title": "리액션형 – 반응으로 마음을 전하는 사람",
        "emoji": "💬",
        "desc": "당신은 자신을 드러내기보단 다른 사람의 게시물에 진심으로 반응해주는 사람이에요. 좋아요와 댓글 하나로도 상대를 기분 좋게 만드는 따뜻한 재주가 있죠. 가끔은 당신의 이야기도 누군가에게 보여줄 가치가 있다는 걸 잊지 마세요."
      },
      "lurker": {
        "title": "조용한 관찰러 – 보는 걸로 만족하는 사람",
        "emoji": "🕵️",
        "desc": "당신은 SNS를 소식을 확인하는 창 정도로 편하게 쓰는 사람이에요. 올리고 반응하는 데 에너지를 쓰지 않는 만큼 다른 일에 쓸 여유가 더 많은 편이죠. 할 말이 쌓여 있다면, 가까운 사람 한 명에게라도 가볍게 털어놔보는 것도 좋을 거예요."
      }
    },
    "intro": "SNS를 대하는 태도만 봐도 그 사람의 성향이 드러나요. 8가지 질문으로 나는 SNS에서 어떤 캐릭터인지 확인해보세요.",
    "insight": "SNS 사용 스타일에는 정답이 없어요. 포스터형이라면 올리기 전에 잠깐 그 순간을 그대로 느껴보고, 관찰러형이라면 가끔은 소소한 근황을 가까운 사람과 나눠보는 것도 좋아요. 내 스타일을 알고 나면 SNS를 더 편안하게 즐길 수 있을 거예요."
  },
  {
    "id": "creativity-2",
    "tag": "창의력",
    "title": "나의 창의력 유형 테스트",
    "emoji": "🎨",
    "tagline": "나는 어떤 방식으로 세상에 없던 걸 만들어낼까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새로운 프로젝트를 시작할 때 나는?",
        "options": [
          {
            "text": "머릿속에 떠오르는 아이디어를 쉴 새 없이 쏟아낸다",
            "value": "idea"
          },
          {
            "text": "세부 계획과 구조부터 꼼꼼히 다듬는다",
            "value": "detail"
          },
          {
            "text": "전혀 다른 분야의 것들을 엮어서 새로운 걸 만든다",
            "value": "fusion"
          },
          {
            "text": "일단 손이 가는 대로 시작하며 영감을 따라간다",
            "value": "intuition"
          }
        ]
      },
      {
        "text": "문제가 생겼을 때 해결 방식은?",
        "options": [
          {
            "text": "떠오르는 대로 여러 해결책을 빠르게 나열한다",
            "value": "idea"
          },
          {
            "text": "원인을 하나씩 분석하며 정교한 해법을 찾는다",
            "value": "detail"
          },
          {
            "text": "비슷한 경험이 있던 다른 영역에서 아이디어를 가져온다",
            "value": "fusion"
          },
          {
            "text": "순간 떠오르는 직감대로 바로 시도해본다",
            "value": "intuition"
          }
        ]
      },
      {
        "text": "그림이나 글, 음악 등 작품을 만든다면?",
        "options": [
          {
            "text": "떠오르는 소재가 너무 많아 고르기 힘들다",
            "value": "idea"
          },
          {
            "text": "작은 요소 하나까지 완벽하게 다듬는다",
            "value": "detail"
          },
          {
            "text": "장르나 스타일을 섞어서 독특하게 만든다",
            "value": "fusion"
          },
          {
            "text": "그 순간의 기분과 느낌을 그대로 담는다",
            "value": "intuition"
          }
        ]
      },
      {
        "text": "팀 프로젝트에서 나의 역할은?",
        "options": [
          {
            "text": "브레인스토밍에서 아이디어를 가장 많이 낸다",
            "value": "idea"
          },
          {
            "text": "아이디어를 실행 가능한 형태로 정리하고 다듬는다",
            "value": "detail"
          },
          {
            "text": "서로 다른 의견을 연결해 새로운 방향을 제시한다",
            "value": "fusion"
          },
          {
            "text": "분위기와 흐름을 읽고 즉흥적으로 제안한다",
            "value": "intuition"
          }
        ]
      },
      {
        "text": "영감은 주로 어디서 얻나요?",
        "options": [
          {
            "text": "다양한 정보와 콘텐츠를 보다가 떠오른다",
            "value": "idea"
          },
          {
            "text": "하나의 주제를 깊이 파고들다가 떠오른다",
            "value": "detail"
          },
          {
            "text": "관련 없어 보이는 것들을 연결하다가 떠오른다",
            "value": "fusion"
          },
          {
            "text": "예상치 못한 순간, 불현듯 떠오른다",
            "value": "intuition"
          }
        ]
      },
      {
        "text": "나만의 작업 방식을 한마디로 하면?",
        "options": [
          {
            "text": "일단 생각나는 걸 다 꺼내놓고 고른다",
            "value": "idea"
          },
          {
            "text": "끝까지 다듬고 다듬어야 마음이 놓인다",
            "value": "detail"
          },
          {
            "text": "이것저것 섞어봐야 재미있다",
            "value": "fusion"
          },
          {
            "text": "흐름에 맡기면 더 좋은 게 나온다",
            "value": "intuition"
          }
        ]
      },
      {
        "text": "주변에서 나에 대해 자주 하는 말은?",
        "options": [
          {
            "text": "\"아이디어가 끊이질 않네\"",
            "value": "idea"
          },
          {
            "text": "\"디테일이 살아있다\"",
            "value": "detail"
          },
          {
            "text": "\"생각하는 방식이 독특하다\"",
            "value": "fusion"
          },
          {
            "text": "\"즉흥적인데 결과가 좋다\"",
            "value": "intuition"
          }
        ]
      },
      {
        "text": "창의력을 발휘했을 때 가장 뿌듯한 순간은?",
        "options": [
          {
            "text": "누구도 생각 못한 아이디어를 냈을 때",
            "value": "idea"
          },
          {
            "text": "작은 디테일까지 완벽하게 완성했을 때",
            "value": "detail"
          },
          {
            "text": "전혀 다른 것들을 연결해 새로운 걸 만들었을 때",
            "value": "fusion"
          },
          {
            "text": "즉흥적으로 시도한 게 기대 이상으로 나왔을 때",
            "value": "intuition"
          }
        ]
      }
    ],
    "categories": {
      "idea": {
        "title": "아이디어뱅크형 – 끊임없는 발상가",
        "emoji": "💡",
        "desc": "머릿속에서 쉴 새 없이 새로운 아이디어가 떠오르는 사람이에요. 다양한 가능성을 보는 눈 덕분에 어떤 자리에서도 신선한 제안을 내놓지만, 아이디어가 많은 만큼 하나를 끝까지 완성하는 힘을 조금 더 길러보면 좋아요."
      },
      "detail": {
        "title": "디테일장인형 – 완성도를 높이는 사람",
        "emoji": "🔍",
        "desc": "작은 부분까지 놓치지 않고 다듬어내는 섬세함을 가진 사람이에요. 꼼꼼하게 완성한 결과물은 늘 믿음을 주지만, 가끔은 완벽하지 않아도 먼저 보여주는 용기를 내보면 더 많은 기회를 만날 수 있을 거예요."
      },
      "fusion": {
        "title": "융합형 – 연결에서 답을 찾는 사람",
        "emoji": "🔗",
        "desc": "서로 다른 분야나 아이디어를 엮어 전혀 새로운 것을 만들어내는 사람이에요. 폭넓은 시야로 창의적인 조합을 잘 찾아내지만, 너무 많은 것을 한 번에 연결하려다 핵심이 흐려지지 않도록 중심을 잡는 연습도 함께 해보세요."
      },
      "intuition": {
        "title": "즉흥형 – 직감을 따르는 창작자",
        "emoji": "⚡",
        "desc": "정해진 틀보다 그 순간의 느낌과 직감을 따라 움직이는 창작자예요. 자유로운 발상이 예상치 못한 멋진 결과로 이어지곤 하지만, 중요한 순간에는 최소한의 계획을 더해두면 아이디어를 더 안정적으로 완성할 수 있을 거예요."
      }
    },
    "intro": "창의력은 타고난 재능이 아니라 각자 다른 방식으로 발휘돼요. 8가지 질문으로 나만의 창의력 스타일을 확인해보세요.",
    "insight": "창의력 유형을 알면 내가 어떤 환경에서 가장 빛나는지 알 수 있어요. 다만 나와 다른 방식으로 창의성을 발휘하는 사람을 만났을 때는 그 차이를 틀림이 아니라 다름으로 바라보면 더 좋은 결과를 만들어낼 수 있어요."
  },
  {
    "id": "curiosity-type",
    "tag": "호기심",
    "title": "나의 호기심 유형 테스트",
    "emoji": "🧭",
    "tagline": "모르는 게 생기면 못 참는 당신, 어떤 방식으로 세상을 궁금해할까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "새로운 동네에 가게 되면 가장 먼저 궁금한 건?",
        "options": [
          {
            "text": "구석구석 걸어보면 어떤 느낌일지",
            "value": "explore"
          },
          {
            "text": "이 동네가 어떻게 생겨났는지, 유래가 있는지",
            "value": "knowledge"
          },
          {
            "text": "여기 사는 사람들은 어떤 하루를 보낼지",
            "value": "people"
          },
          {
            "text": "여기서 뭘 해볼 수 있을지, 체험거리가 있는지",
            "value": "hands-on"
          }
        ]
      },
      {
        "text": "궁금한 게 생기면 나의 첫 행동은?",
        "options": [
          {
            "text": "일단 가서 직접 둘러본다",
            "value": "explore"
          },
          {
            "text": "검색해서 자료와 정보를 찾아본다",
            "value": "knowledge"
          },
          {
            "text": "주변 사람에게 물어보거나 이야기를 들어본다",
            "value": "people"
          },
          {
            "text": "일단 시도해보면서 알아간다",
            "value": "hands-on"
          }
        ]
      },
      {
        "text": "새로운 분야를 처음 접할 때 나는?",
        "options": [
          {
            "text": "관련된 장소나 현장을 직접 가본다",
            "value": "explore"
          },
          {
            "text": "책이나 아티클로 기초 개념부터 파악한다",
            "value": "knowledge"
          },
          {
            "text": "그 분야에 있는 사람을 만나 이야기를 듣는다",
            "value": "people"
          },
          {
            "text": "일단 작은 거라도 직접 해본다",
            "value": "hands-on"
          }
        ]
      },
      {
        "text": "친구가 신기한 이야기를 들려주면 나의 반응은?",
        "options": [
          {
            "text": "거기 직접 가보고 싶다는 생각이 먼저 든다",
            "value": "explore"
          },
          {
            "text": "왜 그런 건지 원리가 궁금해진다",
            "value": "knowledge"
          },
          {
            "text": "그 이야기 속 사람들 사연이 더 궁금해진다",
            "value": "people"
          },
          {
            "text": "나도 한번 해보고 싶어진다",
            "value": "hands-on"
          }
        ]
      },
      {
        "text": "서점이나 도서관에 가면 나의 발걸음은?",
        "options": [
          {
            "text": "여행·지도 코너로 향한다",
            "value": "explore"
          },
          {
            "text": "과학·인문·상식 코너로 향한다",
            "value": "knowledge"
          },
          {
            "text": "에세이나 인터뷰집 코너로 향한다",
            "value": "people"
          },
          {
            "text": "DIY·취미·실용서 코너로 향한다",
            "value": "hands-on"
          }
        ]
      },
      {
        "text": "쉬는 날, 무료함을 느끼면 나는?",
        "options": [
          {
            "text": "어디든 나가서 새로운 곳을 찾아본다",
            "value": "explore"
          },
          {
            "text": "평소 궁금했던 걸 찾아서 파고든다",
            "value": "knowledge"
          },
          {
            "text": "사람들을 만나서 수다 떨며 이야기를 듣는다",
            "value": "people"
          },
          {
            "text": "뭔가 새로운 걸 만들거나 배워본다",
            "value": "hands-on"
          }
        ]
      },
      {
        "text": "SNS에서 저장해두는 게시물은 주로?",
        "options": [
          {
            "text": "가보고 싶은 장소 정보",
            "value": "explore"
          },
          {
            "text": "유용한 지식이나 정보성 글",
            "value": "knowledge"
          },
          {
            "text": "누군가의 솔직한 경험담이나 사연",
            "value": "people"
          },
          {
            "text": "따라 해보고 싶은 튜토리얼이나 레시피",
            "value": "hands-on"
          }
        ]
      },
      {
        "text": "나의 호기심을 한마디로 표현한다면?",
        "options": [
          {
            "text": "발이 먼저 움직이는 탐험가",
            "value": "explore"
          },
          {
            "text": "질문이 끊이지 않는 지식 수집가",
            "value": "knowledge"
          },
          {
            "text": "사람 이야기에 귀 기울이는 관찰자",
            "value": "people"
          },
          {
            "text": "일단 해보고야 마는 실행가",
            "value": "hands-on"
          }
        ]
      }
    ],
    "categories": {
      "explore": {
        "title": "탐험형 – 발로 뛰며 궁금증을 푸는 사람",
        "emoji": "🧭",
        "desc": "궁금한 게 생기면 일단 가서 눈으로 직접 확인해야 하는 사람이에요. 새로운 장소와 낯선 환경에 대한 호기심이 커서, 어디를 가든 늘 새로운 발견을 하나씩 안고 돌아오죠. 다만 가끔은 이미 다녀온 곳에서도 못 봤던 디테일이 있을 수 있으니, 천천히 둘러보는 여유도 가져보세요."
      },
      "knowledge": {
        "title": "지식형 – 원리부터 알아야 하는 사람",
        "emoji": "📚",
        "desc": "무언가가 궁금하면 '왜 그런지' 원리부터 파고드는 사람이에요. 자료를 찾고 개념을 정리하는 과정 자체를 즐기는 덕분에, 주변에서 모르는 게 생기면 가장 먼저 찾게 되는 사람이죠. 다만 이론에만 머무르지 않도록, 알게 된 걸 직접 적용해보는 경험도 함께 쌓아보세요."
      },
      "people": {
        "title": "관찰형 – 사람 이야기에 끌리는 사람",
        "emoji": "👂",
        "desc": "장소나 정보보다 그 안에 있는 사람들의 이야기에 더 마음이 가는 사람이에요. 다른 사람의 사연과 감정에 귀 기울이는 섬세함 덕분에, 누구와 있어도 깊은 대화를 이끌어내는 편이죠. 가끔은 다른 사람 이야기만큼 나의 호기심과 생각도 함께 꺼내어 나눠보세요."
      },
      "hands-on": {
        "title": "실행형 – 직접 해봐야 아는 사람",
        "emoji": "🙌",
        "desc": "궁금한 게 생기면 설명을 듣기보다 일단 몸으로 부딪혀보는 사람이에요. 작게라도 바로 시도해보는 실행력 덕분에, 남들보다 빠르게 감을 익히고 노하우를 쌓는 편이죠. 다만 가끔은 시작 전에 간단히 정보를 확인해두면 시행착오를 줄일 수 있을 거예요."
      }
    },
    "intro": "새로운 걸 마주했을 때 당신의 눈과 발, 마음이 가장 먼저 향하는 곳은 어디일까요? 8가지 질문으로 나만의 호기심 유형을 확인해보세요.",
    "insight": "호기심의 방향을 알면 내가 몰입하기 쉬운 상황을 스스로 만들 수 있어요. 탐험형이라면 낯선 장소를, 지식형이라면 새로운 분야의 책을, 관찰형이라면 사람을 만나는 자리를, 실행형이라면 작은 프로젝트를 의식적으로 늘려보면 호기심이 금방 즐거움으로 이어질 거예요."
  },
  {
    "id": "communication-2",
    "tag": "소통",
    "title": "나의 대화 스타일 테스트",
    "emoji": "🗣️",
    "tagline": "대화할 때 진짜 내 모습은 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "대화를 시작할 때 나는?",
        "options": [
          {
            "text": "하고 싶은 말을 바로 꺼낸다",
            "value": "direct"
          },
          {
            "text": "상대의 기분을 먼저 살핀다",
            "value": "empath"
          },
          {
            "text": "할 말을 머릿속으로 정리한 뒤 꺼낸다",
            "value": "careful"
          },
          {
            "text": "상황에 따라 자연스럽게 흘러가듯 시작한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "의견이 다를 때 나는?",
        "options": [
          {
            "text": "내 생각을 솔직하게 말한다",
            "value": "direct"
          },
          {
            "text": "상대 입장을 먼저 이해하려 한다",
            "value": "empath"
          },
          {
            "text": "괜히 분위기 깨질까 봐 조심스럽게 말한다",
            "value": "careful"
          },
          {
            "text": "상황 봐서 맞춰줄지 말할지 정한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "단체 대화방(단톡방)에서 나는?",
        "options": [
          {
            "text": "할 말 있으면 바로바로 쓴다",
            "value": "direct"
          },
          {
            "text": "다른 사람 말에 공감하는 리액션을 잘 한다",
            "value": "empath"
          },
          {
            "text": "보내기 전에 몇 번씩 다시 읽어본다",
            "value": "careful"
          },
          {
            "text": "분위기 봐서 가볍게 끼어든다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "안 좋은 소식을 전해야 할 때 나는?",
        "options": [
          {
            "text": "돌리지 않고 바로 말한다",
            "value": "direct"
          },
          {
            "text": "상대 마음이 덜 아프게 완곡하게 전한다",
            "value": "empath"
          },
          {
            "text": "타이밍과 표현을 미리 고민한다",
            "value": "careful"
          },
          {
            "text": "상대 반응을 보면서 조절해 말한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "누군가 내 의견을 물으면?",
        "options": [
          {
            "text": "생각나는 대로 바로 답한다",
            "value": "direct"
          },
          {
            "text": "상대가 원하는 답이 뭔지 먼저 생각한다",
            "value": "empath"
          },
          {
            "text": "신중하게 생각한 뒤 조심스럽게 답한다",
            "value": "careful"
          },
          {
            "text": "분위기에 맞게 답을 조절한다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "대화 중 침묵이 흐르면?",
        "options": [
          {
            "text": "아무렇지 않게 다른 화제를 꺼낸다",
            "value": "direct"
          },
          {
            "text": "상대가 불편하지 않을지 신경 쓴다",
            "value": "empath"
          },
          {
            "text": "괜히 더 어색해질까 봐 말을 고른다",
            "value": "careful"
          },
          {
            "text": "자연스럽게 흐름에 맡긴다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "문자나 메신저로 대화할 때 나는?",
        "options": [
          {
            "text": "짧고 명확하게 보낸다",
            "value": "direct"
          },
          {
            "text": "이모티콘과 공감 표현을 많이 쓴다",
            "value": "empath"
          },
          {
            "text": "오해 없게 문장을 여러 번 다듬는다",
            "value": "careful"
          },
          {
            "text": "상대 스타일에 맞춰서 톤을 바꾼다",
            "value": "flex"
          }
        ]
      },
      {
        "text": "친구들이 내 대화 스타일을 표현한다면?",
        "options": [
          {
            "text": "\"할 말은 하는 사람\"",
            "value": "direct"
          },
          {
            "text": "\"내 말을 제일 잘 들어주는 사람\"",
            "value": "empath"
          },
          {
            "text": "\"말 한마디도 신중한 사람\"",
            "value": "careful"
          },
          {
            "text": "\"누구와도 잘 맞춰주는 사람\"",
            "value": "flex"
          }
        ]
      }
    ],
    "categories": {
      "direct": {
        "title": "직진 소통형 – 할 말은 하는 사람",
        "emoji": "🎯",
        "desc": "당신은 생각을 돌리지 않고 솔직하게 표현하는 사람이에요. 덕분에 상대는 당신의 진심을 헷갈릴 일이 없고, 대화가 빠르고 명확하게 흘러가죠. 다만 가끔은 말이 너무 직선적으로 느껴질 수 있으니, 전달 전에 상대의 기분을 한 번 더 헤아려보는 여유를 더해보세요."
      },
      "empath": {
        "title": "공감 소통형 – 마음을 먼저 듣는 사람",
        "emoji": "💞",
        "desc": "당신은 말보다 상대의 감정을 먼저 살피는 따뜻한 대화 상대예요. 깊이 공감해주는 태도 덕분에 많은 사람들이 당신에게 마음을 쉽게 열죠. 다만 내 생각을 표현할 타이밍을 놓칠 때도 있으니, 공감한 다음엔 내 의견도 한마디 더해보는 연습을 해보세요."
      },
      "careful": {
        "title": "신중 소통형 – 한마디도 고르고 고르는 사람",
        "emoji": "🧐",
        "desc": "당신은 말을 꺼내기 전에 여러 번 생각하는 섬세한 사람이에요. 신중한 표현 덕분에 실수나 오해가 적고 믿음직하다는 말을 자주 듣죠. 다만 생각이 길어지면 타이밍을 놓칠 수 있으니, 완벽한 문장보다 솔직한 한마디를 먼저 꺼내보는 것도 좋아요."
      },
      "flex": {
        "title": "유연 소통형 – 누구와도 잘 맞추는 사람",
        "emoji": "🌊",
        "desc": "당신은 상황과 상대에 맞춰 대화 방식을 자유롭게 바꾸는 눈치 빠른 사람이에요. 그 유연함 덕분에 다양한 사람들과 두루 잘 지낸다는 평을 받죠. 다만 맞추는 데 익숙해지다 보면 내 색깔이 흐려질 수 있으니, 가끔은 맞추지 않고 내 생각을 그대로 드러내 보는 것도 필요해요."
      }
    },
    "intro": "같은 말도 사람마다 전하는 방식이 다르죠. 8가지 질문으로 나만의 대화 스타일을 확인해보세요.",
    "insight": "대화 스타일을 알면 같은 말도 왜 다르게 전달되는지 이해가 돼요. 직진 소통형이라면 표현 전에 한 번 더 다듬어보고, 신중 소통형이라면 완벽한 타이밍보다 솔직한 시작이 먼저라는 걸 기억해두면 대화가 한층 편해질 거예요."
  },
  {
    "id": "spending-9",
    "tag": "소비습관",
    "title": "나의 소비 스타일 테스트",
    "emoji": "💸",
    "tagline": "돈을 쓸 때 진짜 나의 모습은 어떤 스타일일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)날이 되면 가장 먼저 드는 생각은?",
        "options": [
          {
            "text": "오늘은 플렉스! 사고 싶던 걸 산다",
            "value": "flex"
          },
          {
            "text": "이번 달은 얼마나 모을 수 있을지 계산한다",
            "value": "saver"
          },
          {
            "text": "미리 정해둔 항목대로 분배한다",
            "value": "planner"
          },
          {
            "text": "일단 쓰고 남는 돈을 생각한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "갖고 싶은 물건을 발견했을 때 나는?",
        "options": [
          {
            "text": "가격 보지 않고 바로 지른다",
            "value": "flex"
          },
          {
            "text": "더 싸게 살 방법부터 찾아본다",
            "value": "saver"
          },
          {
            "text": "예산에 맞는지 먼저 확인한다",
            "value": "planner"
          },
          {
            "text": "고민 없이 즉시 결제한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "친구들과 밥을 먹을 때 나는?",
        "options": [
          {
            "text": "분위기 좋게 내가 먼저 쏜다",
            "value": "flex"
          },
          {
            "text": "더치페이로 깔끔하게 나눈다",
            "value": "saver"
          },
          {
            "text": "내가 낼 상황인지 미리 생각해둔다",
            "value": "planner"
          },
          {
            "text": "그 순간 분위기에 따라 정한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "쇼핑 앱을 켰을 때 나는?",
        "options": [
          {
            "text": "장바구니를 가득 채우고 결제한다",
            "value": "flex"
          },
          {
            "text": "할인 코드와 적립금부터 확인한다",
            "value": "saver"
          },
          {
            "text": "사려던 것만 검색해서 산다",
            "value": "planner"
          },
          {
            "text": "둘러보다 눈에 띄는 걸 바로 산다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "여행 계획을 짤 때 예산은?",
        "options": [
          {
            "text": "가고 싶은 곳 위주로, 예산은 나중 문제",
            "value": "flex"
          },
          {
            "text": "최대한 아끼는 코스로 짠다",
            "value": "saver"
          },
          {
            "text": "항목별 예산을 세세하게 정해둔다",
            "value": "planner"
          },
          {
            "text": "가서 마음 가는 대로 쓴다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "통장 잔액을 확인하는 빈도는?",
        "options": [
          {
            "text": "거의 안 본다, 쓰고 싶을 때 쓴다",
            "value": "flex"
          },
          {
            "text": "매일 확인하며 저축 현황을 점검한다",
            "value": "saver"
          },
          {
            "text": "정기적으로 가계부를 쓰며 관리한다",
            "value": "planner"
          },
          {
            "text": "잔액이 부족할 때만 확인한다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "세일 기간이 되면 나는?",
        "options": [
          {
            "text": "사고 싶던 비싼 것들을 질러버린다",
            "value": "flex"
          },
          {
            "text": "꼭 필요한 것만 알뜨하게 챙긴다",
            "value": "saver"
          },
          {
            "text": "미리 사야 할 리스트대로 산다",
            "value": "planner"
          },
          {
            "text": "세일이라는 이유만으로 충동구매가 늘어난다",
            "value": "impulse"
          }
        ]
      },
      {
        "text": "돈에 대한 나의 가치관은?",
        "options": [
          {
            "text": "있을 때 즐기는 게 남는 거다",
            "value": "flex"
          },
          {
            "text": "안전하게 모아두는 게 가장 중요하다",
            "value": "saver"
          },
          {
            "text": "계획대로 쌓아가는 게 가장 든든하다",
            "value": "planner"
          },
          {
            "text": "쓰고 싶을 때 쓰는 게 행복이다",
            "value": "impulse"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금을 즐기는 사람",
        "emoji": "🎉",
        "desc": "번 돈을 쓰는 데 망설임이 없는 사람이에요. 즐길 수 있을 때 확실히 즐기는 성향 덕분에 지금 이 순간의 행복을 가장 크게 누릴 수 있어요. 다만 다가올 미래를 위한 작은 안전망도 함께 챙겨두면 더 든든한 소비 습관이 될 거예요."
      },
      "saver": {
        "title": "알짜형 – 아끼는 재미를 아는 사람",
        "emoji": "🐷",
        "desc": "작은 돈도 소중히 여기고 차곡차곡 모으는 사람이에요. 그 꾸준함 덕분에 통장 잔액이 항상 든든하게 채워져 있을 가능성이 높아요. 가끔은 나를 위한 작은 소비도 죄책감 없이 허락해주는 여유를 가져보세요."
      },
      "planner": {
        "title": "플랜형 – 계획적으로 쓰는 사람",
        "emoji": "📊",
        "desc": "쓰기 전에 꼭 한 번 생각하고, 생각한 만큼만 쓰는 사람이에요. 체계적인 소비 습관 덕분에 돈 때문에 큰 어려움을 겪을 일이 적은 편이에요. 다만 가끔은 계획에 없던 즉흥적인 즐거움도 허락해보면 삶이 더 풍성해질 거예요."
      },
      "impulse": {
        "title": "충동형 – 마음 가는 대로 쓰는 사람",
        "emoji": "🛍️",
        "desc": "마음에 드는 걸 발견하면 고민보다 행동이 먼저인 사람이에요. 솔직한 반응 덕분에 원하는 걸 놓치지 않고 손에 넣는 즐거움을 자주 느껴요. 결제 전 '하루만 더 생각해보기' 습관을 들이면 나중에 후회할 소비를 줄일 수 있을 거예요."
      }
    },
    "intro": "통장을 스쳐 지나가는 돈, 나는 어떤 식으로 쓰고 있을까요? 8가지 질문으로 알아보는 나의 진짜 소비 스타일이에요.",
    "insight": "소비 스타일은 수입이나 상황에 따라 조금씩 달라지기도 해요. 지금의 결과를 좋고 나쁨으로 나누기보다, 내 소비 패턴을 이해하고 더 만족스러운 돈 관리로 이어가는 참고 자료로 활용해보세요."
  },
  {
    "id": "spending-10",
    "tag": "소비심리",
    "title": "나의 소비 습관 테스트",
    "emoji": "💸",
    "tagline": "돈을 쓸 때 진짜 나는 어떤 유형일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "갖고 싶던 걸 바로 지른다",
            "value": "flex"
          },
          {
            "text": "일정 금액을 저축 계좌로 옮긴다",
            "value": "saver"
          },
          {
            "text": "딱히 계획 없이 쓰다 보니 어느새 줄어있다",
            "value": "impulse"
          },
          {
            "text": "예산을 짜서 항목별로 나눈다",
            "value": "planner"
          }
        ]
      },
      {
        "text": "쇼핑할 때 나의 모습은?",
        "options": [
          {
            "text": "좋아 보이면 가격 안 보고 담는다",
            "value": "flex"
          },
          {
            "text": "할인 쿠폰과 적립을 꼭 챙긴다",
            "value": "saver"
          },
          {
            "text": "둘러보다 마음에 들면 바로 결제한다",
            "value": "impulse"
          },
          {
            "text": "미리 찜해둔 것만 산다",
            "value": "planner"
          }
        ]
      },
      {
        "text": "친구들과의 모임에서 돈 쓰는 스타일은?",
        "options": [
          {
            "text": "분위기 내려고 먼저 계산할 때가 많다",
            "value": "flex"
          },
          {
            "text": "더치페이로 깔끔하게 나눈다",
            "value": "saver"
          },
          {
            "text": "그날 기분 따라 쓰는 돈이 달라진다",
            "value": "impulse"
          },
          {
            "text": "미리 예상 금액을 생각해두고 간다",
            "value": "planner"
          }
        ]
      },
      {
        "text": "통장 잔액을 확인할 때 드는 생각은?",
        "options": [
          {
            "text": "숫자보다 지금의 행복이 중요하다",
            "value": "flex"
          },
          {
            "text": "꾸준히 늘어나는 걸 보면 뿌듯하다",
            "value": "saver"
          },
          {
            "text": "확인하기 전까지는 잘 모른다",
            "value": "impulse"
          },
          {
            "text": "예산대로 쓰고 있는지 바로 체크된다",
            "value": "planner"
          }
        ]
      },
      {
        "text": "큰맘 먹고 사고 싶은 물건이 생기면?",
        "options": [
          {
            "text": "고민 없이 바로 구매한다",
            "value": "flex"
          },
          {
            "text": "더 싸게 살 방법부터 찾아본다",
            "value": "saver"
          },
          {
            "text": "사고 나서 고민하는 편이다",
            "value": "impulse"
          },
          {
            "text": "한 달 예산에 맞춰 살지 결정한다",
            "value": "planner"
          }
        ]
      },
      {
        "text": "세일 기간(블랙프라이데이 등)이 되면?",
        "options": [
          {
            "text": "평소 사고 싶던 것들을 몰아서 산다",
            "value": "flex"
          },
          {
            "text": "꼭 필요한 것만 알뜨하게 골라 산다",
            "value": "saver"
          },
          {
            "text": "분위기에 휩쓸려 이것저것 담는다",
            "value": "impulse"
          },
          {
            "text": "미리 리스트를 만들어서 그대로만 산다",
            "value": "planner"
          }
        ]
      },
      {
        "text": "가계부(소비 기록)에 대한 생각은?",
        "options": [
          {
            "text": "쓰는 것 자체가 스트레스라 안 쓴다",
            "value": "flex"
          },
          {
            "text": "매달 꼼꼼히 기록하고 분석한다",
            "value": "saver"
          },
          {
            "text": "쓰려고 마음먹지만 며칠 못 간다",
            "value": "impulse"
          },
          {
            "text": "앱으로 자동 정리해서 늘 확인한다",
            "value": "planner"
          }
        ]
      },
      {
        "text": "돈을 쓰는 궁극적인 목적은?",
        "options": [
          {
            "text": "지금 이 순간의 만족과 행복",
            "value": "flex"
          },
          {
            "text": "미래를 위한 안정감",
            "value": "saver"
          },
          {
            "text": "그 순간의 기분과 즐거움",
            "value": "impulse"
          },
          {
            "text": "효율적이고 계획적인 삶",
            "value": "planner"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금을 즐기는 소비러",
        "emoji": "💳",
        "desc": "당신은 돈을 쓸 때 현재의 만족과 행복을 가장 중요하게 여기는 사람이에요. 망설임 없이 원하는 걸 선택하는 과감함 덕분에 주변에서 '통 크다'는 말을 자주 듣죠. 다만 가끔은 한 달에 한 번만이라도 통장 잔액을 체크하는 습관을 들이면 지금의 즐거움을 더 오래 지킬 수 있을 거예요."
      },
      "saver": {
        "title": "알짠형 – 모으는 재미를 아는 사람",
        "emoji": "🐷",
        "desc": "당신은 작은 돈도 허투루 쓰지 않고 꾸준히 모으는 데서 안정감을 느끼는 사람이에요. 할인과 적립을 꼼꼼히 챙기는 습관 덕분에 미래를 위한 든든한 자산이 차곡차곡 쌓이고 있죠. 가끔은 그동안 아낀 돈으로 나에게 작은 선물을 해주는 것도 좋은 균형이 될 거예요."
      },
      "impulse": {
        "title": "홀린형 – 마음 가는 대로 쓰는 사람",
        "emoji": "🛍️",
        "desc": "당신은 그 순간의 기분과 설렘을 따라 자연스럽게 소비하는 사람이에요. 계획에 얽매이지 않는 자유로움 덕분에 삶이 즉흥적이고 다채롭게 느껴지죠. 다만 카드값이 몰리는 게 부담스럽다면, 결제 전 10분만 장바구니에 담아두는 습관을 들여보세요."
      },
      "planner": {
        "title": "계획형 – 예산 안에서 움직이는 사람",
        "emoji": "📊",
        "desc": "당신은 정해둔 예산 안에서 소비를 조율하는 데 능숙한 사람이에요. 체계적인 관리 덕분에 돈 때문에 불안해지는 순간이 적고, 미래 계획도 안정적으로 그려나갈 수 있죠. 가끔은 계획에 없던 작은 사치도 스스로에게 허락해보는 여유를 가져보세요."
      }
    },
    "intro": "돈을 쓰는 방식에는 그 사람의 성격과 가치관이 고스란히 담겨 있어요. 8가지 질문으로 나는 어떤 소비 유형에 가까운지 확인해보세요.",
    "insight": "소비 습관은 타고난 성격이기도 하지만 자라온 환경과 경험에 따라 달라지기도 해요. 내 유형을 알았다면 극단으로 치우치지 않도록, 다른 유형의 장점을 한 가지씩 빌려와보는 것도 균형을 잡는 좋은 방법이에요."
  },
  {
    "id": "comfort",
    "tag": "위로",
    "title": "나의 위로 스타일 테스트",
    "emoji": "🤗",
    "tagline": "소중한 사람이 힘들어할 때, 나는 어떤 방식으로 곁을 지켜줄까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구가 힘든 일이 있다고 털어놓으면 나는?",
        "options": [
          {
            "text": "일단 다 듣고 \"많이 힘들었겠다\"고 공감해준다",
            "value": "empathy"
          },
          {
            "text": "원인을 물어보고 해결 방법을 같이 찾는다",
            "value": "solution"
          },
          {
            "text": "말보다 먼저 맛있는 걸 사들고 찾아간다",
            "value": "action"
          },
          {
            "text": "할 수 있다고, 잘 이겨낼 거라고 힘을 준다",
            "value": "cheer"
          }
        ]
      },
      {
        "text": "연인이 회사에서 스트레스받은 하루를 이야기하면?",
        "options": [
          {
            "text": "그 감정에 같이 몰입해서 맞장구쳐준다",
            "value": "empathy"
          },
          {
            "text": "어떻게 하면 나아질지 조언을 건넨다",
            "value": "solution"
          },
          {
            "text": "말없이 안아주거나 손을 잡아준다",
            "value": "action"
          },
          {
            "text": "오늘 하루도 정말 잘 버텼다고 칭찬한다",
            "value": "cheer"
          }
        ]
      },
      {
        "text": "SNS에 친구가 힘든 티를 살짝 냈을 때 나는?",
        "options": [
          {
            "text": "댓글이나 DM으로 마음이 어땠는지 물어본다",
            "value": "empathy"
          },
          {
            "text": "혹시 도움이 될 만한 정보를 찾아 보내준다",
            "value": "solution"
          },
          {
            "text": "직접 만나서 얘기하자고 약속을 잡는다",
            "value": "action"
          },
          {
            "text": "응원하는 이모티콘과 메시지를 바로 남긴다",
            "value": "cheer"
          }
        ]
      },
      {
        "text": "가족이 큰 결정 앞에서 불안해할 때 나는?",
        "options": [
          {
            "text": "불안한 마음 자체를 먼저 인정해준다",
            "value": "empathy"
          },
          {
            "text": "장단점을 같이 정리하며 길을 찾아준다",
            "value": "solution"
          },
          {
            "text": "필요한 자료나 사람을 직접 알아봐준다",
            "value": "action"
          },
          {
            "text": "어떤 선택을 해도 괜찮다고 믿어준다",
            "value": "cheer"
          }
        ]
      },
      {
        "text": "내가 위로를 잘했다고 느낄 때는?",
        "options": [
          {
            "text": "상대가 \"내 마음을 알아주는구나\" 할 때",
            "value": "empathy"
          },
          {
            "text": "상대의 문제가 실제로 해결됐을 때",
            "value": "solution"
          },
          {
            "text": "상대가 내 행동에 뭉클해할 때",
            "value": "action"
          },
          {
            "text": "상대 얼굴에 다시 웃음이 돌아왔을 때",
            "value": "cheer"
          }
        ]
      },
      {
        "text": "상대가 울면서 힘들다고 할 때 나의 첫 반응은?",
        "options": [
          {
            "text": "말없이 옆에서 같이 있어준다",
            "value": "empathy"
          },
          {
            "text": "진정시키고 상황부터 정리해본다",
            "value": "solution"
          },
          {
            "text": "휴지나 물을 챙겨주는 등 바로 움직인다",
            "value": "action"
          },
          {
            "text": "괜찮다고, 다 잘될 거라고 다독인다",
            "value": "cheer"
          }
        ]
      },
      {
        "text": "위로할 때 가장 자신 있는 나의 무기는?",
        "options": [
          {
            "text": "공감 가득한 경청",
            "value": "empathy"
          },
          {
            "text": "현실적인 조언과 정보",
            "value": "solution"
          },
          {
            "text": "말보다 빠른 실질적 도움",
            "value": "action"
          },
          {
            "text": "진심 담긴 격려의 말",
            "value": "cheer"
          }
        ]
      },
      {
        "text": "반대로 내가 힘들 때 가장 바라는 위로는?",
        "options": [
          {
            "text": "그냥 내 얘기를 들어주는 것",
            "value": "empathy"
          },
          {
            "text": "이 상황을 풀어갈 방법을 같이 고민해주는 것",
            "value": "solution"
          },
          {
            "text": "말없이 챙겨주는 작은 행동",
            "value": "action"
          },
          {
            "text": "잘하고 있다는 믿음과 격려",
            "value": "cheer"
          }
        ]
      }
    ],
    "categories": {
      "empathy": {
        "title": "공감형 – 마음을 먼저 알아주는 위로",
        "emoji": "🫂",
        "desc": "당신은 해결책보다 먼저 상대의 감정을 알아주는 사람이에요. '그랬구나', '힘들었겠다' 한마디로 상대를 가장 편안하게 만들어주는 재주가 있죠. 다만 가끔은 상대가 실질적인 조언을 원할 때도 있으니, 필요하면 '어떻게 해주면 좋을까' 한 번씩 물어봐도 좋아요."
      },
      "solution": {
        "title": "솔루션형 – 해결책을 찾아주는 위로",
        "emoji": "🧭",
        "desc": "당신은 상대의 문제를 함께 정리하고 풀어가는 데 강한 사람이에요. 현실적인 조언 덕분에 상대는 막막했던 상황에서 실마리를 얻곤 하죠. 다만 지금 당장은 해결책보다 그냥 들어주는 게 필요한 순간도 있으니, 조언에 앞서 먼저 충분히 들어주는 여유를 가져보세요."
      },
      "action": {
        "title": "행동형 – 말보다 손이 먼저 가는 위로",
        "emoji": "🤲",
        "desc": "당신은 긴 말보다 따뜻한 행동으로 마음을 전하는 사람이에요. 먹을 것을 챙기거나 곁에서 움직여주는 모습에 상대는 큰 든든함을 느끼죠. 가끔은 '지금 네 마음이 어때'라고 말로 한 번 더 물어봐주면 그 진심이 더 또렷하게 전해질 거예요."
      },
      "cheer": {
        "title": "응원형 – 힘을 북돋아주는 위로",
        "emoji": "📣",
        "desc": "당신은 긍정적인 말 한마디로 상대의 기운을 끌어올려주는 사람이에요. 따뜻한 격려 덕분에 상대는 다시 일어설 힘을 얻곤 하죠. 다만 지금 그 사람에게 필요한 게 희망보다 공감일 때도 있으니, 위로 전에 먼저 충분히 감정을 들어주는 것도 잊지 마세요."
      }
    },
    "intro": "누군가 힘들어할 때, 사람마다 곁을 지키는 방식은 다 달라요. 위로 스타일 테스트는 8가지 상황으로 나만의 위로 방식을 비춰봐요.",
    "insight": "내 위로 스타일을 알면 상대에게 필요한 위로가 무엇인지도 더 잘 보여요. 공감형은 들어주는 것만으로 충분할 때가 많고, 솔루션형은 상대가 조언을 원하는지 먼저 확인하면 좋아요. 행동형과 응원형도 가끔은 말이나 행동을 더해보면 위로의 온도가 한층 깊어질 거예요."
  },
  {
    "id": "moneytype-3",
    "tag": "머니심리",
    "title": "나의 소비 유형 테스트",
    "emoji": "💸",
    "tagline": "나는 돈 앞에서 어떤 선택을 하는 사람일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구가 갑자기 여행을 제안하면?",
        "options": [
          {
            "text": "통장 걱정 없이 바로 간다고 한다",
            "value": "flex"
          },
          {
            "text": "가격 비교해보고 저렴한 시즌에 간다",
            "value": "smart"
          },
          {
            "text": "일단 결제부터 하고 나중에 걱정한다",
            "value": "holic"
          },
          {
            "text": "일정과 예산을 꼼꼼히 계획한 뒤 결정한다",
            "value": "careful"
          }
        ]
      },
      {
        "text": "쇼핑몰 장바구니에 물건을 담아두면?",
        "options": [
          {
            "text": "마음에 들면 바로 결제한다",
            "value": "flex"
          },
          {
            "text": "할인 쿠폰이나 적립 혜택이 뜰 때까지 기다린다",
            "value": "smart"
          },
          {
            "text": "담아둔 걸 잊고 또 새로운 걸 담는다",
            "value": "holic"
          },
          {
            "text": "며칠 고민하다 정말 필요한지 다시 따져본다",
            "value": "careful"
          }
        ]
      },
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "갖고 싶었던 걸 바로 산다",
            "value": "flex"
          },
          {
            "text": "저축이나 투자로 먼저 떼어놓는다",
            "value": "smart"
          },
          {
            "text": "이것저것 결제하다 보면 금방 줄어든다",
            "value": "holic"
          },
          {
            "text": "이번 달 예산을 다시 짜본다",
            "value": "careful"
          }
        ]
      },
      {
        "text": "스트레스 받는 날엔?",
        "options": [
          {
            "text": "맛있는 걸 먹거나 선물을 사서 기분을 푼다",
            "value": "flex"
          },
          {
            "text": "할인하는 물건을 득템하며 스트레스를 푼다",
            "value": "smart"
          },
          {
            "text": "온라인 쇼핑을 하며 결제 버튼을 누른다",
            "value": "holic"
          },
          {
            "text": "쇼핑보다는 다른 방법으로 기분을 전환한다",
            "value": "careful"
          }
        ]
      },
      {
        "text": "지출 내역을 확인할 때 나는?",
        "options": [
          {
            "text": "얼마 썼는지 대충만 안다",
            "value": "flex"
          },
          {
            "text": "가계부를 꼬박꼬박 기록한다",
            "value": "smart"
          },
          {
            "text": "확인하면 생각보다 많아서 놀랄 때가 많다",
            "value": "holic"
          },
          {
            "text": "매번 꼼꼼히 비교하며 확인한다",
            "value": "careful"
          }
        ]
      },
      {
        "text": "대형 세일 기간이 되면?",
        "options": [
          {
            "text": "평소 사고 싶던 비싼 걸 지른다",
            "value": "flex"
          },
          {
            "text": "필요한 생필품을 미리 쟁여둔다",
            "value": "smart"
          },
          {
            "text": "안 사도 될 것까지 이것저것 담는다",
            "value": "holic"
          },
          {
            "text": "꼭 필요한 목록만 정해서 산다",
            "value": "careful"
          }
        ]
      },
      {
        "text": "새로운 전자기기나 옷이 나오면?",
        "options": [
          {
            "text": "남들보다 먼저 써보고 싶어서 산다",
            "value": "flex"
          },
          {
            "text": "중고나 리퍼로 알아본다",
            "value": "smart"
          },
          {
            "text": "큰 고민 없이 바로 주문한다",
            "value": "holic"
          },
          {
            "text": "리뷰와 비교를 충분히 보고 결정한다",
            "value": "careful"
          }
        ]
      },
      {
        "text": "돈에 대한 나의 가치관은?",
        "options": [
          {
            "text": "쓸 때 쓰고 즐기는 게 중요하다",
            "value": "flex"
          },
          {
            "text": "효율적으로 모으고 불리는 게 중요하다",
            "value": "smart"
          },
          {
            "text": "쓰는 걸 참기가 어렵다",
            "value": "holic"
          },
          {
            "text": "계획 없이 쓰는 게 불안하다",
            "value": "careful"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스 소비형 – 오늘을 즐기는 사람",
        "emoji": "🛍️",
        "desc": "오늘의 행복을 위해 아낌없이 쓰는 사람이에요. 돈을 쓰는 순간의 만족감을 소중히 여기고, 그만큼 주변 사람들에게도 베풀 줄 아는 통이 큰 편이에요. 다만 그 즐거움 중 일부는 미래의 나를 위해 떼어두는 습관도 함께 가져가 보세요."
      },
      "smart": {
        "title": "알짜 소비형 – 똑똑하게 모으는 사람",
        "emoji": "💰",
        "desc": "쓸 땐 쓰고 아낄 땐 확실히 아끼는 사람이에요. 가격을 비교하고 혜택을 챙기는 습관이 몸에 배어 있어서 같은 돈으로도 더 많은 걸 누릴 줄 알아요. 가끔은 혜택을 따지는 데 드는 시간과 에너지도 아껴, 소중한 사람과의 시간에 더 써보세요."
      },
      "holic": {
        "title": "쇼핑 홀릭형 – 결제가 곧 기분전환",
        "emoji": "🛒",
        "desc": "기분이 좋을 때도, 힘들 때도 쇼핑으로 마음을 달래는 사람이에요. 새로운 걸 손에 넣는 순간의 짜릿함을 잘 알지만, 그만큼 통장을 열어볼 때 마음이 복잡해질 때도 있을 거예요. 결제 버튼을 누르기 전 하루만 장바구니에 담아두는 습관을 만들어보세요."
      },
      "careful": {
        "title": "신중 소비형 – 돌다리도 두드리는 사람",
        "emoji": "🧮",
        "desc": "충동적인 소비보다 확신이 있는 소비를 택하는 사람이에요. 꼼꼼히 비교하고 따지는 신중함 덕분에 후회할 지출이 적은 편이지만, 그만큼 결정을 내리는 데 시간과 고민이 많이 드는 것도 사실이에요. 가끔은 작은 지출 정도는 고민 없이 결정해보는 것도 괜찮아요."
      }
    },
    "intro": "통장은 거짓말을 하지 않아요. 평소 소비 습관으로 숨어있던 나의 돈 쓰는 성향을 8가지 질문으로 확인해보세요.",
    "insight": "소비 유형은 수입이나 상황에 따라 자연스럽게 달라지기도 해요. 지금 유형을 '절약해야 하는 이유'나 '펑펑 써도 되는 이유'로 삼기보다, 나의 소비 패턴을 돌아보는 계기로 삼아보세요."
  },
  {
    "id": "travelstyle-5",
    "tag": "여행",
    "title": "나의 여행 스타일 테스트",
    "emoji": "✈️",
    "tagline": "여행지에서야 비로소 드러나는 나의 진짜 성향은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행을 가기로 정했다면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "엑셀로 일정표부터 짠다",
            "value": "planner"
          },
          {
            "text": "일단 비행기표만 지르고 본다",
            "value": "spontaneous"
          },
          {
            "text": "숙소 수영장이나 전망부터 알아본다",
            "value": "relax"
          },
          {
            "text": "액티비티나 투어 상품부터 검색한다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 가방을 쌀 때 나는?",
        "options": [
          {
            "text": "준비물 체크리스트를 만들어 하나씩 확인한다",
            "value": "planner"
          },
          {
            "text": "떠나기 직전에 생각나는 대로 챙긴다",
            "value": "spontaneous"
          },
          {
            "text": "편한 옷과 책 한 권이면 충분하다",
            "value": "relax"
          },
          {
            "text": "운동화와 상비약부터 챙긴다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행지에서 하루 일정은 보통?",
        "options": [
          {
            "text": "시간대별로 동선까지 짜여 있다",
            "value": "planner"
          },
          {
            "text": "그날 기분 따라 발길 닿는 대로 정한다",
            "value": "spontaneous"
          },
          {
            "text": "느긋하게 늦잠 자고 천천히 움직인다",
            "value": "relax"
          },
          {
            "text": "새로운 체험이나 액티비티로 꽉 채운다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "맛집을 찾는 방식은?",
        "options": [
          {
            "text": "미리 리스트를 뽑아 동선에 맞춰 간다",
            "value": "planner"
          },
          {
            "text": "걷다가 눈에 들어오는 곳에 바로 들어간다",
            "value": "spontaneous"
          },
          {
            "text": "숙소 근처 조용한 곳에서 느긋하게 먹는다",
            "value": "relax"
          },
          {
            "text": "현지인만 안다는 특이한 곳을 찾아 나선다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 중 비행기 연착 같은 예상치 못한 일이 생기면?",
        "options": [
          {
            "text": "대체 계획까지 미리 세워둔 덕에 당황하지 않는다",
            "value": "planner"
          },
          {
            "text": "오히려 재밌는 해프닝이라 생각하고 즐긴다",
            "value": "spontaneous"
          },
          {
            "text": "스트레스받지 않으려 그냥 쉬면서 기다린다",
            "value": "relax"
          },
          {
            "text": "새로운 모험의 기회라 여기고 반긴다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 동행에게 가장 바라는 모습은?",
        "options": [
          {
            "text": "정해진 일정을 잘 따라와주는 사람",
            "value": "planner"
          },
          {
            "text": "즉흥적인 제안에도 흔쾌히 따라주는 사람",
            "value": "spontaneous"
          },
          {
            "text": "같이 느긋하게 쉴 수 있는 사람",
            "value": "relax"
          },
          {
            "text": "같이 모험을 즐길 수 있는 사람",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행 사진은 주로?",
        "options": [
          {
            "text": "미리 찜해둔 포토스팟에서 완벽하게 찍는다",
            "value": "planner"
          },
          {
            "text": "그 순간 느낌 가는 대로 찍는다",
            "value": "spontaneous"
          },
          {
            "text": "풍경과 분위기를 여유롭게 담는다",
            "value": "relax"
          },
          {
            "text": "액티비티나 모험하는 모습을 많이 찍는다",
            "value": "adventure"
          }
        ]
      },
      {
        "text": "여행에서 돌아온 후 가장 많이 남는 감정은?",
        "options": [
          {
            "text": "계획한 대로 다 해냈다는 만족감",
            "value": "planner"
          },
          {
            "text": "예상 못한 순간들이 가장 재밌었다는 기억",
            "value": "spontaneous"
          },
          {
            "text": "몸과 마음이 푹 쉬었다는 개운함",
            "value": "relax"
          },
          {
            "text": "새로운 걸 해냈다는 짜릿함",
            "value": "adventure"
          }
        ]
      }
    ],
    "categories": {
      "planner": {
        "title": "계획형 – 완벽한 동선의 여행자",
        "emoji": "🗺️",
        "desc": "여행이 시작되기도 전에 이미 머릿속에서 한 번 다녀온 사람이에요. 꼼꼼한 준비 덕분에 시간과 비용을 낭비하는 일이 적고, 동행들도 믿고 따라가게 되죠. 가끔은 계획에 없던 골목길로 한 번쯤 들어가 보는 여유도 가져보세요."
      },
      "spontaneous": {
        "title": "즉흥형 – 발길 닿는 대로 여행자",
        "emoji": "🎒",
        "desc": "정해진 틀보다 그 순간의 기분을 따라가는 사람이에요. 예상치 못한 선택이 종종 여행에서 가장 기억에 남는 순간을 만들어주죠. 다만 숙소나 교통처럼 꼭 필요한 부분만큼은 최소한으로 확인해두면 더 편안한 여행이 될 거예요."
      },
      "relax": {
        "title": "힐링형 – 쉼이 목적인 여행자",
        "emoji": "🏖️",
        "desc": "여행의 목적을 '쉼'에 두는 사람이에요. 빡빡한 일정보다 느긋한 하루를 택하는 덕분에 돌아올 때 몸과 마음이 가벼워지죠. 가끔은 낯선 골목을 한 번쯤 걸어보는 작은 모험도 여행에 또 다른 활력을 줄 수 있어요."
      },
      "adventure": {
        "title": "모험형 – 새로움을 찾는 여행자",
        "emoji": "🏔️",
        "desc": "익숙한 것보다 새로운 자극에 끌리는 사람이에요. 낯선 체험 앞에서도 망설임 없이 뛰어드는 용기가 여행을 더 특별하게 만들어주죠. 가끔은 아무 일정 없이 멍하니 쉬는 시간도 다음 모험을 위한 충전이 될 수 있어요."
      }
    },
    "intro": "여행지에서야 비로소 드러나는 내 진짜 성향이 있어요. 8가지 질문으로 내가 어떤 방식으로 여행을 즐기는 사람인지 확인해보세요.",
    "insight": "여행 스타일에는 정답이 없고, 동행과 스타일이 다르다고 해서 여행이 안 맞는 것도 아니에요. 서로 다른 유형이 만났다면 하루는 계획대로, 하루는 즉흥적으로 보내는 식으로 번갈아 맞춰가 보는 것도 좋은 방법이에요."
  },
  {
    "id": "nunchi-3",
    "tag": "사회성",
    "title": "나의 눈치력 테스트",
    "emoji": "👀",
    "tagline": "분위기와 상대 마음을 얼마나 잘 읽어내는 사람일까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "모임 중 갑자기 분위기가 싸해졌다면?",
        "options": [
          {
            "text": "바로 눈치채고 화제를 바꾼다",
            "value": 1
          },
          {
            "text": "조금 지나서야 알아차린다",
            "value": 2
          },
          {
            "text": "다른 사람이 말해줘야 안다",
            "value": 3
          },
          {
            "text": "전혀 느끼지 못한다",
            "value": 4
          }
        ]
      },
      {
        "text": "친구가 말을 하다가 갑자기 조용해지면?",
        "options": [
          {
            "text": "무슨 말을 하려다 멈췄는지 바로 캐치한다",
            "value": 1
          },
          {
            "text": "뭔가 있나 싶어 살짝 물어본다",
            "value": 2
          },
          {
            "text": "별생각 없이 그냥 넘어간다",
            "value": 3
          },
          {
            "text": "조용해진 것도 눈치채지 못한다",
            "value": 4
          }
        ]
      },
      {
        "text": "모임에서 내 이야기가 길어지고 있다면?",
        "options": [
          {
            "text": "상대 표정 변화를 보고 바로 정리한다",
            "value": 1
          },
          {
            "text": "시간이 좀 지나면 알아챈다",
            "value": 2
          },
          {
            "text": "누가 말해줘야 깨닫는다",
            "value": 3
          },
          {
            "text": "길게 말한 줄도 모른다",
            "value": 4
          }
        ]
      },
      {
        "text": "선물을 고를 때 나는?",
        "options": [
          {
            "text": "그 사람이 흘리듯 말한 걸 기억해뒀다가 고른다",
            "value": 1
          },
          {
            "text": "평소 취향을 어느 정도 고려해서 고른다",
            "value": 2
          },
          {
            "text": "그냥 무난한 걸로 고른다",
            "value": 3
          },
          {
            "text": "뭘 좋아하는지 전혀 모르겠다",
            "value": 4
          }
        ]
      },
      {
        "text": "상대가 괜찮다고 말하지만 표정이 안 좋다면?",
        "options": [
          {
            "text": "진짜 괜찮은 게 아니라는 걸 바로 알아챈다",
            "value": 1
          },
          {
            "text": "대충 느낌은 오지만 확신은 없다",
            "value": 2
          },
          {
            "text": "말한 대로 믿는 편이다",
            "value": 3
          },
          {
            "text": "전혀 눈치채지 못한다",
            "value": 4
          }
        ]
      },
      {
        "text": "단체 대화방에서 내가 보낸 말에 반응이 없으면?",
        "options": [
          {
            "text": "분위기를 읽고 다음 말을 조절한다",
            "value": 1
          },
          {
            "text": "조금 신경 쓰이지만 넘어간다",
            "value": 2
          },
          {
            "text": "별생각 없이 계속 말한다",
            "value": 3
          },
          {
            "text": "반응이 없었다는 것도 모른다",
            "value": 4
          }
        ]
      },
      {
        "text": "상사나 선배가 평소와 다르게 말이 없다면?",
        "options": [
          {
            "text": "무슨 일 있는지 바로 감지한다",
            "value": 1
          },
          {
            "text": "뭔가 다르다는 느낌은 받는다",
            "value": 2
          },
          {
            "text": "별다를 거 없다고 생각한다",
            "value": 3
          },
          {
            "text": "평소와 다른 걸 전혀 못 느낀다",
            "value": 4
          }
        ]
      },
      {
        "text": "약속 중 상대가 피곤해 보이면?",
        "options": [
          {
            "text": "먼저 알아채고 일정을 조정한다",
            "value": 1
          },
          {
            "text": "물어보면 그제야 눈치는 챈다",
            "value": 2
          },
          {
            "text": "말해줘야 안다",
            "value": 3
          },
          {
            "text": "끝까지 모른다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "눈치 만렙 – 분위기를 읽는 센서형",
        "emoji": "👀",
        "desc": "작은 표정 변화나 말투의 틈새까지 금방 캐치하는 사람이에요. 덕분에 모임에서 분위기를 부드럽게 풀어주는 역할을 자주 맡게 되죠. 다만 남의 기분까지 신경 쓰다 보면 정작 내 기분은 놓치기 쉬우니, 가끔은 내 감정부터 먼저 살펴봐주세요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "센스 있는 관찰자형",
        "emoji": "🔎",
        "desc": "필요한 순간에는 정확하게 분위기를 읽어내는 균형 잡힌 사람이에요. 매번 눈치를 보진 않아도 중요한 신호는 놓치지 않아서 주변에서 센스 있다는 말을 듣곤 해요. 조금 더 여유를 가지고 디테일을 챙기면 지금의 감각이 한층 빛날 거예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "무던하고 편안한 마이웨이형",
        "emoji": "😌",
        "desc": "작은 신호에 일일이 흔들리지 않고 자기 리듬을 지키는 사람이에요. 그 덕분에 사람들과 있을 때 편안한 분위기를 만들어주지만, 가끔은 상대의 작은 변화를 놓쳐 서운하게 할 수도 있어요. 대화 중 상대 표정을 한 번 더 살피는 습관을 들여보세요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "순수한 자유영혼형",
        "emoji": "🌤️",
        "desc": "주변 시선에 휘둘리지 않고 자기만의 세계에 집중하는 사람이에요. 눈치 보지 않는 당당함이 매력이지만, 상대는 가끔 내 마음을 모르는 건가 싶어 답답할 수 있어요. 대화할 때 상대의 말투나 표정을 한 박자 더 살펴보는 연습을 해보면 관계가 한층 편해질 거예요."
      }
    ],
    "intro": "눈치 있다는 말, 괜히 듣는 게 아니에요. 분위기와 사람 마음을 얼마나 잘 읽어내는지 8가지 질문으로 점검해보세요.",
    "insight": "눈치는 타고나는 감각이라기보다 관찰하고 경험하면서 길러지는 습관에 가까워요. 점수가 낮게 나왔다고 속상해하지 말고, 오늘부터 대화할 때 상대의 표정을 한 번 더 바라보는 것부터 시작해보세요."
  },
  {
    "id": "feedback",
    "tag": "소통심리",
    "title": "나의 피드백 수용 스타일 테스트",
    "emoji": "🪞",
    "tagline": "칭찬이든 지적이든, 나는 피드백을 어떻게 받아들일까?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "상사나 선배에게 피드백을 받으면 나는?",
        "options": [
          {
            "text": "일단 내 입장을 설명하고 싶어진다",
            "value": "shield"
          },
          {
            "text": "그 말이 계속 머릿속에 남는다",
            "value": "absorb"
          },
          {
            "text": "일단 듣고 나중에 차분히 생각해본다",
            "value": "balance"
          },
          {
            "text": "바로 메모하고 어떻게 적용할지 고민한다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "친구가 내 단점을 지적하면?",
        "options": [
          {
            "text": "순간 서운하고 반박하고 싶다",
            "value": "shield"
          },
          {
            "text": "그날 하루 종일 그 말이 떠오른다",
            "value": "absorb"
          },
          {
            "text": "맞는 말이면 인정하고 넘어간다",
            "value": "balance"
          },
          {
            "text": "고쳐볼 점이 생겨서 오히려 고맙다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "내가 한 일에 안 좋은 평가를 받으면?",
        "options": [
          {
            "text": "평가 기준 자체가 이상하다고 생각한다",
            "value": "shield"
          },
          {
            "text": "내 능력 전체가 부족한 것처럼 느껴진다",
            "value": "absorb"
          },
          {
            "text": "이번 결과만 아쉬운 거라고 선을 긋는다",
            "value": "balance"
          },
          {
            "text": "다음엔 뭘 다르게 할지 바로 떠올린다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "피드백을 받기 전, 나의 마음 상태는?",
        "options": [
          {
            "text": "방어할 준비를 하게 된다",
            "value": "shield"
          },
          {
            "text": "미리부터 긴장되고 불안하다",
            "value": "absorb"
          },
          {
            "text": "그냥 어떤 말이 나올지 궁금하다",
            "value": "balance"
          },
          {
            "text": "뭘 배울 수 있을지 기대된다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "칭찬과 지적을 동시에 들으면 기억에 남는 건?",
        "options": [
          {
            "text": "지적한 부분에 대한 반박 포인트",
            "value": "shield"
          },
          {
            "text": "지적받은 한마디만 계속 맴돈다",
            "value": "absorb"
          },
          {
            "text": "둘 다 적당히 기억하고 넘어간다",
            "value": "balance"
          },
          {
            "text": "칭찬은 힘이 되고 지적은 다음 목표가 된다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "피드백을 준 사람에 대한 내 반응은?",
        "options": [
          {
            "text": "왜 저렇게까지 말하나 싶다",
            "value": "shield"
          },
          {
            "text": "혹시 나를 싫어하나 싶어 신경 쓰인다",
            "value": "absorb"
          },
          {
            "text": "고마운 마음과 아쉬운 마음이 같이 든다",
            "value": "balance"
          },
          {
            "text": "솔직하게 말해준 것에 고마움을 느낀다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "같은 피드백을 두 번째 들을 때 나는?",
        "options": [
          {
            "text": "왜 또 같은 말을 하나 싶어 짜증이 난다",
            "value": "shield"
          },
          {
            "text": "역시 내가 그 정도인가 자책한다",
            "value": "absorb"
          },
          {
            "text": "고쳐지지 않은 부분을 다시 점검한다",
            "value": "balance"
          },
          {
            "text": "이번엔 꼭 바꿔보자고 결심한다",
            "value": "growth"
          }
        ]
      },
      {
        "text": "나에게 피드백이란?",
        "options": [
          {
            "text": "가능하면 피하고 싶은 순간",
            "value": "shield"
          },
          {
            "text": "마음에 오래 남는 무거운 말",
            "value": "absorb"
          },
          {
            "text": "필요하지만 가끔은 버거운 과정",
            "value": "balance"
          },
          {
            "text": "더 나아지기 위한 좋은 재료",
            "value": "growth"
          }
        ]
      }
    ],
    "categories": {
      "shield": {
        "title": "방어형 – 일단 막아보기",
        "emoji": "🛡️",
        "desc": "내 생각과 노력을 지키고 싶은 마음이 강한 사람이에요. 자신의 기준이 분명해서 쉽게 흔들리지 않지만, 방어가 먼저 올라오면 정말 도움이 되는 말까지 흘려듣게 될 수 있어요. 일단 끝까지 들어본 뒤에 내 생각을 말해도 늦지 않다는 걸 기억해보세요."
      },
      "absorb": {
        "title": "흡수형 – 마음에 콕 박히는 한마디",
        "emoji": "💭",
        "desc": "피드백을 진지하게 받아들이는 섬세한 사람이에요. 한마디도 가볍게 넘기지 않고 깊이 새기는 만큼 성장의 속도도 빠르지만, 그 말에 자신의 가치 전체를 걸지는 않았으면 해요. 피드백은 나의 '지금'에 대한 의견일 뿐, '나 전체'에 대한 평가가 아니라는 걸 떠올려보세요."
      },
      "balance": {
        "title": "균형형 – 담아두되 흔들리지 않기",
        "emoji": "🪴",
        "desc": "피드백과 감정을 적당히 떼어놓고 바라보는 안정적인 사람이에요. 받아들일 건 받아들이고 넘길 건 넘기는 균형감이 큰 장점이에요. 가끔은 그 균형 뒤에 숨어 있는 솔직한 감정도 한 번씩 들여다봐 주세요."
      },
      "growth": {
        "title": "성장형 – 피드백은 선물",
        "emoji": "🚀",
        "desc": "피드백을 성장의 재료로 받아들이는 적극적인 사람이에요. 배우려는 자세가 뚜렷해서 빠르게 발전하지만, 모든 평가에 일일이 반응하다 보면 지칠 수 있어요. 가끔은 스스로의 기준으로도 충분하다는 걸 믿어보세요."
      }
    },
    "intro": "누군가의 한마디에 마음이 복잡해질 때가 있죠. 8가지 질문으로 내가 피드백을 받아들이는 진짜 방식을 확인해보세요.",
    "insight": "피드백을 받아들이는 방식에 정답은 없어요. 다만 내 스타일을 알고 있으면 같은 말도 덜 상처받고, 더 잘 활용할 수 있어요."
  },
  {
    "id": "spending-11",
    "tag": "소비습관",
    "title": "나의 소비 습관 유형 테스트",
    "emoji": "💸",
    "tagline": "돈을 쓸 때 진짜 나의 소비 스타일은 어떤 유형일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 드는 생각은?",
        "options": [
          {
            "text": "뭐부터 사지?",
            "value": "flex"
          },
          {
            "text": "얼마나 모을 수 있을까",
            "value": "saver"
          },
          {
            "text": "이번 달 예산을 다시 짜본다",
            "value": "planner"
          },
          {
            "text": "고생한 나에게 선물 하나",
            "value": "heal"
          }
        ]
      },
      {
        "text": "쇼핑할 때 결제 전 가장 많이 하는 행동은?",
        "options": [
          {
            "text": "일단 담고 결제한다",
            "value": "flex"
          },
          {
            "text": "더 싼 곳 있는지 찾아본다",
            "value": "saver"
          },
          {
            "text": "예산 안에 들어오는지 계산한다",
            "value": "planner"
          },
          {
            "text": "'오늘 힘들었으니까' 하며 합리화한다",
            "value": "heal"
          }
        ]
      },
      {
        "text": "친구가 비싼 물건을 샀다고 자랑하면?",
        "options": [
          {
            "text": "나도 하나 지르고 싶어진다",
            "value": "flex"
          },
          {
            "text": "그 돈이면 뭘 아낄 수 있을지 생각한다",
            "value": "saver"
          },
          {
            "text": "나한테 꼭 필요한 건지부터 따져본다",
            "value": "planner"
          },
          {
            "text": "부럽지만 내 소비는 내 방식대로 한다",
            "value": "heal"
          }
        ]
      },
      {
        "text": "스트레스 받는 날엔?",
        "options": [
          {
            "text": "기분 전환으로 바로 지갑을 연다",
            "value": "flex"
          },
          {
            "text": "돈 쓰는 것조차 부담스러워 참는다",
            "value": "saver"
          },
          {
            "text": "미리 정해둔 '소확행 예산'만큼만 쓴다",
            "value": "planner"
          },
          {
            "text": "맛있는 것이나 예쁜 것으로 나를 달랜다",
            "value": "heal"
          }
        ]
      },
      {
        "text": "세일 기간에 나는?",
        "options": [
          {
            "text": "안 사도 될 것까지 산다",
            "value": "flex"
          },
          {
            "text": "꼭 필요했던 것만 득템한다",
            "value": "saver"
          },
          {
            "text": "미리 찜해둔 리스트대로만 산다",
            "value": "planner"
          },
          {
            "text": "기분 좋아지는 물건 위주로 산다",
            "value": "heal"
          }
        ]
      },
      {
        "text": "가계부(소비 기록)에 대한 내 태도는?",
        "options": [
          {
            "text": "거의 안 쓴다, 귀찮다",
            "value": "flex"
          },
          {
            "text": "한 푼까지 꼼꼼히 기록한다",
            "value": "saver"
          },
          {
            "text": "카테고리별로 예산 대비 점검한다",
            "value": "planner"
          },
          {
            "text": "쓰다 말다 하지만 기분 좋았던 소비는 기억한다",
            "value": "heal"
          }
        ]
      },
      {
        "text": "예상치 못한 큰돈이 생기면?",
        "options": [
          {
            "text": "바로 갖고 싶던 걸 산다",
            "value": "flex"
          },
          {
            "text": "거의 다 저축한다",
            "value": "saver"
          },
          {
            "text": "일부는 저축, 일부는 계획된 곳에 쓴다",
            "value": "planner"
          },
          {
            "text": "나를 위한 특별한 경험에 쓴다",
            "value": "heal"
          }
        ]
      },
      {
        "text": "주변에서 내 소비 습관을 보고 자주 하는 말은?",
        "options": [
          {
            "text": "'너 또 샀어?'",
            "value": "flex"
          },
          {
            "text": "'그렇게까지 아껴?'",
            "value": "saver"
          },
          {
            "text": "'너 진짜 계획적이다'",
            "value": "planner"
          },
          {
            "text": "'너한텐 그게 힐링이구나'",
            "value": "heal"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금을 사는 소비파",
        "emoji": "🛍️",
        "desc": "지금 이 순간의 만족을 가장 소중히 여기는 사람이에요. 갖고 싶은 게 생기면 미루지 않고 바로 행동하는 추진력 덕분에 하고 싶은 걸 하며 사는 쪽에 가까워요. 한 달에 한 번쯔음 통장을 들여다보는 습관을 들이면 지금의 즐거움을 더 오래 지킬 수 있어요."
      },
      "saver": {
        "title": "짠테크형 – 알짜 절약파",
        "emoji": "🐷",
        "desc": "작은 돈도 허투루 쓰지 않는 사람이에요. 꼼꼼하게 비교하고 아끼는 습관 덕분에 또래보다 안정적인 통장을 갖고 있을 가능성이 커요. 가끔은 '이 정도는 나를 위해 써도 돼'라고 스스로에게 허락해주는 것도 필요해요."
      },
      "planner": {
        "title": "계획형 – 똑똑한 예산파",
        "emoji": "📊",
        "desc": "쓰기 전에 먼저 그림을 그리는 사람이에요. 예산 안에서 필요한 걸 챙기는 균형감 덕분에 돈 때문에 휘둘리는 일이 적어요. 계획에 없던 작은 즉흥 소비 하나쯔음은 삶에 활력을 더해줄 수 있어요."
      },
      "heal": {
        "title": "힐링형 – 마음을 채우는 소비파",
        "emoji": "🍰",
        "desc": "소비를 통해 지친 마음을 다독이는 사람이에요. 작은 선물로 스스로를 토닥이는 센스가 있어서 일상에 숨 쉴 틈을 잘 만들어요. 소비 말고도 나를 위로하는 다른 방법을 몇 가지 더 가지고 있으면 마음이 더 든든할 거예요."
      }
    },
    "intro": "월급날의 마음과 세일 기간의 손가락은 사람마다 다르게 움직여요. 8가지 질문으로 내가 돈과 어떤 관계를 맺고 있는지 가볍게 확인해보세요.",
    "insight": "소비 습관은 통장 잔고보다 지금의 마음 상태를 더 잘 보여주는 지표예요. 내 유형을 알았다면 그 습관이 유독 심해지는 순간이 언제인지 한 번 더 들여다보면, 돈과 더 편안한 관계를 맺을 수 있어요."
  },
  {
    "id": "lifevalues",
    "tag": "가치관",
    "title": "나의 인생 가치관 유형 테스트",
    "emoji": "🌱",
    "tagline": "내가 진짜 중요하게 여기는 건 뭘까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "주말에 가장 하고 싶은 일은?",
        "options": [
          {
            "text": "새로운 걸 배우거나 자기계발 하기",
            "value": "growth"
          },
          {
            "text": "소중한 사람들과 시간 보내기",
            "value": "relation"
          },
          {
            "text": "집에서 편안하게 루틴대로 쉬기",
            "value": "stable"
          },
          {
            "text": "계획 없이 마음 가는 대로 보내기",
            "value": "freedom"
          }
        ]
      },
      {
        "text": "직장이나 학교를 고를 때 가장 중요한 기준은?",
        "options": [
          {
            "text": "배울 게 많고 성장할 수 있는 곳",
            "value": "growth"
          },
          {
            "text": "함께하는 사람들이 좋은 곳",
            "value": "relation"
          },
          {
            "text": "안정적이고 오래 다닐 수 있는 곳",
            "value": "stable"
          },
          {
            "text": "자유롭게 일할 수 있는 곳",
            "value": "freedom"
          }
        ]
      },
      {
        "text": "10년 후 내 모습을 그려본다면?",
        "options": [
          {
            "text": "지금보다 훨씬 성장해 있는 모습",
            "value": "growth"
          },
          {
            "text": "곁에 좋은 사람들이 가득한 모습",
            "value": "relation"
          },
          {
            "text": "흔들림 없이 안정된 삶을 사는 모습",
            "value": "stable"
          },
          {
            "text": "어디서든 자유롭게 사는 모습",
            "value": "freedom"
          }
        ]
      },
      {
        "text": "큰돈이 생긴다면 가장 먼저 하고 싶은 일은?",
        "options": [
          {
            "text": "나에게 투자한다 (교육, 자기계발)",
            "value": "growth"
          },
          {
            "text": "가족이나 친구들과 나눈다",
            "value": "relation"
          },
          {
            "text": "저축하거나 안전한 곳에 넣어둔다",
            "value": "stable"
          },
          {
            "text": "여행이나 하고 싶었던 경험에 쓴다",
            "value": "freedom"
          }
        ]
      },
      {
        "text": "힘든 하루를 보냈을 때 나를 위로하는 방법은?",
        "options": [
          {
            "text": "오늘의 실패에서 배울 점을 찾는다",
            "value": "growth"
          },
          {
            "text": "가까운 사람에게 털어놓는다",
            "value": "relation"
          },
          {
            "text": "익숙한 공간에서 루틴대로 정리한다",
            "value": "stable"
          },
          {
            "text": "훌쩍 어디론가 떠나고 싶어진다",
            "value": "freedom"
          }
        ]
      },
      {
        "text": "새로운 선택의 갈림길에 섰을 때 가장 먼저 떠올리는 질문은?",
        "options": [
          {
            "text": "이 선택이 나를 더 발전시킬까?",
            "value": "growth"
          },
          {
            "text": "주변 사람들에게 좋은 영향일까?",
            "value": "relation"
          },
          {
            "text": "이게 더 안전하고 확실한 길일까?",
            "value": "stable"
          },
          {
            "text": "내가 진짜 하고 싶은 선택일까?",
            "value": "freedom"
          }
        ]
      },
      {
        "text": "친구들이 나를 설명할 때 자주 하는 말은?",
        "options": [
          {
            "text": "늘 뭔가 발전하려고 애쓰는 사람",
            "value": "growth"
          },
          {
            "text": "주변을 잘 챙기는 따뜻한 사람",
            "value": "relation"
          },
          {
            "text": "믿음직하고 흔들리지 않는 사람",
            "value": "stable"
          },
          {
            "text": "자기 마음대로 사는 자유로운 사람",
            "value": "freedom"
          }
        ]
      },
      {
        "text": "인생에서 가장 두려운 상황은?",
        "options": [
          {
            "text": "제자리에 머물러 있는 것",
            "value": "growth"
          },
          {
            "text": "소중한 사람을 잃는 것",
            "value": "relation"
          },
          {
            "text": "모든 게 갑자기 무너지는 것",
            "value": "stable"
          },
          {
            "text": "선택의 자유가 없어지는 것",
            "value": "freedom"
          }
        ]
      }
    ],
    "categories": {
      "growth": {
        "title": "성장형 – 더 나아지고 싶은 사람",
        "emoji": "🌿",
        "desc": "가만히 머무르는 것보다 한 걸음 더 나아가는 데서 에너지를 얻는 사람이에요. 배움과 발전이 있을 때 삶이 의미 있다고 느끼고, 그 추진력으로 많은 걸 이뤄내는 편이죠. 다만 늘 앞만 보다 보면 지금의 나를 돌보는 시간을 놓치기 쉬우니, 가끔은 멈춰서 지금까지 온 길을 돌아보는 여유도 가져보세요."
      },
      "relation": {
        "title": "관계형 – 사람이 먼저인 사람",
        "emoji": "🤝",
        "desc": "무엇을 이루든 결국 곁에 있는 사람들과 함께일 때 가장 큰 의미를 느끼는 사람이에요. 다른 사람의 마음을 세심하게 살피고 챙기는 능력 덕분에 주변에 좋은 관계가 많이 쌓이죠. 다만 상대를 먼저 생각하다 자신의 욕구를 뒤로 미루는 경우가 많으니, 가끔은 나를 위한 선택도 우선순위에 놓아보세요."
      },
      "stable": {
        "title": "안정형 – 단단한 기반을 중요시하는 사람",
        "emoji": "🏠",
        "desc": "예측 가능하고 흔들리지 않는 기반 위에서 안심하는 사람이에요. 신중하게 쌓아온 안정감 덕분에 위기 상황에서도 중심을 잘 잡는 편이죠. 다만 익숙함에 머무르다 보면 좋은 기회조차 망설이다 놓칠 수 있으니, 작은 변화는 과감하게 시도해보는 것도 좋아요."
      },
      "freedom": {
        "title": "자유형 – 내 마음대로 사는 사람",
        "emoji": "🕊️",
        "desc": "정해진 틀보다 내 마음이 가는 방향을 따라갈 때 가장 행복한 사람이에요. 틀에 얽매이지 않는 유연함 덕분에 남들이 못 보는 새로운 길을 잘 찾아내죠. 다만 자유를 지키려다 중요한 약속이나 책임을 흘려보낼 때가 있으니, 꼭 지켜야 할 것들에는 작은 울타리를 쳐두는 것도 도움이 될 거예요."
      }
    },
    "intro": "누군가는 성장을, 누군가는 관계를, 누군가는 안정을, 누군가는 자유를 최우선으로 두고 살아가요. 8가지 질문으로 내가 인생에서 가장 중요하게 여기는 가치가 무엇인지 확인해보세요.",
    "insight": "내가 어떤 가치를 우선하는지 알면, 흔들리는 선택의 순간에도 더 빠르고 후회 없는 결정을 내릴 수 있어요. 지금의 가치관이 평생 고정된 건 아니니, 시기마다 달라지는 내 우선순위를 가볍게 체크해보는 것도 좋은 습관이 될 거예요."
  },
  {
    "id": "stressrelief-2",
    "tag": "멘탈",
    "title": "나의 스트레스 해소 유형 테스트",
    "emoji": "🌊",
    "tagline": "꽉 찬 스트레스, 나는 어떻게 풀어내는 사람일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "스트레스가 쌓이면 가장 먼저 하는 행동은?",
        "options": [
          {
            "text": "밖에 나가 몸을 움직이거나 소리를 내서 풀어버린다",
            "value": "discharge"
          },
          {
            "text": "일단 딴 생각이 나는 걸 찾아 몰두한다",
            "value": "avoid"
          },
          {
            "text": "원인이 뭔지 차근차근 따져본다",
            "value": "analyze"
          },
          {
            "text": "친한 사람에게 바로 털어놓는다",
            "value": "share"
          }
        ]
      },
      {
        "text": "일이 꼬였을 때 머릿속에 먼저 떠오르는 생각은?",
        "options": [
          {
            "text": "'으아 짜증나!' 하고 감정을 바로 쏟아낸다",
            "value": "discharge"
          },
          {
            "text": "'일단 나중에 생각하자' 하고 미뤄둔다",
            "value": "avoid"
          },
          {
            "text": "'정확히 뭐가 문제였지?' 하고 되짚어본다",
            "value": "analyze"
          },
          {
            "text": "'누구한테 얘기 좀 해야겠다' 싶다",
            "value": "share"
          }
        ]
      },
      {
        "text": "압박이 심했던 날, 퇴근(하교) 후엔?",
        "options": [
          {
            "text": "운동이나 러닝으로 땀을 쏙 뺀다",
            "value": "discharge"
          },
          {
            "text": "영상이나 게임으로 현실을 잠시 잊는다",
            "value": "avoid"
          },
          {
            "text": "오늘 뭐가 비효율적이었는지 복기한다",
            "value": "analyze"
          },
          {
            "text": "친구를 불러내 하소연한다",
            "value": "share"
          }
        ]
      },
      {
        "text": "스트레스성 짜증이 날 때 주변의 반응은?",
        "options": [
          {
            "text": "티가 바로 나서 다들 눈치챈다",
            "value": "discharge"
          },
          {
            "text": "평소보다 조용해져서 알아챈다",
            "value": "avoid"
          },
          {
            "text": "말수는 줄어도 침착해 보인다",
            "value": "analyze"
          },
          {
            "text": "계속 누군가와 얘기하느라 바빠 보인다",
            "value": "share"
          }
        ]
      },
      {
        "text": "누군가와 다툰 직후엔?",
        "options": [
          {
            "text": "바로 감정을 쏟아내야 직성이 풀린다",
            "value": "discharge"
          },
          {
            "text": "그 상황 자체를 잠시 피하고 싶다",
            "value": "avoid"
          },
          {
            "text": "어디서부터 어긋났는지 원인을 분석한다",
            "value": "analyze"
          },
          {
            "text": "제3자에게 상황을 설명하며 정리한다",
            "value": "share"
          }
        ]
      },
      {
        "text": "쉬는 날, 스트레스 해소를 위해 주로?",
        "options": [
          {
            "text": "격한 운동이나 매운 음식처럼 자극적인 걸 찾는다",
            "value": "discharge"
          },
          {
            "text": "혼자 조용히 취미에 몰입한다",
            "value": "avoid"
          },
          {
            "text": "할 일을 정리하며 머리를 비운다",
            "value": "analyze"
          },
          {
            "text": "사람들을 만나 수다를 떤다",
            "value": "share"
          }
        ]
      },
      {
        "text": "스트레스가 오래 지속되면 나타나는 변화는?",
        "options": [
          {
            "text": "평소보다 행동이나 말이 거칠어진다",
            "value": "discharge"
          },
          {
            "text": "점점 혼자 있는 시간이 길어진다",
            "value": "avoid"
          },
          {
            "text": "계획을 세우고 해결책을 찾는 데 집중한다",
            "value": "analyze"
          },
          {
            "text": "여러 사람에게 반복해서 고민을 얘기한다",
            "value": "share"
          }
        ]
      },
      {
        "text": "친구가 \"요즘 스트레스 받아 보인다\"고 하면?",
        "options": [
          {
            "text": "\"맞아, 진짜 터지기 직전이야\"라고 솔직히 인정한다",
            "value": "discharge"
          },
          {
            "text": "\"아니야, 괜찮아\"라며 혼자 삭이려 한다",
            "value": "avoid"
          },
          {
            "text": "\"응, 지금 원인 찾는 중이야\"라고 답한다",
            "value": "analyze"
          },
          {
            "text": "기다렸다는 듯 바로 속마음을 털어놓는다",
            "value": "share"
          }
        ]
      }
    ],
    "categories": {
      "discharge": {
        "title": "발산형 – 시원하게 풀어버리는 사람",
        "emoji": "🔥",
        "desc": "스트레스를 마음속에 쌓아두지 않고 바로바로 표출하는 사람이에요. 덕분에 감정이 오래 묵지 않고 금방 털고 일어나는 편이지만, 순간의 감정이 거칠게 나가면 주변 사람이 당황할 수 있어요. 쏟아내기 전에 숨 한 번 고르는 습관을 들이면 관계도 더 편안해질 거예요."
      },
      "avoid": {
        "title": "회피형 – 잠시 눈을 돌리는 사람",
        "emoji": "🙈",
        "desc": "힘든 상황과 바로 부딪히기보다 다른 데로 관심을 돌리며 숨 고를 틈을 만드는 사람이에요. 이런 거리두기 덕분에 감정에 휩쓸리지 않고 평정심을 지킬 수 있지만, 계속 미루기만 하면 문제가 더 커질 수 있어요. 완전히 외면하기보다 마음이 괜찮아졌을 때 한 번은 다시 들여다봐 주세요."
      },
      "analyze": {
        "title": "분석형 – 원인부터 파고드는 사람",
        "emoji": "🧩",
        "desc": "감정에 휘둘리기보다 상황을 차분히 뜯어보고 해결책을 찾는 사람이에요. 문제를 체계적으로 풀어나가는 능력 덕분에 같은 스트레스가 반복되는 일이 적은 편이에요. 다만 분석에만 몰두하다 보면 정작 감정을 돌보는 시간을 놓칠 수 있으니, 가끔은 그냥 느끼고 넘어가는 여유도 가져보세요."
      },
      "share": {
        "title": "공유형 – 함께 풀어야 편한 사람",
        "emoji": "💬",
        "desc": "혼자 끙끙 앓기보다 누군가에게 털어놓으면서 마음을 정리하는 사람이에요. 이야기를 나누는 과정에서 생각이 정리되고 위로도 받을 수 있어 회복이 빠른 편이에요. 다만 매번 같은 사람에게만 기대면 그 사람이 지칠 수 있으니, 털어놓을 상대를 몇 명 더 만들어두는 것도 좋아요."
      }
    },
    "intro": "다들 스트레스를 받지만 풀어내는 방식은 저마다 달라요. 8가지 질문으로 나만의 스트레스 해소 유형을 확인해보세요.",
    "insight": "내 해소 방식을 알면 스트레스가 꽉 차기 전에 미리 숨구멍을 만들어둘 수 있어요. 다른 유형의 방식도 한 번씩 섞어서 써보면 회복 속도가 더 빨라질 수 있답니다."
  },
  {
    "id": "travelstyle-6",
    "tag": "여행",
    "title": "나의 여행 스타일 테스트",
    "emoji": "🧳",
    "tagline": "당신의 진짜 여행 스타일은 어떤 모습일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "여행을 가기로 정하면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "세부 일정표를 꼼꼼하게 짠다",
            "value": "plan"
          },
          {
            "text": "일단 비행기표부터 끊는다",
            "value": "free"
          },
          {
            "text": "편안한 숙소부터 찾아본다",
            "value": "healing"
          },
          {
            "text": "가보지 않은 낯선 지역을 찾아본다",
            "value": "explore"
          }
        ]
      },
      {
        "text": "여행 짐을 쌀 때 나는?",
        "options": [
          {
            "text": "체크리스트대로 꼼꼼히 챙긴다",
            "value": "plan"
          },
          {
            "text": "그날 기분 따라 대충 싼다",
            "value": "free"
          },
          {
            "text": "편한 옷과 휴식용품 위주로 챙긴다",
            "value": "healing"
          },
          {
            "text": "가벼운 배낭 하나로 움직인다",
            "value": "explore"
          }
        ]
      },
      {
        "text": "여행지에서 하루 일정은?",
        "options": [
          {
            "text": "시간대별로 빠짐없이 움직인다",
            "value": "plan"
          },
          {
            "text": "그날 아침에 즉흥적으로 정한다",
            "value": "free"
          },
          {
            "text": "느긋하게 한두 곳만 다닌다",
            "value": "healing"
          },
          {
            "text": "지도에 없는 골목을 걸어본다",
            "value": "explore"
          }
        ]
      },
      {
        "text": "맛집을 고를 때 나는?",
        "options": [
          {
            "text": "미리 찾아둔 맛집 리스트대로 간다",
            "value": "plan"
          },
          {
            "text": "걷다가 눈에 들어오는 곳에 들어간다",
            "value": "free"
          },
          {
            "text": "한적하고 조용한 곳을 찾는다",
            "value": "healing"
          },
          {
            "text": "현지인만 아는 곳을 묻고 찾아간다",
            "value": "explore"
          }
        ]
      },
      {
        "text": "여행 중 예상치 못한 일이 생기면?",
        "options": [
          {
            "text": "당황스럽지만 미리 준비해둔 대안을 쓴다",
            "value": "plan"
          },
          {
            "text": "그런 것도 여행의 재미라 생각한다",
            "value": "free"
          },
          {
            "text": "무리하지 않고 쉬면서 풀어낸다",
            "value": "healing"
          },
          {
            "text": "오히려 설레는 돌발 상황으로 즐긴다",
            "value": "explore"
          }
        ]
      },
      {
        "text": "여행 사진은 주로?",
        "options": [
          {
            "text": "미리 찜해둔 포토존에서 찍는다",
            "value": "plan"
          },
          {
            "text": "그 순간 마음에 드는 걸 찍는다",
            "value": "free"
          },
          {
            "text": "풍경과 분위기를 여유롭게 담는다",
            "value": "healing"
          },
          {
            "text": "아무도 안 가본 곳에서 찍는다",
            "value": "explore"
          }
        ]
      },
      {
        "text": "여행 동행이 일정을 바꾸자고 하면?",
        "options": [
          {
            "text": "이미 짜둔 계획이 있어 조율이 필요하다",
            "value": "plan"
          },
          {
            "text": "흔쾌히 그러자고 한다",
            "value": "free"
          },
          {
            "text": "몸이 편한 쪽으로 따라간다",
            "value": "healing"
          },
          {
            "text": "새로운 제안이라면 오히려 더 좋다",
            "value": "explore"
          }
        ]
      },
      {
        "text": "여행에서 돌아온 후 나는?",
        "options": [
          {
            "text": "다음 여행 계획을 바로 세운다",
            "value": "plan"
          },
          {
            "text": "다음엔 또 뭘 할지 설렌다",
            "value": "free"
          },
          {
            "text": "충분히 쉬었다는 만족감이 크다",
            "value": "healing"
          },
          {
            "text": "다음엔 어떤 미지의 곳으로 갈지 고민한다",
            "value": "explore"
          }
        ]
      }
    ],
    "categories": {
      "plan": {
        "title": "완벽 계획형 – 꼼꼼한 설계자",
        "emoji": "📋",
        "desc": "여행을 떠나기 전부터 머릿속에 완벽한 일정이 그려지는 사람이에요. 덕분에 시간과 돈을 낭비하지 않고 알차게 여행을 즐기지만, 계획이 틀어지면 유독 스트레스를 받기 쉬워요. 하루 정도는 빈 시간을 남겨두고 그 순간의 선택에 맡겨보세요."
      },
      "free": {
        "title": "즉흥 자유형 – 마음 가는 대로",
        "emoji": "🎈",
        "desc": "그 자리에서 마음이 가는 대로 움직이는 자유로운 여행자예요. 예상치 못한 순간에서 뜻밖의 즐거움을 가장 잘 찾아내지만, 중요한 예약까지 미루다 낭패를 볼 수도 있어요. 숙소나 티켓처럼 꼭 필요한 것만은 미리 잡아두는 습관을 더해보세요."
      },
      "healing": {
        "title": "느긋한 힐링형 – 쉼이 먼저",
        "emoji": "🌿",
        "desc": "바쁜 일상에서 벗어나 몸과 마음을 쉬게 하는 게 여행의 목적인 사람이에요. 무리한 일정 없이 나를 돌보는 데 능숙하지만, 그러다 보면 가보고 싶던 곳을 놓치고 아쉬워할 때도 있어요. 하루쯤은 짧은 외출 일정도 살짝 끼워 넣어보세요."
      },
      "explore": {
        "title": "모험 탐험형 – 낯선 길이 좋아",
        "emoji": "🧭",
        "desc": "낯선 곳, 낯선 길에서 오히려 생기가 도는 모험가형 여행자예요. 남들이 가지 않은 곳에서 특별한 경험을 만들어내는 힘이 있지만, 안전과 체력 관리를 놓치기 쉬우니 기본적인 대비는 꼭 챙겨두세요."
      }
    },
    "intro": "같은 여행지라도 사람마다 즐기는 방식은 다 다르죠. 8가지 질문으로 당신의 진짜 여행 스타일을 확인해보세요.",
    "insight": "여행 스타일에는 정답이 없어요. 동행과 스타일이 다르다면 서로의 방식을 미리 알아두는 것만으로도 훨씬 즐거운 여행이 될 수 있어요."
  },
  {
    "id": "moneystyle-2",
    "tag": "소비심리",
    "title": "나의 소비 스타일 테스트",
    "emoji": "💸",
    "tagline": "월급이 통장을 스칠 때, 진짜 나의 소비 유형은?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 드는 생각은?",
        "options": [
          {
            "text": "드디어! 사고 싶었던 거 바로 산다",
            "value": "flex"
          },
          {
            "text": "일단 얼마를 저축할지부터 계산한다",
            "value": "save"
          },
          {
            "text": "스트레스 풀 겸 뭐라도 질러본다",
            "value": "impulse"
          },
          {
            "text": "이번 달 예산표를 먼저 짠다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "쇼핑할 때 나의 모습은?",
        "options": [
          {
            "text": "마음에 들면 가격은 크게 안 본다",
            "value": "flex"
          },
          {
            "text": "할인 중인지부터 확인한다",
            "value": "save"
          },
          {
            "text": "구경하다가 홧김에 주문한다",
            "value": "impulse"
          },
          {
            "text": "미리 찜해둔 목록에서만 고른다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "친구들과의 모임, 경조사비는?",
        "options": [
          {
            "text": "분위기 봐서 넉넉하게 쓴다",
            "value": "flex"
          },
          {
            "text": "적당한 선에서 아끼려 한다",
            "value": "save"
          },
          {
            "text": "그날 기분 따라 들쭉날쭉하다",
            "value": "impulse"
          },
          {
            "text": "미리 정해둔 금액만 쓴다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "갖고 싶은 물건이 생기면?",
        "options": [
          {
            "text": "일단 산다, 나중 걱정은 나중에",
            "value": "flex"
          },
          {
            "text": "꼭 필요한지 며칠 고민한다",
            "value": "save"
          },
          {
            "text": "스트레스 받은 날 바로 결제한다",
            "value": "impulse"
          },
          {
            "text": "예산에 포함되는지부터 따진다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "카드값(가계부)을 확인할 때 기분은?",
        "options": [
          {
            "text": "그만큼 즐겼으니 후회 없다",
            "value": "flex"
          },
          {
            "text": "줄일 곳이 없는지부터 찾는다",
            "value": "save"
          },
          {
            "text": "내가 언제 이걸 샀지 놀랄 때가 많다",
            "value": "impulse"
          },
          {
            "text": "예상한 금액과 거의 비슷해서 안심한다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "여행 계획을 짤 때 예산은?",
        "options": [
          {
            "text": "가고 싶은 곳 위주로, 돈은 그때그때",
            "value": "flex"
          },
          {
            "text": "최대한 저렴한 옵션부터 찾는다",
            "value": "save"
          },
          {
            "text": "즉흥적으로 숙소·일정을 바꾸기도 한다",
            "value": "impulse"
          },
          {
            "text": "항목별 예산을 미리 세워둔다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "스트레스 받는 날, 나에게 주는 선물은?",
        "options": [
          {
            "text": "평소 사고 싶던 걸 바로 지른다",
            "value": "flex"
          },
          {
            "text": "맛있는 거 하나 사먹는 정도로 참는다",
            "value": "save"
          },
          {
            "text": "나도 모르게 결제창을 열고 있다",
            "value": "impulse"
          },
          {
            "text": "미리 모아둔 '힐링비'로만 쓴다",
            "value": "plan"
          }
        ]
      },
      {
        "text": "통장 잔고를 떠올리면?",
        "options": [
          {
            "text": "줄어도 그만큼 행복했으니 괜찮다",
            "value": "flex"
          },
          {
            "text": "꾸준히 늘어나는 걸 보는 게 뿌듯하다",
            "value": "save"
          },
          {
            "text": "정확히 얼마 있는지 잘 모르겠다",
            "value": "impulse"
          },
          {
            "text": "항상 들어오고 나가는 흐름을 파악하고 있다",
            "value": "plan"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금을 즐기는 소비자",
        "emoji": "💎",
        "desc": "좋아하는 것 앞에서 망설이지 않고, 지금 이 순간의 행복에 과감히 투자하는 사람이에요. 그 덕분에 삶에 활력과 추억이 넘치지만, 가끔은 이번 달 지출을 숫자로 한 번 들여다보는 습관도 함께 들이면 더 오래 즐길 수 있는 소비를 할 수 있어요."
      },
      "save": {
        "title": "짠테크형 – 알뜬살뜬 저축왕",
        "emoji": "🐷",
        "desc": "작은 지출도 허투루 넘기지 않고, 모으는 재미를 아는 사람이에요. 통장이 차오르는 걸 보며 안정감을 느끼는 타입이라 미래에 대한 준비가 누구보다 단단해요. 다만 가끔은 아낀 돈으로 나를 위한 작은 선물을 해주는 것도 잊지 마세요."
      },
      "impulse": {
        "title": "홧김비용형 – 감정 따라 움직이는 소비자",
        "emoji": "🌪️",
        "desc": "감정이 소비로 자연스럽게 이어지는 사람이에요. 스트레스를 푸는 데는 효과적이지만, 정작 무엇을 샀는지 기억 못 할 때도 있어요. 결제하기 전 '3초만 멈추기'를 습관으로 만들면 후회할 지출이 눈에 띄게 줄어들 거예요."
      },
      "plan": {
        "title": "계획소비형 – 흔들림 없는 예산관리자",
        "emoji": "📊",
        "desc": "쓰기 전에 먼저 계획하는 사람이에요. 예산 안에서 움직이니 돈에 대한 불안이 적고, 주변에서도 돈 관리 잘한다는 말을 자주 들어요. 다만 너무 계획에만 갇히면 가끔 찾아오는 작은 즉흥적 즐거움을 놓칠 수 있으니, 예산 안에 '자유 지출' 항목을 하나쯤 만들어두세요."
      }
    },
    "intro": "월급날의 다짐은 매번 다르지만, 소비 습관에는 나만의 패턴이 있어요. 8가지 질문으로 내가 돈을 대하는 진짜 방식을 확인해보세요.",
    "insight": "소비 유형에 정답은 없어요. 다만 내 유형을 알면 돈 때문에 자주 스트레스받는 지점이 어디인지 파악하기 쉬워져요. 가계부를 쓰기 전에 먼저 내 소비 패턴을 이해하는 것부터 시작해보세요."
  },
  {
    "id": "assertive",
    "tag": "자기주장",
    "title": "나의 자기주장 스타일 테스트",
    "emoji": "🎤",
    "tagline": "속마음과 겉으로 하는 말, 나는 그 사이에서 어떻게 균형을 잡고 있을까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "회의에서 내 의견과 다른 방향으로 결정되려고 할 때, 나는?",
        "options": [
          {
            "text": "바로 손을 들고 내 생각을 솔직하게 말한다",
            "value": "assert"
          },
          {
            "text": "속으로만 생각하고 결국 흐름에 따라간다",
            "value": "passive"
          },
          {
            "text": "강하게 반박하며 내 의견을 밀어붙인다",
            "value": "aggr"
          },
          {
            "text": "\"그래도 괜찮을 것 같아요\"라면서도 표정으로 불편함을 드러낸다",
            "value": "pasagg"
          }
        ]
      },
      {
        "text": "하기 싫은 부탁을 받았을 때 나는?",
        "options": [
          {
            "text": "\"그건 좀 어려울 것 같아\"라고 바로 말한다",
            "value": "assert"
          },
          {
            "text": "내키지 않아도 결국 들어준다",
            "value": "passive"
          },
          {
            "text": "\"그걸 왜 나한테 부탁해\"라며 단호하게 거절한다",
            "value": "aggr"
          },
          {
            "text": "일단 알겠다고 하고 나중에 티 나게 미룬다",
            "value": "pasagg"
          }
        ]
      },
      {
        "text": "친구가 약속을 자꾸 늦게 취소할 때 나는?",
        "options": [
          {
            "text": "서운한 점을 담담하게 이야기한다",
            "value": "assert"
          },
          {
            "text": "괜찮다고 말하지만 계속 신경 쓰인다",
            "value": "passive"
          },
          {
            "text": "바로 화를 내며 따진다",
            "value": "aggr"
          },
          {
            "text": "다음엔 나도 똑같이 갑자기 약속을 취소해버린다",
            "value": "pasagg"
          }
        ]
      },
      {
        "text": "식당에서 주문이 잘못 나왔을 때 나는?",
        "options": [
          {
            "text": "직원에게 정중하지만 분명하게 이야기한다",
            "value": "assert"
          },
          {
            "text": "그냥 그대로 먹는다",
            "value": "passive"
          },
          {
            "text": "언성을 높이며 항의한다",
            "value": "aggr"
          },
          {
            "text": "먹는 둥 마는 둥 하며 불만스러운 티만 낸다",
            "value": "pasagg"
          }
        ]
      },
      {
        "text": "가족과 의견이 다를 때 나는?",
        "options": [
          {
            "text": "내 입장을 차분히 설명하고 조율점을 찾는다",
            "value": "assert"
          },
          {
            "text": "괜히 분위기 깨기 싫어서 그냥 맞춰준다",
            "value": "passive"
          },
          {
            "text": "내 생각이 맞다고 끝까지 주장한다",
            "value": "aggr"
          },
          {
            "text": "말로는 알겠다고 하지만 행동으로는 따르지 않는다",
            "value": "pasagg"
          }
        ]
      },
      {
        "text": "새치기를 당했을 때 나는?",
        "options": [
          {
            "text": "\"저기요, 줄 서 있었는데요\"라고 바로 말한다",
            "value": "assert"
          },
          {
            "text": "속으로 분해하면서도 아무 말 못 한다",
            "value": "passive"
          },
          {
            "text": "강하게 항의하며 자리를 다시 찾는다",
            "value": "aggr"
          },
          {
            "text": "아무 말 안 하지만 이후 계속 불편한 티를 낸다",
            "value": "pasagg"
          }
        ]
      },
      {
        "text": "가까운 사람이 중요한 약속을 깜빡 잊었을 때 나는?",
        "options": [
          {
            "text": "서운한 마음을 솔직하게 전달한다",
            "value": "assert"
          },
          {
            "text": "괜찮다고 넘기지만 마음에는 남는다",
            "value": "passive"
          },
          {
            "text": "크게 서운함을 표현하며 따진다",
            "value": "aggr"
          },
          {
            "text": "괜찮다고 하면서도 계속 삐진 티를 낸다",
            "value": "pasagg"
          }
        ]
      },
      {
        "text": "직장(학교)에서 내 성과에 대한 비판을 들었을 때 나는?",
        "options": [
          {
            "text": "궁금한 점을 질문하며 담담하게 받아들인다",
            "value": "assert"
          },
          {
            "text": "속상하지만 아무 말 못 하고 넘긴다",
            "value": "passive"
          },
          {
            "text": "바로 반박하며 내 입장을 강하게 주장한다",
            "value": "aggr"
          },
          {
            "text": "알겠다고 하지만 이후로 그 사람과 거리를 둔다",
            "value": "pasagg"
          }
        ]
      }
    ],
    "categories": {
      "assert": {
        "title": "직진 소통형 – 솔직하게 마음을 전하는 사람",
        "emoji": "🎤",
        "desc": "당신은 자신의 생각과 감정을 있는 그대로, 적당한 때에 분명하게 전달할 줄 아는 사람이에요. 덕분에 주변 사람들은 당신의 마음을 오해 없이 받아들이고, 관계에서도 불필요한 오해가 쌓이지 않아요. 다만 상대가 받아들일 준비가 안 됐을 때는 말의 속도를 조금 늦춰주는 여유도 함께 가져가 보세요."
      },
      "passive": {
        "title": "배려 우선형 – 상대를 먼저 생각하는 사람",
        "emoji": "🤍",
        "desc": "당신은 관계의 평화를 지키기 위해 자신의 불편함을 뒤로 미루는, 배려심 깊은 사람이에요. 그 다정함 덕분에 주변 사람들은 당신과 있으면 편안함을 느끼곤 하죠. 다만 혼자 참는 일이 쌓이지 않도록, 작은 거라도 내 생각을 한 번씩 꺼내보는 연습을 해보세요."
      },
      "aggr": {
        "title": "강단형 – 추진력 있게 밀고 나가는 사람",
        "emoji": "💪",
        "desc": "당신은 원하는 것 앞에서 망설이지 않고 확실하게 밀고 나가는, 추진력 있는 사람이에요. 결정이 분명하다 보니 함께 일할 때 방향을 잃지 않게 해주는 힘이 있어요. 가끔은 상대의 속도에 맞춰 한 템포 쉬어가며 이야기를 들어주는 여유도 더해보세요."
      },
      "pasagg": {
        "title": "에둘러형 – 마음을 돌려서 전하는 사람",
        "emoji": "🌀",
        "desc": "당신은 직접적인 부딪힘을 피하면서도 섬세하게 분위기를 살피는, 눈치 빠른 사람이에요. 덕분에 관계에서 큰 다툼 없이 넘어가는 순간이 많죠. 다만 마음이 쌓이기 전에, 가까운 사람에게는 솔직한 말로 한 번씩 표현해보는 것도 관계를 더 편하게 만들어줄 거예요."
      }
    },
    "intro": "같은 상황에서도 사람마다 마음을 표현하는 방식은 다 달라요. 8가지 일상 속 장면으로 내가 평소 생각과 감정을 어떤 방식으로 전달하는 사람인지 확인해보세요.",
    "insight": "자기주장 스타일은 상황과 상대에 따라 조금씩 달라지기도 해요. 결과가 어떻게 나왔든 '내가 지금 이 방식을 쓰고 있구나'를 아는 것만으로도 다음번엔 조금 더 편안하게 마음을 전달할 수 있을 거예요."
  },
  {
    "id": "empathy-5",
    "tag": "공감능력",
    "title": "나의 공감 유형 테스트",
    "emoji": "🫧",
    "tagline": "다른 사람의 마음에 다가갈 때, 나는 어떤 방식으로 공감할까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "친구가 울면서 고민을 털어놓을 때 나는?",
        "options": [
          {
            "text": "그 감정에 몰입해서 나도 같이 눈물이 난다",
            "value": "emo"
          },
          {
            "text": "왜 그런 일이 생겼는지 차근차근 짚어본다",
            "value": "logic"
          },
          {
            "text": "당장 도와줄 방법부터 찾는다",
            "value": "action"
          },
          {
            "text": "충분히 들어주되 내 감정까지 끌려가진 않는다",
            "value": "boundary"
          }
        ]
      },
      {
        "text": "영화나 드라마를 볼 때 나는?",
        "options": [
          {
            "text": "주인공의 감정에 깊이 몰입해서 울고 웃는다",
            "value": "emo"
          },
          {
            "text": "인물의 행동과 선택의 이유를 분석하며 본다",
            "value": "logic"
          },
          {
            "text": "'나라면 어떻게 도와줄까' 생각하며 본다",
            "value": "action"
          },
          {
            "text": "재미있게 보지만 감정에 깊이 빠지지는 않는다",
            "value": "boundary"
          }
        ]
      },
      {
        "text": "누군가 힘들다고 SNS에 글을 올리면?",
        "options": [
          {
            "text": "마음이 쓰여서 한참 댓글을 고민한다",
            "value": "emo"
          },
          {
            "text": "무슨 상황인지 맥락을 파악하려 한다",
            "value": "logic"
          },
          {
            "text": "바로 연락해서 도움이 필요한지 물어본다",
            "value": "action"
          },
          {
            "text": "안타깝지만 내가 나설 일은 아니라고 생각한다",
            "value": "boundary"
          }
        ]
      },
      {
        "text": "친구와 다퉈서 속상해하는 사람을 보면?",
        "options": [
          {
            "text": "같이 속상해지고 그 사람 편이 되어준다",
            "value": "emo"
          },
          {
            "text": "양쪽 입장을 다 들어보고 상황을 정리해준다",
            "value": "logic"
          },
          {
            "text": "기분 풀어줄 만한 걸 바로 챙겨준다",
            "value": "action"
          },
          {
            "text": "얘기는 들어주지만 깊이 관여하진 않는다",
            "value": "boundary"
          }
        ]
      },
      {
        "text": "누군가의 고민을 들을 때 가장 먼저 드는 생각은?",
        "options": [
          {
            "text": "'얼마나 힘들었을까' 감정이 먼저 느껴진다",
            "value": "emo"
          },
          {
            "text": "'왜 이런 일이 생겼을까' 원인이 궁금하다",
            "value": "logic"
          },
          {
            "text": "'어떻게 해결할 수 있을까' 방법이 떠오른다",
            "value": "action"
          },
          {
            "text": "'내가 어디까지 들어줘야 하나' 거리를 가늠한다",
            "value": "boundary"
          }
        ]
      },
      {
        "text": "힘들어하는 사람 곁에서 나는?",
        "options": [
          {
            "text": "같이 눈물짓고 감정을 함께 느낀다",
            "value": "emo"
          },
          {
            "text": "차분히 상황을 짚어주며 생각을 정리해준다",
            "value": "logic"
          },
          {
            "text": "뭐라도 해주고 싶어서 바로 움직인다",
            "value": "action"
          },
          {
            "text": "곁에 있어주되 내 에너지도 지키려 한다",
            "value": "boundary"
          }
        ]
      },
      {
        "text": "다른 사람의 고민을 듣고 난 뒤 나는?",
        "options": [
          {
            "text": "그 감정이 며칠씩 마음에 남는다",
            "value": "emo"
          },
          {
            "text": "머릿속으로 계속 해결책을 고민한다",
            "value": "logic"
          },
          {
            "text": "도움이 됐는지 다시 챙겨서 확인한다",
            "value": "action"
          },
          {
            "text": "들어준 걸로 충분하다 생각하고 넘긴다",
            "value": "boundary"
          }
        ]
      },
      {
        "text": "누군가 \"넌 공감을 잘 해줘\"라는 말을 하면 드는 생각은?",
        "options": [
          {
            "text": "맞아, 감정을 잘 느끼는 편이다",
            "value": "emo"
          },
          {
            "text": "상황 파악을 잘 해서 그런 것 같다",
            "value": "logic"
          },
          {
            "text": "뭐든 발 벗고 나서서 그런 듯하다",
            "value": "action"
          },
          {
            "text": "들어주는 것과 선 긋는 걸 같이 하는 편이라 그런 듯하다",
            "value": "boundary"
          }
        ]
      }
    ],
    "categories": {
      "emo": {
        "title": "감정공감형 – 마음으로 먼저 다가가는 사람",
        "emoji": "💧",
        "desc": "다른 사람의 감정을 내 것처럼 느끼는 섬세한 마음을 가진 사람이에요. 누군가의 기쁨과 슬픔에 깊이 공명할 수 있어서 곁에 있는 사람들은 '이 사람은 내 마음을 정말 안다'고 느끼곤 해요. 다만 감정을 너무 오래 끌어안고 있으면 쉽게 지칠 수 있으니, 공감한 뒤엔 그 감정을 흘려보내는 나만의 방법도 만들어보세요."
      },
      "logic": {
        "title": "인지공감형 – 마음을 이해로 풀어내는 사람",
        "emoji": "🧭",
        "desc": "상대의 입장에서 생각하고 상황을 차분히 정리해주는 사람이에요. 감정에 휩쓸리지 않고도 상대가 왜 그런 마음인지 이해할 수 있어서, 복잡한 고민일수록 이 사람에게 털어놓고 싶어져요. 가끔은 분석보다 그냥 옆에서 같이 느껴주는 것만으로도 충분할 때가 있다는 걸 기억해보세요."
      },
      "action": {
        "title": "행동공감형 – 몸으로 마음을 표현하는 사람",
        "emoji": "🤲",
        "desc": "마음이 쓰이면 가만히 있지 못하고 바로 움직이는 사람이에요. 말보다 행동으로 챙겨주는 모습에 주변 사람들은 든든함을 느껴요. 다만 상대가 원하는 건 해결책이 아니라 그냥 들어주는 것일 때도 있으니, 움직이기 전에 한 번 물어보는 습관을 들여보세요."
      },
      "boundary": {
        "title": "경계형 – 마음을 지키며 다가가는 사람",
        "emoji": "🌿",
        "desc": "다른 사람에게 공감하면서도 나 자신의 에너지를 지키는 균형 감각을 가진 사람이에요. 쉽게 지치지 않고 오래 곁을 지켜줄 수 있다는 점이 큰 장점이에요. 가끔은 선을 한 걸음 넘어서 조금 더 깊이 다가가 보는 것도 관계를 더 단단하게 만들어줄 거예요."
      }
    },
    "intro": "같은 상황에도 사람마다 공감하는 방식은 다 달라요. 8가지 질문으로 내가 다른 사람의 마음에 다가가는 나만의 방식을 확인해보세요.",
    "insight": "공감에는 정답이 없어요. 감정공감형이라면 공감한 뒤 감정을 흘려보내는 루틴을, 인지공감형이라면 가끔은 분석을 내려놓고 그냥 함께 있어주는 연습을, 행동공감형이라면 움직이기 전에 먼저 물어보는 습관을, 경계형이라면 가끔 한 걸음 더 다가가보는 시도를 해보면 내 공감 방식이 더 풍성해질 거예요."
  },
  {
    "id": "spending-12",
    "tag": "소비습관",
    "title": "나의 소비 유형 테스트",
    "emoji": "💳",
    "tagline": "나는 돈을 쓸 때 어떤 유형일까요?",
    "type": "category",
    "compare": true,
    "questions": [
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 드는 생각은?",
        "options": [
          {
            "text": "갖고 싶었던 걸 바로 산다",
            "value": "flex"
          },
          {
            "text": "이번 달 예산을 먼저 계산해본다",
            "value": "planner"
          },
          {
            "text": "다음 여행 계획을 세운다",
            "value": "experience"
          },
          {
            "text": "얼마를 저축할지부터 정한다",
            "value": "comfort"
          },
          {
            "text": "가족이나 친구에게 뭘 해줄지 생각한다",
            "value": "generous"
          }
        ]
      },
      {
        "text": "쇼핑할 때 나는?",
        "options": [
          {
            "text": "마음에 들면 바로 결제한다",
            "value": "flex"
          },
          {
            "text": "할인과 적립을 꼼꼼히 비교한다",
            "value": "planner"
          },
          {
            "text": "물건보다 체험 상품을 더 눈여겨본다",
            "value": "experience"
          },
          {
            "text": "꼭 필요한지 며칠 고민하고 산다",
            "value": "comfort"
          },
          {
            "text": "내 것보다 선물할 것부터 고른다",
            "value": "generous"
          }
        ]
      },
      {
        "text": "예상치 못한 보너스가 생기면?",
        "options": [
          {
            "text": "평소 갖고 싶던 걸 바로 산다",
            "value": "flex"
          },
          {
            "text": "절반 이상은 저축이나 투자에 넣는다",
            "value": "planner"
          },
          {
            "text": "여행이나 특별한 경험에 쓴다",
            "value": "experience"
          },
          {
            "text": "비상금 통장에 넣어둔다",
            "value": "comfort"
          },
          {
            "text": "주변 사람들에게 쏜다",
            "value": "generous"
          }
        ]
      },
      {
        "text": "친구들과의 모임에서 나는?",
        "options": [
          {
            "text": "분위기 내며 기분 좋게 쓴다",
            "value": "flex"
          },
          {
            "text": "더치페이로 깔끔하게 정리한다",
            "value": "planner"
          },
          {
            "text": "특별한 장소나 경험을 제안한다",
            "value": "experience"
          },
          {
            "text": "과한 지출은 피하려 한다",
            "value": "comfort"
          },
          {
            "text": "내가 먼저 계산하는 편이다",
            "value": "generous"
          }
        ]
      },
      {
        "text": "가계부(지출 기록)에 대한 내 생각은?",
        "options": [
          {
            "text": "귀찮아서 잘 안 쓴다",
            "value": "flex"
          },
          {
            "text": "매일 꼼꼼히 기록한다",
            "value": "planner"
          },
          {
            "text": "경험에 쓴 돈은 아깝지 않아 굳이 안 적는다",
            "value": "experience"
          },
          {
            "text": "저축 목표 달성 여부만 체크한다",
            "value": "comfort"
          },
          {
            "text": "남에게 쓴 돈은 아까워하지 않는다",
            "value": "generous"
          }
        ]
      },
      {
        "text": "큰 맘 먹고 돈을 쓸 때는 주로?",
        "options": [
          {
            "text": "평소 눈여겨본 물건을 살 때",
            "value": "flex"
          },
          {
            "text": "오래 계획한 목표를 이룰 때",
            "value": "planner"
          },
          {
            "text": "새로운 여행지로 떠날 때",
            "value": "experience"
          },
          {
            "text": "안전한 미래를 위해 투자할 때",
            "value": "comfort"
          },
          {
            "text": "소중한 사람에게 선물할 때",
            "value": "generous"
          }
        ]
      },
      {
        "text": "돈이 부족할 때 가장 먼저 줄이는 건?",
        "options": [
          {
            "text": "줄이기보다 다음 기회에 더 아낀다",
            "value": "flex"
          },
          {
            "text": "불필요한 고정비부터 점검한다",
            "value": "planner"
          },
          {
            "text": "작은 경험은 포기 안 하고 물건을 줄인다",
            "value": "experience"
          },
          {
            "text": "모든 지출을 최소화한다",
            "value": "comfort"
          },
          {
            "text": "내 것부터 줄이고 남에게 쓸 돈은 그대로 둔다",
            "value": "generous"
          }
        ]
      },
      {
        "text": "나에게 '돈을 잘 쓴다'는 건?",
        "options": [
          {
            "text": "지금 행복한 순간에 쓰는 것",
            "value": "flex"
          },
          {
            "text": "계획대로 알맞게 쓰는 것",
            "value": "planner"
          },
          {
            "text": "기억에 남을 경험에 쓰는 것",
            "value": "experience"
          },
          {
            "text": "미래를 위해 아껴두는 것",
            "value": "comfort"
          },
          {
            "text": "함께하는 사람들과 나누는 것",
            "value": "generous"
          }
        ]
      }
    ],
    "categories": {
      "flex": {
        "title": "플렉스형 – 지금을 위해 쓰는 사람",
        "emoji": "🛍️",
        "desc": "당신은 원하는 게 생기면 미루지 않고 바로 자신에게 선물하는 사람이에요. 소비를 통해 스트레스를 풀고 에너지를 채우는 힘이 있어서 주변에서도 시원시원하다는 말을 자주 듣죠. 그 즐거움은 그대로 누리면서 한 달 지출을 가볍게라도 적어보면 더 오래, 더 마음 편히 즐길 수 있을 거예요."
      },
      "planner": {
        "title": "알짠형 – 계획대로 움직이는 사람",
        "emoji": "📝",
        "desc": "당신은 쓰기 전에 먼저 계산하고 예산 안에서 야무지게 움직이는 사람이에요. 목표를 위해 꾸준히 모으는 끈기가 있어서 어느새 통장에 든든한 숫자가 쌓여 있죠. 가끔은 계획에 없던 작은 선물로 스스로를 토닥여주는 여유도 더해보세요."
      },
      "experience": {
        "title": "경험형 – 추억에 투자하는 사람",
        "emoji": "✈️",
        "desc": "당신은 물건보다 여행이나 새로운 경험에 지갑을 여는 사람이에요. 그 순간들이 쌓여 삶을 풍요롭게 만든다는 걸 아는 사람이라 이야깃거리도 늘 풍부하죠. 좋은 경험들 사이에 작은 저축 습관도 하나 끼워 넣어보면 다음 여정이 더 든든할 거예요."
      },
      "comfort": {
        "title": "안정형 – 미래를 먼저 준비하는 사람",
        "emoji": "🏦",
        "desc": "당신은 쓰기보다 모으는 게 먼저인, 안전마진을 중요하게 생각하는 사람이에요. 비상금과 계획이 준비되어 있어야 비로소 마음이 편안한 신중한 성격이죠. 가끔은 모아둔 돈으로 스스로에게 작은 선물을 하는 것도 잊지 마세요."
      },
      "generous": {
        "title": "베풂형 – 나눌 때 더 행복한 사람",
        "emoji": "🎁",
        "desc": "당신은 내 것보다 주변 사람을 챙기는 데 지갑을 더 쉽게 여는 사람이에요. 선물하고 베풀 때 가장 큰 만족을 느끼는 따뜻한 마음을 가져서 주변에 늘 사람이 많죠. 그 다정함의 일부는 나를 위해서도 남겨두는 균형을 가져보세요."
      }
    },
    "intro": "돈을 쓰는 방식에는 그 사람의 가치관과 성향이 그대로 담겨 있어요. 8가지 질문으로 내가 돈을 쓸 때 어떤 유형인지 확인해보세요.",
    "insight": "소비 유형에 정답은 없어요. 다만 내 유형을 알면 돈 때문에 스트레스받는 순간을 줄이고, 나에게 맞는 저축·소비 습관을 만드는 데 도움이 돼요. 연인이나 친구와 함께 해보고 서로의 소비 스타일을 비교해보세요."
  },
  {
    "id": "spending-13",
    "tag": "머니심리",
    "title": "나의 소비 습관 테스트",
    "emoji": "💸",
    "tagline": "나는 돈을 쓸 때 지름신파일까, 알짠 절약파일까?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "마음에 드는 옷을 발견했을 때 나는?",
        "options": [
          {
            "text": "필요 없어도 일단 사고 본다",
            "value": 4
          },
          {
            "text": "며칠 고민하다 결국 산다",
            "value": 3
          },
          {
            "text": "꼭 필요할 때만 산다",
            "value": 2
          },
          {
            "text": "집에 비슷한 옷이 있나부터 확인한다",
            "value": 1
          }
        ]
      },
      {
        "text": "월급(용돈)이 들어오면 가장 먼저 하는 일은?",
        "options": [
          {
            "text": "사고 싶었던 걸 바로 지른다",
            "value": 4
          },
          {
            "text": "일단 쓰고 남는 걸 모은다",
            "value": 3
          },
          {
            "text": "일정 금액을 먼저 떼서 저축한다",
            "value": 2
          },
          {
            "text": "가계부를 펴고 계획을 세운다",
            "value": 1
          }
        ]
      },
      {
        "text": "할인(세일) 소식을 보면?",
        "options": [
          {
            "text": "필요 없어도 일단 장바구니에 담는다",
            "value": 4
          },
          {
            "text": "관심 있던 것만 챙겨서 산다",
            "value": 3
          },
          {
            "text": "꼭 필요한 것만 확인하고 넘어간다",
            "value": 2
          },
          {
            "text": "오히려 의심하며 그냥 지나간다",
            "value": 1
          }
        ]
      },
      {
        "text": "카드값(지출 내역)을 확인할 때 드는 생각은?",
        "options": [
          {
            "text": "언제 이렇게 썼는지 깜짝 놀란다",
            "value": 4
          },
          {
            "text": "예상보다 조금 더 썼다",
            "value": 3
          },
          {
            "text": "대체로 예상한 금액이다",
            "value": 2
          },
          {
            "text": "늘 계획보다 적게 쓴다",
            "value": 1
          }
        ]
      },
      {
        "text": "친구가 같이 비싼 물건을 사자고 하면?",
        "options": [
          {
            "text": "분위기를 타서 같이 지른다",
            "value": 4
          },
          {
            "text": "고민되지만 결국 같이 산다",
            "value": 3
          },
          {
            "text": "내 형편을 먼저 따져본다",
            "value": 2
          },
          {
            "text": "웬만하면 거절하는 편이다",
            "value": 1
          }
        ]
      },
      {
        "text": "온라인 쇼핑몰 장바구니 속 물건들은?",
        "options": [
          {
            "text": "결제 직전까지 늘 꽉 차 있다",
            "value": 4
          },
          {
            "text": "틈틈이 담았다 지웠다 한다",
            "value": 3
          },
          {
            "text": "필요한 것만 담아두는 편이다",
            "value": 2
          },
          {
            "text": "장바구니를 거의 쓰지 않는다",
            "value": 1
          }
        ]
      },
      {
        "text": "갖고 싶은 걸 당장 못 살 때 나는?",
        "options": [
          {
            "text": "어떻게든 돈을 구해서 산다",
            "value": 4
          },
          {
            "text": "조금 아쉽지만 금방 잊는다",
            "value": 3
          },
          {
            "text": "다음 기회를 기다린다",
            "value": 2
          },
          {
            "text": "원래 안 사는 게 맞다고 생각한다",
            "value": 1
          }
        ]
      },
      {
        "text": "저축이나 투자에 대한 나의 태도는?",
        "options": [
          {
            "text": "나중에 생각하지 뭐",
            "value": 4
          },
          {
            "text": "조금씩이라도 하려고 한다",
            "value": 3
          },
          {
            "text": "목표 금액을 정해두고 모은다",
            "value": 2
          },
          {
            "text": "철저히 계획적으로 관리한다",
            "value": 1
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "알짠 절약형",
        "emoji": "🐷",
        "desc": "돈의 흐름을 꼼꼼히 챙기는 사람이에요. 불필요한 지출을 줄이고 미래를 준비하는 습관이 이미 몸에 배어 있어요. 가끔은 그 절약 에너지를 나를 위한 작은 선물에도 써보세요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "균형 잡힌 소비형",
        "emoji": "⚖️",
        "desc": "쓸 때와 아낄 때를 아는 사람이에요. 계획과 즉흥 사이에서 나름의 균형을 잘 잡고 있어서 큰 무리 없이 지내는 편이에요. 지금의 균형을 기록해두면 다음에도 흔들리지 않는 기준이 될 거예요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "플렉스 소비형",
        "emoji": "💳",
        "desc": "좋아하는 것에는 아낌없이 투자할 줄 아는 사람이에요. 쓸 땐 시원하게 쓰는 만큼 삶의 만족도도 높은 편이지만, 큰 지출 앞에서는 한 번쯤 \"이게 정말 필요한가\"를 되물어보는 것도 좋아요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "지름신 폭주형",
        "emoji": "🛍️",
        "desc": "원하는 걸 손에 넣을 때의 행복을 아주 잘 아는 사람이에요. 그 순간의 만족감이 삶의 활력이 되기도 하지만, 통장 잔고에는 부담이 될 수 있으니 결제 전 24시간만 참아보는 습관을 들여보세요."
      }
    ],
    "intro": "지갑을 열 때마다 사람마다 다른 본능이 작동해요. 8가지 질문으로 나의 소비 습관이 어떤 유형에 가까운지 확인해보세요.",
    "insight": "소비 습관은 월급날이나 그날 기분에 따라 꽤 흔들릴 수 있어요. 오늘 결과를 참고해서 한 달 정도 지출 패턴을 기록해보면, 내 성향을 훨씬 더 객관적으로 파악할 수 있을 거예요."
  },
  {
    "id": "forgiveness",
    "tag": "마음건강",
    "title": "나의 용서 지수 테스트",
    "emoji": "🕊️",
    "tagline": "상처받은 마음, 나는 얼마나 빨리 흘려보낼 수 있을까요?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "가까운 사람이 약속을 어기고 진심으로 사과했을 때?",
        "options": [
          {
            "text": "바로 괜찮다고 말하고 넘어간다",
            "value": 1
          },
          {
            "text": "조금 서운해도 곧 풀린다",
            "value": 2
          },
          {
            "text": "괜찮다고 말해도 며칠은 신경 쓰인다",
            "value": 3
          },
          {
            "text": "사과와 별개로 서운함이 오래간다",
            "value": 4
          }
        ]
      },
      {
        "text": "상처받았던 일을 한참 지나 떠올리면?",
        "options": [
          {
            "text": "\"그땐 그랬지\" 하고 웃으며 넘긴다",
            "value": 1
          },
          {
            "text": "약간 쓰리지만 괜찮다",
            "value": 2
          },
          {
            "text": "그때 감정이 조금씩 되살아난다",
            "value": 3
          },
          {
            "text": "여전히 속상하고 화가 난다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가 나에게 상처를 주고 사과했을 때?",
        "options": [
          {
            "text": "사과 한마디면 마음이 풀린다",
            "value": 1
          },
          {
            "text": "진심이 느껴지면 받아들인다",
            "value": 2
          },
          {
            "text": "사과해도 행동이 바뀌는지 지켜본다",
            "value": 3
          },
          {
            "text": "사과만으론 쉽게 풀리지 않는다",
            "value": 4
          }
        ]
      },
      {
        "text": "나를 서운하게 했던 사람을 우연히 다시 만나면?",
        "options": [
          {
            "text": "편하게 먼저 인사를 건넨다",
            "value": 1
          },
          {
            "text": "조금 어색해도 자연스럽게 대한다",
            "value": 2
          },
          {
            "text": "필요한 말만 하고 거리를 둔다",
            "value": 3
          },
          {
            "text": "되도록 마주치지 않으려 피한다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가의 실수로 내가 손해나 피해를 봤을 때?",
        "options": [
          {
            "text": "그럴 수도 있지 하고 넘어간다",
            "value": 1
          },
          {
            "text": "속상하지만 오래 담아두지 않는다",
            "value": 2
          },
          {
            "text": "같은 일이 반복될까 계속 신경 쓰인다",
            "value": 3
          },
          {
            "text": "쉽게 믿음이 회복되지 않는다",
            "value": 4
          }
        ]
      },
      {
        "text": "다툰 뒤 먼저 손을 내미는 것에 대해?",
        "options": [
          {
            "text": "먼저 다가가는 게 어렵지 않다",
            "value": 1
          },
          {
            "text": "조금 자존심 상해도 먼저 다가간다",
            "value": 2
          },
          {
            "text": "상대가 먼저 다가와야 마음이 풀린다",
            "value": 3
          },
          {
            "text": "먼저 다가가는 건 거의 없다",
            "value": 4
          }
        ]
      },
      {
        "text": "예전에 서운했던 일이 불쑥 떠오를 때?",
        "options": [
          {
            "text": "\"이제 다 지나간 일\"이라고 넘긴다",
            "value": 1
          },
          {
            "text": "잠깐 생각나지만 금방 잊는다",
            "value": 2
          },
          {
            "text": "그 감정이 생생하게 다시 느껴진다",
            "value": 3
          },
          {
            "text": "그 사람에 대한 감정까지 다시 나빠진다",
            "value": 4
          }
        ]
      },
      {
        "text": "주변 사람들이 나에 대해 흔히 하는 말은?",
        "options": [
          {
            "text": "\"뒤끝 없는 사람\"",
            "value": 1
          },
          {
            "text": "\"웬만하면 잘 넘기는 사람\"",
            "value": 2
          },
          {
            "text": "\"서운한 건 오래 기억하는 사람\"",
            "value": 3
          },
          {
            "text": "\"한번 틀어지면 어려운 사람\"",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "쉽게 흘려보내는 용서형 – 뒤끝 없는 마음",
        "emoji": "🌤️",
        "desc": "서운한 감정에 오래 매달리지 않고 빠르게 흘려보내는 편이에요. 관계를 가볍고 편안하게 유지하는 힘이 있지만, 가끔은 서운했던 마음을 상대에게 솔직히 표현해보는 것도 관계를 더 깊게 만들어줄 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "균형 잡힌 용서형 – 적당히 풀어내는 마음",
        "emoji": "⚖️",
        "desc": "서운함을 느끼긴 하지만 시간이 지나면 자연스럽게 마음을 정리하는 균형 잡힌 타입이에요. 사과를 진심으로 받아들이는 유연함이 강점이니, 지금처럼 자신의 감정도 너무 참지 말고 적절히 표현해보세요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "신중한 용서형 – 시간이 필요한 마음",
        "emoji": "🕰️",
        "desc": "쉽게 흘려보내기보다는 충분히 생각하고 받아들이는 신중한 타입이에요. 관계를 함부로 대하지 않는 깊이가 있지만, 모든 걸 혼자 정리하려 하지 말고 서운한 감정을 상대에게 가끔 털어놓아 보는 것도 도움이 될 거예요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "오래 담아두는 용서형 – 마음에 깊이 남는",
        "emoji": "💧",
        "desc": "한번 받은 상처가 마음 깊이 오래 남는 섬세한 타입이에요. 그만큼 관계를 소중히 여긴다는 뜻이지만, 그 감정을 계속 혼자 짊어지기보다 믿을 수 있는 사람에게 털어놓거나 필요하다면 전문가의 도움을 받아보는 것도 마음을 가볍게 하는 좋은 방법이에요."
      }
    ],
    "intro": "누군가에게 받은 상처, 나는 얼마나 빨리 흘려보낼 수 있을까요? 8가지 질문으로 나의 용서 지수를 확인해보세요.",
    "insight": "용서는 상대를 위한 것이기도 하지만, 사실 나 자신의 마음을 가볍게 하기 위한 것이기도 해요. 지수가 낮게 나왔다고 해서 무조건 다 잊어야 하는 건 아니고, 지수가 높게 나왔다고 해도 억지로 괜찮은 척할 필요는 없어요. 중요한 건 그 감정을 알아차리고, 나에게 맞는 속도로 흘려보내는 거예요."
  },
  {
    "id": "boundaries",
    "tag": "관계심리",
    "title": "나의 거절력 테스트",
    "emoji": "🙋",
    "tagline": "부탁 앞에서 나는 얼마나 단단할까?",
    "type": "score",
    "compare": true,
    "questions": [
      {
        "text": "친구가 갑자기 부탁을 해올 때 나는?",
        "options": [
          {
            "text": "일단 들어준다",
            "value": 1
          },
          {
            "text": "웬만하면 들어주는 편",
            "value": 2
          },
          {
            "text": "상황을 보고 판단한다",
            "value": 3
          },
          {
            "text": "바로 어렵다고 말한다",
            "value": 4
          }
        ]
      },
      {
        "text": "하기 싫은 약속에 초대받으면?",
        "options": [
          {
            "text": "싫어도 일단 나간다",
            "value": 1
          },
          {
            "text": "거의 나가는 편이다",
            "value": 2
          },
          {
            "text": "내키면 나간다",
            "value": 3
          },
          {
            "text": "안 내키면 바로 거절한다",
            "value": 4
          }
        ]
      },
      {
        "text": "누군가 내 시간을 당연하게 요구하면?",
        "options": [
          {
            "text": "맞춰주는 게 마음 편하다",
            "value": 1
          },
          {
            "text": "조금 불편해도 맞춰준다",
            "value": 2
          },
          {
            "text": "선을 그어야 할 땐 긋는다",
            "value": 3
          },
          {
            "text": "바로 선을 긋는 편이다",
            "value": 4
          }
        ]
      },
      {
        "text": "거절한 뒤에 드는 기분은?",
        "options": [
          {
            "text": "죄책감이 꽤 크다",
            "value": 1
          },
          {
            "text": "약간 신경이 쓰인다",
            "value": 2
          },
          {
            "text": "금방 괜찮아진다",
            "value": 3
          },
          {
            "text": "딱히 신경 쓰지 않는다",
            "value": 4
          }
        ]
      },
      {
        "text": "내 생각과 다른 요청을 받으면?",
        "options": [
          {
            "text": "맞춰주고 내 의견은 접는다",
            "value": 1
          },
          {
            "text": "대체로 맞춰주는 편이다",
            "value": 2
          },
          {
            "text": "필요하면 내 의견을 말한다",
            "value": 3
          },
          {
            "text": "바로 내 의견을 말한다",
            "value": 4
          }
        ]
      },
      {
        "text": "\"싫다\"는 말이 입 밖으로 나오기까지?",
        "options": [
          {
            "text": "거의 꺼내지 못한다",
            "value": 1
          },
          {
            "text": "한참을 망설인다",
            "value": 2
          },
          {
            "text": "상황을 보고 말한다",
            "value": 3
          },
          {
            "text": "바로 말하는 편이다",
            "value": 4
          }
        ]
      },
      {
        "text": "과도한 부탁이나 업무가 반복되면?",
        "options": [
          {
            "text": "그래도 계속 받아준다",
            "value": 1
          },
          {
            "text": "힘들어도 참는 편이다",
            "value": 2
          },
          {
            "text": "적당한 선에서 멈춘다",
            "value": 3
          },
          {
            "text": "바로 선을 정리한다",
            "value": 4
          }
        ]
      },
      {
        "text": "거절하는 나 자신을 돌아보면?",
        "options": [
          {
            "text": "너무 약한 것 같다",
            "value": 1
          },
          {
            "text": "좀 더 단호해지고 싶다",
            "value": 2
          },
          {
            "text": "그럭저럭 균형 잡힌 듯하다",
            "value": 3
          },
          {
            "text": "확실히 단호한 편이다",
            "value": 4
          }
        ]
      }
    ],
    "scoreRanges": [
      {
        "min": 8,
        "max": 14,
        "title": "다정한 배려형 – 마음이 여린 당신",
        "emoji": "🌸",
        "desc": "상대의 입장을 먼저 헤아리는 다정함이 강점인 사람이에요. 그 배려심 덕분에 주변 사람들이 당신을 편하게 느끼죠. 다만 가끔은 작은 부탁 하나라도 솔직하게 거절해보는 연습을 해보면, 나를 지키는 마음도 함께 자랄 거예요."
      },
      {
        "min": 15,
        "max": 20,
        "title": "조심스러운 균형형 – 눈치를 보지만 애쓰는 당신",
        "emoji": "🌿",
        "desc": "거절이 쉽지는 않지만 나름의 기준을 지키려고 애쓰는 편이에요. 상대를 배려하면서도 스스로를 챙기려는 균형 감각이 있는 사람이죠. 망설여질 때는 \"생각해볼게\"처럼 한 박자 쉬어가는 말부터 연습해보세요."
      },
      {
        "min": 21,
        "max": 26,
        "title": "단단한 주관형 – 중심이 분명한 당신",
        "emoji": "🌳",
        "desc": "필요할 때는 내 의견과 시간을 분명히 지킬 줄 아는 단단한 사람이에요. 그 덕분에 관계에서도 휘둘리지 않고 자기만의 속도를 유지하죠. 가끔은 거절한 뒤에 상대의 마음을 한 번 더 살펴주면 관계가 더 따뜻해질 거예요."
      },
      {
        "min": 27,
        "max": 32,
        "title": "확고한 경계형 – 선이 분명한 당신",
        "emoji": "🛡️",
        "desc": "내 시간과 에너지를 지키는 선이 뚜렷해서 쉽게 지치지 않는 사람이에요. 스스로를 잘 보호할 줄 아는 건 분명한 강점이죠. 다만 가까운 사람에게는 거절 뒤에 짧은 말 한마디를 더해주면 관계가 한층 부드러워질 거예요."
      }
    ],
    "intro": "거절 한마디가 유난히 어려운 사람이 있고, 망설임 없이 선을 긋는 사람이 있어요. 8가지 질문으로 내 거절력이 어느 정도인지 확인해보세요.",
    "insight": "거절을 잘 못한다고 해서 마음이 약한 게 아니라, 그만큼 상대를 배려하는 마음이 크다는 뜻이기도 해요. 중요한 건 나를 지키는 선 하나쯤은 분명히 갖는 것이니, 오늘 작은 부탁 하나부터 솔직하게 답해보는 연습을 해보세요."
  }
];
