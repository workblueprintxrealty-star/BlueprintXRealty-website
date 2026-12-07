/**
 * Renders a price string, drawing the ₹ sign in the sans font: the serif's
 * own ₹ is thin and reads as broken at small sizes.
 */
export default function Money({ children }: { children: string }) {
  const parts = children.split("₹");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && <span className="rupee">₹</span>}
          {part}
        </span>
      ))}
    </>
  );
}
