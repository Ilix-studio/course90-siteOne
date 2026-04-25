export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function fmtTime(d: Date): string {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
