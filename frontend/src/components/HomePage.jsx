import { AlertTriangle, Compass, Droplets, Flame, LocateFixed, MapPinned, Route, Waves, Zap } from 'lucide-react'

function LocationPanel({ location, setLocation, compact = false }) {
  return (
    <section className={compact ? 'location-card compact' : 'location-card'}>
      <div className="panel-heading">
        <Compass size={22} />
        <div>
          <h2>Selected Location</h2>
          <p>Use GPS or adjust manually.</p>
        </div>
      </div>
      {!compact && (
        <div className="coordinate-readout">
          <span>{Number(location.latitude).toFixed(4)} lat</span>
          <span>{Number(location.longitude).toFixed(4)} lon</span>
        </div>
      )}
      <label>
        Latitude
        <input
          type="number"
          value={location.latitude}
          step="0.0001"
          onChange={(event) => setLocation({ ...location, latitude: event.target.value })}
        />
      </label>
      <label>
        Longitude
        <input
          type="number"
          value={location.longitude}
          step="0.0001"
          onChange={(event) => setLocation({ ...location, longitude: event.target.value })}
        />
      </label>
      <label>
        Earthquake depth estimate
        <input
          type="number"
          value={location.depth}
          min="0"
          max="700"
          onChange={(event) => setLocation({ ...location, depth: event.target.value })}
        />
      </label>
    </section>
  )
}

function ChoiceCard({ icon, title, description, label, onOpen, onLive, loading }) {
  return (
    <article className="choice-card">
      <div className="choice-topline">
        <div className="choice-icon">{icon}</div>
        <span>{label}</span>
      </div>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="choice-actions">
        <button type="button" onClick={onLive} disabled={loading}>
          <LocateFixed size={18} />
          Live + Open
        </button>
        <button className="secondary" type="button" onClick={onOpen} disabled={loading}>
          Analyze
        </button>
      </div>
    </article>
  )
}

function SignalTile({ title, value, detail }) {
  return (
    <article className="signal-tile">
      <span>{title}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  )
}

export function HomePage({
  location,
  setLocation,
  loading,
  onUseLocation,
  onOpenFlood,
  onOpenEarthquake,
  onOpenWildfire,
  onLiveFlood,
  onLiveEarthquake,
  onLiveWildfire,
}) {
  return (
    <section className="home-layout">
      <div className="home-shell">
        <section className="hero-command">
          <div className="hero-copy hero-copy-left">
            <p className="eyebrow">RiskRadar Command Center</p>
            <h1>Scan regional risk, lock a location, and launch response views from one surface.</h1>
            <p className="hero-text">
              This dashboard combines location targeting, hazard analysis, and route guidance into one operational home screen built for quick decisions.
            </p>
            <div className="hero-actions">
              <button type="button" onClick={onUseLocation} disabled={loading}>
                <LocateFixed size={18} />
                Sync My Location
              </button>
              <button className="secondary" type="button" onClick={onOpenFlood} disabled={loading}>
                <Waves size={18} />
                Open Flood View
              </button>
            </div>
            <section className="signal-strip">
              <SignalTile title="Coverage" value="3 hazard models" detail="Flood, earthquake, wildfire" />
              <SignalTile title="Input mode" value="GPS + manual" detail="Switch between live and typed coordinates" />
              <SignalTile title="Output" value="Risk + route" detail="Zones, scores, and safer exit guidance" />
            </section>
          </div>

          <aside className="hero-ops-card">
            <div className="ops-heading">
              <div>
                <p className="eyebrow">Field Setup</p>
                <h2>Target Selection</h2>
              </div>
              <span className="ops-status">{loading ? 'Running' : 'Standby'}</span>
            </div>
            <LocationPanel location={location} setLocation={setLocation} />
            <div className="ops-actions">
              <button className="secondary" type="button" onClick={onOpenEarthquake} disabled={loading}>
                <AlertTriangle size={18} />
                Seismic View
              </button>
              <button className="secondary" type="button" onClick={onOpenWildfire} disabled={loading}>
                <Flame size={18} />
                Fire View
              </button>
            </div>
            <div className="ops-footnote">
              <span><MapPinned size={16} /> Coordinates stay shared across all hazard views.</span>
              <span><Route size={16} /> High-risk results can request a safer route automatically.</span>
            </div>
          </aside>
        </section>

        <section className="home-hazard-section">
          <div className="home-section-heading">
            <div>
              <p className="eyebrow">Hazard Modules</p>
              <h2>Choose the analysis lane that matches the incident.</h2>
            </div>
            <p className="section-note">Each module keeps the same location context and switches the backend model underneath.</p>
          </div>

          <section className="choice-grid">
            <ChoiceCard
              icon={<Droplets size={30} />}
              title="Flood Situation"
              label="Water risk"
              description="Live rainfall, India regional flood-proneness, and trained Sentinel-1 model status."
              onOpen={onOpenFlood}
              onLive={onLiveFlood}
              loading={loading}
            />
            <ChoiceCard
              icon={<Zap size={30} />}
              title="Earthquake Prediction"
              label="Seismic risk"
              description="LSTM magnitude estimate using your pasted earthquake model and recent event sequence."
              onOpen={onOpenEarthquake}
              onLive={onLiveEarthquake}
              loading={loading}
            />
            <ChoiceCard
              icon={<Flame size={30} />}
              title="Wildfire Risk"
              label="Fire risk"
              description="Historical fire-grid model with regional priors for next-day hotspot risk and escape routing."
              onOpen={onOpenWildfire}
              onLive={onLiveWildfire}
              loading={loading}
            />
          </section>
        </section>
      </div>
    </section>
  )
}

export { LocationPanel }
