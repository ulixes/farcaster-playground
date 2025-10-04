import { useState } from 'react'
import { useAccount, useWalletClient } from 'wagmi'
import { ConnectKitButton } from 'connectkit'

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0a0a0a',
    color: '#e0e0e0',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    padding: '20px',
    borderBottom: '1px solid #222',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: '20px',
    fontWeight: '600',
    margin: 0,
  },
  main: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '0 20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    marginTop: '24px',
  },
  card: {
    background: '#111',
    border: '1px solid #222',
    borderRadius: '12px',
    padding: '24px',
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '500',
    marginBottom: '16px',
    color: '#fff',
  },
  input: {
    width: 'calc(100% - 24px)',
    padding: '12px',
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '8px',
    color: '#e0e0e0',
    fontSize: '14px',
    marginBottom: '12px',
    boxSizing: 'border-box',
  },
  button: {
    width: 'calc(100% - 24px)',
    padding: '12px 24px',
    background: '#3396ff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
    boxSizing: 'border-box',
  },
  buttonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  success: {
    background: '#1a3a1a',
    border: '1px solid #4ade80',
    borderRadius: '8px',
    padding: '16px',
    marginTop: '16px',
  },
  error: {
    background: '#3a1a1a',
    border: '1px solid #ff6b6b',
    borderRadius: '8px',
    padding: '16px',
    marginTop: '16px',
  },
  successText: {
    color: '#4ade80',
    fontSize: '14px',
    margin: 0,
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: '13px',
    margin: 0,
    lineHeight: '1.6',
  },
  label: {
    display: 'block',
    fontSize: '13px',
    color: '#888',
    marginBottom: '8px',
  },
}

export default function App() {
  const { address, isConnected } = useAccount()
  const { data: walletClient } = useWalletClient()

  const [sectionOneData, setSectionOneData] = useState('')
  const [sectionTwoData, setSectionTwoData] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState(null)

  const handleSectionOneAction = async () => {
    if (!isConnected) {
      setError('Please connect your wallet first')
      return
    }

    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      // Add your logic here
      console.log('Section One Action:', sectionOneData)
      setSuccess('Action completed successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Farcaster Playground</h1>
        <ConnectKitButton />
      </header>

      <main style={styles.main}>
        {!isConnected && (
          <div style={{
            ...styles.card,
            textAlign: 'center',
            padding: '40px',
          }}>
            <div style={{ fontSize: '24px', marginBottom: '16px' }}>👋</div>
            <h2 style={{ fontSize: '18px', marginBottom: '12px', color: '#fff' }}>
              Welcome to Farcaster Playground
            </h2>
            <p style={{ color: '#888', marginBottom: '24px' }}>
              Connect your wallet to get started
            </p>
          </div>
        )}

        {isConnected && (
          <>
            <div style={{
              background: '#1a2a1a',
              border: '1px solid #4ade80',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '24px',
            }}>
              <div style={{ fontSize: '11px', color: '#4ade80', marginBottom: '4px' }}>
                Wallet Connected
              </div>
              <div style={{ fontFamily: 'monospace', fontSize: '12px', color: '#e0e0e0' }}>
                {address}
              </div>
            </div>

            <div style={styles.grid}>
              {/* Section One */}
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>Section One</h2>

                <label style={styles.label}>Input Field</label>
                <input
                  type="text"
                  style={styles.input}
                  placeholder="Enter something..."
                  value={sectionOneData}
                  onChange={(e) => setSectionOneData(e.target.value)}
                />

                <button
                  style={{
                    ...styles.button,
                    ...(loading || !sectionOneData ? styles.buttonDisabled : {}),
                  }}
                  onClick={handleSectionOneAction}
                  disabled={loading || !sectionOneData}
                >
                  {loading ? 'Processing...' : 'Execute Action'}
                </button>

                {success && (
                  <div style={styles.success}>
                    <p style={styles.successText}>{success}</p>
                  </div>
                )}

                {error && (
                  <div style={styles.error}>
                    <p style={styles.errorText}>{error}</p>
                  </div>
                )}
              </div>

              {/* Section Two */}
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>Section Two</h2>

                <label style={styles.label}>Another Input</label>
                <input
                  type="text"
                  style={styles.input}
                  placeholder="Enter something else..."
                  value={sectionTwoData}
                  onChange={(e) => setSectionTwoData(e.target.value)}
                />

                <button
                  style={{
                    ...styles.button,
                    background: '#6b4ade',
                  }}
                >
                  Another Action
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
