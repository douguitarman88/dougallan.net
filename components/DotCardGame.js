'use client'

import { useEffect, useReducer, useState } from "react";

/* ---------- Engine: pure functions, no UI ---------- */
const BOARD_SIZE = 48;
const PIT_TRIGGERS = [12, 24, 36]; // a car that ends a move here has to pit // last space is the finish

function shuffle(items, rng = Math.random) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// A card is a list of car numbers. Each dot moves that car one space.
// Every card has at least one dot for every car, plus a few bonus dots.
// Each car gets the same number of bonus dots per deck, so it stays fair.
const BONUS_PER_CAR = 6;
const BONUS_SIZES = [1, 2, 3, 4, 5];

function buildDeck(ids) {
  const bonus = shuffle(ids.flatMap((id) => Array(BONUS_PER_CAR).fill(id)));
  const cards = [];
  for (let start = 0, i = 0; start < bonus.length; i++) {
    const size = BONUS_SIZES[i % BONUS_SIZES.length];
    cards.push(shuffle([...ids, ...bonus.slice(start, start + size)]));
    start += size;
  }
  return shuffle(cards);
}

// position is the total distance run; this is where that falls on the track.
const spaceOf = (position) => (position ? ((position - 1) % BOARD_SIZE) + 1 : 0);

function newGame({ ids, laps }) {
  return {
    laps,
    finish: laps * BOARD_SIZE,
    players: ids.map((id) => ({ id, position: 0 })),
    deck: buildDeck(ids),
    card: null,
    notes: [],
    pending: [], // cars waiting on a chance card
    ...pickCornerSpaces(),
    draws: 0,
    turn: 0, // whose draw: 0 = Player 1, 1 = the opponent
    winner: null,
  };
}

// Chance cards: move ahead 1-3, move back 1-3, or go to the pits.
// A move made by a chance card does not trigger the space it ends on.
function drawChance(state) {
  const [id, ...pending] = state.pending;
  const type = ["advance", "back", "pit"][Math.floor(Math.random() * 3)];
  const n = 1 + Math.floor(Math.random() * 3);
  const step = type === "advance" ? n : type === "back" ? -n : 0;
  const players = state.players.map((p) => {
    if (p.id !== id) return p;
    if (type === "pit") return { ...p, inPit: true };
    const position = Math.max(0, Math.min(p.position + step, state.finish));
    return { ...p, position, reached: state.draws * 100 + 50 };
  });
  const winner = players.find((p) => p.position === state.finish)?.id ?? null;
  const card = { car: id, text: type === "pit" ? "Must pit" : `${type === "advance" ? "Advance" : "Go back"} ${n}` };
  return {
    ...state, players, pending, card, winner,
    notes: [`Chance card for car ${id}: ${card.text}.`],
    draws: state.draws + 1,
  };
}

