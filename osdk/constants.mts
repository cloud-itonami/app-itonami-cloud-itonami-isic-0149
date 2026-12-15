export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0149" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-014-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.otherlivestockfarmoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0149" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other-Livestock Farm Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing ISIC Rev. 4 0149 (raising of other animals) farm operations including facility registration, husbandry batch logging, scheduling, and governance oversight across apiculture, rabb" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/other-livestock-farm-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmFacility": "facilityId",
  "HusbandryBatch": "batchId",
  "OperationSchedule": "scheduleId",
  "GovernanceRecord": "governanceId",
  "AnimalLine": "lineId",
  "CostThreshold": "thresholdId"
} as const;
export const ACTION_BINDINGS = {
  "register-farm-facility": {
    "objectType": "FarmFacility",
    "primaryKey": "facilityId"
  },
  "log-husbandry-batch": {
    "objectType": "HusbandryBatch",
    "primaryKey": "batchId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceRecord",
    "primaryKey": "governanceId"
  },
  "update-animal-line-population": {
    "objectType": "AnimalLine",
    "primaryKey": "lineId"
  },
  "activate-cost-threshold": {
    "objectType": "CostThreshold",
    "primaryKey": "thresholdId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
