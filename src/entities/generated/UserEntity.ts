import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('user', { schema: 'public' })
export class UserEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'org_id', nullable: false })
  orgId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'email', nullable: false })
  email!: unknown

  @Column('text', { name: 'picture_url', nullable: true })
  pictureUrl!: unknown

  @Column('jsonb', { name: 'metadata', nullable: false })
  metadata!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'logined_at', nullable: true })
  loginedAt!: unknown

  @Column('text', { name: 'username', nullable: false })
  username!: unknown

  @Column('text', { name: 'passhash', nullable: true })
  passhash!: unknown

  @Column('text', { name: 'role', nullable: false })
  role!: unknown

  @Column('uuid', { name: 'refresh_token', nullable: false })
  refreshToken!: unknown

  @Column('text', { name: 'phone', nullable: true })
  phone!: unknown
}
