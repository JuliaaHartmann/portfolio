import { Component } from '@angular/core';

interface Habilidade {
  imagem: string;
  titulo: string;
  descricao: string;
}

@Component({
  selector: 'app-habilidades',
  imports: [],
  templateUrl: './habilidades.html',
})
export class Habilidades {
  public readonly habilidades: Habilidade[] = [
    {
      imagem: 'https://skillicons.dev/icons?i=cs&theme=dark',
      titulo: 'C#',
      descricao: 'Desenvolvimento de aplicações e implementação de soluções orientadas a objetos.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=dotnet&theme=dark',
      titulo: '.NET',
      descricao: 'Desenvolvimento de aplicações e serviços utilizando a plataforma .NET.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=dotnet&theme=dark',
      titulo: 'ASP.NET Core',
      descricao: 'Desenvolvimento de APIs REST e aplicações web no backend.',
    },
    {
      imagem:
        'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/entityframeworkcore/entityframeworkcore-original.svg',
      titulo: 'Entity Framework Core',
      descricao: 'Mapeamento objeto-relacional e acesso a bancos de dados.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=angular&theme=dark',
      titulo: 'Angular',
      descricao: 'Desenvolvimento de interfaces e aplicações web com componentes.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=ts&theme=dark',
      titulo: 'TypeScript',
      descricao: 'Desenvolvimento de aplicações com tipagem estática.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=js&theme=dark',
      titulo: 'JavaScript',
      descricao: 'Programação e implementação de funcionalidades para aplicações web.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=html&theme=dark',
      titulo: 'HTML',
      descricao: 'Estruturação semântica e acessível de páginas web.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=scss&theme=dark',
      titulo: 'SCSS',
      descricao: 'Criação de estilos organizados, reutilizáveis e responsivos.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=rxjs&theme=dark',
      titulo: 'RxJS',
      descricao: 'Composição e gerenciamento de fluxos assíncronos.',
    },
    {
      imagem:
        'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg',
      titulo: 'SQL Server',
      descricao: 'Modelagem, consultas e gerenciamento de bancos de dados relacionais.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=postgres&theme=dark',
      titulo: 'PostgreSQL',
      descricao: 'Persistência e gerenciamento de dados relacionais.',
    },
    {
      imagem:
        'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg',
      titulo: 'Playwright',
      descricao: 'Automação de testes de ponta a ponta (E2E) em aplicações web.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=cypress&theme=light',
      titulo: 'Cypress',
      descricao: 'Automação de testes de aplicações web.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=dotnet&theme=dark',
      titulo: 'MSTest',
      descricao: 'Execução e organização de testes automatizados no ecossistema .NET.',
    },
    {
      imagem: 'https://raw.githubusercontent.com/xunit/media/main/logo-128.png',
      titulo: 'xUnit',
      descricao: 'Framework para criação e execução de testes automatizados em .NET.',
    },
    {
      imagem:
        'https://raw.githubusercontent.com/devlooped/moq/1f31df466bf5513b32ef0a0338e242bc51180c7f/assets/img/moq-icon.png',
      titulo: 'Moq',
      descricao: 'Criação de objetos simulados para testes unitários.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=git&theme=dark',
      titulo: 'Git',
      descricao: 'Versionamento de código e gerenciamento de alterações.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=docker&theme=dark',
      titulo: 'Docker',
      descricao: 'Criação e gerenciamento de ambientes conteinerizados.',
    },
    {
      imagem: 'https://skillicons.dev/icons?i=azure&theme=dark',
      titulo: 'Microsoft Azure',
      descricao: 'Publicação e hospedagem de aplicações na nuvem.',
    },
  ];
}
