import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('activity_tag', { schema: 'public' })
export class ActivityTagEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'activity_id', nullable: false })
  activityId!: unknown

  @Column('text', { name: 'tag_name', nullable: false })
  tagName!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
