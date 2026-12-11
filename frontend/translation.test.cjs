const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')

function load(file, requireModule = require) {
  const source = fs.readFileSync(file, 'utf8').replace('const translations:', 'export const translations:')
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
  const result = { exports: {} }
  new Function('exports', 'module', 'require', compiled)(result.exports, result, requireModule)
  return result.exports
}
const tamil = load('src/tamil.ts')
const { translate, translations } = load('src/translations.ts', name => name === './tamil' ? tamil : require(name))

for (const [language, expected] of [['en', 'Courses'], ['de', 'Kurse'], ['ru', 'Курсы'], ['ta', 'பாடநெறிகள்']]) {
  assert.equal(translate(language, 'Courses'), expected)
}
for (const file of ['App.tsx', 'CourseSlider.tsx', 'ExternalData.tsx', 'Chatbot.tsx']) {
  const text = fs.readFileSync(`src/${file}`, 'utf8')
  for (const match of text.matchAll(/\bt\((?:"([^"]+)"|'([^']+)')\)/g)) {
    const key = match[1] || match[2]
    for (const language of ['de', 'ru', 'ta']) {
      assert.ok(translate(language, key) !== key || (language === 'de' && key === 'Name'), `${file}: missing ${language} translation for ${key}`)
    }
  }
}
// Also cover dynamic carousel, topic, loading, and chatbot strings.
assert.deepEqual(Object.keys(tamil.tamil).sort(), Object.keys(translations.de).sort(), 'Tamil and German translation keys must match')
for (const key of Object.keys(tamil.tamil)) {
  assert.ok(tamil.tamil[key], `Empty Tamil translation for ${key}`)
}
for (const key of ['Learn at your pace', 'Loading users...', 'Try again', 'Refresh users', 'Load users', 'Checking…', 'Play', 'Pause', 'Enter a question.', 'The document assistant is currently unavailable. Please try again later.', 'Explore full-stack development with MongoDB, Express, Angular and Node.js.', 'Discover how MongoDB, Express, React and Node.js work together.', 'Build skills across web interfaces, APIs and data storage.', 'Learn the foundations of building structured web applications with Angular.']) {
  assert.notEqual(translate('ta', key), key, `Missing Tamil translation for ${key}`)
}
console.log('English, German, Russian, Tamil, and translation coverage checks passed.')
