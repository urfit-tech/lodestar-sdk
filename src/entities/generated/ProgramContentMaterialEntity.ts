import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_material', { schema: 'public' })
export class ProgramContentMaterialEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('jsonb', { name: 'data', nullable: true })
  data!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown
}
