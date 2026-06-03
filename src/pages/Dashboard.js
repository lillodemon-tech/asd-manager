import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { MetricCard, Card, CardHeader, Badge, Avatar, getAvatarColor, getInitials, Loading } from '../components/UI'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [quoteScadenza, setQuoteScadenza] = useState([])
  const [ultimePresenze, setUltimePresenze] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [{ data: atlete }, { data: quote }, { data: allenamenti }] = await Promise.all([
        supabase.from('atlete').select('*'),
        supabase.from('quote').select('*, atlete(nome, cognome)'),
        supabase.from('allenamenti').select('id, data').order('data', { ascending: false }).limit(3),
      ])

      const totAtlete = atlete?.length || 0
      const quotePagate = quote?.filter(q => q.pagata).length || 0
      const quoteScad = quote?.filter(q => !q.pagata).slice(0, 3) || []

      let presenzeData = []
      if (allenamenti?.length) {
        const { data: pres } = await supabase.from('presenze').select('allenamento_id, presente').in('allenamento_id', allenamenti.map(a => a.id))
        presenzeData = allenamenti.map(a => {
          const tot = pres?.filter(p => p.allenamento_id === a.id) || []
          const presenti = tot.filter(p => p.presente).length
          return { data: a.data, presenti, totale: totAtlete }
        })
      }

      const mediaPresenza = presenzeData.length
        ? Math.round(presenzeData.reduce((acc, p) => acc + (p.totale ? p.presenti / p.totale : 0), 0) / presenzeData.length * 100)
        : 0

      setStats({ totAtlete, quotePagate, totQuote: quote?.length || 0, mediaPresenza })
      setQuoteScadenza(quoteScad)
      setUltimePresenze(presenzeData)
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <Loading />

  const mese = new Date().toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 20, fontWeight: 500 }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>Stagione 2025/26 · {mese}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        <MetricCard label="Atlete totali" value={stats.totAtlete} sub="nella rosa attiva" />
        <MetricCard label="Presenza media" value={`${stats.mediaPresenza}%`} sub={stats.mediaPresenza >= 75 ? 'Ottimo!' : 'Da migliorare'} subType={stats.mediaPresenza >= 75 ? 'good' : 'warn'} />
        <MetricCard label="Quote pagate" value={`${stats.quotePagate}/${stats.totQuote}`} sub={stats.totQuote - stats.quotePagate > 0 ? `${stats.totQuote - stats.quotePagate} in sospeso` : 'Tutto in regola'} subType={stats.totQuote - stats.quotePagate > 0 ? 'warn' : 'good'} />
        <MetricCard label="Prossimo allenamento" value="Giovedì" sub="Controlla il calendario" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card>
          <CardHeader title="Presenze ultimi allenamenti" badge={<Badge type="blue">{ultimePresenze.length} allenamenti</Badge>} />
          <div style={{ padding: '16px 20px' }}>
            {ultimePresenze.length === 0 && <p style={{ color: '#888', fontSize: 13 }}>Nessun allenamento registrato.</p>}
            {ultimePresenze.map((p, i) => (
              <div key={i} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                  <span style={{ color: '#666' }}>{new Date(p.data).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'short' })}</span>
                  <span style={{ fontWeight: 500 }}>{p.presenti}/{p.totale}</span>
                </div>
                <div style={{ height: 6, background: '#e8e8e4', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 3, background: p.totale ? (p.presenti / p.totale >= 0.7 ? '#185FA5' : '#E24B4A') : '#ccc', width: p.totale ? `${Math.round(p.presenti / p.totale * 100)}%` : '0%' }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Quote in sospeso" badge={<Badge type="amber">{quoteScadenza.length} atlete</Badge>} />
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                {['Atleta', 'Mese', 'Stato'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 20px', color: '#888', fontWeight: 400, fontSize: 12, borderBottom: '1px solid #e8e8e4' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {quoteScadenza.length === 0 && (
                <tr><td colSpan={3} style={{ padding: '16px 20px', color: '#888', fontSize: 13 }}>Tutte le quote sono pagate 🎉</td></tr>
              )}
              {quoteScadenza.map((q, i) => (
                <tr key={q.id}>
                  <td style={{ padding: '12px 20px', borderBottom: '1px solid #e8e8e4' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar initials={getInitials(q.atlete?.nome, q.atlete?.cognome)} color={getAvatarColor(i)} />
                      {q.atlete?.nome} {q.atlete?.cognome}
                    </div>
                  </td>
                  <td style={{ padding: '12px 20px', borderBottom: '1px solid #e8e8e4' }}>{q.mese}</td>
                  <td style={{ padding: '12px 20px', borderBottom: '1px solid #e8e8e4' }}><Badge type="amber">Non pagata</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  )
}
