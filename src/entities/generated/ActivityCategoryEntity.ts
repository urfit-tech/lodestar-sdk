import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('activity_category', { schema: 'public' })
export class ActivityCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'activity_id', nullable: false })
  activityId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
