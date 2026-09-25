import Breadcrumb from '@/components/Breadcrumb';
import { Accordion } from 'react-bootstrap';

const questions = [
  {
    title: '這個網站可以實際購買商品嗎？',
    content:
      '本網站為作品集展示用途，可體驗商品瀏覽、購物車、結帳、模擬付款及訂單確認流程。送出結帳後會建立一筆示範訂單資料，但不會實際扣款、出貨或成立真實交易。',
  },
  {
    title: '體驗網站時可以填寫真實個人資料嗎？',
    content: '請勿輸入真實姓名、電話、地址、信用卡或發票資料。結帳內容僅用於功能展示，建議一律使用虛構的測試資料。',
  },
  {
    title: '可以使用優惠券嗎？',
    content: '若持有有效的示範優惠碼，可在購物車中輸入。套用成功後，頁面會顯示折扣結果。',
  },
  {
    title: '網站支援哪些付款方式？',
    content: '目前僅提供信用卡模擬付款流程，不會連接真實信用卡金流或進行實際請款。請勿輸入真實信用卡資訊。',
  },
  {
    title: '有哪些配送方式？運費如何計算？',
    content: '目前結帳流程僅展示宅配選項，頁面顯示原運費為 NT$120，優惠後為 NT$0。本站不會實際安排商品配送。',
  },
  {
    title: '完成結帳後，要去哪裡查看訂單？',
    content: '結帳完成後，可在訂單確認頁查看訂單編號、商品內容、付款狀態及配送資料。',
  },
  {
    title: '為什麼訂單顯示「付款尚未完成」？',
    content: '此狀態表示示範付款流程未成功完成。訂單資料仍可顯示於訂單確認頁，但不會造成信用卡扣款。',
  },
  {
    title: '可以選擇哪種發票？',
    content:
      '結帳時可選擇個人二聯式發票或公司三聯式發票。個人發票支援無載具及手機條碼，公司發票則可填寫統一編號與公司名稱。所填內容僅用於功能展示，不會真正開立發票。',
  },
  {
    title: '商品照片會和每株植物完全一樣嗎？',
    content:
      '不一定。每株植物的株型、色澤與生長狀態都可能不同，也可能因季節而有所變化。商品照片主要用於呈現品種與整體風格，相關差異說明可在商品詳情頁的「注意事項」中查看。',
  },
  {
    title: '多肉植物要怎麼照顧？',
    content:
      '建議放在明亮、通風且有散射光的位置，避免盛夏烈日長時間直射。土壤乾燥後再一次澆透，並倒掉底盤積水。夏季與冬季休眠期間則應減少澆水頻率。商品詳情頁的「照顧方式」也提供相關說明。',
  },
];

export default function Faq() {
  return (
    <div className="container">
      <div className="py-4 py-lg-6">
        <Breadcrumb />
      </div>
      <main className="py-8 py-lg-13">
        <h1 className="h6 fs-lg-5">常見問題</h1>

        <Accordion className="py-5 py-lg-6 d-flex vstack gap-4 faq-accordion" defaultActiveKey={null} flush alwaysOpen>
          {questions.map((item, idx) => (
            <Accordion.Item key={item.title} eventKey={`${idx}`} className="border border-1">
              <Accordion.Header>
                <span className="noto-sans-tc fs-8 fs-lg-7 fw-medium lh-base">{item.title}</span>
              </Accordion.Header>
              <Accordion.Body className="fs-sm fs-lg-8 text-neutral-500">{item.content}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </main>
    </div>
  );
}
