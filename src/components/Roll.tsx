/**
 * A link's text, which rolls up when the link is hovered as an identical copy takes its
 * place. Goes inside an <a>, and is styled by .roll in index.css.
 */
export default function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
    </span>
  )
}
