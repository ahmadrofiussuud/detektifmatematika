import { QUESTION_BANK } from '../data/questionBank';

export function getAdaptiveQuestion(node, phase) {
  if (node && node.id) {
    const pool = QUESTION_BANK[node.id]?.[phase];
    if (pool && pool.length > 0) {
      const idx = (node.id.length + node.id.charCodeAt(node.id.length - 1)) % pool.length;
      return {
        question: pool[idx].question,
        answer: pool[idx].answer
      };
    }
  }

  const questionKey = `questionPhase${phase}`;
  const answerKey = `answerPhase${phase}`;
  
  return {
    question: node && node[questionKey] !== undefined ? node[questionKey] : (node ? node.question : ''),
    answer: node && node[answerKey] !== undefined ? node[answerKey] : (node ? node.answer : '')
  };
}

