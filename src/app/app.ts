import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { Avaliacoes } from './components/avaliacoes/avaliacoes';
import { Contato } from './components/contato/contato';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Localizacao } from './components/localizacao/localizacao';
import { Produtos } from './components/produtos/produtos';
import { Promocoes } from './components/promocoes/promocoes';
import { Sobre } from './components/sobre/sobre';
import { WhatsappButton } from './components/whatsapp-button/whatsapp-button';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Hero,
    Produtos,
    Promocoes,
    Sobre,
    Localizacao,
    Contato,
    Avaliacoes,
    Footer,
    WhatsappButton,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    revealElements.forEach((element) => this.observer?.observe(element));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
