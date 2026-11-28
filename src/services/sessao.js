import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const CHAVE_TOKEN = 'token';

// Login simplificado: gera o token da sessao e guarda de forma segura
export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') {
      window.localStorage?.removeItem(CHAVE_TOKEN);
      window.sessionStorage?.setItem(CHAVE_TOKEN, token);
    }
  } else {
    await SecureStore.setItemAsync(CHAVE_TOKEN, token);
  }
  return token;
}

export async function obterToken() {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') {
      return window.sessionStorage?.getItem(CHAVE_TOKEN) ?? null;
    }
    return null;
  }
  return SecureStore.getItemAsync(CHAVE_TOKEN);
}
