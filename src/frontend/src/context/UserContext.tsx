import { type ReactNode, createContext, useContext, useState } from "react";

function generateUserId(): string {
  const stored = localStorage.getItem("roamio_user_id");
  if (stored) return stored;
  const id = `user-${Math.random().toString(36).substring(2, 10)}`;
  localStorage.setItem("roamio_user_id", id);
  return id;
}

interface UserContextType {
  userId: string;
  setUserId: (id: string) => void;
}

const UserContext = createContext<UserContextType>({
  userId: "guest-user",
  setUserId: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [userId, setUserIdState] = useState<string>(() => generateUserId());

  const setUserId = (id: string) => {
    localStorage.setItem("roamio_user_id", id);
    setUserIdState(id);
  };

  return (
    <UserContext.Provider value={{ userId, setUserId }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
