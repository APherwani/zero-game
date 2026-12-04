export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';

export interface Card {
  suit: Suit;
  rank: Rank;
  id: string; // e.g. "hearts-A"
}

export interface Player {
  id: string;
  name: string;
  connected: boolean;
  isBot: boolean;
  hand: Card[];
  bid: number | null;
  tricksWon: number;
}

export type GamePhase = 'lobby' | 'bidding' | 'playing' | 'tricksEntry' | 'roundEnd' | 'gameOver';

export type GameMode = 'digital' | 'inPerson';

// How a made bid is scored. 'classic': 10 + bid. 'baazigar': 10 + bid × BAAZIGAR_MULTIPLIER,
// which rewards bidding (and making) more tricks instead of playing it safe at 0.
export type ScoringMode = 'classic' | 'baazigar';

export interface TrickCard {
  card: Card;
  playerId: string;
}

export interface RoundScore {
  playerId: string;
  playerName: string;
  isBot: boolean;
  bid: number;
  tricksWon: number;
  roundScore: number;
  totalScore: number;
}

export interface CompletedTrick {
  cards: TrickCard[];
  winnerId: string;
}

export interface Spectator {
  id: string;
  name: string;
  connected: boolean;
}

export interface GameState {
  roomId: string;
  mode: GameMode;
  scoringMode: ScoringMode;
  players: Player[];
  spectators: Spectator[];
  phase: GamePhase;
  dealerIndex: number;
  currentTurnIndex: number;
  roundNumber: number;
  totalRounds: number;
  cardsPerRound: number;
  trumpCard: Card | null;
  trumpSuit: Suit | null;
  currentTrick: TrickCard[];
  trickWinner: string | null; // playerId of trick winner (set briefly after trick completes)
  trickNumber: number;
  leadPlayerIndex: number;
  scores: Record<string, number>; // playerId -> cumulative score
  roundScores: RoundScore[];
  completedTricks: CompletedTrick[];
  roundSequence: number[];
  hostId: string;
  submittedTricks: Record<string, number>; // in-person mode: playerId -> tricks won (this round)
}

export interface ClientPlayer {
  id: string;
  name: string;
  connected: boolean;
  isBot: boolean;
  cardCount: number;
  bid: number | null;
  tricksWon: number;
  isDealer: boolean;
  isCurrentTurn: boolean;
}

export interface VoiceTrack {
  playerId: string;
  sessionId: string;
  trackName: string;
}

export interface ClientGameState {
  roomId: string;
  mode: GameMode;
  scoringMode: ScoringMode;
  playerId: string;
  isSpectator: boolean;
  players: ClientPlayer[];
  spectators: Spectator[];
  phase: GamePhase;
  hand: Card[];
  dealerIndex: number;
  currentTurnIndex: number;
  roundNumber: number;
  totalRounds: number;
  cardsPerRound: number;
  trumpCard: Card | null;
  trumpSuit: Suit | null;
  currentTrick: TrickCard[];
  trickWinner: string | null;
  trickNumber: number;
  leadPlayerIndex: number;
  scores: Record<string, number>;
  roundScores: RoundScore[];
  completedTricks: CompletedTrick[];
  hostId: string;
  myIndex: number;
  voiceTracks: VoiceTrack[];
  submittedTricks: Record<string, number>;
}

// WebSocket message types are defined in ws-protocol.ts
