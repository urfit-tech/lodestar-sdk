import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('table_log', { schema: 'public' })
export class TableLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'table_name', nullable: false })
  tableName!: unknown

  @Column('jsonb', { name: 'old', nullable: true })
  old!: unknown

  @Column('jsonb', { name: 'new', nullable: true })
  new!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
