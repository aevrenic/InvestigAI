import { useState, useEffect } from 'react'

function App() {
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/api/hello')
            .then(r => r.json())
            .then(d => setMessage(d.message))
            .catch(() => setMessage('Backend not reachable – start the server!'))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Inter, system-ui, sans-serif',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
            color: '#f8fafc',
        }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 900, margin: 0, letterSpacing: '-0.04em' }}>
                🌐 DataWeb
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#94a3b8', marginTop: 8 }}>
                Hackathon Starter · React + Vite + Express
            </p>
            <div style={{
                marginTop: 32,
                padding: '16px 28px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: '1rem',
            }}>
                {loading ? '⏳ Connecting to backend…' : `✅ ${message}`}
            </div>
            <div style={{ marginTop: 48, display: 'flex', gap: 16 }}>
                {[
                    ['Frontend', 'http://localhost:5173', '#3b82f6'],
                    ['Backend', 'http://localhost:5000', '#10b981'],
                    ['Health', 'http://localhost:5000/health', '#f59e0b'],
                ].map(([label, url, color]) => (
                    <a key={label} href={url} target="_blank" rel="noreferrer" style={{
                        padding: '8px 18px', borderRadius: 8, textDecoration: 'none',
                        background: color + '22', border: `1px solid ${color}55`,
                        color, fontSize: 13, fontWeight: 600,
                    }}>
                        {label} ↗
                    </a>
                ))}
            </div>
        </div>
    )
}

export default App
