import styled from 'styled-components/native';
import InfoForm from '../components/InfoForm';
import { updateInfo } from '../src/database/db';
import { theme } from '../src/styles/theme';
import { Info } from '../src/types/info.types';

const EditScreen = ({ route, navigation }: any) => {
  const { item } = route.params;

  const handleUpdate = (info: Info) => {
    updateInfo(item.id, info, (success) => {
      if (success) {
        navigation.goBack();
      } else {
        alert('Error al actualizar el registro');
      }
    });
  };

  return (
    <Container>
      <Title>Editar registro</Title>
      <InfoForm
        initialValues={item}
        onSubmit={handleUpdate}
        buttonText="Actualizar"
      />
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

export default EditScreen;