import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_courseunit', { schema: 'public' })
export class IsznCourseunitEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('uuid', { name: 'courseid', nullable: false })
  courseid!: unknown

  @Column('integer', { name: 'order', nullable: false })
  order!: unknown
}
