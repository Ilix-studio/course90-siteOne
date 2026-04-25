import { useEffect, useMemo, useRef, useState } from "react";

export const SimulationDoodle: React.FC = () => {
  const [velocity, setVelocity] = useState(20);
  const [angle, setAngle] = useState(45);
  const [gravity, setGravity] = useState(9.8);
  const [ballProgress, setBallProgress] = useState(0);
  const animationRef = useRef<number | null>(null);

  const START_X = 25;
  const START_Y = 178;
  const MAX_SVG_X = 310; // right edge of usable area
  const MAX_SVG_HEIGHT = 165; // vertical space above ground (START_Y - ~13)
  const STEPS = 60;

  const physicsData = useMemo(() => {
    const theta = (angle * Math.PI) / 180;
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);

    const timeOfFlight = (2 * velocity * sinTheta) / gravity;
    const range = velocity * cosTheta * timeOfFlight;
    const maxHeight =
      (velocity * velocity * sinTheta * sinTheta) / (2 * gravity);

    return { theta, sinTheta, cosTheta, timeOfFlight, range, maxHeight };
  }, [velocity, angle, gravity]);

  const trajectory = useMemo(() => {
    const { cosTheta, sinTheta, timeOfFlight, range, maxHeight } = physicsData;

    // Dynamic scale: fit trajectory within SVG bounds
    const availableWidth = MAX_SVG_X - START_X;
    const scaleX = range > 0 ? availableWidth / range : 1;
    const scaleY = maxHeight > 0 ? MAX_SVG_HEIGHT / maxHeight : 1;
    const scale = Math.min(scaleX, scaleY);

    const points: { x: number; y: number }[] = [];
    const dt = timeOfFlight / STEPS;

    for (let i = 0; i <= STEPS; i++) {
      const t = i * dt;
      const x = velocity * cosTheta * t;
      const y = velocity * sinTheta * t - 0.5 * gravity * t * t;

      points.push({
        x: Math.round((START_X + x * scale) * 100) / 100,
        y: Math.round((START_Y - Math.max(y, 0) * scale) * 100) / 100,
      });
    }

    if (points.length > 0) {
      points[points.length - 1].y = START_Y;
    }

    return points;
  }, [velocity, angle, gravity, physicsData]);

  const trajectoryPath =
    trajectory.length > 0
      ? `M ${trajectory[0].x} ${trajectory[0].y} ` +
        trajectory
          .slice(1)
          .map((p) => `L ${p.x} ${p.y}`)
          .join(" ")
      : "";

  const trajectoryRef = useRef(trajectory);
  trajectoryRef.current = trajectory;

  useEffect(() => {
    let progress = 0;
    const animate = () => {
      progress += 0.005;
      if (progress >= 1) progress = 0;
      setBallProgress(progress);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const ballPos = useMemo(() => {
    if (trajectory.length === 0) return { x: START_X, y: START_Y };
    const index = Math.min(
      Math.floor(ballProgress * (trajectory.length - 1)),
      trajectory.length - 1,
    );
    return trajectory[index];
  }, [ballProgress, trajectory]);

  const theta = (angle * Math.PI) / 180;
  const arrowLength = 35;
  const arrowEndX = START_X + arrowLength * Math.cos(theta);
  const arrowEndY = START_Y - arrowLength * Math.sin(theta);
  const angleRadius = 20;
  const angleEndX = START_X + angleRadius * Math.cos(theta);
  const angleEndY = START_Y - angleRadius * Math.sin(theta);

  const round2 = (n: number) => Math.round(n * 100) / 100;

  return (
    <div className='relative w-full rounded-xl overflow-hidden bg-[#3B4953]/90 border-2 border-[#5A7863] p-3 sm:p-4'>
      <div className='absolute inset-0 pointer-events-none' aria-hidden='true'>
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className='absolute w-full border-b border-[#5A7863]/10'
            style={{ top: `${(i + 1) * 7.5}%` }}
          />
        ))}
        <div className='absolute left-8 sm:left-12 top-0 bottom-0 border-l border-red-400/15' />
      </div>

      <div className='relative flex items-center gap-2 mb-3 pb-2 border-b border-dashed border-[#5A7863]/40'>
        <span className='doodle-badge text-[#EBF4DD]/80 text-sm sm:text-base ml-1'>
          Projectile Motion ~ Interactive
        </span>
      </div>

      <div className='relative h-40 sm:h-52 md:h-56 w-full'>
        <svg
          className='w-full h-full'
          viewBox='0 0 320 200'
          xmlns='http://www.w3.org/2000/svg'
          preserveAspectRatio='xMidYMid meet'
        >
          <defs>
            <pattern
              id='doodle-grid'
              width='20'
              height='20'
              patternUnits='userSpaceOnUse'
            >
              <path
                d='M 20 0 L 0 0 0 20'
                fill='none'
                stroke='#90AB8B'
                strokeWidth='0.3'
                opacity='0.25'
              />
            </pattern>
          </defs>
          <rect width='320' height='200' fill='url(#doodle-grid)' />

          <path
            d='M 18 185 L 18 15'
            fill='none'
            stroke='#EBF4DD'
            strokeWidth='1.5'
            strokeLinecap='round'
          />
          <path
            d='M 15 182 L 310 182'
            fill='none'
            stroke='#EBF4DD'
            strokeWidth='1.5'
            strokeLinecap='round'
          />
          <polygon points='18,12 15,20 21,20' fill='#EBF4DD' />
          <polygon points='313,182 305,179 305,185' fill='#EBF4DD' />

          <path
            d={trajectoryPath}
            fill='none'
            stroke='#90AB8B'
            strokeWidth='2'
            strokeDasharray='6 4'
            strokeLinecap='round'
          />

          <circle
            cx={ballPos.x}
            cy={ballPos.y}
            r='7'
            fill='#90AB8B'
            opacity='0.3'
          />
          <circle cx={ballPos.x} cy={ballPos.y} r='5' fill='#90AB8B' />

          <line
            x1={START_X}
            y1={START_Y}
            x2={arrowEndX}
            y2={arrowEndY}
            stroke='#fbbf24'
            strokeWidth='1.5'
            strokeDasharray='3 2'
          />
          <polygon
            points={`${arrowEndX + 2},${arrowEndY - 4} ${arrowEndX - 2},${arrowEndY} ${arrowEndX + 2},${arrowEndY + 4}`}
            fill='#fbbf24'
            opacity='0.8'
          />

          <text
            x='30'
            y='134'
            fill='#fbbf24'
            fontSize='10'
            fontFamily="'Caveat', cursive"
            opacity='0.9'
          >
            v₀
          </text>
          <text
            x={ballPos.x - 15}
            y={ballPos.y - 10}
            fill='#EBF4DD'
            fontSize='9'
            fontFamily="'Caveat', cursive"
            textAnchor='middle'
            opacity='0.7'
          >
            ball
          </text>

          <path
            d={`M 45 ${START_Y} A ${angleRadius} ${angleRadius} 0 0 0 ${angleEndX} ${angleEndY}`}
            fill='none'
            stroke='#fbbf24'
            strokeWidth='1'
            opacity='0.6'
          />
          <text
            x='50'
            y='172'
            fill='#fbbf24'
            fontSize='9'
            fontFamily="'Caveat', cursive"
            opacity='0.7'
          >
            {angle}°
          </text>

          <line
            x1='280'
            y1='30'
            x2='280'
            y2='70'
            stroke='#f87171'
            strokeWidth='1.5'
            strokeDasharray='3 2'
          />
          <polygon points='280,74 277,66 283,66' fill='#f87171' opacity='0.7' />
          <text
            x='286'
            y='55'
            fill='#f87171'
            fontSize='10'
            fontFamily="'Caveat', cursive"
            opacity='0.7'
          >
            g
          </text>

          {trajectory.length > 0 && (
            <>
              <line
                x1={START_X}
                y1='192'
                x2={trajectory[trajectory.length - 1].x}
                y2='192'
                stroke='#90AB8B'
                strokeWidth='1'
                strokeDasharray='2 3'
                opacity='0.4'
              />
              <text
                x={(START_X + trajectory[trajectory.length - 1].x) / 2}
                y='199'
                fill='#EBF4DD'
                fontSize='9'
                fontFamily="'Caveat', cursive"
                textAnchor='middle'
                opacity='0.5'
              >
                range
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Computed values */}
      <div className='mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm'>
        <span className='text-[#90AB8B]/80'>
          Range:{" "}
          <span className='text-[#EBF4DD]'>{round2(physicsData.range)} m</span>
        </span>
        <span className='text-[#90AB8B]/80'>
          Max Height:{" "}
          <span className='text-[#EBF4DD]'>
            {round2(physicsData.maxHeight)} m
          </span>
        </span>
        <span className='text-[#90AB8B]/80'>
          Flight Time:{" "}
          <span className='text-[#EBF4DD]'>
            {round2(physicsData.timeOfFlight)} s
          </span>
        </span>
      </div>

      <div className='mt-3 space-y-2'>
        {[
          {
            label: "Velocity",
            value: velocity,
            min: 5,
            max: 50,
            unit: "m/s",
            color: "#fbbf24",
            onChange: (v: number) => setVelocity(v),
          },
          {
            label: "Angle",
            value: angle,
            min: 0,
            max: 65,
            unit: "\u00B0",
            color: "#90AB8B",
            onChange: (v: number) => setAngle(v),
          },
          {
            label: "Gravity",
            value: gravity,
            min: 1,
            max: 20,
            unit: "m/s\u00B2",
            color: "#f87171",
            onChange: (v: number) => setGravity(v),
          },
        ].map((param) => {
          const pct =
            ((param.value - param.min) / (param.max - param.min)) * 100;
          return (
            <div key={param.label} className='flex items-center gap-2'>
              <span className='doodle-badge text-[#EBF4DD]/70 text-xs sm:text-sm w-16 sm:w-20 shrink-0'>
                {param.label}
              </span>
              <input
                type='range'
                min={param.min}
                max={param.max}
                value={param.value}
                onChange={(e) => param.onChange(Number(e.target.value))}
                className='flex-1 h-2 rounded-full appearance-none cursor-pointer'
                style={{
                  background: `linear-gradient(to right, ${param.color} ${pct}%, rgba(59, 73, 83, 0.6) ${pct}%)`,
                  border: "1px solid rgba(90, 120, 99, 0.3)",
                }}
              />
              <span
                className='doodle-badge text-xs sm:text-sm w-16 text-right'
                style={{ color: param.color }}
              >
                {param.value}
                {param.unit}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
