// An example test, so you can see what one looks like.
// It doesn't test the station site. You'll write real tests for that in tickets 03-05,
// and you can delete this file whenever you like.

import { describe, it, expect } from "vitest";

// A tiny function to test. (In your real tests, you'll import your own functions
// from files like ../js/search.js instead of writing them in the test file.)
function shout(text) {
  return text.trim().toLowerCase() + "!";
}

// describe() groups related tests together under a name.
describe("shout", () => {
  // it() is one test. The name should read like a sentence: "it makes text upper case".
  it("makes text lower case and adds an exclamation mark", () => {
    // 1. Arrange: get some input ready
    const input = "BYE";

    // 2. Act: run the code you're testing
    const result = shout(input);
    console.log(result); // This will show up in the test output if you run `npm test`
    // 3. Assert: check you got the answer you expected
    expect(result).toBe("bye!");
  });

  it("ignores spaces around the text", () => {
    expect(shout("  HI  ")).toBe("hi!");
  });
});

// Run all tests with:  npm test
// To see a test fail, change "HELLO!" above to something else and run it again.
