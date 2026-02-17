import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_property', { schema: 'public' })
export class MemberPropertyEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'property_id', nullable: false })
  propertyId!: unknown

  @Column('text', { name: 'value', nullable: false })
  value!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
