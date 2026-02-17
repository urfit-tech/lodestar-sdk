import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_user', { schema: 'public' })
export class IsznUserEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: true })
  name!: unknown

  @Column('text', { name: 'email', nullable: false })
  email!: unknown

  @Column('text', { name: 'picture', nullable: true })
  picture!: unknown

  @Column('text', { name: 'profile', nullable: true })
  profile!: unknown

  @Column('boolean', { name: 'email_verified', nullable: true })
  emailVerified!: unknown

  @Column('timestamp with time zone', { name: 'loginedat', nullable: true })
  loginedat!: unknown

  @Column('timestamp with time zone', { name: 'createdat', nullable: true })
  createdat!: unknown

  @Column('text', { name: 'address', nullable: true })
  address!: unknown

  @Column('numeric', { name: 'age', nullable: true })
  age!: unknown

  @Column('text', { name: 'status', nullable: true })
  status!: unknown

  @Column('timestamp with time zone', { name: 'updatedat', nullable: true })
  updatedat!: unknown
}
