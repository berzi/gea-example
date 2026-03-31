/**
 * Adds a CSS animation class to the specified element, removing it after the
 * animation ends. Optionally, executes a callback function once the animation
 * has completed.
 *
 * @param {T} element - The HTML element to which the animation class will be applied.
 * @param {string} className - The name of the CSS class that defines the animation.
 * @param {(element: T) => void} [onAfterAnimation] - An optional callback function
 * that is executed after the animation ends, receiving the element as an argument.
 * @return {void}
 */
export function addAnimationClass<T extends HTMLElement>(element: T, className: string, onAfterAnimation?: (element: T) => void): void {
  element.classList.remove(className);

  // Trigger reflow to ensure class removal takes effect.
  void element.offsetWidth;

  element.classList.add(className);
  element.addEventListener("animationend", () => {
    element.classList.remove(className);
    onAfterAnimation?.(element);
  }, {once: true});
}
