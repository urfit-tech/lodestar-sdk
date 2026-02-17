import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('property', { schema: 'public' })
export class PropertyEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('text', { name: 'placeholder', nullable: true })
  placeholder!: unknown

  @Column('boolean', { name: 'is_editable', nullable: false })
  isEditable!: unknown

  @Column('boolean', { name: 'is_business', nullable: false })
  isBusiness!: unknown

  @Column('boolean', { name: 'is_required', nullable: false })
  isRequired!: unknown
}
