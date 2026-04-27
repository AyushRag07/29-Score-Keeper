/* ===============================
   ARC SNAP STATES (TEAM A)
================================ */
const ARC_STATES_A = {
  0: { x: 0,    y: 0,   r: 0 },
  1: { x: -20,  y: 18,  r: -40 },
  2: { x: 0,    y: 120, r: 0 },
  3: { x: -120, y: 0,   r: 0 },
  4: { x: 0,    y: 250, r: 0 },
  5: { x: -120, y: 250, r: 0 },
  6: { x: -300, y: 0,  r: 0 }
};

/* ===============================
   ARC SNAP STATES (TEAM B)
   (independent geometry)
================================ */
const ARC_STATES_B = {
 0: { x: 0,   y: 0,   r: 0 },
  1: { x: 20,  y: 18,  r: 40 },
  2: { x: 0,   y: 130, r: 0 },
  3: { x: 120, y: 0,   r: 0 },
  4: { x: 0,   y: 260, r: 0 },
  5: { x: 120, y: 260, r: 0 },
  6: { x: 300, y: 0,   r: 0 }
};

/* ===============================
   TEAM STATE
================================ */
const teams = {
  A: { score: 0 },
  B: { score: 0 }
};

/* ===============================
   UPDATE UI (PER TEAM)
================================ */
function updateUI(team) {
  const t = teams[team];

  const arc = document.getElementById(`arc${team}`);
  const red = document.getElementById(`red${team}`);
  const black = document.getElementById(`black${team}`);
  const scoreText = document.getElementById(`score${team}`);

  // Base card logic
  if (t.score < 0) {
    red.classList.add("hidden");
    black.classList.remove("hidden");
  } else {
    black.classList.add("hidden");
    red.classList.remove("hidden");
  }

  // ARC snap logic (team-specific)
  const states = team === "A" ? ARC_STATES_A : ARC_STATES_B;
  const s = states[Math.abs(t.score)];

  arc.style.transform =
    `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg)`;

  scoreText.textContent = t.score;
}

/* ===============================
   CONTROLS
================================ */
function win(team) {
  if (teams[team].score < 6) {
    teams[team].score++;
    updateUI(team);
  }
}

function lose(team) {
  if (teams[team].score > -6) {
    teams[team].score--;
    updateUI(team);
  }
}

/* ===============================
   INIT
================================ */
updateUI("A");
updateUI("B");

function resetGame() {
  teams.A.score = 0;
  teams.B.score = 0;
  updateUI("A");
  updateUI("B");
}

