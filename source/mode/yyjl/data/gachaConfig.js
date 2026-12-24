/**
 * 《永夜将临》抽卡模式 · 钻石与奖励数值配置
 * 直接修改下方数字即可调整，保存后重进模式立即生效。
 */

// 单抽消耗晶钻（五连抽自动 = SINGLE_PULL_COST × 5）
export const SINGLE_PULL_COST = 160;

// 每幕通关奖励抽数（自动按 抽数 × SINGLE_PULL_COST 换算为晶钻）
export const ACT_CLEAR_REWARD_PULLS = {
	1: 2, // 通关第一幕：3 抽（320 钻）
	2: 3, // 通关第二幕：4 抽（480 钻）
	3: 5, // 通关第三幕：5 抽（800 钻）
};

// 新建 / 重置抽卡档案时初始赠送的晶钻数量
export const INITIAL_GACHA_DIAMONDS = 8000;

// 抽到已拥有武将时返还的晶钻比例（默认 0.5 = 返还 50% 单抽，即 80 钻）
export const DUPLICATE_REFUND_RATE = 0.5;

// 每周永夜限免武将数量
export const WEEKLY_FREE_COUNT = 10;

// 武将首通 / 高进阶阶梯赏金（单将每档终身限领 1 次，抽数自动按 pulls × SINGLE_PULL_COST 换算晶钻）
export const CHARACTER_BOUNTY_TIERS = [
	{ id: 'clear', minAsc: 0, label: '首通赏金', stars: 1, pulls: 2 },
	{ id: 'a5', minAsc: 5, label: '进阶赏金 I', stars: 2, pulls: 2 },
	{ id: 'a10', minAsc: 10, label: '进阶赏金 II', stars: 3, pulls: 3 },
	{ id: 'a20', minAsc: 20, label: '永夜冠冕', stars: 4, pulls: 5 },
];

// 每日 / 每周星穹试炼首通晶钻奖励（每周期限领 1 次）
export const DAILY_TRIAL_REWARD_DIAMONDS = 450;
export const WEEKLY_TRIAL_REWARD_DIAMONDS = 800;

// UP 定轨保底与克制概率提升（参考原神低基础掉率思路，避免轻易毕业）
export const UP_PITY_THRESHOLD = 50; // 每 50 抽必出 1 名 UP 未拥有武将（指定未拥有 UP 武将时仅出该武将重置）
export const UP_PACK_BONUS_RATE = 0.006; // UP 包每抽额外提升 0.6% 命中率
export const UP_CHAR_BONUS_RATE = 0.001; // 指定 UP 武将每抽额外提升 0.1% 直出率
export const UP_PITY_CHAR_CHANCE = 1; // 触发 50 抽 UP 保底时命中指定未拥有 UP 武将的概率（1 = 100% 必出）

// 常规底池最低武将数量保护（不足时自动补入永夜四包，防借本体关包变相狙击）
export const MIN_GACHA_POOL_SIZE = 30;

// 重复武将副产物：永夜星屑（用于自选兑换当前有效卡池任意未拥有武将）
export const STARDUST_PER_DUPLICATE = 1; // 每次抽到重复武将额外获得星屑数
export const STARDUST_EXCHANGE_COST = 100; // 自选兑换 1 名未拥有武将消耗的星屑数
