import { Component } from '@angular/core';

@Component({
  selector: 'app-produtos',
  imports: [],
  templateUrl: './produtos.html',
  styleUrl: './produtos.scss',
})
export class Produtos {
  protected readonly produtos = [
    {
      nome: 'Camiseta Básica',
      preco: 'R$ 39,99',
      imagem: 'https://placehold.co/600x700/141414/FFD700?text=Camiseta+B%C3%A1sica',
    },
    {
      nome: 'Tênis Esportivo',
      preco: 'R$ 129,99',
      imagem: 'https://placehold.co/600x700/111111/FFD700?text=T%C3%AAnis+Esportivo',
    },
    {
      nome: 'Calça Jeans',
      preco: 'R$ 89,99',
      imagem: 'https://placehold.co/600x700/171717/FFD700?text=Cal%C3%A7a+Jeans',
    },
    {
      nome: 'Conjunto Fitness',
      preco: 'R$ 99,99',
      imagem: 'https://placehold.co/600x700/131313/FFD700?text=Conjunto+Fitness',
    },
    {
      nome: 'Bermuda Masculina',
      preco: 'R$ 49,99',
      imagem: 'https://placehold.co/600x700/101010/FFD700?text=Bermuda+Masculina',
    },
    {
      nome: 'Vestido Casual',
      preco: 'R$ 79,99',
      imagem: 'https://placehold.co/600x700/181818/FFD700?text=Vestido+Casual',
    },
  ];
}
