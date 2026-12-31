// One physical gesture scrolls content OR turns a page, never both.
export function handleWheel(event, area, gesture, turn) {
  if (
    !area ||
    event.ctrlKey ||
    !event.deltaY ||
    Math.abs(event.deltaX) > Math.abs(event.deltaY)
  )
    return;
  const now = performance.now();
  if (gesture.last === undefined || now - gesture.last >= 450) {
    gesture.distance = 0;
    gesture.consumed = false;
  }
  gesture.last = now;
  const dir = Math.sign(event.deltaY);
  const delta =
    event.deltaY *
    (event.deltaMode === 1
      ? 16
      : event.deltaMode === 2
        ? area.clientHeight
        : 1);
  const panes = [
    area,
    ...area.querySelectorAll(
      ".chapter,.leftPage,.rightPage,.lines:not(.measure),.articleEnd,.running",
    ),
  ];
  const canScroll = (el) => {
    const room = el.scrollHeight - el.clientHeight;
    if (
      room < 2 ||
      !["auto", "scroll"].includes(getComputedStyle(el).overflowY)
    )
      return false;
    return dir > 0 ? el.scrollTop < room - 1 : el.scrollTop > 1;
  };
  // Keep native scrolling under the pointer. If the other page is longer,
  // allow scrolling it even while hovering over the spine or the margins.
  const available = panes.filter(canScroll);
  if (available.length) {
    gesture.consumed = true;
    if (!available.some((p) => p.contains(event.target)))
      available[0].scrollTop += delta;
    return;
  }
  if (gesture.consumed) return;
  gesture.distance += delta;
  if (Math.abs(gesture.distance) >= 36) {
    gesture.consumed = true;
    turn(dir);
  }
}
