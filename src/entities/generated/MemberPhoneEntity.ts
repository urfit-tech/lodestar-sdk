import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_phone', { schema: 'public' })
export class MemberPhoneEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'phone', nullable: false })
  phone!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('boolean', { name: 'is_primary', nullable: false })
  isPrimary!: unknown

  @Column('boolean', { name: 'is_valid', nullable: false })
  isValid!: unknown

  @Column('text', { name: 'manager_id', nullable: true })
  managerId!: unknown

  @Column('timestamp with time zone', { name: 'last_manager_assigned_at', nullable: true })
  lastManagerAssignedAt!: unknown

  @Column('timestamp with time zone', { name: 'followed_at', nullable: true })
  followedAt!: unknown

  @Column('timestamp with time zone', { name: 'closed_at', nullable: true })
  closedAt!: unknown

  @Column('timestamp with time zone', { name: 'completed_at', nullable: true })
  completedAt!: unknown

  @Column('timestamp with time zone', { name: 'recycled_at', nullable: true })
  recycledAt!: unknown

  @Column('timestamp with time zone', { name: 'excluded_at', nullable: true })
  excludedAt!: unknown

  @Column('text', { name: 'country_code', nullable: true })
  countryCode!: unknown

  @Column('text', { name: 'international_phone', nullable: true })
  internationalPhone!: unknown

  @Column('text', { name: 'extension_number', nullable: true })
  extensionNumber!: unknown
}
