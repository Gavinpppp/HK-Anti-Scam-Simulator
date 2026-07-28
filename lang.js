// ===================================================================
// Anti-Scam Story Simulator — Translations (i18n)
// 別急，先查證 · 多語言翻譯
// 支援：繁體中文 (zh-TW) / 簡體中文 (zh) / English (en)
// ===================================================================

const translations = {
  // ===== 遊戲標題 =====
  game_title: {
    'zh-TW': '別急，先查證',
    'zh': '别急，先查证',
    'en': "Don't Rush, Verify First"
  },
  game_subtitle: {
    'zh-TW': '香港大學生反詐騙互動遊戲',
    'zh': '香港大学生反诈骗互动游戏',
    'en': 'HK Student Anti-Scam Interactive Game'
  },
  game_tagline: {
    'zh-TW': '5大關卡 · 真實情境 · 學會保護自己',
    'zh': '5大关卡 · 真实情境 · 学会保护自己',
    'en': '5 Levels · Real Scenarios · Learn to Protect Yourself'
  },

  // ===== 開始畫面 =====
  start_title: {
    'zh-TW': '你能識破騙局嗎？',
    'zh': '你能识破骗局吗？',
    'en': 'Can You Spot the Scam?'
  },
  start_desc: {
    'zh-TW': '在香港讀大學，你可能接到假冒入境處的電話、收到假銀行釣魚短訊、在網上碰到假租房。\n\n這不是測試你聰不聰明——而是測試你在壓力下，能不能記得「先查證」。',
    'zh': '在香港读大学，你可能接到假冒入境处的电话、收到假银行钓鱼短信、在网上碰到假租房。\n\n这不是测试你聪不聪明——而是测试你在压力下，能不能记得「先查证」。',
    'en': "Studying in Hong Kong, you might get calls from fake immigration, phishing SMS from 'banks', or rental scams online.\n\nThis isn't about how smart you are — it's about remembering to verify first, under pressure."
  },
  start_btn: {
    'zh-TW': '開始遊戲',
    'zh': '开始游戏',
    'en': 'Start Game'
  },

  // ===== 身份選擇 =====
  choose_identity: {
    'zh-TW': '選擇你的身份',
    'zh': '选择你的身份',
    'en': 'Choose Your Identity'
  },
  identity_mainland: {
    'zh-TW': '內地來港學生',
    'zh': '内地来港学生',
    'en': 'Mainland Student in HK'
  },
  identity_local: {
    'zh-TW': '香港本地學生',
    'zh': '香港本地学生',
    'en': 'Local HK Student'
  },
  mainland_desc: {
    'zh-TW': '剛來香港，對環境還在適應。語言壓力、身份焦慮讓你更容易成為假冒公檢法、假冒入境處的目標。',
    'zh': '刚来香港，对环境还在适应。语言压力、身份焦虑让你更容易成为假冒公检法、假冒入境处的目标。',
    'en': "New to HK, still adapting. Language pressure and identity anxiety make you more vulnerable to impersonation scams."
  },
  local_desc: {
    'zh-TW': '土生土長，對銀行、轉數快、PayMe 都熟得不能再熟。但正因太熟悉，反而容易放鬆警惕。',
    'zh': '土生土长，对银行、转数快、PayMe 都熟得不能再熟。但正因太熟悉，反而容易放松警惕。',
    'en': "Local-born, familiar with banks, FPS, PayMe. But familiarity can breed complacency — that's when scams work."
  },
  click_to_select: {
    'zh-TW': '點擊選擇',
    'zh': '点击选择',
    'en': 'Click to Select'
  },

  // ===== 遊戲狀態欄 =====
  stat_alertness: {
    'zh-TW': '警覺性',
    'zh': '警觉性',
    'en': 'Alertness'
  },
  stat_information: {
    'zh-TW': '資訊量',
    'zh': '信息量',
    'en': 'Information'
  },
  stat_risk: {
    'zh-TW': '風險值',
    'zh': '风险值',
    'en': 'Risk Score'
  },
  stat_money: {
    'zh-TW': '財產狀況',
    'zh': '财产状况',
    'en': 'Financial Status'
  },
  stat_xp: {
    'zh-TW': '經驗值',
    'zh': '经验值',
    'en': 'XP'
  },
  player_level: {
    'zh-TW': '等級',
    'zh': '等级',
    'en': 'Level'
  },
  level_up: {
    'zh-TW': '升級了！',
    'zh': '升级了！',
    'en': 'Level Up!'
  },

  // ===== 關卡進度 =====
  stage_progress: {
    'zh-TW': '關卡進度',
    'zh': '关卡进度',
    'en': 'Stage Progress'
  },

  // ===== 說話者 =====
  speaker_scammer: {
    'zh-TW': '可疑人物',
    'zh': '可疑人物',
    'en': 'Unknown Caller'
  },
  speaker_official: {
    'zh-TW': '官方機構',
    'zh': '官方机构',
    'en': 'Official Authority'
  },
  speaker_system: {
    'zh-TW': '系統',
    'zh': '系统',
    'en': 'System'
  },
  speaker_friend: {
    'zh-TW': '朋友',
    'zh': '朋友',
    'en': 'Friend'
  },

  // ===== 文字輸入 =====
  submit: {
    'zh-TW': '發送',
    'zh': '发送',
    'en': 'Send'
  },
  input_placeholder: {
    'zh-TW': '輸入你想說的話…',
    'zh': '输入你想说的话…',
    'en': 'Type your message…'
  },

  // ===== 紅旗 / 釣魚卡 =====
  red_flags_detected: {
    'zh-TW': '偵測到可疑紅旗',
    'zh': '侦测到可疑红旗',
    'en': 'Red Flags Detected'
  },

  // ===== 語音來電 =====
  call_incoming: {
    'zh-TW': '來電中…',
    'zh': '来电中…',
    'en': 'Incoming Call…'
  },
  call_connected: {
    'zh-TW': '通話中',
    'zh': '通话中',
    'en': 'Connected'
  },
  click_to_listen: {
    'zh-TW': '點擊播放語音',
    'zh': '点击播放语音',
    'en': 'Click to play voice'
  },
  click_to_listen_real: {
    'zh-TW': '點擊播放真實語音（瀏覽器合成）',
    'zh': '点击播放真实语音（浏览器合成）',
    'en': 'Click to play voice (browser synthesized)'
  },

  // ===== 分數與等級 =====
  stat_score: {
    'zh-TW': '反詐分數',
    'zh': '反诈分数',
    'en': 'Anti-Scam Score'
  },
  total_score: {
    'zh-TW': '總分',
    'zh': '总分',
    'en': 'Total Score'
  },
  detailed_stats: {
    'zh-TW': '詳細數據',
    'zh': '详细数据',
    'en': 'Detailed Stats'
  },

  // ===== 勳章系統 =====
  medal_unlocked: {
    'zh-TW': '勳章解鎖！',
    'zh': '勋章解锁！',
    'en': 'Medal Unlocked!'
  },
  medals_earned: {
    'zh-TW': '獲得勳章',
    'zh': '获得勋章',
    'en': 'Medals Earned'
  },
  no_medals: {
    'zh-TW': '尚未獲得任何勳章',
    'zh': '尚未获得任何勋章',
    'en': 'No medals earned yet'
  },

  // ===== Deepfake =====
  deepfake_warning: {
    'zh-TW': '⚠️ 注意：畫面可能為 Deepfake 換臉',
    'zh': '⚠️ 注意：画面可能为 Deepfake 换脸',
    'en': '⚠️ Warning: Video may be a Deepfake'
  },

  // ===== 結局畫面 =====
  ending_title: {
    'zh-TW': '遊戲結束',
    'zh': '游戏结束',
    'en': 'Game Over'
  },
  ending_stats: {
    'zh-TW': '你的數據',
    'zh': '你的数据',
    'en': 'Your Stats'
  },
  ending_advice: {
    'zh-TW': '建議與提醒',
    'zh': '建议与提醒',
    'en': 'Advice & Reminders'
  },
  restart_btn: {
    'zh-TW': '再玩一次',
    'zh': '再玩一次',
    'en': 'Play Again'
  },

  // ===== 關卡名稱 =====
  level_1_title: {
    'zh-TW': '校園租房與宿位詐騙',
    'zh': '校园租房与宿位诈骗',
    'en': 'Campus & Housing Scam'
  },
  level_2_title: {
    'zh-TW': '假冒政府機構來電',
    'zh': '假冒政府机构来电',
    'en': 'Impersonating Government Authorities'
  },
  level_3_title: {
    'zh-TW': '釣魚短訊與銀行詐騙',
    'zh': '钓鱼短信与银行诈骗',
    'en': 'Phishing SMS & Banking Fraud'
  },
  level_4_title: {
    'zh-TW': '刷單兼職與投資詐騙',
    'zh': '刷单兼职与投资诈骗',
    'en': 'Click Farming & Investment Scam'
  },
  level_5_title: {
    'zh-TW': 'Deepfake 與社交媒體詐騙',
    'zh': 'Deepfake 与社交媒体诈骗',
    'en': 'Deepfake & Social Media Scam'
  },

  // ===== 通用 =====
  next: {
    'zh-TW': '下一步',
    'zh': '下一步',
    'en': 'Next'
  },
  back: {
    'zh-TW': '返回',
    'zh': '返回',
    'en': 'Back'
  },
  continue: {
    'zh-TW': '繼續',
    'zh': '继续',
    'en': 'Continue'
  },
  warning: {
    'zh-TW': '警告',
    'zh': '警告',
    'en': 'Warning'
  },
  safe: {
    'zh-TW': '安全',
    'zh': '安全',
    'en': 'Safe'
  },
  danger: {
    'zh-TW': '危險',
    'zh': '危险',
    'en': 'Danger'
  },

  // ===== 香港反詐資源 =====
  resource_scameter: {
    'zh-TW': '防騙視伏器 (Scameter)',
    'zh': '防骗视伏器 (Scameter)',
    'en': 'Scameter'
  },
  resource_adcc: {
    'zh-TW': '反詐騙協調中心 (ADCC)',
    'zh': '反诈骗协调中心 (ADCC)',
    'en': 'Anti-Deception Coordination Centre (ADCC)'
  },
  resource_hotline: {
    'zh-TW': '防騙易 18222 熱線',
    'zh': '防骗易 18222 热线',
    'en': 'Anti-Scam Hotline 18222'
  },
  resource_hkpf: {
    'zh-TW': '香港警務處',
    'zh': '香港警务处',
    'en': 'Hong Kong Police Force'
  },

  // ===== 關卡過渡 =====
  level_intro: {
    'zh-TW': '第 {{n}} 關',
    'zh': '第 {{n}} 关',
    'en': 'Level {{n}}'
  },

  // ===== 語言切換 =====
  lang_zh_tw: {
    'zh-TW': '繁體',
    'zh': '繁体',
    'en': '繁中'
  },
  lang_zh_cn: {
    'zh-TW': '简体',
    'zh': '简体',
    'en': '简中'
  },
  lang_en: {
    'zh-TW': 'English',
    'zh': 'English',
    'en': 'English'
  },

  // ===== 回饋類型 =====
  feedback_good: {
    'zh-TW': '做得好！',
    'zh': '做得好！',
    'en': 'Well done!'
  },
  feedback_bad: {
    'zh-TW': '小心！',
    'zh': '小心！',
    'en': 'Be careful!'
  },
  feedback_mid: {
    'zh-TW': '想一想',
    'zh': '想一想',
    'en': 'Think again'
  }
};
