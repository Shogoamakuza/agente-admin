import express from 'express'
import axios from 'axios'
import Database from 'better-sqlite3'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
app.use(express.json())

const PORT = process.env.PORT || 55555
const MAKE_WEBHOOK_URL = process.env.MAKE_WEBHOOK_URL
const TO_EMAIL = process.env.TO_EMAIL || 'solucionespame@gmail.com'
const TEST_PHONE = process.env.TEST_PHONE || '573218794987'

const db = new Database('agentkit_admin.db')
db.exec(`
  PRAGMA journal_mode=WAL;
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    due_date TEXT NOT NULL,
    amount INTEGER,
    assignee TEXT DEFAULT 'Hugo',
    status TEXT DEFAULT 'pendiente',
    payment_link TEXT,
    meta JSON
  );
`)

function formatCOP(cents) {
  if (cents == null) return '—'
  const pesos = Math.round(cents / 100)
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(pesos)
}

async function sendWhatsAppText({ toPhone, body }) {
  console.log(`📱 [Simulado WhatsApp → ${toPhone}]:\n${body}\n`)
  return { simulated: true }
}

app.get('/health', (_, res) => res.json({ ok: true }))

app.post('/seed', (_, res) => {
  const stmt = db.prepare(`INSERT INTO tasks(type,title,due_date,amount,assignee,status,payment_link,meta)
    VALUES (@type,@title,@due_date,@amount,@assignee,@status,@payment_link,@meta)`)
  const today = new Date()
  const plus = d => new Date(today.getFullYear(), today.getMonth(), today.getDate() + d).toISOString().slice(0, 10)
  const data = [
    { type: 'servicio', title: 'Pago energía', due_date: plus(2), amount: 58000000, assignee: 'Finanzas', status: 'pendiente', payment_link: 'https://payu.link/energia', meta: JSON.stringify({ recurrente: true }) },
    { type: 'obligacion', title: 'Cargue de nómina', due_date: plus(5), amount: null, assignee: 'Hugo', status: 'pendiente', payment_link: null, meta: JSON.stringify({ recurrente: true }) }
  ]
  const t = db.transaction(() => data.forEach(x => stmt.run(x)))
  t()
  return res.json({ ok: true, seeded: data.length })
})

app.post('/notify', async (req, res) => {
  const { toPhone = TEST_PHONE, toEmail = TO_EMAIL } = req.body
  const tasks = db.prepare(`SELECT * FROM tasks WHERE status='pendiente' ORDER BY due_date ASC LIMIT 10`).all()
  const lines = [`🔔 Pendientes de la semana:\n`]
  tasks.forEach(t => lines.push(`- ${t.title} (${t.type}) vence ${t.due_date} ${t.amount ? '– ' + formatCOP(t.amount) : ''}`))
  const text = lines.join('\n')

  await sendWhatsAppText({ toPhone, body: text })

  if (MAKE_WEBHOOK_URL) {
    try {
      await axios.post(MAKE_WEBHOOK_URL, { toEmail, subject: 'Pendientes administrativos', text })
      console.log(`📧 Email enviado a ${toEmail}`)
    } catch (err) {
      console.error('❌ Error al enviar email', err.message)
    }
  } else {
    console.log(`(Correo no enviado: no hay MAKE_WEBHOOK_URL configurado)`)
  }

  res.json({ ok: true, sent_to: { whatsapp: toPhone, email: toEmail } })
})

app.get('/openapi.json', (_, res) => {
  res.json({
    openapi: '3.0.0',
    info: { title: 'Agente Administrativo Tools (Email only)', version: '1.0.0' },
    servers: [{ url: 'https://TU_DOMINIO_HOSTINGER.com' }],
    paths: {
      '/notify': { post: { summary: 'Enviar recordatorio por correo y WhatsApp simulado' } },
      '/seed': { post: { summary: 'Cargar datos de ejemplo' } },
      '/health': { get: { summary: 'Prueba de estado del sistema' } }
    }
  })
})

app.listen(PORT, () => console.log(`✅ AgentKit Admin API escuchando en puerto ${PORT}`))
