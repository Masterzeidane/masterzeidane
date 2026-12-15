// Effect 5: the stack strip scrolls sideways forever. Plain CSS, no JavaScript,
// so this stays a server component (no "use client").
//
// The list is written twice in a row. The track moves from 0 to -50% of its
// own width, which is exactly one copy. At that moment the second copy sits
// where the first one started, so the jump back to 0 can't be seen.
// See .marquee-track in globals.css.

export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee">
      <ul className="marquee-track">
        {items.map((item) => (
          <li key={item} className="marquee-item">
            {item}
          </li>
        ))}
        {/* The copy is hidden from screen readers so they read the list once. */}
        {items.map((item) => (
          <li key={`${item}-copy`} className="marquee-item" aria-hidden="true">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
