import { useMemo, useState } from "react";

const clubs = {
  driver: [
    { id: "d1", name: "TaylorMade Qi10 Max", price: 599 },
    { id: "d2", name: "Ping G430 Max", price: 549 },
    { id: "d3", name: "Titleist TSR3", price: 599 }
  ],
  irons: [
    { id: "i1", name: "Callaway Paradym Ai Smoke", price: 999 },
    { id: "i2", name: "Ping G430 Irons", price: 949 },
    { id: "i3", name: "Titleist T150", price: 1399 }
  ],
  putter: [
    { id: "p1", name: "Odyssey AI-One", price: 299 },
    { id: "p2", name: "Scotty Cameron Newport 2", price: 449 },
    { id: "p3", name: "TaylorMade Spider", price: 349 }
  ]
};

export default function App() {
  const [picks, setPicks] = useState({
    driver: "d1",
    irons: "i1",
    putter: "p1"
  });

  const selected = {
    driver: clubs.driver.find(c => c.id === picks.driver),
    irons: clubs.irons.find(c => c.id === picks.irons),
    putter: clubs.putter.find(c => c.id === picks.putter)
  };

  const total = useMemo(() => {
    return Object.values(selected).reduce((sum, c) => sum + c.price, 0);
  }, [selected]);

  return (
    <div style={{ fontFamily: "Arial", padding: 30, maxWidth: 900, margin: "auto" }}>
      <h1>🏌️ BagForge</h1>
      <p>Build your golf bag</p>

      <h2>Total: ${total}</h2>

      {Object.keys(clubs).map(category => (
        <div key={category} style={{ marginTop: 30 }}>
          <h3>{category.toUpperCase()}</h3>

          {clubs[category].map(club => (
            <button
              key={club.id}
              onClick={() => setPicks(prev => ({ ...prev, [category]: club.id }))}
              style={{
                display: "block",
                margin: "8px 0",
                padding: "10px",
                width: "100%",
                textAlign: "left",
                background: picks[category] === club.id ? "#ddd" : "#fff",
                border: "1px solid #ccc",
                cursor: "pointer"
              }}
            >
              {club.name} — ${club.price}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}