# Styled Components Guide

A comprehensive guide to using styled-components in React with TypeScript. This document covers core concepts, patterns, and best practices through practical examples.

## What is styled-components?

styled-components is a CSS-in-JS library that allows you to write CSS code to style React components. It uses tagged template literals to style components and provides features like theming, dynamic styling, and automatic vendor prefixing.

## Installation

```bash
npm install styled-components
npm install --save-dev @types/styled-components
```

## Core Concepts

### 1. Basic Styled Component

The simplest way to create a styled component:

```typescript
import styled from 'styled-components';

const Button = styled.button`
  background: #1890ff;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

// Usage
<Button>Click me</Button>
```

### 2. Props-Based Styling

Pass props to styled components for dynamic styling:

```typescript
interface ButtonProps {
  primary?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const Button = styled.button<ButtonProps>`
  background: ${props => props.primary ? '#1890ff' : '#ffffff'};
  color: ${props => props.primary ? 'white' : '#1890ff'};
  padding: ${props => {
    switch (props.size) {
      case 'small': return '6px 12px';
      case 'large': return '16px 32px';
      default: return '12px 24px';
    }
  }};
  border: 1px solid #1890ff;
  border-radius: 6px;
`;

// Usage
<Button primary size="large">Primary Button</Button>
<Button size="small">Secondary Button</Button>
```

### 3. Extending Styled Components

Create variations by extending existing styled components:

```typescript
const Button = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const PrimaryButton = styled(Button)`
  background: #1890ff;
  color: white;
`;

const DangerButton = styled(Button)`
  background: #f5222d;
  color: white;
`;
```

### 4. Styling Existing Components

Style any React component by passing it to styled():

```typescript
const MyComponent = ({ className, children }) => (
  <div className={className}>{children}</div>
);

const StyledComponent = styled(MyComponent)`
  background: #f0f2f5;
  padding: 16px;
  border-radius: 8px;
`;
```

## Theme System

### Theme Provider Setup

```typescript
import { ThemeProvider } from 'styled-components';

const theme = {
  colors: {
    primary: '#1890ff',
    success: '#52c41a',
    warning: '#faad14',
    error: '#f5222d',
    text: '#262626',
    textSecondary: '#8c8c8c',
    background: '#f0f2f5',
    white: '#ffffff',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1200px',
  },
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <YourApp />
    </ThemeProvider>
  );
}
```

### Using Theme in Components

```typescript
const Card = styled.div`
  background: ${props => props.theme.colors.white};
  padding: ${props => props.theme.spacing.lg};
  border-radius: 8px;
  color: ${props => props.theme.colors.text};
`;

// Access theme with destructuring
const Button = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.md};
`;
```

## Global Styles

Create global styles that apply to the entire application:

```typescript
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.5;
  }

  h1, h2, h3, h4, h5, h6 {
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

// Usage in App component
function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <YourComponents />
    </ThemeProvider>
  );
}
```

## Advanced Patterns

### 1. CSS Helper for Complex Conditional Styles

```typescript
import styled, { css } from 'styled-components';

const Button = styled.button<{ loading?: boolean }>`
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  
  ${props => props.loading && css`
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
    
    &::after {
      content: '...';
      animation: loading 1s infinite;
    }
  `}
`;
```

### 2. Responsive Design with Theme Breakpoints

```typescript
const Container = styled.div`
  padding: ${({ theme }) => theme.spacing.md};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing.lg};
    max-width: 1200px;
    margin: 0 auto;
  }
`;
```

### 3. Keyframe Animations

```typescript
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Card = styled.div`
  animation: ${fadeIn} 0.3s ease-in-out;
`;
```

### 4. Pseudo-selectors and Nested Styles

