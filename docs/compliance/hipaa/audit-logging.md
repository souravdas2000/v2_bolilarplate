# HIPAA Audit Logging Requirements

## What Must Be Logged

| Action              | Log Level | Required Fields                          |
|---------------------|-----------|------------------------------------------|
| View PHI record     | INFO      | userId, patientId, recordId, timestamp, ip |
| Create PHI record   | INFO      | userId, patientId, action, timestamp     |
| Update PHI record   | INFO      | userId, patientId, fields changed, timestamp |
| Delete PHI record   | WARN      | userId, patientId, reason, timestamp     |
| Failed access attempt | WARN    | userId, resource, reason, timestamp, ip  |
| Export PHI data     | INFO      | userId, patientId, destination, timestamp|
| Admin access        | INFO      | adminId, patientId, reason, timestamp    |

## Implementation
Use AuditLogService for all PHI access logging.
Never use standard logger for PHI events.

## Audit Log Retention
Minimum 6 years per HIPAA requirement.
Logs are immutable — no update or delete operations.

## Claude Instructions
Every service method that reads or writes PHI must include:
await this.auditLog.record({ action, userId, resourceId, resourceType });
