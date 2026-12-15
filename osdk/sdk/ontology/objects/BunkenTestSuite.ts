import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BunkenScheme } from './BunkenScheme.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BunkenTestSuite {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastRunTimestamp'
    | 'passRate'
    | 'runnerType'
    | 'schemeId'
    | 'testFilePath'
    | 'testSuiteId'
    | 'testSuiteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly validatedScheme: $SingleLinkAccessor<BunkenScheme>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRunTimestamp'
     */
    readonly lastRunTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PassRate'
     */
    readonly passRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunnerType'
     */
    readonly runnerType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeId'
     */
    readonly schemeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestFilePath'
     */
    readonly testFilePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestSuiteId'
     */
    readonly testSuiteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TestSuiteName'
     */
    readonly testSuiteName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BunkenTestSuite, BunkenTestSuite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BunkenTestSuite.Props = keyof BunkenTestSuite.Props,
  > = $Osdk.Instance<BunkenTestSuite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BunkenTestSuite.Props = keyof BunkenTestSuite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BunkenTestSuite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BunkenTestSuite';
  primaryKeyApiName: 'testSuiteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BunkenTestSuite.ObjectSet;
    props: BunkenTestSuite.Props;
    linksType: BunkenTestSuite.Links;
    strictProps: BunkenTestSuite.StrictProps;
    requiredProps: 'testSuiteId';
    apiName: 'BunkenTestSuite';
    description: 'A test suite (Vitest or CLJS parity test) that validates bunken scheme correctness and Kotoba collection integrity.';
    displayName: 'Bunken Test Suite';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      validatedScheme: $ObjectMetadata.Link<BunkenScheme, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'testSuiteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRunTimestamp'
       */
      lastRunTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PassRate'
       */
      passRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerType'
       */
      runnerType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeId'
       */
      schemeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestFilePath'
       */
      testFilePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestSuiteId'
       */
      testSuiteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestSuiteName'
       */
      testSuiteName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BunkenTestSuite';
    status: 'ACTIVE';
    titleProperty: 'testSuiteId';
    type: 'object';
    visibility: undefined;
  };
}

export const BunkenTestSuite = {
  type: 'object',
  apiName: 'BunkenTestSuite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'testSuiteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BunkenTestSuite',
  },
} satisfies BunkenTestSuite & { internalDoNotUseMetadata: { rid: string } } as BunkenTestSuite;
