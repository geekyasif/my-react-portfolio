import { createContext, ReactNode, useContext, useState } from "react";
import { profileData } from "../data/profileData";
import { IUser } from "../typescript/UserInterfaces";

interface IUserContext {
  user: IUser;
  setUser: React.Dispatch<React.SetStateAction<IUser>>;
}

export const ContextUser = createContext<IUserContext>({
  user: profileData,
  setUser: () => {},
});

export default function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<IUser>(profileData);

  return (
    <ContextUser.Provider value={{ user, setUser }}>
      {children}
    </ContextUser.Provider>
  );
}

export function useUser(): IUserContext {
  return useContext(ContextUser);
}
