import { DataSource } from 'typeorm'

export class ActivityService {
  constructor(private readonly dataSource: DataSource) {}

  async getActivityTicketById(activityTicketId: string) {
    const rows = await this.dataSource.query(
      `SELECT id, activity_id, title, list_price, sold_out FROM activity_ticket WHERE id = $1 LIMIT 1`,
      [activityTicketId],
    )
    return rows[0] || null
  }

  async getActivitySessions(activityId: string) {
    return this.dataSource.query(
      `SELECT id, activity_id, started_at, ended_at FROM activity_session WHERE activity_id = $1`,
      [activityId],
    )
  }
}
