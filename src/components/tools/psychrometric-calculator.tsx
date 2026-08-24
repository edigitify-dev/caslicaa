"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Droplets, Gauge, Scale, Snowflake, Thermometer, Wind } from "lucide-react";

import { calculatePsychrometrics } from "@/lib/psychrometrics";

const DRY_BULB_MIN = 0;
const DRY_BULB_MAX = 50;
const RH_MIN = 1;
const RH_MAX = 100;

export function PsychrometricCalculator() {
  const [dryBulbC, setDryBulbC] = useState(25);
  const [rh, setRh] = useState(50);

  const { dewPointC, humidityRatioGPerKg, absoluteHumidityGPerM3 } = useMemo(
    () => calculatePsychrometrics(dryBulbC, rh),
    [dryBulbC, rh],
  );

  const dryBulbProgress = ((dryBulbC - DRY_BULB_MIN) / (DRY_BULB_MAX - DRY_BULB_MIN)) * 100;
  const rhProgress = ((rh - RH_MIN) / (RH_MAX - RH_MIN)) * 100;

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-primary-dark shadow-2xl shadow-primary-dark/30">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary-light/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />

      <div className="relative grid grid-cols-1 lg:grid-cols-2">
        {/* Inputs */}
        <div className="flex flex-col gap-10 border-b border-white/10 p-7 lg:border-b-0 lg:border-r lg:p-10">
          <span className="text-xs font-bold uppercase tracking-widest text-white">
            Inputs
          </span>

          <SliderField
            icon={Thermometer}
            label="Dry-Bulb Temperature"
            value={dryBulbC}
            display={`${dryBulbC.toFixed(1)}°C`}
            min={DRY_BULB_MIN}
            max={DRY_BULB_MAX}
            step={0.5}
            progress={dryBulbProgress}
            unit="°C"
            onChange={setDryBulbC}
          />

          <SliderField
            icon={Droplets}
            label="Relative Humidity"
            value={rh}
            display={`${rh.toFixed(0)}%`}
            min={RH_MIN}
            max={RH_MAX}
            step={1}
            progress={rhProgress}
            unit="%"
            onChange={setRh}
          />
        </div>

        {/* Outputs */}
        <div className="flex flex-col gap-2 p-7 lg:p-10">
          <span className="text-xs font-bold uppercase tracking-widest text-white">
            Result
          </span>

          <div className="mt-2 flex flex-col">
            <ReadoutRow icon={Snowflake} label="Dew Point" value={dewPointC.toFixed(1)} unit="°C" />
            <ReadoutRow
              icon={Wind}
              label="Absolute Humidity"
              value={absoluteHumidityGPerM3.toFixed(1)}
              unit="g/m³"
            />
            <ReadoutRow
              icon={Scale}
              label="Moisture Content"
              value={humidityRatioGPerKg.toFixed(1)}
              unit="g/kg"
              last
            />
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <Gauge className="mt-0.5 h-4 w-4 shrink-0 text-primary-light" strokeWidth={2} />
            <p className="text-sm leading-relaxed text-white/90">
              At <span className="font-semibold text-white">{dryBulbC.toFixed(1)}°C</span> and{" "}
              <span className="font-semibold text-white">{rh.toFixed(0)}% RH</span>, air holds{" "}
              <span className="font-semibold text-white">
                {humidityRatioGPerKg.toFixed(1)} g/kg
              </span>{" "}
              of moisture and will begin condensing on any surface at or below{" "}
              <span className="font-semibold text-white">{dewPointC.toFixed(1)}°C</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SliderField({
  icon: Icon,
  label,
  value,
  display,
  min,
  max,
  step,
  progress,
  unit,
  onChange,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  progress: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
          <Icon className="h-4 w-4 text-primary-light" strokeWidth={2} />
          {label}
        </div>
        <span className="font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
          {display}
        </span>
      </div>

      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="premium-slider mt-5"
        style={{ "--slider-progress": `${progress}%` } as CSSProperties}
      />

      <div className="mt-2 flex justify-between text-[11px] font-medium text-white/70">
        <span>
          {min}
          {unit}
        </span>
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}

function ReadoutRow({
  icon: Icon,
  label,
  value,
  unit,
  last,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  value: string;
  unit: string;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 py-4 ${last ? "" : "border-b border-white/10"}`}
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
        <Icon className="h-4 w-4 text-primary-light" strokeWidth={2} />
        {label}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span
          className="font-mono text-2xl font-bold tabular-nums text-primary-light sm:text-3xl"
          style={{ textShadow: "0 0 24px rgba(50, 182, 153, 0.5)" }}
        >
          {value}
        </span>
        <span className="text-sm font-semibold text-white/70">{unit}</span>
      </div>
    </div>
  );
}
