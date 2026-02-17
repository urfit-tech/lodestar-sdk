import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('appointment_plan_category', { schema: 'public' })
export class AppointmentPlanCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'appointment_plan_id', nullable: false })
  appointmentPlanId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
