// import { MovieEntitie } from "src/movie/entities/movie.entitie";
// import { Column, CreateDateColumn, Entity, Generated, JoinColumn, ManyToMany, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

// @Entity({name: "actor"})
// export class ActorEntity {
//   @PrimaryGeneratedColumn('uuid') // Декоратор первичного ключа\
//   id: string;

//   @Column({
//     type: 'varchar',
//     length: 64
//   })
//   name: string;

//   @ManyToMany(() => MovieEntitie, (movie) => movie.actors)
//   movies:MovieEntitie[];

//   @CreateDateColumn({
//     name: 'created_at',
//   })
//   createdAt: Date;

//   @UpdateDateColumn({
//     name: 'updated_at',
//   })
//   updatedAt: Date;
// }