/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Suspect {
  id: string;
  name: string;
  title: string;
  motivation: string;
  opportunity: string;
  statement: string;
  avatarUrl?: string;
  avatarSeed: string; // for generating consistent abstract vector designs
}

export interface StatementRow {
  name: string;
  timeframe1: string; // 20:00 - 21:45
  timeframe2: string; // 21:45 - 22:00
  timeframe3: string; // 22:00 - 22:35
  confirmations: string;
}

export interface RfidLog {
  chip: string;
  time: string;
  door: string;
  note: string;
  isUnregistered?: boolean;
}

export interface TimelineEvent {
  timeframe: string;
  event: string;
}

export interface ChipRegistration {
  chip: string;
  owner: string;
  note: string;
}

export interface VoteData {
  suspectId: string;
  evidenceId: string;
  explanation: string;
  timestamp?: number;
}

export enum GamePhase {
  LANDING = 'landing',
  BRIEFING = 'briefing',
  INVESTIGATION = 'investigation',
  VOTE = 'vote',
  REVEAL = 'reveal',
  DEBRIEF = 'debrief'
}

export interface RevealStep {
  step: number;
  title: string;
  description: string;
  evidenceHighlight: string;
  detailedExplanation: string;
  targetFocus?: string; // used to highlight specific chart/log in the UI
}

export interface DebriefCard {
  id: string;
  name: string;
  title: string;
  suspiciousWhy: string;
  exoneratedBy: string;
  dataLesson: string;
  isBankTrap?: boolean;
}
