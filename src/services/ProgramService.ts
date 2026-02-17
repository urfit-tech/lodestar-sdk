import { DataSource } from 'typeorm'

export class ProgramService {
  constructor(private readonly dataSource: DataSource) {}

  async getProgramById(programId: string) {
    const rows = await this.dataSource.query(
      `SELECT id, app_id, title, abstract, list_price FROM program WHERE id = $1 LIMIT 1`,
      [programId],
    )
    return rows[0] || null
  }

  async getProgramPlanById(programPlanId: string) {
    const rows = await this.dataSource.query(
      `SELECT id, program_id, title, type, period_type, period_amount, list_price FROM program_plan WHERE id = $1 LIMIT 1`,
      [programPlanId],
    )
    return rows[0] || null
  }
}
