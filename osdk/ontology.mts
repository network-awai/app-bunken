import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-bunken under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBunkenScheme = defineObject({
  apiName: "BunkenScheme",
  displayName: "Bunken Scheme",
  pluralDisplayName: "Bunken Schemes",
  description: "A Clojure/CLJS bunken scheme definition that governs document classification and structure within the aiueos system.",
  primaryKeyPropertyApiName: "schemeId",
  titlePropertyApiName: "schemeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    schemeId: str(),
    schemeName: str(),
    sourceEdnPath: str(),
    cljkSourcePath: str(),
    version: str(),
    isActive: bool(),
    lastModified: ts(),
    migrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly binary produced from a bunken scheme, with associated provenance and publication metadata.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    binaryPath: str(),
    provenanceEdnPath: str(),
    publicationEdnPath: str(),
    buildTimestamp: ts(),
    sizeBytes: int(),
    isPublished: bool(),
    schemeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaCollection = defineObject({
  apiName: "KotobaCollection",
  displayName: "Kotoba Collection",
  pluralDisplayName: "Kotoba Collections",
  description: "A Kotoba S-form collection entry that registers and indexes bunken scheme artifacts for discovery and consumption.",
  primaryKeyPropertyApiName: "collectionId",
  titlePropertyApiName: "collectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    collectionId: str(),
    collectionName: str(),
    registryPath: str(),
    entryCount: int(),
    lastSynced: ts(),
    isActive: bool(),
    packageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewPackage = defineObject({
  apiName: "AppviewPackage",
  displayName: "Appview Package",
  pluralDisplayName: "Appview Packages",
  description: "An appview package that bundles a WASM bunken artifact with a Kotoba JSON-LD manifest for dApp consumption.",
  primaryKeyPropertyApiName: "packageId",
  titlePropertyApiName: "packageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    packageId: str(),
    packageName: str(),
    kotodamaJsonldPath: str(),
    entryPointPath: str(),
    packageVersion: str(),
    isDeployed: bool(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBunkenTestSuite = defineObject({
  apiName: "BunkenTestSuite",
  displayName: "Bunken Test Suite",
  pluralDisplayName: "Bunken Test Suites",
  description: "A test suite (Vitest or CLJS parity test) that validates bunken scheme correctness and Kotoba collection integrity.",
  primaryKeyPropertyApiName: "testSuiteId",
  titlePropertyApiName: "testSuiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    testSuiteId: str(),
    testSuiteName: str(),
    testFilePath: str(),
    runnerType: str(),
    lastRunTimestamp: ts(),
    passRate: dbl(),
    schemeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of schema or data migration applied to bunken artifacts, tracked via migration.edn.",
  primaryKeyPropertyApiName: "migrationId",
  titlePropertyApiName: "migrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    migrationId: str(),
    migrationName: str(),
    migrationEdnPath: str(),
    appliedTimestamp: ts(),
    isReversible: bool(),
    affectedEntityCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSchemeProducesWasm = defineLink({
  apiName: "schemeProducesWasm",
  one: {
    object: objBunkenScheme,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "sourceScheme",
      displayName: "sourceScheme",
      pluralDisplayName: "sourceScheme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "schemeId",
});

export const linkWasmBundledInPackage = defineLink({
  apiName: "wasmBundledInPackage",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "containingPackages",
      displayName: "containingPackages",
      pluralDisplayName: "containingPackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPackage,
    metadata: {
      apiName: "bundledArtifact",
      displayName: "bundledArtifact",
      pluralDisplayName: "bundledArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkPackageRegisteredInCollection = defineLink({
  apiName: "packageRegisteredInCollection",
  one: {
    object: objAppviewPackage,
    metadata: {
      apiName: "registeredCollections",
      displayName: "registeredCollections",
      pluralDisplayName: "registeredCollections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaCollection,
    metadata: {
      apiName: "containingPackages",
      displayName: "containingPackages",
      pluralDisplayName: "containingPackages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "packageId",
});

export const linkSchemeValidatedByTest = defineLink({
  apiName: "schemeValidatedByTest",
  one: {
    object: objBunkenScheme,
    metadata: {
      apiName: "validationSuites",
      displayName: "validationSuites",
      pluralDisplayName: "validationSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunkenTestSuite,
    metadata: {
      apiName: "validatedScheme",
      displayName: "validatedScheme",
      pluralDisplayName: "validatedScheme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "schemeId",
});

export const linkMigrationAffectsScheme = defineLink({
  apiName: "migrationAffectsScheme",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "affectedSchemes",
      displayName: "affectedSchemes",
      pluralDisplayName: "affectedSchemes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunkenScheme,
    metadata: {
      apiName: "appliedMigration",
      displayName: "appliedMigration",
      pluralDisplayName: "appliedMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "migrationId",
});

export const actionCompileBunkenScheme = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "compile-bunken-scheme",
  displayName: "Compile Bunken Scheme",
  description: "Compiles a BunkenScheme's CLJS source into a WASM artifact, generating provenance and publication metadata files.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    binaryPath: reqStr(),
    provenanceEdnPath: reqStr(),
    publicationEdnPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Marks a WASM artifact as published, making it available for bundling into appview packages.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    binaryPath: reqStr(),
    provenanceEdnPath: reqStr(),
    publicationEdnPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterInKotobaCollection = defineCreateObjectAction({
  objectType: objKotobaCollection,
  apiName: "register-in-kotoba-collection",
  displayName: "Register in Kotoba Collection",
  description: "Adds an AppviewPackage entry to a KotobaCollection registry, updating the entry count and sync timestamp.",
  status: "active",
  parameterConfiguration: {
    collectionId: reqStr(),
    collectionName: reqStr(),
    registryPath: reqStr(),
    entryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunBunkenTestSuite = defineCreateObjectAction({
  objectType: objBunkenTestSuite,
  apiName: "run-bunken-test-suite",
  displayName: "Run Bunken Test Suite",
  description: "Executes a test suite against the current bunken scheme and updates the pass rate and last run timestamp.",
  status: "active",
  parameterConfiguration: {
    testSuiteId: reqStr(),
    testSuiteName: reqStr(),
    testFilePath: reqStr(),
    runnerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "apply-migration",
  displayName: "Apply Migration",
  description: "Applies a migration record to affected bunken schemes, updating the applied timestamp and affected entity count.",
  status: "active",
  parameterConfiguration: {
    migrationId: reqStr(),
    migrationName: reqStr(),
    migrationEdnPath: reqStr(),
    appliedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
