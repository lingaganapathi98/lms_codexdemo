import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import pdf from 'pdf-parse/lib/pdf-parse.js'
import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js'

const documentPath = fileURLToPath(new URL('../LMSPrd.pdf', import.meta.url))
const server = new Server({ name: 'lms-pdf-reader', version: '1.0.0' }, { capabilities: { tools: {} } })

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: [{
  name: 'read_lms_pdf',
  description: 'Read text from every page of the local LMSPrd.pdf. Page numbers are 1-based.',
  inputSchema: { type: 'object', properties: {}, additionalProperties: false },
}] }))

server.setRequestHandler(CallToolRequestSchema, async request => {
  if (request.params.name !== 'read_lms_pdf') throw new Error('Unknown tool')
  try {
    const pages = []
    const data = await readFile(documentPath)
    const document = await pdf(data, { pagerender: async page => {
      const content = await page.getTextContent()
      const text = content.items.map(item => item.str).join(' ')
      pages[page.pageNumber - 1] = { page: page.pageNumber, text }
      return text
    } })
    if (pages.length !== document.numpages || pages.some(page => !page || !page.text.trim())) throw new Error('One or more pages could not be extracted')
    return { content: [{ type: 'text', text: JSON.stringify({ file: 'LMSPrd.pdf', pageCount: document.numpages, pages }) }] }
  } catch {
    return { isError: true, content: [{ type: 'text', text: 'Unable to extract all pages of LMSPrd.pdf.' }] }
  }
})

await server.connect(new StdioServerTransport())
