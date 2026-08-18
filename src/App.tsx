import React, { useState } from 'react';
import type { ActeData } from './types';
import { Formulaire } from './Formulaire';
import { ActeDeNaissance } from './ActeDeNaissance';
import './App.css';

export const App: React.FC = () => {
  const [acteData, setActeData] = useState<ActeData>({
    nom: '',
    prenom: '',
    jourNaissance: '',
    moisNaissance: '',
    anneeNaissance: '',
    lieuNaissance: '',
    nomPere: '',
    prenomPere: '',
    nomMere: '',
    prenomMere: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setActeData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="main-layout">
      <div className="left-panel">
        <Formulaire data={acteData} onChange={handleChange} />
      </div>
      <div className="right-panel">
        <ActeDeNaissance data={acteData} />
      </div>
    </div>
  );
};

export default App;