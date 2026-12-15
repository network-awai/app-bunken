import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WasmArtifact } from './WasmArtifact.js';
import type { KotobaCollection } from './KotobaCollection.js';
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

export namespace AppviewPackage {
  export type PropertyKeys =
    | 'artifactId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryPointPath'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeployed'
    | 'kotodamaJsonldPath'
    | 'packageId'
    | 'packageName'
    | 'packageVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bundledArtifact: $SingleLinkAccessor<WasmArtifact>;
    readonly registeredCollections: KotobaCollection.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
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
     *   display name: 'EntryPointPath'
     */
    readonly entryPointPath: $PropType['string'] | undefined;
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
     *   display name: 'IsDeployed'
     */
    readonly isDeployed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KotodamaJsonldPath'
     */
    readonly kotodamaJsonldPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackageId'
     */
    readonly packageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PackageName'
     */
    readonly packageName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackageVersion'
     */
    readonly packageVersion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AppviewPackage, AppviewPackage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppviewPackage.Props = keyof AppviewPackage.Props,
  > = $Osdk.Instance<AppviewPackage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppviewPackage.Props = keyof AppviewPackage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AppviewPackage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AppviewPackage';
  primaryKeyApiName: 'packageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AppviewPackage.ObjectSet;
    props: AppviewPackage.Props;
    linksType: AppviewPackage.Links;
    strictProps: AppviewPackage.StrictProps;
    requiredProps: 'packageId';
    apiName: 'AppviewPackage';
    description: 'An appview package that bundles a WASM bunken artifact with a Kotoba JSON-LD manifest for dApp consumption.';
    displayName: 'Appview Package';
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
      bundledArtifact: $ObjectMetadata.Link<WasmArtifact, false>;
      registeredCollections: $ObjectMetadata.Link<KotobaCollection, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'packageId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntryPointPath'
       */
      entryPointPath: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsDeployed'
       */
      isDeployed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KotodamaJsonldPath'
       */
      kotodamaJsonldPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackageId'
       */
      packageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackageName'
       */
      packageName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackageVersion'
       */
      packageVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AppviewPackage';
    status: 'ACTIVE';
    titleProperty: 'packageId';
    type: 'object';
    visibility: undefined;
  };
}

export const AppviewPackage = {
  type: 'object',
  apiName: 'AppviewPackage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'packageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AppviewPackage',
  },
} satisfies AppviewPackage & { internalDoNotUseMetadata: { rid: string } } as AppviewPackage;
