import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('project_plan_product', { schema: 'public' })
export class ProjectPlanProductEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'project_plan_id', nullable: false })
  projectPlanId!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown

  @Column('jsonb', { name: 'options', nullable: false })
  options!: unknown
}
