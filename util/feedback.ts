// Shared between the feedback API (pages/api/feedback.ts) and the Feedback component.

export type Comment = {
  id: string;
  name: string;
  message: string;
  createdAt: string;
};

export const MAX_NAME_LENGTH = 60;
export const MAX_MESSAGE_LENGTH = 2000;
