export const REPO_FULL_NAME = "network-awai/app-bunken" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-bunken-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.bunkenschemeregistry" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppBunken" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bunken Scheme Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Clojure/CLJS bunken (文鑑) scheme artifacts, their WASM compilations, Kotoba S-form collections, and publication provenance within the network-awai ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bunken-scheme-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BunkenScheme": "schemeId",
  "WasmArtifact": "artifactId",
  "KotobaCollection": "collectionId",
  "AppviewPackage": "packageId",
  "BunkenTestSuite": "testSuiteId",
  "MigrationRecord": "migrationId"
} as const;
export const ACTION_BINDINGS = {
  "compile-bunken-scheme": {
    "objectType": "WasmArtifact",
    "primaryKey": "artifactId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "artifactId"
  },
  "register-in-kotoba-collection": {
    "objectType": "KotobaCollection",
    "primaryKey": "collectionId"
  },
  "run-bunken-test-suite": {
    "objectType": "BunkenTestSuite",
    "primaryKey": "testSuiteId"
  },
  "apply-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "migrationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
