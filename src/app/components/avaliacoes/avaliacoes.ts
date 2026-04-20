import { Component } from '@angular/core';

@Component({
  selector: 'app-avaliacoes',
  imports: [],
  templateUrl: './avaliacoes.html',
  styleUrl: './avaliacoes.scss',
})
export class Avaliacoes {
  protected readonly avaliacoes = [
    {
      nome: 'Juliana R.',
      texto: 'Loja linda, atendimento excelente e preços muito melhores do que eu esperava.',
    },
    {
      nome: 'Carlos M.',
      texto: 'Comprei tênis e bermuda em promoção. Valeu muito a pena e fui super bem atendido.',
    },
    {
      nome: 'Patrícia A.',
      texto: 'Sempre encontro novidades e peças bonitas para toda a família.',
    },
    {
      nome: 'Fernanda S.',
      texto: 'A melhor parte é a variedade com preço justo. Recomendo para quem mora em Marília.',
    },
  ];
}
