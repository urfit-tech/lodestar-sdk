import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('category', { schema: 'public' })
export class CategoryEntity {
  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'class', nullable: false })
  class!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('boolean', { name: 'filterable', nullable: false })
  filterable!: unknown
}
