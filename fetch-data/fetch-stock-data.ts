import axios from "axios";
import { saveJsonToFileAsync } from "./save-data";
import type {
  DynamicData,
  EastMoneyCashFlowResponse,
  EastMoneyData,
  EastMoneyDividendResponse,
  EastMoneyMainIndicatorResponse,
  EastMoneyResponseWrap,
  PrimaryBusinessResponseData,
  SinaFinanceData,
  SinaResponse,
} from "./types";
import { isHKCode, isETFCode, stocksToSecIds, toSECUCODE, v } from "./helper";
import { type StockItem } from "../types";
import { stockData } from "../types/stocks";

/**
 * 获取股票数据
 */

const SINA_URL =
  "https://quotes.sina.cn/cn/api/openapi.php/CompanyFinanceService.getFinanceReport2022";

export const FINANCE_URL =
  "https://datacenter.eastmoney.com/securities/api/data/get";
export const FINANCE_URL_V1 =
  "https://datacenter.eastmoney.com/securities/api/data/v1/get";

/**
 * 港股数据：
 *
 * https://datacenter.eastmoney.com/securities/api/data/v1/get?reportName=RPT_HKF10_FN_INCOME_PC&columns=SECUCODE%2CSECURITY_CODE%2CSECURITY_NAME_ABBR%2CORG_CODE%2CREPORT_DATE%2CDATE_TYPE_CODE%2CFISCAL_YEAR%2CSTART_DATE%2CSTD_ITEM_CODE%2CSTD_ITEM_NAME%2CAMOUNT&quoteColumns=&filter=(SECUCODE%3D%2200883.HK%22)&pageNumber=1&pageSize=&sortTypes=-1%2C1&sortColumns=REPORT_DATE%2CSTD_ITEM_CODE&source=F10&client=PC&v=04855552746748565
 * 请求下面这个可以获取到全部数据，然后再用 JSON-HANDLE 来找要获取的数据并进行格式化
 * https://datacenter.eastmoney.com/securities/api/data/v1/get?reportName=RPT_HKF10_FN_INCOME_PC&columns=ALL&quoteColumns=&filter=(SECUCODE%3D%2200883.HK%22)&pageNumber=1&pageSize=&sortTypes=-1&sortColumns=REPORT_DATE&source=F10&client=PC&v=04855552746748565
 */

/**
 * 关键指标
 */
async function getGjzb(paperCode: string) {
  if (isHKCode(paperCode)) {
    const res = await axios.get<EastMoneyResponseWrap<any>>(FINANCE_URL_V1, {
      params: {
        reportName: "RPT_HKF10_FN_MAININDICATOR",
        columns: "ALL",
        quoteColumns: "",
        filter: `(SECUCODE="${toSECUCODE(paperCode)}")`,
        pageNumber: 1,
        pageSize: "",
        sortTypes: -1,
        sortColumns: "REPORT_DATE",
        source: "F10",
        client: "PC",
        v: v(),
      },
    });
    if (res.data.success) {
      return res.data.result.data;
    }
    return null;
  }

  const res = await axios.get<SinaResponse>(SINA_URL, {
    params: {
      paperCode,
      source: "gjzb",
      type: 0,
      page: 1,
      num: 500,
    },
  });
  if (res.data.result.status.code === 0) {
    return res.data.result.data;
  }
  return null;
}

/**
 * 资产负债表
 * type 0 1 2 3 4 分别表示，按报告期，一季报，半年报，三季报，年报
 */
