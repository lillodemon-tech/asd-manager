import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Badge, Avatar, Card, CardHeader, Btn, Table, Tr, Td, Modal, Input, Select, PageHeader, Loading, getAvatarColor, getInitials } from '../components/UI'

const RUOLI = ['Palleggiatrice', 'Schiacciatrice', 'Centrale', 'Opposta', 'Libero'].map(r => ({ value: r, label: r }))

function AtletaModal({ onClose, onSave, atleta }) {
  const [form, setForm] = useState(atleta || { nome: '', cognome: '', ruolo: '', data_nascita: '', email: '', telefono: '' })
  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    if (atleta) {
      await supabase.from('atlete').update(form).eq('id', atleta.id)
    } else {
      await supabase.from('atlete').insert(form)
    }
    onSave()
  }

  return (
    <Modal title={atleta ? 'Modifica atleta' : 'Nuova atleta'} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <Input label="Nome" value={form.nome} onChange={set('nome')} required />
          <Input label="Cognome" value={form.cognome} onChange={set('cognome')} required />
        </div>
        <Select label="Ruolo" value={form.ruolo} onChange={set('ruolo')} options={RUOLI} />
        <Input label="Data di nascita" type="date" value={form.data_nascita} onChange={set('data_nascita')} />
        <Input label="Email" type="email" value={form.email} onChange={set('email')} />
        <Input label="Telefono" value={form.telefono} onChange={set('telefono')} />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
          <Btn onClick={onClose}>Annulla</Btn>
          <Btn primary><button type="submit" style={{ background: 'none', border: 'none', color: 'inherit', fontSize: 13, cursor: 'pointer', padding: 0 }}>Salva</button></Btn>
        </div>
      </form>
    </Modal>
  )
}

export default function Rosa() {
  const [atlete, setAtlete] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)

  async function load() {
    const { data } = await supabase.from('atlete').select('*').order('cognome')
    setAtlete(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function elimina(id) {
    if (!window.confirm('Eliminare questa atleta?')) return
    await supabase.from('atlete').delete().eq('id', id)
    load()
  }

  if (loading) return <Loading />

  return (
    <div>
      <PageHeader
        title="Rosa atleti"
        sub={`${atlete.length} atlete registrate`}
        action={<Btn primary onClick={() => setModal('new')}>+ Nuova atleta</Btn>}
      />
      <Card>
        <Table headers={['Atleta', 'Ruolo', 'Età', 'Email', 'Telefono', '']}>
          {atlete.length === 0 && (
            <tr><td colSpan={6} style={{ padding: '20px', color: '#888', fontSize: 13, textAlign: 'center' }}>Nessuna atleta. Aggiungine una!</td></tr>
          )}
          {atlete.map((a, i) => {
            const eta = a.data_nascita ? Math.floor((new Date() - new Date(a.data_nascita)) / 31557600000) : '—'
            return (
              <Tr key={a.id}>
                <Td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar initials={getInitials(a.nome, a.cognome)} color={getAvatarColor(i)} />
                    <span style={{ fontWeight: 500 }}>{a.nome} {a.cognome}</span>
                  </div>
                </Td>
                <Td>{a.ruolo || '—'}</Td>
                <Td>{eta}</Td>
                <Td><span style={{ color: '#185FA5', fontSize: 13 }}>{a.email || '—'}</span></Td>
                <Td>{a.telefono || '—'}</Td>
                <Td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <Btn small onClick={() => setModal(a)}>✏️</Btn>
                    <Btn small onClick={() => elimina(a.id)}>🗑️</Btn>
                  </div>
                </Td>
              </Tr>
            )
          })}
        </Table>
      </Card>

      {modal && (
        <AtletaModal
          atleta={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onSave={() => { setModal(null); load() }}
        />
      )}
    </div>
  )
}
