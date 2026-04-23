import { createContext, useContext, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from "react";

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

  // load saved anomalies from on-device storage 
  useEffect(() => {
    // get string list with key 'anomalies' from on-device storage
    AsyncStorage.getItem('anomalies').then(stored => {
      // if a list exists then change it in anomaly-objects and save it in state
      if (stored) setAnomalies(JSON.parse(stored));
    });
  }, []);


   // function to add anomalies to the list anomalies
  function addAnomaly(anomaly: Anomaly) {
    // ...prev = old list, anomaly = new object
    setAnomalies(prev => {
      // add the new object to the list
      const updated = [...prev, anomaly];
      // on device storage, change the objects to strings and save it as json data
      // key is anomalies
      AsyncStorage.setItem('anomalies', JSON.stringify(updated));
      // new list will be saved in context state
      return updated;
    });
  }

  // function to remove an anomaly by id
  function removeAnomaly(id: string) {
    setAnomalies(prev => {
      // keep all anomalies except the one with the given id
      const updated = prev.filter(a => a.id !== id);

      AsyncStorage.setItem('anomalies', JSON.stringify(updated));
      return updated;
    });
  }

  return (
    // adding the list to the provider -> acces in all screens
    // all screens are children
    <AnomalyContext.Provider value={{ anomalies, addAnomaly, removeAnomaly }}>
      {children} 
    </AnomalyContext.Provider>
  );
}