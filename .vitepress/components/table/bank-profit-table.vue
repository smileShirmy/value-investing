<script setup lang="ts">
import AppTable, { type TableColumn } from "../shared/app-table.vue";
import { data } from "../../service/data";
import { computed } from "vue";

const props = defineProps<{
  code: keyof typeof data;
}>();

const bankData = data[props.code].bankData ?? [];

const description = `银行的利润要分四层看：营业收入 → 拨备前利润（PPOP）→ 计提减值 → 净利润。

1. **净利息收入占比**：衡量对息差的依赖度。占比越高，利率下行周期的压力越大。
2. **手续费净收入占比**：财富管理等中间业务，不占用资本、不承担信用风险，是银行转型的方向。
3. **成本收入比**：业务及管理费用 ÷ 营业收入，反映经营效率，优秀银行长期在 30% 附近。
4. **拨备前利润（PPOP）**：营业收入 − 营业税金及附加 − 业务及管理费用 − 其他业务支出，剔除减值影响后的真实经营成果。
5. **信用成本率**：信用减值损失 ÷ 平均贷款，是银行真实的风险定价成本。
6. **PPOP/归母净利润**：大于 1 说明当年计提的减值超过了拨备前利润的剩余部分（即消耗存量拨备）；该比值持续下降，往往意味着利润靠"少提拨备"维持，需要警惕。`;

const columns: TableColumn[] = [
  {
    key: "year",
    title: "年份",
  },
  {
    key: "revenue",
    title: "营业收入",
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
    key: "netFeeIncome",
    title: "手续费净收入",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "otherIncome",
    title: "其他收入",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "operatingExpenses",
    title: "业务及管理费用",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "ppop",
    title: "拨备前利润",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "creditImpairment",
    title: "信用减值损失",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "parentNetProfit",
    title: "归母净利润",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value / 100000000).toFixed(2),
  },
  {
    key: "netInterestIncomeRatio",
    title: "净利息收入占比",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "feeIncomeRatio",
    title: "中收占比",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "costIncomeRatio",
    title: "成本收入比",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "creditCostRatio",
    title: "信用成本率",
    formatter: (value: number) =>
      isNaN(value) ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "ppopOverParentNetProfit",
    title: "PPOP/归母净利",
    formatter: (value: number) => (isNaN(value) ? "-" : value.toFixed(2)),
  },
];

const tableCaption = computed(() => "营收结构与拨备前利润");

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
    default-selected-key="revenue"
  />
</template>
