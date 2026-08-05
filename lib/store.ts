import { RoomState, RoomPlayer, PlayerAnswer, RoundResult, GameSession, IntentType } from './types';
import { getQuestionsByMode } from './data/questions';
import { analyzeAnswers } from './ai/semantic-similarity';

class SoulSyncStore {
  private rooms: Map<string, RoomState> = new Map();
  private answers: Map<string, PlayerAnswer[]> = new Map();
  private roundResults: Map<string, RoundResult[]> = new Map();
  private listeners: Map<string, Set<(room: RoomState) => void>> = new Map();

  constructor() {
    this.hydrateFromLocalStorage();
  }

  private hydrateFromLocalStorage() {
    if (typeof window === 'undefined') return;
    try {
      const storedRooms = localStorage.getItem('soulsync_rooms_data');
      if (storedRooms) {
        const parsed: RoomState[] = JSON.parse(storedRooms);
        parsed.forEach(r => this.rooms.set(r.code.toUpperCase(), r));
      }
      const storedResults = localStorage.getItem('soulsync_results_data');
      if (storedResults) {
        const parsed: { roomId: string; results: RoundResult[] }[] = JSON.parse(storedResults);
        parsed.forEach(item => this.roundResults.set(item.roomId, item.results));
      }
    } catch (e) {
      console.error('Failed to hydrate store from localStorage:', e);
    }
  }

  private saveToLocalStorage() {
    if (typeof window === 'undefined') return;
    try {
      const roomList = Array.from(this.rooms.values());
      localStorage.setItem('soulsync_rooms_data', JSON.stringify(roomList));

      const resultList = Array.from(this.roundResults.entries()).map(([roomId, results]) => ({
        roomId,
        results,
      }));
      localStorage.setItem('soulsync_results_data', JSON.stringify(resultList));
    } catch (e) {
      console.error('Failed to save store to localStorage:', e);
    }
  }

