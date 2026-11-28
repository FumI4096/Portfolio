export type LogLevel = 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';

export type ComponentSubsystem =
  | 'APPLICATION_LOGIC'
  | 'DATABASE'
  | 'QUEUE_JOB'
  | 'STORAGE'
  | 'EXTERNAL_API'
  | 'AUTHENTICATION'
  | 'CACHE';

export type LogEnvironment = 'LOCAL' | 'STAGING' | 'PRODUCTION';

export interface SandboxState {
  appCode: string;
  environment: LogEnvironment;
  eventType: string;
  level: LogLevel;
  component: ComponentSubsystem;
  message: string;
  actorId: string;
  actorRole: string;
  includeException: boolean;
  metadata: Record<string, string | number | boolean>;
}

export interface SandboxPreset {
  id: string;
  label: string;
  badge: LogLevel;
  state: SandboxState;
}

export interface ValidationIssue {
  field: string;
  reason: string;
}

export interface ValidationResult {
  valid: boolean;
  bytes: number;
  maxBytes: number;
  issues: ValidationIssue[];
}

export const LOG_LEVELS: LogLevel[] = [
  'DEBUG',
  'INFO',
  'WARNING',
  'ERROR',
  'CRITICAL',
];

export const COMPONENT_SUBSYSTEMS: ComponentSubsystem[] = [
  'APPLICATION_LOGIC',
  'DATABASE',
  'QUEUE_JOB',
  'STORAGE',
  'EXTERNAL_API',
  'AUTHENTICATION',
  'CACHE',
];

export const APP_CODES = ['CFNR_L', 'HR_APP', 'TKS'] as const;

export const MAX_PAYLOAD_BYTES = 900_000;

export const SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: 'fsr-approval',
    label: 'FSR Approval',
    badge: 'INFO',
    state: {
      appCode: 'CFNR_L',
      environment: 'PRODUCTION',
      eventType: 'FSR_WORKLOAD_CERTIFIED',
      level: 'INFO',
      component: 'APPLICATION_LOGIC',
      message: 'Faculty Service Record certified by CFNR review committee.',
      actorId: 'usr_chair_2041',
      actorRole: 'COMMITTEE_CHAIR',
      includeException: false,
      metadata: {
        academic_year: '2026-2027',
        load_credits: 13.0,
        unit: 'CFNR_DEANS_OFFICE',
      },
    },
  },
  {
    id: 'auth-failed',
    label: 'Auth Failure',
    badge: 'WARNING',
    state: {
      appCode: 'HR_APP',
      environment: 'PRODUCTION',
      eventType: 'USER_LOGIN_FAILED',
      level: 'WARNING',
      component: 'AUTHENTICATION',
      message: 'Invalid credentials submitted against UPLB SSO guard.',
      actorId: 'usr_guest_0000',
      actorRole: 'UNAUTHENTICATED',
      includeException: false,
      metadata: {
        guard: 'web',
        attempt_count: 3,
        auto_listener: 'LogAuthenticationEvents',
      },
    },
  },
  {
    id: 'db-exception',
    label: 'DB Exception',
    badge: 'ERROR',
    state: {
      appCode: 'CFNR_L',
      environment: 'LOCAL',
      eventType: 'DATABASE_QUERY_ERROR',
      level: 'ERROR',
      component: 'DATABASE',
      message: 'Unique constraint violation while archiving submission batch.',
      actorId: 'usr_admin_1029',
      actorRole: 'DATA_ADMIN',
      includeException: true,
      metadata: {
        db_connection: 'pgsql',
        sql_state: '23505',
        filament_component: 'SubmissionResource',
      },
    },
  },
];

const UPPER_SNAKE_REGEX = /^[A-Z][A-Z0-9_]*$/;

