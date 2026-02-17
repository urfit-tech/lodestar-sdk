import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('practice_reaction', { schema: 'public' })
export class PracticeReactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'practice_id', nullable: false })
  practiceId!: unknown
}
