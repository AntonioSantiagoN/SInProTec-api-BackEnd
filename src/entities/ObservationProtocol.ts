import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Protocol } from "./Protocol";
import { User } from "./User";

@Entity("ObservationProtocols")
export class ObservationProtocol {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "integer" })
  id_protocol: number;

  @ManyToOne(() => Protocol, (p) => p.observations, { onDelete: "CASCADE" })
  @JoinColumn({ name: "id_protocol" })
  protocol: Protocol;

  @Column({ type: "integer", nullable: true })
  user_id: number | null;

  @ManyToOne(() => User, { onDelete: "SET NULL", nullable: true })
  @JoinColumn({ name: "user_id" })
  user: User;

  @CreateDateColumn({ type: "timestamp" })
  date_observation: Date;

  @Column({ type: "text", nullable: true })
  text_observation: string | null;
}
