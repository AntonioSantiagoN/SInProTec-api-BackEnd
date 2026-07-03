import {
  AfterLoad,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { ResponsibleArea } from "./enums";
import { ObservationConitec } from "./ObservationConitec";
import { User } from "./User";

@Entity("ConitecMonitoring")
export class ConitecMonitoring {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  tecnologia: string;

  @Column({ type: "varchar", length: 100 })
  portaria_incorporacao: string;

  @Column({ type: "varchar", length: 100, nullable: true })
  relatorio_recomendacao: string | null;

  @Column({ type: "timestamp", nullable: true })
  data_incorporacao: Date | null;

  @Column({ type: "timestamp", nullable: true })
  limite_disponibilizacao: Date | null;

  @Column({ type: "timestamp", nullable: true })
  data_disponibilizacao: Date | null;

  @Column({ type: "text", nullable: true })
  status: string | null;

  @Column({ type: "varchar", length: 100, nullable: true })
  portaria_disponibilizacao: string | null;

  @Column({ type: "varchar", length: 50 })
  codigo_procedimento: string;

  @Column({ type: "enum", enum: ResponsibleArea, enumName: "responsible_area" })
  area_responsavel: ResponsibleArea;

  @Column({ type: "varchar", length: 25 })
  sei: string;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamp" })
  updated_at: Date;

  @Column({ type: "integer", nullable: true })
  updated_by: number | null;

  @ManyToOne(() => User, { onDelete: "SET NULL", nullable: true })
  @JoinColumn({ name: "updated_by" })
  updatedByUser: User;

  @OneToMany(() => ObservationConitec, (obs) => obs.conitecMonitoring)
  observations: ObservationConitec[];

  dias_disponibilizacao: number | null;

  @AfterLoad()
  calculateDiasDisponibilizacao() {
    if (this.data_disponibilizacao && this.data_incorporacao) {
      const diffMs = this.data_disponibilizacao.getTime() - this.data_incorporacao.getTime();
      this.dias_disponibilizacao = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    } else {
      this.dias_disponibilizacao = null;
    }
  }
}
