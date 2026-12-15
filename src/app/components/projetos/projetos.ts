import { Component, signal } from '@angular/core';
import { ModalProjeto } from './modal-projeto/modal-projeto';

interface Projeto {
  titulo: string;
  descricao: string;
  urlImagem: string;
  urlRepositorio: string;
  urlAplicacao?: string;
  tecnologias: string[];
}

@Component({
  imports: [ModalProjeto],
  selector: 'app-projetos',
  templateUrl: './projetos.html',
})
export class Projetos {
  public readonly projetoSelecionado = signal<Projeto | undefined>(undefined);

  public readonly projetos: Projeto[] = [
    {
      titulo: 'LocaCar - Sistema de Gestão de Locadora de Veículos',
      descricao:
        'Sistema web Full Stack para gestão administrativa de locadoras de veículos, com controle de frota, clientes, condutores, preços e locações. Desenvolvido com arquitetura em camadas, API REST, testes automatizados e isolamento de dados entre empresas. Projeto de conclusão do curso de Desenvolvimento Web Full Stack da Academia do Programador.',
      urlImagem: '',
      urlRepositorio: 'https://github.com/JuliaaHartmann/locadora-de-veiculos',
      urlAplicacao: 'https://icy-grass-02c6dce0f.3.azurestaticapps.net',
      tecnologias: [
        'C#',
        '.NET 10',
        'ASP.NET Core',
        'Entity Framework Core',
        'Angular',
        'TypeScript',
        'SQL Server',
        'MSTest',
        'Vitest',
        'Playwright',
        'Docker',
        'Azure',
      ],
    },
    {
      titulo: 'Controle de Bar',
      descricao:
        'Sistema web para gerenciamento de estabelecimentos, com controle de mesas, garçons, produtos, contas e pedidos. Possui arquitetura multi-tenant, garantindo o isolamento dos dados entre diferentes estabelecimentos. Desenvolvimento individual dos módulos de Mesas e Produtos, participação conjunta no módulo de Pedidos e contribuição em testes automatizados de unidade, integração e ponta a ponta.',
      urlImagem: 'gif/controledebar.gif',
      urlRepositorio: 'https://github.com/JuliaaHartmann/controle-de-bar',
      urlAplicacao:
        'https://controle-de-bar-dotsisters-c5a3dng5a2b9gahm.canadacentral-01.azurewebsites.net/',
      tecnologias: [
        'C#',
        '.NET 10',
        'ASP.NET Core MVC',
        'Entity Framework Core',
        'SQL Server',
        'MSTest',
        'Moq',
        'Playwright',
        'Azure',
      ],
    },
    {
      titulo: 'NoteKeeper - Aplicação Web de Anotações',
      descricao:
        'Aplicação web Full Stack para gerenciamento de notas e categorias, com autenticação JWT, operações CRUD, filtros e controle de acesso aos dados por usuário. Desenvolvida com Angular no frontend e ASP.NET Core no backend, com persistência em SQL Server e testes unitários.',
      urlImagem: '',
      urlRepositorio: 'https://github.com/JuliaaHartmann/notekeeper',
      urlAplicacao: 'https://purple-water-077d0920f.6.azurestaticapps.net',
      tecnologias: [
        'C#',
        '.NET 10',
        'ASP.NET Core',
        'Entity Framework Core',
        'Angular',
        'TypeScript',
        'SQL Server',
        'xUnit',
        'Moq',
        'Azure',
      ],
    },
    {
      titulo: 'E-Agenda Tests - Testes Automatizados',
      descricao:
        'Projeto de qualidade de software voltado à validação de uma aplicação web de gestão de contatos, compromissos, tarefas, categorias e despesas. Inclui testes unitários, de integração e ponta a ponta (E2E), utilizando MSTest, Moq e Playwright.',
      urlImagem: '',
      urlRepositorio: 'https://github.com/JuliaaHartmann/e-agenda-tests',
      tecnologias: [
        'C#',
        '.NET',
        'MSTest',
        'Moq',
        'Playwright',
        'Testes Unitários',
        'Testes de Integração',
        'Testes E2E',
      ],
    },
    {
      titulo: 'E-Agenda - Sistema de Organização Pessoal',
      descricao:
        'Sistema web para organização pessoal, com gerenciamento de contatos, compromissos, tarefas, categorias e despesas. Desenvolvido com ASP.NET Core MVC, arquitetura em camadas, SQL Server e integração contínua com GitHub Actions.',
      urlImagem: '',
      urlRepositorio: 'https://github.com/JuliaaHartmann/e-agenda',
      urlAplicacao: 'https://e-agenda-gmbfawbqaghrbkaa.chilecentral-01.azurewebsites.net/',
      tecnologias: [
        'C#',
        '.NET 10',
        'ASP.NET Core MVC',
        'SQL Server',
        'Dapper',
        'GitHub Actions',
        'Azure',
      ],
    },
    // {
    //   titulo: 'Escola de Cursos - Sistema de Gestão Acadêmica',
    //   descricao:
    //     'Sistema web Full Stack para gerenciamento de uma escola de cursos, incluindo cursos, categorias, módulos, turmas, alunos, instrutores e matrículas. Desenvolvido com arquitetura em camadas, Entity Framework Core, SQL Server e integração contínua com GitHub Actions.',
    //   urlImagem: 'gif/escoladecursos.gif',
    //   urlRepositorio: 'https://github.com/JuliaaHartmann/escola-de-cursos',
    //   // urlAplicacao: 'https://escola-de-cursos-d6bagnbrc3h9dacj.chilecentral-01.azurewebsites.net/',
    //   tecnologias: [
    //     'C#',
    //     '.NET 10',
    //     'ASP.NET Core MVC',
    //     'Entity Framework Core',
    //     'SQL Server',
    //     'GitHub Actions',
    //     'Azure',
    //   ],
    // },
  ];
}
