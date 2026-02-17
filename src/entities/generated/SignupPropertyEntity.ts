import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('signup_property', { schema: 'public' })
export class SignupPropertyEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('uuid', { name: 'property_id', nullable: false })
  propertyId!: unknown

  @Column('boolean', { name: 'is_required', nullable: false })
  isRequired!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
