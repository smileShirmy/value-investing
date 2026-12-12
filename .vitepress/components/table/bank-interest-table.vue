<script setup lang="ts">
import AppTable, { type TableColumn } from "../shared/app-table.vue";
import { data } from "../../service/data";
import { computed } from "vue";

const props = defineProps<{
  code: keyof typeof data;
}>();

const bankData = data[props.code].bankData ?? [];

const description = `银行的利润表只有三行最重要：利息收入、利息支出、净利息收入。净利息收入 = 生息资产 × 生息资产收益率 − 计息负债 × 计息负债成本率，它决定了银行 60%-70% 的营收。

**口径说明**
1. 生息资产 = 现金及存放央行 + 存放同业 + 拆出资金 + 买入返售 + 贷款净额 + 投资类资产（不含交易性金融资产、其他权益工具投资）
2. 计息负债 = 向央行借款 + 同业存入及拆入 + 客户存款 + 应付债券 + 卖出回购
3. 平均余额 =（上年末 + 本年末）/ 2，季度按 4/季数 年化
4. 「净息差（自算）」用净利息收入 ÷ 平均生息资产，与东财年报披露的净息差对照，偏差通常在 5bp 以内；偏差主要来自日均余额与期末平均的差异，规模扩张越快偏差越大`;

const columns: TableColumn[] = [
  {
    key: "year",
    title: "年份",
  },
  {
    key: "interestIncome",
    title: "利息收入",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "interestExpense",
    title: "利息支出",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "netInterestIncome",
    title: "净利息收入",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "avgEarningAssets",
    title: "平均生息资产",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "avgInterestBearingLiabilities",
    title: "平均计息负债",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "earningAssetYield",
    title: "生息资产收益率",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "liabilityCost",
    title: "计息负债成本率",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "netInterestSpread",
    title: "净利差",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "netInterestMargin",
    title: "净息差",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "reportedNetInterestMargin",
    title: "净息差(披露)",
    formatter: (value: number) =>
      isNaN(value) || value === 0 ? "-" : value.toFixed(2) + "%",
  },
];

const tableCaption = computed(() => "利息收支与净息差");

const tableData = computed(() => {
  const originalData = bankData.slice(0, 11);
  if (originalData.length < 2) return originalData.reverse();

  return [...originalData].sort(
    (a, b) => parseInt(a.year) - parseInt(b.year),
  );
});
</script>

<template>
  <AppTable
    :data="tableData"
    :columns="columns"
    :caption="tableCaption"
    :description="description"
    default-selected-key="netInterestIncome"
  />
</template>
