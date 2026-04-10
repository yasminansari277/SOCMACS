import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";

// Custom hook for counting animation
function useCountUp(end, duration = 2000, start = 0) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      setCount(Math.floor(progress * (end - start) + start));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, start]);

  return count;
}

function StatCard({ stat, shouldAnimate }) {
  const count = useCountUp(shouldAnimate ? stat.value : 0, 2500, 0);

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-400">
        {shouldAnimate ? count : 0}
        {stat.suffix}
      </h2>
      <p className="mt-2 text-gray-300">{stat.title}</p>
    </div>
  );
}

export default function CounterSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const stats = [
    {
      title: "Active Students",
      value: 5000,
      suffix: "+",
    },
    {
      title: "Campus Facilities",
      value: 50,
      suffix: "+",
    },
    {
      title: "Industry Partners",
      value: 200,
      suffix: "+",
    },
    {
      title: "Placement Rate",
      value: 98,
      suffix: "%",
    },
  ];

  return (
    <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20 relative z-10 border-t border-gray-700" style={{ minHeight: '450px' }}>
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">SOCMACS by Numbers</h2>
        <p className="text-gray-400 text-lg">Building excellence since 1998</p>
      </div>
      <div
        ref={ref}
        className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
      >
        {stats.map((stat) => (
          <StatCard key={stat.title} stat={stat} shouldAnimate={inView} />
        ))}
      </div>
    </section>
  );
}