async function getFzb(paperCode: string) {
  if (isHKCode(paperCode)) {
    const res = await axios.get<EastMoneyResponseWrap<any>>(FINANCE_URL_V1, {
      params: {
        reportName: "RPT_HKF10_FN_BALANCE_PC",
        columns: "ALL",
        quoteColumns: "",
        filter: `(SECUCODE="${toSECUCODE(paperCode)}")`,
        pageNumber: 1,
        pageSize: "",
        sortTypes: -1,
        sortColumns: "REPORT_DATE",
        source: "F10",
        client: "PC",
        v: v(),
      },
    });
    if (res.data.success) {
      return res.data.result.data;
    }
    return null;
  }

  const res = await axios.get<SinaResponse>(SINA_URL, {
    params: {
      paperCode,
      source: "fzb",
      type: 0,
      page: 1,
      num: 500,
    },
  });
  if (res.data.result.status.code === 0) {
    return res.data.result.data;
  }
  return null;
}

/**
 * 利润表
 * type 0 1 2 3 4 分别表示，按报告期，一季报，半年报，三季报，年报
 */
async function getLrb(paperCode: string) {
  if (isHKCode(paperCode)) {
    const res = await axios.get<EastMoneyResponseWrap<any>>(FINANCE_URL_V1, {
      params: {
        reportName: "RPT_HKF10_FN_INCOME_PC",
        columns: "ALL",
        quoteColumns: "",
        filter: `(SECUCODE="${toSECUCODE(paperCode)}")`,
        pageNumber: 1,
        pageSize: "",
        sortTypes: -1,
        sortColumns: "REPORT_DATE",
        source: "F10",
        client: "PC",
        v: v(),
      },
    });
    if (res.data.success) {
      return res.data.result.data;
    }
    return null;
  }

  const res = await axios.get<SinaResponse>(SINA_URL, {
    params: {
      paperCode,
      source: "lrb",
      type: 0,
      page: 1,
      num: 500,
    },
  });
  if (res.data.result.status.code === 0) {
    return res.data.result.data;
  }
  return null;
}

/**
 * 现金流量表
 * type 0 1 2 3 4 分别表示，按报告期，一季报，半年报，三季报，年报
 */
async function getLlb(paperCode: string) {
  if (isHKCode(paperCode)) {
    const res = await axios.get<EastMoneyResponseWrap<any>>(FINANCE_URL_V1, {
      params: {
        reportName: "RPT_HKF10_FN_CASHFLOW_PC",
        columns: "ALL",
        quoteColumns: "",
        filter: `(SECUCODE="${toSECUCODE(paperCode)}")`,
        pageNumber: 1,
        pageSize: "",
        sortTypes: -1,
        sortColumns: "REPORT_DATE",
        source: "F10",
        client: "PC",
        v: v(),
      },
    });
    if (res.data.success) {
      return res.data.result.data;
    }
    return null;
  }

  const res = await axios.get<SinaResponse>(SINA_URL, {
    params: {
      paperCode,
      source: "llb",
      type: 0,
      page: 1,
      num: 500,
    },
  });
  if (res.data.result.status.code === 0) {
    return res.data.result.data;
  }
  return null;
}

interface DynamicDataResponse {
  f2: number;
  f3: number;
  f9: number;
  f12: string;
  f18: number;
  f14: string;
  f20: number;
  f23: number;
  f38: number;
  f100: string;
  f115: number;
}

