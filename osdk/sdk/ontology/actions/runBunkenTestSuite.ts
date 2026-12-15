import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runBunkenTestSuite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastRunTimestamp: {
      displayName: 'LastRunTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    passRate: {
      displayName: 'PassRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    runnerType: {
      displayName: 'RunnerType';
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
    testFilePath: {
      displayName: 'TestFilePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testSuiteId: {
      displayName: 'TestSuiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testSuiteName: {
      displayName: 'TestSuiteName';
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
   * Executes a test suite against the current bunken scheme and updates the pass rate and last run timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly passRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly runnerType: ActionParam.PrimitiveType<'string'>;

    readonly schemeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testFilePath: ActionParam.PrimitiveType<'string'>;

    readonly testSuiteId: ActionParam.PrimitiveType<'string'>;

    readonly testSuiteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a test suite against the current bunken scheme and updates the pass rate and last run timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runBunkenTestSuite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runBunkenTestSuite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a test suite against the current bunken scheme and updates the pass rate and last run timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [passRate]
 * @param {ActionParam.PrimitiveType<"string">} runnerType
 * @param {ActionParam.PrimitiveType<"string">} [schemeId]
 * @param {ActionParam.PrimitiveType<"string">} testFilePath
 * @param {ActionParam.PrimitiveType<"string">} testSuiteId
 * @param {ActionParam.PrimitiveType<"string">} testSuiteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runBunkenTestSuite extends ActionDefinition<runBunkenTestSuite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runBunkenTestSuite';
    description: 'Executes a test suite against the current bunken scheme and updates the pass rate and last run timestamp.';
    displayName: 'Run Bunken Test Suite';
    modifiedEntities: {
      BunkenTestSuite: {
        created: true;
        modified: false;
      };
    };
    parameters: runBunkenTestSuite.ParamsDefinition;
    rid: 'ri.action.run-bunken-test-suite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-bunken-test-suite';

    signatures: runBunkenTestSuite.Signatures;
  };
  apiName: 'runBunkenTestSuite';
  type: 'action';
  unsanitizedApiName: 'run-bunken-test-suite';
  osdkMetadata: typeof $osdkMetadata;
}

export const runBunkenTestSuite: runBunkenTestSuite = {
  apiName: 'runBunkenTestSuite',
  type: 'action',
  unsanitizedApiName: 'run-bunken-test-suite',
  osdkMetadata: $osdkMetadata,
};
