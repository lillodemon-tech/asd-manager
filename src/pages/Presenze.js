import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Badge, Avatar, Card, CardHeader, Btn, PageHeader, Loading, Modal, Input, getAvatarColor, getInitials } from '../components/UI'

export default function Presenze() {
  const [atlete, setAtlete] = useState([])
  const [allenamenti, setAllenamenti] = useState([])
  const [presenze, setPresenze] = useState({})
  const [loading, setLoading] = useState(true)
  const [modalNuovo, setModalNuovo] = useState(false)
  const [nuovaData, setNuovaData] = useState('')

  async function load() {
    const [{ data: atl }, { data: all }] = await Promise.all([
      supabase.from('atlete').select('*').order('cognome'),
      supabase.from('allenamenti').select('*').order('data', { ascending: false }).limit(6),
    ])
    setAtlete(atl || [])
    setAllenamenti(all || [])

    if (all?.length && atl?.length) {
      const { data: pres } = await supabase.from('presenze').select('*').in('allenamento_id', all.map(a => a.id))
      const map = {}
      pres?.forEach(p => { map[`${p.atleta_id}_${p.allenamento_id}`] = p.presente })
      setPresenze(map)
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function togglePresenza(atletaId, allenamentoId) {
    const key = `${atletaId}_${allenamentoId}`
    const corrente = presenze[key] || false
    setPresenze(p => ({ ...p, [key]: !corrente }))
    await supabase.from('presenze').upsert({ atleta_id: atletaId, allenamento_id: allenamentoId, presente: !corrente }, { onConflict: 'atleta_id,allenamento_id' })
  }

  async function aggiungiAllenamento(e) {
    e.preventDefault()
    if (!nuovaData) return
    await supabase.from('allenamenti').insert({ data: nuovaData })
    setModalNuovo(false)
    setNuovaData('')
    load()
  }

  async function eliminaAllenamento(id) {
    if (!window.confirm('Eliminare questo allenamento?')) return
    await supabase.from('allenamenti').delete().eq('id', id)
    load()
  }

  if (loading) return <Loading />

  return (
    <div>
      <PageHeader
        title="Presenze"
        sub="Clicca sui pallini per segnare presenza/assenza"
        action={<Btn primary onClick={() => setModalNuovo(true)}>+ Nuovo allenamento</Btn>}
      />

      <Card>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '10px 20px', color: '#888', fontWeight: 400, fontSize: 12, borderBottom: '1px solid #e8e8e4', minWidth: 180 }}>Atleta</th>
                {allenamenti.map(all => (
                  <th key={all.id} style={{ padding: '10px 12px', color: '#888', fontWeight: 400, fontSize: 12, borderBottom: '1px solid #e8e8e4', textAlign: 'center', minWidth: 80 }}>
                    <div>{new Date(all.data).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })}</div>
                    <button onClick={() => eliminaAllenamento(all.id)} style={{ background: 'none', border: 'none', color: '#ccc', fontSize: 11, cursor: 'pointer', marginTop: 2 }}>✕</button>
                  </th>
                ))}
                <th style={{ padding: '10px 12px', color: '#888', fontWeight: 400, fontSize: 12, borderBottom: '1px solid #e8e8e4', textAlign: 'center' }}>Totale</th>
              </tr>
            </thead>
            <tbody>
              {atlete.length === 0 && (
                <tr><td colSpan={allenamenti.length + 2} style={{ padding: 20, textAlign: 'center', color: '#888' }}>Nessuna atleta nella rosa.</td></tr>
              )}
              {atlete.map((a, i) => {
                const totPresenti = allenamenti.filter(all => presenze[`${a.id}_${all.id}`]).length
                const totAll = allenamenti.length
                return (
                  <tr key={a.id}
                    onMouseEnter={e => e.currentTarget.style.background = '#f9f9f7'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '12px 20px', borderBottom: '1px solid #e8e8e4' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Avatar initials={getInitials(a.nome, a.cognome)} color={getAvatarColor(i)} />
                        {a.nome} {a.cognome}
                      </div>
                    </td>
                    {allenamenti.map(all => {
                      const presente = presenze[`${a.id}_${all.id}`] || false
                      return (
                        <td key={all.id} style={{ padding: '12px', borderBottom: '1px solid #e8e8e4', textAlign: 'center' }}>
                          <button onClick={() => togglePresenza(a.id, all.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                            <div style={{ width: 14, height: 14, borderRadius: '50%', background: presente ? '#1D9E75' : '#E24B4A', margin: 'auto' }} />
                          </button>
                        </td>
                      )
                    })}
                    <td style={{ padding: '12px', borderBottom: '1px solid #e8e8e4', textAlign: 'center' }}>
                      <Badge type={totPresenti === totAll ? 'green' : totPresenti >= totAll * 0.6 ? 'amber' : 'red'}>
                        {totPresenti}/{totAll}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {modalNuovo && (
        <Modal title="Nuovo allenamento" onClose={() => setModalNuovo(false)}>
          <form onSubmit={aggiungiAllenamento}>
            <Input label="Data allenamento" type="date" value={nuovaData} onChange={e => setNuovaData(e.target.value)} required />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
              <Btn onClick={() => setModalNuovo(false)}>Annulla</Btn>
              <button type="submit" style={{ padding: '7px 16px', background: '#185FA5', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, cursor: 'pointer' }}>Aggiungi</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
