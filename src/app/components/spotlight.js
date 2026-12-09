/** Luz que sigue al puntero (.glow) e inclinación leve (.tilt) */
export function spotlight(event) {
  const { currentTarget: node, clientX, clientY } = event;
  const rect = node.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  node.style.setProperty("--x", `${x}px`);
  node.style.setProperty("--y", `${y}px`);
  node.style.setProperty("--rx", `${((0.5 - y / rect.height) * 6).toFixed(2)}deg`);
  node.style.setProperty("--ry", `${((x / rect.width - 0.5) * 6).toFixed(2)}deg`);
}
