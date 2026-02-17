import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_video', { schema: 'public' })
export class ProgramContentVideoEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown

  @Column('uuid', { name: 'attachment_id', nullable: false })
  attachmentId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
