import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('tag', { schema: 'public' })
export class TagEntity {
  @PrimaryColumn('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('boolean', { name: 'filterable', nullable: false })
  filterable!: unknown
}
