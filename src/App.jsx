import { useEffect, useState } from "react";
import crewCardsImage from "./assets/images/ChatGPT Image May 31, 2026, 11_24_33 PM.png";
import "./App.css";

const heroVideo = "/videos/kiddoai-app-hero-magical-learning-room.mp4";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

const kiddoMapAssetModules = import.meta.glob("./assets/kiddo-map/**/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
});

const kiddoWorldMapModules = import.meta.glob("./assets/maps/**/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
});

const normalizeAssetName = (value) =>
  value
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const kiddoMapAssets = Object.fromEntries(
  Object.entries(kiddoMapAssetModules).map(([path, source]) => {
    const fileName = path.split("/").pop();
    return [normalizeAssetName(fileName), source];
  }),
);

const kiddoWorldMaps = Object.fromEntries(
  Object.entries(kiddoWorldMapModules).map(([path, source]) => {
    const fileName = path.split("/").pop();
    return [normalizeAssetName(fileName), source];
  }),
);

const kiddoAsset = (...names) => names.map(normalizeAssetName).map((name) => kiddoMapAssets[name]).find(Boolean);
const kiddoWorldMap = (...names) => names.map(normalizeAssetName).map((name) => kiddoWorldMaps[name]).find(Boolean);

const crew = [
  ["Kiki", "Explorer", "kiki", "Read stories.", "avatar-kiki"],
  ["Spark", "AI Buddy", "spark", "Ask for hints.", "avatar-spark"],
  ["Pixel Fox", "Coding Fox", "byte", "Solve coding quests.", "avatar-byte"],
  ["Professor Hoot", "Science Owl", "hoot", "Try experiments.", "avatar-hoot"],
  ["Penny Panda", "Math Whiz", "penny", "Win math coins.", "avatar-penny"],
  ["Captain Leo", "World Guide", "leo", "Travel the world.", "avatar-leo"],
  ["Splash", "Ocean Friend", "splash", "Explore oceans.", "avatar-splash"],
  ["Nova", "Space Starling", "nova", "Reach the stars.", "avatar-nova"],
];

const quests = [
  ["Solve 3 math quests", "+25 coins"],
  ["Read with Kiki", "+1 sticker"],
  ["Try a science surprise", "+15 coins"],
  ["Open the pet chest", "Mystery pet"],
];

const mapStats = [
  ["Level", "3"],
  ["Coins", "850"],
  ["Badges", "12"],
  ["Streak", "5 days"],
];

