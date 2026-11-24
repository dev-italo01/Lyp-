import React, { createContext, useContext, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { machines as initialMachines } from '../data/machines';
import { Machine } from '../types';

type DemoStateValue = {
  machines: Machine[];
  reservationMachineId: string | null;
  inUseMachineIds: string[];
  reserve: (machine: Machine) => void;
  cancelReservation: () => void;
  startReservedUse: () => void;
  startWalkInUse: (machine: Machine) => void;
  finishUse: (machine: Machine) => void;
};

const DemoStateContext = createContext<DemoStateValue | null>(null);

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const [machines, setMachines] = useState(() => initialMachines.map((machine) => ({ ...machine })));
  const [reservationMachineId, setReservationMachineId] = useState<string | null>('d3');
  // Uso presencial é independente da reserva: o cliente pode usar outras máquinas livres.
  const [inUseMachineIds, setInUseMachineIds] = useState<string[]>(['w2']);

  const value = useMemo<DemoStateValue>(() => {
    const updateStatus = (id: string, status: Machine['status'], note?: string) => {
      setMachines((current) => current.map((machine) => machine.id === id
        ? { ...machine, status, note, phase: status === 'in_use' ? 'Uso registrado nesta demonstração' : undefined }
        : machine));
    };

    return {
      machines,
      reservationMachineId,
      inUseMachineIds,
      reserve: (machine) => {
        if (reservationMachineId) {
          Alert.alert('Você já tem uma reserva', 'Cancele a reserva atual antes de reservar outra máquina. Você ainda pode usar outras máquinas livres presencialmente.');
          return;
        }
        updateStatus(machine.id, 'reserved', 'Reserva de demonstração');
        setReservationMachineId(machine.id);
      },
      cancelReservation: () => {
        if (!reservationMachineId) return;
        updateStatus(reservationMachineId, 'free');
        setReservationMachineId(null);
      },
      startReservedUse: () => {
        if (!reservationMachineId) return;
        const id = reservationMachineId;
        updateStatus(id, 'in_use');
        setInUseMachineIds((current) => current.includes(id) ? current : [...current, id]);
        setReservationMachineId(null);
      },
      startWalkInUse: (machine) => {
        updateStatus(machine.id, 'in_use');
        setInUseMachineIds((current) => current.includes(machine.id) ? current : [...current, machine.id]);
      },
      finishUse: (machine) => {
        updateStatus(machine.id, 'free');
        setInUseMachineIds((current) => current.filter((id) => id !== machine.id));
      },
    };
  }, [machines, reservationMachineId, inUseMachineIds]);

  return <DemoStateContext.Provider value={value}>{children}</DemoStateContext.Provider>;
}

export function useDemoState() {
  const value = useContext(DemoStateContext);
  if (!value) throw new Error('useDemoState deve ser usado dentro de DemoStateProvider.');
  return value;
}
