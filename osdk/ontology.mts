import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4229 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVisitorRecord = defineObject({
  apiName: "VisitorRecord",
  displayName: "Visitor Record",
  pluralDisplayName: "Visitor Records",
  description: "A record of a person who has checked in at the information desk, including identity verification and purpose of visit.",
  primaryKeyPropertyApiName: "visitorId",
  titlePropertyApiName: "visitorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    visitorId: str(),
    visitorName: str(),
    checkInTimestamp: ts(),
    visitPurpose: str(),
    identityVerified: bool(),
    checkInConfidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDirectoryEntry = defineObject({
  apiName: "DirectoryEntry",
  displayName: "Directory Entry",
  pluralDisplayName: "Directory Entrys",
  description: "An entry in the information directory mapping persons or services to contact details and availability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    displayName: str(),
    contactChannel: str(),
    availabilityStatus: str(),
    lastUpdated: ts(),
    sensitivityLevel: int(),
    disclosureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record from the actor Information Governor gating a proposed action by the desk robot actor.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    actionProposalId: str(),
    decisionOutcome: str(),
    governorTimestamp: ts(),
    humanOversightRequired: bool(),
    governanceRationale: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureRecord = defineObject({
  apiName: "DisclosureRecord",
  displayName: "Disclosure Record",
  pluralDisplayName: "Disclosure Records",
  description: "An auditable record of information disclosed to a visitor, including what was shared and under what authority.",
  primaryKeyPropertyApiName: "disclosureId",
  titlePropertyApiName: "disclosureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disclosureId: str(),
    visitorId: str(),
    entryId: str(),
    disclosureTimestamp: ts(),
    disclosureScope: str(),
    consentObtained: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeskRobotTask = defineObject({
  apiName: "DeskRobotTask",
  displayName: "Desk Robot Task",
  pluralDisplayName: "Desk Robot Tasks",
  description: "A task assigned to the information-desk robot, tracking execution state and physical interaction details.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    executionDurationSeconds: int(),
    visitorId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the practice's audit ledger recording state transitions and governance events.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVisitorCheckedInForTask = defineLink({
  apiName: "visitorCheckedInForTask",
  one: {
    object: objVisitorRecord,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeskRobotTask,
    metadata: {
      apiName: "visitors",
      displayName: "visitors",
      pluralDisplayName: "visitors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "visitorId",
});

export const linkTaskProducedDisclosure = defineLink({
  apiName: "taskProducedDisclosure",
  one: {
    object: objDeskRobotTask,
    metadata: {
      apiName: "disclosures",
      displayName: "disclosures",
      pluralDisplayName: "disclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "task",
      displayName: "task",
      pluralDisplayName: "task",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkDisclosureReferencedEntry = defineLink({
  apiName: "disclosureReferencedEntry",
  one: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDirectoryEntry,
    metadata: {
      apiName: "disclosures",
      displayName: "disclosures",
      pluralDisplayName: "disclosures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "disclosureId",
});

export const linkGovernorDecisionGatedAction = defineLink({
  apiName: "governorDecisionGatedAction",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "gatedTasks",
      displayName: "gatedTasks",
      pluralDisplayName: "gatedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeskRobotTask,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkAuditLedgerCapturedEvent = defineLink({
  apiName: "auditLedgerCapturedEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionPerformVisitorCheckIn = defineCreateObjectAction({
  objectType: objVisitorRecord,
  apiName: "perform-visitor-check-in",
  displayName: "Perform Visitor Check-In",
  description: "Creates a new visitor record when the desk robot completes identity verification and logs the check-in.",
  status: "active",
  parameterConfiguration: {
    visitorId: reqStr(),
    visitorName: reqStr(),
    checkInTimestamp: reqTs(),
    visitPurpose: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeDirectoryLookup = defineCreateObjectAction({
  objectType: objDeskRobotTask,
  apiName: "propose-directory-lookup",
  displayName: "Propose Directory Lookup",
  description: "Submits a directory lookup task proposed by the robot actor, pending governor approval before execution.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Records the actor Information Governor's decision on a gated action proposal.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    actionProposalId: reqStr(),
    decisionOutcome: reqStr(),
    governorTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogDisclosureEvent = defineCreateObjectAction({
  objectType: objDisclosureRecord,
  apiName: "log-disclosure-event",
  displayName: "Log Disclosure Event",
  description: "Appends an auditable disclosure record when information is shared with a visitor.",
  status: "active",
  parameterConfiguration: {
    disclosureId: reqStr(),
    visitorId: reqStr(),
    entryId: reqStr(),
    disclosureTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable and computes its integrity hash.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
