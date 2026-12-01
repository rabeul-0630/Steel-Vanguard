/**
 * @file modes/index.ts
 * @description Barrel export and factory for Phase 77-2 Modular Game Mode Controllers.
 */

import type { SurvivalDifficulty } from '../config/SceneConfig';
import {
  ActiveModeKey,
  BaseGameMode,
  GameModeContext,
} from './BaseGameMode';
import { TdmMode } from './TdmMode';
import { DominationMode } from './DominationMode';
import { SurvivalMode } from './SurvivalMode';
import { BossBattleMode } from './BossBattleMode';

export * from './BaseGameMode';
export { TdmMode, TDM_TARGET_SCORE } from './TdmMode';
export { DominationMode } from './DominationMode';
export { SurvivalMode } from './SurvivalMode';
export { BossBattleMode } from './BossBattleMode';

export function createGameModeController(
  modeKey: ActiveModeKey,
  ctx: GameModeContext,
  survivalDifficulty: SurvivalDifficulty = 'normal'
): BaseGameMode {
  switch (modeKey) {
    case 'domination':
      return new DominationMode(ctx);
    case 'boss':
      return new BossBattleMode(ctx, survivalDifficulty);
    case 'survival':
      return new SurvivalMode(ctx, survivalDifficulty);
    case 'tdm':
    default:
      return new TdmMode(ctx);
  }
}
