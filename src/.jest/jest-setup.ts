// .jest/jest-setup.ts
import '@testing-library/jest-dom';
import 'jest-styled-components';

// Mock para next/router
const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  pathname: '/',
  query: {},
  asPath: '/',
  back: jest.fn(),
  forward: jest.fn(),
  reload: jest.fn(),
  prefetch: jest.fn(() => Promise.resolve()),
};

jest.mock('next/router', () => ({
  useRouter: () => mockRouter,
}));

// Mock para next/navigation (App Router)
jest.mock('next/navigation', () => ({
  useRouter: () => mockRouter,
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

// Mock para styled-components (mantém consistência com SSR)
jest.mock('styled-components', () => {
  const styled = jest.requireActual('styled-components');

  // Função para criar componentes com nomes consistentes
  const createStyled = () => {
    const originalCreateStyled = styled.default;

    return (tag: any) => {
      const component = originalCreateStyled(tag);

      // Força displayName consistente
      if (process.env.NODE_ENV === 'test') {
        Object.defineProperty(component, 'displayName', {
          value: `Styled(${typeof tag === 'string' ? tag : tag.displayName || 'Component'})`,
          configurable: true,
        });
      }

      return component;
    };
  };

  return {
    ...styled,
    default: createStyled(),
  };
});

// Mock para matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock para localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
  length: 0,
  key: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock para IntersectionObserver
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock para window.scrollTo
window.scrollTo = jest.fn();

// Mock para ResizeObserver
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Cleanup
afterEach(() => {
  jest.clearAllMocks();
  localStorageMock.clear();
});
