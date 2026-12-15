import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileBunkenScheme {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    binaryPath: {
      displayName: 'BinaryPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenanceEdnPath: {
      displayName: 'ProvenanceEdnPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationEdnPath: {
      displayName: 'PublicationEdnPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemeId: {
      displayName: 'SchemeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sizeBytes: {
      displayName: 'SizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Compiles a BunkenScheme's CLJS source into a WASM artifact, generating provenance and publication metadata files.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly binaryPath: ActionParam.PrimitiveType<'string'>;

    readonly buildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenanceEdnPath: ActionParam.PrimitiveType<'string'>;

    readonly publicationEdnPath: ActionParam.PrimitiveType<'string'>;

    readonly schemeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles a BunkenScheme's CLJS source into a WASM artifact, generating provenance and publication metadata files.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileBunkenScheme.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileBunkenScheme.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compiles a BunkenScheme's CLJS source into a WASM artifact, generating provenance and publication metadata files.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} binaryPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [buildTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} provenanceEdnPath
 * @param {ActionParam.PrimitiveType<"string">} publicationEdnPath
 * @param {ActionParam.PrimitiveType<"string">} [schemeId]
 * @param {ActionParam.PrimitiveType<"integer">} [sizeBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileBunkenScheme extends ActionDefinition<compileBunkenScheme.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileBunkenScheme';
    description: "Compiles a BunkenScheme's CLJS source into a WASM artifact, generating provenance and publication metadata files.";
    displayName: 'Compile Bunken Scheme';
    modifiedEntities: {
      WasmArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: compileBunkenScheme.ParamsDefinition;
    rid: 'ri.action.compile-bunken-scheme';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-bunken-scheme';

    signatures: compileBunkenScheme.Signatures;
  };
  apiName: 'compileBunkenScheme';
  type: 'action';
  unsanitizedApiName: 'compile-bunken-scheme';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileBunkenScheme: compileBunkenScheme = {
  apiName: 'compileBunkenScheme',
  type: 'action',
  unsanitizedApiName: 'compile-bunken-scheme',
  osdkMetadata: $osdkMetadata,
};
