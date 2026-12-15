export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4229" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.actorinformationdeskrobotics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4229" as const;
export const ONTOLOGY_DISPLAY_NAME = "actor Information Desk Robot Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent actor-information services practice where an information-desk robot performs visitor check-in, directory lookup, and document handoff under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/actor-information-desk-robotics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VisitorRecord": "visitorId",
  "DirectoryEntry": "entryId",
  "GovernorDecision": "decisionId",
  "DisclosureRecord": "disclosureId",
  "DeskRobotTask": "taskId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "perform-visitor-check-in": {
    "objectType": "VisitorRecord",
    "primaryKey": "visitorId"
  },
  "propose-directory-lookup": {
    "objectType": "DeskRobotTask",
    "primaryKey": "taskId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "log-disclosure-event": {
    "objectType": "DisclosureRecord",
    "primaryKey": "disclosureId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
