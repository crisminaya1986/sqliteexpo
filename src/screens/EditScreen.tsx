import React from 'react';
import styled from 'styled-components/native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import InfoForm from '../components/InfoForm';
import { updateInfo } from '../database/db';
import { Info } from '../types/info.types';
import { theme } from '../styles/theme';

const EditScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const item = {
    id: parseInt(params.id as string),
    codigo: parseInt(params.codigo as string),
    descripcion: params.descripcion as string,
    precio: parseFloat(params.precio as string)
  };

  const handleUpdate = async (info: Info) => {
    const success = await updateInfo(item.id, info);
    if (success) {
      router.back();
    } else {
      alert('Error al actualizar el registro');
    }
  };

  return (
    <Container>
      <Header>
        <BackButton onPress={() => router.back()}>
          <BackButtonText>← Volver</BackButtonText>
        </BackButton>
        <Title>Editar registro</Title>
        <Spacer />
      </Header>
      <ScrollContainer>
        <InfoForm
          initialValues={{
            codigo: item.codigo,
            descripcion: item.descripcion,
            precio: item.precio
          }}
          onSubmit={handleUpdate}
          buttonText="Actualizar"
        />
      </ScrollContainer>
    </Container>
  );
};

const Container = styled.View`
  flex: 1;
  background-color: ${theme.colors.background};
`;

const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.md}px;
  padding-top: 60px;
  background-color: ${theme.colors.card};
  border-bottom-width: 1px;
  border-bottom-color: ${theme.colors.border};
`;

const Title = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: ${theme.colors.text};
`;

const BackButton = styled.TouchableOpacity`
  padding: ${theme.spacing.sm}px;
`;

const BackButtonText = styled.Text`
  color: ${theme.colors.primary};
  font-size: 16px;
  font-weight: 600;
`;

const Spacer = styled.View`
  width: 60px;
`;

const ScrollContainer = styled.ScrollView`
  flex: 1;
`;

export default EditScreen;