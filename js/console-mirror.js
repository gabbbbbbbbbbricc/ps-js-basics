// Mirrors console.log / console.error into a <pre> on the page,
// so results can be seen without opening DevTools.
export function mirrorConsole(outputEl) {
  const format = (v) =>
    typeof v === "string" ? v : JSON.stringify(v, null, 0) ?? String(v);

  for (const level of ["log", "error"]) {
    const original = console[level].bind(console);
    console[level] = (...args) => {
      original(...args);
      const line = document.createElement("div");
      line.className = level;
      line.textContent = args.map(format).join(" ");
      outputEl.append(line);
    };
  }
}

export function section(title) {
  console.log(`\n=== ${title} ===`);
}