// f12  # 代码
// f3   # 涨跌幅
// f2   # 股价
// f9   # 动态市盈率
// f14  # 名称
// f18  # 昨日收盘价
// f23  # 市净率
// f20  # 总市值
// f37  # 净资产收益率(加权)
// f38  # 总股本
// f100 # 行业
// f109 # 近5日涨跌幅？
// f110 # 近20日涨跌幅？
// f115 # 市盈率TTM(如果是港股，这个是昨日收盘价计算的PETTM，如果是A股，这个是实时的PETTM)
// secids=AAPL,TSLA
// secids=116.00700,1.06855  // 腾讯控股（00700.HK）、亚盛医药（06855.HK）
//（部分接口可能简化为 1.00700 或 116.00700）
// secids=0.000001  // 平安银行（000001.SZ）
// secids=1.600519  // 贵州茅台（600519.SH）
// secids=1.600519,0.000001,116.00700,AAPL
export async function getDynamicData(codes: string[]): Promise<DynamicData[]> {
  const secids = stocksToSecIds(codes);

  const res = await axios.get(
    "https://push2.eastmoney.com/api/qt/ulist.np/get",
    {
      params: {
        fields: "f3,f12,f14,f2,f9,f23,f18,f20,f38,f115",
        secids,
        v: v(),
      },
    },
  );

  return res.data.data.diff.map((v: DynamicDataResponse) => {
    // 股票停牌的时候 f2 会返回 0，因此取 f18 替代
    const price = v.f2 > 0 ? v.f2 : v.f18;
    const change = v.f3 / 100;
    return {
      code: v.f12,
      name: v.f14,
      change,
      prevClose: v.f18,
      price: isHKCode(v.f12) || isETFCode(v.f12) ? price / 1000 : price / 100,
      // f20 总市值，f21 为流通市值
      marketValue: v.f20,
      PB: v.f23 / 100,
      PE_TTM: v.f115 / 100,
      totalSharesOutstanding: v.f38,
    };
  });
}

/**
 * 主营业务
 */
async function getPrimaryBusinessData(
  code: string,
): Promise<PrimaryBusinessResponseData[] | null> {
  // 东方财富似乎没有港股主营业务的接口？
  if (isHKCode(code)) {
    return null;
  }

  const SECUCODE = toSECUCODE(code);
  const res = await axios.get<
    EastMoneyResponseWrap<PrimaryBusinessResponseData>
  >(FINANCE_URL_V1, {
    params: {
      reportName: "RPT_F10_FN_MAINOP",
      // 如果要全部数据可以传 ALL
      columns:
        "SECUCODE,SECURITY_CODE,REPORT_DATE,MAINOP_TYPE,ITEM_NAME,MAIN_BUSINESS_INCOME,MBI_RATIO,MAIN_BUSINESS_COST,MBC_RATIO,MAIN_BUSINESS_RPOFIT,MBR_RATIO,GROSS_RPOFIT_RATIO,RANK",
      quoteColumns: "",
      filter: `(SECUCODE="${SECUCODE}")`,
      pageNumber: 1,
      pageSize: 1000,
      sortTypes: "1,1",
      sortColumns: "MAINOP_TYPE,RANK",
      source: "HSF10",
      client: "PC",
      v: v(),
    },
  });
  if (res.data.success) {
    return res.data.result.data.sort((a, b) => {
      // 假设报告期格式为 "YYYY-MM-DD" 或类似可比较的字符串格式
      return b.REPORT_DATE.localeCompare(a.REPORT_DATE);
    });
  }
  return null;
}

/**
 * 东方财富的现金流量表
 */
async function getCashflow(
  code: string,
): Promise<EastMoneyCashFlowResponse[] | null> {
  if (isHKCode(code)) {
    const res = await axios.get<EastMoneyResponseWrap<any>>(FINANCE_URL_V1, {
      params: {
        reportName: "RPT_HKF10_FN_CASHFLOW_PC",
        columns: "ALL",
        quoteColumns: "",
        filter: `(SECUCODE="${toSECUCODE(code)}")`,
        pageNumber: 1,
        pageSize: "",
        sortTypes: -1,
        sortColumns: "REPORT_DATE",
        source: "F10",
        client: "PC",
        v: v(),
      },
    });
    if (res.data.success) {
      return res.data.result.data;
    }
    return null;
  }

  const SECUCODE = toSECUCODE(code);
  const res = await axios.get<EastMoneyResponseWrap<EastMoneyCashFlowResponse>>(
    FINANCE_URL,
    {
      params: {
        type: "RPT_F10_FINANCE_GCASHFLOW",
        sty: "APP_F10_GCASHFLOW",
        filter: `(SECUCODE="${SECUCODE}")`,
        p: 1,
        ps: 200,
        sr: -1,
        st: "REPORT_DATE",
        source: "HFS10",
        client: "PC",
        v: v(),
      },
    },
  );
  if (res.data.success) {
    return res.data.result.data
      .sort((a, b) => {
        // 假设报告期格式为 "YYYY-MM-DD" 或类似可比较的字符串格式
        return b.REPORT_DATE.localeCompare(a.REPORT_DATE);
      })
      .map((v) => ({
        REPORT_DATE: v.REPORT_DATE, // "2025-03-31 00:00:00"
        FA_IR_DEPR: v.FA_IR_DEPR, // 补充资料-固定资产和投资性房地产折旧
        FA_IR_DEPR_YOY: v.FA_IR_DEPR_YOY,
        USERIGHT_ASSET_AMORTIZE: v.USERIGHT_ASSET_AMORTIZE, // 使用权资产折旧
        USERIGHT_ASSET_AMORTIZE_YOY: v.USERIGHT_ASSET_AMORTIZE_YOY,
        IA_AMORTIZE: v.IA_AMORTIZE, // 补充资料-无形资产摊销
        IA_AMORTIZE_YOY: v.IA_AMORTIZE_YOY,
        LPE_AMORTIZE: v.LPE_AMORTIZE, // 补充资料-长期待摊费用摊销
        LPE_AMORTIZE_YOY: v.LPE_AMORTIZE_YOY,
      }));
  }
  return null;
}

