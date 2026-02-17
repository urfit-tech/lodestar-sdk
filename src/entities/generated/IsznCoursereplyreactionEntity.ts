import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_coursereplyreaction', { schema: 'public' })
export class IsznCoursereplyreactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'userid', nullable: false })
  userid!: unknown

  @Column('uuid', { name: 'coursereplyid', nullable: false })
  coursereplyid!: unknown
}
