import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_coursereply', { schema: 'public' })
export class IsznCoursereplyEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'coursediscussionid', nullable: false })
  coursediscussionid!: unknown

  @Column('text', { name: 'userid', nullable: false })
  userid!: unknown

  @Column('text', { name: 'content', nullable: false })
  content!: unknown

  @Column('timestamp with time zone', { name: 'createdat', nullable: false })
  createdat!: unknown

  @Column('timestamp with time zone', { name: 'updatedat', nullable: false })
  updatedat!: unknown
}
