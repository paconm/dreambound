'use client';
import { useEffect, useMemo, useState } from 'react';

type Choice = { label: string; next: string; memory: string };
type Scene = { title: string; text: string; choices: Choice[] };
const scenes: Record<string, Scene> = {
  opening: { title: 'The Ring of the Forgotten Kingdom', text: 'You wake beneath towering trees. Mist drifts between their roots, and a silver ring rests in your palm. A blue light pulses beneath its worn engraving. Somewhere beyond the trees, a bell rings once — though no village stands nearby.', choices: [
    { label: 'A. Examine the ring closely', next: 'ring', memory: 'You studied the blue-lit ring.' },
    { label: 'B. Call out into the forest', next: 'voice', memory: 'You called into the silent forest.' },
    { label: 'C. Follow the distant bell', next: 'bell', memory: 'You followed the sound of a distant bell.' },
    { label: 'D. Search the ground for tracks', next: 'tracks', memory: 'You searched the forest floor for tracks.' }
  ]},
  ring: { title: 'A Name in Silver', text: 'The ring grows warm. Tiny letters emerge along its inner edge: AURELITH. The name feels familiar, like a word from a dream you cannot quite remember. Between the trees, a figure watches you.', choices: [
    { label: 'A. Raise the ring toward the figure', next: 'meeting', memory: 'You showed the ring to the watcher.' },
    { label: 'B. Slip it into your pocket', next: 'meeting', memory: 'You hid the ring before approaching.' },
    { label: 'C. Ask aloud what Aurelith means', next: 'meeting', memory: 'You spoke the kingdom’s name aloud.' },
    { label: 'D. Keep still and observe', next: 'meeting', memory: 'You waited and watched carefully.' }
  ]},
  voice: { title: 'An Answer in the Leaves', text: '“You should not be awake here,” says a woman’s voice. A silver-haired traveller steps from behind an ancient oak, one hand resting on the carved staff at her side. Her gaze settles on the ring.', choices: [
    { label: 'A. Ask who she is', next: 'meeting', memory: 'You asked the traveller to identify herself.' },
    { label: 'B. Ask how she knows you are here', next: 'meeting', memory: 'You questioned how she found you.' },
    { label: 'C. Keep your distance', next: 'meeting', memory: 'You kept a cautious distance.' },
    { label: 'D. Show her the ring', next: 'meeting', memory: 'You revealed the ring to the traveller.' }
  ]},
  bell: { title: 'Where the Bell Rings', text: 'The sound leads you to a moss-covered stone marker. Its crest matches the engraving on your ring: a crown beneath seven stars. A silver-haired woman stands beside it, studying the same symbol.', choices: [
    { label: 'A. Approach the woman', next: 'meeting', memory: 'You approached the woman by the marker.' },
    { label: 'B. Inspect the stone', next: 'meeting', memory: 'You inspected the ancient marker.' },
    { label: 'C. Call out to her', next: 'meeting', memory: 'You called to the woman.' },
    { label: 'D. Circle around quietly', next: 'meeting', memory: 'You circled the marker quietly.' }
  ]},
  tracks: { title: 'Footprints in the Moss', text: 'You find a trail of fresh footprints. They stop beside a fallen branch, where a silver-haired traveller is waiting. Her eyes move from your face to the ring in your hand.', choices: [
    { label: 'A. Ask if she left the tracks', next: 'meeting', memory: 'You asked about the footprints.' },
    { label: 'B. Point to the ring', next: 'meeting', memory: 'You drew attention to the ring.' },
    { label: 'C. Ask where the trail leads', next: 'meeting', memory: 'You asked where the trail leads.' },
    { label: 'D. Say nothing', next: 'meeting', memory: 'You let silence speak first.' }
  ]},
  meeting: { title: 'The Last Heirloom', text: '“That ring,” she whispers. “It belonged to the royal house of Aurelith — a kingdom erased from every map.” She introduces herself as Elowen, a keeper of old roads. “If it has chosen you, then something beneath these woods has begun to wake.”', choices: [
    { label: 'A. Ask what happened to Aurelith', next: 'history', memory: 'You asked Elowen about Aurelith’s fall.' },
    { label: 'B. Ask why the ring chose you', next: 'calling', memory: 'You asked why the ring responds to you.' },
    { label: 'C. Tell Elowen you do not trust her', next: 'caution', memory: 'You made your distrust clear.' },
    { label: 'D. Ask what is waking beneath the woods', next: 'awakening', memory: 'You asked about the thing beneath the forest.' }
  ]},
  history: { title: 'A Kingdom Unwritten', text: 'Elowen looks toward the canopy. “Aurelith did not fall in war. It vanished in a single night, leaving empty towers and a silence that swallowed its name. The ring is the only royal relic known to remain.” The blue light flickers in answer.', choices: [
    { label: 'A. Ask her to guide you to the ruins', next: 'road', memory: 'You asked Elowen to lead you to Aurelith.' },
    { label: 'B. Ask what she is hiding', next: 'truth', memory: 'You pressed Elowen for the truth.' },
    { label: 'C. Study the ring again', next: 'calling', memory: 'You returned your attention to the ring.' },
    { label: 'D. Suggest finding shelter first', next: 'shelter', memory: 'You chose to seek shelter before travelling.' }
  ]},
  calling: { title: 'The Ring Remembers', text: 'A faint warmth spreads from the ring into your fingers. For one heartbeat, you see a moonlit hall and a throne draped in white flowers. Then the vision is gone. Elowen lowers her voice: “It remembers its home.”', choices: [
    { label: 'A. Ask what the vision means', next: 'truth', memory: 'You asked Elowen to explain the vision.' },
    { label: 'B. Try to summon the vision again', next: 'awakening', memory: 'You tried to call the vision back.' },
    { label: 'C. Ask Elowen to lead the way', next: 'road', memory: 'You agreed to travel with Elowen.' },
    { label: 'D. Put the ring away', next: 'shelter', memory: 'You chose not to provoke the ring.' }
  ]},
  caution: { title: 'A Careful Alliance', text: 'Elowen accepts your suspicion without protest. “Good. Trust should be earned, especially in a forest that listens.” She offers to answer one question honestly before you decide whether to follow her.', choices: [
    { label: 'A. Ask about her past', next: 'truth', memory: 'You asked Elowen about her past.' },
    { label: 'B. Ask about the danger', next: 'awakening', memory: 'You asked what danger follows the ring.' },
    { label: 'C. Accept her guidance for now', next: 'road', memory: 'You agreed to travel with Elowen cautiously.' },
    { label: 'D. Continue alone', next: 'alone', memory: 'You decided to continue without Elowen.' }
  ]},
  awakening: { title: 'Beneath the Roots', text: 'The earth gives a low, distant shudder. Birds rise from the treetops all at once. Elowen grips her staff. “The old ward is weakening. We must reach the boundary stones before nightfall.”', choices: [
    { label: 'A. Go with Elowen', next: 'road', memory: 'You set out with Elowen toward the boundary stones.' },
    { label: 'B. Ask her to explain the ward', next: 'truth', memory: 'You asked Elowen about the ancient ward.' },
    { label: 'C. Look for the source of the tremor', next: 'alone', memory: 'You searched for the source of the tremor.' },
    { label: 'D. Find a safe place to rest', next: 'shelter', memory: 'You sought shelter from the disturbance.' }
  ]},
  truth: { title: 'The Keeper’s Promise', text: '“I was sworn to protect the roads that lead to Aurelith,” Elowen says. “I failed once. I will not let the kingdom’s last heirloom disappear.” She does not explain who she failed, but the grief in her voice is real.', choices: [
    { label: 'A. Promise to help her', next: 'road', memory: 'You promised to help Elowen.' },
    { label: 'B. Ask who she failed', next: 'road', memory: 'You asked who Elowen could not protect.' },
    { label: 'C. Keep the promise unspoken', next: 'road', memory: 'You left your intentions unspoken.' },
    { label: 'D. Choose your own path', next: 'alone', memory: 'You chose to follow your own path.' }
  ]},
  road: { title: 'The Road That Remembers', text: 'You and Elowen follow a narrow path between black pines. The ring glows whenever the path bends east. Ahead, through the mist, the outline of a ruined arch rises above the trees. Your journey toward Aurelith has begun.', choices: [
    { label: 'A. Ask Elowen about the arch', next: 'arch', memory: 'You asked about the ruined arch.' },
    { label: 'B. Walk ahead and examine it', next: 'arch', memory: 'You went ahead to inspect the arch.' },
    { label: 'C. Ask about the seven stars', next: 'arch', memory: 'You asked about the seven-star crest.' },
    { label: 'D. Pause and listen to the forest', next: 'arch', memory: 'You paused to listen to the forest.' }
  ]},
  alone: { title: 'A Path of Your Own', text: 'Elowen watches you go, then inclines her head. “The forest will test the ring-bearer. If you change your mind, follow the blue moths.” One luminous moth appears above the path and drifts east, keeping its distance.', choices: [
    { label: 'A. Follow the blue moth', next: 'arch', memory: 'You followed the blue moth east.' },
    { label: 'B. Call Elowen back', next: 'road', memory: 'You called Elowen back to walk together.' },
    { label: 'C. Explore the nearby trees', next: 'arch', memory: 'You explored the trees before moving on.' },
    { label: 'D. Rest beneath the pines', next: 'shelter', memory: 'You rested beneath the pines.' }
  ]},
  shelter: { title: 'A Quiet Clearing', text: 'You find a sheltered hollow where the wind cannot reach. Elowen — whether beside you or a distant memory — seems to have left a small lantern. Its flame burns blue, steady and warm. For now, the forest is quiet.', choices: [
    { label: 'A. Continue toward the arch', next: 'arch', memory: 'You left the clearing for the arch.' },
    { label: 'B. Rest a little longer', next: 'arch', memory: 'You rested before continuing.' },
    { label: 'C. Examine the lantern', next: 'arch', memory: 'You examined the blue lantern.' },
    { label: 'D. Call for Elowen', next: 'road', memory: 'You called for Elowen.' }
  ]},
  arch: { title: 'The Threshold of Aurelith', text: 'The ruined arch is carved with seven stars. As you approach, the ring shines brightly and a hidden line of writing appears in the stone: “The kingdom remembers those who remember it.” Beyond the arch, a road descends into a valley of silver grass. The next chapter awaits.', choices: [
    { label: 'A. Step through the arch', next: 'opening', memory: 'You crossed the threshold toward Aurelith.' },
    { label: 'B. Ask Elowen what lies beyond', next: 'opening', memory: 'You asked Elowen about the valley.' },
    { label: 'C. Touch the seven-star carving', next: 'opening', memory: 'You touched the seven-star carving.' },
    { label: 'D. Make camp before entering', next: 'opening', memory: 'You chose to camp before entering the valley.' }
  ]}
};

