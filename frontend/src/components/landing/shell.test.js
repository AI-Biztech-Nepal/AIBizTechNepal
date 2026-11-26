import { answer, TOPICS } from "./shell";

const topicOf = (question) => TOPICS.find((topic) => topic === answer(question))?.id;

test("every suggested question gets its own answer", () => {
  TOPICS.forEach((topic) => expect(topicOf(topic.ask)).toBe(topic.id));
});

test.each([
  ["do you have an attendance service?", "attendance"],
  ["attendence system", "attendance"],
  ["How much does a website cost?", "contact"],
  ["can you make me a website", "services"],
  ["what do you do", "services"],
  ["where is your office", "about"],
  ["show me some projects", "work"],
])("understands %p", (question, id) => {
  expect(topicOf(question)).toBe(id);
});

test("greets, ignores empty input, and admits when it does not understand", () => {
  expect(answer("  Namaste! ").reply[0]).toMatch(/Namaste/);
  expect(answer("   ")).toBeNull();
  const lost = answer("purple elephants");
  expect(lost.reply[0]).toMatch(/did not understand/);
  expect(lost.action.target).toBe("contact");
});
