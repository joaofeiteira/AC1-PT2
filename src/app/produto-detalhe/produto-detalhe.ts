import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Produtos, Produto } from '../produtos/produtos';

@Component({
  selector: 'app-produto-detalhe',
  standalone: false,
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css'
})
export class ProdutoDetalhe implements OnInit {
  produto: Produto | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.route.params.subscribe(params => {
      const id = +params['id'];

      this.produto = Produtos.produtos.find(p => p.id === id);
    });
  }

  voltarParaProdutos(): void {
    this.router.navigate(['/produtos']);
  }
}
