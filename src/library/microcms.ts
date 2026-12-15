// src/library/microcms.ts
import { createClient } from "microcms-js-sdk";
import type { MicroCMSQueries, MicroCMSListContent } from "microcms-js-sdk";

// SDKの初期化
export const client = createClient({
  serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: import.meta.env.MICROCMS_API_KEY,
});

// 1. お知らせ（News）の「型」を定義
// MicroCMSListContent を継承することで、id, createdAt, publishedAt などが自動で含まれます
export type News = {
  title: string;
  content: string;
  category?: string[]; // セレクトフィールドは配列で返ってくるため string[] にします（任意項目なので ? をつける）
} & MicroCMSListContent;

// 2. お知らせ一覧を取得する関数
export const getNews = async (queries?: MicroCMSQueries) => {
  return await client.getList<News>({
    endpoint: "news",
    queries,
  });
};

// 3. お知らせ詳細（1件）を取得する関数
export const getNewsDetail = async (
  contentId: string,
  queries?: MicroCMSQueries
) => {
  return await client.getListDetail<News>({
    endpoint: "news",
    contentId,
    queries,
  });
};


// 1. 繰り返し1ブロック分（カスタムフィールド）の型
export type ListSet = {
  fieldId: string;
  title: string;
  discription: string;
} & MicroCMSListContent;

// 2. 会社概要API全体の型（オブジェクト形式なので MicroCMSObjectContent を使う）
import type { MicroCMSObjectContent } from "microcms-js-sdk";

export type CompanyInfo = {
  list: ListSet[];
} & MicroCMSObjectContent;

// 3. 会社概要を取得する関数（オブジェクト形式は getObject を使う）
export const getCompanyInfo = async (queries?: MicroCMSQueries) => {
  return await client.getList<CompanyInfo>({
    endpoint: "company",
    queries,
  });
};