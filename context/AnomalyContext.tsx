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
  removeAnomaly: (id: string) => void; // function to remove a Anomaly
};

// create context with default (empty) values 
const AnomalyContext = createContext<AnomalyContextType>({
  anomalies: [],
  addAnomaly: () => {},
  removeAnomaly: () => {}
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

  // function to remove an anomaly by id
  function removeAnomaly(id: string) {
    // keep all anomalies except the one with the given id
    setAnomalies((prev) => prev.filter(a => a.id !== id));
  }

  return (
    // adding the list to the provider -> acces in all screens
    // all screens are children
    <AnomalyContext.Provider value={{ anomalies, addAnomaly, removeAnomaly }}>
      {children} 
    </AnomalyContext.Provider>
  );
}