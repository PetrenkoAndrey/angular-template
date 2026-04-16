import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import type { DemoCounterState } from '@app/core/types/types';

const initialState: DemoCounterState = { count: 0 };

/** Example local Signal Store — scoped to {@link HomePage} via `providers`. */
export const DemoCounterStore = signalStore(
  withState(initialState),
  withMethods((store) => ({
    increment(): void {
      patchState(store, (state) => ({ count: state.count + 1 }));
    },
    decrement(): void {
      patchState(store, (state) => ({ count: state.count - 1 }));
    },
    reset(): void {
      patchState(store, { count: 0 });
    },
  })),
);
