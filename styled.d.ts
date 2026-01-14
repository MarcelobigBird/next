// src/styles/styled.d.ts - REMOVA mainBg e black
import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      white: string;
      lightGray: string;
      gray: string;
      darkGray: string;
      // NÃO COLOQUE mainBg e black aqui
    };
    spacings: {
      small: string;
      medium: string;
      large: string;
    };
    font: {
      sizes: {
        small: string;
        medium: string;
        large: string;
        superLarge: string;
      };
    };
  }
}
