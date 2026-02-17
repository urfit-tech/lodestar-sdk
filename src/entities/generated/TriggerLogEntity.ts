import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('trigger_log', { schema: 'public' })
export class TriggerLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'table_log_id', nullable: false })
  tableLogId!: unknown

  @Column('jsonb', { name: 'result', nullable: false })
  result!: unknown

  @Column('timestamp without time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
