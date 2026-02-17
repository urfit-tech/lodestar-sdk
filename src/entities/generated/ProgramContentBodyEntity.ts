import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_body', { schema: 'public' })
export class ProgramContentBodyEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'type', nullable: true })
  type!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('jsonb', { name: 'data', nullable: true })
  data!: unknown

  @Column('uuid', { name: 'target', nullable: true })
  target!: unknown
}
