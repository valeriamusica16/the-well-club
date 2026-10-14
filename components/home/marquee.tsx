const WORDS = ["Alta en proteína", "Gluten free", "Sugar free", "Funcional", "Made to make you feel good", "Eat well. Know well"];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {WORDS.map((word) => (
        <li key={word} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-2xl font-extrabold tracking-[-0.03em] uppercase sm:text-3xl">{word}</span>
          <span className="font-display text-2xl font-extrabold text-muted-foreground sm:text-3xl" aria-hidden="true">
            _
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <div className="theme-ink overflow-hidden border-y border-border py-4">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
