import fs from 'node:fs'
import path from 'node:path'

type ColumnDef = {
  name: string
  rawType: string
  nullable: boolean
}

const ROOT = path.resolve(__dirname, '..')
const SCHEMA_PATH = path.join(ROOT, 'lodestar_staging_schema.sql')
const OUTPUT_DIR = path.join(ROOT, 'src', 'entities', 'generated')
const OUTPUT_INDEX = path.join(OUTPUT_DIR, 'index.ts')

const EXISTING_TABLES = new Set([
  'app',
  'app_setting',
  'member',
  'member_oauth',
  'product',
  'coupon',
  'coupon_code',
  'voucher',
  'voucher_code',
  'order_log',
  'order_product',
  'order_discount',
  'payment_log',
])

const typeMap: Array<[RegExp, string]> = [
  [/^uuid\b/i, 'uuid'],
  [/^text\b/i, 'text'],
  [/^int4\b/i, 'integer'],
  [/^int8\b/i, 'bigint'],
  [/^numeric\b/i, 'numeric'],
  [/^bool\b/i, 'boolean'],
  [/^jsonb\b/i, 'jsonb'],
  [/^timestamptz\b/i, 'timestamp with time zone'],
  [/^timestamp\b/i, 'timestamp without time zone'],
  [/^float8\b/i, 'double precision'],
  [/^float4\b/i, 'real'],
  [/^date\b/i, 'date'],
  [/^time\b/i, 'time'],
]

const toPascalCase = (value: string): string =>
  value
    .split('_')
    .filter(Boolean)
    .map((segment) => segment[0].toUpperCase() + segment.slice(1))
    .join('')

const normalizeType = (rawType: string): string => {
  for (const [pattern, type] of typeMap) {
    if (pattern.test(rawType)) {
      return type
    }
  }
  return 'text'
}

const parseColumns = (body: string): { columns: ColumnDef[]; primaryKeys: Set<string> } => {
  const lines = body
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const columns: ColumnDef[] = []
  const primaryKeys = new Set<string>()

  for (const line of lines) {
    if (line.startsWith('"')) {
      const columnLine = line.replace(/,$/, '')
      const matched = columnLine.match(/^"([^"]+)"\s+(.+)$/)
      if (!matched) continue
      const [, columnName, rawRest] = matched
      const upperRest = rawRest.toUpperCase()
      const nullable = !upperRest.includes('NOT NULL')
      const rawType = rawRest
        .split(/\s+NOT\s+NULL|\s+DEFAULT|\s+PRIMARY\s+KEY|\s+CHECK/i)[0]
        .trim()
      columns.push({
        name: columnName,
        rawType,
        nullable,
      })
      continue
    }

    if (line.startsWith('PRIMARY KEY')) {
      const matched = line.match(/^PRIMARY KEY \((.+)\)/i)
      if (!matched) continue
      const keys = matched[1]
        .split(',')
        .map((key) => key.trim().replace(/"/g, ''))
        .filter(Boolean)
      keys.forEach((key) => primaryKeys.add(key))
    }
  }

  return { columns, primaryKeys }
}

const generateEntity = (tableName: string, columns: ColumnDef[], primaryKeys: Set<string>): string => {
  const className = `${toPascalCase(tableName)}Entity`
  const importPrimary = primaryKeys.size > 0 ? ', PrimaryColumn' : ''

  const members = columns
    .map((column) => {
      const fieldName = column.name.replace(/_([a-z])/g, (_, g1) => g1.toUpperCase())
      const type = normalizeType(column.rawType)
      const decorator = primaryKeys.has(column.name) ? 'PrimaryColumn' : 'Column'
      const options = [`name: '${column.name}'`, `nullable: ${column.nullable}`]
      return [
        `  @${decorator}('${type}', { ${options.join(', ')} })`,
        `  ${fieldName}!: unknown`,
      ].join('\n')
    })
    .join('\n\n')

  return `import { Column, Entity${importPrimary} } from 'typeorm'

@Entity('${tableName}', { schema: 'public' })
export class ${className} {
${members}
}
`
}

const run = () => {
  const schema = fs.readFileSync(SCHEMA_PATH, 'utf-8')
  const tableRegex = /CREATE TABLE "public"\."([^"]+)" \(([\s\S]*?)\);\n/g
  const generatedClassNames: string[] = []

  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  let match: RegExpExecArray | null
  while ((match = tableRegex.exec(schema)) !== null) {
    const tableName = match[1]
    if (EXISTING_TABLES.has(tableName)) {
      continue
    }
    const body = match[2]
    const { columns, primaryKeys } = parseColumns(body)
    if (columns.length === 0) {
      continue
    }
    const className = `${toPascalCase(tableName)}Entity`
    const filePath = path.join(OUTPUT_DIR, `${className}.ts`)
    const content = generateEntity(tableName, columns, primaryKeys)
    fs.writeFileSync(filePath, content, 'utf-8')
    generatedClassNames.push(className)
  }

  const indexContent = [
    ...generatedClassNames.map((className) => `import { ${className} } from './${className}'`),
    '',
    `export const GeneratedEntities = [`,
    ...generatedClassNames.map((className) => `  ${className},`),
    `]`,
    '',
    ...generatedClassNames.map((className) => `export { ${className} }`),
    '',
  ].join('\n')
  fs.writeFileSync(OUTPUT_INDEX, indexContent, 'utf-8')

  console.log(`generated ${generatedClassNames.length} entities to ${OUTPUT_DIR}`)
}

run()
