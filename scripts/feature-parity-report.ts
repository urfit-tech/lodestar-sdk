import fs from 'node:fs'
import path from 'node:path'

const workspace = path.resolve(__dirname, '..')
const backendControllersDir = '/Users/kkshyu/Repos/lodestar-app-backend/src/controllers'
const serverModulesDir = '/Users/kkshyu/Repos/lodestar-server/src'
const sdkServicesDir = path.join(workspace, 'src', 'services')

const listFiles = (dir: string, suffix: string): string[] => {
  const result: string[] = []
  const walk = (target: string) => {
    if (!fs.existsSync(target)) return
    for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
      const fullPath = path.join(target, entry.name)
      if (entry.isDirectory()) {
        walk(fullPath)
      } else if (entry.isFile() && entry.name.endsWith(suffix)) {
        result.push(fullPath)
      }
    }
  }
  walk(dir)
  return result
}

const basenameNoExt = (filePath: string): string =>
  path
    .basename(filePath)
    .replace(/\.controller\.ts$|\.module\.ts$|\.service\.ts$|\.ts$/g, '')
    .toLowerCase()

const controllers = listFiles(backendControllersDir, '.ts')
  .filter((f) => !f.endsWith('.spec.ts'))
  .map(basenameNoExt)
const modules = listFiles(serverModulesDir, '.module.ts').map(basenameNoExt)
const sdkServices = listFiles(sdkServicesDir, '.ts').map(basenameNoExt)

const domainSet = new Set<string>([...controllers, ...modules])

const normalize = (name: string) =>
  name
    .replace(/s$/g, '')
    .replace(/_/g, '')
    .replace(/-/g, '')
    .replace(/controller|module|service/g, '')

const normalizedServices = sdkServices.map(normalize)
const missing = [...domainSet].filter((domain) => !normalizedServices.some((s) => s.includes(normalize(domain))))

const report = [
  '# Feature Parity Report',
  '',
  `- backend controllers: ${controllers.length}`,
  `- server modules: ${modules.length}`,
  `- sdk services: ${sdkServices.length}`,
  `- missing domains (approx): ${missing.length}`,
  '',
  '## Missing Domains (Approximate)',
  ...missing.sort().map((name) => `- ${name}`),
  '',
].join('\n')

const outFile = path.join(workspace, 'docs', 'FEATURE_PARITY_REPORT.md')
fs.mkdirSync(path.dirname(outFile), { recursive: true })
fs.writeFileSync(outFile, report, 'utf-8')
console.log(`feature parity report written: ${outFile}`)
