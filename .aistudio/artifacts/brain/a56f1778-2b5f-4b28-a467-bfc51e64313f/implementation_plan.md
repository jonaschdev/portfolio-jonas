# Portfólio jonas.dev — Plano Revisado (Leve e Otimizado)

Reconstrução completa do portfólio de **Jonas Chaves** em português (PT-BR), seguindo fielmente o layout minimalista da imagem modelo, focado em **projetos, conhecimentos e contato** e construído com **zero dependências externas extras** para rodar liso até em computadores sem aceleração de hardware.

## Revisão do Usuário e Decisões Críticas

> [!IMPORTANT]
> Todos os seus ajustes foram incorporados — incluindo os **dois prints reais do Pomo-chan (modo claro e modo escuro)** já recebidos e a prioridade de **desempenho leve com recursos nativos** (sem Bootstrap, sem bibliotecas de animação e sem efeitos pesados de blur).

- **Confirmado — Performance e código nativo**: **Nenhum pacote externo será instalado**. Sem Bootstrap, sem bibliotecas de animação (como Framer Motion ou GSAP), sem `backdrop-filter: blur`, sem `filter: blur` gigante e sem loops contínuos de animação — tudo em **HTML semântico, CSS nativo (com Tailwind já instalado), TypeScript/JavaScript e SVGs leves inline**.
- **Confirmado — E-mail atualizado**: Todo o site e o formulário de contato usam **`jonascontatotrabalho@gmail.com`**.
- **Confirmado — Conhecimentos sem React**: A lista exibe apenas `JavaScript`, `TypeScript`, `Python`, `Java`, `SQL`, `Git` e `GitHub`.
- **Confirmado — Sem empresas nem histórico de trabalho**: Nenhuma experiência profissional (`RH+ Experts`, `CEUMA`, `UNDB`) será exibida na página; o currículo completo fica disponível apenas no download do PDF.
- **Confirmado — Card `Em breve` simplificado**: Exibe apenas o título **`Em breve`**, sem subtítulo adicional.
- **Confirmado — Prints reais do Pomo-chan (claro e escuro)**: Recebidos! No **card da vitrine**, aplicamos um **enquadramento CSS centralizado** (`object-cover` focado no painel do timer `30:00` e nos botões, ocultando a barra da janela) em cards ligeiramente mais amplos (`max-w-5xl`). No **modal de detalhes**, a captura aparece **inteira e sem corte**, incluindo a barra lateral (`Timer`, `Sprints`, `Livros`, `Cozy`, `Ajustes`, `Sobre`) e o mascote, com alternância direta entre modo claro e escuro.
- **Confirmado — Avatar no Hero e Contato**: Será usada a **imagem de perfil que você acabou de enviar** (`/assets/aistudio/download_a96edb43.jpg`), recortada em círculo (`object-cover object-top`) com o aro verde-musgo e `radial-gradient` CSS estático (zero custo de GPU).

---

## 1. Visão Geral e Conceito

- **O que o site faz**: Apresenta Jonas Chaves com foco direto em **projetos, conhecimentos técnicos e contato**, oferecendo alternância real entre **modo escuro e modo claro** com carregamento instantâneo e baixo uso de CPU/memória.
- **Público-alvo**: Recrutadores, desenvolvedores e contatos profissionais em qualquer dispositivo — inclusive notebooks antigos, navegadores integrados e máquinas sem aceleração de hardware.
- **Valor principal**: Experiência fiel ao modelo visual, rápida de carregar e agradável de navegar, com vitrine de projetos em modal, formulário direto e download do currículo em PDF.

---

## 2. Experiência do Usuário e Design Visual

### Fluxos Principais
1. **Abertura (Hero)**: Avatar circular com aro verde-musgo, manchete (`Construindo soluções / do front ao back.`), resumo objetivo sem citar empresas ou React, 3 botões (`Fale comigo`, `LinkedIn`, `GitHub`), link discreto **`Baixar currículo (PDF)`** e mini faixa de ícones (`JavaScript`, `TypeScript`, `Python`, `Java`, `SQL`, `Git`, `GitHub`).
2. **Alternância de Tema (Escuro / Claro)**: Botão leve no cabeçalho usando JavaScript nativo e variáveis CSS (`:root` / `.dark`), persistido em `localStorage`, que atualiza instantaneamente o tema do site e o print exibido do **Pomo-chan**.
3. **Projetos**: Grade simétrica de 2 cards:
   - **Pomo-chan** (`Aplicativo Pomodoro para estudantes`): Exibe o **print real correspondente ao tema ativo** (claro ou escuro), com recorte CSS limpo focado na área central do timer (`30:00`, botões `Iniciar`/`Resetar` e controles) para máxima legibilidade dentro do card. Ao clicar no card ou no botão `↗`, abre o **modal nativo leve** com a **imagem completa sem corte**, seletor claro/escuro, descrição das funcionalidades visíveis (`Timer`, `Sprints`, `Livros`, `Cozy`, `Ajustes`), stack (`Electron` e `JavaScript`) e link do GitHub.
   - **Em breve**: Card minimalista com SVG inline leve e apenas o título **`Em breve`**.
