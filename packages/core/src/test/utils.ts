import { vi } from 'vitest';

export const handleSubmit = vi.fn((e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  return Object.fromEntries(formData as any);
});

/** Give virtualizers a scrollable viewport in jsdom, which has no layout. */
export function mockViewportSize(selector: string, width: number, height: number) {
  const clientWidth = Object.getOwnPropertyDescriptor(Element.prototype, 'clientWidth')!.get!;
  const clientHeight = Object.getOwnPropertyDescriptor(Element.prototype, 'clientHeight')!.get!;
  const widthSpy = vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(function (this: Element) {
    return this.matches(selector)
      ? width
      : clientWidth.call(this);
  });
  const heightSpy = vi.spyOn(Element.prototype, 'clientHeight', 'get').mockImplementation(function (this: Element) {
    return this.matches(selector)
      ? height
      : clientHeight.call(this);
  });

  return () => {
    widthSpy.mockRestore();
    heightSpy.mockRestore();
  };
}
