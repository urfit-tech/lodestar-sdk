import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_learned_log', { schema: 'public' })
export class MemberLearnedLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'period', nullable: false })
  period!: unknown

  @Column('numeric', { name: 'duration', nullable: true })
  duration!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
