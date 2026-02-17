import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_coursediscussion', { schema: 'public' })
export class IsznCoursediscussionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'coursecontentid', nullable: false })
  coursecontentid!: unknown

  @Column('text', { name: 'userid', nullable: false })
  userid!: unknown

  @Column('text', { name: 'content', nullable: false })
  content!: unknown

  @Column('timestamp with time zone', { name: 'createdat', nullable: false })
  createdat!: unknown

  @Column('timestamp with time zone', { name: 'updatedat', nullable: false })
  updatedat!: unknown

  @Column('timestamp with time zone', { name: 'solvedat', nullable: true })
  solvedat!: unknown
}
