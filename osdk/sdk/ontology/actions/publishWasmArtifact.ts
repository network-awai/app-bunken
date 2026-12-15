import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishWasmArtifact {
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
   * Marks a WASM artifact as published, making it available for bundling into appview packages.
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
     * Marks a WASM artifact as published, making it available for bundling into appview packages.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishWasmArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishWasmArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a WASM artifact as published, making it available for bundling into appview packages.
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
export interface publishWasmArtifact extends ActionDefinition<publishWasmArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishWasmArtifact';
    description: 'Marks a WASM artifact as published, making it available for bundling into appview packages.';
    displayName: 'Publish WASM Artifact';
    modifiedEntities: {
      WasmArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: publishWasmArtifact.ParamsDefinition;
    rid: 'ri.action.publish-wasm-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-wasm-artifact';

    signatures: publishWasmArtifact.Signatures;
  };
  apiName: 'publishWasmArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-wasm-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishWasmArtifact: publishWasmArtifact = {
  apiName: 'publishWasmArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-wasm-artifact',
  osdkMetadata: $osdkMetadata,
};
