import type { DynamicData } from "../fetch-data/types";

// 基础工具类型
type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

// 核心 Assign 类型实现
export type Assign<T extends any[], Result = {}> = T extends [
  infer First,
  ...infer Rest,
]
  ? First extends object
    ? Assign<Rest, Prettify<Omit<Result, keyof First> & First>>
    : Assign<Rest, Result> // 忽略非对象类型
  : Prettify<Result>;

export enum ProfitValuationGrowthType {
  PROFIT,
  RATE,
}

/**
 * 估值风格
 */
export enum ValuationStyle {
  SPECIAL_OFFER = "specialOffer", // 特价
  CONSERVATIVE = "conservative", // 保守
  NEUTRAL = "neutral", // 中性
  OPTIMISTIC = "optimistic", // 激进
}

export interface ProfitValuationGrowth {
  type: ProfitValuationGrowthType;
  data: number[];
  discount?: number;
}

export enum ValuationType {
  DIRECT, // 直接估值
  PROFIT, // 利润估值
  DIVIDEND, // 股息估值
  REFERENCE, // 心智升级估值
}

export interface ProfitValuationConfig {
  type: ValuationType.PROFIT;
  [ValuationStyle.SPECIAL_OFFER]: ProfitValuationGrowth;
  conservative: ProfitValuationGrowth;
  neutral: ProfitValuationGrowth;
  optimistic: ProfitValuationGrowth;
  backYearsNum: number;
}

export interface DirectValuationConfig {
  type: ValuationType.DIRECT;
  price: number;
}

export interface DividendValuationConfig {
  type: ValuationType.DIVIDEND;
  dividendYield: number;
}

export interface ReferenceValuationConfig {
  type: ValuationType.REFERENCE;
  price: number; // RMB
}

export type ValuationConfig =
  | ProfitValuationConfig
  | DirectValuationConfig
  | DividendValuationConfig
  | ReferenceValuationConfig;

// 港股部分设置
export interface HKMarketConfig {
  code: string;
  dividendTaxRate: number; // 股息税率
  discount?: number; // 估值打折
}

// B股部分设置
export type BMarketConfig = Omit<HKMarketConfig, "dividendTaxRate">;

export enum StockType {
  A,
  B,
  HK,
}

export enum StockLevel {
  CORE, // 核心良田
  ROTATION, // 轮作备田
  MARGIN, // 田边地头区
}

interface BaseStockItem {
  code: string;
  name: string;
  allocation: number;
  valuationConfig: ValuationConfig; // 估值配置
  level: StockLevel;
}

export interface AStockItem extends BaseStockItem {
  type: StockType.A;
  sharesPerLot?: number; // 一手股数，默认100
  hkMarketConfig?: HKMarketConfig;
  bMarketConfig?: BMarketConfig;
}

export interface BStockItem extends BaseStockItem {
  type: StockType.B;
  sharesPerLot?: number; // 一手股数，默认100
}

export interface HKStockItem extends BaseStockItem {
  type: StockType.HK;
  sharesPerLot: number; // 一手股数
}

export type StockItem = AStockItem | BStockItem | HKStockItem;

export interface BasicRevenueData {
  year: string;
  revenue: number; // 营业收入
  netProfit: number; // 归母净利润
  netProfitMargin: number; // 净利润率
  netProfitExcludingNon: number; // 扣非净利润
  coreProfit: number; // 核心利润
  cashFlowFromOperating: number; // 经营净现金流
  fcf: number; // 自由现金流
  capex: number; // CAPEX
  fcfOverNetProfit: number; // 自由现金流/归母净利润
  netProfitExcludingNonOvernetProfit: number; // 扣非净利润/归母净利润
  cashFlowFromOperatingOverNetProfit: number; // 经营现金流/归母净利润
  operatingProfit: number; // 经营利润
  financialProfit: number; // 金融利润
  operatingProfitOverNetProfit: number; // 经营利润/归母净利润
}

export interface CostsExpensesData {
  year: string;
  grossProfitMargin: number; // 毛利率
  netProfitMargin: number; // 净利率
  grossProfitMinusNetProfit: number; // 毛利率-净利润率
  devExpenses: number; // 研发费用
  manageExpenses: number; // 管理费用
  devAndManageExpenses: number; // 管理研发费用
  sellingExpenses: number; // 销售费用
  financialExpenses: number; // 财务费用
  totalOperatingExpenses: number; // 期间费用合计
  sellingExpensesRatio: number; // 销售费用率
  devExpensesRatio: number; // 研发费用率
  manageExpensesRatio: number; // 管理费用率
  devAndManageExpensesRatio: number; // 管理研发费用率
  totalOperatingExpensesRatio: number; // 期间费用率
}

