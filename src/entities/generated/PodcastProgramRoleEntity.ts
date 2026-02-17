import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_program_role', { schema: 'public' })
export class PodcastProgramRoleEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'podcast_program_id', nullable: false })
  podcastProgramId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown
}
