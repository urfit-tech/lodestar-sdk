import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_card', { schema: 'public' })
export class MemberCardEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('jsonb', { name: 'card_info', nullable: false })
  cardInfo!: unknown

  @Column('jsonb', { name: 'card_secret', nullable: false })
  cardSecret!: unknown

  @Column('text', { name: 'card_identifier', nullable: false })
  cardIdentifier!: unknown

  @Column('jsonb', { name: 'card_holder', nullable: true })
  cardHolder!: unknown

  @Column('integer', { name: 'priority', nullable: false })
  priority!: unknown
}
