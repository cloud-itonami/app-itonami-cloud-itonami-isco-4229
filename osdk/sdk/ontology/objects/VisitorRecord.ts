import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DeskRobotTask } from './DeskRobotTask.js';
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

export namespace VisitorRecord {
  export type PropertyKeys =
    | 'checkInConfidence'
    | 'checkInTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'identityVerified'
    | 'updatedAt'
    | 'validationDigest'
    | 'visitorId'
    | 'visitorName'
    | 'visitPurpose';

  export interface Links {
    readonly tasks: DeskRobotTask.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckInConfidence'
     */
    readonly checkInConfidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckInTimestamp'
     */
    readonly checkInTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IdentityVerified'
     */
    readonly identityVerified: $PropType['boolean'] | undefined;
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
    readonly visitorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VisitorName'
     */
    readonly visitorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VisitPurpose'
     */
    readonly visitPurpose: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VisitorRecord, VisitorRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VisitorRecord.Props = keyof VisitorRecord.Props,
  > = $Osdk.Instance<VisitorRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VisitorRecord.Props = keyof VisitorRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VisitorRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VisitorRecord';
  primaryKeyApiName: 'visitorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VisitorRecord.ObjectSet;
    props: VisitorRecord.Props;
    linksType: VisitorRecord.Links;
    strictProps: VisitorRecord.StrictProps;
    requiredProps: 'visitorId';
    apiName: 'VisitorRecord';
    description: 'A record of a person who has checked in at the information desk, including identity verification and purpose of visit.';
    displayName: 'Visitor Record';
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
      tasks: $ObjectMetadata.Link<DeskRobotTask, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'visitorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckInConfidence'
       */
      checkInConfidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckInTimestamp'
       */
      checkInTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IdentityVerified'
       */
      identityVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      visitorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VisitorName'
       */
      visitorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VisitPurpose'
       */
      visitPurpose: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VisitorRecord';
    status: 'ACTIVE';
    titleProperty: 'visitorId';
    type: 'object';
    visibility: undefined;
  };
}

export const VisitorRecord = {
  type: 'object',
  apiName: 'VisitorRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'visitorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VisitorRecord',
  },
} satisfies VisitorRecord & { internalDoNotUseMetadata: { rid: string } } as VisitorRecord;
