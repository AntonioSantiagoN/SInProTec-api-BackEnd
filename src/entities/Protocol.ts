import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { ProtocolStatus, YesNo } from "./enums";
import { DemandSubject } from "./DemandSubject";
import { ObservationProtocol } from "./ObservationProtocol";
import { User } from "./User";

@Entity("Protocols")
export class Protocol {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 17, unique: true })
  nup: string;

  @Column({ name: "new", type: "enum", enum: YesNo, enumName: "yes_no" })
  is_new: YesNo;

  @Column({ type: "varchar", length: 50, nullable: true })
  recommendation_report: string | null;

  @Column({ type: "integer" })
  id_demand_subject: number;

  @ManyToOne(() => DemandSubject, (ds) => ds.protocols, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "id_demand_subject" })
  demandSubject: DemandSubject;

  @Column({ type: "varchar", length: 255, nullable: true })
  technology: string | null;

  @Column({ type: "enum", enum: YesNo, enumName: "yes_no" })
  technical_area_return: YesNo;

  @Column({ type: "enum", enum: YesNo, enumName: "yes_no" })
  cgitec_review: YesNo;

  @Column({ type: "enum", enum: ProtocolStatus, enumName: "protocol_status" })
  status: ProtocolStatus;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamp" })
  updated_at: Date;

  @Column({ type: "integer", nullable: true })
  updated_by: number | null;

  @ManyToOne(() => User, { onDelete: "SET NULL", nullable: true })
  @JoinColumn({ name: "updated_by" })
  updatedByUser: User;

  @OneToMany(() => ObservationProtocol, (obs) => obs.protocol)
  observations: ObservationProtocol[];
}
