import { createContext, useContext, useState } from "react";

// type from one anomaly list item
export type Anomaly = {
  id: string,
  name: string,
  description: string,
  imageUri: string,
  date: string,
};

type AnomalyContextType = {
  anomalies: Anomaly[]; // define anomalies as list of Anomaly objects
  addAnomaly: (anomaly: Anomaly) => void; // function to add a Anomaly object
};

// create context with default (empty) values 
const AnomalyContext = createContext<AnomalyContextType>({
  anomalies: [],
  addAnomaly: () => {},
});

// Hook to access the AnomalyContext 
export const useAnomaly = () => useContext(AnomalyContext);

// Provider
export function AnomalyProvider({ children }: { children: React.ReactNode }) {
   //create anomalies list -> anomalies (empty list) + setAnomalies
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]); 

   // function to add anomalies to the list anomalies
  function addAnomaly(anomaly: Anomaly) {
    // ...prev = old list, anomaly = new object
    // add the new object to the list
    setAnomalies(prev => [...prev, anomaly]);
  }

  return (
    // adding the list to the provider -> acces in all screens
    // all screens are children
    <AnomalyContext.Provider value={{ anomalies, addAnomaly }}>
      {children} 
    </AnomalyContext.Provider>
  );
}