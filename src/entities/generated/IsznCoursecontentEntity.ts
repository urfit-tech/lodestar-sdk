import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_coursecontent', { schema: 'public' })
export class IsznCoursecontentEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('boolean', { name: 'istrial', nullable: false })
  istrial!: unknown

  @Column('timestamp with time zone', { name: 'createdat', nullable: false })
  createdat!: unknown

  @Column('timestamp with time zone', { name: 'updatedat', nullable: false })
  updatedat!: unknown

  @Column('integer', { name: 'order', nullable: false })
  order!: unknown

  @Column('uuid', { name: 'unitid', nullable: false })
  unitid!: unknown

  @Column('uuid', { name: 'courseresourceid', nullable: true })
  courseresourceid!: unknown

  @Column('numeric', { name: 'duration', nullable: true })
  duration!: unknown
}
