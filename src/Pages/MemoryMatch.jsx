import { useState } from "react";

const EMOJIS = ["😺", "🦄", "😀", "🐶", "🚀", "🎉", "🌟", "🍎"];

function createCards() {
  const deck = [...EMOJIS, ...EMOJIS];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck.map((emoji, index) => ({ id: index, emoji }));
}

function MemoryMatch() {
  const [cards, setCards] = useState(createCards);
  const [picked, setPicked] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  function handleClick(card) {
    if (picked.length === 2 || picked.includes(card.id) || matched.includes(card.emoji)) return;

    const next = [...picked, card.id];
    setPicked(next);
    if (next.length < 2) return;

    setMoves(moves + 1);
    const first = cards.find(c => c.id === next[0]);

    if (first.emoji !== card.emoji) {
      setTimeout(() => setPicked([]), 800);
      return;
    }

    setMatched([...matched, card.emoji]);
    setPicked([]);

    if (matched.length + 1 === EMOJIS.length) {
      const best = Number(localStorage.getItem("memoryBest")) || Infinity;
      if (moves + 1 < best) localStorage.setItem("memoryBest", moves + 1);
    }
  }

  function restart() {
    setCards(createCards());
    setPicked([]);
    setMatched([]);
    setMoves(0);
  }

  return (
    <div>
      <h2>Memory Match</h2>
      <p>Moves: {moves} | Pairs: {matched.length}/{EMOJIS.length}</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 100px)", gap: "18px", justifyContent: "center" }}>
        {cards.map(card => {
          const done = matched.includes(card.emoji);
          const open = done || picked.includes(card.id);
          return (
            <button
              key={card.id}
              onClick={() => handleClick(card)}
              style={{ height: "125px", fontSize: "40px", cursor: "pointer", border: "none",
                       background: done ? "#2e7d32" : "#808080" }}
            >
              {open ? card.emoji : "❓"}
            </button>
          );
        })}
      </div>

      {matched.length === EMOJIS.length && <h3> Congratulations! You won in {moves} moves!</h3>}
      <p><button onClick={restart} disabled={picked.length === 2}>Restart</button></p>
    </div>
  );
}

export default MemoryMatch;