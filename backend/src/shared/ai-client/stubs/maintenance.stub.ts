/**
 * M3 — Predictive Maintenance Classifier Stub
 * Returns maintenance urgency level with predicted failure type.
 */
export function maintenanceStub(context: Record<string, any>): Record<string, any> {
  const machineId = context.machine_id || context.machineId || 'MCH-0000';

  // Simulate different urgencies based on machine ID suffix
  const idNum = parseInt(machineId.replace(/\D/g, '')) || 0;
  const urgencies = ['OK', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const;
  const urgencyIdx = idNum % urgencies.length;
  const urgency = urgencies[urgencyIdx];

  const failureTypes: Record<string, string> = {
    CRITICAL: 'spindle_bearing_wear',
    HIGH: 'coolant_system_degradation',
    MEDIUM: 'belt_tension_deviation',
    LOW: 'filter_replacement_due',
    OK: 'none',
  };

  const actions: Record<string, string> = {
    CRITICAL: 'emergency_shutdown_and_repair',
    HIGH: 'schedule_maintenance_within_7_days',
    MEDIUM: 'schedule_maintenance_within_30_days',
    LOW: 'monitor_and_schedule_next_quarter',
    OK: 'no_action_required',
  };

  return {
    machine_id: machineId,
    urgency,
    predicted_failure_type: failureTypes[urgency],
    confidence: 0.88,
    recommended_action: actions[urgency],
    auto_trigger: {
      create_work_order: urgency === 'CRITICAL' || urgency === 'HIGH',
      notify_engineer: urgency !== 'OK',
      parts_to_order: urgency === 'CRITICAL'
        ? ['spindle_bearing_6204', 'lubricant_ISO_VG_68']
        : urgency === 'HIGH'
          ? ['coolant_filter_HF-200', 'coolant_fluid_5L']
          : [],
    },
    next_evaluation: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    telemetry_snapshot: {
      vibration_hz: 12.4 + Math.random() * 5,
      temperature_c: 42.1 + Math.random() * 15,
      spindle_load_pct: 65 + Math.random() * 25,
      oil_pressure_bar: 3.2 + Math.random() * 1.5,
      cycle_count: 14250 + Math.floor(Math.random() * 1000),
    },
  };
}
