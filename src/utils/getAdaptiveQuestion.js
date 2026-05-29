export function getAdaptiveQuestion(node, phase) {
  const questionKey = `questionPhase${phase}`;
  const answerKey = `answerPhase${phase}`;
  
  return {
    question: node[questionKey] !== undefined ? node[questionKey] : node.question,
    answer: node[answerKey] !== undefined ? node[answerKey] : node.answer
  };
}
