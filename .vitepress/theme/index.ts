import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import "element-plus/theme-chalk/dark/css-vars.css";
import Layout from "./Layout.vue";
import BasicRevenueTable from "../components/table/basic-revenue-table.vue";
import CostsExpensesTable from "../components/table/costs-expenses-table.vue";
import BalanceTable from "../components/table/balance-table.vue";
import WorkingCapitalTable from "../components/table/working-capital-table.vue";
import FixedAssetInvestmentAnalysisTable from "../components/table/fixed-asset-investment-analysis-table.vue";
import ReturnTable from "../components/table/return-table.vue";
import TurnoverRateTable from "../components/table/turnover-rate-table.vue";
import PrimaryBusinessTable from "../components/table/primary-business-table.vue";
import CompareDataTable from "../components/table/compare-data-table.vue";
import CompareReturnTable from "../components/table/compare-return-table.vue";
import CompareTurnoverRateTable from "../components/table/compare-turnover-rate-table.vue";
import ComparePrimaryBusinessTable from "../components/table/compare-primary-business-table.vue";
import BankInterestTable from "../components/table/bank-interest-table.vue";
import BankProfitTable from "../components/table/bank-profit-table.vue";
import BankBalanceTable from "../components/table/bank-balance-table.vue";
import BankQualityTable from "../components/table/bank-quality-table.vue";
import BankStructureChart from "../components/shared/bank-structure-chart.vue";
import ProfitValuation from "../components/valuation/profit-valuation.vue";
import ProfitValuationGroup from "../components/valuation/profit-valuation-group.vue";
import ValuationEvaluation from "../components/value-evaluation/value-evaluation.vue";
import RotationModel from "../components/rotation-model/rotation-model.vue";
import Step from "../components/step/step.vue";
import StockPool from "../components/stock-pool/stock-pool.vue";
import StockPoolPortfolio from "../components/stock-pool/portfolio.vue";
import StockPoolPortfolioHistory from "../components/stock-pool/portfolio-history.vue";
import IndustryOverview from "../components/industry-overview/industry-overview.vue";
import "./custom.scss";
import "./shared.scss";

const define = <T>(value: T): T => value;

export default define<Theme>({
  extends: DefaultTheme,
  Layout,
  enhanceApp: async ({ app }) => {
    // 注册 Element Plus
    app.use(ElementPlus);

    // 基础财务分析
    app.component("BasicRevenueTable", BasicRevenueTable);
    app.component("CostsExpensesTable", CostsExpensesTable);
    app.component("BalanceTable", BalanceTable);
    app.component("WorkingCapitalTable", WorkingCapitalTable);
    app.component(
      "FixedAssetInvestmentAnalysisTable",
      FixedAssetInvestmentAnalysisTable,
    );
    app.component("ReturnTable", ReturnTable);
    app.component("TurnoverRateTable", TurnoverRateTable);
    app.component("PrimaryBusinessTable", PrimaryBusinessTable);

    // 银行专用（报表结构与制造业不同，不能复用上面的组件）
    app.component("BankInterestTable", BankInterestTable);
    app.component("BankProfitTable", BankProfitTable);
    app.component("BankBalanceTable", BankBalanceTable);
    app.component("BankQualityTable", BankQualityTable);
    app.component("BankStructureChart", BankStructureChart);

    // 同行对比
    app.component("CompareDataTable", CompareDataTable);
    app.component("CompareReturnTable", CompareReturnTable);
    app.component("CompareTurnoverRateTable", CompareTurnoverRateTable);
    app.component("ComparePrimaryBusinessTable", ComparePrimaryBusinessTable);

    // 估值
    app.component("ProfitValuation", ProfitValuation);
    app.component("ProfitValuationGroup", ProfitValuationGroup);

    // 价值评估模型
    app.component("ValuationEvaluation", ValuationEvaluation);

    // 价值轮动模型
    app.component("RotationModel", RotationModel);

    // 股票池
    app.component("StockPool", StockPool);
    app.component("StockPoolPortfolio", StockPoolPortfolio);
    app.component("StockPoolPortfolioHistory", StockPoolPortfolioHistory);

    app.component("Step", Step);

    // 行业总览
    app.component("IndustryOverview", IndustryOverview);
  },
});
