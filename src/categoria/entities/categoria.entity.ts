import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Transform, TransformFnParams } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import { Produto } from '../../produto/entities/produto.entity';

@Entity({name: 'tb_categorias'})

export class Categoria {
    @PrimaryGeneratedColumn()
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    descricao: string;

    // Criando a Relação OneToMany (Uma Categoria para Muitos Produtos)
    @OneToMany(() => Produto, (produto) => produto.categoria)
    produto: Produto[];
}