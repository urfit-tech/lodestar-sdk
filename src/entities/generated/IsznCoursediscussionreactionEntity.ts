import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_coursediscussionreaction', { schema: 'public' })
export class IsznCoursediscussionreactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'userid', nullable: false })
  userid!: unknown

  @Column('uuid', { name: 'coursediscussionid', nullable: false })
  coursediscussionid!: unknown
}