function reducer(state, action) {
  if (state.winner) return state;

  if (action.type !== "draw") return state;
  if (state.pending.length) return drawChance(state); // owed cards come first

  const deck = state.deck.length ? state.deck : buildDeck(state.players.map((p) => p.id));
  const [card, ...rest] = deck;
  const players = state.players.map((p) => ({ ...p }));
  const find = (id) => players.find((p) => p.id === id);
  const moved = new Set();
  const exiting = new Set();
  const notes = [];
  let winner = null;

  const sendToPit = (player, reason) => {
    if (player.inPit) return;
    player.inPit = true;
    notes.push(`${reason}: car ${player.id} pits.`);
  };

  // Dots resolve left to right, so the first to reach the finish wins.
  for (const [i, id] of card.entries()) {
    const player = find(id);
    if (player.inPit) {
      exiting.add(id); // rejoins after the rest of the field has moved
      continue;
    }
    // After trouble, the next dot always puts the car ahead of the space that caused it.
    player.position = Math.min(Math.max(player.position + 1, (player.clear ?? -1) + 1), state.finish);
    player.clear = null;
    player.reached = state.draws * 100 + i; // when it got to this space, for ties
    moved.add(id);
    if (player.position === state.finish) {
      winner = id;
      break;
    }
  }
  // A car leaving the pits comes out 1 space behind the last car on its lap.
  const lapOf = (p) => Math.ceil(p.position / BOARD_SIZE);
  for (const id of winner ? [] : exiting) {
    const player = find(id);
    const sameLap = players.filter((p) => p !== player && !p.inPit && lapOf(p) === lapOf(player));
    // With nobody else on its lap, it simply pulls ahead one space.
    player.position = sameLap.length
      ? Math.max(Math.min(...sameLap.map((p) => p.position)) - 1, 0)
      : Math.min(player.position + 1, state.finish);
    player.inPit = false;
    player.clear = null;
    player.reached = state.draws * 100 + 90;
    notes.push(`Car ${id} leaves the pits at the back of its lap.`);
    if (player.position === state.finish) winner = id;
  }

  // Only where a car ends its move counts, not spaces it passes.
  for (const id of moved) {
    const player = find(id);
    if (!winner && state.loose.includes(spaceOf(player.position))) {
      notes.push(`Car ${id} got loose, lose 1 spot.`);
      player.clear = player.position;
      player.position -= 1;
      player.reached = state.draws * 100 + 50 + id; // slots in behind cars already there
    }
    else if (!winner && state.tight.includes(spaceOf(player.position))) {
      notes.push(`Car ${id} got tight, lose 1 spot.`);
      player.clear = player.position;
      player.position -= 1;
      player.reached = state.draws * 100 + 50 + id;
    }
    if (!winner && PIT_TRIGGERS.includes(spaceOf(player.position))) {
      player.clear = Math.max(player.clear ?? 0, player.position);
      sendToPit(player, `Space ${spaceOf(player.position)}`);
    }
  }

  // Cars that finished their move on a chance space now owe a chance card.
  const pending = winner ? [] : [...moved].filter((id) => state.chance.includes(spaceOf(find(id).position)));
  for (const id of pending) notes.push(`Car ${id} is on a chance space.`);

  // The turn stops passing once someone has won.
  const turn = winner ? state.turn : 1 - state.turn;
  return { ...state, pending, players, deck: rest, card, notes, draws: state.draws + 1, turn, winner };
}

// Furthest car first; on the same space, whoever got there first is ahead.
function standings(players) {
  return [...players].sort(
    (a, b) => b.position - a.position || (a.reached ?? 0) - (b.reached ?? 0) || a.id - b.id
  );
}

/* ---------- UI ---------- */
const COLORS = ["#d7263d", "#1b6ec2", "#f2b705", "#7b2d8e", "#1e8a3c", "#f26a1b", "#111111", "#ffffff", "#e8559b", "#35d0d6"];
const textColor = (id) => ([3, 8, 10].includes(id) ? "#222" : "#fff");

const Dot = ({ id, size = 28 }) => (
  <span
    className="dot"
    style={{ width: size, height: size, background: COLORS[id - 1], color: textColor(id) }}
  >
    {id}
  </span>
);

// Daytona-style tri-oval: two big turns, a long backstretch and a bent frontstretch.
const R = 160, LANE = 36; // turn radius, lane width
const LEFT = 216, RIGHT = 584, CY = 220, MID = 400; // turn centers and midline
const BEND = 0.2, APEX_R = 180; // tri-oval angle (radians) and radius
const sin = Math.sin(BEND), cos = Math.cos(BEND);
const FRONT = (RIGHT + R * sin - MID - APEX_R * sin) / cos; // each half of the frontstretch
const APEX_X = APEX_R * sin;
const APEX_END_Y = CY + R * cos + FRONT * sin;
const APEX_CY = APEX_END_Y - APEX_R * cos;
const line = (len, x, y, dx, dy, nx, ny) => ({ len, at: (d) => [x + dx * d, y + dy * d, nx, ny] });
const arc = (cx, cy, r, from, sweep) => ({
  len: r * sweep,
  at: (d) => {
    const t = from - d / r;
    return [cx + r * Math.cos(t), cy + r * Math.sin(t), Math.cos(t), Math.sin(t)];
  },
});
// Counterclockwise from the start/finish line at the tri-oval apex.
const PIECES = [
  arc(MID, APEX_CY, APEX_R, Math.PI / 2, BEND),
  line(FRONT, MID + APEX_X, APEX_END_Y, cos, -sin, sin, cos),
  arc(RIGHT, CY, R, Math.PI / 2 - BEND, Math.PI - BEND), // turns 1 and 2
  line(RIGHT - LEFT, RIGHT, CY - R, -1, 0, 0, -1), // backstretch
  arc(LEFT, CY, R, -Math.PI / 2, Math.PI - BEND), // turns 3 and 4
  line(FRONT, LEFT - R * sin, CY + R * cos, cos, sin, -sin, cos),
  arc(MID, APEX_CY, APEX_R, Math.PI / 2 + BEND, BEND),
];
const LAP = PIECES.reduce((sum, p) => sum + p.len, 0);
const STEP = LAP / BOARD_SIZE;

