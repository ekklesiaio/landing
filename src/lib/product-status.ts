/**
 * Whether the "update what's pending" report step is in production (spec decision 11).
 * While it isn't, section 4 (Lo que viene) lists it as Próximamente for leaders and section 2
 * (Para líderes) leaves `leaders.pending` out. Once it ships, set this to true: section 2
 * shows it as built and section 4 drops its block. Then take the stage 4 screenshots with it.
 */
export const pendingStepShipped = false;
