import styled from 'styled-components/native';
import InfoForm from '../components/InfoForm';
import { insertInfo } from '../src/database/db';
import { theme } from '../src/styles/theme';
import { Info } from '../src/types/info.types';

const CreateScreen = ({ navigation }: any) => {
  const handleCreate = (info: Info) => {
    insertInfo(info, (success) => {
      if (success) {
        navigation.goBack();
      } else {
        alert('Error al crear el registro');
      }
    });
  };

  return (
    <Container>
      <Title>Crear nuevo registro</Title>
      <InfoForm onSubmit={handleCreate} buttonText="Crear" />
    </Container>
  );
};

const Container = styled.ScrollView`
  flex: 1;
  background-color: ${theme.colors.background};
`;

const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${theme.colors.text};
  padding: ${theme.spacing.md}px;
  background-color: ${theme.colors.card};
  border-bottom-width: 1px;
  border-bottom-color: ${theme.colors.border};
`;

export default CreateScreen;