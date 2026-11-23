import { Machine } from '../types';

// Dados simulados da Fase 1. Na Fase 2 vêm do servidor.
export const machines: Machine[] = [
  { id: 'd1', kind: 'dryer', label: 'Secadora 1', status: 'in_use', remainingSeconds: 522, phase: 'Secando' },
  { id: 'd2', kind: 'dryer', label: 'Secadora 2', status: 'free' },
  { id: 'd3', kind: 'dryer', label: 'Secadora 3', status: 'reserved', note: 'Chega em 9 min' },
  { id: 'w1', kind: 'washer', label: 'Lavadora 1', status: 'free' },
  { id: 'w2', kind: 'washer', label: 'Lavadora 2', status: 'in_use', remainingSeconds: 250, phase: 'Centrifugando' },
  { id: 'w3', kind: 'washer', label: 'Lavadora 3', status: 'awaiting_pickup', note: 'Aguardando retirada' },
];

// Máquinas do usuário logado (simulado). Na Fase 2 vem das reservas no servidor.
export const myMachineIds = ['d3', 'w2'];
