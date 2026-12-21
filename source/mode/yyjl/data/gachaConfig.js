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
export const INITIAL_GACHA_DIAMONDS = 2000;

// 抽到已拥有武将时返还的晶钻比例（默认 0.5 = 返还 50% 单抽，即 80 钻）
export const DUPLICATE_REFUND_RATE = 0.5;

// 每周永夜限免武将数量
export const WEEKLY_FREE_COUNT = 5;
