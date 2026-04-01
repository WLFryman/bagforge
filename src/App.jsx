import { useMemo, useState } from "react";

const clubs = {
  driver: [
    {
      id: "d1",
      name: "Callaway Elyte Triple Diamond",
      price: 649.99,
      subtitle: "Elite all-around driver with standout accuracy and distance.",
      summary:
        "A premium option for golfers who want speed without giving up control. Strong fit for players who want a modern low-spin head that still stays playable.",
      tags: ["accurate", "distance", "all-around"],
      img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "d2",
      name: "COBRA DS-Adapt Max K",
      price: 549.0,
      subtitle: "Forgiving distance option, especially strong for higher speed players.",
      summary:
        "A confidence-building driver if you want strong ball speed and a more forgiving profile. Good pick when you want power but still need some help on misses.",
      tags: ["forgiving", "distance", "high speed"],
      img: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "d3",
      name: "PING G440 LST",
      price: 599.99,
      subtitle: "Low-spin players profile with strong total performance.",
      summary:
        "Built for golfers who want a more controlled launch and spin window without giving up too much forgiveness. Cleaner fit for stronger or more consistent swings.",
      tags: ["low spin", "control", "players"],
      img: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "d4",
      name: "TaylorMade Qi35",
      price: 599.99,
      subtitle: "Balanced modern driver with broad appeal.",
      summary:
        "A strong mainstream choice if you want modern speed, clean looks, and a setup that does a little bit of everything well.",
      tags: ["balanced", "modern", "distance"],
      img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "d5",
      name: "PXG Black Ops",
      price: 599.99,
      subtitle: "Forgiveness-first option for players who value consistency.",
      summary:
        "A solid fit if your main goal is keeping more tee shots in play. Better choice for golfers who care more about stability than chasing a tiny spin advantage.",
      tags: ["forgiving", "stable", "confidence"],
      img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80"
    }
  ],

  fairway: [
    {
      id: "f1",
      name: "PING G440 Max",
      price: 369.99,
      subtitle: "Best all-around fairway wood with excellent consistency.",
      summary:
        "A dependable fairway wood for golfers who want balanced performance rather than one extreme trait. Easy to trust from the tee or the turf.",
      tags: ["consistent", "forgiving", "all-around"],
      img: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "f2",
      name: "TaylorMade Qi35 Tour",
      price: 349.99,
      subtitle: "Tour-shape fairway wood for stronger ball strikers.",
      summary:
        "A better fit for golfers who like a more penetrating flight and a tighter, more compact look behind the ball.",
      tags: ["tour", "flight control", "distance"],
      img: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "f3",
      name: "COBRA DS-Adapt X",
      price: 349.0,
      subtitle: "Fast, modern fairway wood with a strong balance of speed and help.",
      summary:
        "Good for golfers who want more pop than an ultra-forgiving head, but still want enough help to use it confidently from different lies.",
      tags: ["speed", "balanced", "modern"],
      img: "https://images.unsplash.com/photo-1543357480-c60d40007a3f?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "f4",
      name: "Callaway Elyte",
      price: 349.99,
      subtitle: "Easy-distance fairway wood with broad player appeal.",
      summary:
        "A strong mainstream option if you want a fairway wood that feels modern, launches easily, and doesn’t ask for perfect contact every swing.",
      tags: ["distance", "confidence", "easy launch"],
      img: "https://images.unsplash.com/photo-1535132011086-b8818f016104?auto=format&fit=crop&w=1200&q=80"
    }
  ],

  irons: [
    {
      id: "i1",
      name: "Callaway Elyte HL",
      price: 999.99,
      subtitle: "Best overall game-improvement iron with easy launch and strong consistency.",
      summary:
        "A great fit for golfers who want help across the board. Easy launch, strong forgiveness, and enough distance without feeling like a one-dimensional distance iron.",
      tags: ["forgiving", "high launch", "all-around"],
      img: "https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "i2",
      name: "Mizuno JPX 925 Hot Metal",
      price: 999.99,
      subtitle: "Balanced performer with distance, forgiveness, and accuracy.",
      summary:
        "A really attractive middle ground if you want a game-improvement iron that still feels refined and doesn’t lean too hard into one trait.",
      tags: ["balanced", "distance", "forgiving"],
      img: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "i3",
      name: "Callaway Elyte",
      price: 999.99,
      subtitle: "Distance-forward iron with enough consistency for daily play.",
      summary:
        "A smart choice for golfers who want modern iron speed but still need predictable performance on the course, not just in a launch monitor session.",
      tags: ["distance", "game improvement", "consistent"],
      img: "https://images.unsplash.com/photo-1520116468816-95b69f847357?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "i4",
      name: "PXG 0311XP GEN7",
      price: 1099.99,
      subtitle: "Distance standout for players who want maximum iron yardage.",
      summary:
        "Best for golfers who want the strongest speed and distance story from this category. Less about subtlety, more about covering yardage with authority.",
      tags: ["distance", "power", "strong loft feel"],
      img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80"
    }
  ],

  wedges: [
    {
      id: "w1",
      name: "Cleveland CBX ZipCore",
      price: 479.0,
      subtitle: "Forgiveness-first wedge setup for everyday golfers.",
      summary:
        "A friendly short-game option for players who want easier turf interaction and more help than a compact tour wedge usually provides.",
      tags: ["forgiving", "easy launch", "game improvement"],
      img: "https://images.unsplash.com/photo-1592919505780-303950717480?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "w2",
      name: "Titleist Vokey SM10",
      price: 539.0,
      subtitle: "Tour-style precision wedge with spin and versatility.",
      summary:
        "A better fit for players who want to manipulate trajectory, spin, and shot shape around the greens with a more traditional profile.",
      tags: ["spin", "control", "tour"],
      img: "https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "w3",
      name: "Mizuno Pro T-3",
      price: 499.0,
      subtitle: "Refined-feel wedge for players who value touch and feedback.",
      summary:
        "A clean option for golfers who like a more compact look and want crisp feel on partial shots and finesse swings.",
      tags: ["feel", "precision", "players"],
      img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=1200&q=80"
    }
  ],

  putter: [
    {
      id: "p1",
      name: "Wilson Infinite Buckingham",
      price: 129.99,
      subtitle: "Best overall mallet with standout short- and mid-range performance.",
      summary:
        "A strong value pick for golfers who want results over brand hype. Especially appealing if most of your missed putts come from makeable range.",
      tags: ["mallet", "value", "short-putt strength"],
      img: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "p2",
      name: "Tommy Armour Impact No. 2",
      price: 149.99,
      subtitle: "Top blade performer with great value and strong medium-putt results.",
      summary:
        "A smart blade choice if you want traditional shape, very good performance, and a price that doesn’t feel premium just for the badge.",
      tags: ["blade", "value", "mid-range"],
      img: "https://images.unsplash.com/photo-1535132011086-b8818f016104?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "p3",
      name: "Runner Mallet",
      price: 299.0,
      subtitle: "Consistent mallet with soft feel and strong performance across distances.",
      summary:
        "A good fit if you like modern putter design and want something stable from short range without feeling dead on longer putts.",
      tags: ["mallet", "consistent", "customizable"],
      img: "https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "p4",
      name: "PING Scottsdale Prime Tyne 4",
      price: 249.99,
      subtitle: "Distance-control-focused mallet with strong feel and visuals.",
      summary:
        "A better fit for golfers who care a lot about lag putting and want a putter that still feels premium at address.",
      tags: ["mallet", "lag putting", "feel"],
      img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "p5",
      name: "Cleveland HB Soft 2 Black Model 1",
      price: 229.99,
      subtitle: "Blade option with especially strong longer-putt performance.",
      summary:
        "A nice choice if you want a blade shape but need more help from outside 10 feet than your current putter gives you.",
      tags: ["blade", "long-putt strength", "value"],
      img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80"
    }
  ]
};

