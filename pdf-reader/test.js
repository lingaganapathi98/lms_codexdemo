import assert from 'node:assert/strict'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { fileURLToPath } from 'node:url'

const transport = new StdioClientTransport({ command: process.execPath, args: [fileURLToPath(new URL('./server.js', import.meta.url))] })
const client = new Client({ name: 'pdf-reader-test', version: '1.0.0' }, { capabilities: {} })
try {
  await client.connect(transport)
  const tools = await client.listTools()
  assert.deepEqual(tools.tools.map(tool => tool.name), ['read_lms_pdf'])
  const response = await client.callTool({ name: 'read_lms_pdf', arguments: {} })
  assert.notEqual(response.isError, true)
  const result = JSON.parse(response.content[0].text)
  assert.ok(result.pageCount > 0)
  assert.equal(result.pages.length, result.pageCount)
  assert.ok(result.pages.every((page, index) => page.page === index + 1 && page.text.trim().length > 0))
  console.log(`PDF MCP reader passed: ${result.pageCount} pages extracted.`)
} finally { await client.close() }
