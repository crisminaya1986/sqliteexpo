import React from 'react';
import styled from 'styled-components/native';
import { InfoWithId } from '../types/info.types';
import { theme } from '../styles/theme';

interface Props {
  item: InfoWithId;
  onEdit: () => void;
  onDelete: () => void;
}

const InfoItem: React.FC<Props> = ({ item, onEdit, onDelete }) => {
  return (
    <Container>
      <InfoContent>
        <Label>Código:</Label>
        <Value>{item.codigo}</Value>
        
        <Label>Descripción:</Label>
        <Value>{item.descripcion}</Value>
        
        <Label>Precio:</Label>
        <Value>${item.precio.toFixed(2)}</Value>
      </InfoContent>
      
      <ButtonContainer>
        <EditButton onPress={onEdit}>
          <ButtonText>Editar</ButtonText>
        </EditButton>
        
        <DeleteButton onPress={onDelete}>
          <ButtonText>Eliminar</ButtonText>
        </DeleteButton>
      </ButtonContainer>
    </Container>
  );
};

const Container = styled.View`
  background-color: ${theme.colors.card};
  border-radius: 12px;
  padding: ${theme.spacing.md}px;
  margin-bottom: ${theme.spacing.md}px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

const InfoContent = styled.View`
  margin-bottom: ${theme.spacing.md}px;
`;

const Label = styled.Text`
  font-size: 12px;
  color: ${theme.colors.textSecondary};
  margin-bottom: ${theme.spacing.xs}px;
`;

const Value = styled.Text`
  font-size: 16px;
  color: ${theme.colors.text};
  font-weight: 600;
  margin-bottom: ${theme.spacing.sm}px;
`;

const ButtonContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;

const EditButton = styled.TouchableOpacity`
  background-color: ${theme.colors.primary};
  padding: ${theme.spacing.sm}px ${theme.spacing.md}px;
  border-radius: 8px;
  flex: 1;
  margin-right: ${theme.spacing.sm}px;
  align-items: center;
`;

const DeleteButton = styled.TouchableOpacity`
  background-color: ${theme.colors.danger};
  padding: ${theme.spacing.sm}px ${theme.spacing.md}px;
  border-radius: 8px;
  flex: 1;
  align-items: center;
`;

const ButtonText = styled.Text`
  color: white;
  font-weight: 600;
  font-size: 14px;
`;

export default InfoItem;