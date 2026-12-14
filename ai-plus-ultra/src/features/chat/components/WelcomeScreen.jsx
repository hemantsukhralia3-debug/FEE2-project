import Icon from '../../../shared/components/Icon';
import { LogoMark } from '../../../shared/components/Brand';

const SUGGESTIONS = [
  {
    skill: 'general',
    icon: 'spark',
    title: 'Make it make sense',
    description: 'Understand a complex idea, simply.',
    prompt: 'Break down a difficult concept and teach it to me step by step.',
  },
  {
    skill: 'creative_writer',
    icon: 'pen',
    title: 'Find the words',
    description: 'Build a story, draft or fresh idea.',
    prompt: 'Help me turn a rough idea into an original story with memorable characters.',
  },
  {
    skill: 'coding_assistant',
    icon: 'code',
    title: 'Build something',
    description: 'Debug code and solve problems.',
    prompt: 'Help me debug this code and explain the fix clearly.',
  },
];

export default function WelcomeScreen({ onChooseSuggestion }) {
  return (
    <div className="welcome">
      <div className="welcome-badge"><LogoMark /><span>YOUR THOUGHT PARTNER</span></div>
      <p className="eyebrow">A CLEARER WAY TO THINK</p>
      <h1>Big ideas begin<br /><span>with one question.</span></h1>
      <p className="welcome-copy">Explore, create, solve. Bring the messy first thought — we’ll shape it together.</p>
      <div className="suggestion-heading"><span>START WITH A SPARK</span><span>CHOOSE A DIRECTION</span></div>
      <div className="suggestions">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion.skill}
            type="button"
            onClick={() => onChooseSuggestion(suggestion)}
          >
            <span className="suggestion-icon"><Icon name={suggestion.icon} size={19} /></span>
            <span className="suggestion-text"><strong>{suggestion.title}</strong><small>{suggestion.description}</small></span>
            <span className="suggestion-arrow">↗</span>
          </button>
        ))}
      </div>
      <div className="welcome-footnote"><span className="footnote-line" />A LITTLE CURIOSITY GOES A LONG WAY<span className="footnote-line" /></div>
    </div>
  );
}
