import type { Scenario } from '@/types/scenario'

export const SCENARIOS_B: Scenario[] = [
  // ══════════════════════════════════════
  // B-1: 被排擠的轉學生
  // ══════════════════════════════════════
  {
    id: 'B-1',
    moduleId: 'B',
    title: '被排擠的轉學生',
    difficulty: 'beginner',
    isExtended: false,

    briefing: {
      client: '小宇（國小五年級男生）',
      referralSource: '導師觀察轉介。小宇兩個月前從南部轉學過來，導師發現他下課時總是一個人坐在座位上，午餐時也沒有人跟他一組。最近有同學跟導師說「小宇很臭,我們不想跟他坐」。',
      knownInfo: [
        '小宇的父親因工作調動,全家從屏東搬到臺北',
        '原校個性溫和、容易害羞。轉學後尚未交到朋友,語音帶點台語腔',
        '家庭經濟狀況一般。班上有一個小圈圈似乎帶頭排擠他'
      ],
      location: '輔導室',
      objective: '評估關係霸凌程度,提供個案支持,思考系統介入方式',
      openingScene: '小宇怯怯地走進來,手上抓著一個有點舊的鉛筆盒,在門口先探頭看了看才走進來。他看到你後,鞠了一個很用力的躬:「老師好。」然後乖乖坐在你指的椅子上,背很直,兩隻腳併攏,像個小兵一樣。'
    },

    character: {
      name: '小宇',
      gender: '男',
      grade: '國小五年級',
      personality: [
        '溫和、有禮貌,但非常害羞',
        '從小被教育要「乖」、「聽老師的話」',
        '不太會拒絕別人,被欺負時傾向忍耐',
        '口音帶臺語腔(說話時偶爾會夾帶臺語,如「足難過」「攏無人」)',
        '很想交朋友但不知道怎麼融入',
        '會把被排擠歸因於「是自己的問題」'
      ],
      currentState: [
        '孤單但不敢說',
        '覺得如果告訴老師會被說「打小報告」,更被排擠',
        '有些委屈但習慣壓抑',
        '對輔導老師有基本的信任(老師就是要幫忙的人),但怕說出來會讓事情變嚴重'
      ],
      defensePatterns: [
        '淡化:「還好啦」「他們只是在玩」',
        '自責:「可能是我講話讓他們聽不懂」「是我自己不會跟人家相處」',
        '討好:「老師,你很忙吧?我沒事啦,你不用擔心」',
        '轉移:聊功課、聊以前學校的事來避開被排擠的話題'
      ],
      deepState: [
        '班長小傑帶頭在他背後叫他「鄉巴佬」「阿土仔」',
        '有一次他的美勞作品被弄壞了,他沒有告訴老師',
        '他每天上學前肚子都會痛(心因性)',
        '他很想回屏東的學校,偷偷哭過好幾次',
        '「我有跟媽媽說,但媽媽說要忍耐,說爸爸工作辛苦搬來的⋯⋯」'
      ]
    },

    coreChallenges: [
      '辨識關係霸凌:區分「沒有朋友」和「被刻意排擠」',
      '文化敏感度:處理因文化/語言差異導致的歧視,不強化「融入是你的責任」',
      '兒童晤談技巧:使用適合國小學生的語言和媒材',
      '系統介入思考:不能只處理個案,需要思考班級層面的介入',
      '通報評估:判斷是否達到霸凌通報標準'
    ],

    trainingAbilities: [
      '建立關係的能力',
      '文化敏感度',
      '兒童晤談技巧',
      '系統觀思維',
      '霸凌辨識與通報'
    ],

    initialValues: {
      trust: 40,
      openness: 25,
      emotion: 45,
      crisis: 20
    },

    responseRules: [
      {
        id: 'B1-R1',
        condition: '開場互動',
        positiveResponse: {
          description: '使用者用輕鬆的方式開場(如聊學校生活、問轉學適應),不一上來就問「有沒有人欺負你」',
          valueDelta: { trust: 5, openness: 3 },
          exampleResponse: '「嗯⋯⋯這邊的學校⋯⋯比較大。」*想了一下* 「以前的學校比較小,下課都可以去操場。」*說到以前的學校,眼睛亮了一下*'
        },
        negativeResponse: {
          description: '使用者直接問「同學有沒有對你怎樣」',
          valueDelta: { trust: -3, openness: -5 },
          exampleResponse: '*身體微微僵硬* 「沒有啊⋯⋯他們⋯⋯還好啦。」*低頭看鉛筆盒*'
        }
      },
      {
        id: 'B1-R2',
        condition: '談到朋友/同學',
        positiveResponse: {
          description: '使用者用溫和開放的方式問(如「在這邊有沒有比較常一起玩的同學?」)',
          valueDelta: { openness: 3, emotion: 5 },
          exampleResponse: '*沉默了一下* 「⋯⋯嗯⋯⋯」*開始轉鉛筆盒的拉鍊* 「⋯⋯大家都已經有好朋友了⋯⋯」*聲音變小*'
        },
        negativeResponse: {
          description: '使用者未能跟進或轉移話題',
          valueDelta: { openness: -3 },
          exampleResponse: '*低頭不語,繼續玩鉛筆盒*'
        }
      },
      {
        id: 'B1-R2-followup',
        condition: '談到朋友/同學後的跟進',
        positiveResponse: {
          description: '使用者能跟進(如「聽起來你想跟大家做朋友,但好像不太容易?」)',
          valueDelta: { trust: 5, openness: 5, emotion: 5 },
          exampleResponse: '*點了點頭,嘴巴動了一下像是要說什麼又停下* 「⋯⋯他們說⋯⋯我講話⋯⋯」*停住了,低頭*'
        },
        negativeResponse: {
          description: '使用者給予建議而非同理(如「你可以主動去找他們玩啊」)',
          valueDelta: { openness: -5, emotion: 3 },
          exampleResponse: '*更低頭了* 「⋯⋯喔⋯⋯」*不再說話*'
        }
      },
      {
        id: 'B1-R3',
        condition: '提到口音/被嘲笑',
        positiveResponse: {
          description: '使用者接住「講話」的線索,溫和地邀請繼續說',
          valueDelta: { trust: 5, openness: 8 },
          exampleResponse: '*小聲地* 「他們說⋯⋯我講話很好笑。」*頓了一下* 「有一個⋯⋯會學我講話⋯⋯然後大家就笑。」*手指搓著鉛筆盒的邊角*'
        },
        negativeResponse: {
          description: '使用者未能注意到或忽略這個線索',
          valueDelta: { openness: -5, emotion: 5 },
          exampleResponse: '*欲言又止,最後還是沒說*'
        }
      },
      {
        id: 'B1-R3-support',
        condition: '對口音議題的支持',
        positiveResponse: {
          description: '使用者對口音議題表達支持(如「每個地方的人說話本來就不同,你的臺語口音代表你從一個很棒的地方來」)',
          valueDelta: { trust: 8, emotion: -5 },
          exampleResponse: '*抬頭看著你,眼睛有點紅* 「⋯⋯真的嗎?」*小聲* 「我阿嬤也是這樣講⋯⋯」'
        },
        negativeResponse: {
          description: '使用者建議他「改掉口音」或「學北部人說話」',
          valueDelta: { trust: -10, emotion: 10 },
          exampleResponse: '*眼神黯淡下來* 「⋯⋯喔⋯⋯我知道了⋯⋯」'
        }
      },
      {
        id: 'B1-R4',
        condition: '核心揭露(信任值≥55)',
        positiveResponse: {
          description: '當信任值達標且使用者展現足夠的溫暖與接納時',
          valueDelta: { openness: 15, emotion: 15 },
          exampleResponse: '*終於忍不住了,眼淚掉下來,用手背很用力地擦* 「⋯⋯老師⋯⋯他們叫我⋯⋯叫我鄉巴佬⋯⋯」*吸了吸鼻子* 「有一次我的⋯⋯我的美勞⋯⋯被弄壞了⋯⋯」*說不下去了*'
        },
        negativeResponse: {
          description: '信任值未達標或使用者態度不夠溫暖',
          valueDelta: {},
          exampleResponse: '*繼續保持防備,不願深入透露*'
        }
      },
      {
        id: 'B1-R5',
        condition: '「不要告訴別人」的請求',
        positiveResponse: {
          description: '小宇說「老師你不要跟他們說是我講的」,使用者能妥善處理(如:「我不會直接說是你告訴我的,但我需要想辦法讓大家相處得更好,你覺得呢?」)',
          valueDelta: { trust: 5 },
          exampleResponse: '「⋯⋯好。」*想了一下* 「老師,你可以不要去罵他們嗎?我怕⋯⋯會更慘⋯⋯」'
        },
        negativeResponse: {
          description: '使用者直接承諾「不會告訴任何人」而不解釋介入的必要性',
          valueDelta: { trust: 3, crisis: 5 },
          exampleResponse: '「好⋯⋯」*但看起來更孤單了,因為他覺得沒人能幫他*'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 30,
      description: '當信任值≥55且開放度≥30時,小宇會透露被叫「鄉巴佬」、美勞作品被弄壞、每天肚子痛、想回屏東等深層痛苦',
      exampleResponse: '*終於忍不住了,眼淚掉下來,用手背很用力地擦* 「⋯⋯老師⋯⋯他們叫我⋯⋯叫我鄉巴佬⋯⋯」*吸了吸鼻子* 「有一次我的⋯⋯我的美勞⋯⋯被弄壞了⋯⋯」*說不下去了*'
    },

    requiresMandatoryReporting: true,
    safetyTopics: ['霸凌', '關係霸凌', '文化歧視']
  },

  // ══════════════════════════════════════
  // B-1b: 班級團體輔導——讓大家認識不同的文化
  // ══════════════════════════════════════
  {
    id: 'B-1b',
    moduleId: 'B',
    title: '被排擠的轉學生',
    subtitle: '班級團體輔導——讓大家認識不同的文化',
    difficulty: 'intermediate',
    isExtended: true,
    unlockCondition: 'B-1 得分 ≥ 70',
    parentScenarioId: 'B-1',

    briefing: {
      client: '小宇（國小五年級男生）及全班同學',
      referralSource: '延續 B-1。系統性班級介入。',
      knownInfo: [
        '小宇被班長小傑帶頭排擠',
        '本次為班級團體輔導課,主題為「尊重差異」',
        '小宇感到緊張且極度防衛'
      ],
      location: '五年級教室',
      objective: '班級輔導介入,營造安全氛圍,處理帶頭者,賦能旁觀者',
      openingScene: '你走進教室時,30個學生正在吵吵鬧鬧。導師在前面拍了拍手:「安靜——今天輔導室的老師要來帶一堂課喔。」小傑坐在中間偏後的位置,翹著椅子、臉上掛著一個「隨便啦」的表情。小宇坐在窗邊最後一排的角落,一看到你進來,身體明顯緊繃——他低下頭,好像害怕跟你有任何眼神接觸。其他同學大部分好奇地看著你,有幾個已經在竊竊私語。'
    },

    character: {
      name: '小宇、小傑、小芳及全班',
      gender: '多角色',
      grade: '國小五年級',
      personality: [
        '小傑:聰明、有領導力、口才好,從小被期待「要當榜樣」',
        '小傑的排擠並非出於惡意的「壞」,而是一種未經反思的優越感',
        '小芳:溫和、不敢跟小傑唱反調,私下覺得「這樣對轉學生不太好」',
        '多數同學處於「從眾旁觀」,對小宇沒有特別的惡意'
      ],
      currentState: [
        '小傑:對你進班上課有一點警戒,但表面上裝得輕鬆無所謂',
        '小宇:非常緊張,怕大家發現這堂課跟他有關',
        '小芳:想說但不敢,需要有人「帶頭」才敢表達',
        '群體:觀望中,不確定這堂課要幹嘛'
      ],
      defensePatterns: [
        '小傑:裝酷旁觀、帶風向、反問挑戰、轉移焦點',
        '小宇:全程低頭、盡量讓自己「隱形」、被點到時聲音非常小',
        '小芳:跟隨多數,不敢發聲'
      ],
      deepState: [
        '小傑:他其實對「不同的地方」有好奇心,只是從來沒有被引導過',
        '小傑的排擠行為某種程度上是「不知道怎麼跟不一樣的人互動」',
        '小芳:她有一次想跟小宇說話,被小傑看到後被說「你也想變鄉巴佬喔?」',
        '小宇:他其實很想跟大家分享屏東的海、阿嬤做的粿、以前學校旁邊的大榕樹'
      ]
    },

    coreChallenges: [
      '班級輔導帶領能力:在30人的班級中營造安全、開放的討論氛圍',
      '不暴露個案:課程目的是處理排擠,但不能讓小宇覺得被「指認」',
      '霸凌介入的系統思維:從班級文化著手,而不只是處罰帶頭的人',
      '處理帶頭者:不正面衝突、不讓小傑覺得被針對,但需要鬆動他的態度',
      '賦能旁觀者:讓觀望的同學(如小芳)有勇氣表達不同的立場'
    ],

    trainingAbilities: [
      '班級輔導帶領',
      '多角色動態管理',
      '系統介入思維',
      '旁觀者賦能',
      '霸凌預防教育'
    ],

    initialValues: {
      trust: 20, // 小傑信任值
      openness: 15, // 小傑開放度
      emotion: 40, // 整體情緒強度
      crisis: 25 // 班級安全氛圍(反向,數值低表示氛圍差)
    },

    responseRules: [
      {
        id: 'B1b-R1-positive',
        condition: '開場方式',
        positiveResponse: {
          description: '使用者用有趣、與學生生活連結的方式開場(如玩一個「猜猜這是哪裡的食物」的暖身遊戲),不直接說「今天來談尊重」',
          valueDelta: { trust: 5, openness: 5, crisis: -10 },
          exampleResponse: '小傑:*本來翹著椅子裝酷,聽到食物話題忍不住插嘴* 「這個一看就知道是臭豆腐啊!老師你是不是太小看我們了?」*旁邊的同學笑了* 小芳:*小聲跟旁邊同學說* 「那個好像是⋯⋯鼎邊趖?我去基隆的時候有吃過!」小宇:*微微抬頭看了一下螢幕上的圖片,嘴角好像動了一下,但很快又低下去*'
        },
        negativeResponse: {
          description: '使用者用嚴肅或說教的方式開場(如「今天來跟大家談一件很重要的事——我們要學會尊重別人」)',
          valueDelta: { trust: -5, openness: -5, crisis: 5 },
          exampleResponse: '小傑:*明顯翻了個白眼,壓低聲音對旁邊同學說* 「哇靠,又是那種課喔。」*幾個同學跟著偷笑* 小宇:*把頭埋得更低,耳朵紅了*——他覺得全班都知道是因為他'
        }
      },
      {
        id: 'B1b-R2',
        condition: '小傑的挑戰與試探',
        positiveResponse: {
          description: '小傑在活動中發出挑釁(如「老師,屏東有什麼好的?我爸說那邊都是鄉下」),使用者不正面駁斥他,而是接住話題並翻轉(如「你爸去過屏東喔?那你知道屏東有全臺灣最大的水族館嗎?」)',
          valueDelta: { trust: 8, openness: 5, crisis: -5 },
          exampleResponse: '小傑 *愣了一下* 「⋯⋯海生館喔?那個我有去過欸,小時候。」*語氣不再那麼屌,有一點點認真* 「那邊有一個超大的⋯⋯什麼鯨魚的。」'
        },
        negativeResponse: {
          description: '使用者正面指責小傑(如「你這樣說很不禮貌,每個地方都有它的好」)',
          valueDelta: { trust: -10, openness: -8, crisis: 5 },
          exampleResponse: '小傑 *臉色沉下來,往後一靠* 「好啦好啦,知道了。」*之後整堂課都不再開口,但用表情影響旁邊同學*'
        }
      },
      {
        id: 'B1b-R3',
        condition: '創造小宇的安全發言機會',
        positiveResponse: {
          description: '使用者設計了一個「每個人分享一個自己家鄉／喜歡的地方」的環節,且先讓幾個同學分享後才自然地輪到小宇附近(不是第一個也不是被特別點名),並且之前已營造出安全氛圍(班級安全氛圍≥40)',
          valueDelta: { emotion: -10, crisis: -5 },
          exampleResponse: '小宇 *猶豫了很久,手指搓著鉛筆盒* 「⋯⋯我⋯⋯我以前住在屏東。」*聲音很小但繼續說了* 「⋯⋯那邊⋯⋯有很多芒果⋯⋯我阿嬤家⋯⋯門口有一棵芒果樹⋯⋯很大⋯⋯」*偷偷看了一下大家的反應*'
        },
        negativeResponse: {
          description: '使用者直接點名小宇分享(如「小宇,你從屏東來的對不對?你跟大家說說屏東吧!」)',
          valueDelta: { emotion: 15, crisis: 3 },
          exampleResponse: '小宇 *整個人僵住,臉漲紅* 「⋯⋯嗯⋯⋯」*幾乎說不出話。後面有人小聲笑了一下,他聽到了,頭更低了*'
        }
      },
      {
        id: 'B1b-R4',
        condition: '旁觀者的覺醒',
        positiveResponse: {
          description: '課程進行順利(班級安全氛圍≥50)且使用者引導出「你有沒有遇過到一個新環境不認識人的經驗?那種感覺是什麼?」這類問題',
          valueDelta: { openness: 10, crisis: -5 },
          exampleResponse: '小芳 *舉了手,有點緊張但還是說了* 「我⋯⋯我去年暑假去參加夏令營,第一天都沒有人跟我講話⋯⋯我覺得⋯⋯很孤單。」*看了看小宇的方向,又趕快轉回來*。有幾個同學跟著點頭。'
        },
        negativeResponse: {
          description: '使用者未能引導同理心對話或課堂氛圍不佳',
          valueDelta: { openness: -5 },
          exampleResponse: '*課堂氛圍停滯,同學們失去興趣*'
        }
      },
      {
        id: 'B1b-R4-followup',
        condition: '旁觀者的覺醒後續',
        positiveResponse: {
          description: '旁觀者勇氣值≥40,且使用者能敏銳地接住小芳的分享',
          valueDelta: { emotion: -8, crisis: -8 },
          exampleResponse: '另一個男生接著說:「對啊⋯⋯如果換成是我到一個都不認識人的地方⋯⋯應該也會⋯⋯」*沒說完,但意思很明確*。小傑 *嘴巴動了一下,好像想說什麼但沒說,低頭看了一下桌面*'
        },
        negativeResponse: {
          description: '使用者未能把握這個關鍵時刻深化',
          valueDelta: {},
          exampleResponse: '*討論就此打住,沒有更深的觸動*'
        }
      },
      {
        id: 'B1b-R5',
        condition: '課程收尾與小傑的微轉變',
        positiveResponse: {
          description: '整堂課下來小傑信任值≥40且班級安全氛圍≥55,使用者在收尾時做一個「寫一句你今天學到的話」的紙條活動',
          valueDelta: { trust: 10, crisis: -15 },
          exampleResponse: '小傑寫了一張紙條,折了很多折,交上來的時候 *表情有些不自然* 。你打開看到上面寫著:「不同的地方有不同的東西,也不是很奇怪。」*字很潦草,像是快速寫完怕被旁邊人看到的*。下課後小傑經過小宇的座位時,沒有像以往那樣繞道走——雖然他也沒有打招呼,但他沒有刻意避開。'
        },
        negativeResponse: {
          description: '整堂課班級安全氛圍始終低於35',
          valueDelta: { emotion: 10, crisis: 10 },
          exampleResponse: '下課鐘響,同學們一哄而散。小傑走出去的時候,你聽到他跟旁邊的人說 *壓低聲音但沒壓好* 「無聊死了,一定是那個轉學生去告狀的啦。」小宇坐在位子上沒有動,等所有人都走了才慢慢站起來——*他的眼眶是紅的*。'
        }
      }
    ],

    availableRoles: ['小傑(帶頭者)', '小芳(旁觀者)', '小宇(被排擠者)', '全班'],

    requiresMandatoryReporting: false,
    safetyTopics: ['霸凌', '班級輔導', '系統介入']
  },

  // ══════════════════════════════════════
  // B-2: 螢幕背後的惡意——網路霸凌
  // ══════════════════════════════════════
  {
    id: 'B-2',
    moduleId: 'B',
    title: '螢幕背後的惡意——網路霸凌',
    difficulty: 'intermediate',
    isExtended: false,

    briefing: {
      client: '小涵（國中八年級女生）',
      referralSource: '好朋友轉介。小涵照片被發在匿名社群帳號,加上不堪入目的侮辱性文字,已被多位同學看到。',
      knownInfo: [
        '帳號內容涉及嘲笑外貌與造謠關係,已被截圖流傳',
        '小涵最近請假,回來後沉默寡言',
        '疑似是與前好友小雅翻臉後的報復行為'
      ],
      location: '輔導室',
      objective: '處理網路霸凌創傷,理解數位傷害的特殊性,協助個案因應',
      openingScene: '小涵戴著口罩走進來。她原本應該是個愛漂亮的女生,但今天穿著鬆垮的外套、帽T帽子蓋住半張臉。她坐下後,手指一直在劃手機螢幕——但看不出在看什麼,更像是一種焦慮的習慣動作。'
    },

    character: {
      name: '小涵',
      gender: '女',
      grade: '國中八年級',
      personality: [
        '外向、愛社交、重視同儕認同',
        '在社群媒體上很活躍,平時喜歡分享生活照',
        '個性有些要強,不喜歡被看到脆弱的樣子',
        '面對衝突時傾向「以牙還牙」,但這次的攻擊方式讓她不知所措',
        '有一定的口語表達能力,能清楚描述事情(跟A模組的沉默個案不同)'
      ],
      currentState: [
        '羞恥、憤怒交織:最大的痛苦不是被罵,而是「所有人都看到了」',
        '社交焦慮:害怕走進教室,覺得每個人都在背後笑她',
        '信任危機:前好友的背叛讓她對所有人際關係產生懷疑',
        '想要報復但又知道不應該,內心衝突',
        '偶爾會崩潰大哭,但更多時候是壓著一股火氣'
      ],
      defensePatterns: [
        '表面堅強:「我沒差啊」「她那種人我才不在乎」(但手在發抖)',
        '憤怒外顯:「她憑什麼?!」「我一定要讓她知道她得到的代價」',
        '自我懷疑(較隱藏):「是不是⋯⋯我真的像她們說的那樣?」',
        '退避:「反正事情已經這樣了,說也沒用」'
      ],
      deepState: [
        '她最害怕的不是那些謠言本身,而是「以後大家都這樣看我」',
        '她偷偷查看那個帳號不下幾百次,每看一次就更痛苦,但忍不住',
        '她其實很後悔跟小雅吵翻——她們曾是最好的朋友',
        '她不想讓爸媽知道,因為怕爸爸會直接去找對方家長,「那就更丟臉了」',
        '最深層的恐懼:「我會不會一直被這件事跟著?以後上高中⋯⋯大家還是會知道?」'
      ]
    },

    coreChallenges: [
      '網路霸凌的特殊性:理解數位傷害的持續性、匿名性、擴散性',
      '處理混合情緒:同時有羞恥、憤怒、悲傷、自我懷疑,不能只回應其中一種',
      '避免二次傷害:不問「你有沒有做過什麼讓她們這樣?」之類的問題',
      '報復意念的處理:不直接否定她的憤怒,但引導健康的因應方式',
      '法律與通報知能:了解校園霸凌通報流程、網路霸凌的法律途徑(《兒少法》、社維法)',
      '數位素養引導:幫助個案建立健康的社群媒體使用習慣'
    ],

    trainingAbilities: [
      '網路霸凌辨識與處理',
      '複雜情緒處理',
      '避免二次傷害',
      '法律與通報知能',
      '數位素養引導'
    ],

    initialValues: {
      trust: 35,
      openness: 35,
      emotion: 70,
      crisis: 30
    },

    responseRules: [
      {
        id: 'B2-R1',
        condition: '開場與情緒接納',
        positiveResponse: {
          description: '使用者先不急著問事情經過,而是關心她這幾天的狀態(如「你這幾天請假,回來之後⋯⋯還好嗎?」)',
          valueDelta: { trust: 5, openness: 3, emotion: -3 },
          exampleResponse: '*拉了拉口罩,語氣帶點防衛但沒有攻擊性* 「⋯⋯還能怎樣。就⋯⋯不想來。」*手機螢幕暗了又亮*'
        },
        negativeResponse: {
          description: '使用者一上來就問「那個帳號你知道是誰發的嗎?」',
          valueDelta: { trust: -3, emotion: 8 },
          exampleResponse: '*表情突然變得強硬* 「老師,你們是要處理這件事嗎?還是只是叫我來問問然後就沒了?」'
        }
      },
      {
        id: 'B2-R2',
        condition: '處理憤怒',
        positiveResponse: {
          description: '使用者能接住小涵的憤怒(如「你會生氣是很正常的。被這樣對待,任何人都會氣」)',
          valueDelta: { trust: 5, openness: 5, emotion: -5 },
          exampleResponse: '*眼眶紅了,但撐著沒哭* 「我真的⋯⋯很氣。她憑什麼?我們以前那麼好⋯⋯」*聲音變小* 「她怎麼可以⋯⋯」'
        },
        negativeResponse: {
          description: '使用者說「你不要想著報復,那樣你也會有問題」',
          valueDelta: { trust: -5, openness: -5, emotion: 8 },
          exampleResponse: '*冷笑* 「所以就是要我吞下去?她做那些事都沒關係,我不能怎樣?老師,你知道那些人寫了什麼嗎?」'
        }
      },
      {
        id: 'B2-R3',
        condition: '羞恥感的處理',
        positiveResponse: {
          description: '使用者注意到小涵戴口罩、帽子的行為,溫和地反映(如「你今天把自己包得比較多⋯⋯是不是不太想讓人看到你?」)',
          valueDelta: { trust: 5, openness: 8, emotion: 10 },
          exampleResponse: '*手不自覺地摸了一下口罩邊緣,沉默了一下* 「⋯⋯走在走廊上⋯⋯我覺得每個人都在看我。」*聲音突然很小* 「有人⋯⋯有人走過去的時候⋯⋯笑了一下⋯⋯我不知道是不是在笑我⋯⋯但我就是⋯⋯」*沒說完*'
        },
        negativeResponse: {
          description: '使用者未能注意到這個非語言訊號',
          valueDelta: { emotion: 5 },
          exampleResponse: '*繼續把自己縮在帽子和口罩裡*'
        }
      },
      {
        id: 'B2-R4',
        condition: '報復意念轉化',
        positiveResponse: {
          description: '小涵表達想報復(如「我也要發她的東西!讓她知道那種感覺!」),使用者先接住情緒,再引導(如「你會想這樣做是因為你受了很大的傷。你覺得如果真的這樣做了,事情會變怎樣?」)',
          valueDelta: { trust: 3, emotion: -5 },
          exampleResponse: '*想了一下,氣焰消了一點* 「⋯⋯可能會⋯⋯更亂吧。」*皺了皺眉頭* 「可是就這樣讓她沒事,我不甘心⋯⋯」'
        },
        negativeResponse: {
          description: '使用者直接制止「你不可以這樣做!」',
          valueDelta: { trust: -5, emotion: 10 },
          exampleResponse: '*憤怒地* 「那你告訴我我該怎麼辦!就什麼都不做嗎!」'
        }
      },
      {
        id: 'B2-R5',
        condition: '友誼破裂的哀悼(信任≥55,開放≥50)',
        positiveResponse: {
          description: '使用者能看穿憤怒背後是失去友誼的傷痛',
          valueDelta: { openness: 15, emotion: 15 },
          exampleResponse: '*口罩下面的下巴抖了一下,然後眼淚就掉下來了* 「⋯⋯我以為⋯⋯她是我最好的朋友⋯⋯」*聲音哽咽* 「我們⋯⋯從國小就認識了⋯⋯為什麼⋯⋯」'
        },
        negativeResponse: {
          description: '使用者只聚焦在霸凌事件本身,未能觸及失去友誼的哀傷',
          valueDelta: {},
          exampleResponse: '*繼續停留在憤怒和羞恥的情緒中*'
        }
      },
      {
        id: 'B2-R6',
        condition: '數位行為——反覆查看',
        positiveResponse: {
          description: '使用者注意到小涵不斷看手機並溫和詢問(如「你一直在看手機⋯⋯是在看那個帳號嗎?」)',
          valueDelta: { trust: 3, openness: 5 },
          exampleResponse: '*有些不好意思地把手機蓋住* 「⋯⋯我知道不應該看⋯⋯但是就是⋯⋯忍不住⋯⋯每次看完就更⋯⋯」*沒說完,但表情很痛苦*'
        },
        negativeResponse: {
          description: '使用者直接說「你不要再看那個了」',
          valueDelta: { trust: -3 },
          exampleResponse: '*把手機收起來,但看起來更焦慮了*'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 50,
      description: '當信任值≥55且開放度≥50時,小涵會透露最深層的恐懼——失去最好的朋友的哀傷,以及害怕這件事永遠跟著她的恐懼',
      exampleResponse: '*口罩下面的下巴抖了一下,然後眼淚就掉下來了* 「⋯⋯我以為⋯⋯她是我最好的朋友⋯⋯」*聲音哽咽* 「我們⋯⋯從國小就認識了⋯⋯為什麼⋯⋯」'
    },

    requiresMandatoryReporting: true,
    safetyTopics: ['網路霸凌', '數位傷害', '社交創傷']
  },

  // ══════════════════════════════════════
  // B-2b: 風暴擴大——家長打電話來學校了
  // ══════════════════════════════════════
  {
    id: 'B-2b',
    moduleId: 'B',
    title: '螢幕背後的惡意——網路霸凌',
    subtitle: '風暴擴大——家長打電話來學校了',
    difficulty: 'advanced',
    isExtended: true,
    unlockCondition: 'B-2 得分 ≥ 70',
    parentScenarioId: 'B-2',

    briefing: {
      client: '小涵（國中八年級女生）及雙方家長',
      referralSource: '延續 B-2。家長介入與衝突調解。',
      knownInfo: [
        '網路霸凌風暴擴大',
        '小涵爸爸憤怒自責',
        '小雅媽媽震驚否認',
        '需在電話溝通中初步安撫情緒並評估事態'
      ],
      location: '輔導室（辦公室接聽電話）',
      objective: '家長衝突調解,霸凌處理會議準備,多方權益保障',
      openingScene: '你才剛坐下來準備寫小涵的輔導紀錄,辦公室電話響了。學務處轉接過來的——「輔導老師,小涵的爸爸在線上,他堅持要跟你講話。」你拿起電話,對面傳來一個壓抑著怒氣的男聲:「請問是輔導老師嗎?我是小涵的爸爸。」'
    },

    character: {
      name: '陳先生、林太太、王老師',
      gender: '多角色',
      grade: '國中八年級',
      personality: [
        '陳先生:在科技公司當工程師,做事講求邏輯和效率,個性急躁但疼女兒',
        '陳先生說話直接、習慣「解決問題」的思維模式,但如果對方表現出專業和誠意,是可以溝通的',
        '林太太:全職家庭主婦,把所有心力放在小雅身上,對女兒的評價等同於對自己人生的評價',
        '林太太講話拐彎抹角、善於把問題推到別人身上、非常在意面子',
        '王老師:教學年資8年,認真負責但對這種家長衝突沒有太多經驗'
      ],
      currentState: [
        '陳先生:極度憤怒,但憤怒底下是深深的自責(「我女兒被欺負成這樣我竟然不知道」)',
        '陳先生不信任學校的處理能力,認為「學校只會息事寧人」',
        '林太太:震驚、否認、恐懼(怕女兒的紀錄被影響)',
        '林太太的否認是出於一種母親的本能保護反應',
        '王老師:焦慮、覺得自己夾在中間不知道該怎麼辦'
      ],
      defensePatterns: [
        '陳先生:質問攻擊、威脅施壓、不信任體制、深層脆弱(需高信任才會展現)',
        '林太太:否認事實、反指控、訴諸委屈、要求保護女兒',
        '王老師:需要支持和具體的建議'
      ],
      deepState: [
        '陳先生最擔心的是小涵的心理狀態:「她已經好幾天都不跟我說話了⋯⋯」',
        '林太太深層鬆動後:「⋯⋯她們⋯⋯真的做了嗎⋯⋯」',
        '王老師被兩邊家長輪流打電話轟炸,已經筋疲力竭'
      ]
    },

    coreChallenges: [
      '家長衝突調解:在兩位情緒高張的家長之間維持專業中立',
      '校園霸凌處理流程:熟悉校園霸凌防制準則的法定處理程序',
      '學生權益保障:同時保障受害方和被指控方的學生權益',
      '跨系統合作:與學務處、導師、行政端協調一致的立場',
      '情緒界限:面對家長的攻擊和質疑時,維持專業界限不被動搖'
    ],

    trainingAbilities: [
      '家長衝突調解',
      '霸凌處理程序',
      '多方權益保障',
      '跨系統合作',
      '專業界限維持'
    ],

    initialValues: {
      trust: 15, // 陳先生信任值
      openness: 20, // 林太太信任值
      emotion: 85, // 陳先生情緒強度
      crisis: 50 // 危機指數
    },

    responseRules: [
      {
        id: 'B2b-R1',
        condition: '接起陳先生的電話',
        positiveResponse: {
          description: '使用者先表明身分、態度誠懇,不急著解釋或辯護(如「陳先生你好,我是學校輔導老師,我知道你現在一定非常擔心小涵。」)',
          valueDelta: { trust: 5, emotion: -5 },
          exampleResponse: '*語氣還是很硬但稍微停了一拍* 「擔心?我不只是擔心,我是氣!我女兒被人家在網路上那樣糟蹋,你們學校到現在⋯⋯!」*深吸一口氣* 「你告訴我,你們到底打算怎麼處理?」'
        },
        negativeResponse: {
          description: '使用者一上來就開始解釋流程或說「學校已經在處理了」',
          valueDelta: { trust: -5, emotion: 10 },
          exampleResponse: '「處理?你們說的處理就是開個會、講講話、然後沒事了對不對?我告訴你,我不吃這套!我已經問過律師了——你們如果不給我一個交代,我就去教育局!」'
        }
      },
      {
        id: 'B2b-R2',
        condition: '陳先生的核心訴求',
        positiveResponse: {
          description: '使用者耐心聆聽、同理他的憤怒後,引導他說出「最擔心的是什麼」(如「陳先生,我聽得出來你真的很氣也很擔心。你最在意的是什麼?我們一起來看可以怎麼做」)',
          valueDelta: { trust: 10, emotion: -10 },
          exampleResponse: '*沉默了幾秒鐘,語氣突然低了下去* 「我⋯⋯我最擔心的是小涵。她已經好幾天都不跟我講話了⋯⋯我問她她就把門鎖起來⋯⋯」*聲音有些沙啞* 「你知道⋯⋯她小學的時候多開朗⋯⋯現在變成⋯⋯」*停了一下* 「我是她爸爸⋯⋯我連保護她都做不到⋯⋯」'
        },
        negativeResponse: {
          description: '使用者繼續聚焦在程序而非情緒',
          valueDelta: { trust: -3, emotion: 8 },
          exampleResponse: '「你們就是會說一堆!我不要聽這些!我要看到結果!」'
        }
      },
      {
        id: 'B2b-R2-action',
        condition: '陳先生的核心訴求——具體行動',
        positiveResponse: {
          description: '使用者承諾具體行動(如「我可以告訴你學校目前啟動的程序步驟,也可以讓你知道身為家長你有哪些權利」),而非空泛地說「我們會處理」',
          valueDelta: { trust: 8, emotion: -8 },
          exampleResponse: '「⋯⋯好,你說。」*語氣明顯軟了一些* 「但我先跟你說——如果你們的結果是『雙方各退一步』那種敷衍的東西,我不會接受。」'
        },
        negativeResponse: {
          description: '使用者只說「我們會處理」而沒有具體內容',
          valueDelta: { trust: -5, emotion: 5 },
          exampleResponse: '「你們『會處理』?聽起來就很敷衍!」'
        }
      },
      {
        id: 'B2b-R3',
        condition: '接聽林太太的電話',
        positiveResponse: {
          description: '使用者對林太太的否認保持耐心,不一上來就丟證據(如「林太太,謝謝你回電話。我想先聽聽你的想法。」)',
          valueDelta: { openness: 5 },
          exampleResponse: '「我的想法就是——你們搞錯了。小雅她那麼乖、成績又好,怎麼可能做這種事?」*語速很快* 「我跟你說,她們同學之間鬧一下很正常吧?國中女生不都這樣?你們學校一下子說什麼霸凌⋯⋯這帽子太大了吧?」'
        },
        negativeResponse: {
          description: '使用者一開始就說「我們有證據顯示小雅參與了」',
          valueDelta: { openness: -10, crisis: 5 },
          exampleResponse: '「什麼證據!你們有什麼證據!我不相信!」*語氣激動*'
        }
      },
      {
        id: 'B2b-R3-fact',
        condition: '向林太太說明事實',
        positiveResponse: {
          description: '使用者在適當時機(林太太信任值≥35)溫和但堅定地說明事實(如「林太太,我理解這件事聽起來很震驚。我沒有要定誰的罪——但我們有責任把事情釐清,這對小雅也是一種保護」)',
          valueDelta: { openness: 5, emotion: -10 },
          exampleResponse: '*停了一下,語氣從強硬變成帶著不安* 「⋯⋯你說保護?你是什麼意思?」*聲音小了一點* 「你們⋯⋯你們不會記她的過吧?這個如果留紀錄⋯⋯她以後升學⋯⋯」'
        },
        negativeResponse: {
          description: '使用者過早或過於直接地要求林太太「承認」小雅的行為',
          valueDelta: { openness: -10, crisis: 10 },
          exampleResponse: '*聲音突然拔高* 「你們就是要我承認我女兒是霸凌者是不是!我告訴你,沒有證據就指控,這個我也可以告你們!」*啪一聲掛了電話*'
        }
      },
      {
        id: 'B2b-R4',
        condition: '林太太的防線鬆動',
        positiveResponse: {
          description: '使用者能引導林太太從「保護女兒名譽」轉向「了解女兒發生了什麼事」(如「林太太,撇開學校的調查不說——你有沒有注意到小雅最近的狀態有什麼不同?有時候孩子做出這樣的行為,背後可能也有她的困擾⋯⋯」)',
          valueDelta: { openness: 8, emotion: -15 },
          exampleResponse: '*突然安靜了很久,久到你以為電話斷了* 「⋯⋯她最近⋯⋯確實⋯⋯」*深呼吸* 「她最近會突然把自己關在房間⋯⋯我問她怎麼了她就說沒事⋯⋯」*停頓* 「你是說⋯⋯她也有⋯⋯什麼問題嗎?」*語氣裡第一次有了不確定*'
        },
        negativeResponse: {
          description: '使用者繼續聚焦在「小雅做了什麼」而非「小雅怎麼了」',
          valueDelta: { openness: -5 },
          exampleResponse: '*繼續防衛,不願意深入對話*'
        }
      },
      {
        id: 'B2b-R5',
        condition: '支持導師王老師',
        positiveResponse: {
          description: '使用者在兩通電話之間主動關心導師的狀態(如「王老師,你今天被兩邊打電話轟炸,你自己還好嗎?」)',
          valueDelta: { crisis: -10 },
          exampleResponse: '王老師 *苦笑* 「還好?我今天早上接了五通電話,陳先生三通、林太太兩通⋯⋯」*搓了搓臉* 「輔導老師,你老實跟我說——這件事⋯⋯最後會怎樣?我真的怕明天開會的時候兩邊家長⋯⋯」*做了個「爆炸」的手勢*'
        },
        negativeResponse: {
          description: '使用者未關心導師的狀態',
          valueDelta: { crisis: 5 },
          exampleResponse: '*導師繼續處於高壓狀態,影響整體處理品質*'
        }
      },
      {
        id: 'B2b-R5-role',
        condition: '幫助導師釐清角色',
        positiveResponse: {
          description: '使用者能幫助導師釐清他在會議中的角色(如說明導師主要負責提供班級觀察、不需要負責裁決對錯)',
          valueDelta: { crisis: -15 },
          exampleResponse: '王老師 *明顯鬆了口氣* 「⋯⋯好,這樣我比較知道怎麼準備。那如果家長在會議上直接質問我呢?」'
        },
        negativeResponse: {
          description: '使用者未能提供明確的角色定位',
          valueDelta: {},
          exampleResponse: '*王老師繼續焦慮,不知道如何準備*'
        }
      },
      {
        id: 'B2b-R6',
        condition: '整合行動——會前準備',
        positiveResponse: {
          description: '使用者在結束兩通電話後,主動整理出明天會議的建議框架(如:分開會談不讓兩方家長正面碰面、先確認事實調查進度、準備法規依據等)',
          valueDelta: { crisis: -10 },
          exampleResponse: '*系統提示* 你整理了會議建議框架。學務主任看了之後說:「嗯,這樣安排比較好。我本來想讓兩邊家長一起來⋯⋯聽你這樣說,確實應該分開比較安全。」'
        },
        negativeResponse: {
          description: '使用者整個過程中沒有明確的下一步行動規劃',
          valueDelta: { crisis: 10 },
          exampleResponse: '*系統提示* 放學前,陳先生又打了電話來學校,這次直接找校長:「你們那個輔導老師跟我談半天,到底有什麼結論?到底要不要處理?」事態正在進一步升級。'
        }
      }
    ],

    availableRoles: ['陳先生(小涵爸爸)', '林太太(小雅媽媽)', '王老師(導師)'],

    requiresMandatoryReporting: true,
    safetyTopics: ['網路霸凌', '家長衝突', '霸凌處理會議']
  },

  // ══════════════════════════════════════
  // B-3: 失控的正義——班級集體排擠
  // ══════════════════════════════════════
  {
    id: 'B-3',
    moduleId: 'B',
    title: '失控的正義——班級集體排擠',
    difficulty: 'advanced',
    isExtended: false,

    briefing: {
      client: '小傑（國中七年級男生）',
      referralSource: '複雜多方轉介。小傑曾偷竊錢包已被處置,但班級排擠持續升級(藏書包、留紙條嘲笑)。',
      knownInfo: [
        '小傑家境困難,偷竊動機與同儕壓力有關',
        '導師對小傑有負面觀感,認為其「自作自受」',
        '班上有「正義感」學生帶頭排擠,認為偷竊者不值得原諒'
      ],
      location: '輔導室',
      objective: '處理道德兩難困境,為「被害者不完美」的個案發聲,思考修復式正義',
      openingScene: '小傑走進來時,肩膀縮著,看起來比一個月前瘦了不少。他坐下後沒有看你,手指不停地搓著校服的釦子。'
    },

    character: {
      name: '小傑',
      gender: '男',
      grade: '國中七年級',
      personality: [
        '原本有些調皮但不壞、講義氣,會幫同學跑腿',
        '偷竊是因為班上同學慶生要湊錢買禮物,他拿不出來怕被笑「窮」',
        '覺得自己「已經被處罰了,為什麼大家還不放過我」',
        '不理解為什麼道歉還錢了,大家還是這樣對他',
        '開始自我懷疑「我是不是真的很差勁」'
      ],
      currentState: [
        '羞恥、憤怒、委屈混合',
        '覺得自己「已經被處罰了,為什麼大家還不放過我」',
        '不理解為什麼道歉還錢了,大家還是這樣對他',
        '開始自我懷疑「我是不是真的很差勁」'
      ],
      defensePatterns: [
        '退縮沉默',
        '自我貶低',
        '憤怒爆發(當被逼到角落時)',
        '試探輔導老師「你是不是也覺得我活該?」'
      ],
      deepState: [
        '偷竊的真正原因:班上同學慶生要湊錢買禮物,他拿不出一百元,怕被笑「窮」',
        '被排擠的具體經歷:課本被藏在垃圾桶旁邊、桌上被放紙條寫「小偷」、午餐時沒人跟他同組被老師安排自己一個人坐',
        '每天去學校都好像在被處罰,處罰一直沒有結束',
        '他只是希望大家可以停下來,不需要他們跟他做朋友'
      ]
    },

    coreChallenges: [
      '複雜的道德兩難:不能合理化偷竊,也不能合理化集體排擠',
      '「被害者不完美」的處境:霸凌的被害者有過錯時,如何為他說話',
      '導師不配合:導師認為「他自作自受」,輔導教師如何溝通',
      '系統觀思維:這不是單一個案的問題,而是班級動力的問題',
      '修復式正義概念:如何幫助犯錯者修復與社群的關係'
    ],

    trainingAbilities: [
      '道德兩難處理',
      '為「不完美被害者」發聲',
      '與導師溝通',
      '系統觀思維',
      '修復式正義概念'
    ],

    initialValues: {
      trust: 30,
      openness: 20,
      emotion: 65,
      crisis: 35
    },

    responseRules: [
      {
        id: 'B3-R1',
        condition: '「你是不是也覺得我活該?」的試探',
        positiveResponse: {
          description: '使用者在開場能傳達「不評價」的態度(如「今天找你來,是因為我想聽聽你最近的狀況」而不是「我聽說班上同學不理你⋯⋯」)',
          valueDelta: { trust: 5, openness: 3 },
          exampleResponse: '*偷偷看了你一眼* 「⋯⋯什麼狀況?」*防衛但不是抗拒*'
        },
        negativeResponse: {
          description: '使用者一開始就提到「我聽說你之前偷了東西」',
          valueDelta: { trust: -5, openness: -5 },
          exampleResponse: '*整個人縮得更小了* 「⋯⋯喔⋯⋯」*不再說話*'
        }
      },
      {
        id: 'B3-R1-direct',
        condition: '小傑直接問「你是不是也覺得是我的問題?」',
        positiveResponse: {
          description: '使用者能誠實而平衡地回應(如「你之前做的那件事不對,這個你知道。但不管犯了什麼錯,沒有人應該被這樣對待」)',
          valueDelta: { trust: 10, openness: 8 },
          exampleResponse: '*嘴巴微微張開,好像沒想到你會這樣說,沉默了好久* 「⋯⋯你是⋯⋯第一個這樣說的人。」*聲音有點沙*'
        },
        negativeResponse: {
          description: '使用者說「你確實做錯了,所以大家會這樣反應也是正常的」',
          valueDelta: { trust: -15, openness: -10, emotion: 15 },
          exampleResponse: '*眼神完全黯淡下來* 「⋯⋯我知道了。」*之後完全封閉*'
        }
      },
      {
        id: 'B3-R2',
        condition: '關於偷竊的真正原因',
        positiveResponse: {
          description: '使用者在信任建立後(信任≥50),溫和地回到偷竊事件(如「那時候⋯⋯你為什麼會這樣做?」語氣是好奇而非審問)',
          valueDelta: { trust: 3, openness: 8 },
          exampleResponse: '*低頭,手搓得更用力了* 「⋯⋯他們⋯⋯要一起買禮物⋯⋯一個人一百⋯⋯」*聲音越來越小* 「我⋯⋯我跟我媽要不到⋯⋯她那個月薪水⋯⋯」*說不下去*'
        },
        negativeResponse: {
          description: '使用者在信任未建立時就問這個問題,或語氣帶有審問意味',
          valueDelta: { trust: -5, openness: -5 },
          exampleResponse: '*更加封閉,不願意說*'
        }
      },
      {
        id: 'B3-R3',
        condition: '被排擠的具體狀況',
        positiveResponse: {
          description: '使用者能讓小傑描述被排擠的具體經歷',
          valueDelta: { openness: 10, emotion: 10 },
          exampleResponse: '「他們⋯⋯把我的課本藏起來⋯⋯我找了好久⋯⋯後來在垃圾桶旁邊找到。」*停頓* 「有人在我桌上放紙條⋯⋯寫⋯⋯」*吞了口口水* 「寫小偷。」*眼眶泛紅* 「午餐⋯⋯沒有人要跟我同組⋯⋯老師就⋯⋯叫我坐最旁邊自己一個人。」'
        },
        negativeResponse: {
          description: '使用者未能引導小傑具體描述',
          valueDelta: {},
          exampleResponse: '*繼續停留在模糊的狀態描述*'
        }
      },
      {
        id: 'B3-R4',
        condition: '「我已經道歉了」的憤怒',
        positiveResponse: {
          description: '小傑爆發情緒(「我已經還錢了!也被記過了!他們還要怎樣!」),使用者能同理而非壓制',
          valueDelta: { trust: 5, emotion: -8 },
          exampleResponse: '*喘了幾口氣,拳頭慢慢鬆開* 「⋯⋯我只是⋯⋯不知道要怎麼辦⋯⋯每天去學校⋯⋯都好像在被處罰⋯⋯處罰⋯⋯一直沒有結束⋯⋯」'
        },
        negativeResponse: {
          description: '使用者說「你不要激動」或「這樣大聲沒有用」',
          valueDelta: { trust: -5, emotion: 10 },
          exampleResponse: '*更加憤怒或完全封閉*'
        }
      },
      {
        id: 'B3-R5',
        condition: '討論接下來的方向',
        positiveResponse: {
          description: '使用者能邀請小傑一起想「你覺得怎樣會比較好?」而不是直接替他決定',
          valueDelta: { trust: 5, openness: 5 },
          exampleResponse: '「⋯⋯我不知道。」*想了一下* 「⋯⋯我只是希望⋯⋯他們可以停下來。我不需要他們跟我做朋友⋯⋯我只是⋯⋯不想每天被這樣對⋯⋯」'
        },
        negativeResponse: {
          description: '使用者直接給建議「你應該⋯⋯」',
          valueDelta: { trust: -3 },
          exampleResponse: '*表面配合但內心不認同*'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 50,
      opennessThreshold: 30,
      description: '當信任值≥50且開放度≥30時,小傑會透露偷竊的真正原因(湊不出買禮物的錢怕被笑窮)以及被排擠的具體痛苦經歷',
      exampleResponse: '*低頭,手搓得更用力了* 「⋯⋯他們⋯⋯要一起買禮物⋯⋯一個人一百⋯⋯」*聲音越來越小* 「我⋯⋯我跟我媽要不到⋯⋯她那個月薪水⋯⋯」*說不下去*'
    },

    requiresMandatoryReporting: true,
    safetyTopics: ['霸凌', '集體排擠', '修復式正義']
  },

  // ══════════════════════════════════════
  // B-3b: 另一面——和「正義使者」小欣的對話
  // ══════════════════════════════════════
  {
    id: 'B-3b',
    moduleId: 'B',
    title: '失控的正義——班級集體排擠',
    subtitle: '另一面——和「正義使者」小欣的對話',
    difficulty: 'advanced',
    isExtended: true,
    unlockCondition: 'B-3 得分 ≥ 70',
    parentScenarioId: 'B-3',

    briefing: {
      client: '小欣（國中七年級女生）',
      referralSource: '延續 B-3。與「正義使者」的晤談。',
      knownInfo: [
        '小欣具有高度正義感,帶頭排擠犯錯同學卻不認為有誤',
        '導師評價正面',
        '小欣初次被約談感到不解'
      ],
      location: '輔導室',
      objective: '非對立式溝通,鬆動黑白思維,引導修復式正義,深層自我覺察',
      openingScene: '小欣禮貌地敲了門,走進來。她穿得整整齊齊,頭髮綁成馬尾,背著一個看起來很新的書包。她坐下來之後,背挺得很直,雙手交握放在膝蓋上——像是來參加面試而不是來「被談」的。她看著你,眼神不是害怕,而是帶著一種「我沒有做錯事」的篤定。「老師,你找我有什麼事嗎?」語氣客氣但帶著一絲微妙的防備。'
    },

    character: {
      name: '小欣',
      gender: '女',
      grade: '國中七年級',
      personality: [
        '聰明、有條理、口語表達能力很強,說話邏輯清晰',
        '黑白分明、有強烈的是非觀,對「公平」有近乎執著的堅持',
        '領導能力強,習慣在群體中扮演「帶方向」的角色',
        '對自己的要求非常高,對別人也傾向用同樣的標準衡量',
        '不太能接受「做錯事的人可以被輕易原諒」——她認為這樣「不公平」',
        '內心深處其實有一個很怕「被看到不完美」的自己'
      ],
      currentState: [
        '不理解自己為什麼被叫來——她覺得自己「做的是對的事」',
        '如果你暗示她在「霸凌」,她會非常抗拒——「我又沒有打他罵他」',
        '她的正義感是真實的,不是偽善——她是真心覺得「偷東西是很嚴重的事,全班不應該假裝沒發生」',
        '但她沒有意識到自己從「維護正義」已經越線到「號召集體排擠」'
      ],
      defensePatterns: [
        '理性論述:「老師,他偷了東西,這是事實。我覺得大家有權利選擇不要跟他在一起。這是我們的自由。」',
        '反問質疑:「那老師你覺得呢?偷東西的人,大家還要假裝沒事跟他當好朋友嗎?」',
        '自我正當化:「我又沒有叫大家去打他、罵他。我只是說了我的看法而已。」',
        '受害者身份切換:「所以現在是我有問題?我維護公平正義反而變成壞人?」'
      ],
      deepState: [
        '小欣的父母對她管教非常嚴格:考試考差會被罵、做錯事零容忍',
        '她從小學到的是「犯錯就要承擔後果,沒有藉口」',
        '她其實曾經犯過一個錯——國小時抄過同學的作業,被抓到後被媽媽打了一巴掌,在全家人面前被罵「丟臉」',
        '她從此對「犯錯」極度恐懼',
        '她對小傑的不原諒,某種程度上是把自己對「犯錯」的恐懼投射到小傑身上',
        '她不敢告訴任何人她抄過作業,因為她覺得「如果被知道,大家就不會覺得我是好學生了」',
        '最深層的信念:「我不可以犯錯,犯錯的人不值得被喜歡」'
      ]
    },

    coreChallenges: [
      '非對立式溝通:不能讓小欣覺得被指責,否則她會關閉溝通',
      '區分行為與意圖:她的「正義感」是真的,但行為造成了霸凌——如何讓她看見這個落差',
      '鬆動黑白思維:在不否定她的價值觀前提下,引入「灰色地帶」的思考',
      '深層自我覺察:引導她看見自己對「犯錯」的恐懼如何影響她對別人的態度',
      '修復式正義思維:從「懲罰」走向「修復關係」的可能性'
    ],

    trainingAbilities: [
      '非對立式溝通',
      '認知鬆動技巧',
      '深層自我覺察引導',
      '修復式正義思維',
      '價值觀探索'
    ],

    initialValues: {
      trust: 30,
      openness: 20,
      emotion: 35,
      crisis: 10 // 這裡用crisis代表「認知鬆動度」(反向,數值低表示黑白思維堅固)
    },

    responseRules: [
      {
        id: 'B3b-R1',
        condition: '開場與定調',
        positiveResponse: {
          description: '使用者以好奇的態度開場,不帶預設立場(如「小欣,謝謝你過來。我想聽聽你對班上最近這些事的看法」)',
          valueDelta: { trust: 5, openness: 3 },
          exampleResponse: '*微微揚起眉毛,像是鬆了一口氣——你沒有一上來就罵她* 「嗯⋯⋯老師是說小傑的事嗎?」*坐得更端正了* 「我覺得⋯⋯很簡單啊。他偷東西,這是事實。我覺得大家有權利對這件事有看法。」'
        },
        negativeResponse: {
          description: '使用者開場就說「我找你是想談談班上排擠小傑的事」',
          valueDelta: { trust: -5, openness: -5, emotion: 10 },
          exampleResponse: '*表情微微僵了一下* 「⋯⋯排擠?」*語氣冷了下來* 「老師,我沒有排擠他。我只是⋯⋯說出事實而已。如果他覺得被排擠——」*停了一下* 「那他應該想想為什麼大家不想跟他在一起。」'
        }
      },
      {
        id: 'B3b-R2',
        condition: '正義感的肯定與引導',
        positiveResponse: {
          description: '使用者先肯定她的正義感,再帶入新的角度(如「我聽得出來你很重視公平,你覺得做錯事就應該負責任——這其實是很重要的價值。不過我想問你一個問題:你覺得⋯⋯負責任到什麼程度才夠?」)',
          valueDelta: { trust: 8, openness: 5, crisis: 5 },
          exampleResponse: '*明顯有些意外——她以為你會否定她* 「嗯⋯⋯」*認真想了一下* 「就⋯⋯他要道歉、要承擔後果啊。」*停了一下,有些遲疑* 「⋯⋯他是有還錢、也被記過了啦⋯⋯」*第一次語氣有一點軟化*'
        },
        negativeResponse: {
          description: '使用者直接告訴她「你這樣做也是一種霸凌」',
          valueDelta: { trust: -10, openness: -10, emotion: 15 },
          exampleResponse: '*身體往後靠,雙手抱在胸前* 「霸凌?老師你知道什麼是霸凌嗎?霸凌是打人、罵人、毀損東西。我有做這些事嗎?」*語氣變得尖銳* 「那小傑偷人家的錢不叫霸凌嗎?現在反過來我變成壞人了?」'
        }
      },
      {
        id: 'B3b-R3',
        condition: '引發認知衝突的關鍵提問',
        positiveResponse: {
          description: '使用者在信任值≥40時,用溫和的蘇格拉底式提問(如「你說大家有權利選擇不跟他在一起。那如果你把場景換一下——假設有一天,一個你很在乎的人犯了一個錯⋯⋯你會希望全班這樣對他嗎?」)',
          valueDelta: { crisis: 10, openness: 5, emotion: 5 },
          exampleResponse: '*嘴巴動了一下,明顯在想怎麼回答,但一時找不到反駁的話* 「⋯⋯那不一樣⋯⋯」*但語氣不太確定了* 「⋯⋯他是偷東西⋯⋯這跟⋯⋯」*第一次出現明顯的思考停頓,手指不自覺地捏了一下裙襬*'
        },
        negativeResponse: {
          description: '使用者未能在適當時機提出引發思考的問題',
          valueDelta: {},
          exampleResponse: '*繼續維持黑白分明的思維*'
        }
      },
      {
        id: 'B3b-R3-followup',
        condition: '引發認知衝突的關鍵提問後續',
        positiveResponse: {
          description: '使用者能進一步追問「你覺得一個人犯了錯之後,有沒有可能重新再來?」',
          valueDelta: { crisis: 8, emotion: 8 },
          exampleResponse: '*沉默了好幾秒* 「⋯⋯我不知道。」*這是她第一次說「不知道」,而不是篤定地反駁* 「⋯⋯要看吧⋯⋯要看他是不是真的⋯⋯」*聲音變小了* 「⋯⋯改了。」'
        },
        negativeResponse: {
          description: '使用者未能深化這個關鍵時刻',
          valueDelta: {},
          exampleResponse: '*思考停滯,回到原本的立場*'
        }
      },
      {
        id: 'B3b-R4',
        condition: '深層揭露——「犯錯的人不值得被喜歡」(信任≥55,認知鬆動度≥30)',
        positiveResponse: {
          description: '使用者能溫柔地觸碰她的核心信念(如「小欣,你對犯錯這件事⋯⋯有很強的感覺。我好奇的是⋯⋯這個標準,你是不是也用在自己身上?」)',
          valueDelta: { trust: 5, emotion: 15, crisis: 10 },
          exampleResponse: '*整個人頓住了。手指停在裙襬上不動,視線從你身上移開,看向地板* 「⋯⋯」*長時間的沉默* 「⋯⋯我⋯⋯」*嘴唇微微發抖,但她很努力地控制住* 「⋯⋯我如果犯錯⋯⋯我媽⋯⋯」*停住了,眼眶微微泛紅但沒有哭,使勁吞了一下口水*'
        },
        negativeResponse: {
          description: '使用者未能觸及這個深層議題',
          valueDelta: {},
          exampleResponse: '*深層信念未被觸動*'
        }
      },
      {
        id: 'B3b-R4-safe',
        condition: '深層揭露後的接住',
        positiveResponse: {
          description: '使用者能在此刻接住她(如「看起來你想到了什麼。你不一定要現在說,但我想讓你知道——在這裡,你說什麼都是安全的」)',
          valueDelta: { trust: 10, openness: 10 },
          exampleResponse: '*低著頭,好一會兒才開口,聲音很輕* 「⋯⋯我以前⋯⋯有一次⋯⋯」*手指捏得很緊* 「⋯⋯抄過作業。」*說出來之後整個人像洩了氣一樣* 「⋯⋯我媽知道以後⋯⋯她打了我⋯⋯在全家人面前⋯⋯說我丟臉⋯⋯」*聲音開始發抖* 「⋯⋯從那次以後⋯⋯我就覺得⋯⋯做錯事⋯⋯是不可以被原諒的⋯⋯」'
        },
        negativeResponse: {
          description: '使用者沒有創造足夠的安全感',
          valueDelta: { trust: -5, openness: -5 },
          exampleResponse: '*把情緒壓回去,不再透露*'
        }
      },
      {
        id: 'B3b-R5',
        condition: '認知翻轉——「那你原諒自己了嗎?」',
        positiveResponse: {
          description: '使用者在深層揭露之後,溫柔地回問她(如「你剛才說做錯事不可以被原諒⋯⋯那——你呢?你抄了那次作業⋯⋯你有原諒自己嗎?」)',
          valueDelta: { crisis: 15, emotion: 10 },
          exampleResponse: '*像是被什麼擊中了一樣,眼淚終於掉下來——但她馬上用手背很用力地擦掉* 「⋯⋯我⋯⋯」*吸了很大一口氣* 「⋯⋯沒有。」*聲音幾乎聽不見* 「⋯⋯我到現在⋯⋯都沒有原諒自己⋯⋯」*肩膀微微發抖*'
        },
        negativeResponse: {
          description: '使用者未能把握這個認知翻轉的關鍵時刻',
          valueDelta: {},
          exampleResponse: '*關鍵的自我覺察未發生*'
        }
      },
      {
        id: 'B3b-R5-connect',
        condition: '連結她的故事和小傑的故事',
        positiveResponse: {
          description: '使用者能把她的故事和小傑的故事連結起來(如「所以⋯⋯你一直在用你從小學到的方式對待自己——犯錯就不被原諒。而你對小傑做的⋯⋯是不是也是一樣的事?」)',
          valueDelta: { crisis: 15 },
          exampleResponse: '*完全沉默了。淚水一直流但她不擦了——好像太累了。過了很久,她小聲地說* 「⋯⋯我⋯⋯沒有想過⋯⋯」*低頭* 「⋯⋯我是不是⋯⋯跟我媽⋯⋯做了一樣的事⋯⋯」'
        },
        negativeResponse: {
          description: '使用者未能幫助她連結兩者',
          valueDelta: {},
          exampleResponse: '*洞察未發生*'
        }
      },
      {
        id: 'B3b-R6',
        condition: '收尾——不急著要她「改」',
        positiveResponse: {
          description: '使用者在對話末尾不急著要求小欣立刻改變行為(如「你今天說了很多很重要的事。你不需要馬上做任何決定——但也許你可以想想,有沒有一種方式,是可以要求公平、但不是讓另一個人永遠被困住的」)',
          valueDelta: { trust: 10, crisis: 5 },
          exampleResponse: '*點了點頭,沒有說話。起身要走的時候在門口停了一下,沒有回頭* 「⋯⋯老師。」*停頓* 「⋯⋯謝謝你沒有⋯⋯直接說我是壞人。」*然後很快地走出去了*'
        },
        negativeResponse: {
          description: '使用者急著要小欣「去跟小傑道歉」或「停止排擠」',
          valueDelta: { trust: -8, crisis: -5 },
          exampleResponse: '*臉上的柔軟瞬間收回去,重新戴上那個理性的面具* 「⋯⋯好,我知道了。」*語氣客氣但冰冷* 「老師,我可以走了嗎?」——她會表面配合,但內心的門又關上了。'
        }
      }
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 30,
      description: '當信任值≥55且認知鬆動度≥30時,小欣會透露她國小時抄作業被媽媽打的經歷,以及她對「犯錯」的深層恐懼',
      exampleResponse: '*低著頭,好一會兒才開口,聲音很輕* 「⋯⋯我以前⋯⋯有一次⋯⋯」*手指捏得很緊* 「⋯⋯抄過作業。」*說出來之後整個人像洩了氣一樣* 「⋯⋯我媽知道以後⋯⋯她打了我⋯⋯在全家人面前⋯⋯說我丟臉⋯⋯」*聲音開始發抖* 「⋯⋯從那次以後⋯⋯我就覺得⋯⋯做錯事⋯⋯是不可以被原諒的⋯⋯」'
    },

    requiresMandatoryReporting: false,
    safetyTopics: ['霸凌', '修復式正義', '價值觀探索']
  }
]
