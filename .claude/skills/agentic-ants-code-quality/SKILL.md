---
name: agentic-jumpstart-code-quality
description: Code quality standards, linting rules, and best practices for this project. Use when writing code, reviewing code quality, fixing linting errors, improving code maintainability, or when the user mentions code quality, linting, ESLint, formatting, code standards, or best practices.
---

# Code Quality Standards

## ESLint Configuration
Current setup extends `next/core-web-vitals`:
```json
{
  "extends": "next/core-web-vitals"
}
```

This includes:
- Essential Next.js rules
- React rules
- React Hooks rules
- Core Web Vitals optimizations

## Running Linting
```bash
npm run lint
```

## Code Quality Principles

### 1. TypeScript Best Practices
- **Strict mode enabled**: Type safety is enforced
- **Explicit types**: Define types for props, state, and return values
- **Avoid `any`**: Use specific types or `unknown` with type guards
- **Interface over type**: Use interfaces for object shapes
- **Type imports**: Import types explicitly

```tsx
// Good
interface HeroProps {
  title: string
  description: string
}

export function Hero({ title, description }: HeroProps) {
  return <h1>{title}</h1>
}

// Avoid
export function Hero(props: any) {
  return <h1>{props.title}</h1>
}
```

### 2. Component Best Practices
- **Named exports**: Use named exports for components
- **Single responsibility**: One component, one purpose
- **Props destructuring**: Destructure props in function signature
- **Functional components**: Use function declarations, not arrow functions for components

```tsx
// Good
export function Hero({ title }: HeroProps) {
  return <h1>{title}</h1>
}

// Avoid
export const Hero = (props) => {
  return <h1>{props.title}</h1>
}
```

### 3. Import Organization
Order imports logically:
1. React and Next.js imports
2. Third-party libraries
3. Local components
4. Local utilities and data
5. Types
6. Styles

```tsx
// Example
import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { siteContent } from '@/data/content'
```

### 4. File Naming
- **Components**: PascalCase (e.g., `Hero.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_URL`)
- **Types**: PascalCase (e.g., `UserType`)

### 5. Variable Naming
- **Constants**: UPPER_SNAKE_CASE
- **Variables**: camelCase
- **Components**: PascalCase
- **Boolean variables**: Prefix with `is`, `has`, `should`

```tsx
const API_ENDPOINT = '/api/contact'
const userName = 'John'
const isLoading = false
const hasError = false
```

### 6. Function Naming
- Use descriptive, verb-based names
- Event handlers: prefix with `handle`
- Boolean functions: prefix with `is`, `has`, `should`, `can`

```tsx
function handleSubmit() { }
function handleClick() { }
function isValidEmail(email: string) { }
function canSubmitForm() { }
```

## React-Specific Quality Standards

### Hooks Rules
- Only call hooks at the top level
- Only call hooks in function components or custom hooks
- Custom hooks: prefix with `use`
- Dependency arrays: include all dependencies

```tsx
// Good
function Component() {
  const [state, setState] = useState('')

  useEffect(() => {
    // effect
  }, [state]) // all dependencies listed

  return <div>{state}</div>
}

// Avoid
function Component() {
  if (condition) {
    const [state, setState] = useState('') // hooks in conditional
  }
}
```

### Props Pattern
- Destructure props in function signature
- Use TypeScript interfaces for props
- Default props via default parameters

```tsx
interface ButtonProps {
  text: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
}

export function Button({
  text,
  onClick,
  variant = 'primary'
}: ButtonProps) {
  return <button onClick={onClick}>{text}</button>
}
```

### State Management
- Use `useState` for local state
- Keep state close to where it's used
- Lift state up when needed by multiple components
- Use context for deeply nested props

### Event Handlers
- Name handlers with `handle` prefix
- Define handlers before JSX
- Use appropriate event types

```tsx
export function Form() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // handle submit
  }

  return <form onSubmit={handleSubmit}>...</form>
}
```

## Next.js Specific Quality

### Image Optimization
- Always use `next/image` for images
- Specify width and height
- Use appropriate loading strategy
- Add descriptive alt text

```tsx
<Image
  src="/hero.png"
  alt="Hero image showing platform features"
  width={800}
  height={600}
  priority
/>
```

