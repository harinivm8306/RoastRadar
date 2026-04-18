import { useState, useRef, useEffect } from 'react';
import { Target, Zap, ShieldAlert, Download, RefreshCw, Trophy } from 'lucide-react';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import { generateRoasts } from './roasts';

function App() {
  const [name, setName] = useState('');
  const [habits, setHabits] = useState({
    procrastinator: false,
    coffeeAddict: false,
    doomScroller: false,
    ghostsTexts: true
  });
  const [intensity, setIntensity] = useState(50); // 1 to 100

  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [reportReady, setReportReady] = useState(false);
  const [results, setResults] = useState(null);
  const radarRef = useRef(null);

  const startScan = () => {
    if (!name.trim()) {
      alert("Radar needs a target name!");
      return;
    }
    setScanning(true);
    setScanned(false);
    setReportReady(false);

    // Simulate scan time
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
      const generated = generateRoasts(name, habits, intensity);
      setResults(generated);

      if (generated.score >= 80) {
        triggerConfetti();
      }

      setTimeout(() => {
        setReportReady(true);
      }, 1500); // Wait for roasts to finish animating
    }, 3000);
  };

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#0fdb4f', '#ff2a2a']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#0fdb4f', '#ff2a2a']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const resetRadar = () => {
    setScanned(false);
    setResults(null);
    setScanning(false);
    setReportReady(false);
  };

  const downloadCard = () => {
    if (radarRef.current) {
      html2canvas(radarRef.current, {
        backgroundColor: '#030a05',
        scale: 2,
        logging: false,
        useCORS: true,
        allowTaint: true,
        scrollX: -window.scrollX,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.offsetWidth,
        windowHeight: document.documentElement.offsetHeight,
        onclone: (clonedDoc) => {
          const btn = clonedDoc.getElementById('export-btn');
          if (btn) btn.style.display = 'none';

          // Force styles for clean capture
          const elements = clonedDoc.getElementsByClassName('glass-panel');
          for (let i = 0; i < elements.length; i++) {
            elements[i].style.overflow = 'visible';
            elements[i].style.height = 'auto';
          }
        }
      }).then(canvas => {
        const link = document.createElement('a');
        link.download = `roast-radar-${name}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="neon-text" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
          <Target style={{ display: 'inline', verticalAlign: 'middle', marginRight: '10px' }} size={48} />
          RoastRadar
        </h1>
        <p style={{ color: 'var(--radar-green-dark)', textTransform: 'uppercase', letterSpacing: '3px' }}>
          Scanning How Roastable You Are
        </p>
      </header>

      <div className="main-grid">
        {/* Left Column: UI Controls & Radar */}
        <div className="glass-panel" style={{ padding: '2rem' }}>

          <div className="radar-container" style={{ marginBottom: '2rem' }}>
            <div className="radar-grid"></div>
            <div className="radar-circles"></div>
            <div className={`radar-sweep ${scanning ? (intensity > 70 ? 'fast' : '') : ''}`} style={{
              animationPlayState: scanning ? 'running' : 'paused',
              display: (scanning || !scanned) ? 'block' : 'none'
            }}></div>

            {/* Blips */}
            {scanning && (
              <>
                <div className="blip" style={{ top: '30%', left: '40%' }}></div>
                <div className="blip" style={{ top: '60%', left: '70%', animationDelay: '0.5s' }}></div>
                <div className="blip" style={{ top: '70%', left: '25%', animationDelay: '1s' }}></div>
              </>
            )}

            {scanned && (
              <div className="explosion"></div>
            )}

            {scanned && results && (
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', zIndex: 20 }}>
                <h2 className="neon-text-red" style={{ fontSize: '3rem', margin: 0 }}>{results.score}</h2>
                <div style={{ fontSize: '0.8rem', textTransform: 'uppercase' }}>Roast Level</div>
              </div>
            )}
          </div>

          {!scanned && !scanning && (
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 className="neon-text" style={{ marginBottom: '1rem' }}><Zap size={18} style={{ verticalAlign: 'middle' }} /> TARGET ACQUISITION</h3>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter Target Name..."
                  value={name}
                  onChange={e => setName(e.target.value)}
                  maxLength={15}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h3 className="neon-text" style={{ marginBottom: '1rem' }}>KNOWN HABITS</h3>
                <div className="habit-item">
                  <span>Chronic Procrastinator</span>
                  <label className="toggle-switch">
                    <input type="checkbox" checked={habits.procrastinator} onChange={e => setHabits({ ...habits, procrastinator: e.target.checked })} />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="habit-item">
                  <span>Coffee Addict</span>
                  <label className="toggle-switch">
                    <input type="checkbox" checked={habits.coffeeAddict} onChange={e => setHabits({ ...habits, coffeeAddict: e.target.checked })} />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="habit-item">
                  <span>Doom Scroller</span>
                  <label className="toggle-switch">
                    <input type="checkbox" checked={habits.doomScroller} onChange={e => setHabits({ ...habits, doomScroller: e.target.checked })} />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="habit-item">
                  <span>Ghosts Texts</span>
                  <label className="toggle-switch">
                    <input type="checkbox" checked={habits.ghostsTexts} onChange={e => setHabits({ ...habits, ghostsTexts: e.target.checked })} />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 className={intensity > 70 ? 'neon-text-red' : 'neon-text'} style={{ marginBottom: '0.5rem' }}>
                  INTENSITY: {intensity > 80 ? 'NUCLEAR' : intensity > 40 ? 'SAVAGE' : 'MILD'}
                </h3>
                <input
                  type="range"
                  min="1" max="100"
                  value={intensity}
                  onChange={e => setIntensity(Number(e.target.value))}
                  className="intensity-slider"
                  style={{ background: intensity > 70 ? `linear-gradient(90deg, var(--radar-green), var(--nuclear-red) ${intensity}%)` : '' }}
                />
                <div className="intensity-labels">
                  <span>MILD</span>
                  <span>NUCLEAR</span>
                </div>
              </div>

              <button className={`btn ${intensity > 70 ? 'btn-red' : ''}`} style={{ width: '100%', padding: '15px' }} onClick={startScan}>
                INITIALIZE SCAN
              </button>
            </div>
          )}

          {scanning && (
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <h2 className={intensity > 70 ? 'neon-text-red' : 'neon-text'} style={{ animation: 'pulse 1s infinite' }}>
                SCANNING TARGET...
              </h2>
              <p style={{ marginTop: '1rem', color: 'var(--radar-green-dark)' }}>Analyzing digital footprint and psychological weaknesses...</p>
            </div>
          )}

          {scanned && (
            <button className="btn" style={{ width: '100%', marginTop: '20px' }} onClick={resetRadar}>
              <RefreshCw size={18} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> SCAN NEW TARGET
            </button>
          )}

        </div>

        {/* Right Column: Results */}
        <div className="glass-panel" style={{ padding: '2rem' }} ref={radarRef}>
          <h2 className="neon-text" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
            <ShieldAlert size={28} style={{ marginRight: '10px' }} />
            ANALYSIS REPORT
          </h2>

          {!scanned && !scanning && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70%', opacity: 0.5 }}>
              <Target size={64} style={{ marginBottom: '1rem' }} />
              <p>WAITING FOR TARGET DATA...</p>
            </div>
          )}

          {scanning && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.7 }}>
              <div className="roast-line" style={{ animationDelay: '0.5s' }}>Detecting aura...</div>
              <div className="roast-line" style={{ animationDelay: '1s' }}>Evaluating life choices...</div>
              <div className="roast-line" style={{ animationDelay: '1.5s' }}>Accessing embarrassing memories...</div>
              <div className="roast-line" style={{ animationDelay: '2s' }}>Calculating roastability index...</div>
            </div>
          )}

          {scanned && results && (
            <div className="results-content">
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '0.5rem', color: 'var(--bg-color)', background: 'var(--radar-green)', display: 'inline-block', padding: '2px 10px' }}>
                  TARGET: {name.toUpperCase()}
                </h3>
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>ROAST LEVEL</span>
                    <span className={results.score > 80 ? 'neon-text-red' : 'neon-text'}>{results.score}/100</span>
                  </div>
                  <div className="gauge-container">
                    <div className="gauge-fill" style={{ width: `${results.score}%`, transition: reportReady ? 'none' : 'width 1s ease-in-out' }}></div>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 className="neon-text" style={{ marginBottom: '1rem' }}>IDENTIFIED WEAK SPOT</h3>
                <div className="neon-border" style={{ padding: '15px', background: 'rgba(15, 219, 79, 0.05)' }}>
                  {results.weakSpot}
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 className="neon-text" style={{ marginBottom: '1rem' }}>TERMINAL READOUT</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {results.lines.map((line, idx) => (
                    <div key={idx} className="roast-line" style={reportReady ? { animation: 'none', opacity: 1, transform: 'none' } : { animationDelay: `${idx * 0.2}s` }}>
                      &gt;_ {line}
                    </div>
                  ))}
                </div>
              </div>

              {reportReady && (
                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }} id="export-btn">
                  <button className="btn" style={{ flex: 1 }} onClick={downloadCard}>
                    <Download size={18} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> EXPORT REPORT
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

export default App;