const worlds = [
  {
    name: "Alphabet Forest",
    mapName: "Alphabet Forest",
    guide: "Kiki",
    tag: "Read stories. Match letters. Unlock forest stickers.",
    color: "forest",
    reward: "Golden Book Badge",
    scene: "tree",
    asset: "forest",
    guideAsset: "kiki",
    markerAsset: "level-marker-1",
    worldMap: "alphabet-forest-map",
    cta: "Enter Forest",
    level: "Level 1",
    mapX: "22%",
    mapY: "15%",
  },
  {
    name: "Crystal Math Mountain",
    mapName: "Crystal Math Mountain",
    guide: "Penny Panda",
    tag: "Fix bridges. Count coins. Solve number puzzles.",
    color: "mountain",
    reward: "Math Master Medal",
    scene: "mountain",
    asset: "crystal-mountain",
    guideAsset: "penny-panda",
    markerAsset: "level-marker-2",
    worldMap: "math-mountain-map",
    cta: "Climb Mountain",
    level: "Level 2",
    mapX: "48%",
    mapY: "24%",
  },
  {
    name: "Professor Hoot's Discovery Lab",
    mapName: "Professor Hoot's Lab",
    guide: "Professor Hoot",
    tag: "Mix potions. Meet robots. Discover how things work.",
    color: "science",
    reward: "Junior Scientist Trophy",
    scene: "lab",
    asset: "science-lab",
    guideAsset: "professor-hoot",
    markerAsset: "level-marker-3",
    worldMap: "discovery-lab-map",
    cta: "Start Experiment",
    level: "Level 4",
    mapX: "72%",
    mapY: "34%",
  },
  {
    name: "Pixel Kingdom",
    mapName: "Pixel Kingdom",
    guide: "Pixel Fox",
    tag: "Move blocks. Build games. Unlock robot helpers.",
    color: "coding",
    reward: "Coding Crown",
    scene: "castle",
    asset: "pixel-kingdom",
    guideAsset: "pixel-fox",
    markerAsset: "level-lock",
    worldMap: "pixel-kingdom-map",
    cta: "Code Quest",
    level: "Level 7",
    mapX: "30%",
    mapY: "48%",
  },
  {
    name: "Explorer's Globe",
    mapName: "Explorer's Globe",
    guide: "Captain Leo",
    tag: "Collect stamps. Learn places. Visit landmarks.",
    color: "world",
    reward: "World Traveler Badge",
    scene: "globe",
    asset: "explorer-globe",
    guideAsset: "captain-leo",
    markerAsset: "level-lock",
    worldMap: "explorers-globe-map",
    cta: "Start Trip",
    level: "Level 9",
    mapX: "54%",
    mapY: "60%",
  },
  {
    name: "Ocean Cove",
    mapName: "Star Dash",
    guide: "Splash",
    tag: "Dive through currents. Meet sea creatures. Unlock ocean badges.",
    color: "ocean",
    reward: "Ocean Explorer Shell",
    scene: "wave",
    asset: "explorer-globe",
    guideAsset: "splash",
    markerAsset: "level-lock",
    worldMap: "ocean-cove-map",
    cta: "Dive In",
    level: "Level 12",
    mapX: "76%",
    mapY: "69%",
  },
  {
    name: "Nova's Dream Studio",
    mapName: "Nova's Dream Studio",
    guide: "Nova",
    tag: "Draw planets. Make stories. Earn star rewards.",
    color: "creative",
    reward: "Space Explorer Badge",
    scene: "space",
    asset: "dream-studio",
    guideAsset: "nova",
    markerAsset: "level-lock",
    worldMap: "novas-dream-studio-map",
    cta: "Launch",
    level: "Level 15",
    mapX: "72%",
    mapY: "86%",
  },
];

const learningWorldCards = [
  {
    name: "Math Kingdom",
    text: "Practice and master math in fun ways.",
    color: "math-preview",
    icon: "math",
  },
  {
    name: "Reading Forest",
    text: "Build reading skills with exciting stories.",
    color: "reading-preview",
    icon: "reading",
  },
  {
    name: "Science Lab",
    text: "Explore science through experiments.",
    color: "science-preview",
    icon: "science",
  },
];

const parentProgress = [
  ["Reading", "92%"],
  ["Math", "84%"],
  ["Science", "78%"],
  ["Coding", "70%"],
];

const plans = [
  {
    name: "Free",
    price: "$0",
    text: "Alphabet Forest, Crystal Math Mountain, daily quests, and limited AI Tutor.",
  },
  {
    name: "KiddoLearn Plus",
    price: "$7.99",
    text: "All worlds, unlimited AI Tutor, rewards, Pixel Kingdom, and activities.",
    featured: true,
  },
  {
    name: "Family Plan",
    price: "$14.99",
    text: "Up to 5 children, parent analytics, progress reports, and shared rewards.",
  },
  {
    name: "School Plan",
    price: "Custom",
    text: "Classroom dashboard, student management, assignments, worksheets, and reporting.",
  },
];

const rewards = [
  ["Golden Book", "Reading Star"],
  ["Math Medal", "Number Hero"],
  ["Science Trophy", "Lab Explorer"],
  ["Coding Crown", "Puzzle Master"],
  ["Pet Chest", "Mystery Friend"],
  ["Space Badge", "Star Jumper"],
];