4. **Conhecimentos**: Seção fiel ao modelo com título `Tecnologias & ferramentas` e os 7 ícones vetoriais monocromáticos inline (`JavaScript`, `TypeScript`, `Python`, `Java`, `SQL`, `Git`, `GitHub`) com legendas limpas — sem aba de experiência e sem citar empresas.
5. **Contato**: Dois cards lado a lado:
   - **Esquerda (`E-mail`)**: Exibe **`jonascontatotrabalho@gmail.com`**, botão verde `Enviar e-mail`, ação `Copiar` (com feedback `"Copiado!"`), atalho de **WhatsApp** e download direto do **currículo em PDF**.
   - **Direita (Formulário direto)**: Avatar compacto, `@jonaschdev · São Luís, MA` e formulário nativo com validação simples (`Nome`, `Seu e-mail`, `Mensagem`) que dispara `mailto:jonascontatotrabalho@gmail.com` preenchido, com fallback para copiar o texto da mensagem.

### Identidade Visual, Performance e Tema
- **Direção estética**: Minimalista autoral fiel à imagem modelo, sem Bootstrap, sem efeitos pesados de vidro fosco (`backdrop-filter`), sem sombras gigantes difusas e sem animações contínuas em loop.
- **Paleta — Modo Escuro (padrão, regra 60-30-10)**:
  - **60% Fundo**: Obsidian neutro (`--background: #0d0f0d`) com brilho radial verde-oliva estático feito apenas com `radial-gradient` em CSS puro.
  - **30% Superfícies**: Cards em grafite suave (`--surface: #141714`), bordas sólidas finas (`1px solid #252a25`), texto off-white (`--foreground: #f2f4f2`) e secundário (`--muted: #9aa09a`).
  - **10% Acento**: Verde-musgo (`--accent: #689f48`, hover `#78b356`) na 2ª linha da manchete, aro do avatar, rótulo `PROJETOS` e botões primários.
- **Paleta — Modo Claro**:
  - **60% Fundo**: Neutro claro (`--background: #f6f7f5`).
  - **30% Superfícies**: Cards brancos (`--surface: #ffffff`), bordas finas (`1px solid #e2e5df`), texto grafite (`--foreground: #141814`) e secundário (`--muted: #5b625b`).
  - **10% Acento**: Verde-musgo com contraste reforçado (`--accent: #4a7c2f`).
- **Tipografia leve**: Carregamento assíncrono não bloqueante (`font-display: swap`) de `Plus Jakarta Sans` com fallback imediato para fonte nativa do sistema (`system-ui, -apple-system, sans-serif`) — garantindo abertura rápida mesmo em conexão lenta.
- **Otimização para sem aceleração de hardware**:
  - Sem `backdrop-filter: blur` no cabeçalho ou no modal (usa fundo sólido/translúcido simples `rgba` de renderização instantânea).
  - Sem `filter: blur(...)` em camadas de fundo e sem parallax no scroll.
  - Transições restritas a `color`, `background-color`, `border-color` e `opacity` (`<= 180ms`), respeitando `prefers-reduced-motion: reduce`.
  - Ícones em SVG inline enxuto (zero pacotes extras ou bibliotecas de fontes de ícones).
  - Imagens com dimensões definidas, `decoding="async"` e `loading="lazy"` abaixo da dobra.

---

## 3. Decisões de Produto e Trade-Offs

- **Zero dependências externas novas**
  - *Abordagem escolhida*: Usar apenas o que já existe no projeto base, escrevendo interações (modal, cópia, validação, troca de tema, scroll ativo e ícones) diretamente em TypeScript, React e CSS nativo.
  - *Por quê*: Bundle final muito menor, parse/execução mais rápidos e renderização suave mesmo em máquinas sem GPU dedicada.
  - *Alternativas descartadas*: Bootstrap, Framer Motion, bibliotecas de ícones grandes ou efeitos de blur em canvas/CSS.