/**
 * 东方财富分红
 */
async function getDividend(
  code: string,
): Promise<EastMoneyDividendResponse[] | null> {
  const SECUCODE = toSECUCODE(code);

  if (isHKCode(code)) {
    const res = await axios.get<EastMoneyResponseWrap<any>>(FINANCE_URL_V1, {
      params: {
        reportName: "RPT_HKF10_MAIN_DIVBASIC",
        columns: "ALL",
        quoteColumns: "",
        filter: `(SECUCODE="${SECUCODE}")(IS_BFP="0")`,
        pageNumber: 1,
        pageSize: 4,
        sortTypes: "-1,-1",
        sortColumns: "NOTICE_DATE,EX_DIVIDEND_DATE",
        source: "F10",
        client: "PC",
        v: v(),
      },
    });
    if (res.data.success) {
      return res.data.result.data;
    }
    return null;
  }

  const res = await axios.get<EastMoneyResponseWrap<EastMoneyDividendResponse>>(
    FINANCE_URL_V1,
    {
      params: {
        reportName: "RPT_F10_DIVIDEND_MAIN",
        columns: "ALL",
        quoteColumns: "",
        filter: `(SECUCODE="${SECUCODE}")`,
        pageNumber: 1,
        pageSize: 1000,
        sortTypes: -1,
        sortColumns: "NOTICE_DATE",
        source: "HSF10",
        client: "PC",
        v: v(),
      },
    },
  );
  if (res.data.success) {
    return res.data.result.data;
  }
  return null;
}

/**
 * 东方财富 F10 主要指标
 *
 * 对银行股会返回净息差、不良率、拨备覆盖率、资本充足率、存贷比、员工人数等专项字段，
 * 这些字段在通用三大报表里没有，但属于银行分析的核心指标。
 * 数据按报告期（含季报）返回，本地缓存后可反复处理，避免频繁触发接口限频。
 */
async function getMainIndicators(
  code: string,
): Promise<EastMoneyMainIndicatorResponse[] | null> {
  if (isHKCode(code)) {
    return null;
  }

  const SECUCODE = toSECUCODE(code);
  const res = await axios.get<
    EastMoneyResponseWrap<EastMoneyMainIndicatorResponse>
  >(FINANCE_URL_V1, {
    params: {
      reportName: "RPT_F10_FINANCE_MAINFINADATA",
      columns: "ALL",
      quoteColumns: "",
      filter: `(SECUCODE="${SECUCODE}")`,
      pageNumber: 1,
      pageSize: 100,
      sortTypes: -1,
      sortColumns: "REPORT_DATE",
      source: "F10",
      client: "PC",
      v: v(),
    },
  });
  if (res.data.success) {
    return res.data.result.data;
  }
  return null;
}