// One "got loose" and one "got tight" space in each of turns 1-4.
// Two "chance" spaces go anywhere except the first and last space.
// No two special spaces are ever the same or side by side.
function pickCornerSpaces() {
  const spaces = Array.from({ length: BOARD_SIZE }, (_, i) => i + 1);
  // PIECES[2] is turns 1 and 2, PIECES[4] is turns 3 and 4.
  const corners = [2, 4].flatMap((k) => {
    const start = PIECES.slice(0, k).reduce((sum, p) => sum + p.len, 0);
    const half = PIECES[k].len / 2;
    return [0, 1].map((h) =>
      spaces.filter((n) => {
        const d = (n - 0.5) * STEP - start - h * half;
        return d >= 0 && d < half;
      })
    );
  });

  for (;;) {
    const taken = [...PIT_TRIGGERS];
    const pick = (options) => {
      const open = options.filter((n) => taken.every((t) => Math.abs(n - t) > 1));
      const n = open[Math.floor(Math.random() * open.length)];
      taken.push(n);
      return n;
    };
    const pairs = corners.map((options) => [pick(options), pick(options)]);
    const chance = [pick(spaces.slice(1, -1)), pick(spaces.slice(1, -1))];
    // Try again in the rare case that a pick ran out of room.
    if ([...pairs.flat(), ...chance].every(Boolean)) {
      return { chance, loose: pairs.map((p) => p[0]), tight: pairs.map((p) => p[1]) };
    }
  }
}

// Point at distance s around the lap, pushed `offset` outward from the centerline.
function point(s, offset) {
  let d = ((s % LAP) + LAP) % LAP;
  const piece = PIECES.find((p) => {
    if (d <= p.len) return true;
    d -= p.len;
    return false;
  }) || PIECES[0];
  const [x, y, nx, ny] = piece.at(d);
  return [x + nx * offset, y + ny * offset];
}

// One lane of one space, traced as a polygon that follows the curve.
function cell(i, lane) {
  const [a, b] = lane ? [0, LANE] : [-LANE, 0];
  const steps = [0, 0.25, 0.5, 0.75, 1].map((f) => (i + f) * STEP);
  return [...steps.map((s) => point(s, a)), ...[...steps].reverse().map((s) => point(s, b))].join(" ");
}

const squares = Array.from({ length: BOARD_SIZE }, (_, i) => i);

// Cars sharing a space are lined up by rank: the leader is drawn furthest forward.
function tokenPoint({ position }, rank) {
  const s = position ? (spaceOf(position) - 0.5) * STEP : -18; // start just behind the line
  const along = (rank < 5 ? 10 : -7) - (rank % 5) * 2; // 5 across, 2 deep
  const across = ((rank % 5) - 2) * 14;
  return point(s + along, across);
}

