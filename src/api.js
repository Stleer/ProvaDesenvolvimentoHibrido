import { API_URL } from './config';

export async function listarProdutos() {
  const resposta = await fetch(`${API_URL}?limit=30`);
  if (!resposta.ok) {
    throw new Error('Falha ao buscar produtos');
  }
  const dados = await resposta.json();
  return dados.products;
}

export async function buscarProduto(id) {
  const resposta = await fetch(`${API_URL}/${id}`);
  if (!resposta.ok) {
    throw new Error('Falha ao buscar detalhe do produto');
  }
  return resposta.json();
}
