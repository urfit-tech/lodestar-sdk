import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('contract', { schema: 'public' })
export class ContractEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('text', { name: 'deliverables', nullable: true })
  deliverables!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'template', nullable: false })
  template!: unknown

  @Column('text', { name: 'revocation', nullable: true })
  revocation!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
