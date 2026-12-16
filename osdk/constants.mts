export const REPO_FULL_NAME = "network-awai/app-bunken" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-bunken-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.bunkenschemeregistry" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppBunken" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bunken Scheme Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Bunken WASM scheme artifacts, Kotoba collections, and migration records within the network-awai/app-bunken pipeline." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "bunkenSchemeRegistryToRepositoryAnchor",
    "fromObject": "BunkenScheme",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "bunkenSchemeRegistryToCanonicalParent",
    "fromObject": "BunkenScheme",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/bunken-scheme-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BunkenScheme": "entityId",
  "WasmArtifact": "entityId",
  "KotobaCollection": "entityId",
  "MigrationRecord": "entityId",
  "BunkenTestSuite": "entityId",
  "AppviewPackage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compile-bunken-scheme": {
    "objectType": "BunkenScheme",
    "primaryKey": "entityId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "register-in-kotoba-collection": {
    "objectType": "KotobaCollection",
    "primaryKey": "entityId"
  },
  "apply-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "run-bunken-test-suite": {
    "objectType": "BunkenTestSuite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