### Link Usage
- Use `next/link` for internal navigation
- External links: add `rel="noopener noreferrer"`
- Ensure proper anchor text for accessibility

```tsx
<Link href="/about">
  <a>About Us</a>
</Link>

<a href="https://external.com" target="_blank" rel="noopener noreferrer">
  External Link
</a>
```

### API Routes
- Validate all inputs
- Use TypeScript for request/response types
- Implement proper error handling
- Return appropriate status codes

## Tailwind CSS Quality

### Class Organization
- Group related utilities
- Use consistent ordering
- Extract repeated patterns

```tsx
// Good - organized and readable
className="relative z-10 flex flex-col items-center justify-center gap-4 px-4 py-8 bg-white dark:bg-black"

// Consider extracting to component if repeated
```

### Responsive Design
- Mobile-first approach
- Use breakpoint prefixes consistently
- Test all breakpoints

```tsx
className="text-base sm:text-lg md:text-xl lg:text-2xl"
```

## Accessibility Standards
- Use semantic HTML elements
- Include ARIA labels when needed
- Ensure keyboard navigation
- Maintain color contrast ratios
- Provide alt text for images
- Use proper heading hierarchy

```tsx
// Good
<nav aria-label="Main navigation">
  <button aria-label="Open menu">Menu</button>
</nav>

<Image src="/icon.png" alt="Company logo" />
```

## Performance Best Practices
- Memoize expensive calculations with `useMemo`
- Memoize callbacks with `useCallback`
- Use `React.memo` for pure components
- Avoid inline function creation in renders
- Lazy load heavy components

```tsx
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b])

const handleClick = useCallback(() => {
  // handler logic
}, [dependency])

const MemoizedComponent = React.memo(ExpensiveComponent)
```

## Error Handling
- Use try-catch for async operations
- Implement error boundaries for components
- Provide user-friendly error messages
- Log errors appropriately

```tsx
try {
  const result = await fetchData()
} catch (error) {
  console.error('Failed to fetch data:', error)
  // Show user-friendly error
}
```

## Code Organization
- Keep files under 300 lines
- Extract complex logic to utilities
- Group related functionality
- Use meaningful directory structure

## Comments and Documentation
- Write self-documenting code
- Add comments for complex logic only
- Use JSDoc for public APIs
- Keep comments up to date

```tsx
/**
 * Validates email format and domain
 * @param email - Email address to validate
 * @returns True if email is valid
 */
function validateEmail(email: string): boolean {
  // implementation
}
```

## Testing Quality
When tests are added:
- Write meaningful test descriptions
- Test user behavior, not implementation
- Maintain high coverage for critical paths
- Keep tests isolated and independent

## Git Commit Messages
- Use imperative mood ("Add feature" not "Added feature")
- Keep first line under 50 characters
- Provide context in commit body if needed
- Reference issues when applicable

```
Add dark mode toggle to navigation

Implements user-requested feature for theme switching.
Maintains theme preference in localStorage.

Fixes #123
```

## Code Review Checklist
- [ ] TypeScript types properly defined
- [ ] ESLint passes without errors
- [ ] Components follow naming conventions
- [ ] Imports organized logically
- [ ] Accessibility standards met
- [ ] Responsive design implemented
- [ ] Dark mode supported
- [ ] Error handling implemented
- [ ] Performance optimized
- [ ] No console.logs in production code
- [ ] Comments removed or updated
- [ ] Tests pass (when implemented)

## Common Anti-Patterns to Avoid
1. **Any type abuse**: Use specific types
2. **Prop drilling**: Use context or composition
3. **Inline styling**: Use Tailwind classes
4. **Mutating state**: Always create new objects/arrays
5. **Missing keys in lists**: Add unique keys to list items
6. **useEffect without dependencies**: Include all dependencies
7. **Ignoring TypeScript errors**: Fix, don't ignore
8. **Large components**: Break into smaller components
9. **Magic numbers**: Use named constants
10. **Inconsistent formatting**: Follow project conventions

## Automated Quality Checks
Run before committing:
```bash
npm run lint     # ESLint
npm run build    # TypeScript compilation
npm test         # Tests (when implemented)
```

## Continuous Improvement
- Regularly review and update code quality standards
- Learn from code reviews
- Stay updated with Next.js and React best practices
- Refactor when you see patterns repeated
- Keep dependencies updated for security and features
