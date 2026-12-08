---
name: graphify-codebase-graphs
description: >
  Explore a codebase with Graphify. Build and query a local graph with the Graphify-Labs project, trace source-backed paths, and check inferred or stale relationships directly in the repository. Use this skill when the user asks to visualize code relationships, trace how one feature reaches storage or another feature, find callers/callees across a codebase, or verify which code paths a graph claims exist. Trigger on "graphify", "codebase graph", "trace the path through the code", or "build a graph of this repo".
---

# Explore a Codebase with Graphify

## Confirm which Graphify the task uses

Identify the product from the project installation, the connected tool manifest, or the repository referenced by the user. This workflow applies to `Graphify-Labs/graphify`, the codebase graph project with a local CLI and an optional hosted offering. Confirm the installed command version and follow its own help and official documentation. A bare product name in a search request is evidence of interest, with no guarantee about a specific deployment or tool interface.

Pick an authorized repository and pin the revision. Decide what can enter the graph. Source files, docs, SQL, and configuration can contain proprietary details, even when the graph contains no verbatim source. Review exclusions and where graph artifacts and query logs are written. Keep restricted paths out of the input and keep graph reports within the approved storage boundary. For an unfamiliar install, begin with a small repository fixture and run the documented local build for that version.

## Ask a question with a verifiable path

Start from a user action or code entry point you can name. For example, ask how an order cancellation request reaches storage. Use `graphify query` to narrow the likely subgraph and `graphify path` to inspect connections between two known nodes where the installed version supports those commands. Resolve ambiguous symbols with a package or path. The working tree may contain multiple routes with the same name and several adapters with different runtime bindings.

Verify the weakest edge against source. Graphify documents distinctions between extracted and inferred edges. Read the source for imports, call sites, dependency injection, environment-dependent selection, and tests before treating a graph path as a runtime call path. Inspect actual dispatch registration when a link depends on a framework. If the graph cannot explain how it obtained a link, mark it as unverified. Dynamic routing, plugins, generated modules, and code excluded from indexing can all create gaps.

## Reconcile the graph with the current source

Record which revision and input paths generated the graph and compare those with the working tree. If the code changed, update the graph using the project's documented local workflow or continue with direct source reads. A missing path can mean no graph evidence rather than no relationship. Test this with a fixture where a route has moved but the graph has not been refreshed.

Report the starting question, graph revision, nodes and important edge evidence, and file or symbol references checked. Distinguish extracted, inferred, and unresolved links. Leave project hooks, host integration, graph sharing, and any hosted index changes to the user's established workflow.

## References

- [Graphify-Labs open-source repository](https://github.com/Graphify-Labs/graphify)
- [Graphify product documentation](https://docs.graphify.com/)

---

*Source: [SkillDB — GitHub Repository Research pack](https://skilldb.dev/skills/github-repository-research-skills/graphify-codebase-graphs)*