  public getSavedUserProfile(): { name: string; avatarUrl: string; email: string; intent: IntentType } | null {
    if (typeof window === 'undefined') return null;
    try {
      const stored = localStorage.getItem('soulsync_profile');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return null;
  }

  public createRoom(hostName?: string, hostAvatar?: string, intent: IntentType = 'deep'): RoomState {
    const saved = this.getSavedUserProfile();
    const finalHostName = hostName || saved?.name || 'New Traveler';
    const finalHostAvatar = hostAvatar || saved?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250';

    const code = this.generateRoomCode();
    const hostId = `user-${Date.now()}`;

    const newRoom: RoomState = {
      id: `room-${Date.now()}`,
      code,
      hostId,
      players: [
        {
          id: hostId,
          name: finalHostName,
          avatarUrl: finalHostAvatar,
          intent,
          isHost: true,
          ready: true,
        },
      ],
      gameMode: intent,
      currentQuestionIndex: 0,
      totalQuestions: 10,
      status: 'waiting',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.rooms.set(code.toUpperCase(), newRoom);
    this.answers.set(newRoom.id, []);
    this.roundResults.set(newRoom.id, []);
    this.saveToLocalStorage();
    return newRoom;
  }

  public joinRoom(code: string, guestName?: string, guestAvatar?: string, intent: IntentType = 'deep'): RoomState | null {
    const cleanCode = code.toUpperCase().trim();
    let room = this.rooms.get(cleanCode);

    const saved = this.getSavedUserProfile();
    const finalGuestName = guestName || saved?.name || 'Partner';
    const finalGuestAvatar = guestAvatar || saved?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250';
    
    if (!room) {
      room = {
        id: `room-${cleanCode.toLowerCase()}`,
        code: cleanCode,
        hostId: 'user-host',
        guestId: `guest-${Date.now()}`,
        players: [
          {
            id: 'user-host',
            name: 'Host Player',
            avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
            intent: 'deep',
            isHost: true,
            ready: true,
          },
          {
            id: `guest-${Date.now()}`,
            name: finalGuestName,
            avatarUrl: finalGuestAvatar,
            intent,
            isHost: false,
            ready: true,
          },
        ],
        gameMode: intent,
        currentQuestionIndex: 0,
        totalQuestions: 10,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      this.rooms.set(cleanCode, room);
    } else {
      let guest = room.players.find(p => !p.isHost);
      if (!guest) {
        const guestId = `guest-${Date.now()}`;
        guest = {
          id: guestId,
          name: finalGuestName,
          avatarUrl: finalGuestAvatar,
          intent,
          isHost: false,
          ready: true,
        };
        room.players.push(guest);
        room.guestId = guestId;
      }
      if (room.players.length >= 2 && room.status === 'waiting') {
        room.status = 'active';
      }
    }

    room.updatedAt = new Date().toISOString();
    this.saveToLocalStorage();
    this.notifyListeners(cleanCode, room);
    return room;
  }

  public getRoom(code: string): RoomState | null {
    const cleanCode = code.toUpperCase().trim();
    if (!this.rooms.has(cleanCode)) {
      this.hydrateFromLocalStorage();
    }
    return this.rooms.get(cleanCode) || null;
  }

  public updateGameMode(code: string, mode: IntentType | 'intimacy'): RoomState | null {
    const room = this.getRoom(code);
    if (!room) return null;
    room.gameMode = mode;
    room.updatedAt = new Date().toISOString();
    this.saveToLocalStorage();
    this.notifyListeners(code, room);
    return room;
  }

  public async submitAnswer(
    code: string,
    userId: string,
    userName: string,
    content: string
  ): Promise<{ room: RoomState; result?: RoundResult }> {
    let room = this.getRoom(code);
    if (!room) {
      const saved = this.getSavedUserProfile();
      room = this.createRoom(saved?.name || 'Player 1', saved?.avatarUrl);
      this.joinRoom(room.code, 'Player 2', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250');
    }

    const roomAnswers = this.answers.get(room.id) || [];
    const questions = getQuestionsByMode(room.gameMode);
    const currentQ = questions[room.currentQuestionIndex % questions.length];

    const existingIdx = roomAnswers.findIndex(
      a => a.questionId === currentQ.id && a.userId === userId && a.roundNumber === room.currentQuestionIndex + 1
    );

    const newAnswer: PlayerAnswer = {
      id: `ans-${Date.now()}`,
      roomId: room.id,
      questionId: currentQ.id,
      userId,
      userName,
      content,
      roundNumber: room.currentQuestionIndex + 1,
      createdAt: new Date().toISOString(),
    };

    if (existingIdx >= 0) {
      roomAnswers[existingIdx] = newAnswer;
    } else {
      roomAnswers.push(newAnswer);
    }
    this.answers.set(room.id, roomAnswers);

    const roundAnswers = roomAnswers.filter(
      a => a.questionId === currentQ.id && a.roundNumber === room.currentQuestionIndex + 1
    );

    let result: RoundResult | undefined;

    if (roundAnswers.length >= 2 || (room.players.length === 1 && roundAnswers.length === 1)) {
      const hostAns = roundAnswers.find(a => a.userId === room.hostId)?.content || roundAnswers[0].content;
      const guestAns = roundAnswers.find(a => a.userId !== room.hostId)?.content || roundAnswers[roundAnswers.length - 1].content;

      const hostName = room.players[0]?.name || 'Player 1';
      const guestName = room.players[1]?.name || 'Player 2';

      const aiRes = await analyzeAnswers(currentQ, hostAns, guestAns, hostName, guestName);

      result = {
        id: `res-${Date.now()}`,
        roomId: room.id,
        questionId: currentQ.id,
        roundNumber: room.currentQuestionIndex + 1,
        similarityScore: aiRes.similarityScore,
        keyAlignment: aiRes.keyAlignment,
        growthArea: aiRes.growthArea,
        aiExplanation: aiRes.aiExplanation,
        answers: {
          hostAnswer: hostAns,
          guestAnswer: guestAns,
          hostName,
          guestName,
        },
        createdAt: new Date().toISOString(),
      };

      const roomResults = this.roundResults.get(room.id) || [];
      roomResults.push(result);
      this.roundResults.set(room.id, roomResults);
    }

    room.updatedAt = new Date().toISOString();
    this.saveToLocalStorage();
    this.notifyListeners(code, room);

    return { room, result };
  }

  public getRoundResult(code: string, roundNumber: number): RoundResult | null {
    const room = this.getRoom(code);
    if (!room) return null;
    const roomResults = this.roundResults.get(room.id) || [];
    return roomResults.find(r => r.roundNumber === roundNumber) || roomResults[roomResults.length - 1] || null;
  }

  public advanceRound(code: string): RoomState | null {
    const room = this.getRoom(code);
    if (!room) return null;

    if (room.currentQuestionIndex + 1 >= room.totalQuestions) {
      room.status = 'completed';
    } else {
      room.currentQuestionIndex += 1;
    }

    room.updatedAt = new Date().toISOString();
    this.saveToLocalStorage();
    this.notifyListeners(code, room);
    return room;
  }

  public subscribeRoom(code: string, listener: (room: RoomState) => void): () => void {
    const cleanCode = code.toUpperCase().trim();
    if (!this.listeners.has(cleanCode)) {
      this.listeners.set(cleanCode, new Set());
    }
    this.listeners.get(cleanCode)!.add(listener);

    const room = this.getRoom(cleanCode);
    if (room) listener(room);

    return () => {
      this.listeners.get(cleanCode)?.delete(listener);
    };
  }

  private notifyListeners(code: string, room: RoomState) {
    const set = this.listeners.get(code.toUpperCase().trim());
    if (set) {
      set.forEach(cb => cb(room));
    }
  }

  private generateRoomCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'SYNC';
    for (let i = 0; i < 2; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }
}

export const store = new SoulSyncStore();
