export const INICIAIS = ['bulbasaur', 'charmander ', 'squirtle'];

export const EVOLUCOES: Record<string, { nivel: number; proximo: string }> = {
  bulbasaur: { nivel: 16, proximo: 'ivysaur ' },
  ivysaur: { nivel: 36, proximo: 'venusaur' },
  charmander: { nivel: 16, proximo: 'charmeleon' },
  charmeleon: { nivel: 36, proximo: 'charizard' },
  squirtle: { nivel: 16, proximo: 'wartortle' },
  wartortle: { nivel: 36, proximo: 'blastoise' },
};

export const NIVEL_INICIAL = 5;
export const XP_POR_NIVEL = 100;
export const INTERVALO_TEMPO = 3000;
