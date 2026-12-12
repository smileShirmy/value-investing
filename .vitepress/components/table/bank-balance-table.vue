<script setup lang="ts">
import AppTable, { type TableColumn } from "../shared/app-table.vue";
import { data } from "../../service/data";
import { computed } from "vue";

const props = defineProps<{
  code: keyof typeof data;
}>();

const bankData = data[props.code].bankData ?? [];

const description = `银行的资产负债表就是"资金的进货与出货"：

1. **总资产**：规模是银行利润的基础，但规模扩张要消耗资本，需结合资本充足率一起看。
2. **贷款总额**：生息资产中收益最高的部分，是信用风险的载体。
3. **存款总额**：最核心的负债来源。存款成本决定贷款的定价空间，是银行最重要的护城河。
4. **同业存入及拆入 / 应付债券 / 向央行借款**：批发性融资，成本高于存款、稳定性弱于存款，占比上升通常意味着负债端压力加大。
5. **存贷比**：贷款 ÷ 存款。过低说明资金运用不足，过高说明流动性偏紧（监管参考值 75%，2015 年后已取消硬性考核）。
6. **拨贷比**：贷款损失准备 ÷ 贷款总额，是不良率缺失时观察拨备厚度的代理指标。`;

const columns: TableColumn[] = [
  {
    key: "year",
    title: "年份",
  },
  {
    key: "totalAssets",
    title: "总资产",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "grossLoans",
    title: "贷款总额",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "loanLossReserve",
    title: "贷款损失准备",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "deposits",
    title: "存款总额",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "interbankDeposits",
    title: "同业存入及拆入",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "bondsPayable",
    title: "应付债券",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "centralBankBorrowing",
    title: "向央行借款",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "equity",
    title: "归母净资产",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "loanToDepositRatio",
    title: "存贷比",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "loanProvisionRatio",
    title: "拨贷比",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
];

const tableCaption = computed(() => "资产负债结构");

const numericColumns = [
  "totalAssets",
  "grossLoans",
  "loanLossReserve",
  "deposits",
  "interbankDeposits",
  "bondsPayable",
  "equity",
];

const calculateGrowthRate = (
  startValue: number,
  endValue: number,
  years: number,
) => {
  if (!startValue || !endValue || years <= 0) return NaN;
  if (startValue < 0 && endValue > 0) {
    const totalGrowth = (endValue - startValue) / Math.abs(startValue);
    return (Math.pow(1 + totalGrowth, 1 / years) - 1) * 100;
  }
  return (Math.pow(endValue / startValue, 1 / years) - 1) * 100;
};

const calculateColumnGrowth = (rows: any[], column: string) => {
  const annualData = rows
    .filter((v) => !String(v.year).includes("Q"))
    .sort((a, b) => parseInt(a.year) - parseInt(b.year));

  if (annualData.length < 2) {
    return { oneYear: NaN, fiveYear: NaN, nineYear: NaN };
  }

  const latest = annualData[annualData.length - 1][column];
  const prev = annualData[annualData.length - 2][column];
  const earliest = annualData[0][column];
  const oneYear = calculateGrowthRate(prev, latest, 1);
  const fiveYear =
    annualData.length >= 6
      ? calculateGrowthRate(
          annualData[annualData.length - 6][column],
          latest,
          5,
        )
      : NaN;
  const nineYear = calculateGrowthRate(
    earliest,
    latest,
    annualData.length - 1,
  );

  return { oneYear, fiveYear, nineYear };
};

const tableData = computed(() => {
  const originalData = bankData.slice(0, 11);
  if (originalData.length < 2) return originalData.reverse();

  const sortedData = [...originalData].sort(
    (a, b) => parseInt(a.year) - parseInt(b.year),
  );

  const growthData = numericColumns.reduce(
    (acc, column) => {
      acc[column] = calculateColumnGrowth(sortedData, column);
      return acc;
    },
    {} as Record<string, { oneYear: number; fiveYear: number; nineYear: number }>,
  );

  const statsRows = [
    {
      year: "1年年化增速",
      _isStatRow: true,
      ...numericColumns.reduce((obj, col) => {
        obj[col] = growthData[col]?.oneYear;
        return obj;
      }, {} as Record<string, number>),
    },
    {
      year: "5年年化增速",
      _isStatRow: true,
      ...numericColumns.reduce((obj, col) => {
        obj[col] = growthData[col]?.fiveYear;
        return obj;
      }, {} as Record<string, number>),
    },
    {
      year: "9年年化增速",
      _isStatRow: true,
      ...numericColumns.reduce((obj, col) => {
        obj[col] = growthData[col]?.nineYear;
        return obj;
      }, {} as Record<string, number>),
    },
  ];

  return [...sortedData, ...statsRows];
});
</script>

<template>
  <AppTable
    :data="tableData"
    :columns="columns"
    :caption="tableCaption"
    :description="description"
    default-selected-key="totalAssets"
  />
</template>
