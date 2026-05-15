import React, { useState } from 'react';
import { useGitHubIssues } from './hooks/useGitHubIssues';
import IssueCard from './components/IssueCard';
import Pagination from './components/Pagination';
import { Search, Github, Terminal, Star } from 'lucide-react';
import './App.css';

const LANGUAGES = [
  'JavaScript', 'TypeScript', 'Python', 'Go', 'Rust', 'Java', 'C++', 'Ruby', 'PHP'
];

const SKILL_LEVELS = [
  { label: 'Beginner', value: 'beginner' },
  { label: 'Intermediate', value: 'intermediate' }
];

function App() {
  const [language, setLanguage] = useState('TypeScript');
  const [skillLevel, setSkillLevel] = useState('beginner');
  const [cursor, setCursor] = useState<string | null>(null);
  const [cursorHistory, setCursorHistory] = useState<(string | null)[]>([]);

  const { issues, loading, error, hasNextPage, endCursor } = useGitHubIssues(
    language,
    skillLevel,
    cursor
  );

  const handleNextPage = () => {
    if (endCursor) {
      setCursorHistory([...cursorHistory, cursor]);
      setCursor(endCursor);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePreviousPage = () => {
    const prevHistory = [...cursorHistory];
    const prevCursor = prevHistory.pop();
    setCursorHistory(prevHistory);
    setCursor(prevCursor ?? null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value);
    setCursor(null);
    setCursorHistory([]);
  };

  const handleSkillLevelChange = (level: string) => {
    setSkillLevel(level);
    setCursor(null);
    setCursorHistory([]);
  };

  return (
    <div className="app-container">
      <header className="hero">
        <div className="hero-content">
          <div className="logo-badge">
            <Github size={24} />
            <span>OSS FINDER</span>
          </div>
          <h1>Find your next <span>contribution</span></h1>
          <p>Discover open source projects looking for your skills. Start your journey today.</p>
          
          <div className="search-bar">
            <div className="search-group">
              <label><Terminal size={16} /> Language</label>
              <select value={language} onChange={handleLanguageChange}>
                {LANGUAGES.map(lang => (
                  <option key={lang} value={lang.toLowerCase()}>{lang}</option>
                ))}
              </select>
            </div>
            
            <div className="search-group">
              <label><Star size={16} /> Skill Level</label>
              <div className="skill-selector">
                {SKILL_LEVELS.map(level => (
                  <button
                    key={level.value}
                    className={skillLevel === level.value ? 'active' : ''}
                    onClick={() => handleSkillLevelChange(level.value)}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="content">
        {error && (
          <div className="error-state">
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Searching GitHub for the best issues...</p>
          </div>
        ) : (
          <>
            <div className="issue-grid">
              {issues.length > 0 ? (
                issues.map(issue => (
                  <IssueCard key={issue.id} issue={issue} />
                ))
              ) : (
                <div className="empty-state">
                  <p>No issues found for these filters. Try another language or level.</p>
                </div>
              )}
            </div>

            <Pagination 
              hasNextPage={hasNextPage}
              hasPreviousPage={cursorHistory.length > 0}
              onNext={handleNextPage}
              onPrevious={handlePreviousPage}
              loading={loading}
            />
          </>
        )}
      </main>

      <footer className="footer">
        <p>Built for the open source community.</p>
      </footer>
    </div>
  );
}

export default App;
