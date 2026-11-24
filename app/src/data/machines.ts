import { Machine } from '../types';

// Dados simulados da Fase 1. Na Fase 2 vêm do servidor.
export const machines: Machine[] = [
  { id: 'd1', kind: 'dryer', label: 'Secadora 1', status: 'in_use', phase: 'Estado ilustrativo' },
  { id: 'd2', kind: 'dryer', label: 'Secadora 2', status: 'free' },
  { id: 'd3', kind: 'dryer', label: 'Secadora 3', status: 'reserved', note: 'Reserva de demonstração' },
  { id: 'w1', kind: 'washer', label: 'Lavadora 1', status: 'free' },
  { id: 'w2', kind: 'washer', label: 'Lavadora 2', status: 'in_use', phase: 'Estado ilustrativo' },
  { id: 'w3', kind: 'washer', label: 'Lavadora 3', status: 'awaiting_pickup', note: 'Aguardando retirada' },
];

// O estado demonstrativo do usuário fica em src/state/DemoState.tsx.