export interface BalanceData {
  year: string;
  currentAssets: number; // 流动资产
  cash: number; // 现金
  inventory: number; // 存货
  nonCurrentAssets: number; // 非流动资产
  goodwill: number; // 商誉
  totalAssets: number; // 总资产
  equity: number; // 归母净资产
  interestFreeLiabilities: number; // 无息负债（应付+预收+合同）
  interestBearingDebt: number; // 有息负债
  interestExpense: number; // 利息费用
  interestFreeLiabilitiesOverTotal: number; // 无息/总资产
  interestBearingDebtOverTotal: number; // 有息/总资产
  debtRatio: number; // 资产负债率
}

export interface WorkingCapitalData {
  year: string;
  wcPerYuanRevenue: number; // 1元收入需要的WC
  wc: number; // WC
  receivables: number; // 应收
  prepayments: number; // 预付款项
  inventory: number; // 存货
  accountsPayable: number; // 应付账款
  customerAdvances: number; // 预收
  contractLiabilities: number; // 合同负债
  receivablesToRevenueRatio: number; // 应收占收入比重
  prepaymentsToRevenueRatio: number; // 预付占收入比重
  inventoryToRevenueRatio: number; // 存货占收入比重
  accountsPayableToRevenueRatio: number; // 应付占收入比重
  advancesToRevenueRatio: number; // 预收占收入比重
  contractLiabilitiesToRevenueRatio: number; // 合同负债占收入比重
  changeInWC: number; // 新增WC
}

export interface FixedAssetInvestmentAnalysisData {
  year: string;
  fixedAssetsPerYuanRevenue: number; // 1 元收入需要的固定资产
  longTermOperatingAssetsPerYuanRevenue: number; // 1 元收入需要的长期资产
  fixedAssets: number; // 固定资产
  longTermOperatingAssets: number; // 长期经营资产
  depreciation: number; // 折旧
  depreciationOverRevenue: number; // 折旧/收入
  // 机器设备原值
  // 1 元收入机器设备
}

export interface ReturnData {
  year: string;
  roe: number; // ROE
  roa: number; // ROA
  roic: number; // ROIC
  roce: number; // ROCE
  netProfitMargin: number; // 销售净利率
  assetTurnover: number; // 资产周转率
  equityMultiplier: number; // 权益乘数
}

export interface TurnoverRateData {
  year: string;
  totalAssets: number; // 总资产
  avgTotalAssets: number; // 平均总资产
  avgCurrentAssets: number; // 平均流动资产
  avgInventory: number; // 平均存货
  equity: number; // 归母净资产
  avgEquity: number; // 平均归母净资产
  totalAssetsDays: number; // 总资产周转天数
  currentAssetsDays: number; // 流动资产周转天数
  wcDays: number; // WC 周转天数
  receivablesDays: number; // 应收周转天数
  inventoryDays: number; // 存货周转天数
  fixedAssetsDays: number; // 固定资产周转天数
}

export interface PrimaryBusinessData {
  year: string; // 年份
  mainType: string; // 行业、产品、地区
  itemName: string; // 类型
  mainBusinessIncome: number; // 主营收入
  mbiRatio: number; // 收入比例
  mainBusinessCost: number; // 主营成本
  mbcRatio: number; // 成本比例
  mainBusinessProfit: number; // 主营利润
  mbpRatio: number; // 利润比例
  grossProfitRatio: number; // 毛利率
}

export interface ValuationHistoryData {
  year: string;
  profit: number;
  profit_tb: number;
  basicEps: number;
  totalSharesOutstanding: number;
  dps: number; // 每股分红 Dividend Per Share
  dividendRatio: number; // 分红率
  totalDividend: number;
  totalDividendA: number;
}

export interface ValuationData {
  historyData: ValuationHistoryData[];
  cash: number; // 货币资金
  interestBearingDebt: number; // 有息负债
  interestBearingDebtOverTotal: number; // 有息/总资产
  debtRatio: number; // 资产负债率
  roe: number; // ROE
  roic: number; // ROIC
  roa: number; // ROA
  grossProfitMargin: number; // 毛利率
  netProfitMargin: number; // 净利率
  tradingFinancialAssets: number; // 交易性金融资产
  longTermEquityInvestment: number; // 长期股权投资
  minorityInterest: number; // 少数股东权益
}

export interface RecentYearData {
  netProfit: number; // 最新归母净利润
}

/**
 * 银行专用数据
 *
 * 银行的报表结构与制造业完全不同：没有毛利、存货、营运资本，
 * 核心是「负债成本 × 生息资产规模 - 资产减值」。
 * 这里的字段全部由原始报表 + 东方财富银行专项指标计算，金额单位统一为元，
 * 比率字段统一为小数（0.0187 表示 1.87%），仅 `reported*` 系列沿用东财的百分数口径。
 */
export interface BankData {
  year: string;

  // ===== 规模 =====
  totalAssets: number; // 总资产
  grossLoans: number; // 发放贷款及垫款（总额）
  netLoans: number; // 发放贷款及垫款净额
  loanLossReserve: number; // 贷款损失准备
  deposits: number; // 客户存款
  interbankDeposits: number; // 同业存入及拆入
  interbankPlacement: number; // 其中：同业存放款项
  interbankBorrowing: number; // 拆入资金
  bondsPayable: number; // 应付债券
  centralBankBorrowing: number; // 向中央银行借款
  sellRepo: number; // 卖出回购金融资产款
  tradingLiabilities: number; // 交易性金融负债
  equity: number; // 归母净资产

