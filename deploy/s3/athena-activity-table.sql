-- Query activity logs in S3 with Amazon Athena (optional).
-- Replace <ACTIVITY_BUCKET>. Partitions are discovered automatically (projection).
CREATE EXTERNAL TABLE IF NOT EXISTS activity_logs (
  `time`         string,
  level          string,
  logtype        string,
  service        string,
  version        string,
  host           string,
  message        string,
  activityid     string,
  occurredat     string,
  action         string,
  outcome        string,
  actor          struct<type:string, id:string, role:string>,
  resource       struct<type:string, id:string>,
  reason         string,
  metadata       string,
  correlationid  string,
  ip             string,
  useragent      string
)
PARTITIONED BY (env string, year string, month string, day string)
ROW FORMAT SERDE 'org.openx.data.jsonserde.JsonSerDe'
LOCATION 's3://<ACTIVITY_BUCKET>/activity/'
TBLPROPERTIES (
  'projection.enabled'      = 'true',
  'projection.env.type'     = 'enum',
  'projection.env.values'   = 'development,staging,production',
  'projection.year.type'    = 'integer', 'projection.year.range'  = '2024,2040',
  'projection.month.type'   = 'integer', 'projection.month.range' = '1,12', 'projection.month.digits' = '2',
  'projection.day.type'     = 'integer', 'projection.day.range'   = '1,31', 'projection.day.digits'   = '2',
  'storage.location.template' = 's3://<ACTIVITY_BUCKET>/activity/env=${env}/year=${year}/month=${month}/day=${day}/'
);

-- Example: who deleted users this month?
-- SELECT occurredat, actor.id, resource.id, ip FROM activity_logs
-- WHERE env='production' AND year='2026' AND month='12' AND action='user.deleted';
