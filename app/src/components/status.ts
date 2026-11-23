import { colors } from '../theme';
import { MachineStatus } from '../types';

export const statusMeta: Record<MachineStatus, { label: string; color: string; text: string; lcd: string }> = {
  free: { label: 'Livre', color: colors.free, text: colors.ink, lcd: 'LIVRE' },
  reserved: { label: 'Reservada', color: colors.reserved, text: colors.ink, lcd: 'RESERV.' },
  in_use: { label: 'Em uso', color: colors.inUse, text: colors.ink, lcd: '' },
  awaiting_pickup: { label: 'Aguardando retirada', color: colors.pickup, text: colors.white, lcd: 'PRONTA' },
  out_of_service: { label: 'Fora de serviço', color: colors.off, text: colors.ink, lcd: 'FORA' },
};
