import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";


@Entity()
export class User {
@PrimaryGeneratedColumn("uuid")
id!: string;


@Column({ nullable: true })
name?: string;


@Column({ unique: true })
email!: string;


@Column({ nullable: true })
password?: string | null;


@Column({ nullable: true })
googleId?: string | null;


@Column({ nullable: true })
resetToken?: string | null;


@Column({ type: "timestamp", nullable: true })
resetTokenExpiry?: Date | null;
}