  // ===== 生息资产结构 =====
  cashAndCentralBank: number; // 现金及存放中央银行款项
  dueFromBanks: number; // 存放同业款项
  lendingToBanks: number; // 拆出资金
  reverseRepo: number; // 买入返售金融资产
  tradingAssets: number; // 交易性金融资产
  amortizedCostAssets: number; // 以摊余成本计量的金融资产
  otherDebtInvestments: number; // 其他债权投资
  otherEquityInvestments: number; // 其他权益工具投资
  investmentAssets: number; // 投资类生息资产（摊余成本 + 其他债权，2018 前为持有至到期 + 可供出售）

  // ===== 利息收支与息差 =====
  interestIncome: number; // 利息收入
  interestExpense: number; // 利息支出
  netInterestIncome: number; // 净利息收入
  avgEarningAssets: number; // 平均生息资产
  avgInterestBearingLiabilities: number; // 平均计息负债
  earningAssetYield: number; // 生息资产收益率
  liabilityCost: number; // 计息负债成本率
  netInterestSpread: number; // 净利差（自算）
  netInterestMargin: number; // 净息差（自算）

  // ===== 利润表 =====
  revenue: number; // 营业收入
  netFeeIncome: number; // 手续费及佣金净收入
  otherIncome: number; // 其他收入（营业收入 - 净利息收入 - 手续费净收入）
  businessTax: number; // 营业税金及附加
  operatingExpenses: number; // 业务及管理费用
  creditImpairment: number; // 信用减值损失
  otherImpairment: number; // 其他资产减值损失
  ppop: number; // 拨备前利润（营业收入 - 营业税金及附加 - 业务及管理费用）
  operatingProfit: number; // 营业利润
  netProfit: number; // 净利润
  parentNetProfit: number; // 归母净利润

  // ===== 比率 =====
  costIncomeRatio: number; // 成本收入比
  netInterestIncomeRatio: number; // 净利息收入/营业收入
  feeIncomeRatio: number; // 手续费净收入/营业收入
  creditCostRatio: number; // 信用成本率（信用减值/平均贷款）
  ppopOverParentNetProfit: number; // 拨备前利润/归母净利润
  impairmentOverPpop: number; // 信用减值/拨备前利润
  loanToDepositRatio: number; // 存贷比
  loanProvisionRatio: number; // 拨贷比（贷款损失准备/贷款总额）

  // ===== 东财银行专项（百分数口径） =====
  reportedNetInterestMargin: number; // 东财披露净息差(%)
  reportedNetInterestSpread: number; // 东财披露净利差(%)
  nplRatio: number; // 不良贷款率(%)
  nplAmount: number; // 不良贷款余额
  overdueLoans: number; // 逾期贷款
  overdueRatio: number; // 逾期贷款/贷款总额
  provisionCoverage: number; // 拨备覆盖率(%)
  reportedLoanProvisionRatio: number; // 东财披露拨贷比(%)
  capitalAdequacy: number; // 资本充足率(%)
  tier1Adequacy: number; // 一级资本充足率(%)
  coreTier1Adequacy: number; // 核心一级资本充足率(%)
  staffNum: number; // 员工人数
  revenuePerStaff: number; // 人均营业收入
  profitPerStaff: number; // 人均净利润

  // ===== 回报与每股 =====
  roe: number; // 加权ROE(%)
  roa: number; // 总资产净利率(%)
  equityMultiplier: number; // 权益乘数
  bps: number; // 每股净资产
  eps: number; // 基本每股收益
}

export interface ServiceData {
  [code: string | number]: {
    basicRevenueData: BasicRevenueData[];
    basicRevenueDataQuarterly: BasicRevenueData[];
    costsExpensesData: CostsExpensesData[];
    costsExpensesDataQuarterly: CostsExpensesData[];
    balanceData: BalanceData[];
    balanceDataQuarterly: BalanceData[];
    workingCapitalData: WorkingCapitalData[];
    workingCapitalDataQuarterly: WorkingCapitalData[];
    fixedAssetInvestmentAnalysisData: FixedAssetInvestmentAnalysisData[];
    fixedAssetInvestmentAnalysisDataQuarterly: FixedAssetInvestmentAnalysisData[];
    returnData: ReturnData[];
    returnDataQuarterly: ReturnData[];
    turnoverRateData: TurnoverRateData[];
    turnoverRateDataQuarterly: TurnoverRateData[];
    primaryBusinessData: PrimaryBusinessData[];
    valuationData: ValuationData;
    dynamicData: DynamicData;
    recentYearData: RecentYearData;
    /** 银行专用数据，仅银行股存在 */
    bankData?: BankData[];
    /** 银行专用数据（季度、累计值） */
    bankDataQuarterly?: BankData[];
  };
}
