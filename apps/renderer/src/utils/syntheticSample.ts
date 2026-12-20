// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const SYNTHETIC_SAMPLE_NOTICE = 'Synthetic, not real prices';

export function isSyntheticSymbolLabel(
  symbol: string | null | undefined,
  opts?: { isSynthetic?: boolean; displayName?: string | null },
): boolean {
  if (opts?.isSynthetic) return true;
  const disp = opts?.displayName?.toLowerCase() ?? '';
  if (disp.includes('synthetic, not real prices') || disp.includes('synthetic sample')) {
    return true;
  }
  const sym = (symbol ?? '').trim().toUpperCase();
  return sym.startsWith('SAMPLE_');
}
