// jest.config.js
import nextJest from 'next/jest.js';

const createJestConfig = nextJest({
  dir: './',
});

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/.jest/jest-setup.ts'],
  
  // Configuração do transform para SWC
  transform: {
    '^.+\\.(t|j)sx?$': [
      '@swc/jest',
      {
        jsc: {
          parser: {
            syntax: 'typescript',
            tsx: true,
            decorators: true,
          },
          target: 'es2022',
          transform: {
            react: {
              runtime: 'automatic',
            },
          },
          keepClassNames: true,
          baseUrl: '.',
          paths: {
            '@/*': ['./*'],
          },
        },
        module: {
          type: 'es6',
        },
      },
    ],
  },
  
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^styled-components$': 'styled-components',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  
  testMatch: [
    '<rootDir>/src/**/*.test.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.spec.{js,jsx,ts,tsx}',
  ],
  
  testPathIgnorePatterns: [
    '/node_modules/',
    '/.next/',
    '/out/',
    '/public/',
  ],
  
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/pages/_app.tsx',
    '!src/pages/_document.tsx',
  ],
};

export default createJestConfig(customJestConfig);