import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BunkenScheme } from './BunkenScheme.js';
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

export namespace WasmArtifact {
  export type PropertyKeys =
    | 'artifactId'
    | 'binaryPath'
    | 'buildTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublished'
    | 'provenanceEdnPath'
    | 'publicationEdnPath'
    | 'schemeId'
    | 'sizeBytes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly containingPackages: AppviewPackage.ObjectSet;
    readonly sourceScheme: $SingleLinkAccessor<BunkenScheme>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BinaryPath'
     */
    readonly binaryPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuildTimestamp'
     */
    readonly buildTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceEdnPath'
     */
    readonly provenanceEdnPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationEdnPath'
     */
    readonly publicationEdnPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeId'
     */
    readonly schemeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SizeBytes'
     */
    readonly sizeBytes: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<WasmArtifact, WasmArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasmArtifact.Props = keyof WasmArtifact.Props,
  > = $Osdk.Instance<WasmArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasmArtifact.Props = keyof WasmArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WasmArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WasmArtifact';
  primaryKeyApiName: 'artifactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WasmArtifact.ObjectSet;
    props: WasmArtifact.Props;
    linksType: WasmArtifact.Links;
    strictProps: WasmArtifact.StrictProps;
    requiredProps: 'artifactId';
    apiName: 'WasmArtifact';
    description: 'A compiled WebAssembly binary produced from a bunken scheme, with associated provenance and publication metadata.';
    displayName: 'WASM Artifact';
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
      containingPackages: $ObjectMetadata.Link<AppviewPackage, true>;
      sourceScheme: $ObjectMetadata.Link<BunkenScheme, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artifactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BinaryPath'
       */
      binaryPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildTimestamp'
       */
      buildTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceEdnPath'
       */
      provenanceEdnPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationEdnPath'
       */
      publicationEdnPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeId'
       */
      schemeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SizeBytes'
       */
      sizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.WasmArtifact';
    status: 'ACTIVE';
    titleProperty: 'artifactId';
    type: 'object';
    visibility: undefined;
  };
}

export const WasmArtifact = {
  type: 'object',
  apiName: 'WasmArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artifactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WasmArtifact',
  },
} satisfies WasmArtifact & { internalDoNotUseMetadata: { rid: string } } as WasmArtifact;
