import { DataSource } from 'typeorm'

export class AppointmentService {
  constructor(private readonly dataSource: DataSource) {}

  async getAppointmentPlanById(appointmentPlanId: string) {
    const rows = await this.dataSource.query(
      `SELECT id, app_id, title, list_price, duration FROM appointment_plan WHERE id = $1 LIMIT 1`,
      [appointmentPlanId],
    )
    return rows[0] || null
  }

  async getAppointmentSchedules(appointmentPlanId: string) {
    return this.dataSource.query(
      `SELECT id, appointment_plan_id, started_at, ended_at FROM appointment_schedule WHERE appointment_plan_id = $1`,
      [appointmentPlanId],
    )
  }
}