```typescript
const Card = styled.div`
  background: white;
  padding: 24px;
  border-radius: 8px;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  &:first-child {
    margin-top: 0;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
  
  /* Nested element styling */
  h3 {
    margin-bottom: 16px;
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.6;
  }
`;
```

## TypeScript Best Practices

### 1. Proper Interface Definition

```typescript
interface CardProps {
  variant?: 'primary' | 'success' | 'warning' | 'error';
  size?: 'small' | 'medium' | 'large';
  elevated?: boolean;
  children: React.ReactNode;
}

const Card = styled.div<CardProps>`
  padding: ${props => {
    switch (props.size) {
      case 'small': return '12px';
      case 'large': return '32px';
      default: return '24px';
    }
  }};
  
  border-left: 4px solid ${props => {
    switch (props.variant) {
      case 'success': return props.theme.colors.success;
      case 'warning': return props.theme.colors.warning;
      case 'error': return props.theme.colors.error;
      default: return props.theme.colors.primary;
    }
  }};
  
  ${props => props.elevated && `
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  `}
`;
```

### 2. Theme Type Definition

```typescript
interface Theme {
  colors: {
    primary: string;
    success: string;
    warning: string;
    error: string;
    text: string;
    textSecondary: string;
    background: string;
    white: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

// Extend styled-components theme
declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}
```

## Performance Optimization

### 1. Avoid Creating Styled Components Inside Render

```typescript
// ❌ Bad: Creates new component on every render
function MyComponent() {
  const StyledDiv = styled.div`
    background: red;
  `;
  return <StyledDiv>Content</StyledDiv>;
}

// ✅ Good: Define outside component
const StyledDiv = styled.div`
  background: red;
`;

function MyComponent() {
  return <StyledDiv>Content</StyledDiv>;
}
```

### 2. Use shouldForwardProp to Prevent Props Leaking

```typescript
const Button = styled.button.withConfig({
  shouldForwardProp: (prop, defaultValidatorFn) => {
    return !['variant', 'size'].includes(prop) && defaultValidatorFn(prop);
  },
})<{ variant?: string; size?: string }>`
  background: ${props => props.variant === 'primary' ? 'blue' : 'gray'};
`;
```

## Common Patterns in Real Applications

### 1. Component Variants with Switch Statements

```typescript
type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

const Button = styled.button<{ variant?: ButtonVariant }>`
  padding: 12px 24px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  
  ${({ variant, theme }) => {
    switch (variant) {
      case 'secondary':
        return `
          background: ${theme.colors.white};
          color: ${theme.colors.primary};
          border: 1px solid ${theme.colors.primary};
          &:hover { background: ${theme.colors.primary}; color: white; }
        `;
      case 'danger':
        return `
          background: ${theme.colors.error};
          color: white;
          &:hover { background: #ff4d4f; }
        `;
      case 'ghost':
        return `
          background: transparent;
          color: ${theme.colors.primary};
          &:hover { background: rgba(24, 144, 255, 0.1); }
        `;
      default:
        return `
          background: ${theme.colors.primary};
          color: white;
          &:hover { background: #40a9ff; }
        `;
    }
  }}
`;
```

### 2. Responsive Grid System

```typescript
const Grid = styled.div<{ columns?: number; gap?: string }>`
  display: grid;
  grid-template-columns: repeat(${props => props.columns || 1}, 1fr);
  gap: ${props => props.gap || '16px'};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(${props => Math.min(props.columns || 1, 3)}, 1fr);
  }
  
  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: repeat(${props => props.columns || 1}, 1fr);
  }
`;
```

### 3. Form Input Components

```typescript
const InputWrapper = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Label = styled.label`
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
`;

const Input = styled.input<{ hasError?: boolean }>`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid ${({ hasError, theme }) => 
    hasError ? theme.colors.error : '#d9d9d9'
  };
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: ${({ hasError, theme }) => 
      hasError ? theme.colors.error : theme.colors.primary
    };
    box-shadow: 0 0 0 2px ${({ hasError, theme }) => 
      hasError ? 'rgba(245, 34, 45, 0.2)' : 'rgba(24, 144, 255, 0.2)'
    };
  }
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;
```

## Debugging Tips

### 1. Component Display Names

```typescript
const Button = styled.button`
  /* styles */
`;

Button.displayName = 'StyledButton';
```

### 2. Using Babel Plugin (Optional)

Add to your build configuration for better debugging:

```json
{
  "plugins": [
    ["babel-plugin-styled-components", {
      "displayName": true,
      "fileName": false
    }]
  ]
}
```

## Migration from CSS/SCSS

### Before (CSS)
```css
.card {
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.card--primary {
  border-left: 4px solid #1890ff;
}

.card:hover {
  transform: translateY(-2px);
}
```

### After (styled-components)
```typescript
const Card = styled.div<{ variant?: 'primary' }>`
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s ease;
  
  ${props => props.variant === 'primary' && `
    border-left: 4px solid #1890ff;
  `}
  
  &:hover {
    transform: translateY(-2px);
  }
`;
```

## Summary

styled-components provides a powerful way to style React components with:

- **Dynamic Styling**: Props-based conditional styles
- **Theme System**: Consistent design tokens across your application
- **Type Safety**: Full TypeScript support with proper interfaces
- **Performance**: Optimized CSS generation and automatic vendor prefixing
- **Developer Experience**: Great debugging tools and IDE support
- **Maintainability**: Component-scoped styles prevent CSS conflicts

The key to using styled-components effectively is understanding when to use props for dynamic styling, how to structure your theme system, and following TypeScript best practices for type safety.