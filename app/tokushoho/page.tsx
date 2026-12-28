import PublicHeader from "@/components/PublicHeader";
import { SITE, yen } from "@/lib/site";

export const metadata = { title: `特定商取引法に基づく表記｜${SITE.name}` };

const ROWS: [string, React.ReactNode][] = [
  ["販売事業者", "株式会社結び"],
  ["運営責任者", "代表取締役 土屋千穂"],
  ["所在地", "〒105-6234 東京都港区愛宕2-5-1 愛宕グリーンヒルズMORIタワー34階"],
  ["電話番号", "請求があった場合は、遅滞なく開示します。"],
  ["お問い合わせ", <>くう公式LINE（<a href={SITE.line} target="_blank" rel="noreferrer">{SITE.line}</a>）からご連絡ください。</>],
  ["サービス名", SITE.name],
  ["販売価格", <>
    くう 月額会員：{yen(SITE.monthly)}／月（税込）。はじめの30日間は無料です。<br />
    瞑想 動画講座I：{yen(SITE.courseTaxIn)}（税込）<br />
    伴走プラン（{SITE.bansouMonths}ヶ月）：{yen(SITE.bansouTaxIn)}（税込）。カードの{SITE.bansouInstallCount}回分割は、毎月{yen(SITE.bansouInstallAmount)}×{SITE.bansouInstallCount}回（総額{yen(SITE.bansouInstallAmount * SITE.bansouInstallCount)}）<br />
    瞑想31日間チャレンジ：無料
  </>],
  ["商品代金以外の必要料金", "サイトの閲覧・動画の視聴・オンラインでの面談にかかる通信料、銀行振込の振込手数料は、お客さまのご負担です。"],
  ["支払い方法", <>クレジットカード（Stripeによる決済）<br />動画講座・伴走プランは銀行振込もご利用いただけます。伴走プランはカードの{SITE.bansouInstallCount}回分割もお選びいただけます。</>],
  ["支払い時期", <>月額会員：無料期間が終わった日にはじめのお支払いがあり、その後は毎月同じ日に自動で更新・お支払いとなります。<br />動画講座・伴走プラン：カードはお申し込みのあとにメールでお送りするリンクから、銀行振込はお申し込みから7日以内にお支払いください。カードの分割は、はじめのお支払いから毎月同じ日に、計{SITE.bansouInstallCount}回お支払いいただきます。</>],
  ["提供時期", <>月額会員・動画講座：お支払いが終わり、アカウントを作るとすぐにご利用いただけます（銀行振込の場合は、ご入金の確認後）。<br />伴走プラン：お支払い後、くう公式LINEで日程を決め、決まった日時にオンラインで実施します。<br />動画講座の第9回・第10回は、公開しだい追加料金なしでご覧いただけます。</>],
  ["返品・キャンセル", <>デジタルコンテンツ・サービスの性質上、お支払い後の返金・キャンセルはお受けしておりません。<br />月額会員は、マイページからいつでも退会できます。退会すると次回からのお支払いは止まります（日割りでの返金はありません）。<br />伴走プランのオンラインの日時変更は、くう公式LINEでご相談ください。</>],
  ["動作環境", "最新のブラウザ（Chrome・Safari・Edgeなど）が使える、インターネットにつながったパソコン・スマートフォン。"],
];

export default function Tokushoho() {
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "48px 20px 80px", maxWidth: 760 }}>
        <p className="en">LEGAL</p>
        <h1 style={{ fontSize: 26 }}>特定商取引法に基づく表記</h1>
        <div className="card" style={{ marginTop: 18 }}>
          <table>
            <tbody>
              {ROWS.map(([k, v]) => <tr key={k}><th style={{ whiteSpace: "nowrap", verticalAlign: "top" }}>{k}</th><td>{v}</td></tr>)}
            </tbody>
          </table>
        </div>
      </main>
      <footer>© {SITE.name}</footer>
    </>
  );
}
