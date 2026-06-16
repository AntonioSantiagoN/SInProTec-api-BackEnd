import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Protocol } from "./Protocol";

@Entity("DemandSubject")
export class DemandSubject {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "text" })
  name: string;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;

  @OneToMany(() => Protocol, (protocol) => protocol.demandSubject)
  protocols: Protocol[];
}
