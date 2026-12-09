import type { Ref, VNode } from 'vue';
import { KEY_CODES } from '@vinicunca/perkakas';
import { shallowRef, watch } from 'vue';
import { resolveElement } from '@/shared/resolveElement';

export function isSegmentNavigationKey(key: string) {
  return key === KEY_CODES.ARROW_RIGHT || key === KEY_CODES.ARROW_LEFT;
}

export function isNumberString(value: string) {
  // eslint-disable-next-line sonarjs/prefer-single-boolean-return
  if (Number.isNaN(Number.parseInt(value))) {
    return false;
  }
  return true;
}

export function isAcceptableSegmentKey(key: string) {
  const acceptableSegmentKeys = [
    KEY_CODES.ENTER,
    KEY_CODES.ARROW_UP,
    KEY_CODES.ARROW_DOWN,
    KEY_CODES.ARROW_LEFT,
    KEY_CODES.ARROW_RIGHT,
    KEY_CODES.BACKSPACE,
    ' ',
    'a',
    'A',
    'p',
    'P',
  ];
  if (acceptableSegmentKeys.includes(key)) {
    return true;
  }
  if (isNumberString(key)) {
    return true;
  }
  return false;
}

export function getSegmentElements(parentElement: HTMLElement | undefined): Array<HTMLElement> {
  return Array.from(parentElement?.querySelectorAll<HTMLElement>('[data-akar-date-field-segment]') ?? []).filter((item) => item.getAttribute('data-akar-date-field-segment') !== 'literal');
}

export function getTimeFieldSegmentElements(parentElement: HTMLElement | undefined): Array<HTMLElement> {
  return Array.from(parentElement?.querySelectorAll<HTMLElement>('[data-akar-time-field-segment]') ?? []).filter((item) => item.getAttribute('data-akar-time-field-segment') !== 'literal');
}

/** Keep the focusable segments in DOM order after the root or locale changes. */
export function useFieldSegmentElements(locale: Ref<string>, getSegments: (element: HTMLElement | undefined) => Array<HTMLElement>) {
  const parentElement = shallowRef<HTMLElement>();
  const segmentElements = shallowRef(new Set<HTMLElement>());

  function collect() {
    segmentElements.value = new Set(getSegments(parentElement.value));
  }

  // A Primitive can keep its component instance while rendering a new element.
  function syncRoot(vnode: VNode) {
    const element = resolveElement(vnode.component?.proxy);
    if (element === parentElement.value) {
      return;
    }
    parentElement.value = element;
    // The segments are in the document by now. Collecting them here, not a flush later, lets a
    // parent's `onMounted` already move focus into the field.
    collect();
  }

  // A new locale reorders the segments, which are only in place once the field has rendered again.
  watch(locale, collect, { flush: 'post' });

  return { syncRoot, parentElement, segmentElements };
}
