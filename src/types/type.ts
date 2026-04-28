export interface IApiData {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

export interface IInitialState {
  isLoading: boolean;
  getData: (query: string) => Promise<void>;
  setValues: (users: IApiData[]) => void;
  users: IApiData[];
}
