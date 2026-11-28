import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = 'favoritos';
const FavoritosContext = createContext(null);

export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem(CHAVE)
      .then((salvo) => {
        if (salvo) setFavoritos(JSON.parse(salvo));
      })
      .catch(() => {});
  }, []);

  function alternarFavorito(id) {
    setFavoritos((atual) => {
      const novo = atual.includes(id) ? atual.filter((f) => f !== id) : [...atual, id];
      AsyncStorage.setItem(CHAVE, JSON.stringify(novo)).catch(() => {});
      return novo;
    });
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, alternarFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  return useContext(FavoritosContext);
}
