import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('reviewable', { schema: 'public' })
export class ReviewableEntity {
  @PrimaryColumn('text', { name: 'path', nullable: false })
  path!: unknown

  @PrimaryColumn('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('boolean', { name: 'is_writable', nullable: true })
  isWritable!: unknown

  @Column('boolean', { name: 'is_item_viewable', nullable: true })
  isItemViewable!: unknown

  @Column('boolean', { name: 'is_score_viewable', nullable: true })
  isScoreViewable!: unknown
}
