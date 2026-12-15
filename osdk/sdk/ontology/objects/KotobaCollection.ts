import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AppviewPackage } from './AppviewPackage.js';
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

export namespace KotobaCollection {
  export type PropertyKeys =
    | 'collectionId'
    | 'collectionName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSynced'
    | 'packageId'
    | 'registryPath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly containingPackages: $SingleLinkAccessor<AppviewPackage>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CollectionId'
     */
    readonly collectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CollectionName'
     */
    readonly collectionName: $PropType['string'] | undefined;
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
     *   display name: 'EntryCount'
     */
    readonly entryCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSynced'
     */
    readonly lastSynced: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackageId'
     */
    readonly packageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryPath'
     */
    readonly registryPath: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KotobaCollection, KotobaCollection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotobaCollection.Props = keyof KotobaCollection.Props,
  > = $Osdk.Instance<KotobaCollection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotobaCollection.Props = keyof KotobaCollection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KotobaCollection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KotobaCollection';
  primaryKeyApiName: 'collectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KotobaCollection.ObjectSet;
    props: KotobaCollection.Props;
    linksType: KotobaCollection.Links;
    strictProps: KotobaCollection.StrictProps;
    requiredProps: 'collectionId';
    apiName: 'KotobaCollection';
    description: 'A Kotoba S-form collection entry that registers and indexes bunken scheme artifacts for discovery and consumption.';
    displayName: 'Kotoba Collection';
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
      containingPackages: $ObjectMetadata.Link<AppviewPackage, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'collectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CollectionId'
       */
      collectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionName'
       */
      collectionName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntryCount'
       */
      entryCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSynced'
       */
      lastSynced: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackageId'
       */
      packageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryPath'
       */
      registryPath: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KotobaCollection';
    status: 'ACTIVE';
    titleProperty: 'collectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const KotobaCollection = {
  type: 'object',
  apiName: 'KotobaCollection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'collectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KotobaCollection',
  },
} satisfies KotobaCollection & { internalDoNotUseMetadata: { rid: string } } as KotobaCollection;
