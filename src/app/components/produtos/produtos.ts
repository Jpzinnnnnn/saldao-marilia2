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
      imagem: 'https://m.media-amazon.com/images/I/317PsGcqb0L._AC_SX569_.jpg',
    },
    {
      nome: 'Tênis Esportivo',
      preco: 'R$ 129,99',
      imagem: 'https://images.tcdn.com.br/img/img_prod/854830/tenis_nike_masculino_revolution_6_original_6391_1_d294daa7e1674f62b9888dfc0176b41d.jpg',
    },
    {
      nome: 'Calça Jeans slim',
      preco: 'R$ 89,99',
      imagem: 'https://images.tcdn.com.br/img/img_prod/769517/calca_jeans_hering_slim_31473_1_9af3b631720519dd6813a46ab314ebbe_20250514102115.jpg',
    },
    {
      nome: 'Camiseta Polo',
      preco: 'R$ 99,99',
      imagem: 'https://cdn.awsli.com.br/600x700/1925/1925256/produto/283982207/e13dcfeb-2749-49db-8307-a05730f9d8ed-dn2y9q8w0k.jpeg',
    },
    {
      nome: 'Bermuda Masculina',
      preco: 'R$ 49,99',
      imagem: 'https://flavios.vtexassets.com/arquivos/ids/224492/NIKE_FB4196-010_PRET_.jpg?v=638242599436570000',
    },
    {
      nome: 'Vestido Casual',
      preco: 'R$ 79,99',
      imagem: 'https://img.kwcdn.com/product/fancy/09571217-dc89-4f9b-a4b7-a2a1c9e31d83.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp',
    },
  ];
}
