import React, { useState } from 'react';
import GeminiAgent from './GeminiAgent';
import type { Reimbursement } from '../types';

interface FloatingAgentProps {
  fullData: Reimbursement[];
}

const FloatingAgent: React.FC<FloatingAgentProps> = ({ fullData }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);
  const closeChat = () => setIsOpen(false);

  return (
    <>
      {/* Full screen container for the modal */}
      <div
        className={`fixed inset-0 z-40 flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out ${
          isOpen ? 'opacity-100 bg-black bg-opacity-60' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeChat}
      >
        {/* The actual chat window */}
        <div
          className={`w-full max-w-4xl h-[85vh] transition-all duration-300 ease-in-out ${
            isOpen ? 'transform translate-y-0 opacity-100' : 'transform translate-y-10 opacity-0'
          }`}
          onClick={(e) => e.stopPropagation()} // Prevent close on inner click
        >
          <GeminiAgent fullData={fullData} onClose={closeChat} />
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 sm:right-8 md:right-10 w-16 h-16 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-gray-900 z-50 transition-transform duration-200 hover:scale-110"
        aria-label={isOpen ? "Fechar chat do assistente de IA" : "Abrir chat do assistente de IA"}
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.804 12c0-3.37-2.734-6.104-6.104-6.104S5.596 8.63 5.596 12s2.734 6.104 6.104 6.104 6.104-2.734 6.104-6.104zM7 12a1 1 0 11-2 0 1 1 0 012 0zm12 0a1 1 0 11-2 0 1 1 0 012 0z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 16.5V19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-2.5"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3.5V6a1 1 0 001 1h4a1 1 0 001-1V3.5"/>
        </svg>
        )}
      </button>
    </>
  );
};

export default FloatingAgent;