// import { MovieEntitie } from "src/movie/entities/movie.entitie";
// import { Column, CreateDateColumn, Entity, Generated, JoinColumn, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

// @Entity({name: "reviews"})
// export class ReviewEntity {
//   @PrimaryGeneratedColumn('uuid') // Декоратор первичного ключа\
//   id: string;

//   @Column({
//     type: 'text',
//   })
//   text: string;

//   @Column({
//     type: 'decimal',
//     precision: 3,
//     scale: 1,
//     default: 0.0
//   })
//   rating: number;


//   @Column({
//     name: "movie_id",
//     type: "uuid",
//   })
//   movieId: string

//   @ManyToOne(() => MovieEntitie, movie => movie.reviews, {onDelete: 'CASCADE',})
//   @JoinColumn({name: "movie_id"})
//   movie:MovieEntitie;

//   @CreateDateColumn({
//     name: 'created_at',
//   })
//   createdAt: Date;

//   @UpdateDateColumn({
//     name: 'updated_at',
//   })
//   updatedAt: Date;
// }