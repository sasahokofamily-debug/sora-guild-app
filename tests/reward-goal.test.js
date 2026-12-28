const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");

const source = readFileSync(require.resolve("../app.js"), "utf8");
function loadFunction(name, context) {
  const start = source.search(new RegExp(`(?:async )?function ${name}\\(`));
  assert.notEqual(start, -1);
  const tail = source.slice(start);
  const next = tail.slice(1).search(/\n(?:async )?function /);
  vm.runInContext(next < 0 ? tail : tail.slice(0, next + 1), context);
}

function setup(overrides = {}) {
  const storage = new Map();
  const context = vm.createContext({
    STORAGE_KEY: "progress", REWARDS_KEY: "rewards",
    localStorage: { setItem(key, value) { storage.set(key, value); } },
    progress: { gold: 90, xp: 200, rewardGoalId: "snack", completedQuestIds: ["homework"] },
    rewards: [{ id: "snack", name: "おやつ", cost: 100 }, { id: "game", name: "ゲーム15分", cost: 30 }],
    rewardHistory: [], editingRewardId: null, isParentUnlocked: true,
    document: { querySelectorAll: () => [] },
    window: { confirm: () => true },
    renderRewardShop() {}, render() {}, showToast() {}, playSound() {},
    saveRewardHistory() {}, showRewardExchangeToast() {}, checkAchievements() {},
    notifyRewardExchange: async () => true,
    ...overrides,
  });
  ["getRewardGoalSummary", "saveProgress", "saveRewards", "setRewardGoal", "exchangeReward", "deleteReward"].forEach((name) => loadFunction(name, context));
  return { context, storage };
}

test("remaining gold follows the current balance and never becomes negative", () => {
  const { context: c } = setup();
  assert.equal(c.getRewardGoalSummary("snack", c.rewards, 90).remainingGold, 10);
  assert.equal(c.getRewardGoalSummary("snack", c.rewards, 120).remainingGold, 0);
  assert.equal(c.getRewardGoalSummary("snack", c.rewards, 120).savedGold, 100);
  assert.equal(c.getRewardGoalSummary("snack", c.rewards, 100).canExchange, true);
});

test("old progress, deleted rewards and invalid costs have no active goal", () => {
  const { context: c } = setup();
  assert.equal(c.getRewardGoalSummary(undefined, c.rewards, 90), null);
  assert.equal(c.getRewardGoalSummary("deleted", c.rewards, 90), null);
  assert.equal(c.getRewardGoalSummary("snack", [{ id: "snack", cost: NaN }], 90), null);
  assert.equal(c.getRewardGoalSummary("snack", c.rewards, NaN).remainingGold, 100);
});

test("editing a reward cost changes the goal without a stored cost snapshot", () => {
  const { context: c } = setup();
  c.rewards[0].cost = 150;
  assert.equal(c.getRewardGoalSummary("snack", c.rewards, 90).remainingGold, 60);
});

test("choosing and clearing a goal persists it without changing gold or progress", () => {
  const { context: c, storage } = setup();
  c.setRewardGoal("game");
  const saved = JSON.parse(storage.get("progress"));
  assert.equal(saved.rewardGoalId, "game");
  assert.equal(saved.gold, 90);
  assert.equal(saved.xp, 200);
  assert.deepEqual(saved.completedQuestIds, ["homework"]);
  c.setRewardGoal("");
  assert.equal(JSON.parse(storage.get("progress")).rewardGoalId, "");
});

test("invalid goal ids are ignored and storage failures restore the previous goal", () => {
  const { context: c, storage } = setup();
  c.setRewardGoal("unknown");
  assert.equal(storage.size, 0);
  c.localStorage.setItem = () => { throw new Error("quota"); };
  c.setRewardGoal("game");
  assert.equal(c.progress.rewardGoalId, "snack");
  assert.equal(c.progress.gold, 90);
});

test("a successful target exchange clears the goal and deducts the price once", () => {
  const { context: c, storage } = setup();
  c.progress.gold = 100;
  c.exchangeReward("snack");
  assert.equal(c.progress.rewardGoalId, "");
  assert.equal(c.progress.gold, 0);
  assert.equal(c.rewardHistory.length, 1);
  assert.equal(JSON.parse(storage.get("progress")).rewardGoalId, "");
  c.exchangeReward("snack");
  assert.equal(c.rewardHistory.length, 1);
});

test("canceled or unaffordable exchanges preserve the goal and balance", () => {
  const { context: c } = setup();
  c.exchangeReward("snack");
  assert.equal(c.progress.gold, 90);
  assert.equal(c.progress.rewardGoalId, "snack");
  c.progress.gold = 100;
  c.window.confirm = () => false;
  c.exchangeReward("snack");
  assert.equal(c.progress.gold, 100);
  assert.equal(c.progress.rewardGoalId, "snack");
  assert.equal(c.rewardHistory.length, 0);
});

test("exchanging another reward keeps the goal and updates the remaining amount", () => {
  const { context: c } = setup();
  c.exchangeReward("game");
  assert.equal(c.progress.rewardGoalId, "snack");
  assert.equal(c.getRewardGoalSummary(c.progress.rewardGoalId, c.rewards, c.progress.gold).remainingGold, 40);
});

test("deleting the selected reward clears its goal without changing gold", () => {
  const { context: c, storage } = setup();
  c.deleteReward("snack");
  assert.equal(c.progress.rewardGoalId, "");
  assert.equal(c.progress.gold, 90);
  assert.equal(c.rewards.length, 1);
  assert.equal(JSON.parse(storage.get("progress")).rewardGoalId, "");
});
