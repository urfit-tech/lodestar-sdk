import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('merchandise_file', { schema: 'public' })
export class MerchandiseFileEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'merchandise_id', nullable: false })
  merchandiseId!: unknown

  @Column('jsonb', { name: 'data', nullable: false })
  data!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
