import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('venue_seat', { schema: 'public' })
export class VenueSeatEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'venue_id', nullable: false })
  venueId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('boolean', { name: 'disabled', nullable: false })
  disabled!: unknown

  @Column('text', { name: 'category', nullable: true })
  category!: unknown
}
