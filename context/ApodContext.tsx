import React, { createContext, useContext, useState } from "react";

// type from one apod list item
type Apod = {
  date: string;
  explanation: string;
  title: string;
  url: string;
  copyright?: string;  // optional - not every image has a copyright
};


type ApodType = {
  apods: Apod[]; // list of Apod objects
  setApods: React.Dispatch<React.SetStateAction<Apod[]>>; // function to set/replace the list
};

// create context with default (empty) values 
const ApodContext = createContext<ApodType>({
  apods: [],
  setApods: () => {},
});

// Hook to access the ApodContext 
export const useApod = () => useContext(ApodContext);

// Provider
export function ApodProvider({ children }: { children: React.ReactNode }) {
   // setApods replaces the entire list of apods (e.g. after API call)
  const [apods, setApods] = useState<Apod[]>([]); 

  return (
    // Provide the apods list and setApods function to all children/screens
    <ApodContext.Provider value={{ apods, setApods}}>
      {children} 
    </ApodContext.Provider>
  );
}