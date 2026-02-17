import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('module', { schema: 'public' })
export class ModuleEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('text', { name: 'category_name', nullable: true })
  categoryName!: unknown
}