// Pit road: one lane inside the frontstretch, following the tri-oval from turn 4 to turn 1.
const PIT_SPACES = 12;
const PIT_OUTER = -LANE - 8, PIT_INNER = PIT_OUTER - 22; // offsets from the track centerline
const pitCells = Array.from({ length: PIT_SPACES }, (_, i) => {
  const along = [0, 0.25, 0.5, 0.75, 1].map((f) => (i - PIT_SPACES / 2 + f) * STEP);
  return [...along.map((s) => point(s, PIT_OUTER)), ...[...along].reverse().map((s) => point(s, PIT_INNER))].join(" ");
});
// Entry and exit lanes joining pit road to the inside of the track.
const pitRamps = [-1, 1].map((side) => [
  point((side * (PIT_SPACES + 2) * STEP) / 2, -LANE),
  point((side * PIT_SPACES * STEP) / 2, (PIT_OUTER + PIT_INNER) / 2),
].join(" "));

const css = `
.game{font-family:'Trebuchet MS',sans-serif;background:#14594a;color:#fff;padding:20px;min-height:100vh;box-sizing:border-box}
.wrap{grid-template-columns:minmax(0,1fr);max-width:1000px;margin:0 auto;display:grid;gap:16px}
.sq{fill:#5b5f66;stroke:#e8e8e8;stroke-width:1}
.finish{fill:#ffd866}
.sq.trigger{fill:#e8780c}
.sq.loose{fill:#7b2d8e}
.sq.tight{fill:#1b6ec2}
.sq.chance{fill:#1e8a3c}
.dot{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;font-weight:bold;font-size:13px}
.card{background:#fff;border-radius:14px;width:140px;min-height:160px;display:flex;flex-wrap:wrap;align-content:center;align-items:center;justify-content:center;gap:6px;padding:8px;box-sizing:border-box;color:#667}
.row{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.game button,.game select{font:inherit;padding:10px 16px;border-radius:8px;border:0;cursor:pointer}
.draw{background:#ffd866;color:#222;font-weight:bold}
.game button:disabled{opacity:.5;cursor:default}
.game button:focus-visible,.game select:focus-visible{outline:3px solid #fff}
`;

