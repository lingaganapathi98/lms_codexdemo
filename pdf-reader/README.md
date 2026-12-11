# Local LMS PDF MCP server

This read-only stdio MCP server exposes `read_lms_pdf`, which extracts text and one-based page numbers from the repository's `LMSPrd.pdf`. It does not accept a path or expose other files. Scanned pages or pages without extractable text cause an error rather than an incomplete result; it does not perform OCR. The PDF must remain alongside this directory in the repository root.

Run `npm ci` in this directory to install the locked dependencies and `npm test` to exercise the server through an MCP client. The test checks that every page has extracted text. The Codex configuration launches `server.js` with Node; a new or restarted Codex session may be needed to discover the server after registration.

This server is a development tool. Registering it with Codex does not connect it to the Express application or turn the chatbot endpoint into a working retrieval system.
