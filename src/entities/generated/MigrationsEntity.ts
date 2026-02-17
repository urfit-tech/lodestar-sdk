import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('migrations', { schema: 'public' })
export class MigrationsEntity {
  @PrimaryColumn('integer', { name: 'id', nullable: false })
  id!: unknown

  @Column('bigint', { name: 'timestamp', nullable: false })
  timestamp!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown
}
