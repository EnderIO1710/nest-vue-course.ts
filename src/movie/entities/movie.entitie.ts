// import { ActorEntity } from "src/actor/entities/actor.entity";
// import { ReviewEntity } from "src/review/entity/review.entity";
// import { Column, CreateDateColumn, Entity, Generated, JoinTable, ManyToMany, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

// @Entity({name: "movies"})
// export class MovieEntitie {
//   @PrimaryGeneratedColumn('uuid') // Декоратор первичного ключа\
//   id: string;

//   @Column({
//     type: 'varchar',
//     length: 128,
//   })
//   title: string;

//   @Column({
//     type: 'text',
//     nullable: true,
//   })
//   description: string;

//   @Column({
//     type: 'decimal',
//     precision: 3,
//     scale: 1,
//     default: 0.0
//   })
//   rating: number;

//   @Column({
//     name: 'release_year',
//     type: 'int',
//     unsigned: true,
//   })
//   releaseYear: number;

//   @Column({
//     name: 'is_available',
//     type: 'boolean',
//     default: false,
//   })
//   isAvailable: boolean;

//   @OneToMany(() => ReviewEntity, (review) => review.movie)
//   reviews: ReviewEntity[];

//   @ManyToMany(() => ActorEntity, (actor) => actor.movies)
//   @JoinTable({
//     name: 'movie_actors',
//     joinColumn: {
//       name: "movie_id",
//       referencedColumnName: 'id'
//     },
//     inverseJoinColumn: {
//       name: 'actor_id',
//       referencedColumnName: 'id'
//     }
//   })
//   actors: ActorEntity[];

//   @CreateDateColumn({
//     name: 'created_at',
//   })
//   createdAt: Date;

//   @UpdateDateColumn({
//     name: 'updated_at',
//   })
//   updatedAt: Date;
// }