import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('activity_attendance', { schema: 'public' })
export class ActivityAttendanceEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'order_product_id', nullable: false })
  orderProductId!: unknown

  @Column('uuid', { name: 'activity_session_id', nullable: false })
  activitySessionId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
