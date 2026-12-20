"use client";

import { useState } from "react";
import { Calculator, Clock, Layers, ShieldCheck } from "lucide-react";
import { GlowButton } from "./GlowButton";

export function WorkflowEstimator() {
  const [tasksPerDay, setTasksPerDay] = useState(25);
  const [minutesPerTask, setMinutesPerTask] = useState(6);
  const [teamSize, setTeamSize] = useState(2);

  const dailyMinutes = tasksPerDay * minutesPerTask * teamSize;
  const weeklyHours = Math.round((dailyMinutes * 5) / 60);
  const monthlyHours = Math.round((dailyMinutes * 22) / 60);

  // Conservative breakdown: deterministic routing + AI extraction vs human review
  const automatedShare = 72;
  const reviewShare = 28;
  const estimatedHoursFreedMonthly = Math.round(
    (monthlyHours * automatedShare) / 100
  );

  return (
    <div className="rounded-2xl border border-border bg-paper p-6 sm:p-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue">
              <Calculator className="h-3.5 w-3.5" />
              Workflow Estimator
            </span>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Estimate manual workload in your current process
            </h3>
            <p className="mt-2 text-sm text-muted">
              Adjust the sliders to see how repetitive intake, data entry, or
              reconciliation adds up across a month.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-ink">Repetitive tasks / day (per person)</span>
                <span className="text-blue tabular-nums">{tasksPerDay} tasks</span>
              </div>
              <input
                type="range"
                min={5}
                max={120}
                step={5}
                value={tasksPerDay}
                onChange={(e) => setTasksPerDay(Number(e.target.value))}
                className="mt-2 w-full accent-blue"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-ink">Average time per task</span>
                <span className="text-blue tabular-nums">{minutesPerTask} min</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={minutesPerTask}
                onChange={(e) => setMinutesPerTask(Number(e.target.value))}
                className="mt-2 w-full accent-blue"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-ink">Team members handling this workflow</span>
                <span className="text-blue tabular-nums">
                  {teamSize} {teamSize === 1 ? "person" : "people"}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                step={1}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="mt-2 w-full accent-blue"
              />
            </div>
          </div>
        </div>

        {/* Visual Breakdown */}
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-paper p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <Clock className="h-3.5 w-3.5 text-blue" />
                Current Manual Effort
              </div>
              <p className="mt-2 text-3xl font-bold text-ink tabular-nums">
                {monthlyHours} hrs
                <span className="text-xs font-normal text-muted"> / mo</span>
              </p>
              <p className="mt-1 text-xs text-muted">
                ~{weeklyHours} hrs/week across {teamSize}{" "}
                {teamSize === 1 ? "operator" : "operators"}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-paper p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <Layers className="h-3.5 w-3.5 text-emerald-600" />
                Illustrative Capacity Freed
              </div>
              <p className="mt-2 text-3xl font-bold text-blue tabular-nums">
                ~{estimatedHoursFreedMonthly} hrs
                <span className="text-xs font-normal text-muted"> / mo</span>
              </p>
              <p className="mt-1 text-xs text-muted">
                With {reviewShare}% kept for human review
              </p>
            </div>
          </div>

          {/* Visual Split Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-xs font-medium text-ink">
              <span>Automated Extraction & Routing ({automatedShare}%)</span>
              <span>Human-in-the-Loop Review ({reviewShare}%)</span>
            </div>
            <div className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-paper">
              <div
                className="bg-blue transition-all duration-300"
                style={{ width: `${automatedShare}%` }}
              />
              <div
                className="bg-yellow transition-all duration-300"
                style={{ width: `${reviewShare}%` }}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue" />
              <span>
                Directional estimate only—actual impact depends on input quality
                and required approval gates.
              </span>
            </p>
            <GlowButton href="/contact" size="sm" className="shrink-0">
              Assess This Workflow
            </GlowButton>
          </div>
        </div>
      </div>
    </div>
  );
}
