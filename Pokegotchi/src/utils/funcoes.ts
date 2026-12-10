import { Atributos } from '../types/Pokemon';

export function limitar(valor: number): number {
  return Math.max(0, Math.min(100, valor));
}

export function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function formatarNumero(id: number): string {
  return '#' + String(id).padStart(3, '0');
}


export function mensagemEstado(atributos: Atributos): string {
  const valores = Object.values(atributos)
  if (atributos.saciedade <= 30 && atributos.saciedade > 0) return 'Estou com fome.';
  if (atributos.energia <= 30 && atributos.energia > 0) return 'Estou cansado.';
  if (atributos.higiene <= 30 && atributos.higiene > 0) return 'Preciso de um banho.';
  if (atributos.felicidade <= 30 && atributos.felicidade > 0) return 'Estou triste.';
  if(atributos.saciedade === 0)return 'Estou com muita fome!'
  if(atributos.energia === 0) return 'Estou muito cansado!'
  if(atributos.higiene === 0) return 'Estou muito sujo!'
  if(atributos.felicidade === 0) return 'Estou muito triste!'
  if(valores.every((valor) => valor === 100)) return 'Estou otimo!'
  if(valores.every((valor) => valor === 0))return  'Estou quase morrendo!'
  return 'Estou Bem!';
}
