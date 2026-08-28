import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const lines = [
  'Sourabh Manjhi',
  'Computer Science Engineering Student',
  'Full-Stack Java Developer | Backend | AI/ML & GenAI',
  '',
  'Replace this file with your resume: public/resume.pdf',
  'Email: sourabh.manjhi@example.com',
]

function escapePdf(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

const content =
  'BT /F1 20 Tf 72 720 Td (' +
  escapePdf(lines[0]) +
  ') Tj /F1 12 Tf ' +
  lines
    .slice(1)
    .map((line) => `0 -22 Td (${escapePdf(line || ' ')}) Tj`)
    .join(' ') +
  ' ET'

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
  `<< /Length ${content.length} >> stream\n${content}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
]

let body = '%PDF-1.4\n'
const offsets = [0]
for (let i = 0; i < objects.length; i += 1) {
  offsets.push(body.length)
  body += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`
}
const startxref = body.length
const xref =
  `xref\n0 ${objects.length + 1}\n` +
  '0000000000 65535 f \n' +
  offsets
    .slice(1)
    .map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)
    .join('')

body += `${xref}trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'resume.pdf')
writeFileSync(out, body)
console.log('Wrote', out)
