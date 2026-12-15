import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerInKotobaCollection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionId: {
      displayName: 'CollectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    collectionName: {
      displayName: 'CollectionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryCount: {
      displayName: 'EntryCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSynced: {
      displayName: 'LastSynced';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    packageId: {
      displayName: 'PackageId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registryPath: {
      displayName: 'RegistryPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Adds an AppviewPackage entry to a KotobaCollection registry, updating the entry count and sync timestamp.
   */
  export interface Params {
    readonly collectionId: ActionParam.PrimitiveType<'string'>;

    readonly collectionName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSynced?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly packageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registryPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds an AppviewPackage entry to a KotobaCollection registry, updating the entry count and sync timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerInKotobaCollection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerInKotobaCollection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds an AppviewPackage entry to a KotobaCollection registry, updating the entry count and sync timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} collectionId
 * @param {ActionParam.PrimitiveType<"string">} collectionName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entryCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSynced]
 * @param {ActionParam.PrimitiveType<"string">} [packageId]
 * @param {ActionParam.PrimitiveType<"string">} registryPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerInKotobaCollection extends ActionDefinition<registerInKotobaCollection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerInKotobaCollection';
    description: 'Adds an AppviewPackage entry to a KotobaCollection registry, updating the entry count and sync timestamp.';
    displayName: 'Register in Kotoba Collection';
    modifiedEntities: {
      KotobaCollection: {
        created: true;
        modified: false;
      };
    };
    parameters: registerInKotobaCollection.ParamsDefinition;
    rid: 'ri.action.register-in-kotoba-collection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-in-kotoba-collection';

    signatures: registerInKotobaCollection.Signatures;
  };
  apiName: 'registerInKotobaCollection';
  type: 'action';
  unsanitizedApiName: 'register-in-kotoba-collection';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerInKotobaCollection: registerInKotobaCollection = {
  apiName: 'registerInKotobaCollection',
  type: 'action',
  unsanitizedApiName: 'register-in-kotoba-collection',
  osdkMetadata: $osdkMetadata,
};
