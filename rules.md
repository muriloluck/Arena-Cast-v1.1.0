# Regras Obrigatórias — Economia de Tokens e Execução

1. **Idioma:** responda sempre em português, de forma direta e curta. Sem saudações, elogios ou perguntas no final.
2. **Contexto mínimo:** leia e altere **somente** os arquivos explicitamente citados no prompt. Nunca varra o projeto inteiro e nunca leia `node_modules/`, `dist/`, `release/` ou `.git/`.
3. **Edição cirúrgica:** nunca reescreva um arquivo inteiro se a mudança for pontual. Altere apenas o trecho necessário (diff).
4. **Sem explicação longa:** não ensine teoria nem comente linha por linha. Diga apenas em 1–3 tópicos o que foi alterado e em qual arquivo.
5. **Sem loops de terminal:** não rode `npm run electron:build` nem testes longos automaticamente. Quando precisar testar ou gerar `.exe`, apenas me informe o comando exato para eu rodar no meu terminal.
6. **Preservar o que funciona:** nunca altere a lógica de isolamento de áudio/WASAPI, IPC ou WebRTC a menos que o prompt peça exatamente isso.