import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AuditAction } from "./enums";
import { User } from "./User";

@Entity("audit_logs")
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 100 })
  entity_name: string;

  @Column({ type: "integer" })
  entity_id: number;

  @Column({ type: "enum", enum: AuditAction, enumName: "audit_action" })
  action: AuditAction;

  @Column({ type: "integer", nullable: true })
  user_id: number | null;

  @ManyToOne(() => User, { onDelete: "SET NULL", nullable: true })
  @JoinColumn({ name: "user_id" })
  user: User;

  @Column({ type: "jsonb", nullable: true })
  old_values: Record<string, any> | null;

  @Column({ type: "jsonb", nullable: true })
  new_values: Record<string, any> | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