const pets = [
  ["Nimbus", "Baby Dragon", "pet-dragon"],
  ["Coco", "Panda Cub", "pet-panda"],
  ["Rocket", "Space Puppy", "pet-puppy"],
  ["Pebble", "Turtle", "pet-turtle"],
  ["Echo", "Owl", "pet-owl"],
  ["Bolt", "Fox Pup", "pet-fox"],
];

const progressRewards = [
  ["Coins", "Buy stickers and costumes"],
  ["Stars", "Unlock new quests"],
  ["Badges", "Show mastery"],
  ["Pet Eggs", "Hatch companions"],
  ["Streaks", "Earn bonus chests"],
  ["World Keys", "Open locked areas"],
];

const petEvolution = [
  ["Level 1", "Nimbus Egg", "Start the adventure"],
  ["Level 5", "Hatch Nimbus", "Meet your baby dragon"],
  ["Level 10", "Fire Spark", "Nimbus learns a helper skill"],
  ["Level 20", "Grown Nimbus", "Unlock a special flight trail"],
];

const mathQuestions = [
  {
    prompt: "23 + 17",
    answer: 40,
    choices: [30, 40, 39, 38],
  },
  {
    prompt: "12 + 9",
    answer: 21,
    choices: [19, 20, 21, 22],
  },
  {
    prompt: "45 - 18",
    answer: 27,
    choices: [23, 27, 28, 31],
  },
  {
    prompt: "6 x 4",
    answer: 24,
    choices: [18, 20, 24, 28],
  },
  {
    prompt: "50 - 15",
    answer: 35,
    choices: [30, 35, 40, 45],
  },
];

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia(reducedMotionQuery).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(reducedMotionQuery);
    const onChange = (event) => setPrefersReducedMotion(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return prefersReducedMotion;
}

