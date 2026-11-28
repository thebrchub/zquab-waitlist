// src/utils/analytics.ts

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      eventName: string,
      params: Record<string, string>,
    ) => void;
  }
}

export const trackChatClick = (buttonLocation: string) => {
  // We check if window and gtag exist to prevent crashes if ad-blockers block analytics
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'start_chat_click', {
      event_category: 'Engagement',
      event_label: buttonLocation, // This will tell you if they clicked the Hero button or the Footer button
    });
  }
};