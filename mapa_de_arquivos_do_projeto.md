# Mapa de Arquivos — Arena Cast

Guia rápido para entender a função de cada arquivo do projeto e saber exatamente onde pedir alterações (economizando tokens na IA).

---

## Pastas Principais

| Pasta | Para que serve |
| :--- | :--- |
| **`electron/`** | Código que roda apenas no **Windows (Desktop)**. Controla a janela do app, permissões, captura de áudio isolado (WASAPI) e futuras atualizações automáticas. |
| **`src/`** | Código da **interface visual** (React). É o que você e seus amigos veem e clicam, tanto no `.exe` quanto no site (Vercel). |

---

## Arquivos do Desktop (`electron/`)

* **`electron/main.js`**: O "cérebro" do programa no Windows. Abre a janela do aplicativo, gerencia a captura de tela/áudio por processo (WASAPI) e responde aos pedidos da interface via IPC.
* **`electron/preload.cjs`**: A "ponte segura" entre o Windows (`main.js`) e a tela (`App.tsx`). É ele que libera funções como `window.electronAPI` para a interface usar sem comprometer a segurança.

---

## Arquivos da Interface (`src/`)

* **`src/App.tsx`**: O coração visual e lógico do app. Contém os botões, criação/entrada em sala, player de vídeo, controles de áudio e a conexão P2P (PeerJS/WebRTC).
* **`src/index.css`**: Estilos visuais, cores, fontes e layout geral da tela.
* **`src/main.tsx`**: Arquivo de inicialização que conecta o `App.tsx` ao `index.html`.

---

## Arquivos de Configuração (Raiz)

* **`package.json`**: Ficha técnica do projeto. Guarda o nome, a **versão atual** (ex.: `1.1.0`), a lista de bibliotecas instaladas, os scripts (`npm run build`, `electron:build`) e as regras para gerar o instalador `.exe`.
* **`package-lock.json`**: Trava as versões exatas das bibliotecas instaladas para que o programa funcione igual em qualquer máquina. *(Nunca edite manualmente.)*
* **`index.html`**: Página base onde o aplicativo é carregado. Define o título da aba/janela e importa o código inicial.
* **`vite.config.ts`**: Configuração do **Vite**, a ferramenta que compila e empacota o visual (`src/`) na pasta `dist/`.
* **`tsconfig.json`**: Regras do TypeScript (ajuda a evitar erros de código nos arquivos `.ts`/`.tsx`).
* **`vercel.json`**: Configuração de hospedagem da versão web na **Vercel** (para quem assiste pelo navegador).
* **`.env.example`**: Modelo de variáveis de ambiente/configurações opcionais (chaves ou URLs).
* **`metadata.json`**: Metadados do projeto (geralmente gerado na criação inicial pelo AI Studio).
* **`README.md`**: Página de apresentação do projeto que aparece no GitHub (descrição e como instalar).
* **`CONTEXT.md`**: Lista enxuta dos arquivos do projeto usada para dar contexto rápido às IAs sem gastar tokens.

---

## Dica de Ouro (Onde mexer em cada pedido)

* **Mudar botão, cor, texto ou layout:** altere apenas **`src/App.tsx`** (ou `src/index.css`).
* **Mudar áudio isolado, captura de janela ou auto-update:** altere **`electron/main.js`** + **`electron/preload.cjs`**.
* **Mudar número da versão ou ícone do `.exe`:** altere **`package.json`**.