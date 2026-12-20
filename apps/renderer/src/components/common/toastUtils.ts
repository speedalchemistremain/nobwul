// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface ToastItem {
  id: string;
  dedupeKey: string;
  severity: 'info' | 'warn' | 'error';
  title: string;
  detail: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss: () => void;
  autoDismissMs?: number;
}

const MAX_VISIBLE_TOASTS = 3;

export function deduplicateToasts(items: readonly ToastItem[]): ToastItem[] {
  const map = new Map<string, ToastItem>();
  for (const item of items) {
    if (map.has(item.dedupeKey)) {
      map.delete(item.dedupeKey);
    }
    map.set(item.dedupeKey, item);
  }
  return Array.from(map.values()).slice(-MAX_VISIBLE_TOASTS);
}
