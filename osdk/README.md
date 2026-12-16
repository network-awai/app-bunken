<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-bunken — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-bunken-v1`
- **Display Name**: Bunken Scheme Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `bunkenSchemeRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `bunkenSchemeRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BunkenScheme` (PK: `entityId`) — A Clojure/CLJS scheme definition compiled to WASM for the Bunken domain-specific language.
- `WasmArtifact` (PK: `entityId`) — A published WebAssembly binary artifact with provenance and publication metadata.
- `KotobaCollection` (PK: `entityId`) — A Kotoba S-form collection entry that registers and indexes Bunken scheme artifacts.
- `MigrationRecord` (PK: `entityId`) — A record tracking schema or data migration between Bunken scheme versions.
- `BunkenTestSuite` (PK: `entityId`) — A Vitest-based test suite validating Bunken scheme parity and Kotoba collection behavior.
- `AppviewPackage` (PK: `entityId`) — An appview package manifest that bundles Kotoba JSON-LD and TypeScript source for deployment.
