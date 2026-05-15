import React from 'react';
import { Star, ExternalLink, MessageSquare } from 'lucide-react';
import { Issue } from '../hooks/useGitHubIssues';

interface IssueCardProps {
  issue: Issue;
}

const IssueCard: React.FC<IssueCardProps> = ({ issue }) => {
  const formattedDate = new Date(issue.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="issue-card">
      <div className="issue-card-header">
        <span className="repo-name">{issue.repository.nameWithOwner}</span>
        <div className="repo-stars">
          <Star size={14} className="star-icon" />
          <span>{issue.repository.stargazerCount.toLocaleString()}</span>
        </div>
      </div>
      
      <h3 className="issue-title">
        <a href={issue.url} target="_blank" rel="noopener noreferrer">
          {issue.title}
        </a>
      </h3>

      <div className="issue-card-footer">
        <span className="issue-date">{formattedDate}</span>
        <a 
          href={issue.url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="direct-link"
        >
          View Issue <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
};

export default IssueCard;
