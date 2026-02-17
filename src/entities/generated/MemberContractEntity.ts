import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_contract', { schema: 'public' })
export class MemberContractEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'contract_id', nullable: false })
  contractId!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('jsonb', { name: 'values', nullable: true })
  values!: unknown

  @Column('timestamp with time zone', { name: 'agreed_at', nullable: true })
  agreedAt!: unknown

  @Column('text', { name: 'agreed_ip', nullable: true })
  agreedIp!: unknown

  @Column('jsonb', { name: 'agreed_options', nullable: true })
  agreedOptions!: unknown

  @Column('timestamp with time zone', { name: 'revoked_at', nullable: true })
  revokedAt!: unknown

  @Column('jsonb', { name: 'revocation_values', nullable: true })
  revocationValues!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('text', { name: 'author_id', nullable: true })
  authorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('text', { name: 'dealer', nullable: true })
  dealer!: unknown
}
