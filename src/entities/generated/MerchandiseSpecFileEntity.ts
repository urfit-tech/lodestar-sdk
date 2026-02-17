import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('merchandise_spec_file', { schema: 'public' })
export class MerchandiseSpecFileEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('jsonb', { name: 'data', nullable: true })
  data!: unknown

  @Column('uuid', { name: 'merchandise_spec_id', nullable: false })
  merchandiseSpecId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
