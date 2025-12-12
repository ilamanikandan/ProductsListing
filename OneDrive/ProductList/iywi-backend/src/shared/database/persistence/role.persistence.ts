import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToMany,
  PrimaryColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { UserPersistence } from './user.persistence';

@Entity({
  name: 'Role',
})
@Unique(['id'])
@Unique(['role'])
export class RolePersistence {
  @PrimaryColumn('uuid')
  id: string;

  @Column({
    nullable: false,
  })
  role: string;

  @Column('simple-array', {
    nullable: true,
  })
  permissionList: string[];

  @Column({
    nullable: false,
  })
  status: string;

  @CreateDateColumn({
    nullable: false,
  })
  createdAt: Date;

  @ManyToMany(() => UserPersistence, (users) => users.role)
  users: UserPersistence[];

  @UpdateDateColumn({
    nullable: false,
  })
  updatedAt: Date;

  @DeleteDateColumn({ nullable: true })
  deletedAt: Date;
}
