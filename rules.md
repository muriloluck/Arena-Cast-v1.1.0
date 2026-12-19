# Abyss Live — Instruções e Status do Projeto (Atualizado)

## 1. Stack e Arquitetura
- **App:** Abyss Live (Electron + React + Vite + WebRTC/PeerJS + Supabase Realtime Presence).
- **Arquitetura de salas:** Sem campo de código manual. A tela inicial tem 3 botões fixos de entrada rápida:
  - **Lobby 1:** `abyss-live-lobby1-9x7k`
  - **Lobby 2:** `abyss-live-lobby2-4m2p`
  - **Lobby 3:** `abyss-live-lobby3-8r5q`

## 2. Configuração do Supabase (Presence sem banco)
- **URL (sempre base, NUNCA com `/rest/v1/`):** `https://bgwinsguuyccmnurkxeu.supabase.co`
- **Publishable Key:** `sb_publishable_IDNwYhgKaaueQNEy0fyJIw_6ZnQl3QO`
- **Uso:** Apenas `Realtime Presence` para contar e exibir `X online` nos botões de Lobby.
- **Resiliência:** Toda chamada ao Supabase (`subscribe`, `track`, `untrack`) deve estar dentro de `try/catch` para nunca travar a entrada na sala WebRTC se o Supabase oscilar.

## 3. Regras Críticas (Obrigatórias em toda alteração)
1. **Build Electron / Caminhos Relativos:**
   - Em `vite.config.ts` (ou `.js`), mantenha **SEMPRE** `base: './'`. Nunca remova ou troque para `'/'`.
   - No arquivo principal do Electron, carregue `dist/index.html` com caminho relativo (`loadFile(path.join(__dirname, '../dist/index.html'))`).
   - Nunca coloque caminhos absolutos iniciando com `/` no `index.html`.
2. **Integração Front + Lógica (NÃO altere só o visual):**
   - Ao modificar botões, telas ou inputs, atualize **sempre** os handlers (`onClick`), estados, validações e imports conectados a eles.
   - Nunca deixe um botão desconectado da função real.
   - Não dependa de `setState` assíncrono para ler o valor na linha seguinte: passe o `roomId` diretamente como parâmetro para a função de conexão.
   - Não reescreva o que já funciona — altere apenas os pontos necessários para manter UI e lógica sincronizadas.
3. **Execução:**
   - Não rode `build`, `lint` ou `dev` por conta própria (o usuário roda no PowerShell).
   - Seja direto e curto ao responder o que foi alterado (máximo 3 tópicos).
4. **Build padrão (referência):**
   - `npm.cmd run build; if ($?) { npm.cmd run electron:build }`
   - Fechar o app antes do build para evitar erro `EBUSY` no `app.asar`.

## 4. Status Atual
- Interface dos 3 Lobbys criada e input manual removido.
- `@supabase/supabase-js` instalado e configurado.
- Em fase de validação final do carregamento (`base: './'`) e da conexão direta dos botões `Lobby 1`, `Lobby 2` e `Lobby 3` à função WebRTC + Presence.