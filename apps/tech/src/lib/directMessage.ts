import type { ChannelId } from '@/data/directMessages';

export const DM_OPEN_EVENT = 'dm:open';

// opens the chat window from anywhere on the page, optionally on one platform
export function openDirectMessage(channel?: ChannelId): void {
  window.dispatchEvent(new CustomEvent(DM_OPEN_EVENT, { detail: channel }));
}
