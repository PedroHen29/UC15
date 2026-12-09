import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { cores } from '../styles/cores';

interface Props {
  titulo: string;
  cor: string;
  onPress: () => void;
}

export default function ActionButton({ titulo, cor, onPress }: Props) {
  return (
    <Button
      mode="contained"
      buttonColor={cor}
      textColor={cores.branco}
      style={styles.botao}
      labelStyle={styles.texto}
      onPress={onPress}
    >
      {titulo}
    </Button>
  );
}

const styles = StyleSheet.create({
  botao: {
    width: '48%',
    marginBottom: 10,
    borderRadius: 12,
    borderBottomWidth: 4,
    borderBottomColor: 'rgba(0,0,0,0.3)',
  },
  texto: {
    fontWeight: 'bold',
    fontSize: 15,
  },
});
