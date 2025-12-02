import * as SQLite from 'expo-sqlite';
import { InfoWithId } from '../types/info.types';

const db = SQLite.openDatabaseSync('bd_baseinfo.db');

export const initDB = () => {
  db.execAsync(`
    CREATE TABLE IF NOT EXISTS t_info (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      codigo INTEGER NOT NULL,
      descripcion TEXT NOT NULL,
      precio REAL NOT NULL
    );
  `).then(() => {
    console.log('Tabla creada correctamente');
  }).catch((error) => {
    console.log('Error al crear tabla:', error);
  });
};

export const insertInfo = async (info: InfoWithId): Promise<boolean> => {
  try {
    await db.runAsync(
      'INSERT INTO t_info (codigo, descripcion, precio) VALUES (?, ?, ?)',
      [info.codigo, info.descripcion, info.precio]
    );
    return true;
  } catch (error) {
    console.log('Error al insertar:', error);
    return false;
  }
};

export const getAllInfo = async (): Promise<InfoWithId[]> => {
  try {
    const result = await db.getAllAsync<InfoWithId>('SELECT * FROM t_info');
    return result;
  } catch (error) {
    console.log('Error al consultar:', error);
    return [];
  }
};

export const updateInfo = async (id: number, info: InfoWithId): Promise<boolean> => {
  try {
    await db.runAsync(
      'UPDATE t_info SET codigo = ?, descripcion = ?, precio = ? WHERE id = ?',
      [info.codigo, info.descripcion, info.precio, id]
    );
    return true;
  } catch (error) {
    console.log('Error al actualizar:', error);
    return false;
  }
};

export const deleteInfo = async (id: number): Promise<boolean> => {
  try {
    await db.runAsync('DELETE FROM t_info WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.log('Error al eliminar:', error);
    return false;
  }
};