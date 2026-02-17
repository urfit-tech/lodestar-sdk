import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_plan_module', { schema: 'public' })
export class AppPlanModuleEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_plan_id', nullable: false })
  appPlanId!: unknown

  @Column('text', { name: 'module_id', nullable: false })
  moduleId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
