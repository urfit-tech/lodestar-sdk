import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_tempo_delivery', { schema: 'public' })
export class ProgramTempoDeliveryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'program_package_program_id', nullable: false })
  programPackageProgramId!: unknown

  @Column('timestamp with time zone', { name: 'delivered_at', nullable: false })
  deliveredAt!: unknown
}
