/* eslint-env node */
// Función de Vercel: recibe el formulario de /recursos y crea o actualiza el contacto en GoHighLevel.
// Variables de entorno (Vercel → Settings → Environment Variables):
//   GHL_TOKEN        token de la Integración privada (permisos de contactos)
//   GHL_LOCATION_ID  ID de la subcuenta
// El token nunca llega al navegador.

const GHL_URL = 'https://services.leadconnectorhq.com/contacts/upsert'
const TIPOS = ['clinica', 'veterinaria', 'estetica', 'peluqueria', 'gimnasio', 'otro']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const clean = (v, max = 120) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

// Teléfonos españoles de 9 cifras → +34; si ya trae prefijo internacional se respeta
function normalizePhone(raw) {
  const digits = raw.replace(/[^\d+]/g, '')
  if (/^[6-9]\d{8}$/.test(digits)) return `+34${digits}`
  if (/^\+\d{8,15}$/.test(digits)) return digits
  if (/^00\d{8,15}$/.test(digits)) return `+${digits.slice(2)}`
  return ''
}

async function upsert(payload, token) {
  return fetch(GHL_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Version: '2021-07-28',
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false })
  }

  const token = process.env.GHL_TOKEN
  const locationId = process.env.GHL_LOCATION_ID
  if (!token || !locationId) {
    console.error('[recursos] Faltan GHL_TOKEN o GHL_LOCATION_ID en las variables de entorno')
    return res.status(500).json({ ok: false })
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {}
  const nombre = clean(body.nombre, 80)
  const email = clean(body.email, 120).toLowerCase()
  const phone = normalizePhone(clean(body.telefono, 30))
  const tieneNegocio = body.tiene_negocio === 'si' ? 'si' : 'no'
  const tipo = tieneNegocio === 'si' && TIPOS.includes(body.tipo_negocio) ? body.tipo_negocio : ''
  const recurso = clean(body.recurso, 40) || 'biblioteca'
  const origen = clean(body.origen, 40) || 'redes'

  if (!nombre || !EMAIL_RE.test(email) || body.consentimiento !== 'si') {
    return res.status(400).json({ ok: false })
  }

  // Etiquetas para filtrar el embudo en GoHighLevel
  const tags = ['lead-recursos', `origen-${origen}`, `recurso-${recurso}`, 'consentimiento-recursos']
  if (tieneNegocio === 'si') tags.push('negocio-con-citas')
  if (tipo) tags.push(`tipo-${tipo}`)

  const payload = { locationId, firstName: nombre, email, source: 'Recursos web', tags }
  if (phone) payload.phone = phone

  try {
    let r = await upsert(payload, token)
    // Si GoHighLevel rechaza el teléfono, se reintenta sin él para no perder el lead
    if (r.status === 400 && payload.phone) {
      delete payload.phone
      r = await upsert(payload, token)
    }
    if (!r.ok) {
      console.error('[recursos] GoHighLevel respondió', r.status, (await r.text()).slice(0, 300))
      return res.status(502).json({ ok: false })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('[recursos] Error llamando a GoHighLevel:', err)
    return res.status(502).json({ ok: false })
  }
}
