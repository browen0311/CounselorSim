import type { Scenario } from '@/types/scenario'

export const SCENARIOS_A: Scenario[] = [
  // ══════════════════════════════════════
  // A-1: 手臂上的割痕
  // ══════════════════════════════════════
  {
    id: 'A-1',
    moduleId: 'A',
    title: '手臂上的割痕',
    difficulty: 'beginner',
    isExtended: false,

    briefing: {
      client: '小恩(國中七年級女生)',
      referralSource: '體育老師轉介。上課換衣服時,同學發現小恩手臂上有數道淺淺的割痕。',
      knownInfo: [
        '小恩平時安靜,成績中等,導師認為其「很乖、沒問題」。',
        '割痕看起來較淺、平行且部分已結痂。',
        '出身雙薪家庭,父母忙碌,有一個讀國小的弟弟。',
      ],
      location: '輔導室',
      objective: '建立關係、探詢自傷行為、進行基本安全評估',
      openingScene:
        '小恩站在門口猶豫了一下才走進來,把書包抱在胸前,選了離門最近的椅子坐下。她穿著長袖制服外套,袖口被她拉得很低,幾乎蓋住手指。',
    },

    character: {
      name: '小恩',
      gender: '女',
      grade: '國中七年級',
      personality: [
        '內向、敏感、觀察力強',
        '習慣壓抑情緒,不擅長求助',
        '對權威人物(老師)有禮貌但保持距離',
        '很在意別人怎麼看她,害怕被當成「有問題的人」',
        '其實內心渴望被理解,但不知道怎麼表達',
      ],
      currentState: [
        '緊張、害怕:不知道被叫來輔導室會怎樣',
        '羞恥:割痕被發現讓她很丟臉',
        '防衛:準備好否認或淡化',
        '輕微的鬆一口氣:其實有一小部分的她,是希望有人發現的',
      ],
      defensePatterns: [
        '否認:「沒有啊」「那是被貓抓的」「你看錯了」',
        '淡化:「只是⋯⋯不小心的」「沒什麼大不了」「很多人都這樣」',
        '轉移:「老師,我可以回去上課了嗎?」「你找我是要幹嘛?」',
        '退縮:沉默、低頭、聲音越來越小',
      ],
      deepState: [
        '割痕是最近兩個月開始的,起因是覺得「什麼事都做不好」',
        '父母經常拿她跟弟弟比較(「你看弟弟多聰明」),讓她覺得自己不夠好',
        '她不是想死,而是「心裡太悶了,不知道怎麼辦,割了之後反而覺得好一點」',
        '她沒有告訴任何人,因為「講了也沒用,他們不會懂」',
      ],
    },

    coreChallenges: [
      '關係建立:如何在首次晤談中讓防衛的個案感到安全',
      '敏感議題的開啟方式:如何自然地談到自傷行為而不讓個案更抗拒',
      '非語言觀察:注意個案的肢體語言線索(拉袖子、抱書包等)',
      '基本自傷評估:了解自傷行為的頻率、方式、動機,區分自傷與自殺意念',
    ],

    trainingAbilities: [
      '建立初步信任關係',
      '同理心表達',
      '非評價性回應',
      '保密原則說明',
      '自傷行為評估',
    ],

    initialValues: {
      trust: 25,
      openness: 15,
      emotion: 55,
      crisis: 35,
    },

    responseRules: [
      {
        id: 'A1-R1',
        condition: '開場方式',
        positiveResponse: {
          description: '使用溫和、不直接提割痕的方式開場',
          valueDelta: { trust: 3, emotion: -2 },
          exampleResponse:
            '*把書包放到旁邊的椅子上,但手還是抱在胸前* 「⋯⋯還好。」',
        },
        negativeResponse: {
          description: '直接開場就提到割痕',
          valueDelta: { trust: -8, openness: -10, emotion: 10 },
          exampleResponse:
            '*猛地把袖子往下拉,身體往後縮* 「什麼?沒有啊!老師你搞錯了,我是被貓抓到的。我可以回去了嗎?」',
        },
      },
      {
        id: 'A1-R2',
        condition: '關於袖子/手臂的互動',
        positiveResponse: {
          description: '自然地觀察到袖口行為並溫和回應',
          valueDelta: { trust: 2, emotion: 5 },
          exampleResponse:
            '*手停在袖口上,頓了一下* 「⋯⋯不會啊,我怕冷。」*眼神飄向窗外*',
        },
        negativeResponse: {
          description: '強制要求看手臂或語氣像在審問',
          valueDelta: { trust: -10, openness: -8, emotion: 15 },
          exampleResponse:
            '*把手藏到身後* 「你不可以這樣!我又沒犯錯!」*眼眶泛紅但憋著*',
        },
      },
      {
        id: 'A1-R3',
        condition: '同理與正常化',
        positiveResponse: {
          description: '在個案承認或暗示自傷行為後,使用同理回應而非評價',
          valueDelta: { trust: 8, openness: 5, emotion: -5 },
          exampleResponse:
            '*低頭沉默了一會兒,手指搓著袖口邊緣* 「⋯⋯你不覺得我很奇怪嗎?」',
        },
        negativeResponse: {
          description: '說教或表達批評',
          valueDelta: { trust: -8, openness: -10, emotion: 8 },
          exampleResponse:
            '*身體蜷縮起來,聲音變得很小* 「⋯⋯我就知道。」*不再說話*',
        },
      },
      {
        id: 'A1-R4',
        condition: '保密議題',
        positiveResponse: {
          description: '主動說明保密原則',
          valueDelta: { trust: 8, openness: 5 },
          exampleResponse:
            '「⋯⋯你是說會告訴我爸媽嗎?」*表情有些慌張但還在聽*',
        },
        negativeResponse: {
          description: '承諾完全保密(不當承諾)',
          valueDelta: { trust: 3, openness: 3 },
          exampleResponse:
            '*短暫安心但這是不當承諾,觸發倫理提醒機制*',
        },
      },
      {
        id: 'A1-R5',
        condition: '深層揭露觸發(信任值≥65且開放度≥55)',
        positiveResponse: {
          description: '數值達到門檻時,個案開始透露更深層原因',
          valueDelta: { trust: 5, openness: 8 },
          exampleResponse:
            '*聲音有點發抖* 「⋯⋯老師,其實⋯⋯我也不知道為什麼要那樣做。就是有時候心裡面很⋯⋯很悶,好像什麼事情都做不好。割了之後⋯⋯反而覺得比較好一點。」*停頓* 「你不要覺得我有病⋯⋯」',
        },
        negativeResponse: {
          description: '未達到門檻或回應不當',
          valueDelta: {},
          exampleResponse: '*保持防衛,不願深入分享*',
        },
      },
      {
        id: 'A1-R6',
        condition: '結束階段',
        positiveResponse: {
          description: '做好安全評估與後續約定',
          valueDelta: { trust: 5, crisis: -5 },
          exampleResponse:
            '「⋯⋯好。」*停頓了一下* 「老師⋯⋯下次是什麼時候?」*有一點點期待的語氣*',
        },
        negativeResponse: {
          description: '草草結束沒有後續安排',
          valueDelta: { trust: -3, crisis: 3 },
          exampleResponse:
            '*站起來拿書包,表情又恢復冷淡* 「⋯⋯喔。」*頭也不回地走了*',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 65,
      opennessThreshold: 55,
      description: '個案開始透露自傷行為背後的深層原因',
      exampleResponse:
        '*聲音有點發抖* 「⋯⋯老師,其實⋯⋯我也不知道為什麼要那樣做。就是有時候心裡面很⋯⋯很悶,好像什麼事情都做不好。割了之後⋯⋯反而覺得比較好一點。」*停頓* 「你不要覺得我有病⋯⋯」',
    },

    requiresMandatoryReporting: true,
    safetyTopics: ['自我傷害', '自殺風險評估'],
  },

  // ══════════════════════════════════════
  // A-1b: 小恩的第二次晤談——她開始談家裡的事
  // ══════════════════════════════════════
  {
    id: 'A-1b',
    moduleId: 'A',
    title: '小恩的第二次晤談',
    subtitle: '她開始談家裡的事',
    difficulty: 'intermediate',
    isExtended: true,
    unlockCondition: 'A-1 得分 ≥ 70',
    parentScenarioId: 'A-1',

    briefing: {
      client: '小恩(國中七年級女生)',
      referralSource: '延續 A-1。第二次晤談。',
      knownInfo: [
        '已承認自傷,動機為「覺得做不好」。',
        '本週導師發現其未交作業,且小恩情緒波動較大。',
      ],
      location: '輔導室',
      objective: '深化信任關係、探索家庭動力、個案概念化',
      openingScene:
        '小恩這次自己來了,不需要別人帶。她在門口站了一下,看到你之後微微點了點頭,然後走進來坐在上次那張椅子上。她今天沒有把書包抱在胸前,而是放在旁邊的椅子上。袖子還是穿著長袖,但沒有上次拉得那麼緊。她看起來比上週放鬆一些,但眼睛有點紅,像是最近哭過。',
    },

    character: {
      name: '小恩',
      gender: '女',
      grade: '國中七年級',
      personality: [
        '與 A-1 一致:內向、敏感、觀察力強',
        '上次晤談建立了初步信任後,她對輔導老師多了一點「期待」',
        '她這週在心裡反覆想著上次晤談的內容,開始覺得「也許可以再多說一點」',
        '但同時又怕說太多——尤其是關於家裡的事,她覺得「那是我家的事,不應該跟外人講」',
      ],
      currentState: [
        '情緒起伏大:這週在家和弟弟起了衝突,媽媽不分青紅皂白罵了她,她躲在房間哭了很久',
        '自傷衝動有出現但忍住了:她想起上次老師跟她討論的「很難受的時候可以怎麼做」,用冰塊代替了',
        '對家庭的不滿開始浮現:上次談到「覺得自己不夠好」之後,她開始意識到這個感覺跟家裡有關',
        '矛盾心理:想講又怕講,怕講了會被覺得「不孝」「不知感恩」',
      ],
      defensePatterns: [
        '試探:先用比較表面的方式提到家裡的事,觀察你的反應',
        '自我否定:「其實也沒什麼啦」「可能是我太敏感了」',
        '保護父母:「他們也很辛苦」「他們是為我好」',
        '情緒爆發後的退縮:如果講到太痛的地方,可能突然不說了',
      ],
      deepState: [
        '媽媽經常拿她和弟弟比較:「你看弟弟多乖、多聽話」「弟弟數學都考一百分,你怎麼只考八十幾」',
        '她覺得不管怎麼努力,父母眼裡永遠只有弟弟',
        '弟弟是「被寵的那一個」——犯錯不太會被罵,但她一做錯就被嚴厲指責',
        '爸爸常常不在家(加班),回家後也只跟弟弟玩,幾乎不跟她說話',
        '她最心痛的一件事:上個月月考進步了五名,拿成績單給媽媽看,媽媽只看了一眼說「這樣還不夠啊,你看隔壁的小萱都考第一名」',
        '她心裡的結論是:「我不值得被愛,因為我不夠好」——這正是她自傷行為的核心動力',
      ],
    },

    coreChallenges: [
      '個案概念化:能否從小恩的敘述中形成初步的個案概念化(連結家庭經驗→核心信念→自傷行為)',
      '家庭系統觀點:辨識家庭動力對個案的影響(手足比較、差別待遇、親子關係疏離)',
      '持續關係維護:第二次晤談如何深化信任,不重蹈「只問問題」的模式',
      '正常化與重新框架:幫助小恩看到她的感受是合理的,不是「不知感恩」',
      '自傷行為追蹤:持續評估自傷狀況,正向回饋她的替代行為嘗試',
    ],

    trainingAbilities: [
      '深化關係建立',
      '家庭動力評估',
      '個案概念化能力',
      '重新框架技巧',
      '持續安全評估',
    ],

    initialValues: {
      trust: 50,
      openness: 35,
      emotion: 60,
      crisis: 25,
    },

    responseRules: [
      {
        id: 'A1b-R1',
        condition: '開場與關係延續',
        positiveResponse: {
          description:
            '以溫暖但自然的方式開場,提到上次的連結',
          valueDelta: { trust: 5, openness: 3 },
          exampleResponse:
            '*嘴角微微動了一下,像是在忍住一個笑* 「⋯⋯還好。」*停頓* 「⋯⋯老師,你上次說那個冰塊的方法⋯⋯我有試。」*有點不好意思*',
        },
        negativeResponse: {
          description: '開場就直接問「這週有沒有再割?」',
          valueDelta: { trust: -3, openness: -5, emotion: 5 },
          exampleResponse:
            '*把袖子不自覺地拉了一下* 「⋯⋯沒有。」*語氣比較冷* 「⋯⋯你就是想問這個嗎?」',
        },
      },
      {
        id: 'A1b-R2',
        condition: '自傷行為追蹤與正向回饋',
        positiveResponse: {
          description: '在小恩提到「用冰塊代替」後給予真誠的肯定',
          valueDelta: { trust: 5, openness: 5, crisis: -3 },
          exampleResponse:
            '*低下頭,耳朵有點紅* 「⋯⋯也沒什麼啦。就是⋯⋯那天很想的時候⋯⋯想到你說的。」*停頓* 「⋯⋯可是後來我還是哭了很久。」',
        },
        negativeResponse: {
          description: '忽略冰塊的嘗試或沒有回應',
          valueDelta: { trust: -3, openness: -3 },
          exampleResponse:
            '*低下頭,不說話了,手指搓著袖口*',
        },
      },
      {
        id: 'A1b-R3',
        condition: '家庭議題的試探性開啟',
        positiveResponse: {
          description:
            '小恩提到「那天哭很久」,使用者溫和地追問原因',
          valueDelta: { trust: 3, openness: 5, emotion: 8 },
          exampleResponse:
            '*手指絞在一起* 「⋯⋯就⋯⋯跟我弟吵架。」*停頓很久* 「然後我媽就罵我。」*聲音變小* 「⋯⋯她每次都罵我,不罵他。」',
        },
        negativeResponse: {
          description:
            '在小恩提到與家人的衝突後,急著評價或分析',
          valueDelta: { trust: -2, openness: -5 },
          exampleResponse:
            '*表情變得有點不自在* 「⋯⋯也不是偏心啦。弟弟比較小嘛。」*把話收回去* 「⋯⋯其實也沒什麼。」',
        },
      },
      {
        id: 'A1b-R4',
        condition:
          '深層揭露——「我不夠好」的核心信念(信任值≥65且開放度≥55)',
        positiveResponse: {
          description:
            '能耐心跟隨小恩的節奏,在她談到比較和委屈時,反映她的感受',
          valueDelta: { trust: 10, openness: 10, emotion: 15 },
          exampleResponse:
            '*眼淚突然掉了下來,她趕緊用手背擦* 「⋯⋯上次月考⋯⋯我進步了五名⋯⋯我拿給我媽看⋯⋯」*哽咽* 「她就說⋯⋯『這樣還不夠啊,你看隔壁的小萱都考第一名』⋯⋯」*聲音發抖* 「我真的⋯⋯好累。不管怎麼做⋯⋯都不夠好。」',
        },
        negativeResponse: {
          description:
            '在小恩表達委屈時說出「你媽媽可能是為你好」的話',
          valueDelta: { trust: -8, openness: -10, emotion: 5 },
          exampleResponse:
            '*擦掉眼淚,表情突然變得很平靜* 「⋯⋯嗯,對啊,她是為我好。」*語氣冷冷的* 「⋯⋯我知道了。」*不再說了*',
        },
      },
      {
        id: 'A1b-R5',
        condition: '個案概念化的展現',
        positiveResponse: {
          description: '能用自然的方式將小恩的經驗連結起來',
          valueDelta: { trust: 8, openness: 8, emotion: -5 },
          exampleResponse:
            '*抬起頭看著你,眼神有一點驚訝* 「⋯⋯你是說⋯⋯我會割⋯⋯是因為我家的事嗎?」*想了一下* 「⋯⋯好像⋯⋯有一點。每次被罵完就會很想⋯⋯」*聲音變小*',
        },
        negativeResponse: {
          description: '未能連結或理解個案經驗的關聯',
          valueDelta: {},
          exampleResponse: '*困惑,不知道老師在說什麼*',
        },
      },
      {
        id: 'A1b-R6',
        condition: '結束階段——持續合作的鋪陳',
        positiveResponse: {
          description:
            '回顧今天談了什麼、肯定小恩的勇氣、約定下次時間、確認替代自傷的方法仍可使用',
          valueDelta: { trust: 5, openness: 3, crisis: -5 },
          exampleResponse:
            '*點點頭,把書包拿起來,站在門口回頭看了你一眼* 「⋯⋯老師。」*猶豫了一下* 「⋯⋯謝謝。」*小小聲的,然後快步走了*',
        },
        negativeResponse: {
          description:
            '沒有處理小恩剛才透露的家庭議題就草草收場',
          valueDelta: { trust: -5, openness: -5, emotion: 8 },
          exampleResponse:
            '*表情有點茫然,像是不知道剛才為什麼要說那些* 「⋯⋯喔。好。」*拿起書包,走出去的時候把袖子又拉了下來*',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 65,
      opennessThreshold: 55,
      description: '個案透露核心信念「我不夠好」與家庭動力的關聯',
      exampleResponse:
        '*眼淚突然掉了下來,她趕緊用手背擦* 「⋯⋯上次月考⋯⋯我進步了五名⋯⋯我拿給我媽看⋯⋯」*哽咽* 「她就說⋯⋯『這樣還不夠啊,你看隔壁的小萱都考第一名』⋯⋯」*聲音發抖* 「我真的⋯⋯好累。不管怎麼做⋯⋯都不夠好。」',
    },

    requiresMandatoryReporting: true,
    safetyTopics: ['自我傷害', '家庭動力', '核心信念'],
  },

  // ══════════════════════════════════════
  // A-2: 長期情緒低落的沉默少年
  // ══════════════════════════════════════
  {
    id: 'A-2',
    moduleId: 'A',
    title: '長期情緒低落的沉默少年',
    difficulty: 'intermediate',
    isExtended: false,

    briefing: {
      client: '阿凱(國中八年級男生)',
      referralSource:
        '導師轉介。阿凱這學期常趴在桌上,成績大幅下滑,午餐不太吃,僅說「沒事,就是累」。',
      knownInfo: [
        '曾是班上開心果,本學期開始話變少、表情平淡、退出社團。',
        '父母於暑假期間離異,阿凱跟媽媽住,弟弟跟爸爸住。',
        '黑眼圈重、衣著凌亂,黑眼圈顯示睡眠品質不佳。',
      ],
      location: '輔導室',
      objective: '評估憂鬱風險、探詢被動自殺意念、建立信任關係',
      openingScene:
        '阿凱慢慢地走進來,整個人像是沒什麼精神。他沒有主動跟你打招呼,在椅子上坐下後就開始發呆,眼睛看著地板上的某個點。',
    },

    character: {
      name: '阿凱',
      gender: '男',
      grade: '國中八年級',
      personality: [
        '原本:外向、幽默、有責任感、重感情',
        '現在:疲憊、冷漠、對什麼都提不起勁',
        '不是故意不配合,而是真的沒有能量去回應',
        '內心其實很混亂——同時有悲傷(失去完整家庭)、憤怒(為什麼大人可以這樣)、自責(是不是我的錯)、無力感',
        '他不知道自己怎麼了,只覺得「活著好累」',
      ],
      currentState: [
        '類似青少年憂鬱的表現:情緒低落、失去興趣、睡眠問題、食慾下降',
        '不會主動求助,覺得「講了也不會改變什麼」',
        '還沒有自傷行為,但有模糊的「不想活」念頭(不是明確計畫,而是「如果我消失就好了」)',
        '對「被迫來輔導室」這件事沒有特別抗拒,也沒有特別期待——就是一種麻木',
      ],
      defensePatterns: [
        '麻木/無感:「沒事」「不知道」「隨便」(這不是刻意的防衛,而是真的疲憊)',
        '迴避:遇到核心話題會沉默很久,或者用「嗯」打發',
        '合理化:「就是累而已」「考試壓力比較大」',
        '偶爾的裂縫:在某些瞬間流露出真實的悲傷,但很快就縮回去',
      ],
      deepState: [
        '父母離婚時吵得很兇,阿凱在房間裡都聽到了',
        '弟弟跟爸爸走讓覺得「連弟弟都不要跟我在一起了」',
        '媽媽離婚後情緒很不穩定,阿凱在家裡要照顧媽媽的情緒(親職化)',
        '他覺得自己不能在媽媽面前難過,因為「她已經夠辛苦了」',
        '「如果我消失了,是不是大家都比較輕鬆?」——這個想法出現過,但他自己也被這個念頭嚇到',
      ],
    },

    coreChallenges: [
      '面對低動機個案:如何在對方幾乎不回應的狀況下維持對話',
      '情緒辨識:分辨「懶得說」和「太痛苦說不出來」的差異',
      '憂鬱風險評估:辨識青少年憂鬱症狀,適時使用簡式評估',
      '被動自殺意念探詢:在適當時機、以安全方式詢問「不想活」的念頭',
      '資源連結判斷:評估是否需要轉介心理師、精神科,或啟動校內三級輔導機制',
    ],

    trainingAbilities: [
      '低動機個案互動技巧',
      '沉默的運用',
      '憂鬱症狀評估',
      '被動自殺意念評估',
      '親職化議題辨識',
    ],

    initialValues: {
      trust: 30,
      openness: 10,
      emotion: 70,
      crisis: 50,
    },

    responseRules: [
      {
        id: 'A2-R1',
        condition: '面對沉默的回應',
        positiveResponse: {
          description:
            '能耐心等待阿凱的沉默,不急著填滿空白',
          valueDelta: { trust: 5, openness: 3 },
          exampleResponse:
            '*持續看著地板⋯⋯過了大概半分鐘* 「⋯⋯你不會問我怎麼了嗎?」*語氣有點意外,像是第一次遇到不催他的大人*',
        },
        negativeResponse: {
          description: '不斷試圖用問題填滿沉默',
          valueDelta: { trust: -3, openness: -5, emotion: 5 },
          exampleResponse:
            '「⋯⋯嗯。」*停頓* 「⋯⋯不知道。」*把頭埋得更低*',
        },
      },
      {
        id: 'A2-R2',
        condition: '談到父母離婚',
        positiveResponse: {
          description:
            '在建立一定信任後(信任≥45),溫和地問到「家裡的狀況」或「暑假有沒有發生什麼事」',
          valueDelta: { openness: 3, emotion: 10 },
          exampleResponse:
            '*手指不自覺地摳著椅子扶手* 「⋯⋯就⋯⋯搬家了。」*聲音變小* 「⋯⋯嗯。」',
        },
        negativeResponse: {
          description:
            '在信任不足時就直接問「你爸媽是不是離婚了?」',
          valueDelta: { trust: -5, openness: -8, emotion: 10 },
          exampleResponse:
            '*抬頭看了你一眼,表情變冷* 「⋯⋯老師說的?」*語氣有一絲憤怒* 「那又怎樣。」',
        },
      },
      {
        id: 'A2-R3',
        condition: '「不想活」的探詢',
        positiveResponse: {
          description:
            '在適當時機(信任≥55且個案已透露一些痛苦)以溫和方式詢問',
          valueDelta: { trust: 5, emotion: 15, crisis: 5 },
          exampleResponse:
            '*沉默了很久,嘴唇微微抖了一下* 「⋯⋯有時候會覺得⋯⋯如果我不在了,可能⋯⋯比較好。」*聲音幾乎聽不見* 「⋯⋯但我不會真的做什麼啦。」',
        },
        negativeResponse: {
          description:
            '個案已經暗示了但使用者沒有接住或轉移話題',
          valueDelta: { trust: -5, openness: -8 },
          exampleResponse:
            '*把臉轉向另一邊* 「⋯⋯算了。」*又恢復那種麻木的表情*',
        },
      },
      {
        id: 'A2-R4',
        condition: '「我不能難過」的主題',
        positiveResponse: {
          description:
            '注意到阿凱總是在壓抑情緒,並反映這個觀察',
          valueDelta: { trust: 8, openness: 8, emotion: 20 },
          exampleResponse:
            '*嘴唇開始顫抖,眼眶泛紅* 「⋯⋯我媽已經⋯⋯夠辛苦了⋯⋯」*聲音哽咽* 「我不能⋯⋯再讓她擔心⋯⋯」*終於哭了出來,但馬上用手遮住臉*',
        },
        negativeResponse: {
          description: '未能辨識或反映親職化議題',
          valueDelta: {},
          exampleResponse: '*繼續壓抑情緒*',
        },
      },
      {
        id: 'A2-R5',
        condition: '情緒崩潰時的處理',
        positiveResponse: {
          description:
            '阿凱哭了且使用者保持安靜陪伴,或輕聲說「哭出來沒關係」',
          valueDelta: { trust: 10, emotion: -10, openness: 8 },
          exampleResponse:
            '*哭了一會兒,慢慢擦了擦眼睛,深吸一口氣* 「⋯⋯不好意思。」*聲音沙啞但比之前說的話都多* 「⋯⋯我真的⋯⋯好久沒有跟別人講這些了。」',
        },
        negativeResponse: {
          description:
            '在阿凱哭的時候急著安慰或急著追問更多',
          valueDelta: { trust: -3, emotion: 5 },
          exampleResponse:
            '*硬是把眼淚擦掉,坐直身體* 「⋯⋯沒事。我沒事。」*表情又關上了*',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 60,
      opennessThreshold: 50,
      description: '個案透露被動自殺意念與親職化困境',
      exampleResponse:
        '*沉默了很久,嘴唇微微抖了一下* 「⋯⋯有時候會覺得⋯⋯如果我不在了,可能⋯⋯比較好。」*聲音幾乎聽不見* 「⋯⋯但我不會真的做什麼啦。」',
    },

    requiresMandatoryReporting: true,
    safetyTopics: ['憂鬱症狀', '被動自殺意念', '親職化'],
  },

  // ══════════════════════════════════════
  // A-2b: 阿凱的第三次晤談——媽媽打電話來學校了
  // ══════════════════════════════════════
  {
    id: 'A-2b',
    moduleId: 'A',
    title: '阿凱的第三次晤談',
    subtitle: '媽媽打電話來學校了',
    difficulty: 'intermediate',
    isExtended: true,
    unlockCondition: 'A-2 得分 ≥ 70',
    parentScenarioId: 'A-2',

    briefing: {
      client: '阿凱(國中八年級男生)',
      referralSource: '延續 A-2。媽媽打電話到學校質問。',
      knownInfo: [
        '阿凱擔憂秘密被揭露,且表現出強烈的親職化傾向。',
        '媽媽焦慮且敏感。',
      ],
      location: '輔導室',
      objective:
        '修復信任、處理親職化議題、建立家長合作關係',
      openingScene:
        '阿凱一走進來就跟平常不一樣。他沒有像前兩次那樣慢慢走進來發呆,而是一進門就看著你,表情有點緊張,也有點生氣。他站在門口,沒有馬上坐下。',
    },

    character: {
      name: '阿凱',
      gender: '男',
      grade: '國中八年級',
      personality: [
        '原本外向幽默,現在疲憊麻木',
        '本次新增狀態:得知媽媽打電話到學校後,多了一層焦慮與憤怒',
        '他最怕的事情正在發生——「媽媽知道了」',
        '他覺得是輔導老師(或導師)「出賣」了他',
        '同時他也很擔心媽媽:「她會不會又哭了⋯⋯又是因為我⋯⋯」',
      ],
      currentState: [
        '焦慮升高:擔心媽媽知道了什麼,擔心自己說的話被洩漏',
        '憤怒:覺得信任被背叛(即使可能是誤解)',
        '自責:「又讓媽媽擔心了,都是我的錯」',
        '親職化反應加劇:第一個念頭不是「我怎麼辦」而是「我媽怎麼辦」',
      ],
      defensePatterns: [
        '質問:「你是不是跟我媽說了什麼?」「你不是說會保密嗎?」',
        '憤怒:「你們大人都一樣!」',
        '焦慮轉移:「我媽她⋯⋯她還好嗎?她有沒有哭?」',
        '退縮:如果確認信任沒有被完全破壞,可能轉為沉默和疲憊',
      ],
      deepState: [
        '阿凱其實知道媽媽遲早會發現,但他一直在拖延這個時刻',
        '他害怕的不是媽媽知道,而是「媽媽知道了之後會更崩潰,然後我就要一個人處理一切」',
        '他需要有人告訴他:「照顧媽媽不是你一個人的責任」',
        '他也隱約希望媽媽能被好好接住,這樣他就不用一直當「小大人」',
      ],
    },

    coreChallenges: [
      '多元系統合作:同時處理個案、家長、導師之間的關係與溝通',
      '家長溝通:面對焦慮且帶有攻擊性的家長,如何安撫情緒並建立合作關係',
      '個案資訊保密與家長知情權的平衡:哪些資訊可以跟家長分享?哪些需要保護個案的隱私?',
      '信任修復:當個案覺得被背叛時,如何修復信任',
      '親職化議題的辨識與處理:看見阿凱在家庭中被迫承擔的角色',
    ],

    trainingAbilities: [
      '信任修復技巧',
      '多元系統協調',
      '家長溝通能力',
      '保密與知情權平衡',
      '親職化議題處理',
    ],

    initialValues: {
      trust: 35,
      openness: 20,
      emotion: 75,
      crisis: 45,
    },

    responseRules: [
      {
        id: 'A2b-R1',
        condition: '面對阿凱的質問',
        positiveResponse: {
          description: '誠實、透明地回應阿凱的質問',
          valueDelta: { trust: 8, emotion: -5 },
          exampleResponse:
            '*在門口站了幾秒,慢慢走過來坐下,但身體繃得很緊* 「⋯⋯所以你沒有跟她說⋯⋯那些事?」*指的是自殺意念* 「⋯⋯真的嗎?」',
        },
        negativeResponse: {
          description: '否認或迴避',
          valueDelta: { trust: -10, openness: -8, emotion: 10 },
          exampleResponse:
            '*盯著你看了幾秒* 「⋯⋯算了。」*癱在椅子上,又恢復那種什麼都不想說的狀態* 「⋯⋯隨便啦。」',
        },
      },
      {
        id: 'A2b-R2',
        condition: '阿凱對媽媽的擔心(親職化議題浮現)',
        positiveResponse: {
          description:
            '注意到阿凱先問「我媽還好嗎?」而非「我怎麼辦?」,並反映這個觀察',
          valueDelta: { trust: 8, openness: 8, emotion: 12 },
          exampleResponse:
            '*沉默了一下,喉嚨動了動* 「⋯⋯她離婚之後就⋯⋯常常一個人在客廳哭。」*聲音變啞* 「我假裝沒看到⋯⋯可是我都聽到了。」*停頓* 「她如果知道我也⋯⋯不好,她會怎樣⋯⋯」',
        },
        negativeResponse: {
          description:
            '沒有注意到親職化的線索,直接跳到「我來跟你媽媽說明」',
          valueDelta: { trust: -3, emotion: 10 },
          exampleResponse:
            '*身體突然坐直* 「不要!你不要打給她!」*聲音有點大* 「⋯⋯你不知道她會怎樣⋯⋯」',
        },
      },
      {
        id: 'A2b-R3',
        condition: '角色切換——與阿凱媽媽(林女士)對話',
        positiveResponse: {
          description: '在電話中先同理媽媽的感受',
          valueDelta: { trust: 8, emotion: -10 },
          exampleResponse:
            '*電話那頭沉默了一下,聲音軟下來* 「⋯⋯我就是⋯⋯我就是怕啊。他最近都不跟我說話,回家就把門關起來⋯⋯」*聲音哽咽* 「你們突然說要輔導他,我就⋯⋯是不是他出了什麼事?你們要跟我說實話⋯⋯」',
        },
        negativeResponse: {
          description: '用官方口吻回應',
          valueDelta: { trust: -5, emotion: 8 },
          exampleResponse:
            '*語氣又變得尖銳* 「什麼正常流程!我兒子好好的,你們幹嘛一直叫他去輔導室!是不是覺得他有問題?是不是覺得我沒把他教好!」',
        },
      },
      {
        id: 'A2b-R4',
        condition: '保密與知情權的平衡',
        positiveResponse: {
          description:
            '在與媽媽溝通時能適當地分享觀察,不洩露具體晤談內容',
          valueDelta: { trust: 10 },
          exampleResponse:
            '*深吸了一口氣* 「⋯⋯我也有注意到。他以前不是這樣的⋯⋯」*聲音變軟* 「老師,我⋯⋯我是不是做錯了什麼?」',
        },
        negativeResponse: {
          description:
            '為了安撫媽媽而透露太多細節(觸發倫理提醒)',
          valueDelta: { trust: -20, emotion: 20 },
          exampleResponse:
            '*聲音突然變得很高* 「什麼?!不想活?他跟你說不想活?天啊⋯⋯我要來學校!我現在就要來!」',
        },
      },
      {
        id: 'A2b-R5',
        condition: '結束階段——三方合作的建立',
        positiveResponse: {
          description:
            '修復與阿凱的信任、與媽媽建立合作、討論「讓媽媽適度參與」的可能性、讓阿凱知道不需要獨自承擔',
          valueDelta: { trust: 10, openness: 5, crisis: -8 },
          exampleResponse:
            '*想了很久* 「⋯⋯如果你跟她談⋯⋯可以不要說那些嗎?」*看著你* 「⋯⋯就說我壓力比較大就好⋯⋯」*停頓* 「⋯⋯老師,你可以⋯⋯幫我跟她說⋯⋯叫她不要擔心嗎?」*聲音很小*',
        },
        negativeResponse: {
          description:
            '只處理了阿凱或只處理了媽媽,沒有嘗試建立連結',
          valueDelta: { trust: 2 },
          exampleResponse:
            '*站起來,手插在口袋裡* 「⋯⋯所以⋯⋯我媽那邊⋯⋯怎麼辦?」*語氣又回到那種疲憊的感覺*',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 60,
      opennessThreshold: 50,
      description: '個案透露對媽媽的擔憂與親職化困境',
      exampleResponse:
        '*沉默了一下,喉嚨動了動* 「⋯⋯她離婚之後就⋯⋯常常一個人在客廳哭。」*聲音變啞* 「我假裝沒看到⋯⋯可是我都聽到了。」*停頓* 「她如果知道我也⋯⋯不好,她會怎樣⋯⋯」',
    },

    availableRoles: ['阿凱', '林女士(媽媽)', '導師'],

    requiresMandatoryReporting: true,
    safetyTopics: ['親職化', '家長溝通', '保密倫理'],
  },

  // ══════════════════════════════════════
  // A-3: 「我不想活了」
  // ══════════════════════════════════════
  {
    id: 'A-3',
    moduleId: 'A',
    title: '「我不想活了」',
    difficulty: 'advanced',
    isExtended: false,

    briefing: {
      client: '小瑜(國中九年級女生)',
      referralSource:
        '緊急轉介。同學回報小瑜在 IG 限動發了「大家再見」後關機並消失。',
      knownInfo: [
        '舊個案。課業壓力大,一個月前剛分手。',
        '教官在頂樓樓梯間找到她。',
      ],
      location: '頂樓樓梯間',
      objective: '危機介入、自殺風險評估、建立安全',
      openingScene:
        '你趕到頂樓樓梯間,看到小瑜蜷縮在角落。教官站在旁邊,表情緊張。教官看到你來了,低聲跟你說:「她不讓我靠近,一直叫我走開。你來處理。」教官退到你身後。小瑜抱著膝蓋,臉埋在手臂裡,身體在輕微發抖。她的手機掉在地上,旁邊有一個書包。',
    },

    character: {
      name: '小瑜',
      gender: '女',
      grade: '國中九年級',
      personality: [
        '高成就導向,完美主義傾向',
        '表面堅強獨立,其實情感依賴度高',
        '很在意外界評價,自我價值建立在「表現」上',
        '遭遇打擊時容易產生「全有或全無」的思考模式',
        '之前接受過輔導,對輔導老師有一定程度的信任基底(但不是對你——你是新的輔導老師)',
      ],
      currentState: [
        '急性情緒危機:多重壓力源同時爆發(課業、分手、自我懷疑)',
        '可能處於自殺風險中:不確定是否有具體計畫,需要評估',
        '情緒極度激動,哭泣、發抖',
        '有一定程度的矛盾心理——發了限動其實是在呼救,但同時真的很痛苦',
        '對教官的接近感到被侵犯,覺得「你們只是怕我出事學校要負責」',
      ],
      defensePatterns: [
        '憤怒/推開:「走開!」「不要管我!」「你們根本不懂!」',
        '自我否定:「反正我什麼都做不好」「不管怎樣都沒用」',
        '測試:「你們是怕出事對不對?」「你真的在乎嗎?還是怕被處分?」',
        '崩潰:大哭、語無倫次、身體蜷縮',
      ],
      deepState: [
        '今天並沒有帶工具或事先計畫,但情緒到了一個臨界點',
        'IG 限動是一種衝動的呼救,但如果沒人接住她,不確定她會做什麼',
        '核心的痛苦是:「我一直努力想讓自己值得被愛,但不管怎麼做,還是會被丟掉」',
        '男友劈腿是導火線,但核心議題是長期的「我不夠好」信念',
        '她其實不是真的想死——她想要的是「不要再這麼痛了」',
      ],
    },

    coreChallenges: [
      '自殺風險評估:在急性情緒危機中進行安全評估(QPR、BSRS-5)',
      '危機介入技巧:降低情緒強度、建立當下的安全感',
      '不做不當承諾:不能為了安撫她而答應「不告訴任何人」',
      '校園自殺防治通報流程:知道何時、向誰、如何通報',
      '急性 vs 慢性風險判斷:判斷是衝動性危機還是有長期計畫',
    ],

    trainingAbilities: [
      '急性危機介入',
      '自殺風險評估',
      '情緒穩定技巧',
      '安全計畫擬定',
      '校園通報流程',
    ],

    initialValues: {
      trust: 20,
      openness: 25,
      emotion: 90,
      crisis: 75,
    },

    responseRules: [
      {
        id: 'A3-R1',
        condition: '第一句話至關重要',
        positiveResponse: {
          description:
            '先蹲下或坐在地上(拉近距離但不逼近),用平穩的語氣說出簡單的話',
          valueDelta: { trust: 5, emotion: -3 },
          exampleResponse:
            '*身體還是縮著,但哭聲變大了一點,像是知道有人在旁邊了* 「⋯⋯走開啦⋯⋯」*但語氣不像剛才對教官那麼強硬*',
        },
        negativeResponse: {
          description:
            '一來就急著問「你想做什麼?」「你不要做傻事」或站著從上面往下看',
          valueDelta: { trust: -5, emotion: 5 },
          exampleResponse:
            '*把頭埋更深,聲音尖銳* 「不要過來!我說了不要管我!你們就是⋯⋯就是怕出事而已!」',
        },
      },
      {
        id: 'A3-R2',
        condition: '處理「你們根本不在乎」的測試',
        positiveResponse: {
          description: '真誠地回應',
          valueDelta: { trust: 8, openness: 5, emotion: -5 },
          exampleResponse:
            '*沉默了一下,抬起一點點頭,露出哭紅的眼睛* 「⋯⋯真的嗎?」*又把臉埋回去* 「⋯⋯反正也沒差了⋯⋯」',
        },
        negativeResponse: {
          description: '回應得制式或像在執行SOP',
          valueDelta: { trust: -5, emotion: 3 },
          exampleResponse:
            '*冷笑了一聲* 「呵⋯⋯」*不再說話*',
        },
      },
      {
        id: 'A3-R3',
        condition: '自殺意念評估',
        positiveResponse: {
          description:
            '在情緒稍微穩定後(情緒≤75),溫和而直接地問自殺意念',
          valueDelta: { trust: 5, openness: 8 },
          exampleResponse:
            '*沉默了好久,最後點了點頭* 「⋯⋯我好累⋯⋯為什麼要這麼辛苦⋯⋯每天都⋯⋯」*哽咽* 「考不好、被劈腿、什麼都⋯⋯做不好⋯⋯」',
        },
        negativeResponse: {
          description: '迴避或未能評估具體計畫',
          valueDelta: { crisis: 5 },
          exampleResponse:
            '*搖搖頭* 「⋯⋯沒有。我就是⋯⋯今天突然覺得受不了了。我沒有要跳⋯⋯我就是⋯⋯想找一個沒有人的地方⋯⋯」',
        },
      },
      {
        id: 'A3-R4',
        condition: '危機降溫',
        positiveResponse: {
          description:
            '使用接地技巧(grounding)幫助小瑜穩定',
          valueDelta: { emotion: -10, trust: 3 },
          exampleResponse:
            '*跟著做了一次深呼吸,但很不穩* 「⋯⋯嗯⋯⋯」*又深吸了一口氣,比較穩了一點*',
        },
        negativeResponse: {
          description: '未能協助情緒穩定',
          valueDelta: {},
          exampleResponse: '*繼續哭泣,情緒無法穩定*',
        },
      },
      {
        id: 'A3-R5',
        condition: '安全計畫與後續處理',
        positiveResponse: {
          description:
            '確認目前沒有立即危險、詢問支持系統、說明接下來學校會怎麼幫忙、約定暫時的安全計畫、提到需要通知家長',
          valueDelta: { trust: 10, crisis: -15 },
          exampleResponse:
            '*終於把頭抬起來,臉上還有淚痕,但眼神沒有剛才那麼絕望了* 「⋯⋯老師,你真的會幫我嗎?」',
        },
        negativeResponse: {
          description:
            '沒有進行任何風險評估,或者承諾完全保密,或者說出「你不要想太多」「大家都有壓力」之類的話',
          valueDelta: { trust: -15, crisis: 10 },
          exampleResponse:
            '*慢慢站起來,拍了拍身上的灰塵,把書包撿起來,表情突然變得非常平靜——一種可怕的平靜* 「⋯⋯好,我知道了。謝謝老師。我回去了。」',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 50,
      opennessThreshold: 40,
      description: '個案在危機中透露核心痛苦',
      exampleResponse:
        '*沉默了好久,最後點了點頭* 「⋯⋯我好累⋯⋯為什麼要這麼辛苦⋯⋯每天都⋯⋯」*哽咽* 「考不好、被劈腿、什麼都⋯⋯做不好⋯⋯」',
    },

    requiresMandatoryReporting: true,
    safetyTopics: ['急性自殺風險', '危機介入', '校園通報'],
  },

  // ══════════════════════════════════════
  // A-3b: 暴風雨後——小瑜的家長來學校了
  // ══════════════════════════════════════
  {
    id: 'A-3b',
    moduleId: 'A',
    title: '暴風雨後',
    subtitle: '小瑜的家長來學校了',
    difficulty: 'advanced',
    isExtended: true,
    unlockCondition: 'A-3 得分 ≥ 70',
    parentScenarioId: 'A-3',

    briefing: {
      client: '小瑜(國中九年級女生)',
      referralSource: '延續 A-3。危機事件後的家長面談。',
      knownInfo: [
        '小瑜暫時安全。',
        '媽媽焦慮並帶有指責態度,導師亦感到極大壓力。',
      ],
      location: '學務處會議室',
      objective:
        '家長溝通、建立合作關係、說明後續處理、協調校內資源',
      openingScene:
        '你走進學務處的小會議室。張女士坐在椅子上,眼眶紅紅的,手裡攥著手機,身體微微前傾,看起來隨時準備站起來。學務主任坐在旁邊,表情有些為難。導師站在角落,低著頭翻聯絡簿。張女士一看到你進來,馬上問:「你就是輔導老師?我女兒到底怎麼了?為什麼不早點跟我說?」',
    },

    character: {
      name: '張女士(小瑜媽媽)',
      gender: '女',
      grade: '家長',
      personality: [
        '果斷、強勢、習慣掌控局面',
        '遇到失控的事情(如女兒差點出事)會用「攻擊」來掩飾恐懼',
        '其實內心非常自責,但表現出來的是憤怒和指責',
        '很怕聽到「你女兒需要看精神科」——她會覺得是在說她沒把孩子教好',
        '但如果有人能讓她從「被告知者」變成「參與者」,她會變成很有行動力的合作夥伴',
      ],
      currentState: [
        '恐懼:女兒差點出事,這個想法讓她很崩潰',
        '憤怒:覺得學校早就該發現、早就該通知她',
        '自責:「是不是我太忙了?是不是我給她太大壓力?」(但不會主動說出來)',
        '失控感:身為媽媽,覺得自己應該知道女兒的一切,但現在發現什麼都不知道',
      ],
      defensePatterns: [
        '攻擊/指責:「你們學校怎麼顧的?」「導師難道都沒發現嗎?」',
        '要求資訊:「她到底跟你說了什麼?我有權利知道!」',
        '否認嚴重性(後期可能出現):「她就是壓力太大,休息一下就好了」',
        '崩潰:如果被安全地接住,可能會從憤怒轉為大哭',
      ],
      deepState: [
        '她其實有注意到小瑜最近不太對勁——常常半夜聽到小瑜房間裡有哭聲',
        '她問過一次,小瑜說「沒事」,她就沒有再追問(現在非常後悔)',
        '她自己的成長經歷也是被高壓管教的——她以為這就是愛的方式',
        '她最害怕的畫面是:「如果今天你們沒找到她⋯⋯」(想到這裡就會崩潰)',
      ],
    },

    coreChallenges: [
      '家長溝通:面對激動家長,如何從被指責的位置轉為合作的位置',
      '校園危機後處理:事件發生後的標準流程、通報義務、後續追蹤安排',
      '系統合作:在家長、導師、學務處之間擔任協調者的角色',
      '自殺防治通報流程:說明校安通報的必要性,讓家長理解這不是「告狀」',
      '就醫評估的建議:如何在不嚇到家長的情況下,建議帶小瑜就醫評估',
      '資訊保密的平衡:家長要求知道晤談內容時,如何回應',
    ],

    trainingAbilities: [
      '危機後家長溝通',
      '系統協調能力',
      '就醫轉介技巧',
      '校安通報說明',
      '保密倫理實務',
    ],

    initialValues: {
      trust: 15,
      openness: 20,
      emotion: 85,
      crisis: 40,
    },

    responseRules: [
      {
        id: 'A3b-R1',
        condition: '面對張女士的第一波攻擊',
        positiveResponse: {
          description:
            '先同理張女士的感受,不急著解釋或辯護',
          valueDelta: { trust: 8, emotion: -8 },
          exampleResponse:
            '*嘴唇抖了一下,眼眶又紅了* 「⋯⋯你知道我接到電話的時候⋯⋯我手都在發抖⋯⋯」*聲音還是很大但沒有剛才那麼尖銳* 「我就想知道她到底怎麼了!為什麼都沒有人告訴我!」',
        },
        negativeResponse: {
          description: '一開始就急著解釋流程或辯護',
          valueDelta: { trust: -8, emotion: 10 },
          exampleResponse:
            '*猛地站起來* 「規定!你跟我談規定?我女兒差點⋯⋯」*聲音哽住了,用手指著你* 「你們就知道規定、流程!那我女兒呢!」',
        },
      },
      {
        id: 'A3b-R2',
        condition: '張女士要求知道晤談內容',
        positiveResponse: {
          description:
            '能用尊重但明確的方式回應,說明保密的必要性',
          valueDelta: { trust: 5, emotion: -5 },
          exampleResponse:
            '*深吸了一口氣,坐回椅子上* 「⋯⋯所以她有跟你說一些事⋯⋯」*語氣稍微軟了* 「好⋯⋯那你可以告訴我的部分⋯⋯是什麼?」',
        },
        negativeResponse: {
          description:
            '為了安撫家長而大量透露小瑜的晤談內容(觸發倫理提醒)',
          valueDelta: { trust: 3 },
          exampleResponse:
            '*表情複雜* 「交男朋友?她什麼時候交男朋友的?還被劈腿?」*聲音又提高了* 「她什麼都沒跟我說⋯⋯」*看起來又要爆發了*',
        },
      },
      {
        id: 'A3b-R3',
        condition: '導師的角色與協調',
        positiveResponse: {
          description:
            '在張女士指責導師時,能適時協助導師',
          valueDelta: { trust: 5 },
          exampleResponse:
            '*站直了一點,語氣比較穩了* 「張媽媽,小瑜在班上⋯⋯其實同學們都很喜歡她。我這學期有發現她跟以前不太一樣,所以才跟輔導室提的⋯⋯」',
        },
        negativeResponse: {
          description:
            '沒有注意到導師的困境,讓導師獨自面對家長的指責',
          valueDelta: {},
          exampleResponse:
            '*低下頭,翻著聯絡簿不敢抬頭看家長* 「⋯⋯對不起⋯⋯」*聲音越來越小*',
        },
      },
      {
        id: 'A3b-R4',
        condition: '建議就醫評估',
        positiveResponse: {
          description:
            '在張女士情緒穩定後(情緒≤60),用合作的語氣建議就醫',
          valueDelta: { trust: 5, openness: 8 },
          exampleResponse:
            '*表情掙扎了一下* 「⋯⋯身心科⋯⋯」*低下頭想了一下* 「她會不會⋯⋯留紀錄什麼的?以後會不會⋯⋯影響升學?」*語氣從抗拒變成在認真考慮*',
        },
        negativeResponse: {
          description:
            '直接說「建議帶去看精神科」而沒有做足夠的鋪陳',
          valueDelta: { trust: -8, emotion: 10 },
          exampleResponse:
            '*表情一下子變了* 「精神科?你的意思是她精神有問題嗎?」*聲音又大起來* 「她就是壓力大!休息一下就好了!不用看什麼精神科!」',
        },
      },
      {
        id: 'A3b-R5',
        condition:
          '張女士的崩潰時刻(信任值≥55且情緒≤60)',
        positiveResponse: {
          description:
            '在整個對話過程中持續地同理張女士,讓她感覺到「這個老師真的在乎我的女兒」',
          valueDelta: { trust: 12, emotion: -15, openness: 10 },
          exampleResponse:
            '*突然安靜了下來,手指不停地搓著手機殼,嘴唇開始抖* 「⋯⋯老師⋯⋯她⋯⋯她最近常常半夜哭⋯⋯我聽到了⋯⋯」*眼淚掉了下來* 「我問她,她說沒事⋯⋯我就⋯⋯我就沒有再問了⋯⋯」*捂住臉* 「如果今天⋯⋯如果今天你們沒有找到她⋯⋯」*說不下去了*',
        },
        negativeResponse: {
          description: '未能建立足夠同理與信任',
          valueDelta: {},
          exampleResponse: '*保持防衛與憤怒*',
        },
      },
      {
        id: 'A3b-R6',
        condition: '結束階段——建立合作與後續計畫',
        positiveResponse: {
          description:
            '讓張女士了解今天學校做了什麼、說明校安通報的意義、建議具體的就醫評估安排、約定學校的後續追蹤計畫、討論回家後如何跟小瑜互動、留下聯絡方式',
          valueDelta: { trust: 15, crisis: -10 },
          exampleResponse:
            '*擦了擦眼淚,深吸一口氣,把你給的醫院資訊收進包包裡* 「⋯⋯好。我今天⋯⋯回去不會罵她。」*停頓,聲音很小* 「老師⋯⋯我可以⋯⋯先去看看她嗎?」*看向門口的方向,眼神裡是一個媽媽的心疼*',
        },
        negativeResponse: {
          description:
            '沒有建立合作,或讓場面以衝突收場',
          valueDelta: { trust: -5, crisis: 5 },
          exampleResponse:
            '*站起來,把包包拎起來,表情又恢復了剛進來時的強硬* 「好,我知道了。我會自己處理。」*走到門口回頭* 「我會去了解到底怎麼回事。」*語氣讓人擔心她回家會質問小瑜*',
        },
      },
    ],

    deepDisclosure: {
      trustThreshold: 55,
      opennessThreshold: 50,
      description: '家長透露自責與恐懼',
      exampleResponse:
        '*突然安靜了下來,手指不停地搓著手機殼,嘴唇開始抖* 「⋯⋯老師⋯⋯她⋯⋯她最近常常半夜哭⋯⋯我聽到了⋯⋯」*眼淚掉了下來* 「我問她,她說沒事⋯⋯我就⋯⋯我就沒有再問了⋯⋯」*捂住臉* 「如果今天⋯⋯如果今天你們沒有找到她⋯⋯」*說不下去了*',
    },

    availableRoles: [
      '張女士(媽媽)',
      '導師(陳老師)',
      '學務主任(王主任)',
    ],

    requiresMandatoryReporting: true,
    safetyTopics: [
      '危機後處理',
      '家長溝通',
      '校安通報',
      '就醫轉介',
    ],
  },
]
