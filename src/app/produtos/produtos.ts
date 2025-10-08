import { Component } from '@angular/core';
import { Router } from '@angular/router';

export interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  emEstoque: boolean;
}

@Component({
  selector: 'app-produtos',
  standalone: false,
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
})
export class Produtos {
  static produtos: Produto[] = [
    {
      id: 1,
      nome: 'Iphone 17',
      preco: 10000,
      descricao: 'Iphone 17 com 1TB de armazenamento',
      emEstoque: true
    },
    {
      id: 2,
      nome: 'Notebook AlienWare',
      preco: 7000,
      descricao: 'Notebook Gamer com 32GB de RAM',
      emEstoque: true
    },
    {
      id: 3,
      nome: 'Teclado Mecânico',
      preco: 200,
      descricao: 'Teclado switch vermelho',
      emEstoque: false
    },
    {
      id: 4,
      nome: 'Cadeira Gamer',
      preco: 600,
      descricao: 'Cadeira confortavel para longas horas de jogo',
      emEstoque: false
    },
    {
      id: 5,
      nome: 'Mouse Gamer Razer',
      preco: 350,
      descricao: 'Mouse para jogos com alta precisão',
      emEstoque: true
    }
  ];

  produtos: Produto[] = Produtos.produtos;

  constructor(private router: Router) {}

  comprarProduto(id: number): void {
    this.router.navigate(['/produto-detalhe', id]);
  }
}
