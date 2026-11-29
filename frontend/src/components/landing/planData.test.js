import { PLANS, planFeatures, priceText } from "./planData";

test("shows the same prices as the portal", () => {
  expect(PLANS.map((plan) => priceText(plan, "monthly").amount)).toEqual(["NPR 0", "To be announced", "To be announced", "Custom"]);
  expect(priceText(PLANS[1], "yearly").per).toBe("billed yearly");
});

test("higher plans list only what they add", () => {
  expect(planFeatures(0).items).toEqual(["Attendance", "Finance", "Stock management"]);
  expect(planFeatures(2).lead).toBe("Everything in Basic, plus:");
  expect(planFeatures(2).items).toContain("Data export");
  expect(planFeatures(3).items).not.toContain("Data export");
});
