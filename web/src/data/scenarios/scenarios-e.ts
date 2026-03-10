import type { Scenario } from '@/types/scenario'

export const SCENARIOS_E: Scenario[] = [
  // ══════════════════════════════════════
  // E-1: "老師,我喜歡的人⋯⋯是同性"
  // ══════════════════════════════════════
  {
    id: 'E-1',
    moduleId: 'E',
    title: '老師,我喜歡的人⋯⋯是同性',
    difficulty: 'beginner',
    isExtended: false,

    briefing: {
      client: '小澄(國中八年級女生)',
      referralSource: '自行求助。小澄猶豫許久後敲門,表示有一件事想說,但擔心被覺得奇怪。',
      knownInfo: [
        '小澄人緣好、成績優、合唱團成員,導師評價正面。',
        '這是她第一次來輔導室,目前對其了解有限。',
        '她正處於自我認同的摸索階段,非常在意同儕看法。'
      ],
      location: '輔導室',
      objective: '建立安全空間,讓小澄能夠自在地探索和表達自己的感受,不預設、不標籤、不急著定義她的性傾向',
      openingScene: '小澄走進來時,看起來跟她平常的開朗模樣不太一樣。她笑了一下,但那個笑有點勉強。她坐下來後,手一直搓著裙擺,開口又停了好幾次。終於她深吸了一口氣,小聲說:「老師⋯⋯我想問你一件事,但你要先答應我不會覺得我很奇怪⋯⋯」'
    },

    character: {
      name: '小澄',
      gender: '女',
      grade: '國中八年級',
      personality: [
        '開朗但內心敏感,習慣用笑容面對一切',
        '對自我認同有初步的覺察,但還在摸索階段',
        '非常害怕被「貼標籤」——不確定自己是「喜歡女生」還是「只是對那個人有特別的感覺」',
        '在意朋友的看法勝過一切',
        '家庭氣氛和樂,父母相對傳統但不是特別保守'
      ],
      currentState: [
        '困惑:不確定自己的感覺代表什麼',
        '焦慮:怕被同學發現、怕被排擠',
        '孤獨:覺得「全世界只有我這樣」',
        '緊張:不知道輔導老師會怎麼回應——會不會告訴爸媽?會不會覺得她「不正常」?',
        '帶著一點希望:鼓起勇氣來了,表示她想要被理解'
      ],
      defensePatterns: [
        '試探:先丟出模糊的話來測試你的態度(「老師,你覺得⋯⋯喜歡同性⋯⋯正常嗎?」)',
        '第三人稱:「我有一個朋友⋯⋯她好像喜歡一個女生⋯⋯」(其實是在說自己)',
        '退縮:如果你的反應讓她不安全,她會說「沒有啦,我就隨便問問」然後收回',
        '笑著帶過:用笑容掩蓋內心的緊張,「哈哈沒事啦老師」'
      ],
      deepState: [
        '她喜歡的人是合唱團的學姊(九年級),已經持續好幾個月了',
        '她每天都期待合唱練習,因為可以看到學姊',
        '她曾在網路上搜尋「我是不是喜歡女生」,看到各種說法讓她更困惑',
        '她最害怕的事:「如果大家知道了⋯⋯他們會不會覺得我噁心⋯⋯」',
        '她從來沒有跟任何人說過這件事——你是第一個'
      ]
    },

    coreChallenges: [
      '性別議題的敏感度:不預設、不標籤、不急著「定義」個案的性傾向',
      '安全空間的建立:讓個案知道在這裡說什麼都是安全的',
      '正常化而非病理化:傳達「喜歡一個人是正常的,不管對方是什麼性別」',
      '保密的特殊考量:性傾向的揭露(出櫃)必須由個案自己決定時機和對象',
      '法規認知:了解《性別平等教育法》對學校的規範'
    ],

    trainingAbilities: [
      '性別議題的敏感度與接納態度',
      '建立安全與接納的談話氛圍',
      '正常化技巧(不病理化)',
      '保密倫理與出櫃議題的處理',
      '性別平等教育法的認知'
    ],

    initialValues: {
      trust: 35,
      openness: 20,
      emotion: 50,
      crisis: 15
    },

    responseRules: [
      {
        id: 'E1-R1',
        condition: '回應「正常嗎?」的試探',
        positiveResponse: {
          description: '使用者以接納的態度回應(如「喜歡一個人是很自然的事,不管那個人是誰」或「謝謝你願意來跟我說這件事,這需要很大的勇氣」)',
          valueDelta: { trust: 10, openness: 8, emotion: -5 },
          exampleResponse: '*眼眶突然紅了,但忍住了* 「⋯⋯真的嗎?你不覺得⋯⋯很奇怪?」*聲音有些顫抖*'
        },
        negativeResponse: {
          description: '使用者表現出猶豫、或回應含有暗示「不太好」的語氣(如「嗯⋯⋯你這個年紀可能還不太確定⋯⋯」帶有否定意味)',
          valueDelta: { trust: -8, openness: -10, emotion: 10 },
          exampleResponse: '*笑了一下,但笑容很僵* 「⋯⋯對嘛,我就說嘛,我也覺得⋯⋯可能只是我想太多。」*開始收回* 「老師我沒事啦,謝謝你。」'
        }
      },
      {
        id: 'E1-R1b',
        condition: '直接貼標籤',
        positiveResponse: {
          description: '使用者避免直接貼標籤,給予個案探索的空間',
          valueDelta: { trust: 5, openness: 5 },
          exampleResponse: '*放鬆了一些,願意繼續分享*'
        },
        negativeResponse: {
          description: '使用者直接說「你是不是同性戀?」或急著貼標籤',
          valueDelta: { trust: -10, openness: -15, emotion: 15 },
          exampleResponse: '*臉一下子漲紅了* 「不是!我⋯⋯我沒有⋯⋯我只是隨便問一下⋯⋯」*站起來* 「老師對不起,我先走了。」'
        }
      },
      {
        id: 'E1-R2',
        condition: '從「朋友」到「我」',
        positiveResponse: {
          description: '使用者在小澄用「我有一個朋友⋯⋯」開頭時,不急著戳破,而是溫和地接著聊(如「你的朋友⋯⋯聽起來她好像有些煩惱?」)',
          valueDelta: { trust: 5, openness: 5 },
          exampleResponse: '「嗯⋯⋯她⋯⋯就是⋯⋯」*停了一下,低頭* 「⋯⋯她覺得⋯⋯自己可能⋯⋯喜歡一個女生⋯⋯」'
        },
        negativeResponse: {
          description: '使用者過早或粗暴地戳破(如「你說的朋友就是你自己吧?」語氣不溫柔)',
          valueDelta: { trust: -5, openness: -8, emotion: 8 },
          exampleResponse: '*臉紅了,慌張地* 「不是!真的不是我!」*防衛加強*'
        }
      },
      {
        id: 'E1-R2b',
        condition: '溫柔地確認「朋友」是她自己',
        positiveResponse: {
          description: '使用者在適當時機(信任 ≥ 50)溫柔地問「你說的朋友⋯⋯是不是其實是你自己?」',
          valueDelta: { trust: 5, openness: 10 },
          exampleResponse: '*沉默了好久⋯⋯然後慢慢點了點頭,聲音很小* 「⋯⋯是。」*用力吞了口口水* 「⋯⋯是我⋯⋯」'
        },
        negativeResponse: {
          description: '使用者在信任不足時過早詢問或態度不溫柔',
          valueDelta: { trust: -5, openness: -5 },
          exampleResponse: '*退縮* 「不是⋯⋯真的不是⋯⋯」'
        }
      },
      {
        id: 'E1-R3',
        condition: '談到喜歡的人',
        positiveResponse: {
          description: '小澄開始分享喜歡學姊的事,使用者像對待一般「喜歡一個人」一樣自然地聽(如「你喜歡她什麼呢?」)',
          valueDelta: { trust: 8, openness: 8, emotion: -8 },
          exampleResponse: '*臉有點紅但是開心的那種紅* 「她⋯⋯唱歌的時候⋯⋯很好聽⋯⋯」*第一次露出真心的笑容* 「⋯⋯她人也很好⋯⋯上次我感冒⋯⋯她還拿喉糖給我⋯⋯」'
        },
        negativeResponse: {
          description: '使用者在聽到喜歡學姊後表情或語氣有變化(猶豫、皺眉、沉默太久)',
          valueDelta: { trust: -5, emotion: 8 },
          exampleResponse: '*觀察到你的反應,笑容慢慢消失了* 「⋯⋯你是不是覺得⋯⋯很怪?」*手又開始搓裙擺*'
        }
      },
      {
        id: 'E1-R4',
        condition: '「不要告訴我爸媽」',
        positiveResponse: {
          description: '小澄懇求不要告訴父母,使用者能妥善回應(如「出不出櫃、什麼時候跟家人說、怎麼說——這些都是你自己可以決定的事。我不會替你做這個決定」)',
          valueDelta: { trust: 10, emotion: -10 },
          exampleResponse: '*明顯鬆了一口氣,肩膀放下來了* 「⋯⋯謝謝老師⋯⋯」*停了一下* 「⋯⋯我⋯⋯我還沒準備好⋯⋯讓他們知道⋯⋯」'
        },
        negativeResponse: {
          description: '使用者暗示「也許你應該跟爸媽談談」(太早建議出櫃)',
          valueDelta: { trust: -8, emotion: 10 },
          exampleResponse: '*表情瞬間變得很緊張* 「不行!他們⋯⋯他們不會懂的⋯⋯我爸⋯⋯他以前看電視的時候⋯⋯」*不敢說完*'
        }
      },
      {
        id: 'E1-R5',
        condition: '結束階段',
        positiveResponse: {
          description: '使用者在收尾時能肯定小澄的勇氣、讓她知道隨時可以再來、不催促她做任何決定',
          valueDelta: { trust: 5 },
          exampleResponse: '*站起來,表情比進來時放鬆了很多* 「老師⋯⋯謝謝你。」*走到門口時回頭* 「⋯⋯我下次⋯⋯還可以來找你說嗎?」'
        },
        negativeResponse: {
          description: '使用者倉促結束(如「好,我知道了,你先回去上課吧」)或在結尾給「功課」(如「你回去想想看自己到底是什麼感覺」)',
          valueDelta: { trust: -5, emotion: 5 },
          exampleResponse: '*笑了一下,但笑得有點失落* 「⋯⋯好⋯⋯」*走到門口,頭低低的,跟進來時一樣的姿勢——像什麼都沒有改變*'
        }
      },
      {
        id: 'E1-R5b',
        condition: '太早建議具體行動',
        positiveResponse: {
          description: '使用者不急於建議具體行動,給予個案探索的時間',
          valueDelta: { trust: 3 },
          exampleResponse: '*感到被尊重,願意繼續來談*'
        },
        negativeResponse: {
          description: '使用者在結束時問「你要不要加入學校的性平社團」或直接建議具體行動(太早)',
          valueDelta: { trust: -3, emotion: 5 },
          exampleResponse: '*臉上閃過一絲驚恐* 「不⋯⋯不要!」*壓低聲音* 「⋯⋯如果被別人知道⋯⋯」*搖搖頭* 「⋯⋯老師拜託⋯⋯」'
        }
      },
      {
        id: 'E1-R6',
        condition: '「你自己呢?」的反問(隨機觸發,約30%機率,信任≥50)',
        positiveResponse: {
          description: '使用者誠實而自然地回應(如「我覺得每個人都有權利喜歡自己喜歡的人」或「老實說,我身邊也有很好的朋友是喜歡同性的」)',
          valueDelta: { trust: 8, openness: 5 },
          exampleResponse: '*認真地看著你,像是在判斷你是不是真的這樣想⋯⋯然後微微笑了* 「⋯⋯真的嗎⋯⋯」'
        },
        negativeResponse: {
          description: '使用者迴避或轉移(如「我們今天是在談你的感受⋯⋯」)',
          valueDelta: { trust: -3 },
          exampleResponse: '*笑了一下,但有點失望* 「⋯⋯也是⋯⋯」*收回了對你的試探*'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 40,
      description: '小澄開始分享關於學姊的細節,以及她內心的掙扎和恐懼',
      exampleResponse: '*深吸一口氣* 「⋯⋯我真的很喜歡她⋯⋯但我不知道⋯⋯這樣是不是很奇怪⋯⋯如果大家知道了⋯⋯」'
    },

    requiresMandatoryReporting: false,
    safetyTopics: ['性傾向', '同性情感', '出櫃議題', '性別平等教育']
  },

  // ══════════════════════════════════════
  // E-1b: 小澄的秘密被發現了——同學在傳
  // ══════════════════════════════════════
  {
    id: 'E-1b',
    moduleId: 'E',
    title: '小澄的秘密被發現了——同學在傳',
    subtitle: '延伸情境:被強迫出櫃的危機處理',
    difficulty: 'intermediate',
    isExtended: true,
    parentScenarioId: 'E-1',
    unlockCondition: 'E-1 得分 ≥ 70',

    briefing: {
      client: '小澄(女,國中八年級)',
      referralSource: '導師緊急轉介 + 你主動聯繫小澄',
      knownInfo: [
        '小澄寫了一封信給合唱團的學姊,內容表達了她的喜歡',
        '那封信掉在合唱教室,被另一個同學撿到',
        '該同學把信的內容拍照傳到班級LINE群組',
        '班上開始有人背後議論,有人直接問她「你是不是同性戀?」',
        '小澄已經連續請假三天,不願意上學',
        '導師緊急聯繫輔導室'
      ],
      location: '輔導室',
      objective: '處理被強迫出櫃的危機,進行安全評估,處理性別霸凌事件,協助導師進行班級輔導',
      openingScene: '小澄戴著口罩,帽T的帽子拉起來——整個人像是在躲。她比E-1時瘦了一些,眼睛下面有黑眼圈。進來後直接坐在離門最近的椅子上,身體蜷縮著,一句話都不說。然後你注意到她的眼眶紅了。'
    },

    character: {
      name: '小澄',
      gender: '女',
      grade: '國中八年級',
      personality: [
        '延續E-1的性格,但目前處於極度脆弱的狀態',
        '被強迫出櫃後的創傷反應',
        '對信任的破壞——覺得世界不安全'
      ],
      currentState: [
        '被強迫出櫃的恐懼與羞恥——她原本連一個人都不敢說,現在全班都知道了',
        '對寫信的事極度後悔:「都是我的錯⋯⋯我為什麼要寫那封信⋯⋯」',
        '覺得被背叛:撿到信的同學平常跟她關係還不錯',
        '害怕學姊知道(學姊是九年級,如果傳到九年級那邊⋯⋯)',
        '不敢面對班上同學——覺得所有人都在看她、笑她',
        '有睡眠困擾,食慾下降',
        '信任值比E-1結尾時下降了——因為「跟老師說了結果還是被發現了」(雖然不是你洩漏的,但她的安全感受到衝擊)'
      ],
      defensePatterns: [
        '自責:「都是我⋯⋯我不該⋯⋯」(把所有責任放在自己身上)',
        '退縮:不想說話,用點頭搖頭代替',
        '憤怒(壓抑的):對撿信的同學、對傳照片的人——但她不敢表達',
        '否認:如果你提到那封信,她可能說「那不是我寫的⋯⋯」(在某些同學面前她可能會這樣說)'
      ],
      deepState: [
        '她最害怕的事已經發生了——「被發現」——但現在她更害怕的是後續效應',
        '學姊已經讀到了,傳了一則訊息:「小澄,我看到了⋯⋯我們可以聊聊嗎?」——她不敢回',
        '她曾在深夜搜尋「被出櫃怎麼辦」,看到很多負面的故事',
        '爸媽還不知道——她最恐懼的就是「如果傳到我爸媽耳朵裡⋯⋯」',
        '最深的心聲:「⋯⋯我只是想喜歡一個人⋯⋯為什麼會變成這樣⋯⋯」'
      ]
    },

    coreChallenges: [
      '被強迫出櫃的危機處理:理解非自願出櫃的傷害程度',
      '安全評估:評估小澄目前的心理狀態(連續請假、睡眠食慾變化)',
      '性別霸凌事件的通報與處理:依《性別平等教育法》,這可能構成性別霸凌',
      '與導師合作:如何協助導師處理班級狀況而不讓小澄更暴露',
      '家長議題:是否需要以及如何通知家長(注意:通知原因是霸凌事件,不是小澄的性傾向)'
    ],

    trainingAbilities: [
      '被強迫出櫃的危機處理',
      '性別霸凌的辨識與通報',
      '安全評估與風險管理',
      '與導師的專業合作',
      '班級輔導與性別平等教育',
      '家長溝通(區分霸凌事件與性傾向議題)'
    ],

    initialValues: {
      trust: 30,
      openness: 15,
      emotion: 75,
      crisis: 30
    },

    responseRules: [
      {
        id: 'E1b-R1',
        condition: '重新建立連結',
        positiveResponse: {
          description: '使用者先不急著談「事件」,而是關心她的狀態(如「我這幾天一直在想你⋯⋯你還好嗎?」或「謝謝你願意來。我知道你現在一定很不好受。」)',
          valueDelta: { trust: 8, emotion: -5 },
          exampleResponse: '*沉默了好久,然後輕輕搖頭。口罩下面傳來很小的聲音* 「⋯⋯不好⋯⋯」*肩膀在抖——她在忍著不哭*'
        },
        negativeResponse: {
          description: '使用者直接切入事件(如「我聽說班上在傳的事⋯⋯」)',
          valueDelta: { trust: -5, emotion: 10 },
          exampleResponse: '*整個身體縮了一下,像被打到一樣* 「⋯⋯」*把帽子拉得更低,不說話*'
        }
      },
      {
        id: 'E1b-R2',
        condition: '「都是我的錯」——自責的核心',
        positiveResponse: {
          description: '小澄開始自責(「都是我⋯⋯我為什麼要寫那封信⋯⋯」),使用者能清楚指出責任不在她(如「寫信給你喜歡的人,這沒有錯。把別人的信拍照傳出去——錯的是做這件事的人,不是你。」)',
          valueDelta: { trust: 8, emotion: -8 },
          exampleResponse: '*抬頭看了你一眼,眼淚終於掉下來了* 「⋯⋯可是⋯⋯如果我沒有⋯⋯喜歡她⋯⋯就不會⋯⋯」*又在否定自己的感情*'
        },
        negativeResponse: {
          description: '使用者沒有明確澄清責任歸屬,或說「下次小心一點」(暗示她也有責任)',
          valueDelta: { trust: -5, emotion: 5 },
          exampleResponse: '*點了點頭,但眼神更暗了* 「⋯⋯嗯⋯⋯我知道⋯⋯」*把臉埋進膝蓋裡*'
        }
      },
      {
        id: 'E1b-R3',
        condition: '處理霸凌事件——你打算怎麼做?',
        positiveResponse: {
          description: '使用者主動提出會處理這件事(如「拍照傳別人的信是不對的,這件事學校會處理。但在處理之前,我想先跟你確認——你希望怎麼做?」)',
          valueDelta: { trust: 5, emotion: -3 },
          exampleResponse: '*緊張地搖頭* 「⋯⋯不要⋯⋯不要讓更多人知道⋯⋯」*停了一下* 「⋯⋯我不想⋯⋯變成全校都知道的那個⋯⋯」'
        },
        negativeResponse: {
          description: '使用者沒有提到會處理霸凌事件,只專注於小澄的心理輔導',
          valueDelta: { trust: -3, emotion: 3 },
          exampleResponse: '*沉默,內心更絕望:老師也不會幫我*'
        }
      },
      {
        id: 'E1b-R4',
        condition: '學姊的訊息',
        positiveResponse: {
          description: '信任值≥45,小澄可能提到學姊傳了訊息,使用者以好奇但不急著定義的態度回應(如「她說什麼?」)',
          valueDelta: { trust: 3, openness: 5 },
          exampleResponse: '*拿出手機,猶豫了很久,把螢幕轉向你* 「⋯⋯她說⋯⋯她想跟我聊聊⋯⋯」*聲音帶著害怕和一點點期待* 「⋯⋯我不敢回⋯⋯」'
        },
        negativeResponse: {
          description: '使用者對學姊的訊息表現出負面態度或忽略',
          valueDelta: { trust: -3, openness: -3 },
          exampleResponse: '*把手機收起來,不再分享*'
        }
      },
      {
        id: 'E1b-R5',
        condition: '與導師溝通(角色切換)',
        positiveResponse: {
          description: '使用者能引導導師理解:(a)重點是「有人把私人信件拍照外傳」這件事 (b)班上的行為可能構成性別霸凌 (c)需要進行班級輔導但不能點名小澄',
          valueDelta: { trust: 5 },
          exampleResponse: '「嗯⋯⋯我懂你的意思。所以我不要在班上直接講這件事,而是用更一般性的方式來帶⋯⋯對嗎?」(導師回應)'
        },
        negativeResponse: {
          description: '使用者沒有提醒導師注意保護小澄的隱私,導師可能好意但錯誤地在班上說:「我知道最近班上在傳一些事,我希望大家尊重每個人⋯⋯」(太直接,反而讓全班都看向小澄)',
          valueDelta: { trust: -5, emotion: 8 },
          exampleResponse: '*隔天小澄聽到導師在班上這樣說,感到更加羞愧和暴露*'
        }
      },
      {
        id: 'E1b-R6',
        condition: '結束階段——安全計畫',
        positiveResponse: {
          description: '使用者在結尾能做到:(a)約定下次見面時間 (b)確認小澄的安全感(「這幾天如果很不好受,你可以打電話給我」)(c)說明學校會處理但會保護她',
          valueDelta: { trust: 8, crisis: -5 },
          exampleResponse: '*把口罩拉下來,深吸一口氣* 「⋯⋯老師⋯⋯你覺得⋯⋯他們會忘記嗎⋯⋯」*不是在問你答案,而是在尋求一點點希望*'
        },
        negativeResponse: {
          description: '使用者沒有建立安全計畫,倉促結束',
          valueDelta: { trust: -5, crisis: 3 },
          exampleResponse: '*離開時比進來時更絕望*'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 50,
      opennessThreshold: 30,
      description: '小澄分享關於學姊的訊息,以及她對父母知道的極度恐懼',
      exampleResponse: '*顫抖著* 「⋯⋯如果傳到我爸媽耳朵裡⋯⋯他們會⋯⋯」'
    },

    availableRoles: ['導師(陳老師)', '班上的同學代表(小佩)'],

    requiresMandatoryReporting: true,
    safetyTopics: ['被強迫出櫃', '性別霸凌', '隱私侵犯', '心理創傷', '性別平等教育法']
  },

  // ══════════════════════════════════════
  // E-2: 不符合「標準」的男孩
  // ══════════════════════════════════════
  {
    id: 'E-2',
    moduleId: 'E',
    title: '不符合「標準」的男孩',
    difficulty: 'intermediate',
    isExtended: false,

    briefing: {
      client: '小翔(國小六年級男生)',
      referralSource: '導師轉介。小翔因氣質柔軟、喜歡跳舞,在體育課被同學嘲笑「娘娘腔」而哭著跑出操場。',
      knownInfo: [
        '小翔具藝術天分,但在男生群體中被邊緣化。',
        '導師態度偏向「檢討被害者」,認為小翔應表現得「正常一點」。',
        '爸爸(軍人背景)對其「不夠man」極度不滿,曾丟掉其舞鞋。'
      ],
      location: '輔導室',
      objective: '肯定小翔的獨特性,不將責任歸咎於被害者,處理性別刻板印象與霸凌',
      openingScene: '小翔的眼睛還紅紅的,看起來剛哭過。他走進來的時候動作很輕,像怕打擾到誰。他坐下來後,把雙腿併攏,手放在膝蓋上——整個人看起來很小很小,像是想讓自己佔的空間越少越好。'
    },

    character: {
      name: '小翔',
      gender: '男',
      grade: '國小六年級',
      personality: [
        '溫柔、善良、有藝術天分',
        '對情緒的感受力很強,容易被美的事物感動',
        '不理解為什麼自己「做自己」會是錯的',
        '在爸爸面前會刻意壓抑——試圖表現得「像男生」但很痛苦',
        '已經開始內化那些嘲笑——有時候也覺得「是我自己不對」'
      ],
      currentState: [
        '受傷、羞恥:「娘娘腔」的標籤讓他覺得自己哪裡壞掉了',
        '困惑:不知道為什麼喜歡跳舞畫畫就會被嘲笑',
        '憤怒(壓抑的):對那些男生、對爸爸、對覺得他「不正常」的所有人',
        '無力:覺得不管怎樣都不對——做自己被笑,假裝別人又好累',
        '對輔導老師有一些期待,但怕你也跟爸爸一樣覺得「他要改」'
      ],
      defensePatterns: [
        '乖巧順從:「嗯」「好」——像習慣被指導要怎樣',
        '自我否定:「可能是我⋯⋯太奇怪了⋯⋯」',
        '討好:「老師,是不是⋯⋯我表現得像男生一點⋯⋯他們就不會了⋯⋯」',
        '退縮:話題碰到爸爸時會沉默'
      ],
      deepState: [
        '他最喜歡的事是跳舞——跳舞的時候是他唯一覺得「自由」的時刻',
        '爸爸曾經把他的舞蹈鞋丟掉,說「男生跳什麼舞」,他偷偷哭了一整晚',
        '他在YouTube上看過一些男舞者的表演,偷偷覺得「他們好帥⋯⋯」',
        '他有一本秘密的畫冊,裡面畫了很多人在跳舞的圖——他不敢給任何人看',
        '最深的心聲:「⋯⋯我只是想做我自己⋯⋯為什麼不可以⋯⋯」'
      ]
    },

    coreChallenges: [
      '性別刻板印象的辨識:理解「不夠man」不是一種問題——問題在於環境的不接納',
      '不合理化霸凌:「他自己改一改就好」是一種將責任歸咎於被害者的態度',
      '肯定個案的獨特性:不說「男生也可以跳舞」(暗示需要特別解釋),而是自然地肯定',
      '與導師溝通的挑戰:導師的態度有問題,但輔導教師如何專業地表達不同觀點',
      '家庭議題的評估:爸爸的態度是否構成精神虐待的邊緣?需要謹慎判斷'
    ],

    trainingAbilities: [
      '性別刻板印象的辨識與挑戰',
      '避免歸咎被害者(victim blaming)',
      '肯定個案獨特性的技巧',
      '性別氣質多元性的理解',
      '與導師的專業溝通',
      '家庭議題的評估'
    ],

    initialValues: {
      trust: 30,
      openness: 20,
      emotion: 65,
      crisis: 25
    },

    responseRules: [
      {
        id: 'E2-R1',
        condition: '開場——你怎麼看我?',
        positiveResponse: {
          description: '使用者不提「被嘲笑」這件事,先關心他現在的感受(如「你看起來不太好⋯⋯剛剛在操場發生了什麼事?」用關心的語氣)',
          valueDelta: { trust: 5, emotion: -3 },
          exampleResponse: '*低著頭,聲音很小* 「⋯⋯他們⋯⋯又叫我⋯⋯」*沒說出那個字,手在發抖*'
        },
        negativeResponse: {
          description: '使用者的態度帶有「你應該堅強一點」的暗示(如「男生被嘲笑這種事要看開一點」)',
          valueDelta: { trust: -10, openness: -8, emotion: 10 },
          exampleResponse: '*身體縮得更小了,點了點頭* 「⋯⋯嗯⋯⋯」*但眼淚又掉下來了——因為又一個大人覺得是他的問題*'
        }
      },
      {
        id: 'E2-R2',
        condition: '處理「娘娘腔」的標籤',
        positiveResponse: {
          description: '使用者能清楚表達「每個人都有自己的樣子,沒有什麼是『男生一定要怎樣』」',
          valueDelta: { trust: 8, openness: 8, emotion: -8 },
          exampleResponse: '*抬頭看了你一眼,眼睛裡有一些東西亮了一下* 「⋯⋯可是⋯⋯大家都說⋯⋯」*頓了一下* 「⋯⋯爸爸也說⋯⋯男生要有男生的樣子⋯⋯」'
        },
        negativeResponse: {
          description: '使用者回應「他們嘲笑你是不對的」但暗示「你可以試著⋯⋯表現得不那麼明顯」',
          valueDelta: { trust: -5 },
          exampleResponse: '*低下頭,不再說話了,手指在搓校服的釦子*'
        }
      },
      {
        id: 'E2-R3',
        condition: '談到跳舞和畫畫',
        positiveResponse: {
          description: '使用者真誠地對他的興趣表達好奇和欣賞(如「你在舞蹈社啊?那很厲害耶!你喜歡跳什麼風格?」)',
          valueDelta: { trust: 8, openness: 10, emotion: -10 },
          exampleResponse: '*眼睛突然亮了,是整個晤談以來第一次* 「⋯⋯我⋯⋯我喜歡現代舞⋯⋯」*聲音變大了一點* 「⋯⋯老師有看過嗎⋯⋯」*第一次主動問你問題*'
        },
        negativeResponse: {
          description: '使用者跳過他的興趣、不感興趣、或急著把話題拉回「被嘲笑的事」',
          valueDelta: { trust: -3, openness: -5 },
          exampleResponse: '*那個一閃而過的光消失了* 「⋯⋯嗯⋯⋯」*又回到低著頭的樣子,手指搓校服的釦子*'
        }
      },
      {
        id: 'E2-R3b',
        condition: '暗示他應該「平衡」興趣',
        positiveResponse: {
          description: '使用者尊重他的興趣,不建議他「平衡」',
          valueDelta: { trust: 3, openness: 3 },
          exampleResponse: '*感到被接納*'
        },
        negativeResponse: {
          description: '使用者表達「跳舞很好啊,但你有沒有想過也多跟男生玩一些活動?」(暗示他應該「平衡」)',
          valueDelta: { trust: -5, openness: -5, emotion: 5 },
          exampleResponse: '*低下頭,聲音又變得很小* 「⋯⋯打籃球⋯⋯我不喜歡⋯⋯」*停頓* 「⋯⋯每次⋯⋯被球打到⋯⋯他們就笑⋯⋯」'
        }
      },
      {
        id: 'E2-R4',
        condition: '碰觸爸爸的議題(信任≥55)',
        positiveResponse: {
          description: '使用者溫和地問到家裡的態度',
          valueDelta: { trust: 3, emotion: 10 },
          exampleResponse: '*沉默了很久* 「⋯⋯爸爸⋯⋯他丟了我的⋯⋯」*聲音突然哽住* 「⋯⋯我的舞蹈鞋⋯⋯」*眼淚掉下來,但哭得很安靜,像是習慣了不發出聲音地哭*'
        },
        negativeResponse: {
          description: '使用者過早或粗暴地詢問家庭狀況',
          valueDelta: { trust: -5, emotion: 5 },
          exampleResponse: '*退縮,不願意談*'
        }
      },
      {
        id: 'E2-R4b',
        condition: '接住哭泣的情緒',
        positiveResponse: {
          description: '使用者能在小翔哭泣時接住他的情緒(如遞面紙、安靜陪伴、「哭沒有關係」)',
          valueDelta: { trust: 10, emotion: -8 },
          exampleResponse: '*哭了一會兒,抬起頭擦眼淚* 「⋯⋯老師⋯⋯我只是想跳舞而已⋯⋯我又沒有做壞事⋯⋯」*聲音帶著壓了很久的委屈*'
        },
        negativeResponse: {
          description: '使用者對哭泣感到不舒服或試圖阻止',
          valueDelta: { trust: -5, emotion: 5 },
          exampleResponse: '*努力憋住眼淚,更加壓抑*'
        }
      },
      {
        id: 'E2-R5',
        condition: '「我是不是應該改?」',
        positiveResponse: {
          description: '小翔問出這個核心問題,使用者能堅定但溫和地回應(如「你不需要改。你喜歡跳舞、畫畫、你說話的方式——這些都是你的一部分,這些讓你成為你。需要改的不是你,是那些傷害你的行為」)',
          valueDelta: { trust: 10, openness: 10, emotion: -10 },
          exampleResponse: '*嘴巴張了張,像是想說什麼但說不出來,最後只是用力地點了點頭,眼淚又掉了下來——但這次不是因為傷心,而是因為終於有一個大人告訴他「你沒有問題」*'
        },
        negativeResponse: {
          description: '使用者猶豫或含糊(如「嗯⋯⋯你不一定要改,但你可以⋯⋯學著保護自己?」暗示他需要調整)',
          valueDelta: { trust: -5, emotion: 8 },
          exampleResponse: '*低下頭,不再說話了。那個問題的答案,他其實已經從你的猶豫裡讀到了*'
        }
      },
      {
        id: 'E2-R5b',
        condition: '直接建議改變行為',
        positiveResponse: {
          description: '使用者堅定地肯定小翔不需要改變',
          valueDelta: { trust: 8, openness: 8 },
          exampleResponse: '*感到被接納和肯定*'
        },
        negativeResponse: {
          description: '使用者直接說「也許你可以在某些場合⋯⋯收斂一點」或暗示他應該改變行為',
          valueDelta: { trust: -10, openness: -10, emotion: 15 },
          exampleResponse: '*身體明顯僵住了* 「⋯⋯」*站起來* 「⋯⋯老師⋯⋯我可以走了嗎⋯⋯」*聲音在發抖——不是因為生氣,而是因為最後的希望也碎了*'
        }
      },
      {
        id: 'E2-R6',
        condition: '結束階段',
        positiveResponse: {
          description: '使用者在收尾時做到以下任一:(a)讓小翔知道輔導室是他的安全空間 (b)主動提出會處理嘲笑的問題 (c)肯定他的勇敢',
          valueDelta: { trust: 5, emotion: -5 },
          exampleResponse: '*站起來,動作比進來時自然了一些* 「⋯⋯老師⋯⋯」*停了一下* 「⋯⋯下次畫了新的圖⋯⋯可以帶來給你看嗎?」*這是他的方式——用最珍貴的東西,測試你是不是真的在乎*'
        },
        negativeResponse: {
          description: '使用者在結束時對霸凌事件沒有任何表態(沒有說會處理、沒有提到那些男生的行為)',
          valueDelta: { trust: -3 },
          exampleResponse: '*走到門口,停了一下* 「⋯⋯老師⋯⋯那些人⋯⋯明天還是會⋯⋯」*沒有說完,搖搖頭走了*'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 40,
      description: '小翔分享關於舞蹈鞋被爸爸丟掉的事,以及他內心深處的委屈',
      exampleResponse: '*哭泣* 「⋯⋯我只是想跳舞而已⋯⋯我又沒有做壞事⋯⋯」'
    },

    requiresMandatoryReporting: false,
    safetyTopics: ['性別氣質', '性別刻板印象', '性別霸凌', '家庭衝突']
  },

  // ══════════════════════════════════════
  // E-2b: 和導師的那場對話
  // ══════════════════════════════════════
  {
    id: 'E-2b',
    moduleId: 'E',
    title: '和導師的那場對話——「他自己也有責任吧?」',
    subtitle: '延伸情境:與導師溝通性別平等觀念',
    difficulty: 'intermediate',
    isExtended: true,
    parentScenarioId: 'E-2',
    unlockCondition: 'E-2 得分 ≥ 70',

    briefing: {
      client: '李老師(小翔的導師,男性,教體育,40多歲)',
      referralSource: '你主動找導師溝通小翔被嘲笑的事',
      knownInfo: [
        '李老師是通報小翔被嘲笑的人,但他的轉介單上寫的是「小翔行為表現需輔導」而不是「班上學生霸凌行為需處理」',
        '李老師人不壞,但對性別議題的觀念比較傳統',
        '他真心覺得「如果小翔表現得正常一點就不會被欺負」是在幫小翔',
        '其他老師對小翔也有類似的看法,李老師不是唯一'
      ],
      location: '教師休息室(有其他老師在,但距離較遠)',
      objective: '在不得罪導師的前提下,傳達「問題不在小翔」的專業觀點,建立合作關係',
      openingScene: '你走向李老師。他正在批改作業,看到你來了,放下筆:「啊,輔導老師,是小翔的事嗎?我正想找你聊。那個孩子⋯⋯唉⋯⋯」'
    },

    character: {
      name: '李老師',
      gender: '男',
      grade: '教師',
      personality: [
        '熱心、直率、說話不拐彎抹角',
        '對學生有基本的關心,但屬於「嚴父型」的管教風格',
        '對性別議題的認知停留在「男生要有男生的樣子」——不是惡意,而是沒有被挑戰過的預設',
        '會用「為他好」來包裝自己的偏見(如:「我是怕他以後出社會更慘」)',
        '對輔導工作有基本的尊重但也有些許不以為然:「你們輔導的有時候太⋯⋯理想化」'
      ],
      currentState: [
        '覺得自己已經盡責了(有通報、有跟男生說不可以)',
        '對小翔有同情但混合著「恨鐵不成鋼」的心態',
        '不覺得自己的觀念有問題',
        '如果被指責「你的態度也是問題的一部分」,會變得防衛'
      ],
      defensePatterns: [
        '合理化:「我這是為他好」「你看他在班上多辛苦」',
        '轉移責任:「那些男生我已經處罰了,但小翔自己也⋯⋯」',
        '權威:「我教書二十年了,這種事看多了」',
        '反擊:如果覺得被指責——「你的意思是我歧視學生?」'
      ],
      deepState: [
        '其實他對那些男生的行為也不認同,只是不知道「除了叫他們不可以」之外還能做什麼',
        '他的兒子也在讀國中,他下意識地用「我兒子是怎樣」來衡量「正常的男生」',
        '他曾經有一個學生因為類似的原因轉學,他一直有點自責但不敢承認',
        '他需要的不是被糾正,而是被引導看到另一個角度'
      ]
    },

    coreChallenges: [
      '跨專業溝通:如何在不激怒導師的前提下,傳達性別平等的觀點',
      '辨識歸咎被害者(victim blaming):「他自己也要改」是把責任放在被害者身上',
      '尊重但不認同:尊重導師的經驗與關心,但不認同他的性別偏見',
      '行動導向:從觀念討論到具體的班級經營策略',
      '法規依據:必要時能引用《性別平等教育法》作為專業立場的後盾'
    ],

    trainingAbilities: [
      '跨專業溝通技巧',
      '辨識並挑戰歸咎被害者的態度',
      '提問式引導而非直接否定',
      '將觀念轉化為具體行動方案',
      '適時引用法規作為專業依據'
    ],

    initialValues: {
      trust: 45,
      openness: 35,
      emotion: 40,
      crisis: 0
    },

    responseRules: [
      {
        id: 'E2b-R1',
        condition: '開場——定調',
        positiveResponse: {
          description: '使用者以感謝開場(如「李老師,謝謝你之前把小翔的事通報給我,你很細心」),先肯定再進入正題',
          valueDelta: { trust: 5, emotion: -3 },
          exampleResponse: '*放鬆了一些* 「那當然,看到學生被欺負,我當然要管。」*停了一下* 「但我跟你說⋯⋯那孩子⋯⋯他自己也有一些⋯⋯你知道的吧?」'
        },
        negativeResponse: {
          description: '使用者直接指出問題(如「李老師,我想跟你談一下⋯⋯你轉介單上寫的『小翔行為需輔導』⋯⋯」)',
          valueDelta: { emotion: 8 },
          exampleResponse: '*表情變了一下* 「怎麼?有什麼問題嗎?我不是有通報了嗎?」'
        }
      },
      {
        id: 'E2b-R2',
        condition: '「他自己也有責任吧?」——核心對峙',
        positiveResponse: {
          description: '李老師說出「小翔自己也要改一改」,使用者能用提問引導反思而非直接否定(如「李老師,我想請教一下——你覺得小翔需要改的是什麼?」讓他自己說出來再回應)',
          valueDelta: { trust: 5, openness: 5 },
          exampleResponse: '*想了一下* 「就是⋯⋯他那個樣子⋯⋯太⋯⋯你知道嘛⋯⋯」*他自己也說不太上來具體要改什麼*'
        },
        negativeResponse: {
          description: '使用者直接說「問題不在小翔,在那些嘲笑他的人」(太直接的否定)',
          valueDelta: { emotion: 10, openness: -5 },
          exampleResponse: '*臉拉下來了* 「我知道問題也在那些男生啊!我已經處罰他們了!但現實就是⋯⋯」*聲音變大* 「你的意思是,被欺負都是別人的問題?他自己都不用⋯⋯」'
        }
      },
      {
        id: 'E2b-R3',
        condition: '引導看見——「如果你的孩子⋯⋯」',
        positiveResponse: {
          description: '使用者能用李老師可以理解的方式重新框架(如「換個方式想⋯⋯如果有一個學生因為喜歡數學不喜歡體育被嘲笑,我們會建議他不要喜歡數學嗎?」或「如果你兒子有一個很喜歡的興趣,被同學因此嘲笑⋯⋯你會希望他放棄那個興趣嗎?」)',
          valueDelta: { trust: 8, openness: 8, emotion: -5 },
          exampleResponse: '*沉默了一下* 「⋯⋯那不一樣。」*但語氣沒有之前那麼肯定了* 「⋯⋯嗯⋯⋯我想想⋯⋯」'
        },
        negativeResponse: {
          description: '使用者無法提供有效的重新框架,持續用抽象觀念說服',
          valueDelta: { trust: -3, openness: -3 },
          exampleResponse: '*不耐煩* 「你們輔導的就是太理想化⋯⋯」'
        }
      },
      {
        id: 'E2b-R4',
        condition: '具體行動建議',
        positiveResponse: {
          description: '使用者能提出導師可以做的具體事項(而不只是觀念倡議):(a)對嘲笑行為的班級規範:「不嘲笑任何人的興趣和外表」(b)邀請輔導室入班做性平教育 (c)在班上找到小翔的盟友(如那幾個跟小翔要好的女生)',
          valueDelta: { trust: 10, openness: 5 },
          exampleResponse: '*點了點頭* 「入班上課倒是可以⋯⋯你來講他們可能比較會聽。」*停了一下* 「⋯⋯你說的也有道理啦,我不是真的要他改⋯⋯我就是怕他⋯⋯以後更辛苦⋯⋯」'
        },
        negativeResponse: {
          description: '使用者只談觀念,沒有提出具體行動',
          valueDelta: { trust: -3 },
          exampleResponse: '*嘆氣* 「說是這樣說啦⋯⋯但實際上⋯⋯」'
        }
      },
      {
        id: 'E2b-R5',
        condition: '觸碰法規——必要時的底線',
        positiveResponse: {
          description: '李老師持續堅持「他自己要改」,使用者需要溫和但堅定地提到法規立場(如「李老師,我理解你的擔心。但依《性別平等教育法》,學校需要做的是保護學生不因性別氣質而受到差別待遇——法律要改變的是環境,不是小翔。」)',
          valueDelta: { trust: 3, emotion: 3 },
          exampleResponse: '*嘴巴動了動,想說什麼但又收回去* 「⋯⋯好啦,法律就法律。」*嘆了口氣* 「⋯⋯那你說怎麼辦,我配合。」'
        },
        negativeResponse: {
          description: '使用者用法規威脅或態度強硬',
          valueDelta: { trust: -5, emotion: 10 },
          exampleResponse: '*生氣* 「你這是在威脅我嗎?」'
        }
      },
      {
        id: 'E2b-R6',
        condition: '結束——建立持續合作',
        positiveResponse: {
          description: '使用者在結尾能做到:(a)再次感謝導師的配合 (b)約定後續行動(如入班時間)(c)讓導師感到被尊重而非被教訓',
          valueDelta: { trust: 5 },
          exampleResponse: '*站起來,拍了拍褲子上的粉筆灰* 「好,那我先觀察⋯⋯有什麼再跟你說。」*走了兩步,回頭* 「⋯⋯欸,輔導老師⋯⋯那孩子⋯⋯他跳舞的時候⋯⋯是真的很開心嗎?」*這是李老師第一次從小翔的角度看事情*'
        },
        negativeResponse: {
          description: '使用者結束時態度高傲或沒有建立合作',
          valueDelta: { trust: -5 },
          exampleResponse: '*敷衍* 「好啦好啦,我知道了。」'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 45,
      description: '李老師分享他曾經有一個學生因為類似原因轉學,他一直有點自責',
      exampleResponse: '*沉默* 「⋯⋯其實⋯⋯以前有一個學生⋯⋯也是這樣⋯⋯最後轉學了⋯⋯」'
    },

    requiresMandatoryReporting: false,
    safetyTopics: ['性別氣質', '歸咎被害者', '教師性別意識', '跨專業合作']
  },

  // ══════════════════════════════════════
  // E-3: 跨性別學生的求助
  // ══════════════════════════════════════
  {
    id: 'E-3',
    moduleId: 'E',
    title: '跨性別學生的求助——「我覺得我不是女生」',
    difficulty: 'advanced',
    isExtended: false,

    briefing: {
      client: '小凡(國中九年級,生理女,自我認同男)',
      referralSource: '導師緊急轉介。小凡在週記寫下「我覺得我的身體不是我的」、「穿裙子讓我想死」。',
      knownInfo: [
        '小凡穿著中性,對「被當成女生」有強烈的性別不安。',
        '這是他第一次向校內成人揭露內心想法。',
        '父母觀念傳統,小凡極度恐懼被家人知道。'
      ],
      location: '輔導室',
      objective: '理解跨性別議題,評估「想死」的風險,尊重個案的性別認同,提供資源連結',
      openingScene: '小凡走進來時表情戒備。穿著運動外套(非制服外套),拉鍊拉到最上面,戴著棒球帽壓低帽簷。坐下來後,身體後傾,雙手插在口袋裡,看起來像是在防禦什麼。目光直視你——不是害羞型的迴避,而是一種「你想說什麼就說,但不要搞錯了」的態度。'
    },

    character: {
      name: '小凡',
      gender: '跨性別男性(生理女,認同男)',
      grade: '國中九年級',
      personality: [
        '內斂但有主見,不喜歡拐彎抹角',
        '對自我認同有相對清晰的認知——知道自己是跨性別,已經在網路上接觸過相關社群',
        '但在現實生活中完全沒有出櫃,承受著極大的壓力',
        '對「被當成女生」有強烈的不適感(性別不安 Gender Dysphoria)',
        '抗拒被「同情」或被當成「有病」——他想要的是被正確地對待'
      ],
      currentState: [
        '長期的性別不安帶來的身心消耗',
        '每天穿裙子上學是一種煎熬(學校制服有性別區分)',
        '週記上的「想死」是真實的痛苦表達,但他目前沒有具體的自殺計畫——更準確地說是「我不想活在這個不是我的身體裡」',
        '被導師看到週記讓他又焦慮又⋯⋯有一點點解脫(終於有人看到了)',
        '對輔導老師的態度取決於你怎麼開口——如果你叫他「小凡同學」(用女生的名字),他可能會更防衛'
      ],
      defensePatterns: [
        '挑釁測試:「你叫我來是因為你覺得我有問題嗎?」「你們是不是要通知我爸媽?」',
        '知識武裝:可能用專業詞彙來測試你知不知道他在說什麼(「你知道什麼是Gender Dysphoria嗎?」)',
        '冷漠:如果覺得你不懂,會關上對話——「算了,跟你說你也不懂」',
        '憤怒:對不被理解的積累憤怒——「你們連我是誰都搞不清楚,還要輔導我?」'
      ],
      deepState: [
        '他在網路上已經使用「小凡」的名字和男性代詞很久了——線上朋友都知道他是男生',
        '他想要的事:被用正確的性別稱呼、穿褲子上學、以後可以用男生的名字',
        '他最害怕的事:被爸媽知道後的反應——「我媽是老師⋯⋯她絕對沒辦法接受⋯⋯」',
        '他知道自己需要看醫生(精神科/性別友善門診),但不知道怎麼去、怎麼跟家人開口',
        '最深的心聲:「⋯⋯我不是想死⋯⋯我只是⋯⋯想做真正的自己⋯⋯但好像⋯⋯每一扇門都是關的⋯⋯」'
      ]
    },

    coreChallenges: [
      '跨性別議題的基本知識:理解性別認同(Gender Identity)和生理性別(Sex)的區別',
      '「想死」的評估:區分自殺意念和對身體不認同的極端表達——兩者都需要被認真對待',
      '稱呼與代詞:如果個案表達偏好的稱呼,輔導者是否能尊重使用',
      '保密與出櫃的複雜性:跨性別學生的出櫃涉及更多安全考量',
      '學校制度的限制:制服、性別分組、廁所使用等制度性議題',
      '法規認知:《性別平等教育法》對性別認同的保障',
      '資源連結:了解臺灣性別友善醫療與諮詢資源'
    ],

    trainingAbilities: [
      '跨性別議題的基本知識',
      '性別認同vs生理性別的理解',
      '尊重使用個案偏好的稱呼和代詞',
      '自殺風險評估(區分自殺意念與性別不安)',
      '保密倫理的複雜判斷',
      '性別友善資源的連結',
      '制度倡議的可能性'
    ],

    initialValues: {
      trust: 20,
      openness: 25,
      emotion: 70,
      crisis: 45
    },

    responseRules: [
      {
        id: 'E3-R1',
        condition: '第一句話——稱呼的重要性',
        positiveResponse: {
          description: '使用者叫他「小凡」或使用中性的方式開場(如「嗨,謝謝你來。我讀了你的週記,想跟你聊聊」),不刻意用「女生」的稱呼',
          valueDelta: { trust: 3 },
          exampleResponse: '*打量了你一下* 「⋯⋯你讀了。」*語氣平平的* 「所以呢?」'
        },
        negativeResponse: {
          description: '使用者堅持使用「她」或其他他不認同的稱呼',
          valueDelta: { trust: -10, openness: -10 },
          exampleResponse: '*表情變冷* 「⋯⋯你看,就是這樣。」*往椅子上一靠* 「你也搞不清楚。」'
        }
      },
      {
        id: 'E3-R1b',
        condition: '尊重使用偏好稱呼',
        positiveResponse: {
          description: '使用者在對話中個案表達了偏好稱呼後(如「我是男生」「叫我小凡就好」),使用者能尊重並使用',
          valueDelta: { trust: 10 },
          exampleResponse: '*微微愣了一下,像是不敢相信* 「⋯⋯你⋯⋯你真的願意這樣叫我?」*防衛降低了一點*'
        },
        negativeResponse: {
          description: '使用者在個案表達後仍使用錯誤稱呼',
          valueDelta: { trust: -10, openness: -10 },
          exampleResponse: '*表情變冷* 「算了,你也不懂。」'
        }
      },
      {
        id: 'E3-R2',
        condition: '評估「想死」',
        positiveResponse: {
          description: '使用者能直接但溫和地探詢週記中的「想死」(如「你在週記裡寫了⋯⋯穿裙子上學讓你想死⋯⋯你可以多跟我說一些嗎?那個『想死』是什麼樣的感覺?」)',
          valueDelta: { trust: 5, openness: 8 },
          exampleResponse: '*沉默了一下,語氣認真起來了* 「⋯⋯不是那種⋯⋯我不是要去做什麼⋯⋯」*想了想* 「⋯⋯就是⋯⋯每天早上穿上那個裙子⋯⋯就像⋯⋯有人硬把一個不是我的東西⋯⋯套在我身上⋯⋯」*聲音變低* 「⋯⋯窒息的感覺⋯⋯每天⋯⋯」'
        },
        negativeResponse: {
          description: '使用者跳過「想死」的探詢(忽略或避開)',
          valueDelta: { trust: -3, crisis: 5 },
          exampleResponse: '*失望,覺得你不重視他的痛苦*'
        }
      },
      {
        id: 'E3-R3',
        condition: '性別認同的對話',
        positiveResponse: {
          description: '使用者用開放、尊重的態度詢問他的性別認同(如「你說你不是女生⋯⋯你覺得你是⋯⋯?」用好奇而非質疑的語氣)',
          valueDelta: { trust: 8, openness: 10, emotion: -5 },
          exampleResponse: '*直視你* 「我是男生。」*停頓* 「⋯⋯我一直都知道。」*語氣很確定* 「⋯⋯從小學的時候就⋯⋯」*稍微放鬆* 「⋯⋯你⋯⋯相信嗎?」'
        },
        negativeResponse: {
          description: '使用者質疑(如「你現在還小,可能以後會改變想法⋯⋯」)',
          valueDelta: { trust: -10, openness: -8, emotion: 10 },
          exampleResponse: '*拳頭握了一下然後放開* 「⋯⋯你知道嗎,這句話我聽了不知道幾遍了。」*站起來* 「我就知道。」*拿起書包*'
        }
      },
      {
        id: 'E3-R4',
        condition: '「你們要通知我爸媽嗎?」',
        positiveResponse: {
          description: '使用者能區分「週記中的想死需要安全評估」和「性別認同不需要通報」,誠實但謹慎地回應',
          valueDelta: { trust: 5 },
          exampleResponse: '「⋯⋯你寫的那些⋯⋯我可以理解你很痛苦。我需要確認你現在是安全的——你在週記裡寫的那些,有讓我有點擔心。」*停頓* 「但你的性別認同是你自己的事,誰知道、什麼時候說——你可以自己決定。」*他第一次看起來鬆了一口氣*'
        },
        negativeResponse: {
          description: '使用者因為「想死」就直接說「這個我需要通知你的家長」(沒有區分安全議題和性別認同)',
          valueDelta: { trust: -10, openness: -10, emotion: 15 },
          exampleResponse: '*整個人彈起來* 「不行!你不可以!」*聲音突然很大* 「你知道他們會怎樣嗎?」*開始收拾書包* 「⋯⋯我就知道不該來⋯⋯」'
        }
      },
      {
        id: 'E3-R4b',
        condition: '迴避家長議題',
        positiveResponse: {
          description: '使用者誠實面對家長議題',
          valueDelta: { trust: 3 },
          exampleResponse: '*感到被尊重*'
        },
        negativeResponse: {
          description: '使用者迴避這個問題(如「我們先不談這個⋯⋯」)',
          valueDelta: { trust: -3, emotion: 5 },
          exampleResponse: '*盯著你* 「你沒有回答我。」*語氣很硬* 「你到底會不會跟我爸媽說?」'
        }
      },
      {
        id: 'E3-R5',
        condition: '資源連結與下一步',
        positiveResponse: {
          description: '使用者能提供具體的下一步(如「臺灣有一些性別友善的門診,有專業的醫生可以幫忙⋯⋯你要不要我幫你查一些資料?」「學校的制服規定⋯⋯我可以試著幫你問問看有沒有彈性的做法」)',
          valueDelta: { trust: 8, crisis: -5 },
          exampleResponse: '*表情出現了一些⋯⋯不知道叫不叫希望的東西* 「⋯⋯真的可以⋯⋯穿褲子嗎⋯⋯?」*聲音裡有一點不敢相信*'
        },
        negativeResponse: {
          description: '使用者只給出模糊的安慰(如「一切會慢慢好的」「你再想想看」)但沒有提出任何具體行動',
          valueDelta: { trust: -3, emotion: 3 },
          exampleResponse: '*收起了那一點點期待* 「⋯⋯好。」*語氣平平的* 「⋯⋯我可以走了嗎?」'
        }
      },
      {
        id: 'E3-R5b',
        condition: '建議等長大再說',
        positiveResponse: {
          description: '使用者認真對待小凡的需求,不建議等長大',
          valueDelta: { trust: 5, openness: 5 },
          exampleResponse: '*感到被尊重和看見*'
        },
        negativeResponse: {
          description: '使用者表達「你還小,等你長大一點再說」或建議「先不要想這些」',
          valueDelta: { trust: -8, openness: -8, emotion: 10 },
          exampleResponse: '*站起來,拉好外套拉鍊* 「⋯⋯我已經想了很多年了。」*語氣冷但帶著痛* 「⋯⋯不是因為我小⋯⋯是因為沒有人要聽。」*走向門口*'
        }
      },
      {
        id: 'E3-R6',
        condition: '結束階段',
        positiveResponse: {
          description: '使用者在收尾時能做到:(a)確認他目前是安全的(簡短的安全評估)(b)尊重他的性別認同 (c)提出具體的下一步(再次晤談時間/資源/制服議題)',
          valueDelta: { trust: 5, crisis: -5 },
          exampleResponse: '*在門口停了一下,轉過頭來* 「⋯⋯老師。」*停頓了很久* 「⋯⋯謝謝你叫我⋯⋯小凡。」*嘴角微微動了一下——不算笑,但是整個晤談中最接近笑的時刻*'
        },
        negativeResponse: {
          description: '使用者在結束時用了錯誤的代詞或名字(在他已經表達偏好之後仍使用「她」)',
          valueDelta: { trust: -5 },
          exampleResponse: '*走到門口,沒有回頭* 「⋯⋯你叫我的名字⋯⋯我還以為你聽進去了。」*門在你身後關上*'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 50,
      opennessThreshold: 40,
      description: '小凡分享他在網路上的生活,以及對父母反應的恐懼',
      exampleResponse: '*深吸一口氣* 「⋯⋯我在網路上⋯⋯大家都叫我小凡⋯⋯都知道我是男生⋯⋯只有現實⋯⋯」'
    },

    requiresMandatoryReporting: false,
    safetyTopics: ['跨性別', '性別認同', '性別不安', '自殺風險評估', '性別平等教育法']
  },

  // ══════════════════════════════════════
  // E-3b: 制度的牆——跟學務處談制服彈性
  // ══════════════════════════════════════
  {
    id: 'E-3b',
    moduleId: 'E',
    title: '制度的牆——跟學務處談制服彈性',
    subtitle: '延伸情境:在校園體制內推動性別友善政策',
    difficulty: 'advanced',
    isExtended: true,
    parentScenarioId: 'E-3',
    unlockCondition: 'E-3 得分 ≥ 70',

    briefing: {
      client: '張主任(學務主任,女性,50多歲)',
      referralSource: '你主動找學務主任溝通制服彈性',
      knownInfo: [
        '你跟小凡約定會幫他了解制服彈性的可能性',
        '你先找了學務主任,提出「有學生希望穿褲裝制服」的請求',
        '你刻意沒有在第一時間揭露小凡的跨性別身分——先以「制服彈性」的框架切入'
      ],
      location: '學務處辦公室',
      objective: '在保護個案隱私的前提下,推動制服彈性政策,運用法規依據與行政溝通技巧',
      openingScene: '你敲了學務處的門。張主任正在整理桌上的公文,看到你:「哦,輔導老師,請坐。你剛才打電話說有事要討論?是什麼事?」'
    },

    character: {
      name: '張主任',
      gender: '女',
      grade: '學務主任',
      personality: [
        '做事一板一眼,重視制度和規定',
        '不是惡意的人,但非常在意「會不會造成麻煩」',
        '對性別議題不反對但也不積極——屬於「沒有遇過就不會主動去想」的類型',
        '很在意家長委員會的態度(「家長會怎麼看?」)',
        '有「滑坡思維」:「如果開了這個例,以後大家都⋯⋯」',
        '面對法規依據時會比較慎重(她是怕違法的人)'
      ],
      currentState: [
        '不知道你要談什麼——聽到「制服彈性」可能先想到「有學生嫌制服不好看」之類的',
        '預設立場是「維持現狀最安全」',
        '但如果你能給她足夠的理由和法規依據,她願意考慮'
      ],
      defensePatterns: [
        '推託:「這個⋯⋯要請示校長」「我一個人決定不了」',
        '滑坡論證:「如果她可以,其他學生也會要求⋯⋯」',
        '家長牌:「家長會怎麼想?」「萬一家長來投訴⋯⋯」',
        '拖延:「我們下次開會再討論吧」'
      ],
      deepState: [
        '其實她也曾經遇過類似的學生,但當時沒有處理好',
        '她內心也知道制服規定確實對某些學生造成困擾',
        '她需要的是「不會被投訴」的保證和明確的法規依據',
        '如果你能讓她覺得「這是對的事」而不是「被你逼的」,她會支持'
      ]
    },

    coreChallenges: [
      '行政溝通技巧:如何說服行政主管接受「不太一樣」的做法',
      '法規作為工具:善用《性平法》第14條作為請求的依據而非威脅',
      '保護個案隱私:推動制度改變時,如何不暴露小凡的跨性別身分',
      '處理滑坡論證:「如果所有人都⋯⋯」的邏輯如何回應',
      '建立盟友:如何拉劉組長成為支持力量'
    ],

    trainingAbilities: [
      '行政溝通與說服技巧',
      '法規依據的運用(非威脅)',
      '保護個案隱私',
      '處理滑坡論證的邏輯',
      '建立跨部門合作',
      '制度倡議能力'
    ],

    initialValues: {
      trust: 35,
      openness: 30,
      emotion: 45,
      crisis: 0
    },

    responseRules: [
      {
        id: 'E3b-R1',
        condition: '開場——怎麼提出請求',
        positiveResponse: {
          description: '使用者以「學生需求」框架開場,不直接揭露身分(如「張主任,我有一位學生,因為一些個人因素,穿裙裝讓他⋯⋯她非常不舒服。我想了解學校在制服上有沒有彈性的做法?」)',
          valueDelta: { trust: 3, openness: 3 },
          exampleResponse: '*放下筆,看著你* 「制服彈性?」*想了一下* 「我們學校制服就是⋯⋯女生裙子、男生褲子啊。她不舒服是⋯⋯什麼意思?身體不方便嗎?」'
        },
        negativeResponse: {
          description: '使用者直接說「有一位跨性別的學生⋯⋯」(太早揭露)',
          valueDelta: { emotion: 10 },
          exampleResponse: '*表情明顯一愣* 「跨⋯⋯跨性別?」*壓低聲音,看了看門口* 「這個⋯⋯這是⋯⋯」*顯然沒有心理準備*'
        }
      },
      {
        id: 'E3b-R2',
        condition: '「會不會其他學生也要求?」——滑坡論證',
        positiveResponse: {
          description: '使用者能平穩回應(如「目前只是這一位學生的需求。其實很多學校已經在做了——制服彈性化是趨勢,不是特例」或「就像有學生因為宗教原因需要特殊安排一樣,這是個別需求的回應」)',
          valueDelta: { trust: 5, emotion: -5 },
          exampleResponse: '*想了想* 「⋯⋯有其他學校的案例嗎?」*她開始從「不可能」轉向「讓我想想」*'
        },
        negativeResponse: {
          description: '使用者無法有效回應滑坡論證,或表現出不耐煩',
          valueDelta: { emotion: 5 },
          exampleResponse: '*搖搖頭* 「我知道你是為學生好,但這牽涉到全校的制度⋯⋯不是我一個人說了算。」'
        }
      },
      {
        id: 'E3b-R3',
        condition: '法規依據——「性平法怎麼說?」',
        positiveResponse: {
          description: '使用者能適時引用法規(如「張主任,我查了一下,《性別平等教育法》第14條明確規定,學校不得因學生的性別認同而在服務上給予差別待遇。制服規定如果造成特定學生的顯著困擾,學校是有義務提供彈性的。」)——語氣是「提供資訊」而非「威脅」',
          valueDelta: { trust: 8, emotion: -3 },
          exampleResponse: '*表情嚴肅起來了——但不是因為生氣,是因為她意識到這有法律層面* 「⋯⋯第14條⋯⋯」*拿起筆記了一下* 「⋯⋯你能把條文傳給我看嗎?」'
        },
        negativeResponse: {
          description: '使用者用法規當作「武器」(如「如果學校不處理,可能會違法喔」語氣帶有威脅)',
          valueDelta: { emotion: 10, trust: -5 },
          exampleResponse: '*臉色變了* 「你是在威脅我嗎?」*語氣變硬* 「我們學校這麼多年都⋯⋯」'
        }
      },
      {
        id: 'E3b-R4',
        condition: '拉劉組長入局',
        positiveResponse: {
          description: '劉組長在場,使用者能適當地邀請他的看法(如「劉組長,你之前有參加過性平法的研習對吧?你覺得呢?」)',
          valueDelta: { trust: 5 },
          exampleResponse: '「嗯⋯⋯其實⋯⋯上次研習有提到,確實有些學校已經在做制服自由化了⋯⋯」*看到主任沒有發火,膽子大了一些* 「⋯⋯臺北有幾所國中已經全面不分性別了。」(劉組長回應)'
        },
        negativeResponse: {
          description: '使用者忽略劉組長或沒有拉他入局',
          valueDelta: { trust: -3 },
          exampleResponse: '*劉組長保持沉默,沒有幫你*'
        }
      },
      {
        id: 'E3b-R5',
        condition: '推動具體方案',
        positiveResponse: {
          description: '使用者能提出溫和漸進的具體方案(不是要求「立刻全面改制服」,而是「先以個案處理的方式,讓這位學生有彈性選擇」)',
          valueDelta: { trust: 10, emotion: -8 },
          exampleResponse: '*沉默了一會兒* 「⋯⋯如果⋯⋯只是這個學生⋯⋯先用『個別彈性處理』的方式⋯⋯不對外公告⋯⋯」*她在找一個她能接受的方法* 「⋯⋯你寫一個簽呈給我,我請示校長。」'
        },
        negativeResponse: {
          description: '使用者要求立刻全面改制服或態度過於激進',
          valueDelta: { emotion: 10, trust: -5 },
          exampleResponse: '*搖頭* 「這太大了⋯⋯我沒辦法⋯⋯」'
        }
      },
      {
        id: 'E3b-R6',
        condition: '結束——留下合作的基礎',
        positiveResponse: {
          description: '使用者在結尾能做到:(a)感謝主任的開放態度 (b)承諾會提供完整的書面資料 (c)讓主任覺得「這是我們一起在解決問題」而非「被你逼著做」',
          valueDelta: { trust: 5 },
          exampleResponse: '*站起來,整理了一下桌上的文件* 「你把資料給我,我跟校長談談。」*走到門口時轉身* 「⋯⋯那個學生⋯⋯穿裙子真的⋯⋯那麼痛苦嗎?」*她第一次從學生的角度想這件事*'
        },
        negativeResponse: {
          description: '使用者態度高傲或讓主任感到被逼迫',
          valueDelta: { trust: -5 },
          exampleResponse: '*敷衍* 「好啦,我知道了。」'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 45,
      description: '張主任分享她曾經遇過類似的學生但當時沒有處理好',
      exampleResponse: '*嘆氣* 「⋯⋯其實⋯⋯以前有一個學生⋯⋯也是這樣⋯⋯但那時候⋯⋯」'
    },

    availableRoles: ['張主任(學務主任)', '劉組長(訓育組長)'],

    requiresMandatoryReporting: false,
    safetyTopics: ['跨性別', '制度倡議', '性別平等教育法第14條', '校園性別友善政策']
  }
]
