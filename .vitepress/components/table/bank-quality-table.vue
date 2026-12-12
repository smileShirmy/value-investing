<script setup lang="ts">
import AppTable, { type TableColumn } from "../shared/app-table.vue";
import { data } from "../../service/data";
import { computed } from "vue";

const props = defineProps<{
  code: keyof typeof data;
}>();

const bankData = data[props.code].bankData ?? [];

const description = `银行的利润是"计提"出来的，资产质量才是真实盈利能力的底线。

1. **不良率**：不良贷款 ÷ 贷款总额。注意银行可以通过核销、展期、重组调节不良率，单看不良率容易被"洗大澡"误导。
2. **逾期率**：逾期贷款 ÷ 贷款总额。逾期比不良更"硬"，逾期率显著高于不良率，说明不良认定偏松。
3. **拨备覆盖率**：贷款损失准备 ÷ 不良贷款。监管要求 120%-150%，越高说明抵御风险的能力越厚，但过高也意味着利润被藏起来。
4. **拨贷比**：贷款损失准备 ÷ 贷款总额。与拨备覆盖率互为镜像，更能反映全部贷款的平均拨备厚度。
5. **资本充足率 / 一级 / 核心一级**：规模扩张的"燃料箱"。核心一级资本充足率决定分红与扩表的可持续性。
6. **人均营收 / 人均净利**：反映组织效率，也是判断"人海战术"还是"科技驱动"的直观指标。

> 不良率、拨备覆盖率、资本充足率来自东方财富 F10 银行专项指标，按报告期更新；员工人数仅半年报/年报披露。`;

const ratio = (value: number) =>
  isNaN(value) || value === 0 ? "-" : value.toFixed(2) + "%";

const amount = (value: number) =>
  isNaN(value) || value === 0 ? "-" : (value / 100000000).toFixed(2);

const columns: TableColumn[] = [
  {
    key: "year",
    title: "年份",
  },
  {
    key: "nplRatio",
    title: "不良率",
    formatter: ratio,
  },
  {
    key: "nplAmount",
    title: "不良余额",
    formatter: amount,
  },
  {
    key: "overdueLoans",
    title: "逾期贷款",
    formatter: amount,
  },
  {
    key: "overdueRatio",
    title: "逾期率",
    formatter: (value: number) =>
      isNaN(value) || value === 0 ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "provisionCoverage",
    title: "拨备覆盖率",
    formatter: ratio,
  },
  {
    key: "loanProvisionRatio",
    title: "拨贷比",
    formatter: (value: number) =>
      isNaN(value) || value === 0 ? "-" : (value * 100).toFixed(2) + "%",
  },
  {
    key: "capitalAdequacy",
    title: "资本充足率",
    formatter: ratio,
  },
  {
    key: "tier1Adequacy",
    title: "一级资本充足率",
    formatter: ratio,
  },
  {
    key: "coreTier1Adequacy",
    title: "核心一级资本充足率",
    formatter: ratio,
  },
  {
    key: "staffNum",
    title: "员工人数",
    formatter: (value: number) =>
      isNaN(value) || value === 0 ? "-" : value.toLocaleString("zh-CN"),
  },
  {
    key: "revenuePerStaff",
    title: "人均营收(万元)",
    formatter: (value: number) =>
      isNaN(value) || value === 0 ? "-" : (value / 10000).toFixed(2),
  },
  {
    key: "profitPerStaff",
    title: "人均净利(万元)",
    formatter: (value: number) =>
      isNaN(value) || value === 0 ? "-" : (value / 10000).toFixed(2),
  },
];

const tableCaption = computed(() => "资产质量与资本充足");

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
    default-selected-key="nplRatio"
  />
</template>
