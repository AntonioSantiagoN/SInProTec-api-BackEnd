import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./User";

@Entity("user_logins")
export class UserLogin {
  @PrimaryGeneratedColumn("identity")
  id: number;

  @Column({ type: "integer" })
  user_id: number;

  @ManyToOne(() => User, (user) => user.logins, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user: User;

  @CreateDateColumn({ type: "timestamp" })
  login_at: Date;

  @Column({ type: "timestamp" })
  expires_at: Date;
}
