import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Badge, Avatar, MetricCard, Card, CardHeader, Btn, Table, Tr, Td, PageHeader, Loading, Modal, Input, Select, getAvatarColor, getInitials } from '../components/UI'

const MESI = ['Ottobre 2025','Novembre 2025','Dicembre 2025','Gennaio 2026','Febbraio 2026','Marzo 2026','Aprile 2026','Maggio 2026','Giugno 2026'].map(m => ({ value: m, label: m }))
const METODI = ['Bonifico', 'Contante', 'Satispay', 'Altro'].map(m => ({ value: m, label: m }))

function QuotaModal({ atleta, onClose, onSave }) {
  const [form, setForm] = useState({ mese: '', importo: 60, metodo: 'Contante' })
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    await supabase.from('quote').upsert({
      atleta_id: atleta.id,
      mese: form.mese,
      importo: Number(form.importo),
      pagata: true,
      metodo: form.metodo,
      data_pagamento: new Date().toISOString().split('T')[0],
    }, { onConflict: 'atleta_id,mese' })
    onSave()
  }

  return (
    <Modal title={`Registra quota — ${atleta.nome} ${atleta.cognome}`} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <Select label="Mese" value={form.mese} onChange={set('mese')} options={MESI} required />
        <Input label="Importo (€)" type="number" value={form.importo} onChange={set('importo')} required />
        <Select label="Metodo di pagamento" value={form.metodo} onChange={set('metodo')} options={METODI} />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
          <Btn onClick={onClose}>Annulla</Btn>
          <button type="submit" style={{ padding: '7px 16px', background: '#185FA5', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, cursor: 'pointer' }}>Registra pagamento</button>
        </div>
      </form>
    </Modal>
  )
}

export default function Quote() {
  const [atlete, setAtlete] = useState([])
  const [quote, setQuote] = useState([])
  const [loading, setLoading] = useState(true)
  const [meseFiltro, setMeseFiltro] = useState(MESI[MESI.length - 1].value)
  const [modal, setModal] = useState(null)

  async function load() {
    const [{ data: atl }, { data: q }] = await Promise.all([
      supabase.from('atlete').select('*').order('cognome'),
      supabase.from('quote').select('*'),
    ])
    setAtlete(atl || [])
    setQuote(q || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function segnanonPagata(atletaId) {
    await supabase.from('quote').delete().match({ atleta_id: atletaId, mese: meseFiltro })
    load()
  }

  if (loading) return <Loading />

  const quoteMese = atlete.map((a, i) => {
    const q = quote.find(q => q.atleta_id === a.id && q.mese === meseFiltro)
    return { atleta: a, quota: q, index: i }
  })

  const pagate = quoteMese.filter(r => r.quota?.pagata).length
  const nonPagate = atlete.length - pagate
  const totIncassato = quoteMese.filter(r => r.quota?.pagata).reduce((sum, r) => sum + Number(r.quota?.importo || 0), 0)
  const totStagione = quote.filter(q => q.pagata).reduce((sum, q) => sum + Number(q.importo || 0), 0)

  return (
    <div>
      <PageHeader title="Quote associative" sub="Gestisci i pagamenti mensili" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
        <MetricCard label={`Incassato — ${meseFiltro}`} value={`€ ${totIncassato}`} sub={`${pagate} quote pagate`} subType="good" />
        <MetricCard label="Da incassare" value={`€ ${nonPagate * 60}`} sub={`${nonPagate} atlete in sospeso`} subType={nonPagate > 0 ? 'warn' : 'good'} />
        <MetricCard label="Totale stagione" value={`€ ${totStagione}`} sub="Tutte le quote pagate" subType="good" />
      </div>

      <Card>
        <CardHeader
          title="Stato quote"
          badge={
            <select value={meseFiltro} onChange={e => setMeseFiltro(e.target.value)}
              style={{ fontSize: 13, border: '1px solid #ddd', borderRadius: 8, padding: '4px 8px', background: '#fff' }}>
              {MESI.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
          }
        />
        <Table headers={['Atleta', 'Importo', 'Data pagamento', 'Metodo', 'Stato', '']}>
          {atlete.length === 0 && (
            <tr><td colSpan={6} style={{ padding: 20, textAlign: 'center', color: '#888' }}>Nessuna atleta nella rosa.</td></tr>
          )}
          {quoteMese.map(({ atleta: a, quota: q, index }) => (
            <Tr key={a.id}>
              <Td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Avatar initials={getInitials(a.nome, a.cognome)} color={getAvatarColor(index)} />
                  <span style={{ fontWeight: 500 }}>{a.nome} {a.cognome}</span>
                </div>
              </Td>
              <Td>{q ? `€ ${q.importo}` : '—'}</Td>
              <Td>{q?.data_pagamento ? new Date(q.data_pagamento).toLocaleDateString('it-IT') : '—'}</Td>
              <Td>{q?.metodo || '—'}</Td>
              <Td><Badge type={q?.pagata ? 'green' : 'red'}>{q?.pagata ? 'Pagata' : 'Non pagata'}</Badge></Td>
              <Td>
                <div style={{ display: 'flex', gap: 6 }}>
                  {!q?.pagata && <Btn small onClick={() => setModal(a)}>✅ Registra</Btn>}
                  {q?.pagata && <Btn small onClick={() => segnanonPagata(a.id)}>↩️ Annulla</Btn>}
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      </Card>

      {modal && (
        <QuotaModal atleta={modal} onClose={() => setModal(null)} onSave={() => { setModal(null); load() }} />
      )}
    </div>
  )
}
