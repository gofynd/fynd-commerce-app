# Fynd Commerce App Documentation

Welcome to the comprehensive documentation for the Fynd Commerce App. This documentation covers all aspects of the application architecture, development guidelines, and implementation details.

## Quick Start

If you're new to the project, start with our **[Getting Started Guide](./getting-started.md)** which covers:

- Project setup and prerequisites
- Core architecture overview
- Polyfills and web compatibility
- FPI Event System
- Development guidelines

## Documentation Structure

### 🚀 Getting Started

- **[Getting Started Guide](./getting-started.md)** - Complete setup and introduction

### 📚 Core Documentation

#### Store & Data Management

- **[Store Overview](./store/README.md)** - Data fetching and state management
- **[FPI Client](./store/fpi-client-overview.md)** - Understanding the FPI client
- **[Store Management](./store/store-management.md)** - Redux store structure
- **[Data Fetching](./store/data-fetching.md)** - GraphQL queries and patterns
- **[Application Context](./store/application-context.md)** - Client lifecycle management
- **[Query Patterns](./store/query-patterns.md)** - Common query patterns
- **[Best Practices](./store/best-practices.md)** - Store usage guidelines

#### Navigation

- **[Navigation Overview](./navigation/README.md)** - Routing and navigation system
- **[Navigation Structure](./navigation/navigation-structure.md)** - App navigation architecture
- **[Route Configuration](./navigation/route-configuration.md)** - Route setup and management
- **[Navigation Hooks](./navigation/navigation-hooks.md)** - Custom navigation hooks
- **[Navigation Tracking](./navigation/navigation-tracking.md)** - Analytics and tracking
- **[WebView Integration](./navigation/webview-integration.md)** - WebView navigation handling
- **[Best Practices](./navigation/best-practices.md)** - Navigation guidelines

#### Theming

- **[Theme Overview](./theme/README.md)** - Theming system architecture
- **[Theme Provider](./theme/theme-provider.md)** - Theme context and provider
- **[Theme Hooks](./theme/theme-hooks.md)** - Custom theme hooks
- **[Theme Types](./theme/theme-types.md)** - TypeScript theme definitions
- **[Theme Fetching](./theme/theme-fetching.md)** - Dynamic theme loading
- **[Customization](./theme/customization.md)** - Theme customization guide
- **[Best Practices](./theme/best-practices.md)** - Theming guidelines

#### Sections

- **[Sections Overview](./sections/README.md)** - Content section system
- **[Section Pages](./sections/section-pages-overview.md)** - Section page structure
- **[Creating Sections](./sections/creating-sections-guide.md)** - Building custom sections
- **[Section Template](./sections/section-template-example.md)** - Section template example

## Key Concepts

### Polyfills and Web Compatibility

The app uses polyfills to ensure compatibility with `fdk-store` which is tightly coupled with web APIs. See the [Getting Started Guide](./getting-started.md#polyfills-and-web-compatibility) for detailed information.

### FPI Event System

The FPI (Fynd Platform Integration) Event System provides communication between native and web components. Learn more in the [Getting Started Guide](./getting-started.md#fpi-event-system).

### Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Components    │    │   Custom Hooks   │    │   FPI Client    │
│                 │    │                  │    │                 │
│  useFpi()      │───▶│  useApplication  │───▶│  Application    │
│  useStore()    │    │  Context()       │    │  Store          │
│                 │    │                  │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │                        │
                                ▼                        ▼
                       ┌──────────────────┐    ┌─────────────────┐
                       │  FPI Provider    │    │  GraphQL Cache  │
                       │                  │    │                 │
                       │  Context         │    │  Query Results  │
                       │  Management      │    │  & State        │
                       └──────────────────┘    └─────────────────┘
```

## Development Workflow

1. **Start with the [Getting Started Guide](./getting-started.md)**
2. **Understand the [Store System](./store/README.md)** for data management
3. **Learn [Navigation](./navigation/README.md)** for routing
4. **Explore [Theming](./theme/README.md)** for UI customization
5. **Build [Sections](./sections/README.md)** for content

## Contributing

When contributing to the documentation:

1. Follow the existing structure and format
2. Include code examples where appropriate
3. Update the table of contents when adding new sections
4. Test all code examples
5. Keep documentation up to date with code changes

## Getting Help

- Check the [Getting Started Guide](./getting-started.md) for common issues
- Review the troubleshooting sections in each documentation file
- Examine test files in `src/__tests__/` for usage examples
- Check component README files for specific implementation details

## Quick Reference

### Essential Files

- `src/shared/utils/polyfill.ts` - Web compatibility polyfills
- `src/shared/providers/fpi-provider.tsx` - FPI client provider
- `src/shared/hooks/use-fpi.tsx` - FPI client hook
- `src/app/constants/route-keys.ts` - Route definitions
- `src/graphql/queries/` - GraphQL query definitions

### Common Commands

```bash
# Start development
yarn start

# Run on iOS
yarn ios

# Run on Android
yarn android

# Run tests
yarn test

# Type checking
yarn tsc
```

---

Happy coding! 🚀
