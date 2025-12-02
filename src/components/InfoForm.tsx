import React, { useState } from 'react';
import styled from 'styled-components/native';
import { Info } from '../types/info.types';
import { theme } from '../styles/theme';

interface Props {
  initialValues?: Info;
  onSubmit: (info: Info) => void;
  buttonText: string;
}

const InfoForm: React.FC<Props> = ({ initialValues, onSubmit, buttonText }) => {
  const [codigo, setCodigo] = useState(initialValues?.codigo.toString() || '');
  const [descripcion, setDescripcion] = useState(initialValues?.descripcion || '');
  const [precio, setPrecio] = useState(initialValues?.precio.toString() || '');

  const handleSubmit = () => {
    if (!codigo || !descripcion || !precio) {
      alert('Completa todos los campos');
      return;
    }

    onSubmit({
      codigo: parseInt(codigo),
      descripcion,
      precio: parseFloat(precio)
    });
  };

  return (
    <Container>
      <Label>Código</Label>
      <Input
        value={codigo}
        onChangeText={setCodigo}
        keyboardType="numeric"
        placeholder="Ingresa el código"
      />

      <Label>Descripción</Label>
      <Input
        value={descripcion}
        onChangeText={setDescripcion}
        placeholder="Ingresa la descripción"
      />

      <Label>Precio</Label>
      <Input
        value={precio}
        onChangeText={setPrecio}
        keyboardType="decimal-pad"
        placeholder="Ingresa el precio"
      />

      <SubmitButton onPress={handleSubmit}>
        <ButtonText>{buttonText}</ButtonText>
      </SubmitButton>
    </Container>
  );
};

const Container = styled.View`
  padding: ${theme.spacing.md}px;
`;

const Label = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm}px;
`;

const Input = styled.TextInput`
  background-color: ${theme.colors.background};
  border-width: 1px;
  border-color: ${theme.colors.border};
  border-radius: 8px;
  padding: ${theme.spacing.md}px;
  font-size: 16px;
  margin-bottom: ${theme.spacing.md}px;
`;

const SubmitButton = styled.TouchableOpacity`
  background-color: ${theme.colors.success};
  padding: ${theme.spacing.md}px;
  border-radius: 8px;
  align-items: center;
  margin-top: ${theme.spacing.md}px;
`;

const ButtonText = styled.Text`
  color: white;
  font-weight: 600;
  font-size: 16px;
`;

export default InfoForm;