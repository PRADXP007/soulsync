export type IntentType = 'deep' | 'playful' | 'open';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string;
  intent: IntentType;
  createdAt: string;
}

export interface Question {
  id: string;
  category: string;
  mode: IntentType | 'intimacy';
  text: string;
  subtitle?: string;
  depthLevel: number; // 1 to 5
}

export interface RoomPlayer {
  id: string;
  name: string;
  avatarUrl: string;
  intent: IntentType;
  isHost: boolean;
  ready: boolean;
}

export type RoomStatus = 'waiting' | 'active' | 'completed';

export interface RoomState {
  id: string;
  code: string; // 6 chars, e.g., SYNC88
  hostId: string;
  guestId?: string;
  players: RoomPlayer[];
  gameMode: IntentType | 'intimacy';
  currentQuestionIndex: number;
  totalQuestions: number;
  status: RoomStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PlayerAnswer {
  id: string;
  roomId: string;
  questionId: string;
  userId: string;
  userName: string;
  content: string;
  roundNumber: number;
  createdAt: string;
}

export interface RoundResult {
  id: string;
  roomId: string;
  questionId: string;
  roundNumber: number;
  similarityScore: number; // 0 - 100
  keyAlignment: string;
  growthArea: string;
  aiExplanation: string;
  answers: {
    hostAnswer: string;
    guestAnswer: string;
    hostName: string;
    guestName: string;
  };
  createdAt: string;
}

export interface GameSession {
  id: string;
  roomId: string;
  title: string;
  partnerName: string;
  durationMinutes: number;
  compatibilityScore: number;
  peakQuestion: string;
  relationshipSummary: string;
  roundResults: RoundResult[];
  unlockedAchievements: string[];
  createdAt: string;
}

export interface Achievement {
  id: string;
  key: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}
