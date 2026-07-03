import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ConitecMonitoring } from "./ConitecMonitoring";
import { User } from "./User";

@Entity("ObservationConitec")
export class ObservationConitec {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "integer" })
  id_conitec_monitoring: number;

  @ManyToOne(() => ConitecMonitoring, (cm) => cm.observations, { onDelete: "CASCADE" })
  @JoinColumn({ name: "id_conitec_monitoring" })
  conitecMonitoring: ConitecMonitoring;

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
