---
title: Building a Spring Boot REST API—Lessons From Five Production Systems
date: 2025-11-10
author: Suroj Dangol
excerpt: Practical patterns for building maintainable REST APIs with Spring Boot: versioning strategies, pagination choices, error handling that clients can actually use, and what to standardize early versus defer.
tags: ['Spring Boot', 'REST', 'API', 'Java', 'Backend']
image: /images/card-design.webp
readingTime: 8
---
After shipping five production REST APIs across different domains—employment platforms, SaaS billing, internal tooling, and client integrations—I've seen the same mistakes repeat. The difference between an API that ages well and one that becomes a maintenance burden usually comes down to decisions made in the first two weeks. Here is what I have learned.

## API versioning: choose one strategy and commit to it

The three mainstream approaches are URI path versioning (`/v1/users`), query parameter versioning (`/users?version=1`), and header-based versioning (`Accept: application/vnd.myapi.v1+json`). URI path versioning is the simplest to debug and the easiest for frontend teams to understand. Header-based versioning keeps URLs clean but makes browser testing awkward. Query parameters sit somewhere in between.

My default recommendation is URI path versioning for public-facing APIs and header-based versioning when the audience is primarily other backend services. Whatever you pick, document it explicitly in an `OpenAPI` specification and do not change the contract silently between minor releases.

## Pagination belongs on every list endpoint

Unbounded result sets cause memory pressure, slow responses, and broken client-side rendering. Offset-based pagination (`?page=0&size=20`) is familiar and easy to implement with Spring Data's `Pageable`. Cursor-based pagination is better for large datasets or real-time feeds because it avoids the skipping problem when rows change between requests.

A practical compromise for most business applications: start with offset pagination, include total count metadata in the response envelope, and switch to cursors only when list queries consistently exceed a few thousand rows or when the data changes frequently during a single browsing session.

```json
{
  "content": [...],
  "page": 0,
  "size": 20,
  "totalElements": 347,
  " totalPages ": 18
}
```

## Error responses should be structured, not verbose

Raw exception stack traces in production responses leak implementation details and force frontend teams to parse fragile messages. Define a consistent error envelope and return it from a global `@ControllerAdvice`:

```java
public record ApiError(String code, String message, String path) {}
```

Map domain exceptions to HTTP status codes explicitly—`NotFoundException` maps to 404, `ValidationException` to 422, `UnauthorizedException` to 401. Never reuse 500 for client-caused failures. Clients should be able to branch logic on status codes alone without reading response bodies.

## Standardize request validation early

Use Bean Validation annotations (`@NotNull`, `@Size`, `@Pattern`) on DTOs instead of writing manual checks in service methods. When validation fails, Spring Boot's built-in handler returns a 400 with field-level errors if you configure `spring.mvc.throw-exception-if-no-handler-found=true` alongside a custom `MethodArgumentNotValidExceptionHandler`.

This approach catches invalid input before it reaches business logic and produces predictable error structures that frontend forms can bind directly to fields.

## Logging: ship structured JSON, not plain text

Plain-text logs are hard to search at scale. Configure Logback to emit JSON using the `logstash-logback-encoder` or Micrometer's structured logging support. Include at minimum: timestamp, correlation ID, HTTP method, path, status code, duration, and user identifier where applicable.

Correlation IDs are especially valuable when debugging cross-service flows. Generate one at the gateway or filter layer and propagate it through the call chain so a single request leaves a traceable footprint across every component it touches.

## What to defer past v1

- HATEOAS hypermedia links—they add complexity without proportionate benefit for most consumer apps  
- GraphQL endpoints until you have multiple diverse clients asking for different shape projections  
- Event-driven pub/sub architectures unless synchronous calls create unacceptable latency bottlenecks  
- Full audit tables for every entity—focus on high-value mutations (billing, role changes, deletions) first

Shipping fast with room to refactor is healthier than designing for edge cases that may never occur. The APIs that age best are the ones where the core contracts are simple and stable, and extensions are added deliberately rather than preemptively.
