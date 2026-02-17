import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('runner_config', { schema: 'public' })
export class RunnerConfigEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'runner_name', nullable: false })
  runnerName!: unknown

  @Column('integer', { name: 'batch_size', nullable: false })
  batchSize!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('integer', { name: 'interval_ms', nullable: false })
  intervalMs!: unknown

  @Column('text', { name: 'backend_project', nullable: false })
  backendProject!: unknown
}
