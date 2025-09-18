import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Edit2, Trash2 } from 'lucide-react';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
}

export function FAQsTab() {
  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      id: '1',
      question: "What's your cancellation policy?",
      answer: "You can cancel or reschedule your session up to 24 hours before the scheduled time for a full refund. Cancellations within 24 hours will be charged 50% of the session fee. No-shows will be charged the full amount.",
      isOpen: false
    },
    {
      id: '2',
      question: "How should I prepare for our session?",
      answer: "It depends on the type of session. For career advice, have your resume/CV and LinkedIn profile ready. For technical consultations, prepare specific questions and share any relevant code/repos in advance if possible. I'll send you a confirmation email with preparation details after booking.",
      isOpen: false
    },
    {
      id: '3',
      question: "Do you offer package deals for multiple sessions?",
      answer: "Yes! I offer discounted packages for clients who want ongoing mentorship. Popular options include 4 sessions/month or 12 sessions with flexible scheduling. Contact me directly for package pricing and customization.",
      isOpen: false
    },
    {
      id: '4',
      question: "Can you help with job referrals?",
      answer: "While I can't guarantee referrals, I'm happy to recommend strong candidates to my network when appropriate. After working together, if I believe you'd be a great fit for opportunities I'm aware of, I'll certainly make introductions where possible.",
      isOpen: false
    }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newFaq, setNewFaq] = useState({ question: '', answer: '' });

  const toggleFaq = (id: string) => {
    setFaqs(faqs.map(faq => 
      faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq
    ));
  };

  const addFaq = () => {
    if (!newFaq.question.trim() || !newFaq.answer.trim()) return;
    
    const faq: FAQ = {
      id: Date.now().toString(),
      question: newFaq.question.trim(),
      answer: newFaq.answer.trim(),
      isOpen: false
    };
    
    setFaqs([...faqs, faq]);
    setNewFaq({ question: '', answer: '' });
    setIsAdding(false);
  };

  const editFaq = (id: string, question: string, answer: string) => {
    setFaqs(faqs.map(faq =>
      faq.id === id ? { ...faq, question, answer } : faq
    ));
    setEditingId(null);
  };

  const deleteFaq = (id: string) => {
    setFaqs(faqs.filter(faq => faq.id !== id));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          Add FAQ
        </button>
      </div>
      
      <div className="space-y-4">
        {/* Add New FAQ Form */}
        {isAdding && (
          <div className="border-2 border-dashed border-purple-200 rounded-lg p-5 bg-purple-50">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Add New FAQ</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Enter question"
                value={newFaq.question}
                onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <textarea
                placeholder="Enter answer"
                value={newFaq.answer}
                onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-24"
              />
              <div className="flex gap-2">
                <button
                  onClick={addFaq}
                  className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  Add FAQ
                </button>
                <button
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FAQ Items */}
        {faqs.map((faq) => (
          <div key={faq.id} className="border rounded-lg overflow-hidden group">
            {editingId === faq.id ? (
              <EditFaqForm
                faq={faq}
                onSave={(question, answer) => editFaq(faq.id, question, answer)}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <>
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-4 hover:bg-gray-50 flex justify-between items-center transition-colors duration-200"
                >
                  <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingId(faq.id);
                        }}
                        className="text-gray-400 hover:text-purple-500 transition-colors p-1"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteFaq(faq.id);
                        }}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {faq.isOpen ? (
                      <ChevronUp className="text-gray-400 w-5 h-5 transition-transform duration-200" />
                    ) : (
                      <ChevronDown className="text-gray-400 w-5 h-5 transition-transform duration-200" />
                    )}
                  </div>
                </button>
                <div className={`px-4 pb-4 transition-all duration-300 ${faq.isOpen ? 'block' : 'hidden'}`}>
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function EditFaqForm({ 
  faq, 
  onSave, 
  onCancel 
}: { 
  faq: FAQ; 
  onSave: (question: string, answer: string) => void; 
  onCancel: () => void; 
}) {
  const [question, setQuestion] = useState(faq.question);
  const [answer, setAnswer] = useState(faq.answer);

  return (
    <div className="p-4 bg-purple-50">
      <div className="space-y-4">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
        />
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-24"
        />
        <div className="flex gap-2">
          <button
            onClick={() => onSave(question, answer)}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            Save
          </button>
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}