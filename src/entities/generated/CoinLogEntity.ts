import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('coin_log', { schema: 'public' })
export class CoinLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('text', { name: 'note', nullable: true })
  note!: unknown

  @Column('numeric', { name: 'amount', nullable: false })
  amount!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('timestamp with time zone', { name: 'claimed_at', nullable: true })
  claimedAt!: unknown

  @Column('timestamp with time zone', { name: 'claim_started_at', nullable: true })
  claimStartedAt!: unknown

  @Column('timestamp with time zone', { name: 'claim_ended_at', nullable: true })
  claimEndedAt!: unknown
}