function getMode(now = new Date(), schedule = { awake: 7, evening: 20, bedtime: 22 }) {
  const h = now.getHours();
  if (h >= schedule.bedtime || h < schedule.awake) return 'bedtime';
  if (h >= schedule.evening) return 'evening';
  return 'awake';
}
export default function Home() {
  const [sceneId, setSceneId] = useState('opening');
  const [history, setHistory] = useState<string[]>([]);
  const [memories, setMemories] = useState<string[]>([]);
  const [elowenBond, setElowenBond] = useState(0);
  const [mode, setMode] = useState('awake');
  const [modeSetting, setModeSetting] = useState('auto');
  const [voice, setVoice] = useState('Warm fireside storyteller');
  const [rate, setRate] = useState(0.9);
  const [showSettings, setShowSettings] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [saved, setSaved] = useState(false);
  const [generatedScene, setGeneratedScene] = useState<Scene | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [generating, setGenerating] = useState(false);
  const scene = generatedScene ?? scenes[sceneId] ?? scenes.opening;
  const choices = useMemo(() => mode === 'bedtime' ? scene.choices.slice(0, 2) : scene.choices, [mode, scene]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('dreambound-save-v1');
      if (raw) { const data = JSON.parse(raw); setSceneId(data.sceneId || 'opening'); setHistory(data.history || []); setMemories(data.memories || []); setElowenBond(data.elowenBond || 0); setGeneratedScene(data.generatedScene || null); }
    } catch {}
    setLoaded(true);
    const update = () => setMode(modeSetting === 'auto' ? getMode() : modeSetting);
    update(); const timer = window.setInterval(update, 60000); return () => window.clearInterval(timer);
  }, [modeSetting]);
  useEffect(() => {
  if (!loaded) return;

  localStorage.setItem(
    'dreambound-save-v1',
    JSON.stringify({
      sceneId,
      history,
      memories,
      elowenBond,
      generatedScene
    })
  );
}, [loaded, sceneId, history, memories, elowenBond, generatedScene]);
  useEffect(() => { if (modeSetting === 'auto') setMode(getMode()); }, [modeSetting]);
  
  function choose(choice: Choice) {
    if (generating) return;

    setHistory(h => [...h, sceneId]);
    setMemories(m => [...m, choice.memory]);
    if (choice.memory.includes('Elowen')) {
  setElowenBond(b => Math.min(100, b + 5));
}
    setSaved(false);

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }

    setGeneratedScene(null);
    setSceneId(choice.next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function save() {
    localStorage.setItem('dreambound-save-v1', JSON.stringify({ sceneId, history, memories,elowenBond, generatedScene })); setSaved(true);
  }
  function speak() {
    if (!('speechSynthesis' in window)) return;
    if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); return; }
    const utterance = new SpeechSynthesisUtterance(scene.title + '. ' + scene.text);
    utterance.rate = mode === 'bedtime' ? 0.78 : rate;
    utterance.pitch = voice.includes('Ethereal') ? 1.15 : voice.includes('Mentor') ? 0.88 : voice.includes('Velvet') ? 0.96 : 1;
    utterance.onend = () => setSpeaking(false); utterance.onerror = () => setSpeaking(false); setSpeaking(true); window.speechSynthesis.speak(utterance);
  }
  function reset() { if (confirm('Start a new journey? Your current local save will be replaced.')) { setSceneId('opening'); setHistory([]); setMemories([]); setGeneratedScene(null); localStorage.removeItem('dreambound-save-v1'); setSaved(false); } }
  return <main className="shell">
    <header className="topbar"><div className="brand"><span className="brandmark">✧</span><span>DREAMBOUND</span></div><button className="ghost" onClick={() => setShowSettings(v => !v)} aria-label="Settings">⚙</button></header>
    <section className="hero"><div className="eyebrow">AN INTERACTIVE FANTASY TALE</div><h1>The Ring of the<br/><em>Forgotten Kingdom</em></h1><p className="subtitle">A story that moves at the rhythm of your day.</p><div className="modepill"><span className="dot"/> {mode === 'awake' ? 'Awake mode' : mode === 'evening' ? 'Winding down' : 'Bedtime mode'} <span className="muted">· {modeSetting === 'auto' ? 'automatic' : 'manual'}</span></div></section>
    {showSettings && <section className="panel settings"><div className="panelhead"><h2>Story settings</h2><button className="ghost" onClick={() => setShowSettings(false)}>✕</button></div><label>Time mode<select value={modeSetting} onChange={e => { setModeSetting(e.target.value); if (e.target.value !== 'auto') setMode(e.target.value); }}><option value="auto">Automatic — follow local time</option><option value="awake">Awake</option><option value="evening">Winding down</option><option value="bedtime">Bedtime</option></select></label><p className="hint">Automatic schedule: Awake 07:00–19:59 · Winding down 20:00–21:59 · Bedtime 22:00–06:59. Uses your device’s local time.</p><label>Narrator style<select value={voice} onChange={e => setVoice(e.target.value)}><option>Warm fireside storyteller</option><option>Velvet audiobook narrator</option><option>Ethereal fantasy guide</option><option>Wise mentor</option><option>Gentle companion</option></select></label><label>Narration speed <span className="rangevalue">{rate.toFixed(1)}×</span><input type="range" min="0.7" max="1.2" step="0.05" value={rate} onChange={e => setRate(Number(e.target.value))}/></label><p className="hint">Narration uses the voices available on your device. Style choices adjust delivery; they are not separate AI-generated voices.</p></section>}
    <section className="storycard"><div className="chapterline"><span>CHAPTER 01</span><span>✦ &nbsp; THE BEGINNING</span></div><h2>{scene.title}</h2><p className="storytext">{scene.text}</p><div className="audioactions"><button className="audio" onClick={speak}>{speaking ? 'Ⅱ  Pause narration' : '▶  Listen to this scene'}</button><span className="hint">Device voice · {mode === 'bedtime' ? 'slow pace' : 'standard pace'}</span></div><div className="divider"/><div className="choicehead"><span>WHAT WILL YOU DO?</span><span className="hint">{mode === 'bedtime' ? '2 gentle choices' : 'Choose your path'}</span></div><div className="choices">{generating && <p className="hint">✧ The story is unfolding…</p>}{choices.map((c, i) => <button className="choice" key={c.label} disabled={generating} onClick={() => choose(c)}><span className="choiceletter">{c.label.slice(0, 1)}</span><span>{c.label.slice(3)}</span><span className="chevron">›</span></button>)}</div><div className="savebar"><button className="primary" onClick={save}>Save progress</button><button className="secondary" onClick={reset}>New journey</button>{saved && <span className="saved">Saved on this device ✓</span>}</div></section>
    <section className="panel memory"><div className="panelhead"><h2>Your story so far</h2><span className="count">{memories.length} memories</span></div>{memories.length ? <ul>{memories.slice(-5).reverse().map((m, i) => <li key={i}><span>✧</span>{m}</li>)}</ul> : <p className="hint">Your choices will leave their mark here. Your progress is stored on this device when you save.</p>}</section>
<section className="panel memory">
  <div className="panelhead">
    <h2>Elowen’s bond</h2>
    <span className="count">{elowenBond}%</span>
  </div>
  <div className="bondtrack">
    <div className="bondfill" style={{ width: `${elowenBond}%` }} />
  </div>
  <p className="hint">Your choices shape the trust between you and Elowen.</p>
</section>    <footer><span>✧ DREAMBOUND</span><p>A world that remembers your choices.</p><small>Prototype · Progress is stored locally in this browser.</small></footer>
  </main>;
}
