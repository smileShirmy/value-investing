<script setup lang="ts">
import * as echarts from "echarts";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useData } from "vitepress";
import { data } from "../../service/data";

type StructureKind = "liability" | "asset" | "income";

interface SeriesConfig {
  key: string;
  title: string;
  color: string;
}

const props = withDefaults(
  defineProps<{
    code: keyof typeof data;
    kind: StructureKind;
    caption?: string;
    note?: string;
    /** 是否按占比展示（100% 堆叠） */
    percent?: boolean;
    /** 展示最近多少年 */
    years?: number;
  }>(),
  {
    caption: "",
    note: "",
    percent: false,
    years: 10,
  },
);

const { isDark } = useData();

const SERIES: Record<StructureKind, SeriesConfig[]> = {
  liability: [
    { key: "deposits", title: "客户存款", color: "#5470c6" },
    { key: "interbankDeposits", title: "同业存入及拆入", color: "#91cc75" },
    { key: "bondsPayable", title: "应付债券", color: "#fac858" },
    { key: "centralBankBorrowing", title: "向央行借款", color: "#ee6666" },
    { key: "sellRepo", title: "卖出回购", color: "#73c0de" },
  ],
  asset: [
    { key: "netLoans", title: "贷款净额", color: "#5470c6" },
    { key: "investmentAssets", title: "投资类资产", color: "#91cc75" },
    { key: "interbankAssets", title: "同业往来", color: "#fac858" },
    { key: "cashAndCentralBank", title: "现金及存放央行", color: "#ee6666" },
  ],
  income: [
    { key: "netInterestIncome", title: "净利息收入", color: "#5470c6" },
    { key: "netFeeIncome", title: "手续费净收入", color: "#91cc75" },
    { key: "otherIncome", title: "其他收入", color: "#fac858" },
  ],
};

const DEFAULT_CAPTION: Record<StructureKind, string> = {
  liability: "计息负债结构",
  asset: "生息资产结构",
  income: "营业收入结构",
};

const bankData = data[props.code]?.bankData ?? [];

const rows = bankData
  .filter((v) => !String(v.year).includes("Q"))
  .slice(0, props.years)
  .reverse()
  .map((v) => ({
    ...v,
    interbankAssets:
      v.dueFromBanks + v.lendingToBanks + v.reverseRepo,
  }));

const chartRef = ref<HTMLElement>();
let chart: echarts.ECharts | null = null;

const seriesList = SERIES[props.kind] ?? SERIES.liability;

function getValue(row: Record<string, any>, key: string): number {
  const value = row[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function buildOption(): echarts.EChartsOption {
  const dark = isDark.value;
  const textColor = dark ? "#aaa" : "#333";
  const axisColor = dark ? "#555" : "#333";
  const splitColor = dark ? "#444" : "#e0e0e0";
  const tooltipBg = dark ? "rgba(40,40,40,0.95)" : "rgba(255,255,255,0.95)";
  const tooltipBorder = dark ? "#555" : "#ccc";

  const years = rows.map((r) => r.year);

  const totals = rows.map((r) =>
    seriesList.reduce((sum, s) => sum + getValue(r, s.key), 0),
  );

  const series: echarts.SeriesOption[] = seriesList.map((s) => ({
    name: s.title,
    type: "bar",
    stack: "total",
    barMaxWidth: 42,
    emphasis: { focus: "series" },
    itemStyle: { color: s.color },
    data: rows.map((r, index) => {
      const value = getValue(r, s.key);
      if (!props.percent) return value / 100000000;
      const total = totals[index] ?? 0;
      return total > 0 ? (value / total) * 100 : 0;
    }),
  }));

  return {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      backgroundColor: tooltipBg,
      borderColor: tooltipBorder,
      textStyle: { color: dark ? "#ddd" : "#333" },
      formatter: (params: any) => {
        const list = Array.isArray(params) ? params : [params];
        if (!list.length) return "";
        const index = list[0].dataIndex as number;
        const total = totals[index] ?? 0;
        const lines = list.map((p: any) => {
          const value = p.value as number;
          const share =
            total > 0 && !props.percent ? `（${((value / total) * 100).toFixed(1)}%）` : "";
          const num = props.percent
            ? `${value.toFixed(2)}%`
            : `${value.toFixed(2)} 亿`;
          return `<div style="display:flex;justify-content:space-between;gap:12px;">
            <span>${p.marker}${p.seriesName}</span>
            <span style="font-weight:600">${num}${share}</span>
          </div>`;
        });
        const totalLine = props.percent
          ? ""
          : `<div style="margin-top:4px;padding-top:4px;border-top:1px solid ${tooltipBorder};display:flex;justify-content:space-between;gap:12px;">
              <span>合计</span><span style="font-weight:600">${(total / 100000000).toFixed(2)} 亿</span>
            </div>`;
        return `<div style="font-weight:bold;margin-bottom:4px;">${years[index]}</div>${lines.join("")}${totalLine}`;
      },
    },
    legend: {
      top: 0,
      textStyle: { color: textColor },
      itemWidth: 12,
      itemHeight: 8,
    },
    grid: {
      left: "3%",
      right: "4%",
      top: 48,
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: years,
      axisLine: { lineStyle: { color: axisColor } },
      axisTick: { alignWithLabel: true },
      axisLabel: {
        color: textColor,
        interval: 0,
        rotate: years.length > 9 ? 30 : 0,
      },
    },
    yAxis: {
      type: "value",
      ...(props.percent ? { max: 100 } : {}),
      axisLine: { show: true, lineStyle: { color: axisColor } },
      axisLabel: {
        color: textColor,
        formatter: props.percent ? "{value}%" : "{value}",
      },
      splitLine: { lineStyle: { type: "dashed", color: splitColor } },
    },
    series,
  };
}

function render() {
  if (!chartRef.value) return;
  if (!chart) chart = echarts.init(chartRef.value);
  chart.setOption(buildOption(), true);
}

function handleResize() {
  chart?.resize();
}

onMounted(() => {
  render();
  window.addEventListener("resize", handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
  chart?.dispose();
  chart = null;
});

watch(isDark, () => {
  chart?.dispose();
  chart = null;
  render();
});
</script>

<template>
  <div v-if="rows.length" class="bank-structure-chart">
    <div class="bank-structure-chart__header">
      <span class="bank-structure-chart__title">
        {{ caption || DEFAULT_CAPTION[kind] }}
      </span>
      <span class="bank-structure-chart__unit">
        {{ percent ? "单位：%" : "单位：亿元" }}
      </span>
    </div>
    <div ref="chartRef" class="bank-structure-chart__canvas"></div>
    <p v-if="note" class="bank-structure-chart__note">{{ note }}</p>
  </div>
</template>

<style scoped>
.bank-structure-chart {
  margin: 16px 0;
}

.bank-structure-chart__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 8px;
}

.bank-structure-chart__title {
  font-weight: 600;
  font-size: 15px;
}

.bank-structure-chart__unit {
  font-size: 12px;
  opacity: 0.6;
}

.bank-structure-chart__canvas {
  width: 100%;
  height: 360px;
}

.bank-structure-chart__note {
  font-size: 12px;
  line-height: 1.6;
  opacity: 0.65;
  margin-top: 4px;
}
</style>
