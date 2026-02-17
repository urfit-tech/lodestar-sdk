import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('achievement_template', { schema: 'public' })
export class AchievementTemplateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'picture_url', nullable: true })
  pictureUrl!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
