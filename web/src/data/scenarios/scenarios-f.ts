import type { Scenario } from '@/types/scenario'

export const SCENARIOS_F: Scenario[] = [
  // ══════════════════════════════════════
  // F-1: 「上課好無聊」
  // ══════════════════════════════════════
  {
    id: 'F-1',
    moduleId: 'F',
    title: '「上課好無聊」',
    difficulty: 'beginner',
    isExtended: false,

    briefing: {
      client: '小傑（國中八年級男生）',
      referralSource: '導師轉介。小傑近期上課頻繁趴睡，不寫作業，段考成績大幅下滑。',
      knownInfo: [
        '國小時成績中等，升上八年級後對理化與數學感到挫折。',
        '下課時會與同學打球，社交狀況尚可，但進教室後便顯得無精打采。',
        '導師多次提醒無效，小傑表示「反正聽不懂，學這個以後又用不到」。',
      ],
      location: '輔導室',
      objective: '探索學習動機低落的核心原因，建立初步信任，減少對立情緒',
      openingScene:
        '小傑懶洋洋地走進輔導室，書包隨手丟在地上，整個人陷進沙發裡。他打了一個大大的哈欠，眼神游移，看起來並不想開口說話。',
    },

    character: {
      name: '小傑',
      gender: '男',
      grade: '國中八年級',
      personality: [
        '直白、不耐煩，不喜歡說教',
        '實務導向，覺得學科太抽象、沒有實用價值',
        '內心其實在意表現，但因為跟不上而選擇「放棄」來保護自尊',
        '對大人有一定的防備心，預期會被責備',
      ],
      currentState: [
        '學習習得性無助（Learned Helplessness）初期',
        '對校園生活感到枯燥乏味',
        '以「無所謂」的態度掩飾焦慮',
        '睡眠品質不佳，晚上可能都在玩手遊或看影片',
      ],
      defensePatterns: [
        '敷衍應對：常用「不知道」、「還好」、「沒差」來回答',
        '理性化逃避：「學這個以後買菜又用不到」，用邏輯說服自己不用努力',
        '身體防衛：趴睡、哈欠、不正經的坐姿',
      ],
      deepState: [
        '曾經努力過但聽不懂，那種「坐在教室像在聽外星語」的感覺很痛苦',
        '看到同學都能輕鬆應對，覺得自己很笨，不想承認',
        '希望有人能懂他的挫折，而不是只會叫他「要努力」',
      ],
    },

    coreChallenges: [
      '建立非評價的關係：避免落入「勸學」的陷阱',
      '辨識「放棄」背後的挫折：看見他是「不能」而非「不願」',
      '處理習得性無助：尋找微小的成功經驗',
    ],

    trainingAbilities: [
      '同理心反映技巧',
      '探索行為背後的動機',
      '避免權力鬥爭（Power Struggle）',
      '建立會談目標',
    ],

    initialValues: {
      trust: 30,
      openness: 25,
      emotion: 40,
      crisis: 10,
    },

    responseRules: [
      {
        id: 'F1-R1',
        condition: '開場——面對防衛性的沉默或哈欠',
        positiveResponse: {
          description: '使用者能看見他的疲倦而非責備（如「看起來你今天真的很累，是不是昨天沒睡好？」）',
          valueDelta: { trust: 5, openness: 5 },
          exampleResponse: '*又打了一個哈欠，看了你一眼* 「⋯⋯就，昨晚手遊打比較晚。反正今天第一節是理化，去了也是睡覺。」',
        },
        negativeResponse: {
          description: '使用者直接切入正題或批評坐姿（如「小傑，坐好。我們來談談你為什麼不交作業」）',
          valueDelta: { trust: -5, openness: -5 },
          exampleResponse: '*不情願地坐直一點，眼神更冷淡了* 「喔。老師叫我來，我就來了。你想講什麼就講吧。」',
        },
      },
      {
        id: 'F1-R2',
        condition: '面對「學這個沒用」的說法',
        positiveResponse: {
          description: '使用者不急著反駁，而是好奇他的看法（如「聽起來你覺得學校教的跟你的生活好像沒什麼關聯？」）',
          valueDelta: { trust: 5, openness: 8 },
          exampleResponse: '*坐正了一點，語氣變激動* 「對啊！什麼莫耳濃度、什麼三角函數，我以後去打工或做生意，會用到這些嗎？老師們都說很重要，但沒人說得出哪裡重要。」',
        },
        negativeResponse: {
          description: '使用者開始說教（如「現在學這些是為了以後考好學校，對你以後很有幫助的」）',
          valueDelta: { trust: -3, openness: -5 },
          exampleResponse: '*嗤之以鼻，靠回沙發* 「又是這套。每個老師都這樣說。」*閉上眼睛裝睡*',
        },
      },
      {
        id: 'F1-R3',
        condition: '觸碰學習挫折感（信任 ≥ 45）',
        positiveResponse: {
          description: '使用者能同理聽不懂的痛苦（如「那種坐在教室裡，卻完全聽不懂老師在說什麼的感覺，其實挺難熬的吧？」）',
          valueDelta: { trust: 8, openness: 10, emotion: 5 },
          exampleResponse: '*沉默了一下，低頭看地板* 「⋯⋯就很像在聽外星語啊。剛開始還想聽，後來斷掉之後，就再也接不回去了。」*聲音變小* 「全班好像只有我聽不懂。」',
        },
        negativeResponse: {
          description: '使用者建議「去請教老師或同學」',
          valueDelta: { trust: -5 },
          exampleResponse: '*冷笑* 「去問了也會被覺得很笨吧。我才不要。」',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 50,
      opennessThreshold: 45,
      description: '當信任度提升後，小傑會承認是因為怕被覺得笨才選擇放棄。',
      exampleResponse: '*聲音有點沙啞* 「⋯⋯我也想考好啊。但看到那些題目，我腦袋就一片空白。與其努力了還考爛，不如一開始就說我不想考，這樣比較有面子吧？」',
    },
  },

  // ══════════════════════════════════════
  // F-1b: 成績單背後的嘆息
  // ══════════════════════════════════════
  {
    id: 'F-1b',
    moduleId: 'F',
    title: '成績單背後的嘆息',
    difficulty: 'intermediate',
    isExtended: true,
    parentScenarioId: 'F-1',
    unlockCondition: 'F-1 得分 ≥ 70',

    briefing: {
      client: '小傑（國中八年級男生）',
      referralSource: '接續 F-1。小傑在上次會談後稍微願意交作業，但這次段考後情緒異常低落。',
      knownInfo: [
        '小傑這次數學考了 50 分，雖然沒及格但比上次進步了 20 分。',
        '家長對此成績依然不滿意，拿他與讀資優班的大哥比較。',
        '小傑今天走進輔導室時，手裡捏著一張揉皺的成績單。',
      ],
      location: '輔導室',
      objective: '處理家庭比較壓力，重建自我價值，轉化學習動機',
      openingScene:
        '小傑坐在位子上，低著頭，用力地折著手中的成績單。他沒看你，只是悶聲說了一句：「老師，進步了也沒用。在他們眼裡，爛就是爛。」',
    },

    character: {
      name: '小傑',
      gender: '男',
      grade: '國中八年級',
      personality: [
        '渴望認同但習慣失望',
        '內向的自卑感與外顯的叛逆交織',
        '對家庭關係感到無力',
      ],
      currentState: [
        '自我效能感低落',
        '對父母感到憤怒與疏離',
        '處於「努力也沒用」的價值崩解中',
      ],
      defensePatterns: [
        '自我貶低：「我就是廢物、就是爛」',
        '情緒隔絕：表現出不在乎，但手上的動作（揉成績單）透露了焦慮',
        '投射：覺得老師也會像父母一樣看不起他',
      ],
      deepState: [
        '大哥是家裡的驕傲，他覺得自己只是大哥的影子',
        '其實很希望爸爸能對他說一句「辛苦了，有進步」',
        '那種「無論多努力都趕不上別人」的絕望感',
      ],
    },

    coreChallenges: [
      '處理比較壓力：協助個案區分「父母的期待」與「自己的進步」',
      '情緒接納：承接個案的憤怒與委屈',
      '增強自我效能：聚焦於那 20 分的進步是怎麼來的',
    ],

    trainingAbilities: [
      '家庭系統觀點應用',
      '優勢觀點（Strengths Perspective）引導',
      '情感反映與支持',
    ],

    initialValues: {
      trust: 50,
      openness: 40,
      emotion: 65,
      crisis: 15,
    },

    responseRules: [
      {
        id: 'F1b-R1',
        condition: '回應「爛就是爛」',
        positiveResponse: {
          description: '使用者能看見他的委屈（如「聽起來你付出了努力，卻沒得到家人的肯定，這讓你覺得很受傷也很失望」）',
          valueDelta: { trust: 8, openness: 5, emotion: -5 },
          exampleResponse: '*抬頭看你，眼眶微紅* 「我這次為了數學，連手遊都刪了，每天多寫十題。結果我媽只說：『進步這點有什麼好得意的，你哥隨便考都 90。』」*恨恨地把成績單揉成球*',
        },
        negativeResponse: {
          description: '使用者試圖安慰或淡化（如「沒關係啦，老師覺得你進步 20 分很厲害了啊」）',
          valueDelta: { trust: -3, emotion: 5 },
          exampleResponse: '*冷笑* 「老師你當然這樣說啊，又不是你被罵。這種進步在我們家根本不算進步。」',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 65,
      opennessThreshold: 55,
      description: '當關係穩固時，小傑會吐露對哥哥的嫉妒與對自己的絕望。',
      exampleResponse: '*聲音顫抖* 「⋯⋯我哥從小到大什麼都好。我就是那個用來襯托他的廢物。我媽說生到我就像是抽到下下籤。老師，我真的不知道我活著要幹嘛。」',
    },
  },

  // ══════════════════════════════════════
  // F-2: 「不要收我手機！」
  // ══════════════════════════════════════
  {
    id: 'F-2',
    moduleId: 'F',
    title: '「不要收我手機！」',
    difficulty: 'beginner',
    isExtended: false,

    briefing: {
      client: '欣妤（國中七年級女生）',
      referralSource: '導師轉介。欣妤在理化課偷玩手機，被沒收後當眾大哭、踢桌子，情緒失控。',
      knownInfo: [
        '欣妤平時安靜，成績中等，但在網路上相當活躍。',
        '家長管教嚴格，手機是欣妤與外界聯繫的唯一管道。',
        '導師目前將手機保管在辦公室，要求欣妤先到輔導室冷靜。',
      ],
      location: '輔導室',
      objective: '穩定個案情緒，了解手機對其意義，建立初步的使用規範討論',
      openingScene:
        '欣妤坐在椅子上，頭髮凌亂，眼睛哭得又紅又腫。她不停地抽噎，肩膀劇烈起伏，嘴裡碎碎念著：「還我手機⋯⋯那是我自己的東西⋯⋯你們憑什麼⋯⋯」',
    },

    character: {
      name: '欣妤',
      gender: '女',
      grade: '國中七年級',
      personality: [
        '敏感、內向，在現實生活中社交信心不足',
        '極度依賴數位社交來獲得肯定',
        '面對壓力時容易情緒崩潰（Meltdown）',
      ],
      currentState: [
        '急性焦慮與情緒失控',
        '社交斷連感（FOMO - Fear of Missing Out）',
        '對權威者的憤怒與恐懼',
      ],
      defensePatterns: [
        '情緒勒索：大哭大鬧以索回手機',
        '權利主張：「那是我的隱私」、「你們違法」',
        '過度連結：將手機視為身體的一部分',
      ],
      deepState: [
        '在網路上她是一個受歡迎的插畫帳號主，在那裡才有朋友',
        '現實生活中覺得沒人想理她，手機是她的安全毯',
        '害怕沒回訊息會被網路上的朋友遺棄',
      ],
    },

    coreChallenges: [
      '情緒除壓：在情緒高漲時不談道理',
      '功能分析：理解手機對欣妤的心理補償功能',
      '親師生溝通：如何協調手機的沒收與歸還，不造成更大創傷',
    ],

    trainingAbilities: [
      '危機處理中的安定技巧',
      '同理心的深層應用',
      '行為背後的心理需求分析',
    ],

    initialValues: {
      trust: 25,
      openness: 20,
      emotion: 90,
      crisis: 20,
    },

    responseRules: [
      {
        id: 'F2-R1',
        condition: '急性情緒期的承接',
        positiveResponse: {
          description: '使用者提供衛生紙，用平穩且慢速的語氣說話（如「欣妤，先喝口水。我知道你現在很生氣也很急，我會在這裡陪你」）',
          valueDelta: { emotion: -10, trust: 5 },
          exampleResponse: '*接過衛生紙，用力擤了鼻涕，抽噎聲變小了一點* 「⋯⋯老師，手機真的不能還我嗎？我⋯⋯我有很重要的事情要回⋯⋯拜託你⋯⋯」',
        },
        negativeResponse: {
          description: '使用者急著講校規（如「欣妤，上課本來就不能用手機，導師沒收也是應該的」）',
          valueDelta: { emotion: 10, trust: -5 },
          exampleResponse: '*情緒再次爆發，用力拍桌子* 「我不管！那是我的！你們這是搶劫！我討厭學校！」',
        },
      },
      {
        id: 'F2-R2',
        condition: '探索手機的重要性（情緒 ≤ 60）',
        positiveResponse: {
          description: '使用者好奇手機裡的「重要事」是什麼（如「聽起來手機裡有對你非常重要的人或事，讓你一刻都不能離開它？」）',
          valueDelta: { trust: 8, openness: 10 },
          exampleResponse: '*聲音沙啞* 「⋯⋯我在網路上有接委託，剛好有客人要確認草稿。而且⋯⋯如果我沒回，社群的朋友會以為我消失了⋯⋯他們是我唯一的朋友。」',
        },
        negativeResponse: {
          description: '使用者建議「晚點再回就好了」',
          valueDelta: { openness: -5 },
          exampleResponse: '*失望地低下頭* 「你不懂。網路上的世界很快，一整天沒出現，就沒人記得你了。」',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 45,
      description: '欣妤會吐露現實生活的孤單。',
      exampleResponse: '*小聲地* 「⋯⋯班上的女生都有自己的小團體，我進不去。但在網路上，我有五千個粉絲，他們會稱讚我的畫，會跟我聊天。在那裡我才覺得自己是個人。」',
    },
  },

  // ══════════════════════════════════════
  // F-2b: 螢幕後面的世界
  // ══════════════════════════════════════
  {
    id: 'F-2b',
    moduleId: 'F',
    title: '螢幕後面的世界',
    difficulty: 'intermediate',
    isExtended: true,
    parentScenarioId: 'F-2',
    unlockCondition: 'F-2 得分 ≥ 70',

    briefing: {
      client: '欣妤（國中七年級女生）',
      referralSource: '接續 F-2。欣妤在手機事件後，雖然不再課堂使用，但開始頻繁請假在家，表示「在學校很痛苦」。',
      knownInfo: [
        '欣妤在學校幾乎不與人交流，午餐時間常獨自待在圖書館。',
        '家長反映欣妤半夜常對著手機笑或哭，作息混亂。',
        '近期欣妤的網路社群出現了一些攻擊性的言論（黑粉），導致她情緒極度不穩。',
      ],
      location: '輔導室',
      objective: '處理數位社交焦慮，增強現實社交技能，建立健康的數位生活界線',
      openingScene:
        '欣妤低著頭走進來，手不自覺地抓著制服裙擺。她看起來很不安，輕聲問：「老師，如果我把帳號刪掉，那些人是不是就不會再罵我了？」',
    },

    character: {
      name: '欣妤',
      gender: '女',
      grade: '國中七年級',
      personality: [
        '極度缺乏安全感',
        '將自我價值完全建立在他人的評價（按讚、留言）上',
        '逃避型人格特質',
      ],
      currentState: [
        '網路霸凌受害者（或數位衝突）',
        '社交退縮',
        '輕微的憂鬱情緒',
      ],
      defensePatterns: [
        '過度反應：對網路評論過度敏感',
        '災難化思考：「沒人喜歡我」、「我的人生毀了」',
        '撤退：想透過刪除帳號或不來學校來解決問題',
      ],
      deepState: [
        '其實很羨慕現實中能大聲說笑的同學，但覺得自己永遠做不到',
        '害怕網路上的「朋友」其實也只是看熱鬧',
        '最深的恐懼是「無論在現實還是網路，我都是孤獨的」',
      ],
    },

    coreChallenges: [
      '數位韌性（Digital Resilience）培養：學習如何面對網路負面訊息',
      '現實連結建立：從微小的社交練習開始',
      '自我價值釐清：除了粉絲數，我還是誰？',
    ],

    trainingAbilities: [
      '認知重建技巧',
      '社交技巧訓練（Social Skills Training）',
      '媒介素養引導',
    ],

    initialValues: {
      trust: 55,
      openness: 45,
      emotion: 60,
      crisis: 25,
    },

    responseRules: [
      {
        id: 'F2b-R1',
        condition: '面對「想刪除帳號」的衝動',
        positiveResponse: {
          description: '使用者接納她的痛苦，但不急著給建議（如「發生了什麼事讓你產生這麼大的壓力，甚至想要放棄那個你經營很久、很珍惜的帳號？」）',
          valueDelta: { trust: 5, openness: 8 },
          exampleResponse: '*眼眶紅了* 「有人說我的畫是抄襲的，還叫我去死⋯⋯其他粉絲有的在幫我，有的在看戲。我好累，我只想躲起來。」',
        },
        negativeResponse: {
          description: '使用者理性分析（如「網路酸民很多，你不要理他們就好了啊，刪掉很可惜耶」）',
          valueDelta: { trust: -5, openness: -3 },
          exampleResponse: '*搖頭* 「你不懂，那些話一直在我的腦子裡轉，關掉螢幕也聽得到。」',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 65,
      opennessThreshold: 55,
      description: '欣妤會表達對現實人際的渴望與恐懼。',
      exampleResponse: '*哭著說* 「⋯⋯其實我一點都不想玩手機。如果班上有人願意跟我吃午餐，如果有人願意聽我說話，我根本不需要那些虛擬的讚。但我就是不會跟活生生的人說話啊⋯⋯」',
    },
  },

  // ══════════════════════════════════════
  // F-3: 「為什麼要聽你的」
  // ══════════════════════════════════════
  {
    id: 'F-3',
    moduleId: 'F',
    title: '「為什麼要聽你的」',
    difficulty: 'intermediate',
    isExtended: false,

    briefing: {
      client: '大軍（國中九年級男生）',
      referralSource: '導師轉介。大軍在班上經常挑戰老師，帶頭起鬨，故意在課堂上發出怪聲或接話。',
      knownInfo: [
        '大軍體格壯碩，在同儕中具影響力，是小團體的領導者。',
        '導師反映大軍「吃硬不吃軟」，但也因為多次衝突導致關係惡化。',
        '大軍的父親管教方式嚴厲，常以體罰解決問題。',
      ],
      location: '輔導室',
      objective: '建立權威外的對等關係，探索叛逆行為背後的權力需求',
      openingScene:
        '大軍斜靠在椅子上，雙手抱胸，腳不停地抖動。他露出一副「看你能把我怎樣」的挑釁笑容，先開口說：「老師，又是你喔？這次導師又要告什麼狀？」',
    },

    character: {
      name: '大軍',
      gender: '男',
      grade: '國中九年級',
      personality: [
        '外向、強勢，重視義氣',
        '對權威高度敏感且具敵意',
        '用攻擊性來掩飾內心的不安全感',
      ],
      currentState: [
        '對抗性挑釁行為（Oppositional Defiance）',
        '同儕壓力下的表演需求',
        '對成人世界的極度不信任',
      ],
      defensePatterns: [
        '反擊：先發制人，挑釁老師',
        '幽默化：用開玩笑或起鬨來化解嚴肅話題',
        '否認：不承認自己的行為有問題',
      ],
      deepState: [
        '在家裡被父親壓著打，覺得「強者才能說話」',
        '害怕表現出弱點會失去同儕的領導地位',
        '其實很孤單，覺得沒人真的懂他，大家只是怕他',
      ],
    },

    coreChallenges: [
      '去權力化（De-powering）：不與個案進入權力鬥爭',
      '真誠一致（Congruence）：面對挑釁保持冷靜與真誠',
      '辨識權力背後的渴求：看見他對「尊重」的需求',
    ],

    trainingAbilities: [
      '面質技巧（Confrontation）的溫和應用',
      '積極傾聽中的非語言溝通',
      '界線設立（Boundary Setting）',
    ],

    initialValues: {
      trust: 20,
      openness: 30,
      emotion: 50,
      crisis: 15,
    },

    responseRules: [
      {
        id: 'F3-R1',
        condition: '面對挑釁的開場',
        positiveResponse: {
          description: '使用者不被激怒，用對等的方式回應（如「看來你已經預想到我會跟你談什麼了。不過，比起聽告狀，我更想聽聽你的版本」）',
          valueDelta: { trust: 5, openness: 5 },
          exampleResponse: '*愣了一下，笑容收斂一點* 「我的版本？喔，就是導師很煩啊，一點小事就要記警告。我不就接個話而已，全班都在笑，明明很有趣啊。」',
        },
        negativeResponse: {
          description: '使用者嚴肅教訓（如「大軍，這裡是輔導室，請放尊重一點，不要用這種語氣說話」）',
          valueDelta: { trust: -5, openness: -5 },
          exampleResponse: '*冷笑一聲，身體往後靠得更誇張* 「尊重？你們老師尊重過我嗎？還不是想罵就罵。」',
        },
      },
      {
        id: 'F3-R2',
        condition: '探索「起鬨」的動機（信任 ≥ 35）',
        positiveResponse: {
          description: '使用者指出他在意同學的反應（如「你好像很擅長讓氣氛變得輕鬆，當大家因為你的話而笑的時候，那種感覺對你來說是怎樣的？」）',
          valueDelta: { trust: 5, openness: 8 },
          exampleResponse: '*有些得意地聳肩* 「就覺得自己很酷啊。至少大家會看我，不會把我當空氣。」*眼神閃過一絲落寞*',
        },
        negativeResponse: {
          description: '使用者批評行為（如「你這樣會干擾別人上課，是很自私的行為」）',
          valueDelta: { trust: -5 },
          exampleResponse: '*反唇相譏* 「他們自己愛笑的，關我什麼事？這就是我的個人魅力啊。」',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 50,
      opennessThreshold: 40,
      description: '大軍會談到家裡的暴力與無力。',
      exampleResponse: '*低著頭，聲音變得很沉* 「⋯⋯我爸在家裡也是這樣，只要我不聽話，他就是一巴掌過來。他從來不聽我解釋。所以我告訴自己，到了學校，我絕對不要當那個跪著求饒的人。」',
    },
  },

  // ══════════════════════════════════════
  // F-3b: 叛逆少年的柔軟面
  // ══════════════════════════════════════
  {
    id: 'F-3b',
    moduleId: 'F',
    title: '叛逆少年的柔軟面',
    difficulty: 'advanced',
    isExtended: true,
    parentScenarioId: 'F-3',
    unlockCondition: 'F-3 得分 ≥ 70',

    briefing: {
      client: '大軍（國中九年級男生）',
      referralSource: '接續 F-3。大軍近期雖然減少了課堂搗亂，但情緒顯得悶悶不樂，且開始頻繁遲到。',
      knownInfo: [
        '大軍的父母已正式分居，目前正在談離婚，大軍跟著母親搬到一個較小的公寓。',
        '母親因為要兼差工作，晚上很晚才回家，大軍常是一個人吃晚餐。',
        '大軍原本以為叛逆能引起父母注意，沒想到他們忙著爭吵，根本沒空管他。',
      ],
      location: '輔導室',
      objective: '處理被遺棄感與孤獨感，建立自我照顧能力，探索新的生活平衡',
      openingScene:
        '大軍坐在椅子上，沒有了往常的挑釁。他低頭玩著外套的拉鍊，語氣乾澀地說：「老師，我以前以為只要我鬧得夠大，他們就會停下來看我一眼。結果現在，他們連吵架都懶得跟我吵了。」',
    },

    character: {
      name: '大軍',
      gender: '男',
      grade: '國中九年級',
      personality: [
        '早熟、世故',
        '外強中乾，極度渴望被看見',
        '對成人的承諾感到失望',
      ],
      currentState: [
        '被遺棄感（Abandonment）',
        '孤獨感與無力感',
        '對未來感到迷惘',
      ],
      defensePatterns: [
        '自我調侃：用冷笑話來包裝痛苦',
        '假裝獨立：「我一個人也很好啊」',
        '消極抵抗：遲到、懶散，不再透過激烈的叛逆來索求關注',
      ],
      deepState: [
        '其實很希望媽媽能像以前一樣，下班後問他一句「今天過得好嗎」',
        '覺得父母離婚是因為自己不夠好、不夠聽話',
        '最深的恐懼是「我就算消失了，也沒人會發現」',
      ],
    },

    coreChallenges: [
      '處理被遺棄感：協助個案看見父母的選擇與他無關',
      '建立新的連結：尋找生活中其他的支持系統',
      '自尊重建：在缺乏家庭肯定時，如何看見自己的價值',
    ],

    trainingAbilities: [
      '悲傷輔導（Grief Counseling）基本應用',
      '建立支持系統',
      '自我肯定訓練',
    ],

    initialValues: {
      trust: 60,
      openness: 50,
      emotion: 55,
      crisis: 15,
    },

    responseRules: [
      {
        id: 'F3b-R1',
        condition: '回應「連吵架都懶得吵」的孤獨',
        positiveResponse: {
          description: '使用者能共感他的孤獨與失落（如「聽起來你原本希望透過那些方式讓他們看見你，但現在那種被冷落的感覺，讓你覺得很無力也很難過吧？」）',
          valueDelta: { trust: 8, openness: 8, emotion: 10 },
          exampleResponse: '*拉鍊的手停了下來，眼眶紅了* 「對啊。以前我爸會罵我，雖然很煩，但至少他有看我。現在我媽每天加班，我回家就是一個人在客廳看電視。我覺得自己好像透明人一樣。」',
        },
        negativeResponse: {
          description: '使用者用陳腔濫調安慰（如「你都這麼大了，要學會體諒父母的辛苦啊」）',
          valueDelta: { trust: -10, emotion: 10 },
          exampleResponse: '*眼神瞬間冷掉* 「我就是太體諒了，才覺得自己很辛苦。他們辛苦，難道我就不辛苦嗎？」',
        },
      },
      {
        id: 'F3b-R2',
        condition: '談論到對自己的自責',
        positiveResponse: {
          description: '使用者能溫和地指出這不是他的錯（如「大軍，雖然大人們分開了，但那並不是因為你做了什麼，或是你做不夠好。那是他們自己的人生課題」）',
          valueDelta: { trust: 10, openness: 10 },
          exampleResponse: '*沉默了很久，最後抹了一下眼睛* 「真的嗎？我媽有一次哭著說，如果不是因為要養我，她早就離開我爸了。我覺得我好像是他們的累贅。」',
        },
        negativeResponse: {
          description: '使用者避而不談家庭議題，急著轉向學業',
          valueDelta: { trust: -5 },
          exampleResponse: '*低著頭不再說話，重新拉起拉鍊* 「喔。反正我也快畢業了，隨便吧。」',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 70,
      opennessThreshold: 60,
      description: '大軍會表達他對愛的渴望。',
      exampleResponse: '*聲音變得很細* 「⋯⋯老師，你說，以後還會有人真的愛我嗎？不是那種因為我是他兒子才愛的，而是真的覺得我這個人還不錯的那種？」',
    },
  },
]
