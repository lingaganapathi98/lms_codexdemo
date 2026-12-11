import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const expectedHash = 'd275546ffb5e1cf4db2fe0ef7bd19cdf8b7827aa04d85469f719cb427a4c694f'
export const insufficient = 'Data in PDF file is insufficient to answer this question.'

// Narrow question templates deliberately avoid guessing the intent of an ambiguous question.
const topics = [
  [/^(what is|describe) (the )?(product goal|goal of the (lms|product))$/, 1, 'Product goal ', 'Success at launch'],
  [/^(what is|describe) (the )?(core )?learner journey$/, 2, 'Core learner journey ', 'Scope for the first release'],
  [/^(what is|what features are in|describe) (the )?(first release|initial release|first release scope|initial scope)$/, 2, 'Scope for the first release ', 'Later releases'],
  [/^(what features are|what is|which features are) (outside|out of) (the )?(initial|first release) scope$/, 2, 'Later releases ', 'Product principle'],
  [/^(what are|what is) (the )?(certificate|completion certificate) requirements$/, 3, 'Certificates require ', ''],
  [/^(what are|what is) (the )?(proposed |initial |illustrative )?(course catalog|catalog|course prices)$/, 4, 'The following is a proposed launch catalog', 'Pricing display rules'],
  [/^(what is|describe) (the )?(recommended )?(architecture|technical architecture)$/, 5, 'Recommended architecture ', 'Core data entities'],
  [/^(what are|what is) (the )?(performance targets|performance target)$/, 6, 'Performance Public catalog', 'Availability Target'],
  [/^(what is|what are) (the )?(release plan|release phases)$/, 6, 'Release plan ', 'Launch acceptance'],
  [/^(what are|what is) (the )?(open questions|product owner questions)$/, 7, 'Open questions for the product owner ', 'Review status']
]

export function answerQuestion(question) {
  const pdf = readFileSync(new URL('../LMSPrd.pdf', import.meta.url))
  if (createHash('sha256').update(pdf).digest('hex') !== expectedHash) throw new Error('PDF index is out of date')
  const indexBytes = readFileSync(new URL('./lms-pdf-index.json', import.meta.url))
  if (createHash('sha256').update(indexBytes).digest('hex') !== '038b1cd01c160204af1aedda1ff98bff18a4fb9cb8c5624cee5cc11fd2fa6941') throw new Error('PDF index has changed')
  const index = JSON.parse(indexBytes.toString('utf8'))
  const normalized = question.toLowerCase().trim().replace(/[?.!]+$/, '').replace(/\s+/g, ' ')
  const topic = topics.find(([pattern]) => pattern.test(normalized))
  if (!topic) return { answer: insufficient }
  const [, page, start, end] = topic
  const content = index.pages.find(item => item.page === page)?.text
  const from = content?.indexOf(start) ?? -1
  const to = end && from >= 0 ? content.indexOf(end, from + start.length) : content?.length
  if (from < 0 || to < 0) throw new Error('PDF index passage is unavailable')
  return { answer: content.slice(from, to).trim(), page }
}
