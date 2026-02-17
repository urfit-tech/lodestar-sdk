import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('activity_session_ticket', { schema: 'public' })
export class ActivitySessionTicketEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'activity_session_id', nullable: false })
  activitySessionId!: unknown

  @Column('uuid', { name: 'activity_ticket_id', nullable: false })
  activityTicketId!: unknown

  @Column('text', { name: 'activity_session_type', nullable: false })
  activitySessionType!: unknown
}
