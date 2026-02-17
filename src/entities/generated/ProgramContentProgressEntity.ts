import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_progress', { schema: 'public' })
export class ProgramContentProgressEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown

  @Column('numeric', { name: 'progress', nullable: false })
  progress!: unknown

  @Column('numeric', { name: 'last_progress', nullable: false })
  lastProgress!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown
}
