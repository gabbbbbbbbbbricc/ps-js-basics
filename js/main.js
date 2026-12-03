import { mirrorConsole } from "./console-mirror.js";
import { runBeginner } from "./beginner.js";
import { runArrayTests } from "./arrays.js";
import { initFormValidation } from "./form-validation.js";

// Run each block with its own output panel.
function runInto(outputId, fn) {
  const original = { log: console.log, error: console.error };
  mirrorConsole(document.getElementById(outputId));
  const result = fn();
  Object.assign(console, original);
  return result;
}

runInto("beginner-output", runBeginner);
const { passed, total } = runInto("arrays-output", runArrayTests);
document.getElementById("array-score").textContent = `${passed}/${total} tests passed`;

initFormValidation();
