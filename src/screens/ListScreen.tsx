import React, { useState, useCallback } from 'react';
import { FlatList, Alert } from 'react-native';
import styled from 'styled-components/native';
import { useFocusEffect, useRouter } from 'expo-router';
import InfoItem from '../components/InfoItem';
import { getAllInfo, deleteInfo } from '../database/db';
import { InfoWithId } from '../types/info.types';
import { theme } from '../styles/theme';

const ListScreen = () => {
  const [data, setData] = useState<InfoWithId[]>([]);
  const router = useRouter();

  const loadData = async () => {
    const items = await getAllInfo();
    setData(items);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleDelete = (id: number) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de eliminar este registro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const success = await deleteInfo(id);
            if (success) {
              loadData();
            }
          }
        }
      ]
    );
  };

  return (
    <Container>
      <Header>
        <Title>Lista de productos</Title>
        <AddButton onPress={() => router.push('/create')}>
          <AddButtonText>+ Agregar</AddButtonText>
        </AddButton>
      </Header>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id!.toString()}
        renderItem={({ item }) => (
          <InfoItem
            item={item}
            onEdit={() => router.push({
              pathname: '/edit',
              params: { 
                id: item.id!.toString(),
                codigo: item.codigo.toString(),
                descripcion: item.descripcion,
                precio: item.precio.toString()
              }
            })}
            onDelete={() => handleDelete(item.id!)}
          />
        )}
        contentContainerStyle={{ padding: theme.spacing.md }}
        ListEmptyComponent={
          <EmptyText>No hay registros. Agrega el primero.</EmptyText>
        }
      />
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
  font-size: 24px;
  font-weight: bold;
  color: ${theme.colors.text};
`;

const AddButton = styled.TouchableOpacity`
  background-color: ${theme.colors.primary};
  padding: ${theme.spacing.sm}px ${theme.spacing.md}px;
  border-radius: 8px;
`;

const AddButtonText = styled.Text`
  color: white;
  font-weight: 600;
  font-size: 14px;
`;

const EmptyText = styled.Text`
  text-align: center;
  color: ${theme.colors.textSecondary};
  margin-top: ${theme.spacing.xl}px;
  font-size: 16px;
`;

export default ListScreen;