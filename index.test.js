let Queue = require("./index");

let queue;
beforeEach(() => {
  queue = new Queue();
  queue.enqueue(10);
  queue.enqueue(9);
  queue.enqueue(7);
});

test('should "dequeue" items in a fifo (first in first out) order', () => {
  expect(queue.dequeue()).toBe(10);
  expect(queue.dequeue()).toBe(9);
});

test("should be able to determine if any values contained in queue are even", () => {
  expect(queue.hasEvenNumbers()).toBe(true);
});
