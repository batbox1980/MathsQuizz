
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 w-full text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
        Quiz de Maths : Objectif 6ème
      </h1>
      <p className="text-slate-500 mt-2">Teste tes connaissances et prépare-toi pour le collège !</p>
    </header>
  );
};

export default Header;
