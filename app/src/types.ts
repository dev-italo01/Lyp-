export type MachineKind = 'dryer' | 'washer';
export type MachineStatus = 'free' | 'reserved' | 'in_use' | 'awaiting_pickup' | 'out_of_service';

export interface Machine {
  id: string;
  kind: MachineKind;
  label: string;
  status: MachineStatus;
  phase?: string;
  note?: string;
}

export type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  Main: undefined;
  MachineDetail: { machineId: string };
};
