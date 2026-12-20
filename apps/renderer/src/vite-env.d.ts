// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/// <reference types="vite/client" />
import type { KandelaDesktopBridge } from '@kandeladesk/shared-types';

declare global {
  interface Window {
    kandelaDesktop?: KandelaDesktopBridge;
  }
}

export {};