/**
 * 获取人民币兑港币汇率（HKD/CNY，即 1 人民币可兑换多少港币）
 *
 * 使用免费的 ExchangeRate-API（数据源：欧洲央行），每天自动更新。
 * 替代东方财富 push2.eastmoney.com 的 133.CNHHKD 接口。
 */
export async function getExchangeRate() {
  const res = await axios.get("https://open.er-api.com/v6/latest/CNY");
  // rates.HKD = 1 CNY 可兑换的港币数，即 HKD/CNY
  return res.data.rates.HKD;
}

async function fetchAStockData(stockItem: StockItem) {
  const code = stockItem.code;

  const res = await Promise.all([
    getGjzb(code),
    getFzb(code),
    getLrb(code),
    getLlb(code),
    getPrimaryBusinessData(code),
    getCashflow(code),
    getDividend(code),
    getMainIndicators(code),
  ]);

  if (res.some((v) => v === null)) {
    console.log("存在 null 的数据");
  }

  const [
    gjzb,
    fzb,
    lrb,
    llb,
    primaryBusiness,
    eastMoneyCashFlow,
    dividendData,
    mainIndicators,
  ] = res;

  const sinData: SinaFinanceData = {
    gjzb,
    fzb,
    lrb,
    llb,
  } as SinaFinanceData;

  const eastMoneyData: EastMoneyData = {
    primaryBusiness,
    eastMoneyCashFlow: eastMoneyCashFlow ?? [],
    // 直接获取 dynamicData 会报错
    dynamicData: {
      price: 0,
      marketValue: 0,
      PB: 0,
      PE_TTM: 0,
      totalSharesOutstanding: 0,
    },
    dividendData,
    mainIndicators,
  } as EastMoneyData;

  const data = {
    ...sinData,
    ...eastMoneyData,
  };

  await saveJsonToFileAsync(data, `./data/${code}.json`)
    .then((result) => console.log(`异步保存${result ? "成功" : "失败"}`))
    .catch((err) => console.error("异步保存出错:", err));
}

const sleep = (timeout: number) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, timeout);
  });
};

export async function main() {
  // --codes=600036,601318 只更新指定股票（默认强制刷新）
  const codesArg = process.argv.find((arg) => arg.startsWith("--codes="));
  const onlyCodes = codesArg
    ? codesArg
        .replace("--codes=", "")
        .split(",")
        .map((code) => code.trim())
        .filter(Boolean)
    : [];
  // 检查是否有 -f 参数
  const forceUpdate = process.argv.includes("-f") || onlyCodes.length > 0;

  for (let i = 0; i < stockData.length; i += 1) {
    const stock = stockData[i];
    if (!stock) {
      continue;
    }
    if (onlyCodes.length && !onlyCodes.includes(stock.code)) {
      continue;
    }

    // 检查是否已经存在对应的数据文件
    const fs = require("fs");
    const path = require("path");
    const dataFilePath = path.join(
      __dirname,
      "..",
      "data",
      `${stock.code}.json`,
    );

    // 如果不是强制更新且文件已存在，则跳过
    if (!forceUpdate && fs.existsSync(dataFilePath)) {
      console.log(
        `数据文件 ${stock.code}.json 已存在，跳过更新（${i + 1}/${stockData.length}）`,
      );
      continue;
    }

    console.log(
      `正在获取 ${stock.name}(${stock.code}) 的数据...（${i + 1}/${stockData.length}）`,
    );
    if (i > 0) {
      await sleep(1000);
    }
    try {
      await fetchAStockData(stock);
      console.log(
        `获取 ${stock.name}(${stock.code}) 数据成功（${i + 1}/${stockData.length}）`,
      );
    } catch (error) {
      console.error(`获取 ${stock.name}(${stock.code}) 失败，已跳过：`, error);
    }
  }

  console.log("数据更新完成！");
}
