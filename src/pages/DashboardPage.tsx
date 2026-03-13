import { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";

import calendarIcon from "../assets/calendar.svg";
import profileIcon from "../assets/profile.svg";

type DashboardPageProps = {
  displayName: string;
  userEmail: string;
  totalBalance: string;
  income: string;
  expense: string;
  savings: string;
};

export function DashboardPage({
  displayName,
  userEmail,
  totalBalance,
  income,
  expense,
  savings,
}: DashboardPageProps) {
  const pieRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const barChartRef = useRef<echarts.ECharts | null>(null);
  const savingRef = useRef<HTMLDivElement | null>(null);
  const savingChartRef = useRef<echarts.ECharts | null>(null);

  const budgetItems = [
    { label: "Cafe & Restaurants", color: "#6fd372", value: 28 },
    { label: "Entertainment", color: "#a8e58f", value: 18 },
    { label: "Investments", color: "#4fb48a", value: 12 },
    { label: "Food & Groceries", color: "#9bdc7e", value: 16 },
    { label: "Health & Beauty", color: "#2f8e6f", value: 10 },
    { label: "Traveling", color: "#7fcf8a", value: 8 },
    { label: "Other", color: "#dfead5", value: 8 },
  ];

  const savingGoals = [
    { label: "Macbook Pro", percent: 25, amount: "$1,560" },
    { label: "New car", percent: 45, amount: "$60,000" },
    { label: "New house", percent: 35, amount: "$150,000" },
  ];

  const [legendSelected, setLegendSelected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(budgetItems.map((item) => [item.label, true])),
  );

  useEffect(() => {
    if (!pieRef.current) {
      return;
    }

    const chart = echarts.init(pieRef.current);
    chartRef.current = chart;
    chart.setOption({
      tooltip: {
        show: true,
        trigger: "item",
        backgroundColor: "#ffffff",
        borderColor: "#cbe7b2",
        borderWidth: 1,
        textStyle: {
          color: "#2c2f31",
          fontSize: 12,
          fontFamily: "Lexend Deca",
        },
        padding: [8, 12],
        formatter: (params: { name: string; value: number; color: string }) =>
          `<div style="font-size:11px;color:#7c8a7a;margin-bottom:4px;">Access From</div>` +
          `<div style="display:flex;align-items:center;gap:6px;">` +
          `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${params.color};"></span>` +
          `<span style="flex:1;">${params.name}</span>` +
          `<strong style="margin-left:10px;">${params.value}</strong>` +
          `</div>`,
      },
      legend: {
        show: false,
        selected: legendSelected,
      },
      series: [
        {
          type: "pie",
          radius: ["40%", "88%"],
          center: ["50%", "50%"],
          padAngle: 4,
          itemStyle: {
            borderRadius: 10,
          },
          emphasis: {
            focus: "self",
          },
          label: { show: false },
          labelLine: { show: false },
          data: budgetItems.map((item) => ({
            value: item.value,
            name: item.label,
            itemStyle: { color: item.color },
          })),
        },
      ],
    });

    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chartRef.current = null;
      chart.dispose();
    };
  }, []);

  useEffect(() => {
    if (!chartRef.current) {
      return;
    }
    chartRef.current.setOption({
      legend: { selected: legendSelected },
    });
  }, [legendSelected]);

  useEffect(() => {
    if (!barRef.current) {
      return;
    }

    const chart = echarts.init(barRef.current);
    barChartRef.current = chart;

    const barSeries = [
      {
        name: "Income",
        type: "bar",
        stack: "income",
        barWidth: 12,
        itemStyle: { color: "#5fd067" },
        data: [120, 200, 150, 80, 70, 110, 130],
      },
      {
        name: "Income",
        type: "bar",
        stack: "income",
        barWidth: 12,
        itemStyle: { color: "#7fe07a" },
        data: [10, 46, 64, "-", 0, "-", 0],
      },
      {
        name: "Expense",
        type: "bar",
        stack: "expense",
        barWidth: 12,
        itemStyle: { color: "#a8e58f" },
        data: [30, "-", 0, 20, 10, "-", 0],
      },
      {
        name: "Expense",
        type: "bar",
        stack: "expense",
        barWidth: 12,
        itemStyle: { color: "#c7f0ad" },
        data: [10, 20, 150, 0, "-", 50, 10],
      },
    ];

    const stackInfo: { [key: string]: { stackStart: number[]; stackEnd: number[] } } = {};
    for (let i = 0; i < barSeries[0].data.length; ++i) {
      for (let j = 0; j < barSeries.length; ++j) {
        const stackName = barSeries[j].stack as string | undefined;
        if (!stackName) {
          continue;
        }
        if (!stackInfo[stackName]) {
          stackInfo[stackName] = {
            stackStart: [],
            stackEnd: [],
          };
        }
        const info = stackInfo[stackName];
        const data = barSeries[j].data[i];
        if (data && data !== "-") {
          if (info.stackStart[i] == null) {
            info.stackStart[i] = j;
          }
          info.stackEnd[i] = j;
        }
      }
    }

    for (let i = 0; i < barSeries.length; ++i) {
      const data = barSeries[i].data as number[] | { value: number; itemStyle: object }[];
      const info = stackInfo[barSeries[i].stack as string];
      for (let j = 0; j < barSeries[i].data.length; ++j) {
        const isEnd = info.stackEnd[j] === i;
        const topBorder = isEnd ? 20 : 0;
        const bottomBorder = 0;
        data[j] = {
          value: data[j] as number,
          itemStyle: {
            borderRadius: [topBorder, topBorder, bottomBorder, bottomBorder],
          },
        };
      }
    }

    chart.setOption({
      grid: { left: 6, right: 6, top: 20, bottom: 20, containLabel: true },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "#ffffff",
        borderColor: "#cbe7b2",
        borderWidth: 1,
        textStyle: { color: "#2c2f31", fontSize: 12, fontFamily: "Lexend Deca" },
        padding: [8, 12],
      },
      xAxis: {
        type: "category",
        data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#7c8a7a", fontSize: 10 },
      },
      yAxis: {
        type: "value",
        splitLine: { lineStyle: { color: "#eef5e6" } },
        axisLabel: { color: "#7c8a7a", fontSize: 10 },
        axisLine: { show: false },
        axisTick: { show: false },
      },
      series: barSeries as any,
    });

    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      barChartRef.current = null;
      chart.dispose();
    };
  }, []);

  useEffect(() => {
    if (!savingRef.current) {
      return;
    }

    const chart = echarts.init(savingRef.current);
    savingChartRef.current = chart;

    const goalData = savingGoals.map((goal) => ({
      value: goal.percent,
      amount: goal.amount,
    }));

    chart.setOption({
      grid: { left: 88, right: 8, top: 8, bottom: 0, containLabel: false },
      xAxis: {
        type: "value",
        max: 100,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { show: false },
        splitLine: { show: false },
      },
      yAxis: {
        type: "category",
        data: savingGoals.map((goal) => goal.label),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#2c2f31", fontSize: 11, fontWeight: 600, margin: 12 },
      },
      tooltip: { show: false },
      series: [
        {
          type: "bar",
          barWidth: 14,
          data: goalData,
          showBackground: true,
          backgroundStyle: {
            color: "#eef6e6",
            borderRadius: 999,
          },
          itemStyle: {
            color: "#7fd36a",
            borderRadius: 999,
          },
          label: {
            show: true,
            position: "insideLeft",
            formatter: (params: { value: number }) => `${params.value}%`,
            color: "#5c7a58",
            fontSize: 10,
            fontWeight: 600,
            backgroundColor: "#e7f3d6",
            padding: [2, 6],
            borderRadius: 999,
          },
        },
        {
          type: "bar",
          barWidth: 14,
          data: goalData,
          barGap: "-100%",
          itemStyle: { color: "transparent" },
          label: {
            show: true,
            position: "right",
            formatter: (params: { data: { amount: string } }) => params.data.amount,
            color: "#7c8a7a",
            fontSize: 11,
            fontWeight: 600,
          },
          silent: true,
          emphasis: { disabled: true },
        },
      ],
    });

    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      savingChartRef.current = null;
      chart.dispose();
    };
  }, []);

  const stats = [
    { label: "Total balance", value: totalBalance },
    { label: "Income", value: income },
    { label: "Expense", value: expense },
    { label: "Total Savings", value: savings },
  ];

  return (
    <div className="min-h-screen w-full px-8 py-8">
        <header className="flex items-start justify-between">
          <div>
            <p className="text-2xl font-semibold text-[#1f2d1a]">
              Welcome Back, {displayName}!
            </p>
            <p className="mt-1 text-sm text-[#7c8a7a]">
              Let's organize your finances
            </p>
            <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-[#cbe7b2] px-3 py-2 text-xs font-semibold text-[#2c2f31]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#cbe7b2] bg-white">
                <img src={calendarIcon} alt="" className="h-4 w-4" />
              </span>
              This Month
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-[#cbe7b2] bg-white px-4 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9f6dc]">
              <img src={profileIcon} alt="" className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1f2d1a]">
                {displayName}
              </p>
              <p className="text-xs text-[#7c8a7a]">{userEmail}</p>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-[1.4rem] border border-[#cbe7b2] bg-white px-6 py-5"
            >
              <p className="text-sm font-semibold text-[#2c2f31]">
                {item.label}
              </p>
              <p className="mt-4 text-2xl font-semibold text-[#1f2d1a]">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#cbe7b2] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(80,120,80,0.35)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#2c2f31]">
                  Recent transactions
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-[#cbe7b2] px-3 py-1 text-[11px] font-semibold text-[#2c2f31]"
                  >
                    All accounts
                    <span className="text-xs">▾</span>
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-[#cbe7b2] px-3 py-1 text-[11px] font-semibold text-[#2c2f31]"
                  >
                    See all
                    <span className="text-xs">›</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#e7f1dc] bg-[#f3fbe9]">
                <div className="grid grid-cols-[1.2fr_0.8fr_1.6fr_1.2fr_1.2fr] gap-3 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c8a7a]">
                  <span>Date</span>
                  <span>Amount</span>
                  <span>Payment name</span>
                  <span>Method</span>
                  <span>Category</span>
                </div>

                {[
                  {
                    date: "25 Jul 12:30",
                    amount: "-10",
                    name: "YouTube",
                    method: "VISA **3254",
                    category: "Subscription",
                    dot: "bg-[#ff4b4b]",
                  },
                  {
                    date: "26 Jul 15:00",
                    amount: "-150",
                    name: "Reserved",
                    method: "Mastercard **2154",
                    category: "Shopping",
                    dot: "bg-[#cfd9c4]",
                  },
                  {
                    date: "27 Jul 9:00",
                    amount: "-80",
                    name: "Yoposhko",
                    method: "Mastercard **2154",
                    category: "Cafe & Restaurants",
                    dot: "bg-[#ff7bd5]",
                  },
                ].map((item) => (
                  <div
                    key={`${item.date}-${item.name}`}
                    className="grid grid-cols-[1.2fr_0.8fr_1.6fr_1.2fr_1.2fr] gap-3 border-t border-[#e7f1dc] px-5 py-3 text-xs text-[#2c2f31]"
                  >
                    <span className="text-[#55624f]">{item.date}</span>
                    <span className="font-semibold text-[#2c2f31]">
                      {item.amount}
                    </span>
                    <span className="flex items-center gap-2 font-semibold">
                      <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                      {item.name}
                    </span>
                    <span className="text-[#55624f]">{item.method}</span>
                    <span className="text-[#55624f]">{item.category}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#cbe7b2] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(80,120,80,0.35)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#2c2f31]">Money flow</p>
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#2c2f31]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#5fd067]" />
                    Income
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#a8e58f]" />
                    Expense
                  </span>
                  <button
                    type="button"
                    className="ml-3 inline-flex items-center gap-2 rounded-full border border-[#cbe7b2] px-3 py-1 text-[11px] font-semibold text-[#2c2f31]"
                  >
                    All accounts
                    <span className="text-xs">▾</span>
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-[#cbe7b2] px-3 py-1 text-[11px] font-semibold text-[#2c2f31]"
                  >
                    This year
                    <span className="text-xs">▾</span>
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <div ref={barRef} className="h-44 w-full" />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#cbe7b2] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(80,120,80,0.35)]">
              <div className="flex items-start justify-between">
                <p className="text-sm font-semibold text-[#2c2f31]">Budget</p>
              </div>

              <div className="mt-4 grid sm:grid-cols-[1.4fr_2fr]">
                <div className="space-y-2">
                  {budgetItems.map((item) => {
                    const isActive = legendSelected[item.label];
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() =>
                          setLegendSelected((prev) => ({
                            ...prev,
                            [item.label]: !prev[item.label],
                          }))
                        }
                        className={`flex items-center gap-2 text-left text-[10px] transition ${
                          isActive ? "text-[#2c2f31]" : "text-[#9aa49a] opacity-60"
                        }`}
                        style={{ fontSize: "10px" }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-center">
                  <div className="relative flex h-48 w-48 items-center justify-center rounded-full">
                    <div ref={pieRef} className="h-[196px] w-[196px]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#cbe7b2] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(80,120,80,0.35)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#2c2f31]">Saving goals</p>
                {/* <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#cbe7b2] text-xs text-[#2c2f31]"
                  aria-label="Open saving goals"
                >
                  ↗
                </button> */}
              </div>

              <div className="mt-4">
                <div ref={savingRef} className="h-36 w-full" />
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}