function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [bridgeSteps, setBridgeSteps] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState("Solve 5 puzzles to repair the bridge.");
  const [activeWorldIndex, setActiveWorldIndex] = useState(2);
  const [questComplete, setQuestComplete] = useState(false);
  const currentQuestion = mathQuestions[questionIndex % mathQuestions.length];
  const bridgeComplete = bridgeSteps >= 5;
  const activeWorld = worlds[activeWorldIndex];
  const liveMapStats = mapStats.map(([label, value]) => {
    if (label === "Coins") return [label, questComplete ? "875" : value];
    if (label === "Badges") return [label, questComplete ? "13" : value];
    return [label, value];
  });

  const chooseMapWorld = (index) => {
    setActiveWorldIndex(index);
    setQuestComplete(false);
  };

  const answerQuestion = (choice) => {
    if (bridgeComplete) {
      return;
    }

    if (choice === currentQuestion.answer) {
      const nextStep = bridgeSteps + 1;
      setBridgeSteps(nextStep);
      setQuestionIndex((index) => index + 1);
      setFeedback(nextStep === 5 ? "Bridge repaired! The reward chest is open." : "Nice! A bridge piece snapped into place.");
      return;
    }

    setFeedback("Good try. Ask Spark for a hint and try again.");
  };

  const resetBridgeGame = () => {
    setBridgeSteps(0);
    setQuestionIndex(0);
    setFeedback("Solve 5 puzzles to repair the bridge.");
  };

  return (
    <main className="app">
      <header className="nav">
        <a className="brand" href="#home">
          <span>KL</span>
          KiddoLearn
        </a>
        <nav>
          <a href="#map">Adventure Map</a>
          <a href="#worlds">Worlds</a>
          <a href="#parents">Parents</a>
          <a href="#teachers">Teachers</a>
        </nav>
        <div className="auth-actions">
          <a className="login-link" href="#login">Log In</a>
          <a className="parent-link" href="#pricing">Start Free</a>
        </div>
      </header>

      <section className={`hero ${prefersReducedMotion ? "hero-static" : ""}`} id="home">
        {prefersReducedMotion ? (
          <div className="hero-still" aria-hidden="true" />
        ) : (
          <video
            className="hero-video"
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
          />
        )}
        <div className="hero-copy">
          <p className="eyebrow">Adventure learning for ages 4-12</p>
          <h1>Start your learning adventure.</h1>
          <p>Read stories. Solve math quests. Unlock pets. Level up every day.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#map">Start My Adventure</a>
          </div>
        </div>
      </section>

      <section className="launch-roadmap kid-status">
        <article>
          <span>Level 5</span>
          <h3>Adventure Rank</h3>
          <p>Keep playing to unlock a new world.</p>
        </article>
        <article>
          <span>850 Coins</span>
          <h3>Treasure Wallet</h3>
          <p>Spend coins on pets, stickers, and costumes.</p>
        </article>
        <article>
          <span>5 Day Streak</span>
          <h3>Daily Quest Power</h3>
          <p>Come back tomorrow for a bonus chest.</p>
        </article>
      </section>

      <section className="crew-section" id="crew">
        <div className="section-heading">
          <p>Meet the KiddoLearn Crew</p>
          <h2>Every learning world has a friendly guide.</h2>
        </div>
        <figure className="crew-art">
          <img src={crewCardsImage} alt="KiddoLearn character cards for Kiki, Spark, Pixel Fox, Professor Hoot, Penny Panda, Captain Leo, Splash, and Nova" />
          <figcaption>
            Kiki leads the adventure, Spark helps as the AI tutor, and each guide brings reading, math, science, coding, geography, ocean learning, and space exploration to life.
          </figcaption>
        </figure>
        <div className="crew-grid">
          {crew.map(([name, role, color, line, avatar]) => (
            <article className="crew-card" key={name}>
              <div className={`crew-avatar ${color} ${avatar}`} />
              <h3>{name}</h3>
              <strong>{role}</strong>
              <p>{line}</p>
            </article>
          ))}
        </div>
        <div className="character-collection">
          <div>
            <p className="eyebrow">Character Collection</p>
            <h3>Kids unlock guides, costumes, badges, and pets as they learn.</h3>
          </div>
          <div className="collection-row">
            {crew.slice(0, 6).map(([name, , color, , avatar], index) => (
              <span className={index > 3 ? "locked" : ""} key={name}>
                <i className={`${color} ${avatar}`} />
                {index > 3 ? "Locked" : name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="map-section" id="map">
        <div className="map-sky-decor" aria-hidden="true">
          <span className="sky-cloud cloud-left">{kiddoAsset("cloud-1", "clouds", "cloud") && <img src={kiddoAsset("cloud-1", "clouds", "cloud")} alt="" />}</span>
          <span className="sky-cloud cloud-center">{kiddoAsset("cloud-2", "clouds", "cloud") && <img src={kiddoAsset("cloud-2", "clouds", "cloud")} alt="" />}</span>
          <span className="sky-cloud cloud-right">{kiddoAsset("cloud-3", "clouds", "cloud") && <img src={kiddoAsset("cloud-3", "clouds", "cloud")} alt="" />}</span>
          <span className="sky-castle">{kiddoAsset("castle", "kiddo-castle") && <img src={kiddoAsset("castle", "kiddo-castle")} alt="" />}</span>
          <span className="sky-balloon">{kiddoAsset("hot-air-balloon", "balloon") && <img src={kiddoAsset("hot-air-balloon", "balloon")} alt="" />}</span>
          <span className="sky-mountain">{kiddoAsset("mountain-bg", "mountains", "background-mountains") && <img src={kiddoAsset("mountain-bg", "mountains", "background-mountains")} alt="" />}</span>
        </div>
        <div className="section-heading">
          <p>Adventure Map</p>
          <h2>The first screen after login should feel like a game world.</h2>
          <strong>Play, explore, learn, and grow!</strong>
        </div>
        <div className="map-screen" id="login">
          <aside className="map-profile">
            <div className="profile-avatar kiki avatar-kiki" />
            <h3>Hi, Kiki! <span className="profile-wave">Wave</span></h3>
            <p>Ready for today's adventure?</p>
            <div className="stat-grid">
              {liveMapStats.map(([label, value]) => (
                <span key={label}>
                  <b>{value}</b>
                  {label}
                </span>
              ))}
            </div>
            <article className="daily-goal-card">
              <strong>Daily Goal</strong>
              <p>Complete 3 quests today!</p>
              <div><i style={{ width: questComplete ? "100%" : "68%" }} /></div>
              <span>{questComplete ? "3 / 3" : "2 / 3"}</span>
            </article>
            <article className="companion-card">
              <span className="pet-token dragon-pet">ND</span>
              <div>
                <strong>Nimbus</strong>
                <p>Current companion</p>
              </div>
            </article>
          </aside>

          <div className="adventure-map full-map">
            <svg className="map-path" viewBox="0 0 1000 720" aria-hidden="true">
              <path className="road-shadow" d="M200 78 C378 106 285 220 448 240 S725 168 748 306 S530 382 610 496 S805 562 758 668" />
              <path className="road" d="M200 78 C378 106 285 220 448 240 S725 168 748 306 S530 382 610 496 S805 562 758 668" />
              <path className="road-center" d="M200 78 C378 106 285 220 448 240 S725 168 748 306 S530 382 610 496 S805 562 758 668" />
            </svg>
            {worlds.map((world, index) => (
              <article
                className={`map-node map-card-node ${world.color} ${index < 2 || (questComplete && index === activeWorldIndex) ? "completed" : ""} ${index === activeWorldIndex ? "active" : ""} ${index > 3 ? "locked" : ""}`}
                key={world.name}
                onClick={() => chooseMapWorld(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    chooseMapWorld(index);
                  }
                }}
                style={{ "--x": world.mapX, "--y": world.mapY }}
              >
                <span className="node-number">
                  {kiddoAsset(world.markerAsset) && <img src={kiddoAsset(world.markerAsset)} alt="" />}
                  {index + 1}
                </span>
                {kiddoWorldMap(world.worldMap) && <img className="map-card-image" src={kiddoWorldMap(world.worldMap)} alt="" />}
                <h3>{world.mapName}</h3>
                <p>{world.guide}</p>
                <small>{index > 3 ? `${world.level} locked` : index === 2 ? `${world.level} next` : world.level}</small>
              </article>
            ))}
            <div className="daily-marker">{kiddoAsset("level-marker-1", "daily-marker") && <img src={kiddoAsset("level-marker-1", "daily-marker")} alt="" />}Daily</div>
            <div className="treasure-chest">{kiddoAsset(questComplete ? "chest-open" : "chest-closed", "chest", "treasure-chest") && <img src={kiddoAsset(questComplete ? "chest-open" : "chest-closed", "chest", "treasure-chest")} alt="" />}Chest</div>
            <div className="map-signpost">{kiddoAsset("signpost", "sign") && <img src={kiddoAsset("signpost", "sign")} alt="" />}Quest Path</div>
            {worlds.map((world) => (
              <div
                className={`guide-npc ${world.color}`}
                key={`${world.name}-guide`}
                style={{ "--x": world.mapX, "--y": world.mapY }}
              >
                {kiddoAsset(world.guideAsset, world.guide) && <img src={kiddoAsset(world.guideAsset, world.guide)} alt="" />}
                {world.guide.split(" ").map((part) => part[0]).join("").slice(0, 2)}
              </div>
            ))}
            <div className={`map-traveler ${questComplete ? "celebrate" : ""}`} style={{ "--x": activeWorld.mapX, "--y": activeWorld.mapY }}>
              {kiddoAsset(activeWorld.guideAsset, activeWorld.guide) && <img src={kiddoAsset(activeWorld.guideAsset, activeWorld.guide)} alt="" />}
              {activeWorld.guide.split(" ").map((part) => part[0]).join("").slice(0, 2)}
            </div>
            <div className="map-speech" style={{ "--x": activeWorld.mapX, "--y": activeWorld.mapY }}>
              {questComplete ? "Quest complete! Rewards unlocked." : `${activeWorld.guide} is entering ${activeWorld.mapName}.`}
            </div>
            {questComplete && <div className="reward-burst" aria-hidden="true">{Array.from({ length: 18 }).map((_, index) => <i key={index} />)}</div>}
          </div>

          <aside className="map-quests">
            <h3>Today's Adventure</h3>
            <div className="quest-progress"><i style={{ width: questComplete ? "100%" : "66%" }} /></div>
            <article className="selected-quest">
              {kiddoWorldMap(activeWorld.worldMap) && (
                <img className="selected-world-map" src={kiddoWorldMap(activeWorld.worldMap)} alt={`${activeWorld.name} map`} />
              )}
              <strong>{activeWorld.name}</strong>
              <p>{activeWorld.guide} is ready for a {activeWorld.cta.toLowerCase()} mission.</p>
              <span>{activeWorld.reward}</span>
            </article>
            {quests.slice(0, 3).map(([quest, reward], index) => (
              <div key={quest}>
                <b>{quest}</b>
                <span>{questComplete && index === 0 ? "Done" : reward}</span>
              </div>
            ))}
            <article className="map-reward">
              <strong>{questComplete ? "Reward Unlocked" : "Reward Chest"}</strong>
              <p>{questComplete ? "Coins, a badge, and pet XP were added." : "Finish this quest to unlock coins, badges, and pet XP."}</p>
              <button onClick={() => setQuestComplete(true)}>{questComplete ? "Amazing Work" : "Start Quest"}</button>
            </article>
          </aside>
        </div>
      </section>

      <section className="worlds" id="worlds">
        <div className="section-heading">
          <p>Learning Worlds</p>
          <h2>Enter magical places made for learning quests.</h2>
        </div>
        <div className="world-grid">
          {learningWorldCards.map((world) => (
            <article className={`world-card preview-card ${world.color}`} key={world.name}>
              <div className={`world-scene preview-scene ${world.icon}`}>
                <span />
              </div>
              <h3>{world.name}</h3>
              <p>{world.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pets-section">
        <div className="section-heading">
          <p>Pet Collection</p>
          <h2>Unlock original pets as rewards.</h2>
        </div>
        <div className="pet-grid">
          {pets.map(([name, type, className]) => (
            <article className="pet-card" key={name}>
              <div className={`pet-avatar ${className}`} />
              <h3>{name}</h3>
              <strong>{type}</strong>
              <p>Collect, level up, and bring your pet on quests.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="systems-section">
        <article className="progress-system">
          <div className="section-heading">
            <p>Progress System</p>
            <h2>Kids always know what they earned.</h2>
          </div>
          <div className="system-grid">
            {progressRewards.map(([name, text]) => (
              <div key={name}>
                <strong>{name}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="pet-evolution">
          <div className="section-heading">
            <p>Nimbus Path</p>
            <h2>One pet grows with the child.</h2>
          </div>
          <div className="evolution-track">
            {petEvolution.map(([level, name, text]) => (
              <div key={level}>
                <b>{level}</b>
                <strong>{name}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="app-preview">
        <div className="section-heading">
          <p>App Preview</p>
          <h2>A mobile adventure kids can tap through.</h2>
        </div>
        <div className="phone-row">
          <article className="phone-screen mission">
            <div className="phone-status"><b>Level 5</b><b>850 Coins</b><b>Pet Panda</b></div>
            <span>Hi, Kiki!</span>
            <h3>Today's Missions</h3>
            <div>Read 1 story <b>Done</b></div>
            <div>Solve 5 math problems <b>Done</b></div>
            <div>Learn 3 new words <b>Next</b></div>
          </article>
          <article className="phone-screen math">
            <div className="phone-status"><b>Crystal Math Mountain</b><b>+25</b></div>
            <span>Crystal Math Mountain</span>
            <h3>Fix the bridge! 23 + 17 = ?</h3>
            <div className="answer-grid">
              <button>30</button>
              <button className="correct">40</button>
              <button>39</button>
              <button>38</button>
            </div>
          </article>
          <article className="phone-screen reward">
            <div className="phone-status"><b>12 Badges</b><b>5 Day Streak</b></div>
            <span>You did it!</span>
            <h3>Great job completing your mission.</h3>
            <div className="trophy">STAR +20</div>
            <button>Continue</button>
          </article>
        </div>
      </section>

      <section className="badge-section">
        <div className="learn-row">
          {["Daily Quests", "Coins", "Pet Chest", "Stickers", "Level Up"].map((item) => (
            <article key={item}>{item}</article>
          ))}
        </div>
        <h2>Earn badges and rewards</h2>
        <div className="badge-row">
          {rewards.map(([badge, title]) => (
            <span key={badge}>
              <b>{badge}</b>
              {title}
            </span>
          ))}
        </div>
      </section>

      <section className="game-demo">
        <article className="math-game-preview bridge-game">
          <p className="eyebrow">Crystal Math Mountain: Bridge Builder</p>
          <h2>The bridge is broken!</h2>
          <div className="bridge-visual" aria-label={`${bridgeSteps} of 5 bridge pieces repaired`}>
            {[0, 1, 2, 3, 4].map((piece) => (
              <span className={piece < bridgeSteps ? "repaired" : ""} key={piece} />
            ))}
            <div className={bridgeComplete ? "bridge-chest open" : "bridge-chest"}>{bridgeComplete ? "Open" : "Locked"}</div>
          </div>
          <div className="bridge-problem">
            <strong>{bridgeComplete ? "Reward unlocked!" : "Solve the puzzle to cross."}</strong>
            <span>{bridgeComplete ? "Nimbus Egg +50 coins" : `${currentQuestion.prompt} = ?`}</span>
            {bridgeComplete ? (
              <button className="play-again" onClick={resetBridgeGame}>Play Again</button>
            ) : (
              <div>
                {currentQuestion.choices.map((choice) => (
                  <button onClick={() => answerQuestion(choice)} key={choice}>{choice}</button>
                ))}
              </div>
            )}
            <p className="game-feedback">{feedback}</p>
          </div>
        </article>

        <article className="ai-tutor-card">
          <p className="eyebrow">AI Tutor</p>
          <h2>Great try! Let&apos;s solve it together.</h2>
          <p>Ask Spark for a hint. Try again. Win a star.</p>
        </article>
      </section>

      <section className="dashboards grownup-section">
        <div className="section-heading">
          <p>For Grownups</p>
          <h2>Parent and teacher tools stay helpful, but the homepage stays fun.</h2>
        </div>
        <article className="parent-dashboard" id="parents">
          <p className="eyebrow">Parent Dashboard</p>
          <h2>Emma&apos;s Progress</h2>
          <div className="progress-grid">
            {parentProgress.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
                <i style={{ width: value }} />
              </div>
            ))}
          </div>
          <b>Suggested Focus: Science</b>
        </article>

        <article className="teacher-dashboard" id="teachers">
          <p className="eyebrow">Teacher Dashboard</p>
          <h2>Class: Grade 2A</h2>
          <div className="teacher-stats">
            <span>20 Students</span>
            <span>156 Lessons Completed</span>
            <span>87% Average Score</span>
          </div>
          <button>Assign New Lesson</button>
        </article>
      </section>

      <section className="pricing" id="pricing">
        <div className="section-heading">
          <p>Monetization</p>
          <h2>Free to start. Plus for families. School plans for classrooms.</h2>
        </div>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className={plan.featured ? "price-card featured" : "price-card"} key={plan.name}>
              <h3>{plan.name}</h3>
              <strong>{plan.price}</strong>
              <p>{plan.text}</p>
              <button>{plan.featured ? "Start Plus" : "Choose Plan"}</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
