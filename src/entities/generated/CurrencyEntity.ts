import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('currency', { schema: 'public' })
export class CurrencyEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'label', nullable: false })
  label!: unknown

  @Column('text', { name: 'unit', nullable: false })
  unit!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('integer', { name: 'minor_units', nullable: true })
  minorUnits!: unknown
}
