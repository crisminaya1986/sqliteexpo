import React from 'react';
import styled from 'styled-components/native';
import { useRouter } from 'expo-router';
import InfoForm from '../components/InfoForm';
import { insertInfo } from '../database/db';
import { Info } from '../types/info.types';
import { theme } from '../styles/theme';

const CreateScreen = () => {
  const router = useRouter();

  const handleCreate = async (info: Info) => {
    const success = await insertInfo(info);
    if (success) {
      router.back();
    } else {
      alert('Error al crear el registro');
    }
  };

  return (
    <Container>
      <Header>
        <BackButton onPress={() => router.back()}>
          <BackButtonText>← Volver</BackButtonText>
        </BackButton>
        <Title>Crear nuevo registro</Title>
        <Spacer />
      </Header>
      <ScrollContainer>
        <InfoForm onSubmit={handleCreate} buttonText="Crear" />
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

export default CreateScreen;