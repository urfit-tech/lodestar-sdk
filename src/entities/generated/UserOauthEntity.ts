import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('user_oauth', { schema: 'public' })
export class UserOauthEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'user_id', nullable: false })
  userId!: unknown

  @Column('text', { name: 'provider', nullable: false })
  provider!: unknown

  @Column('text', { name: 'provider_user_id', nullable: false })
  providerUserId!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown
}
