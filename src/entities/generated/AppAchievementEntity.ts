import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_achievement', { schema: 'public' })
export class AppAchievementEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('boolean', { name: 'countable', nullable: false })
  countable!: unknown

  @Column('boolean', { name: 'is_public', nullable: false })
  isPublic!: unknown

  @Column('numeric', { name: 'position', nullable: false })
  position!: unknown

  @Column('uuid', { name: 'template_id', nullable: true })
  templateId!: unknown
}