function escapePhpSingle(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export function getTopicForEnv(env: LogEnvironment): string {
  if (env === 'PRODUCTION') return 'CLS.LIVE.logs';
  if (env === 'STAGING') return 'CLS.STAGING.logs';
  return 'CLS.LOCAL.logs';
}

export function buildPhpSnippet(state: SandboxState): string {
  const levelMethod = state.level.toLowerCase();
  const metaLines = Object.entries(state.metadata)
    .map(([key, val]) => {
      const rendered =
        typeof val === 'string' ? `'${escapePhpSingle(val)}'` : String(val);
      return `        '${escapePhpSingle(key)}' => ${rendered},`;
    })
    .join('\n');

  const lines: string[] = [
    'use Mimon\\KafkaLogger\\Enums\\ComponentSubsystem;',
    'use Mimon\\KafkaLogger\\Facades\\KafkaLogger;',
    '',
    `KafkaLogger::event('${escapePhpSingle(state.eventType)}')`,
    `    ->message('${escapePhpSingle(state.message)}')`,
    `    ->${levelMethod}()`,
    `    ->component(ComponentSubsystem::${state.component})`,
    `    ->appCode('${escapePhpSingle(state.appCode)}')`,
    `    ->environment('${state.environment}')`,
    `    ->actor('${escapePhpSingle(state.actorId)}', '${escapePhpSingle(state.actorRole)}')`,
  ];

  if (state.includeException) {
    lines.push('    ->withException($e)');
  }

  if (metaLines) {
    lines.push('    ->withMetadata([');
    lines.push(metaLines);
    lines.push('    ])');
  }

  lines.push('    ->send();');
  return lines.join('\n');
}

export function buildClsPayload(state: SandboxState, isoTimestamp: string) {
  const hostSlug = state.appCode.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return {
    log_id: '550e8400-e29b-41d4-a716-446655440000',
    environment: state.environment,
    application: {
      name: state.appCode,
      component: state.component,
      host_ip: state.environment === 'LOCAL' ? '127.0.0.1' : '10.14.22.8',
      host_name: `${hostSlug}-node-01`,
    },
    event: {
      type: state.eventType,
      level: state.level,
      topic: getTopicForEnv(state.environment),
      message: state.message,
    },
    trace: {
      trace_id: 'tr-98124uplb202',
      span_id: 'sp-0012ab',
    },
    actor: {
      user_id: state.actorId,
      user_role: state.actorRole,
      client_ip: '192.168.1.55',
    },
    timestamps: {
      created_at: isoTimestamp,
      produced_at: isoTimestamp,
    },
    error: state.includeException
      ? {
          code: 'SQLSTATE[23505]',
          stack_trace:
            'PDOException: duplicate key value violates unique constraint in SubmissionService.php:142',
        }
      : {
          code: null,
          stack_trace: null,
        },
    metadata: state.metadata,
  };
}

export function validateClsContract(
  state: SandboxState,
  serializedPayload: string
): ValidationResult {
  const issues: ValidationIssue[] = [];

  if (!state.eventType.trim()) {
    issues.push({
      field: 'event.type',
      reason: 'Event type is required.',
    });
  } else if (!UPPER_SNAKE_REGEX.test(state.eventType)) {
    issues.push({
      field: 'event.type',
      reason: 'Must use UPPER_SNAKE_CASE (e.g. FSR_WORKLOAD_CERTIFIED).',
    });
  }

  if (!state.message.trim()) {
    issues.push({
      field: 'event.message',
      reason: 'Human-readable message cannot be empty.',
    });
  }

  if (!LOG_LEVELS.includes(state.level)) {
    issues.push({
      field: 'event.level',
      reason: 'Unsupported LogLevel enum value.',
    });
  }

  if (!COMPONENT_SUBSYSTEMS.includes(state.component)) {
    issues.push({
      field: 'application.component',
      reason: 'Unsupported ComponentSubsystem enum value.',
    });
  }

  if (!state.actorRole.trim() || !UPPER_SNAKE_REGEX.test(state.actorRole)) {
    issues.push({
      field: 'actor.user_role',
      reason: 'Role must use UPPER_SNAKE_CASE (e.g. COMMITTEE_CHAIR).',
    });
  }

  const bytes = new TextEncoder().encode(serializedPayload).length;
  if (bytes > MAX_PAYLOAD_BYTES) {
    issues.push({
      field: 'payload',
      reason: `Exceeds KAFKA_LOGGER_MAX_PAYLOAD_BYTES (${MAX_PAYLOAD_BYTES} B).`,
    });
  }

  return {
    valid: issues.length === 0,
    bytes,
    maxBytes: MAX_PAYLOAD_BYTES,
    issues,
  };
}
