import { createAkarContext } from '@/shared';

/**
 * Provided by `FieldControl` to what it renders. A Akar control rendered through it
 * (`<FieldControl as-child>`) leaves the Field wiring to the `FieldControl`.
 */
export const [injectFieldControlContext, provideFieldControlContext]
  = createAkarContext<true>('FieldControl');
