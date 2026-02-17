import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_ebook', { schema: 'public' })
export class ProgramContentEbookEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('jsonb', { name: 'data', nullable: false })
  data!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('integer', { name: 'trial_percentage', nullable: false })
  trialPercentage!: unknown
}
