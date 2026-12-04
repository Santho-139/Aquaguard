
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  // Maintenance records
  const [cleaningDates, setCleaningDates] = useState(() => {
    const saved = localStorage.getItem('aquaguard-cleaning-dates')
    return saved ? JSON.parse(saved) : {
      mesh: null,
      grease: null,
      settling: null
    }
  })

  // Water level
  const [waterLevel, setWaterLevel] = useState(() => {
    const saved = localStorage.getItem('aquaguard-water-level')
    return saved !== null ? Number(saved) : 45
  })

  // Water flow rate
  const [waterFlow, setWaterFlow] = useState(() => {
    const saved = localStorage.getItem('aquaguard-water-flow')
    return saved !== null ? Number(saved) : 2.5
  })

  // Water quality readings (demo values)
  const [phValue, setPhValue] = useState(7.0)
  const [turbidity, setTurbidity] = useState(3.0)
  const [tdsValue, setTdsValue] = useState(450)

  // Water saving calculator
  const [dailyReuse, setDailyReuse] = useState(80)

  // Sample usage data
  const usageData = [
    { day: 'Previous Day', litres: 90 },
    { day: 'Yesterday', litres: 100 },
    { day: 'Today', litres: 120 }
  ]

  // Configured demonstration thresholds
  const phNormal = phValue >= 6.5 && phValue <= 8.5
  const turbidityNormal = turbidity <= 5
  const tdsNormal = tdsValue <= 1000

  // Water level status
  const waterLevelStatus =
    waterLevel >= 95
      ? 'Overflow Risk'
      : waterLevel >= 80
      ? 'High Water Level'
      : waterLevel < 20
      ? 'Low Water Level'
      : 'Normal Water Level'

  // Water flow status
  const waterFlowStatus =
    waterFlow === 0
      ? 'No Water Flow'
      : waterFlow < 0.5
      ? 'Low Water Flow'
      : 'Normal Water Flow'

  // Quality decision based on all three readings
  const waterQualityOK =
    phNormal && turbidityNormal && tdsNormal

  const reuseStatus = waterQualityOK
    ? 'Meets Demo Irrigation Screening Limits'
    : 'Needs Further Treatment'

  // Number of active alerts
  const alertCount =
    (waterLevel >= 80 ? 1 : 0) +
    (waterFlow < 0.5 ? 1 : 0) +
    (!phNormal ? 1 : 0) +
    (!turbidityNormal ? 1 : 0) +
    (!tdsNormal ? 1 : 0)

  // Save maintenance records
  useEffect(() => {
    localStorage.setItem(
      'aquaguard-cleaning-dates',
      JSON.stringify(cleaningDates)
    )
  }, [cleaningDates])

  // Save water level
  useEffect(() => {
    localStorage.setItem(
      'aquaguard-water-level',
      String(waterLevel)
    )
  }, [waterLevel])

  // Save water flow
  useEffect(() => {
    localStorage.setItem(
      'aquaguard-water-flow',
      String(waterFlow)
    )
  }, [waterFlow])

  // Mark filter as cleaned
  function markCleaned(filter) {
    const today = new Date().toLocaleDateString()

    setCleaningDates(previous => ({
      ...previous,
      [filter]: today
    }))
  }

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>💧 AQUAGUARD</h2>
        <p className="tagline">GREYWATER MANAGEMENT</p>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#water-monitoring">Water Monitoring</a>
          <a href="#water-quality">Water Quality</a>
          <a href="#reuse-decision">Reuse Decision</a>
          <a href="#water-saving">Water Saving Calculator</a>
          <a href="#analytics">Water Analytics</a>
          <a href="#maintenance">Maintenance</a>
          <a href="#usage-history">Usage History</a>
          <a href="#alerts">Alerts</a>
        </nav>

        <p className="sidebar-footer">Household Unit</p>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content" id="dashboard">

        <header>
          <div>
            <h1>AQUAGUARD Dashboard</h1>
            <p>Household Greywater Monitoring System</p>
          </div>
          <span className="status">● Monitoring Dashboard</span>
        </header>

        {/* WELCOME */}
        <section className="welcome">
          <h2>Welcome to AQUAGUARD!</h2>
          <p>
            Monitor household greywater flow, tank level and
            water quality for responsible reuse.
          </p>
        </section>

        {/* WATER MONITORING */}
        <section className="info-section" id="water-monitoring">
          <h2>💧 Water Monitoring</h2>
          <p>Monitor the water level and flow rate.</p>

          <div className="cards">

            {/* WATER LEVEL */}
            <div className="card">
              <h3>Water Level</h3>
              <h2>{waterLevel}%</h2>

              <input
                type="range"
                min="0"
                max="100"
                value={waterLevel}
                onChange={e =>
                  setWaterLevel(Number(e.target.value))
                }
              />

              <div className="water-progress">
                <div
                  className="water-progress-fill"
                  style={{ width: `${waterLevel}%` }}
                />
              </div>

              <h3>{waterLevelStatus}</h3>

              <p>
                {waterLevel >= 95
                  ? 'Critical: Take action to prevent tank overflow.'
                  : waterLevel >= 80
                  ? 'Warning: Tank is nearly full.'
                  : waterLevel < 20
                  ? 'Warning: Water level is too low.'
                  : 'Tank water level is within the configured range.'}
              </p>
            </div>

            {/* WATER FLOW */}
            <div className="card">
              <h3>Water Flow Rate</h3>
              <h2>{waterFlow.toFixed(1)} L/min</h2>

              <input
                type="range"
                min="0"
                max="10"
                step="0.1"
                value={waterFlow}
                onChange={e =>
                  setWaterFlow(Number(e.target.value))
                }
              />

              <h3>{waterFlowStatus}</h3>

              <p>
                {waterFlow === 0
                  ? 'No water flow detected. Check the pipeline.'
                  : waterFlow < 0.5
                  ? 'Water flow is very low. Check for blockage.'
                  : 'Water is flowing through the system.'}
              </p>
            </div>

            {/* ALERT SUMMARY */}
            <div className="card">
              <h3>🔔 Active Alerts</h3>
              <h2>{alertCount}</h2>
              <p>
                {alertCount === 0
                  ? 'No active alerts.'
                  : 'Please check the warning messages in Alerts.'}
              </p>
            </div>

            {/* MAINTENANCE SUMMARY */}
            <div className="card">
              <h3>🛠️ Maintenance</h3>
              <h2>
                {Object.values(cleaningDates).filter(
                  date => date !== null
                ).length}/3
              </h2>
              <p>Filters cleaned and recorded.</p>
            </div>

          </div>
        </section>

        {/* WATER QUALITY */}
        <section className="info-section" id="water-quality">
          <h2>🧪 Water Quality Monitoring</h2>
          <p>Check pH, turbidity and dissolved salts.</p>

          <div className="cards">

            {/* PH */}
            <div className="card">
              <h3>pH Level</h3>
              <h2>{phValue.toFixed(1)}</h2>

              <input
                type="range"
                min="0"
                max="14"
                step="0.1"
                value={phValue}
                onChange={e =>
                  setPhValue(Number(e.target.value))
                }
              />

              <h3>{phNormal ? 'Normal' : 'Abnormal'}</h3>

              <p>
                {phNormal
                  ? 'pH is within the configured range (6.5–8.5).'
                  : '⚠️ Abnormal pH! Needs further treatment.'}
              </p>
            </div>

            {/* TURBIDITY */}
            <div className="card">
              <h3>Turbidity</h3>
              <h2>{turbidity.toFixed(1)} NTU</h2>

              <input
                type="range"
                min="0"
                max="20"
                step="0.5"
                value={turbidity}
                onChange={e =>
                  setTurbidity(Number(e.target.value))
                }
              />

              <h3>{turbidityNormal ? 'Normal' : 'Abnormal'}</h3>

              <p>
                {turbidityNormal
                  ? 'Within the configured demonstration limit (5 NTU).'
                  : '⚠️ High turbidity! Needs further treatment.'}
              </p>
            </div>

            {/* DISSOLVED SALTS / TDS */}
            <div className="card">
              <h3>Dissolved Salts (TDS)</h3>
              <h2>{tdsValue} ppm</h2>

              <input
                type="range"
                min="0"
                max="3000"
                step="10"
                value={tdsValue}
                onChange={e =>
                  setTdsValue(Number(e.target.value))
                }
              />

              <h3>{tdsNormal ? 'Within Demo Limit' : 'High TDS'}</h3>

              <p>
                {tdsNormal
                  ? 'TDS is within the configured demonstration limit.'
                  : '⚠️ High dissolved salts! Further assessment and treatment needed.'}
              </p>
            </div>

          </div>

          <p>
            Note: These are simulated readings for testing the
            dashboard. Actual values require suitable sensors.
          </p>
        </section>

        {/* AUTOMATIC REUSE DECISION */}
        <section className="info-section" id="reuse-decision">
          <h2>♻️ Automatic Water Usage Decision</h2>

          <p>
            The system checks pH, turbidity and dissolved salts
            before suggesting irrigation reuse.
          </p>

          <div className="card">
            <h3>Water Quality Result</h3>

            <h2 style={{
              color: waterQualityOK ? 'green' : 'red'
            }}>
              {reuseStatus}
            </h2>

            <p>
              {waterQualityOK
                ? 'All three readings meet the configured demonstration thresholds. Further testing is still required before actual reuse.'
                : 'One or more readings are outside the configured limits. Direct the water for further treatment and reassessment.'}
            </p>

            <div className="maintenance-item">
              <p>pH: {phNormal ? 'Normal' : 'Abnormal'}</p>
              <p>Turbidity: {turbidityNormal ? 'Normal' : 'Abnormal'}</p>
              <p>TDS: {tdsNormal ? 'Within demo limit' : 'High'}</p>
            </div>

            <h3>Suggested Flow Direction</h3>

            <h2>
              {waterQualityOK
                ? '➡️ Reuse Assessment / Storage'
                : '🔄 Return for Further Treatment'}
            </h2>
          </div>
        </section>

        {/* WATER SAVING CALCULATOR */}
        <section className="info-section" id="water-saving">
          <h2>💧 Water Saving Calculator</h2>
          <p>Estimate household freshwater savings.</p>

          <div className="card">
            <h3>Daily Greywater Reused</h3>
            <h2>{dailyReuse} Litres</h2>

            <input
              type="range"
              min="0"
              max="500"
              step="10"
              value={dailyReuse}
              onChange={e =>
                setDailyReuse(Number(e.target.value))
              }
            />

            <div className="maintenance-item">
              <h3>Daily Water Saved</h3>
              <h2>{dailyReuse} L</h2>
            </div>

            <div className="maintenance-item">
              <h3>Monthly Water Saved</h3>
              <h2>{dailyReuse * 30} L</h2>
            </div>

            <div className="maintenance-item">
              <h3>Yearly Water Saved</h3>
              <h2>{dailyReuse * 365} L</h2>
            </div>
          </div>
        </section>

        {/* ANALYTICS */}
        <section className="info-section" id="analytics">
          <h2>📊 Water Usage Analytics</h2>

          <div className="card">
            {usageData.map(item => (
              <div
                key={item.day}
                style={{ marginBottom: '20px' }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <strong>{item.day}</strong>
                  <strong>{item.litres} Litres</strong>
                </div>

                <div className="water-progress">
                  <div
                    className="water-progress-fill"
                    style={{
                      width: `${(item.litres / 150) * 100}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p>
            Total collected: {
              usageData.reduce(
                (total, item) => total + item.litres, 0
              )
            } Litres
          </p>
        </section>

        {/* USAGE HISTORY */}
        <section className="info-section" id="usage-history">
          <h2>Water Usage History</h2>

          {[
            { day: 'Today', litres: 120 },
            { day: 'Yesterday', litres: 100 },
            { day: 'Previous Day', litres: 90 }
          ].map(item => (
            <div className="maintenance-item" key={item.day}>
              <div>
                <h3>{item.day}</h3>
                <p>Water collected</p>
              </div>
              <h3>{item.litres} Litres</h3>
            </div>
          ))}
        </section>

        {/* MAINTENANCE */}
        <section className="info-section" id="maintenance">
          <h2>🛠️ Filter Maintenance</h2>
          <p>Track household filter cleaning activities.</p>

          {[
            {
              id: 'mesh',
              name: 'Mesh Filter',
              description: 'Remove food particles and solid waste.'
            },
            {
              id: 'grease',
              name: 'Grease Trap',
              description: 'Check and remove accumulated grease.'
            },
            {
              id: 'settling',
              name: 'Settling Tank',
              description: 'Check and remove settled sludge.'
            }
          ].map(item => (
            <div className="maintenance-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p>
                  Last cleaned: {
                    cleaningDates[item.id] || 'Not recorded'
                  }
                </p>
              </div>

              <button onClick={() => markCleaned(item.id)}>
                Mark Cleaned
              </button>
            </div>
          ))}
        </section>

        {/* ALERTS */}
        <section className="info-section" id="alerts">
          <h2>🔔 Alerts and Notifications</h2>

          {waterLevel >= 95 && (
            <div className="maintenance-item">
              <h3>⚠️ Overflow Risk</h3>
              <p>Tank is nearly full. Check the outlet.</p>
            </div>
          )}

          {waterLevel >= 80 && waterLevel < 95 && (
            <div className="maintenance-item">
              <h3>⚠️ High Water Level</h3>
              <p>Check the tank to prevent overflow.</p>
            </div>
          )}

          {waterLevel < 20 && (
            <div className="maintenance-item">
              <h3>⚠️ Low Water Level</h3>
              <p>Tank water level is low.</p>
            </div>
          )}

          {waterFlow === 0 && (
            <div className="maintenance-item">
              <h3>⚠️ No Water Flow</h3>
              <p>Check the pipes and flow sensor.</p>
            </div>
          )}

          {waterFlow > 0 && waterFlow < 0.5 && (
            <div className="maintenance-item">
              <h3>⚠️ Low Water Flow</h3>
              <p>Check for possible pipe blockage.</p>
            </div>
          )}

          {!phNormal && (
            <div className="maintenance-item">
              <h3>⚠️ Abnormal pH</h3>
              <p>Water needs further treatment.</p>
            </div>
          )}

          {!turbidityNormal && (
            <div className="maintenance-item">
              <h3>⚠️ High Turbidity</h3>
              <p>Water needs further treatment.</p>
            </div>
          )}

          {!tdsNormal && (
            <div className="maintenance-item">
              <h3>⚠️ High Dissolved Salts</h3>
              <p>Further assessment and treatment are needed.</p>
            </div>
          )}

          {alertCount === 0 && (
            <p>✅ No active alerts in the current demo readings.</p>
          )}
        </section>

        {/* FOOTER */}
        <footer>
          AQUAGUARD © 2026 | Household Greywater Monitoring
        </footer>

      </main>
    </div>
  )
}

export default App
