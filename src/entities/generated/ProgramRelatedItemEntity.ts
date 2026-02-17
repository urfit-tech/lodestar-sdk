import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_related_item', { schema: 'public' })
export class ProgramRelatedItemEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown

  @Column('text', { name: 'class', nullable: false })
  class!: unknown

  @Column('jsonb', { name: 'target', nullable: false })
  target!: unknown

  @Column('numeric', { name: 'weight', nullable: false })
  weight!: unknown
}
