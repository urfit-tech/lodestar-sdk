import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('merchandise_img', { schema: 'public' })
export class MerchandiseImgEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'merchandise_id', nullable: false })
  merchandiseId!: unknown

  @Column('text', { name: 'url', nullable: false })
  url!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
