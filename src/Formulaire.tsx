import React from 'react';
import type { ActeData } from './types';

interface FormulaireProps {
  data: ActeData;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Formulaire: React.FC<FormulaireProps> = ({ data, onChange }) => {
  return (
    <div className="form-container">
      <h2>Saisie des informations</h2>
      <form>
        <h3>Enfant</h3>
        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={data.nom}
          onChange={onChange}
        />
        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={data.prenom}
          onChange={onChange}
        />
        
        <div className="row">
          <input
            type="text"
            name="jourNaissance"
            placeholder="JJ"
            value={data.jourNaissance}
            onChange={onChange}
          />
          <input
            type="text"
            name="moisNaissance"
            placeholder="MM"
            value={data.moisNaissance}
            onChange={onChange}
          />
          <input
            type="text"
            name="anneeNaissance"
            placeholder="AAAA"
            value={data.anneeNaissance}
            onChange={onChange}
          />
        </div>

        <input
          type="text"
          name="lieuNaissance"
          placeholder="Lieu de naissance"
          value={data.lieuNaissance}
          onChange={onChange}
        />

        <h3>Père</h3>
        <input
          type="text"
          name="nomPere"
          placeholder="Nom du père"
          value={data.nomPere}
          onChange={onChange}
        />
        <input
          type="text"
          name="prenomPere"
          placeholder="Prénom du père"
          value={data.prenomPere}
          onChange={onChange}
        />

        <h3>Mère</h3>
        <input
          type="text"
          name="nomMere"
          placeholder="Nom de la mère"
          value={data.nomMere}
          onChange={onChange}
        />
        <input
          type="text"
          name="prenomMere"
          placeholder="Prénom de la mère"
          value={data.prenomMere}
          onChange={onChange}
        />
      </form>
    </div>
  );
};