import React from 'react';
import type  { ActeData } from './types';

interface ActeProps {
  data: ActeData;
}

export const ActeDeNaissance: React.FC<ActeProps> = ({ data }) => {
  return (
    <div className="document-container">
      <div className="acte-border">
        <h1>RÉPUBLIQUE</h1>
        <h2>ACTE DE NAISSANCE</h2>
        <hr />
        
        <p className="texte-acte">
          Il ressort des registres de l'état civil que l'enfant{' '}
          <strong>{data.prenom || '...'} {data.nom || '...'}</strong> est né(e) le{' '}
          <strong>
            {data.jourNaissance || 'JJ'}/{data.moisNaissance || 'MM'}/{data.anneeNaissance || 'AAAA'}
          </strong>{' '}
          à <strong>{data.lieuNaissance || '...'}</strong>.
        </p>

        <div className="filiations">
          <p>
            <strong>Fils/Fille de :</strong> {data.prenomPere} {data.nomPere}
          </p>
          <p>
            <strong>Et de :</strong> {data.prenomMere} {data.nomMere}
          </p>
        </div>

        <div className="signature">
          <p>Délivré conforme aux registres,</p>
          <p><em>L'Officier de l'État Civil</em></p>
        </div>
      </div>
    </div>
  );
};