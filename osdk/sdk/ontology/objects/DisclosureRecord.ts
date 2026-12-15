import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DeskRobotTask } from './DeskRobotTask.js';
import type { DirectoryEntry } from './DirectoryEntry.js';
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

export namespace DisclosureRecord {
  export type PropertyKeys =
    | 'consentObtained'
    | 'createdAt'
    | 'disclosureId'
    | 'disclosureScope'
    | 'disclosureTimestamp'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'taskId'
    | 'updatedAt'
    | 'validationDigest'
    | 'visitorId';

  export interface Links {
    readonly entries: DirectoryEntry.ObjectSet;
    readonly task: $SingleLinkAccessor<DeskRobotTask>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConsentObtained'
     */
    readonly consentObtained: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureId'
     */
    readonly disclosureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DisclosureScope'
     */
    readonly disclosureScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureTimestamp'
     */
    readonly disclosureTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VisitorId'
     */
    readonly visitorId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DisclosureRecord, DisclosureRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureRecord.Props = keyof DisclosureRecord.Props,
  > = $Osdk.Instance<DisclosureRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureRecord.Props = keyof DisclosureRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DisclosureRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DisclosureRecord';
  primaryKeyApiName: 'disclosureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DisclosureRecord.ObjectSet;
    props: DisclosureRecord.Props;
    linksType: DisclosureRecord.Links;
    strictProps: DisclosureRecord.StrictProps;
    requiredProps: 'disclosureId';
    apiName: 'DisclosureRecord';
    description: 'An auditable record of information disclosed to a visitor, including what was shared and under what authority.';
    displayName: 'Disclosure Record';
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
      entries: $ObjectMetadata.Link<DirectoryEntry, true>;
      task: $ObjectMetadata.Link<DeskRobotTask, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'disclosureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConsentObtained'
       */
      consentObtained: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureId'
       */
      disclosureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureScope'
       */
      disclosureScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureTimestamp'
       */
      disclosureTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VisitorId'
       */
      visitorId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DisclosureRecord';
    status: 'ACTIVE';
    titleProperty: 'disclosureId';
    type: 'object';
    visibility: undefined;
  };
}

export const DisclosureRecord = {
  type: 'object',
  apiName: 'DisclosureRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'disclosureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DisclosureRecord',
  },
} satisfies DisclosureRecord & { internalDoNotUseMetadata: { rid: string } } as DisclosureRecord;
