import { NavigatorScreenParams } from '@react-navigation/native';

export type MachineKind = 'dryer' | 'washer';
export type MachineStatus = 'free' | 'reserved' | 'in_use' | 'awaiting_pickup' | 'out_of_service';

export interface Machine {
  id: string;
  kind: MachineKind;
  label: string;
  status: MachineStatus;
  remainingSeconds?: number;
  phase?: string;
  note?: string;
}

export type TabParamList = { MyMachines: undefined; Home: undefined; Profile: undefined };
export type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
  MachineDetail: { machineId: string };
};
