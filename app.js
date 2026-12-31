const STORAGE_KEY = "sora_guild_app_dev";
const APP_VERSION = "5.30";
const APP_VERSION_LABEL = `Version ${APP_VERSION}`;
const VERSION_NOTES_SEEN_KEY = "sora_guild_app_version_notes_seen_dev";
const QUESTS_KEY = "sora_guild_app_quests_dev";
const QUEST_BULK_EDIT_BACKUP_KEY = "lastQuestBulkEditBackup";
const LEGACY_CUSTOM_QUESTS_KEY = "sora_guild_app_custom_quests_dev";
const SPECIAL_MISSIONS_KEY = "sora_guild_app_special_missions_dev";
const SPECIAL_MISSION_PROGRESS_KEY = "sora_guild_app_special_mission_progress_dev";
const REWARDS_KEY = "sora_guild_app_rewards_dev";
const REWARD_HISTORY_KEY = "sora_guild_app_reward_history_dev";
const ACHIEVEMENTS_KEY = "guildAchievements";
const WEEKLY_REPORT_HISTORY_KEY = "sora_guild_app_weekly_report_history_dev";
const PARENT_NOTES_KEY = "sora_guild_app_parent_notes_dev";
const ONBOARDING_KEY = "hasSeenOnboarding";
const INITIAL_SETUP_KEY = "sora_guild_app_initial_setup_done_dev";
const LOGIN_BONUS_SETTINGS_KEY = "sora_guild_app_login_bonus_settings_dev";
const DAILY_CLEAR_BONUS_SETTINGS_KEY = "sora_guild_app_daily_clear_bonus_settings_dev";
const DAILY_CLEAR_BONUS_DATE_KEY = "sora_guild_app_daily_clear_bonus_date_dev";
const BOSS_STATE_KEY = "sora_guild_app_boss_state_dev";
const ALLY_JOINED_DATES_KEY = "sora_guild_app_ally_joined_dates_dev";
const CHAPTER2_UNLOCKED_KEY = "sora_guild_app_chapter2_unlocked_dev";
const CHAPTER2_UNLOCK_SHOWN_KEY = "sora_guild_app_chapter2_unlock_shown_dev";
const APP_SETTINGS_KEY = "sora_guild_app_app_settings_dev";
const NOTIFICATION_SETTINGS_KEY = "sora_guild_app_notification_settings_dev";
const APP_NOTIFICATIONS_KEY = "sora_guild_app_notifications_dev";
const AUDIO_SETTINGS_KEY = "sora_guild_app_audio_settings_dev";
const BGM_ENABLED_KEY = "sora_guild_app_bgm_enabled_dev";
const BGM_SRC = "./assets/audio/bgm/bgm_main.mp3";
const SUMMER_BGM_SRC = "./assets/audio/bgm/bgm_summer.mp3";
const WINTER_BGM_SRC = "./assets/audio/bgm/bgm_winter.mp3";
const SFX_ENABLED_KEY = "sora_guild_app_sfx_enabled_dev";
const CHARACTER_STAGE_KEY = "sora_guild_app_character_stage_dev";
const PARENT_PIN_KEY = "sora_guild_app_parent_pin_dev";
const NOTIFY_URL = "https://script.google.com/macros/s/AKfycbz0-CEA4p6uLRctEVfWKDJo53BSEWpj-V6A8hMOjbTgrT33hMfvqZ6wGFDD6_N4rt4C/exec";
// ご褒美通知と週間レポートは同じGAS WebアプリURLへ送信します。
const WEEKLY_REPORT_GAS_URL = NOTIFY_URL;
const WEEKLY_REPORT_SENT_WEEK_KEY = "sora_guild_app_last_weekly_report_sent_week_dev";
const BACKUP_RESTORE_MESSAGE_KEY = "sora_guild_app_backup_restore_message";
const FIREBASE_SDK_VERSION = "10.12.5";
const FIREBASE_APP_DATA_COLLECTION = "guildApps";
const FIREBASE_APP_DATA_DOC = "soraQuest";
const isTestMode = false;
const PARENT_PIN = "0718";
const DEFAULT_LOGIN_BONUS_SETTINGS = {
  dailyEnabled: true,
  dailyXp: 5,
  dailyGold: 5,
  streakEnabled: true,
  streakIntervalDays: 7,
  streakXp: 20,
  streakGold: 20,
};
const DEFAULT_DAILY_CLEAR_BONUS_SETTINGS = {
  enabled: true,
  xp: 0,
  gold: 10,
};
const DEFAULT_APP_SETTINGS = {
  childName: "そら",
  appDisplayName: "そらクエスト",
  furiganaEnabled: false,
};
const DEFAULT_NOTIFICATION_SETTINGS = {
  notificationEmail: "",
  rewardEnabled: true,
  weeklyEnabled: true,
  approvalDeviceEnabled: true,
  dailyReminderEnabled: true,
  dailyReminderTime: "18:00",
};
const VERSION_NOTES = [
  "冬休みの宿題を完全攻略すると、雪の精霊ユキが仲間になります。",
  "早期攻略と完全攻略のバッジを「成長」の実績に追加しました。",
  "冬休みミッションの開催中は、ホームが雪の城下町に変わります。",
  "冬休みの特別ミッション「氷の王国と失われた新年」を追加しました。ギルドで宿題や期間を変更できます。",
  "欲しいご褒美を1つ選んで、目標にできるようになりました。",
  "ホームに目標のご褒美と、交換まであと何G必要かを表示します。",
  "Goldが貯まると交換できることが分かり、交換すると目標が解除されます。",
];
const WORLD_AREAS = [
  "はじまりの村",
  "キノコの森",
  "氷の洞窟",
  "砂漠の遺跡",
  "巨人の森",
  "ドラゴンの山",
  "古代神殿",
  "闇の城",
  "星の神殿",
  "光の天空城",
  "月影の森",
  "雷鳴の断崖",
  "水晶渓谷",
  "静寂の墓所",
  "灼熱火山",
];
const WORLD_THEMES = [
  { key: "village", image: "./assets/worlds/village-bg.png" },
  { key: "mushroom", image: "./assets/worlds/mushroom-forest.png" },
  { key: "ice", image: "./assets/worlds/ice-cave.png" },
  { key: "desert", image: "./assets/worlds/desert-ruins.png" },
  { key: "giant-forest", image: "./assets/worlds/giant-forest.png" },
  { key: "dragon", image: "./assets/worlds/dragon-mountain.png" },
  { key: "ancient-temple", image: "./assets/worlds/ancient-temple.png" },
  { key: "dark-castle", image: "./assets/worlds/dark-castle.png" },
  { key: "star-temple", image: "./assets/worlds/star-temple.png" },
  { key: "sky-castle", image: "./assets/worlds/sky-castle.png" },
  { key: "moon-forest", image: "./assets/worlds/moonlit-forest.png" },
  { key: "thunder-cliff", image: "./assets/worlds/thunder-cliffs.png" },
  { key: "crystal-valley", image: "./assets/worlds/crystal-valley.png" },
  { key: "silent-graveyard", image: "./assets/worlds/silent-crypt.png" },
  { key: "flame-volcano", image: "./assets/worlds/volcanic-mountain.png" },
];
const WORLD_AREA_THEMES = WORLD_THEMES.map((theme) => theme.key);
const DEFAULT_AUDIO_SETTINGS = {
  bgmEnabled: true,
  sfxEnabled: true,
  volume: 50,
};
const BOSS_DEFINITIONS = [
  {
    id: "slime-king",
    name: "スライムキング",
    description: "ぷるぷる王国から来た、やさしいスライムの王さま。",
    specialty: "みんなを元気にすること",
    favorite: "きれいな水",
    quote: "今日もぷるっとがんばろう！",
    maxHp: 50,
    rewardXp: 30,
    rewardGold: 20,
    image: "./assets/bosses/boss-1-slime-king.png",
  },
  {
    id: "mischief-goblin",
    name: "いたずらゴブリン",
    description: "いたずら好きだけど、本当は友だち思いの小さな冒険者。",
    specialty: "ひらめきで近道を見つけること",
    favorite: "小さな宝物",
    quote: "次はどんな作戦でいく？",
    maxHp: 80,
    rewardXp: 45,
    rewardGold: 28,
    image: "./assets/bosses/boss-2-goblin-trickster.png",
  },
  {
    id: "mushroom-mage",
    name: "キノコまじん",
    description: "森の知恵を持つ、ふしぎな魔法使い。",
    specialty: "静かに考えて答えを見つけること",
    favorite: "雨上がりの森",
    quote: "あせらず考えれば、道は見えるよ。",
    maxHp: 120,
    rewardXp: 65,
    rewardGold: 38,
    image: "./assets/bosses/boss-3-mushroom-mage.png",
  },
  {
    id: "ice-bat",
    name: "こおりコウモリ",
    description: "ひんやりした洞窟から来た夜の案内役。",
    specialty: "暗い場所でも道を見つけること",
    favorite: "冷たい風",
    quote: "しずかに進めば、こわくないよ。",
    maxHp: 180,
    rewardXp: 90,
    rewardGold: 52,
    image: "./assets/bosses/boss-4-frost-bat.png",
  },
  {
    id: "desert-scorpion",
    name: "砂漠のサソリ",
    description: "砂漠を越える強さを教えてくれる仲間。",
    specialty: "あきらめずに進むこと",
    favorite: "夕焼けの砂丘",
    quote: "一歩ずつ進めば、遠くまで行ける。",
    maxHp: 260,
    rewardXp: 120,
    rewardGold: 68,
    image: "./assets/bosses/boss-5-desert-scorpion.png",
  },
  {
    id: "forest-troll",
    name: "森のトロル",
    description: "大きな体で、みんなを守ってくれる森の友だち。",
    specialty: "重いものを運ぶこと",
    favorite: "木の実のスープ",
    quote: "だいじょうぶ、ぼくが支えるよ。",
    maxHp: 380,
    rewardXp: 160,
    rewardGold: 92,
    image: "./assets/bosses/boss-6-forest-troll.png",
  },
  {
    id: "baby-dragon",
    name: "ベビードラゴン",
    description: "まだ小さいけれど、勇気いっぱいのドラゴン。",
    specialty: "火を吹く練習",
    favorite: "あたたかい場所",
    quote: "ぼくも一緒に強くなる！",
    maxHp: 550,
    rewardXp: 220,
    rewardGold: 125,
    image: "./assets/bosses/boss-7-baby-dragon.png",
  },
  {
    id: "iron-golem",
    name: "鉄のゴーレム",
    description: "こつこつ努力する力に反応して動き出す守護者。",
    specialty: "同じ作業を正確に続けること",
    favorite: "磨かれた歯車",
    quote: "積み重ねは、強い鎧になる。",
    maxHp: 750,
    rewardXp: 300,
    rewardGold: 165,
    image: "./assets/bosses/boss-8-iron-golem.png",
  },
  {
    id: "ancient-guardian",
    name: "古代の守護者",
    description: "長い冒険を見守ってきた古の仲間。",
    specialty: "大切な約束を守ること",
    favorite: "古い地図",
    quote: "今日の努力は、未来を守る力になる。",
    maxHp: 1000,
    rewardXp: 410,
    rewardGold: 220,
    image: "./assets/bosses/boss-9-ancient-guardian.png",
  },
  {
    id: "dark-lord",
    name: "闇の魔王",
    description: "最後に心を開く、強大な力を持つ仲間候補。",
    specialty: "大きな目標に向き合うこと",
    favorite: "星のない夜空",
    quote: "その努力、たしかに見届けたぞ。",
    maxHp: 1500,
    rewardXp: 650,
    rewardGold: 320,
    image: "./assets/bosses/boss-10-dark-lord.png",
  },
  {
    id: "shadow-wolf",
    name: "シャドウウルフ",
    description: "月明かりの森を走る、静かな狼。",
    specialty: "夜道を案内すること",
    favorite: "月の光",
    quote: "暗い道でも、ぼくが一緒だよ。",
    maxHp: 2000,
    rewardXp: 120,
    rewardGold: 120,
    image: "./assets/bosses/boss-11-shadow-wolf.png",
  },
  {
    id: "thunderbird",
    name: "サンダーバード",
    description: "雷雲の中を飛ぶ、力強い鳥。",
    specialty: "空を見渡すこと",
    favorite: "嵐のあとの青空",
    quote: "こわい音も、前に進む力になる！",
    maxHp: 2600,
    rewardXp: 140,
    rewardGold: 140,
    image: "./assets/bosses/boss-12-thunderbird.png",
  },
  {
    id: "crystal-wyvern",
    name: "クリスタルワイバーン",
    description: "水晶の谷にすむ、美しい竜。",
    specialty: "光を集めること",
    favorite: "きらきら光る石",
    quote: "小さな光も、大切な力だよ。",
    maxHp: 3400,
    rewardXp: 160,
    rewardGold: 160,
    image: "./assets/bosses/boss-13-crystal-wyvern.png",
  },
  {
    id: "necromancer",
    name: "ネクロマンサー",
    description: "静かな墓所で古い物語を守る魔法使い。",
    specialty: "忘れられた記録を読むこと",
    favorite: "古い本",
    quote: "過去を知ると、今が少し強くなる。",
    maxHp: 4400,
    rewardXp: 180,
    rewardGold: 180,
    image: "./assets/bosses/boss-14-necromancer.png",
  },
  {
    id: "flame-dragon",
    name: "フレイムドラゴン",
    description: "灼熱火山にすむ、情熱のドラゴン。",
    specialty: "勇気の炎を灯すこと",
    favorite: "あたたかい心",
    quote: "きみのがんばりが、炎になる！",
    maxHp: 6000,
    rewardXp: 220,
    rewardGold: 220,
    image: "./assets/bosses/boss-15-flame-dragon.png",
  },
];
const WEEKDAY_LABELS = ["日", "月", "火", "水", "木", "金", "土"];
const EVERYDAY_SCHEDULE_DAYS = [0, 1, 2, 3, 4, 5, 6];
const SUMMER_EVENT_START = { month: 7, day: 20 };
const SUMMER_EVENT_END = { month: 8, day: 31 };
const SUMMER_EVENT_CHALLENGE_TARGET = 40;
const SUMMER_HOMEWORK_YEAR = new Date().getFullYear();
const SUMMER_HOMEWORK_START_DATE = `${SUMMER_HOMEWORK_YEAR}-07-17`;
const SUMMER_HOMEWORK_MAIN_TARGET_DATE = `${SUMMER_HOMEWORK_YEAR}-08-10`;
const SUMMER_HOMEWORK_END_DATE = `${SUMMER_HOMEWORK_YEAR}-08-31`;
const WINTER_ALLY = {
  id: "winter-yuki",
  name: "雪の精霊ユキ",
  description: "新年の鐘の音に誘われて、氷の王国からやってきた雪の精霊。",
  specialty: "雪の中で道を見つけること",
  favorite: "初日の出とあたたかいミルク",
  quote: "きみの足あと、雪の上にずっと続いてたよ！",
  image: "./assets/bosses/ally-yuki.png",
};
const SUMMER_EVENT_ALLY = {
  id: "sunflower-fairy",
  name: "ひまわりフェアリー",
  description: "夏の光から生まれた、明るく元気な小さな妖精。",
  specialty: "みんなを明るい気持ちにすること",
  favorite: "ひまわり畑と青空",
  quote: "夏の冒険、いっしょに咲かせよう！",
  image: "./assets/bosses/ally-sunflower-fairy.png",
};
const SUMMER_EVENT_QUEST_TEMPLATES = [
  {
    id: "summer-reading",
    type: "normal",
    category: "challenge",
    priority: "medium",
    title: "夏の読書10分",
    description: "好きな本を10分読んで、心に残ったことをひとつ話す。",
    frequency: "daily",
    stat: "INT",
    xpReward: 20,
    goldReward: 5,
  },
  {
    id: "summer-study",
    type: "normal",
    category: "challenge",
    priority: "medium",
    title: "夏の学びチャレンジ",
    description: "ドリルや自由研究を少しだけ前に進める。",
    frequency: "daily",
    stat: "END",
    xpReward: 25,
    goldReward: 10,
  },
  {
    id: "summer-help",
    type: "normal",
    category: "challenge",
    priority: "low",
    title: "夏のお手伝い",
    description: "家の中の小さなお手伝いをひとつ見つけて終わらせる。",
    frequency: "daily",
    stat: "DEX",
    xpReward: 15,
    goldReward: 10,
  },
];
const SUMMER_READING_REPORT_CHAPTER = {
  id: "chapter-5-reading-report",
  title: "第5章 読書感想文の書庫",
  description: "読書感想文を、本選び・読書・メモ・下書き・清書に分けて進めます。",
  story: "本の中で見つけた気持ちを言葉にすると、感想文の書庫に明かりが灯ります。",
  icon: "📚",
  order: 5,
  startDate: `${SUMMER_HOMEWORK_YEAR}-08-01`,
  unlockConditions: [],
  completionConditions: [{ type: "questCompleted", questId: "reading-report-ready" }],
  boss: {
    enabled: true,
    name: "ことばの司書",
    description: "読んだ気持ちを言葉にする道を案内してくれる司書。",
    icon: "🦉",
    image: "",
    unlockMessage: "感想文の書庫で、ことばの司書が待っている！",
    clearMessage: "読書感想文が完成し、ことばの司書が仲間になった！",
    rewards: { xp: 40, gold: 20, stats: { STR: 0, INT: 2, END: 1, DEX: 1 } },
  },
  quests: [
    { title: "読む本を決める", description: "感想文に書く本を一冊決めます。", stat: "INT", xpReward: 10, goldReward: 3 },
    { title: "本を10分読む", description: "タイマーを使って10分だけ読みます。", questType: "daily", stat: "INT", repeatable: true, dailyLimit: 1, xpReward: 10, goldReward: 2 },
    { title: "心に残った場面を選ぶ", description: "おもしろかった場面や気になった場面をひとつ選びます。", stat: "INT", xpReward: 15, goldReward: 4 },
    { title: "感じたことをメモする", description: "なぜ心に残ったのか、短くメモします。", stat: "INT", xpReward: 15, goldReward: 4, memoRequired: true },
    { title: "書きたい順番を決める", description: "はじめ・なか・おわりの流れを決めます。", stat: "DEX", xpReward: 15, goldReward: 4 },
    { title: "下書きを書く", description: "まずは間違えてもよいので、最後まで下書きします。", stat: "END", xpReward: 25, goldReward: 6 },
    { title: "保護者と内容を確認する", description: "伝わりにくいところがないか一緒に確認します。", stat: "END", approvalRequired: true, xpReward: 15, goldReward: 4 },
    { title: "清書する", description: "提出できるように丁寧に書きます。", stat: "DEX", xpReward: 25, goldReward: 6 },
    { id: "reading-report-ready", title: "読書感想文を完成させる", description: "名前を書いて、提出できる状態にします。", stat: "END", xpReward: 40, goldReward: 10, titleReward: "ことばの冒険者" },
  ],
};
function winterDates({ year, month } = getJapanDateParts()) {
  const december = month === 1 ? year - 1 : year;
  return {
    startDate: december + "-12-24",
    targetCompletionDate: december + "-12-31",
    endDate: (december + 1) + "-01-07",
  };
}

function winterTemplate() {
  const task = (title, options = {}) => ({ title, xpReward: 10, goldReward: 3, stat: "END", ...options });
  const chapter = (id, title, icon, quests) => ({ id, title, icon, quests });
  const worksheet = (key, name, stat) => [
    task(name + "プリント1ページ", {
      id: "winter-pages-" + key, questType: "daily", repeatable: true, dailyLimit: 99,
      stat, xpReward: key === "calc" ? 8 : 10, goldReward: 2,
    }),
    task(name + "プリントが全部終わった", { id: key + "-100", xpReward: 40, goldReward: 10 }),
    task(name + "の間違い直し", { prerequisiteQuestIds: [key + "-100"], stat, xpReward: 20 }),
  ];
  const main = [
    chapter("winter-ready", "第1章 冬の旅支度", "🎒", [
      task("宿題を全部並べる"), task("プリントの枚数を確認する"), task("宿題に名前を書く"),
    ]),
    chapter("winter-math", "第2章 氷の洞窟", "🧊", worksheet("calc", "計算", "DEX")),
    chapter("winter-kanji", "第3章 雪の図書館", "📚", worksheet("kanji", "漢字", "INT")),
    chapter("winter-brush", "第4章 書初めの神殿", "🖌️", [
      task("書き初めの道具をそろえる"), task("お手本を見て練習する"), task("清書して名前を書く", { stat: "DEX", xpReward: 30 }),
    ]),
    chapter("winter-help", "第5章 年越しの試練", "🧹", [
      task("机のまわりを片づける"), task("大掃除を手伝う", { stat: "STR", xpReward: 20 }),
    ]),
  ];
  return {
    templateId: "winter-homework", theme: "winter", icon: "❄️",
    title: "氷の王国と失われた新年",
    description: "冬の宿題を進めて、止まった時計を動かそう！",
    story: "氷結の魔王が新年の鐘を凍らせた。五つの封印を解き、王国に新しい朝を届けよう。",
    rewards: { xp: 120, gold: 40, titles: ["氷結の勇者"] },
    earlyCompletionRewards: { xp: 100, gold: 30 },
    chapters: [
      ...main,
      chapter("winter-memory", "第6章 冬の記憶", "📖", [
        task("日記を書く", { questType: "period_count", repeatable: true, totalTargetCount: 3,
          progressSettings: { mode: "count", targetValue: 3 }, stat: "INT", xpReward: 15 }),
        task("本を10分読む", { questType: "daily", repeatable: true, stat: "INT" }),
      ]),
      {
        ...chapter("winter-final", "最終章 氷結の魔王", "🏰", [
          task("名前と書き忘れを確認する"), task("提出物をまとめて新年の鐘を鳴らす", { xpReward: 30 }),
        ]),
        unlockConditions: main.map(({ id }) => ({ type: "chapterCompleted", chapterId: id })),
        boss: { enabled: true, name: "氷結の魔王", icon: "👑", description: "提出物を確認して封印を解こう。" },
      },
    ],
  };
}

const SPECIAL_MISSION_TEMPLATES = [
  {
    templateId: "summer-homework-campaign",
    title: "夏休み宿題大作戦",
    description: "8月10日までに主要宿題を攻略し、8月後半は日記と見直しに集中する特別ミッションです。",
    story:
      "夏休みの宿題に「先延ばし魔王」と「忘却の魔王」の力が宿ってしまった。8月10日までに四つの封印を解き、宿題の塔を攻略しよう。",
    icon: "🌻",
    theme: "summer",
    themePreset: "sunflower",
    backgroundTheme: "village",
    startDate: SUMMER_HOMEWORK_START_DATE,
    endDate: SUMMER_HOMEWORK_END_DATE,
    targetCompletionDate: SUMMER_HOMEWORK_MAIN_TARGET_DATE,
    status: "draft",
    isPublished: false,
    enabled: true,
    order: 1,
    rewards: {
      xp: 100,
      gold: 30,
      stats: { STR: 0, INT: 2, END: 3, DEX: 2 },
      badges: ["宿題の塔攻略"],
      titles: ["夏休み先取り勇者"],
      rewardTickets: [
        { id: "summer-ticket-game-15", name: "ゲーム・動画15分追加券", description: "がんばった日の小さな追加時間です。", cost: 0, expiresInDays: 30 },
        { id: "summer-ticket-game-30", name: "ゲーム・動画30分追加券", description: "大きく進めた日の特別な追加時間です。", cost: 0, expiresInDays: 30 },
        { id: "summer-ticket-snack", name: "好きなおやつを選べる券", description: "好きなおやつをひとつ選べます。", cost: 0, expiresInDays: 30 },
        { id: "summer-ticket-drink", name: "好きな飲み物を選べる券", description: "好きな飲み物をひとつ選べます。", cost: 0, expiresInDays: 30 },
      ],
    },
    earlyCompletionRewards: {
      xp: 100,
      gold: 30,
      stats: { STR: 0, INT: 1, END: 2, DEX: 1 },
      badges: ["早期攻略"],
      titles: ["夏休み先取り勇者"],
      rewardTickets: [{ id: "early-clear-ticket", name: "ゲーム・動画30分追加券", description: "推奨クリア日までに主要宿題を終えた証です。", cost: 0, expiresInDays: 30 }],
    },
    settings: {
      recommendedQuestCount: 3,
      dayModes: {},
      easyMode: true,
      earlyClearRequiresRequiredQuests: true,
    },
    chapters: [
      {
        id: "chapter-1-preparation",
        title: "第1章 旅立ちの準備",
        description: "7月17日〜20日の準備編。すぐ終わる宿題と道具を先に片づけます。",
        story: "最初に小さな達成を集めると、宿題の塔への入口が見えてきます。",
        icon: "🎒",
        order: 1,
        startDate: SUMMER_HOMEWORK_START_DATE,
        unlockConditions: [],
        completionConditions: [{ type: "requiredQuestsCompleted" }],
        boss: {
          enabled: true,
          name: "散らかしスライム",
          description: "準備不足で道をふさぐ、ぷるぷるした魔物。",
          icon: "🫧",
          image: "",
          unlockMessage: "旅立ちの準備が整い、散らかしスライムが現れた！",
          clearMessage: "持ち物が整い、散らかしスライムが仲間になった！",
          rewards: { xp: 20, gold: 10, stats: { STR: 0, INT: 0, END: 1, DEX: 1 } },
        },
        quests: [
          { title: "宿題を全部並べる", description: "持って帰った宿題を一度全部出して確認します。", stat: "DEX", xpReward: 10, goldReward: 3 },
          { title: "宿題の種類を確認する", description: "すぐ終わるもの、少しずつ進めるもの、時間がかかるものに分けます。", stat: "INT", xpReward: 10, goldReward: 3 },
          { title: "プリントの枚数を数える", description: "何枚あるか数えて、見通しを立てます。", stat: "INT", xpReward: 10, goldReward: 3 },
          { title: "6年生からの呼びかけを読む", description: "学校からの呼びかけや注意を確認します。", stat: "INT", xpReward: 10, goldReward: 3 },
          { title: "必要なものに名前を書く", description: "提出物や道具に名前を書きます。", stat: "DEX", xpReward: 10, goldReward: 3 },
          { title: "お道具箱を整理する", description: "使う道具を探しやすくします。", stat: "DEX", xpReward: 10, goldReward: 3 },
          { title: "絵具セットを確認する", description: "絵具や筆、パレットがそろっているか見ます。", stat: "DEX", xpReward: 10, goldReward: 3 },
          { title: "足りない道具を保護者に知らせる", description: "足りない物をメモして伝えます。", stat: "END", xpReward: 10, goldReward: 3 },
          { title: "リコーダーを掃除する", description: "使う前にきれいにしておきます。", stat: "DEX", xpReward: 10, goldReward: 3 },
          { title: "自由課題の候補を考える", description: "やってみたいテーマをいくつか出します。", stat: "INT", xpReward: 10, goldReward: 3 },
          { title: "夏休み予定表に宿題の日を入れる", description: "予定の反対側に、10〜15分の宿題時間を置きます。", stat: "END", xpReward: 10, goldReward: 3, titleReward: "冒険準備完了" },
        ],
      },
      {
        id: "chapter-2-calculation",
        title: "第2章 計算の洞窟",
        description: "7月21日〜27日の計算編。プリントを1ページずつ進めます。",
        story: "1ページ進むたび、暗算ゴーレムの力が少しずつ弱まります。",
        icon: "🧮",
        order: 2,
        startDate: `${SUMMER_HOMEWORK_YEAR}-07-21`,
        unlockConditions: [],
        completionConditions: [{ type: "questCompleted", questId: "calc-100" }],
        boss: {
          enabled: true,
          name: "暗算ゴーレム",
          description: "計算の山を守る、石の番人。",
          icon: "🪨",
          image: "",
          unlockMessage: "計算の洞窟の奥で、暗算ゴーレムが待っている！",
          clearMessage: "計算の力で、暗算ゴーレムが仲間になった！",
          rewards: { xp: 30, gold: 15, stats: { STR: 0, INT: 1, END: 1, DEX: 1 } },
        },
        quests: [
          { title: "計算プリント1ページ", description: "1ページ終わるごとに完了します。続けて何ページでも進められます。", questType: "daily", stat: "DEX", repeatable: true, dailyLimit: 99, xpReward: 8, goldReward: 2 },
          { id: "calc-100", title: "計算プリントが全部終わった", description: "すべてのページが終わったら完了します。", questType: "once", stat: "END", xpReward: 40, goldReward: 10 },
          { title: "計算の間違い直し", description: "間違えた問題を直します。", stat: "INT", xpReward: 20, goldReward: 5, prerequisiteQuestIds: ["calc-100"], titleReward: "数の探索者" },
        ],
      },
      {
        id: "chapter-3-kanji",
        title: "第3章 漢字の森",
        description: "7月24日〜31日の漢字編。プリントを1ページずつ進めます。",
        story: "1ページ進むたび、忘れ文字の魔樹への道が少しずつ開きます。",
        icon: "🌲",
        order: 3,
        startDate: `${SUMMER_HOMEWORK_YEAR}-07-24`,
        unlockConditions: [],
        completionConditions: [{ type: "questCompleted", questId: "kanji-100" }],
        boss: {
          enabled: true,
          name: "忘れ文字の魔樹",
          description: "漢字の森に根を張る、大きな魔樹。",
          icon: "🌳",
          image: "",
          unlockMessage: "漢字の森の奥で、忘れ文字の魔樹がざわめいた！",
          clearMessage: "言葉の力で、忘れ文字の魔樹が仲間になった！",
          rewards: { xp: 30, gold: 15, stats: { STR: 0, INT: 2, END: 1, DEX: 0 } },
        },
        quests: [
          { title: "漢字プリント1ページ", description: "1ページ終わるごとに完了します。続けて何ページでも進められます。", questType: "daily", stat: "INT", repeatable: true, dailyLimit: 99, xpReward: 10, goldReward: 2 },
          { id: "kanji-100", title: "漢字プリントが全部終わった", description: "すべてのページが終わったら完了します。", questType: "once", stat: "END", xpReward: 40, goldReward: 10 },
          { title: "間違えた漢字を3個書き直す", description: "間違えた漢字を3個だけ丁寧に書き直します。", stat: "INT", xpReward: 15, goldReward: 4, prerequisiteQuestIds: ["kanji-100"] },
          { title: "名前や日付の書き忘れを確認する", description: "漢字プリントの名前や日付を見直します。", stat: "DEX", xpReward: 10, goldReward: 3, prerequisiteQuestIds: ["kanji-100"], titleReward: "言葉の守り手" },
        ],
      },
      {
        id: "chapter-4-creation",
        title: "第4章 創造の工房",
        description: "8月1日〜10日の自由課題編。決める、集める、作る、仕上げるに分けます。",
        story: "創造の工房では、考えたことを形にする力が試されます。",
        icon: "🎨",
        order: 4,
        startDate: `${SUMMER_HOMEWORK_YEAR}-08-01`,
        unlockConditions: [],
        completionConditions: [{ type: "questCompleted", questId: "creation-ready" }],
        boss: {
          enabled: true,
          name: "未完成ドラゴン",
          description: "完成を待ちながら炎をくすぶらせているドラゴン。",
          icon: "🐉",
          image: "",
          unlockMessage: "作品が形になり、未完成ドラゴンが姿を見せた！",
          clearMessage: "作品が完成し、未完成ドラゴンが仲間になった！",
          rewards: { xp: 40, gold: 20, stats: { STR: 0, INT: 1, END: 1, DEX: 2 } },
        },
        quests: [
          { title: "自由課題のテーマを決める", description: "作りたいものや調べたいことを決めます。", stat: "INT", xpReward: 15, goldReward: 4 },
          { title: "必要な材料を書き出す", description: "必要なものをメモします。", stat: "DEX", xpReward: 10, goldReward: 3 },
          { title: "材料を用意する", description: "使う材料をそろえます。", stat: "DEX", xpReward: 15, goldReward: 4 },
          { title: "計画を立てる", description: "いつ何をするか決めます。", stat: "INT", xpReward: 15, goldReward: 4 },
          { title: "作業を10分進める", description: "10分だけ手を動かします。", questType: "daily", stat: "DEX", repeatable: true, dailyLimit: 1, xpReward: 20, goldReward: 5 },
          { title: "作業をさらに10分進める", description: "もう10分だけ進めます。", questType: "daily", stat: "END", repeatable: true, dailyLimit: 1, xpReward: 20, goldReward: 5 },
          { title: "写真や絵を用意する", description: "作品に使う写真や絵を用意します。", stat: "DEX", xpReward: 15, goldReward: 4 },
          { title: "説明文を書く", description: "作品の説明を書きます。", stat: "INT", xpReward: 20, goldReward: 5 },
          { title: "作品を完成させる", description: "最後まで作りきります。", stat: "END", xpReward: 50, goldReward: 15, titleReward: "夏の発明家" },
          { title: "名前を書く", description: "提出前に名前を書きます。", stat: "DEX", xpReward: 10, goldReward: 3 },
          { id: "creation-ready", title: "提出できる状態にする", description: "提出できる形にまとめます。", stat: "END", xpReward: 20, goldReward: 5, titleReward: "自由研究マスター" },
        ],
      },
      clonePlainObject(SUMMER_READING_REPORT_CHAPTER),
      {
        id: "chapter-5-memory",
        title: "第6章 記憶の書",
        description: "8月31日まで続ける日記編。主要宿題とは別に、累計12回を目指します。",
        story: "毎日の記録が、記憶の書に新しいページを増やします。",
        icon: "📖",
        order: 6,
        startDate: SUMMER_HOMEWORK_START_DATE,
        unlockConditions: [],
        completionConditions: [{ type: "questCompletionCount", questId: "diary-entry", target: 12 }],
        boss: {
          enabled: false,
          name: "",
          description: "",
          icon: "📖",
          image: "",
        },
        quests: [
          {
            id: "diary-entry",
            title: "日記を書く",
            description: "その日の出来事や感じたことを書きます。",
            questType: "period_count",
            stat: "INT",
            repeatable: true,
            dailyLimit: 1,
            totalTargetCount: 12,
            approvalRequired: true,
            memoRequired: true,
            xpReward: 15,
            goldReward: 4,
            progressSettings: { mode: "count", targetValue: 12 },
          },
          { title: "日記3回達成", description: "日記を3回書きました。", questType: "milestone", stat: "END", xpReward: 20, goldReward: 5, prerequisiteQuestIds: ["diary-entry"], progressSettings: { mode: "count", targetValue: 3 } },
          { title: "日記6回達成", description: "日記を6回書きました。", questType: "milestone", stat: "END", xpReward: 20, goldReward: 5, prerequisiteQuestIds: ["diary-entry"], progressSettings: { mode: "count", targetValue: 6 } },
          { title: "日記9回達成", description: "日記を9回書きました。", questType: "milestone", stat: "END", xpReward: 20, goldReward: 5, prerequisiteQuestIds: ["diary-entry"], progressSettings: { mode: "count", targetValue: 9 } },
          { title: "日記12回達成", description: "日記を12回書きました。", questType: "milestone", stat: "END", xpReward: 30, goldReward: 8, prerequisiteQuestIds: ["diary-entry"], progressSettings: { mode: "count", targetValue: 12 }, titleReward: "記憶の守護者" },
        ],
      },
      {
        id: "final-chapter",
        title: "最終章",
        description: "8月10日までに目指す最終確認。提出物をまとめて、先延ばし魔王を仲間にします。",
        story: "すべてをまとめると、先延ばし魔王の力が弱まります。",
        icon: "🏰",
        order: 7,
        startDate: SUMMER_HOMEWORK_MAIN_TARGET_DATE,
        unlockConditions: [
          { type: "questCompleted", questId: "calc-100" },
          { type: "questCompleted", questId: "kanji-100" },
          { type: "questCompleted", questId: "creation-ready" },
          { type: "questCompleted", questId: "reading-report-ready" },
          { type: "chapterCompleted", chapterId: "chapter-1-preparation" },
        ],
        completionConditions: [{ type: "requiredQuestsCompleted" }],
        boss: {
          enabled: true,
          name: "先延ばし魔王",
          description: "あとでやろうの気持ちから生まれた最終ボス。",
          icon: "👑",
          image: "",
          unlockMessage: "宿題の塔の頂上で、先延ばし魔王が待っている！",
          clearMessage: "宿題を攻略し、先延ばし魔王が仲間になった！",
          rewards: { xp: 80, gold: 40, stats: { STR: 0, INT: 1, END: 3, DEX: 1 } },
        },
        quests: [
          { title: "名前の書き忘れを確認する", description: "すべての提出物に名前があるか見ます。", stat: "DEX", xpReward: 15, goldReward: 5 },
          { title: "提出物をまとめる", description: "提出するものをひとまとめにします。", stat: "DEX", xpReward: 15, goldReward: 5 },
          { title: "保護者と最終確認する", description: "出すものを一緒に確認します。", stat: "END", approvalRequired: true, xpReward: 20, goldReward: 5 },
        ],
      },
    ],
  },
  winterTemplate(),
];
const STAT_KEYS = ["STR", "INT", "END", "DEX"];
const RECENT_STAT_HISTORY_LIMIT = 10;
const RECENT_STAT_BONUS = 5;
const ACHIEVEMENT_MENU_IDS = ["home", "quests", "growth", "rewards", "admin"];
const QUEST_PRIORITY_ORDER = {
  high: 0,
  medium: 1,
  low: 2,
};
const QUEST_CATEGORY_ORDER = ["daily_required", "challenge"];
const ONBOARDING_SLIDES = [
  {
    icon: "✓",
    kicker: "Step 1",
    title: "できたら「完了」を押そう",
    text: "クエスト画面を開き、終わった宿題やお手伝いの「完了」を押します。",
  },
  {
    icon: "★",
    kicker: "Step 2",
    title: "がんばりが成長になる",
    text: "クエストを完了するとXP・Gold・能力値が増え、冒険者が少しずつ育ちます。",
  },
  {
    icon: "宝",
    kicker: "Step 3",
    title: "Goldをごほうびに交換",
    text: "ためたGoldは、ごほうび画面から家庭のごほうびと交換できます。",
  },
  {
    icon: "鍵",
    kicker: "Step 4",
    title: "設定は「ギルド」から",
    text: "保護者はギルド画面で、クエスト・ごほうび・通知・バックアップを変更できます。",
  },
];
const BACKUP_STORAGE_KEYS = [
  STORAGE_KEY,
  QUESTS_KEY,
  LEGACY_CUSTOM_QUESTS_KEY,
  SPECIAL_MISSIONS_KEY,
  SPECIAL_MISSION_PROGRESS_KEY,
  REWARDS_KEY,
  REWARD_HISTORY_KEY,
  ACHIEVEMENTS_KEY,
  WEEKLY_REPORT_HISTORY_KEY,
  WEEKLY_REPORT_SENT_WEEK_KEY,
  PARENT_NOTES_KEY,
  ONBOARDING_KEY,
  INITIAL_SETUP_KEY,
  LOGIN_BONUS_SETTINGS_KEY,
  DAILY_CLEAR_BONUS_SETTINGS_KEY,
  DAILY_CLEAR_BONUS_DATE_KEY,
  BOSS_STATE_KEY,
  ALLY_JOINED_DATES_KEY,
  CHAPTER2_UNLOCKED_KEY,
  CHAPTER2_UNLOCK_SHOWN_KEY,
  APP_SETTINGS_KEY,
  NOTIFICATION_SETTINGS_KEY,
  APP_NOTIFICATIONS_KEY,
  AUDIO_SETTINGS_KEY,
  BGM_ENABLED_KEY,
  SFX_ENABLED_KEY,
  CHARACTER_STAGE_KEY,
  PARENT_PIN_KEY,
];
const RAW_STRING_BACKUP_KEYS = new Set([
  WEEKLY_REPORT_SENT_WEEK_KEY,
  DAILY_CLEAR_BONUS_DATE_KEY,
]);
const BACKUP_STORAGE_KEY_ALIASES = {
  player: STORAGE_KEY,
  progress: STORAGE_KEY,
  playerData: STORAGE_KEY,
  quests: QUESTS_KEY,
  customQuests: LEGACY_CUSTOM_QUESTS_KEY,
  specialMissions: SPECIAL_MISSIONS_KEY,
  specialMissionProgress: SPECIAL_MISSION_PROGRESS_KEY,
  missionProgress: SPECIAL_MISSION_PROGRESS_KEY,
  rewards: REWARDS_KEY,
  rewardHistory: REWARD_HISTORY_KEY,
  achievements: ACHIEVEMENTS_KEY,
  titles: STORAGE_KEY,
  weeklyReports: WEEKLY_REPORT_HISTORY_KEY,
  weeklyReportHistory: WEEKLY_REPORT_HISTORY_KEY,
  lastWeeklyReportSentWeek: WEEKLY_REPORT_SENT_WEEK_KEY,
  notes: PARENT_NOTES_KEY,
  parentNotes: PARENT_NOTES_KEY,
  hasSeenOnboarding: ONBOARDING_KEY,
  initialSetupDone: INITIAL_SETUP_KEY,
  loginBonusSettings: LOGIN_BONUS_SETTINGS_KEY,
  dailyClearBonusSettings: DAILY_CLEAR_BONUS_SETTINGS_KEY,
  dailyClearBonusDate: DAILY_CLEAR_BONUS_DATE_KEY,
  bossData: BOSS_STATE_KEY,
  bossState: BOSS_STATE_KEY,
  allyJoinedDates: ALLY_JOINED_DATES_KEY,
  recruitedAllyDates: ALLY_JOINED_DATES_KEY,
  chapter2Unlocked: CHAPTER2_UNLOCKED_KEY,
  chapter2UnlockShown: CHAPTER2_UNLOCK_SHOWN_KEY,
  appSettings: APP_SETTINGS_KEY,
  appName: APP_SETTINGS_KEY,
  notificationSettings: NOTIFICATION_SETTINGS_KEY,
  notificationEmail: NOTIFICATION_SETTINGS_KEY,
  appNotifications: APP_NOTIFICATIONS_KEY,
  notifications: APP_NOTIFICATIONS_KEY,
  audioSettings: AUDIO_SETTINGS_KEY,
  bgmEnabled: BGM_ENABLED_KEY,
  sfxEnabled: SFX_ENABLED_KEY,
  characterStage: CHARACTER_STAGE_KEY,
  parentPin: PARENT_PIN_KEY,
};

let firebaseApp = null;
let firebaseAuth = null;
let firebaseDb = null;
let firebaseModules = null;
let firebaseMessaging = null;
let firebaseMessagingRegistrationState = "idle";
let deviceNotificationRequestPending = false;
let firebaseVapidKey = "";
let firebaseForegroundMessageUnsubscribe = null;
let currentFirebaseUser = null;
let appStarted = false;
let isRestoringCloudData = false;
let cloudSavePausedForMigration = false;
let cloudMigrationChoiceResolver = null;
let cloudSaveTimer = null;
let cloudLastSavedAt = null;

function isAppStorageKey(key) {
  return BACKUP_STORAGE_KEYS.includes(key) || key === QUEST_BULK_EDIT_BACKUP_KEY;
}

function hasFirebaseConfig() {
  const config = window.SORA_FIREBASE_CONFIG || {};
  return Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);
}

function captureAppStorage() {
  return BACKUP_STORAGE_KEYS.reduce((snapshot, key) => {
    const value = localStorage.getItem(key);
    if (value !== null) {
      snapshot[key] = value;
    }
    return snapshot;
  }, {});
}

function clearLocalAppData() {
  isRestoringCloudData = true;
  try {
    BACKUP_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    localStorage.removeItem(QUEST_BULK_EDIT_BACKUP_KEY);
  } finally {
    isRestoringCloudData = false;
  }
}

function restoreAppStorage(snapshot) {
  isRestoringCloudData = true;
  try {
    BACKUP_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    Object.entries(snapshot || {}).forEach(([key, value]) => {
      if (isAppStorageKey(key) && typeof value === "string") {
        localStorage.setItem(key, value);
      }
    });
  } finally {
    isRestoringCloudData = false;
  }
}

function reloadAppStateFromStorage() {
  progress = reconcileProgressFromHistory(loadProgress());
  managedQuests = loadManagedQuests();
  specialMissions = loadSpecialMissions();
  specialMissionProgress = loadSpecialMissionProgress();
  rewards = loadRewards();
  rewardHistory = loadRewardHistory();
  unlockedAchievements = loadAchievements();
  weeklyReportHistory = loadWeeklyReportHistory();
  loginBonusSettings = loadLoginBonusSettings();
  dailyClearBonusSettings = loadDailyClearBonusSettings();
  bossState = loadBossState();
  allyJoinedDates = loadAllyJoinedDates();
  appSettings = loadAppSettings(progress.name);
  notificationSettings = loadNotificationSettings();
  appNotifications = loadAppNotifications();
  audioSettings = loadAudioSettings();
  syncProgressNameFromAppSettings();
  if (reconcileDisabledSpecialMissionApprovals()) {
    saveProgress();
    saveSpecialMissionProgress();
  }
  const restoredSettlements = reconcileSpecialMissionRewardClaims();
  if (restoredSettlements.length > 0) {
    pendingSpecialMissionSettlements = [...pendingSpecialMissionSettlements, ...restoredSettlements];
    saveProgress();
    saveSpecialMissionProgress();
  }
}

function setLoginMessage(message, isError = false) {
  const element = document.querySelector("[data-login-message]");
  if (!element) {
    return;
  }
  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function getFriendlyAuthErrorMessage(error, fallback = "ログインに失敗しました。もう一度お試しください。") {
  const code = error?.code || "";
  const message = String(error?.message || error || "");
  const combined = `${code} ${message}`.toLowerCase();

  if (combined.includes("popup-closed-by-user") || combined.includes("cancelled-popup-request")) {
    return "ログインがキャンセルされました。もう一度お試しください。";
  }
  if (combined.includes("popup-blocked")) {
    return "ログイン画面が開けませんでした。ポップアップを許可してからもう一度お試しください。";
  }
  if (combined.includes("unauthorized-domain")) {
    return "このURLでGoogleログインを使う準備がまだできていません。管理者に確認してください。";
  }
  if (combined.includes("api-key-not-valid") || combined.includes("invalid-api-key")) {
    return "ログイン設定を確認してください。設定後、ページを再読み込みしてください。";
  }
  if (combined.includes("network") || combined.includes("fetch")) {
    return "通信が不安定です。ネットワークを確認してからもう一度お試しください。";
  }
  if (combined.includes("permission-denied")) {
    return "データ保存の権限設定を確認してください。";
  }
  return fallback;
}

function setAuthUiState({ loading = false, loginRequired = false } = {}) {
  document.body.classList.toggle("is-auth-loading", loading);
  document.body.classList.toggle("is-login-required", loginRequired);
  const splash = document.querySelector("[data-app-splash]");
  if (splash) {
    splash.hidden = !loading;
  }
  const gate = document.querySelector("[data-login-gate]");
  if (gate) {
    gate.hidden = loading || !loginRequired;
  }
}

function updateAuthUserUi(user) {
  const chip = document.querySelector("[data-auth-user]");
  if (!chip) {
    return;
  }
  chip.hidden = !user;
  setText("[data-auth-user-name]", user?.displayName || user?.email || "ログイン中");
}

function formatCloudSyncTime(date = new Date()) {
  const parts = getJapanDateTimeParts(date);
  return `${parts.hour}:${parts.minute}`;
}

function updateCloudSyncUi(status = "hidden", savedAt = cloudLastSavedAt) {
  const chip = document.querySelector("[data-cloud-sync]");
  const text = document.querySelector("[data-cloud-sync-text]");
  if (!chip || !text) {
    return;
  }

  chip.classList.remove("is-pending", "is-syncing", "is-saved", "is-error");

  if (!currentFirebaseUser || status === "hidden") {
    chip.hidden = true;
    text.textContent = "";
    chip.removeAttribute("aria-label");
    chip.removeAttribute("title");
    return;
  }

  chip.hidden = false;
  chip.classList.add(`is-${status}`);

  let label = "";
  if (status === "pending") {
    label = "保存待ち";
    text.textContent = label;
    chip.setAttribute("aria-label", label);
    chip.setAttribute("title", label);
    return;
  }
  if (status === "syncing") {
    label = "保存中";
    text.textContent = label;
    chip.setAttribute("aria-label", label);
    chip.setAttribute("title", label);
    return;
  }
  if (status === "error") {
    label = "保存失敗";
    text.textContent = label;
    chip.setAttribute("aria-label", label);
    chip.setAttribute("title", label);
    return;
  }
  if (status === "paused") {
    label = "引き継ぎ待ち";
    text.textContent = label;
    chip.setAttribute("aria-label", label);
    chip.setAttribute("title", label);
    return;
  }

  cloudLastSavedAt = savedAt || new Date();
  label = `保存済み ${formatCloudSyncTime(cloudLastSavedAt)}`;
  text.textContent = label;
  chip.setAttribute("aria-label", label);
  chip.setAttribute("title", label);
}

function getUserDataRef(user) {
  if (!firebaseDb || !firebaseModules || !user) {
    return null;
  }
  return firebaseModules.doc(firebaseDb, "users", user.uid, FIREBASE_APP_DATA_COLLECTION, FIREBASE_APP_DATA_DOC);
}

function buildCloudDailyReminderState() {
  const settings = normalizeNotificationSettings(notificationSettings);
  const quests = getAllQuests()
    .filter((quest) => quest.category === "daily_required")
    .map((quest) => ({
      id: String(quest.id || ""),
      title: String(quest.title || ""),
      frequency: String(quest.frequency || "daily"),
      scheduleDays: normalizeQuestScheduleDays(quest.scheduleDays),
      availableFrom: normalizeDateKeyInput(quest.availableFrom),
      availableUntil: normalizeDateKeyInput(quest.availableUntil),
    }))
    .filter((quest) => quest.id && quest.title);
  const questIds = quests.map((quest) => quest.id);
  const completedQuestIds = progress.completedQuestIds.filter((completionId) =>
    questIds.some((questId) => completionId === questId || completionId.startsWith(`${questId}:`)),
  );

  return {
    enabled: settings.dailyReminderEnabled,
    time: settings.dailyReminderTime,
    timeZone: "Asia/Tokyo",
    quests,
    completedQuestIds,
    preparedAt: new Date().toISOString(),
  };
}

async function saveCloudDataNow() {
  if (!currentFirebaseUser || !firebaseDb || !firebaseModules || isRestoringCloudData) {
    return false;
  }
  if (cloudSavePausedForMigration) {
    updateCloudSyncUi("paused");
    return false;
  }
  const ref = getUserDataRef(currentFirebaseUser);
  if (!ref) {
    return false;
  }
  updateCloudSyncUi("syncing");
  try {
    const storage = captureAppStorage();
    await firebaseModules.setDoc(
      ref,
      {
        uid: currentFirebaseUser.uid,
        email: currentFirebaseUser.email || "",
        displayName: currentFirebaseUser.displayName || "",
        storage,
        pushReminder: buildCloudDailyReminderState(),
        updatedAt: firebaseModules.serverTimestamp(),
      },
      { merge: true },
    );
    updateCloudSyncUi("saved", new Date());
    return true;
  } catch (error) {
    updateCloudSyncUi("error");
    throw error;
  }
}

function scheduleCloudSave() {
  if (!currentFirebaseUser || isRestoringCloudData || cloudSavePausedForMigration) {
    if (cloudSavePausedForMigration) {
      updateCloudSyncUi("paused");
    }
    return;
  }
  updateCloudSyncUi("pending");
  window.clearTimeout(cloudSaveTimer);
  cloudSaveTimer = window.setTimeout(() => {
    saveCloudDataNow().catch((error) => {
      console.warn("Firestoreへの保存に失敗しました", error);
    });
  }, 700);
}

function installCloudSaveLocalStorageHooks() {
  if (Storage.prototype.__soraGuildCloudHooked) {
    return;
  }
  const originalSetItem = Storage.prototype.setItem;
  const originalRemoveItem = Storage.prototype.removeItem;

  Storage.prototype.setItem = function patchedSetItem(key, value) {
    originalSetItem.call(this, key, value);
    if (this === localStorage && isAppStorageKey(key)) {
      scheduleCloudSave();
    }
  };

  Storage.prototype.removeItem = function patchedRemoveItem(key) {
    originalRemoveItem.call(this, key);
    if (this === localStorage && isAppStorageKey(key)) {
      scheduleCloudSave();
    }
  };

  Storage.prototype.__soraGuildCloudHooked = true;
}

function parseSnapshotProgress(snapshot) {
  const rawProgress = snapshot?.[STORAGE_KEY];
  if (typeof rawProgress !== "string") {
    return null;
  }

  try {
    const parsed = JSON.parse(rawProgress);
    if (!parsed || typeof parsed !== "object") {
      return null;
    }
    return parsed;
  } catch (error) {
    console.warn("移行用の進行データを解析できませんでした", error);
    return null;
  }
}

function getProgressMigrationScore(snapshot) {
  const storedProgress = parseSnapshotProgress(snapshot);
  if (!storedProgress) {
    return 0;
  }

  const activityCount = Array.isArray(storedProgress.activityLog) ? storedProgress.activityLog.length : 0;
  const completedCount = Array.isArray(storedProgress.completedQuestIds) ? storedProgress.completedQuestIds.length : 0;
  const titleCount = Array.isArray(storedProgress.unlockedCollectibleTitleIds) ? storedProgress.unlockedCollectibleTitleIds.length : 0;
  const questCount = Math.max(
    Number.isFinite(storedProgress.totalQuestCompletions) ? Math.max(0, Math.round(storedProgress.totalQuestCompletions)) : 0,
    activityCount,
    completedCount,
  );
  const xp = Number.isFinite(storedProgress.xp) ? Math.max(0, Math.round(storedProgress.xp)) : 0;
  const gold = Number.isFinite(storedProgress.gold) ? Math.max(0, Math.round(storedProgress.gold)) : 0;
  const loginDays = Number.isFinite(storedProgress.totalLoginDays) ? Math.max(0, Math.round(storedProgress.totalLoginDays)) : 0;

  return questCount * 1000000 + xp * 1000 + gold * 100 + loginDays * 10 + titleCount;
}

function shouldMigrateLocalSnapshot(localSnapshot, cloudSnapshot) {
  const localScore = getProgressMigrationScore(localSnapshot);
  const cloudScore = getProgressMigrationScore(cloudSnapshot);
  return localScore > 0 && localScore > cloudScore;
}

function getSnapshotSummaryText(snapshot) {
  const storedProgress = parseSnapshotProgress(snapshot) || {};
  const xp = Number.isFinite(storedProgress.xp) ? Math.max(0, Math.round(storedProgress.xp)) : 0;
  const gold = Number.isFinite(storedProgress.gold) ? Math.max(0, Math.round(storedProgress.gold)) : 0;
  const questCount = Math.max(
    Number.isFinite(storedProgress.totalQuestCompletions) ? Math.max(0, Math.round(storedProgress.totalQuestCompletions)) : 0,
    Array.isArray(storedProgress.activityLog) ? storedProgress.activityLog.length : 0,
    Array.isArray(storedProgress.completedQuestIds) ? storedProgress.completedQuestIds.length : 0,
  );
  return `Lv${getLevel(xp)} / ${formatNumber(xp)}XP / ${formatNumber(gold)}G / ${formatNumber(questCount)}件`;
}

function closeCloudMigrationModal() {
  const modal = document.querySelector("[data-cloud-migration-modal]");
  if (!modal) {
    return;
  }
  modal.classList.remove("is-visible");
  window.setTimeout(() => {
    modal.hidden = true;
  }, 180);
}

function resolveCloudMigrationChoice(choice) {
  if (!cloudMigrationChoiceResolver) {
    return;
  }
  const resolver = cloudMigrationChoiceResolver;
  cloudMigrationChoiceResolver = null;
  closeCloudMigrationModal();
  resolver(choice);
}

function showCloudMigrationModal(localSnapshot, cloudSnapshot) {
  const modal = document.querySelector("[data-cloud-migration-modal]");
  if (!modal) {
    return Promise.resolve("later");
  }
  setText("[data-cloud-migration-local]", getSnapshotSummaryText(localSnapshot));
  setText("[data-cloud-migration-cloud]", getSnapshotSummaryText(cloudSnapshot));
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("is-visible"));
  return new Promise((resolve) => {
    cloudMigrationChoiceResolver = resolve;
  });
}

async function loadCloudDataForUser(user) {
  const ref = getUserDataRef(user);
  if (!ref) {
    throw new Error("Firestoreの参照を作成できませんでした");
  }
  const localSnapshot = captureAppStorage();
  const localScore = getProgressMigrationScore(localSnapshot);
  const snapshot = await firebaseModules.getDoc(ref);
  if (snapshot.exists()) {
    const data = snapshot.data() || {};
    const cloudSnapshot = data.storage && typeof data.storage === "object" ? data.storage : {};
    const cloudScore = getProgressMigrationScore(cloudSnapshot);

    if (localScore > 0 && cloudScore > 0 && localScore !== cloudScore) {
      cloudSavePausedForMigration = true;
      updateCloudSyncUi("paused");
      setAuthUiState({ loading: false, loginRequired: false });
      const choice = await showCloudMigrationModal(localSnapshot, cloudSnapshot);
      if (choice === "local") {
        cloudSavePausedForMigration = false;
        console.info("端末の冒険データをクラウドへ引き継ぎます");
        await saveCloudDataNow();
        reloadAppStateFromStorage();
        return "migrated";
      }
      if (choice === "cloud") {
        cloudSavePausedForMigration = false;
        restoreAppStorage(cloudSnapshot);
        reloadAppStateFromStorage();
        updateCloudSyncUi("saved", new Date());
        return "loaded";
      }
      reloadAppStateFromStorage();
      updateCloudSyncUi("paused");
      return "deferred";
    }

    cloudSavePausedForMigration = false;
    if (localScore > 0 && cloudScore === 0) {
      console.info("端末の冒険データをクラウドへ初回保存します");
      await saveCloudDataNow();
      reloadAppStateFromStorage();
      return "migrated";
    }
    restoreAppStorage(cloudSnapshot);
    reloadAppStateFromStorage();
    return "loaded";
  }
  cloudSavePausedForMigration = false;
  reloadAppStateFromStorage();
  await saveCloudDataNow();
  return "created";
}

async function initializeFirebaseAuthGate() {
  if (!hasFirebaseConfig()) {
    setAuthUiState({ loginRequired: true });
    setLoginMessage("ログインの準備中です。しばらくしてからもう一度お試しください。", true);
    return;
  }

  setAuthUiState({ loading: true });
  setLoginMessage("ログイン状態を確認しています...");

  try {
    const [appModule, authModule, firestoreModule, messagingModule] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-messaging.js`),
    ]);

    firebaseApp = appModule.initializeApp(window.SORA_FIREBASE_CONFIG);
    firebaseAuth = authModule.getAuth(firebaseApp);
    firebaseDb = firestoreModule.getFirestore(firebaseApp);
    firebaseModules = {
      GoogleAuthProvider: authModule.GoogleAuthProvider,
      browserLocalPersistence: authModule.browserLocalPersistence,
      setPersistence: authModule.setPersistence,
      signInWithPopup: authModule.signInWithPopup,
      signOut: authModule.signOut,
      onAuthStateChanged: authModule.onAuthStateChanged,
      doc: firestoreModule.doc,
      getDoc: firestoreModule.getDoc,
      setDoc: firestoreModule.setDoc,
      arrayUnion: firestoreModule.arrayUnion,
      serverTimestamp: firestoreModule.serverTimestamp,
      getMessaging: messagingModule.getMessaging,
      getToken: messagingModule.getToken,
      isMessagingSupported: messagingModule.isSupported,
      onMessage: messagingModule.onMessage,
    };

    await firebaseModules.setPersistence(firebaseAuth, firebaseModules.browserLocalPersistence);
    installCloudSaveLocalStorageHooks();

    firebaseModules.onAuthStateChanged(firebaseAuth, async (user) => {
      if (!user) {
        currentFirebaseUser = null;
        cloudLastSavedAt = null;
        updateAuthUserUi(null);
        updateCloudSyncUi("hidden");
        setAuthUiState({ loginRequired: true });
        setLoginMessage("Googleアカウントでログインしてください。");
        return;
      }

      currentFirebaseUser = user;
      updateAuthUserUi(user);
      updateCloudSyncUi("syncing");
      setAuthUiState({ loading: true });
      setLoginMessage("冒険データを読み込んでいます...");

      try {
        const loadResult = await loadCloudDataForUser(user);
        if (loadResult !== "migrated" && loadResult !== "created" && loadResult !== "deferred") {
          updateCloudSyncUi("saved", new Date());
        }
        setAuthUiState({ loading: false, loginRequired: false });
        setLoginMessage("");
        startApp();
        initializeFirebaseMessagingForUser().catch((error) => {
          console.warn("バックグラウンド通知を準備できませんでした", error);
        });
      } catch (error) {
        console.error("Firestoreからの読み込みに失敗しました", error);
        updateCloudSyncUi("error");
        setAuthUiState({ loginRequired: true });
        setLoginMessage(getFriendlyAuthErrorMessage(error, "冒険データを読み込めませんでした。時間をおいてもう一度お試しください。"), true);
      }
    });
  } catch (error) {
    console.error("Firebase初期化に失敗しました", error);
    setAuthUiState({ loginRequired: true });
    setLoginMessage("ログインを開始できませんでした。時間をおいてもう一度お試しください。", true);
  }
}

async function signInWithGoogle() {
  if (!firebaseAuth || !firebaseModules) {
    setLoginMessage("ログインの準備中です。しばらくしてからもう一度お試しください。", true);
    return;
  }
  setLoginMessage("Googleログインを開いています...");
  try {
    const provider = new firebaseModules.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await firebaseModules.signInWithPopup(firebaseAuth, provider);
  } catch (error) {
    console.error("Googleログインに失敗しました", error);
    setLoginMessage(getFriendlyAuthErrorMessage(error), true);
  }
}

async function signOutFromGoogle() {
  try {
    await saveCloudDataNow();
    if (firebaseAuth && firebaseModules) {
      await firebaseModules.signOut(firebaseAuth);
    }
    clearLocalAppData();
    window.location.reload();
  } catch (error) {
    console.error("ログアウトに失敗しました", error);
  }
}

const defaultProgress = {
  name: "そら",
  xp: 0,
  gold: 0,
  stats: {
    STR: 0,
    INT: 0,
    END: 0,
    DEX: 0,
  },
  completedQuestIds: [],
  streak: {
    current: 0,
    best: 0,
    lastCompletedDate: "",
  },
  activityLog: [],
  recentStatHistory: [],
  titleHistory: [],
  unlockedCollectibleTitleIds: [],
  equippedCollectibleTitleId: "",
  rewardGoalId: "",
  lastLoginDate: "",
  lastLoginBonusDate: "",
  loginStreak: 0,
  totalLoginDays: 0,
  totalGoldEarned: 0,
  totalQuestCompletions: 0,
  totalDailyRequiredCompletions: 0,
  totalChallengeCompletions: 0,
  questCompletedWeekdays: [],
  visitedScreens: [],
};

const defaultQuests = [
  {
    id: "homework",
    type: "normal",
    category: "daily_required",
    priority: "high",
    title: "宿題を終える",
    description: "今日の宿題を最後まで片づける。",
    frequency: "daily",
    stat: "END",
    xpReward: 40,
    goldReward: 0,
  },
  {
    id: "prepare-tomorrow",
    type: "normal",
    category: "daily_required",
    priority: "medium",
    title: "明日の準備",
    description: "時間割を見て、明日の持ち物をそろえる。",
    frequency: "daily",
    stat: "DEX",
    xpReward: 20,
    goldReward: 0,
  },
  {
    id: "brush-teeth",
    type: "normal",
    category: "daily_required",
    priority: "medium",
    title: "歯みがき",
    description: "寝る前にていねいに歯をみがく。",
    frequency: "daily",
    stat: "END",
    xpReward: 10,
    goldReward: 0,
  },
  {
    id: "dog-care",
    type: "normal",
    category: "challenge",
    priority: "medium",
    title: "犬のお世話",
    description: "ごはんや水、トイレなどのお世話をする。",
    frequency: "daily",
    stat: "END",
    xpReward: 10,
    goldReward: 10,
  },
  {
    id: "clear-dishes",
    type: "normal",
    category: "challenge",
    priority: "medium",
    title: "食器を片づける",
    description: "食べ終わった食器を片づける。",
    frequency: "daily",
    stat: "DEX",
    xpReward: 10,
    goldReward: 10,
  },
  {
    id: "fold-laundry",
    type: "normal",
    category: "challenge",
    priority: "low",
    title: "洗濯物をたたむ",
    description: "洗濯物をたたんで、決まった場所に置く。",
    frequency: "daily",
    stat: "DEX",
    xpReward: 15,
    goldReward: 15,
  },
  {
    id: "read-book",
    type: "normal",
    category: "challenge",
    priority: "low",
    title: "本を読む",
    description: "好きな本を読んで、少しだけ感想を話す。",
    frequency: "daily",
    stat: "INT",
    xpReward: 20,
    goldReward: 5,
  },
];

const defaultRewards = [
  {
    id: "game-10min",
    name: "ゲーム時間 +10分",
    description: "少しだけ冒険の休憩時間を増やせます。",
    cost: 30,
  },
  {
    id: "game-20min",
    name: "ゲーム時間 +20分",
    description: "たっぷり遊べる特別な時間です。",
    cost: 60,
  },
  {
    id: "favorite-snack",
    name: "好きなおやつ",
    description: "がんばった日の小さな宝物です。",
    cost: 80,
  },
  {
    id: "holiday-special-play",
    name: "休日の特別遊び",
    description: "休日に楽しむ特別なご褒美です。",
    cost: 150,
  },
];

const TITLES = [
  { level: 1, name: "一歩目の見習い", desc: "はじめての挑戦をした" },
  { level: 2, name: "小さな挑戦者", desc: "少しずつ行動を始めた" },
  { level: 3, name: "がんばりの芽", desc: "努力のタネが芽を出した" },
  { level: 4, name: "はじめの一歩", desc: "自分で動き出せた" },
  { level: 5, name: "ちいさな勇気", desc: "ちょっとの勇気を出せた" },
  { level: 6, name: "習慣のたね", desc: "続ける力が生まれ始めた" },
  { level: 7, name: "やる気の光", desc: "前向きな気持ちが見えてきた" },
  { level: 8, name: "コツコツの達人", desc: "少しずつ積み重ねている" },
  { level: 9, name: "つづける人", desc: "続ける力が身についてきた" },
  { level: 10, name: "ちいさな努力家", desc: "毎日の努力ができている" },
  { level: 11, name: "学びの旅人", desc: "学ぶことを楽しみ始めた" },
  { level: 12, name: "できた！コレクター", desc: "小さな成功を集めている" },
  { level: 13, name: "まいにち冒険者", desc: "日々の挑戦を続けている" },
  { level: 14, name: "おてつだいの風", desc: "周りを助ける力が出てきた" },
  { level: 15, name: "生活の守り手", desc: "生活を整える意識がある" },
  { level: 16, name: "コツコツ騎士見習い", desc: "継続する強さを持ち始めた" },
  { level: 17, name: "がんばりの戦士", desc: "努力することが習慣に" },
  { level: 18, name: "時間の使い手", desc: "時間を意識し始めた" },
  { level: 19, name: "整えの使者", desc: "身の回りを整えられる" },
  { level: 20, name: "しっかり者の芽", desc: "責任感が育ってきた" },
  { level: 21, name: "学びの騎士", desc: "勉強に向き合えるようになった" },
  { level: 22, name: "習慣マスター見習い", desc: "良い習慣が増えている" },
  { level: 23, name: "ちからをためる者", desc: "自分の力を育てている" },
  { level: 24, name: "やさしさの剣士", desc: "人に優しくできる" },
  { level: 25, name: "バランスの旅人", desc: "勉強と生活を両立できる" },
  { level: 26, name: "コツコツの騎士", desc: "積み重ねが安定してきた" },
  { level: 27, name: "続ける勇者の卵", desc: "勇者への一歩を踏み出した" },
  { level: 28, name: "自分に勝つ者", desc: "自分の弱さに負けない" },
  { level: 29, name: "ていねいの達人", desc: "丁寧に取り組める" },
  { level: 30, name: "小さなリーダー", desc: "自分で考えて動ける" },
  { level: 31, name: "学びの守護者", desc: "学びを大切にできる" },
  { level: 32, name: "習慣の守り手", desc: "良い習慣を守れる" },
  { level: 33, name: "おてつだい騎士", desc: "家のことに貢献している" },
  { level: 34, name: "生活マスター見習い", desc: "日常を整える力がある" },
  { level: 35, name: "まじめな冒険者", desc: "コツコツ努力を続ける" },
  { level: 36, name: "自分育ての達人", desc: "自分を成長させている" },
  { level: 37, name: "やりぬく者", desc: "最後までやりきれる" },
  { level: 38, name: "きちんと勇者", desc: "ルールを守れる" },
  { level: 39, name: "しっかり騎士", desc: "安定した行動ができる" },
  { level: 40, name: "努力の守護騎士", desc: "努力を続ける力が強い" },
  { level: 41, name: "学びの賢者見習い", desc: "学びを理解し始めた" },
  { level: 42, name: "習慣の賢者見習い", desc: "良い流れができている" },
  { level: 43, name: "自立の冒険者", desc: "自分で考えて行動できる" },
  { level: 44, name: "前向きの騎士", desc: "気持ちを切り替えられる" },
  { level: 45, name: "成長の戦士", desc: "どんどん成長している" },
  { level: 46, name: "生活の達人", desc: "生活習慣が整っている" },
  { level: 47, name: "時間の賢者", desc: "時間管理ができる" },
  { level: 48, name: "継続の達人", desc: "続ける力が強い" },
  { level: 49, name: "努力の英雄見習い", desc: "大きな努力を続けている" },
  { level: 50, name: "半分の達成者", desc: "ここまでよく頑張った" },
  { level: 51, name: "努力の騎士団員", desc: "仲間として頼れる存在" },
  { level: 52, name: "学びの探求者", desc: "深く考える力がある" },
  { level: 53, name: "しっかりリーダー", desc: "周りを引っ張れる" },
  { level: 54, name: "生活の守護者", desc: "良い習慣を守り続ける" },
  { level: 55, name: "コツコツ英雄の芽", desc: "英雄への成長途中" },
  { level: 56, name: "やりきりの達人", desc: "途中で投げない強さ" },
  { level: 57, name: "自信の戦士", desc: "自分を信じている" },
  { level: 58, name: "習慣の達人", desc: "良い習慣が完成してきた" },
  { level: 59, name: "努力の賢者", desc: "努力の意味を理解している" },
  { level: 60, name: "強い心の騎士", desc: "心が折れにくい" },
  { level: 61, name: "学びの賢者", desc: "深く理解できる" },
  { level: 62, name: "成長の守護者", desc: "成長を支えられる" },
  { level: 63, name: "自立の達人", desc: "自分で進める力がある" },
  { level: 64, name: "時間の達人", desc: "効率よく動ける" },
  { level: 65, name: "努力の英雄", desc: "努力が大きな力に" },
  { level: 66, name: "習慣の英雄", desc: "良い生活が完成" },
  { level: 67, name: "継続の英雄", desc: "続ける力が最強に" },
  { level: 68, name: "前向きの英雄", desc: "どんな時も前を向く" },
  { level: 69, name: "学びの英雄", desc: "学ぶ力が高い" },
  { level: 70, name: "信頼の騎士団長", desc: "周りから信頼される" },
  { level: 71, name: "成長の賢者", desc: "成長の意味を理解" },
  { level: 72, name: "自立の英雄", desc: "自分の力で進める" },
  { level: 73, name: "努力の王子", desc: "高い努力を続ける" },
  { level: 74, name: "習慣の王子", desc: "完璧に習慣化できた" },
  { level: 75, name: "バランスの英雄", desc: "全てをバランスよく" },
  { level: 76, name: "学びの王", desc: "知識を使いこなす" },
  { level: 77, name: "努力の王", desc: "努力の頂点へ近づく" },
  { level: 78, name: "継続の王", desc: "続ける力が極まる" },
  { level: 79, name: "生活の王", desc: "理想的な生活を送る" },
  { level: 80, name: "自立の王", desc: "完全に自立した存在" },
  { level: 81, name: "成長の王", desc: "常に成長し続ける" },
  { level: 82, name: "習慣の王", desc: "完璧な習慣の持ち主" },
  { level: 83, name: "学びの伝承者", desc: "学びを伝えられる" },
  { level: 84, name: "努力の伝承者", desc: "努力を教えられる" },
  { level: 85, name: "生活の伝承者", desc: "良い生活を広げる" },
  { level: 86, name: "継続の伝説", desc: "続ける力が伝説級" },
  { level: 87, name: "学びの伝説", desc: "学びの頂点" },
  { level: 88, name: "成長の伝説", desc: "成長し続ける存在" },
  { level: 89, name: "自立の伝説", desc: "自分で道を切り開く" },
  { level: 90, name: "習慣の伝説", desc: "完璧な日常" },
  { level: 91, name: "努力の伝説", desc: "努力の象徴" },
  { level: 92, name: "みんなのヒーロー", desc: "周りに良い影響を与える" },
  { level: 93, name: "光の冒険王", desc: "明るく導く存在" },
  { level: 94, name: "希望の守護者", desc: "希望を与える存在" },
  { level: 95, name: "未来の導き手", desc: "周りを導く力" },
  { level: 96, name: "伝説の勇者", desc: "誰もが認める存在" },
  { level: 97, name: "大いなる英雄", desc: "大きな影響力を持つ" },
  { level: 98, name: "光の英雄王", desc: "みんなの憧れ" },
  { level: 99, name: "最高の冒険者", desc: "全てをやりきった" },
  { level: 100, name: "伝説のギルドマスター", desc: "仲間を導く最高の存在" },
];

const characterStages = [
  {
    minLevel: 1,
    src: "assets/characters/novice.png",
  },
  {
    minLevel: 5,
    src: "assets/characters/apprentice.png",
  },
  {
    minLevel: 10,
    src: "assets/characters/adept.png",
  },
  {
    minLevel: 15,
    src: "assets/characters/veteran.png",
  },
  {
    minLevel: 20,
    src: "assets/characters/hero.png",
  },
];

const characterEvolutionStages = [
  { stage: 1, minLevel: 1, maxLevel: 14, label: "見習い" },
  { stage: 2, minLevel: 15, maxLevel: 34, label: "駆け出し" },
  { stage: 3, minLevel: 35, maxLevel: 59, label: "一人前" },
  { stage: 4, minLevel: 60, maxLevel: 84, label: "熟練" },
  { stage: 5, minLevel: 85, maxLevel: 100, label: "伝説" },
];
const characterImageStages = [1, 2, 3, 4, 5];

const hadExistingAppDataAtStartup = [STORAGE_KEY, QUESTS_KEY, REWARDS_KEY, APP_SETTINGS_KEY, NOTIFICATION_SETTINGS_KEY].some((key) => localStorage.getItem(key) !== null);
let progress = loadProgress();
let managedQuests = loadManagedQuests();
let specialMissions = loadSpecialMissions();
let specialMissionProgress = loadSpecialMissionProgress();
let rewards = loadRewards();
let rewardHistory = loadRewardHistory();
let unlockedAchievements = loadAchievements();
let weeklyReportHistory = loadWeeklyReportHistory();
let loginBonusSettings = loadLoginBonusSettings();
let dailyClearBonusSettings = loadDailyClearBonusSettings();
let bossState = loadBossState();
let allyJoinedDates = loadAllyJoinedDates();
let appSettings = loadAppSettings(progress.name);
let notificationSettings = loadNotificationSettings();
let appNotifications = loadAppNotifications();
let audioSettings = loadAudioSettings();
let currentAppDateKey = getDateKey();
progress = reconcileProgressFromHistory(progress);
syncProgressNameFromAppSettings();
if (reconcileDisabledSpecialMissionApprovals()) {
  saveProgress();
  saveSpecialMissionProgress();
}
let pendingSpecialMissionSettlements = reconcileSpecialMissionRewardClaims();
if (pendingSpecialMissionSettlements.length > 0) {
  saveProgress();
  saveSpecialMissionProgress();
}
let rewardToastTimer;
let clearToastTimer;
let levelUpTimer;
let evolutionTimer;
let xpChangeTimer;
let questCompleteTimer;
let specialMissionCompleteTimer;
let specialMissionEndSummaryTimer;
let loginBonusTimer;
let appReminderTimer;
let achievementToastTimer;
let toastQueueTimer;
let toastQueueActive = false;
const toastQueue = [];
const toastTimers = {};
const TOAST_DURATION = 1700;
const TOAST_QUEUE_GAP = 140;
const LEVEL_UP_SOUND_DELAY = 240;
const ACHIEVEMENT_SOUND_DELAY = 420;
let pendingCompleteQuestId = "";
let pendingCompleteSourceElement = null;
let pendingXpAnimationStart = null;
let currentCharacterSrc = "";
let currentTitleName = "";
let isParentUnlocked = false;
let isParentMode = false;
let editingQuestId = null;
let editingRewardId = null;
let editingSpecialMissionId = null;
let isQuestCreateOpen = false;
let isWorldMapOpen = false;
let isSpecialMissionOverviewOpen = false;
let isSpecialMissionHistoryOpen = false;
const openSpecialMissionChapterIds = new Set();
const specialMissionPageCountDrafts = new Map();
let activeQuestCategory = "daily_required";
let questSwipeStartX = 0;
let questSwipeStartY = 0;
let growthChartMode = "xp";
const openAdminSections = new Set();
let isSpecialApprovalQueueOpen = false;
const openGrowthCollections = new Set();
let previousDailyRequiredComplete = false;
let hasRenderedQuestCategoryProgress = false;
let onboardingIndex = 0;
let bgmEnabled = audioSettings.bgmEnabled;
let bgmAudio = null;
let bgmInteractionArmed = false;
let bgmStarted = false;
const unavailableBgmSources = new Set();
let sfxInteractionPrimed = false;
let sfxEnabled = audioSettings.sfxEnabled;
const sounds = {
  tab: new Audio("./assets/audio/sfx/sfx_tab.mp3"),
  gold: new Audio("./assets/audio/sfx/sfx_gold.mp3"),
  achievement: new Audio("./assets/audio/sfx/sfx_achievement.mp3"),
  levelUp: new Audio("./assets/audio/sfx/sfx_level_up.mp3"),
  questComplete: new Audio("./assets/audio/sfx/sfx_quest_complete.mp3"),
  rewardOpen: new Audio("./assets/audio/sfx/sfx_reward_open.mp3"),
};

function getDefaultProgressState() {
  return {
    ...defaultProgress,
    stats: { ...defaultProgress.stats },
    completedQuestIds: [],
    streak: { ...defaultProgress.streak },
    activityLog: [],
    recentStatHistory: [],
    titleHistory: [],
    unlockedCollectibleTitleIds: [],
    questCompletedWeekdays: [],
    visitedScreens: [],
  };
}

function loadProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return getDefaultProgressState();
    }

    const parsed = JSON.parse(stored);
    return {
      ...defaultProgress,
      ...parsed,
      completedQuestIds: Array.isArray(parsed.completedQuestIds) ? parsed.completedQuestIds : [],
      xp: Number.isFinite(parsed.xp) ? parsed.xp : defaultProgress.xp,
      gold: Number.isFinite(parsed.gold) ? parsed.gold : defaultProgress.gold,
      stats: normalizeStats(parsed.stats),
      streak: normalizeStreak(parsed.streak),
      activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog.map(normalizeActivityLogItem).filter(Boolean) : [],
      recentStatHistory: normalizeRecentStatHistory(parsed.recentStatHistory, parsed.activityLog),
      titleHistory: Array.isArray(parsed.titleHistory) ? parsed.titleHistory.map(normalizeTitleHistoryItem).filter(Boolean) : [],
      unlockedCollectibleTitleIds: normalizeStringList(parsed.unlockedCollectibleTitleIds),
      equippedCollectibleTitleId: typeof parsed.equippedCollectibleTitleId === "string" ? parsed.equippedCollectibleTitleId : "",
      rewardGoalId: typeof parsed.rewardGoalId === "string" ? parsed.rewardGoalId : "",
      lastLoginDate:
        typeof parsed.lastLoginDate === "string"
          ? parsed.lastLoginDate
          : typeof parsed.lastLoginBonusDate === "string"
            ? parsed.lastLoginBonusDate
            : "",
      lastLoginBonusDate: typeof parsed.lastLoginBonusDate === "string" ? parsed.lastLoginBonusDate : "",
      loginStreak: Number.isFinite(parsed.loginStreak) ? Math.max(0, Math.round(parsed.loginStreak)) : 0,
      totalLoginDays: Number.isFinite(parsed.totalLoginDays)
        ? Math.max(0, Math.round(parsed.totalLoginDays))
        : Math.max(parsed.loginStreak || 0, parsed.lastLoginBonusDate ? 1 : 0),
      totalGoldEarned: Number.isFinite(parsed.totalGoldEarned) ? Math.max(0, Math.round(parsed.totalGoldEarned)) : Math.max(0, parsed.gold || 0),
      totalQuestCompletions: Number.isFinite(parsed.totalQuestCompletions)
        ? Math.max(0, Math.round(parsed.totalQuestCompletions))
        : Math.max(
            Array.isArray(parsed.activityLog) ? parsed.activityLog.length : 0,
            Array.isArray(parsed.completedQuestIds) ? parsed.completedQuestIds.length : 0,
          ),
      totalDailyRequiredCompletions: Number.isFinite(parsed.totalDailyRequiredCompletions)
        ? Math.max(0, Math.round(parsed.totalDailyRequiredCompletions))
        : Math.max(
            Array.isArray(parsed.activityLog)
              ? parsed.activityLog.filter((item) => normalizeQuestCategory(item.category) === "daily_required").length
              : 0,
            Number.isFinite(parsed.totalQuestCompletions) ? Math.max(0, Math.round(parsed.totalQuestCompletions)) : 0,
          ),
      totalChallengeCompletions: Number.isFinite(parsed.totalChallengeCompletions)
        ? Math.max(0, Math.round(parsed.totalChallengeCompletions))
        : Array.isArray(parsed.activityLog)
          ? parsed.activityLog.filter((item) => normalizeQuestCategory(item.category) === "challenge").length
          : 0,
      questCompletedWeekdays: normalizeNumberList(parsed.questCompletedWeekdays, 0, 6),
      visitedScreens: normalizeStringList(parsed.visitedScreens),
    };
  } catch {
    return getDefaultProgressState();
  }
}

function normalizeStringList(rawList) {
  return Array.isArray(rawList) ? [...new Set(rawList.map(String).filter(Boolean))] : [];
}

function normalizeQuestCategory(category) {
  return ["daily_required", "challenge"].includes(category) ? category : "daily_required";
}

function normalizeNumberList(rawList, min, max) {
  if (!Array.isArray(rawList)) {
    return [];
  }
  return [...new Set(rawList.map(Number))]
    .filter((value) => Number.isInteger(value) && value >= min && value <= max)
    .sort((a, b) => a - b);
}

function normalizeStats(rawStats = {}) {
  return {
    STR: Number.isFinite(rawStats.STR) ? Math.max(0, Math.round(rawStats.STR)) : 0,
    INT: Number.isFinite(rawStats.INT) ? Math.max(0, Math.round(rawStats.INT)) : 0,
    END: Number.isFinite(rawStats.END) ? Math.max(0, Math.round(rawStats.END)) : 0,
    DEX: Number.isFinite(rawStats.DEX) ? Math.max(0, Math.round(rawStats.DEX)) : 0,
  };
}

function normalizeRecentStatHistory(rawHistory, fallbackActivityLog = []) {
  const historySource = Array.isArray(rawHistory)
    ? rawHistory
    : Array.isArray(fallbackActivityLog)
      ? fallbackActivityLog.map((item) => item?.stat)
      : [];

  return historySource
    .map((stat) => String(stat || "").toUpperCase())
    .filter((stat) => STAT_KEYS.includes(stat))
    .slice(0, RECENT_STAT_HISTORY_LIMIT);
}

function removeRecentStatHistoryItem(history, stat) {
  const normalizedHistory = normalizeRecentStatHistory(history);
  const targetStat = STAT_KEYS.includes(stat) ? stat : "";
  const removeIndex = normalizedHistory.findIndex((item) => item === targetStat);

  if (removeIndex < 0) {
    return normalizedHistory;
  }

  return normalizedHistory.filter((_, index) => index !== removeIndex);
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function normalizeNonNegativeNumber(value, fallback = 0) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? Math.max(0, Math.round(numberValue)) : fallback;
}

function normalizeBooleanFlag(value, fallback = false) {
  if (typeof value === "boolean") {
    return value;
  }
  if (typeof value === "number") {
    return value !== 0;
  }
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (["true", "1", "on", "yes"].includes(normalized)) {
      return true;
    }
    if (["false", "0", "off", "no", ""].includes(normalized)) {
      return false;
    }
  }
  return fallback;
}

function normalizeLoginBonusSettings(rawSettings = {}) {
  return {
    ...DEFAULT_LOGIN_BONUS_SETTINGS,
    dailyEnabled: typeof rawSettings.dailyEnabled === "boolean" ? rawSettings.dailyEnabled : DEFAULT_LOGIN_BONUS_SETTINGS.dailyEnabled,
    dailyXp: normalizeNonNegativeNumber(rawSettings.dailyXp, DEFAULT_LOGIN_BONUS_SETTINGS.dailyXp),
    dailyGold: normalizeNonNegativeNumber(rawSettings.dailyGold, DEFAULT_LOGIN_BONUS_SETTINGS.dailyGold),
    streakEnabled: typeof rawSettings.streakEnabled === "boolean" ? rawSettings.streakEnabled : DEFAULT_LOGIN_BONUS_SETTINGS.streakEnabled,
    streakIntervalDays: Math.max(
      1,
      normalizeNonNegativeNumber(rawSettings.streakIntervalDays, DEFAULT_LOGIN_BONUS_SETTINGS.streakIntervalDays),
    ),
    streakXp: normalizeNonNegativeNumber(rawSettings.streakXp, DEFAULT_LOGIN_BONUS_SETTINGS.streakXp),
    streakGold: normalizeNonNegativeNumber(rawSettings.streakGold, DEFAULT_LOGIN_BONUS_SETTINGS.streakGold),
  };
}

function loadLoginBonusSettings() {
  try {
    const stored = localStorage.getItem(LOGIN_BONUS_SETTINGS_KEY);
    return normalizeLoginBonusSettings(stored ? JSON.parse(stored) : {});
  } catch {
    return normalizeLoginBonusSettings();
  }
}

function saveLoginBonusSettings() {
  localStorage.setItem(LOGIN_BONUS_SETTINGS_KEY, JSON.stringify(loginBonusSettings));
}

function normalizeDailyClearBonusSettings(rawSettings = {}) {
  return {
    ...DEFAULT_DAILY_CLEAR_BONUS_SETTINGS,
    enabled: typeof rawSettings.enabled === "boolean" ? rawSettings.enabled : DEFAULT_DAILY_CLEAR_BONUS_SETTINGS.enabled,
    xp: normalizeNonNegativeNumber(rawSettings.xp, DEFAULT_DAILY_CLEAR_BONUS_SETTINGS.xp),
    gold: normalizeNonNegativeNumber(rawSettings.gold, DEFAULT_DAILY_CLEAR_BONUS_SETTINGS.gold),
  };
}

function loadDailyClearBonusSettings() {
  try {
    const stored = localStorage.getItem(DAILY_CLEAR_BONUS_SETTINGS_KEY);
    return normalizeDailyClearBonusSettings(stored ? JSON.parse(stored) : {});
  } catch {
    return normalizeDailyClearBonusSettings();
  }
}

function saveDailyClearBonusSettings() {
  localStorage.setItem(DAILY_CLEAR_BONUS_SETTINGS_KEY, JSON.stringify(dailyClearBonusSettings));
}

function normalizeAppSettings(rawSettings = {}, fallbackChildName = DEFAULT_APP_SETTINGS.childName) {
  const childName = String(rawSettings.childName || fallbackChildName || DEFAULT_APP_SETTINGS.childName).trim() || DEFAULT_APP_SETTINGS.childName;
  const derivedAppName = childName === DEFAULT_APP_SETTINGS.childName ? DEFAULT_APP_SETTINGS.appDisplayName : `${childName}クエスト`;
  const appDisplayName = String(rawSettings.appDisplayName || derivedAppName).trim() || DEFAULT_APP_SETTINGS.appDisplayName;

  return {
    childName,
    appDisplayName,
    furiganaEnabled: typeof rawSettings.furiganaEnabled === "boolean" ? rawSettings.furiganaEnabled : DEFAULT_APP_SETTINGS.furiganaEnabled,
  };
}

function loadAppSettings(fallbackChildName = DEFAULT_APP_SETTINGS.childName) {
  try {
    const stored = localStorage.getItem(APP_SETTINGS_KEY);
    return normalizeAppSettings(stored ? JSON.parse(stored) : {}, fallbackChildName);
  } catch {
    return normalizeAppSettings({}, fallbackChildName);
  }
}

function saveAppSettings() {
  localStorage.setItem(APP_SETTINGS_KEY, JSON.stringify(appSettings));
}

function getChildName() {
  return appSettings.childName || progress.name || DEFAULT_APP_SETTINGS.childName;
}

function getAppDisplayName() {
  return appSettings.appDisplayName || DEFAULT_APP_SETTINGS.appDisplayName;
}

function syncProgressNameFromAppSettings() {
  const childName = getChildName();
  if (progress.name === childName) {
    return;
  }

  progress = {
    ...progress,
    name: childName,
  };
  saveProgress();
}

function applyAppDisplayName() {
  const appName = getAppDisplayName();
  setText("[data-app-name]", appName);
  setText("[data-app-version]", APP_VERSION_LABEL);
  document.title = appName;
  document.querySelector("meta[name='apple-mobile-web-app-title']")?.setAttribute("content", appName);
  document.querySelector("meta[name='application-name']")?.setAttribute("content", appName);
}

function renderVersionNotesModal() {
  const title = document.querySelector("[data-version-notes-title]");
  const list = document.querySelector("[data-version-notes-list]");
  if (title) {
    title.innerHTML = `
      <span class="version-notes-title-version">${escapeHtml(APP_VERSION_LABEL)}</span><br>
      <span class="version-notes-title-label">更新内容</span>
    `;
  }
  if (list) {
    list.innerHTML = VERSION_NOTES.map((note) => `<li>${escapeHtml(note)}</li>`).join("");
  }
}

function showVersionNotesModal({ markSeen = true } = {}) {
  const modal = document.querySelector("[data-version-notes-modal]");
  if (!modal) {
    return;
  }
  renderVersionNotesModal();
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("is-visible"));
  if (markSeen) {
    localStorage.setItem(VERSION_NOTES_SEEN_KEY, APP_VERSION);
  }
}

function closeVersionNotesModal() {
  const modal = document.querySelector("[data-version-notes-modal]");
  if (!modal) {
    return;
  }
  modal.classList.remove("is-visible");
  window.setTimeout(() => {
    modal.hidden = true;
  }, 180);
}

function showVersionNotesIfNeeded() {
  if (localStorage.getItem(VERSION_NOTES_SEEN_KEY) === APP_VERSION) {
    return;
  }
  showVersionNotesModal({ markSeen: true });
}

function isValidEmailAddress(value) {
  const email = String(value || "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeNotificationSettings(rawSettings = {}) {
  const notificationEmail = String(rawSettings.notificationEmail || "").trim();
  const dailyReminderTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(String(rawSettings.dailyReminderTime || ""))
    ? String(rawSettings.dailyReminderTime)
    : DEFAULT_NOTIFICATION_SETTINGS.dailyReminderTime;
  return {
    ...DEFAULT_NOTIFICATION_SETTINGS,
    notificationEmail,
    rewardEnabled: typeof rawSettings.rewardEnabled === "boolean" ? rawSettings.rewardEnabled : DEFAULT_NOTIFICATION_SETTINGS.rewardEnabled,
    weeklyEnabled: typeof rawSettings.weeklyEnabled === "boolean" ? rawSettings.weeklyEnabled : DEFAULT_NOTIFICATION_SETTINGS.weeklyEnabled,
    approvalDeviceEnabled:
      typeof rawSettings.approvalDeviceEnabled === "boolean"
        ? rawSettings.approvalDeviceEnabled
        : DEFAULT_NOTIFICATION_SETTINGS.approvalDeviceEnabled,
    dailyReminderEnabled:
      typeof rawSettings.dailyReminderEnabled === "boolean"
        ? rawSettings.dailyReminderEnabled
        : DEFAULT_NOTIFICATION_SETTINGS.dailyReminderEnabled,
    dailyReminderTime,
  };
}

function loadNotificationSettings() {
  try {
    const stored = localStorage.getItem(NOTIFICATION_SETTINGS_KEY);
    return normalizeNotificationSettings(stored ? JSON.parse(stored) : {});
  } catch {
    return normalizeNotificationSettings();
  }
}

function saveNotificationSettings() {
  localStorage.setItem(NOTIFICATION_SETTINGS_KEY, JSON.stringify(notificationSettings));
}

function getNotificationEmail() {
  return normalizeNotificationSettings(notificationSettings).notificationEmail;
}

function normalizeAppNotification(rawItem = {}) {
  const createdAt = String(rawItem.createdAt || "");
  const title = String(rawItem.title || "").trim();
  if (!createdAt || !title) {
    return null;
  }
  return {
    id: String(rawItem.id || `notice-${createdAt}`),
    sourceId: String(rawItem.sourceId || ""),
    type: String(rawItem.type || "info"),
    title,
    message: String(rawItem.message || "").trim(),
    createdAt,
    readAt: String(rawItem.readAt || ""),
    action: String(rawItem.action || ""),
  };
}

function loadAppNotifications() {
  try {
    const stored = localStorage.getItem(APP_NOTIFICATIONS_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed.map(normalizeAppNotification).filter(Boolean).slice(0, 50) : [];
  } catch {
    return [];
  }
}

function saveAppNotifications() {
  appNotifications = appNotifications.map(normalizeAppNotification).filter(Boolean).slice(0, 50);
  localStorage.setItem(APP_NOTIFICATIONS_KEY, JSON.stringify(appNotifications));
}

function getUnreadAppNotificationCount() {
  return appNotifications.filter((item) => !item.readAt).length;
}

function formatAppNotificationTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  const parts = getJapanDateTimeParts(date);
  return `${Number(parts.month)}/${Number(parts.day)} ${parts.hour}:${parts.minute}`;
}

function isIosDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function isStandaloneApp() {
  return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

async function loadFirebaseVapidKey() {
  if (firebaseVapidKey) {
    return firebaseVapidKey;
  }
  const configuredKey = String(window.SORA_FIREBASE_VAPID_KEY || "").trim();
  if (configuredKey) {
    firebaseVapidKey = configuredKey;
    return firebaseVapidKey;
  }
  try {
    const response = await fetch("/api/push-config", { cache: "no-store" });
    if (!response.ok) {
      return "";
    }
    const data = await response.json();
    firebaseVapidKey = String(data.vapidKey || "").trim();
    return firebaseVapidKey;
  } catch {
    return "";
  }
}

function handleForegroundPushMessage(payload = {}) {
  const notification = payload.notification || {};
  const data = payload.data || {};
  addAppNotification({
    sourceId: String(data.sourceId || payload.messageId || `push:${Date.now()}`),
    type: String(data.type || "daily"),
    title: String(notification.title || data.title || "そらクエストからのお知らせ"),
    message: String(notification.body || data.body || ""),
    action: String(data.action || "daily-quests"),
  });
}

async function initializeFirebaseMessagingForUser() {
  if (!currentFirebaseUser || !firebaseApp || !firebaseModules || !("Notification" in window)) {
    firebaseMessagingRegistrationState = "login";
    renderNotificationCenter();
    return false;
  }
  if (Notification.permission !== "granted") {
    firebaseMessagingRegistrationState = "permission";
    renderNotificationCenter();
    return false;
  }

  try {
    const supported = await firebaseModules.isMessagingSupported();
    if (!supported) {
      firebaseMessagingRegistrationState = "unsupported";
      renderNotificationCenter();
      return false;
    }
    const vapidKey = await loadFirebaseVapidKey();
    if (!vapidKey) {
      firebaseMessagingRegistrationState = "config";
      renderNotificationCenter();
      return false;
    }

    firebaseMessagingRegistrationState = "registering";
    renderNotificationCenter();
    const serviceWorkerRegistration = await navigator.serviceWorker.ready;
    firebaseMessaging ||= firebaseModules.getMessaging(firebaseApp);
    const token = await firebaseModules.getToken(firebaseMessaging, {
      vapidKey,
      serviceWorkerRegistration,
    });
    if (!token) {
      firebaseMessagingRegistrationState = "error";
      renderNotificationCenter();
      return false;
    }
    const ref = getUserDataRef(currentFirebaseUser);
    await firebaseModules.setDoc(ref, {
      uid: currentFirebaseUser.uid,
      pushTokens: firebaseModules.arrayUnion(token),
      pushTokenUpdatedAt: firebaseModules.serverTimestamp(),
      pushReminder: buildCloudDailyReminderState(),
    }, { merge: true });
    if (!firebaseForegroundMessageUnsubscribe) {
      firebaseForegroundMessageUnsubscribe = firebaseModules.onMessage(firebaseMessaging, handleForegroundPushMessage);
    }
    firebaseMessagingRegistrationState = "ready";
    renderNotificationCenter();
    return true;
  } catch (error) {
    firebaseMessagingRegistrationState = "error";
    renderNotificationCenter();
    throw error;
  }
}

function getDeviceNotificationStatus() {
  if (isIosDevice() && !isStandaloneApp()) {
    return { key: "install", label: "ホーム画面への追加が必要です" };
  }
  if (!("Notification" in window) || !("serviceWorker" in navigator)) {
    return { key: "unsupported", label: "この端末では利用できません" };
  }
  if (Notification.permission === "granted") {
    if (!currentFirebaseUser || firebaseMessagingRegistrationState === "login") {
      return { key: "granted", label: "バックグラウンド通知にはログインが必要です" };
    }
    if (firebaseMessagingRegistrationState === "ready") {
      return { key: "granted", label: "バックグラウンド通知 ON" };
    }
    if (firebaseMessagingRegistrationState === "config") {
      return { key: "granted", label: "端末通知 ON（配信設定待ち）" };
    }
    if (firebaseMessagingRegistrationState === "error") {
      return { key: "granted", label: "端末通知 ON（再設定が必要）" };
    }
    if (firebaseMessagingRegistrationState === "registering") {
      return { key: "granted", label: "バックグラウンド通知を準備中" };
    }
    if (firebaseMessagingRegistrationState === "unsupported") {
      return { key: "unsupported", label: "この端末ではバックグラウンド通知を利用できません" };
    }
    return { key: "granted", label: "端末通知 ON" };
  }
  if (Notification.permission === "denied") {
    return { key: "denied", label: "端末設定で通知がOFFです" };
  }
  return { key: "default", label: "端末通知は未許可です" };
}

function getDeviceNotificationHint(status) {
  if (status.key === "install") return "Safariの共有メニューからホーム画面に追加し、追加したアイコンから開いてください。";
  if (status.key === "denied") return "端末またはブラウザの設定で、そらクエストの通知を許可してください。";
  if (status.key === "unsupported") return "通知に対応した端末・ブラウザから開いてください。";
  if (status.key !== "granted") return "この端末でお知らせを受け取るには、通知を許可してください。";
  if (!currentFirebaseUser) return "ログイン後、もう一度テスト通知を押してください。";
  if (firebaseMessagingRegistrationState === "config") return "配信の準備が整うまでお待ちください。端末での通知表示はテストできます。";
  if (firebaseMessagingRegistrationState === "error") return "通信状態を確認し、もう一度テスト通知を押してください。";
  return "未完了クエストの通知は通知設定でONにできます。アプリを閉じているときは毎日18時台に届きます。";
}

async function showDeviceNotification(title, message, options = {}) {
  const settings = normalizeNotificationSettings(notificationSettings);
  const notificationKind = String(options.kind || "approval");
  const kindEnabled = notificationKind === "daily"
    ? settings.dailyReminderEnabled
    : notificationKind === "test"
      ? true
      : settings.approvalDeviceEnabled;
  if (!kindEnabled || !("Notification" in window) || Notification.permission !== "granted") {
    return false;
  }
  try {
    const registration = await navigator.serviceWorker.ready;
    await registration.showNotification(title, {
      body: message,
      icon: "./assets/icons/pwa-icon-192.png",
      badge: "./assets/icons/pwa-icon-192.png",
      tag: String(options.tag || "sora-quest-notice"),
      data: { openNotifications: true },
    });
    return true;
  } catch (error) {
    console.warn("端末通知を表示できませんでした", error);
    return false;
  }
}

function addAppNotification({ sourceId = "", type = "info", title, message = "", action = "", notifyDevice = false, deviceKind = "approval" } = {}) {
  if (!title || (sourceId && appNotifications.some((item) => item.sourceId === sourceId))) {
    return null;
  }
  const createdAt = new Date().toISOString();
  const item = normalizeAppNotification({
    id: globalThis.crypto?.randomUUID?.() || `notice-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sourceId,
    type,
    title,
    message,
    createdAt,
    action,
  });
  if (!item) {
    return null;
  }
  appNotifications = [item, ...appNotifications].slice(0, 50);
  saveAppNotifications();
  renderNotificationCenter();
  if (notifyDevice) {
    showDeviceNotification(title, message, { tag: sourceId || item.id, kind: deviceKind });
  }
  return item;
}

function markAppNotificationRead(notificationId) {
  const readAt = new Date().toISOString();
  appNotifications = appNotifications.map((item) => item.id === notificationId && !item.readAt ? { ...item, readAt } : item);
  saveAppNotifications();
  renderNotificationCenter();
}

function markAllAppNotificationsRead() {
  const readAt = new Date().toISOString();
  appNotifications = appNotifications.map((item) => item.readAt ? item : { ...item, readAt });
  saveAppNotifications();
  renderNotificationCenter();
}

function markApprovalNotificationsRead(missionId, questId) {
  const sourcePrefix = `approval:${missionId}:${questId}:`;
  const readAt = new Date().toISOString();
  let changed = false;
  appNotifications = appNotifications.map((item) => {
    if (!item.readAt && item.sourceId.startsWith(sourcePrefix)) {
      changed = true;
      return { ...item, readAt };
    }
    return item;
  });
  if (changed) {
    saveAppNotifications();
  }
}

function renderNotificationCenter() {
  const modal = document.querySelector("[data-notification-center]");
  const trigger = document.querySelector("[data-notification-center-open]");
  const badge = document.querySelector("[data-notification-unread-count]");
  const list = document.querySelector("[data-notification-list]");
  const empty = document.querySelector("[data-notification-empty]");
  const status = document.querySelector("[data-device-notification-status]");
  const permissionButton = document.querySelector("[data-request-device-notifications]");
  const unreadCount = getUnreadAppNotificationCount();

  if (trigger) {
    trigger.setAttribute("aria-expanded", String(Boolean(modal && !modal.hidden)));
    trigger.setAttribute("aria-label", unreadCount > 0 ? `通知 ${unreadCount}件の未読` : "通知");
  }
  if (badge) {
    badge.hidden = unreadCount === 0;
    badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
  }
  if (list) {
    list.innerHTML = appNotifications.map((item) => `
      <button class="notification-center-item${item.readAt ? "" : " is-unread"}" type="button" data-open-app-notification="${escapeHtml(item.id)}">
        <span class="notification-center-item-mark" aria-hidden="true"></span>
        <span>
          <strong>${escapeHtml(item.title)}</strong>
          ${item.message ? `<small>${escapeHtml(item.message)}</small>` : ""}
          <time datetime="${escapeHtml(item.createdAt)}">${escapeHtml(formatAppNotificationTime(item.createdAt))}</time>
        </span>
      </button>
    `).join("");
  }
  if (empty) {
    empty.hidden = appNotifications.length > 0;
  }
  const deviceStatus = getDeviceNotificationStatus();
  if (status) {
    status.textContent = deviceStatus.label;
    status.dataset.status = deviceStatus.key;
  }
  if (permissionButton) {
    permissionButton.hidden = deviceStatus.key === "unsupported";
    permissionButton.disabled = deviceNotificationRequestPending || deviceStatus.key === "denied" || deviceStatus.key === "install";
    permissionButton.textContent = deviceNotificationRequestPending ? "確認中…" : deviceStatus.key === "granted" ? "テスト通知" : deviceStatus.key === "install" ? "ホーム画面に追加してください" : "端末通知を許可";
  }
  setText("[data-device-notification-hint]", getDeviceNotificationHint(deviceStatus));
  setText("[data-device-notification-admin-status]", deviceStatus.label);
}

function openNotificationCenter() {
  const modal = document.querySelector("[data-notification-center]");
  if (!modal) return;
  modal.hidden = false;
  modal.classList.remove("is-visible");
  void modal.offsetWidth;
  modal.classList.add("is-visible");
  renderNotificationCenter();
}

function closeNotificationCenter() {
  const modal = document.querySelector("[data-notification-center]");
  if (!modal) return;
  modal.classList.remove("is-visible");
  window.setTimeout(() => {
    modal.hidden = true;
    renderNotificationCenter();
  }, 180);
}

async function requestDeviceNotificationPermission() {
  if (deviceNotificationRequestPending) return;
  const status = getDeviceNotificationStatus();
  if (status.key === "install") {
    showToast("共有メニューからホーム画面に追加してください");
    return;
  }
  if (!("Notification" in window)) {
    showToast("この端末では通知を利用できません");
    return;
  }
  deviceNotificationRequestPending = true;
  renderNotificationCenter();
  try {
    const permission = Notification.permission === "granted"
      ? "granted" : await Notification.requestPermission();
    if (permission !== "granted") {
      showToast("通知は端末の設定からいつでも変更できます");
      return;
    }
    const registered = await initializeFirebaseMessagingForUser().catch((error) => {
      console.warn("バックグラウンド通知を登録できませんでした", error);
      return false;
    });
    const displayed = await showDeviceNotification("そらクエストのテスト通知", "この端末での通知表示を確認してください。", { tag: "sora-quest-test", kind: "test" });
    showToast(!displayed
      ? "通知を表示できませんでした。端末の通知設定を確認してください"
      : registered
        ? "テスト通知を表示しました。バックグラウンド通知の登録も完了しました"
        : "テスト通知を表示しました。バックグラウンド通知の準備状況を確認してください");
  } catch (error) {
    console.warn("通知を確認できませんでした", error);
    showToast("通知を確認できませんでした。もう一度お試しください");
  } finally {
    deviceNotificationRequestPending = false;
    renderNotificationCenter();
  }
}

function normalizeAudioSettings(rawSettings = {}) {
  const fallbackBgm = localStorage.getItem(BGM_ENABLED_KEY);
  const fallbackSfx = localStorage.getItem(SFX_ENABLED_KEY);
  return {
    ...DEFAULT_AUDIO_SETTINGS,
    bgmEnabled:
      typeof rawSettings.bgmEnabled === "boolean"
        ? rawSettings.bgmEnabled
        : fallbackBgm === null
          ? DEFAULT_AUDIO_SETTINGS.bgmEnabled
          : fallbackBgm !== "false",
    sfxEnabled:
      typeof rawSettings.sfxEnabled === "boolean"
        ? rawSettings.sfxEnabled
        : fallbackSfx === null
          ? DEFAULT_AUDIO_SETTINGS.sfxEnabled
          : fallbackSfx !== "false",
    volume: Math.min(100, Math.max(0, normalizeNonNegativeNumber(rawSettings.volume, DEFAULT_AUDIO_SETTINGS.volume))),
  };
}

function loadAudioSettings() {
  try {
    const stored = localStorage.getItem(AUDIO_SETTINGS_KEY);
    return normalizeAudioSettings(stored ? JSON.parse(stored) : {});
  } catch {
    return normalizeAudioSettings();
  }
}

function saveAudioSettings() {
  audioSettings = normalizeAudioSettings(audioSettings);
  localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(audioSettings));
  localStorage.setItem(BGM_ENABLED_KEY, JSON.stringify(audioSettings.bgmEnabled));
  localStorage.setItem(SFX_ENABLED_KEY, JSON.stringify(audioSettings.sfxEnabled));
}

function getAudioVolume() {
  return normalizeAudioSettings(audioSettings).volume / 100;
}

function getBossInfo(defeatedCount = 0) {
  const safeCount = Math.max(0, Math.floor(Number(defeatedCount) || 0));
  const baseBoss = BOSS_DEFINITIONS[safeCount % BOSS_DEFINITIONS.length] || BOSS_DEFINITIONS[0];
  const round = Math.floor(safeCount / BOSS_DEFINITIONS.length) + 1;

  return {
    ...baseBoss,
    round,
    level: safeCount + 1,
    maxHp: baseBoss.maxHp * round,
    rewardXp: baseBoss.rewardXp * round,
    rewardGold: baseBoss.rewardGold * round,
    isPoweredUp: round > 1,
    image: baseBoss.image || `./assets/bosses/${baseBoss.id}.png`,
  };
}

function getBossDisplayName(boss) {
  if (!boss) {
    return "";
  }
  return boss.isPoweredUp ? `強化版 ${boss.name}` : boss.name;
}

function normalizeBossState(rawState = {}) {
  const defeatedCount = Math.max(0, Math.floor(Number(rawState.defeatedCount) || 0));
  const boss = getBossInfo(defeatedCount);
  const rawHp = Number(rawState.currentHp);
  const boundedHp = Number.isFinite(rawHp)
    ? Math.max(0, Math.min(boss.maxHp, Math.round(rawHp)))
    : boss.maxHp;

  return {
    defeatedCount,
    currentHp: boundedHp > 0 ? boundedHp : boss.maxHp,
    lastDamage: normalizeNonNegativeNumber(rawState.lastDamage, 0),
  };
}

function loadBossState() {
  try {
    const stored = localStorage.getItem(BOSS_STATE_KEY);
    return normalizeBossState(stored ? JSON.parse(stored) : {});
  } catch {
    return normalizeBossState();
  }
}

function saveBossState() {
  localStorage.setItem(BOSS_STATE_KEY, JSON.stringify(bossState));
}

function normalizeAllyJoinedDates(rawDates = {}) {
  if (!rawDates || typeof rawDates !== "object" || Array.isArray(rawDates)) {
    return {};
  }

  return Object.entries(rawDates).reduce((dates, [allyId, joinedDate]) => {
    const safeId = String(allyId || "").trim();
    const safeDate = String(joinedDate || "").trim();
    if (safeId && safeDate) {
      dates[safeId] = safeDate;
    }
    return dates;
  }, {});
}

function loadAllyJoinedDates() {
  try {
    const stored = localStorage.getItem(ALLY_JOINED_DATES_KEY);
    return normalizeAllyJoinedDates(stored ? JSON.parse(stored) : {});
  } catch {
    return {};
  }
}

function saveAllyJoinedDates() {
  localStorage.setItem(ALLY_JOINED_DATES_KEY, JSON.stringify(allyJoinedDates));
}

function recordAllyJoinedDate(allyId, joinedAt = new Date()) {
  const safeId = String(allyId || "").trim();
  if (!safeId || allyJoinedDates[safeId]) {
    return false;
  }

  allyJoinedDates = {
    ...allyJoinedDates,
    [safeId]: getDateKey(joinedAt),
  };
  saveAllyJoinedDates();
  return true;
}

function formatAllyJoinedDate(joinedDate) {
  const safeDate = String(joinedDate || "").trim();
  return safeDate ? safeDate.replace(/-/g, "/") : "以前に仲間になりました";
}

function loadAchievements() {
  try {
    const stored = localStorage.getItem(ACHIEVEMENTS_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return normalizeStringList(parsed);
  } catch {
    return [];
  }
}

function saveAchievements() {
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(unlockedAchievements));
}

function loadParentNotes() {
  try {
    const stored = localStorage.getItem(PARENT_NOTES_KEY);
    const parsed = stored ? JSON.parse(stored) : {};
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return Object.fromEntries(
      Object.entries(parsed)
        .map(([dateKey, note]) => [dateKey, String(note || "").trim()])
        .filter(([dateKey, note]) => dateKey && note),
    );
  } catch {
    return {};
  }
}

function saveParentNote(dateKey, note) {
  const notes = loadParentNotes();
  const normalizedNote = String(note || "").trim();
  if (normalizedNote) {
    notes[dateKey] = normalizedNote;
  } else {
    delete notes[dateKey];
  }
  localStorage.setItem(PARENT_NOTES_KEY, JSON.stringify(notes));
}

function getParentNote(dateKey = getDateKey()) {
  return loadParentNotes()[dateKey] || "";
}

function isSummerSpecialMission(mission) {
  if (!mission) {
    return false;
  }
  return mission.theme === "summer" ||
    mission.themePreset === "summer" ||
    mission.themePreset === "sunflower" ||
    mission.templateId === "summer-homework-campaign";
}

function isWinterCampaignActive() {
  return getActiveSpecialMissions().some((mission) => mission.theme === "winter");
}

function getCurrentBgmSrc() {
  if (isWinterCampaignActive()) {
    return unavailableBgmSources.has(WINTER_BGM_SRC) ? BGM_SRC : WINTER_BGM_SRC;
  }
  const hasActiveSummerMission = getActiveSpecialMissions().some(isSummerSpecialMission);
  if (hasActiveSummerMission && !unavailableBgmSources.has(SUMMER_BGM_SRC)) {
    return SUMMER_BGM_SRC;
  }
  return BGM_SRC;
}

function handleBgmLoadError() {
  if (!bgmAudio) {
    return;
  }
  const failedSrc = bgmAudio.getAttribute("src") || BGM_SRC;
  console.warn("BGM音源を読み込めませんでした", failedSrc);
  unavailableBgmSources.add(failedSrc);
  if (failedSrc !== BGM_SRC) {
    const shouldResume = bgmEnabled && !document.hidden;
    bgmAudio.pause();
    bgmAudio.src = BGM_SRC;
    bgmAudio.load();
    bgmStarted = false;
    if (shouldResume) {
      playBgm();
    }
  }
}

function getBgmAudio() {
  const desiredSrc = getCurrentBgmSrc();
  if (!bgmAudio) {
    bgmAudio = new Audio(desiredSrc);
    bgmAudio.loop = true;
    bgmAudio.volume = getAudioVolume();
    bgmAudio.preload = "auto";
    bgmAudio.addEventListener("error", handleBgmLoadError);
  }
  return bgmAudio;
}

function syncBgmTrack(resumePlayback = true) {
  const audio = getBgmAudio();
  const desiredSrc = getCurrentBgmSrc();
  if (audio.getAttribute("src") === desiredSrc) {
    return;
  }
  const shouldResume = bgmStarted && bgmEnabled && !document.hidden;
  audio.pause();
  audio.src = desiredSrc;
  audio.load();
  bgmStarted = false;
  if (shouldResume && resumePlayback) {
    playBgm();
  }
}

function preloadAudioAssets() {
  try {
    getBgmAudio().load();
  } catch (error) {
    console.warn("BGMの事前読み込みに失敗しました", error);
  }

  Object.values(sounds).forEach((sound) => {
    try {
      sound.load();
    } catch (error) {
      console.warn("効果音の事前読み込みに失敗しました", error);
    }
  });
}

function primeSfxOnInteraction() {
  if (sfxInteractionPrimed || !sfxEnabled) {
    return;
  }

  const sound = sounds.tab;
  if (!sound) {
    return;
  }

  sfxInteractionPrimed = true;
  const originalVolume = sound.volume;
  try {
    sound.volume = 0;
    sound.currentTime = 0;
    const playPromise = sound.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          sound.pause();
          sound.currentTime = 0;
          sound.volume = originalVolume;
        })
        .catch(() => {
          sound.volume = originalVolume;
        });
    } else {
      sound.pause();
      sound.currentTime = 0;
      sound.volume = originalVolume;
    }
  } catch {
    sound.volume = originalVolume;
  }
}

function playBgm() {
  if (!bgmEnabled) {
    return Promise.resolve(false);
  }
  syncBgmTrack(false);
  const audio = getBgmAudio();
  audio.volume = getAudioVolume();
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    return playPromise
      .then(() => {
        bgmStarted = true;
        return true;
      })
      .catch((error) => {
        bgmStarted = false;
        console.warn("BGM再生を開始できませんでした", error);
        return false;
      });
  }
  bgmStarted = true;
  return Promise.resolve(true);
}

function pauseBgm() {
  if (bgmAudio) {
    bgmAudio.pause();
  }
  bgmStarted = false;
}

function pauseBgmForInactiveApp() {
  pauseBgm();
  if (bgmEnabled && !document.hidden) {
    armBgmStartOnInteraction();
  }
}

function handleAudioLifecycleChange() {
  if (document.hidden) {
    pauseBgm();
    return;
  }

  if (bgmEnabled) {
    armBgmStartOnInteraction();
  }
  checkDailyQuestReminder();
}

function armBgmStartOnInteraction() {
  if (bgmInteractionArmed || bgmStarted || !bgmEnabled) {
    return;
  }
  bgmInteractionArmed = true;
  const start = (event) => {
    if (bgmStarted) {
      return;
    }
    removeBgmInteractionListeners(start);
    primeSfxOnInteraction();
    playBgm().then((started) => {
      bgmInteractionArmed = false;
      if (!started && bgmEnabled) {
        armBgmStartOnInteraction();
      }
    });
  };
  addBgmInteractionListeners(start);
}

function addBgmInteractionListeners(handler) {
  document.addEventListener("pointerdown", handler, { capture: true, passive: true });
  document.addEventListener("touchstart", handler, { capture: true, passive: true });
  document.addEventListener("click", handler, { capture: true });
  document.addEventListener("keydown", handler, { capture: true });
}

function removeBgmInteractionListeners(handler) {
  document.removeEventListener("pointerdown", handler, { capture: true });
  document.removeEventListener("touchstart", handler, { capture: true });
  document.removeEventListener("click", handler, { capture: true });
  document.removeEventListener("keydown", handler, { capture: true });
}

function setBgmEnabled(enabled) {
  audioSettings = normalizeAudioSettings({ ...audioSettings, bgmEnabled: enabled });
  saveAudioSettings();
  bgmEnabled = audioSettings.bgmEnabled;
  if (bgmEnabled) {
    bgmStarted = false;
    armBgmStartOnInteraction();
    playBgm();
  } else {
    pauseBgm();
  }
}

function initializeBgm() {
  audioSettings = normalizeAudioSettings(audioSettings);
  saveAudioSettings();
  bgmEnabled = audioSettings.bgmEnabled;
  sfxEnabled = audioSettings.sfxEnabled;
  preloadAudioAssets();
  armBgmStartOnInteraction();
  playBgm();
}

Object.entries(sounds).forEach(([name, sound]) => {
  sound.preload = "auto";
  sound.volume = getAudioVolume();
  sound.addEventListener("error", () => {
    console.warn(`効果音を読み込めませんでした: ${name}`);
  });
  try {
    sound.load();
  } catch {
    // Audio preload can fail silently on some mobile browsers.
  }
});

function playSound(name) {
  if (!sfxEnabled) {
    return;
  }
  const sound = sounds[name];
  if (!sound) {
    return;
  }
  try {
    sound.currentTime = 0;
    sound.volume = getAudioVolume();
    const playPromise = sound.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  } catch (error) {
    console.warn(`効果音を再生できませんでした: ${name}`, error);
  }
}

function setSfxEnabled(enabled) {
  audioSettings = normalizeAudioSettings({ ...audioSettings, sfxEnabled: enabled });
  saveAudioSettings();
  sfxEnabled = audioSettings.sfxEnabled;
}

function setAudioVolume(volume) {
  audioSettings = normalizeAudioSettings({ ...audioSettings, volume });
  saveAudioSettings();
  if (bgmAudio) {
    bgmAudio.volume = getAudioVolume();
  }
  Object.values(sounds).forEach((sound) => {
    sound.volume = getAudioVolume();
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  const register = () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.warn("Service Workerを登録できませんでした", error);
    });
  };

  if (document.readyState === "complete") {
    register();
  } else {
    window.addEventListener("load", register, { once: true });
  }

  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data?.type === "OPEN_NOTIFICATION_CENTER") {
      openNotificationCenter();
    }
    if (event.data?.type === "OPEN_DAILY_QUESTS") {
      activeQuestCategory = "daily_required";
      switchScreen("quests");
      renderQuests();
    }
  });
}

function normalizeWeeklyReportHistoryItem(rawItem) {
  const weekStart = typeof rawItem.weekStart === "string" ? rawItem.weekStart : "";
  if (!weekStart) {
    return null;
  }

  const stats = normalizeStats(rawItem.stats);
  const statTotal = Number.isFinite(rawItem.statTotal)
    ? Math.max(0, Math.round(rawItem.statTotal))
    : stats.STR + stats.INT + stats.END + stats.DEX;

  return {
    weekStart,
    weekEnd: typeof rawItem.weekEnd === "string" ? rawItem.weekEnd : getWeekEndKey(weekStart),
    completed: Number.isFinite(rawItem.completed) ? Math.max(0, Math.round(rawItem.completed)) : 0,
    xp: Number.isFinite(rawItem.xp) ? Math.max(0, Math.round(rawItem.xp)) : 0,
    gold: Number.isFinite(rawItem.gold) ? Math.max(0, Math.round(rawItem.gold)) : 0,
    stats,
    statTotal,
    loginStreak: Number.isFinite(rawItem.loginStreak) ? Math.max(0, Math.round(rawItem.loginStreak)) : 0,
    savedAt: typeof rawItem.savedAt === "string" ? rawItem.savedAt : new Date().toISOString(),
  };
}

function loadWeeklyReportHistory() {
  try {
    const stored = localStorage.getItem(WEEKLY_REPORT_HISTORY_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.map(normalizeWeeklyReportHistoryItem).filter(Boolean);
  } catch {
    return [];
  }
}

function saveWeeklyReportHistory() {
  localStorage.setItem(WEEKLY_REPORT_HISTORY_KEY, JSON.stringify(weeklyReportHistory));
}

function reconcileProgressFromHistory(currentProgress) {
  const spentGold = rewardHistory.reduce((total, item) => total + item.cost, 0);
  return {
    ...currentProgress,
    totalGoldEarned: Math.max(currentProgress.totalGoldEarned || 0, (currentProgress.gold || 0) + spentGold),
    totalQuestCompletions: Math.max(
      currentProgress.totalQuestCompletions || 0,
      currentProgress.activityLog.length,
      currentProgress.completedQuestIds.length,
    ),
    totalDailyRequiredCompletions: Math.max(
      currentProgress.totalDailyRequiredCompletions || 0,
      currentProgress.activityLog.filter((item) => normalizeQuestCategory(item.category) === "daily_required").length,
    ),
    totalChallengeCompletions: Math.max(
      currentProgress.totalChallengeCompletions || 0,
      currentProgress.activityLog.filter((item) => normalizeQuestCategory(item.category) === "challenge").length,
    ),
    recentStatHistory: normalizeRecentStatHistory(currentProgress.recentStatHistory, currentProgress.activityLog),
    questCompletedWeekdays: normalizeNumberList(currentProgress.questCompletedWeekdays, 0, 6),
    visitedScreens: normalizeStringList(currentProgress.visitedScreens),
  };
}

function applyLoginBonus() {
  const today = getDateKey();
  const lastLoginDate = progress.lastLoginDate || progress.lastLoginBonusDate || "";
  if (lastLoginDate === today) {
    return {
      granted: false,
      loginUpdated: false,
      streakBonus: false,
      dailyXp: 0,
      dailyGold: 0,
      streakXp: 0,
      streakGold: 0,
      streakIntervalDays: loginBonusSettings.streakIntervalDays,
    };
  }

  const settings = normalizeLoginBonusSettings(loginBonusSettings);
  const dayDifference = lastLoginDate ? getDayDifference(lastLoginDate, today) : Number.POSITIVE_INFINITY;
  const nextLoginStreak = dayDifference === 1 ? Math.max(0, progress.loginStreak) + 1 : 1;
  const streakBonus = settings.streakEnabled && nextLoginStreak % settings.streakIntervalDays === 0;
  const dailyXp = settings.dailyEnabled ? settings.dailyXp : 0;
  const newYear = settings.dailyEnabled && today.endsWith("-01-01") &&
    getActiveSpecialMissions(today).some((mission) => mission.theme === "winter");
  const dailyGold = settings.dailyEnabled ? settings.dailyGold + (newYear ? 30 : 0) : 0;
  const streakXp = streakBonus ? settings.streakXp : 0;
  const streakGold = streakBonus ? settings.streakGold : 0;
  const totalXpGain = dailyXp + streakXp;
  const totalGoldGain = dailyGold + streakGold;

  progress = {
    ...progress,
    xp: progress.xp + totalXpGain,
    gold: progress.gold + totalGoldGain,
    lastLoginDate: today,
    loginStreak: nextLoginStreak,
    totalLoginDays: Math.max(0, progress.totalLoginDays || 0) + 1,
    totalGoldEarned: Math.max(0, progress.totalGoldEarned || progress.gold || 0) + totalGoldGain,
    lastLoginBonusDate: totalXpGain > 0 || totalGoldGain > 0 ? today : progress.lastLoginBonusDate,
  };
  saveProgress();
  return {
    granted: totalXpGain > 0 || totalGoldGain > 0,
    loginUpdated: true,
    newYear,
    streakBonus,
    dailyXp,
    dailyGold,
    streakXp,
    streakGold,
    streakIntervalDays: settings.streakIntervalDays,
  };
}

function getJapanDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("ja-JP-u-ca-gregory", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
  };
}

function getDateKey(date = new Date()) {
  const { year, month: monthValue, day: dayValue } = getJapanDateParts(date);
  const month = String(monthValue).padStart(2, "0");
  const day = String(dayValue).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getJapanDateTimeParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("ja-JP-u-ca-gregory", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  return Object.fromEntries(parts.map((part) => [part.type, part.value]));
}

function normalizeDateKeyInput(value) {
  const dateKey = String(value || "").trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(dateKey) ? dateKey : "";
}

function formatDateKeyShort(dateKey) {
  const normalized = normalizeDateKeyInput(dateKey);
  if (!normalized) {
    return "";
  }
  const [, month, day] = normalized.split("-");
  return `${Number(month)}/${Number(day)}`;
}

function renderCurrentAppDateTime(date = new Date()) {
  const parts = getJapanDateTimeParts(date);
  const dateText = `${parts.year}/${parts.month}/${parts.day}（${parts.weekday}）`;
  const timeText = `${parts.hour}:${parts.minute}`;
  setText("[data-current-date]", dateText);
  setText("[data-current-time]", timeText);
}

function tickAppDateTime() {
  const nextDateKey = getDateKey();
  renderCurrentAppDateTime();
  if (nextDateKey !== currentAppDateKey) {
    currentAppDateKey = nextDateKey;
    render();
  }
  checkDailyQuestReminder();
}

function getYearDateKey(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function getSummerEventRange(date = new Date()) {
  const { year } = getJapanDateParts(date);
  return {
    start: getYearDateKey(year, SUMMER_EVENT_START.month, SUMMER_EVENT_START.day),
    end: getYearDateKey(year, SUMMER_EVENT_END.month, SUMMER_EVENT_END.day),
  };
}

function isDateKeyInRange(dateKey, start, end) {
  return typeof dateKey === "string" && dateKey >= start && dateKey <= end;
}

function isSummerEventActive(date = new Date()) {
  const today = getDateKey(date);
  const { start, end } = getSummerEventRange(date);
  return isDateKeyInRange(today, start, end);
}

function getSummerEventPhase(date = new Date()) {
  const today = getDateKey(date);
  const { start, end } = getSummerEventRange(date);
  if (isDateKeyInRange(today, start, end)) {
    return { phase: "active", start, end, daysUntilStart: 0 };
  }
  if (today < start) {
    return {
      phase: getDayDifference(today, start) <= 7 ? "upcoming" : "inactive",
      start,
      end,
      daysUntilStart: getDayDifference(today, start),
    };
  }
  return { phase: "ended", start, end, daysUntilStart: 0 };
}

function getSummerEventProgress(date = new Date()) {
  const { start, end } = getSummerEventRange(date);
  const eventLogs = progress.activityLog.filter((item) => isDateKeyInRange(item.dateKey, start, end));
  const attendanceDays = new Set(eventLogs.map((item) => item.dateKey)).size;
  const totalDays = getDayDifference(start, end) + 1;
  const challengeCount = eventLogs.length;

  return {
    start,
    end,
    challengeCount,
    attendanceDays,
    totalDays,
    target: SUMMER_EVENT_CHALLENGE_TARGET,
    progressPercent: Math.max(0, Math.min(100, Math.round((challengeCount / SUMMER_EVENT_CHALLENGE_TARGET) * 100))),
    completed: challengeCount >= SUMMER_EVENT_CHALLENGE_TARGET,
    perfectAttendance: attendanceDays >= totalDays,
  };
}

function isSummerEventQuest(quest) {
  const { start, end } = getSummerEventRange();
  return Boolean(quest.availableFrom === start && quest.availableUntil === end && String(quest.id || "").startsWith("summer-"));
}

function openSummerEventQuests() {
  activeQuestCategory = "challenge";
  switchScreen("quests");
  renderQuests();
  document.querySelector("[data-screen='quests']")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getWeekKey(date = new Date()) {
  const { year, month, day } = getJapanDateParts(date);
  const japanDate = new Date(Date.UTC(year, month - 1, day));
  const dayOfWeek = japanDate.getUTCDay() || 7;
  japanDate.setUTCDate(japanDate.getUTCDate() - dayOfWeek + 1);
  const weekYear = japanDate.getUTCFullYear();
  const weekMonth = String(japanDate.getUTCMonth() + 1).padStart(2, "0");
  const weekDay = String(japanDate.getUTCDate()).padStart(2, "0");
  return `${weekYear}-${weekMonth}-${weekDay}`;
}

function getWeekEndKey(weekStartKey = getWeekKey()) {
  const parts = String(weekStartKey).split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return "";
  }

  const weekEnd = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  weekEnd.setUTCDate(weekEnd.getUTCDate() + 6);
  const year = weekEnd.getUTCFullYear();
  const month = String(weekEnd.getUTCMonth() + 1).padStart(2, "0");
  const day = String(weekEnd.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getJapanDayOfWeek(date = new Date()) {
  const { year, month, day } = getJapanDateParts(date);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

function getJapanHour(date = new Date()) {
  const parts = new Intl.DateTimeFormat("ja-JP-u-ca-gregory", {
    timeZone: "Asia/Tokyo",
    hour: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  return Number.isFinite(hour) ? hour : date.getHours();
}

function getDayDifference(fromDateKey, toDateKey) {
  const fromParts = String(fromDateKey).split("-").map(Number);
  const toParts = String(toDateKey).split("-").map(Number);
  if (fromParts.length !== 3 || toParts.length !== 3 || fromParts.some(Number.isNaN) || toParts.some(Number.isNaN)) {
    return Number.POSITIVE_INFINITY;
  }

  const fromDate = new Date(fromParts[0], fromParts[1] - 1, fromParts[2]);
  const toDate = new Date(toParts[0], toParts[1] - 1, toParts[2]);
  return Math.round((toDate - fromDate) / 86400000);
}

function normalizeStreak(rawStreak = {}) {
  const today = getDateKey();
  const lastCompletedDate = typeof rawStreak.lastCompletedDate === "string" ? rawStreak.lastCompletedDate : "";
  const current = Number.isFinite(rawStreak.current) ? Math.max(0, rawStreak.current) : 0;
  const best = Number.isFinite(rawStreak.best) ? Math.max(0, rawStreak.best) : 0;
  const missedDays = lastCompletedDate ? getDayDifference(lastCompletedDate, today) > 1 : false;
  const normalizedCurrent = missedDays ? 0 : current;

  return {
    current: normalizedCurrent,
    best: Math.max(best, normalizedCurrent),
    lastCompletedDate,
  };
}

function applyDailyStreakReset() {
  const normalized = normalizeStreak(progress.streak);
  const changed =
    normalized.current !== progress.streak?.current ||
    normalized.best !== progress.streak?.best ||
    normalized.lastCompletedDate !== progress.streak?.lastCompletedDate;

  if (changed) {
    progress = {
      ...progress,
      streak: normalized,
    };
    saveProgress();
  }
}

function updateStreakOnQuestComplete(streak) {
  const today = getDateKey();
  const normalized = normalizeStreak(streak);

  if (normalized.lastCompletedDate === today) {
    return normalized;
  }

  const isContinuing = normalized.lastCompletedDate && getDayDifference(normalized.lastCompletedDate, today) === 1;
  const current = isContinuing ? normalized.current + 1 : 1;

  return {
    current,
    best: Math.max(normalized.best, current),
    lastCompletedDate: today,
  };
}

function normalizeActivityLogItem(rawItem) {
  const questTitle = String(rawItem.questTitle || "").trim();
  const xpReward = Number(rawItem.xpReward);
  const goldReward = Number(rawItem.goldReward);
  const completedAt = typeof rawItem.completedAt === "string" ? rawItem.completedAt : new Date().toISOString();
  const stat = ["STR", "INT", "END", "DEX"].includes(rawItem.stat) ? rawItem.stat : inferQuestStat({ title: questTitle });
  const category = normalizeQuestCategory(rawItem.category);

  if (!questTitle || !Number.isFinite(xpReward) || !Number.isFinite(goldReward)) {
    return null;
  }

  return {
    id: String(rawItem.id || `activity-${Date.now()}`),
    questTitle,
    xpReward: Math.max(0, Math.round(xpReward)),
    goldReward: Math.max(0, Math.round(goldReward)),
    completedAt,
    dateKey: typeof rawItem.dateKey === "string" ? rawItem.dateKey : getDateKey(new Date(completedAt)),
    completedHour: Number.isFinite(rawItem.completedHour) ? Math.max(0, Math.min(23, Math.round(rawItem.completedHour))) : getJapanHour(new Date(completedAt)),
    stat,
    category,
  };
}

function normalizeTitleHistoryItem(rawItem) {
  const name = String(rawItem.name || "").trim();
  const desc = String(rawItem.desc || "").trim();
  const level = Number(rawItem.level);

  if (!name || !Number.isFinite(level)) {
    return null;
  }

  return {
    level: Math.max(1, Math.round(level)),
    name,
    desc,
    achievedAt: typeof rawItem.achievedAt === "string" ? rawItem.achievedAt : new Date().toISOString(),
  };
}

function inferQuestStat(rawQuest) {
  const text = `${rawQuest.title || ""} ${rawQuest.description || ""}`;

  if (/犬.*散歩|散歩|運動|体操|走|筋トレ|スポーツ|外に出|外へ出|外出|なわとび/.test(text)) {
    return "STR";
  }
  if (/計算カード|ピアノ|そろばん|食器.*洗|皿.*洗|靴.*そろ|靴.*揃|工作|制作|作る|折り紙|絵|描|ぬりえ|料理|手芸|準備|整え|整理|洗濯|たたむ/.test(text)) {
    return "DEX";
  }
  if (/音読|読書|読む|読|調べ|チャレンジ冊子|学習理解|考え|学ぶ|勉強|漢字|テスト|プリント/.test(text)) {
    return "INT";
  }
  if (/宿題|最後まで|毎日|続け|苦手|就寝|寝る|時間を守|野菜.*残さず|残さず食べ|歯みがき|歯磨き/.test(text)) {
    return "END";
  }
  if (/食器|皿/.test(text)) {
    return "DEX";
  }
  if (/掃除|片づけ|片付け|お手伝い|手伝い/.test(text)) {
    return "STR";
  }

  return "END";
}

function inferLegacyQuestStat(rawQuest) {
  const text = `${rawQuest.title || ""} ${rawQuest.description || ""}`;

  if (/宿題|勉強|学習|読書|音読|計算|漢字|テスト|プリント/.test(text)) {
    return "INT";
  }
  if (/掃除|片づけ|片付け|お手伝い|手伝い|洗濯|皿|食器|準備/.test(text)) {
    return "END";
  }
  if (/運動|体操|走|筋トレ|スポーツ|散歩|なわとび/.test(text)) {
    return "STR";
  }
  if (/工作|制作|作る|折り紙|絵|描|ぬりえ|料理|手芸/.test(text)) {
    return "DEX";
  }

  return "END";
}

function applyQuestStatPolicy(quest) {
  const policyStat = inferQuestStat(quest);
  const legacyStat = inferLegacyQuestStat(quest);

  if (quest.stat === legacyStat && quest.stat !== policyStat) {
    return {
      ...quest,
      stat: policyStat,
    };
  }

  return quest;
}

function normalizeScheduleDays(rawDays) {
  if (!Array.isArray(rawDays)) {
    return [];
  }

  return [...new Set(rawDays.map(Number))]
    .filter((day) => Number.isInteger(day) && day >= 0 && day <= 6)
    .sort((a, b) => a - b);
}

function normalizeQuestScheduleDays(rawDays) {
  const days = normalizeScheduleDays(rawDays);
  return days.length > 0 ? days : [...EVERYDAY_SCHEDULE_DAYS];
}

function isEverydaySchedule(scheduleDays) {
  const days = normalizeQuestScheduleDays(scheduleDays);
  return EVERYDAY_SCHEDULE_DAYS.every((day) => days.includes(day));
}

function normalizeQuest(rawQuest) {
  const rawXpReward = rawQuest.xpReward;
  const rawGoldReward = rawQuest.goldReward;
  const xpReward = rawXpReward === "" || rawXpReward === null || rawXpReward === undefined ? NaN : Number(rawXpReward);
  const goldReward = rawGoldReward === "" || rawGoldReward === null || rawGoldReward === undefined ? NaN : Number(rawGoldReward);
  const title = String(rawQuest.title || "").trim();
  const type = ["normal", "urgent", "boss"].includes(rawQuest.type) ? rawQuest.type : "normal";
  const category = ["daily_required", "challenge"].includes(rawQuest.category) ? rawQuest.category : "daily_required";
  const priority = ["high", "medium", "low"].includes(rawQuest.priority) ? rawQuest.priority : "medium";
  const frequency = ["once", "daily", "weekly", "weekday"].includes(rawQuest.frequency) ? rawQuest.frequency : "daily";
  const stat = ["STR", "INT", "END", "DEX"].includes(rawQuest.stat) ? rawQuest.stat : inferQuestStat(rawQuest);
  const scheduleDays = normalizeQuestScheduleDays(rawQuest.scheduleDays);
  const availableFrom = normalizeDateKeyInput(rawQuest.availableFrom);
  const availableUntil = normalizeDateKeyInput(rawQuest.availableUntil);

  if (!title || !Number.isFinite(xpReward) || !Number.isFinite(goldReward)) {
    return null;
  }

  return {
    id: String(rawQuest.id || `parent-${Date.now()}`),
    title,
    type,
    category,
    priority,
    frequency,
    scheduleDays,
    availableFrom,
    availableUntil,
    stat,
    description: String(rawQuest.description || "").trim(),
    xpReward: Math.max(0, Math.round(xpReward)),
    goldReward: Math.max(0, Math.round(goldReward)),
    createdBy: rawQuest.createdBy === "system" ? "system" : "parent",
  };
}

function getDefaultManagedQuests() {
  return defaultQuests.map((quest) => normalizeQuest({ ...quest, createdBy: "system" })).filter(Boolean);
}

function getSummerEventQuests(date = new Date()) {
  const { start, end } = getSummerEventRange(date);
  const eventYear = start.slice(0, 4);
  return SUMMER_EVENT_QUEST_TEMPLATES.map((quest) =>
    normalizeQuest({
      ...quest,
      id: `${quest.id}-${eventYear}`,
      availableFrom: start,
      availableUntil: end,
      createdBy: "system",
    }),
  ).filter(Boolean);
}

function getDefaultRewards() {
  return defaultRewards.map(normalizeReward).filter(Boolean);
}

function loadLegacyCustomQuests() {
  try {
    const stored = localStorage.getItem(LEGACY_CUSTOM_QUESTS_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(normalizeQuest).filter(Boolean).map(applyQuestStatPolicy);
  } catch {
    return [];
  }
}

function loadManagedQuests() {
  try {
    const stored = localStorage.getItem(QUESTS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        const normalizedQuests = parsed.map(normalizeQuest).filter(Boolean).map(applyQuestStatPolicy);
        localStorage.setItem(QUESTS_KEY, JSON.stringify(normalizedQuests));
        return normalizedQuests;
      }
    }
  } catch {
    return isTestMode ? getDefaultManagedQuests() : [];
  }

  const legacyQuests = loadLegacyCustomQuests();
  if (legacyQuests.length > 0) {
    localStorage.setItem(QUESTS_KEY, JSON.stringify(legacyQuests));
    return legacyQuests;
  }

  if (isTestMode) {
    const testQuests = getDefaultManagedQuests();
    localStorage.setItem(QUESTS_KEY, JSON.stringify(testQuests));
    return testQuests;
  }

  return getDefaultManagedQuests();
}

function saveManagedQuests() {
  localStorage.setItem(QUESTS_KEY, JSON.stringify(managedQuests));
}

function clonePlainObject(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeRewardBundle(rawRewards = {}) {
  const stats = normalizeStats(rawRewards.stats || {});
  const rewardTickets = Array.isArray(rawRewards.rewardTickets)
    ? rawRewards.rewardTickets.map((ticket, index) => ({
        id: String(ticket.id || `ticket-${index + 1}`),
        name: String(ticket.name || "ごほうび券").trim(),
        description: String(ticket.description || "").trim(),
        cost: normalizeNonNegativeNumber(ticket.cost, 0),
        expiresInDays: normalizeNonNegativeNumber(ticket.expiresInDays, 0),
      })).filter((ticket) => ticket.name)
    : [];

  return {
    xp: normalizeNonNegativeNumber(rawRewards.xp, 0),
    gold: normalizeNonNegativeNumber(rawRewards.gold, 0),
    stats,
    badges: normalizeStringList(rawRewards.badges),
    titles: normalizeStringList(rawRewards.titles),
    rewardTickets,
  };
}

function normalizeSpecialMissionQuest(rawQuest = {}, index = 0, chapterId = "") {
  const title = String(rawQuest.title || "").trim();
  if (!title) {
    return null;
  }

  const questTypes = [
    "once",
    "daily",
    "weekday",
    "specific_date",
    "period_count",
    "progress_rate",
    "checklist",
    "milestone",
    "parent_manual",
    "auto",
  ];
  const questType = questTypes.includes(rawQuest.questType) ? rawQuest.questType : "once";
  const category = ["preparation", "study", "creative", "habit", "review", "other"].includes(rawQuest.category)
    ? rawQuest.category
    : "study";
  const stat = STAT_KEYS.includes(rawQuest.stat) ? rawQuest.stat : inferQuestStat(rawQuest);
  const rewards = normalizeRewardBundle(rawQuest.rewards || {
    xp: rawQuest.xpReward,
    gold: rawQuest.goldReward,
    stats: { [stat]: normalizeNonNegativeNumber(rawQuest.statReward, 1) },
  });
  const progressSettings = rawQuest.progressSettings && typeof rawQuest.progressSettings === "object"
    ? {
        mode: ["percent", "count", "checklist"].includes(rawQuest.progressSettings.mode) ? rawQuest.progressSettings.mode : "percent",
        targetPercent: normalizeNonNegativeNumber(rawQuest.progressSettings.targetPercent, 100),
        targetValue: normalizeNonNegativeNumber(rawQuest.progressSettings.targetValue, rawQuest.totalTargetCount || 1),
        totalValue: normalizeNonNegativeNumber(rawQuest.progressSettings.totalValue, rawQuest.progressSettings.targetValue || rawQuest.totalTargetCount || 1),
      }
    : { mode: "percent", targetPercent: 100, targetValue: normalizeNonNegativeNumber(rawQuest.totalTargetCount, 1), totalValue: normalizeNonNegativeNumber(rawQuest.totalTargetCount, 1) };

  return {
    id: String(rawQuest.id || `${chapterId || "chapter"}-quest-${index + 1}`),
    title,
    description: String(rawQuest.description || "").trim(),
    category,
    questType,
    schedule: {
      startDate: normalizeDateKeyInput(rawQuest.startDate || rawQuest.schedule?.startDate),
      dueDate: normalizeDateKeyInput(rawQuest.dueDate || rawQuest.schedule?.dueDate),
      specificDates: Array.isArray(rawQuest.schedule?.specificDates)
        ? rawQuest.schedule.specificDates.map(normalizeDateKeyInput).filter(Boolean)
        : [],
      weekdays: normalizeScheduleDays(rawQuest.schedule?.weekdays || rawQuest.scheduleDays),
    },
    estimatedMinutes: Math.max(0, normalizeNonNegativeNumber(rawQuest.estimatedMinutes, 10)),
    rewards,
    repeatable: Boolean(rawQuest.repeatable),
    dailyLimit: Math.max(1, normalizeNonNegativeNumber(rawQuest.dailyLimit, 1)),
    totalTargetCount: Math.max(1, normalizeNonNegativeNumber(rawQuest.totalTargetCount, progressSettings.targetValue || 1)),
    approvalRequired: normalizeBooleanFlag(rawQuest.approvalRequired),
    photoRequired: Boolean(rawQuest.photoRequired),
    memoRequired: Boolean(rawQuest.memoRequired),
    required: rawQuest.required !== false,
    order: normalizeNonNegativeNumber(rawQuest.order, index + 1),
    prerequisiteQuestIds: normalizeStringList(rawQuest.prerequisiteQuestIds),
    completionMessage: String(rawQuest.completionMessage || "").trim(),
    progressSettings,
    titleReward: String(rawQuest.titleReward || "").trim(),
  };
}

function normalizeSpecialMissionChapter(rawChapter = {}, index = 0) {
  const title = String(rawChapter.title || "").trim();
  if (!title) {
    return null;
  }
  const chapterId = String(rawChapter.id || `chapter-${index + 1}`);
  const quests = Array.isArray(rawChapter.quests)
    ? rawChapter.quests.map((quest, questIndex) => normalizeSpecialMissionQuest(quest, questIndex, chapterId)).filter(Boolean)
    : [];
  const rawBoss = rawChapter.boss && typeof rawChapter.boss === "object" ? rawChapter.boss : {};

  return {
    id: chapterId,
    title,
    description: String(rawChapter.description || "").trim(),
    story: String(rawChapter.story || "").trim(),
    icon: String(rawChapter.icon || "📜"),
    order: normalizeNonNegativeNumber(rawChapter.order, index + 1),
    startDate: normalizeDateKeyInput(rawChapter.startDate),
    unlockConditions: Array.isArray(rawChapter.unlockConditions) ? rawChapter.unlockConditions.map(clonePlainObject) : [],
    completionConditions: Array.isArray(rawChapter.completionConditions) ? rawChapter.completionConditions.map(clonePlainObject) : [],
    boss: {
      enabled: Boolean(rawBoss.enabled),
      name: String(rawBoss.name || "").trim(),
      description: String(rawBoss.description || "").trim(),
      icon: String(rawBoss.icon || "👑"),
      image: String(rawBoss.image || "").trim(),
      unlockMessage: String(rawBoss.unlockMessage || "").trim(),
      clearMessage: String(rawBoss.clearMessage || "").trim(),
      rewards: normalizeRewardBundle(rawBoss.rewards || {}),
    },
    quests,
  };
}

function normalizeSpecialMission(rawMission = {}, fallbackIndex = 0) {
  const title = String(rawMission.title || "").trim();
  if (!title) {
    return null;
  }
  const missionId = String(rawMission.id || `special-mission-${Date.now()}-${fallbackIndex + 1}`);
  const chapters = Array.isArray(rawMission.chapters)
    ? rawMission.chapters.map(normalizeSpecialMissionChapter).filter(Boolean).sort((a, b) => a.order - b.order)
    : [];

  return {
    id: missionId,
    templateId: String(rawMission.templateId || ""),
    ownerId: String(rawMission.ownerId || ""),
    childId: String(rawMission.childId || ""),
    title,
    description: String(rawMission.description || "").trim(),
    story: String(rawMission.story || "").trim(),
    icon: String(rawMission.icon || "⭐"),
    theme: String(rawMission.theme || "guild"),
    themePreset: String(rawMission.themePreset || rawMission.theme || "guild"),
    backgroundTheme: String(rawMission.backgroundTheme || ""),
    startDate: normalizeDateKeyInput(rawMission.startDate),
    endDate: normalizeDateKeyInput(rawMission.endDate),
    targetCompletionDate: normalizeDateKeyInput(rawMission.targetCompletionDate),
    status: ["draft", "published", "paused", "ended"].includes(rawMission.status) ? rawMission.status : "draft",
    isPublished: Boolean(rawMission.isPublished),
    enabled: rawMission.enabled !== false,
    order: normalizeNonNegativeNumber(rawMission.order, fallbackIndex + 1),
    rewards: normalizeRewardBundle(rawMission.rewards || {}),
    earlyCompletionRewards: normalizeRewardBundle(rawMission.earlyCompletionRewards || {}),
    settings: {
      recommendedQuestCount: Math.max(1, normalizeNonNegativeNumber(rawMission.settings?.recommendedQuestCount, 3)),
      dayModes: rawMission.settings?.dayModes && typeof rawMission.settings.dayModes === "object" ? { ...rawMission.settings.dayModes } : {},
      easyMode: rawMission.settings?.easyMode !== false,
      earlyClearRequiresRequiredQuests: rawMission.settings?.earlyClearRequiresRequiredQuests !== false,
    },
    chapters,
    createdAt: String(rawMission.createdAt || ""),
    updatedAt: String(rawMission.updatedAt || ""),
  };
}

function ensureSummerHomeworkReadingChapter(mission) {
  const isSummerHomeworkMission = mission.templateId === "summer-homework-campaign" || mission.title.includes("夏休み宿題");
  if (!isSummerHomeworkMission) {
    return mission;
  }

  let changed = false;
  const hasReadingChapter = mission.chapters.some((chapter) => chapter.id === SUMMER_READING_REPORT_CHAPTER.id);
  const creationChapter = mission.chapters.find((chapter) => chapter.id === "chapter-4-creation");
  const insertOrder = Math.max(1, (creationChapter?.order || 4) + 1);
  let chapters = mission.chapters.map((chapter) => clonePlainObject(chapter));

  if (!hasReadingChapter) {
    chapters = chapters.map((chapter) => (
      chapter.order >= insertOrder
        ? { ...chapter, order: chapter.order + 1 }
        : chapter
    ));
    chapters.push({
      ...clonePlainObject(SUMMER_READING_REPORT_CHAPTER),
      order: insertOrder,
    });
    changed = true;
  }

  chapters = chapters.map((chapter) => {
    if (chapter.id === "chapter-5-memory" && chapter.title === "第5章 記憶の書") {
      changed = true;
      return { ...chapter, title: "第6章 記憶の書" };
    }
    if (chapter.id !== "final-chapter") {
      return chapter;
    }
    const hasReadingUnlock = chapter.unlockConditions.some((condition) =>
      condition.type === "questCompleted" && condition.questId === "reading-report-ready",
    );
    if (hasReadingUnlock) {
      return chapter;
    }
    changed = true;
    return {
      ...chapter,
      unlockConditions: [
        ...chapter.unlockConditions,
        { type: "questCompleted", questId: "reading-report-ready" },
      ],
    };
  });

  if (!changed) {
    return mission;
  }

  return normalizeSpecialMission({
    ...mission,
    chapters,
    updatedAt: mission.updatedAt || new Date().toISOString(),
  });
}

function ensureSummerHomeworkChapterUnlocks(mission) {
  const isSummerHomeworkMission = mission.templateId === "summer-homework-campaign" || mission.title.includes("夏休み宿題");
  if (!isSummerHomeworkMission) {
    return mission;
  }

  const unlockRules = {
    "chapter-1-preparation": [],
    "chapter-2-calculation": [],
    "chapter-3-kanji": [],
    "chapter-4-creation": [],
    "chapter-5-reading-report": [],
    "chapter-5-memory": [],
  };
  let changed = false;
  const chapters = mission.chapters.map((chapter) => {
    const unlockConditions = unlockRules[chapter.id];
    if (!unlockConditions) {
      return chapter;
    }
    const current = JSON.stringify(chapter.unlockConditions || []);
    const next = JSON.stringify(unlockConditions);
    if (current === next) {
      return chapter;
    }
    changed = true;
    return { ...chapter, unlockConditions: clonePlainObject(unlockConditions) };
  });

  if (!changed) {
    return mission;
  }

  return normalizeSpecialMission({
    ...mission,
    chapters,
    updatedAt: mission.updatedAt || new Date().toISOString(),
  });
}

function ensureSummerHomeworkRepeatableStudyPages(mission) {
  const isSummerHomeworkMission = mission.templateId === "summer-homework-campaign" || mission.title.includes("夏休み宿題");
  if (!isSummerHomeworkMission) {
    return mission;
  }

  let changed = false;
  const chapters = mission.chapters.map((chapter) => {
    const config = chapter.id === "chapter-2-calculation"
      ? {
          titlePattern: /計算プリント.*[1１]ページ/,
          oldTitlePattern: /計算プリント.*10分/,
          title: "計算プリント1ページ",
          oldChapterDescriptionPattern: /10分タイマー/,
          chapterDescription: "7月21日〜27日の計算編。プリントを1ページずつ進めます。",
          oldChapterStoryPattern: /数字の洞窟を進むほど/,
          chapterStory: "1ページ進むたび、暗算ゴーレムの力が少しずつ弱まります。",
        }
      : chapter.id === "chapter-3-kanji"
        ? {
            titlePattern: /漢字プリント.*[1１]ページ/,
            oldTitlePattern: /漢字プリント.*10分/,
            title: "漢字プリント1ページ",
            oldChapterDescriptionPattern: /10分だけ進めます/,
            chapterDescription: "7月24日〜31日の漢字編。プリントを1ページずつ進めます。",
            oldChapterStoryPattern: /忘れ文字の魔樹は、毎日の積み重ねで/,
            chapterStory: "1ページ進むたび、忘れ文字の魔樹への道が少しずつ開きます。",
          }
        : null;
    if (!config) {
      return chapter;
    }
    const chapterDescription = config.oldChapterDescriptionPattern.test(chapter.description)
      ? config.chapterDescription
      : chapter.description;
    const chapterStory = config.oldChapterStoryPattern.test(chapter.story)
      ? config.chapterStory
      : chapter.story;
    if (chapterDescription !== chapter.description || chapterStory !== chapter.story) {
      changed = true;
    }
    const quests = chapter.quests.map((quest, index) => {
      const isStudyPageQuest = config.titlePattern.test(quest.title)
        || (index === 0 && config.oldTitlePattern.test(quest.title));
      if (!isStudyPageQuest) {
        return quest;
      }
      const nextTitle = config.oldTitlePattern.test(quest.title) ? config.title : quest.title;
      const nextDescription = /10分/.test(quest.description)
        ? "1ページ終わるごとに完了します。続けて何ページでも進められます。"
        : quest.description;
      if (quest.questType === "daily" && quest.repeatable && quest.dailyLimit === 99 && nextTitle === quest.title && nextDescription === quest.description) {
        return quest;
      }
      changed = true;
      return {
        ...quest,
        title: nextTitle,
        description: nextDescription,
        questType: "daily",
        repeatable: true,
        dailyLimit: 99,
      };
    });
    return { ...chapter, description: chapterDescription, story: chapterStory, quests };
  });

  if (!changed) {
    return mission;
  }
  return normalizeSpecialMission({
    ...mission,
    chapters,
    updatedAt: mission.updatedAt || new Date().toISOString(),
  });
}

function ensureSummerHomeworkSimpleStudyCompletion(mission) {
  const isSummerHomeworkMission = mission.templateId === "summer-homework-campaign" || mission.title.includes("夏休み宿題");
  if (!isSummerHomeworkMission) {
    return mission;
  }

  const chapterSettings = {
    "chapter-2-calculation": { prefix: "calc", title: "計算プリントが全部終わった" },
    "chapter-3-kanji": { prefix: "kanji", title: "漢字プリントが全部終わった" },
  };
  let changed = false;
  const chapters = mission.chapters.map((chapter) => {
    const setting = chapterSettings[chapter.id];
    if (!setting) {
      return chapter;
    }
    const removedIds = new Set([`${setting.prefix}-25`, `${setting.prefix}-50`, `${setting.prefix}-75`]);
    const quests = chapter.quests
      .filter((quest) => {
        const shouldKeep = !removedIds.has(quest.id);
        changed ||= !shouldKeep;
        return shouldKeep;
      })
      .map((quest) => {
        if (quest.id !== `${setting.prefix}-100`) {
          return quest;
        }
        const isAlreadySimple = quest.questType === "once"
          && quest.title === setting.title
          && quest.prerequisiteQuestIds.length === 0;
        if (isAlreadySimple) {
          return quest;
        }
        changed = true;
        return {
          ...quest,
          title: setting.title,
          description: "すべてのページが終わったら完了します。",
          questType: "once",
          repeatable: false,
          dailyLimit: 1,
          totalTargetCount: 1,
          prerequisiteQuestIds: [],
          progressSettings: { mode: "count", targetPercent: 100, targetValue: 1, totalValue: 1 },
        };
      })
      .map((quest, index) => ({ ...quest, order: index + 1 }));
    return { ...chapter, quests };
  });

  if (!changed) {
    return mission;
  }
  return normalizeSpecialMission({
    ...mission,
    chapters,
    updatedAt: mission.updatedAt || new Date().toISOString(),
  });
}

function createSpecialMissionFromTemplate(templateId = "summer-homework-campaign", overrides = {}) {
  const template = SPECIAL_MISSION_TEMPLATES.find((item) => item.templateId === templateId) || SPECIAL_MISSION_TEMPLATES[0];
  const nowIso = new Date().toISOString();
  return normalizeSpecialMission({
    ...clonePlainObject(template),
    ...(template.templateId === "winter-homework" ? winterDates() : {}),
    ...overrides,
    id: overrides.id || `special-${template.templateId}-${Date.now()}`,
    templateId: template.templateId,
    status: overrides.status || "draft",
    isPublished: Boolean(overrides.isPublished),
    createdAt: overrides.createdAt || nowIso,
    updatedAt: nowIso,
  });
}

function getSpecialMissionTemplates() {
  return SPECIAL_MISSION_TEMPLATES.map((template) => normalizeSpecialMission({
    ...clonePlainObject(template),
    id: `template-${template.templateId}`,
  })).filter(Boolean);
}

function loadSpecialMissions() {
  try {
    const stored = localStorage.getItem(SPECIAL_MISSIONS_KEY);
    if (!stored) {
      return [];
    }
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }
    const normalizedMissions = parsed
      .map(normalizeSpecialMission)
      .filter(Boolean)
      .map(ensureSummerHomeworkReadingChapter)
      .map(ensureSummerHomeworkChapterUnlocks)
      .map(ensureSummerHomeworkRepeatableStudyPages)
      .map(ensureSummerHomeworkSimpleStudyCompletion)
      .sort((a, b) => a.order - b.order);
    localStorage.setItem(SPECIAL_MISSIONS_KEY, JSON.stringify(normalizedMissions));
    return normalizedMissions;
  } catch {
    return [];
  }
}

function saveSpecialMissions() {
  localStorage.setItem(SPECIAL_MISSIONS_KEY, JSON.stringify(specialMissions));
  scheduleCloudSave();
}

function normalizeSpecialQuestProgress(rawProgress = {}) {
  const completionHistory = Array.isArray(rawProgress.completionHistory)
    ? rawProgress.completionHistory.map((item, index) => {
        if (!item || typeof item !== "object") {
          return null;
        }
        const completedAt = String(item.completedAt || "");
        const dateKey = normalizeDateKeyInput(item.dateKey || completedAt.slice(0, 10));
        if (!completedAt && !dateKey) {
          return null;
        }
        const status = ["completed", "pending_approval", "approved", "rejected"].includes(item.status)
          ? item.status
          : "completed";
        return {
          id: String(item.id || `completion-${completedAt || dateKey}-${index}`),
          completedAt,
          dateKey,
          status,
          resolvedAt: String(item.resolvedAt || ""),
          currentValue: normalizeNonNegativeNumber(item.currentValue, 0),
          completionCount: normalizeNonNegativeNumber(item.completionCount, 0),
          percent: Math.max(0, Math.min(100, normalizeNonNegativeNumber(item.percent, 0))),
          rewardMultiplier: Math.max(1, normalizeNonNegativeNumber(item.rewardMultiplier, 1)),
        };
      }).filter(Boolean)
    : [];
  return {
    status: ["not_started", "in_progress", "pending_approval", "approved", "rejected", "completed"].includes(rawProgress.status)
      ? rawProgress.status
      : "not_started",
    currentValue: normalizeNonNegativeNumber(rawProgress.currentValue, 0),
    targetValue: Math.max(1, normalizeNonNegativeNumber(rawProgress.targetValue, 1)),
    percent: Math.max(0, Math.min(100, normalizeNonNegativeNumber(rawProgress.percent, 0))),
    completionCount: normalizeNonNegativeNumber(rawProgress.completionCount, 0),
    completedDates: normalizeStringList(rawProgress.completedDates),
    completionHistory,
    reachedMilestones: normalizeStringList(rawProgress.reachedMilestones),
    pendingApproval: normalizeBooleanFlag(rawProgress.pendingApproval),
    approvedAt: String(rawProgress.approvedAt || ""),
    rejectedAt: String(rawProgress.rejectedAt || ""),
    rewardedAt: String(rawProgress.rewardedAt || ""),
    note: String(rawProgress.note || "").trim(),
    parentComment: String(rawProgress.parentComment || "").trim(),
  };
}

function normalizeSpecialMissionProgress(rawProgress = {}) {
  if (!rawProgress || typeof rawProgress !== "object" || Array.isArray(rawProgress)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(rawProgress).map(([missionId, missionProgress]) => {
      const questProgress = missionProgress?.questProgress && typeof missionProgress.questProgress === "object"
        ? Object.fromEntries(
            Object.entries(missionProgress.questProgress).map(([questId, progressItem]) => [questId, normalizeSpecialQuestProgress(progressItem)]),
          )
        : {};
      return [
        missionId,
        {
          questProgress,
          chapterBosses: missionProgress?.chapterBosses && typeof missionProgress.chapterBosses === "object" ? { ...missionProgress.chapterBosses } : {},
          earnedBadges: Array.isArray(missionProgress?.earnedBadges)
            ? missionProgress.earnedBadges.map(normalizeSpecialMissionCollectible).filter(Boolean)
            : [],
          earnedTitles: Array.isArray(missionProgress?.earnedTitles)
            ? missionProgress.earnedTitles.map(normalizeSpecialMissionCollectible).filter(Boolean)
            : [],
          rewardTickets: Array.isArray(missionProgress?.rewardTickets)
            ? missionProgress.rewardTickets.map(normalizeSpecialMissionRewardTicket).filter(Boolean)
            : [],
          claimedRewards: normalizeStringList(missionProgress?.claimedRewards),
          earlyCompletionRewarded: Boolean(missionProgress?.earlyCompletionRewarded),
          endSummaryShown: Boolean(missionProgress?.endSummaryShown),
          reflectionComment: String(missionProgress?.reflectionComment || "").trim().slice(0, 180),
          mainCompletedAt: String(missionProgress?.mainCompletedAt || ""),
          completedAt: String(missionProgress?.completedAt || ""),
          updatedAt: String(missionProgress?.updatedAt || ""),
        },
      ];
    }),
  );
}

function normalizeSpecialMissionCollectible(rawItem = {}) {
  const id = String(rawItem.id || "").trim();
  const name = String(rawItem.name || "").trim();
  if (!id || !name) return null;
  return {
    id,
    name,
    icon: String(rawItem.icon || "").trim(),
    description: String(rawItem.description || "").trim(),
    rewardKey: String(rawItem.rewardKey || "").trim(),
    earnedAt: String(rawItem.earnedAt || ""),
  };
}

function normalizeSpecialMissionRewardTicket(rawItem = {}) {
  const base = normalizeSpecialMissionCollectible(rawItem);
  if (!base) return null;
  return {
    ...base,
    grantedAt: String(rawItem.grantedAt || rawItem.earnedAt || ""),
    expiresAt: String(rawItem.expiresAt || ""),
    redeemedAt: String(rawItem.redeemedAt || ""),
  };
}

function loadSpecialMissionProgress() {
  try {
    const stored = localStorage.getItem(SPECIAL_MISSION_PROGRESS_KEY);
    const parsed = stored ? JSON.parse(stored) : {};
    return normalizeSpecialMissionProgress(parsed);
  } catch {
    return {};
  }
}

function saveSpecialMissionProgress() {
  localStorage.setItem(SPECIAL_MISSION_PROGRESS_KEY, JSON.stringify(specialMissionProgress));
  scheduleCloudSave();
}

function reconcileDisabledSpecialMissionApprovals() {
  let changed = false;
  const resolvedAt = new Date();
  const resolvedAtIso = resolvedAt.toISOString();
  const nextMissionProgress = { ...specialMissionProgress };

  specialMissions.forEach((mission) => {
    const storedMissionProgress = nextMissionProgress[mission.id];
    if (!storedMissionProgress?.questProgress) {
      return;
    }

    const questsById = new Map(getSpecialMissionAllQuests(mission).map((quest) => [quest.id, quest]));
    let missionChanged = false;
    const nextQuestProgress = { ...storedMissionProgress.questProgress };

    Object.entries(nextQuestProgress).forEach(([questId, rawQuestProgress]) => {
      const quest = questsById.get(questId);
      const questProgress = normalizeSpecialQuestProgress(rawQuestProgress);
      const isPending = questProgress.pendingApproval || questProgress.status === "pending_approval";
      if (!quest || quest.approvalRequired || !isPending) {
        return;
      }

      const pendingHistory = [...questProgress.completionHistory]
        .reverse()
        .find((item) => item.status === "pending_approval");
      const rewardMultiplier = isSpecialMissionWorksheetPageQuest(quest)
        ? Math.max(1, normalizeNonNegativeNumber(pendingHistory?.rewardMultiplier, 1))
        : 1;
      if (!questProgress.rewardedAt) {
        applySpecialMissionQuestReward(quest, resolvedAt, rewardMultiplier);
      }

      nextQuestProgress[questId] = normalizeSpecialQuestProgress({
        ...questProgress,
        status: isSpecialMissionQuestProgressComplete(quest, questProgress) ? "completed" : "in_progress",
        pendingApproval: false,
        rewardedAt: questProgress.rewardedAt || resolvedAtIso,
        completionHistory: resolveLatestSpecialMissionCompletionHistory(questProgress, "completed", resolvedAtIso),
      });
      missionChanged = true;
      changed = true;
    });

    if (missionChanged) {
      nextMissionProgress[mission.id] = {
        ...storedMissionProgress,
        questProgress: nextQuestProgress,
        updatedAt: resolvedAtIso,
      };
    }
  });

  if (changed) {
    specialMissionProgress = nextMissionProgress;
  }
  return changed;
}

function normalizeReward(rawReward) {
  const name = String(rawReward.name || "").trim();
  const description = String(rawReward.description || "").trim();
  const cost = Number(rawReward.cost);
  if (!name || !Number.isFinite(cost)) {
    return null;
  }

  return {
    id: String(rawReward.id || `reward-${Date.now()}`),
    name,
    description,
    cost: Math.max(1, Math.round(cost)),
  };
}

function loadRewards() {
  try {
    const stored = localStorage.getItem(REWARDS_KEY);
    if (!stored) {
      return getDefaultRewards();
    }

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(normalizeReward).filter(Boolean);
  } catch {
    return [];
  }
}

function saveRewards() {
  localStorage.setItem(REWARDS_KEY, JSON.stringify(rewards));
}

function normalizeRewardHistoryItem(rawItem) {
  const cost = Number(rawItem.cost);
  const rewardName = String(rawItem.rewardName || "").trim();
  if (!rewardName || !Number.isFinite(cost)) {
    return null;
  }

  return {
    id: String(rawItem.id || `history-${Date.now()}`),
    rewardName,
    cost: Math.max(0, Math.round(cost)),
    redeemedAt: typeof rawItem.redeemedAt === "string" ? rawItem.redeemedAt : new Date().toISOString(),
    sourceType: rawItem.sourceType === "special_mission_ticket" ? "special_mission_ticket" : "gold",
    ticketId: String(rawItem.ticketId || ""),
  };
}

function loadRewardHistory() {
  try {
    const stored = localStorage.getItem(REWARD_HISTORY_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(normalizeRewardHistoryItem).filter(Boolean);
  } catch {
    return [];
  }
}

function saveRewardHistory() {
  localStorage.setItem(REWARD_HISTORY_KEY, JSON.stringify(rewardHistory));
}

function notifyRewardExchange(historyItem) {
  if (!NOTIFY_URL) {
    return Promise.resolve(true);
  }
  const settings = normalizeNotificationSettings(notificationSettings);
  if (!settings.rewardEnabled) {
    return Promise.resolve(true);
  }
  if (!isValidEmailAddress(settings.notificationEmail)) {
    console.warn("ご褒美交換通知: 通知先メールアドレスが未設定または不正です");
    return Promise.resolve(false);
  }

  const data = {
    name: getChildName(),
    notificationEmail: settings.notificationEmail,
    reward: historyItem.rewardName || "ご褒美",
    gold: Number.isFinite(historyItem.cost) ? historyItem.cost : 0,
    remainingGold: Number.isFinite(progress.gold) ? progress.gold : 0,
    date: new Date(historyItem.redeemedAt).toLocaleString("ja-JP"),
  };

  return fetch(NOTIFY_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(data),
  })
    .then(() => {
      return true;
    })
    .catch((error) => {
      console.warn("ご褒美交換通知に失敗しました", error);
      return false;
    });
}

function notifyWeeklyReport() {
  if (!NOTIFY_URL) {
    return Promise.resolve(true);
  }
  const settings = normalizeNotificationSettings(notificationSettings);
  if (!settings.weeklyEnabled) {
    return Promise.resolve(true);
  }
  if (!isValidEmailAddress(settings.notificationEmail)) {
    console.warn("週間レポート通知: 通知先メールアドレスが未設定または不正です");
    return Promise.resolve(false);
  }

  const report = getWeeklyReport();
  const data = {
    type: "weeklyReport",
    name: getChildName(),
    notificationEmail: settings.notificationEmail,
    completed: report.completed,
    xp: report.xp,
    gold: report.gold,
    stats: report.stats,
    statGrowth: formatWeeklyStatGrowth(report.stats),
    loginStreak: progress.loginStreak || 0,
    weekStart: getWeekKey(),
    sentAt: new Date().toISOString(),
  };

  return fetch(NOTIFY_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(data),
  }).catch((error) => {
    console.warn("週間レポート送信に失敗しました", error);
    return false;
  });
}

function createWeeklyReportPayload() {
  const report = getWeeklyReport();
  const stats = report.stats;
  const weekStart = getWeekKey();
  const currentLevel = getLevel(progress.xp);
  const characterStage = getCharacterEvolutionStage(currentLevel);
  const characterType = getMainStat(progress.stats);
  const characterInfo = getCharacterTypeInfo(progress.stats);
  const currentTitle = getTitle(currentLevel);
  const topWeeklyStat = STAT_KEYS.reduce((bestStat, stat) => {
    const bestValue = Number(stats[bestStat] || 0);
    const value = Number(stats[stat] || 0);
    return value > bestValue ? stat : bestStat;
  }, "STR");
  const topWeeklyStatValue = Number(stats[topWeeklyStat] || 0);

  return {
    name: getChildName(),
    notificationEmail: getNotificationEmail(),
    weekStart,
    weekEnd: getWeekEndKey(weekStart),
    questsCompleted: report.completed,
    xpEarned: report.xp,
    goldEarned: report.gold,
    currentLevel,
    characterType,
    characterTypeLabel: characterInfo.label,
    characterStage: characterStage.stage,
    characterStageLabel: characterStage.label,
    characterTitle: currentTitle.name,
    topWeeklyStat: topWeeklyStatValue > 0 ? topWeeklyStat : "",
    topWeeklyStatLabel: topWeeklyStatValue > 0 ? getStatLabel(topWeeklyStat) : "",
    topWeeklyStatValue,
    strGain: stats.STR || 0,
    intGain: stats.INT || 0,
    endGain: stats.END || 0,
    dexGain: stats.DEX || 0,
    loginStreak: progress.loginStreak || 0,
  };
}

function setWeeklyReportSendMessage(message, isError = false) {
  const elements = document.querySelectorAll("[data-weekly-send-message]");
  if (elements.length === 0) {
    return;
  }

  elements.forEach((element) => {
    element.textContent = message;
    element.classList.toggle("is-error", isError);
  });
}

async function sendWeeklyReportToGas(report, options = {}) {
  if (!WEEKLY_REPORT_GAS_URL || WEEKLY_REPORT_GAS_URL.includes("ここに貼り付け")) {
    throw new Error("週間レポートGAS URLが未設定です");
  }
  const settings = normalizeNotificationSettings(notificationSettings);
  if (!settings.weeklyEnabled) {
    throw new Error("週間レポート通知がOFFです");
  }
  if (!isValidEmailAddress(settings.notificationEmail)) {
    throw new Error("通知先メールアドレスを設定してください");
  }

  const payload = {
    type: "weeklyReport",
    notificationEmail: settings.notificationEmail,
    sendEmailNow: options.sendEmailNow === true,
    ...report,
  };

  console.log("週間レポート送信データ", payload);

  try {
    const response = await fetch(WEEKLY_REPORT_GAS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });
    const responseText = await response.text();
    let responseData = {};

    try {
      responseData = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error("週間レポートGAS返答のJSON解析に失敗しました", {
        responseText,
        parseError,
      });
      throw new Error(`GASの返答を読み取れませんでした: ${responseText.slice(0, 120) || "空の返答"}`);
    }

    console.log("週間レポートGAS返答", responseData);

    if (!response.ok || responseData.success === false) {
      throw new Error(responseData.message || responseData.error || `HTTP ${response.status}`);
    }
    if (payload.sendEmailNow && responseData.emailSent !== true) {
      throw new Error("GASはレポート保存のみ完了しました。最新版GASを再デプロイしてください。");
    }

    return responseData;
  } catch (error) {
    console.error("週間レポートfetchに失敗しました", {
      url: WEEKLY_REPORT_GAS_URL,
      payload,
      error,
    });
    throw error;
  }
}

function sendWeeklyReport({ manual = false } = {}) {
  const weekStart = getWeekKey();
  if (!manual && getJapanDayOfWeek() !== 0) {
    return Promise.resolve(false);
  }
  if (!manual && localStorage.getItem(WEEKLY_REPORT_SENT_WEEK_KEY) === weekStart) {
    return Promise.resolve(false);
  }

  const report = createWeeklyReportPayload();
  return sendWeeklyReportToGas(report, { sendEmailNow: manual })
    .then(() => {
      if (!manual) {
        localStorage.setItem(WEEKLY_REPORT_SENT_WEEK_KEY, weekStart);
      }
      if (manual) {
        setWeeklyReportSendMessage("週間レポートを送信しました");
      }
      return true;
    })
    .catch((error) => {
      console.error("週間レポート送信に失敗しました", error);
      if (manual) {
        const reason = error?.message || "GAS URLまたは権限を確認してください";
        setWeeklyReportSendMessage(`週間レポート送信に失敗しました：${reason}`, true);
      }
      return false;
    });
}

function getAllQuests() {
  const managedIds = new Set(managedQuests.map((quest) => quest.id));
  const seasonalQuests = getSummerEventQuests().filter((quest) => !managedIds.has(quest.id));
  return [...managedQuests, ...seasonalQuests];
}

function getQuestCompletionKey(quest) {
  if (quest.frequency === "daily") {
    return `${quest.id}:daily:${getDateKey()}`;
  }
  if (quest.frequency === "weekly") {
    return `${quest.id}:weekly:${getWeekKey()}`;
  }
  if (quest.frequency === "weekday") {
    return `${quest.id}:weekday:${getDateKey()}`;
  }
  return quest.id;
}

function isQuestCompleted(quest) {
  return progress.completedQuestIds.includes(getQuestCompletionKey(quest));
}

function isQuestWithinActivePeriod(quest, date = new Date()) {
  const today = getDateKey(date);
  if (quest.availableFrom && today < quest.availableFrom) {
    return false;
  }
  if (quest.availableUntil && today > quest.availableUntil) {
    return false;
  }
  return true;
}

function isQuestVisible(quest) {
  if (!isQuestWithinActivePeriod(quest)) {
    return false;
  }
  if (!normalizeQuestScheduleDays(quest.scheduleDays).includes(getJapanDayOfWeek())) {
    return false;
  }
  if (quest.frequency === "once") {
    return !isQuestCompleted(quest);
  }
  return true;
}

function getQuestPeriodLabel(quest) {
  const from = normalizeDateKeyInput(quest.availableFrom);
  const until = normalizeDateKeyInput(quest.availableUntil);
  if (from && until) {
    return `期間 ${formatDateKeyShort(from)}〜${formatDateKeyShort(until)}`;
  }
  if (from) {
    return `${formatDateKeyShort(from)}から`;
  }
  if (until) {
    return `${formatDateKeyShort(until)}まで`;
  }
  return "";
}

function getQuestPeriodStatus(quest, date = new Date()) {
  const from = normalizeDateKeyInput(quest.availableFrom);
  const until = normalizeDateKeyInput(quest.availableUntil);
  if (!from && !until) {
    return null;
  }

  const today = getDateKey(date);
  if (from && today < from) {
    return { key: "upcoming", label: "開始前" };
  }
  if (until && today > until) {
    return { key: "ended", label: "終了済み" };
  }
  return { key: "active", label: "開催中" };
}

function sortQuestsForDisplay(quests) {
  const originalOrder = new Map(quests.map((quest, index) => [quest.id, index]));
  return [...quests].sort((a, b) => {
    const completedDiff = Number(isQuestCompleted(a)) - Number(isQuestCompleted(b));
    if (completedDiff !== 0) {
      return completedDiff;
    }

    const priorityDiff = (QUEST_PRIORITY_ORDER[a.priority] ?? QUEST_PRIORITY_ORDER.medium) - (QUEST_PRIORITY_ORDER[b.priority] ?? QUEST_PRIORITY_ORDER.medium);
    if (priorityDiff !== 0) {
      return priorityDiff;
    }

    return (originalOrder.get(a.id) ?? 0) - (originalOrder.get(b.id) ?? 0);
  });
}

function getVisibleQuests() {
  return sortQuestsForDisplay(getAllQuests().filter(isQuestVisible));
}

function getVisibleQuestsByCategory(category) {
  return sortQuestsForDisplay(getAllQuests().filter((quest) => isQuestVisible(quest) && quest.category === category));
}

function getDailyRequiredQuestSummary() {
  const quests = getVisibleQuestsByCategory("daily_required");
  const completedCount = quests.filter(isQuestCompleted).length;
  const totalCount = quests.length;
  return {
    completedCount,
    totalCount,
    remainingCount: Math.max(0, totalCount - completedCount),
    progressPercent: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
    isComplete: totalCount > 0 && completedCount === totalCount,
  };
}

function getIncompleteDailyRequiredQuests() {
  return getVisibleQuestsByCategory("daily_required").filter((quest) => !isQuestCompleted(quest));
}

function getTimeValueInMinutes(value) {
  const match = String(value || "").match(/^(\d{2}):(\d{2})$/);
  if (!match) {
    return 0;
  }
  return Number(match[1]) * 60 + Number(match[2]);
}

function markDailyReminderNotificationRead(dateKey = getDateKey()) {
  const sourceId = `daily-reminder:${dateKey}`;
  const readAt = new Date().toISOString();
  let changed = false;
  appNotifications = appNotifications.map((item) => {
    if (!item.readAt && item.sourceId === sourceId) {
      changed = true;
      return { ...item, readAt };
    }
    return item;
  });
  if (changed) {
    saveAppNotifications();
    renderNotificationCenter();
  }
}

function checkDailyQuestReminder(date = new Date()) {
  if (!appStarted || isParentMode) {
    return false;
  }
  const settings = normalizeNotificationSettings(notificationSettings);
  const dateKey = getDateKey(date);
  const remainingQuests = getIncompleteDailyRequiredQuests();
  if (!settings.dailyReminderEnabled || remainingQuests.length === 0) {
    if (remainingQuests.length === 0) {
      markDailyReminderNotificationRead(dateKey);
    }
    return false;
  }

  const parts = getJapanDateTimeParts(date);
  const currentMinutes = Number(parts.hour) * 60 + Number(parts.minute);
  if (currentMinutes < getTimeValueInMinutes(settings.dailyReminderTime)) {
    return false;
  }

  const questNames = remainingQuests.slice(0, 2).map((quest) => quest.title);
  const moreCount = Math.max(0, remainingQuests.length - questNames.length);
  const message = `${questNames.join("・")}${moreCount > 0 ? ` ほか${moreCount}件` : ""}`;
  return Boolean(addAppNotification({
    sourceId: `daily-reminder:${dateKey}`,
    type: "daily",
    title: `今日の任務が${remainingQuests.length}件残っています`,
    message,
    action: "daily-quests",
    notifyDevice: true,
    deviceKind: "daily",
  }));
}

function formatBonusRewardText(xp, gold) {
  return [
    xp > 0 ? `XP +${formatNumber(xp)}` : "",
    gold > 0 ? `Gold +${formatNumber(gold)}` : "",
  ].filter(Boolean).join(" / ");
}

function getPlayerAttackDamage() {
  return 1 + Math.floor(getLevel(progress.xp) / 2);
}

function applyBossQuestDamage(completedAt = new Date()) {
  const boss = getBossInfo(bossState.defeatedCount);
  const damage = Math.min(getPlayerAttackDamage(), Math.max(0, bossState.currentHp));
  const nextHp = Math.max(0, bossState.currentHp - damage);

  if (nextHp > 0) {
    bossState = {
      ...bossState,
      currentHp: nextHp,
      lastDamage: damage,
    };
    saveBossState();
    return {
      damaged: true,
      defeated: false,
      damage,
      boss,
      remainingHp: nextHp,
    };
  }

  const previousLevel = getLevel(progress.xp);
  const nextXp = progress.xp + boss.rewardXp;
  const nextLevel = getLevel(nextXp);
  progress = {
    ...progress,
    xp: nextXp,
    gold: progress.gold + boss.rewardGold,
    totalGoldEarned: Math.max(0, progress.totalGoldEarned || progress.gold || 0) + boss.rewardGold,
    titleHistory: updateTitleHistory(progress.titleHistory, previousLevel, nextLevel, completedAt.toISOString()),
  };

  const isFirstCycleAlly = bossState.defeatedCount < BOSS_DEFINITIONS.length;
  const isNewAlly = isFirstCycleAlly && recordAllyJoinedDate(boss.id, completedAt);

  const defeatedCount = bossState.defeatedCount + 1;
  const unlocksChapter2 = isNewAlly && defeatedCount === 10 && localStorage.getItem(CHAPTER2_UNLOCK_SHOWN_KEY) !== "true";
  if (defeatedCount >= 10) {
    localStorage.setItem(CHAPTER2_UNLOCKED_KEY, "true");
  }
  const nextBoss = getBossInfo(defeatedCount);
  bossState = normalizeBossState({
    defeatedCount,
    currentHp: nextBoss.maxHp,
    lastDamage: damage,
  });
  saveBossState();

  return {
    damaged: true,
    defeated: true,
    damage,
    boss,
    rewardXp: boss.rewardXp,
    rewardGold: boss.rewardGold,
    isNewAlly,
    unlocksChapter2,
    nextBoss,
    unlockedAreaName: defeatedCount < WORLD_AREAS.length ? WORLD_AREAS[defeatedCount] : "",
  };
}

function applyDailyAdventureClearBonus(completedAt = new Date()) {
  const summary = getDailyRequiredQuestSummary();
  const today = getDateKey(completedAt);
  if (!summary.isComplete || localStorage.getItem(DAILY_CLEAR_BONUS_DATE_KEY) === today) {
    return {
      cleared: false,
      xp: 0,
      gold: 0,
    };
  }

  const settings = normalizeDailyClearBonusSettings(dailyClearBonusSettings);
  const bonusXp = settings.enabled ? settings.xp : 0;
  const bonusGold = settings.enabled ? settings.gold : 0;
  const previousLevel = getLevel(progress.xp);
  const nextXp = progress.xp + bonusXp;
  const nextLevel = getLevel(nextXp);
  localStorage.setItem(DAILY_CLEAR_BONUS_DATE_KEY, today);

  progress = {
    ...progress,
    xp: nextXp,
    gold: progress.gold + bonusGold,
    totalGoldEarned: Math.max(0, progress.totalGoldEarned || progress.gold || 0) + bonusGold,
    titleHistory: updateTitleHistory(progress.titleHistory, previousLevel, nextLevel, completedAt.toISOString()),
  };

  return {
    cleared: true,
    xp: bonusXp,
    gold: bonusGold,
  };
}

function getQuestCategoryLabel(category) {
  if (category === "challenge") {
    return "追加依頼";
  }
  return "毎日クエスト";
}

function getQuestCategoryFlavor(category) {
  if (category === "challenge") {
    return {
      kicker: "追加依頼",
      emptyTitle: "追加依頼はまだありません",
      emptyText: "余力がある日に挑戦できます。ギルドマスターに依頼を作ってもらいましょう。",
    };
  }
  return {
    kicker: "今日の任務",
    emptyTitle: "任務はまだありません",
    emptyText: "ギルドマスターに今日の任務を作ってもらいましょう。",
  };
}

function getQuestTypeLabel(type) {
  if (type === "urgent") {
    return "緊急";
  }
  if (type === "boss") {
    return "仲間";
  }
  return "";
}

function getScheduleDaysLabel(scheduleDays) {
  const days = normalizeQuestScheduleDays(scheduleDays);
  if (isEverydaySchedule(days)) {
    return "毎日";
  }
  return days.map((day) => WEEKDAY_LABELS[day]).join("・");
}

function getQuestFrequencyLabel(frequency, scheduleDays = []) {
  const scheduleLabel = getScheduleDaysLabel(scheduleDays);
  if (frequency === "once") {
    return scheduleLabel === "毎日" ? "単発" : `単発 / ${scheduleLabel}`;
  }
  if (frequency === "weekly") {
    return scheduleLabel === "毎日" ? "毎週" : `毎週 / ${scheduleLabel}`;
  }
  if (frequency === "weekday") {
    return scheduleLabel;
  }
  return scheduleLabel;
}

function getQuestPriorityLabel(priority) {
  if (priority === "high") {
    return "優先 高";
  }
  if (priority === "low") {
    return "優先 低";
  }
  return "優先 中";
}

function getStatLabel(stat) {
  const labels = {
    STR: "力",
    INT: "賢さ",
    END: "忍耐力",
    DEX: "器用さ",
  };
  return labels[stat] || labels.END;
}

function getCharacterTypeLabelByStat(stat) {
  const labels = {
    STR: "勇者タイプ",
    INT: "賢者タイプ",
    END: "守護者タイプ",
    DEX: "技巧者タイプ",
  };
  return labels[stat] || labels.STR;
}

function getSubTitle(stats) {
  const normalizedStats = normalizeStats(stats);
  const entries = Object.entries(normalizedStats);
  const maxValue = Math.max(...entries.map(([, value]) => value));
  const strongestStats = entries.filter(([, value]) => value === maxValue).map(([stat]) => stat);

  if (strongestStats.length !== 1) {
    return {
      name: "バランスの冒険者",
      strongestStat: "",
    };
  }

  const titles = {
    STR: "力の冒険者",
    INT: "学びの冒険者",
    END: "継続の冒険者",
    DEX: "器用な冒険者",
  };

  return {
    name: titles[strongestStats[0]],
    strongestStat: strongestStats[0],
  };
}

function getPrimaryStat(stats) {
  const normalizedStats = normalizeStats(stats);
  const entries = Object.entries(normalizedStats);
  const maxValue = Math.max(...entries.map(([, value]) => value));
  const strongestStats = entries.filter(([, value]) => value === maxValue).map(([stat]) => stat);

  return strongestStats.length === 1 ? strongestStats[0] : "BALANCED";
}

function getCharacterClass(stats) {
  return getMainStat(stats).toLowerCase();
}

const characterTypeInfo = {
  STR: {
    label: "勇者タイプ",
    desc: "行動力で道を切りひらく冒険者。",
  },
  INT: {
    label: "賢者タイプ",
    desc: "考える力で謎を解く知恵の冒険者。",
  },
  END: {
    label: "守護者タイプ",
    desc: "続ける力で仲間を支える冒険者。",
  },
  DEX: {
    label: "技巧者タイプ",
    desc: "工夫する力で道具を使いこなす冒険者。",
  },
};

function getCharacterTypeInfo(stats) {
  return characterTypeInfo[getMainStat(stats)] || characterTypeInfo.STR;
}

function getCharacterTypeLabel(stats) {
  return getCharacterTypeInfo(stats).label;
}

function getMainStat(stats) {
  const normalizedStats = normalizeStats(stats);
  const recentStatHistory = normalizeRecentStatHistory(progress?.recentStatHistory);
  const hasBaseStats = STAT_KEYS.some((stat) => normalizedStats[stat] > 0);
  const hasRecentStats = recentStatHistory.length > 0;

  if (!hasBaseStats && !hasRecentStats) {
    return "STR";
  }

  const scores = Object.fromEntries(
    STAT_KEYS.map((stat) => {
      const recentCount = recentStatHistory.filter((recentStat) => recentStat === stat).length;
      return [stat, normalizedStats[stat] + recentCount * RECENT_STAT_BONUS];
    }),
  );
  const maxScore = Math.max(...STAT_KEYS.map((stat) => scores[stat]));

  return STAT_KEYS.find((stat) => scores[stat] === maxScore) || "STR";
}

function getCharacterEvolutionStage(level) {
  const safeLevel = Math.max(1, Math.floor(Number(level) || 1));
  return (
    characterEvolutionStages.find((stage) => safeLevel >= stage.minLevel && safeLevel <= stage.maxLevel) ||
    characterEvolutionStages[characterEvolutionStages.length - 1]
  );
}

function getCharacterStageName(level) {
  const stage = getCharacterEvolutionStage(level);
  return `stage-${stage.stage}`;
}

function getNextEvolutionLevel(level) {
  const currentStage = getCharacterEvolutionStage(level);
  const nextStage = characterEvolutionStages.find((stage) => stage.stage === currentStage.stage + 1);
  return nextStage ? nextStage.minLevel : null;
}

function getCharacterEvolutionLabel(level) {
  const stage = getCharacterEvolutionStage(level);
  return `stage${stage.stage} ${stage.label}`;
}

function getNextEvolutionLabel(level) {
  const nextLevel = getNextEvolutionLevel(level);
  if (!nextLevel) {
    return "最終段階";
  }
  return `あと${Math.max(0, nextLevel - level)}Lv`;
}

function getCharacterImagePath(level, stats) {
  const stage = getCharacterEvolutionStage(level);
  return `./assets/characters/${getCharacterClass(stats)}-stage-${stage.stage}.png`;
}

function getFallbackCharacterImageStages(stage) {
  return characterImageStages.filter((imageStage) => imageStage <= stage).sort((a, b) => b - a);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const FURIGANA_TERMS = [
  ["今日の冒険", "きょうのぼうけん"],
  ["今日の任務", "きょうのにんむ"],
  ["冒険データ", "ぼうけんデータ"],
  ["冒険者", "ぼうけんしゃ"],
  ["冒険", "ぼうけん"],
  ["任務", "にんむ"],
  ["達成済み", "たっせいずみ"],
  ["達成", "たっせい"],
  ["経験値", "けいけんち"],
  ["ゴールド", "ごーるど"],
  ["称号", "しょうごう"],
  ["現在", "げんざい"],
  ["進化", "しんか"],
  ["段階", "だんかい"],
  ["次の", "つぎの"],
  ["成長", "せいちょう"],
  ["実績", "じっせき"],
  ["仲間", "なかま"],
  ["図鑑", "ずかん"],
  ["必須", "ひっす"],
  ["挑戦", "ちょうせん"],
  ["完了", "かんりょう"],
  ["交換", "こうかん"],
  ["申請", "しんせい"],
  ["報酬", "ほうしゅう"],
  ["必要", "ひつよう"],
  ["不足", "ふそく"],
  ["連続", "れんぞく"],
  ["最高記録", "さいこうきろく"],
  ["記録", "きろく"],
  ["週間", "しゅうかん"],
  ["管理", "かんり"],
  ["設定", "せってい"],
  ["保存", "ほぞん"],
  ["通知", "つうち"],
  ["ご褒美", "ごほうび"],
  ["親", "おや"],
  ["子ども", "こども"],
  ["名前", "なまえ"],
  ["表示", "ひょうじ"],
  ["ログイン", "ろぐいん"],
  ["音量", "おんりょう"],
  ["効果音", "こうかおん"],
  ["再生", "さいせい"],
  ["クエスト", "くえすと"],
].sort((a, b) => b[0].length - a[0].length);

const FURIGANA_TERM_MAP = new Map(FURIGANA_TERMS);
const FURIGANA_PATTERN = new RegExp(FURIGANA_TERMS.map(([term]) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");

function isFuriganaEnabled() {
  return normalizeAppSettings(appSettings, progress.name).furiganaEnabled;
}

function renderFuriganaHtml(text) {
  return escapeHtml(text).replace(FURIGANA_PATTERN, (match) => {
    const reading = FURIGANA_TERM_MAP.get(match);
    return reading ? `<ruby>${escapeHtml(match)}<rt>${escapeHtml(reading)}</rt></ruby>` : escapeHtml(match);
  });
}

function shouldSkipFuriganaNode(node) {
  const parent = node.parentElement;
  if (!parent || !node.nodeValue.trim() || !FURIGANA_PATTERN.test(node.nodeValue)) {
    FURIGANA_PATTERN.lastIndex = 0;
    return true;
  }
  FURIGANA_PATTERN.lastIndex = 0;
  return Boolean(parent.closest("ruby, rt, script, style, textarea, input, select, option, svg, canvas, [data-no-furigana]"));
}

function enhanceFurigana(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return shouldSkipFuriganaNode(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }
  nodes.forEach((node) => {
    const template = document.createElement("template");
    template.innerHTML = renderFuriganaHtml(node.nodeValue);
    node.replaceWith(template.content);
  });
}

function applyFuriganaMode() {
  const enabled = isFuriganaEnabled();
  document.body.classList.toggle("is-furigana-mode", enabled);
  if (enabled) {
    enhanceFurigana();
  }
}

function getLevel(xp) {
  return getLevelInfo(xp).level;
}

function getRequiredXpForLevel(level) {
  return 100 + (Math.max(1, level) - 1) * 50;
}

function getLevelInfo(xp) {
  const safeXp = Math.max(0, Math.floor(Number(xp) || 0));
  let level = 1;
  let levelStartXp = 0;
  let requiredXp = getRequiredXpForLevel(level);

  while (safeXp >= levelStartXp + requiredXp) {
    levelStartXp += requiredXp;
    level += 1;
    requiredXp = getRequiredXpForLevel(level);
  }

  const progressXp = safeXp - levelStartXp;

  return {
    level,
    levelStartXp,
    requiredXp,
    progressXp,
    progressPercent: Math.min(100, Math.max(0, Math.floor((progressXp / requiredXp) * 100))),
    xpToNext: requiredXp - progressXp,
  };
}

function getTitle(level) {
  return TITLES.find((title) => title.level === level) || TITLES[TITLES.length - 1];
}

function createTitleHistoryItem(level, achievedAt = new Date().toISOString()) {
  const title = getTitle(level);
  return {
    level,
    name: title.name,
    desc: title.desc,
    achievedAt,
  };
}

function updateTitleHistory(history, previousLevel, nextLevel, achievedAt) {
  const previousTitle = getTitle(previousLevel);
  const nextTitle = getTitle(nextLevel);
  const normalizedHistory = history.map(normalizeTitleHistoryItem).filter(Boolean);

  if (previousTitle.name === nextTitle.name) {
    return normalizedHistory;
  }

  const previousEntry =
    normalizedHistory.find((item) => item.name === previousTitle.name) || createTitleHistoryItem(previousLevel, achievedAt);
  return [
    createTitleHistoryItem(nextLevel, achievedAt),
    previousEntry,
    ...normalizedHistory.filter((item) => item.name !== nextTitle.name && item.name !== previousTitle.name),
  ].slice(0, 20);
}

function getTodayGrowth() {
  const today = getDateKey();
  return progress.activityLog
    .filter((item) => item.dateKey === today)
    .reduce(
      (summary, item) => ({
        completed: summary.completed + 1,
        xp: summary.xp + item.xpReward,
        gold: summary.gold + item.goldReward,
      }),
      { completed: 0, xp: 0, gold: 0 },
    );
}

function getWeeklyReport() {
  const weekStart = getWeekKey();
  const weeklyLogs = progress.activityLog.filter((item) => {
    const diff = getDayDifference(weekStart, item.dateKey);
    return diff >= 0 && diff < 7;
  });

  return weeklyLogs.reduce(
    (summary, item) => {
      const stat = ["STR", "INT", "END", "DEX"].includes(item.stat) ? item.stat : inferQuestStat({ title: item.questTitle });
      return {
        completed: summary.completed + 1,
        xp: summary.xp + item.xpReward,
        gold: summary.gold + item.goldReward,
        stats: {
          ...summary.stats,
          [stat]: summary.stats[stat] + 1,
        },
      };
    },
    {
      completed: 0,
      xp: 0,
      gold: 0,
      stats: {
        STR: 0,
        INT: 0,
        END: 0,
        DEX: 0,
      },
    },
  );
}

function formatWeeklyStatGrowth(stats) {
  const entries = ["STR", "INT", "END", "DEX"]
    .map((stat) => ({ stat, value: stats[stat] || 0 }))
    .filter((item) => item.value > 0);

  if (entries.length === 0) {
    return "まだありません";
  }

  return entries.map((item) => `${getStatLabel(item.stat)} +${item.value}`).join(" / ");
}

function createWeeklyReportHistoryItem(report) {
  const weekStart = getWeekKey();
  const stats = normalizeStats(report.stats);
  return {
    weekStart,
    weekEnd: getWeekEndKey(weekStart),
    completed: report.completed,
    xp: report.xp,
    gold: report.gold,
    stats,
    statTotal: stats.STR + stats.INT + stats.END + stats.DEX,
    loginStreak: progress.loginStreak || 0,
    savedAt: new Date().toISOString(),
  };
}

function updateWeeklyReportHistory(report) {
  const item = createWeeklyReportHistoryItem(report);
  const hasRecord = item.completed > 0 || item.xp > 0 || item.gold > 0 || item.statTotal > 0;
  if (!hasRecord) {
    return;
  }

  weeklyReportHistory = [
    item,
    ...weeklyReportHistory.filter((historyItem) => historyItem.weekStart !== item.weekStart),
  ]
    .sort((a, b) => a.weekStart.localeCompare(b.weekStart))
    .slice(-12);
  saveWeeklyReportHistory();
}

function getEstimatedQuestCountToLevel(xp) {
  const averageXp =
    getAllQuests().reduce((total, quest) => total + quest.xpReward, 0) / Math.max(getAllQuests().length, 1);
  return Math.max(1, Math.ceil(getXpToNextLevel(xp) / Math.max(averageXp, 1)));
}

function renderQuestRewardBadges(quest) {
  return `
    <span class="reward-badge">${renderCompactStatValue(quest.xpReward, "XP", "+")}</span>
    ${quest.goldReward > 0 ? `<span class="reward-badge">${renderCompactStatValue(quest.goldReward, "Gold", "+")}</span>` : ""}
    <span class="stat-reward-badge stat-${quest.stat}">${getStatLabel(quest.stat)} +1</span>
  `;
}

function makeAchievement(id, name, description, conditionText, icon, isUnlocked, getProgress = null, meta = {}) {
  return {
    id,
    title: name,
    name,
    displayTitle: meta.displayTitle || name,
    description: description.includes(conditionText) ? description : `${description}（${conditionText}）`,
    category: meta.category || id.split("-")[0] || "general",
    conditionType: meta.conditionType || id.split("-")[0] || "custom",
    targetValue: meta.targetValue ?? null,
    rewardXP: meta.rewardXP || 0,
    rewardGold: meta.rewardGold || 0,
    condition: conditionText,
    conditionText,
    icon,
    isUnlocked,
    getProgress,
  };
}

function getAchievementDisplayTitle(achievement) {
  return achievement.displayTitle || achievement.name || achievement.title;
}

function getAchievementConditionText(achievement) {
  return achievement.conditionText || achievement.requirementText || achievement.condition || "";
}

function getAchievementDescriptionText(achievement) {
  const conditionText = getAchievementConditionText(achievement);
  let description = String(achievement.description || "").trim();
  if (conditionText) {
    description = description
      .replace(`（${conditionText}）`, "")
      .replace(`(${conditionText})`, "");
  }

  description = description
    .replace(/[（(][^）)]*(?:回|日|XP|G|Lv|レベル|達成|到達|ログイン|交換|週間|週|曜日|朝|夜)[^）)]*[）)]/g, "")
    .trim();

  if (description && !/[。.!！?？]$/.test(description)) {
    return `${description}。`;
  }
  return description;
}

function getAchievementLibraryCategory(achievement) {
  const category = achievement.category || "";
  const conditionType = achievement.conditionType || "";
  const id = achievement.id || "";

  if (["quest", "daily", "challenge", "weekday"].includes(category) || id.startsWith("weekday-")) {
    return "adventure";
  }
  if (["login-streak", "login-total", "weekly-report", "time"].includes(category)) {
    return "continuation";
  }
  if (["xp", "level"].includes(category)) {
    return "growth";
  }
  if (category === "gold" || category === "reward") {
    return "treasure";
  }
  if (category === "stats" || category === "character-type" || conditionType.startsWith("stat-") || conditionType.startsWith("type-")) {
    return "learning";
  }
  if (category === "special") {
    return "special";
  }
  return "special";
}

const ACHIEVEMENT_LIBRARY_CATEGORIES = [
  { id: "adventure", name: "冒険の記録" },
  { id: "continuation", name: "継続の記録" },
  { id: "learning", name: "学びと能力の記録" },
  { id: "growth", name: "成長の記録" },
  { id: "treasure", name: "財宝の記録" },
  { id: "special", name: "特別な記録" },
];

function getAchievementName(names, target, index, fallback) {
  if (typeof names === "function") {
    return names(target, index);
  }
  if (Array.isArray(names) && names[index]) {
    return names[index];
  }
  return fallback;
}

function getAchievementDisplayName(prefix, target, fallbackName) {
  const questNames = {
    1: "はじめての冒険",
    5: "冒険の第一歩",
    10: "クエスト見習い",
    20: "駆け出し依頼人",
    30: "依頼に応える者",
    50: "信頼される冒険者",
    75: "ギルドの有望株",
    100: "ギルドの新星",
    150: "頼れる依頼請負人",
    200: "熟練の冒険者",
    300: "百戦錬磨の旅人",
    400: "ギルドの柱",
    500: "伝説への道",
    750: "王都に響く名声",
    1000: "ギルドの英雄",
    1500: "大陸を渡る英雄",
    2000: "伝説の依頼王",
  };
  const dailyNames = {
    1: "今日の任務を終えた者",
    2: "二日の努力",
    3: "努力の見習い",
    5: "習慣の芽",
    7: "毎日の勇者",
    10: "日課を守る者",
    14: "毎日の探求者",
    21: "三週間の誓い",
    30: "継続の守護者",
    45: "習慣の騎士",
    60: "六十日の守り手",
    90: "季節を越える者",
    100: "不屈の冒険者",
    150: "日々を刻む英雄",
    200: "生活の賢者",
    300: "毎日の伝説",
  };
  const challengeNames = {
    1: "追加依頼の一歩",
    3: "小さな助っ人",
    5: "ギルドの助っ人",
    10: "頼れる仲間",
    20: "支え合う冒険者",
    30: "依頼を広げる者",
    50: "ギルドの支え手",
    75: "頼もしき支援者",
    100: "追加依頼の名手",
    150: "縁の下の英雄",
    200: "伝説のサポーター",
    300: "王国の支援者",
    500: "支えの大英雄",
  };
  const loginStreakNames = {
    2: "また来た冒険者",
    3: "続ける力",
    5: "ギルドの常連",
    7: "習慣の芽",
    10: "十日の足あと",
    14: "毎日の探求者",
    21: "三週間の旅人",
    30: "継続の守護者",
    45: "続ける騎士",
    60: "習慣の達人",
    90: "季節を越える者",
    100: "不屈の冒険者",
    150: "日々の英雄",
    200: "帰還の伝説",
  };
  const rewardNames = {
    1: "はじめての宝箱",
    2: "小さな楽しみ",
    3: "願いを選ぶ者",
    5: "ご褒美ハンター",
    7: "楽しみの旅人",
    10: "交換の達人",
    15: "宝箱の常連",
    20: "願いの集め手",
    30: "楽しみ上手",
    40: "夢を叶える者",
    50: "願いを叶える者",
    75: "宝物庫の番人",
    100: "ご褒美の英雄",
  };
  const goldNames = {
    100: "初めての財宝",
    300: "小さな金貨袋",
    500: "金貨集めの達人",
    1000: "宝物の番人",
    2000: "金庫の守り手",
    3000: "黄金の旅商人",
    5000: "王国の富豪",
    7500: "金貨の賢者",
    10000: "黄金ギルドの主",
    15000: "宝物庫の支配者",
    20000: "黄金王への道",
    30000: "金貨王",
    50000: "伝説の大富豪",
  };
  const xpNames = {
    100: "はじめての経験",
    300: "成長の芽",
    500: "小さな成長",
    1000: "学びの光",
    2000: "努力の結晶",
    3000: "知恵の旅人",
    5000: "成長の証",
    7500: "経験を積む者",
    10000: "経験の旅人",
    15000: "学びの騎士",
    20000: "経験の賢者",
    30000: "知恵の冒険者",
    50000: "伝説の経験者",
  };
  const levelNames = {
    2: "レベルアップの音",
    5: "若き冒険者",
    10: "一人前の冒険者",
    15: "旅立ちの騎士",
    20: "熟練の旅人",
    25: "頼れる先輩",
    30: "中堅ギルド員",
    40: "名高き冒険者",
    50: "英雄候補",
    60: "熟練の英雄",
    75: "伝説の入口",
    85: "伝説級冒険者",
    100: "伝説の勇者",
  };
  const loginTotalNames = {
    1: "ギルド初訪問",
    3: "三度目の帰還",
    5: "いつもの顔",
    10: "常連冒険者",
    20: "ギルドの仲間",
    30: "ギルドの住人",
    60: "季節の旅人",
    100: "百日の記録者",
    150: "長旅の仲間",
    200: "大陸の常連",
    365: "年間冒険者",
  };
  const maps = {
    quest: questNames,
    daily: dailyNames,
    challenge: challengeNames,
    "login-streak": loginStreakNames,
    reward: rewardNames,
    gold: goldNames,
    xp: xpNames,
    level: levelNames,
    "login-total": loginTotalNames,
  };
  return maps[prefix]?.[target] || fallbackName;
}

function makeMilestoneAchievements({ prefix, milestones, names, description, conditionLabel, icon, getCurrent, unit, category, conditionType }) {
  return milestones.map((target, index) => {
    const name = getAchievementName(names, target, index, `${conditionLabel}${target}${unit}`);
    return makeAchievement(
      `${prefix}-${target}`,
      name,
      description,
      `${conditionLabel}${target}${unit}`,
      icon,
      (ctx) => getCurrent(ctx) >= target,
      (ctx) => ({ current: getCurrent(ctx), target, unit }),
      {
        category: category || prefix,
        conditionType: conditionType || prefix,
        targetValue: target,
        displayTitle: getAchievementDisplayName(prefix, target, name),
      },
    );
  });
}

function makeCollectibleTitle(id, name, description, conditionText, icon, isUnlocked, getProgress = null) {
  return {
    id,
    name,
    description,
    conditionText,
    icon,
    isUnlocked,
    getProgress,
  };
}

const ACHIEVEMENTS = [
  ...makeMilestoneAchievements({
    prefix: "quest",
    milestones: [1, 5, 10, 20, 30, 50, 75, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000],
    names: (target) => (target === 1 ? "最初の依頼" : `クエスト${target}回の記録`),
    description: "クエスト達成を積み重ねた証",
    conditionLabel: "クエスト達成 ",
    icon: "📜",
    getCurrent: (ctx) => ctx.questTotal,
    unit: "回",
  }),
  ...makeMilestoneAchievements({
    prefix: "daily",
    milestones: [1, 2, 3, 5, 7, 10, 14, 21, 30, 45, 60, 90, 100, 150, 200, 300],
    names: (target) => (target === 1 ? "今日の任務完了" : `毎日クエスト${target}回`),
    description: "毎日クエストをやり遂げた証",
    conditionLabel: "毎日クエスト達成 ",
    icon: "🛡️",
    getCurrent: (ctx) => ctx.dailyRequiredTotal,
    unit: "日",
  }),
  ...makeMilestoneAchievements({
    prefix: "challenge",
    milestones: [1, 3, 5, 10, 20, 30, 50, 75, 100, 150, 200, 300, 500],
    names: (target) => (target === 1 ? "追加依頼の一歩" : `チャレンジ${target}回`),
    description: "チャレンジクエストへ挑戦した証",
    conditionLabel: "チャレンジ達成 ",
    icon: "⚔️",
    getCurrent: (ctx) => ctx.challengeTotal,
    unit: "回",
  }),
  ...makeMilestoneAchievements({
    prefix: "login-streak",
    milestones: [2, 3, 5, 7, 10, 14, 21, 30, 45, 60, 90, 100, 150, 200],
    names: (target) => `連続ログイン${target}日`,
    description: "アプリを続けて開いた証",
    conditionLabel: "連続ログイン ",
    icon: "🏰",
    getCurrent: (ctx) => ctx.loginStreak,
    unit: "日",
  }),
  ...makeMilestoneAchievements({
    prefix: "reward",
    milestones: [1, 2, 3, 5, 7, 10, 15, 20, 30, 40, 50, 75, 100],
    names: (target) => (target === 1 ? "はじめての交換" : `ご褒美交換${target}回`),
    description: "Goldをご褒美に交換した証",
    conditionLabel: "ご褒美交換 ",
    icon: "🎁",
    getCurrent: (ctx) => ctx.rewardExchangeCount,
    unit: "回",
  }),
  ...makeMilestoneAchievements({
    prefix: "gold",
    milestones: [100, 300, 500, 1000, 2000, 3000, 5000, 7500, 10000, 15000, 20000, 30000, 50000],
    names: (target) => `Gold ${target}Gの記録`,
    description: "Goldを集めた証",
    conditionLabel: "累計Gold ",
    icon: "🪙",
    getCurrent: (ctx) => ctx.totalGoldEarned,
    unit: "G",
  }),
  ...makeMilestoneAchievements({
    prefix: "xp",
    milestones: [100, 300, 500, 1000, 2000, 3000, 5000, 7500, 10000, 15000, 20000, 30000, 50000],
    names: (target) => `XP ${target}の記録`,
    description: "経験値を積み重ねた証",
    conditionLabel: "累計XP ",
    icon: "✨",
    getCurrent: (ctx) => ctx.xp,
    unit: "XP",
  }),
  ...["STR", "INT", "END", "DEX"].flatMap((stat) =>
    makeMilestoneAchievements({
      prefix: `stat-${stat.toLowerCase()}`,
      milestones: [5, 10, 20, 30, 50, 75, 100, 150, 200, 300],
      names: {
        STR: (target) => `力 ${target}`,
        INT: (target) => `賢さ ${target}`,
        END: (target) => `忍耐力 ${target}`,
        DEX: (target) => `器用さ ${target}`,
      }[stat],
      description: `${getStatLabel(stat)}を伸ばした証`,
      conditionLabel: `${getStatLabel(stat)} `,
      icon: { STR: "💪", INT: "📘", END: "🌿", DEX: "🔧" }[stat],
      getCurrent: (ctx) => ctx.stats[stat] || 0,
      unit: "",
    }),
  ),
  ...makeMilestoneAchievements({
    prefix: "weekly-report",
    milestones: [1, 2, 4, 8, 12, 16, 24, 36, 52],
    names: (target) => (target === 1 ? "はじめての週報" : `週間レポート${target}週`),
    description: "週間レポートを積み上げた証",
    conditionLabel: "週間レポート ",
    icon: "📚",
    getCurrent: (ctx) => ctx.weeklyReportCount,
    unit: "週",
  }),
  ...makeMilestoneAchievements({
    prefix: "level",
    milestones: [2, 5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 85, 100],
    names: (target) => `Lv${target}到達`,
    description: "レベルが上がった証",
    conditionLabel: "Lv",
    icon: "⭐",
    getCurrent: (ctx) => ctx.level,
    unit: "",
  }),
  ...makeMilestoneAchievements({
    prefix: "login-total",
    milestones: [1, 3, 5, 10, 20, 30, 60, 100, 150, 200, 365],
    names: (target) => (target === 1 ? "はじめてのログイン" : `累計ログイン${target}日`),
    description: "アプリを開き続けた証",
    conditionLabel: "累計ログイン ",
    icon: "🚪",
    getCurrent: (ctx) => ctx.totalLoginDays,
    unit: "日",
  }),
  ...makeMilestoneAchievements({
    prefix: "morning",
    milestones: [1, 5, 10, 30, 50, 100],
    names: (target) => `朝の冒険 ${target}回`,
    description: "朝の時間にクエストを達成した証",
    conditionLabel: "朝のクエスト達成 ",
    icon: "🌅",
    getCurrent: (ctx) => ctx.morningQuestCount,
    unit: "回",
    category: "time",
    conditionType: "morningQuestCount",
  }),
  ...makeMilestoneAchievements({
    prefix: "night",
    milestones: [1, 5, 10, 30, 50, 100],
    names: (target) => `夜の努力 ${target}回`,
    description: "夜にも落ち着いてクエストを達成した証",
    conditionLabel: "夜のクエスト達成 ",
    icon: "🌙",
    getCurrent: (ctx) => ctx.nightQuestCount,
    unit: "回",
    category: "time",
    conditionType: "nightQuestCount",
  }),
  ...makeMilestoneAchievements({
    prefix: "weekend",
    milestones: [1, 5, 10, 30, 50],
    names: (target) => `週末の冒険 ${target}回`,
    description: "週末にもクエストへ取り組んだ証",
    conditionLabel: "週末クエスト達成 ",
    icon: "🗓️",
    getCurrent: (ctx) => ctx.weekendQuestCount,
    unit: "回",
    category: "weekday",
    conditionType: "weekendQuestCount",
  }),
  ...["STR", "INT", "END", "DEX"].flatMap((stat) =>
    makeMilestoneAchievements({
      prefix: `type-${stat.toLowerCase()}`,
      milestones: [5, 20, 50],
      names: (target) => `${getCharacterTypeLabelByStat(stat)} Lv${target}`,
      description: `${getCharacterTypeLabelByStat(stat)}として成長した証`,
      conditionLabel: `${getCharacterTypeLabelByStat(stat)}でLv`,
      icon: { STR: "🗡️", INT: "📘", END: "🛡️", DEX: "🛠️" }[stat],
      getCurrent: (ctx) => (ctx.characterType === stat ? ctx.level : 0),
      unit: "",
      category: "character-type",
      conditionType: `type-${stat}`,
    }),
  ),
  ...makeMilestoneAchievements({
    prefix: "balance",
    milestones: [5, 10, 20, 30, 50, 75, 100],
    names: (target) => `四つの力 ${target}`,
    description: "4つの能力をバランスよく伸ばした証",
    conditionLabel: "全ステータス ",
    icon: "⚖️",
    getCurrent: (ctx) => Math.min(...STAT_KEYS.map((stat) => Number(ctx.stats[stat] || 0))),
    unit: "",
    category: "stats",
    conditionType: "balancedStats",
  }),
  makeAchievement(
    "special-first-adventurer",
    "はじめての冒険者",
    "最初の一歩を踏み出した証",
    "クエストを1回達成",
    "🌟",
    (ctx) => ctx.questTotal >= 1,
    (ctx) => ({ current: ctx.questTotal, target: 1, unit: "回" }),
    { category: "special", conditionType: "questTotal", targetValue: 1 },
  ),
  makeAchievement(
    "special-effort-apprentice",
    "努力の見習い",
    "毎日の任務に向き合い始めた証",
    "毎日クエストを7回達成",
    "🎒",
    (ctx) => ctx.dailyRequiredTotal >= 7,
    (ctx) => ({ current: ctx.dailyRequiredTotal, target: 7, unit: "回" }),
    { category: "special", conditionType: "dailyRequiredTotal", targetValue: 7 },
  ),
  makeAchievement(
    "special-everyday-hero",
    "毎日の勇者",
    "続ける力が冒険の力になった証",
    "連続達成7日",
    "🔥",
    (ctx) => ctx.questStreak >= 7,
    (ctx) => ({ current: ctx.questStreak, target: 7, unit: "日" }),
    { category: "special", conditionType: "questStreak", targetValue: 7 },
  ),
  makeAchievement(
    "special-little-sage",
    "小さな賢者",
    "考える力を大きく伸ばした証",
    "賢さ30到達",
    "📖",
    (ctx) => (ctx.stats.INT || 0) >= 30,
    (ctx) => ({ current: ctx.stats.INT || 0, target: 30, unit: "" }),
    { category: "special", conditionType: "stat-INT", targetValue: 30 },
  ),
  makeAchievement(
    "special-continuation-guardian",
    "継続の守護者",
    "続ける力を大きく伸ばした証",
    "忍耐力30到達",
    "🛡️",
    (ctx) => (ctx.stats.END || 0) >= 30,
    (ctx) => ({ current: ctx.stats.END || 0, target: 30, unit: "" }),
    { category: "special", conditionType: "stat-END", targetValue: 30 },
  ),
  makeAchievement(
    "special-clever-crafter",
    "工夫の技巧者",
    "工夫する力を大きく伸ばした証",
    "器用さ30到達",
    "🛠️",
    (ctx) => (ctx.stats.DEX || 0) >= 30,
    (ctx) => ({ current: ctx.stats.DEX || 0, target: 30, unit: "" }),
    { category: "special", conditionType: "stat-DEX", targetValue: 30 },
  ),
  makeAchievement(
    "special-guild-star",
    "ギルドの期待の星",
    "たくさんの依頼をこなして成長した証",
    "クエスト100回達成かつLv20到達",
    "🏅",
    (ctx) => ctx.questTotal >= 100 && ctx.level >= 20,
    (ctx) => ({ current: Math.min(ctx.questTotal, 100), target: 100, unit: "回" }),
    { category: "special", conditionType: "questAndLevel", targetValue: 100 },
  ),
  makeAchievement(
    "summer-perfect-attendance",
    "夏休み皆勤賞",
    "夏のあいだ、毎日ギルドで冒険した証",
    "7/20〜8/31に毎日1つ以上クエスト達成",
    "🌻",
    (ctx) => ctx.summerPerfectAttendance,
    (ctx) => ({ current: ctx.summerAttendanceDays, target: ctx.summerEventTotalDays, unit: "日" }),
    { category: "special", conditionType: "summerAttendance", targetValue: 43 },
  ),
  ...[1, 2, 3, 4, 5, 6, 0].map((weekday) =>
    makeAchievement(
      `weekday-${weekday}`,
      `${WEEKDAY_LABELS[weekday]}曜の冒険者`,
      `${WEEKDAY_LABELS[weekday]}曜日にもクエストを達成した証`,
      `${WEEKDAY_LABELS[weekday]}曜日にクエスト達成`,
      "🗓️",
      (ctx) => ctx.questWeekdays.includes(weekday),
      (ctx) => ({ current: ctx.questWeekdays.includes(weekday) ? 1 : 0, target: 1, unit: "回" }),
    ),
  ),
  makeAchievement(
    "weekday-all",
    "一週間制覇",
    "月曜から日曜まで、すべての曜日で達成した証",
    "全曜日でクエスト達成",
    "🏆",
    (ctx) => ctx.questWeekdays.length >= 7,
    (ctx) => ({ current: ctx.questWeekdays.length, target: 7, unit: "曜" }),
  ),
];

const COLLECTIBLE_TITLES = [
  makeCollectibleTitle(
    "first-adventurer",
    "はじめての冒険者",
    "最初のクエストを達成した証。",
    "クエストを1回達成",
    "🌟",
    (ctx) => ctx.questTotal >= 1 || ctx.unlockedAchievementIds.includes("special-first-adventurer"),
    (ctx) => ({ current: ctx.questTotal, target: 1, unit: "回" }),
  ),
  makeCollectibleTitle("effort-apprentice", "努力の見習い", "毎日の任務に向き合い始めた証。", "毎日クエスト7回達成", "🎒", (ctx) => ctx.dailyRequiredTotal >= 7, (ctx) => ({ current: ctx.dailyRequiredTotal, target: 7, unit: "回" })),
  makeCollectibleTitle("daily-hero", "毎日の勇者", "続ける力が冒険の力になった証。", "連続達成7日", "🔥", (ctx) => ctx.questStreak >= 7, (ctx) => ({ current: ctx.questStreak, target: 7, unit: "日" })),
  makeCollectibleTitle("homework-master", "宿題マスター", "やるべきことを積み重ねた証。", "毎日クエスト30回達成", "📚", (ctx) => ctx.dailyRequiredTotal >= 30, (ctx) => ({ current: ctx.dailyRequiredTotal, target: 30, unit: "回" })),
  makeCollectibleTitle("continuation-guardian", "継続の守護者", "続ける力を大きく伸ばした証。", "忍耐力30到達", "🛡️", (ctx) => (ctx.stats.END || 0) >= 30, (ctx) => ({ current: ctx.stats.END || 0, target: 30, unit: "" })),
  makeCollectibleTitle("wisdom-seeker", "知恵の探求者", "考える力を磨き続けた証。", "賢さ30到達", "📘", (ctx) => (ctx.stats.INT || 0) >= 30, (ctx) => ({ current: ctx.stats.INT || 0, target: 30, unit: "" })),
  makeCollectibleTitle("craft-trickster", "工夫の技巧者", "工夫する力を伸ばした証。", "器用さ30到達", "🛠️", (ctx) => (ctx.stats.DEX || 0) >= 30, (ctx) => ({ current: ctx.stats.DEX || 0, target: 30, unit: "" })),
  makeCollectibleTitle("brave-runner", "行動の勇者", "体を動かし、前へ進んだ証。", "力30到達", "🗡️", (ctx) => (ctx.stats.STR || 0) >= 30, (ctx) => ({ current: ctx.stats.STR || 0, target: 30, unit: "" })),
  makeCollectibleTitle("guild-star", "ギルドの期待の星", "依頼と成長を重ねた期待の星。", "クエスト100回かつLv20到達", "🏅", (ctx) => ctx.questTotal >= 100 && ctx.level >= 20, (ctx) => ({ current: Math.min(ctx.questTotal, 100), target: 100, unit: "回" })),
  makeCollectibleTitle("gold-keeper", "金貨の管理人", "Goldをこつこつ集めた証。", "累計Gold1000G", "🪙", (ctx) => ctx.totalGoldEarned >= 1000, (ctx) => ({ current: ctx.totalGoldEarned, target: 1000, unit: "G" })),
  makeCollectibleTitle("reward-hunter", "ご褒美ハンター", "楽しみを自分の力で手にした証。", "ご褒美交換5回", "🎁", (ctx) => ctx.rewardExchangeCount >= 5, (ctx) => ({ current: ctx.rewardExchangeCount, target: 5, unit: "回" })),
  makeCollectibleTitle("young-adventurer", "若き冒険者", "冒険者として大きく育った証。", "Lv10到達", "⭐", (ctx) => ctx.level >= 10, (ctx) => ({ current: ctx.level, target: 10, unit: "Lv" })),
  makeCollectibleTitle("veteran-adventurer", "熟練冒険者", "多くの経験を重ねた証。", "Lv50到達", "🏆", (ctx) => ctx.level >= 50, (ctx) => ({ current: ctx.level, target: 50, unit: "Lv" })),
  makeCollectibleTitle("legend-adventurer", "伝説級冒険者", "長い冒険を続けた証。", "Lv100到達", "👑", (ctx) => ctx.level >= 100, (ctx) => ({ current: ctx.level, target: 100, unit: "Lv" })),
  makeCollectibleTitle("morning-adventurer", "朝の冒険者", "朝から動き出せた証。", "朝のクエスト10回", "🌅", (ctx) => ctx.morningQuestCount >= 10, (ctx) => ({ current: ctx.morningQuestCount, target: 10, unit: "回" })),
  makeCollectibleTitle("night-effort", "夜の努力家", "夜にも落ち着いて進めた証。", "夜のクエスト10回", "🌙", (ctx) => ctx.nightQuestCount >= 10, (ctx) => ({ current: ctx.nightQuestCount, target: 10, unit: "回" })),
  makeCollectibleTitle("balanced-adventurer", "バランス冒険者", "4つの力をバランスよく伸ばした証。", "全ステータス20到達", "⚖️", (ctx) => Math.min(...STAT_KEYS.map((stat) => Number(ctx.stats[stat] || 0))) >= 20, (ctx) => ({ current: Math.min(...STAT_KEYS.map((stat) => Number(ctx.stats[stat] || 0))), target: 20, unit: "" })),
  makeCollectibleTitle("challenge-specialist", "追加依頼の達人", "できたら挑戦を積み重ねた証。", "チャレンジ50回達成", "⚔️", (ctx) => ctx.challengeTotal >= 50, (ctx) => ({ current: ctx.challengeTotal, target: 50, unit: "回" })),
  makeCollectibleTitle("summer-adventure-king", "夏の冒険王", "夏休みの特別な冒険を走りきった証。", "夏のチャレンジ40回", "🌻", (ctx) => ctx.summerEventCompleted, (ctx) => ({ current: ctx.summerChallengeCount, target: SUMMER_EVENT_CHALLENGE_TARGET, unit: "回" })),
];

const activeAchievementIds = new Set(ACHIEVEMENTS.map((achievement) => achievement.id));
const reconciledAchievements = unlockedAchievements.filter((id) => activeAchievementIds.has(id));
if (reconciledAchievements.length !== unlockedAchievements.length) {
  unlockedAchievements = reconciledAchievements;
  saveAchievements();
}

function getAchievementContext() {
  const stats = normalizeStats(progress.stats);
  const todayGrowth = getTodayGrowth();
  const questTotal = Math.max(
    progress.totalQuestCompletions || 0,
    progress.activityLog.length,
    progress.completedQuestIds.length,
  );
  const questWeekdays = normalizeNumberList(progress.questCompletedWeekdays, 0, 6);
  const totalGoldEarned = Math.max(progress.totalGoldEarned || 0, progress.gold || 0);
  const dailyRequiredTotal = Math.max(
    progress.totalDailyRequiredCompletions || 0,
    progress.activityLog.filter((item) => normalizeQuestCategory(item.category) === "daily_required").length,
  );
  const challengeTotal = Math.max(
    progress.totalChallengeCompletions || 0,
    progress.activityLog.filter((item) => normalizeQuestCategory(item.category) === "challenge").length,
  );
  const morningQuestCount = progress.activityLog.filter((item) => Number(item.completedHour) < 12).length;
  const nightQuestCount = progress.activityLog.filter((item) => Number(item.completedHour) >= 18).length;
  const summerEventProgress = getSummerEventProgress();
  const weekendQuestCount = progress.activityLog.filter((item) => {
    const date = new Date(`${item.dateKey}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
      return false;
    }
    const day = date.getDay();
    return day === 0 || day === 6;
  }).length;
  const recentQuestCount = (days) =>
    progress.activityLog.filter((item) => {
      const diff = getDayDifference(item.dateKey, getDateKey());
      return diff >= 0 && diff < days;
    }).length;

  return {
    questTotal,
    dailyRequiredTotal,
    challengeTotal,
    questStreak: progress.streak?.current || 0,
    loginStreak: progress.loginStreak || 0,
    totalLoginDays: progress.totalLoginDays || 0,
    xp: progress.xp || 0,
    totalGoldEarned,
    rewardExchangeCount: rewardHistory.length,
    level: getLevel(progress.xp),
    stats,
    characterType: getMainStat(stats),
    weeklyReportCount: weeklyReportHistory.length,
    questWeekdays,
    morningQuestCount,
    nightQuestCount,
    weekendQuestCount,
    summerChallengeCount: summerEventProgress.challengeCount,
    summerAttendanceDays: summerEventProgress.attendanceDays,
    summerEventTotalDays: summerEventProgress.totalDays,
    summerPerfectAttendance: summerEventProgress.perfectAttendance,
    summerEventCompleted: summerEventProgress.completed,
    todayCompleted: todayGrowth.completed,
    hasMorningQuest: progress.activityLog.some((item) => item.completedHour < 12),
    hasNightQuest: progress.activityLog.some((item) => item.completedHour >= 18),
    visitedScreens: normalizeStringList(progress.visitedScreens),
    recentQuestCount,
    unlockedAchievementIds: [...unlockedAchievements],
  };
}

function getAchievementProgressText(achievement, context, unlocked) {
  if (unlocked) {
    return "達成済み";
  }
  if (typeof achievement.getProgress !== "function") {
    return achievement.conditionText;
  }

  const progressInfo = achievement.getProgress(context);
  const current = Math.max(0, Math.floor(Number(progressInfo.current) || 0));
  const target = Math.max(1, Math.floor(Number(progressInfo.target) || 1));
  const remaining = Math.max(0, target - current);
  const unit = progressInfo.unit || "";
  return remaining === 0 ? "まもなく達成" : `あと${remaining}${unit}で達成`;
}

function checkAchievements({ showToast = true } = {}) {
  const context = getAchievementContext();
  const newlyUnlocked = ACHIEVEMENTS.filter((achievement) => !unlockedAchievements.includes(achievement.id) && achievement.isUnlocked(context));
  if (newlyUnlocked.length === 0) {
    checkCollectibleTitles({ showToast });
    return [];
  }

  unlockedAchievements = [...unlockedAchievements, ...newlyUnlocked.map((achievement) => achievement.id)];
  saveAchievements();
  renderAchievements();
  renderRecentAchievements();
  if (showToast) {
    showAchievementToast(newlyUnlocked);
  }
  checkCollectibleTitles({ showToast });
  return newlyUnlocked;
}

function showAchievementToast(achievements) {
  const toast = document.querySelector("[data-achievement-toast]");
  if (!toast || achievements.length === 0) {
    return;
  }

  const message =
    achievements.length === 1
      ? `実績解除！ ${getAchievementDisplayTitle(achievements[0])}`
      : `実績解除！ ${achievements.length}件の実績を達成`;
  window.setTimeout(() => playSound("achievement"), ACHIEVEMENT_SOUND_DELAY);
  enqueueToast(toast, {
    message,
    timerName: "achievement",
  });
}

function getCollectibleTitleProgressText(title, context, unlocked) {
  if (unlocked) {
    return "獲得済み";
  }
  if (typeof title.getProgress !== "function") {
    return title.conditionText;
  }

  const progressInfo = title.getProgress(context);
  const current = Math.max(0, Math.floor(Number(progressInfo.current) || 0));
  const target = Math.max(1, Math.floor(Number(progressInfo.target) || 1));
  const remaining = Math.max(0, target - current);
  const unit = progressInfo.unit || "";
  return remaining === 0 ? "まもなく獲得" : `あと${remaining}${unit}で獲得`;
}

function getEquippedCollectibleTitle() {
  const unlockedIds = normalizeStringList(progress.unlockedCollectibleTitleIds);
  const equippedId = unlockedIds.includes(progress.equippedCollectibleTitleId) ? progress.equippedCollectibleTitleId : unlockedIds[0];
  return getCollectibleTitleCatalog().find((title) => title.id === equippedId) || null;
}

function getSpecialMissionEarnedItems(key) {
  return Object.values(specialMissionProgress)
    .flatMap((missionProgress) => Array.isArray(missionProgress?.[key]) ? missionProgress[key] : [])
    .map(normalizeSpecialMissionCollectible)
    .filter(Boolean)
    .filter((item, index, items) => items.findIndex((candidate) => candidate.id === item.id) === index);
}

function getSpecialMissionEarnedBadges() {
  return getSpecialMissionEarnedItems("earnedBadges");
}

function getSpecialMissionEarnedTitles() {
  return getSpecialMissionEarnedItems("earnedTitles").map((item) => ({
    ...item,
    icon: item.icon || "👑",
    description: item.description || "特別ミッションを攻略して獲得した限定称号。",
    conditionText: "特別ミッション報酬",
    isUnlocked: () => true,
  }));
}

function getCollectibleTitleCatalog() {
  return [...COLLECTIBLE_TITLES, ...getSpecialMissionEarnedTitles()];
}

function checkCollectibleTitles({ showToast = true } = {}) {
  const context = getAchievementContext();
  const currentIds = normalizeStringList(progress.unlockedCollectibleTitleIds);
  const newlyUnlocked = COLLECTIBLE_TITLES.filter((title) => !currentIds.includes(title.id) && title.isUnlocked(context));

  if (newlyUnlocked.length === 0) {
    return [];
  }

  progress = {
    ...progress,
    unlockedCollectibleTitleIds: [...currentIds, ...newlyUnlocked.map((title) => title.id)],
    equippedCollectibleTitleId: progress.equippedCollectibleTitleId || newlyUnlocked[0].id,
  };
  saveProgress();
  renderCollectibleTitles();

  if (showToast) {
    showCollectibleTitleToast(newlyUnlocked);
  }

  return newlyUnlocked;
}

function showCollectibleTitleToast(titles) {
  const toast = document.querySelector("[data-achievement-toast]");
  if (!toast || titles.length === 0) {
    return;
  }

  const message =
    titles.length === 1
      ? `称号獲得！ ${titles[0].name}`
      : `称号獲得！ ${titles.length}件の称号を獲得`;
  window.setTimeout(() => playSound("achievement"), ACHIEVEMENT_SOUND_DELAY);
  enqueueToast(toast, {
    message,
    timerName: "achievement",
  });
}

function equipCollectibleTitle(titleId) {
  const unlockedIds = normalizeStringList(progress.unlockedCollectibleTitleIds);
  if (!unlockedIds.includes(titleId)) {
    return;
  }

  progress = {
    ...progress,
    equippedCollectibleTitleId: titleId,
  };
  saveProgress();
  renderCollectibleTitles();
  const equippedTitle = getEquippedCollectibleTitle();
  setText("[data-equipped-title-name]", equippedTitle ? equippedTitle.name : "称号未設定");
}

function markScreenVisited(screenId) {
  const achievementScreenId = screenId === "admin-auth" ? "admin" : screenId;
  if (!ACHIEVEMENT_MENU_IDS.includes(achievementScreenId) || progress.visitedScreens.includes(achievementScreenId)) {
    return;
  }

  progress = {
    ...progress,
    visitedScreens: [...progress.visitedScreens, achievementScreenId],
  };
  saveProgress();
  checkAchievements();
}

function getPreviousTitleForRecord(level) {
  const currentTitle = getTitle(level);
  const storedPrevious = progress.titleHistory.find((item) => item.name !== currentTitle.name);
  if (storedPrevious) {
    return storedPrevious.name;
  }

  if (level <= 1) {
    return "まだありません";
  }

  const previousTitle = getTitle(level - 1);
  return previousTitle.name === currentTitle.name ? "まだありません" : previousTitle.name;
}

function getLevelProgress(xp) {
  return getLevelInfo(xp).progressXp;
}

function getLevelProgressPercent(xp) {
  return getLevelInfo(xp).progressPercent;
}

function getXpToNextLevel(xp) {
  return getLevelInfo(xp).xpToNext;
}

function isEvolutionLevel(level, previousLevel = level - 1) {
  return getCharacterEvolutionStage(level).stage !== getCharacterEvolutionStage(previousLevel).stage;
}

function getStoredCharacterStage() {
  const storedStage = Number(localStorage.getItem(CHARACTER_STAGE_KEY));
  return Number.isFinite(storedStage) && storedStage >= 1 ? storedStage : null;
}

function saveStoredCharacterStage(stage) {
  localStorage.setItem(CHARACTER_STAGE_KEY, String(stage));
}

function syncCharacterStageState(level, { allowEvolution = false } = {}) {
  const currentStage = getCharacterEvolutionStage(level).stage;
  const previousStage = getStoredCharacterStage();

  if (previousStage === null) {
    saveStoredCharacterStage(currentStage);
    return false;
  }

  if (currentStage > previousStage) {
    saveStoredCharacterStage(currentStage);
    return allowEvolution;
  }

  if (currentStage !== previousStage) {
    saveStoredCharacterStage(currentStage);
  }

  return false;
}

function getCharacterImageCandidatesForLevel(level) {
  const stage = getCharacterEvolutionStage(level).stage;
  const characterClass = getCharacterClass(progress.stats);
  const fallbackStages = getFallbackCharacterImageStages(stage);
  const candidates = [
    getCharacterImagePath(level, progress.stats),
    ...fallbackStages.map((imageStage) => `./assets/characters/${characterClass}-stage-${imageStage}.png`),
    ...fallbackStages.map((imageStage) => `./assets/characters/str-stage-${imageStage}.png`),
  ];

  return [...new Set(candidates)];
}

function renderCharacterEvolutionInfo(level) {
  const typeInfo = getCharacterTypeInfo(progress.stats);
  setText("[data-character-type]", typeInfo.label);
  setText("[data-character-type-desc]", typeInfo.desc);
  setText("[data-character-stage]", getCharacterEvolutionLabel(level));
  setText("[data-character-next-stage]", getNextEvolutionLabel(level));
  setText("[data-character-fallback]", typeInfo.label.replace("タイプ", ""));
}

function completeQuest(questId, sourceElement) {
  const quest = getAllQuests().find((item) => item.id === questId);
  if (!quest || !isQuestVisible(quest) || isQuestCompleted(quest)) {
    return;
  }

  const previousLevel = getLevel(progress.xp);
  const previousLevelProgress = getLevelProgressPercent(progress.xp);
  const sourceRect = sourceElement?.getBoundingClientRect();
  const completedAt = new Date();
  const completedAtIso = completedAt.toISOString();
  const completedHour = getJapanHour(completedAt);
  const completedWeekday = getJapanDayOfWeek(completedAt);
  const nextXp = progress.xp + quest.xpReward;
  const nextLevel = getLevel(nextXp);
  const currentStats = normalizeStats(progress.stats);

  progress = {
    ...progress,
    xp: nextXp,
    gold: progress.gold + quest.goldReward,
    totalGoldEarned: Math.max(0, progress.totalGoldEarned || progress.gold || 0) + quest.goldReward,
    totalQuestCompletions: Math.max(0, progress.totalQuestCompletions || 0) + 1,
    totalDailyRequiredCompletions:
      Math.max(0, progress.totalDailyRequiredCompletions || 0) + (quest.category === "daily_required" ? 1 : 0),
    totalChallengeCompletions:
      Math.max(0, progress.totalChallengeCompletions || 0) + (quest.category === "challenge" ? 1 : 0),
    questCompletedWeekdays: [...new Set([...normalizeNumberList(progress.questCompletedWeekdays, 0, 6), completedWeekday])].sort((a, b) => a - b),
    stats: {
      ...currentStats,
      [quest.stat]: currentStats[quest.stat] + 1,
    },
    recentStatHistory: [quest.stat, ...normalizeRecentStatHistory(progress.recentStatHistory)].slice(0, RECENT_STAT_HISTORY_LIMIT),
    completedQuestIds: [...progress.completedQuestIds, getQuestCompletionKey(quest)],
    streak: updateStreakOnQuestComplete(progress.streak),
    activityLog: [
      {
        id: `activity-${Date.now()}`,
        questTitle: quest.title,
        xpReward: quest.xpReward,
        goldReward: quest.goldReward,
        completedAt: completedAtIso,
        dateKey: getDateKey(completedAt),
        completedHour,
        stat: quest.stat,
        category: quest.category,
      },
      ...progress.activityLog,
    ].slice(0, 50),
    titleHistory: updateTitleHistory(progress.titleHistory, previousLevel, nextLevel, completedAtIso),
  };

  const dailyAdventureClearResult = applyDailyAdventureClearBonus(completedAt);
  const bossBattleResult = applyBossQuestDamage(completedAt);
  const finalLevel = getLevel(progress.xp);
  const shouldPlayEvolution = finalLevel > previousLevel && syncCharacterStageState(finalLevel, { allowEvolution: true });
  if (shouldPlayEvolution) {
    queueCharacterEvolution();
  }

  saveProgress();
  render();
  sendWeeklyReport();
  playSound("questComplete");
  playQuestCompleteAnimation(quest.id);
  queueXpChangeAnimation(getLevel(progress.xp) > previousLevel ? 0 : previousLevelProgress);
  showRewardFeedback(quest);
  showFloatingReward(quest, sourceRect);
  checkAchievements();
  showClearFeedback();
  showBossBattleFeedback(bossBattleResult);
  if (dailyAdventureClearResult.cleared) {
    showDailyAdventureClearFeedback(dailyAdventureClearResult);
  }

  if (getLevel(progress.xp) > previousLevel) {
    playLevelUpAnimation(previousLevel, finalLevel);
  }

  if (shouldPlayEvolution) {
    playEvolutionAnimation();
  }
}

function recalculateStreakFromActivityLog(activityLog, previousBest = 0) {
  const completedDates = [...new Set(activityLog.map((item) => item.dateKey).filter(Boolean))].sort();
  const latestDate = completedDates[completedDates.length - 1] || "";
  if (!latestDate || getDayDifference(latestDate, getDateKey()) > 1) {
    return {
      current: 0,
      best: Math.max(0, previousBest),
      lastCompletedDate: latestDate,
    };
  }

  let current = 1;
  for (let index = completedDates.length - 2; index >= 0; index -= 1) {
    if (getDayDifference(completedDates[index], completedDates[index + 1]) !== 1) {
      break;
    }
    current += 1;
  }

  return {
    current,
    best: Math.max(previousBest || 0, current),
    lastCompletedDate: latestDate,
  };
}

function removeQuestActivityLogItem(activityLog, quest) {
  const index = activityLog.findIndex(
    (item) =>
      item.questTitle === quest.title &&
      item.xpReward === quest.xpReward &&
      item.goldReward === quest.goldReward &&
      item.stat === quest.stat,
  );

  if (index < 0) {
    return activityLog;
  }

  return activityLog.filter((_, itemIndex) => itemIndex !== index);
}

function undoQuestCompletion(questId) {
  if (!isParentMode) {
    showParentAuth();
    return;
  }

  const quest = getAllQuests().find((item) => item.id === questId);
  if (!quest || !isQuestCompleted(quest)) {
    return;
  }

  const confirmed = window.confirm("このクエストを未完了に戻しますか？");
  if (!confirmed) {
    return;
  }

  const completionKey = getQuestCompletionKey(quest);
  const currentStats = normalizeStats(progress.stats);
  const nextActivityLog = removeQuestActivityLogItem(progress.activityLog, quest);
  const nextWeekdays = [...new Set(nextActivityLog.map((item) => item.dateKey ? getJapanDayOfWeek(new Date(`${item.dateKey}T00:00:00+09:00`)) : null))]
    .filter((day) => Number.isInteger(day) && day >= 0 && day <= 6)
    .sort((a, b) => a - b);

  progress = {
    ...progress,
    xp: Math.max(0, progress.xp - quest.xpReward),
    gold: Math.max(0, progress.gold - quest.goldReward),
    totalGoldEarned: Math.max(0, (progress.totalGoldEarned || 0) - quest.goldReward),
    totalQuestCompletions: Math.max(0, (progress.totalQuestCompletions || 0) - 1),
    totalDailyRequiredCompletions:
      Math.max(0, (progress.totalDailyRequiredCompletions || 0) - (quest.category === "daily_required" ? 1 : 0)),
    totalChallengeCompletions:
      Math.max(0, (progress.totalChallengeCompletions || 0) - (quest.category === "challenge" ? 1 : 0)),
    questCompletedWeekdays: nextWeekdays,
    stats: {
      ...currentStats,
      [quest.stat]: Math.max(0, currentStats[quest.stat] - 1),
    },
    recentStatHistory: removeRecentStatHistoryItem(progress.recentStatHistory, quest.stat),
    completedQuestIds: progress.completedQuestIds.filter((id) => id !== completionKey),
    activityLog: nextActivityLog,
    streak: recalculateStreakFromActivityLog(nextActivityLog, progress.streak?.best || 0),
  };

  saveProgress();
  render();
}

function closeCompleteConfirm() {
  const dialog = document.querySelector("[data-complete-confirm]");
  if (dialog) {
    dialog.hidden = true;
  }
  pendingCompleteQuestId = "";
  pendingCompleteSourceElement = null;
}

function openCompleteConfirm(questId, sourceElement) {
  const quest = getAllQuests().find((item) => item.id === questId);
  if (!quest || !isQuestVisible(quest) || isQuestCompleted(quest)) {
    return;
  }

  const dialog = document.querySelector("[data-complete-confirm]");
  const title = document.querySelector("[data-complete-confirm-title]");
  if (!dialog) {
    completeQuest(questId, sourceElement);
    return;
  }

  pendingCompleteQuestId = questId;
  pendingCompleteSourceElement = sourceElement;
  if (title) {
    title.textContent = `「${quest.title}」を達成しますか？`;
  }
  dialog.hidden = false;
}

function confirmCompleteQuest() {
  const questId = pendingCompleteQuestId;
  const sourceElement = pendingCompleteSourceElement;
  closeCompleteConfirm();
  if (!questId) {
    return;
  }

  sourceElement?.classList.add("is-pressing");
  window.setTimeout(() => {
    sourceElement?.classList.remove("is-pressing");
    completeQuest(questId, sourceElement);
  }, 180);
}

function setBackupMessage(message, isError = false) {
  const element = document.querySelector("[data-backup-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function showBackupRestoreMessageIfNeeded() {
  const message = sessionStorage.getItem(BACKUP_RESTORE_MESSAGE_KEY);
  if (!message) {
    return;
  }

  sessionStorage.removeItem(BACKUP_RESTORE_MESSAGE_KEY);
  setBackupMessage(message);
  window.setTimeout(() => window.alert(message), 250);
}

function createBackupData() {
  const storage = {};
  BACKUP_STORAGE_KEYS.forEach((key) => {
    const value = localStorage.getItem(key);
    if (value !== null) {
      storage[key] = value;
    }
  });

  return {
    app: "sora-quest",
    appDisplayName: getAppDisplayName(),
    type: "save-data",
    version: 1,
    exportedAt: new Date().toISOString(),
    storage,
  };
}

function getBackupFileName() {
  const safeAppName = getAppDisplayName()
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, "-")
    .trim();
  return `${safeAppName || "sora-quest"}-save-data-${getDateKey()}.json`;
}

function downloadBackup() {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const backup = createBackupData();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = getBackupFileName();
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setBackupMessage("セーブデータをエクスポートしました");
}

async function saveLocalDataToCloudManual() {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  if (!currentFirebaseUser) {
    setBackupMessage("Googleログイン後にクラウド保存できます", true);
    return;
  }
  const confirmed = window.confirm("この端末の冒険データをクラウドへ保存します。よろしいですか？");
  if (!confirmed) {
    return;
  }

  try {
    cloudSavePausedForMigration = false;
    await saveCloudDataNow();
    setBackupMessage("この端末のデータをクラウドへ保存しました");
  } catch (error) {
    console.error("手動クラウド保存に失敗しました", error);
    setBackupMessage(`クラウド保存に失敗しました：${error?.message || error}`, true);
  }
}

async function loadCloudDataManual() {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  if (!currentFirebaseUser || !firebaseModules) {
    setBackupMessage("Googleログイン後にクラウドから読み込めます", true);
    return;
  }
  const confirmed = window.confirm("クラウドの冒険データをこの端末へ読み込みます。現在の端末データは上書きされます。よろしいですか？");
  if (!confirmed) {
    return;
  }

  try {
    const ref = getUserDataRef(currentFirebaseUser);
    if (!ref) {
      throw new Error("Firestoreの参照を作成できませんでした");
    }
    updateCloudSyncUi("syncing");
    const snapshot = await firebaseModules.getDoc(ref);
    if (!snapshot.exists()) {
      updateCloudSyncUi("saved", new Date());
      setBackupMessage("クラウドに保存済みデータがまだありません", true);
      return;
    }
    const data = snapshot.data() || {};
    const cloudSnapshot = data.storage && typeof data.storage === "object" ? data.storage : {};
    if (getProgressMigrationScore(cloudSnapshot) <= 0) {
      updateCloudSyncUi("saved", new Date());
      setBackupMessage("クラウドに読み込める冒険データがまだありません", true);
      return;
    }

    cloudSavePausedForMigration = false;
    restoreAppStorage(cloudSnapshot);
    reloadAppStateFromStorage();
    render();
    updateCloudSyncUi("saved", new Date());
    setBackupMessage("クラウドのデータをこの端末へ読み込みました");
  } catch (error) {
    console.error("手動クラウド読み込みに失敗しました", error);
    updateCloudSyncUi("error");
    setBackupMessage(`クラウド読み込みに失敗しました：${error?.message || error}`, true);
  }
}

function normalizeBackupValue(key, value, fromAlias = false) {
  if (fromAlias && key === PARENT_PIN_KEY && typeof value === "string") {
    return JSON.stringify(value);
  }
  if (fromAlias && key === APP_SETTINGS_KEY && typeof value === "string") {
    return JSON.stringify(normalizeAppSettings({ childName: progress.name, appDisplayName: value }));
  }
  if (fromAlias && key === NOTIFICATION_SETTINGS_KEY && typeof value === "string") {
    return JSON.stringify(normalizeNotificationSettings({ notificationEmail: value }));
  }

  return typeof value === "string" ? value : JSON.stringify(value);
}

function normalizeBackupStorage(parsedBackup) {
  const storage = parsedBackup?.storage && typeof parsedBackup.storage === "object" ? parsedBackup.storage : parsedBackup;
  if (!storage || typeof storage !== "object" || Array.isArray(storage)) {
    return null;
  }

  const normalizedStorage = {};
  BACKUP_STORAGE_KEYS.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(storage, key)) {
      const value = storage[key];
      normalizedStorage[key] = normalizeBackupValue(key, value);
    }
  });
  Object.entries(BACKUP_STORAGE_KEY_ALIASES).forEach(([sourceKey, targetKey]) => {
    if (Object.prototype.hasOwnProperty.call(storage, sourceKey) && !Object.prototype.hasOwnProperty.call(normalizedStorage, targetKey)) {
      normalizedStorage[targetKey] = normalizeBackupValue(targetKey, storage[sourceKey], true);
    }
  });

  return Object.keys(normalizedStorage).length > 0 ? normalizedStorage : null;
}

function isValidBackupStorage(storage) {
  return Object.entries(storage).every(([key, value]) => {
    if (!BACKUP_STORAGE_KEYS.includes(key) || typeof value !== "string") {
      return false;
    }
    if (RAW_STRING_BACKUP_KEYS.has(key)) {
      return true;
    }
    try {
      JSON.parse(value);
      return true;
    } catch {
      return false;
    }
  });
}

function restoreBackupFromText(text) {
  let parsedBackup;
  try {
    parsedBackup = JSON.parse(text);
  } catch {
    setBackupMessage("セーブデータファイルを読み込めませんでした", true);
    return;
  }

  const sourceStorage =
    parsedBackup?.storage && typeof parsedBackup.storage === "object" && !Array.isArray(parsedBackup.storage)
      ? parsedBackup.storage
      : parsedBackup;
  const importedKeys =
    sourceStorage && typeof sourceStorage === "object" && !Array.isArray(sourceStorage)
      ? Object.keys(sourceStorage)
      : [];
  const storage = normalizeBackupStorage(parsedBackup);
  if (!storage) {
    setBackupMessage(`${getAppDisplayName()}のセーブデータではありません`, true);
    return;
  }
  if (!isValidBackupStorage(storage)) {
    setBackupMessage("セーブデータの中身が壊れている可能性があります", true);
    return;
  }

  const confirmed = window.confirm("現在のデータを選択したセーブデータで上書きします。よろしいですか？");
  if (!confirmed) {
    setBackupMessage("インポートをキャンセルしました");
    return;
  }

  BACKUP_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
  Object.entries(storage).forEach(([key, value]) => {
    localStorage.setItem(key, value);
  });
  console.log(`[${getAppDisplayName()}] セーブデータ復元`, {
    importedKeys,
    restoredKeys: Object.keys(storage),
  });

  sessionStorage.setItem(BACKUP_RESTORE_MESSAGE_KEY, "復元しました");
  window.location.reload();
}

function handleBackupFileChange(event) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const input = event.target;
  const file = input.files?.[0];
  if (!file) {
    return;
  }

  console.log(`[${getAppDisplayName()}] セーブデータファイル選択`, {
    fileName: file.name,
    fileSize: file.size,
  });
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    restoreBackupFromText(String(reader.result || ""));
    input.value = "";
  });
  reader.addEventListener("error", () => {
    setBackupMessage("ファイルの読み込みに失敗しました", true);
    input.value = "";
  });
  reader.readAsText(file);
}

function setResetMessage(message, isError = false) {
  const element = document.querySelector("[data-reset-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function getResetTargetLabel(target) {
  const labels = {
    "quest-completions": "クエスト完了状態",
    progress: "Gold / XP / レベル",
    achievements: "実績バッジ",
    login: "ログインボーナス / 連続ログイン",
    all: "すべてのデータ",
  };
  return labels[target] || labels["quest-completions"];
}

function applyResetTarget(target) {
  if (target === "quest-completions") {
    progress = {
      ...progress,
      completedQuestIds: [],
    };
    saveProgress();
    return;
  }

  if (target === "progress") {
    progress = {
      ...progress,
      xp: 0,
      gold: 0,
      totalGoldEarned: 0,
      titleHistory: [],
    };
    saveProgress();
    return;
  }

  if (target === "achievements") {
    unlockedAchievements = [];
    progress = {
      ...progress,
      unlockedCollectibleTitleIds: [],
      equippedCollectibleTitleId: "",
    };
    saveProgress();
    saveAchievements();
    return;
  }

  if (target === "login") {
    progress = {
      ...progress,
      lastLoginDate: "",
      lastLoginBonusDate: "",
      loginStreak: 0,
      totalLoginDays: 0,
    };
    saveProgress();
    return;
  }

  if (target === "all") {
    BACKUP_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    progress = getDefaultProgressState();
    managedQuests = getDefaultManagedQuests();
    rewards = getDefaultRewards();
    rewardHistory = [];
    unlockedAchievements = [];
    weeklyReportHistory = [];
    saveProgress();
    saveManagedQuests();
    saveRewards();
    saveRewardHistory();
    saveAchievements();
    saveWeeklyReportHistory();
  }
}

function resetSelectedData() {
  if (!isParentMode) {
    setResetMessage("親モード中のみリセットできます", true);
    return;
  }

  const select = document.querySelector("[data-reset-target]");
  const target = select?.value || "quest-completions";
  const label = getResetTargetLabel(target);
  const firstConfirmed = window.confirm(`${label}をリセットしますか？\n先にバックアップを取ることをおすすめします。`);
  if (!firstConfirmed) {
    setResetMessage("リセットをキャンセルしました");
    return;
  }

  const secondConfirmed = window.confirm("この操作は元に戻せません。実行しますか？");
  if (!secondConfirmed) {
    setResetMessage("リセットをキャンセルしました");
    return;
  }

  applyResetTarget(target);
    editingQuestId = null;
    editingRewardId = null;
    editingSpecialMissionId = null;
    isQuestCreateOpen = false;
  render();
  setResetMessage(`${label}をリセットしました`);
}

function renderDevTools() {
  document.querySelectorAll("[data-dev-tools]").forEach((tool) => {
    if (!isTestMode) {
      tool.remove();
      return;
    }

    tool.hidden = false;
  });
}

function renderModeControls() {
  document.querySelectorAll("[data-test-only]").forEach((element) => {
    element.hidden = !isTestMode;
  });
}

function renderParentModeControls() {
  document.querySelectorAll("[data-parent-mode-only]").forEach((element) => {
    element.hidden = !isParentMode;
  });
}

function getAdminSectionId(section) {
  if (section.dataset.adminSection) {
    return section.dataset.adminSection;
  }

  const sectionClass = [...section.classList].find((className) => className.startsWith("admin-section-") && className !== "admin-section");
  return sectionClass ? sectionClass.replace("admin-section-", "") : "";
}

function renderAdminAccordions() {
  document.querySelectorAll("#admin .admin-section").forEach((section) => {
    const sectionId = getAdminSectionId(section);
    const heading = section.querySelector(".admin-section-heading");
    if (!sectionId || !heading) {
      return;
    }

    heading.dataset.adminSectionToggle = sectionId;
    heading.setAttribute("role", "button");
    heading.setAttribute("tabindex", "0");

    let button = heading.querySelector("[data-admin-section-toggle]");
    if (!button) {
      button = document.createElement("button");
      button.className = "admin-section-toggle";
      button.type = "button";
      button.dataset.adminSectionToggle = sectionId;
      heading.append(button);
    }

    const isOpen = openAdminSections.has(sectionId);
    section.classList.toggle("is-collapsed", !isOpen);
    heading.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "閉じる" : "開く");
    button.textContent = isOpen ? "▼" : "▶";
  });
}

function toggleAdminSection(sectionId) {
  if (!sectionId) {
    return;
  }
  if (openAdminSections.has(sectionId)) {
    openAdminSections.delete(sectionId);
  } else {
    openAdminSections.add(sectionId);
  }
  renderAdminAccordions();
}

function getCurrentParentPin() {
  const stored = localStorage.getItem(PARENT_PIN_KEY);
  if (!stored) {
    return PARENT_PIN;
  }

  try {
    const parsed = JSON.parse(stored);
    return typeof parsed === "string" && parsed ? parsed : PARENT_PIN;
  } catch {
    return stored || PARENT_PIN;
  }
}

function saveParentPin(pin) {
  localStorage.setItem(PARENT_PIN_KEY, JSON.stringify(pin));
}

function setLoginBonusSettingsMessage(message, isError = false) {
  const element = document.querySelector("[data-login-bonus-settings-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function renderLoginBonusSettingsForm() {
  const form = document.querySelector("[data-login-bonus-settings-form]");
  if (!form) {
    return;
  }

  const settings = normalizeLoginBonusSettings(loginBonusSettings);
  form.elements.dailyEnabled.checked = settings.dailyEnabled;
  form.elements.dailyXp.value = settings.dailyXp;
  form.elements.dailyGold.value = settings.dailyGold;
  form.elements.streakEnabled.checked = settings.streakEnabled;
  form.elements.streakIntervalDays.value = settings.streakIntervalDays;
  form.elements.streakXp.value = settings.streakXp;
  form.elements.streakGold.value = settings.streakGold;
}

function handleLoginBonusSettingsSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);

  loginBonusSettings = normalizeLoginBonusSettings({
    dailyEnabled: formData.get("dailyEnabled") === "on",
    dailyXp: formData.get("dailyXp"),
    dailyGold: formData.get("dailyGold"),
    streakEnabled: formData.get("streakEnabled") === "on",
    streakIntervalDays: formData.get("streakIntervalDays"),
    streakXp: formData.get("streakXp"),
    streakGold: formData.get("streakGold"),
  });

  saveLoginBonusSettings();
  renderLoginBonusSettingsForm();
  setLoginBonusSettingsMessage("ログインボーナス設定を保存しました");
}

function setDailyClearBonusSettingsMessage(message, isError = false) {
  const element = document.querySelector("[data-daily-clear-bonus-settings-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function renderDailyClearBonusSettingsForm() {
  const form = document.querySelector("[data-daily-clear-bonus-settings-form]");
  if (!form) {
    return;
  }

  const settings = normalizeDailyClearBonusSettings(dailyClearBonusSettings);
  form.elements.enabled.checked = settings.enabled;
  form.elements.xp.value = settings.xp;
  form.elements.gold.value = settings.gold;
}

function handleDailyClearBonusSettingsSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);

  dailyClearBonusSettings = normalizeDailyClearBonusSettings({
    enabled: formData.get("enabled") === "on",
    xp: formData.get("xp"),
    gold: formData.get("gold"),
  });

  saveDailyClearBonusSettings();
  renderDailyClearBonusSettingsForm();
  setDailyClearBonusSettingsMessage("今日の冒険クリア設定を保存しました");
}

function setAppSettingsMessage(message, isError = false) {
  const element = document.querySelector("[data-app-settings-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function renderAppSettingsForm() {
  const form = document.querySelector("[data-app-settings-form]");
  if (!form) {
    return;
  }

  const settings = normalizeAppSettings(appSettings, progress.name);
  form.elements.childName.value = settings.childName;
  form.elements.appDisplayName.value = settings.appDisplayName;
  if (form.elements.furiganaEnabled) {
    form.elements.furiganaEnabled.checked = settings.furiganaEnabled;
  }
}

function handleAppSettingsSubmit(event) {
  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const form = event.currentTarget;
  const formData = new FormData(form);
  const childName = String(formData.get("childName") || "").trim();
  const appDisplayName = String(formData.get("appDisplayName") || "").trim();
  const furiganaEnabled = formData.get("furiganaEnabled") === "on";

  if (!childName || !appDisplayName) {
    setAppSettingsMessage("子どもの名前とアプリ表示名を入力してください", true);
    return;
  }

  appSettings = normalizeAppSettings({ childName, appDisplayName, furiganaEnabled });
  saveAppSettings();
  syncProgressNameFromAppSettings();
  applyAppDisplayName();
  applyFuriganaMode();
  renderAppSettingsForm();
  setAppSettingsMessage("基本設定を保存しました");
}

function setAudioSettingsMessage(message, isError = false) {
  const element = document.querySelector("[data-audio-settings-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function renderAudioSettingsForm() {
  const form = document.querySelector("[data-audio-settings-form]");
  if (!form) {
    return;
  }

  const settings = normalizeAudioSettings(audioSettings);
  form.elements.bgmEnabled.checked = settings.bgmEnabled;
  form.elements.sfxEnabled.checked = settings.sfxEnabled;
  form.elements.volume.value = settings.volume;
  setText("[data-audio-volume-label]", `${settings.volume}%`);
}

function applyAudioSettings() {
  audioSettings = normalizeAudioSettings(audioSettings);
  saveAudioSettings();
  bgmEnabled = audioSettings.bgmEnabled;
  sfxEnabled = audioSettings.sfxEnabled;
  setAudioVolume(audioSettings.volume);

  if (bgmEnabled) {
    bgmStarted = false;
    armBgmStartOnInteraction();
    playBgm();
  } else {
    pauseBgm();
  }
}

function handleAudioSettingsSubmit(event) {
  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const form = event.currentTarget;
  const formData = new FormData(form);
  audioSettings = normalizeAudioSettings({
    bgmEnabled: formData.get("bgmEnabled") === "on",
    sfxEnabled: formData.get("sfxEnabled") === "on",
    volume: formData.get("volume"),
  });

  applyAudioSettings();
  renderAudioSettingsForm();
  setAudioSettingsMessage("ゲーム設定を保存しました");
}

function setNotificationSettingsMessage(message, isError = false) {
  const element = document.querySelector("[data-notification-settings-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function renderNotificationSettingsForm() {
  const form = document.querySelector("[data-notification-settings-form]");
  if (!form) {
    return;
  }

  const settings = normalizeNotificationSettings(notificationSettings);
  form.elements.notificationEmail.value = settings.notificationEmail;
  form.elements.rewardEnabled.checked = settings.rewardEnabled;
  form.elements.weeklyEnabled.checked = settings.weeklyEnabled;
  if (form.elements.approvalDeviceEnabled) {
    form.elements.approvalDeviceEnabled.checked = settings.approvalDeviceEnabled;
  }
  if (form.elements.dailyReminderEnabled) {
    form.elements.dailyReminderEnabled.checked = settings.dailyReminderEnabled;
  }
  if (form.elements.dailyReminderTime) {
    form.elements.dailyReminderTime.value = settings.dailyReminderTime;
    form.elements.dailyReminderTime.disabled = !settings.dailyReminderEnabled;
  }
  renderNotificationCenter();
}

function handleNotificationSettingsSubmit(event) {
  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const form = event.currentTarget;
  const formData = new FormData(form);
  const notificationEmail = String(formData.get("notificationEmail") || "").trim();

  if (notificationEmail && !isValidEmailAddress(notificationEmail)) {
    setNotificationSettingsMessage("通知先メールアドレスの形式を確認してください", true);
    return;
  }

  notificationSettings = normalizeNotificationSettings({
    notificationEmail,
    rewardEnabled: formData.get("rewardEnabled") === "on",
    weeklyEnabled: formData.get("weeklyEnabled") === "on",
    approvalDeviceEnabled: formData.get("approvalDeviceEnabled") === "on",
    dailyReminderEnabled: formData.get("dailyReminderEnabled") === "on",
    dailyReminderTime: form.elements.dailyReminderTime?.value,
  });
  saveNotificationSettings();
  renderNotificationSettingsForm();
  checkDailyQuestReminder();
  setNotificationSettingsMessage("通知設定を保存しました");
}

function devLevelUp() {
  const previousLevel = getLevel(progress.xp);
  const previousLevelProgress = getLevelProgressPercent(progress.xp);

  progress = {
    ...progress,
    xp: progress.xp + getXpToNextLevel(progress.xp),
  };

  const nextLevel = getLevel(progress.xp);
  const shouldPlayEvolution = nextLevel > previousLevel && syncCharacterStageState(nextLevel, { allowEvolution: true });
  if (shouldPlayEvolution) {
    queueCharacterEvolution();
  }

  saveProgress();
  render();
  queueXpChangeAnimation(previousLevelProgress);
  playLevelUpAnimation(previousLevel, nextLevel);

  if (shouldPlayEvolution) {
    playEvolutionAnimation();
  }
}

const screenScrollPositions = new Map();

function switchScreen(screenId) {
  if (!document.querySelector(`[data-screen="${screenId}"]`)) return;
  const currentScreen = document.querySelector(".screen.is-active")?.dataset.screen || "";
  if (currentScreen && currentScreen !== screenId) {
    screenScrollPositions.set(currentScreen, window.scrollY);
  }
  document.querySelectorAll("[data-screen]").forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === screenId);
  });

  const activeNavId = screenId === "admin-auth" ? "admin" : screenId;
  document.querySelectorAll("[data-nav]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.nav === activeNavId);
    if (button.dataset.nav === activeNavId) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  const screenTitles = { home: "ホーム", quests: "クエスト", growth: "成長記録", rewards: "ご褒美", admin: "ギルド", "admin-auth": "保護者ログイン" };
  setText("[data-current-screen-title]", screenTitles[screenId] || "そらクエスト");
  if (currentScreen !== screenId) {
    window.scrollTo({ top: screenScrollPositions.get(screenId) || 0, behavior: "instant" });
  }

  if (screenId === "home" && pendingXpAnimationStart !== null) {
    animateXpBarFrom(pendingXpAnimationStart);
    pendingXpAnimationStart = null;
  }
  if (screenId === "home") {
    queueSpecialMissionEndSummaryIfNeeded();
  }
  if (currentScreen && currentScreen !== screenId) {
    playSound("tab");
  }
  markScreenVisited(activeNavId);
}

function showParentAuth() {
  switchScreen("admin-auth");
  const input = document.querySelector("[data-parent-pin]");
  const message = document.querySelector("[data-parent-auth-message]");
  if (message) {
    message.textContent = "";
  }
  if (input) {
    input.value = "";
    window.setTimeout(() => input.focus(), 80);
  }
}

function handleParentAuthSubmit(event) {
  event.preventDefault();
  const input = document.querySelector("[data-parent-pin]");
  const message = document.querySelector("[data-parent-auth-message]");
  const pin = input?.value.trim() || "";

  if (pin === getCurrentParentPin()) {
    isParentUnlocked = true;
    isParentMode = true;
    if (message) {
      message.textContent = "";
    }
    renderParentModeControls();
    renderQuests();
    switchScreen("admin");
    return;
  }

  if (message) {
    message.textContent = "PINが違います";
  }
  input?.select();
}

function setPinChangeMessage(message, isError = false) {
  const element = document.querySelector("[data-pin-change-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function handlePinChangeSubmit(event) {
  event.preventDefault();
  if (!isParentMode) {
    setPinChangeMessage("親モード中のみ変更できます", true);
    return;
  }

  const form = event.currentTarget;
  const formData = new FormData(form);
  const currentPin = String(formData.get("currentPin") || "").trim();
  const newPin = String(formData.get("newPin") || "").trim();
  const confirmPin = String(formData.get("confirmPin") || "").trim();

  if (!currentPin || !newPin || !confirmPin) {
    setPinChangeMessage("すべてのPINを入力してください", true);
    return;
  }
  if (currentPin !== getCurrentParentPin()) {
    setPinChangeMessage("現在のPINが違います", true);
    return;
  }
  if (!/^\d{4}$/.test(newPin)) {
    setPinChangeMessage("新しいPINは4桁の数字で入力してください", true);
    return;
  }
  if (newPin !== confirmPin) {
    setPinChangeMessage("PINが一致しません", true);
    return;
  }

  saveParentPin(newPin);
  form.reset();
  setPinChangeMessage("PINを変更しました");
}

function exitParentMode() {
  isParentMode = false;
  isParentUnlocked = false;
  editingQuestId = null;
  editingRewardId = null;
  editingSpecialMissionId = null;
  isQuestCreateOpen = false;
  render();
  switchScreen("home");
}

function handleQuestCreateSubmit(event) {
  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const form = event.currentTarget;
  const message = form.querySelector("[data-quest-create-message]");
  const formData = new FormData(form);
  const scheduleDays = formData.getAll("scheduleDays");
  const quest = normalizeQuest({
    id: `parent-${Date.now()}`,
    type: formData.get("type"),
    category: formData.get("category"),
    priority: formData.get("priority"),
    frequency: formData.get("frequency"),
    scheduleDays,
    availableFrom: formData.get("availableFrom"),
    availableUntil: formData.get("availableUntil"),
    stat: formData.get("stat"),
    title: formData.get("title"),
    description: formData.get("description"),
    xpReward: formData.get("xp"),
    goldReward: formData.get("gold"),
  });

  if (!quest || quest.xpReward <= 0 || quest.goldReward < 0) {
    if (message) {
      message.textContent = "クエスト名、XP、Goldを入力してください";
    }
    return;
  }

  if (normalizeScheduleDays(scheduleDays).length === 0) {
    if (message) {
      message.textContent = "曜日を1つ以上選んでください";
    }
    return;
  }

  if (quest.availableFrom && quest.availableUntil && quest.availableFrom > quest.availableUntil) {
    if (message) {
      message.textContent = "表示終了日は開始日以降にしてください";
    }
    return;
  }

  managedQuests = [quest, ...managedQuests];
  editingQuestId = null;
  saveManagedQuests();
  form.reset();
  isQuestCreateOpen = false;
  if (message) {
    message.textContent = "クエストを追加しました";
  }
  render();
}

function handleParentNoteSubmit(event) {
  event.preventDefault();
  if (!isParentMode) {
    showParentAuth();
    return;
  }

  const form = event.currentTarget;
  const input = form.querySelector("[data-parent-note-input]");
  const message = form.querySelector("[data-parent-note-message]");
  saveParentNote(getDateKey(), input?.value || "");
  renderParentNote();
  if (message) {
    message.textContent = "今日のひとことを保存しました";
  }
}

function clearParentNote() {
  if (!isParentMode) {
    showParentAuth();
    return;
  }

  saveParentNote(getDateKey(), "");
  renderParentNote();
  const message = document.querySelector("[data-parent-note-message]");
  if (message) {
    message.textContent = "今日のひとことを削除しました";
  }
}

function renderWeekdayPicker(selectedDays = [], hidden = false) {
  const normalizedDays = normalizeQuestScheduleDays(selectedDays);
  return `
    <fieldset class="weekday-picker" data-weekday-picker${hidden ? " hidden" : ""}>
      <legend>表示する曜日</legend>
      <div class="weekday-options">
        ${WEEKDAY_LABELS.map(
          (label, day) => `
            <label>
              <input type="checkbox" name="scheduleDays" value="${day}"${normalizedDays.includes(day) ? " checked" : ""}>
              <span>${label}</span>
            </label>
          `,
        ).join("")}
      </div>
    </fieldset>
  `;
}

function updateWeekdayPicker(form) {
  const picker = form?.querySelector("[data-weekday-picker]");
  if (!picker) {
    return;
  }

  picker.hidden = false;
}

function renderQuestCreateForm() {
  const form = document.querySelector("[data-quest-create-form]");
  const toggleButton = document.querySelector("[data-toggle-quest-create]");
  if (!form) {
    return;
  }

  if (!isTestMode) {
    toggleButton?.remove();
    form.hidden = false;
    updateWeekdayPicker(form);
    return;
  }

  if (!toggleButton) {
    return;
  }

  toggleButton.hidden = false;
  form.hidden = !isQuestCreateOpen;
  toggleButton.setAttribute("aria-expanded", String(isQuestCreateOpen));
  toggleButton.textContent = isQuestCreateOpen ? "追加フォームを閉じる" : "新しいクエスト追加";
  updateWeekdayPicker(form);
}

function getQuestBulkEditMessageElement() {
  return document.querySelector("[data-quest-bulk-edit-message]");
}

function setQuestBulkEditMessage(message, isError = false) {
  const element = getQuestBulkEditMessageElement();
  if (!element) {
    return;
  }
  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function getQuestBulkEditTargetLabel(target) {
  return {
    all: "すべてのクエスト",
    daily_required: "必須クエスト",
    challenge: "チャレンジクエスト",
    visible: "表示中のクエスト",
  }[target] || "対象クエスト";
}

function getQuestBulkEditFields(field) {
  if (field === "both") {
    return ["goldReward", "xpReward"];
  }
  if (field === "xp") {
    return ["xpReward"];
  }
  return ["goldReward"];
}

function getQuestBulkEditFieldLabel(field) {
  return field === "xpReward" ? "XP" : "Gold";
}

function getQuestBulkEditOperationLabel(operation, value) {
  return {
    "percent-up": `${value}%増やします`,
    "percent-down": `${value}%減らします`,
    add: `${value}足します`,
    subtract: `${value}引きます`,
    set: `${value}にそろえます`,
  }[operation] || "変更します";
}

function getQuestBulkEditTargetIds(target) {
  if (target === "daily_required" || target === "challenge") {
    return new Set(managedQuests.filter((quest) => quest.category === target).map((quest) => quest.id));
  }
  if (target === "visible") {
    return new Set(getVisibleQuests().map((quest) => quest.id));
  }
  return new Set(managedQuests.map((quest) => quest.id));
}

function calculateQuestBulkEditValue(currentValue, operation, value) {
  const current = Math.max(0, Math.round(Number(currentValue) || 0));
  const amount = Math.max(0, Number(value) || 0);
  const nextValue = {
    "percent-up": current * (1 + amount / 100),
    "percent-down": current * (1 - amount / 100),
    add: current + amount,
    subtract: current - amount,
    set: amount,
  }[operation];

  return Math.max(0, Math.round(Number.isFinite(nextValue) ? nextValue : current));
}

function renderQuestBulkEditControls() {
  const undoButton = document.querySelector("[data-quest-bulk-undo]");
  const form = document.querySelector("[data-quest-bulk-edit-form]");
  if (undoButton) {
    undoButton.hidden = localStorage.getItem(QUEST_BULK_EDIT_BACKUP_KEY) === null;
  }
  updateQuestBulkEditValueInputs(form);
}

function updateQuestBulkEditValueInputs(form) {
  if (!form) {
    return;
  }
  const selectedField = String(form.elements.field?.value || "gold");
  const visibleFields = new Set(getQuestBulkEditFields(selectedField));
  form.querySelectorAll("[data-quest-bulk-value-field]").forEach((label) => {
    const valueField = label.dataset.questBulkValueField === "xp" ? "xpReward" : "goldReward";
    label.hidden = !visibleFields.has(valueField);
  });
}

function getQuestBulkEditValueForField(formData, field) {
  const key = field === "xpReward" ? "xpValue" : "goldValue";
  const value = Number(formData.get(key));
  return Number.isFinite(value) ? value : NaN;
}

function handleQuestBulkEditSubmit(event) {
  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const form = event.currentTarget;
  const formData = new FormData(form);
  const target = String(formData.get("target") || "all");
  const selectedField = String(formData.get("field") || "gold");
  const fields = getQuestBulkEditFields(selectedField);
  const operation = String(formData.get("operation") || "add");
  const editPlans = fields.map((field) => ({
    field,
    value: getQuestBulkEditValueForField(formData, field),
  }));

  if (editPlans.some((plan) => !Number.isFinite(plan.value) || plan.value < 0)) {
    setQuestBulkEditMessage("0以上の数値を入力してください", true);
    return;
  }

  const targetIds = getQuestBulkEditTargetIds(target);
  const targetCount = managedQuests.filter((quest) => targetIds.has(quest.id)).length;
  if (targetCount === 0) {
    setQuestBulkEditMessage("対象のクエストがありません", true);
    return;
  }

  const editText = editPlans
    .map((plan) => `${getQuestBulkEditFieldLabel(plan.field)}を${getQuestBulkEditOperationLabel(operation, plan.value)}`)
    .join("、");
  const confirmed = window.confirm(
    `${targetCount}件の${getQuestBulkEditTargetLabel(target)}の${editText}。よろしいですか？`,
  );
  if (!confirmed) {
    return;
  }

  localStorage.setItem(QUEST_BULK_EDIT_BACKUP_KEY, JSON.stringify(managedQuests));
  managedQuests = managedQuests.map((quest) => {
    if (!targetIds.has(quest.id)) {
      return quest;
    }
    return {
      ...quest,
      ...Object.fromEntries(
        editPlans.map((plan) => [plan.field, calculateQuestBulkEditValue(quest[plan.field], operation, plan.value)]),
      ),
    };
  });

  saveManagedQuests();
  render();
  setQuestBulkEditMessage(`${targetCount}件のクエストを更新しました`);
}

function undoQuestBulkEdit() {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const backup = localStorage.getItem(QUEST_BULK_EDIT_BACKUP_KEY);
  if (!backup) {
    setQuestBulkEditMessage("取り消せる一括編集はありません", true);
    renderQuestBulkEditControls();
    return;
  }

  const confirmed = window.confirm("直前の一括編集前のクエスト一覧に戻します。よろしいですか？");
  if (!confirmed) {
    return;
  }

  try {
    const parsed = JSON.parse(backup);
    if (!Array.isArray(parsed)) {
      throw new Error("backup is not an array");
    }
    managedQuests = parsed.map(normalizeQuest).filter(Boolean).map(applyQuestStatPolicy);
    localStorage.removeItem(QUEST_BULK_EDIT_BACKUP_KEY);
    saveManagedQuests();
    render();
    setQuestBulkEditMessage("直前の一括編集を取り消しました");
  } catch (error) {
    console.warn("クエスト一括編集の取り消しに失敗しました", error);
    setQuestBulkEditMessage("取り消しデータを読み込めませんでした", true);
  }
}

function renderQuestManager() {
  const list = document.querySelector("[data-managed-quest-list]");
  if (!list) {
    return;
  }

  list.innerHTML = "";

  if (managedQuests.length === 0) {
    const empty = document.createElement("p");
    empty.className = "managed-quest-empty";
    empty.textContent = "表示できるクエストはまだありません。";
    list.append(empty);
    return;
  }

  managedQuests.forEach((quest) => {
    const item = document.createElement("article");
    const typeLabel = getQuestTypeLabel(quest.type);
    const priorityLabel = getQuestPriorityLabel(quest.priority);
    const periodLabel = getQuestPeriodLabel(quest);
    const periodStatus = getQuestPeriodStatus(quest);
    item.className = `managed-quest-item managed-quest-${quest.type} managed-quest-category-${quest.category}`;

    if (quest.id === editingQuestId) {
      item.innerHTML = `
        <form class="managed-quest-edit" data-edit-quest-form="${escapeHtml(quest.id)}">
          <label>
            クエスト種別
            <select name="type">
              <option value="normal"${quest.type === "normal" ? " selected" : ""}>通常クエスト</option>
              <option value="urgent"${quest.type === "urgent" ? " selected" : ""}>緊急クエスト</option>
              <option value="boss"${quest.type === "boss" ? " selected" : ""}>仲間クエスト</option>
            </select>
          </label>
          <label>
            クエスト分類
            <select name="category">
              <option value="daily_required"${quest.category === "daily_required" ? " selected" : ""}>毎日クエスト</option>
              <option value="challenge"${quest.category === "challenge" ? " selected" : ""}>チャレンジクエスト</option>
            </select>
          </label>
          <label>
            優先度
            <select name="priority">
              <option value="high"${quest.priority === "high" ? " selected" : ""}>高</option>
              <option value="medium"${quest.priority === "medium" ? " selected" : ""}>中</option>
              <option value="low"${quest.priority === "low" ? " selected" : ""}>低</option>
            </select>
          </label>
          <label>
            繰り返し設定
            <select name="frequency">
              <option value="daily"${quest.frequency === "daily" ? " selected" : ""}>毎日</option>
              <option value="weekly"${quest.frequency === "weekly" ? " selected" : ""}>毎週</option>
              <option value="weekday"${quest.frequency === "weekday" ? " selected" : ""}>曜日指定</option>
              <option value="once"${quest.frequency === "once" ? " selected" : ""}>単発</option>
            </select>
          </label>
          ${renderWeekdayPicker(quest.scheduleDays)}
          <div class="quest-period-grid">
            <label>
              表示開始日
              <input type="date" name="availableFrom" value="${escapeHtml(quest.availableFrom || "")}">
            </label>
            <label>
              表示終了日
              <input type="date" name="availableUntil" value="${escapeHtml(quest.availableUntil || "")}">
            </label>
          </div>
          <label>
            成長する能力
            <select name="stat">
              <option value="STR"${quest.stat === "STR" ? " selected" : ""}>力</option>
              <option value="INT"${quest.stat === "INT" ? " selected" : ""}>賢さ</option>
              <option value="END"${quest.stat === "END" ? " selected" : ""}>忍耐力</option>
              <option value="DEX"${quest.stat === "DEX" ? " selected" : ""}>器用さ</option>
            </select>
          </label>
          <label>
            クエスト名
            <input type="text" name="title" value="${escapeHtml(quest.title)}" required>
          </label>
          <label>
            説明
            <textarea name="description" rows="3">${escapeHtml(quest.description)}</textarea>
          </label>
          <div class="reward-input-grid">
            <label>
              XP
              <input type="number" name="xp" inputmode="numeric" min="1" max="999" value="${quest.xpReward}" required>
            </label>
            <label>
              Gold
              <input type="number" name="gold" inputmode="numeric" min="0" max="999" value="${quest.goldReward}" required>
            </label>
          </div>
          <p class="form-message" data-edit-quest-message aria-live="polite"></p>
          <div class="managed-quest-actions">
            <button class="quest-manage-button" type="submit">保存</button>
            <button class="quest-manage-button is-secondary" type="button" data-cancel-edit-quest>キャンセル</button>
          </div>
        </form>
      `;
    } else {
      item.innerHTML = `
        <div class="managed-quest-copy">
          <div class="managed-quest-title-row">
            <h4>${escapeHtml(quest.title)}</h4>
            <div class="quest-title-badges">
              ${typeLabel ? `<span class="quest-type-badge quest-type-${quest.type}">${typeLabel}</span>` : ""}
              <span class="quest-category-badge quest-category-${quest.category}">${getQuestCategoryLabel(quest.category)}</span>
              <span class="quest-priority-badge priority-${quest.priority}">${priorityLabel}</span>
              <span class="quest-frequency-badge">${getQuestFrequencyLabel(quest.frequency, quest.scheduleDays)}</span>
              ${periodLabel ? `<span class="quest-period-badge">${periodLabel}</span>` : ""}
              ${periodStatus ? `<span class="quest-period-status-badge is-${periodStatus.key}">${periodStatus.label}</span>` : ""}
            </div>
          </div>
          <p>${escapeHtml(quest.description)}</p>
          <div class="managed-meta-grid" aria-label="クエスト設定">
            <span><small>XP</small><strong>${formatNumber(quest.xpReward)}</strong></span>
            <span><small>Gold</small><strong>${formatNumber(quest.goldReward)}</strong></span>
            <span><small>能力</small><strong>${getStatLabel(quest.stat)}</strong></span>
          </div>
          <div class="reward-row">
            ${renderQuestRewardBadges(quest)}
          </div>
        </div>
        <div class="managed-quest-actions">
          <button class="quest-manage-button" type="button" data-edit-quest="${escapeHtml(quest.id)}">編集</button>
          <button class="quest-manage-button is-danger" type="button" data-delete-quest="${escapeHtml(quest.id)}">削除</button>
        </div>
      `;
    }

    list.append(item);
  });
}

function handleQuestEditSubmit(event) {
  const form = event.target.closest("[data-edit-quest-form]");
  if (!form) {
    return;
  }

  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const questId = form.dataset.editQuestForm;
  const formData = new FormData(form);
  const scheduleDays = formData.getAll("scheduleDays");
  const quest = normalizeQuest({
    id: questId,
    type: formData.get("type"),
    category: formData.get("category"),
    priority: formData.get("priority"),
    frequency: formData.get("frequency"),
    scheduleDays,
    availableFrom: formData.get("availableFrom"),
    availableUntil: formData.get("availableUntil"),
    stat: formData.get("stat"),
    title: formData.get("title"),
    description: formData.get("description"),
    xpReward: formData.get("xp"),
    goldReward: formData.get("gold"),
  });
  const message = form.querySelector("[data-edit-quest-message]");

  if (!quest || quest.xpReward <= 0 || quest.goldReward < 0) {
    if (message) {
      message.textContent = "クエスト名、XP、Goldを入力してください";
    }
    return;
  }

  if (normalizeScheduleDays(scheduleDays).length === 0) {
    if (message) {
      message.textContent = "曜日を1つ以上選んでください";
    }
    return;
  }

  if (quest.availableFrom && quest.availableUntil && quest.availableFrom > quest.availableUntil) {
    if (message) {
      message.textContent = "表示終了日は開始日以降にしてください";
    }
    return;
  }

  managedQuests = managedQuests.map((item) => (item.id === questId ? quest : item));
  editingQuestId = null;
  saveManagedQuests();
  render();
}

function deleteManagedQuest(questId) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const quest = managedQuests.find((item) => item.id === questId);
  if (!quest) {
    return;
  }

  const confirmed = window.confirm(`「${quest.title}」を削除しますか？`);
  if (!confirmed) {
    return;
  }

  managedQuests = managedQuests.filter((item) => item.id !== questId);
  progress = {
    ...progress,
    completedQuestIds: progress.completedQuestIds.filter((id) => id !== questId && !id.startsWith(`${questId}:`)),
  };
  if (editingQuestId === questId) {
    editingQuestId = null;
  }
  saveManagedQuests();
  saveProgress();
  render();
}

function getSpecialMissionMessageElement() {
  return document.querySelector("[data-special-mission-message]");
}

function setSpecialMissionMessage(message, isError = false) {
  const element = getSpecialMissionMessageElement();
  if (!element) {
    return;
  }
  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function getSpecialMissionStatusLabel(mission) {
  if (!mission.enabled) {
    return "停止中";
  }
  if (isSpecialMissionEnded(mission)) {
    return "終了済み";
  }
  return {
    draft: "下書き",
    published: "公開中",
    paused: "一時停止",
    ended: "終了",
  }[mission.status] || "下書き";
}

function getSpecialMissionThemeLabel(theme) {
  return {
    guild: "ギルド",
    summer: "夏休み",
    winter: "冬休み",
    spring: "春休み",
    study: "学習",
    habit: "生活習慣",
  }[theme] || "ギルド";
}

function getSpecialMissionQuestCount(mission) {
  return mission.chapters.reduce((total, chapter) => total + chapter.quests.length, 0);
}

function getSpecialMissionPeriodLabel(mission) {
  const start = formatDateKeyShort(mission.startDate);
  const end = formatDateKeyShort(mission.endDate);
  if (start && end) {
    return `${start}〜${end}`;
  }
  if (start) {
    return `${start}から`;
  }
  if (end) {
    return `${end}まで`;
  }
  return "期間未設定";
}

function getSpecialMissionById(missionId) {
  return specialMissions.find((mission) => mission.id === missionId) || null;
}

function createBlankSpecialMission() {
  const nowIso = new Date().toISOString();
  return normalizeSpecialMission({
    id: `special-blank-${Date.now()}`,
    title: "新しい特別ミッション",
    description: "期間限定のチャレンジです。",
    story: "",
    icon: "⭐",
    theme: "guild",
    themePreset: "guild",
    startDate: getDateKey(),
    endDate: "",
    targetCompletionDate: "",
    status: "draft",
    isPublished: false,
    enabled: true,
    order: specialMissions.length + 1,
    rewards: { xp: 0, gold: 0, stats: {}, badges: [], titles: [], rewardTickets: [] },
    earlyCompletionRewards: { xp: 0, gold: 0, stats: {}, badges: [], titles: [], rewardTickets: [] },
    settings: { recommendedQuestCount: 3, easyMode: true },
    chapters: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  });
}

function createSpecialMissionFromTemplateAction(templateId) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  const mission = createSpecialMissionFromTemplate(templateId, {
    ownerId: currentFirebaseUser?.uid || "",
    childId: progress.name || "",
    order: specialMissions.length + 1,
  });
  if (!mission) {
    setSpecialMissionMessage("テンプレートを読み込めませんでした", true);
    return;
  }
  specialMissions = [mission, ...specialMissions.map((item, index) => ({ ...item, order: index + 2 }))];
  editingSpecialMissionId = mission.id;
  saveSpecialMissions();
  render();
  setSpecialMissionMessage("テンプレートから特別ミッションを作成しました");
}

function createBlankSpecialMissionAction() {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  const mission = createBlankSpecialMission();
  specialMissions = [mission, ...specialMissions.map((item, index) => ({ ...item, order: index + 2 }))];
  editingSpecialMissionId = mission.id;
  saveSpecialMissions();
  render();
  setSpecialMissionMessage("空の特別ミッションを作成しました");
}

function updateSpecialMissionStatus(missionId, nextStatus) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  const mission = getSpecialMissionById(missionId);
  if (!mission) {
    return;
  }
  const status = ["draft", "published", "paused", "ended"].includes(nextStatus) ? nextStatus : "draft";
  const isPublished = status === "published" || status === "paused" || status === "ended";
  specialMissions = specialMissions.map((item) => (
    item.id === missionId
      ? normalizeSpecialMission({
          ...item,
          status,
          isPublished,
          enabled: status === "published" ? true : status !== "paused" && item.enabled !== false,
          updatedAt: new Date().toISOString(),
        })
      : item
  )).filter(Boolean);
  saveSpecialMissions();
  render();
  setSpecialMissionMessage(`「${mission.title}」を${getSpecialMissionStatusLabel(getSpecialMissionById(missionId) || mission)}にしました`);
}

function duplicateSpecialMission(missionId) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  const mission = getSpecialMissionById(missionId);
  if (!mission) {
    return;
  }
  const nowIso = new Date().toISOString();
  const copy = normalizeSpecialMission({
    ...clonePlainObject(mission),
    id: `special-copy-${Date.now()}`,
    title: `${mission.title} コピー`,
    status: "draft",
    isPublished: false,
    enabled: true,
    order: specialMissions.length + 1,
    createdAt: nowIso,
    updatedAt: nowIso,
  });
  specialMissions = [copy, ...specialMissions.map((item, index) => ({ ...item, order: index + 2 }))].filter(Boolean);
  editingSpecialMissionId = copy.id;
  saveSpecialMissions();
  render();
  setSpecialMissionMessage("特別ミッションを複製しました");
}

function deleteSpecialMission(missionId) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  const mission = getSpecialMissionById(missionId);
  if (!mission) {
    return;
  }
  const confirmed = window.confirm(`「${mission.title}」を削除しますか？\n進捗データは残ります。`);
  if (!confirmed) {
    return;
  }
  specialMissions = specialMissions.filter((item) => item.id !== missionId).map((item, index) => ({ ...item, order: index + 1 }));
  if (editingSpecialMissionId === missionId) {
    editingSpecialMissionId = null;
  }
  saveSpecialMissions();
  render();
  setSpecialMissionMessage("特別ミッションを削除しました");
}

function getPendingSpecialMissionApprovals() {
  return specialMissions.flatMap((mission) =>
    getSpecialMissionAllQuests(mission)
      .map((quest) => ({
        mission,
        quest,
        questProgress: getSpecialMissionQuestProgress(mission.id, quest.id),
      }))
      .filter(({ questProgress }) => questProgress.pendingApproval || questProgress.status === "pending_approval"),
  );
}

function addPendingApprovalNotification(mission, quest, questProgress, { notifyDevice = false } = {}) {
  const pendingHistory = [...questProgress.completionHistory]
    .reverse()
    .find((item) => item.status === "pending_approval");
  const reportId = pendingHistory?.completedAt || pendingHistory?.dateKey || mission.updatedAt || "pending";
  return addAppNotification({
    sourceId: `approval:${mission.id}:${quest.id}:${reportId}`,
    type: "approval",
    title: "承認待ちがあります",
    message: `${quest.title}の報告が届きました。`,
    action: "approval",
    notifyDevice,
  });
}

function syncPendingApprovalNotifications() {
  getPendingSpecialMissionApprovals().forEach(({ mission, quest, questProgress }) => {
    addPendingApprovalNotification(mission, quest, questProgress);
  });
}

function renderSpecialMissionApprovalQueue() {
  const pendingItems = getPendingSpecialMissionApprovals();

  const itemsHtml = pendingItems.map(({ mission, quest, questProgress }) => {
    const rewards = normalizeRewardBundle(quest.rewards || {});
    const pendingHistory = [...questProgress.completionHistory]
      .reverse()
      .find((item) => item.status === "pending_approval");
    const rewardMultiplier = isSpecialMissionWorksheetPageQuest(quest)
      ? Math.max(1, normalizeNonNegativeNumber(pendingHistory?.rewardMultiplier, 1))
      : 1;
    const countText = isSpecialMissionWorksheetPageQuest(quest)
      ? `${rewardMultiplier}ページ`
      : quest.totalTargetCount > 1
      ? `${questProgress.completionCount} / ${quest.totalTargetCount}`
      : "1回";
    return `
      <article class="special-mission-approval-item">
        <div>
          <span>${escapeHtml(mission.icon || "⭐")} ${escapeHtml(mission.title)}</span>
          <strong>${escapeHtml(quest.title)}</strong>
          <small>${escapeHtml(quest.chapterTitle)} ・ 報告 ${escapeHtml(countText)}</small>
        </div>
        <div class="special-mission-recommend-rewards">
          ${rewards.xp > 0 ? `<span>+${formatNumber(rewards.xp * rewardMultiplier)} XP</span>` : ""}
          ${rewards.gold > 0 ? `<span>+${formatNumber(rewards.gold * rewardMultiplier)} G</span>` : ""}
        </div>
        <div class="special-mission-approval-actions">
          <button class="quest-manage-button" type="button" data-approve-special-mission-quest="${escapeHtml(mission.id)}" data-special-quest-id="${escapeHtml(quest.id)}">承認</button>
          <button class="quest-manage-button is-secondary" type="button" data-reject-special-mission-quest="${escapeHtml(mission.id)}" data-special-quest-id="${escapeHtml(quest.id)}">差し戻し</button>
        </div>
      </article>
    `;
  }).join("");

  return itemsHtml;
}

function renderSpecialMissionApprovalSummary() {
  const summary = document.querySelector("[data-special-approval-summary]");
  const count = document.querySelector("[data-special-approval-count]");
  const toggle = document.querySelector("[data-special-approval-toggle]");
  const content = document.querySelector("[data-special-approval-content]");
  if (!summary || !count || !toggle || !content) {
    return;
  }

  const pendingItems = getPendingSpecialMissionApprovals();
  const hasPendingItems = pendingItems.length > 0;
  if (!hasPendingItems) {
    isSpecialApprovalQueueOpen = false;
  }

  summary.hidden = !hasPendingItems;
  count.textContent = `${pendingItems.length}件`;
  toggle.setAttribute("aria-expanded", String(isSpecialApprovalQueueOpen));
  const indicator = toggle.querySelector(".special-approval-summary-indicator");
  if (indicator) {
    indicator.textContent = isSpecialApprovalQueueOpen ? "▼" : "▶";
  }
  content.hidden = !isSpecialApprovalQueueOpen;
  content.innerHTML = hasPendingItems ? renderSpecialMissionApprovalQueue() : "";
}

function renderSpecialMissionChapterEditor(mission) {
  if (!mission.chapters.length) {
    return `<p class="managed-quest-empty">チャプターはまだありません。</p>`;
  }

  return `
    <div class="special-mission-chapter-editor">
      <div>
        <p class="section-kicker">Chapters</p>
        <h4>チャプターとクエスト</h4>
        <p>家庭の宿題内容に合わせて、追加・削除・表示順・報酬を調整できます。</p>
      </div>
      ${mission.chapters.map((chapter) => `
        <section class="special-mission-chapter-edit-card">
          <label>
            チャプター名
            <input type="text" name="chapterTitle:${escapeHtml(chapter.id)}" value="${escapeHtml(chapter.title)}" maxlength="50">
          </label>
          <label>
            説明
            <textarea name="chapterDescription:${escapeHtml(chapter.id)}" rows="2" maxlength="180">${escapeHtml(chapter.description)}</textarea>
          </label>
          <div class="special-mission-quest-edit-list">
            ${chapter.quests.map((quest) => {
              const rewards = normalizeRewardBundle(quest.rewards || {});
              return `
                <article class="special-mission-quest-edit-card">
                  <label>
                    クエスト名
                    <input type="text" name="questTitle:${escapeHtml(quest.id)}" value="${escapeHtml(quest.title)}" maxlength="60">
                  </label>
                  <label>
                    説明
                    <textarea name="questDescription:${escapeHtml(quest.id)}" rows="2" maxlength="180">${escapeHtml(quest.description)}</textarea>
                  </label>
                  <div class="special-mission-quest-edit-grid">
                    ${quest.questType === "period_count" ? `<label>目標回数
                      <input type="number" name="questCount:${escapeHtml(quest.id)}" min="1" max="999" required value="${quest.totalTargetCount}">
                    </label>` : ""}
                    <label>
                      順番
                      <input type="number" name="questOrder:${escapeHtml(quest.id)}" inputmode="numeric" min="1" max="999" value="${quest.order}">
                    </label>
                    <label>
                      XP
                      <input type="number" name="questXp:${escapeHtml(quest.id)}" inputmode="numeric" min="0" max="9999" value="${rewards.xp}">
                    </label>
                    <label>
                      Gold
                      <input type="number" name="questGold:${escapeHtml(quest.id)}" inputmode="numeric" min="0" max="9999" value="${rewards.gold}">
                    </label>
                    <label>
                      能力
                      <select name="questStat:${escapeHtml(quest.id)}">
                        ${STAT_KEYS.map((stat) => `<option value="${stat}"${quest.stat === stat ? " selected" : ""}>${stat}</option>`).join("")}
                      </select>
                    </label>
                    <label>
                      目安分
                      <input type="number" name="questMinutes:${escapeHtml(quest.id)}" inputmode="numeric" min="0" max="180" value="${quest.estimatedMinutes}">
                    </label>
                  </div>
                  <div class="special-mission-quest-flags">
                    <label class="setting-check">
                      <input type="checkbox" name="questRequired:${escapeHtml(quest.id)}"${quest.required ? " checked" : ""}>
                      <span>必須</span>
                    </label>
                    <label class="setting-check">
                      <input type="checkbox" name="questApproval:${escapeHtml(quest.id)}"${quest.approvalRequired ? " checked" : ""}>
                      <span>承認あり</span>
                    </label>
                    <label class="setting-check is-danger">
                      <input type="checkbox" name="questDelete:${escapeHtml(quest.id)}">
                      <span>削除する</span>
                    </label>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
          <div class="special-mission-new-quest-card">
            <p class="section-kicker">Add Quest</p>
            <h5>この章にクエストを追加</h5>
            <label>
              クエスト名
              <input type="text" name="newQuestTitle:${escapeHtml(chapter.id)}" maxlength="60" placeholder="例：計算を10分進める">
            </label>
            <label>
              説明
              <textarea name="newQuestDescription:${escapeHtml(chapter.id)}" rows="2" maxlength="180" placeholder="短い説明を入力"></textarea>
            </label>
            <div class="special-mission-quest-edit-grid">
              <label>
                XP
                <input type="number" name="newQuestXp:${escapeHtml(chapter.id)}" inputmode="numeric" min="0" max="9999" value="10">
              </label>
              <label>
                Gold
                <input type="number" name="newQuestGold:${escapeHtml(chapter.id)}" inputmode="numeric" min="0" max="9999" value="3">
              </label>
              <label>
                能力
                <select name="newQuestStat:${escapeHtml(chapter.id)}">
                  ${STAT_KEYS.map((stat) => `<option value="${stat}">${stat}</option>`).join("")}
                </select>
              </label>
              <label>
                目安分
                <input type="number" name="newQuestMinutes:${escapeHtml(chapter.id)}" inputmode="numeric" min="0" max="180" value="10">
              </label>
            </div>
            <div class="special-mission-quest-flags">
              <label class="setting-check">
                <input type="checkbox" name="newQuestRequired:${escapeHtml(chapter.id)}" checked>
                <span>必須</span>
              </label>
              <label class="setting-check">
                <input type="checkbox" name="newQuestApproval:${escapeHtml(chapter.id)}">
                <span>承認あり</span>
              </label>
            </div>
          </div>
        </section>
      `).join("")}
    </div>
  `;
}

function renderSpecialMissionManager() {
  const list = document.querySelector("[data-special-mission-list]");
  if (!list) {
    return;
  }

  list.innerHTML = "";
  renderSpecialMissionApprovalSummary();
  if (specialMissions.length === 0) {
    const empty = document.createElement("p");
    empty.className = "managed-quest-empty";
    empty.textContent = "特別ミッションはまだありません。テンプレートから作成できます。";
    list.append(empty);
    return;
  }

  specialMissions.forEach((mission) => {
    const item = document.createElement("article");
    item.className = `special-mission-item status-${mission.status}${mission.enabled ? "" : " is-disabled"}`;
    const chapterCount = mission.chapters.length;
    const questCount = getSpecialMissionQuestCount(mission);

    if (mission.id === editingSpecialMissionId) {
      item.innerHTML = `
        <form class="special-mission-edit-form" data-edit-special-mission-form="${escapeHtml(mission.id)}">
          <label>
            ミッション名
            <input type="text" name="title" value="${escapeHtml(mission.title)}" maxlength="40" required>
          </label>
          <label>
            説明
            <textarea name="description" rows="3" maxlength="160">${escapeHtml(mission.description)}</textarea>
          </label>
          <label>
            ストーリー
            <textarea name="story" rows="4" maxlength="360">${escapeHtml(mission.story)}</textarea>
          </label>
          <div class="special-mission-edit-grid">
            <label>
              開始日
              <input type="date" name="startDate" value="${escapeHtml(mission.startDate)}">
            </label>
            <label>
              終了日
              <input type="date" name="endDate" value="${escapeHtml(mission.endDate)}">
            </label>
            <label>
              推奨クリア日
              <input type="date" name="targetCompletionDate" value="${escapeHtml(mission.targetCompletionDate)}">
            </label>
            <label>
              テーマ
              <select name="theme">
                <option value="guild"${mission.theme === "guild" ? " selected" : ""}>ギルド</option>
                <option value="summer"${mission.theme === "summer" ? " selected" : ""}>夏休み</option>
                <option value="winter"${mission.theme === "winter" ? " selected" : ""}>冬休み</option>
                <option value="spring"${mission.theme === "spring" ? " selected" : ""}>春休み</option>
                <option value="study"${mission.theme === "study" ? " selected" : ""}>学習</option>
                <option value="habit"${mission.theme === "habit" ? " selected" : ""}>生活習慣</option>
              </select>
            </label>
            <label>
              アイコン
              <input type="text" name="icon" value="${escapeHtml(mission.icon)}" maxlength="4">
            </label>
            <label>
              おすすめ件数
              <input type="number" name="recommendedQuestCount" inputmode="numeric" min="1" max="10" value="${mission.settings.recommendedQuestCount}">
            </label>
          </div>
          <div class="reward-input-grid">
            <label>
              最終XP
              <input type="number" name="rewardXp" inputmode="numeric" min="0" max="9999" value="${mission.rewards.xp}">
            </label>
            <label>
              最終Gold
              <input type="number" name="rewardGold" inputmode="numeric" min="0" max="9999" value="${mission.rewards.gold}">
            </label>
            <label>
              早期XP
              <input type="number" name="earlyXp" inputmode="numeric" min="0" max="9999" value="${mission.earlyCompletionRewards.xp}">
            </label>
            <label>
              早期Gold
              <input type="number" name="earlyGold" inputmode="numeric" min="0" max="9999" value="${mission.earlyCompletionRewards.gold}">
            </label>
          </div>
          <label class="setting-check">
            <input type="checkbox" name="enabled"${mission.enabled ? " checked" : ""}>
            <span>有効にする</span>
          </label>
          ${renderSpecialMissionChapterEditor(mission)}
          <p class="form-message" data-edit-special-mission-message aria-live="polite"></p>
          <div class="special-mission-actions">
            <button class="quest-manage-button" type="submit">保存</button>
            <button class="quest-manage-button is-secondary" type="button" data-cancel-edit-special-mission>キャンセル</button>
          </div>
        </form>
      `;
    } else {
      item.innerHTML = `
        <div class="special-mission-summary">
          <div class="special-mission-title-row">
            <span class="special-mission-icon">${escapeHtml(mission.icon || "⭐")}</span>
            <div>
              <h4>${escapeHtml(mission.title)}</h4>
              <p>${escapeHtml(mission.description || "説明はまだありません。")}</p>
            </div>
          </div>
          <div class="quest-title-badges">
            <span class="quest-category-badge">${getSpecialMissionStatusLabel(mission)}</span>
            <span class="quest-frequency-badge">${escapeHtml(getSpecialMissionThemeLabel(mission.theme))}</span>
            <span class="quest-period-badge">${escapeHtml(getSpecialMissionPeriodLabel(mission))}</span>
          </div>
          <div class="managed-meta-grid" aria-label="特別ミッション設定">
            <span><small>章</small><strong>${chapterCount}</strong></span>
            <span><small>クエスト</small><strong>${questCount}</strong></span>
            <span><small>おすすめ</small><strong>${mission.settings.recommendedQuestCount}</strong></span>
          </div>
        </div>
        <div class="special-mission-actions">
          <button class="quest-manage-button" type="button" data-edit-special-mission="${escapeHtml(mission.id)}">編集</button>
          ${
            mission.status === "published"
              ? `<button class="quest-manage-button is-secondary" type="button" data-special-mission-status="${escapeHtml(mission.id)}" data-status="paused">一時停止</button>`
              : `<button class="quest-manage-button" type="button" data-special-mission-status="${escapeHtml(mission.id)}" data-status="published">公開</button>`
          }
          <button class="quest-manage-button is-secondary" type="button" data-duplicate-special-mission="${escapeHtml(mission.id)}">複製</button>
          <button class="quest-manage-button is-danger" type="button" data-delete-special-mission="${escapeHtml(mission.id)}">削除</button>
        </div>
      `;
    }

    list.append(item);
  });
}

function handleSpecialMissionEditSubmit(event) {
  const form = event.target.closest("[data-edit-special-mission-form]");
  if (!form) {
    return;
  }
  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const missionId = form.dataset.editSpecialMissionForm;
  const mission = getSpecialMissionById(missionId);
  const message = form.querySelector("[data-edit-special-mission-message]");
  if (!mission) {
    return;
  }

  const formData = new FormData(form);
  const title = String(formData.get("title") || "").trim();
  const startDate = normalizeDateKeyInput(formData.get("startDate"));
  const endDate = normalizeDateKeyInput(formData.get("endDate"));
  const targetCompletionDate = normalizeDateKeyInput(formData.get("targetCompletionDate"));

  if (!title) {
    if (message) {
      message.textContent = "ミッション名を入力してください";
      message.classList.add("is-error");
    }
    return;
  }
  if (startDate && endDate && startDate > endDate) {
    if (message) {
      message.textContent = "終了日は開始日以降にしてください";
      message.classList.add("is-error");
    }
    return;
  }
  if (targetCompletionDate && endDate && targetCompletionDate > endDate) {
    if (message) {
      message.textContent = "推奨クリア日は終了日以前にしてください";
      message.classList.add("is-error");
    }
    return;
  }

  specialMissions = specialMissions.map((item) => {
    if (item.id !== missionId) {
      return item;
    }
    const deletedQuestIds = new Set(item.chapters.flatMap((chapter) =>
      chapter.quests
        .filter((quest) => formData.get(`questDelete:${quest.id}`) === "on")
        .map((quest) => quest.id),
    ));
    const updatedChapters = item.chapters.map((chapter, chapterIndex) => {
      const updatedExistingQuests = chapter.quests
        .filter((quest) => formData.get(`questDelete:${quest.id}`) !== "on")
        .map((quest) => {
          const stat = STAT_KEYS.includes(formData.get(`questStat:${quest.id}`))
            ? String(formData.get(`questStat:${quest.id}`))
            : quest.stat;
          const rewards = normalizeRewardBundle(quest.rewards || {});
          const statReward = normalizeNonNegativeNumber(rewards.stats[stat], 1) || 1;
          const count = Number(formData.get(`questCount:${quest.id}`));
          return {
            ...quest,
            ...(quest.questType === "period_count" && Number.isInteger(count) && count > 0 ? {
              totalTargetCount: count,
              progressSettings: { ...quest.progressSettings, targetValue: count, totalValue: count },
            } : {}),
            title: String(formData.get(`questTitle:${quest.id}`) || quest.title).trim() || quest.title,
            description: String(formData.get(`questDescription:${quest.id}`) || quest.description).trim(),
            estimatedMinutes: formData.get(`questMinutes:${quest.id}`),
            required: formData.get(`questRequired:${quest.id}`) === "on",
            approvalRequired: formData.get(`questApproval:${quest.id}`) === "on",
            order: formData.get(`questOrder:${quest.id}`),
            prerequisiteQuestIds: quest.prerequisiteQuestIds.filter((questId) => !deletedQuestIds.has(questId)),
            stat,
            rewards: {
              ...rewards,
              xp: formData.get(`questXp:${quest.id}`),
              gold: formData.get(`questGold:${quest.id}`),
              stats: { [stat]: statReward },
            },
          };
        });
      const newQuestTitle = String(formData.get(`newQuestTitle:${chapter.id}`) || "").trim();
      const newQuestStat = STAT_KEYS.includes(formData.get(`newQuestStat:${chapter.id}`))
        ? String(formData.get(`newQuestStat:${chapter.id}`))
        : "END";
      const newQuest = newQuestTitle
        ? [{
            id: `custom-${chapter.id}-${Date.now()}-${chapterIndex + 1}`,
            title: newQuestTitle,
            description: String(formData.get(`newQuestDescription:${chapter.id}`) || "").trim(),
            category: "study",
            questType: "once",
            stat: newQuestStat,
            estimatedMinutes: formData.get(`newQuestMinutes:${chapter.id}`),
            required: formData.get(`newQuestRequired:${chapter.id}`) === "on",
            approvalRequired: formData.get(`newQuestApproval:${chapter.id}`) === "on",
            order: chapter.quests.length + 1,
            rewards: {
              xp: formData.get(`newQuestXp:${chapter.id}`),
              gold: formData.get(`newQuestGold:${chapter.id}`),
              stats: { [newQuestStat]: 1 },
            },
          }]
        : [];
      const sortedQuests = [...updatedExistingQuests, ...newQuest]
        .sort((a, b) => normalizeNonNegativeNumber(a.order, 0) - normalizeNonNegativeNumber(b.order, 0))
        .map((quest, questIndex) => ({ ...quest, order: questIndex + 1 }));

      return {
        ...chapter,
        title: String(formData.get(`chapterTitle:${chapter.id}`) || chapter.title).trim() || chapter.title,
        description: String(formData.get(`chapterDescription:${chapter.id}`) || chapter.description).trim(),
        quests: sortedQuests,
      };
    });
    return normalizeSpecialMission({
      ...item,
      title,
      description: formData.get("description"),
      story: formData.get("story"),
      icon: formData.get("icon"),
      theme: formData.get("theme"),
      themePreset: formData.get("theme"),
      startDate,
      endDate,
      targetCompletionDate,
      enabled: formData.get("enabled") === "on",
      rewards: {
        ...item.rewards,
        xp: formData.get("rewardXp"),
        gold: formData.get("rewardGold"),
      },
      earlyCompletionRewards: {
        ...item.earlyCompletionRewards,
        xp: formData.get("earlyXp"),
        gold: formData.get("earlyGold"),
      },
      settings: {
        ...item.settings,
        recommendedQuestCount: formData.get("recommendedQuestCount"),
      },
      chapters: updatedChapters,
      updatedAt: new Date().toISOString(),
    });
  }).filter(Boolean);

  const repairedPendingApprovals = reconcileDisabledSpecialMissionApprovals();
  editingSpecialMissionId = null;
  saveSpecialMissions();
  if (repairedPendingApprovals) {
    saveProgress();
    saveSpecialMissionProgress();
  }
  render();
  setSpecialMissionMessage(
    repairedPendingApprovals
      ? "特別ミッションを保存し、不要な承認待ちを完了に直しました"
      : "特別ミッションを保存しました",
  );
}

function handleSpecialMissionQuestReportSubmit(event) {
  const form = event.target.closest("[data-special-mission-quest-report]");
  if (!form) {
    return;
  }
  event.preventDefault();
  const draftKey = `${form.dataset.specialMissionQuestReport}:${form.dataset.specialQuestId}`;
  specialMissionPageCountDrafts.delete(draftKey);
  completeSpecialMissionQuest(
    form.dataset.specialMissionQuestReport,
    form.dataset.specialQuestId,
    { reportValue: new FormData(form).get("reportValue") },
  );
}

function updateSpecialMissionBatchRewardPreview(input) {
  const form = input.closest("[data-special-mission-quest-report]");
  if (!form) {
    return;
  }
  const draftKey = `${form.dataset.specialMissionQuestReport}:${form.dataset.specialQuestId}`;
  if (input.value === "") {
    specialMissionPageCountDrafts.delete(draftKey);
  } else {
    specialMissionPageCountDrafts.set(draftKey, input.value);
  }
  const maxPages = Math.max(1, normalizeNonNegativeNumber(input.max, 1));
  const pageCount = Math.min(maxPages, Math.max(1, Math.floor(normalizeNonNegativeNumber(input.value, 1))));
  form.querySelectorAll("[data-special-mission-reward-xp]").forEach((element) => {
    const baseReward = normalizeNonNegativeNumber(element.dataset.specialMissionRewardXp, 0);
    element.textContent = `+${formatNumber(baseReward * pageCount)} XP`;
  });
  form.querySelectorAll("[data-special-mission-reward-gold]").forEach((element) => {
    const baseReward = normalizeNonNegativeNumber(element.dataset.specialMissionRewardGold, 0);
    element.textContent = `+${formatNumber(baseReward * pageCount)} G`;
  });
  form.querySelectorAll("[data-special-mission-reward-stat]").forEach((element) => {
    const baseReward = normalizeNonNegativeNumber(element.dataset.specialMissionRewardStatValue, 0);
    element.textContent = `${getStatLabel(element.dataset.specialMissionRewardStat)} +${formatNumber(baseReward * pageCount)}`;
  });
}

function isSpecialMissionActive(mission, dateKey = getDateKey()) {
  if (!mission || !mission.enabled || mission.status !== "published" || !mission.isPublished) {
    return false;
  }
  if (mission.startDate && dateKey < mission.startDate) {
    return false;
  }
  if (mission.endDate && dateKey > mission.endDate) {
    return false;
  }
  return true;
}

function isSpecialMissionEnded(mission, dateKey = getDateKey()) {
  if (!mission || !mission.enabled || !mission.isPublished) {
    return false;
  }
  return mission.status === "ended" || Boolean(mission.endDate && dateKey > mission.endDate);
}

function getEndedSpecialMissions(dateKey = getDateKey()) {
  return specialMissions
    .filter((mission) => isSpecialMissionEnded(mission, dateKey))
    .sort((a, b) => String(b.endDate || b.updatedAt || "").localeCompare(String(a.endDate || a.updatedAt || "")));
}

function getLatestEndedSpecialMission(dateKey = getDateKey()) {
  return getEndedSpecialMissions(dateKey)[0] || null;
}

function getActiveSpecialMissions(dateKey = getDateKey()) {
  return specialMissions
    .filter((mission) => isSpecialMissionActive(mission, dateKey))
    .sort((a, b) => a.order - b.order);
}

function getPrimarySpecialMission() {
  return getActiveSpecialMissions()[0] || null;
}

function getSpecialMissionProgressState(missionId) {
  if (!specialMissionProgress[missionId]) {
    specialMissionProgress[missionId] = normalizeSpecialMissionProgress({
      [missionId]: {
        questProgress: {},
        chapterBosses: {},
        claimedRewards: [],
        earlyCompletionRewarded: false,
        endSummaryShown: false,
        mainCompletedAt: "",
        completedAt: "",
        updatedAt: new Date().toISOString(),
      },
    })[missionId];
  }
  return specialMissionProgress[missionId];
}

function getSpecialMissionQuestProgress(missionId, questId) {
  const missionProgress = getSpecialMissionProgressState(missionId);
  if (!missionProgress.questProgress[questId]) {
    missionProgress.questProgress[questId] = normalizeSpecialQuestProgress();
  }
  return missionProgress.questProgress[questId];
}

function getSpecialMissionAllQuests(mission) {
  return mission.chapters.flatMap((chapter) =>
    chapter.quests.map((quest) => ({
      ...quest,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      chapterOrder: chapter.order,
    })),
  ).sort((a, b) => (a.chapterOrder - b.chapterOrder) || (a.order - b.order));
}

function appendSpecialMissionCompletionHistory(questProgress, reportUpdate, completedAtIso, dateKey, status) {
  return [
    ...questProgress.completionHistory,
    {
      id: `completion-${completedAtIso}-${questProgress.completionHistory.length}`,
      completedAt: completedAtIso,
      dateKey,
      status,
      resolvedAt: "",
      currentValue: reportUpdate.currentValue,
      completionCount: reportUpdate.completionCount,
      percent: reportUpdate.percent,
      rewardMultiplier: Math.max(1, normalizeNonNegativeNumber(reportUpdate.rewardMultiplier, 1)),
    },
  ];
}

function resolveLatestSpecialMissionCompletionHistory(questProgress, status, resolvedAt) {
  let resolved = false;
  return questProgress.completionHistory.map((item, index, items) => {
    const reverseIndex = items.length - 1 - index;
    const target = items[reverseIndex];
    if (!resolved && target.status === "pending_approval") {
      resolved = true;
      return { ...target, status, resolvedAt };
    }
    return target;
  }).reverse();
}

function getSpecialMissionCompletionHistory(mission) {
  const entries = [];
  getSpecialMissionAllQuests(mission).forEach((quest) => {
    const questProgress = getSpecialMissionQuestProgress(mission.id, quest.id);
    const storedHistory = questProgress.completionHistory.length > 0
      ? questProgress.completionHistory
      : questProgress.completedDates.map((dateKey, index) => ({
          id: `legacy-${quest.id}-${dateKey}-${index}`,
          completedAt: index === questProgress.completedDates.length - 1
            ? questProgress.approvedAt || questProgress.rewardedAt || ""
            : "",
          dateKey,
          status: questProgress.pendingApproval ? "pending_approval" : "completed",
          resolvedAt: "",
          currentValue: questProgress.currentValue,
          completionCount: Math.min(questProgress.completionCount, index + 1),
          percent: questProgress.percent,
        }));
    storedHistory.forEach((item) => {
      entries.push({ ...item, quest });
    });
  });
  return entries.sort((a, b) => {
    const aTime = a.completedAt || `${a.dateKey || ""}T00:00:00`;
    const bTime = b.completedAt || `${b.dateKey || ""}T00:00:00`;
    return bTime.localeCompare(aTime);
  });
}

function getSpecialMissionEndRecord(mission) {
  const summary = getSpecialMissionProgressSummary(mission);
  const missionProgress = getSpecialMissionProgressState(mission.id);
  const earned = getSpecialMissionCompletionHistory(mission)
    .filter((item) => item.status === "completed" || item.status === "approved")
    .reduce((totals, item) => {
      const rewards = normalizeRewardBundle(item.quest.rewards || {});
      const multiplier = Math.max(1, normalizeNonNegativeNumber(item.rewardMultiplier, 1));
      totals.xp += rewards.xp * multiplier;
      totals.gold += rewards.gold * multiplier;
      return totals;
    }, { xp: 0, gold: 0 });
  if (missionProgress.earlyCompletionRewarded) {
    earned.xp += mission.earlyCompletionRewards.xp;
    earned.gold += mission.earlyCompletionRewards.gold;
  }
  if (missionProgress.claimedRewards.includes("final")) {
    earned.xp += mission.rewards.xp;
    earned.gold += mission.rewards.gold;
  }
  return {
    ...summary,
    ...earned,
    badges: missionProgress.earnedBadges || [],
    titles: missionProgress.earnedTitles || [],
    rewardTickets: missionProgress.rewardTickets || [],
    reflectionComment: missionProgress.reflectionComment || "",
  };
}

function formatSpecialMissionRecordDate(value) {
  if (!value) return "未記録";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T12:00:00+09:00`) : new Date(value);
  if (Number.isNaN(date.getTime())) return "未記録";
  return date.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "short", day: "numeric" });
}

function getSpecialMissionRecordJourney(mission) {
  const missionProgress = getSpecialMissionProgressState(mission.id);
  const completedHistory = getSpecialMissionCompletionHistory(mission)
    .filter((item) => ["completed", "approved"].includes(item.status));
  const dateKeys = completedHistory
    .map((item) => item.dateKey || (item.completedAt ? getDateKey(new Date(item.completedAt)) : ""))
    .filter(Boolean)
    .sort();
  const startedDate = dateKeys[0] || mission.startDate || "";
  const completedValue = missionProgress.completedAt || missionProgress.mainCompletedAt || dateKeys.at(-1) || "";
  const completedDate = completedValue ? (/^\d{4}-\d{2}-\d{2}$/.test(completedValue) ? completedValue : getDateKey(new Date(completedValue))) : "";
  const durationDays = startedDate && completedDate ? Math.max(1, getDayDifference(startedDate, completedDate) + 1) : 0;
  return {
    startedDate,
    completedDate,
    durationDays,
    earlyLabel: missionProgress.earlyCompletionRewarded
      ? "早期クリア達成"
      : missionProgress.mainCompletedAt
        ? "通常クリア"
        : "未達成",
  };
}

function renderSpecialMissionArchive() {
  const card = document.querySelector("[data-special-mission-archive-card]");
  const endedMissions = getEndedSpecialMissions();
  const mission = endedMissions[0] || null;
  if (!card) {
    return;
  }
  card.hidden = !mission;
  if (!mission) {
    return;
  }
  const record = getSpecialMissionEndRecord(mission);
  card.dataset.missionTheme = String(mission.theme || "guild");
  setText("[data-special-mission-archive-icon]", mission.icon || "📜");
  setText("[data-special-mission-archive-title]", mission.title);
  setText("[data-special-mission-archive-progress]", `${record.percent}%`);
  setText("[data-special-mission-archive-count]", `${record.completed} / ${record.total}`);
  setText("[data-special-mission-archive-xp]", `${formatNumber(record.xp)} XP`);
  setText("[data-special-mission-archive-gold]", `${formatNumber(record.gold)} G`);
  setText("[data-special-mission-archive-record-count]", `${endedMissions.length}件`);
}

function getSpecialMissionReportMissions(currentMission = null) {
  const endedMissions = getEndedSpecialMissions();
  if (!currentMission || endedMissions.some((mission) => mission.id === currentMission.id)) {
    return endedMissions;
  }
  return [currentMission, ...endedMissions];
}

function showSpecialMissionEndSummary(mission) {
  const modal = document.querySelector("[data-special-mission-end-modal]");
  if (!modal || !mission) {
    return;
  }
  const record = getSpecialMissionEndRecord(mission);
  const journey = getSpecialMissionRecordJourney(mission);
  const reportMissions = getSpecialMissionReportMissions(mission);
  const reportIndex = Math.max(0, reportMissions.findIndex((item) => item.id === mission.id));
  modal.dataset.missionId = mission.id;
  setText("[data-special-mission-end-icon]", mission.icon || "🏆");
  setText("[data-special-mission-end-title]", mission.title);
  setText("[data-special-mission-end-progress]", `${record.percent}%`);
  setText("[data-special-mission-end-count]", `${record.completed} / ${record.total}`);
  setText("[data-special-mission-end-xp]", `${formatNumber(record.xp)} XP`);
  setText("[data-special-mission-end-gold]", `${formatNumber(record.gold)} G`);
  setText("[data-special-mission-end-period]", `${formatSpecialMissionRecordDate(mission.startDate)}〜${formatSpecialMissionRecordDate(mission.endDate)}`);
  setText("[data-special-mission-end-duration]", journey.durationDays > 0 ? `${journey.durationDays}日` : "未記録");
  setText("[data-special-mission-end-completed-date]", formatSpecialMissionRecordDate(journey.completedDate));
  setText("[data-special-mission-end-early]", journey.earlyLabel);
  setText("[data-special-mission-report-position]", `${reportIndex + 1} / ${reportMissions.length}`);
  const newerButton = document.querySelector("[data-special-mission-report-nav='newer']");
  const olderButton = document.querySelector("[data-special-mission-report-nav='older']");
  if (newerButton) newerButton.disabled = reportIndex <= 0;
  if (olderButton) olderButton.disabled = reportIndex >= reportMissions.length - 1;
  const chapterList = document.querySelector("[data-special-mission-end-chapters]");
  if (chapterList) {
    chapterList.innerHTML = mission.chapters.map((chapter) => {
      const chapterSummary = getSpecialMissionChapterSummary(mission, chapter);
      const completed = chapterSummary.total > 0 && chapterSummary.completed >= chapterSummary.total;
      return `
        <div class="special-mission-end-chapter${completed ? " is-complete" : ""}">
          <span aria-hidden="true">${escapeHtml(chapter.icon || "📜")}</span>
          <strong>${escapeHtml(chapter.title)}</strong>
          <em>${chapterSummary.completed} / ${chapterSummary.total}</em>
        </div>
      `;
    }).join("");
  }
  const specialRewards = document.querySelector("[data-special-mission-end-special-rewards]");
  if (specialRewards) {
    const rewardItems = [
      ...record.badges.map((item) => `🏅 ${item.name}`),
      ...record.titles.map((item) => `👑 ${item.name}`),
      ...record.rewardTickets.map((item) => `🎟️ ${item.name}`),
    ];
    specialRewards.hidden = rewardItems.length === 0;
    specialRewards.innerHTML = rewardItems.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
  }
  const comment = document.querySelector("[data-special-mission-end-comment]");
  const commentInput = document.querySelector("[data-special-mission-reflection-input]");
  const commentForm = document.querySelector("[data-special-mission-reflection-form]");
  if (comment) {
    comment.textContent = record.reflectionComment || "保護者からのコメントはまだありません。";
    comment.classList.toggle("is-empty", !record.reflectionComment);
  }
  if (commentInput) commentInput.value = record.reflectionComment;
  if (commentForm) {
    commentForm.hidden = !isParentUnlocked;
    commentForm.dataset.missionId = mission.id;
  }
  const duplicateButton = document.querySelector("[data-duplicate-special-mission-from-report]");
  if (duplicateButton) {
    duplicateButton.hidden = !isParentUnlocked;
    duplicateButton.dataset.missionId = mission.id;
  }
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("is-visible"));
}

function navigateSpecialMissionReport(direction) {
  const modal = document.querySelector("[data-special-mission-end-modal]");
  const currentMission = getSpecialMissionById(modal?.dataset.missionId || "");
  if (!currentMission) return;
  const reportMissions = getSpecialMissionReportMissions(currentMission);
  const currentIndex = reportMissions.findIndex((mission) => mission.id === currentMission.id);
  const nextIndex = direction === "newer" ? currentIndex - 1 : currentIndex + 1;
  const nextMission = reportMissions[nextIndex];
  if (!nextMission) return;
  showSpecialMissionEndSummary(nextMission);
  modal.scrollTo({ top: 0, behavior: "smooth" });
}

function duplicateSpecialMissionFromReport(missionId) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  const mission = getSpecialMissionById(missionId);
  if (!mission || !window.confirm(`「${mission.title}」を次の作戦用に複製しますか？`)) return;
  duplicateSpecialMission(missionId);
  closeSpecialMissionEndSummary();
  switchScreen("admin");
}

function finishSpecialMissionReportPrint() {
  document.body.classList.remove("is-printing-special-report");
  const previousTitle = document.body.dataset.previousDocumentTitle;
  if (previousTitle) {
    document.title = previousTitle;
    delete document.body.dataset.previousDocumentTitle;
  }
}

function printSpecialMissionReport() {
  const modal = document.querySelector("[data-special-mission-end-modal]");
  const mission = getSpecialMissionById(modal?.dataset.missionId || "");
  if (!modal || modal.hidden || !mission) return;
  document.body.dataset.previousDocumentTitle = document.title;
  document.title = `${mission.title} 冒険報告書`;
  document.body.classList.add("is-printing-special-report");
  window.print();
}

function handleSpecialMissionReflectionSubmit(event) {
  const form = event.target.closest("[data-special-mission-reflection-form]");
  if (!form) return;
  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }
  const missionId = form.dataset.missionId;
  const missionProgress = getSpecialMissionProgressState(missionId);
  const comment = String(new FormData(form).get("reflectionComment") || "").trim().slice(0, 180);
  missionProgress.reflectionComment = comment;
  missionProgress.updatedAt = new Date().toISOString();
  saveSpecialMissionProgress();
  const commentElement = document.querySelector("[data-special-mission-end-comment]");
  if (commentElement) {
    commentElement.textContent = comment || "保護者からのコメントはまだありません。";
    commentElement.classList.toggle("is-empty", !comment);
  }
  const message = form.querySelector("[data-special-mission-reflection-message]");
  if (message) message.textContent = comment ? "コメントを保存しました" : "コメントを削除しました";
}

function closeSpecialMissionEndSummary() {
  const modal = document.querySelector("[data-special-mission-end-modal]");
  if (!modal) {
    return;
  }
  const missionId = modal.dataset.missionId;
  if (missionId) {
    const missionProgress = getSpecialMissionProgressState(missionId);
    missionProgress.endSummaryShown = true;
    missionProgress.updatedAt = new Date().toISOString();
    saveSpecialMissionProgress();
  }
  modal.classList.remove("is-visible");
  window.setTimeout(() => {
    modal.hidden = true;
  }, 180);
}

function queueSpecialMissionEndSummaryIfNeeded() {
  const mission = getLatestEndedSpecialMission();
  if (!mission || getSpecialMissionProgressState(mission.id).endSummaryShown) {
    return;
  }
  window.clearTimeout(specialMissionEndSummaryTimer);
  specialMissionEndSummaryTimer = window.setTimeout(() => {
    const blockingModal = document.querySelector(
      "[data-setup-modal]:not([hidden]), [data-onboarding-modal]:not([hidden]), [data-version-notes-modal]:not([hidden]), [data-cloud-migration-modal]:not([hidden]), [data-notification-center]:not([hidden])",
    );
    const homeIsVisible = document.querySelector("[data-screen='home']")?.classList.contains("is-active");
    if (!homeIsVisible) {
      return;
    }
    if (blockingModal) {
      queueSpecialMissionEndSummaryIfNeeded();
      return;
    }
    showSpecialMissionEndSummary(mission);
  }, 1200);
}

function formatSpecialMissionHistoryDate(item) {
  if (item.completedAt) {
    const date = new Date(item.completedAt);
    if (!Number.isNaN(date.getTime())) {
      const parts = getJapanDateTimeParts(date);
      return `${Number(parts.month)}/${Number(parts.day)} ${parts.hour}:${parts.minute}`;
    }
  }
  return formatDateKeyShort(item.dateKey) || "記録日時なし";
}

function getSpecialMissionHistoryStatusLabel(status) {
  if (status === "pending_approval") return "承認待ち";
  if (status === "rejected") return "差し戻し";
  return "完了";
}

function getSpecialMissionQuestListStatus(mission, quest) {
  if (isSpecialMissionQuestPending(mission.id, quest)) {
    return { key: "pending", label: "承認待ち" };
  }
  if (isSpecialMissionWorksheetPageQuest(quest)) {
    const questProgress = getSpecialMissionQuestProgress(mission.id, quest.id);
    return { key: "open", label: questProgress.completionCount > 0 ? `${questProgress.completionCount}ページ` : "未完了" };
  }
  if (isSpecialMissionQuestComplete(mission.id, quest)) {
    return { key: "complete", label: "完了" };
  }
  if (!isSpecialMissionQuestUnlocked(mission, quest)) {
    return { key: "locked", label: "順番待ち" };
  }
  return { key: "open", label: "未完了" };
}

function isSpecialMissionQuestProgressComplete(quest, questProgress) {
  if (quest.questType === "daily") {
    return questProgress.completedDates.length > 0 || questProgress.completionCount > 0;
  }
  if (quest.progressSettings.mode === "percent") {
    return questProgress.percent >= Math.max(1, quest.progressSettings.targetPercent || 100);
  }
  if (quest.progressSettings.mode === "count" || quest.questType === "period_count") {
    return questProgress.completionCount >= Math.max(1, quest.progressSettings.targetValue || quest.totalTargetCount || 1);
  }
  return questProgress.completionCount >= quest.totalTargetCount || questProgress.percent >= 100;
}

function isSpecialMissionQuestComplete(missionId, quest) {
  const questProgress = getSpecialMissionQuestProgress(missionId, quest.id);
  if (quest.questType === "period_count" && quest.progressSettings.mode === "count") {
    return isSpecialMissionQuestProgressComplete(quest, questProgress);
  }
  if (questProgress.status === "completed") {
    return true;
  }
  if (quest.questType === "daily") {
    return questProgress.completedDates.length > 0 || questProgress.completionCount > 0;
  }
  if (questProgress.status === "approved" && quest.totalTargetCount <= 1) {
    return true;
  }
  return isSpecialMissionQuestProgressComplete(quest, questProgress);
}

function isSpecialMissionQuestPending(missionId, quest) {
  const questProgress = getSpecialMissionQuestProgress(missionId, quest.id);
  return questProgress.pendingApproval || questProgress.status === "pending_approval";
}

function isSpecialMissionWorksheetPageQuest(quest) {
  if (["winter-pages-calc", "winter-pages-kanji"].includes(quest?.id)) return true;
  return Boolean(quest?.repeatable && /(?:計算|漢字).*?[1１]ページ/.test(String(quest.title || "")));
}

function isSpecialMissionWorksheetCompletionQuest(quest) {
  return ["calc-100", "kanji-100"].includes(String(quest?.id || ""));
}

function isLegacySpecialMissionWorksheetBatchQuest(quest) {
  const title = String(quest?.title || "");
  return Boolean(
    String(quest?.id || "").startsWith("custom-") &&
    ["chapter-2-calculation", "chapter-3-kanji"].includes(quest?.chapterId) &&
    /(?:計算|漢字)/.test(title) &&
    /(?:[2-9２-９]|[1-9]\d+|[１-９][０-９]+)\s*ページ/.test(title),
  );
}

function getSpecialMissionWorksheetPagesToday(missionId, quest) {
  const questProgress = getSpecialMissionQuestProgress(missionId, quest.id);
  const dateKey = getDateKey();
  if (questProgress.completionHistory.length > 0) {
    return questProgress.completionHistory
      .filter((item) => item.dateKey === dateKey && item.status !== "rejected")
      .reduce((total, item) => total + Math.max(1, normalizeNonNegativeNumber(item.rewardMultiplier, 1)), 0);
  }
  return questProgress.completedDates.includes(dateKey) ? 1 : 0;
}

function isSpecialMissionQuestDoneForToday(missionId, quest) {
  if (quest.questType !== "daily") {
    return isSpecialMissionQuestComplete(missionId, quest);
  }
  const questProgress = getSpecialMissionQuestProgress(missionId, quest.id);
  const dateKey = getDateKey();
  if (!quest.repeatable) {
    return questProgress.completedDates.includes(dateKey);
  }
  if (isSpecialMissionWorksheetPageQuest(quest)) {
    return false;
  }
  const historyCount = questProgress.completionHistory.filter((item) =>
    item.dateKey === dateKey && item.status !== "rejected",
  ).length;
  const completedToday = historyCount || (questProgress.completedDates.includes(dateKey) ? 1 : 0);
  return completedToday >= Math.max(1, quest.dailyLimit || 1);
}

function isSpecialMissionChapterCompleted(mission, chapterId) {
  const chapter = mission.chapters.find((item) => item.id === chapterId);
  if (!chapter) {
    return false;
  }
  const requiredQuests = chapter.quests.filter((quest) => quest.required);
  if (requiredQuests.length === 0) {
    return true;
  }
  return requiredQuests.every((quest) => isSpecialMissionQuestComplete(mission.id, quest));
}

function isSpecialMissionChapterUnlocked(mission, chapterId) {
  const chapter = mission.chapters.find((item) => item.id === chapterId);
  if (!chapter) {
    return true;
  }
  if (chapter.unlockConditions.length === 0) {
    return true;
  }

  return chapter.unlockConditions.every((condition) => {
    if (condition.type === "chapterCompleted") {
      return isSpecialMissionChapterCompleted(mission, condition.chapterId);
    }
    if (condition.type === "questCompleted") {
      const quest = getSpecialMissionAllQuests(mission).find((item) => item.id === condition.questId);
      return quest ? isSpecialMissionQuestComplete(mission.id, quest) : false;
    }
    return true;
  });
}

function isSpecialMissionQuestUnlocked(mission, quest) {
  return quest.prerequisiteQuestIds.every((questId) => {
    const prerequisite = getSpecialMissionAllQuests(mission).find((item) => item.id === questId);
    return prerequisite ? isSpecialMissionQuestComplete(mission.id, prerequisite) : false;
  });
}

function isSpecialMissionQuestAvailableToday(quest, dateKey = getDateKey()) {
  if (quest.schedule.startDate && dateKey < quest.schedule.startDate) {
    return false;
  }
  if (quest.schedule.dueDate && dateKey > quest.schedule.dueDate) {
    return false;
  }
  if (quest.questType === "specific_date") {
    return quest.schedule.specificDates.length === 0 || quest.schedule.specificDates.includes(dateKey);
  }
  if (quest.questType === "weekday") {
    const weekday = getJapanDayOfWeek(new Date(`${dateKey}T00:00:00+09:00`));
    return quest.schedule.weekdays.length === 0 || quest.schedule.weekdays.includes(weekday);
  }
  return true;
}

function getSpecialMissionProgressSummary(mission) {
  const quests = getSpecialMissionAllQuests(mission).filter((quest) => quest.required);
  if (quests.length === 0) {
    return { completed: 0, total: 0, percent: 0, pending: 0 };
  }
  const completed = quests.filter((quest) => isSpecialMissionQuestComplete(mission.id, quest)).length;
  const pending = quests.filter((quest) => isSpecialMissionQuestPending(mission.id, quest)).length;
  return {
    completed,
    total: quests.length,
    percent: Math.round((completed / quests.length) * 100),
    pending,
  };
}

function isSpecialMissionContinuationQuest(quest) {
  return quest.questType === "daily" || quest.questType === "period_count";
}

function getSpecialMissionMainRequiredQuests(mission) {
  return getSpecialMissionAllQuests(mission)
    .filter((quest) => quest.required && !isSpecialMissionContinuationQuest(quest));
}

function isSpecialMissionMainCompleted(mission) {
  const mainQuests = getSpecialMissionMainRequiredQuests(mission);
  return mainQuests.length > 0 && mainQuests.every((quest) => isSpecialMissionQuestComplete(mission.id, quest));
}

function isSpecialMissionFullyCompleted(mission) {
  const summary = getSpecialMissionProgressSummary(mission);
  return summary.total > 0 && summary.completed === summary.total && summary.pending === 0;
}

function getSpecialMissionQuestCompletedAt(missionId, quest) {
  const questProgress = getSpecialMissionQuestProgress(missionId, quest.id);
  const acceptedHistory = questProgress.completionHistory
    .filter((item) => item.status === "completed" || item.status === "approved")
    .map((item) => item.resolvedAt || item.completedAt || (item.dateKey ? `${item.dateKey}T00:00:00+09:00` : ""))
    .filter(Boolean)
    .sort();
  return acceptedHistory[acceptedHistory.length - 1] || questProgress.approvedAt || questProgress.rewardedAt || "";
}

function getSpecialMissionMainCompletedAt(mission) {
  const mainQuests = getSpecialMissionMainRequiredQuests(mission);
  if (mainQuests.length === 0 || !mainQuests.every((quest) => isSpecialMissionQuestComplete(mission.id, quest))) {
    return "";
  }
  const completionTimes = mainQuests.map((quest) => getSpecialMissionQuestCompletedAt(mission.id, quest));
  return completionTimes.every(Boolean) ? completionTimes.sort().at(-1) : "";
}

function getSpecialMissionChapterSummary(mission, chapter) {
  const quests = chapter.quests.filter((quest) => quest.required);
  if (quests.length === 0) {
    return { completed: 0, total: 0, percent: 0 };
  }
  const completed = quests.filter((quest) => isSpecialMissionQuestComplete(mission.id, quest)).length;
  return {
    completed,
    total: quests.length,
    percent: Math.round((completed / quests.length) * 100),
  };
}

function getSpecialMissionChapterStatusLabel(mission, chapter) {
  if (!isSpecialMissionChapterUnlocked(mission, chapter.id)) {
    return "未解放";
  }
  if (isSpecialMissionChapterCompleted(mission, chapter.id)) {
    return "完了";
  }
  return "攻略中";
}

function getSpecialMissionDayLabel(dateKey, prefix) {
  if (!dateKey) {
    return `${prefix} 未設定`;
  }
  const diff = getDayDifference(getDateKey(), dateKey);
  if (diff < 0) {
    return `${prefix} 経過`;
  }
  if (diff === 0) {
    return `${prefix} 今日`;
  }
  return `${prefix} あと${diff}日`;
}

function scoreSpecialMissionQuestRecommendation(quest) {
  let score = 0;
  if (quest.required) {
    score += 80;
  }
  if (quest.schedule.dueDate) {
    const dueDiff = getDayDifference(getDateKey(), quest.schedule.dueDate);
    score += dueDiff < 0 ? 120 : Math.max(0, 60 - dueDiff * 8);
  }
  if (quest.estimatedMinutes <= 15) {
    score += 24;
  }
  if (quest.questType === "daily") {
    score += 18;
  }
  if (quest.questType === "period_count") {
    score += 12;
  }
  return score;
}

function getCurrentSpecialMissionChapter(mission) {
  return mission.chapters
    .filter((chapter) => isSpecialMissionChapterUnlocked(mission, chapter.id))
    .sort((a, b) => a.order - b.order)
    .find((chapter) => !isSpecialMissionChapterCompleted(mission, chapter.id)) || null;
}

function getSpecialMissionRecommendedQuests(mission) {
  const limit = Math.max(1, mission.settings.recommendedQuestCount || 3);
  const availableQuests = getSpecialMissionAllQuests(mission)
    .filter((quest) =>
      isSpecialMissionChapterUnlocked(mission, quest.chapterId) &&
      isSpecialMissionQuestUnlocked(mission, quest) &&
      isSpecialMissionQuestAvailableToday(quest) &&
      (isSpecialMissionWorksheetPageQuest(quest) || !isSpecialMissionQuestDoneForToday(mission.id, quest)) &&
      !isLegacySpecialMissionWorksheetBatchQuest(quest) &&
      !isSpecialMissionQuestPending(mission.id, quest),
    );
  const orderedAvailableQuests = availableQuests
    .sort((a, b) => a.chapterOrder - b.chapterOrder || a.order - b.order);
  const worksheetQuests = orderedAvailableQuests
    .filter(isSpecialMissionWorksheetPageQuest);
  const worksheetChapterIds = new Set(worksheetQuests.map((quest) => quest.chapterId));
  const worksheetFollowUpQuests = [];
  worksheetChapterIds.forEach((chapterId) => {
    const nextQuest = orderedAvailableQuests.find((quest) =>
      quest.chapterId === chapterId &&
      !isSpecialMissionWorksheetPageQuest(quest) &&
      !isLegacySpecialMissionWorksheetBatchQuest(quest),
    );
    if (nextQuest) {
      worksheetFollowUpQuests.push(nextQuest);
    }
  });
  const customQuests = orderedAvailableQuests
    .filter((quest) =>
      String(quest.id || "").startsWith("custom-") &&
      !worksheetChapterIds.has(quest.chapterId),
    );
  const nextQuestByChapter = [];
  const seenChapterIds = new Set([
    ...worksheetChapterIds,
    ...customQuests.map((quest) => quest.chapterId),
  ]);
  orderedAvailableQuests
    .filter((quest) =>
      !isSpecialMissionWorksheetPageQuest(quest) &&
      !String(quest.id || "").startsWith("custom-"),
    )
    .forEach((quest) => {
      if (!seenChapterIds.has(quest.chapterId)) {
        seenChapterIds.add(quest.chapterId);
        nextQuestByChapter.push(quest);
      }
    });
  const primaryQuests = [...worksheetQuests, ...worksheetFollowUpQuests, ...customQuests, ...nextQuestByChapter]
    .sort((a, b) => a.chapterOrder - b.chapterOrder || a.order - b.order);
  const selectedQuestIds = new Set(
    primaryQuests.map((quest) => quest.id),
  );
  const additionalQuests = orderedAvailableQuests
    .filter((quest) => !selectedQuestIds.has(quest.id))
    .sort((a, b) =>
      scoreSpecialMissionQuestRecommendation(b) - scoreSpecialMissionQuestRecommendation(a) ||
      a.chapterOrder - b.chapterOrder ||
      a.order - b.order,
    );
  const minimumVisible = primaryQuests.length;
  return [...primaryQuests, ...additionalQuests]
    .slice(0, Math.max(limit, minimumVisible));
}

function getSpecialMissionRewardPreview(mission) {
  const rewards = mission.rewards;
  const parts = [];
  if (rewards.xp > 0) {
    parts.push(`${formatNumber(rewards.xp)}XP`);
  }
  if (rewards.gold > 0) {
    parts.push(`${formatNumber(rewards.gold)}G`);
  }
  return parts.length ? `最終報酬 ${parts.join(" / ")}` : "最終報酬あり";
}

function shouldShowSpecialMissionProgressInput(quest) {
  return isSpecialMissionWorksheetPageQuest(quest) || ["milestone", "progress_rate", "period_count"].includes(quest.questType);
}

function getSpecialMissionProgressInputHtml(mission, quest) {
  if (!shouldShowSpecialMissionProgressInput(quest)) {
    return "";
  }
  const questProgress = getSpecialMissionQuestProgress(mission.id, quest.id);
  if (isSpecialMissionWorksheetPageQuest(quest)) {
    const maxBatchPages = 99;
    const draftValue = specialMissionPageCountDrafts.get(`${mission.id}:${quest.id}`) || "";
    const rewards = normalizeRewardBundle(quest.rewards || {});
    const unitRewards = [];
    if (rewards.xp > 0) unitRewards.push(`+${formatNumber(rewards.xp)} XP`);
    if (rewards.gold > 0) unitRewards.push(`+${formatNumber(rewards.gold)} G`);
    return `
      <label class="special-mission-progress-input special-mission-page-count-input">
        <span>今回終わったページ数</span>
        <input type="number" name="reportValue" data-special-mission-page-count inputmode="numeric" min="1" max="${maxBatchPages}" step="1" value="${escapeHtml(draftValue)}" placeholder="例：14" required>
        <small>ページ${unitRewards.length ? `（1ページ ${unitRewards.join(" / ")}）` : ""}</small>
      </label>
    `;
  }
  if (quest.progressSettings.mode === "percent") {
    const targetPercent = Math.max(1, quest.progressSettings.targetPercent || 100);
    return `
      <label class="special-mission-progress-input">
        <span>いまの進捗</span>
        <input type="number" name="reportValue" inputmode="numeric" min="0" max="100" step="1" value="${Math.max(questProgress.percent, targetPercent)}">
        <small>% / 目標 ${targetPercent}%</small>
      </label>
    `;
  }
  if (quest.progressSettings.mode === "count" || quest.questType === "period_count") {
    const targetValue = Math.max(1, quest.progressSettings.targetValue || quest.totalTargetCount || 1);
    return `
      <label class="special-mission-progress-input">
        <span>できた回数</span>
        <input type="number" name="reportValue" inputmode="numeric" min="0" max="${targetValue}" step="1" value="${Math.min(targetValue, questProgress.completionCount + 1)}">
        <small>回 / 目標 ${targetValue}回</small>
      </label>
    `;
  }
  return "";
}

function applySpecialMissionQuestReward(quest, completedAt, rewardMultiplier = 1) {
  const previousLevel = getLevel(progress.xp);
  const rewards = normalizeRewardBundle(quest.rewards || {});
  const multiplier = Math.max(1, Math.floor(normalizeNonNegativeNumber(rewardMultiplier, 1)));
  const currentStats = normalizeStats(progress.stats);
  const nextStats = { ...currentStats };
  STAT_KEYS.forEach((stat) => {
    nextStats[stat] += normalizeNonNegativeNumber(rewards.stats[stat], 0) * multiplier;
  });
  const earnedXp = rewards.xp * multiplier;
  const earnedGold = rewards.gold * multiplier;
  const nextXp = progress.xp + earnedXp;
  const nextLevel = getLevel(nextXp);
  const earnedStatHistory = STAT_KEYS.flatMap((stat) =>
    Array.from(
      { length: Math.min(RECENT_STAT_HISTORY_LIMIT, normalizeNonNegativeNumber(rewards.stats[stat], 0) * multiplier) },
      () => stat,
    ),
  );

  progress = {
    ...progress,
    xp: nextXp,
    gold: progress.gold + earnedGold,
    totalGoldEarned: Math.max(0, progress.totalGoldEarned || progress.gold || 0) + earnedGold,
    stats: nextStats,
    recentStatHistory: [
      ...earnedStatHistory,
      ...normalizeRecentStatHistory(progress.recentStatHistory),
    ].slice(0, RECENT_STAT_HISTORY_LIMIT),
    titleHistory: updateTitleHistory(progress.titleHistory, previousLevel, nextLevel, completedAt.toISOString()),
  };

  return { previousLevel, nextLevel, xp: earnedXp, gold: earnedGold, rewardMultiplier: multiplier };
}

function applySpecialMissionRewardBundle(rawRewards, completedAt) {
  const previousLevel = getLevel(progress.xp);
  const rewards = normalizeRewardBundle(rawRewards || {});
  const currentStats = normalizeStats(progress.stats);
  const nextStats = { ...currentStats };
  STAT_KEYS.forEach((stat) => {
    nextStats[stat] += normalizeNonNegativeNumber(rewards.stats[stat], 0);
  });
  const nextXp = progress.xp + rewards.xp;
  const nextLevel = getLevel(nextXp);
  const earnedStatHistory = STAT_KEYS.flatMap((stat) =>
    Array.from(
      { length: Math.min(RECENT_STAT_HISTORY_LIMIT, normalizeNonNegativeNumber(rewards.stats[stat], 0)) },
      () => stat,
    ),
  );

  progress = {
    ...progress,
    xp: nextXp,
    gold: progress.gold + rewards.gold,
    totalGoldEarned: Math.max(0, progress.totalGoldEarned || progress.gold || 0) + rewards.gold,
    stats: nextStats,
    recentStatHistory: [
      ...earnedStatHistory,
      ...normalizeRecentStatHistory(progress.recentStatHistory),
    ].slice(0, RECENT_STAT_HISTORY_LIMIT),
    titleHistory: updateTitleHistory(progress.titleHistory, previousLevel, nextLevel, completedAt.toISOString()),
  };

  return { previousLevel, nextLevel, xp: rewards.xp, gold: rewards.gold };
}

function getSpecialRewardItemId(type, missionId, rewardKey, value) {
  const safeValue = String(value || "reward").trim().toLowerCase().replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff]+/g, "-");
  return `special-${type}-${missionId}-${rewardKey}-${safeValue}`;
}

function getSpecialRewardExpiry(grantedAt, expiresInDays) {
  const days = Math.floor(normalizeNonNegativeNumber(expiresInDays, 0));
  if (days < 1) return "";
  const [year, month, day] = getDateKey(new Date(grantedAt)).split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days, 15, 0, 0)).toISOString();
}

function grantSpecialMissionCollectibles(mission, missionProgress, rawRewards, rewardKey, grantedAt) {
  const rewards = normalizeRewardBundle(rawRewards || {});
  const earnedAt = grantedAt instanceof Date ? grantedAt.toISOString() : String(grantedAt || new Date().toISOString());
  let changed = false;
  const addCollectibles = (current, values, type, icon) => {
    const next = [...current];
    values.forEach((name) => {
      const id = getSpecialRewardItemId(type, mission.id, "earned", name);
      if (next.some((item) => item.id === id)) return;
      next.push({ id, name, icon, description: `${mission.title}を攻略して獲得しました。`, rewardKey, earnedAt });
      changed = true;
    });
    return next;
  };

  missionProgress.earnedBadges = addCollectibles(missionProgress.earnedBadges || [], rewards.badges, "badge", "🏅");
  missionProgress.earnedTitles = addCollectibles(missionProgress.earnedTitles || [], rewards.titles, "title", "👑");
  const titleIds = missionProgress.earnedTitles.map((item) => item.id);
  const unlockedTitleIds = normalizeStringList(progress.unlockedCollectibleTitleIds);
  const nextUnlockedTitleIds = [...new Set([...unlockedTitleIds, ...titleIds])];
  if (nextUnlockedTitleIds.length !== unlockedTitleIds.length) {
    progress = {
      ...progress,
      unlockedCollectibleTitleIds: nextUnlockedTitleIds,
      equippedCollectibleTitleId: progress.equippedCollectibleTitleId || titleIds[0] || "",
    };
    changed = true;
  }

  const tickets = [...(missionProgress.rewardTickets || [])];
  rewards.rewardTickets.forEach((ticket, index) => {
    const id = getSpecialRewardItemId("ticket", mission.id, rewardKey, ticket.id || index + 1);
    if (tickets.some((item) => item.id === id)) return;
    tickets.push({
      id,
      name: ticket.name,
      icon: "🎟️",
      description: ticket.description,
      rewardKey,
      earnedAt,
      grantedAt: earnedAt,
      expiresAt: getSpecialRewardExpiry(earnedAt, ticket.expiresInDays),
      redeemedAt: "",
    });
    changed = true;
  });
  missionProgress.rewardTickets = tickets;
  return changed;
}

function settleSpecialMissionRewards(mission, completedAt = new Date()) {
  const missionProgress = getSpecialMissionProgressState(mission.id);
  const completedAtIso = completedAt.toISOString();
  const result = {
    previousLevel: getLevel(progress.xp),
    nextLevel: getLevel(progress.xp),
    xp: 0,
    gold: 0,
    labels: [],
    changed: false,
  };

  if (isSpecialMissionMainCompleted(mission) && !missionProgress.mainCompletedAt) {
    missionProgress.mainCompletedAt = getSpecialMissionMainCompletedAt(mission) || completedAtIso;
  }

  const qualifiesForEarlyReward = Boolean(
    missionProgress.mainCompletedAt &&
    mission.targetCompletionDate &&
    getDateKey(new Date(missionProgress.mainCompletedAt)) <= mission.targetCompletionDate,
  );
  if (qualifiesForEarlyReward && !missionProgress.earlyCompletionRewarded) {
    const reward = applySpecialMissionRewardBundle(mission.earlyCompletionRewards, completedAt);
    missionProgress.earlyCompletionRewarded = true;
    missionProgress.claimedRewards = [...new Set([...missionProgress.claimedRewards, "early"])];
    result.xp += reward.xp;
    result.gold += reward.gold;
    result.nextLevel = reward.nextLevel;
    result.labels.push("早期クリア報酬");
    result.changed = true;
  }

  if (isSpecialMissionFullyCompleted(mission) && !missionProgress.claimedRewards.includes("final")) {
    const reward = applySpecialMissionRewardBundle(mission.rewards, completedAt);
    missionProgress.claimedRewards = [...new Set([...missionProgress.claimedRewards, "final"])];
    missionProgress.completedAt = completedAtIso;
    result.xp += reward.xp;
    result.gold += reward.gold;
    result.nextLevel = reward.nextLevel;
    result.labels.push("完全攻略報酬");
    result.changed = true;
  }

  if (missionProgress.claimedRewards.includes("early")) {
    result.changed = grantSpecialMissionCollectibles(mission, missionProgress, mission.earlyCompletionRewards, "early", missionProgress.mainCompletedAt || completedAtIso) || result.changed;
  }
  if (missionProgress.claimedRewards.includes("final")) {
    result.changed = grantSpecialMissionCollectibles(mission, missionProgress, mission.rewards, "final", missionProgress.completedAt || completedAtIso) || result.changed;
  }

  // Existing campaigns also receive collectibles, without rerunning XP or Gold grants.
  if (mission.templateId === "winter-homework") {
    for (const [key, name, date] of [
      ["early", "冬の先取り名人", missionProgress.mainCompletedAt],
      ["final", "氷結の勇者", missionProgress.completedAt],
    ]) {
      if (!missionProgress.claimedRewards.includes(key)) continue;
      if (grantSpecialMissionCollectibles(mission, missionProgress, { badges: [name] }, key, date || completedAtIso)) {
        result.changed = true;
        result.labels.push(`バッジ「${name}」`);
      }
      if (key === "final") {
        const joinedAt = Number.isFinite(Date.parse(date)) ? new Date(date) : completedAt;
        if (recordAllyJoinedDate(WINTER_ALLY.id, joinedAt)) {
          result.changed = true;
          result.labels.push("雪の精霊ユキが仲間になった");
        }
      }
    }
  }

  if (result.changed) {
    missionProgress.updatedAt = completedAtIso;
  }
  return result;
}

function getSpecialMissionSettlementMessage(result) {
  if (!result?.labels?.length) {
    return "";
  }
  const rewards = [];
  if (result.xp > 0) rewards.push(`+${formatNumber(result.xp)} XP`);
  if (result.gold > 0) rewards.push(`+${formatNumber(result.gold)} Gold`);
  return `${result.labels.join("・")}！${rewards.length ? ` ${rewards.join(" / ")}` : ""}`;
}

function reconcileSpecialMissionRewardClaims() {
  return specialMissions
    .filter((mission) => mission.enabled && mission.isPublished && ["published", "ended"].includes(mission.status))
    .map((mission) => settleSpecialMissionRewards(mission, new Date()))
    .filter((result) => result.changed);
}

function getSpecialMissionQuestReportUpdate(quest, questProgress, reportValue, maxBatchCount = 1) {
  const hasReportValue = reportValue !== undefined && reportValue !== null && String(reportValue) !== "";
  if (isSpecialMissionWorksheetPageQuest(quest)) {
    const requestedPages = Math.max(1, Math.floor(normalizeNonNegativeNumber(hasReportValue ? reportValue : 1, 1)));
    const pageCount = Math.min(Math.max(1, maxBatchCount), requestedPages);
    const nextCompletionCount = questProgress.completionCount + pageCount;
    return {
      currentValue: nextCompletionCount,
      completionCount: nextCompletionCount,
      percent: 100,
      targetValue: 1,
      rewardMultiplier: pageCount,
    };
  }
  if (quest.progressSettings.mode === "percent") {
    const targetPercent = Math.max(1, quest.progressSettings.targetPercent || 100);
    const nextPercent = Math.max(0, Math.min(100, normalizeNonNegativeNumber(hasReportValue ? reportValue : targetPercent, targetPercent)));
    const nextCompletionCount = nextPercent >= targetPercent ? Math.max(1, questProgress.completionCount + 1) : questProgress.completionCount;
    return {
      currentValue: nextPercent,
      completionCount: nextCompletionCount,
      percent: nextPercent,
      targetValue: targetPercent,
    };
  }

  if (quest.progressSettings.mode === "count" || quest.questType === "period_count") {
    const targetValue = Math.max(1, quest.progressSettings.targetValue || quest.totalTargetCount || 1);
    const nextCompletionCount = Math.max(0, Math.min(targetValue, normalizeNonNegativeNumber(hasReportValue ? reportValue : questProgress.completionCount + 1, questProgress.completionCount + 1)));
    return {
      currentValue: nextCompletionCount,
      completionCount: nextCompletionCount,
      percent: Math.min(100, Math.round((nextCompletionCount / targetValue) * 100)),
      targetValue,
    };
  }

  const nextCompletionCount = Math.min(quest.totalTargetCount, questProgress.completionCount + 1);
  return {
    currentValue: nextCompletionCount,
    completionCount: nextCompletionCount,
    percent: Math.min(100, Math.round((nextCompletionCount / Math.max(1, quest.totalTargetCount)) * 100)),
    targetValue: quest.totalTargetCount,
  };
}

function completeSpecialMissionQuest(missionId, questId, options = {}) {
  const mission = specialMissions.find((item) => item.id === missionId);
  if (!mission || !isSpecialMissionActive(mission)) {
    return;
  }
  const quest = getSpecialMissionAllQuests(mission).find((item) => item.id === questId);
  if (
    !quest ||
    !isSpecialMissionChapterUnlocked(mission, quest.chapterId) ||
    !isSpecialMissionQuestUnlocked(mission, quest) ||
    !isSpecialMissionQuestAvailableToday(quest)
  ) {
    return;
  }
  if (isSpecialMissionQuestDoneForToday(mission.id, quest) || isSpecialMissionQuestPending(mission.id, quest)) {
    return;
  }

  const completedAt = new Date();
  const completedAtIso = completedAt.toISOString();
  const dateKey = getDateKey(completedAt);
  const missionProgress = getSpecialMissionProgressState(mission.id);
  const questProgress = getSpecialMissionQuestProgress(mission.id, quest.id);
  const remainingPageLimit = isSpecialMissionWorksheetPageQuest(quest)
    ? 99
    : 1;
  const reportUpdate = getSpecialMissionQuestReportUpdate(
    quest,
    questProgress,
    options.reportValue,
    remainingPageLimit,
  );

  if (quest.approvalRequired) {
    missionProgress.questProgress[quest.id] = normalizeSpecialQuestProgress({
      ...questProgress,
      status: "pending_approval",
      pendingApproval: true,
      currentValue: reportUpdate.currentValue,
      completionCount: reportUpdate.completionCount,
      percent: reportUpdate.percent,
      targetValue: reportUpdate.targetValue,
      completedDates: [...new Set([...questProgress.completedDates, dateKey])],
      completionHistory: appendSpecialMissionCompletionHistory(
        questProgress,
        reportUpdate,
        completedAtIso,
        dateKey,
        "pending_approval",
      ),
    });
    missionProgress.updatedAt = completedAtIso;
    specialMissionProgress = {
      ...specialMissionProgress,
      [mission.id]: missionProgress,
    };
    saveSpecialMissionProgress();
    addPendingApprovalNotification(mission, quest, missionProgress.questProgress[quest.id], { notifyDevice: true });
    render();
    showToast(reportUpdate.rewardMultiplier > 1 ? `${reportUpdate.rewardMultiplier}ページを承認待ちにしました` : "承認待ちにしました");
    return;
  }

  const rewardResult = applySpecialMissionQuestReward(quest, completedAt, reportUpdate.rewardMultiplier);
  const isComplete = isSpecialMissionQuestProgressComplete(quest, normalizeSpecialQuestProgress({
    ...questProgress,
    currentValue: reportUpdate.currentValue,
    completionCount: reportUpdate.completionCount,
    percent: reportUpdate.percent,
    targetValue: reportUpdate.targetValue,
    completedDates: [...new Set([...questProgress.completedDates, dateKey])],
  }));
  missionProgress.questProgress[quest.id] = normalizeSpecialQuestProgress({
    ...questProgress,
    status: isComplete ? "completed" : "in_progress",
    pendingApproval: false,
    currentValue: reportUpdate.currentValue,
    completionCount: reportUpdate.completionCount,
    percent: reportUpdate.percent,
    targetValue: reportUpdate.targetValue,
    completedDates: [...new Set([...questProgress.completedDates, dateKey])],
    completionHistory: appendSpecialMissionCompletionHistory(
      questProgress,
      reportUpdate,
      completedAtIso,
      dateKey,
      "completed",
    ),
    rewardedAt: completedAtIso,
  });
  missionProgress.updatedAt = completedAtIso;
  specialMissionProgress = {
    ...specialMissionProgress,
    [mission.id]: missionProgress,
  };
  const settlementResult = settleSpecialMissionRewards(mission, completedAt);

  const finalLevel = getLevel(progress.xp);
  const shouldPlayEvolution = finalLevel > rewardResult.previousLevel && syncCharacterStageState(finalLevel, { allowEvolution: true });
  if (shouldPlayEvolution) {
    queueCharacterEvolution();
  }

  saveProgress();
  saveSpecialMissionProgress();
  render();
  playSound("questComplete");
  showSpecialMissionCompleteEffect(mission, quest, rewardResult);
  const settlementMessage = getSpecialMissionSettlementMessage(settlementResult);
  if (settlementMessage) {
    window.setTimeout(() => showToast(settlementMessage), 1750);
  }
  checkAchievements();
  if (finalLevel > rewardResult.previousLevel) {
    playLevelUpAnimation(rewardResult.previousLevel, finalLevel);
  }
  if (shouldPlayEvolution) {
    playEvolutionAnimation();
  }
}

function showSpecialMissionCompleteEffect(mission, quest, rewardResult) {
  const effect = document.querySelector("[data-special-mission-complete-effect]");
  const icon = document.querySelector("[data-special-mission-complete-icon]");
  const title = document.querySelector("[data-special-mission-complete-title]");
  const message = document.querySelector("[data-special-mission-complete-message]");
  const rewards = document.querySelector("[data-special-mission-complete-rewards]");
  if (!effect || !icon || !title || !message || !rewards) {
    return;
  }

  const multiplier = Math.max(1, normalizeNonNegativeNumber(rewardResult?.rewardMultiplier, 1));
  const rewardParts = [];
  if (rewardResult?.xp > 0) {
    rewardParts.push(`+${formatNumber(rewardResult.xp)} XP`);
  }
  if (rewardResult?.gold > 0) {
    rewardParts.push(`+${formatNumber(rewardResult.gold)} Gold`);
  }

  icon.textContent = mission?.icon || "🌟";
  title.textContent = quest?.title || "特別ミッション";
  message.textContent = multiplier > 1
    ? `${formatNumber(multiplier)}ページ進んだ！`
    : `${mission?.title || "特別ミッション"}が一歩進んだ！`;
  rewards.textContent = rewardParts.length ? rewardParts.join("  /  ") : "ミッション完了！";

  window.clearTimeout(specialMissionCompleteTimer);
  effect.hidden = false;
  effect.classList.remove("is-visible");
  void effect.offsetWidth;
  effect.classList.add("is-visible");
  specialMissionCompleteTimer = window.setTimeout(() => {
    effect.classList.remove("is-visible");
    effect.hidden = true;
  }, 1650);
}

function approveSpecialMissionQuest(missionId, questId) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const mission = specialMissions.find((item) => item.id === missionId);
  const quest = mission ? getSpecialMissionAllQuests(mission).find((item) => item.id === questId) : null;
  if (!mission || !quest) {
    return;
  }

  const missionProgress = getSpecialMissionProgressState(mission.id);
  const questProgress = getSpecialMissionQuestProgress(mission.id, quest.id);
  if (!questProgress.pendingApproval && questProgress.status !== "pending_approval") {
    return;
  }

  const approvedAt = new Date();
  const approvedAtIso = approvedAt.toISOString();
  const pendingHistory = [...questProgress.completionHistory]
    .reverse()
    .find((item) => item.status === "pending_approval");
  const rewardMultiplier = isSpecialMissionWorksheetPageQuest(quest)
    ? Math.max(1, normalizeNonNegativeNumber(pendingHistory?.rewardMultiplier, 1))
    : 1;
  const rewardResult = applySpecialMissionQuestReward(quest, approvedAt, rewardMultiplier);
  const isComplete = isSpecialMissionQuestProgressComplete(quest, questProgress);
  missionProgress.questProgress[quest.id] = normalizeSpecialQuestProgress({
    ...questProgress,
    status: isComplete ? "completed" : "in_progress",
    pendingApproval: false,
    approvedAt: approvedAtIso,
    rewardedAt: approvedAtIso,
    completionHistory: resolveLatestSpecialMissionCompletionHistory(questProgress, "approved", approvedAtIso),
  });
  missionProgress.updatedAt = approvedAtIso;
  specialMissionProgress = {
    ...specialMissionProgress,
    [mission.id]: missionProgress,
  };
  const settlementResult = settleSpecialMissionRewards(mission, approvedAt);

  const finalLevel = getLevel(progress.xp);
  const shouldPlayEvolution = finalLevel > rewardResult.previousLevel && syncCharacterStageState(finalLevel, { allowEvolution: true });
  if (shouldPlayEvolution) {
    queueCharacterEvolution();
  }

  saveProgress();
  saveSpecialMissionProgress();
  markApprovalNotificationsRead(mission.id, quest.id);
  render();
  playSound("achievement");
  showToast(rewardMultiplier > 1 ? `${rewardMultiplier}ページ分を承認しました` : `${quest.title}を承認しました`);
  const settlementMessage = getSpecialMissionSettlementMessage(settlementResult);
  if (settlementMessage) {
    window.setTimeout(() => showToast(settlementMessage), 450);
  }
  checkAchievements();
  if (finalLevel > rewardResult.previousLevel) {
    playLevelUpAnimation(rewardResult.previousLevel, finalLevel);
  }
  if (shouldPlayEvolution) {
    playEvolutionAnimation();
  }
}

function rejectSpecialMissionQuest(missionId, questId) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const mission = specialMissions.find((item) => item.id === missionId);
  const quest = mission ? getSpecialMissionAllQuests(mission).find((item) => item.id === questId) : null;
  if (!mission || !quest) {
    return;
  }

  const missionProgress = getSpecialMissionProgressState(mission.id);
  const questProgress = getSpecialMissionQuestProgress(mission.id, quest.id);
  if (!questProgress.pendingApproval && questProgress.status !== "pending_approval") {
    return;
  }

  const pendingHistory = [...questProgress.completionHistory]
    .reverse()
    .find((item) => item.status === "pending_approval");
  const rejectedCount = isSpecialMissionWorksheetPageQuest(quest)
    ? Math.max(1, normalizeNonNegativeNumber(pendingHistory?.rewardMultiplier, 1))
    : 1;
  const nextCompletionCount = Math.max(0, questProgress.completionCount - rejectedCount);
  const nextPercent = Math.min(100, Math.round((nextCompletionCount / Math.max(1, quest.totalTargetCount)) * 100));
  const rejectedDate = questProgress.completedDates[questProgress.completedDates.length - 1] || "";
  const rejectedAt = new Date().toISOString();
  const nextHistory = resolveLatestSpecialMissionCompletionHistory(questProgress, "rejected", rejectedAt);
  const hasOtherCompletionOnRejectedDate = nextHistory.some((item) =>
    item.dateKey === rejectedDate && item.status !== "rejected" && item.status !== "pending_approval",
  );
  const nextCompletedDates = rejectedDate && !hasOtherCompletionOnRejectedDate
    ? questProgress.completedDates.filter((dateKey) => dateKey !== rejectedDate)
    : questProgress.completedDates;

  missionProgress.questProgress[quest.id] = normalizeSpecialQuestProgress({
    ...questProgress,
    status: nextCompletionCount > 0 ? "in_progress" : "rejected",
    pendingApproval: false,
    currentValue: nextCompletionCount,
    completionCount: nextCompletionCount,
    percent: nextPercent,
    completedDates: nextCompletedDates,
    rejectedAt,
    completionHistory: resolveLatestSpecialMissionCompletionHistory(questProgress, "rejected", rejectedAt),
  });
  missionProgress.updatedAt = rejectedAt;
  specialMissionProgress = {
    ...specialMissionProgress,
    [mission.id]: missionProgress,
  };

  saveSpecialMissionProgress();
  markApprovalNotificationsRead(mission.id, quest.id);
  render();
  showToast(`${quest.title}を差し戻しました`);
}

function renderSpecialMissionHome() {
  const card = document.querySelector("[data-special-mission-card]");
  const list = document.querySelector("[data-special-mission-recommend-list]");
  const chapterList = document.querySelector("[data-special-mission-chapter-list]");
  const historyList = document.querySelector("[data-special-mission-history-list]");
  if (!card || !list || !chapterList || !historyList) {
    return;
  }

  renderSpecialMissionArchive();
  queueSpecialMissionEndSummaryIfNeeded();
  const mission = getPrimarySpecialMission();
  card.hidden = !mission;
  card.dataset.missionTheme = mission ? String(mission.theme || "guild") : "guild";
  const overviewToggle = document.querySelector("[data-special-mission-overview-toggle]");
  const overviewLabel = document.querySelector("[data-special-mission-overview-label]");
  const overviewIndicator = document.querySelector("[data-special-mission-overview-indicator]");
  const historyToggle = document.querySelector("[data-special-mission-history-toggle]");
  const historyLabel = document.querySelector("[data-special-mission-history-label]");
  const historyIndicator = document.querySelector("[data-special-mission-history-indicator]");
  chapterList.hidden = !isSpecialMissionOverviewOpen;
  historyList.hidden = !isSpecialMissionHistoryOpen;
  if (overviewToggle) {
    overviewToggle.setAttribute("aria-expanded", String(isSpecialMissionOverviewOpen));
  }
  if (overviewLabel) {
    overviewLabel.textContent = isSpecialMissionOverviewOpen ? "閉じる" : "全体を見る";
  }
  if (overviewIndicator) {
    overviewIndicator.textContent = isSpecialMissionOverviewOpen ? "▼" : "▶";
  }
  if (historyToggle) {
    historyToggle.setAttribute("aria-expanded", String(isSpecialMissionHistoryOpen));
  }
  if (historyLabel) {
    historyLabel.textContent = isSpecialMissionHistoryOpen ? "閉じる" : "履歴を見る";
  }
  if (historyIndicator) {
    historyIndicator.textContent = isSpecialMissionHistoryOpen ? "▼" : "▶";
  }
  list.innerHTML = "";
  chapterList.innerHTML = "";
  historyList.innerHTML = "";
  if (!mission) {
    return;
  }

  const summary = getSpecialMissionProgressSummary(mission);
  const recommendedQuests = getSpecialMissionRecommendedQuests(mission);
  const recommendedQuestIds = new Set(recommendedQuests.map((quest) => quest.id));
  const completionHistory = getSpecialMissionCompletionHistory(mission);
  setText("[data-special-mission-title]", `${mission.icon} ${mission.title}`);
  setText("[data-special-mission-story]", mission.description || mission.story || "期間限定の冒険を進めましょう。");
  setText("[data-special-mission-progress]", `${summary.percent}%`);
  setText("[data-special-mission-days-left]", getSpecialMissionDayLabel(mission.endDate, "締切"));
  setText("[data-special-mission-target-left]", getSpecialMissionDayLabel(mission.targetCompletionDate, "推奨"));
  setText("[data-special-mission-reward-preview]", getSpecialMissionRewardPreview(mission));
  const bar = document.querySelector("[data-special-mission-bar]");
  if (bar) {
    bar.style.width = `${summary.percent}%`;
  }
  const completedChapters = mission.chapters.filter((chapter) => isSpecialMissionChapterCompleted(mission, chapter.id)).length;
  setText("[data-special-mission-chapter-count]", `${completedChapters} / ${mission.chapters.length}`);
  setText("[data-special-mission-history-count]", `${completionHistory.length}件`);
  mission.chapters.forEach((chapter) => {
    const chapterSummary = getSpecialMissionChapterSummary(mission, chapter);
    const statusLabel = getSpecialMissionChapterStatusLabel(mission, chapter);
    const isChapterOpen = openSpecialMissionChapterIds.has(chapter.id);
    const chapterQuests = getSpecialMissionAllQuests(mission).filter((quest) => quest.chapterId === chapter.id);
    const item = document.createElement("article");
    item.className = `special-mission-chapter-item status-${statusLabel === "完了" ? "complete" : statusLabel === "未解放" ? "locked" : "active"}`;
    item.innerHTML = `
      <button class="special-mission-chapter-toggle" type="button" data-special-mission-chapter-toggle="${escapeHtml(chapter.id)}" aria-expanded="${isChapterOpen}" aria-controls="special-mission-chapter-quests-${escapeHtml(chapter.id)}">
        <div class="special-mission-chapter-main">
          <span class="special-mission-chapter-icon">${escapeHtml(chapter.icon || "📜")}</span>
          <div>
            <strong>${escapeHtml(chapter.title)}</strong>
            <small>${chapterSummary.total > 0 ? `${chapterSummary.completed} / ${chapterSummary.total} クエスト` : "クエスト未設定"}</small>
          </div>
        </div>
        <span class="special-mission-chapter-end">
          <span class="special-mission-chapter-status">${escapeHtml(statusLabel)}</span>
          <i aria-hidden="true">${isChapterOpen ? "▼" : "▶"}</i>
        </span>
      </button>
      <div id="special-mission-chapter-quests-${escapeHtml(chapter.id)}" class="special-mission-chapter-quests"${isChapterOpen ? "" : " hidden"}>
        ${chapterQuests.map((quest) => {
          const questStatus = getSpecialMissionQuestListStatus(mission, quest);
          const canFocusQuest = questStatus.key === "open" && recommendedQuestIds.has(quest.id);
          return `
            <div class="special-mission-chapter-quest status-${questStatus.key}">
              <span aria-hidden="true">${questStatus.key === "complete" ? "✓" : questStatus.key === "pending" ? "…" : questStatus.key === "locked" ? "○" : "◇"}</span>
              <div>
                <strong>${escapeHtml(quest.title)}</strong>
                <small>${escapeHtml(quest.estimatedMinutes ? `目安 ${quest.estimatedMinutes}分` : "")}</small>
              </div>
              ${canFocusQuest
                ? `<button type="button" data-focus-special-mission-quest="${escapeHtml(quest.id)}">進める</button>`
                : `<em>${escapeHtml(questStatus.label)}</em>`}
            </div>
          `;
        }).join("") || `<p class="special-mission-empty">クエストはまだありません。</p>`}
      </div>
    `;
    chapterList.append(item);
  });

  if (completionHistory.length === 0) {
    historyList.innerHTML = `<p class="special-mission-empty">完了したクエストはまだありません。</p>`;
  } else {
    completionHistory.slice(0, 30).forEach((historyItem) => {
      const statusLabel = getSpecialMissionHistoryStatusLabel(historyItem.status);
      const rewards = normalizeRewardBundle(historyItem.quest.rewards || {});
      const rewardMultiplier = Math.max(1, normalizeNonNegativeNumber(historyItem.rewardMultiplier, 1));
      const rewardParts = [];
      if (isSpecialMissionWorksheetPageQuest(historyItem.quest)) rewardParts.push(`${rewardMultiplier}ページ`);
      if (rewards.xp > 0) rewardParts.push(`+${formatNumber(rewards.xp * rewardMultiplier)} XP`);
      if (rewards.gold > 0) rewardParts.push(`+${formatNumber(rewards.gold * rewardMultiplier)} G`);
      const item = document.createElement("article");
      item.className = `special-mission-history-item status-${historyItem.status}`;
      item.innerHTML = `
        <div class="special-mission-history-main">
          <time>${escapeHtml(formatSpecialMissionHistoryDate(historyItem))}</time>
          <strong>${escapeHtml(historyItem.quest.title)}</strong>
          <small>${escapeHtml(historyItem.quest.chapterTitle)}</small>
        </div>
        <div class="special-mission-history-side">
          <span>${escapeHtml(statusLabel)}</span>
          ${rewardParts.length ? `<small>${escapeHtml(rewardParts.join(" / "))}</small>` : ""}
        </div>
      `;
      historyList.append(item);
    });
  }

  if (summary.total === 0) {
    list.innerHTML = `<p class="special-mission-empty">クエストはまだありません。</p>`;
    return;
  }
  if (recommendedQuests.length === 0) {
    list.innerHTML = `<p class="special-mission-empty">${summary.pending > 0 ? "保護者の承認待ちがあります。" : "今日は攻略完了です。"}</p>`;
    return;
  }

  recommendedQuests.forEach((quest) => {
    const item = document.createElement("article");
    item.className = "special-mission-recommend-item";
    item.dataset.specialMissionRecommendQuest = quest.id;
    const rewards = normalizeRewardBundle(quest.rewards || {});
    const questProgress = getSpecialMissionQuestProgress(mission.id, quest.id);
    const progressLabel = isSpecialMissionWorksheetPageQuest(quest)
      ? `これまでに ${questProgress.completionCount}ページ完了`
      : quest.estimatedMinutes
        ? `目安 ${quest.estimatedMinutes}分`
        : "今日できるクエスト";
    item.innerHTML = `
      <form data-special-mission-quest-report="${escapeHtml(mission.id)}" data-special-quest-id="${escapeHtml(quest.id)}">
        <div>
          <span>${escapeHtml(quest.chapterTitle)}</span>
          <strong>${escapeHtml(quest.title)}</strong>
          <small>${escapeHtml(progressLabel)}</small>
        </div>
        ${getSpecialMissionProgressInputHtml(mission, quest)}
        <div class="special-mission-recommend-rewards">
          ${rewards.xp > 0 ? `<span data-special-mission-reward-xp="${rewards.xp}">+${formatNumber(rewards.xp)} XP</span>` : ""}
          ${rewards.gold > 0 ? `<span data-special-mission-reward-gold="${rewards.gold}">+${formatNumber(rewards.gold)} G</span>` : ""}
          ${STAT_KEYS.filter((stat) => rewards.stats[stat] > 0).map((stat) => `
            <span data-special-mission-reward-stat="${stat}" data-special-mission-reward-stat-value="${rewards.stats[stat]}">${escapeHtml(getStatLabel(stat))} +${formatNumber(rewards.stats[stat])}</span>
          `).join("")}
        </div>
        <button type="submit">
          ${quest.approvalRequired ? "報告する" : isSpecialMissionWorksheetPageQuest(quest) ? "まとめて完了" : "完了"}
        </button>
      </form>
    `;
    list.append(item);
  });
}

function focusSpecialMissionRecommendedQuest(questId) {
  const target = Array.from(document.querySelectorAll("[data-special-mission-recommend-quest]"))
    .find((item) => item.dataset.specialMissionRecommendQuest === questId);
  if (!target) {
    showToast("このクエストは今日の一覧にありません");
    return;
  }
  target.classList.remove("is-focus-highlight");
  void target.offsetWidth;
  target.classList.add("is-focus-highlight");
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => {
    const firstControl = target.querySelector("input, button");
    if (firstControl) {
      firstControl.focus({ preventScroll: true });
    }
  }, 420);
  window.setTimeout(() => target.classList.remove("is-focus-highlight"), 1500);
}

function handleRewardCreateSubmit(event) {
  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const form = event.currentTarget;
  const message = form.querySelector("[data-reward-create-message]");
  const formData = new FormData(form);
  const reward = normalizeReward({
    id: `reward-${Date.now()}`,
    name: formData.get("name"),
    cost: formData.get("cost"),
  });

  if (!reward) {
    if (message) {
      message.textContent = "ご褒美名と必要Goldを入力してください";
    }
    return;
  }

  rewards = [reward, ...rewards];
  editingRewardId = null;
  saveRewards();
  form.reset();
  if (message) {
    message.textContent = "ご褒美を追加しました";
  }
  render();
}

function getRewardDescription(reward) {
  if (reward.description) {
    return reward.description;
  }

  if (/ゲーム|遊/.test(reward.name)) {
    return "冒険のあとに楽しむ特別な時間です。";
  }
  if (/おやつ|ジュース|アイス|好きな/.test(reward.name)) {
    return "がんばりを味わう小さな宝物です。";
  }
  if (/休日|お出かけ|特別/.test(reward.name)) {
    return "ギルドから贈られる特別なご褒美です。";
  }

  return "Goldを集めて交換できるギルドのご褒美です。";
}

function getRewardGoalSummary(goalId, rewardList, gold) {
  const reward = rewardList.find((item) => item.id === goalId);
  if (!reward || !Number.isFinite(reward.cost) || reward.cost <= 0) return null;
  const savedGold = Number.isFinite(gold) ? Math.max(0, gold) : 0;
  return {
    reward,
    remainingGold: Math.max(0, reward.cost - savedGold),
    savedGold: Math.min(savedGold, reward.cost),
    canExchange: savedGold >= reward.cost,
  };
}

function renderRewardGoal() {
  const goal = getRewardGoalSummary(progress.rewardGoalId, rewards, progress.gold);
  const home = document.querySelector("[data-home-reward-goal]");
  const clearButton = document.querySelector("[data-clear-reward-goal]");
  if (home) home.hidden = !goal;
  if (clearButton) clearButton.hidden = !goal;
  if (!goal) return;
  setText("[data-reward-goal-name]", goal.reward.name);
  setText("[data-reward-goal-status]", goal.canExchange ? "交換できる！" : `あと${formatNumber(goal.remainingGold)}G`);
  if (home) home.classList.toggle("is-ready", goal.canExchange);
  const bar = document.querySelector("[data-reward-goal-progress]");
  if (bar) {
    bar.max = goal.reward.cost;
    bar.value = goal.savedGold;
    bar.setAttribute("aria-label", `目標のご褒美まで ${formatNumber(goal.savedGold)}G / ${formatNumber(goal.reward.cost)}G`);
  }
}

function setRewardGoal(rewardId) {
  if (rewardId !== "" && !rewards.some((reward) => reward.id === rewardId)) return;
  if ((progress.rewardGoalId || "") === rewardId) return;
  const previousProgress = progress;
  progress = { ...progress, rewardGoalId: rewardId };
  try {
    saveProgress();
  } catch {
    progress = previousProgress;
    renderRewardShop();
    showToast("目標を保存できませんでした。もう一度お試しください");
    return;
  }
  renderRewardShop();
  const choices = [...document.querySelectorAll("[data-reward-goal]")];
  (choices.find((input) => input.value === rewardId) || choices[0])?.focus({ preventScroll: true });
  showToast(rewardId ? "目標のご褒美を設定しました" : "目標を解除しました");
}

function renderRewardShop() {
  const list = document.querySelector("[data-reward-shop-list]");
  if (!list) {
    return;
  }

  setText("[data-reward-shop-gold]", `所持Gold：${formatNumber(progress.gold)}G`);
  renderRewardGoal();
  renderSpecialMissionRewardTickets();
  list.innerHTML = "";

  if (rewards.length === 0) {
    const empty = document.createElement("p");
    empty.className = "reward-shop-empty";
    empty.textContent = "ご褒美はまだありません。";
    list.append(empty);
    return;
  }

  const sortedRewards = [...rewards].sort((a, b) => {
    const aCost = Number.isFinite(a.cost) ? a.cost : Number.MAX_SAFE_INTEGER;
    const bCost = Number.isFinite(b.cost) ? b.cost : Number.MAX_SAFE_INTEGER;
    return aCost - bCost;
  });

  sortedRewards.forEach((reward) => {
    const canExchange = progress.gold >= reward.cost;
    const remainingGold = Math.max(0, reward.cost - progress.gold);
    const description = getRewardDescription(reward);
    const item = document.createElement("article");
    const isGoal = progress.rewardGoalId === reward.id;
    item.className = `reward-shop-item${canExchange ? " is-available" : " is-locked"}${isGoal ? " is-reward-goal" : ""}`;
    item.dataset.rewardShopItem = reward.id;
    item.innerHTML = `
      <div class="reward-shop-copy">
        <div class="reward-shop-topline">
          ${canExchange ? '<span class="reward-available-label">交換できる！</span>' : '<span class="reward-locked-label">Goldをためよう</span>'}
          <label class="reward-goal-choice">
            <input type="radio" name="rewardGoal" value="${escapeHtml(reward.id)}" data-reward-goal ${isGoal ? "checked" : ""} aria-label="${escapeHtml(reward.name)}を目標にする">
            <span>${isGoal ? "目標のご褒美" : "目標にする"}</span>
          </label>
        </div>
        <h4>${escapeHtml(reward.name)}</h4>
        <p class="reward-description">${escapeHtml(description)}</p>
        <div class="reward-cost-row">
          <p class="reward-cost"><strong data-number-size="${reward.cost >= 10000 ? "tiny" : reward.cost >= 1000 ? "compact" : ""}">${formatNumber(reward.cost)}</strong><span>Gold</span></p>
          <p class="reward-note">${canExchange ? "今すぐ交換できます" : `あと${formatNumber(remainingGold)}Gold`}</p>
        </div>
      </div>
      <button type="button" data-exchange-reward="${escapeHtml(reward.id)}" ${canExchange ? "" : "disabled"}>${canExchange ? "交換する" : "Gold不足"}</button>
    `;
    list.append(item);
  });
}

function getSpecialMissionRewardTickets() {
  return Object.values(specialMissionProgress)
    .flatMap((missionProgress) => missionProgress.rewardTickets || [])
    .map(normalizeSpecialMissionRewardTicket)
    .filter(Boolean)
    .sort((a, b) => (b.grantedAt || "").localeCompare(a.grantedAt || ""));
}

function isSpecialMissionRewardTicketExpired(ticket, now = new Date()) {
  if (!ticket.expiresAt) return false;
  const expiry = new Date(ticket.expiresAt);
  return !Number.isNaN(expiry.getTime()) && expiry.getTime() < now.getTime();
}

function formatSpecialMissionTicketExpiry(ticket) {
  if (!ticket.expiresAt) return "有効期限なし";
  const date = new Date(ticket.expiresAt);
  if (Number.isNaN(date.getTime())) return "有効期限なし";
  return `有効期限 ${date.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" })}`;
}

function renderSpecialMissionRewardTickets() {
  const section = document.querySelector("[data-special-reward-ticket-wallet]");
  const list = document.querySelector("[data-special-reward-ticket-list]");
  if (!section || !list) return;
  const tickets = getSpecialMissionRewardTickets();
  section.hidden = tickets.length === 0;
  list.innerHTML = "";
  tickets.forEach((ticket) => {
    const used = Boolean(ticket.redeemedAt);
    const expired = !used && isSpecialMissionRewardTicketExpired(ticket);
    const status = used ? "使用済み" : expired ? "期限切れ" : "使用できます";
    const item = document.createElement("article");
    item.className = `special-reward-ticket${used ? " is-used" : expired ? " is-expired" : " is-active"}`;
    item.innerHTML = `
      <span class="special-reward-ticket-icon" aria-hidden="true">🎟️</span>
      <div><small>${status}</small><h4>${escapeHtml(ticket.name)}</h4>
      <p>${escapeHtml(ticket.description || "特別ミッションで獲得した1回券です。")}</p>
      <em>${escapeHtml(formatSpecialMissionTicketExpiry(ticket))}</em></div>
      <button type="button" data-use-special-reward-ticket="${escapeHtml(ticket.id)}" ${used || expired ? "disabled" : ""}>${used ? "使用済み" : expired ? "期限切れ" : "この券を使う"}</button>
    `;
    list.append(item);
  });
}

function useSpecialMissionRewardTicket(ticketId) {
  const missionEntry = Object.entries(specialMissionProgress).find(([, missionProgress]) =>
    (missionProgress.rewardTickets || []).some((ticket) => ticket.id === ticketId),
  );
  if (!missionEntry) return;
  const [missionId, missionProgress] = missionEntry;
  const ticket = missionProgress.rewardTickets.find((item) => item.id === ticketId);
  if (!ticket || ticket.redeemedAt || isSpecialMissionRewardTicketExpired(ticket)) {
    showToast("この券は使用できません");
    return;
  }
  if (!window.confirm(`「${ticket.name}」を使いますか？`)) return;
  const redeemedAt = new Date().toISOString();
  ticket.redeemedAt = redeemedAt;
  missionProgress.updatedAt = redeemedAt;
  specialMissionProgress = { ...specialMissionProgress, [missionId]: missionProgress };
  const historyItem = { id: `history-${Date.now()}`, rewardName: ticket.name, cost: 0, redeemedAt, sourceType: "special_mission_ticket", ticketId: ticket.id };
  rewardHistory = [historyItem, ...rewardHistory];
  saveSpecialMissionProgress();
  saveRewardHistory();
  render();
  playSound("rewardOpen");
  showRewardExchangeToast({ name: ticket.name });
  notifyRewardExchange(historyItem).then((notified) => {
    if (!notified) window.alert("券は使用済みにしました。通知だけ失敗しました。");
  });
}

function renderRewardManager() {
  const list = document.querySelector("[data-managed-reward-list]");
  if (!list) {
    return;
  }

  list.innerHTML = "";
  if (rewards.length === 0) {
    const empty = document.createElement("p");
    empty.className = "managed-quest-empty";
    empty.textContent = "まだご褒美はありません。";
    list.append(empty);
    return;
  }

  rewards.forEach((reward) => {
    const item = document.createElement("article");
    item.className = "managed-quest-item managed-reward-item";

    if (reward.id === editingRewardId) {
      item.innerHTML = `
        <form class="managed-quest-edit" data-edit-reward-form="${escapeHtml(reward.id)}">
          <label>
            ご褒美名
            <input type="text" name="name" value="${escapeHtml(reward.name)}" required>
          </label>
          <label>
            必要Gold
            <input type="number" name="cost" inputmode="numeric" min="1" max="9999" value="${reward.cost}" required>
          </label>
          <p class="form-message" data-edit-reward-message aria-live="polite"></p>
          <div class="managed-quest-actions">
            <button class="quest-manage-button" type="submit">保存</button>
            <button class="quest-manage-button is-secondary" type="button" data-cancel-edit-reward>キャンセル</button>
          </div>
        </form>
      `;
    } else {
      item.innerHTML = `
        <div class="managed-quest-copy">
          <div class="managed-quest-title-row">
            <h4>${escapeHtml(reward.name)}</h4>
            <span class="reward-badge">${formatNumber(reward.cost)}G</span>
          </div>
          <div class="managed-meta-grid managed-reward-meta" aria-label="ご褒美設定">
            <span><small>必要Gold</small><strong>${formatNumber(reward.cost)}</strong></span>
          </div>
        </div>
        <div class="managed-quest-actions">
          <button class="quest-manage-button" type="button" data-edit-reward="${escapeHtml(reward.id)}">編集</button>
          <button class="quest-manage-button is-danger" type="button" data-delete-reward="${escapeHtml(reward.id)}">削除</button>
        </div>
      `;
    }

    list.append(item);
  });
}

function renderRewardHistory() {
  const list = document.querySelector("[data-reward-history-list]");
  if (!list) {
    return;
  }

  list.innerHTML = "";
  if (rewardHistory.length === 0) {
    const empty = document.createElement("p");
    empty.className = "managed-quest-empty";
    empty.textContent = "まだ交換履歴はありません。";
    list.append(empty);
    return;
  }

  rewardHistory.slice(0, 10).forEach((historyItem) => {
    const item = document.createElement("article");
    const date = new Date(historyItem.redeemedAt);
    const dateLabel = Number.isNaN(date.getTime()) ? "" : `${date.getMonth() + 1}/${date.getDate()}`;
    item.className = "reward-history-item";
    item.innerHTML = `
      <div>
        <strong>${escapeHtml(historyItem.rewardName)}</strong>
        <span>${dateLabel}</span>
      </div>
      <span>${historyItem.sourceType === "special_mission_ticket" ? "券使用" : `${historyItem.cost}G`}</span>
    `;
    list.append(item);
  });
}

function formatAdminUrlStatus(url) {
  if (!url) {
    return "未設定";
  }

  try {
    return new URL(url).hostname || "設定済み";
  } catch {
    return "設定済み";
  }
}

function handleRewardEditSubmit(event) {
  const form = event.target.closest("[data-edit-reward-form]");
  if (!form) {
    return;
  }

  event.preventDefault();
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const rewardId = form.dataset.editRewardForm;
  const formData = new FormData(form);
  const currentReward = rewards.find((item) => item.id === rewardId);
  const reward = normalizeReward({
    id: rewardId,
    name: formData.get("name"),
    cost: formData.get("cost"),
    description: currentReward?.description || "",
  });
  const message = form.querySelector("[data-edit-reward-message]");

  if (!reward) {
    if (message) {
      message.textContent = "ご褒美名と必要Goldを入力してください";
    }
    return;
  }

  rewards = rewards.map((item) => (item.id === rewardId ? reward : item));
  editingRewardId = null;
  saveRewards();
  render();
}

function deleteReward(rewardId) {
  if (!isParentUnlocked) {
    showParentAuth();
    return;
  }

  const reward = rewards.find((item) => item.id === rewardId);
  if (!reward) {
    return;
  }

  const confirmed = window.confirm(`「${reward.name}」を削除しますか？`);
  if (!confirmed) {
    return;
  }

  rewards = rewards.filter((item) => item.id !== rewardId);
  if (editingRewardId === rewardId) {
    editingRewardId = null;
  }
  saveRewards();
  if (progress.rewardGoalId === rewardId) {
    progress = { ...progress, rewardGoalId: "" };
    saveProgress();
  }
  render();
}

function exchangeReward(rewardId) {
  const reward = rewards.find((item) => item.id === rewardId);
  if (!reward || progress.gold < reward.cost) {
    return;
  }

  const confirmed = window.confirm(`「${reward.name}」を${reward.cost}Gで交換しますか？`);
  if (!confirmed) {
    return;
  }

  playSound("rewardOpen");
  progress = {
    ...progress,
    gold: progress.gold - reward.cost,
    rewardGoalId: progress.rewardGoalId === rewardId ? "" : (progress.rewardGoalId || ""),
  };
  const historyItem = {
    id: `history-${Date.now()}`,
    rewardName: reward.name,
    cost: reward.cost,
    redeemedAt: new Date().toISOString(),
  };
  rewardHistory = [historyItem, ...rewardHistory];
  saveProgress();
  saveRewardHistory();
  render();
  showRewardExchangeToast(reward);
  checkAchievements();
  notifyRewardExchange(historyItem).then((notified) => {
    if (!notified) {
      window.alert("交換は完了しました。通知だけ失敗しました。通知先メールアドレスまたはGAS設定を確認してください。");
    }
  });
}

function renderQuests() {
  const list = document.querySelector("[data-quest-list]");
  const previousCompletedGroup = list.querySelector("[data-completed-quests]");
  const completedGroupWasOpen = Boolean(previousCompletedGroup?.open);
  const previousCompletedCategory = previousCompletedGroup?.dataset.completedQuests;
  list.innerHTML = "";
  const category = QUEST_CATEGORY_ORDER.includes(activeQuestCategory) ? activeQuestCategory : "daily_required";
  const visibleQuests = getVisibleQuestsByCategory(category);
  const categoryFlavor = getQuestCategoryFlavor(category);

  document.querySelectorAll("[data-quest-category-tab]").forEach((tab) => {
    const isActive = tab.dataset.questCategoryTab === category;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  QUEST_CATEGORY_ORDER.forEach((questCategory) => {
    const categoryQuests = getVisibleQuestsByCategory(questCategory);
    const completedCount = categoryQuests.filter(isQuestCompleted).length;
    const totalCount = categoryQuests.length;
    const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const summary = document.querySelector(`[data-quest-category-summary="${questCategory}"]`);
    const count = document.querySelector(`[data-quest-category-count="${questCategory}"]`);
    const bar = document.querySelector(`[data-quest-category-bar="${questCategory}"]`);
    const message = document.querySelector(`[data-quest-category-message="${questCategory}"]`);
    const isComplete = totalCount > 0 && completedCount === totalCount;

    if (summary) {
      summary.hidden = questCategory !== category;
      summary.classList.toggle("is-active", questCategory === category);
      summary.classList.toggle("is-complete", isComplete);
      if (
        questCategory === "daily_required" &&
        isComplete &&
        !previousDailyRequiredComplete &&
        hasRenderedQuestCategoryProgress
      ) {
        summary.classList.remove("is-daily-clear");
        void summary.offsetWidth;
        summary.classList.add("is-daily-clear");
      }
    }
    if (count) {
      count.textContent = `${completedCount} / ${totalCount}`;
    }
    if (bar) {
      bar.style.width = `${progressPercent}%`;
    }
    if (message) {
      if (questCategory === "daily_required") {
        if (totalCount === 0) {
          message.textContent = "ギルドマスターに任務を作ってもらいましょう。";
        } else if (isComplete) {
          message.textContent = "今日の分、達成！ よくがんばりました。";
        } else {
          message.textContent = `あと${totalCount - completedCount}件で今日の分が完了です。`;
        }
      } else if (totalCount === 0) {
        message.textContent = "余力がある日に挑戦できます。";
      } else if (isComplete) {
        message.textContent = "追加依頼も達成しました。";
      } else {
        message.textContent = "できたら挑戦の追加依頼です。";
      }
    }

    if (questCategory === "daily_required") {
      previousDailyRequiredComplete = isComplete;
    }
  });
  hasRenderedQuestCategoryProgress = true;

  if (visibleQuests.length === 0) {
    const empty = document.createElement("article");
    empty.className = `quest-empty-card quest-empty-${category}`;
    empty.innerHTML = `
      <span>${categoryFlavor.kicker}</span>
      <h3>${categoryFlavor.emptyTitle}</h3>
      <p>${categoryFlavor.emptyText}</p>
      <button type="button" data-open-guild>ギルドへ行く</button>
    `;
    list.append(empty);
    return;
  }

  let hasMarkedNextQuest = false;
  const completedQuests = visibleQuests.filter(isQuestCompleted);
  const completedGroup = document.createElement("details");
  completedGroup.className = "completed-quest-group";
  completedGroup.dataset.completedQuests = category;
  completedGroup.open = previousCompletedCategory === category && completedGroupWasOpen;
  const completedSummary = document.createElement("summary");
  completedSummary.textContent = `完了したクエスト ${completedQuests.length}件`;
  const completedList = document.createElement("div");
  completedList.className = "completed-quest-list";
  completedGroup.append(completedSummary, completedList);
  visibleQuests.forEach((quest) => {
    const completed = isQuestCompleted(quest);
    const isNextQuest = !completed && !hasMarkedNextQuest;
    const typeLabel = getQuestTypeLabel(quest.type);
    const frequencyLabel = getQuestFrequencyLabel(quest.frequency, quest.scheduleDays);
    const priorityLabel = getQuestPriorityLabel(quest.priority);
    const periodLabel = getQuestPeriodLabel(quest);
    const card = document.createElement("article");
    card.className = `quest-card quest-card-${quest.type} quest-card-category-${quest.category} quest-card-priority-${quest.priority}${completed ? " is-completed" : ""}${isNextQuest ? " is-next-quest" : ""}`;
    card.dataset.questCard = quest.id;
    if (isNextQuest) {
      hasMarkedNextQuest = true;
    }

    card.innerHTML = `
      <div class="quest-title-row">
        ${isNextQuest ? '<span class="next-quest-label">次の任務</span>' : ""}
        <h3>${escapeHtml(quest.title)}</h3>
        <div class="quest-title-badges">
          ${typeLabel ? `<span class="quest-type-badge quest-type-${quest.type}">${typeLabel}</span>` : ""}
          ${isSummerEventQuest(quest) ? '<span class="quest-summer-badge">夏限定</span>' : ""}
          ${quest.priority === "high" ? `<span class="quest-priority-badge priority-high">${priorityLabel}</span>` : ""}
          <span class="quest-frequency-badge">${frequencyLabel}</span>
          ${periodLabel ? `<span class="quest-period-badge">${periodLabel}</span>` : ""}
          ${completed ? '<span class="status-badge">完了済み</span>' : ""}
        </div>
      </div>
      <p class="quest-description">${escapeHtml(quest.description)}</p>
      <div class="reward-row">
        ${renderQuestRewardBadges(quest)}
      </div>
      <button class="complete-button" type="button" data-complete="${escapeHtml(quest.id)}" ${completed ? "disabled" : ""}>
        ${completed ? "完了済み" : "完了する"}
      </button>
      ${
        completed && isParentMode
          ? `<button class="undo-complete-button" type="button" data-undo-complete="${escapeHtml(quest.id)}">未完了に戻す</button>`
          : ""
      }
    `;

    (completed ? completedList : list).append(card);
  });
  if (completedQuests.length > 0) list.append(completedGroup);
}

function switchQuestCategory(category) {
  if (!QUEST_CATEGORY_ORDER.includes(category) || activeQuestCategory === category) {
    return;
  }

  activeQuestCategory = category;
  playSound("tab");
  renderQuests();
}

function switchQuestCategoryByDirection(direction) {
  const currentIndex = QUEST_CATEGORY_ORDER.indexOf(activeQuestCategory);
  const nextIndex = Math.min(Math.max(currentIndex + direction, 0), QUEST_CATEGORY_ORDER.length - 1);
  switchQuestCategory(QUEST_CATEGORY_ORDER[nextIndex]);
}

function renderHomeDailyMission() {
  const card = document.querySelector("[data-home-daily-mission]");
  if (!card) {
    return;
  }

  const { completedCount, totalCount, remainingCount, progressPercent, isComplete } = getDailyRequiredQuestSummary();
  const count = document.querySelector("[data-home-daily-count]");
  const bar = document.querySelector("[data-home-daily-bar]");
  const message = document.querySelector("[data-home-daily-message]");
  const action = document.querySelector("[data-home-daily-mission] [data-open-guild]");
  const questAction = document.querySelector("[data-open-today-quests]");

  if (count) {
    count.textContent = `${completedCount} / ${totalCount}`;
  }
  if (bar) {
    bar.style.width = `${progressPercent}%`;
  }
  if (message) {
    if (totalCount === 0) {
      message.textContent = "任務はまだありません。ギルドマスターに今日の任務を作ってもらいましょう。";
    } else if (isComplete) {
      message.textContent = "今日の任務完了！ よくできました。";
    } else {
      message.textContent = `あと${remainingCount}件で今日の任務が完了です。`;
    }
  }
  if (action) {
    action.hidden = totalCount !== 0;
  }
  if (questAction) {
    questAction.hidden = totalCount === 0;
    questAction.textContent = isComplete ? "今日の達成を見る" : "今日のクエストへ";
  }

  card.classList.toggle("is-complete", isComplete);
  card.classList.toggle("is-empty", totalCount === 0);
}

function getBossBattleHTML() {
  return `
    <section class="boss-card" data-boss-card aria-labelledby="boss-battle-title">
      <div class="boss-head">
        <div>
          <p class="section-kicker">Ally Quest</p>
          <h3 id="boss-battle-title">仲間チャレンジ</h3>
        </div>
        <strong data-boss-defeated-count>仲間 0体</strong>
      </div>
      <div class="boss-body">
        <div class="boss-arena">
          <span class="boss-badge">ALLY</span>
          <h4 data-boss-name>仲間候補を探しています</h4>
          <div class="boss-image-frame" aria-hidden="true">
            <img data-boss-image alt="仲間候補の姿" hidden>
            <span data-boss-fallback>魔</span>
            <strong class="boss-damage-pop" data-boss-damage-pop></strong>
          </div>
        </div>
        <div class="boss-copy">
          <p>クエスト達成で少しずつ仲良くなろう。</p>
          <div class="boss-hp-row">
            <span>HP</span>
            <strong data-boss-hp>準備中</strong>
          </div>
          <div class="boss-hp-track" aria-hidden="true">
            <span data-boss-hp-bar></span>
          </div>
          <div class="boss-meta">
            <span data-boss-attack>なかよし力 -</span>
            <span data-boss-reward>仲間ボーナス 準備中</span>
          </div>
        </div>
      </div>
      <div class="boss-reward-panel" data-boss-reward-panel aria-live="polite" hidden>
        <p>NEW ALLY!</p>
        <h4>仲間ボーナス</h4>
        <div>
          <span data-boss-reward-xp>XP +0</span>
          <span data-boss-reward-gold>Gold +0</span>
        </div>
      </div>
    </section>
  `;
}

function ensureBossBattleCard() {
  const existingCard = document.querySelector("[data-boss-card]");
  if (existingCard) {
    return existingCard;
  }

  const homeScreen = document.querySelector('[data-screen="home"]');
  const dailyMissionCard = document.querySelector("[data-home-daily-mission]");
  if (dailyMissionCard) {
    dailyMissionCard.insertAdjacentHTML("beforebegin", getBossBattleHTML());
    return document.querySelector("[data-boss-card]");
  }
  if (homeScreen) {
    homeScreen.insertAdjacentHTML("beforeend", getBossBattleHTML());
    return document.querySelector("[data-boss-card]");
  }
  return null;
}

function renderBossBattle() {
  const card = ensureBossBattleCard();
  if (!card) {
    return;
  }

  bossState = normalizeBossState(bossState);
  const boss = getBossInfo(bossState.defeatedCount);
  const hpPercent = boss.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((bossState.currentHp / boss.maxHp) * 100))) : 0;
  const image = document.querySelector("[data-boss-image]");
  const fallback = document.querySelector("[data-boss-fallback]");

  setText("[data-boss-name]", getBossDisplayName(boss));
  setText("[data-boss-hp]", `${formatNumber(bossState.currentHp)} / ${formatNumber(boss.maxHp)}`);
  setText("[data-boss-attack]", `なかよし力 ${getPlayerAttackDamage()}`);
  setText("[data-boss-reward]", `仲間ボーナス XP +${formatNumber(boss.rewardXp)} / Gold +${formatNumber(boss.rewardGold)}`);
  setText("[data-boss-defeated-count]", `仲間 ${bossState.defeatedCount + Number(Boolean(allyJoinedDates[WINTER_ALLY.id]))}体`);
  const hpBar = document.querySelector("[data-boss-hp-bar]");
  if (hpBar) {
    hpBar.style.width = `${hpPercent}%`;
  }

  if (image) {
    image.alt = `${getBossDisplayName(boss)}の姿`;
    image.onerror = () => {
      console.warn("仲間画像を読み込めませんでした:", boss.image);
      image.hidden = true;
      if (fallback) {
        fallback.hidden = false;
        fallback.textContent = boss.name.slice(0, 1);
      }
    };
    image.onload = () => {
      image.hidden = false;
      if (fallback) {
        fallback.hidden = true;
      }
    };
    if (image.dataset.bossSrc !== boss.image) {
      image.dataset.bossSrc = boss.image;
      image.hidden = false;
      image.src = boss.image;
      if (fallback) {
        fallback.hidden = true;
      }
    } else if (image.hidden) {
      image.hidden = false;
      image.src = boss.image;
    }
  }
}

function getCurrentWorldAreaIndex() {
  bossState = normalizeBossState(bossState);
  const clearedCount = Math.max(0, Math.min(WORLD_AREAS.length, bossState.defeatedCount || 0));
  return Math.min(clearedCount, WORLD_AREAS.length - 1);
}

function applyWorldTheme() {
  document.body.classList.toggle("winter-campaign", isWinterCampaignActive());
  const currentIndex = getCurrentWorldAreaIndex();
  const themeConfig = WORLD_THEMES[currentIndex] || WORLD_THEMES[0];
  const theme = themeConfig.key;
  const areaName = WORLD_AREAS[currentIndex] || WORLD_AREAS[0];
  const previousTheme = document.body.dataset.worldTheme;
  document.body.dataset.worldTheme = theme;
  const themeImage = themeConfig.image ? `url("${themeConfig.image}")` : "none";
  document.body.style.setProperty("--current-world-image", themeImage);
  WORLD_AREA_THEMES.forEach((themeName) => {
    document.body.classList.remove(`world-theme-${themeName}`);
  });
  document.body.classList.add(`world-theme-${theme}`);
  if (previousTheme !== theme) {
    document.body.classList.add("is-world-theme-changing");
    window.setTimeout(() => {
      document.body.classList.remove("is-world-theme-changing");
    }, 480);
    console.log("ワールド背景テーマ:", areaName, theme);
  }
}

function renderWorldMap() {
  const card = document.querySelector("[data-world-map-card]");
  const list = document.querySelector("[data-world-map-list]");
  const progress = document.querySelector("[data-world-map-progress]");
  const toggle = document.querySelector("[data-world-map-toggle]");
  const indicator = document.querySelector("[data-world-map-toggle-indicator]");
  const lead = document.querySelector("[data-world-map-lead]");
  applyWorldTheme();
  if (!card || !list) {
    return;
  }

  const currentIndex = getCurrentWorldAreaIndex();
  const clearedCount = Math.max(0, Math.min(WORLD_AREAS.length, bossState.defeatedCount || 0));
  card.classList.toggle("is-collapsed", !isWorldMapOpen);
  list.hidden = !isWorldMapOpen;
  if (lead) {
    lead.hidden = !isWorldMapOpen;
  }
  if (progress) {
    progress.textContent = `${currentIndex + 1} / ${WORLD_AREAS.length}`;
  }
  if (toggle) {
    toggle.setAttribute("aria-expanded", String(isWorldMapOpen));
  }
  if (indicator) {
    indicator.textContent = isWorldMapOpen ? "▼" : "▶";
  }

  const fragment = document.createDocumentFragment();
  WORLD_AREAS.forEach((areaName, index) => {
    const isCleared = index < clearedCount;
    const isCurrent = index === currentIndex;
    const isLocked = index > currentIndex;
    const item = document.createElement("article");
    item.className = `world-map-area${isCleared ? " is-cleared" : ""}${isCurrent ? " is-current" : ""}${isLocked ? " is-locked" : ""}`;
    item.innerHTML = `
      <span class="world-map-marker" aria-hidden="true">${isCleared ? "✓" : isCurrent ? "★" : "🔒"}</span>
      <div>
        <strong>${escapeHtml(isLocked ? "？？？" : areaName)}</strong>
        <small>${isCleared ? "踏破済み" : isCurrent ? "現在地" : "未到達エリア"}</small>
      </div>
    `;
    fragment.append(item);
  });
  list.replaceChildren(fragment);
}

function renderAppReminder() {
  const summary = getDailyRequiredQuestSummary();
  const reminder = document.querySelector("[data-home-reminder]");
  const reminderText = document.querySelector("[data-home-reminder-text]");
  const badge = document.querySelector("[data-quest-nav-badge]");

  if (reminderText) {
    if (summary.totalCount === 0) {
      reminderText.textContent = "今日の任務はありません。";
    } else if (summary.isComplete) {
      reminderText.textContent = "今日の分、達成！";
    } else {
      reminderText.textContent = "今日の任務がまだ残っています";
    }
  }
  if (reminder) {
    reminder.classList.toggle("is-complete", summary.isComplete);
    reminder.classList.toggle("is-empty", summary.totalCount === 0);
  }
  if (badge) {
    badge.hidden = summary.remainingCount === 0;
    badge.textContent = String(summary.remainingCount);
    badge.setAttribute("aria-label", `毎日クエスト未完了 ${summary.remainingCount}件`);
  }
}

function renderParentNote() {
  const todayKey = getDateKey();
  const note = getParentNote(todayKey);
  const text = document.querySelector("[data-parent-note-text]");
  const input = document.querySelector("[data-parent-note-input]");
  const date = document.querySelector("[data-parent-note-date]");
  const message = document.querySelector("[data-parent-note-message]");

  if (text) {
    text.textContent = note || "今日のひとことはまだありません";
    text.classList.toggle("is-empty", !note);
  }
  if (input && input.value !== note) {
    input.value = note;
  }
  if (date) {
    date.textContent = todayKey;
  }
  if (message) {
    message.textContent = "";
    message.classList.remove("is-error");
  }
}

function renderOnboardingSlide() {
  const slide = ONBOARDING_SLIDES[onboardingIndex] || ONBOARDING_SLIDES[0];
  const kicker = document.querySelector("[data-onboarding-kicker]");
  const title = document.querySelector("[data-onboarding-title]");
  const text = document.querySelector("[data-onboarding-text]");
  const icon = document.querySelector("[data-onboarding-icon]");
  const step = document.querySelector("[data-onboarding-step]");
  const dots = document.querySelector("[data-onboarding-dots]");
  const prev = document.querySelector("[data-onboarding-prev]");
  const next = document.querySelector("[data-onboarding-next]");

  if (kicker) {
    kicker.textContent = slide.kicker;
  }
  if (title) {
    title.textContent = slide.title;
  }
  if (text) {
    text.textContent = slide.text;
  }
  if (icon) {
    icon.textContent = slide.icon;
  }
  if (step) {
    step.textContent = `${onboardingIndex + 1} / ${ONBOARDING_SLIDES.length}`;
  }
  if (dots) {
    dots.innerHTML = ONBOARDING_SLIDES.map(
      (_, index) => `<span class="${index === onboardingIndex ? "is-active" : ""}"></span>`,
    ).join("");
  }
  if (prev) {
    prev.hidden = onboardingIndex === 0;
  }
  if (next) {
    next.textContent = onboardingIndex === ONBOARDING_SLIDES.length - 1 ? "はじめる" : "次へ";
  }
}

function isInitialSetupComplete() {
  if (localStorage.getItem(INITIAL_SETUP_KEY) === "true") {
    return true;
  }

  if (hadExistingAppDataAtStartup) {
    localStorage.setItem(INITIAL_SETUP_KEY, "true");
    return true;
  }

  return false;
}

function setSetupMessage(message, isError = false) {
  const element = document.querySelector("[data-setup-message]");
  if (!element) {
    return;
  }

  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function renderInitialSetupForm() {
  const form = document.querySelector("[data-initial-setup-form]");
  if (!form) {
    return;
  }

  const app = normalizeAppSettings(appSettings, progress.name);
  const notice = normalizeNotificationSettings(notificationSettings);
  form.elements.childName.value = app.childName;
  form.elements.appDisplayName.value = app.appDisplayName;
  form.elements.notificationEmail.value = notice.notificationEmail;
  form.elements.parentPin.value = "";
}

function showInitialSetupIfNeeded() {
  if (isInitialSetupComplete()) {
    return false;
  }

  const modal = document.querySelector("[data-setup-modal]");
  if (!modal) {
    return false;
  }

  renderInitialSetupForm();
  modal.hidden = false;
  document.body.classList.add("is-setup-open");
  return true;
}

function closeInitialSetup() {
  const modal = document.querySelector("[data-setup-modal]");
  if (modal) {
    modal.hidden = true;
  }
  document.body.classList.remove("is-setup-open");
}

function handleInitialSetupSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const childName = String(formData.get("childName") || "").trim();
  const appDisplayName = String(formData.get("appDisplayName") || "").trim();
  const notificationEmail = String(formData.get("notificationEmail") || "").trim();
  const parentPin = String(formData.get("parentPin") || "").trim();

  if (!childName || !appDisplayName) {
    setSetupMessage("子どもの名前とアプリ名を入力してください", true);
    return;
  }
  if (notificationEmail && !isValidEmailAddress(notificationEmail)) {
    setSetupMessage("通知先メールアドレスの形式を確認してください", true);
    return;
  }
  if (parentPin && !/^\d{4}$/.test(parentPin)) {
    setSetupMessage("親管理PINは4桁の数字で入力してください", true);
    return;
  }

  appSettings = normalizeAppSettings({ childName, appDisplayName });
  notificationSettings = normalizeNotificationSettings({
    ...notificationSettings,
    notificationEmail,
  });
  saveAppSettings();
  saveNotificationSettings();
  if (parentPin) {
    saveParentPin(parentPin);
  }
  syncProgressNameFromAppSettings();
  applyAppDisplayName();
  renderAppSettingsForm();
  renderNotificationSettingsForm();
  renderNotificationCenter();
  localStorage.setItem(INITIAL_SETUP_KEY, "true");
  closeInitialSetup();
  if (!showOnboardingIfNeeded()) {
    window.setTimeout(showVersionNotesIfNeeded, 400);
  }
}

function showOnboardingIfNeeded() {
  if (localStorage.getItem(ONBOARDING_KEY) === "true") {
    return false;
  }

  const modal = document.querySelector("[data-onboarding-modal]");
  if (!modal) {
    return false;
  }

  onboardingIndex = 0;
  renderOnboardingSlide();
  modal.hidden = false;
  document.body.classList.add("is-onboarding-open");
  return true;
}

function completeOnboarding() {
  localStorage.setItem(ONBOARDING_KEY, "true");
  const modal = document.querySelector("[data-onboarding-modal]");
  if (modal) {
    modal.hidden = true;
  }
  document.body.classList.remove("is-onboarding-open");
  window.setTimeout(showAppReminderToast, 300);
  window.setTimeout(showVersionNotesIfNeeded, 650);
}

function nextOnboardingSlide() {
  if (onboardingIndex >= ONBOARDING_SLIDES.length - 1) {
    completeOnboarding();
    return;
  }

  onboardingIndex += 1;
  renderOnboardingSlide();
}

function previousOnboardingSlide() {
  onboardingIndex = Math.max(0, onboardingIndex - 1);
  renderOnboardingSlide();
}

function playQuestCompleteAnimation(questId) {
  const card = [...document.querySelectorAll("[data-quest-card]")].find((item) => item.dataset.questCard === questId);
  if (!card) {
    return;
  }

  const group = card.closest("[data-completed-quests]");
  const target = group && !group.open ? group.querySelector("summary") : card;
  target.classList.remove("is-quest-complete-flash");
  void target.offsetWidth;
  target.classList.add("is-quest-complete-flash");

  window.clearTimeout(questCompleteTimer);
  questCompleteTimer = window.setTimeout(() => {
    target.classList.remove("is-quest-complete-flash");
  }, 1400);
}

function renderTodayQuests() {
  const list = document.querySelector("[data-today-quest-list]");
  if (!list) {
    return;
  }

  list.innerHTML = "";
  const todayQuests = getVisibleQuestsByCategory("daily_required");
  const completedCount = todayQuests.filter(isQuestCompleted).length;
  const totalCount = todayQuests.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const progressCard = document.querySelector("[data-today-progress]");
  const progressCount = document.querySelector("[data-today-progress-count]");
  const progressBar = document.querySelector("[data-today-progress-bar]");
  const progressMessage = document.querySelector("[data-today-progress-message]");

  if (progressCount) {
    progressCount.textContent = `${completedCount} / ${totalCount}`;
  }
  if (progressBar) {
    progressBar.style.width = `${progressPercent}%`;
  }
  if (progressMessage) {
    if (totalCount === 0) {
      progressMessage.textContent = "今日はクエストがありません。ゆっくり整えましょう。";
    } else if (completedCount === totalCount) {
      progressMessage.textContent = "今日のクエストをすべて達成しました！";
    } else {
      progressMessage.textContent = `あと${totalCount - completedCount}件で今日の依頼は完了です。`;
    }
  }
  if (progressCard) {
    progressCard.classList.toggle("is-complete", totalCount > 0 && completedCount === totalCount);
    progressCard.classList.toggle("is-empty", totalCount === 0);
  }

  if (totalCount === 0) {
    const empty = document.createElement("p");
    empty.className = "today-quest-empty";
    empty.textContent = "今日はクエストがありません";
    list.append(empty);
    return;
  }

  todayQuests.slice(0, 3).forEach((quest) => {
    const completed = isQuestCompleted(quest);
    const typeLabel = getQuestTypeLabel(quest.type);
    const frequencyLabel = getQuestFrequencyLabel(quest.frequency, quest.scheduleDays);
    const priorityLabel = getQuestPriorityLabel(quest.priority);
    const periodLabel = getQuestPeriodLabel(quest);
    const item = document.createElement("article");
    item.className = `today-quest-item today-quest-${quest.type} today-priority-${quest.priority}${completed ? " is-completed" : ""}`;

    item.innerHTML = `
      <div>
        <div class="today-quest-title-row">
          <h4>${escapeHtml(quest.title)}</h4>
          <div class="quest-title-badges">
            ${typeLabel ? `<span class="quest-type-badge quest-type-${quest.type}">${typeLabel}</span>` : ""}
            <span class="quest-priority-badge priority-${quest.priority}">${priorityLabel}</span>
            <span class="quest-frequency-badge">${frequencyLabel}</span>
            ${periodLabel ? `<span class="quest-period-badge">${periodLabel}</span>` : ""}
          </div>
        </div>
        <p>${escapeHtml(quest.description)}</p>
      </div>
      <span>${completed ? "済" : `+${formatNumber(quest.xpReward)}XP`}</span>
    `;

    list.append(item);
  });
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
    updateNumberFit(element, value);
  });
}

function renderCompactStatValue(value, unit = "", prefix = "") {
  const number = Number(value);
  const formatted = formatNumber(value);
  const absolute = Math.abs(number);
  const numberSize =
    Number.isFinite(absolute) && (absolute >= 100000 || formatted.length >= 5)
      ? "tiny"
      : Number.isFinite(absolute) && (absolute >= 100 || formatted.length >= 3)
        ? "compact"
        : "";
  return `
    <span class="compact-stat-value">
      <span class="compact-stat-number"${numberSize ? ` data-number-size="${numberSize}"` : ""}>${escapeHtml(`${prefix}${formatted}`)}</span>
      ${unit ? `<span class="compact-stat-unit">${escapeHtml(unit)}</span>` : ""}
    </span>
  `;
}

function setCompactStatValue(selector, value, unit = "", prefix = "") {
  document.querySelectorAll(selector).forEach((element) => {
    element.innerHTML = renderCompactStatValue(value, unit, prefix);
    const number = element.querySelector(".compact-stat-number");
    if (number) {
      updateNumberFit(number, formatNumber(value));
      const rawNumber = Math.abs(Number(value));
      if (Number.isFinite(rawNumber) && rawNumber >= 100 && number.dataset.numberSize !== "tiny") {
        number.dataset.numberSize = "compact";
      }
    }
  });
}

function formatCompactNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return String(value ?? "");
  }
  const sign = number < 0 ? "-" : "";
  const absolute = Math.abs(number);
  if (absolute >= 1000000) {
    return `${sign}${trimCompactDecimal(absolute / 1000000)}M`;
  }
  if (absolute >= 10000) {
    return `${sign}${Math.min(999, Math.round(absolute / 1000))}K`;
  }
  if (absolute >= 1000) {
    return `${sign}${trimCompactDecimal(absolute / 1000)}K`;
  }
  return `${Math.round(number)}`;
}

function formatNumber(value) {
  return formatCompactNumber(value);
}

function trimCompactDecimal(value) {
  const rounded = Math.round(value * 10) / 10;
  return String(rounded).replace(/\.0$/, "");
}

function updateNumberFit(element, value) {
  const displayValue = String(value ?? "");
  if (/[KM]/.test(displayValue)) {
    element.dataset.numberSize = displayValue.length >= 5 ? "tiny" : "compact";
    return;
  }
  const digitGroups = displayValue.match(/\d+/g) || [];
  const maxDigits = digitGroups.reduce((max, group) => Math.max(max, group.length), 0);
  if (maxDigits >= 5) {
    element.dataset.numberSize = "tiny";
  } else if (maxDigits >= 4) {
    element.dataset.numberSize = "compact";
  } else {
    delete element.dataset.numberSize;
  }
}

function renderXpBar() {
  const levelInfo = getLevelInfo(progress.xp);
  const xpFill = document.querySelector("[data-xp-fill]");
  const xpProgress = document.querySelector("[data-xp-progress]");
  const xpNext = document.querySelector("[data-xp-next]");

  xpFill.style.width = `${levelInfo.progressPercent}%`;
  xpProgress.textContent =
    progress.xp === 0 ? "はじまりの一歩" : `Lv${levelInfo.level} / ${formatNumber(levelInfo.progressXp)}XP進行中`;
  xpNext.textContent = `次のLvまで あと${formatNumber(levelInfo.xpToNext)}XP`;
  updateNumberFit(xpProgress, levelInfo.progressXp);
  updateNumberFit(xpNext, levelInfo.xpToNext);
}

function renderCharacter(level) {
  const image = document.querySelector("[data-character-image]");
  if (!image) {
    return;
  }

  const candidates = getCharacterImageCandidatesForLevel(level);
  const nextSrc = candidates[0];
  if (image.dataset.targetSrc === nextSrc) {
    return;
  }

  image.dataset.characterCandidates = JSON.stringify(candidates);
  image.dataset.characterCandidateIndex = "0";
  image.dataset.targetSrc = nextSrc;
  image.classList.remove("is-changing", "is-evolving");

  const changeImage = () => {
    image.hidden = true;
    image.classList.remove("is-fading-out");
    image.src = nextSrc;
  };

  if (!image.hidden) {
    image.classList.add("is-fading-out");
    window.setTimeout(changeImage, 140);
    return;
  }

  changeImage();
}

function queueCharacterEvolution() {
  const image = document.querySelector("[data-character-image]");
  if (!image) {
    return;
  }

  image.dataset.evolutionPending = "true";
}

function playXpChangeAnimation() {
  const levelPanel = document.querySelector("[data-level-panel]");
  if (!levelPanel) {
    return;
  }

  levelPanel.classList.remove("is-xp-changing");
  void levelPanel.offsetWidth;
  levelPanel.classList.add("is-xp-changing");

  window.clearTimeout(xpChangeTimer);
  xpChangeTimer = window.setTimeout(() => levelPanel.classList.remove("is-xp-changing"), 760);
}

function animateXpBarFrom(previousLevelProgress) {
  const xpFill = document.querySelector("[data-xp-fill]");
  if (!xpFill) {
    return;
  }

  xpFill.style.transition = "none";
  xpFill.style.width = `${previousLevelProgress}%`;
  void xpFill.offsetWidth;
  xpFill.style.transition = "";
  renderXpBar();
  playXpChangeAnimation();
}

function queueXpChangeAnimation(previousLevelProgress) {
  const homeScreen = document.querySelector('[data-screen="home"]');
  if (homeScreen?.classList.contains("is-active")) {
    animateXpBarFrom(previousLevelProgress);
    return;
  }

  pendingXpAnimationStart = previousLevelProgress;
}

function closeLevelUpModal() {
  const modal = document.querySelector("[data-level-up-modal]");
  if (!modal) {
    return;
  }

  modal.classList.remove("is-visible");
  modal.hidden = true;
}

function playLevelUpAnimation(previousLevel = getLevel(progress.xp) - 1, finalLevel = getLevel(progress.xp)) {
  const levelPanel = document.querySelector("[data-level-panel]");
  const levelUpToast = document.querySelector("[data-level-up-toast]");
  const levelUpModal = document.querySelector("[data-level-up-modal]");
  const levelUpRange = document.querySelector("[data-level-up-modal-range]");
  const characterFrame = document.querySelector(".character-frame");
  const characterImage = document.querySelector("[data-character-image]");
  if (!levelPanel || !levelUpToast) {
    return;
  }

  document.body.classList.remove("is-level-up-flash");
  levelPanel.classList.remove("is-level-up");
  characterFrame?.classList.remove("is-level-up");
  characterImage?.classList.remove("is-level-up");
  void levelPanel.offsetWidth;
  document.body.classList.add("is-level-up-flash");
  levelPanel.classList.add("is-level-up");
  characterFrame?.classList.add("is-level-up");
  if (characterImage && characterImage.dataset.evolutionPending !== "true") {
    characterImage.classList.add("is-level-up");
  }
  levelUpToast.classList.remove("is-visible");
  if (levelUpRange) {
    levelUpRange.textContent = `Lv.${formatNumber(previousLevel)} → Lv.${formatNumber(finalLevel)}`;
  }
  if (levelUpModal) {
    levelUpModal.hidden = false;
    levelUpModal.classList.remove("is-visible");
    void levelUpModal.offsetWidth;
    levelUpModal.classList.add("is-visible");
  } else {
    enqueueToast(levelUpToast);
  }
  window.setTimeout(() => playSound("levelUp"), LEVEL_UP_SOUND_DELAY);

  window.clearTimeout(levelUpTimer);
  levelUpTimer = window.setTimeout(() => {
    document.body.classList.remove("is-level-up-flash");
    levelPanel.classList.remove("is-level-up");
    characterFrame?.classList.remove("is-level-up");
    characterImage?.classList.remove("is-level-up");
  }, TOAST_DURATION);
}

function playEvolutionAnimation() {
  const toast = document.querySelector("[data-evolution-toast]");
  const modal = document.querySelector("[data-evolution-modal]");
  const modalImage = document.querySelector("[data-evolution-modal-image]");
  const modalTitle = document.querySelector("[data-evolution-modal-title]");
  const modalStage = document.querySelector("[data-evolution-modal-stage]");
  if (!toast || !modal) {
    return;
  }

  const messages = ["進化！", "ランクアップ！"];
  const level = getLevel(progress.xp);
  const message = messages[level % messages.length];
  const imageSrc = getCharacterImageCandidatesForLevel(level)[0];

  toast.textContent = message;
  if (modalTitle) {
    modalTitle.textContent = message;
  }
  if (modalStage) {
    modalStage.textContent = `${getCharacterEvolutionLabel(level)}へ進化しました`;
  }
  if (modalImage) {
    modalImage.hidden = false;
    modalImage.src = imageSrc;
  }

  modal.hidden = false;
  modal.classList.remove("is-visible");
  toast.classList.remove("is-visible");
  document.body.classList.remove("is-evolution-flash");
  void modal.offsetWidth;
  modal.classList.add("is-visible");
  enqueueToast(toast, {
    message,
    duration: 950,
    timerName: "evolution",
  });
  document.body.classList.add("is-evolution-flash");
  window.setTimeout(() => playSound("achievement"), 220);

  window.clearTimeout(evolutionTimer);
  evolutionTimer = window.setTimeout(() => {
    modal.classList.remove("is-visible");
    modal.hidden = true;
    document.body.classList.remove("is-evolution-flash");
  }, 950);
}

function getToastTimerName(timerName) {
  return {
    reward: "rewardToastTimer",
    loginBonus: "loginBonusTimer",
    appReminder: "appReminderTimer",
    achievement: "achievementToastTimer",
    clear: "clearToastTimer",
    dailyClear: "dailyClearToastTimer",
    boss: "bossToastTimer",
    levelUp: "levelUpTimer",
    evolution: "evolutionTimer",
  }[timerName];
}

function clearNamedToastTimer(timerName) {
  const timerKey = getToastTimerName(timerName);
  if (!timerKey) {
    return;
  }
  window.clearTimeout(toastTimers[timerKey]);
}

function setNamedToastTimer(timerName, timerId) {
  const timerKey = getToastTimerName(timerName);
  if (!timerKey) {
    return;
  }
  toastTimers[timerKey] = timerId;
}

function enqueueToast(toast, { message, duration = TOAST_DURATION, timerName = "", beforeShow = null, afterHide = null } = {}) {
  if (!toast) {
    return;
  }

  toastQueue.push({ toast, message, duration, timerName, beforeShow, afterHide });
  runToastQueue();
}

function showToast(message) {
  const toast = document.querySelector("[data-clear-toast]");
  enqueueToast(toast, {
    message: String(message || ""),
    timerName: "clear",
  });
}

function runToastQueue() {
  if (toastQueueActive || toastQueue.length === 0) {
    return;
  }

  const item = toastQueue.shift();
  toastQueueActive = true;
  const { toast, message, duration, timerName, beforeShow, afterHide } = item;
  if (message !== undefined) {
    toast.textContent = message;
  }
  clearNamedToastTimer(timerName);
  beforeShow?.(toast);
  toast.classList.remove("is-visible");
  void toast.offsetWidth;
  toast.classList.add("is-visible");

  const timerId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    afterHide?.(toast);
    toastQueueActive = false;
    toastQueueTimer = window.setTimeout(runToastQueue, TOAST_QUEUE_GAP);
  }, duration);
  setNamedToastTimer(timerName, timerId);
}

function showRewardFeedback(quest) {
  const toast = document.querySelector("[data-reward-toast]");
  if (!toast) {
    return;
  }

  const rewardText = `XP +${formatNumber(quest.xpReward)}${quest.goldReward > 0 ? ` / Gold +${formatNumber(quest.goldReward)}` : ""}`;
  const message =
    quest.category === "challenge"
      ? `追加依頼達成！ ボーナス獲得！ ${rewardText}`
      : `クエスト達成！ ${rewardText}`;
  enqueueToast(toast, {
    message,
    timerName: "reward",
    beforeShow: (element) => element.classList.toggle("is-challenge", quest.category === "challenge"),
    afterHide: (element) => element.classList.remove("is-challenge"),
  });
}

function showRewardExchangeToast(reward) {
  const toast = document.querySelector("[data-reward-toast]");
  if (!toast) {
    return;
  }

  const rewardName = String(reward?.name || "ご褒美").trim() || "ご褒美";
  enqueueToast(toast, {
    message: `✦「${rewardName}」交換申請完了！✦`,
    duration: 2600,
    timerName: "reward",
    beforeShow: (element) => element.classList.add("is-shop"),
    afterHide: (element) => element.classList.remove("is-shop"),
  });
}

function playLoginBonusToast(message, duration = TOAST_DURATION) {
  const toast = document.querySelector("[data-login-bonus-toast]");
  if (!toast) {
    return;
  }

  enqueueToast(toast, {
    message,
    duration,
    timerName: "loginBonus",
  });
}

function showAppReminderToast() {
  const toast = document.querySelector("[data-app-reminder-toast]");
  if (!toast || isParentMode) {
    return;
  }

  const summary = getDailyRequiredQuestSummary();
  if (summary.remainingCount <= 0) {
    return;
  }

  enqueueToast(toast, {
    message: `今日の任務が${formatNumber(summary.remainingCount)}つ残っています`,
    timerName: "appReminder",
  });
}

function showLoginBonusToast(loginBonusResult) {
  const dailyText = formatBonusRewardText(loginBonusResult?.dailyXp || 0, loginBonusResult?.dailyGold || 0);
  if (loginBonusResult?.dailyGold > 0) {
    playSound("gold");
  }
  if (dailyText) {
    playLoginBonusToast(`${loginBonusResult.newYear ? "お年玉30G込み！" : "ログインボーナス！"} ${dailyText}`);
  }

  if (loginBonusResult?.streakBonus) {
    const streakText = formatBonusRewardText(loginBonusResult.streakXp || 0, loginBonusResult.streakGold || 0);
    window.setTimeout(() => {
      playLoginBonusToast(`${loginBonusResult.streakIntervalDays}日連続ログイン達成！ ${streakText}`);
    }, TOAST_DURATION);
  }
}

function appendGainBadges(layer, quest) {
  layer.innerHTML = "";

  [
    { label: `+${formatNumber(quest.xpReward)}XP`, type: "xp" },
    quest.goldReward > 0 ? { label: `+${formatNumber(quest.goldReward)}G`, type: "gold" } : null,
    { label: `${getStatLabel(quest.stat)}+1`, type: "stat" },
  ].filter(Boolean).forEach((gain, index) => {
    const badge = document.createElement("span");
    badge.className = `gain-float gain-float-${gain.type}`;
    badge.textContent = gain.label;
    badge.style.animationDelay = `${index * 90}ms`;
    layer.append(badge);
  });
}

function showFloatingReward(quest, sourceRect) {
  const xpLayer = document.querySelector("[data-gain-float-layer]");
  if (xpLayer) {
    appendGainBadges(xpLayer, quest);
  }

  if (!sourceRect) {
    return;
  }

  const layer = document.createElement("div");
  const left = Math.max(14, Math.min(sourceRect.left + sourceRect.width / 2 - 58, window.innerWidth - 142));
  const top = Math.max(86, sourceRect.top - 12);
  layer.className = "gain-float-layer gain-float-card-layer";
  layer.style.left = `${left}px`;
  layer.style.top = `${top}px`;
  appendGainBadges(layer, quest);
  document.body.append(layer);

  window.setTimeout(() => layer.remove(), 1200);
}

function showClearFeedback() {
  const toast = document.querySelector("[data-clear-toast]");
  if (!toast) {
    return;
  }

  const messages = ["達成！", "よくやった！"];
  const messageIndex = Math.max(progress.completedQuestIds.length - 1, 0) % messages.length;
  enqueueToast(toast, {
    message: messages[messageIndex],
    timerName: "clear",
  });
}

function showDailyAdventureClearFeedback(result) {
  const toast = document.querySelector("[data-daily-clear-toast]");
  if (!toast) {
    return;
  }

  const bonusText = formatBonusRewardText(result.xp || 0, result.gold || 0);
  playSound(result.gold > 0 ? "gold" : "achievement");
  enqueueToast(toast, {
    message: bonusText ? `今日の冒険クリア！ クリアボーナス ${bonusText}` : "今日の冒険クリア！",
    timerName: "dailyClear",
  });
}

function playBossDamageAnimation(isDefeated = false) {
  const card = document.querySelector("[data-boss-card]");
  if (!card) {
    return;
  }

  card.classList.remove("is-hit", "is-defeated");
  void card.offsetWidth;
  card.classList.add(isDefeated ? "is-defeated" : "is-hit");
  window.setTimeout(() => card.classList.remove("is-hit", "is-defeated"), isDefeated ? 1180 : 620);
}

function showBossDamagePop(damage) {
  const damagePop = document.querySelector("[data-boss-damage-pop]");
  if (!damagePop) {
    return;
  }

  damagePop.textContent = `+${damage} きずな`;
  damagePop.classList.remove("is-visible");
  void damagePop.offsetWidth;
  damagePop.classList.add("is-visible");
  window.setTimeout(() => damagePop.classList.remove("is-visible"), 1100);
}

function showBossDefeatRewardPanel(result) {
  const panel = document.querySelector("[data-boss-reward-panel]");
  if (!panel) {
    return;
  }

  setCompactStatValue("[data-boss-reward-xp]", result.rewardXp || 0, "XP", "+");
  setCompactStatValue("[data-boss-reward-gold]", result.rewardGold || 0, "Gold", "+");
  panel.hidden = false;
  panel.classList.remove("is-visible");
  void panel.offsetWidth;
  panel.classList.add("is-visible");
  window.clearTimeout(toastTimers.bossRewardPanelTimer);
  toastTimers.bossRewardPanelTimer = window.setTimeout(() => {
    panel.classList.remove("is-visible");
    panel.hidden = true;
  }, 2100);
}

function closeAllyJoinedModal() {
  const modal = document.querySelector("[data-ally-joined-modal]");
  if (!modal) {
    return;
  }

  modal.classList.remove("is-visible");
  window.setTimeout(() => {
    modal.hidden = true;
  }, 220);
}

function closeChapter2UnlockModal() {
  const modal = document.querySelector("[data-chapter2-unlock-modal]");
  if (!modal) {
    return;
  }

  modal.classList.remove("is-visible");
  window.setTimeout(() => {
    modal.hidden = true;
  }, 220);
}

function showChapter2UnlockModal() {
  const modal = document.querySelector("[data-chapter2-unlock-modal]");
  if (!modal || localStorage.getItem(CHAPTER2_UNLOCK_SHOWN_KEY) === "true") {
    return;
  }

  localStorage.setItem(CHAPTER2_UNLOCKED_KEY, "true");
  localStorage.setItem(CHAPTER2_UNLOCK_SHOWN_KEY, "true");
  document.querySelector("[data-world-map-card]")?.classList.add("is-chapter-unlocked");
  window.setTimeout(() => {
    document.querySelector("[data-world-map-card]")?.classList.remove("is-chapter-unlocked");
  }, 1500);
  playSound("achievement");
  modal.hidden = false;
  modal.classList.remove("is-visible");
  void modal.offsetWidth;
  modal.classList.add("is-visible");
}

function showAllyJoinedModal(allyData, rewardData = {}) {
  const modal = document.querySelector("[data-ally-joined-modal]");
  if (!modal || !allyData) {
    return;
  }

  const image = modal.querySelector("[data-ally-joined-image]");
  const fallback = modal.querySelector("[data-ally-joined-fallback]");
  const name = modal.querySelector("[data-ally-joined-name]");
  const quote = modal.querySelector("[data-ally-joined-quote]");
  const xp = modal.querySelector("[data-ally-joined-xp]");
  const gold = modal.querySelector("[data-ally-joined-gold]");

  if (name) {
    name.textContent = `${getBossDisplayName(allyData)}が仲間になった！`;
  }
  if (quote) {
    quote.textContent = `「${allyData.quote || "これから一緒に冒険しよう！"}」`;
  }
  if (xp) {
    xp.textContent = `+${formatNumber(rewardData.rewardXp || 0)} XP`;
  }
  if (gold) {
    gold.textContent = `+${formatNumber(rewardData.rewardGold || 0)} Gold`;
  }
  if (fallback) {
    fallback.textContent = (allyData.name || "?").slice(0, 1);
    fallback.hidden = false;
  }
  if (image) {
    image.hidden = true;
    image.onload = () => {
      image.hidden = false;
      if (fallback) {
        fallback.hidden = true;
      }
    };
    image.onerror = () => {
      console.warn("仲間加入画像を読み込めませんでした:", allyData.image);
      image.hidden = true;
      if (fallback) {
        fallback.hidden = false;
      }
    };
    image.src = allyData.image || "";
  }

  playSound("achievement");
  modal.hidden = false;
  modal.classList.remove("is-visible");
  void modal.offsetWidth;
  modal.classList.add("is-visible");
}

function playBossSpawnAnimation(nextBoss) {
  const card = document.querySelector("[data-boss-card]");
  const toast = document.querySelector("[data-boss-toast]");
  if (card) {
    card.classList.remove("is-spawning");
    void card.offsetWidth;
    card.classList.add("is-spawning");
    window.setTimeout(() => card.classList.remove("is-spawning"), 920);
  }
  if (nextBoss) {
    enqueueToast(toast, {
      message: `新しい仲間候補が現れた！ ${getBossDisplayName(nextBoss)}`,
      duration: 1500,
      timerName: "boss",
      beforeShow: (element) => element.classList.add("is-spawn"),
      afterHide: (element) => element.classList.remove("is-spawn"),
    });
  }
}

function closeWorldAreaUnlockModal() {
  const modal = document.querySelector("[data-world-area-unlock-modal]");
  if (!modal) {
    return;
  }
  modal.classList.remove("is-visible");
  window.setTimeout(() => {
    modal.hidden = true;
  }, 220);
}

function showWorldAreaUnlockModal(areaName) {
  const modal = document.querySelector("[data-world-area-unlock-modal]");
  const areaText = document.querySelector("[data-world-area-unlock-name]");
  if (!modal || !areaName) {
    return;
  }

  if (areaText) {
    areaText.textContent = `${areaName}へ進めるようになった！`;
  }

  modal.hidden = false;
  modal.classList.remove("is-visible");
  void modal.offsetWidth;
  modal.classList.add("is-visible");
}

function showBossBattleFeedback(result) {
  if (!result?.damaged) {
    return;
  }

  const toast = document.querySelector("[data-boss-toast]");
  const rewardText = result.defeated ? formatBonusRewardText(result.rewardXp || 0, result.rewardGold || 0) : "";
  const message = result.defeated
    ? `${getBossDisplayName(result.boss)}が仲間になった！${rewardText ? ` ${rewardText}` : ""}`
    : `${getBossDisplayName(result.boss)}と少し仲良くなった！`;

  playBossDamageAnimation(result.defeated);
  if (result.defeated) {
    showBossDefeatRewardPanel(result);
    if (result.isNewAlly) {
      window.setTimeout(() => showAllyJoinedModal(result.boss, result), 360);
    } else {
      window.setTimeout(() => playSound("achievement"), ACHIEVEMENT_SOUND_DELAY);
    }
    window.setTimeout(() => playBossSpawnAnimation(result.nextBoss), result.isNewAlly ? 1700 : 1180);
    if (result.unlocksChapter2) {
      window.setTimeout(showChapter2UnlockModal, 2200);
    }
    if (result.unlockedAreaName) {
      const areaDelay = result.unlocksChapter2 ? 2850 : result.isNewAlly ? 2300 : 1650;
      window.setTimeout(() => showWorldAreaUnlockModal(result.unlockedAreaName), areaDelay);
    }
  } else {
    showBossDamagePop(result.damage);
  }
  enqueueToast(toast, {
    message,
    duration: result.defeated ? 1900 : 1300,
    timerName: "boss",
    beforeShow: (element) => element.classList.toggle("is-defeated", result.defeated),
    afterHide: (element) => element.classList.remove("is-defeated"),
  });
}

function renderGrowthRecord(level, title) {
  const todayGrowth = getTodayGrowth();
  const weeklyReport = getWeeklyReport();
  updateWeeklyReportHistory(weeklyReport);
  const xpToNext = getXpToNextLevel(progress.xp);
  const estimatedCount = getEstimatedQuestCountToLevel(progress.xp);
  const subTitle = getSubTitle(progress.stats);

  setText("[data-today-completed]", formatNumber(todayGrowth.completed));
  setText("[data-today-xp]", formatNumber(todayGrowth.xp));
  setText("[data-today-gold]", formatNumber(todayGrowth.gold));
  setText("[data-weekly-completed]", formatNumber(weeklyReport.completed));
  setText("[data-weekly-xp]", formatNumber(weeklyReport.xp));
  setText("[data-weekly-gold]", formatNumber(weeklyReport.gold));
  setText("[data-weekly-stat-growth]", formatWeeklyStatGrowth(weeklyReport.stats));
  setText("[data-weekly-login-streak]", `${formatNumber(progress.loginStreak || 0)}日`);
  const weeklyEmpty = document.querySelector("[data-weekly-empty]");
  if (weeklyEmpty) {
    weeklyEmpty.hidden = weeklyReport.completed > 0;
  }
  setText("[data-record-streak-current]", formatNumber(progress.streak.current));
  setText("[data-record-streak-best]", formatNumber(progress.streak.best));
  setText("[data-goal-xp]", `あと${formatNumber(xpToNext)}XP`);
  setText("[data-goal-count]", `あと${formatNumber(estimatedCount)}回くらいでレベルアップ`);
  setText("[data-current-title-record]", title.name);
  setText("[data-previous-title-record]", getPreviousTitleForRecord(level));
  setText("[data-record-sub-title]", subTitle.name);
  renderGrowthChart();
  renderActivityLog();
}

function renderActivityLog() {
  const list = document.querySelector("[data-activity-log-list]");
  if (!list) {
    return;
  }

  list.innerHTML = "";
  const recentItems = progress.activityLog.slice(0, 5);
  if (recentItems.length === 0) {
    const empty = document.createElement("p");
    empty.className = "activity-log-empty";
    empty.textContent = "まだ活動ログはありません。";
    list.append(empty);
    return;
  }

  recentItems.forEach((logItem) => {
    const item = document.createElement("article");
    const completedAt = new Date(logItem.completedAt);
    const dateLabel = Number.isNaN(completedAt.getTime()) ? "" : `${completedAt.getMonth() + 1}/${completedAt.getDate()}`;
    item.className = "activity-log-item";
    item.innerHTML = `
      <div>
        <strong>${escapeHtml(logItem.questTitle)}</strong>
        <span>${dateLabel}</span>
      </div>
      <span>+${formatNumber(logItem.xpReward)}XP</span>
    `;
    list.append(item);
  });
}

function getGrowthChartValue(item, mode) {
  if (mode === "gold") {
    return item.gold;
  }
  if (mode === "stat") {
    return item.statTotal;
  }
  return item.xp;
}

function getGrowthChartLabel(mode) {
  if (mode === "gold") {
    return "Goldの推移";
  }
  if (mode === "stat") {
    return "ステータス合計の推移";
  }
  return "XPの推移";
}

function renderGrowthChart() {
  const svg = document.querySelector("[data-growth-chart-svg]");
  const frame = document.querySelector("[data-growth-chart-frame]");
  const empty = document.querySelector("[data-growth-chart-empty]");
  const label = document.querySelector("[data-growth-chart-label]");
  const latest = document.querySelector("[data-growth-chart-latest]");
  if (!svg || !frame || !empty) {
    return;
  }

  const points = weeklyReportHistory
    .map(normalizeWeeklyReportHistoryItem)
    .filter(Boolean)
    .sort((a, b) => a.weekStart.localeCompare(b.weekStart))
    .slice(-8);

  document.querySelectorAll("[data-growth-chart-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.growthChartMode === growthChartMode);
  });

  if (points.length < 2) {
    frame.hidden = true;
    empty.hidden = false;
    return;
  }

  const values = points.map((item) => getGrowthChartValue(item, growthChartMode));
  const maxValue = Math.max(...values, 1);
  const width = 320;
  const height = 160;
  const paddingX = 22;
  const paddingY = 18;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;
  const coordinates = values.map((value, index) => {
    const x = paddingX + (chartWidth * index) / Math.max(points.length - 1, 1);
    const y = height - paddingY - (chartHeight * value) / maxValue;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const circles = coordinates
    .map((coordinate) => {
      const [x, y] = coordinate.split(",");
      return `<circle cx="${x}" cy="${y}" r="3.8"></circle>`;
    })
    .join("");

  svg.innerHTML = `
    <line class="chart-axis" x1="${paddingX}" y1="${height - paddingY}" x2="${width - paddingX}" y2="${height - paddingY}"></line>
    <line class="chart-axis" x1="${paddingX}" y1="${paddingY}" x2="${paddingX}" y2="${height - paddingY}"></line>
    <polyline class="chart-line-shadow" points="${coordinates.join(" ")}"></polyline>
    <polyline class="chart-line" points="${coordinates.join(" ")}"></polyline>
    <g class="chart-points">${circles}</g>
  `;
  frame.hidden = false;
  empty.hidden = true;
  if (label) {
    label.textContent = getGrowthChartLabel(growthChartMode);
  }
  if (latest) {
    latest.textContent = values[values.length - 1];
  }
}

function renderAchievements() {
  const list = document.querySelector("[data-achievement-list]");
  const count = document.querySelector("[data-achievement-count]");
  if (!list) {
    return;
  }

  const unlockedSet = new Set(unlockedAchievements);
  const specialBadges = getSpecialMissionEarnedBadges();
  const unlockedCount = ACHIEVEMENTS.filter((achievement) => unlockedSet.has(achievement.id)).length + specialBadges.length;
  if (count) {
    count.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length + specialBadges.length}`;
  }

  const achievementContext = getAchievementContext();
  list.innerHTML = "";
  ACHIEVEMENT_LIBRARY_CATEGORIES.forEach((category, categoryIndex) => {
    const achievements = ACHIEVEMENTS.filter((achievement) => getAchievementLibraryCategory(achievement) === category.id);
    if (achievements.length === 0) {
      return;
    }

    const unlockedInCategory = achievements.filter((achievement) => unlockedSet.has(achievement.id)).length;
    const group = document.createElement("details");
    group.className = "achievement-category";
    group.open = categoryIndex === 0;
    group.addEventListener("toggle", () => {
      if (!group.open) {
        return;
      }
      list.querySelectorAll(".achievement-category[open]").forEach((otherGroup) => {
        if (otherGroup !== group) {
          otherGroup.open = false;
        }
      });
    });
    group.innerHTML = `
      <summary>
        <span>${escapeHtml(category.name)}</span>
        <strong>${unlockedInCategory} / ${achievements.length}</strong>
      </summary>
      <div class="achievement-category-list"></div>
    `;

    const groupList = group.querySelector(".achievement-category-list");
    achievements.forEach((achievement) => {
      const unlocked = unlockedSet.has(achievement.id);
      const progressText = getAchievementProgressText(achievement, achievementContext, unlocked);
      const conditionText = getAchievementConditionText(achievement);
      const descriptionText = getAchievementDescriptionText(achievement);
      const shouldShowProgress = progressText && progressText !== conditionText;
      const item = document.createElement("article");
      item.className = `achievement-card${unlocked ? " is-unlocked" : ""}`;
      item.innerHTML = `
        <span class="achievement-icon" aria-hidden="true">${achievement.icon}</span>
        <div>
          <span class="achievement-status">${unlocked ? "獲得済み" : "未獲得"}</span>
          <h4>${escapeHtml(getAchievementDisplayTitle(achievement))}</h4>
          <p>${escapeHtml(descriptionText)}</p>
          <small>条件：${escapeHtml(conditionText)}</small>
          ${shouldShowProgress ? `<small class="achievement-progress">${escapeHtml(progressText)}</small>` : ""}
        </div>
      `;
      groupList.append(item);
    });

    list.append(group);
  });
  if (specialBadges.length > 0) {
    const group = document.createElement("details");
    group.className = "achievement-category";
    group.innerHTML = `<summary><span>特別ミッション</span><strong>${specialBadges.length} / ${specialBadges.length}</strong></summary><div class="achievement-category-list"></div>`;
    const groupList = group.querySelector(".achievement-category-list");
    specialBadges.forEach((badge) => {
      const item = document.createElement("article");
      item.className = "achievement-card is-unlocked";
      item.innerHTML = `<span class="achievement-icon" aria-hidden="true">${escapeHtml(badge.icon || "🏅")}</span><div><span class="achievement-status">獲得済み</span><h4>${escapeHtml(badge.name)}</h4><p>${escapeHtml(badge.description || "特別ミッションを攻略した証。")}</p><small>条件：特別ミッション報酬</small></div>`;
      groupList.append(item);
    });
    list.append(group);
  }
}

function renderGrowthCollectionToggles() {
  document.querySelectorAll("[data-growth-collapsible]").forEach((section) => {
    const sectionId = section.dataset.growthCollapsible;
    const isOpen = openGrowthCollections.has(sectionId);
    const toggle = section.querySelector("[data-growth-collapsible-toggle]");
    const indicator = section.querySelector("[data-growth-collapsible-indicator]");

    section.classList.toggle("is-collapsed", !isOpen);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(isOpen));
    }
    if (indicator) {
      indicator.textContent = isOpen ? "▼" : "▶";
    }
  });
}

function renderCollectibleTitles() {
  const list = document.querySelector("[data-collectible-title-list]");
  const count = document.querySelector("[data-collectible-title-count]");
  const equippedTitle = getEquippedCollectibleTitle();
  const unlockedIds = normalizeStringList(progress.unlockedCollectibleTitleIds);
  const unlockedSet = new Set(unlockedIds);
  const titleCatalog = getCollectibleTitleCatalog();

  setText("[data-equipped-title-name]", equippedTitle ? equippedTitle.name : "称号未設定");
  setText("[data-current-collectible-title]", equippedTitle ? equippedTitle.name : "称号未獲得");
  setText("[data-current-collectible-title-desc]", equippedTitle ? equippedTitle.description : "称号を獲得すると、ここに表示されます。");
  if (count) {
    count.textContent = `${unlockedIds.filter((id) => titleCatalog.some((title) => title.id === id)).length} / ${titleCatalog.length}`;
  }
  if (!list) {
    return;
  }

  const context = getAchievementContext();
  list.innerHTML = "";
  titleCatalog.forEach((title) => {
    const unlocked = unlockedSet.has(title.id);
    const equipped = equippedTitle?.id === title.id;
    const progressText = getCollectibleTitleProgressText(title, context, unlocked);
    const item = document.createElement("article");
    item.className = `collectible-title-card${unlocked ? " is-unlocked" : ""}${equipped ? " is-equipped" : ""}`;
    item.innerHTML = `
        <span class="collectible-title-icon" aria-hidden="true">${title.icon}</span>
        <div>
        <span class="collectible-title-status">${equipped ? "現在の称号" : unlocked ? "獲得済み" : "未獲得"}</span>
        <h4>${escapeHtml(title.name)}</h4>
        <p>${escapeHtml(title.description)}</p>
        <small>${escapeHtml(title.conditionText)}</small>
        <small class="collectible-title-progress">${escapeHtml(progressText)}</small>
        ${
          unlocked
            ? `<button class="collectible-title-equip" type="button" data-equip-title="${escapeHtml(title.id)}" ${equipped ? "disabled" : ""}>${equipped ? "現在の称号" : "この称号にする"}</button>`
            : ""
        }
      </div>
    `;
    list.append(item);
  });
}

function renderAllyCollection() {
  const list = document.querySelector("[data-ally-collection-list]");
  const count = document.querySelector("[data-ally-collection-count]");
  if (!list) {
    return;
  }

  bossState = normalizeBossState(bossState);
  const alliedCount = Math.min(BOSS_DEFINITIONS.length, Math.max(0, bossState.defeatedCount || 0));
  const summerEventProgress = getSummerEventProgress();
  const summerAllyUnlocked = summerEventProgress.completed;
  const includeSummerAlly = summerAllyUnlocked || isSummerEventActive();
  const winterJoined = allyJoinedDates[WINTER_ALLY.id];
  const includeWinterAlly = winterJoined || getActiveSpecialMissions().some((mission) => mission.templateId === "winter-homework");
  const totalAllyCount = BOSS_DEFINITIONS.length + (includeSummerAlly ? 1 : 0) + (includeWinterAlly ? 1 : 0);
  if (count) {
    count.textContent = `${alliedCount + (summerAllyUnlocked ? 1 : 0) + (winterJoined ? 1 : 0)} / ${totalAllyCount}`;
  }

  list.innerHTML = "";
  const appendAllyCard = (ally, unlocked, unlockedDate = "") => {
    const profileHtml = unlocked
      ? `
        <dl class="ally-profile">
          <div><dt>得意</dt><dd>${escapeHtml(ally.specialty)}</dd></div>
          <div><dt>好き</dt><dd>${escapeHtml(ally.favorite)}</dd></div>
        </dl>
        <blockquote>${escapeHtml(ally.quote)}</blockquote>
      `
      : `<p class="ally-profile-locked">${ally.id === WINTER_ALLY.id ? "冬休みの宿題を完全攻略すると仲間になります。" : "あと少しで出会えるかも..."}</p>`;
    const item = document.createElement("article");
    item.className = `ally-card${unlocked ? " is-unlocked" : " is-locked"}`;
    item.innerHTML = `
      <div class="ally-card-image" aria-hidden="true">
        <img src="${escapeHtml(ally.image)}" alt="" loading="lazy" onload="this.hidden=false; this.parentElement.classList.remove('is-image-missing')" onerror="console.warn('仲間図鑑画像を読み込めませんでした:', this.getAttribute('src')); this.hidden=true; this.parentElement.classList.add('is-image-missing')">
        <span>${unlocked ? escapeHtml((ally.name || "?").slice(0, 1)) : "???"}</span>
      </div>
      <div class="ally-card-copy">
        ${unlocked ? `<span class="ally-card-status">なかまになった！</span>` : ""}
        <h4>${escapeHtml(unlocked ? ally.name : "？？？")}</h4>
        <p>${escapeHtml(unlocked ? ally.description : "まだ出会っていない仲間です。")}</p>
        ${profileHtml}
        ${unlocked ? `<small class="ally-joined-date">仲間になった日：${escapeHtml(formatAllyJoinedDate(unlockedDate))}</small>` : ""}
      </div>
    `;
    list.append(item);
  };

  BOSS_DEFINITIONS.forEach((ally, index) => {
    appendAllyCard(ally, index < alliedCount, allyJoinedDates[ally.id]);
  });
  if (includeSummerAlly) {
    appendAllyCard(SUMMER_EVENT_ALLY, summerAllyUnlocked, summerEventProgress.end);
  }
  if (includeWinterAlly) {
    appendAllyCard(WINTER_ALLY, Boolean(winterJoined), winterJoined);
  }
}

function renderSummerEventCard() {
  const card = document.querySelector("[data-summer-event-card]");
  if (!card) {
    return;
  }

  const eventPhase = getSummerEventPhase();
  const isVisible = eventPhase.phase === "active" || eventPhase.phase === "upcoming";
  card.hidden = !isVisible;
  if (!isVisible) {
    return;
  }

  const eventProgress = getSummerEventProgress();
  const startMonth = Number(eventProgress.start.slice(5, 7));
  const startDay = Number(eventProgress.start.slice(8, 10));
  const endMonth = Number(eventProgress.end.slice(5, 7));
  const endDay = Number(eventProgress.end.slice(8, 10));
  const progressBar = document.querySelector("[data-summer-event-bar]");
  const remainingCount = Math.max(0, eventProgress.target - eventProgress.challengeCount);

  setText("[data-summer-event-period]", `${startMonth}/${startDay}〜${endMonth}/${endDay}`);
  if (eventPhase.phase === "upcoming") {
    setText("[data-summer-event-count]", `あと${eventPhase.daysUntilStart}日`);
    setText("[data-summer-event-status]", "もうすぐ夏だけの限定クエストが始まります。");
  } else {
    setText("[data-summer-event-count]", `${eventProgress.challengeCount} / ${eventProgress.target}`);
    setText(
      "[data-summer-event-status]",
      eventProgress.completed
        ? "限定称号とひまわりフェアリーを迎える条件を達成しました！"
        : `あと${remainingCount}回で、夏の限定称号と仲間に近づきます。`,
    );
  }
  if (progressBar) {
    progressBar.style.width = eventPhase.phase === "upcoming" ? "0%" : `${eventProgress.progressPercent}%`;
  }
  card.classList.toggle("is-upcoming", eventPhase.phase === "upcoming");
  card.classList.toggle("is-complete", eventProgress.completed);
}

function renderRecentAchievements() {
  const list = document.querySelector("[data-recent-achievement-list]");
  if (!list) {
    return;
  }

  list.innerHTML = "";
  const achievementById = new Map(ACHIEVEMENTS.map((achievement) => [achievement.id, achievement]));
  const recentAchievements = [...unlockedAchievements]
    .reverse()
    .map((id) => achievementById.get(id))
    .filter(Boolean)
    .slice(0, 3);

  if (recentAchievements.length === 0) {
    const empty = document.createElement("p");
    empty.className = "recent-achievement-empty";
    empty.textContent = "まだ実績はありません";
    list.append(empty);
    return;
  }

  recentAchievements.forEach((achievement) => {
    const item = document.createElement("article");
    item.className = "recent-achievement-card";
    item.innerHTML = `
      <span class="recent-achievement-icon" aria-hidden="true">${achievement.icon}</span>
      <div>
        <h4>${escapeHtml(getAchievementDisplayTitle(achievement))}</h4>
        <p>${escapeHtml(getAchievementDescriptionText(achievement))}</p>
      </div>
      <strong>解除済み</strong>
    `;
    list.append(item);
  });
}

function render() {
  applyDailyStreakReset();
  applyAppDisplayName();
  renderCurrentAppDateTime();
  syncBgmTrack();
  const level = getLevel(progress.xp);
  const title = getTitle(level);
  progress.stats = normalizeStats(progress.stats);
  const subTitle = getSubTitle(progress.stats);
  const titleNameElement = document.querySelector("[data-title-name]");
  const titleDescElement = document.querySelector("[data-title-desc]");
  const titleChanged = currentTitleName !== "" && currentTitleName !== title.name;

  if (titleNameElement) {
    titleNameElement.textContent = title.name;
  }
  if (titleDescElement) {
    titleDescElement.textContent = title.desc;
  }
  setText("[data-sub-title-name]", subTitle.name);
  setText("[data-child-name]", getChildName());
  renderCharacterEvolutionInfo(level);
  if (titleChanged && titleNameElement) {
    const titleBlock = titleNameElement.closest(".adventurer-copy");
    titleBlock?.classList.remove("is-title-changing");
    void titleBlock?.offsetWidth;
    titleBlock?.classList.add("is-title-changing");
    window.setTimeout(() => titleBlock?.classList.remove("is-title-changing"), 760);
  }
  currentTitleName = title.name;
  setText("[data-level]", formatNumber(level));
  setText("[data-xp]", formatNumber(progress.xp));
  setText("[data-gold]", formatNumber(progress.gold));
  setText("[data-header-level]", formatNumber(level));
  setText("[data-header-gold]", formatNumber(progress.gold));
  setText("[data-streak-current]", `${formatNumber(progress.streak.current)}日`);
  setText("[data-streak-best]", `${formatNumber(progress.streak.best)}日`);
  setText("[data-login-streak]", `${formatNumber(progress.loginStreak)}日`);
  setText("[data-record-level]", formatNumber(level));
  setText("[data-record-xp]", formatNumber(progress.xp));
  setText("[data-record-gold]", formatNumber(progress.gold));
  setText("[data-record-completed]", formatNumber(progress.completedQuestIds.length));
  setText("[data-notify-url-label]", formatAdminUrlStatus(NOTIFY_URL));
  setText("[data-weekly-report-url-label]", formatAdminUrlStatus(WEEKLY_REPORT_GAS_URL));
  setCompactStatValue("[data-stat-str]", progress.stats.STR);
  setCompactStatValue("[data-stat-int]", progress.stats.INT);
  setCompactStatValue("[data-stat-end]", progress.stats.END);
  setCompactStatValue("[data-stat-dex]", progress.stats.DEX);
  document.querySelectorAll("[data-stat-card]").forEach((card) => {
    card.classList.toggle("is-strongest", card.dataset.statCard === subTitle.strongestStat);
  });

  renderGrowthRecord(level, title);
  renderAchievements();
  renderCollectibleTitles();
  renderAllyCollection();
  renderGrowthCollectionToggles();
  renderRecentAchievements();
  renderXpBar();
  renderCharacter(level);
  renderQuests();
  renderHomeDailyMission();
  renderSpecialMissionHome();
  renderSummerEventCard();
  renderBossBattle();
  applyWorldTheme();
  renderWorldMap();
  renderAppReminder();
  renderParentNote();
  renderRewardShop();
  renderModeControls();
  renderParentModeControls();
  renderDevTools();
  renderAdminAccordions();
  renderQuestCreateForm();
  renderQuestBulkEditControls();
  renderQuestManager();
  renderSpecialMissionManager();
  renderRewardManager();
  renderRewardHistory();
  renderAppSettingsForm();
  renderAudioSettingsForm();
  renderNotificationSettingsForm();
  renderLoginBonusSettingsForm();
  renderDailyClearBonusSettingsForm();
  applyFuriganaMode();
}

document.querySelector("[data-character-image]")?.addEventListener("load", (event) => {
  const image = event.currentTarget;
  const isEvolution = image.dataset.evolutionPending === "true";
  image.closest(".character-frame")?.classList.add("has-character-image");
  image.hidden = false;
  image.classList.remove("is-changing", "is-evolving", "is-fading-out");

  if (image.src !== currentCharacterSrc) {
    currentCharacterSrc = image.src;
    void image.offsetWidth;
    image.classList.add(isEvolution ? "is-evolving" : "is-changing");
  }

  delete image.dataset.evolutionPending;
});

document.querySelector("[data-character-image]")?.addEventListener("error", (event) => {
  const image = event.currentTarget;
  const candidates = JSON.parse(image.dataset.characterCandidates || "[]");
  const currentIndex = Number(image.dataset.characterCandidateIndex || 0);
  const nextIndex = currentIndex + 1;

  if (candidates[nextIndex]) {
    image.dataset.characterCandidateIndex = String(nextIndex);
    image.src = candidates[nextIndex];
    return;
  }

  image.hidden = true;
  image.closest(".character-frame")?.classList.remove("has-character-image");
});

document.querySelector("[data-evolution-modal-image]")?.addEventListener("error", (event) => {
  event.currentTarget.hidden = true;
});

document.querySelectorAll("[data-nav-icon-image]").forEach((image) => {
  image.addEventListener("load", () => {
    image.closest(".nav-icon")?.classList.add("is-image-ready");
  });

  image.addEventListener("error", () => {
    image.closest(".nav-icon")?.classList.remove("is-image-ready");
    image.hidden = true;
  });

  if (image.complete && image.naturalWidth > 0) {
    image.closest(".nav-icon")?.classList.add("is-image-ready");
  }
});

document.addEventListener("click", (event) => {
  const googleLoginButton = event.target.closest("[data-google-login]");
  if (googleLoginButton) {
    signInWithGoogle();
    return;
  }

  const googleLogoutButton = event.target.closest("[data-google-logout]");
  if (googleLogoutButton) {
    const confirmed = window.confirm("現在の冒険データを保存してログアウトしますか？");
    if (!confirmed) {
      return;
    }
    signOutFromGoogle();
    return;
  }

  const notificationCenterOpen = event.target.closest("[data-notification-center-open]");
  if (notificationCenterOpen) {
    openNotificationCenter();
    return;
  }

  const notificationCenterClose = event.target.closest("[data-notification-center-close]");
  if (notificationCenterClose) {
    closeNotificationCenter();
    return;
  }

  const notificationCenterBackdrop = event.target.closest("[data-notification-center]");
  if (notificationCenterBackdrop && event.target === notificationCenterBackdrop) {
    closeNotificationCenter();
    return;
  }

  const requestDeviceNotifications = event.target.closest("[data-request-device-notifications]");
  if (requestDeviceNotifications) {
    requestDeviceNotificationPermission();
    return;
  }

  const markNotificationsRead = event.target.closest("[data-mark-notifications-read]");
  if (markNotificationsRead) {
    markAllAppNotificationsRead();
    return;
  }

  const appNotificationButton = event.target.closest("[data-open-app-notification]");
  if (appNotificationButton) {
    const item = appNotifications.find((notification) => notification.id === appNotificationButton.dataset.openAppNotification);
    markAppNotificationRead(appNotificationButton.dataset.openAppNotification);
    closeNotificationCenter();
    if (item?.action === "approval") {
      showParentAuth();
    } else if (item?.action === "daily-quests") {
      activeQuestCategory = "daily_required";
      switchScreen("quests");
      renderQuests();
    }
    return;
  }

  const todayQuestsButton = event.target.closest("[data-open-today-quests]");
  if (todayQuestsButton) {
    activeQuestCategory = "daily_required";
    switchScreen("quests");
    renderQuests();
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  const navButton = event.target.closest("[data-nav]");
  if (navButton) {
    const selectedScreen = document.querySelector(".screen.is-active")?.dataset.screen;
    if (selectedScreen === navButton.dataset.nav) {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      return;
    }
    if (navButton.dataset.nav === "admin" && !isParentUnlocked) {
      showParentAuth();
      return;
    }
    switchScreen(navButton.dataset.nav);
    return;
  }

  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) {
    openCompleteConfirm(completeButton.dataset.complete, completeButton);
    return;
  }

  const undoCompleteButton = event.target.closest("[data-undo-complete]");
  if (undoCompleteButton) {
    undoQuestCompletion(undoCompleteButton.dataset.undoComplete);
    return;
  }

  const completeConfirmButton = event.target.closest("[data-complete-confirm-yes]");
  if (completeConfirmButton) {
    confirmCompleteQuest();
    return;
  }

  const completeCancelButton = event.target.closest("[data-complete-confirm-cancel]");
  if (completeCancelButton) {
    closeCompleteConfirm();
    return;
  }

  const completeConfirmBackdrop = event.target.closest("[data-complete-confirm]");
  if (completeConfirmBackdrop && event.target === completeConfirmBackdrop) {
    closeCompleteConfirm();
    return;
  }

  const versionNotesOpen = event.target.closest("[data-version-notes-open]");
  if (versionNotesOpen) {
    if (typeof window.openVersionNotes === "function") {
      window.openVersionNotes();
    } else {
      showVersionNotesModal({ markSeen: false });
    }
    return;
  }

  const versionNotesClose = event.target.closest("[data-version-notes-close]");
  if (versionNotesClose) {
    closeVersionNotesModal();
    return;
  }

  const versionNotesBackdrop = event.target.closest("[data-version-notes-modal]");
  if (versionNotesBackdrop && event.target === versionNotesBackdrop) {
    closeVersionNotesModal();
    return;
  }

  const specialMissionArchiveOpen = event.target.closest("[data-open-special-mission-end-summary]");
  if (specialMissionArchiveOpen) {
    showSpecialMissionEndSummary(getLatestEndedSpecialMission());
    return;
  }

  const specialMissionEndClose = event.target.closest("[data-special-mission-end-close]");
  if (specialMissionEndClose) {
    closeSpecialMissionEndSummary();
    return;
  }

  const specialMissionReportNav = event.target.closest("[data-special-mission-report-nav]");
  if (specialMissionReportNav) {
    navigateSpecialMissionReport(specialMissionReportNav.dataset.specialMissionReportNav);
    return;
  }

  const duplicateSpecialMissionReportButton = event.target.closest("[data-duplicate-special-mission-from-report]");
  if (duplicateSpecialMissionReportButton) {
    duplicateSpecialMissionFromReport(duplicateSpecialMissionReportButton.dataset.missionId);
    return;
  }

  const printSpecialMissionReportButton = event.target.closest("[data-print-special-mission-report]");
  if (printSpecialMissionReportButton) {
    printSpecialMissionReport();
    return;
  }

  const specialMissionEndBackdrop = event.target.closest("[data-special-mission-end-modal]");
  if (specialMissionEndBackdrop && event.target === specialMissionEndBackdrop) {
    closeSpecialMissionEndSummary();
    return;
  }

  const cloudMigrationChoice = event.target.closest("[data-cloud-migration-choice]");
  if (cloudMigrationChoice) {
    resolveCloudMigrationChoice(cloudMigrationChoice.dataset.cloudMigrationChoice || "later");
    return;
  }

  const worldAreaUnlockClose = event.target.closest("[data-world-area-unlock-close]");
  if (worldAreaUnlockClose) {
    closeWorldAreaUnlockModal();
    return;
  }

  const worldMapToggle = event.target.closest("[data-world-map-toggle]");
  if (worldMapToggle) {
    isWorldMapOpen = !isWorldMapOpen;
    renderWorldMap();
    return;
  }

  const specialMissionOverviewToggle = event.target.closest("[data-special-mission-overview-toggle]");
  if (specialMissionOverviewToggle) {
    isSpecialMissionOverviewOpen = !isSpecialMissionOverviewOpen;
    renderSpecialMissionHome();
    return;
  }

  const specialMissionHistoryToggle = event.target.closest("[data-special-mission-history-toggle]");
  if (specialMissionHistoryToggle) {
    isSpecialMissionHistoryOpen = !isSpecialMissionHistoryOpen;
    renderSpecialMissionHome();
    return;
  }

  const specialMissionChapterToggle = event.target.closest("[data-special-mission-chapter-toggle]");
  if (specialMissionChapterToggle) {
    const chapterId = specialMissionChapterToggle.dataset.specialMissionChapterToggle;
    if (openSpecialMissionChapterIds.has(chapterId)) {
      openSpecialMissionChapterIds.delete(chapterId);
    } else {
      openSpecialMissionChapterIds.add(chapterId);
    }
    renderSpecialMissionHome();
    return;
  }

  const focusSpecialMissionQuestButton = event.target.closest("[data-focus-special-mission-quest]");
  if (focusSpecialMissionQuestButton) {
    focusSpecialMissionRecommendedQuest(focusSpecialMissionQuestButton.dataset.focusSpecialMissionQuest);
    return;
  }

  const summerQuestButton = event.target.closest("[data-open-summer-quests]");
  if (summerQuestButton) {
    openSummerEventQuests();
    return;
  }

  const allyJoinedClose = event.target.closest("[data-ally-joined-close]");
  if (allyJoinedClose) {
    closeAllyJoinedModal();
    return;
  }

  const allyJoinedBackdrop = event.target.closest("[data-ally-joined-modal]");
  if (allyJoinedBackdrop && event.target === allyJoinedBackdrop) {
    closeAllyJoinedModal();
    return;
  }

  const chapter2UnlockClose = event.target.closest("[data-chapter2-unlock-close]");
  if (chapter2UnlockClose) {
    closeChapter2UnlockModal();
    return;
  }

  const chapter2UnlockBackdrop = event.target.closest("[data-chapter2-unlock-modal]");
  if (chapter2UnlockBackdrop && event.target === chapter2UnlockBackdrop) {
    closeChapter2UnlockModal();
    return;
  }

  const levelUpModalClose = event.target.closest("[data-level-up-modal-close]");
  if (levelUpModalClose) {
    closeLevelUpModal();
    return;
  }

  const levelUpModalBackdrop = event.target.closest("[data-level-up-modal]");
  if (levelUpModalBackdrop && event.target === levelUpModalBackdrop) {
    closeLevelUpModal();
    return;
  }

  const devLevelButton = event.target.closest("[data-dev-level-up]");
  if (devLevelButton && isTestMode) {
    devLevelUp();
    return;
  }

  const questBulkUndoButton = event.target.closest("[data-quest-bulk-undo]");
  if (questBulkUndoButton) {
    undoQuestBulkEdit();
    return;
  }

  const parentModeExitButton = event.target.closest("[data-parent-mode-exit]");
  if (parentModeExitButton) {
    exitParentMode();
    return;
  }

  const parentNoteClearButton = event.target.closest("[data-parent-note-clear]");
  if (parentNoteClearButton) {
    clearParentNote();
    return;
  }

  const onboardingSkipButton = event.target.closest("[data-onboarding-skip]");
  if (onboardingSkipButton) {
    completeOnboarding();
    return;
  }

  const onboardingNextButton = event.target.closest("[data-onboarding-next]");
  if (onboardingNextButton) {
    nextOnboardingSlide();
    return;
  }

  const onboardingPrevButton = event.target.closest("[data-onboarding-prev]");
  if (onboardingPrevButton) {
    previousOnboardingSlide();
    return;
  }

  const openGuildButton = event.target.closest("[data-open-guild]");
  if (openGuildButton) {
    if (!isParentUnlocked) {
      showParentAuth();
      return;
    }
    switchScreen("admin");
    return;
  }

  const backupDownloadButton = event.target.closest("[data-backup-download]");
  if (backupDownloadButton) {
    downloadBackup();
    return;
  }

  const cloudSaveButton = event.target.closest("[data-cloud-save-now]");
  if (cloudSaveButton) {
    saveLocalDataToCloudManual();
    return;
  }

  const cloudLoadButton = event.target.closest("[data-cloud-load-now]");
  if (cloudLoadButton) {
    loadCloudDataManual();
    return;
  }

  const backupImportButton = event.target.closest("[data-backup-import]");
  if (backupImportButton) {
    if (!isParentUnlocked) {
      showParentAuth();
      return;
    }
    const backupFileInput = document.querySelector("[data-backup-file]");
    if (backupFileInput) {
      backupFileInput.value = "";
      backupFileInput.click();
    }
    return;
  }

  const resetExecuteButton = event.target.closest("[data-admin-reset-execute]");
  if (resetExecuteButton) {
    resetSelectedData();
    return;
  }

  const weeklyReportSendButton = event.target.closest("[data-weekly-report-send]");
  if (weeklyReportSendButton) {
    if (!isParentMode) {
      setWeeklyReportSendMessage("親モード中のみ送信できます", true);
      return;
    }
    weeklyReportSendButton.disabled = true;
    setWeeklyReportSendMessage("送信しています...");
    sendWeeklyReport({ manual: true }).finally(() => {
      weeklyReportSendButton.disabled = false;
    });
    return;
  }

  const adminSectionToggle = event.target.closest("[data-admin-section-toggle]");
  if (adminSectionToggle) {
    toggleAdminSection(adminSectionToggle.dataset.adminSectionToggle);
    return;
  }

  const specialApprovalToggle = event.target.closest("[data-special-approval-toggle]");
  if (specialApprovalToggle) {
    isSpecialApprovalQueueOpen = !isSpecialApprovalQueueOpen;
    renderSpecialMissionApprovalSummary();
    return;
  }

  const growthChartModeButton = event.target.closest("[data-growth-chart-mode]");
  if (growthChartModeButton) {
    growthChartMode = growthChartModeButton.dataset.growthChartMode || "xp";
    renderGrowthChart();
    return;
  }

  const growthCollapsibleToggle = event.target.closest("[data-growth-collapsible-toggle]");
  if (growthCollapsibleToggle) {
    const sectionId = growthCollapsibleToggle.dataset.growthCollapsibleToggle;
    if (openGrowthCollections.has(sectionId)) {
      openGrowthCollections.delete(sectionId);
    } else {
      openGrowthCollections.add(sectionId);
    }
    renderGrowthCollectionToggles();
    return;
  }

  const equipTitleButton = event.target.closest("[data-equip-title]");
  if (equipTitleButton) {
    equipCollectibleTitle(equipTitleButton.dataset.equipTitle);
    return;
  }

  const questCategoryButton = event.target.closest("[data-quest-category-tab]");
  if (questCategoryButton) {
    switchQuestCategory(questCategoryButton.dataset.questCategoryTab);
    return;
  }

  const toggleQuestCreateButton = event.target.closest("[data-toggle-quest-create]");
  if (toggleQuestCreateButton) {
    if (!isParentUnlocked) {
      showParentAuth();
      return;
    }
    isQuestCreateOpen = !isQuestCreateOpen;
    renderQuestCreateForm();
    return;
  }

  const editQuestButton = event.target.closest("[data-edit-quest]");
  if (editQuestButton) {
    if (!isParentUnlocked) {
      showParentAuth();
      return;
    }
    editingQuestId = editQuestButton.dataset.editQuest;
    renderQuestManager();
    return;
  }

  const cancelEditButton = event.target.closest("[data-cancel-edit-quest]");
  if (cancelEditButton) {
    editingQuestId = null;
    renderQuestManager();
    return;
  }

  const deleteQuestButton = event.target.closest("[data-delete-quest]");
  if (deleteQuestButton) {
    deleteManagedQuest(deleteQuestButton.dataset.deleteQuest);
    return;
  }

  const createSpecialMissionTemplateButton = event.target.closest("[data-create-special-mission-template]");
  if (createSpecialMissionTemplateButton) {
    createSpecialMissionFromTemplateAction(createSpecialMissionTemplateButton.dataset.createSpecialMissionTemplate);
    return;
  }

  const createBlankSpecialMissionButton = event.target.closest("[data-create-special-mission-blank]");
  if (createBlankSpecialMissionButton) {
    createBlankSpecialMissionAction();
    return;
  }

  const editSpecialMissionButton = event.target.closest("[data-edit-special-mission]");
  if (editSpecialMissionButton) {
    if (!isParentUnlocked) {
      showParentAuth();
      return;
    }
    editingSpecialMissionId = editSpecialMissionButton.dataset.editSpecialMission;
    renderSpecialMissionManager();
    return;
  }

  const cancelEditSpecialMissionButton = event.target.closest("[data-cancel-edit-special-mission]");
  if (cancelEditSpecialMissionButton) {
    editingSpecialMissionId = null;
    renderSpecialMissionManager();
    return;
  }

  const specialMissionStatusButton = event.target.closest("[data-special-mission-status]");
  if (specialMissionStatusButton) {
    updateSpecialMissionStatus(specialMissionStatusButton.dataset.specialMissionStatus, specialMissionStatusButton.dataset.status);
    return;
  }

  const duplicateSpecialMissionButton = event.target.closest("[data-duplicate-special-mission]");
  if (duplicateSpecialMissionButton) {
    duplicateSpecialMission(duplicateSpecialMissionButton.dataset.duplicateSpecialMission);
    return;
  }

  const deleteSpecialMissionButton = event.target.closest("[data-delete-special-mission]");
  if (deleteSpecialMissionButton) {
    deleteSpecialMission(deleteSpecialMissionButton.dataset.deleteSpecialMission);
    return;
  }

  const approveSpecialMissionQuestButton = event.target.closest("[data-approve-special-mission-quest]");
  if (approveSpecialMissionQuestButton) {
    approveSpecialMissionQuest(
      approveSpecialMissionQuestButton.dataset.approveSpecialMissionQuest,
      approveSpecialMissionQuestButton.dataset.specialQuestId,
    );
    return;
  }

  const rejectSpecialMissionQuestButton = event.target.closest("[data-reject-special-mission-quest]");
  if (rejectSpecialMissionQuestButton) {
    rejectSpecialMissionQuest(
      rejectSpecialMissionQuestButton.dataset.rejectSpecialMissionQuest,
      rejectSpecialMissionQuestButton.dataset.specialQuestId,
    );
    return;
  }

  const completeSpecialMissionQuestButton = event.target.closest("[data-complete-special-mission-quest]");
  if (completeSpecialMissionQuestButton) {
    completeSpecialMissionQuest(
      completeSpecialMissionQuestButton.dataset.completeSpecialMissionQuest,
      completeSpecialMissionQuestButton.dataset.specialQuestId,
    );
    return;
  }

  if (event.target.closest("[data-clear-reward-goal]")) {
    setRewardGoal("");
    return;
  }
  if (event.target.closest("[data-home-reward-goal]")) {
    switchScreen("rewards");
    const goalItem = [...document.querySelectorAll("[data-reward-shop-item]")].find((item) => item.dataset.rewardShopItem === progress.rewardGoalId);
    goalItem?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    return;
  }

  const exchangeRewardButton = event.target.closest("[data-exchange-reward]");
  if (exchangeRewardButton) {
    exchangeReward(exchangeRewardButton.dataset.exchangeReward);
    return;
  }

  const specialRewardTicketButton = event.target.closest("[data-use-special-reward-ticket]");
  if (specialRewardTicketButton) {
    useSpecialMissionRewardTicket(specialRewardTicketButton.dataset.useSpecialRewardTicket);
    return;
  }

  const editRewardButton = event.target.closest("[data-edit-reward]");
  if (editRewardButton) {
    if (!isParentUnlocked) {
      showParentAuth();
      return;
    }
    editingRewardId = editRewardButton.dataset.editReward;
    renderRewardManager();
    return;
  }

  const cancelEditRewardButton = event.target.closest("[data-cancel-edit-reward]");
  if (cancelEditRewardButton) {
    editingRewardId = null;
    renderRewardManager();
    return;
  }

  const deleteRewardButton = event.target.closest("[data-delete-reward]");
  if (deleteRewardButton) {
    deleteReward(deleteRewardButton.dataset.deleteReward);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.querySelector("[data-notification-center]")?.hidden) {
    closeNotificationCenter();
    return;
  }
  const adminSectionToggle = event.target.closest?.("[data-admin-section-toggle]");
  if (!adminSectionToggle || (event.key !== "Enter" && event.key !== " ")) {
    return;
  }
  event.preventDefault();
  toggleAdminSection(adminSectionToggle.dataset.adminSectionToggle);
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-special-mission-page-count]")) {
    updateSpecialMissionBatchRewardPreview(event.target);
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches("[data-reward-goal]") && event.target.checked) {
    setRewardGoal(event.target.value);
    return;
  }
  if (event.target.matches('[data-notification-settings-form] [name="dailyReminderEnabled"]')) {
    const form = event.target.closest("[data-notification-settings-form]");
    if (form?.elements.dailyReminderTime) {
      form.elements.dailyReminderTime.disabled = !event.target.checked;
    }
    return;
  }
  if (event.target.matches('[name="frequency"]')) {
    updateWeekdayPicker(event.target.closest("form"));
    return;
  }

  if (event.target.matches('[data-quest-bulk-edit-form] [name="field"]')) {
    updateQuestBulkEditValueInputs(event.target.closest("form"));
    return;
  }

  if (event.target.matches("[data-audio-settings-form] input")) {
    const form = event.target.closest("[data-audio-settings-form]");
    if (!form) {
      return;
    }
    audioSettings = normalizeAudioSettings({
      bgmEnabled: form.elements.bgmEnabled.checked,
      sfxEnabled: form.elements.sfxEnabled.checked,
      volume: form.elements.volume.value,
    });
    applyAudioSettings();
    renderAudioSettingsForm();
  }

  if (event.target.matches("[data-backup-file]")) {
    handleBackupFileChange(event);
  }
});

document.querySelector("[data-screen='quests']")?.addEventListener(
  "touchstart",
  (event) => {
    const touch = event.touches[0];
    if (!touch) {
      return;
    }
    questSwipeStartX = touch.clientX;
    questSwipeStartY = touch.clientY;
  },
  { passive: true },
);

document.querySelector("[data-screen='quests']")?.addEventListener(
  "touchend",
  (event) => {
    const touch = event.changedTouches[0];
    if (!touch || !questSwipeStartX) {
      return;
    }

    const deltaX = touch.clientX - questSwipeStartX;
    const deltaY = touch.clientY - questSwipeStartY;
    questSwipeStartX = 0;
    questSwipeStartY = 0;

    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) {
      return;
    }

    switchQuestCategoryByDirection(deltaX < 0 ? 1 : -1);
  },
  { passive: true },
);

document.querySelector("[data-parent-auth-form]")?.addEventListener("submit", handleParentAuthSubmit);
document.querySelector("[data-initial-setup-form]")?.addEventListener("submit", handleInitialSetupSubmit);
document.querySelector("[data-pin-change-form]")?.addEventListener("submit", handlePinChangeSubmit);
document.querySelector("[data-app-settings-form]")?.addEventListener("submit", handleAppSettingsSubmit);
document.querySelector("[data-audio-settings-form]")?.addEventListener("submit", handleAudioSettingsSubmit);
document.querySelector("[data-notification-settings-form]")?.addEventListener("submit", handleNotificationSettingsSubmit);
document.querySelector("[data-login-bonus-settings-form]")?.addEventListener("submit", handleLoginBonusSettingsSubmit);
document.querySelector("[data-daily-clear-bonus-settings-form]")?.addEventListener("submit", handleDailyClearBonusSettingsSubmit);
document.querySelector("[data-quest-create-form]")?.addEventListener("submit", handleQuestCreateSubmit);
document.querySelector("[data-quest-bulk-edit-form]")?.addEventListener("submit", handleQuestBulkEditSubmit);
document.querySelector("[data-reward-create-form]")?.addEventListener("submit", handleRewardCreateSubmit);
document.querySelector("[data-parent-note-form]")?.addEventListener("submit", handleParentNoteSubmit);
document.querySelector("[data-special-mission-reflection-form]")?.addEventListener("submit", handleSpecialMissionReflectionSubmit);
window.addEventListener("afterprint", finishSpecialMissionReportPrint);
document.addEventListener("submit", handleQuestEditSubmit);
document.addEventListener("submit", handleSpecialMissionEditSubmit);
document.addEventListener("submit", handleSpecialMissionQuestReportSubmit);
document.addEventListener("submit", handleRewardEditSubmit);
document.addEventListener("visibilitychange", handleAudioLifecycleChange);
window.addEventListener("pagehide", pauseBgmForInactiveApp);
window.addEventListener("beforeunload", pauseBgmForInactiveApp);

function startApp() {
  if (appStarted) {
    render();
    return;
  }
  appStarted = true;

  if (!progress.visitedScreens.includes("home")) {
    progress = {
      ...progress,
      visitedScreens: [...progress.visitedScreens, "home"],
    };
    saveProgress();
  }
  const loginBonusResult = applyLoginBonus();
  render();
  syncPendingApprovalNotifications();
  const startupParams = new URLSearchParams(window.location.search);
  if (startupParams.has("notifications")) {
    window.setTimeout(openNotificationCenter, 500);
    window.history.replaceState({}, "", `${window.location.pathname}${window.location.hash}`);
  }
  if (startupParams.has("daily-quests")) {
    window.setTimeout(() => {
      activeQuestCategory = "daily_required";
      switchScreen("quests");
      renderQuests();
    }, 500);
    window.history.replaceState({}, "", `${window.location.pathname}${window.location.hash}`);
  }
  window.setInterval(tickAppDateTime, 30000);
  showBackupRestoreMessageIfNeeded();
  initializeBgm();
  const isSetupVisible = showInitialSetupIfNeeded();
  const isOnboardingVisible = !isSetupVisible && showOnboardingIfNeeded();
  if (!isSetupVisible && !isOnboardingVisible) {
    checkDailyQuestReminder();
    window.setTimeout(showAppReminderToast, loginBonusResult.granted ? 2100 : 450);
    window.setTimeout(showVersionNotesIfNeeded, loginBonusResult.granted ? 2600 : 750);
    pendingSpecialMissionSettlements.forEach((settlement, index) => {
      const message = getSpecialMissionSettlementMessage(settlement);
      if (message) {
        window.setTimeout(() => showToast(message), (loginBonusResult.granted ? 3200 : 1500) + index * 350);
      }
    });
    pendingSpecialMissionSettlements = [];
  }
  if (loginBonusResult.granted && !isSetupVisible && !isOnboardingVisible) {
    showLoginBonusToast(loginBonusResult);
  }
  syncCharacterStageState(getLevel(progress.xp));
  sendWeeklyReport();
  const startupAchievements = checkAchievements({ showToast: false });
  if (startupAchievements.length > 0) {
    if (!isSetupVisible) {
      window.setTimeout(() => showAchievementToast(startupAchievements), loginBonusResult.granted ? 2200 : 350);
    }
  }
}

const appHeaderElement = document.querySelector(".app-header");
if (appHeaderElement && "ResizeObserver" in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--app-header-height", `${Math.ceil(appHeaderElement.getBoundingClientRect().height)}px`);
  }).observe(appHeaderElement);
}

registerServiceWorker();
initializeFirebaseAuthGate();