- **CSS puro para profundidade e destaque**
  - *Abordagem escolhida*: Substituir blurs, vidros foscos e animações contínuas por superfícies sólidas, bordas `1px` limpas e um único `radial-gradient` estático no Hero.
  - *Por quê*: Entrega a mesma estética do modelo com custo praticamente zero de pintura no navegador.
- **Portfólio enxuto (sem histórico de empresas)**
  - *Abordagem escolhida*: Manter a página focada apenas em projetos, conhecimentos e contato; detalhes profissionais completos ficam apenas no PDF para download.
- **Formulário via `mailto:` para `jonascontatotrabalho@gmail.com`**
  - *Abordagem escolhida*: Validação nativa + abertura do cliente de e-mail preenchido + cópia rápida da mensagem, sem depender de backend ou APIs externas.

---

## 4. Arquitetura Técnica e Estratégia de Dados

### Diagrama de Componentes e Fluxo

```text
┌──────────────────────────────────────────────────────────┐
│                 Dados Locais (TypeScript)                │
│  Perfil · Projetos (prints claro/escuro) · Tecnologias   │
└───────────────────────────┬──────────────────────────────┘
                            │
┌───────────────────────────▼──────────────────────────────┐
│      Estado Nativo Leve (Tema Claro/Escuro · Modal)      │
└───────────────────────────┬──────────────────────────────┘
                            │
┌───────────────────────────▼──────────────────────────────┐
│                Página Principal (CSS Puro)               │
│  ┌────────────────────────────────────────────────────┐  │
│  │ Barra Superior Sólida (jonas.dev · Links · Tema)   │  │
│  ├────────────────────────────────────────────────────┤  │
│  │ Hero (Avatar · Manchete · CTAs · CV · Mini Ícones) │  │
│  ├────────────────────────────────────────────────────┤  │
│  │ Projetos (Pomo-chan Print · Card Em breve)         │──┼──► Modal Leve
│  ├────────────────────────────────────────────────────┤  │    (Overlay sólido RGBA,
│  │ Conhecimentos (JS · TS · Python · Java · SQL · Git)│  │     troca print claro/escuro)
│  ├────────────────────────────────────────────────────┤  │
│  │ Contato (jonascontatotrabalho@gmail.com · Form)    │  │
│  ├────────────────────────────────────────────────────┤  │
│  │ Rodapé (jonas.dev — © 2026)                        │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

### Modelo de Dados
- **Perfil**: Nome (`Jonas Chaves`), marca (`jonas.dev`), resumo, imagem de perfil enviada (`/assets/aistudio/download_a96edb43.jpg`), caminho do PDF, e-mail (`jonascontatotrabalho@gmail.com`), WhatsApp (`(98) 98466-7481`), LinkedIn e GitHub.
- **Projetos**:
  - `Pomo-chan`: título, subtítulo (`Aplicativo Pomodoro para estudantes`), descrição, stack (`Electron`, `JavaScript`), caminhos dos prints (`claro` e `escuro`) e links.
  - `Em breve`: apenas título `Em breve` e visual minimalista estático.
- **Conhecimentos**: Lista fixa de 7 itens — `JavaScript`, `TypeScript`, `Python`, `Java`, `SQL`, `Git` e `GitHub`.

### Mapeamento de Interações e Estados
- **Tema (`dark` / `light`)**: Alterna classe no elemento raiz via `localStorage`, atualiza variáveis CSS semânticas instantaneamente e troca o print do **Pomo-chan**.
- **Navegação ativa**: `IntersectionObserver` nativo (sem listener pesado de `scroll`) para destacar suavemente `Início`, `Projetos`, `Conhecimentos` e `Contato`, além do controle do menu mobile.
- **Modal de Projetos**: Overlay simples com fundo `rgba` opaco (zero blur), fechamento por `ESC`, botão `✕` ou clique fora e alternância de visualização entre print claro e escuro no **Pomo-chan**.
- **Cópia de e-mail & download do PDF**: `navigator.clipboard` com fallback nativo e feedback `"Copiado!"`, além de link direto `download` para o currículo em PDF.
- **Formulário de contato**: Validação nativa HTML5/TypeScript, disparo `mailto:jonascontatotrabalho@gmail.com` preenchido e opção de copiar o texto da mensagem.