function Race({ opponent, picks, laps: raceLaps, onNewGame }) {
  const [state, dispatch] = useReducer(
    reducer,
    { ids: [...picks[0], ...picks[1]].sort((a, b) => a - b), laps: raceLaps },
    newGame
  );
  const { players, card, notes, winner, draws, turn, laps, loose, tight, chance, pending } = state;
  const names = ["Player 1", opponent === "computer" ? "Computer" : "Player 2"];
  const owner = (id) => (picks[0].includes(id) ? 0 : 1);
  const drawer = pending.length ? owner(pending[0]) : turn; // a chance card is drawn by the car's owner
  const computerTurn = opponent === "computer" && drawer === 1 && !winner;

  const [simulating, setSimulating] = useState(false);
  // Random, unique stall (pit space index) for each car, drawn once per race.
  const [stalls] = useState(() => {
    const spots = shuffle([...Array(PIT_SPACES).keys()]);
    return Object.fromEntries(picks.flat().map((id, i) => [id, spots[i]]));
  });

  // Draws on its own while simulating, or on the computer's turn.
  useEffect(() => {
    if (winner || !(simulating || computerTurn)) return;
    const timer = setTimeout(() => dispatch({ type: "draw" }), 900); // ms between automatic draws
    return () => clearTimeout(timer);
  }, [simulating, computerTurn, winner, draws]);

  return (
    <div className="game">
      <style>{css}</style>
      <div className="wrap">
        <div className="row">
          <div className="card" aria-live="polite">
            {!card ? "Draw a card"
              : Array.isArray(card) ? card.map((id, i) => <Dot key={`${draws}-${i}`} id={id} size={22} />)
              : <><strong>Chance</strong><Dot id={card.car} size={36} /><span>{card.text}</span></>}
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            <button className="draw" disabled={!!winner || computerTurn || simulating} onClick={() => dispatch({ type: "draw" })}>
              {simulating && !winner ? "Simulating…" : computerTurn ? "Computer is drawing…" : pending.length ? `${names[drawer]}: draw chance card` : `${names[turn]}: draw card`}
            </button>
            <button disabled={!!winner} onClick={() => setSimulating(!simulating)}>
              {simulating && !winner ? "Pause" : "Simulate race"}
            </button>
            <button onClick={onNewGame}>New game</button>
          </div>
        </div>

        <strong role="status">
          {winner
            ? `${names[owner(winner)]} wins with car ${winner}!`
            : `${names[drawer]}’s turn. First car to finish ${laps} ${laps === 1 ? "lap" : "laps"} wins.`}
        </strong>

        <div>Purple spaces: got loose, lose 1 spot. Blue spaces: got tight, lose 1 spot. Green ? spaces: draw a chance card.</div>
        <div role="status">{notes.map((note, i) => <div key={i}>{note}</div>)}</div>

        {winner ? (
          <div>
            <strong>Finishing order</strong>
            <ol>
              {standings(players).map((p) => (
                <li key={p.id} style={{ marginBottom: 4 }}>
                  <Dot id={p.id} size={22} /> Car {p.id}, {names[owner(p.id)]}
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <>
          {names.map((name, o) => (
            <div className="row" key={name}>
              <strong>{name} ({o ? "squares" : "circles"})</strong>
              {players.filter((p) => owner(p.id) === o).map((p) => (
                <span key={p.id}>
                  <Dot id={p.id} /> {p.position ? `lap ${Math.ceil(p.position / BOARD_SIZE)}, space ${spaceOf(p.position)}` : "at start"}{p.inPit && " (in pits)"}
                </span>
              ))}
            </div>
          ))}
          </>
        )}

        <div style={{ overflowX: "auto" }}>
        <svg viewBox="0 0 800 470" width="100%" style={{ minWidth: 700 }} role="img" aria-label="Racetrack board">
          {squares.map((i) => (
            <g key={i}>
              {[0, 1].map((lane) => (
                <polygon key={lane} className={i === BOARD_SIZE - 1 ? "sq finish" : PIT_TRIGGERS.includes(i + 1) ? "sq trigger" : loose.includes(i + 1) ? "sq loose" : tight.includes(i + 1) ? "sq tight" : chance.includes(i + 1) ? "sq chance" : "sq"} points={cell(i, lane)} />
              ))}
            </g>
          ))}
          <line
            x1={point(0, -LANE)[0]} y1={point(0, -LANE)[1]} x2={point(0, LANE)[0]} y2={point(0, LANE)[1]}
            stroke="#111" strokeWidth="5" strokeDasharray="7 7"
          />
          {loose.map((n) => {
            const [x, y] = point((n - 0.5) * STEP, 0);
            return <text key={n} x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#fff">−1</text>;
          })}
          {tight.map((n) => {
            const [x, y] = point((n - 0.5) * STEP, 0);
            return <text key={n} x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#fff">−1</text>;
          })}
          {chance.map((n) => {
            const [x, y] = point((n - 0.5) * STEP, 0);
            return <text key={n} x={x} y={y + 5} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#fff">?</text>;
          })}
          {pitRamps.map((pts) => (
            <polyline key={pts} points={pts} fill="none" stroke="#8a8f98" strokeWidth="8" />
          ))}
          {pitCells.map((pts) => <polygon key={pts} className="sq" points={pts} />)}
          {players.map((p) => {
            const [x, y] = point((stalls[p.id] - PIT_SPACES / 2 + 0.5) * STEP, (PIT_OUTER + PIT_INNER) / 2);
            return (
              <g key={`stall-${p.id}`}>
                <title>{`Car ${p.id} pit stall`}</title>
                <polygon points={pitCells[stalls[p.id]]} fill={COLORS[p.id - 1]} stroke="#fff" />
                <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="bold" fill={textColor(p.id)}>{p.id}</text>
              </g>
            );
          })}
          <text x="400" y="338" textAnchor="middle" fill="#fff" fontSize="14">Pit road</text>
          <ellipse cx="420" cy="220" rx="130" ry="50" fill="#3f8fc4" />
          <text x="420" y="225" textAnchor="middle" fill="#fff" fontSize="16">Lake Lloyd</text>
          {[[1, 630, 285], [2, 630, 145], [3, 170, 145], [4, 170, 285]].map(([n, x, y]) => (
            <text key={n} x={x} y={y} textAnchor="middle" fill="#fff" fontSize="16">Turn {n}</text>
          ))}
          {players.map((p) => {
            const sameSpace = standings(players).filter((q) => !q.inPit && spaceOf(q.position) === spaceOf(p.position));
            const [x, y] = p.inPit
              ? point((stalls[p.id] - PIT_SPACES / 2 + 0.5) * STEP, (PIT_OUTER + PIT_INNER) / 2)
              : tokenPoint(p, sameSpace.indexOf(p));
            return (
              <g key={p.id} transform={`translate(${x} ${y})`}>
                {owner(p.id) === 0
                  ? <circle r="7" fill={COLORS[p.id - 1]} stroke="#fff" />
                  : <rect x="-6.5" y="-6.5" width="13" height="13" fill={COLORS[p.id - 1]} stroke="#fff" />}
                <text y="3" textAnchor="middle" fontSize="9" fontWeight="bold" fill={textColor(p.id)}>{p.id}</text>
              </g>
            );
          })}
        </svg>
        </div>
      </div>
    </div>
  );
}

function Setup({ opponent, setOpponent, laps, setLaps, onStart }) {
  const [perPlayer, setPerPlayer] = useState(3);
  const [picks, setPicks] = useState([[], []]);
  const names = ["Player 1", opponent === "computer" ? "Computer" : "Player 2"];
  const ready = picks[0].length === perPlayer && picks[1].length === perPlayer;
  const picker = picks[0].length <= picks[1].length ? 0 : 1; // take turns
  const computerPicking = opponent === "computer" && picker === 1 && !ready;
  const free = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((id) => !picks.flat().includes(id));
  const pick = (id) => setPicks(picks.map((cars, i) => (i === picker ? [...cars, id] : cars)));
  const clear = () => setPicks([[], []]);

  useEffect(() => {
    if (!computerPicking) return;
    const timer = setTimeout(() => pick(free[Math.floor(Math.random() * free.length)]), 500);
    return () => clearTimeout(timer);
  }, [computerPicking, picks]);

  return (
    <div className="game">
      <style>{css}</style>
      <div className="wrap">
        <div className="row">
          <label>
            Opponent{" "}
            <select value={opponent} onChange={(e) => { setOpponent(e.target.value); clear(); }}>
              <option value="computer">Computer</option>
              <option value="person">Person</option>
            </select>
          </label>
          <label>
            Laps{" "}
            <select value={laps} onChange={(e) => setLaps(Number(e.target.value))}>
              {[1, 2, 3, 4, 5, 10].map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
          <label>
            Cars each{" "}
            <select value={perPlayer} onChange={(e) => { setPerPlayer(Number(e.target.value)); clear(); }}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
        </div>

        <strong role="status">{ready ? "Cars are set." : `${names[picker]}, pick a car.`}</strong>
        <div className="row">
          {free.map((id) => (
            <button key={id} aria-label={`Car ${id}`} disabled={ready || computerPicking} onClick={() => pick(id)}>
              <Dot id={id} />
            </button>
          ))}
        </div>
        {names.map((name, o) => (
          <div className="row" key={name}>
            {name}: {picks[o].map((id) => <Dot key={id} id={id} />)}
          </div>
        ))}
        <div className="row">
          <button className="draw" disabled={!ready} onClick={() => onStart(picks)}>Start race</button>
          <button onClick={clear}>Clear picks</button>
        </div>
      </div>
    </div>
  );
}

export default function DotCardGame() {
  const [opponent, setOpponent] = useState("computer");
  const [picks, setPicks] = useState(null);
  const [laps, setLaps] = useState(1);

  return picks
    ? <Race opponent={opponent} picks={picks} laps={laps} onNewGame={() => setPicks(null)} />
    : <Setup opponent={opponent} setOpponent={setOpponent} laps={laps} setLaps={setLaps} onStart={setPicks} />;
}
