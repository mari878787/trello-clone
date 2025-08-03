// src/utils/dummyData.js

export const boardData = {
  id: 'board-1',
  name: 'Project Phoenix - Web App Development',
  lists: [
    {
      id: 'list-1',
      title: 'To Do',
      cards: [
        {
          id: 'card-1',
          title: 'Set up project repository on GitHub',
          description: 'Initialize the repo with a README, .gitignore, and license file.',
          tags: ['Setup', 'DevOps'],
          members: ['user-a'],
        },
        {
          id: 'card-2',
          title: 'Design the database schema',
          description: 'Define tables for users, boards, lists, and cards.',
          tags: ['Backend', 'Database'],
          members: ['user-b', 'user-c'],
        },
         {
          id: 'card-3',
          title: 'Create UI mockups for the login page',
          description: '',
          tags: [],
          members: ['user-d'],
        },
      ],
    },
    {
      id: 'list-2',
      title: 'In Progress',
      cards: [
        {
          id: 'card-4',
          title: 'Develop the authentication API endpoint',
          description: 'Create /api/auth/login and /api/auth/register routes.',
          tags: ['Backend', 'API'],
          members: ['user-b'],
        },
      ],
    },
    {
      id: 'list-3',
      title: 'Done',
      cards: [
        {
          id: 'card-5',
          title: 'Choose a front-end framework',
          description: 'Decision: React with Vite.',
          tags: ['Research', 'Frontend'],
          members: ['user-a', 'user-b', 'user-c'],
        },
      ],
    },
  ],
};