# Store and Data Fetching Documentation

This directory contains comprehensive documentation for the store management and data fetching architecture in the Fynd Commerce App.

## Overview

The Fynd Commerce App uses a sophisticated store and data fetching system built around the **FPI (Fynd Platform Integration) Client**. This system provides:

- **Centralized State Management**: Using Redux-based store from `fdk-store`
- **GraphQL Data Fetching**: Efficient data queries with caching
- **Application Context Management**: Lifecycle management for the FPI client
- **Type-Safe Operations**: Full TypeScript support for all operations

## Table of Contents

1. [FPI Client Overview](./fpi-client-overview.md) - Understanding the FPI client architecture
2. [Store Management](./store-management.md) - Redux store structure and usage
3. [Data Fetching](./data-fetching.md) - GraphQL queries and data loading patterns
4. [Application Context](./application-context.md) - Client initialization and lifecycle
5. [Query Patterns](./query-patterns.md) - Common query patterns and best practices
6. [Best Practices](./best-practices.md) - Guidelines for using the store and data fetching

## Quick Start

```tsx
import {useFpi} from '../shared/hooks/use-fpi';

function MyComponent() {
  const {fpi} = useFpi();

  // Access store data
  const userData = fpi.store.getState().user;

  // Execute GraphQL queries
  const products = await fpi.executeGQL(PRODUCTS_QUERY, {});

  return <div>...</div>;
}
```

## Key Concepts

- **FPI Client**: The main interface for all platform interactions
- **Application Store**: Redux-based state management
- **GraphQL Queries**: Structured data fetching with caching
- **Context Providers**: React context for client distribution
- **Hooks**: Custom hooks for easy access to store and client

## Architecture Diagram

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

## Getting Help

- Check the individual documentation files for detailed information
- Review the test files in `src/__tests__/` for usage examples
- Examine the actual implementation in `src/shared/hooks/` and `src/graphql/queries/`
