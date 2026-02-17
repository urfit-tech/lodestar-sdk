import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('coupon_plan', { schema: 'public' })
export class CouponPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('integer', { name: 'type', nullable: false })
  type!: unknown

  @Column('numeric', { name: 'constraint', nullable: true })
  constraint!: unknown

  @Column('numeric', { name: 'amount', nullable: false })
  amount!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('jsonb', { name: 'scope', nullable: true })
  scope!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('text', { name: 'editor_id', nullable: true })
  editorId!: unknown
}
