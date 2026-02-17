import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_nav', { schema: 'public' })
export class AppNavEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'block', nullable: false })
  block!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('text', { name: 'label', nullable: false })
  label!: unknown

  @Column('text', { name: 'icon', nullable: true })
  icon!: unknown

  @Column('text', { name: 'href', nullable: false })
  href!: unknown

  @Column('boolean', { name: 'external', nullable: false })
  external!: unknown

  @Column('text', { name: 'locale', nullable: false })
  locale!: unknown

  @Column('text', { name: 'tag', nullable: true })
  tag!: unknown

  @Column('uuid', { name: 'parent_id', nullable: true })
  parentId!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown
}
