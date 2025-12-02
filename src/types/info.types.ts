export interface Info {
  codigo: number;
  descripcion: string;
  precio: number;
}

export interface InfoWithId extends Info {
  id?: number;
}