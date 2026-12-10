import { createContext, useContext, useState, ReactNode } from 'react';

export type Prioridade = 'alta' | 'media' | 'baixa';

export type Habito = {
  id: number;
  texto: string;
  concluida: boolean;
  prioridade: Prioridade;
};

export const PRIORIDADES = {
  alta: {
    nome: 'Alta',
    descricao: 'Importante, fazer logo',
    cor: '#EF4444',
  },
  media: {
    nome: 'Normal',
    descricao: 'Dia a dia',
    cor: '#EAB308',
  },
  baixa: {
    nome: 'Trivial',
    descricao: 'Simples ou sem urgência',
    cor: '#22C55E',
  },
};

type HabitosContextType = {
  habitos: Habito[];
  adicionarHabito: (texto: string, prioridade: Prioridade) => void;
  concluirHabito: (id: number) => void;
  excluirHabito: (id: number) => void;
};

const HabitosContext = createContext<HabitosContextType | null>(null);

export function HabitosProvider({ children }: { children: ReactNode }) {
  const [habitos, setHabitos] = useState<Habito[]>([
    {
      id: 1,
      texto: 'Estudar React-Native',
      concluida: false,
      prioridade: 'alta',
    },
    {
      id: 2,
      texto: 'Aprender useState',
      concluida: false,
      prioridade: 'media',
    },
  ]);

  function adicionarHabito(texto: string, prioridade: Prioridade) {
    const novoHabito = {
      id: Date.now(),
      texto: texto,
      concluida: false,
      prioridade: prioridade,
    };

    setHabitos([...habitos, novoHabito]);
  }

  function concluirHabito(id: number) {
    setHabitos(
      habitos.map((item) =>
        item.id === id
          ? { ...item, concluida: !item.concluida }
          : item
      )
    );
  }

  function excluirHabito(id: number) {
    setHabitos(
      habitos.filter((item) => item.id !== id)
    );
  }

  return (
    <HabitosContext.Provider
      value={{ habitos, adicionarHabito, concluirHabito, excluirHabito }}
    >
      {children}
    </HabitosContext.Provider>
  );
}

export function useHabitos() {
  const contexto = useContext(HabitosContext);

  if (!contexto) {
    throw new Error('useHabitos precisa estar dentro do HabitosProvider');
  }

  return contexto;
}