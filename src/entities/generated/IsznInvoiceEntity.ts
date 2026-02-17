import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_invoice', { schema: 'public' })
export class IsznInvoiceEntity {
  @Column('text', { name: 'buyername', nullable: false })
  buyername!: unknown

  @Column('text', { name: 'buyerubn', nullable: false })
  buyerubn!: unknown

  @Column('text', { name: 'buyeraddress', nullable: false })
  buyeraddress!: unknown

  @Column('text', { name: 'buyeremail', nullable: false })
  buyeremail!: unknown

  @Column('text', { name: 'category', nullable: false })
  category!: unknown

  @Column('text', { name: 'carriertype', nullable: false })
  carriertype!: unknown

  @Column('text', { name: 'carriernum', nullable: false })
  carriernum!: unknown

  @Column('text', { name: 'lovecode', nullable: false })
  lovecode!: unknown

  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown
}
