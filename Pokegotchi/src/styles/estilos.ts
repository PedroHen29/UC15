import { StyleSheet } from 'react-native';
import { cores } from './cores';

export const estilos = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: cores.fundo,
    padding: 16,
    paddingTop: 50,
  },
  cabecalho: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  titulo: {
    color: cores.amarelo,
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: cores.azul,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  subtitulo: {
    color: cores.preto,
    fontSize: 15,
    textAlign: 'center',
    marginTop: 4,
    fontWeight: '600'
  },
  card: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    boxShadow: "0px 8px 12px rgba(0, 0, 0, 0.5)"
  },
  tituloCard: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.preto,
    marginBottom: 8,
  },
  mensagem: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: cores.texto,
  },
  linhaBotoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: cores.fundo,
  },
});
