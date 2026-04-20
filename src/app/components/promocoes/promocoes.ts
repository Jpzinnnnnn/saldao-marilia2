import { Component } from '@angular/core';

@Component({
  selector: 'app-promocoes',
  imports: [],
  templateUrl: './promocoes.html',
  styleUrl: './promocoes.scss',
})
export class Promocoes {
  protected readonly promocoes = [
    {
      titulo: 'Mega Saldão da Semana',
      descricao: 'Descontos agressivos em peças selecionadas para renovar o guarda-roupa.',
      icone: 'fa-bolt',
    },
    {
      titulo: 'Leve 3 Pague 2',
      descricao: 'Promoção perfeita para montar looks completos gastando menos.',
      icone: 'fa-bag-shopping',
    },
    {
      titulo: 'Novidades toda semana',
      descricao: 'Chegadas frequentes de moda casual, fitness e infantil com preço baixo.',
      icone: 'fa-star',
    },
    {
      titulo: 'Estoque limitado',
      descricao: 'As melhores oportunidades acabam rápido. Garanta antes que termine.',
      icone: 'fa-fire',
    },
  ];
}
