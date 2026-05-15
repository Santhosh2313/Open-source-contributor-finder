import { useState, useEffect, useCallback } from 'react';

const GITHUB_GRAPHQL_API = 'https://api.github.com/graphql';

export interface Issue {
  id: string;
  title: string;
  url: string;
  createdAt: string;
  repository: {
    nameWithOwner: string;
    stargazerCount: number;
    url: string;
  };
}

interface FetchState {
  issues: Issue[];
  loading: boolean;
  error: string | null;
  hasNextPage: boolean;
  endCursor: string | null;
}

export const useGitHubIssues = (language: string, skillLevel: string, cursor: string | null) => {
  const [state, setState] = useState<FetchState>({
    issues: [],
    loading: false,
    error: null,
    hasNextPage: false,
    endCursor: null,
  });

  const fetchIssues = useCallback(async () => {
    const token = import.meta.env.VITE_GITHUB_TOKEN;
    if (!token) {
      setState(s => ({ ...s, error: 'GitHub token not found. Please set VITE_GITHUB_TOKEN in .env' }));
      return;
    }

    setState(s => ({ ...s, loading: true, error: null }));

    // Define labels based on skill level
    // For "beginner", we look for "good first issue" or "help wanted"
    // For "intermediate", we focus on "help wanted"
    // Note: GitHub GraphQL `issues` filter with multiple labels is an AND by default.
    // However, we can use a search query for issues to get an OR, but sorting by repo stars is better done via repository search.
    // To keep it simple and effective, we'll search for repositories in the language sorted by stars,
    // and then fetch issues from those repositories that have at least one of the labels.
    
    // Construct search query
    // Skill level determines labels
    const labelQuery = skillLevel === 'beginner' 
      ? 'label:"good first issue" label:"help wanted"' // GitHub search handles this as "has either or both" if comma separated or multiple label: flags? 
      // Actually, for OR in GitHub search, we use: label:"good first issue",label:"help wanted"
      : 'label:"help wanted"';

    // GitHub Search Syntax for OR: label:"good first issue" label:"help wanted" -> issues with BOTH
    // To get OR: "good first issue" in labels OR "help wanted" in labels is not directly supported with `label:`
    // But we can use: label:"good first issue","help wanted" (some sources say this works, others say it's AND)
    // The most reliable way for OR is: (label:"good first issue" OR label:"help wanted")
    const searchString = `is:issue is:open language:${language} sort:stars-desc ${
      skillLevel === 'beginner' 
        ? '(label:"good first issue" OR label:"help wanted")' 
        : 'label:"help wanted"'
    }`;

    const graphqlQuery = {
      query: `
        query($query: String!, $cursor: String) {
          search(query: $query, type: ISSUE, first: 20, after: $cursor) {
            issueCount
            pageInfo {
              endCursor
              hasNextPage
            }
            edges {
              node {
                ... on Issue {
                  id
                  title
                  url
                  createdAt
                  repository {
                    nameWithOwner
                    stargazerCount
                    url
                  }
                }
              }
            }
          }
        }
      `,
      variables: {
        query: searchString,
        cursor: cursor,
      },
    };

    try {
      const response = await fetch(GITHUB_GRAPHQL_API, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(graphqlQuery),
      });

      const result = await response.json();

      if (result.errors) {
        throw new Error(result.errors[0].message);
      }

      const search = result.data.search;
      const issues = search.edges.map((edge: any) => edge.node);

      setState({
        issues,
        loading: false,
        error: null,
        hasNextPage: search.pageInfo.hasNextPage,
        endCursor: search.pageInfo.endCursor,
      });
    } catch (err: any) {
      setState(s => ({ ...s, loading: false, error: err.message }));
    }
  }, [language, skillLevel, cursor]);

  useEffect(() => {
    if (language) {
      fetchIssues();
    }
  }, [fetchIssues, language]);

  return state;
};
