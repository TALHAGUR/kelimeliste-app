/**
 * Tasarımdaki tekrar eden çizim parçaları için SVG path üreticileri.
 * (Ağaçları ve bulutları elle 20 satır path yazmak yerine konum + boyutla üretiyoruz.)
 */

const f = (n: number) => n.toFixed(1);

/** Katmanlı çam ağacı. x: gövde ortası, baseY: gövde dibi, h: toplam yükseklik. */
export function pinePath(x: number, baseY: number, h: number): string {
  const top = baseY - h;
  const trunk = Math.max(h * 0.02, 0.5);
  let d = `M${f(x - trunk)} ${f(baseY)}V${f(top)}H${f(x + trunk)}V${f(baseY)}Z`;
  for (let i = 0; i < 6; i++) {
    const t = top + i * h * 0.13;
    const hw = h * (0.05 + i * 0.036);
    const th = h * 0.16;
    d +=
      `M${f(x)} ${f(t)}` +
      `C${f(x + hw * 0.3)} ${f(t + th * 0.56)} ${f(x + hw * 0.6)} ${f(t + th * 0.8)} ${f(x + hw)} ${f(t + th)}` +
      `Q${f(x)} ${f(t + th * 0.75)} ${f(x - hw)} ${f(t + th)}` +
      `C${f(x - hw * 0.6)} ${f(t + th * 0.8)} ${f(x - hw * 0.3)} ${f(t + th * 0.56)} ${f(x)} ${f(t)}Z`;
  }
  return d;
}

/** Düz tabanlı bulut. (x, y): sol alt köşe, k: ölçek (1 ≈ 29px genişlik). */
export function cloudPath(x: number, y: number, k: number): string {
  return (
    `M${f(x)} ${f(y)}h${f(29 * k)}` +
    `a${f(4 * k)} ${f(4 * k)} 0 0 0 ${f(-3 * k)} ${f(-7 * k)}` +
    `a${f(7 * k)} ${f(7 * k)} 0 0 0 ${f(-13 * k)} ${f(-3 * k)}` +
    `a${f(5.5 * k)} ${f(5.5 * k)} 0 0 0 ${f(-9.5 * k)} ${f(3.5 * k)}` +
    `a${f(3.5 * k)} ${f(3.5 * k)} 0 0 0 ${f(-3.5 * k)} ${f(6.5 * k)}z`
  );
}

/** Dalgalı bayrak. (x, y): direğin tepesi, k: ölçek (1 ≈ 23x15). */
export function flagPath(x: number, y: number, k: number): string {
  return (
    `M${f(x + k)} ${f(y)}` +
    `C${f(x + 9 * k)} ${f(y - 4 * k)} ${f(x + 14 * k)} ${f(y + 4 * k)} ${f(x + 24 * k)} ${f(y)}` +
    `V${f(y + 15 * k)}` +
    `C${f(x + 14 * k)} ${f(y + 19 * k)} ${f(x + 9 * k)} ${f(y + 11 * k)} ${f(x + k)} ${f(y + 15 * k)}Z`
  );
}

/** Tohumlu sahte-rastgele sayı üreteci: yıldız / konfeti konumları her çizimde aynı kalsın. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Bir metinden 0..n-1 arası sabit bir sayı (kelimeye göre ikon seçmek için). */
export function hashIndex(text: string, n: number): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = (h * 31 + text.charCodeAt(i)) >>> 0;
  }
  return h % n;
}