const templates = {
  beginner: {
    name: "Beginner Forgiveness",
    picks: {
      driver: "d2",
      fairway: "f1",
      irons: "i1",
      wedges: "w1",
      putter: "p1"
    }
  },
  balanced: {
    name: "Balanced Mid-Handicap",
    picks: {
      driver: "d1",
      fairway: "f1",
      irons: "i2",
      wedges: "w1",
      putter: "p3"
    }
  },
  players: {
    name: "Players Setup",
    picks: {
      driver: "d3",
      fairway: "f2",
      irons: "i4",
      wedges: "w2",
      putter: "p2"
    }
  }
};

const sectionTitles = {
  driver: "Driver",
  fairway: "Fairway Wood",
  irons: "Irons",
  wedges: "Wedges",
  putter: "Putter"
};

export default function App() {
  const [picks, setPicks] = useState(templates.balanced.picks);
  const [search, setSearch] = useState("");

  const selected = useMemo(() => {
    return Object.fromEntries(
      Object.keys(sectionTitles).map((key) => [
        key,
        clubs[key].find((club) => club.id === picks[key])
      ])
    );
  }, [picks]);

  const total = useMemo(() => {
    return Object.values(selected).reduce((sum, item) => sum + (item?.price || 0), 0);
  }, [selected]);

  const visibleSections = Object.keys(sectionTitles).filter((section) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    return (
      sectionTitles[section].toLowerCase().includes(term) ||
      clubs[section].some((club) => club.name.toLowerCase().includes(term))
    );
  });

  const summaryItems = Object.keys(sectionTitles).map((key) => ({
    key,
    label: sectionTitles[key],
    item: selected[key]
  }));

  function applyTemplate(key) {
    setPicks(templates[key].picks);
  }

  return (
    <div
      style={{
        background: "#0b0d0c",
        color: "#f5f1e8",
        minHeight: "100vh",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
      }}
    >
      <div
        style={{
          position: "relative",
          minHeight: "78vh",
          backgroundImage:
            'linear-gradient(rgba(8,12,10,0.45), rgba(8,12,10,0.80)), url("https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&w=1800&q=80")',
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "28px 24px 80px"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 20,
              flexWrap: "wrap",
              marginBottom: 80
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 0.5 }}>
              BagForge
            </div>

            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                color: "#d7d0c2",
                fontSize: 14
              }}
            >
              <span>Premium club builder</span>
              <span>•</span>
              <span>Curated setups</span>
              <span>•</span>
              <span>Luxury golf aesthetic</span>
            </div>
          </div>

          <div style={{ maxWidth: 760, paddingTop: 40 }}>
            <div
              style={{
                display: "inline-block",
                padding: "8px 14px",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: 999,
                color: "#e8e1d2",
                fontSize: 13,
                marginBottom: 24,
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(6px)"
              }}
            >
              Build your perfect bag
            </div>

            <h1
              style={{
                fontSize: "clamp(42px, 7vw, 86px)",
                lineHeight: 0.95,
                margin: "0 0 18px",
                letterSpacing: -2
              }}
            >
              A better way to
              <br />
              build a golf bag.
            </h1>

            <p
              style={{
                maxWidth: 620,
                fontSize: 19,
                lineHeight: 1.65,
                color: "#ddd4c4",
                marginBottom: 34
              }}
            >
              Explore premium clubs, compare complete setups, and create a bag
              that feels intentionally built instead of randomly assembled.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a
                href="#builder"
                style={{
                  background: "#f5f1e8",
                  color: "#111411",
                  textDecoration: "none",
                  padding: "14px 22px",
                  borderRadius: 999,
                  fontWeight: 700
                }}
              >
                Start Building
              </a>

              <a
                href="#collections"
                style={{
                  background: "transparent",
                  color: "#f5f1e8",
                  textDecoration: "none",
                  padding: "14px 22px",
                  borderRadius: 999,
                  fontWeight: 700,
                  border: "1px solid rgba(255,255,255,0.2)"
                }}
              >
                View Collections
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        id="collections"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "38px 24px 12px"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 18,
            marginTop: -72
          }}
        >
          {[
            {
              title: "Links Spirit",
              text: "Inspired by timeless courses and minimalist product design.",
              image:
                "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80"
            },
            {
              title: "Modern Performance",
              text: "Clean layouts, premium presentation, and current club options.",
              image:
                "https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=1200&q=80"
            },
            {
              title: "Curated Setups",
              text: "Start with a strong base build, then personalize the details.",
              image:
                "https://images.unsplash.com/photo-1535132011086-b8818f016104?auto=format&fit=crop&w=1200&q=80"
            }
          ].map((card) => (
            <div
              key={card.title}
              style={{
                background: "#111512",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.28)"
              }}
            >
              <img
                src={card.image}
                alt={card.title}
                style={{
                  width: "100%",
                  height: 180,
                  objectFit: "cover",
                  display: "block"
                }}
              />
              <div style={{ padding: 20 }}>
                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
                  {card.title}
                </div>
                <div style={{ color: "#c9c1b2", lineHeight: 1.6 }}>{card.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        id="builder"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "56px 24px 80px"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) 330px",
            gap: 28,
            alignItems: "start"
          }}
        >
          <div>
            <div style={{ marginBottom: 28 }}>
              <div
                style={{
                  color: "#d7cfbf",
                  fontSize: 13,
                  letterSpacing: 1.6,
                  textTransform: "uppercase",
                  marginBottom: 10
                }}
              >
                Club Builder
              </div>

              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 50px)",
                  lineHeight: 1,
                  margin: "0 0 12px"
                }}
              >
                Build with intention.
              </h2>

              <p
                style={{
                  color: "#c8c0b0",
                  maxWidth: 720,
                  lineHeight: 1.7,
                  margin: 0
                }}
              >
                Choose from curated premium options, compare sections of your bag,
                and create a setup that feels polished from tee to green.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginBottom: 26
              }}
            >
              {Object.entries(templates).map(([key, template]) => (
                <button
                  key={key}
                  onClick={() => applyTemplate(key)}
                  style={{
                    background: "#171c18",
                    color: "#f5f1e8",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "12px 16px",
                    borderRadius: 999,
                    cursor: "pointer",
                    fontWeight: 600
                  }}
                >
                  {template.name}
                </button>
              ))}

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search clubs or sections"
                style={{
                  background: "#171c18",
                  color: "#f5f1e8",
                  border: "1px solid rgba(255,255,255,0.08)",
                  padding: "12px 16px",
                  borderRadius: 999,
                  outline: "none",
                  minWidth: 220
                }}
              />
            </div>

            <div style={{ display: "grid", gap: 34 }}>
              {visibleSections.map((section) => (
                <section key={section}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "end",
                      justifyContent: "space-between",
                      gap: 16,
                      marginBottom: 16,
                      flexWrap: "wrap"
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 28,
                          fontWeight: 700,
                          marginBottom: 6
                        }}
                      >
                        {sectionTitles[section]}
                      </div>
                      <div style={{ color: "#bdb4a5", lineHeight: 1.6 }}>
                        Curated premium options for this section of your bag.
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                      gap: 18
                    }}
                  >
                    {clubs[section].map((club) => {
                      const active = picks[section] === club.id;

                      return (
                        <button
                          key={club.id}
                          onClick={() =>
                            setPicks((prev) => ({ ...prev, [section]: club.id }))
                          }
                          style={{
                            textAlign: "left",
                            background: active
                              ? "linear-gradient(180deg, #1c241f 0%, #141915 100%)"
                              : "#111512",
                            color: "#f5f1e8",
                            border: active
                              ? "1px solid rgba(214,184,107,0.55)"
                              : "1px solid rgba(255,255,255,0.06)",
                            borderRadius: 26,
                            overflow: "hidden",
                            cursor: "pointer",
                            padding: 0,
                            boxShadow: active
                              ? "0 20px 40px rgba(0,0,0,0.30)"
                              : "0 10px 30px rgba(0,0,0,0.16)"
                          }}
                        >
                          <img
                            src={club.img}
                            alt={club.name}
                            style={{
                              width: "100%",
                              height: 220,
                              objectFit: "cover",
                              display: "block"
                            }}
                          />

                          <div style={{ padding: 20 }}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                gap: 12,
                                alignItems: "start",
                                marginBottom: 10
                              }}
                            >
                              <div
                                style={{
                                  fontSize: 20,
                                  fontWeight: 700,
                                  lineHeight: 1.2
                                }}
                              >
                                {club.name}
                              </div>

                              {active && (
                                <div
                                  style={{
                                    fontSize: 12,
                                    padding: "6px 10px",
                                    borderRadius: 999,
                                    background: "rgba(214,184,107,0.14)",
                                    color: "#d6b86b",
                                    whiteSpace: "nowrap",
                                    fontWeight: 700
                                  }}
                                >
                                  Selected
                                </div>
                              )}
                            </div>

                            <div
                              style={{
                                color: "#d8cfbf",
                                fontSize: 14,
                                lineHeight: 1.6,
                                marginBottom: 10
                              }}
                            >
                              {club.subtitle}
                            </div>

                            <div
                              style={{
                                color: "#b7ae9f",
                                lineHeight: 1.7,
                                fontSize: 14,
                                marginBottom: 14
                              }}
                            >
                              {club.summary}
                            </div>

                            <div
                              style={{
                                display: "flex",
                                gap: 8,
                                flexWrap: "wrap",
                                marginBottom: 16
                              }}
                            >
                              {club.tags.map((tag) => (
                                <span
                                  key={tag}
                                  style={{
                                    fontSize: 12,
                                    padding: "6px 10px",
                                    borderRadius: 999,
                                    background: "rgba(214,184,107,0.10)",
                                    color: "#d6b86b"
                                  }}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                              }}
                            >
                              <div
                                style={{
                                  fontSize: 24,
                                  fontWeight: 700
                                }}
                              >
                                ${club.price}
                              </div>

                              <div
                                style={{
                                  color: "#d6b86b",
                                  fontWeight: 700,
                                  fontSize: 14
                                }}
                              >
                                Choose →
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>

          <aside
            style={{
              position: "sticky",
              top: 24,
              background: "#111512",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 28,
              padding: 24,
              boxShadow: "0 20px 50px rgba(0,0,0,0.24)"
            }}
          >
            <div
              style={{
                color: "#cfc6b6",
                fontSize: 13,
                letterSpacing: 1.6,
                textTransform: "uppercase",
                marginBottom: 10
              }}
            >
              Your Build
            </div>

            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                marginBottom: 8
              }}
            >
              ${total.toFixed(2)}
            </div>

            <div
              style={{
                color: "#c1b8a8",
                lineHeight: 1.6,
                marginBottom: 22
              }}
            >
              A curated premium setup with live pricing and fit-style summaries.
            </div>

            <div
              style={{
                height: 1,
                background: "rgba(255,255,255,0.08)",
                margin: "18px 0 20px"
              }}
            />

            <div style={{ display: "grid", gap: 14 }}>
              {summaryItems.map(({ key, label, item }) => (
                <div
                  key={key}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "72px 1fr",
                    gap: 12,
                    alignItems: "center"
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    style={{
                      width: 72,
                      height: 72,
                      objectFit: "cover",
                      borderRadius: 16
                    }}
                  />

                  <div>
                    <div
                      style={{
                        color: "#bcb2a2",
                        fontSize: 12,
                        textTransform: "uppercase",
                        letterSpacing: 1.2,
                        marginBottom: 4
                      }}
                    >
                      {label}
                    </div>
                    <div style={{ fontWeight: 700, lineHeight: 1.3 }}>{item.name}</div>
                    <div style={{ color: "#d6b86b", marginTop: 4 }}>
                      ${item.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              style={{
                marginTop: 24,
                width: "100%",
                background: "#f5f1e8",
                color: "#111411",
                border: "none",
                padding: "14px 16px",
                borderRadius: 999,
                fontWeight: 800,
                cursor: "pointer"
              }}
            >
              Save This Build
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}