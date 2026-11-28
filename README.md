# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Natã Loyola Do Nascimento Machado
- Matricula: 1250108185

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| `App.js` | Importava `./src/screens/ProdutoScreen` (arquivo inexistente) para a tela `Detalhe`. | Corrigi o import e o componente da rota `Detalhe` para `./src/screens/DetalheScreen`. |
| `App.js` | O `FavoritosProvider` não envolvia o `NavigationContainer`, fazendo `useFavoritos()` retornar `null` nas telas e quebrar ao desestruturar. | Importei o `FavoritosProvider` e envolvi o `NavigationContainer` com ele. |
| `src/screens/ListaScreen.js` | Ao navegar para `Detalhe`, enviava o parâmetro `{ id: item.id }`, mas `DetalheScreen` lia `route.params.produtoId`. | Alterei a chamada para `navigation.navigate('Detalhe', { produtoId: item.id })`. |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: `provahibrido`
- Colecao configurada no Firestore: `avaliacoes` (2 documentos de exemplo para `produtoId = 1`, com os campos `produtoId`, `nota` e `comentario`).

## Questao 3 - Credenciais fora do GitHub

- Criado o arquivo `.gitignore` ignorando `src/services/firebaseConfig.js`, `firebaseConfig.js`, `node_modules/`, `.expo/` e `.env*`.
- Movidas as credenciais do Firebase para `src/services/firebaseConfig.js` (mantido fora do repositorio e do historico de commits, enviado em anexo na tarefa do Teams).
- Atualizado `src/services/firebase.js` para importar `firebaseConfig` de `./firebaseConfig`.

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| `src/services/sessao.js` | O token de sessão era salvo com `AsyncStorage`, que no navegador grava os dados em texto puro no `localStorage` sem expiração (e sem criptografia no dispositivo). | Vazamento e sequestro de sessão: qualquer script malicioso (XSS) ou pessoa com acesso ao navegador/dispositivo consegue ler o token e se autenticar como o usuário. | Passei a usar `expo-secure-store` (`SecureStore`) em plataformas nativas e `sessionStorage` na web (limpando qualquer resquício do `localStorage`), evitando persistência insegura. |
| `src/screens/DetalheScreen.js` | O `setInterval` criado no `useEffect` não possuía função de limpeza (`clearInterval`), acumulando novos intervalos a cada abertura da tela de detalhe mesmo após voltar para a lista. | Vazamento de recursos e conexões (memory/connection leak): requisições de rede duplicadas continuam rodando indefinidamente, gastando dados/bateria e podendo estourar o limite de requisições (rate limit) da API. | Guardei o identificador do `setInterval` e adicionei `return () => { ativo = false; clearInterval(intervalId); }` no `useEffect` para limpar o timer ao sair da tela. |

## Questao 5 - Carregamento e tratamento de erro na lista

| Arquivo | O que foi implementado |
|---|---|
| `src/api.js` | Validacao de `!resposta.ok` em `listarProdutos()` e `buscarProduto(id)` para propagar erros HTTP em vez de tentar ler JSON invalido. |
| `src/screens/ListaScreen.js` | Estados `carregando` e `erro` com exibicao de `"Carregando..."` (`ActivityIndicator`) durante a requisicao e mensagem de erro amigavel com botao **"Tentar novamente"** quando nao houver internet ou a API falhar. |
