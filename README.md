# jonas.dev

Meu portfólio pessoal, feito para reunir meus projetos, tecnologias que estudo e formas simples de entrar em contato.

A ideia aqui foi manter tudo bem direto, leve e confortável de navegar — tanto no modo escuro quanto no modo claro — evitando bibliotecas pesadas e efeitos que travam em computadores mais simples.

## O que tem no site

- Apresentação inicial com links rápidos e download do currículo em PDF
- Vitrine de projetos com modal de detalhes (incluindo as capturas em modo claro e escuro do **Pomo-chan**)
- Seção de conhecimentos e ferramentas
- Área de contato com e-mail (`jonascontatotrabalho@gmail.com`) e card do Discord integrado em tempo real via [Lanyard](https://github.com/Phineas/lanyard)
- Alternância entre tema escuro e tema claro

## O que você precisa para rodar

Antes de começar, é só ter instalado no computador:

- [Node.js](https://nodejs.org/) (versão 18 ou mais recente)
- [Git](https://git-scm.com/) (opcional, se quiser clonar pelo terminal)

O `npm` já vem junto com o Node.js, então não precisa instalar mais nada além disso.

## Como rodar localmente

### Jeito rápido (Windows)

É só dar um duplo clique no arquivo **`iniciar.bat`** na pasta do projeto. Ele verifica se o Node.js está instalado, instala as dependências automaticamente na primeira vez e já sobe o site em `http://localhost:3000`.

### Pelo terminal

1. Clone o repositório (ou baixe os arquivos em ZIP e extraia):

```bash
git clone https://github.com/jonaschdev/SEU-REPOSITORIO.git
cd SEU-REPOSITORIO
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Depois é só abrir `http://localhost:3000` no navegador.

## Outros comandos úteis

- Gerar a versão de produção: `npm run build`
- Visualizar a versão de produção localmente: `npm run preview`
- Verificar os tipos do TypeScript: `npm run lint`

## Contato

- E-mail: `jonascontatotrabalho@gmail.com`
- GitHub: [github.com/jonaschdev](https://github.com/jonaschdev)
- LinkedIn: [linkedin.com/in/jonaschaves-dev](https://www.linkedin.com/in/jonaschaves-dev)
- Discord: `jones.dev_`
